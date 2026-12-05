#!/usr/bin/env python3
"""
Genera los descargables del challenge «Andorra: SL, residencia activa y el
10 % de sociedades e IRPF» (línea Global) en private/challenges/andorra-sl/.

    python3 scripts/challenges/andorra-sl/build.py

Caso de EJEMPLO, inventado: Iker Azcona (consultor de analítica de datos,
Bilbao) y su sociedad ficticia «Pirineu Data SL» (Escaldes-Engordany). Las
notas de la matriz son juicios del caso. Los importes marcados «supuesto»
no son datos de mercado: sustitúyelos por presupuestos escritos.

Datos comprobados el 4 de diciembre de 2026 en fuentes oficiales (Govern
d'Andorra, BOPA, CASS, Consell General, BOE, AEAT) o en la web del proveedor
que los publica. Es información general, no asesoramiento.

Archivos:
  1. costes-plazos-andorra-sl.xlsx          11 pestañas con fórmulas.
  2. guia-senior-andorra-sl.docx            Guía senior con fuentes.
  3. documentos-modelo-andorra.zip          Modelos (docx y md) para revisar.
  4. checklist-documentacion-andorra.csv    Apostillas, traducciones, validez.
  5. calendario-obligaciones-andorra.ics    23 eventos de 2027.
  6. calendario-obligaciones-andorra.csv    Las mismas fechas con fuente.
  7. prompts-andorra-sl.md                  Revisión de documentos y reuniones.
"""

from __future__ import annotations

import csv
import datetime as dt
import io
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "andorra-sl"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
INICIO = dt.date(2027, 1, 11)
DISCLAIMER = (
    "Información general comprobada el 04/12/2026 en fuentes oficiales y en la web de los proveedores. "
    "No es asesoramiento legal ni fiscal. Caso inventado (Iker Azcona, Pirineu Data SL). "
    "Confírmalo con una gestoría andorrana y con un asesor fiscal colegiado en España."
)

