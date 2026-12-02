#!/usr/bin/env python3
"""
Challenge 18 · Construye tu primer equipo remoto: roles, salarios y estructura
Genera los descargables PRO en private/challenges/primer-equipo-remoto/.

    python3 scripts/challenges/primer-equipo-remoto/build.py

El caso es INVENTADO («Tilde», agencia de traducción online de Sevilla). Todas
las cifras salariales y los porcentajes de coste empleador son ILUSTRATIVOS:
se comprueban en la fuente oficial o con la calculadora de un proveedor y se
confirman con una asesoría laboral antes de usarlos.
"""

from __future__ import annotations

import csv
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "primer-equipo-remoto"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "2 dic. 2026"

# ── El caso ───────────────────────────────────────────────
# id, rol, área, reporta a, fase, país, modalidad, nivel, mes de inicio,
# salario ofertado, variable objetivo, petición de prueba
ROLES = [
    ("R1", "Operaciones y proyectos", "Operaciones", "R0", 1, "España", "Empleo", "N2", 1, 34000, 0, 41000),
    ("R2", "Lead de calidad lingüística", "Traducción y calidad", "R0", 1, "Portugal", "EOR", "N3", 2, 32000, 0, None),
    ("R3", "Ventas y cuentas", "Ventas", "R0", 2, "España", "Empleo", "N2", 4, 36000, 7200, None),
    ("R4", "Atención al cliente", "Atención", "R1", 3, "Colombia", "Contractor", "N1", 7, 13200, 0, None),
    ("R5", "Marketing de contenidos", "Marketing", "R3", 3, "España", "Empleo", "N2", 9, 31000, 0, None),
]

# Benchmark por rol (referencia España, salario bruto anual). Ejemplo.
BENCH = [
    ("Operaciones y proyectos", 33000, 35000, 34500),
    ("Lead de calidad lingüística", 39000, 41000, 40500),
    ("Ventas y cuentas", 35000, 37500, 36000),
    ("Atención al cliente", 23000, 24500, 24000),
    ("Marketing de contenidos", 31000, 32500, 32000),
]

ZONES = [
    ("A", "España (referencia)", 1.00),
    ("B", "Portugal y resto UE sur", 0.80),
    ("C", "Latinoamérica", 0.55),
]

COUNTRIES = [
    # país, zona, % coste empleador (ilustrativo), pagas, fuente oficial
    ("España", "A", 0.32, 14, "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/36537"),
    ("Portugal", "B", 0.26, 14, "https://www.seg-social.pt/taxas-contributivas"),
    ("Colombia", "C", 0.45, 12, "https://www.mintrabajo.gov.co/"),
]

INVENTORY = [
    # tarea, frecuencia, h/semana, quién lo hace hoy, área propuesta
    ("Presupuestar encargos entrantes", "Diaria", 5, "Fundadora", "Operaciones"),
    ("Asignar traductores a cada encargo", "Diaria", 4, "Fundadora", "Operaciones"),
    ("Controlar plazos y avisar de retrasos", "Diaria", 3, "Fundadora", "Operaciones"),
    ("Preparar archivos en el TMS (memorias, glosarios)", "Diaria", 3, "Fundadora", "Operaciones"),
    ("Facturar y perseguir cobros", "Semanal", 3, "Fundadora", "Operaciones"),
    ("Pagar a freelancers", "Mensual", 1, "Fundadora", "Operaciones"),
    ("Revisar calidad (LQA) de entregas grandes", "Diaria", 6, "Fundadora", "Traducción y calidad"),
    ("Mantener glosarios y guías de estilo por cliente", "Semanal", 2, "Fundadora", "Traducción y calidad"),
    ("Seleccionar y probar traductores nuevos", "Mensual", 1.5, "Fundadora", "Traducción y calidad"),
    ("Traducir encargos urgentes ES-EN", "Semanal", 8, "Fundadora", "Traducción y calidad"),
    ("Formar a freelancers en el TMS", "Mensual", 1, "Fundadora", "Traducción y calidad"),
    ("Prospectar clientes nuevos (SaaS, e-commerce)", "Semanal", 4, "Fundadora", "Ventas"),
    ("Llamadas de descubrimiento y propuestas", "Semanal", 4, "Fundadora", "Ventas"),
    ("Renovar y ampliar cuentas clave", "Mensual", 2, "Fundadora", "Ventas"),
    ("Mantener el CRM al día", "Semanal", 1.5, "Fundadora", "Ventas"),
    ("Responder dudas y cambios de clientes", "Diaria", 6.5, "Fundadora", "Atención"),
    ("Gestionar reclamaciones y reentregas", "Semanal", 1.5, "Fundadora", "Atención"),
    ("Encuesta de satisfacción tras entrega", "Mensual", 0.5, "Nadie", "Atención"),
    ("Publicar en LinkedIn", "Semanal", 2, "Fundadora", "Marketing"),
    ("Newsletter mensual para clientes", "Mensual", 1, "Nadie", "Marketing"),
    ("Casos de éxito y web", "Mensual", 1, "Nadie", "Marketing"),
    ("Contabilidad con la gestoría", "Mensual", 1, "Fundadora", "Dirección"),
    ("Estrategia, precios y alianzas", "Semanal", 2, "Fundadora", "Dirección"),
]


# ══════════════════════════════════════════════════════════
#  1 · Modelo en hoja de cálculo
# ══════════════════════════════════════════════════════════
INK = "161326"
VIOLET = "5B4BF5"
INPUT = PatternFill("solid", fgColor="FFF4C2")
HEAD = PatternFill("solid", fgColor="2B2464")
SUB = PatternFill("solid", fgColor="EEECFB")
TOTAL = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
THIN = Side(style="thin", color="D9D6EA")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0 "€";-#,##0 "€"'
EUR2 = '#,##0.00 "€"'
PCT = "0.0%"


def head(ws, row: int, labels: list[str], start_col: int = 1) -> None:
    for i, label in enumerate(labels):
        c = ws.cell(row=row, column=start_col + i, value=label)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BOX


def title(ws, text: str, sub: str) -> None:
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, size=10, color="6C6880")


def widths(ws, ws_widths: dict[str, int]) -> None:
    for col, w in ws_widths.items():
        ws.column_dimensions[col].width = w


