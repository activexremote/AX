#!/usr/bin/env python3
"""
Descargables del challenge «Contrata talento internacional sin abrir una oficina».

    python3 scripts/challenges/talento-internacional/build.py

Escribe en private/challenges/talento-internacional/:
  - calculadora-coste-contractor-vs-eor.xlsx
  - matriz-clasificacion-y-modalidad.xlsx
  - contrato-servicios-contractor-orientativo.docx
  - plan-incorporacion-30-dias.csv
  - fichas-pais-y-checklist-cumplimiento.pdf

El caso (Marea Cerámica, Valentina R., Tomás F.) es inventado. Las cifras
legales y fiscales son ilustrativas, con su fuente oficial: se confirman
siempre con una asesoría del país antes de usarlas.
"""

from __future__ import annotations

import csv
import os
from datetime import date, timedelta

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, ColorScaleRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
OUT = os.path.join(ROOT, "private", "challenges", "talento-internacional")
os.makedirs(OUT, exist_ok=True)

VERIFIED = "2 dic. 2026"
AVISO = (
    "Caso de ejemplo inventado (Marea Cerámica, Valentina R., Tomás F.). Las cifras legales y fiscales son "
    "ilustrativas: compruébalas en la fuente oficial y confírmalas con una asesoría del país. "
    "No es asesoramiento legal, fiscal ni laboral."
)

# ── Estilos de hoja ─────────────────────────────────────────
INK = "161326"
VIOLET = "5B4BF5"
INPUT = PatternFill("solid", fgColor="FFF4CC")
HEAD = PatternFill("solid", fgColor="EEF0FF")
TOTAL = PatternFill("solid", fgColor="E7F6F3")
TITLE = Font(bold=True, size=16, color=INK)
BOLD = Font(bold=True, color=INK)
WHITE_BOLD = Font(bold=True, color="FFFFFF")
DARK = PatternFill("solid", fgColor=INK)
THIN = Side(style="thin", color="D9D6E8")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
USD = '#,##0.00 "USD"'
PCT = "0.00%"


def widths(ws, cols: dict[str, int]) -> None:
    for c, w in cols.items():
        ws.column_dimensions[c].width = w


def head_row(ws, row: int, values: list[str]) -> None:
    for i, v in enumerate(values, start=1):
        c = ws.cell(row=row, column=i, value=v)
        c.font = WHITE_BOLD
        c.fill = DARK
        c.alignment = Alignment(vertical="center", wrap_text=True)


def instructions(ws, title: str, lines: list[str]) -> None:
    ws["A1"] = title
    ws["A1"].font = TITLE
    ws["A2"] = AVISO
    ws["A2"].alignment = WRAP
    ws["A2"].font = Font(italic=True, color="8A5300")
    ws.row_dimensions[2].height = 48
    for i, line in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=line).alignment = WRAP
    ws.cell(row=4 + len(lines) + 1, column=1, value="Leyenda").font = BOLD
    k = ws.cell(row=4 + len(lines) + 2, column=1, value="Celda amarilla = dato tuyo (se puede cambiar). El resto son fórmulas: no las sobrescribas.")
    k.fill = INPUT
    widths(ws, {"A": 120})