# ── Fuentes ───────────────────────────────────────────────
FUENTES = [
    ("Inversión extranjera", "Reglament d'inversió estrangera, de 9-4-2025 (BOPA núm. 43, 16-4-2025): 2 meses para resolver, silencio negativo, 6 meses para formalizar, 18 meses para acreditar actividad", "https://www.ccis.ad/wp-content/uploads/2025/04/Reglament-dinversio-estrangera.pdf"),
    ("Inmigración", "Ficha T2 G040 · reserva de residencia y trabajo por cuenta propia en inversión extranjera (participación > 34 %, cargo con dirección efectiva, comerç en 3 meses, AFA 50.000 €)", "https://www.govern.ad/documents/d/guest/t2g040-pdf"),
    ("Inmigración", "Ficha T2 FG027-2 (04/03/2026) · legislación aplicable, incluida la Llei 2/2026, de 22 de enero", "https://www.govern.ad/documents/d/guest/t2fg027-2"),
    ("Inmigración", "Llei 10/2018 · residencia por cuenta propia: 183 días al año", "https://www.consellgeneral.ad/fitxers/documents/lleis-2018/llei-10-2018-del-17-de-maig-qualificada-de-modificacio-de-la-llei-9-2012-del-31-de-maig-de-modificacio-de-la-llei-qualificada-d2019immigracio"),
    ("Inmigración", "Cupo 2026: reglamento de 11-3-2026, hasta 200 autorizaciones por cuenta propia con número fijo por modalidad (BOPA)", "https://www.bopa.ad/"),
    ("Inmigración", "Portal de trámites del Govern d'Andorra", "https://www.tramits.ad/"),
    ("CASS", "Complemento art. 99: salario mínimo 2026 1.525,33 €; base 25 % 668,13 €; cuota 146,99 €; ejemplo 85,72 €/mes", "https://www.cass.ad/sites/default/files/arxius/CASS_COMPLEMENT%20ART99%20COMPTE%20PROPI%20fitxa%2002-02-2026.pdf"),
    ("CASS", "Cuenta propia: bases 25 %–137,5 %, inicio de actividad al 25 % (CASS-0178), administradores 30 días tras la inscripción, base adaptativa", "https://www.cass.ad/sites/default/files/documentsvaris/CASS_Quadriptic%20compte%20propi.pdf"),
    ("CASS", "Cotizaciones por cuenta propia", "https://www.cass.ad/cotitzacions-del-treballadors-per-compte-propi"),
    ("Tasas", "ProGestió · tasas oficiales (denominación 5,69 €, inversión extranjera 300 €, inscripción SL 1.016,67 €; comprobadas por ellos en agosto de 2026) y plazos", "https://progestioandorra.com/en/company-formation-andorra/"),
    ("Tasas", "ProGestió · tasa anual de sociedad con actividad 214,21 €", "https://progestioandorra.com/en/sl-company-andorra/"),
    ("Tasas", "Andorre Gestoria · notaría 500–3.000 € + IGI; capital SL 3.000 €", "https://andorregestoria.fr/en/prix-creation-societe-andorre"),
    ("Impuestos", "Llei 95/2010 del impuesto sobre sociedades (tipo general 10 %)", "https://www.consellgeneral.ad/fitxers/documents/lleis-2010/llei-95-2010.pdf"),
    ("Impuestos", "Llei 5/2014 del IRPF (10 %, mínimo exento 24.000 €, bonificación hasta 40.000 €)", "https://www.consellgeneral.ad/ca/arxiu/arxiu-de-lleis-i-textos-aprovats-en-legislatures-anteriors/vi-legislatura-2011-2015/copy_of_lleis-aprovades/llei-5-2014-del-24-d2019abril-de-l2019impost-sobre-la-renda-de-les-persones-fisiques/at_download/PDF"),
    ("Impuestos", "Govern d'Andorra · impuestos, tasas y aduana (IGI tipo general 4,5 %)", "https://www.govern.ad/ca/tematiques/impostos-taxes-i-duana"),
    ("Calendario", "CCIS · calendario fiscal (IGI semestral < 250.000 €, IS en julio, pago a cuenta en septiembre, IRPF 1/4–30/9)", "https://www.ccis.ad/wp-content/uploads/2025/03/Calendari-Fiscal-2025.pdf"),
    ("España", "Convenio España–Andorra para evitar la doble imposición (BOE 7-12-2015)", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-13248"),
    ("España", "Orden HFP/115/2023, jurisdicciones no cooperativas (consolidada con la Orden HAC/649/2026)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("España", "Ley 27/2014 del Impuesto sobre Sociedades (art. 8: sede de dirección efectiva)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("España", "Ley 35/2006 del IRPF (art. 8.2, 9 y 95 bis)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("España", "Directrices del Plan Anual de Control Tributario 2026 (simulación de residencia)", "https://www.boe.es/buscar/act.php?id=BOE-A-2026-5843"),
    ("España", "AEAT · modelo 030 (cambio de domicilio y residencia)", "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G321.shtml"),
]

# ── Estilos ───────────────────────────────────────────────
AMBER = "CA8A04"
DARK = "854D0E"
GREEN = "107C41"
F_TITLE = Font(bold=True, size=16, color=DARK)
F_SUB = Font(italic=True, size=10, color="6C6880")
F_HEAD = Font(bold=True, color="FFFFFF")
F_BOLD = Font(bold=True)
FILL_HEAD = PatternFill("solid", fgColor=DARK)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_CALC = PatternFill("solid", fgColor="F3F2F8")
FILL_OK = PatternFill("solid", fgColor="E7F6F3")
FILL_BAD = PatternFill("solid", fgColor="FDECEA")
THIN = Side(style="thin", color="E3E1EC")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
WRAP = Alignment(wrap_text=True, vertical="top")


def title(ws, text, sub):
    ws["A1"] = text
    ws["A1"].font = F_TITLE
    ws["A2"] = sub
    ws["A2"].font = F_SUB


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font = F_HEAD
        c.fill = FILL_HEAD
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BORDER


def widths(ws, ws_widths):
    for col, w in ws_widths.items():
        ws.column_dimensions[col].width = w


def box(c, fill=None, fmt=None, bold=False):
    c.border = BORDER
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = F_BOLD
    c.alignment = Alignment(wrap_text=True, vertical="center")


def build_xlsx():
    wb = Workbook()

    # 1 · Instrucciones
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Andorra: SL, residencia activa y el 10 % · costes y plazos", DISCLAIMER)
    lines = [
        "Cómo se usa:",
        "1. Requisitos: responde Sí/No. Un No en rojo significa que Andorra probablemente no es para ti.",
        "2. Supuestos: celdas amarillas = tus datos (facturación, gastos, salario, gestoría, vivienda, base CASS).",
        "3. Año1 y Siguientes: costes por concepto con su fuente. Lo «supuesto» no es dato de mercado: pon tu presupuesto.",
        "4. Impuestos: IS e IRPF aproximados (sin deducciones). Confírmalo con tu gestoría.",
        "5. Cronograma: cambia la fecha de inicio en C3 y revisa los plazos oficiales.",
        "6. Matriz y Escenarios: reparte 100 puntos de peso; las notas 1–5 son juicios del caso.",
        "7. CASS: calculadora de la cuota con las bases de 2026.",
        "8. Fuentes: cada dato con su URL. Comprobadas el " + VERIFIED + ".",
        "",
        "Colores: amarillo = entrada · gris = cálculo · verde/rojo = semáforo.",
        "En Google Sheets o Excel en español las funciones se traducen solas (SUMPRODUCT → SUMAPRODUCTO, INDEX → INDICE, MATCH → COINCIDIR).",
    ]
    for i, l in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=l).alignment = WRAP
    ws.column_dimensions["A"].width = 120

    # 2 · Requisitos
    ws = wb.create_sheet("Requisitos")
    title(ws, "¿Te sirve Andorra? Responde Sí o No en la columna C", "Si algún requisito sale «No», lee «Cuándo no conviene» en la guía.")
    header(ws, 3, ["Requisito", "Por qué", "¿Lo cumples?", "Semáforo", "Fuente"])
    reqs = [
        ("Vivirás en Andorra al menos 183 días al año", "Requisito de la residencia por cuenta propia", "Llei 10/2018"),
        ("Dirigirás la sociedad desde Andorra (decides y firmas allí)", "Si no, la SL puede ser residente en España (art. 8 LIS)", "Ley 27/2014"),
        ("Tendrás más del 34 % de la sociedad", "Requisito del expediente de inversión extranjera", "Ficha T2 G040"),
        ("Serás administrador con dirección efectiva", "Requisito del expediente", "Ficha T2 G040"),
        ("Tienes 50.000 € para la AFA (posiblemente no reembolsables)", "Requisito del expediente; confírmalo", "Ficha T2 G040 · Llei 2/2026"),
        ("Tienes alojamiento con contrato o escritura", "Requisito del expediente (habitabilidad)", "Ficha T2 G040"),
        ("Tu centro de intereses económicos saldrá de España", "Art. 9 LIRPF", "Ley 35/2006"),
        ("Tienes colchón para el primer año (costes + vivienda)", "Ver Año1", "Esta hoja"),
    ]
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ws.add_data_validation(dv)
    for i, (k, why, src) in enumerate(reqs, start=4):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=why)
        c = ws.cell(row=i, column=3, value="Sí")
        box(c, FILL_IN)
        dv.add(c)
        ws.cell(row=i, column=4, value=f'=IF(C{i}="Sí","OK","Revisa")')
        ws.cell(row=i, column=5, value=src)
        for col in (1, 2, 4, 5):
            box(ws.cell(row=i, column=col), FILL_CALC if col == 4 else None)
    last = 3 + len(reqs)
    ws.cell(row=last + 2, column=1, value="Resultado").font = F_BOLD
    ws.cell(row=last + 2, column=3, value=f'=IF(COUNTIF(C4:C{last},"No")=0,"Puede servirte: sigue","No te sirve todavía")')
    box(ws.cell(row=last + 2, column=3), FILL_CALC, bold=True)
    ws.conditional_formatting.add(f"D4:D{last}", CellIsRule(operator="equal", formula=['"OK"'], fill=FILL_OK))
    ws.conditional_formatting.add(f"D4:D{last}", CellIsRule(operator="equal", formula=['"Revisa"'], fill=FILL_BAD))
    ws.conditional_formatting.add(f"C4:C{last}", CellIsRule(operator="equal", formula=['"No"'], fill=FILL_BAD))
    widths(ws, {"A": 58, "B": 52, "C": 14, "D": 12, "E": 28})

    # 3 · Supuestos
    ws = wb.create_sheet("Supuestos")
    title(ws, "Supuestos del caso (Iker Azcona, inventado)", "Amarillo = tus datos. «Supuesto» = no es dato de mercado.")
    header(ws, 3, ["Concepto", "", "Valor", "Unidad", "Origen"])
    sup = [
        ("Facturación anual prevista", 140000, "€", "Caso"),
        ("Gastos operativos de la SL", 18000, "€", "Caso"),
        ("Salario del administrador", 40000, "€", "Caso"),
        ("Tipo del impuesto sobre sociedades", 0.10, "%", "Llei 95/2010"),
        ("IRPF: mínimo exento", 24000, "€", "Llei 5/2014"),
        ("IRPF: límite del tramo bonificado", 40000, "€", "Llei 5/2014"),
        ("IRPF: tipo efectivo del tramo bonificado", 0.05, "%", "10 % con bonificación del 50 %"),
        ("IRPF: tipo general", 0.10, "%", "Llei 5/2014"),
        ("IGI tipo general", 0.045, "%", "Govern d'Andorra"),
        ("Gestoría contable al mes (sin IGI)", 200, "€", "SUPUESTO: pide presupuesto"),
        ("Vivienda al mes", 1300, "€", "SUPUESTO del caso, no dato de mercado"),
        ("Base CASS del año 1 (% del salario global medio)", 0.25, "%", "CASS · inicio de actividad"),
        ("Base CASS de los años siguientes", 1.00, "%", "CASS · por defecto 100 %"),
        ("Salario global medio 2026 (base 100 %)", 2672.52, "€/mes", "CASS: 668,13 / 25 %"),
        ("Tipo de cotización CASS", 0.22, "%", "CASS: 146,99 / 668,13"),
        ("Salario mínimo oficial 2026", 1525.33, "€/mes", "CASS"),
        ("Tipo del complemento art. 99", 0.10, "%", "CASS"),
        ("Aportación a la AFA", 50000, "€", "Ficha T2 G040 · confírmalo si es reembolsable"),
        ("Capital social mínimo SL", 3000, "€", "Proveedores · Llei de societats"),
    ]
    for i, (k, v, u, o) in enumerate(sup, start=4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=3, value=v)
        box(c, FILL_IN, "0.0%" if u == "%" else EUR if u.startswith("€") else None)
        ws.cell(row=i, column=4, value=u)
        ws.cell(row=i, column=5, value=o)
        for col in (1, 4, 5):
            box(ws.cell(row=i, column=col))
    widths(ws, {"A": 48, "B": 2, "C": 16, "D": 9, "E": 46})
    # Referencias rápidas: C4 facturación … C22 capital

    # 4 · Año 1
    ws = wb.create_sheet("Año1")
    title(ws, "Coste del año 1", "Únicos + funcionamiento. La AFA y el capital, aparte (caja).")
    header(ws, 3, ["Concepto", "Tipo", "Importe", "Fuente u origen"])
    a1 = [
        ("Reserva de denominación", "Único", 5.69, "Tasa oficial (tabla de ProGestió)"),
        ("Autorización de inversión extranjera", "Único", 300, "Tasa oficial (tabla de ProGestió)"),
        ("Inscripción de la SL en el Registre de Societats", "Único", 1016.67, "Tasa oficial (tabla de ProGestió)"),
        ("Notaría: escritura de constitución", "Único", 1000, "SUPUESTO dentro del rango 500–3.000 € + IGI (Andorre Gestoria)"),
        ("Antecedentes, apostillas y traducciones", "Único", 150, "SUPUESTO: pide precio"),
        ("Honorarios de gestoría por el alta", "Único", 2000, "SUPUESTO: nadie publica precio cerrado"),
        ("Tasas de inmigración", "Único", 0, "Confírmalo con el Servei d'Immigració"),
        ("CASS año 1 (base 25 % + complemento) × 12", "Anual", "=CASS!C12*12", "CASS 2026"),
        ("Gestoría contable × 12 con IGI", "Anual", "=Supuestos!C13*12*(1+Supuestos!C12)", "Supuestos"),
        ("Tasa anual de la sociedad con actividad", "Anual", 214.21, "ProGestió"),
        ("Impuesto de radicación del Comú", "Anual", 0, "Confírmalo con tu Comú"),
    ]
    for i, (k, tp, v, src) in enumerate(a1, start=4):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=tp)
        c = ws.cell(row=i, column=3, value=v)
        box(c, FILL_CALC if isinstance(v, str) else FILL_IN, EUR)
        ws.cell(row=i, column=4, value=src)
        for col in (1, 2, 4):
            box(ws.cell(row=i, column=col))
    n = 3 + len(a1)
    rows = [
        ("Puesta en marcha (únicos)", f'=SUMIF(B4:B{n},"Único",C4:C{n})'),
        ("Funcionamiento del año 1", f'=SUMIF(B4:B{n},"Anual",C4:C{n})'),
        ("Total año 1 sin AFA ni capital", f"=C{n+2}+C{n+3}"),
        ("Caja: capital social", "=Supuestos!C22"),
        ("Caja: AFA", "=Supuestos!C21"),
        ("Caja total necesaria", f"=C{n+4}+C{n+5}+C{n+6}"),
        ("Vivienda del año (aparte)", "=Supuestos!C14*12"),
    ]
    for j, (k, f) in enumerate(rows, start=n + 2):
        ws.cell(row=j, column=1, value=k).font = F_BOLD
        box(ws.cell(row=j, column=3, value=f), FILL_CALC, EUR, bold=True)
    widths(ws, {"A": 50, "B": 10, "C": 16, "D": 60})

    # 5 · Siguientes
    ws = wb.create_sheet("Siguientes")
    title(ws, "Coste de cada año siguiente", "La CASS pasa a la base elegida (100 % por defecto).")
    header(ws, 3, ["Concepto", "", "Importe", "Fuente u origen"])
    sg = [
        ("CASS a la base de Supuestos!C16 × 12", "=CASS!C15*12", "CASS 2026 (cambia cada año)"),
        ("Gestoría contable × 12 con IGI", "=Supuestos!C13*12*(1+Supuestos!C12)", "Supuestos"),
        ("Tasa anual de la sociedad con actividad", 214.21, "ProGestió"),
        ("Impuesto de radicación del Comú", 0, "Confírmalo"),
        ("Renovación de la residencia", 0, "Confírmalo con el Servei d'Immigració"),
    ]
    for i, (k, v, src) in enumerate(sg, start=4):
        ws.cell(row=i, column=1, value=k)
        box(ws.cell(row=i, column=3, value=v), FILL_CALC if isinstance(v, str) else FILL_IN, EUR)
        ws.cell(row=i, column=4, value=src)
        box(ws.cell(row=i, column=1))
        box(ws.cell(row=i, column=4))
    ws.cell(row=10, column=1, value="Total de cada año siguiente").font = F_BOLD
    box(ws.cell(row=10, column=3, value="=SUM(C4:C8)"), FILL_CALC, EUR, bold=True)
    ws.cell(row=12, column=1, value="Comparación").font = F_BOLD
    ws.cell(row=13, column=1, value="Año 1 (sin AFA ni capital)")
    box(ws.cell(row=13, column=3, value="='Año1'!C18"), FILL_CALC, EUR)
    ws.cell(row=14, column=1, value="Año 2 y siguientes")
    box(ws.cell(row=14, column=3, value="=C10"), FILL_CALC, EUR)
    chart = BarChart()
    chart.title = "Coste anual sin AFA ni capital"
    chart.y_axis.title = "€"
    chart.add_data(Reference(ws, min_col=3, min_row=13, max_row=14), titles_from_data=False)
    chart.set_categories(Reference(ws, min_col=1, min_row=13, max_row=14))
    chart.legend = None
    chart.height, chart.width = 7, 14
    ws.add_chart(chart, "F3")
    widths(ws, {"A": 46, "B": 2, "C": 16, "D": 40})

    # 6 · Impuestos
    ws = wb.create_sheet("Impuestos")
    title(ws, "Impuestos aproximados del caso", "Sin deducciones ni bonificaciones: el tipo efectivo real lo calcula tu gestoría.")
    imp = [
        ("Facturación", "=Supuestos!C4"),
        ("Gastos operativos", "=Supuestos!C5"),
        ("Salario del administrador", "=Supuestos!C6"),
        ("Beneficio de la SL", "=C3-C4-C5"),
        ("Impuesto sobre sociedades", "=MAX(0,C6)*Supuestos!C7"),
        ("IRPF del salario (aprox.)", "=MAX(0,MIN(C5,Supuestos!C9)-Supuestos!C8)*Supuestos!C10+MAX(0,C5-Supuestos!C9)*Supuestos!C11"),
        ("Total impuestos del año", "=C7+C8"),
        ("", None),
        ("IGI tipo general (si facturas en Andorra)", "=Supuestos!C12"),
        ("Tipo efectivo total sobre la facturación", "=C9/C3"),
    ]
    for i, (k, f) in enumerate(imp, start=3):
        ws.cell(row=i, column=1, value=k)
        if f is not None:
            c = ws.cell(row=i, column=3, value=f)
            box(c, FILL_CALC, "0.0%" if i in (11, 12) else EUR, bold=i in (7, 8, 9))
            box(ws.cell(row=i, column=1))
    ws["A15"] = "Notas"
    ws["A15"].font = F_BOLD
    notes = [
        "IS: tipo general del 10 % (Llei 95/2010). Las deducciones pueden bajarlo; pregunta por la tributación mínima y las deducciones aplicables.",
        "IRPF: 10 % con mínimo exento de 24.000 € y bonificación del 50 % de la cuota hasta 40.000 € (Llei 5/2014). Las cotizaciones a la CASS y otras reducciones no se restan aquí.",
        "Dividendos de la SL: pregunta a tu gestoría cómo tributan en el IRPF andorrano antes de decidir salario o dividendo.",
        "IGI 4,5 %: pregunta dónde se localizan tus servicios si facturas a empresas de fuera de Andorra.",
    ]
    for i, nline in enumerate(notes, start=16):
        ws.cell(row=i, column=1, value=nline).alignment = WRAP
        ws.merge_cells(start_row=i, start_column=1, end_row=i, end_column=4)
        ws.row_dimensions[i].height = 32
    widths(ws, {"A": 50, "B": 2, "C": 18, "D": 40})

    # 7 · Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día", "Cambia la fecha de inicio en C3. Los plazos «oficiales» vienen de la norma; las fechas del caso son supuestos.")
    ws["A3"] = "Fecha de inicio (D+0)"
    ws["A3"].font = F_BOLD
    box(ws.cell(row=3, column=3, value=INICIO), FILL_IN, "DD/MM/YYYY")
    header(ws, 5, ["Día", "Paso", "Fecha", "Quién", "Plazo oficial", "Fecha límite", "Fuente"])
    crono = [
        (0, "Reserva de denominación y solicitud de inversión extranjera", "Gestoría", "Resolución en 2 meses; sin respuesta, denegada", 60, "Reglament IE 2025"),
        (0, "Pedir antecedentes penales apostillados (España y países de residencia)", "Tú", "Menos de 3 meses al presentar", 90, "Ficha T2 G040"),
        (3, "Reserva de autorización de residencia por cuenta propia (cupo)", "Tú / gestoría", "6 meses para completar el expediente", 183, "Ficha T2 G040"),
        (10, "Primera reunión con dos bancos y dossier KYC", "Tú", "—", None, "—"),
        (30, "Autorización de inversión extranjera recibida (supuesto)", "Ministerio", "Formalizar en 6 meses (prórroga máx. 3)", 183, "Reglament IE 2025"),
        (33, "Certificado bancario del depósito de 3.000 €", "Banco", "—", None, "—"),
        (35, "Escritura de constitución en notaría", "Notaría", "—", None, "—"),
        (40, "Inscripción en el Registre de Societats y alta tributaria", "Gestoría", "Comunicar la inversión al Registre d'Inversions Estrangeres en 15 días hábiles", 21, "Reglament IE 2025"),
        (42, "Contrato de alquiler firmado (habitabilidad)", "Tú", "—", None, "Ficha T2 G040"),
        (45, "Solicitud de residencia + justificante AFA 50.000 €", "Tú / gestoría", "Comerç inscrito en 3 meses desde esta solicitud", 90, "Ficha T2 G040"),
        (45, "Solicitud del comerç en el Comú", "Gestoría", "2–3 semanas (ProGestió)", 21, "ProGestió"),
        (65, "Comerç inscrito", "Comú", "—", None, "—"),
        (70, "Alta en la CASS: CASS-0055, CASS-0178 (25 %) y CASS-0187 (complemento)", "Tú / gestoría", "Administradores: 30 días desde la inscripción", 30, "CASS"),
        (80, "Resolución de residencia y cita para la tarjeta (supuesto)", "Immigració", "Confírmalo", None, "—"),
        (85, "Mudanza e inscripción en el cens del Comú", "Tú", "—", None, "—"),
        (85, "España: modelo 030 (domicilio en Andorra, no residente)", "Tú", "3 meses desde el cambio", 90, "AEAT"),
        (365, "Fin de la base reducida de la CASS: pasa a la base elegida", "CASS", "12 meses desde el inicio", None, "CASS"),
        (548, "Acreditar actividad económica efectiva (cuentas, balance)", "Gestoría", "18 meses desde la formalización", None, "Reglament IE 2025"),
    ]
    for i, (dd, paso, who, plazo, lim, src) in enumerate(crono, start=6):
        ws.cell(row=i, column=1, value=dd)
        ws.cell(row=i, column=2, value=paso)
        ws.cell(row=i, column=3, value=f"=$C$3+A{i}").number_format = "DD/MM/YYYY"
        ws.cell(row=i, column=4, value=who)
        ws.cell(row=i, column=5, value=plazo)
        if lim:
            ws.cell(row=i, column=6, value=f"=C{i}+{lim}").number_format = "DD/MM/YYYY"
        ws.cell(row=i, column=7, value=src)
        for col in range(1, 8):
            box(ws.cell(row=i, column=col), FILL_IN if col == 1 else FILL_CALC if col in (3, 6) else None, "DD/MM/YYYY" if col in (3, 6) else None)
    endr = 5 + len(crono)
    ws.cell(row=endr + 2, column=1, value="Control").font = F_BOLD
    ws.cell(row=endr + 3, column=2, value="¿Los antecedentes (D+0) siguen vigentes al presentar la reserva de cupo?")
    box(ws.cell(row=endr + 3, column=3, value='=IF(C8<=F7,"Vigentes","Caducados: pídelos más tarde")'), FILL_CALC, bold=True)
    ws.cell(row=endr + 4, column=2, value="¿La escritura está dentro de los 6 meses de la autorización?")
    box(ws.cell(row=endr + 4, column=3, value='=IF(C12<=F10,"Dentro de plazo","Fuera de plazo")'), FILL_CALC, bold=True)
    ws.conditional_formatting.add(f"C{endr+3}:C{endr+4}", FormulaRule(formula=[f'OR(C{endr+3}="Vigentes",C{endr+3}="Dentro de plazo")'], fill=FILL_OK))
    widths(ws, {"A": 7, "B": 62, "C": 30, "D": 14, "E": 46, "F": 14, "G": 20})

    # 8 · Matriz
    ws = wb.create_sheet("Matriz")
    title(ws, "Matriz ponderada: Andorra frente a las alternativas", "Notas 1–5 = juicios del caso inventado. Pon las tuyas.")
    opciones = ["Andorra: SL + residencia", "España: autónomo", "España: SL", "SL andorrana sin mudarte"]
    header(ws, 3, ["Criterio", "Peso"] + opciones + ["Por qué (caso)"])
    crit = [
        ("Fiscalidad total", 35, [5, 1, 2, 3], "Andorra 10 % IS / IRPF máx. 10 %; sin mudarte, riesgo de residencia en España"),
        ("Coste y barrera de entrada", 10, [2, 5, 4, 3], "AFA 50.000 €, CASS y gestoría"),
        ("Vida y entorno", 20, [4, 4, 4, 4], "Preferencia personal del caso"),
        ("Trámites y plazos", 5, [2, 5, 4, 2], "Inversión extranjera + cupo + inmigración"),
        ("Banca y cobros", 10, [3, 5, 5, 2], "KYC exigente en Andorra"),
        ("Seguridad jurídica y riesgo", 20, [4, 5, 5, 1], "Sin mudarse: sede de dirección efectiva en España"),
    ]
    dvw = DataValidation(type="whole", operator="between", formula1="0", formula2="100")
    dvn = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ws.add_data_validation(dvw)
    ws.add_data_validation(dvn)
    for i, (k, w, notas, why) in enumerate(crit, start=4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=2, value=w)
        box(c, FILL_IN)
        dvw.add(c)
        for j, nv in enumerate(notas):
            cc = ws.cell(row=i, column=3 + j, value=nv)
            box(cc, FILL_IN)
            dvn.add(cc)
        ws.cell(row=i, column=7, value=why)
        box(ws.cell(row=i, column=1))
        box(ws.cell(row=i, column=7))
    ws["A10"] = "Suma de pesos"
    box(ws.cell(row=10, column=2, value="=SUM(B4:B9)"), FILL_CALC, bold=True)
    ws["A11"] = "Control"
    box(ws.cell(row=11, column=2, value='=IF(B10=100,"OK","Tiene que sumar 100")'), FILL_CALC)
    ws.conditional_formatting.add("B10", CellIsRule(operator="notEqual", formula=["100"], fill=FILL_BAD))
    ws["A12"] = "Nota ponderada"
    ws["A12"].font = F_BOLD
    for j in range(4):
        col = "CDEF"[j]
        box(ws.cell(row=12, column=3 + j, value=f"=SUMPRODUCT($B$4:$B$9,{col}4:{col}9)/100"), FILL_CALC, "0.00", bold=True)
    ws["A13"] = "Ganador"
    ws["A13"].font = F_BOLD
    box(ws.cell(row=13, column=3, value="=INDEX($C$3:$F$3,MATCH(MAX(C12:F12),C12:F12,0))"), FILL_OK, bold=True)
    ws["A14"] = "Ventaja sobre el segundo"
    box(ws.cell(row=14, column=3, value="=LARGE(C12:F12,1)-LARGE(C12:F12,2)"), FILL_CALC, "0.00")
    ws["A15"] = "Lectura"
    box(ws.cell(row=15, column=3, value='=IF(C14<0.2,"Ajustada: pregunta más","Ventaja clara")'), FILL_CALC)
    widths(ws, {"A": 30, "B": 8, "C": 20, "D": 18, "E": 14, "F": 22, "G": 60})

    # 9 · Escenarios
    ws = wb.create_sheet("Escenarios")
    title(ws, "Escenarios de pesos", "¿Cambia el ganador si cambian tus prioridades?")
    header(ws, 3, ["Criterio", "Base", "Vida primero", "Coste mínimo"])
    esc = [(35, 20, 25), (10, 10, 30), (20, 35, 15), (5, 5, 10), (10, 10, 10), (20, 20, 10)]
    for i, (c0, (b, v, cm)) in enumerate(zip(crit, esc), start=4):
        ws.cell(row=i, column=1, value=c0[0])
        for j, val in enumerate((b, v, cm)):
            box(ws.cell(row=i, column=2 + j, value=val), FILL_IN)
        box(ws.cell(row=i, column=1))
    ws["A10"] = "Suma"
    for j in range(3):
        col = "BCD"[j]
        box(ws.cell(row=10, column=2 + j, value=f"=SUM({col}4:{col}9)"), FILL_CALC)
    header(ws, 12, ["Opción", "Base", "Vida primero", "Coste mínimo"])
    for oi in range(4):
        r = 13 + oi
        mcol = "CDEF"[oi]
        ws.cell(row=r, column=1, value=f"=Matriz!{mcol}3")
        for j in range(3):
            col = "BCD"[j]
            box(ws.cell(row=r, column=2 + j, value=f"=SUMPRODUCT({col}$4:{col}$9,Matriz!{mcol}$4:{mcol}$9)/100"), FILL_CALC, "0.00")
        box(ws.cell(row=r, column=1))
    ws["A18"] = "Ganador"
    ws["A18"].font = F_BOLD
    for j in range(3):
        col = "BCD"[j]
        box(ws.cell(row=18, column=2 + j, value=f"=INDEX($A$13:$A$16,MATCH(MAX({col}13:{col}16),{col}13:{col}16,0))"), FILL_OK, bold=True)
    widths(ws, {"A": 30, "B": 22, "C": 22, "D": 22})

    # 10 · CASS
    ws = wb.create_sheet("CASS")
    title(ws, "Calculadora de la CASS por cuenta propia (bases 2026)", "Fuente: cass.ad. Las bases y el salario mínimo cambian cada año.")
    cass = [
        ("Salario global medio (base 100 %)", "=Supuestos!C17", EUR),
        ("Tipo de cotización", "=Supuestos!C18", "0.0%"),
        ("Base del año 1 (%)", "=Supuestos!C15", "0.0%"),
        ("Base del año 1 (€/mes)", "=ROUND(C3*C5,2)", EUR),
        ("Cuota del año 1 (€/mes)", "=ROUND(C6*C4,2)", EUR),
        ("Salario mínimo oficial", "=Supuestos!C19", EUR),
        ("Complemento art. 99 (€/mes)", "=IF(C6<C8,ROUND((C8-C6)*Supuestos!C20,2),0)", EUR),
        ("¿Pides el complemento? (Sí/No)", "Sí", None),
        ("Total CASS año 1 (€/mes)", '=C7+IF(C10="Sí",C9,0)', EUR),
        ("", None, None),
        ("Base de los años siguientes (%)", "=Supuestos!C16", "0.0%"),
        ("Cuota de los años siguientes (€/mes)", "=ROUND(C3*C13*C4,2)", EUR),
    ]
    for i, (k, f, fmt) in enumerate(cass, start=3):
        ws.cell(row=i, column=1, value=k)
        if f is not None:
            box(ws.cell(row=i, column=3, value=f), FILL_IN if i == 10 else FILL_CALC, fmt, bold=i in (11, 14))
            box(ws.cell(row=i, column=1))
    # Las otras pestañas usan CASS!C12 (total año 1) y CASS!C15: se dejan como alias.
    ws["A16"] = "Alias para otras pestañas"
    ws["A16"].font = F_SUB
    ws.cell(row=12, column=3, value="=C11")
    box(ws.cell(row=12, column=3), FILL_CALC, EUR)
    ws.cell(row=12, column=1, value="Total año 1 (alias)")
    ws.cell(row=15, column=3, value="=C14")
    box(ws.cell(row=15, column=3), FILL_CALC, EUR)
    ws.cell(row=15, column=1, value="Cuota siguientes (alias)")
    ws["A18"] = "Cifras publicadas por la CASS para 2026: base 25 % = 668,13 €; cuota 146,99 €; complemento 85,72 €; salario mínimo 1.525,33 €."
    ws["A18"].alignment = WRAP
    dvs = DataValidation(type="list", formula1='"Sí,No"')
    ws.add_data_validation(dvs)
    dvs.add("C10")
    widths(ws, {"A": 48, "B": 2, "C": 16})

    # 11 · Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedor", "Comprobadas el " + VERIFIED + ". Vuelve a mirarlas antes de pagar.")
    header(ws, 3, ["Tema", "Dato", "URL", "Comprobado"])
    for i, (tema, dato, url) in enumerate(FUENTES, start=4):
        ws.cell(row=i, column=1, value=tema)
        ws.cell(row=i, column=2, value=dato).alignment = WRAP
        c = ws.cell(row=i, column=3, value=url)
        c.hyperlink = url
        c.font = Font(color="0B57D0", underline="single")
        ws.cell(row=i, column=4, value=VERIFIED)
        for col in range(1, 5):
            ws.cell(row=i, column=col).border = BORDER
        ws.row_dimensions[i].height = 32
    widths(ws, {"A": 14, "B": 80, "C": 70, "D": 12})

    for s in wb.worksheets:
        s.freeze_panes = "A4" if s.title not in ("Instrucciones",) else None
    path = OUT / "costes-plazos-andorra-sl.xlsx"
    wb.save(path)
    return path