def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Modelo de tu primer equipo remoto · Tilde (EJEMPLO)", f"45 MIN CHALLENGE · ActiveXRemote · enlaces y datos revisados el {VERIFIED}")
    lines = [
        ("Qué es", "Un modelo para decidir roles, bandas salariales, coste y orden de contratación de tu primer equipo remoto."),
        ("El caso", "Tilde es una agencia de traducción online INVENTADA (Sevilla). Ninguna cifra es un dato real de mercado ni de ActiveXRemote."),
        ("Celdas amarillas", "Son las únicas que se editan. Todo lo demás se calcula con fórmulas."),
        ("Orden de uso", "1 Supuestos → 2 Benchmark → 3 Roles → 4 Coste → 5 Plan 12 meses → 6 Escenarios → 7 Dashboard."),
        ("Supuestos", "Ingresos previstos, objetivo de coste de equipo, zonas, % de coste empleador por país (ILUSTRATIVO) y costes por persona."),
        ("Benchmark", "Tres fuentes por rol (calculadora de una guía salarial, otra guía, ofertas publicadas). El punto medio es la mediana."),
        ("Roles", "Un rol por fila: fase, país, modalidad, nivel, banda (mínimo · medio ajustado · máximo), oferta, compa-ratio y estado."),
        ("Coste", "Salario + variable + cotización empresa (si es empleo o EOR) + cuota EOR + herramientas + equipo amortizado."),
        ("Plan 12 meses", "Cada rol cuesta desde su mes de inicio. Total mensual, acumulado y personas en plantilla."),
        ("Escenarios", "Coste del año frente a tres previsiones de ingresos y el objetivo de la hoja Supuestos."),
        ("Coste empleador", "Los % de Supuestos son orientativos. Sustitúyelos por los de la fuente oficial o los de la calculadora de coste de tu proveedor."),
        ("Cuota EOR", "Es una cifra FICTICIA de ejemplo. Pide la cotización de tu proveedor y escríbela en Supuestos."),
        ("Transparencia", "En España, las ofertas deben incluir la retribución inicial y el convenio aplicable, y no se puede preguntar por el historial salarial (Ley 3/2023, art. 5 g, en la redacción del RDL 39/2026). Confírmalo con tu asesoría."),
        ("Aviso", "No es asesoramiento laboral, fiscal ni legal. Confirma modalidad de contratación, cotizaciones y convenio con una asesoría de cada país."),
        ("Fuentes", "Seguridad Social (España): seg-social.es · Segurança Social (Portugal): seg-social.pt · Ministerio del Trabajo (Colombia): mintrabajo.gov.co · BOE-A-2026-24121 · INE Encuesta anual de estructura salarial."),
    ]
    for i, (k, v) in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=k).font = BOLD
        ws.cell(row=i, column=2, value=v).alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[i].height = 32
    ws["A20"] = "Leyenda"
    ws["A20"].font = BOLD
    ws["B20"] = "Celda de entrada (edítala)"
    ws["B20"].fill = INPUT
    ws["B21"] = "Fila de totales"
    ws["B21"].fill = TOTAL
    widths(ws, {"A": 20, "B": 110})

    # ── Supuestos ────────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos del modelo", "Amarillo = entrada. Cifras de ejemplo: cámbialas por las tuyas.")
    rows = [
        (4, "Empresa", "Tilde (ejemplo)", None),
        (5, "Ingresos previstos año 1 (base)", 420000, EUR),
        (6, "Objetivo: coste de equipo / ingresos", 0.40, PCT),
        (7, "Primer mes del plan", "2027-01", None),
        (8, "Herramientas por persona y mes", 95, EUR),
        (9, "Equipo (portátil + periféricos) por persona", 1200, EUR),
        (10, "Meses de amortización del equipo", 24, "0"),
        (11, "Cuota EOR mensual (FICTICIA, pide la tuya)", 600, EUR),
        (12, "Ancho de banda (± sobre el punto medio)", 0.15, PCT),
    ]
    for r, k, v, fmt in rows:
        s.cell(row=r, column=1, value=k)
        c = s.cell(row=r, column=2, value=v)
        c.fill = INPUT
        c.border = BOX
        if fmt:
            c.number_format = fmt
    s["C11"] = "Ejemplo inventado: no es el precio de ningún proveedor."
    s["C11"].font = Font(italic=True, color="B3261E")

    s["A14"] = "Zonas salariales"
    s["A14"].font = BOLD
    head(s, 15, ["Zona", "Descripción", "Factor"])
    for i, (z, d, f) in enumerate(ZONES, start=16):
        s.cell(row=i, column=1, value=z).border = BOX
        s.cell(row=i, column=2, value=d).border = BOX
        c = s.cell(row=i, column=3, value=f)
        c.fill = INPUT
        c.number_format = "0.00"
        c.border = BOX
    s["D16"] = "Política global = pon 1,00 en todas las zonas."
    s["D16"].font = Font(italic=True, color="6C6880")

    s["A21"] = "Países"
    s["A21"].font = BOLD
    head(s, 22, ["País", "Zona", "% coste empleador (ilustrativo)", "Pagas", "Fuente oficial"])
    for i, (p, z, pct, pagas, src) in enumerate(COUNTRIES, start=23):
        s.cell(row=i, column=1, value=p).border = BOX
        for col, val, fmt in ((2, z, None), (3, pct, PCT), (4, pagas, "0")):
            c = s.cell(row=i, column=col, value=val)
            c.fill = INPUT
            c.border = BOX
            if fmt:
                c.number_format = fmt
        s.cell(row=i, column=5, value=src).border = BOX
    s["A27"] = "Los % incluyen sólo cotizaciones y cargas de empresa aproximadas (Colombia: también prestaciones sociales). Se aplican si la modalidad es Empleo o EOR; un contractor factura sin cotización de empresa."
    s["A27"].alignment = Alignment(wrap_text=True)
    s.merge_cells("A27:E27")
    s.row_dimensions[27].height = 32

    s["A29"] = "Listas"
    s["A29"].font = BOLD
    head(s, 30, ["Modalidad", "Nivel", "Fase"])
    for i, (m, n, f) in enumerate([("Empleo", "N1", 1), ("EOR", "N2", 2), ("Contractor", "N3", 3)], start=31):
        s.cell(row=i, column=1, value=m)
        s.cell(row=i, column=2, value=n)
        s.cell(row=i, column=3, value=f)
    widths(s, {"A": 44, "B": 26, "C": 30, "D": 10, "E": 90})

    # ── Benchmark ────────────────────────────────────────
    b = wb.create_sheet("Benchmark")
    title(b, "Benchmark salarial por rol (referencia España, bruto anual)", "Tres fuentes por rol. Cifras de EJEMPLO: consulta las tuyas y anota la fecha.")
    head(b, 4, ["Rol", "Fuente 1 · calculadora guía salarial", "Fuente 2 · otra guía salarial", "Fuente 3 · mediana de 5 ofertas publicadas", "Punto medio (mediana)", "Dispersión", "Fecha de consulta"])
    for i, (rol, f1, f2, f3) in enumerate(BENCH, start=5):
        b.cell(row=i, column=1, value=rol).border = BOX
        for col, val in ((2, f1), (3, f2), (4, f3)):
            c = b.cell(row=i, column=col, value=val)
            c.fill = INPUT
            c.number_format = EUR
            c.border = BOX
        c = b.cell(row=i, column=5, value=f"=ROUND(MEDIAN(B{i}:D{i}),-2)")
        c.number_format = EUR
        c.font = BOLD
        c.border = BOX
        c = b.cell(row=i, column=6, value=f"=(MAX(B{i}:D{i})-MIN(B{i}:D{i}))/E{i}")
        c.number_format = PCT
        c.border = BOX
        c = b.cell(row=i, column=7, value="2026-12")
        c.fill = INPUT
        c.border = BOX
    b.conditional_formatting.add("F5:F9", CellIsRule(operator="greaterThan", formula=["0.2"], fill=PatternFill("solid", fgColor="FDECEA")))
    b["A11"] = "Si la dispersión supera el 20 %, las fuentes no miden el mismo puesto: revisa el nivel y la descripción antes de fijar el punto medio."
    b["A12"] = "Fuente 1: guiasalarial.hays.es/empresa/calculadora-salarial · Fuente 2: lhh.com/es-es/guia-salarial · Fuente 3: ofertas con salario publicado del mismo nivel y ciudad."
    widths(b, {"A": 32, "B": 22, "C": 22, "D": 26, "E": 20, "F": 12, "G": 16})

    # ── Roles ────────────────────────────────────────────
    r = wb.create_sheet("Roles")
    title(r, "Roles, bandas y ofertas", "Una fila por rol (no por persona). Amarillo = entrada.")
    cols = ["ID", "Rol", "Área", "Reporta a", "Fase", "País", "Modalidad", "Nivel", "Punto medio ref.", "Zona", "Factor zona", "Medio ajustado", "Mínimo", "Máximo", "Salario ofertado", "Compa-ratio", "Estado", "Variable objetivo", "Mes de inicio (1-12)", "Petición candidatura", "Petición vs banda"]
    head(r, 4, cols)
    first, last = 5, 4 + len(ROLES)
    for i, role in enumerate(ROLES, start=first):
        rid, rol, area, rep, fase, pais, mod, lvl, mes, oferta, var, peticion = role
        vals = {1: rid, 2: rol, 3: area, 4: rep, 5: fase, 6: pais, 7: mod, 8: lvl, 15: oferta, 18: var, 19: mes, 20: peticion}
        for col, val in vals.items():
            c = r.cell(row=i, column=col, value=val)
            c.border = BOX
            if col in (2, 3, 4, 5, 6, 7, 8, 15, 18, 19, 20):
                c.fill = INPUT
        r.cell(row=i, column=9, value=f"=VLOOKUP(B{i},Benchmark!$A$5:$E$9,5,FALSE)")
        r.cell(row=i, column=10, value=f"=VLOOKUP(F{i},Supuestos!$A$23:$B$25,2,FALSE)")
        r.cell(row=i, column=11, value=f"=VLOOKUP(J{i},Supuestos!$A$16:$C$18,3,FALSE)")
        r.cell(row=i, column=12, value=f"=ROUND(I{i}*K{i},-2)")
        r.cell(row=i, column=13, value=f"=ROUND(L{i}*(1-Supuestos!$B$12),-2)")
        r.cell(row=i, column=14, value=f"=ROUND(L{i}*(1+Supuestos!$B$12),-2)")
        r.cell(row=i, column=16, value=f"=IF(L{i}=0,\"\",O{i}/L{i})")
        r.cell(row=i, column=17, value=f"=IF(O{i}>N{i},\"Fuera de banda (alto)\",IF(O{i}<M{i},\"Bajo el mínimo\",\"En banda\"))")
        r.cell(row=i, column=21, value=f"=IF(T{i}=\"\",\"\",IF(T{i}>N{i},\"Fuera de banda: +\"&TEXT(T{i}-N{i},\"#,##0\")&\" €\",\"En banda\"))")
        for col in (9, 12, 13, 14, 15, 18, 20):
            r.cell(row=i, column=col).number_format = EUR
        r.cell(row=i, column=11).number_format = "0.00"
        r.cell(row=i, column=16).number_format = "0.00"
        for col in range(1, 22):
            r.cell(row=i, column=col).border = BOX
    tot = last + 2
    r.cell(row=tot, column=2, value="TOTAL")
    for col in (12, 15, 18):
        L = get_column_letter(col)
        c = r.cell(row=tot, column=col, value=f"=SUM({L}{first}:{L}{last})")
        c.number_format = EUR
    r.cell(row=tot, column=16, value=f"=O{tot}/L{tot}").number_format = "0.00"
    r.cell(row=tot, column=17, value=f"=COUNTIF(Q{first}:Q{last},\"Fuera*\")&\" fuera de banda\"")
    for col in range(1, 22):
        r.cell(row=tot, column=col).fill = TOTAL
        r.cell(row=tot, column=col).font = BOLD
    r.cell(row=tot + 2, column=1, value="R0 = Dirección (persona fundadora). Compa-ratio = salario ofertado / medio ajustado. Objetivo al contratar: entre 0,95 y 1,05.")

    dv_fase = DataValidation(type="list", formula1="=Supuestos!$C$31:$C$33", allow_blank=False)
    dv_pais = DataValidation(type="list", formula1="=Supuestos!$A$23:$A$25", allow_blank=False)
    dv_mod = DataValidation(type="list", formula1="=Supuestos!$A$31:$A$33", allow_blank=False)
    dv_lvl = DataValidation(type="list", formula1="=Supuestos!$B$31:$B$33", allow_blank=False)
    dv_mes = DataValidation(type="whole", operator="between", formula1="1", formula2="12")
    dv_mes.error = "Escribe un mes entre 1 y 12"
    for dv, col in ((dv_fase, "E"), (dv_pais, "F"), (dv_mod, "G"), (dv_lvl, "H"), (dv_mes, "S")):
        r.add_data_validation(dv)
        dv.add(f"{col}{first}:{col}{last}")
    r.conditional_formatting.add(f"Q{first}:Q{last}", FormulaRule(formula=[f'LEFT(Q{first},5)="Fuera"'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(color="B3261E", bold=True)))
    r.conditional_formatting.add(f"Q{first}:Q{last}", FormulaRule(formula=[f'Q{first}="En banda"'], fill=PatternFill("solid", fgColor="E7F6F3"), font=Font(color="0B7A6B", bold=True)))
    r.conditional_formatting.add(f"U{first}:U{last}", FormulaRule(formula=[f'LEFT(U{first},5)="Fuera"'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(color="B3261E", bold=True)))
    r.conditional_formatting.add(f"P{first}:P{last}", CellIsRule(operator="notBetween", formula=["0.95", "1.05"], fill=PatternFill("solid", fgColor="FFF4DC")))
    r.freeze_panes = "C5"
    widths(r, {"A": 6, "B": 30, "C": 20, "D": 10, "E": 7, "F": 12, "G": 12, "H": 7, "I": 15, "J": 7, "K": 10, "L": 15, "M": 13, "N": 13, "O": 15, "P": 11, "Q": 22, "R": 14, "S": 12, "T": 15, "U": 24})

    # ── Coste ────────────────────────────────────────────
    c_ = wb.create_sheet("Coste")
    title(c_, "Coste anual por rol", "Salario no es coste: aquí se suma todo lo que paga la empresa. % de cotización ILUSTRATIVOS.")
    head(c_, 4, ["Rol", "País", "Modalidad", "Salario + variable", "% coste empleador", "Cotización empresa", "Cuota EOR anual", "Herramientas anual", "Equipo anual", "Coste total anual", "Coste mensual", "Coste / salario"])
    for k, i in enumerate(range(first, last + 1)):
        row = 5 + k
        c_.cell(row=row, column=1, value=f"=Roles!B{i}")
        c_.cell(row=row, column=2, value=f"=Roles!F{i}")
        c_.cell(row=row, column=3, value=f"=Roles!G{i}")
        c_.cell(row=row, column=4, value=f"=Roles!O{i}+Roles!R{i}")
        c_.cell(row=row, column=5, value=f"=IF(C{row}=\"Contractor\",0,VLOOKUP(B{row},Supuestos!$A$23:$C$25,3,FALSE))")
        c_.cell(row=row, column=6, value=f"=D{row}*E{row}")
        c_.cell(row=row, column=7, value=f"=IF(C{row}=\"EOR\",Supuestos!$B$11*12,0)")
        c_.cell(row=row, column=8, value="=Supuestos!$B$8*12")
        c_.cell(row=row, column=9, value="=Supuestos!$B$9/Supuestos!$B$10*12")
        c_.cell(row=row, column=10, value=f"=D{row}+F{row}+G{row}+H{row}+I{row}")
        c_.cell(row=row, column=11, value=f"=J{row}/12")
        c_.cell(row=row, column=12, value=f"=J{row}/D{row}")
        for col in (4, 6, 7, 8, 9, 10, 11):
            c_.cell(row=row, column=col).number_format = EUR
        c_.cell(row=row, column=5).number_format = PCT
        c_.cell(row=row, column=12).number_format = "0.00"
        for col in range(1, 13):
            c_.cell(row=row, column=col).border = BOX
    clast = 4 + len(ROLES)
    ct = clast + 2
    c_.cell(row=ct, column=1, value="TOTAL (año completo)")
    for col in (4, 6, 7, 8, 9, 10, 11):
        L = get_column_letter(col)
        c_.cell(row=ct, column=col, value=f"=SUM({L}5:{L}{clast})").number_format = EUR
    c_.cell(row=ct, column=12, value=f"=J{ct}/D{ct}").number_format = "0.00"
    for col in range(1, 13):
        c_.cell(row=ct, column=col).fill = TOTAL
        c_.cell(row=ct, column=col).font = BOLD
    c_.cell(row=ct + 2, column=1, value="Contrasta cada % con la calculadora de coste de tu proveedor de EOR o nómina y confírmalo con una asesoría del país.")
    widths(c_, {"A": 30, "B": 12, "C": 12, "D": 18, "E": 14, "F": 16, "G": 15, "H": 16, "I": 13, "J": 17, "K": 14, "L": 13})

    # ── Plan 12 meses ────────────────────────────────────
    p = wb.create_sheet("Plan 12 meses")
    title(p, "Plan de contratación y coste mes a mes", "Cada rol empieza a costar en su mes de inicio (hoja Roles, columna S).")
    p.cell(row=4, column=1, value="Rol").fill = HEAD
    p.cell(row=4, column=1).font = WHITE_B
    p.cell(row=4, column=2, value="Fase").fill = HEAD
    p.cell(row=4, column=2).font = WHITE_B
    for m in range(1, 13):
        c = p.cell(row=4, column=2 + m, value=m)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = Alignment(horizontal="center")
    p.cell(row=4, column=15, value="Total año").fill = HEAD
    p.cell(row=4, column=15).font = WHITE_B
    p.cell(row=3, column=3, value="Mes del plan →")
    for k, i in enumerate(range(first, last + 1)):
        row = 5 + k
        p.cell(row=row, column=1, value=f"=Roles!B{i}")
        p.cell(row=row, column=2, value=f"=Roles!E{i}")
        for m in range(1, 13):
            col = 2 + m
            L = get_column_letter(col)
            c = p.cell(row=row, column=col, value=f"=IF({L}$4>=Roles!$S{i},Coste!$K{row},0)")
            c.number_format = EUR
        p.cell(row=row, column=15, value=f"=SUM(C{row}:N{row})").number_format = EUR
    plast = 4 + len(ROLES)
    tr, cr, hr = plast + 1, plast + 2, plast + 3
    p.cell(row=tr, column=1, value="Total mes")
    p.cell(row=cr, column=1, value="Acumulado")
    p.cell(row=hr, column=1, value="Personas (con la fundadora)")
    for m in range(1, 13):
        col = 2 + m
        L = get_column_letter(col)
        p.cell(row=tr, column=col, value=f"=SUM({L}5:{L}{plast})").number_format = EUR
        prev = get_column_letter(col - 1)
        p.cell(row=cr, column=col, value=(f"={L}{tr}" if m == 1 else f"={prev}{cr}+{L}{tr}")).number_format = EUR
        p.cell(row=hr, column=col, value=f"=COUNTIF(Roles!$S${first}:$S${last},\"<=\"&{L}$4)+1")
    p.cell(row=tr, column=15, value=f"=SUM(C{tr}:N{tr})").number_format = EUR
    for rr in (tr, cr, hr):
        for col in range(1, 16):
            p.cell(row=rr, column=col).fill = TOTAL
            p.cell(row=rr, column=col).font = BOLD
    widths(p, {"A": 30, "B": 6, **{get_column_letter(c): 11 for c in range(3, 15)}, "O": 14})

    chart = BarChart()
    chart.title = "Coste del equipo por mes (ejemplo)"
    chart.y_axis.title = "€"
    chart.x_axis.title = "Mes del plan"
    chart.add_data(Reference(p, min_col=3, max_col=14, min_row=tr, max_row=tr), from_rows=True, titles_from_data=False)
    chart.set_categories(Reference(p, min_col=3, max_col=14, min_row=4, max_row=4))
    chart.legend = None
    chart.height, chart.width = 8, 22
    p.add_chart(chart, f"A{hr + 3}")

    # ── Escenarios ───────────────────────────────────────
    e = wb.create_sheet("Escenarios")
    title(e, "Escenarios de ingresos", "¿Te lo puedes permitir si el año va peor? Amarillo = entrada.")
    head(e, 4, ["Escenario", "Ingresos año 1", "Coste equipo año 1", "Coste / ingresos", "Objetivo", "Semáforo", "Margen hasta el objetivo"])
    scen = [("Conservador", 360000), ("Base", "=Supuestos!B5"), ("Optimista", 480000)]
    for k, (name, rev) in enumerate(scen, start=5):
        e.cell(row=k, column=1, value=name)
        c = e.cell(row=k, column=2, value=rev)
        c.number_format = EUR
        if name != "Base":
            c.fill = INPUT
        e.cell(row=k, column=3, value=f"='Plan 12 meses'!O{tr}").number_format = EUR
        e.cell(row=k, column=4, value=f"=C{k}/B{k}").number_format = PCT
        e.cell(row=k, column=5, value="=Supuestos!$B$6").number_format = PCT
        e.cell(row=k, column=6, value=f"=IF(D{k}<=E{k},\"OK\",\"Revisar\")")
        e.cell(row=k, column=7, value=f"=B{k}*E{k}-C{k}").number_format = EUR
        for col in range(1, 8):
            e.cell(row=k, column=col).border = BOX
    e.conditional_formatting.add("F5:F7", FormulaRule(formula=['F5="Revisar"'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(color="B3261E", bold=True)))
    e.conditional_formatting.add("F5:F7", FormulaRule(formula=['F5="OK"'], fill=PatternFill("solid", fgColor="E7F6F3"), font=Font(color="0B7A6B", bold=True)))
    e["A9"] = "Coste anualizado (diciembre × 12)"
    e["C9"] = f"='Plan 12 meses'!N{tr}*12"
    e["C9"].number_format = EUR
    e["A10"] = "Coste anualizado / ingresos base"
    e["C10"] = "=C9/B6"
    e["C10"].number_format = PCT
    e["A12"] = "Si el conservador sale «Revisar»: retrasa la fase 3 o empieza el rol como contractor a media jornada, y vuelve a mirar."
    widths(e, {"A": 34, "B": 16, "C": 18, "D": 16, "E": 11, "F": 11, "G": 22})
    ch2 = BarChart()
    ch2.title = "Coste del equipo / ingresos por escenario"
    ch2.add_data(Reference(e, min_col=4, min_row=4, max_row=7), titles_from_data=True)
    ch2.set_categories(Reference(e, min_col=1, min_row=5, max_row=7))
    ch2.y_axis.number_format = "0%"
    ch2.legend = None
    ch2.height, ch2.width = 7, 14
    e.add_chart(ch2, "A14")

    # ── Dashboard ────────────────────────────────────────
    d = wb.create_sheet("Dashboard")
    title(d, "Dashboard · primer equipo remoto de Tilde (ejemplo)", "Todo se calcula desde las otras hojas.")
    kpis = [
        ("Personas al final del año", f"='Plan 12 meses'!N{hr}", "0"),
        ("Roles nuevos", f"=COUNTA(Roles!B{first}:B{last})", "0"),
        ("Masa salarial anual (ofertas)", f"=Roles!O{tot}", EUR),
        ("Coste del equipo en el año 1", f"='Plan 12 meses'!O{tr}", EUR),
        ("Coste anualizado (diciembre × 12)", "=Escenarios!C9", EUR),
        ("Coste año 1 / ingresos base", "=Escenarios!D6", PCT),
        ("Objetivo", "=Supuestos!B6", PCT),
        ("Roles con oferta fuera de banda", f"=COUNTIF(Roles!Q{first}:Q{last},\"Fuera*\")", "0"),
        ("Escenario conservador", "=Escenarios!F5", None),
    ]
    head(d, 4, ["Indicador", "Valor"])
    for k, (name, f, fmt) in enumerate(kpis, start=5):
        d.cell(row=k, column=1, value=name).border = BOX
        c = d.cell(row=k, column=2, value=f)
        c.font = Font(bold=True, size=13)
        c.border = BOX
        if fmt:
            c.number_format = fmt
    widths(d, {"A": 38, "B": 22})
    ch3 = LineChart()
    ch3.title = "Coste acumulado del equipo (ejemplo)"
    ch3.add_data(Reference(p, min_col=3, max_col=14, min_row=cr, max_row=cr), from_rows=True, titles_from_data=False)
    ch3.set_categories(Reference(p, min_col=3, max_col=14, min_row=4, max_row=4))
    ch3.legend = None
    ch3.height, ch3.width = 8, 18
    d.add_chart(ch3, "D4")
    ch4 = BarChart()
    ch4.type = "bar"
    ch4.title = "Coste total anual por rol"
    ch4.add_data(Reference(c_, min_col=10, min_row=4, max_row=clast), titles_from_data=True)
    ch4.set_categories(Reference(c_, min_col=1, min_row=5, max_row=clast))
    ch4.legend = None
    ch4.height, ch4.width = 8, 18
    d.add_chart(ch4, "D21")

    wb.move_sheet("Dashboard", offset=-6)
    path = OUT / "modelo-primer-equipo-remoto.xlsx"
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  2 · CSV: inventario y organigrama
# ══════════════════════════════════════════════════════════
def build_csvs() -> list[Path]:
    inv = OUT / "inventario-tareas-tilde.csv"
    with inv.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["tarea", "frecuencia", "horas_semana", "quien_lo_hace_hoy", "area_propuesta"])
        w.writerows(INVENTORY)
    org = OUT / "organigrama-roles.csv"
    with org.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["id", "rol", "reporta_a", "area", "fase", "pais", "modalidad", "mes_inicio", "color_fase"])
        w.writerow(["R0", "Dirección (persona fundadora)", "", "Dirección", 0, "España", "Socia", 0, "#161326"])
        colors = {1: "#22A06B", 2: "#F2B705", 3: "#A5A3B5"}
        for rid, rol, area, rep, fase, pais, mod, _lvl, mes, *_ in ROLES:
            w.writerow([rid, rol, rep, area, fase, pais, mod, mes, colors[fase]])
        w.writerow(["F1", "Red de traductores freelance", "R2", "Traducción y calidad", 0, "Varios", "Proveedores", 0, "#FFFFFF"])
    return [inv, org]


# ══════════════════════════════════════════════════════════
#  3 · Fichas de rol (DOCX)
# ══════════════════════════════════════════════════════════
CARDS = [
    {
        "rol": "Operaciones y proyectos",
        "mision": "Que cada encargo llegue a tiempo, con la calidad prometida y con margen.",
        "resultados": ["Todos los encargos activos en el TMS con plazo y responsable (día 30).", "Entregas a tiempo ≥ 95 % durante 4 semanas seguidas (día 60).", "Margen bruto por proyecto visible cada semana en el panel (día 90)."],
        "resp": ["Presupuestar encargos con la tabla de tarifas", "Asignar traductores y revisores", "Controlar plazos y avisar de riesgos antes de que ocurran", "Facturar y perseguir cobros con la gestoría", "Pagar a la red freelance a mes vencido"],
        "decide": "A quién se asigna cada encargo, plazos internos y descuentos de hasta un 5 %.",
        "kpi": "% de entregas a tiempo · margen bruto por proyecto · días medios de cobro",
        "reporta": "Dirección (R0)",
        "solape": "10:00–14:00 CET con todo el equipo; 15:00–17:00 CET con Atención (Colombia)",
        "lugar": "España · empleo · fase 1 · mes 1",
        "comp": ["Organización y priorización bajo presión", "Manejo de TMS y hojas de cálculo", "Comunicación escrita clara y asíncrona"],
    },
    {
        "rol": "Lead de calidad lingüística",
        "mision": "Que ninguna entrega salga sin pasar el control de calidad acordado con el cliente.",
        "resultados": ["Guía de estilo y glosario de los 10 clientes principales (día 30).", "LQA por muestreo en el 100 % de entregas grandes (día 60).", "Red freelance evaluada y clasificada A/B/C (día 90)."],
        "resp": ["Hacer el LQA de entregas grandes", "Mantener glosarios y guías de estilo", "Seleccionar y probar traductores nuevos", "Dar feedback a la red freelance", "Traducir urgencias ES-EN y PT"],
        "decide": "Si una entrega sale o vuelve a revisión, y qué freelancers entran o salen de la red.",
        "kpi": "Puntuación LQA media · reclamaciones por cada 100 encargos",
        "reporta": "Dirección (R0)",
        "solape": "10:00–14:00 CET (09:00–13:00 en Portugal)",
        "lugar": "Portugal · EOR · fase 1 · mes 2",
        "comp": ["Traducción ES-EN-PT nivel nativo o C2", "Metodologías de calidad (p. ej., MQM)", "Liderar a personas que no dependen de ti"],
    },
    {
        "rol": "Ventas y cuentas",
        "mision": "Llenar la agenda de encargos con clientes recurrentes y rentables.",
        "resultados": ["CRM limpio y pipeline con 40 cuentas objetivo (día 30).", "8 llamadas de descubrimiento al mes (día 60).", "3 clientes nuevos con contrato marco (día 90)."],
        "resp": ["Prospectar SaaS y e-commerce que se internacionalizan", "Llamadas de descubrimiento y propuestas", "Renovar y ampliar cuentas clave", "Mantener el CRM al día", "Pasar a Operaciones cada encargo con su brief"],
        "decide": "Precio dentro de la tabla de tarifas y condiciones estándar del contrato marco.",
        "kpi": "Ingresos nuevos al mes · % de clientes que repiten en 90 días",
        "reporta": "Dirección (R0)",
        "solape": "10:00–14:00 CET",
        "lugar": "España · empleo · fase 2 · mes 4",
        "comp": ["Venta consultiva B2B", "Escribir propuestas", "Disciplina con el CRM"],
    },
    {
        "rol": "Atención al cliente",
        "mision": "Que cada cliente reciba respuesta útil en menos de 4 horas laborables.",
        "resultados": ["Plantillas de respuesta para las 15 dudas más comunes (día 30).", "Primera respuesta < 4 h el 90 % de las veces (día 60).", "Encuesta tras entrega con respuesta ≥ 30 % (día 90)."],
        "resp": ["Responder dudas y cambios de clientes", "Gestionar reclamaciones y reentregas con Calidad", "Enviar la encuesta tras cada entrega", "Mantener la base de conocimiento", "Avisar a Ventas de oportunidades"],
        "decide": "Reentregas sin coste hasta 1 página y compensaciones dentro de la política.",
        "kpi": "Tiempo de primera respuesta · CSAT tras entrega",
        "reporta": "Operaciones y proyectos (R1)",
        "solape": "15:00–18:00 CET = 09:00–12:00 en Medellín (horario de invierno)",
        "lugar": "Colombia · contractor · fase 3 · mes 7",
        "comp": ["Español nativo e inglés B2", "Empatía por escrito", "Autonomía con entregables claros"],
    },
    {
        "rol": "Marketing de contenidos",
        "mision": "Que los equipos de producto de SaaS piensen en Tilde cuando lanzan en otro idioma.",
        "resultados": ["Calendario editorial de 3 meses (día 30).", "8 publicaciones y 1 newsletter al mes (día 60).", "2 casos de éxito publicados con permiso del cliente (día 90)."],
        "resp": ["Publicar en LinkedIn", "Newsletter mensual", "Casos de éxito y web", "Guías descargables de localización", "Medir qué contenido trae llamadas"],
        "decide": "Temas, formatos y calendario dentro del plan trimestral.",
        "kpi": "Leads cualificados desde contenido · suscripciones a la newsletter",
        "reporta": "Ventas y cuentas (R3)",
        "solape": "10:00–14:00 CET",
        "lugar": "España · empleo · fase 3 · mes 9",
        "comp": ["Escritura B2B", "SEO básico", "Analítica de contenido"],
    },
]


def shade(cell, hex_fill: str) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_fill)
    tcPr.append(shd)