# ══════════════════════════════════════════════════════════
#  1 · Calculadora de coste: contractor vs. EOR vs. entidad propia
# ══════════════════════════════════════════════════════════
def calculadora() -> str:
    wb = Workbook()
    ins = wb.active
    ins.title = "Instrucciones"
    instructions(
        ins,
        "Calculadora de coste total · contractor vs. EOR vs. entidad propia",
        [
            "Para qué sirve: saber cuánto cuesta de verdad cada persona al año ANTES de enviar un contrato, y comparar las tres modalidades con los mismos supuestos.",
            "1. Pestaña «Supuestos»: cambia sólo las celdas amarillas. Los costes del empleador de Portugal salen de la Segurança Social (TSU) y de la calculadora de costes del proveedor que elijas.",
            "2. La cuota del proveedor NO viene rellenada con la tarifa de nadie: el ejemplo usa una cifra redonda de mercado. Sustitúyela por la de tu cotización.",
            "3. Pestaña «Cálculo»: coste mensual y anual por concepto y persona, con fila de totales.",
            "4. Pestaña «Escenarios»: qué pasa si el salario o el honorario sube o baja.",
            "5. Pestaña «Dashboard»: el resumen para decidir, con gráfico.",
            "6. Pestaña «Fuentes»: dónde comprobar cada dato. Anota la fecha en que lo comprobaste.",
            "Truco: haz la misma simulación en dos calculadoras públicas (la de tu proveedor y otra) y usa la cifra más alta como presupuesto.",
            f"Datos ilustrativos revisados el {VERIFIED}. Cambian cada año: compruébalos.",
        ],
    )

    # ── Supuestos ─────────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    s["A1"] = "Supuestos (celdas amarillas = tus datos)"
    s["A1"].font = TITLE
    head_row(s, 3, ["Concepto", "Valor", "Unidad", "De dónde sale"])
    rows = [
        # key, label, value, unit, fmt, source
        ("sec", "General", None, None, None, None),
        ("fx", "Tipo de cambio: euros por 1 USD", 0.86, "EUR/USD", "0.0000", "Ilustrativo. Pon el del día (BCE o tu banco)."),
        ("sec", "Valentina R. · Marketing de contenidos · Argentina · contractor", None, None, None, None),
        ("c_fee", "Honorario mensual fijo", 1600, "USD/mes", USD, "Acordado con la persona. Ejemplo."),
        ("c_months", "Meses de contrato", 6, "meses", "0", "Proyecto de 6 meses con fecha de fin."),
        ("c_plat", "Cuota de gestión de contractor del proveedor", 29, "USD/mes", USD, "Ejemplo: tarifas publicadas de mercado desde 29 USD/mes (Remote, Oyster, dic. 2026). Pon la tuya."),
        ("c_fxfee", "Coste de pago y cambio de divisa", 0.01, "% del pago", PCT, "Depende del método de cobro que elija la persona."),
        ("sec", "Tomás F. · Operaciones y atención · Portugal · EOR", None, None, None, None),
        ("e_salary", "Salario bruto anual", 26000, "EUR/año", EUR, "Ejemplo. Compáralo con el mercado y con el salario mínimo vigente."),
        ("e_pays", "Número de pagas", 14, "pagas", "0", "Portugal: 12 + subsidio de vacaciones + subsidio de Navidad."),
        ("e_tsu", "Seguridad social a cargo de la empresa (TSU)", 0.2375, "% del salario", PCT, "Segurança Social, tasa general de la entidad empleadora. Compruébala."),
        ("e_acc", "Seguro obligatorio de accidentes de trabajo", 0.01, "% del salario", PCT, "Ilustrativo: depende de la aseguradora y del puesto."),
        ("e_meal", "Subsidio de alimentación", 6.0, "EUR/día", EUR, "Ilustrativo. Revisa el límite exento del año."),
        ("e_days", "Días laborables con subsidio al año", 230, "días", "0", "Aprox. 11 meses x 21 días."),
        ("e_hs", "Salud y seguridad laboral", 150, "EUR/año", EUR, "Ilustrativo: servicio externo obligatorio."),
        ("e_other", "Otros costes obligatorios (seguro de salud, formación…)", 0.015, "% del salario", PCT, "Ilustrativo. Sale del desglose de la calculadora."),
        ("e_plat", "Cuota del proveedor de EOR", 600, "EUR/mes", EUR, "Cifra redonda de ejemplo (el mercado publica desde 599 USD/mes). Pon la de tu cotización."),
        ("e_deposit", "Depósito reembolsable que pide el proveedor", 1, "meses de coste", "0", "Muchos proveedores lo piden. Es caja, no gasto: no suma al total."),
        ("sec", "Alternativa: entidad propia en Portugal (para comparar)", None, None, None, None),
        ("n_setup", "Constitución y alta (notaría, registro, asesoría)", 2500, "EUR una vez", EUR, "Ilustrativo. Pide presupuesto."),
        ("n_monthly", "Contabilidad, nómina y obligaciones mensuales", 450, "EUR/mes", EUR, "Ilustrativo: gestoría local."),
        ("n_months", "Meses para tenerla operativa", 3, "meses", "0", "Ilustrativo. Durante ese tiempo no hay contratación."),
    ]
    ref: dict[str, str] = {}
    r = 4
    for key, label, value, unit, fmt, src in rows:
        if key == "sec":
            c = s.cell(row=r, column=1, value=label)
            c.font = BOLD
            c.fill = HEAD
            for col in range(2, 5):
                s.cell(row=r, column=col).fill = HEAD
        else:
            s.cell(row=r, column=1, value=label).border = BOX
            v = s.cell(row=r, column=2, value=value)
            v.fill = INPUT
            v.number_format = fmt
            v.border = BOX
            s.cell(row=r, column=3, value=unit).border = BOX
            sc = s.cell(row=r, column=4, value=src)
            sc.alignment = WRAP
            sc.border = BOX
            ref[key] = f"Supuestos!$B${r}"
        r += 1
    widths(s, {"A": 56, "B": 16, "C": 16, "D": 80})
    dv = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", showErrorMessage=True, errorTitle="Porcentaje", error="Escribe un porcentaje entre 0 % y 100 %.")
    s.add_data_validation(dv)
    for k in ("c_fxfee", "e_tsu", "e_acc", "e_other"):
        dv.add(ref[k].split("!")[1].replace("$", ""))
    dvp = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", showErrorMessage=True, error="Tiene que ser 0 o más.")
    s.add_data_validation(dvp)
    for k in ref:
        if k not in ("c_fxfee", "e_tsu", "e_acc", "e_other"):
            dvp.add(ref[k].split("!")[1].replace("$", ""))
    s.freeze_panes = "A4"

    # ── Cálculo ───────────────────────────────────────────
    c = wb.create_sheet("Cálculo")
    c["A1"] = "Cálculo del coste (todo en euros)"
    c["A1"].font = TITLE
    c["A2"] = "Fórmulas: no escribas encima. Cambia los datos en «Supuestos»."
    head_row(c, 4, ["Concepto", "Mensual (€)", "Anual / periodo (€)", "Fórmula de la columna anual"])
    R = ref
    lines = [
        ("sec", "Valentina R. · contractor (Argentina)"),
        ("Honorario", f"={R['c_fee']}*{R['fx']}", f"=B6*{R['c_months']}", "honorario USD × tipo de cambio × meses"),
        ("Cuota de gestión del proveedor", f"={R['c_plat']}*{R['fx']}", f"=B7*{R['c_months']}", "cuota USD × tipo de cambio × meses"),
        ("Pago y cambio de divisa", f"=B6*{R['c_fxfee']}", f"=B8*{R['c_months']}", "% sobre el honorario"),
        ("tot", "Total contractor", "=SUM(B6:B8)", "=SUM(C6:C8)", ""),
        ("sec", "Tomás F. · EOR (Portugal)"),
        ("Salario bruto", f"={R['e_salary']}/12", f"={R['e_salary']}", "salario anual (las 14 pagas prorrateadas en 12 meses)"),
        ("Seguridad social empresa (TSU)", "=C12/12", f"={R['e_salary']}*{R['e_tsu']}", "salario × TSU"),
        ("Seguro de accidentes de trabajo", f"=C13/12", f"={R['e_salary']}*{R['e_acc']}", "salario × tasa del seguro"),
        ("Subsidio de alimentación", f"=C14/12", f"={R['e_meal']}*{R['e_days']}", "€/día × días"),
        ("Salud y seguridad laboral", f"=C15/12", f"={R['e_hs']}", "cuota anual"),
        ("Otros costes obligatorios", f"=C16/12", f"={R['e_salary']}*{R['e_other']}", "salario × %"),
        ("Cuota del proveedor de EOR", f"={R['e_plat']}", f"={R['e_plat']}*12", "cuota mensual × 12"),
        ("tot", "Total EOR", "=SUM(B11:B17)", "=SUM(C11:C17)", ""),
        ("Depósito reembolsable (caja, no suma)", f"=B18*{R['e_deposit']}", "", "meses de coste × coste mensual"),
        ("sec", "Comparación · Tomás con entidad propia (primer año)"),
        ("Coste laboral sin cuota de proveedor", "=B18-B17", "=C18-C17", "total EOR menos la cuota"),
        ("Gestoría mensual", f"={R['n_monthly']}", f"={R['n_monthly']}*12", "cuota × 12"),
        ("Constitución (una vez)", "", f"={R['n_setup']}", "una vez"),
        ("tot", "Total entidad propia · año 1", "=B21+B22", "=SUM(C21:C23)", ""),
        ("Retraso hasta poder contratar", "", f"={R['n_months']}", "meses (no es dinero, pero cuenta)"),
    ]
    r = 5
    for item in lines:
        if item[0] == "sec":
            cell = c.cell(row=r, column=1, value=item[1])
            cell.font = BOLD
            for col in range(1, 5):
                c.cell(row=r, column=col).fill = HEAD
        elif item[0] == "tot":
            _, label, fm, fa, _n = item
            c.cell(row=r, column=1, value=label).font = BOLD
            for col, v in ((2, fm), (3, fa)):
                cell = c.cell(row=r, column=col, value=v)
                cell.font = BOLD
                cell.number_format = EUR
            for col in range(1, 5):
                c.cell(row=r, column=col).fill = TOTAL
        else:
            label, fm, fa, note = item
            c.cell(row=r, column=1, value=label)
            for col, v in ((2, fm), (3, fa)):
                if v != "":
                    c.cell(row=r, column=col, value=v).number_format = EUR
            c.cell(row=r, column=4, value=note).font = Font(color="6C6880", italic=True)
        for col in range(1, 5):
            c.cell(row=r, column=col).border = BOX
        r += 1
    c["C25"].number_format = '0 "meses"'
    c["A27"] = "Coste anual del EOR por cada euro de salario bruto"
    c["C27"] = f"=C18/{R['e_salary']}"
    c["C27"].number_format = "0.00"
    c["A28"] = "Sobrecoste del EOR frente al salario bruto"
    c["C28"] = f"=C18/{R['e_salary']}-1"
    c["C28"].number_format = PCT
    widths(c, {"A": 46, "B": 18, "C": 22, "D": 56})
    c.freeze_panes = "A5"

    # ── Escenarios ────────────────────────────────────────
    e = wb.create_sheet("Escenarios")
    e["A1"] = "Escenarios: ¿y si cambia la cifra?"
    e["A1"].font = TITLE
    e["A2"] = "Cambia los multiplicadores amarillos. Todo lo demás sale de «Supuestos»."
    head_row(e, 4, ["Escenario", "Multiplicador", "Salario Tomás (€/año)", "Coste anual EOR (€)", "Honorario Valentina (USD/mes)", "Coste contractor periodo (€)"])
    for i, (name, mult) in enumerate((("Bajo", 0.85), ("Base", 1.0), ("Alto", 1.15)), start=5):
        e.cell(row=i, column=1, value=name).font = BOLD
        m = e.cell(row=i, column=2, value=mult)
        m.fill = INPUT
        m.number_format = "0.00"
        e.cell(row=i, column=3, value=f"={R['e_salary']}*B{i}").number_format = EUR0
        e.cell(
            row=i,
            column=4,
            value=(
                f"=C{i}*(1+{R['e_tsu']}+{R['e_acc']}+{R['e_other']})"
                f"+{R['e_meal']}*{R['e_days']}+{R['e_hs']}+{R['e_plat']}*12"
            ),
        ).number_format = EUR0
        e.cell(row=i, column=5, value=f"={R['c_fee']}*B{i}").number_format = USD
        e.cell(
            row=i,
            column=6,
            value=f"=(E{i}*{R['fx']}*(1+{R['c_fxfee']})+{R['c_plat']}*{R['fx']})*{R['c_months']}",
        ).number_format = EUR0
        for col in range(1, 7):
            e.cell(row=i, column=col).border = BOX
    e["A9"] = "Comprobación: el escenario Base debe coincidir con «Cálculo»"
    e["D9"] = "=IF(ABS(D6-'Cálculo'!C18)<1,\"OK\",\"Revisa\")"
    e["F9"] = "=IF(ABS(F6-'Cálculo'!C9)<1,\"OK\",\"Revisa\")"
    for cell in ("D9", "F9"):
        e[cell].font = BOLD
    widths(e, {"A": 52, "B": 14, "C": 22, "D": 22, "E": 26, "F": 26})

    # ── Dashboard ─────────────────────────────────────────
    d = wb.create_sheet("Dashboard")
    d["A1"] = "Dashboard · Marea Cerámica (ejemplo)"
    d["A1"].font = TITLE
    head_row(d, 3, ["Indicador", "Valor"])
    kpis = [
        ("Coste total Valentina (6 meses, €)", "='Cálculo'!C9", EUR0),
        ("Coste mensual Valentina (€)", "='Cálculo'!B9", EUR0),
        ("Coste total Tomás con EOR (año, €)", "='Cálculo'!C18", EUR0),
        ("Coste mensual Tomás con EOR (€)", "='Cálculo'!B18", EUR0),
        ("Tomás con entidad propia · año 1 (€)", "='Cálculo'!C24", EUR0),
        ("Diferencia entidad propia − EOR, año 1 (€)", "='Cálculo'!C24-'Cálculo'!C18", EUR0),
        ("Sobrecoste EOR sobre el salario bruto", "='Cálculo'!C28", PCT),
        ("Recomendación para Tomás (con estos supuestos)", "=IF('Cálculo'!C24<'Cálculo'!C18,\"Entidad propia sale más barata: valora el retraso y el riesgo\",\"EOR: más barato en el año 1 y empieza ya\")", None),
        ("Presupuesto anual del equipo internacional (€)", "='Cálculo'!C9+'Cálculo'!C18", EUR0),
    ]
    for i, (label, f, fmt) in enumerate(kpis, start=4):
        d.cell(row=i, column=1, value=label).border = BOX
        v = d.cell(row=i, column=2, value=f)
        v.border = BOX
        v.font = BOLD
        if fmt:
            v.number_format = fmt
    d["A15"] = "Datos del gráfico"
    d["A15"].font = BOLD
    d["A16"], d["B16"] = "Modalidad", "Coste anual Tomás (€)"
    d["A17"], d["B17"] = "EOR", "='Cálculo'!C18"
    d["A18"], d["B18"] = "Entidad propia (año 1)", "='Cálculo'!C24"
    d["A19"], d["B19"] = "Salario bruto (referencia)", f"={R['e_salary']}"
    for rr in (17, 18, 19):
        d[f"B{rr}"].number_format = EUR0
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Tomás F. · coste del primer año"
    ch.y_axis.title = "€"
    ch.add_data(Reference(d, min_col=2, min_row=16, max_row=19), titles_from_data=True)
    ch.set_categories(Reference(d, min_col=1, min_row=17, max_row=19))
    ch.height, ch.width = 7.5, 16
    ch.legend = None
    d.add_chart(ch, "D3")
    widths(d, {"A": 50, "B": 34})

    # ── Fuentes ───────────────────────────────────────────
    f = wb.create_sheet("Fuentes")
    f["A1"] = "Fuentes oficiales y calculadoras (comprueba y anota la fecha)"
    f["A1"].font = TITLE
    head_row(f, 3, ["Dato", "Dónde comprobarlo", "Fecha de tu comprobación"])
    srcs = [
        ("TSU · tasas contributivas de Portugal", "https://www.seg-social.pt/"),
        ("Código do Trabalho (vacaciones, prueba, preaviso)", "https://diariodarepublica.pt/"),
        ("Inspección de trabajo de Portugal (ACT)", "https://portal.act.gov.pt/"),
        ("Guía de contratación en Portugal (proveedor elegido)", "https://www.deel.com/es/hiring/employees/portugal/?utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion"),
        ("Calculadora de coste de empleo (proveedor elegido)", "https://www.deel.com/es/employee-cost-calculator/?utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion"),
        ("Segunda calculadora para contrastar", "https://remote.com/resources/employee-cost-calculator"),
        ("Tercera calculadora para contrastar", "https://www.oysterhr.com/cost-of-hiring"),
        ("Argentina · facturación de servicios al exterior (ARCA)", "https://www.arca.gob.ar/"),
        ("Tipos de cambio de referencia del euro (BCE)", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"),
    ]
    for i, (k, u) in enumerate(srcs, start=4):
        f.cell(row=i, column=1, value=k).border = BOX
        cell = f.cell(row=i, column=2, value=u)
        cell.hyperlink = u
        cell.font = Font(color="3F4AB8", underline="single")
        cell.border = BOX
        dd = f.cell(row=i, column=3)
        dd.fill = INPUT
        dd.border = BOX
    widths(f, {"A": 52, "B": 100, "C": 24})

    wb.active = 0
    path = os.path.join(OUT, "calculadora-coste-contractor-vs-eor.xlsx")
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  2 · Test de clasificación + matriz de modalidad
# ══════════════════════════════════════════════════════════
INDICATORS = [
    # (indicador formulado de modo que «Sí» apunta a relación laboral, peso, Valentina, Tomás)
    ("Tú fijas el horario o exiges disponibilidad en franjas concretas", 12, "No", "Sí"),
    ("La persona recibe instrucciones del día a día (qué hacer y cómo)", 12, "No", "Sí"),
    ("Trabaja de forma estable y sin fecha de fin", 10, "No", "Sí"),
    ("Cobra un importe fijo periódico, independiente de los entregables", 8, "Sí", "Sí"),
    ("Trabaja sólo o casi sólo para tu empresa", 10, "No", "Sí"),
    ("Usa equipos, cuentas y herramientas que le das tú", 6, "No", "Sí"),
    ("Aparece en vuestro organigrama, con cargo y responsable", 8, "No", "Sí"),
    ("No puede subcontratar ni mandar a otra persona en su lugar", 6, "Sí", "Sí"),
    ("No asume riesgo económico (no gana ni pierde según el resultado)", 8, "No", "Sí"),
    ("Le pides vacaciones o permisos con tu aprobación", 8, "No", "Sí"),
    ("No tiene alta propia como profesional ni otros clientes", 6, "No", "Sí"),
    ("Hace el mismo trabajo que haría una persona de plantilla", 6, "No", "Sí"),
]


def matriz() -> str:
    wb = Workbook()
    ins = wb.active
    ins.title = "Instrucciones"
    instructions(
        ins,
        "Test de clasificación y matriz de modalidad",
        [
            "Para qué sirve: decidir, puesto por puesto, si encaja como contractor, como empleo a través de un EOR o con entidad propia, y llevar la decisión razonada a tu asesoría.",
            "1. Pestaña «Test»: responde Sí / No (desplegable) a los 12 indicadores para cada persona. Cada «Sí» apunta a relación laboral y suma su peso.",
            "2. La fila «Resultado» lo traduce: menos de 35 = encaja como contractor; de 35 a 59 = zona gris, consúltalo; 60 o más = se parece a un empleo.",
            "3. Pestaña «Modalidad»: puntúa de 1 a 5 cada modalidad para el puesto que quieras decidir. Los pesos suman 100.",
            "4. Pestaña «Fuentes»: los criterios de presunción de relación laboral de cada país, en la ley.",
            "Ojo: los indicadores son una orientación general inspirada en los criterios habituales (art. 12 del Código do Trabalho de Portugal, art. 23 de la Ley de Contrato de Trabajo de Argentina). Cada país los aplica a su manera. Decide con una asesoría.",
        ],
    )

    t = wb.create_sheet("Test")
    t["A1"] = "Test de clasificación · ¿contractor o empleo?"
    t["A1"].font = TITLE
    t["A2"] = "Responde con el desplegable. «Sí» = indicador de relación laboral."
    head_row(t, 4, ["Indicador", "Peso", "Valentina R. (AR)", "Tomás F. (PT)", "Tu puesto"])
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True, showErrorMessage=True, error="Elige Sí o No.")
    t.add_data_validation(dv)
    first = 5
    for i, (txt, w, v, tm) in enumerate(INDICATORS, start=first):
        t.cell(row=i, column=1, value=txt).alignment = WRAP
        t.cell(row=i, column=2, value=w)
        for col, val in ((3, v), (4, tm), (5, None)):
            cell = t.cell(row=i, column=col, value=val)
            cell.fill = INPUT
            cell.alignment = Alignment(horizontal="center")
            dv.add(cell.coordinate)
        for col in range(1, 6):
            t.cell(row=i, column=col).border = BOX
    last = first + len(INDICATORS) - 1
    tr = last + 1
    t.cell(row=tr, column=1, value="Suma de pesos (tiene que dar 100)").font = BOLD
    t.cell(row=tr, column=2, value=f"=SUM(B{first}:B{last})").font = BOLD
    sr = tr + 1
    rr = tr + 2
    t.cell(row=sr, column=1, value="Puntuación de relación laboral (0–100)").font = BOLD
    t.cell(row=rr, column=1, value="Resultado").font = BOLD
    for col in ("C", "D", "E"):
        t[f"{col}{sr}"] = f'=SUMPRODUCT(--({col}{first}:{col}{last}="Sí"),$B${first}:$B${last})'
        t[f"{col}{sr}"].font = BOLD
        t[f"{col}{rr}"] = (
            f'=IF(COUNTA({col}{first}:{col}{last})<{len(INDICATORS)},"Responde los 12",'
            f'IF({col}{sr}>=60,"Se parece a un empleo: EOR o entidad",'
            f'IF({col}{sr}>=35,"Zona gris: consúltalo","Encaja como contractor")))'
        )
        t[f"{col}{rr}"].alignment = WRAP
        t[f"{col}{rr}"].font = BOLD
    for col in range(1, 6):
        for row in (tr, sr, rr):
            t.cell(row=row, column=col).fill = TOTAL
            t.cell(row=row, column=col).border = BOX
    t.row_dimensions[rr].height = 34
    t.conditional_formatting.add(f"C{sr}:E{sr}", CellIsRule(operator="greaterThanOrEqual", formula=["60"], fill=PatternFill("solid", fgColor="FDECEA")))
    t.conditional_formatting.add(f"C{sr}:E{sr}", CellIsRule(operator="lessThan", formula=["35"], fill=PatternFill("solid", fgColor="E7F6F3")))
    widths(t, {"A": 70, "B": 8, "C": 22, "D": 22, "E": 22})
    t.freeze_panes = "B5"

    m = wb.create_sheet("Modalidad")
    m["A1"] = "Matriz de modalidad · Tomás F., Operaciones (Portugal) · ejemplo"
    m["A1"].font = TITLE
    m["A2"] = "Puntúa de 1 (peor) a 5 (mejor) cada modalidad. Los pesos suman 100."
    head_row(m, 4, ["Criterio", "Peso", "Contractor", "EOR", "Entidad propia", "Por qué (ejemplo)"])
    crit = [
        ("Riesgo de clasificación (encaje legal del puesto)", 30, 1, 5, 5, "El test sale 'empleo': como contractor el riesgo es alto."),
        ("Tiempo hasta que empieza", 20, 5, 4, 1, "Entidad propia: meses de constitución y alta."),
        ("Coste total del primer año", 20, 4, 3, 2, "Ver calculadora de coste."),
        ("Control y dirección del trabajo", 10, 2, 5, 5, "Como empleo, puedes dirigir el día a día."),
        ("Escalabilidad si contratas más en el país", 10, 2, 3, 5, "Con 5+ personas en Portugal, la entidad gana."),
        ("Facilidad de salida o cambio", 10, 4, 4, 2, "Cerrar una sociedad es lento y caro."),
    ]
    dvs = DataValidation(type="whole", operator="between", formula1="1", formula2="5", showErrorMessage=True, error="Puntúa de 1 a 5.")
    m.add_data_validation(dvs)
    dvw = DataValidation(type="whole", operator="between", formula1="0", formula2="100", showErrorMessage=True, error="Peso entre 0 y 100.")
    m.add_data_validation(dvw)
    for i, (k, w, a, b, cc, why) in enumerate(crit, start=5):
        m.cell(row=i, column=1, value=k).alignment = WRAP
        wc = m.cell(row=i, column=2, value=w)
        wc.fill = INPUT
        dvw.add(wc.coordinate)
        for col, v in ((3, a), (4, b), (5, cc)):
            cell = m.cell(row=i, column=col, value=v)
            cell.fill = INPUT
            cell.alignment = Alignment(horizontal="center")
            dvs.add(cell.coordinate)
        m.cell(row=i, column=6, value=why).alignment = WRAP
        for col in range(1, 7):
            m.cell(row=i, column=col).border = BOX
    m["A11"] = "Suma de pesos"
    m["B11"] = "=SUM(B5:B10)"
    m["C11"] = '=IF(B11=100,"OK","Los pesos deben sumar 100")'
    m["A12"] = "Puntuación ponderada (sobre 5)"
    m["A13"] = "Puesto"
    for col in ("C", "D", "E"):
        m[f"{col}12"] = f"=SUMPRODUCT($B$5:$B$10,{col}5:{col}10)/100"
        m[f"{col}12"].number_format = "0.00"
        m[f"{col}13"] = f"=RANK({col}12,$C$12:$E$12)"
    m["A14"] = "Modalidad recomendada con estos pesos"
    m["C14"] = '=INDEX($C$4:$E$4,MATCH(MAX($C$12:$E$12),$C$12:$E$12,0))'
    for row in (11, 12, 13, 14):
        for col in range(1, 7):
            m.cell(row=row, column=col).fill = TOTAL
            m.cell(row=row, column=col).border = BOX
        m.cell(row=row, column=1).font = BOLD
    m["C14"].font = Font(bold=True, size=13, color=VIOLET)
    m.conditional_formatting.add("C5:E10", ColorScaleRule(start_type="num", start_value=1, start_color="FDECEA", mid_type="num", mid_value=3, mid_color="FFF4CC", end_type="num", end_value=5, end_color="D7F2EA"))
    widths(m, {"A": 50, "B": 8, "C": 16, "D": 16, "E": 16, "F": 54})

    f = wb.create_sheet("Fuentes")
    f["A1"] = "Dónde mirar los criterios de cada país"
    f["A1"].font = TITLE
    head_row(f, 3, ["País", "Norma / fuente", "Enlace"])
    rows = [
        ("Portugal", "Código do Trabalho, art. 12 (presunción de contrato de trabajo)", "https://diariodarepublica.pt/"),
        ("Portugal", "ACT · Autoridade para as Condições do Trabalho", "https://portal.act.gov.pt/"),
        ("Argentina", "Ley de Contrato de Trabajo 20.744, art. 23 (presunción)", "https://www.argentina.gob.ar/normativa"),
        ("Argentina", "Ministerio de Capital Humano · Trabajo", "https://www.argentina.gob.ar/trabajo"),
        ("España (tu empresa)", "Estatuto de los Trabajadores, art. 1 y 8", "https://www.boe.es/"),
        ("Unión Europea", "Protección de datos: países con decisión de adecuación", "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en"),
    ]
    for i, (a, b, u) in enumerate(rows, start=4):
        f.cell(row=i, column=1, value=a).border = BOX
        f.cell(row=i, column=2, value=b).border = BOX
        cell = f.cell(row=i, column=3, value=u)
        cell.hyperlink = u
        cell.font = Font(color="3F4AB8", underline="single")
        cell.border = BOX
    widths(f, {"A": 22, "B": 62, "C": 90})

    path = os.path.join(OUT, "matriz-clasificacion-y-modalidad.xlsx")
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  3 · Contrato orientativo de prestación de servicios + SOW
# ══════════════════════════════════════════════════════════
def contrato() -> str:
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)

    def warn(text: str) -> None:
        p = doc.add_paragraph()
        r = p.add_run(text)
        r.italic = True
        r.font.color.rgb = RGBColor(0x8A, 0x53, 0x00)

    h = doc.add_heading("Contrato de prestación de servicios profesionales", level=0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    warn(
        "MODELO ORIENTATIVO. Caso de ejemplo inventado. Este documento sirve para preparar el alcance y las "
        "cláusulas que vas a revisar; no sustituye al contrato que genera tu plataforma de contratación ni a la "
        "revisión de una persona abogada de los dos países. No es asesoramiento legal."
    )
    doc.add_paragraph(
        "Cómo usarlo: 1) rellena los corchetes; 2) copia la Cláusula 2 y el Anexo I (alcance) en el campo de "
        "descripción del trabajo de tu plataforma; 3) compara las cláusulas 6 a 9 con las del contrato que genera "
        "la plataforma y anota las diferencias para tu asesoría."
    )

    doc.add_heading("Partes", level=1)
    doc.add_paragraph(
        "De una parte, MAREA CERÁMICA, S.L. (ejemplo), con NIF [B-00000000] y domicilio en [calle], 48001 Bilbao, "
        "España, representada por [nombre y cargo] (en adelante, «la Empresa»)."
    )
    doc.add_paragraph(
        "De otra parte, VALENTINA R. (ejemplo), profesional independiente, con CUIT [00-00000000-0] y domicilio en "
        "[calle], Ciudad Autónoma de Buenos Aires, Argentina (en adelante, «la Profesional»)."
    )

    clauses = [
        ("1. Naturaleza de la relación",
         "La Profesional presta sus servicios de forma independiente, con sus propios medios, organizando libremente "
         "cómo, cuándo y desde dónde trabaja. No existe relación laboral, de dependencia ni de exclusividad. Puede "
         "prestar servicios a otros clientes. Cada parte asume sus propias obligaciones fiscales y de seguridad social "
         "en su país de residencia."),
        ("2. Objeto y alcance",
         "La Profesional diseñará y ejecutará el marketing de contenidos de la tienda online de la Empresa según el "
         "Anexo I (alcance del trabajo), que forma parte de este contrato. Cualquier trabajo fuera del Anexo I se "
         "presupuestará aparte y por escrito."),
        ("3. Duración",
         "Desde el [11 de enero de 2027] hasta el [10 de julio de 2027]. Puede prorrogarse por escrito. Cualquiera de "
         "las partes puede terminarlo con [15] días de preaviso escrito, pagándose el trabajo entregado hasta esa fecha."),
        ("4. Honorarios y pago",
         "Tarifa fija de [1.600 USD] al mes, contra entrega del informe mensual del Anexo I. La Profesional emitirá su "
         "factura conforme a la normativa de su país (en Argentina, factura de exportación de servicios). El pago se "
         "hará en los [5] días siguientes a la aprobación, a través de [plataforma de contratación]. Cada parte asume "
         "sus propias comisiones bancarias y de cambio."),
        ("5. Medios",
         "La Profesional usa su propio equipo y sus propias licencias. La Empresa le dará acceso de usuario, no de "
         "administración, a las herramientas imprescindibles (gestor de la tienda, redes, carpeta compartida), que se "
         "retirarán al terminar."),
        ("6. Propiedad intelectual",
         "Todos los textos, imágenes, guiones, calendarios y demás resultados creados para la Empresa en ejecución de "
         "este contrato se ceden a la Empresa en exclusiva, para todo el mundo y por el plazo máximo legal, desde su "
         "pago, incluidos los derechos de reproducción, distribución, comunicación pública y transformación. La "
         "Profesional conserva sus métodos, plantillas y conocimientos previos, y concede a la Empresa una licencia "
         "de uso sobre lo que de ellos quede incorporado en los entregables. Revisa con tu asesoría cómo se regulan "
         "los derechos morales en cada país."),
        ("7. Confidencialidad",
         "La Profesional no divulgará información no pública de la Empresa (clientes, ventas, proveedores, precios, "
         "planes), durante el contrato y [2] años después. No aplica a la información pública o que ya conociera."),
        ("8. Protección de datos",
         "Si la Profesional trata datos personales de clientes de la Empresa, lo hará como encargada del tratamiento, "
         "sólo siguiendo instrucciones documentadas y con las medidas de seguridad adecuadas (art. 28 RGPD), según el "
         "acuerdo de encargo que firmarán por separado. La Comisión Europea tiene adoptada una decisión de adecuación "
         "para Argentina: comprueba que sigue vigente y documenta la transferencia en tu registro de actividades."),
        ("9. Ley aplicable y conflictos",
         "[A definir con tu asesoría: ley aplicable y tribunales o arbitraje.] Ten en cuenta que, aunque el contrato "
         "elija una ley, las normas imperativas del país donde se presta el servicio pueden aplicarse igualmente."),
        ("10. Firma",
         "Firmado electrónicamente por ambas partes en la plataforma de contratación, en la fecha de la última firma."),
    ]
    for title, body in clauses:
        doc.add_heading(title, level=2)
        doc.add_paragraph(body)

    doc.add_page_break()
    doc.add_heading("Anexo I · Alcance del trabajo (Statement of Work)", level=1)
    warn("Pega este anexo en el campo de descripción del trabajo o alcance de la plataforma. Concreto = defendible.")
    sow = doc.add_table(rows=1, cols=4)
    sow.style = "Light Grid Accent 1"
    for i, txt in enumerate(["Entregable", "Detalle", "Frecuencia", "Criterio de aceptación"]):
        sow.rows[0].cells[i].text = txt
    for row in [
        ("Calendario editorial", "12 piezas/mes: 8 posts de Instagram, 2 reels, 2 artículos de blog", "Mensual, día 25", "Aprobado por la Empresa antes del día 1"),
        ("Artículos de blog", "2 artículos de 1.000–1.400 palabras, con palabra clave y enlaces internos", "Mensual", "Sin errores, con metadescripción, publicados"),
        ("Newsletter", "2 envíos al mes a la lista de la tienda", "Quincenal", "Programados en la herramienta de email"),
        ("Informe de resultados", "Alcance, tráfico desde contenidos, suscripciones nuevas, ventas atribuidas", "Mensual, día 5", "Entregado con los datos del mes anterior"),
        ("Reunión de seguimiento", "30 minutos por videollamada", "Quincenal", "Acta breve con próximos pasos"),
    ]:
        cells = sow.add_row().cells
        for i, txt in enumerate(row):
            cells[i].text = txt
    doc.add_paragraph()
    doc.add_paragraph("Fuera del alcance: fotografía de producto, gestión de anuncios de pago y atención al cliente.")
    doc.add_paragraph("Responsable en la Empresa: [nombre], que aprueba los entregables en un máximo de 3 días laborables.")

    doc.add_heading("Anexo II · Lista de revisión antes de firmar", level=1)
    for item in [
        "La modalidad (contractor) está confirmada con el test de clasificación y con tu asesoría.",
        "El contrato no fija horario, ni exclusividad, ni vacaciones a aprobar.",
        "La cesión de propiedad intelectual cubre todos los entregables del Anexo I.",
        "Confidencialidad y encargo de tratamiento de datos (RGPD) firmados.",
        "En España: tu asesoría ha revisado el IVA de servicios recibidos del extranjero (inversión del sujeto pasivo) y si procede retención de no residentes o basta el certificado de residencia fiscal de la Profesional para aplicar el convenio.",
        "Accesos con usuario propio y fecha de baja prevista.",
    ]:
        doc.add_paragraph(item, style="List Bullet")

    path = os.path.join(OUT, "contrato-servicios-contractor-orientativo.docx")
    doc.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  4 · Plan de incorporación (CSV importable en Notion)
# ══════════════════════════════════════════════════════════
def onboarding_csv() -> str:
    start = date(2027, 1, 11)  # lunes

    def d(offset: int) -> str:
        return (start + timedelta(days=offset)).isoformat()

    rows = []
    both = [
        ("Antes del día 1", -10, "Contrato firmado por las dos partes", "Responsable de contratación", "Plataforma de contratación"),
        ("Antes del día 1", -7, "Perfil, documentos y datos de cobro completos", "La persona", "Plataforma de contratación"),
        ("Antes del día 1", -5, "Cuenta de correo y chat creadas (usuario propio)", "Operaciones internas", "Google Workspace / Slack"),
        ("Antes del día 1", -5, "Accesos mínimos a herramientas, sin permisos de administración", "Operaciones internas", "Gestor de contraseñas"),
        ("Antes del día 1", -3, "Mensaje de bienvenida con hora en su zona horaria", "Responsable directo", "Correo"),
        ("Día 1", 0, "Llamada de bienvenida de 30 min en su horario", "Responsable directo", "Videollamada"),
        ("Día 1", 0, "Presentación al equipo y persona de referencia (buddy)", "Buddy", "Slack"),
        ("Día 1", 0, "Recorrido por el manual de cómo trabajamos", "Buddy", "Notion"),
        ("Semana 1", 4, "Primer entregable pequeño y visible", "La persona", "Notion"),
        ("Semana 1", 4, "Reunión 1:1 de cierre de semana", "Responsable directo", "Videollamada"),
        ("Mes 1", 14, "Objetivos de 30-60-90 días acordados por escrito", "Responsable directo", "Notion"),
        ("Mes 1", 28, "Revisión de los 30 días: qué va bien, qué falta", "Responsable directo", "Videollamada"),
    ]
    extra = {
        "Valentina R.": [
            ("Antes del día 1", -4, "Acceso de editora a la tienda y a redes (no propietaria)", "Operaciones internas", "Shopify / Meta Business"),
            ("Semana 1", 3, "Calendario editorial de febrero en borrador", "La persona", "Notion"),
            ("Mes 1", 24, "Primer informe mensual según el Anexo I", "La persona", "Notion"),
        ],
        "Tomás F.": [
            ("Antes del día 1", -6, "Equipo enviado o presupuesto aprobado", "Operaciones internas", "Plataforma de contratación"),
            ("Semana 1", 2, "Flujo de pedidos y devoluciones documentado", "La persona", "Notion"),
            ("Mes 1", 21, "Revisión del periodo de prueba con la fecha límite apuntada", "Responsable directo", "Calendario"),
        ],
    }
    modal = {"Valentina R.": "Contractor · Argentina · UTC−3", "Tomás F.": "EOR · Portugal · UTC+0"}
    for person in ("Valentina R.", "Tomás F."):
        for fase, off, task, owner, tool in sorted(both + extra[person], key=lambda x: x[1]):
            rows.append({
                "Tarea": task,
                "Fase": fase,
                "Persona": person,
                "Modalidad": modal[person],
                "Responsable": owner,
                "Fecha": d(off),
                "Herramienta": tool,
                "Estado": "Por hacer",
                "Notas": "Ejemplo: adapta la fecha a tu incorporación",
            })
    path = os.path.join(OUT, "plan-incorporacion-30-dias.csv")
    with open(path, "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    return path


# ══════════════════════════════════════════════════════════
#  5 · Fichas de país y checklist de cumplimiento (PDF)
# ══════════════════════════════════════════════════════════
def fichas_pdf() -> str:
    font, bold = "Helvetica", "Helvetica-Bold"
    try:
        pdfmetrics.registerFont(TTFont("Arial", "/System/Library/Fonts/Supplemental/Arial.ttf"))
        pdfmetrics.registerFont(TTFont("Arial-Bold", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"))
        font, bold = "Arial", "Arial-Bold"
    except Exception:
        pass
    ink = colors.HexColor("#161326")
    violet = colors.HexColor("#5b4bf5")
    amber = colors.HexColor("#8a5300")
    P = ParagraphStyle("p", fontName=font, fontSize=9.5, leading=13, textColor=ink, alignment=TA_LEFT)
    S = ParagraphStyle("s", parent=P, fontSize=8, leading=10.5, textColor=colors.HexColor("#55546a"))
    H1 = ParagraphStyle("h1", parent=P, fontName=bold, fontSize=20, leading=24, spaceAfter=6)
    H2 = ParagraphStyle("h2", parent=P, fontName=bold, fontSize=13, leading=16, spaceBefore=10, spaceAfter=6, textColor=violet)
    W = ParagraphStyle("w", parent=P, fontSize=8.5, leading=11.5, textColor=amber)

    def table(data, cols, head=True):
        tb = Table([[Paragraph(str(c), P if i or not head else ParagraphStyle("th", parent=P, fontName=bold, textColor=colors.white)) for c in row] for i, row in enumerate(data)], colWidths=cols, repeatRows=1 if head else 0)
        style = [
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#d9d6e8")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f7f6fb")]),
            ("TOPPADDING", (0, 0), (-1, -1), 3),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ]
        if head:
            style.append(("BACKGROUND", (0, 0), (-1, 0), ink))
        tb.setStyle(TableStyle(style))
        return tb

    story = [
        Paragraph("Fichas de país y checklist de cumplimiento", H1),
        Paragraph(f"45 MIN CHALLENGE · Contrata talento internacional sin abrir una oficina · revisado el {VERIFIED}", S),
        Spacer(1, 6),
        Paragraph(AVISO, W),
        Spacer(1, 8),
        Paragraph("Portugal · Tomás F. · empleo a través de EOR", H2),
        table([
            ["Tema", "Dato ilustrativo", "Comprueba en"],
            ["Seguridad social a cargo de la empresa", "TSU, tasa general de la entidad empleadora: 23,75 % del salario", "seg-social.pt"],
            ["Pagas", "14: doce mensualidades + subsidio de vacaciones + subsidio de Navidad (pueden prorratearse)", "Código do Trabalho"],
            ["Vacaciones", "22 días laborables al año", "Código do Trabalho"],
            ["Festivos", "Alrededor de 13–14 nacionales y uno municipal; mira el calendario del año", "Calendario oficial"],
            ["Periodo de prueba", "90 días con carácter general; más largo para puestos técnicos o de dirección", "Código do Trabalho, art. 112"],
            ["Preaviso de la empresa", "Entre 15 y 75 días según antigüedad, en los supuestos de despido que lo prevén", "Código do Trabalho"],
            ["Seguro de accidentes de trabajo", "Obligatorio para la empresa empleadora", "ACT · portal.act.gov.pt"],
            ["Ojo con el modelo", "En algunos países el EOR tiene límites (cesión de trabajadores, duración). Pide al proveedor que te explique por escrito cómo lo resuelve en Portugal", "Proveedor + asesoría"],
        ], [45 * mm, 85 * mm, 40 * mm]),
        Paragraph("Argentina · Valentina R. · contractor", H2),
        table([
            ["Tema", "Dato ilustrativo", "Comprueba en"],
            ["Cómo factura", "Como profesional dada de alta en ARCA (monotributo o régimen general), con factura de exportación de servicios", "arca.gob.ar + su contador"],
            ["Cobro en divisas", "Las reglas de cambio para cobros del exterior cambian a menudo: que lo confirme su contador", "BCRA / su banco"],
            ["Riesgo de clasificación", "La Ley de Contrato de Trabajo presume relación laboral cuando hay prestación de servicios (art. 23): evita horario, exclusividad y dirección diaria", "LCT 20.744"],
            ["Protección de datos", "La UE tiene decisión de adecuación para Argentina: comprueba su vigencia y documenta la transferencia", "Comisión Europea"],
        ], [45 * mm, 85 * mm, 40 * mm]),
        PageBreak(),
        Paragraph("España · lo que tiene que mirar Marea Cerámica", H2),
        table([
            ["Tema", "Dato ilustrativo", "Comprueba en"],
            ["IVA de servicios recibidos de fuera", "En servicios B2B de un proveedor no establecido suele aplicarse la inversión del sujeto pasivo: autorrepercutes el IVA en el modelo 303", "AEAT · sede.agenciatributaria.gob.es"],
            ["Retención de no residentes", "Con convenio de doble imposición (España–Argentina), pide el certificado de residencia fiscal de la persona: puede evitar la retención", "AEAT + asesoría"],
            ["Registro de pagos", "Guarda contrato, facturas y justificantes de pago de cada mes", "Tu contabilidad"],
        ], [45 * mm, 85 * mm, 40 * mm]),
        Spacer(1, 10),
        Paragraph("Checklist de cumplimiento · antes de enviar cada contrato", ParagraphStyle("h1b", parent=H1, fontSize=16, leading=20)),
        Paragraph("Marca cada casilla. Si una no la puedes marcar, no envíes todavía.", S),
        Spacer(1, 4),
    ]
    checks = [
        ("Modalidad", "Test de clasificación hecho; resultado anotado; modalidad confirmada con asesoría o con el equipo legal del proveedor."),
        ("Ficha del puesto", "País, dedicación, duración, forma de dirigir y entregables de 30 días por escrito."),
        ("Coste", "Coste total anual calculado en la calculadora y contrastado en una segunda calculadora pública."),
        ("Contrato · contractor", "Alcance (SOW) concreto, tarifa y moneda, sin horario ni exclusividad, cesión de propiedad intelectual."),
        ("Contrato · EOR", "Salario bruto anual, jornada, fecha de inicio, periodo de prueba, descripción del puesto y beneficios revisados."),
        ("Datos personales", "Encargo de tratamiento (art. 28 RGPD) si accede a datos de clientes; transferencia internacional documentada."),
        ("Permiso de trabajo", "La persona tiene derecho a trabajar en su país de residencia (lo verifica el proveedor en el caso del EOR)."),
        ("Fiscalidad en España", "IVA por inversión del sujeto pasivo y retenciones revisados con tu asesoría."),
        ("Accesos", "Cuentas con usuario propio, permisos mínimos y fecha prevista de baja."),
        ("Incorporación", "Plan de 30 días importado en tu gestor de tareas, buddy asignado y llamada del día 1 en su zona horaria."),
    ]
    rows = [["", "Punto", "Qué tiene que estar hecho"]] + [["☐", k, v] for k, v in checks]
    story.append(table(rows, [10 * mm, 40 * mm, 120 * mm]))
    story += [
        Spacer(1, 10),
        Paragraph("Fuentes oficiales", H2),
        Paragraph("Portugal: seg-social.pt · diariodarepublica.pt · portal.act.gov.pt. Argentina: arca.gob.ar · argentina.gob.ar/normativa. España: sede.agenciatributaria.gob.es · boe.es. UE: commission.europa.eu (decisiones de adecuación).", P),
        Spacer(1, 6),
        Paragraph("Las cifras cambian cada año y dependen del caso. Antes de decidir, confírmalas con una asesoría del país o con el equipo de cumplimiento de tu proveedor.", W),
    ]
    path = os.path.join(OUT, "fichas-pais-y-checklist-cumplimiento.pdf")
    SimpleDocTemplate(path, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=16 * mm, title="Fichas de país y checklist de cumplimiento", author="ActiveXRemote").build(story)
    return path


if __name__ == "__main__":
    for fn in (calculadora, matriz, contrato, onboarding_csv, fichas_pdf):
        print("OK", os.path.relpath(fn(), ROOT))