# ── Comprobación de las cifras (lo mismo que calculan las fórmulas) ──
def check_numbers():
    unicos = 5.69 + 300 + 1016.67 + 1000 + 150 + 2000
    cass1 = round(round(2672.52 * 0.25, 2) * 0.22, 2) + round((1525.33 - round(2672.52 * 0.25, 2)) * 0.10, 2)
    cass100 = round(2672.52 * 1.0 * 0.22, 2)
    gest = 200 * 12 * 1.045
    y1 = cass1 * 12 + gest + 214.21
    ys = cass100 * 12 + gest + 214.21
    beneficio = 140000 - 18000 - 40000
    irpf = max(0, min(40000, 40000) - 24000) * 0.05
    assert round(unicos, 2) == 4472.36, unicos
    assert round(cass1, 2) == 232.71, cass1
    assert round(cass100, 2) == 587.95, cass100
    assert round(y1, 2) == 5514.73, y1
    assert round(ys, 2) == 9777.61, ys
    assert beneficio == 82000 and irpf == 800
    w = [35, 10, 20, 5, 10, 20]
    notas = [[5, 1, 2, 3], [2, 5, 4, 3], [4, 4, 4, 4], [2, 5, 4, 2], [3, 5, 5, 2], [4, 5, 5, 1]]
    res = [round(sum(notas[c][o] * w[c] for c in range(6)) / 100, 2) for o in range(4)]
    assert res == [3.95, 3.4, 3.6, 2.65], res