def base_doc(title_text: str, subtitle: str) -> Document:
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    h = doc.add_heading(title_text, level=0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph(subtitle)
    p.runs[0].italic = True
    p.runs[0].font.color.rgb = RGBColor(0x6C, 0x68, 0x80)
    return doc


def warn(doc: Document, text: str) -> None:
    t = doc.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    c = t.rows[0].cells[0]
    shade(c, "FFF4DC")
    c.text = text
    c.paragraphs[0].runs[0].font.size = Pt(9.5)
    doc.add_paragraph()


def bands_for(rol: str) -> tuple[int, int, int]:
    # Igual que la hoja: mediana del benchmark × factor de zona, ± 15 %.
    bench = {b[0]: sorted(b[1:])[1] for b in BENCH}
    role = next(x for x in ROLES if x[1] == rol)
    zone = next(c[1] for c in COUNTRIES if c[0] == role[5])
    factor = next(z[2] for z in ZONES if z[0] == zone)
    mid = round(round(bench[rol], -2) * factor, -2)
    return round(mid * 0.85, -2), mid, round(mid * 1.15, -2)


def eur(n: float) -> str:
    return f"{n:,.0f} €".replace(",", ".")


def build_cards() -> Path:
    doc = base_doc("Fichas de rol · primer equipo remoto", f"Tilde (caso inventado) · 45 MIN CHALLENGE · ActiveXRemote · {VERIFIED}")
    warn(doc, "Ejemplo ficticio. Las bandas salen de la hoja «modelo-primer-equipo-remoto.xlsx» y son ilustrativas. Una ficha describe un ROL, no a una persona: una misma persona puede cubrir dos roles al principio.")
    for card in CARDS:
        lo, mid, hi = bands_for(card["rol"])
        doc.add_heading(card["rol"], level=1)
        rows = [
            ("Misión", card["mision"]),
            ("Resultados a 30 · 60 · 90 días", "\n".join(f"• {x}" for x in card["resultados"])),
            ("Responsabilidades (máx. 5)", "\n".join(f"{i}. {x}" for i, x in enumerate(card["resp"], 1))),
            ("Decide sin pedir permiso", card["decide"]),
            ("Se mide por", card["kpi"]),
            ("Reporta a", card["reporta"]),
            ("Horas de solape", card["solape"]),
            ("País · modalidad · fase · inicio", card["lugar"]),
            ("Banda (ilustrativa)", f"{eur(lo)} · {eur(mid)} · {eur(hi)} brutos al año"),
            ("Competencias clave", " · ".join(card["comp"])),
        ]
        t = doc.add_table(rows=0, cols=2)
        t.style = "Table Grid"
        for k, v in rows:
            cells = t.add_row().cells
            cells[0].text = k
            cells[0].paragraphs[0].runs[0].bold = True
            shade(cells[0], "EEECFB")
            cells[1].text = v
        doc.add_paragraph()
    doc.add_page_break()
    doc.add_heading("Plantilla en blanco", level=1)
    t = doc.add_table(rows=0, cols=2)
    t.style = "Table Grid"
    for k in ["Rol", "Misión (una frase: para qué existe)", "Resultados a 30 · 60 · 90 días", "Responsabilidades (máx. 5)", "Decide sin pedir permiso", "Se mide por (1–2 indicadores)", "Reporta a", "Horas de solape (con zona horaria)", "País · modalidad · fase · inicio", "Banda (mín · medio · máx)", "Competencias clave"]:
        cells = t.add_row().cells
        cells[0].text = k
        cells[0].paragraphs[0].runs[0].bold = True
        shade(cells[0], "EEECFB")
        cells[1].text = "\n"
    path = OUT / "fichas-de-rol.docx"
    doc.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  4 · Política retributiva y oferta (DOCX)
# ══════════════════════════════════════════════════════════
def build_policy() -> Path:
    doc = base_doc("Política retributiva y guía de oferta", f"Tilde (caso inventado) · plantilla orientativa · {VERIFIED}")
    warn(doc, "Documento orientativo para adaptar. No es asesoramiento laboral ni legal. Revísalo con una asesoría laboral de cada país antes de aplicarlo, y comprueba el convenio colectivo aplicable y el salario mínimo vigentes.")

    doc.add_heading("1. Principios", level=1)
    for x in [
        "Pagamos por ROL y NIVEL, no por lo bien que negocia cada persona.",
        "Cada rol tiene una banda: mínimo, punto medio y máximo (± 15 % sobre el punto medio).",
        "El punto medio sale de tres fuentes de mercado (hoja Benchmark) y se revisa cada enero.",
        "Política por zonas: España 1,00 · Portugal y UE sur 0,80 · Latinoamérica 0,55 (factores de ejemplo). Nunca por debajo del salario mínimo ni de las tablas del convenio del país.",
        "Ofertas entre 0,95 y 1,05 de compa-ratio. Fuera de ese rango, lo aprueba Dirección por escrito con el motivo.",
        "Salario no es coste: el presupuesto se hace con la hoja Coste (cotización de empresa, cuota EOR, herramientas y equipo).",
    ]:
        doc.add_paragraph(x, style="List Bullet")

    doc.add_heading("2. Transparencia salarial en la oferta (España)", level=1)
    doc.add_paragraph(
        "Desde el 19 de noviembre de 2026, el Real Decreto-ley 39/2026 (BOE-A-2026-24121) añade al artículo 5 de la Ley 3/2023, de Empleo, "
        "el principio de transparencia retributiva previa al empleo. En resumen, según el texto publicado:"
    )
    for x in [
        "Las ofertas de empleo incluyen la retribución inicial del puesto, basada en criterios objetivos y neutros, y el convenio colectivo aplicable.",
        "No se pregunta a las personas candidatas por su historial retributivo actual o anterior.",
        "Los anuncios y las denominaciones de los puestos son neutros en cuanto al género y en formato accesible.",
    ]:
        doc.add_paragraph(x, style="List Bullet")
    doc.add_paragraph(
        "Fuente: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24121 . La Directiva (UE) 2023/970 aplica también en Portugal y el resto de la UE: "
        "comprueba cómo la ha incorporado cada país. Para contractors fuera de la UE, publicar la tarifa igualmente es buena práctica."
    )

    doc.add_heading("3. Anuncio de ejemplo (Operaciones y proyectos)", level=1)
    lo, mid, hi = bands_for("Operaciones y proyectos")
    ad = [
        "Puesto: Responsable de operaciones y proyectos (remoto desde España)",
        "Qué harás: planificar y entregar a tiempo los encargos de traducción de clientes SaaS y e-commerce, con una red de 9 traductores freelance.",
        f"Retribución inicial: {eur(34000)} brutos al año en 14 pagas (banda del puesto {eur(lo)}–{eur(hi)}).",
        "Convenio colectivo aplicable: [nombre del convenio, búscalo en REGCON: expinterweb.mites.gob.es/regcon].",
        "Jornada: completa, con solape de 10:00 a 14:00 (CET). El resto, asíncrono.",
        "Proceso: llamada de 20 min · ejercicio práctico pagado de 2 h · entrevista con Dirección. Respuesta en 10 días.",
        "Qué no te preguntaremos: cuánto cobras ahora o cobrabas antes.",
    ]
    for x in ad:
        doc.add_paragraph(x)

    doc.add_heading("4. Cuando una candidatura pide más que el máximo", level=1)
    doc.add_paragraph(
        f"Ejemplo: piden {eur(41000)} y el máximo de la banda es {eur(hi)}. Responde con criterio y sin regatear: "
        "agradece, explica la banda y su fuente, ofrece lo que sí puedes mover y deja la puerta abierta."
    )
    doc.add_paragraph(
        "«Gracias por decírnoslo con claridad. La banda de este puesto es de "
        f"{eur(lo)} a {eur(hi)}, calculada con datos de mercado de este año, y es la misma para cualquier persona en este nivel. "
        "Podemos ofrecerte 36.500 € y una revisión a los 6 meses ligada a los resultados de la ficha del rol. "
        "Si tu experiencia encaja en el nivel superior, lo valoramos con el ejercicio práctico.»"
    ).runs[0].italic = True

    doc.add_heading("5. Registro y revisiones", level=1)
    for x in [
        "Registro retributivo: en España toda empresa debe llevar un registro con los valores medios de salarios desglosados por sexo (art. 28.2 del Estatuto de los Trabajadores y RD 902/2020). Pide a tu asesoría la plantilla.",
        "Revisión anual de bandas en enero: actualiza la hoja Benchmark y anota la fecha de cada fuente.",
        "Cambios de país de una persona: se recalcula su zona en la siguiente revisión, nunca a la baja de un mes para otro sin acuerdo.",
    ]:
        doc.add_paragraph(x, style="List Bullet")
    path = OUT / "politica-retributiva-y-oferta.docx"
    doc.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  5 · Prompts
# ══════════════════════════════════════════════════════════
PROMPTS = f"""# Prompts · Tu primer equipo remoto (45 MIN CHALLENGE)

> Úsalos con el asistente de IA que prefieras. Nunca pegues datos personales de
> candidaturas: trabaja con roles y cifras. Las cifras de ejemplo son de un caso
> inventado (Tilde). Revisados el {VERIFIED}.

## 1. Prompt de sistema · arquitecto/a de equipos remotos

```
Eres una consultora senior de organización para empresas remotas de menos de 20 personas.
Trabajas con ROLES, no con personas. Reglas:
- Cada área tiene una sola persona responsable.
- Cada rol tiene misión (1 frase), máximo 5 responsabilidades, qué decide sin pedir
  permiso, 1-2 indicadores de resultado y horas de solape con zona horaria.
- En remoto se mide por resultados, nunca por horas conectadas.
- No das asesoramiento legal, fiscal ni laboral: si algo depende de la ley de un país,
  lo marcas con (CONFIRMAR CON ASESORÍA) y das la fuente oficial donde comprobarlo.
- Si te faltan datos, pregunta antes de inventar.
Responde en español de España, en tablas cuando sea posible.
```

## 2. Agrupar el inventario en áreas

```
Te paso el inventario de tareas de mi negocio en CSV (tarea, frecuencia, horas_semana,
quien_lo_hace_hoy). Agrúpalas en 4-6 áreas por afinidad. Para cada área:
1. nombre del área, 2. tareas que incluye, 3. horas a la semana que suma,
4. qué rol la cubriría y si puede ser el mismo rol que otra área al principio.
Al final, dime cuántas horas semanales hace hoy la persona fundadora y cuáles
liberaría primero para recuperar tiempo de dirección.

[pega aquí inventario-tareas-tilde.csv o el tuyo]
```

## 3. Escribir la ficha de un rol

```
Con el área «Operaciones» del inventario, escribe la ficha del rol con este formato:
Misión · Resultados a 30, 60 y 90 días (medibles) · Responsabilidades (máx. 5) ·
Decide sin pedir permiso · Se mide por · Reporta a · Horas de solape (CET) ·
Competencias clave (3).
Contexto: agencia de traducción online, 9 traductores freelance, clientes SaaS y
e-commerce, equipo en España, Portugal y Colombia.
```

## 4. Auditar el organigrama

```
Este es mi organigrama en CSV (id, rol, reporta_a, área, fase). Busca:
- áreas sin responsable o con dos responsables,
- personas con más de 5 reportes directos,
- roles que mezclan decidir y ejecutar lo mismo que otro,
- dependencias de horario imposibles por zona horaria.
Devuélveme una tabla: problema · por qué importa · cambio concreto.
```

## 5. Anuncio de empleo con retribución inicial

```
Escribe el anuncio del rol «Operaciones y proyectos» con:
- denominación neutra en cuanto al género,
- retribución inicial: 34.000 € brutos/año en 14 pagas (banda 29.300 €-39.700 €),
- campo para el convenio colectivo aplicable (lo relleno yo),
- solape horario 10:00-14:00 CET y el resto asíncrono,
- proceso en 3 pasos con plazos,
- sin pedir historial salarial.
Máximo 220 palabras. (En España, Ley 3/2023 art. 5 g tras el RDL 39/2026: CONFIRMAR CON ASESORÍA.)
```

## 6. Responder a una petición fuera de banda

```
Una candidatura para «Operaciones y proyectos» pide 41.000 €. Nuestra banda es
29.300 €-39.700 € y el punto medio 34.500 €. Escribe una respuesta amable y firme
de 90-120 palabras que: explique la banda y su fuente, ofrezca 36.500 € y una
revisión a los 6 meses ligada a los resultados de la ficha, y no pida su salario actual.
```

## 7. Revisar el modelo de costes

```
Te paso la hoja Coste de mi modelo (rol, país, modalidad, salario, % coste empleador,
cuota EOR). Señala:
- qué % parecen fuera de lo habitual para ese país y con qué fuente oficial lo compruebo,
- qué costes faltan (seguro de accidentes, vigilancia de la salud, prestaciones, equipo),
- si alguna modalidad (contractor, EOR, empleo) tiene riesgo de estar mal elegida según
  cómo se dirige el trabajo. Marca todo con (CONFIRMAR CON ASESORÍA).
```
"""


def build_prompts() -> Path:
    path = OUT / "prompts-primer-equipo.md"
    path.write_text(PROMPTS, encoding="utf-8")
    return path


if __name__ == "__main__":
    out = [build_xlsx(), *build_csvs(), build_cards(), build_policy(), build_prompts()]
    for o in out:
        print(f"{o.relative_to(ROOT)}  {o.stat().st_size:,} B")