# ── DOCX ──────────────────────────────────────────────────
def shade(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcPr.append(shd)


def table(doc, head, rows, widths_cm=None):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        r = c.paragraphs[0].add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(c, DARK)
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = str(v)
    if widths_cm:
        for row in t.rows:
            for i, w in enumerate(widths_cm):
                row.cells[i].width = Cm(w)
    for row in t.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(9)
    doc.add_paragraph()
    return t


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]
    c.text = text
    shade(c, fill)
    for p in c.paragraphs:
        for r in p.runs:
            r.font.size = Pt(9.5)
    doc.add_paragraph()


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def numbered(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Number")


def new_doc():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2)
        s.top_margin = s.bottom_margin = Cm(1.8)
    return doc


def build_docx():
    doc = new_doc()
    doc.add_heading("Andorra: SL, residencia activa y el 10 %", 0)
    doc.add_paragraph("Guía senior · 45 MIN CHALLENGE · línea Global · ActiveXRemote")
    note(doc, DISCLAIMER)

    doc.add_heading("1. Cuándo NO te conviene", 1)
    bullets(doc, [
        "Si vas a seguir viviendo en España. Una sociedad registrada en Andorra pero dirigida desde España puede ser residente fiscal en España (art. 8 de la Ley 27/2014 del Impuesto sobre Sociedades) y tú seguirás tributando en España por tu renta mundial (art. 9 LIRPF).",
        "Si no vas a vivir en Andorra al menos 183 días al año: es requisito de la residencia por cuenta propia (Llei 10/2018) y la base de tu residencia fiscal allí.",
        "Si no puedes inmovilizar o aportar 50.000 € en la AFA, más 3.000 € de capital y el colchón del primer año (vivienda incluida).",
        "Si tus clientes, tu familia y tu vida siguen en España: centro de intereses económicos y presunción familiar del art. 9 LIRPF.",
        "Si buscas «no pagar»: el intercambio automático de información (CRS) existe y la AEAT cita en su plan de control de 2026 la simulación de residencia fuera de España.",
        "Si tu actividad necesita sustancia que no vas a tener: oficina o domicilio real, decisiones en Andorra y actividad efectiva acreditable a los 18 meses.",
    ])

    doc.add_heading("2. Requisitos y piezas, en orden", 1)
    table(doc, ["#", "Pieza", "Requisito clave", "Plazo oficial", "Fuente"], [
        ("1", "Autorización de inversión extranjera", "Solicitud electrónica con documentación", "2 meses para resolver; silencio = denegada; formalizar en 6 meses (prórroga única hasta 3)", "Reglament de 9-4-2025 (BOPA 16-4-2025)"),
        ("2", "Reserva del cupo de residencia por cuenta propia", "Antecedentes < 3 meses apostillados, pasaporte, estado civil, foto 35×45", "6 meses para completar el expediente", "Ficha T2 G040"),
        ("3", "SL", "Capital mínimo 3.000 € desembolsado; participación > 34 %", "—", "Proveedores; Llei de societats"),
        ("4", "Comerç en el Comú", "Inscrito y en actividad", "3 meses desde la solicitud de inmigración", "Ficha T2 G040"),
        ("5", "Residencia y trabajo por cuenta propia", "Cargo en la administración con dirección efectiva; alojamiento; 50.000 € en la AFA", "183 días al año en Andorra", "Ficha T2 G040; Llei 10/2018"),
        ("6", "CASS", "Alta por cuenta propia; base 25 % el primer año + complemento", "Administradores: 30 días desde la inscripción", "CASS"),
    ], [0.6, 3.5, 5, 4.5, 3.4])
    note(doc, "AFA: la ficha oficial habla de 50.000 € «no remunerats». La Llei 2/2026, de 22 de enero, figura entre la legislación aplicable y varias fuentes indican que desde 2026 la aportación es definitiva y no reembolsable. Pregúntalo por escrito al Servei d'Immigració antes de pagar.")

    doc.add_heading("3. Paso a paso con el caso (Iker Azcona, inventado)", 1)
    numbered(doc, [
        "D+0: reserva de denominación (5,69 €) y solicitud de inversión extranjera (300 €). Pide los antecedentes penales sólo cuando tengas fecha de presentación.",
        "D+3: reserva de la autorización de residencia por cuenta propia. Desde aquí, 6 meses.",
        "D+10: reunión con dos bancos (carta modelo, plan de negocio, origen de fondos, contratos).",
        "D+30 (supuesto): autorización de inversión extranjera. Anota la fecha límite de formalización.",
        "D+35: escritura con el certificado del depósito de 3.000 €.",
        "D+40: inscripción en el Registre de Societats (1.016,67 €) y alta tributaria.",
        "D+45: solicitud de residencia con alojamiento, justificantes y AFA; solicitud del comerç.",
        "D+65: comerç inscrito (2–3 semanas según ProGestió).",
        "D+70: CASS: formularios CASS-0055 (alta), CASS-0178 (base 25 %) y CASS-0187 (complemento art. 99).",
        "D+85: mudanza, cens del Comú y, en España, modelo 030 en los 3 meses siguientes.",
    ])

    doc.add_heading("4. Documentos, apostillas y traducciones", 1)
    bullets(doc, [
        "Todo documento oficial extranjero se presenta con la apostilla de La Haya o legalizado (Reglamento del Servei d'Immigració).",
        "Antecedentes penales de origen, nacionalidad y de cada país de residencia, de menos de 3 meses.",
        "Pasaporte (o DNI si eres de la UE/EEE) con copia; certificado de estado civil; foto 35×45 de menos de 6 meses.",
        "Lista completa en checklist-documentacion-andorra.csv.",
    ])

    doc.add_heading("5. Banca", 1)
    bullets(doc, [
        "El banco va antes que la notaría: la escritura necesita el certificado del depósito del capital.",
        "MoraBanc, Andbank y Creand piden un dossier completo: identidad, origen de fondos, actividad, clientes y titular real. Llévalo en un único PDF.",
        "Pide reunión con dos bancos a la vez y la tarifa de comisiones por escrito.",
        "Para cobrar en otras divisas, pregunta por cuentas multidivisa y costes de transferencias SEPA.",
    ])

    doc.add_heading("6. Costes del caso", 1)
    table(doc, ["Concepto", "Año 1", "Siguientes", "Origen"], [
        ("Reserva de denominación", "5,69 €", "—", "Tasa oficial (ProGestió)"),
        ("Autorización de inversión extranjera", "300,00 €", "—", "Tasa oficial (ProGestió)"),
        ("Inscripción de la SL", "1.016,67 €", "—", "Tasa oficial (ProGestió)"),
        ("Notaría", "1.000,00 €", "—", "Supuesto en el rango 500–3.000 € + IGI"),
        ("Antecedentes, apostillas, traducciones", "150,00 €", "—", "Supuesto"),
        ("Gestoría: alta", "2.000,00 €", "—", "Supuesto: pide presupuesto"),
        ("CASS", "2.792,52 €", "7.055,40 €", "CASS 2026"),
        ("Gestoría contable con IGI", "2.508,00 €", "2.508,00 €", "Supuesto: 200 €/mes"),
        ("Tasa anual de la sociedad", "214,21 €", "214,21 €", "ProGestió"),
        ("Total sin AFA ni capital", "9.987,09 €", "9.777,61 €", ""),
        ("Caja aparte", "3.000 € capital + 50.000 € AFA", "", ""),
    ], [5.5, 3, 3, 5.5])

    doc.add_heading("7. Impuestos (aproximados)", 1)
    bullets(doc, [
        "Impuesto sobre sociedades: 10 % (Llei 95/2010). Caso: 10 % de 82.000 € = 8.200 €. Pregunta por deducciones y por la tributación mínima efectiva.",
        "IRPF: 10 % con mínimo exento de 24.000 € y bonificación del 50 % de la cuota hasta 40.000 € (Llei 5/2014). Caso: salario de 40.000 € → unos 800 €.",
        "IGI: tipo general del 4,5 %. Pregunta cómo se localizan tus servicios a empresas de fuera.",
        "Dividendos, retenciones y salario frente a dividendo: decisión para tu gestoría.",
    ])

    doc.add_heading("8. Obligaciones anuales (calendario)", 1)
    table(doc, ["Cuándo", "Qué", "Formulario"], [
        ("Del 1 al 15 de cada mes", "Cotización a la CASS (y complemento si lo tienes)", "Certificado digital CASS"),
        ("Enero", "Declaración de la base CASS del año; IGI del 2.º semestre (< 250.000 €)", "CASS · 900"),
        ("1 de abril – 30 de septiembre", "IRPF del año anterior", "300"),
        ("30 de junio", "Formular y firmar las cuentas anuales", "—"),
        ("Julio", "Depósito de cuentas, impuesto sobre sociedades e IGI del 1.er semestre", "805A/B · IS · 900"),
        ("Septiembre", "Pago a cuenta del impuesto sobre sociedades", "810"),
        ("Octubre", "Ajuste de la base CASS adaptativa (si procede)", "CASS"),
        ("Cada año", "Certificado de residencia fiscal andorrano para España", "Departament de Tributs i de Fronteres"),
    ], [4.5, 8.5, 4])
    note(doc, "Calendario basado en el calendario fiscal de la CCIS (2025). Confirma con tu gestoría las fechas exactas de 2027.")

    doc.add_heading("9. Salir de España bien", 1)
    bullets(doc, [
        "Andorra no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, modificada por la Orden HAC/649/2026): no aplica la regla del art. 8.2 LIRPF (5 años).",
        "Convenio España–Andorra (BOE 7-12-2015): si los dos países te consideran residente, el art. 4 decide por vivienda permanente, centro de intereses vitales, estancia habitual y nacionalidad.",
        "Modelo 030 a la AEAT en los 3 meses siguientes al cambio. Último IRPF en España como residente del año en que todavía lo eres.",
        "Ganancias por cambio de residencia (art. 95 bis LIRPF): sólo si tus participaciones superan 4.000.000 €, o 1.000.000 € con más del 25 %, y fuiste residente 10 de los últimos 15 años.",
        "Guarda cada año: certificado de residencia fiscal, contrato de alquiler, recibos, CASS, extractos, billetes.",
    ])

    doc.add_heading("10. Pros y contras honestos", 1)
    table(doc, ["Pros", "Contras"], [
        ("IS del 10 % e IRPF máximo del 10 %", "AFA 50.000 € (posiblemente no reembolsables) y cupo limitado"),
        ("Convenio con España y fuera de la lista de no cooperativas", "Trámites encadenados: un retraso mueve todos los plazos"),
        ("Seguridad social propia (CASS) con base reducida el primer año", "CASS completa desde el año 2 y vivienda cara y escasa"),
        ("Cerca de España, en euros", "Banca con KYC exigente; mercado laboral y servicios pequeños"),
    ], [8.5, 8.5])

    doc.add_heading("11. Preguntas para la gestoría", 1)
    numbered(doc, [
        "¿Qué incluye el presupuesto del alta y qué no (notaría, tasas, AFA, CASS, traducciones)?",
        "¿Cuál es el presupuesto anual cerrado: contabilidad, IS, IGI, CASS, cuentas anuales?",
        "¿Qué plazos os comprometéis a cumplir por escrito y quién presenta cada formulario?",
        "¿Qué pasa si se agota el cupo de mi modalidad?",
        "¿Es hoy reembolsable la aportación a la AFA? ¿Con qué norma?",
        "¿Cómo tributan mis dividendos en el IRPF andorrano?",
        "¿Dónde se localizan para el IGI mis servicios a empresas de fuera?",
    ])

    doc.add_heading("12. Preguntas para tu asesor fiscal colegiado en España", 1)
    numbered(doc, [
        "¿Cuál es mi último IRPF como residente y qué rentas declaro?",
        "¿Qué pruebas necesito para el art. 4 del convenio si Hacienda me pregunta?",
        "¿Puede haber establecimiento permanente en España si viajo o tengo clientes aquí?",
        "¿Cómo tributan en España mis inmuebles, cuentas o alquileres como no residente?",
        "¿Me afecta el art. 95 bis (ganancias por cambio de residencia)?",
    ])

    doc.add_heading("Fuentes", 1)
    for tema, dato, url in FUENTES:
        doc.add_paragraph(f"{tema} · {dato}: {url}", style="List Bullet")
    path = OUT / "guia-senior-andorra-sl.docx"
    doc.save(path)
    return path


# ── ZIP de documentos modelo ──────────────────────────────
MODELO = "MODELO GENÉRICO: no es un documento oficial. Debe revisarlo y adaptarlo una gestoría o un notario andorrano antes de usarlo."


def docx_bytes(title_text, paragraphs):
    doc = new_doc()
    doc.add_heading(title_text, 1)
    note(doc, MODELO)
    for p in paragraphs:
        if p.startswith("## "):
            doc.add_heading(p[3:], 2)
        else:
            doc.add_paragraph(p)
    bio = io.BytesIO()
    doc.save(bio)
    return bio.getvalue()


def build_zip():
    files = {
        "01-decision-socio-unico-constitucion.docx": docx_bytes("Decisión del socio único", [
            "En [lugar: Escaldes-Engordany, Andorra], a [fecha].",
            "[Nombre y apellidos], con [pasaporte/DNI] núm. [ ], socio único de [Denominación] SL (en constitución), titular del 100 % de las participaciones, DECIDE:",
            "Primero. Aprobar la constitución de la sociedad con un capital social de [3.000] €, íntegramente desembolsado mediante depósito en [banco].",
            "Segundo. Fijar el domicilio social en [dirección, parroquia].",
            "Tercero. Adoptar como objeto social: [actividad, p. ej. consultoría de analítica de datos y servicios digitales a empresas].",
            "Cuarto. Nombrar administrador único a [nombre], que acepta el cargo y declara que ejercerá la dirección efectiva y el control de la gestión desde Andorra.",
            "Firma del socio único: ____________________",
            "Lugar y fecha de la firma (que conste Andorra): ____________________",
        ]),
        "02-nombramiento-administrador.docx": docx_bytes("Acta de nombramiento y aceptación de administrador", [
            "Sociedad: [Denominación] SL · NRT: [ ]",
            "Fecha y lugar de la decisión: [ ]",
            "Se nombra administrador único a [nombre], por plazo [indefinido/años], con las facultades previstas en los estatutos.",
            "El administrador acepta el cargo, declara no estar incurso en incompatibilidades y que ejercerá las funciones de dirección efectiva desde Andorra.",
            "Remuneración del cargo: [sí/no; importe y periodicidad] (relevante para la CASS).",
            "Firma: ____________________",
        ]),
        "03-borrador-poder-notarial.docx": docx_bytes("Borrador de poder para trámites de constitución", [
            "[Nombre], con [pasaporte] núm. [ ], otorga poder a favor de [gestoría/persona] para:",
            "a) Solicitar la reserva de denominación social.",
            "b) Presentar la solicitud de autorización previa de inversión extranjera y aportar documentación complementaria.",
            "c) Presentar la reserva y la solicitud de autorización de residencia y trabajo por cuenta propia.",
            "d) Solicitar el comerç ante el Comú de [parroquia].",
            "e) Tramitar el alta en la CASS y en el Registre Tributari.",
            "Limitaciones: el apoderado no podrá disponer de fondos ni firmar la escritura de constitución en nombre del otorgante salvo [ ].",
            "Vigencia: hasta [fecha].",
            "Nota: si se otorga fuera de Andorra, necesitará apostilla y, si procede, traducción.",
        ]),
        "04-carta-al-banco.docx": docx_bytes("Carta de presentación al banco", [
            "A la atención de Banca de Empresas de [banco]",
            "Asunto: apertura de cuenta para [Denominación] SL en constitución y depósito del capital social",
            "Soy [nombre], [profesión], con residencia actual en [ciudad]. Voy a constituir [Denominación] SL en [parroquia], con actividad de [ ] para clientes empresa de [países].",
            "Solicito una reunión para abrir la cuenta de la sociedad, depositar el capital de [3.000] € y obtener el certificado para la notaría.",
            "Adjunto: identidad, plan de negocio y previsión del primer año, origen de los fondos (extractos de 12 meses, declaración de la renta), contratos o cartas de intención de clientes, currículum.",
            "Datos de contacto: [ ]",
            "Atentamente,",
        ]),
        "05-declaracion-origen-fondos.md": (
            "# Declaración de origen de fondos (modelo)\n\n> " + MODELO + "\n\n"
            "Yo, [nombre], declaro que los fondos que aporto para el capital social de [Denominación] SL y para la AFA proceden de:\n\n"
            "| Origen | Importe | Documento que lo acredita |\n|---|---|---|\n"
            "| Ahorros de rendimientos del trabajo / actividad | [ ] € | Declaraciones de IRPF [años] |\n"
            "| Venta de [bien] | [ ] € | Escritura / contrato de compraventa |\n"
            "| Otros | [ ] € | [ ] |\n\n"
            "Fecha y firma: ____________\n"
        ).encode("utf-8"),
        "06-pacto-de-socios-basico.md": (
            "# Pacto de socios básico (si entra un segundo socio)\n\n> " + MODELO + "\n\n"
            "Ojo con la residencia: el titular de la residencia por cuenta propia necesita una participación superior al 34 %.\n\n"
            "1. Partes y participaciones: [socio A %], [socio B %].\n"
            "2. Gobierno: administrador [ ]; materias reservadas que exigen unanimidad: [ampliaciones, venta de activos, endeudamiento > ( ) €].\n"
            "3. Dedicación y no competencia: [ ].\n"
            "4. Transmisión: derecho de adquisición preferente; arrastre y acompañamiento a partir de [ ] %.\n"
            "5. Salida de un socio (good/bad leaver) y valoración: [ ].\n"
            "6. Bloqueo: mediación y, si persiste, [ ].\n"
            "7. Confidencialidad, ley aplicable (andorrana) y jurisdicción.\n"
        ).encode("utf-8"),
        "07-clausulas-contrato-alquiler.md": (
            "# Cláusulas a revisar en el contrato de alquiler\n\n> " + MODELO + "\n\n"
            "El expediente pide acreditar alojamiento con condiciones de habitabilidad.\n\n"
            "- Titular del contrato: tú (si no, consentimiento escrito del propietario y copia de su pasaporte).\n"
            "- Uso: vivienda habitual (no temporada ni turístico).\n"
            "- Duración compatible con la residencia; preaviso y renovación.\n"
            "- Cédula o certificado de habitabilidad: pide copia.\n"
            "- Domicilio para el cens del Comú y para el certificado de residencia fiscal.\n"
            "- Suministros a tu nombre (te sirven de prueba de vida en Andorra).\n"
        ).encode("utf-8"),
        "08-checklist-apostillas-traducciones.md": (
            "# Checklist de apostillas y traducciones\n\n> " + MODELO + "\n\n"
            "| Documento | Emite | Apostilla | Traducción | Validez | Cuándo pedirlo |\n|---|---|---|---|---|---|\n"
            "| Antecedentes penales (España) | Ministerio de Justicia | Sí | Confírmalo | 3 meses | Con fecha de presentación |\n"
            "| Antecedentes de otros países de residencia | Autoridad de cada país | Sí | Si no está en catalán, castellano o francés: confírmalo | 3 meses | Igual |\n"
            "| Certificado de estado civil | Registro Civil | Sí | Confírmalo | Confírmalo | Al empezar |\n"
            "| Pasaporte o DNI (UE) + copia | — | No | No | Vigente | Al empezar |\n"
            "| Foto 35×45 mm | — | No | No | < 6 meses | Al empezar |\n"
            "| Poder notarial otorgado fuera | Notaría | Sí | Si procede | — | Antes de D+0 |\n"
        ).encode("utf-8"),
    }
    path = OUT / "documentos-modelo-andorra.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.txt", "Documentos modelo del challenge «Andorra: SL, residencia activa y el 10 %».\n" + MODELO + "\nCaso de ejemplo inventado. Comprobado el " + VERIFIED + ".\n")
        for name, data in files.items():
            z.writestr(name, data)
    return path


# ── CSV ───────────────────────────────────────────────────
def build_csvs():
    p1 = OUT / "checklist-documentacion-andorra.csv"
    with p1.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Documento", "Emite", "Apostilla", "Traducción", "Validez", "Paso donde se usa", "¿Lo tengo?", "Fecha de emisión", "Caduca"])
        rows = [
            ("Antecedentes penales (España)", "Ministerio de Justicia", "Sí", "Confírmalo", "3 meses", "Reserva de cupo"),
            ("Antecedentes de cada país de residencia", "Autoridad de cada país", "Sí", "Confírmalo", "3 meses", "Reserva de cupo"),
            ("Declaración jurada de antecedentes", "Tú", "No", "No", "—", "Reserva de cupo"),
            ("Pasaporte (o DNI UE) original y copia", "—", "No", "No", "Vigente", "Reserva de cupo"),
            ("Certificado de estado civil", "Registro Civil", "Sí", "Confírmalo", "Confírmalo", "Reserva de cupo"),
            ("Foto 35×45 mm a color, fondo claro", "—", "No", "No", "< 6 meses", "Reserva de cupo"),
            ("Autorización de inversión extranjera", "Govern", "No", "No", "Formalizar en 6 meses", "Residencia"),
            ("Escritura de constitución e inscripción", "Notaría / Registre de Societats", "No", "No", "—", "Residencia"),
            ("Certificado del cargo de administrador", "Registre de Societats", "No", "No", "—", "Residencia"),
            ("Contrato de alquiler o título de propiedad", "Propietario", "No", "No", "—", "Residencia"),
            ("Consentimiento del propietario + copia de su pasaporte (si no eres titular)", "Propietario", "No", "No", "—", "Residencia"),
            ("Justificante de la AFA (50.000 €)", "AFA / banco", "No", "No", "—", "Residencia"),
            ("Comerç inscrito y en actividad", "Comú", "No", "No", "3 meses desde la solicitud", "Residencia"),
            ("Formularios CASS-0055, CASS-0178, CASS-0187", "CASS", "No", "No", "—", "CASS"),
            ("Certificado de residencia fiscal andorrano", "Departament de Tributs i de Fronteres", "Confírmalo para España", "No", "Anual", "España"),
        ]
        for r in rows:
            w.writerow(list(r) + ["", "", ""])
    return p1


EVENTS = []


def add_event(date, summary, desc):
    EVENTS.append((date, summary, desc))


def build_calendar():
    for m in range(1, 13):
        add_event(dt.date(2027, m, 15), "CASS: último día para cotizar el mes anterior", "Declaración y pago del 1 al 15 del mes siguiente con el certificado digital CASS. Fuente: CASS.")
    add_event(dt.date(2027, 1, 31), "IGI 2.º semestre 2026 (facturación < 250.000 €)", "Formulario 900 durante enero. Fuente: calendario fiscal CCIS. Confírmalo con tu gestoría.")
    add_event(dt.date(2027, 1, 31), "CASS: declaración anual de la base de cotización", "Del 1 al 31 de enero. Fuente: CASS.")
    add_event(dt.date(2027, 1, 20), "Pedir el certificado de residencia fiscal andorrano", "Para tu dossier ante la AEAT y para tus clientes. Confírmalo con el Departament de Tributs i de Fronteres.")
    add_event(dt.date(2027, 4, 1), "Abre el IRPF andorrano del año anterior", "Formulario 300, del 1 de abril al 30 de septiembre. Fuente: CCIS.")
    add_event(dt.date(2027, 6, 30), "Formular y firmar las cuentas anuales", "Ejercicios cerrados a 31/12. Fuente: CCIS.")
    add_event(dt.date(2027, 7, 31), "Depósito de cuentas de la sociedad", "Formulario 805A/805B durante julio. Fuente: CCIS.")
    add_event(dt.date(2027, 7, 31), "Impuesto sobre sociedades", "Declaración durante julio (ejercicio cerrado a 31/12). Fuente: CCIS.")
    add_event(dt.date(2027, 7, 31), "IGI 1.er semestre (facturación < 250.000 €)", "Formulario 900 durante julio. Fuente: CCIS.")
    add_event(dt.date(2027, 9, 30), "Pago a cuenta del impuesto sobre sociedades", "Formulario 810 durante septiembre. Fuente: CCIS.")
    add_event(dt.date(2027, 9, 30), "Cierra el IRPF andorrano", "Último día del formulario 300. Fuente: CCIS.")
    add_event(dt.date(2027, 10, 15), "CASS: ajuste de la base adaptativa (si procede)", "Lo facturado hasta el 30/09 × 1,3333. Fuente: CASS.")
    assert len(EVENTS) == 23, len(EVENTS)
    EVENTS.sort()

    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE andorra-sl//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Andorra · obligaciones 2027"]
    stamp = "20261204T120000Z"
    for i, (d, s, desc) in enumerate(EVENTS):
        lines += [
            "BEGIN:VEVENT",
            f"UID:andorra-sl-{i}-{d.isoformat()}@activexremote",
            f"DTSTAMP:{stamp}",
            f"DTSTART;VALUE=DATE:{d.strftime('%Y%m%d')}",
            f"DTEND;VALUE=DATE:{(d + dt.timedelta(days=1)).strftime('%Y%m%d')}",
            f"SUMMARY:{s}",
            "DESCRIPTION:" + (desc + " Caso de ejemplo; información general, no asesoramiento.").replace(",", "\\,").replace(";", "\\;"),
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{s}",
            "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    p = OUT / "calendario-obligaciones-andorra.ics"
    p.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")

    p2 = OUT / "calendario-obligaciones-andorra.csv"
    with p2.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Obligación", "Detalle y fuente"])
        for d, s, desc in EVENTS:
            w.writerow([d.strftime("%d/%m/%Y"), s, desc])
    return p, p2


# ── Markdown: prompts ─────────────────────────────────────
def build_md():
    ts = (ROOT / "src/lib/challenges/videos/andorra-sl.ts").read_text(encoding="utf-8")

    def grab(name):
        a = ts.index(f"export const {name} = `") + len(f"export const {name} = `")
        b = ts.index("`;", a)
        return ts[a:b]

    md = f"""# Prompts · Andorra: SL, residencia activa y el 10 %

> {DISCLAIMER}
> Los prompts preparan preguntas y revisan coherencia. No sustituyen a una gestoría andorrana ni a un asesor fiscal colegiado.

## 1. Revisar un documento antes de enviarlo a la gestoría

```
{grab("PROMPT_REVISA")}
```

## 2. Pedir presupuesto cerrado a dos gestorías

```
{grab("PROMPT_GESTORIA")}
```

## 3. Preparar la reunión con tu asesor fiscal colegiado en España

```
{grab("PROMPT_ASESOR_ES")}
```

## 4. Comprobar el calendario del año que empiezas

```
Te pego el calendario de obligaciones de mi SL andorrana (CSV). Mi facturación prevista es [importe] y empiezo la actividad el [fecha].
1. Dime qué fechas dependen de mi volumen de facturación (IGI mensual, trimestral o semestral) y cuál me toca.
2. Señala las obligaciones del primer año que suelen olvidarse al empezar a mitad de año.
3. Devuélveme la lista de preguntas para confirmar las fechas con mi gestoría.
No inventes plazos: si no lo sabes, escribe (confírmalo).
```

## 5. Abogado del diablo

```
Mi plan: mudarme a Andorra con una SL propia y residencia por cuenta propia. Datos: [facturación, gastos, salario, ahorro disponible, familia].
Dame los 7 motivos más fuertes por los que podría ser una mala decisión para mi caso (coste, AFA, CASS, vivienda, residencia fiscal en España, sustancia, banca), ordenados por riesgo, y qué tendría que ser verdad para que fuera buena.
```
"""
    p = OUT / "prompts-andorra-sl.md"
    p.write_text(md, encoding="utf-8")
    return p


def main():
    check_numbers()
    out = [build_xlsx(), build_docx(), build_zip(), build_csvs(), *build_calendar(), build_md()]
    for p in out:
        print(f"✓ {p.relative_to(ROOT)} ({p.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
