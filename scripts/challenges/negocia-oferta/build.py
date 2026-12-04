#!/usr/bin/env python3
"""
Genera los descargables del challenge «Negocia tu oferta remota: contraoferta
con datos y guion palabra por palabra» (versión PRO) en
private/challenges/negocia-oferta/.

    python3 scripts/challenges/negocia-oferta/build.py

Caso de EJEMPLO, inventado: Dani Ortega (product manager, Valencia) negocia la
oferta de Quillfern (fintech ficticia de Dublín, contrato vía EOR en España) y
la compara con Brightmoss (SaaS ficticia de Berlín, como contractor). Cobalto
Pagos, su empresa actual, también es ficticia.

Datos de mercado reales y con fecha (cambian; compruébalos el día que negocies):
  Levels.fyi · Product Manager · España: mediana de compensación total 82.396 €,
  p25 62.853 €, p75 106.291 €, p90 136.205 €, 87 sueldos, actualizado el 3 dic. 2026.
  Indeed · Product Manager · España: media 48.970 €, 404 sueldos, 29 nov. 2026.

Los guiones y prompts se leen del guion del vídeo
(src/lib/challenges/videos/negocia-oferta.ts) para que digan lo mismo.
No es asesoramiento legal ni fiscal.

Archivos:
  1. comparador-ofertas.xlsx            Mercado, ancla, ofertas en valor total y equity, con fórmulas.
  2. guion-negociacion.docx             Todo el guion: números, frases, llamada, objeciones, caducidad.
  3. email-contraoferta.md              Seis emails en inglés (ejemplo + plantilla).
  4. prompts-claude-negociacion.md      Proyecto de Claude y 5 prompts.
  5. checklist-compensacion-total.csv   30 puntos que revisar en cualquier oferta remota.
  6. tarjeta-llamada.png                Tarjeta para tener delante en la llamada.
"""

from __future__ import annotations

import csv
import math
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "negocia-oferta"
OUT.mkdir(parents=True, exist_ok=True)
TS = (ROOT / "src" / "lib" / "challenges" / "videos" / "negocia-oferta.ts").read_text(encoding="utf-8")


def ts_const(name: str) -> str:
    m = re.search(rf"export const {name} = `(.*?)`;", TS, re.S)
    if not m:
        raise SystemExit(f"No encuentro {name} en el guion")
    return m.group(1)


SCRIPT_EXPECTATIONS = ts_const("SCRIPT_EXPECTATIONS")
EMAIL_COUNTER = ts_const("EMAIL_COUNTER")
CALL_SCRIPT = ts_const("CALL_SCRIPT")
EXPLODING = ts_const("EXPLODING")
CLAUDE_PROJECT = ts_const("CLAUDE_PROJECT")
PROMPT_OFFER = ts_const("PROMPT_OFFER")
PROMPT_ROLEPLAY = ts_const("PROMPT_ROLEPLAY")

# ── Mercado (público, con fecha) ──────────────────────────
MARKET = [
    ("Levels.fyi", "p25 · compensación total", 62853, 87, "03/12/2026", "https://www.levels.fyi/t/product-manager/locations/spain", "Empresas tecnológicas; datos aportados por profesionales"),
    ("Levels.fyi", "Mediana · compensación total", 82396, 87, "03/12/2026", "https://www.levels.fyi/t/product-manager/locations/spain", "Empresas tecnológicas; datos aportados por profesionales"),
    ("Levels.fyi", "p75 · compensación total", 106291, 87, "03/12/2026", "https://www.levels.fyi/t/product-manager/locations/spain", "Empresas tecnológicas; datos aportados por profesionales"),
    ("Levels.fyi", "p90 · compensación total", 136205, 87, "03/12/2026", "https://www.levels.fyi/t/product-manager/locations/spain", "Empresas tecnológicas; datos aportados por profesionales"),
    ("Indeed Salarios", "Media · sueldo", 48970, 404, "29/11/2026", "https://es.indeed.com/career/product-manager/salaries", "Mercado local general"),
    ("Glassdoor (tu empresa)", "Rango del puesto", None, None, None, "https://www.glassdoor.es/Sueldos/index.htm", "Rellénalo tú"),
    ("Rango publicado (EE. UU.)", "Banda de la empresa", None, None, None, "https://www.linkedin.com/jobs/", "Ofertas de la misma empresa en Colorado, California, Nueva York o Washington"),
]

WALK, TARGET, MARGIN, CURRENT = 74000, 80000, 0.055, 58000
ANCHOR = int(math.ceil(max(TARGET * (1 + MARGIN), 82396) / 500) * 500)

# ── Ofertas: (nombre, tipo, base, bonus%, prob, opciones, strike, valor ref, años, riesgo,
#              bono firma, teletrabajo/mes, equipo, formación, días vac., horas fuera, costes contractor)
OFFERS = [
    ("Actual · Cobalto Pagos", "Empleo directo · España", 58000, 0, 0, 0, 0, 0, 4, 0.5, 0, 0, 0, 500, 23, 0, 0),
    ("Quillfern · oferta", "EOR en España · laboral", 72000, 0.08, 0.8, 3000, 4, 10, 4, 0.5, 0, 100, 1500, 1000, 25, 0, 0),
    ("Brightmoss", "Contractor · factura mensual", 85000, 0, 0, 0, 0, 0, 4, 0.5, 0, 0, 0, 0, 0, 3, 4800),
    ("Quillfern · tras negociar", "EOR en España · laboral", 80000, 0.08, 0.8, 4000, 4, 10, 4, 0.5, 3000, 100, 1500, 1500, 25, 0, 0),
]
REF_DAYS, WORK_DAYS, HOURS_YEAR, WEEKS = 22, 220, 1760, 46


def value(o):
    _, _, base, bp, prob, n, k, ref, yrs, risk, sign, home, equip, learn, days, hours, costs = o
    eq = max(0, ref - k) * n / yrs * (1 - risk) if yrs else 0
    return base + base * bp * prob + eq + sign + home * 12 + equip / 3 + learn + base / WORK_DAYS * (days - REF_DAYS) - hours * WEEKS * (base / HOURS_YEAR) - costs


# ── Estilos ───────────────────────────────────────────────
GREEN = "3F6212"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=GREEN)
CALC = PatternFill("solid", fgColor="F3F2F8")
ALERT = PatternFill("solid", fgColor="FDECEA")
GOOD = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=GREEN)
NOTE = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
EUR = '#,##0 "€";[Red]-#,##0 "€"'
PCT = "0.0%"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = CENTER
        cell.border = BOX


def put(ws, ref, v, fill=None, fmt=None, bold=False):
    c = ws[ref]
    c.value = v
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    c.border = BOX
    return c


def build_xlsx():
    wb = Workbook()

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 26
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Comparador de ofertas remotas · Negociación"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado (Dani Ortega, Quillfern, Brightmoss). Sustituye lo amarillo por tus datos."
    ws["B3"].font = NOTE
    rows = [
        ("Orden", ""),
        ("1 · Contraoferta", "Escribe tu mínimo (C5), tu objetivo (C6) y el margen del ancla (C7). No los compartas con nadie."),
        ("2 · Mercado", "Apunta cada fuente con su fecha y su número de datos. En C12 eliges qué mediana usar: la población que se parece a la empresa que te contrata."),
        ("3 · Contraoferta", "El ancla se calcula sola: objetivo + margen, nunca por debajo de la mediana elegida y redondeada a 500 € (cifra precisa). Debajo, la escalera de concesiones."),
        ("4 · Ofertas", "Una columna por oferta (y tu empleo actual). Rellena el bloque amarillo de abajo (filas 21–35). Arriba ves el valor total del año 1 y el ranking."),
        ("5 · Equity", "Si hay opciones o RSU, calcula su valor por año de vesting y apunta las respuestas de RR. HH."),
        ("", ""),
        ("Cómo se calcula el valor total", "Base + bonus esperado (objetivo × probabilidad) + equity anual con descuento por riesgo + bono de firma + teletrabajo × 12 + equipo ÷ 3 años + formación + valor de los días de vacaciones por encima de 22 − coste de las horas fuera de tu franja − costes de contractor."),
        ("Supuestos", "Días laborables/año 220, horas/año 1.760, semanas trabajadas 46 y 22 días de vacaciones de referencia (pestaña Ofertas, filas 37–40). Cámbialos si no te encajan."),
        ("", ""),
        ("Leyenda", ""),
        ("Amarillo", "Entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", ""),
        ("Aviso", "Comparación orientativa en bruto: el neto depende de impuestos y cotizaciones de tu país y de si eres asalariado o autónomo. Los costes de contractor son un ejemplo: confírmalos con tu gestoría. Las cifras de mercado son públicas y con fecha (Levels.fyi 03/12/2026, Indeed 29/11/2026) y cambian. No es asesoramiento legal ni fiscal."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        a.font = BOLD
        if v == "" and k:
            a.font = Font(bold=True, size=12, color=GREEN)
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        ws.row_dimensions[r].height = 46 if len(v) > 200 else 32 if len(v) > 100 else 18
        r += 1

    # ── 2. Mercado ──
    mk = wb.create_sheet("Mercado")
    for col, w in zip("ABCDEFGH", [3, 26, 30, 14, 10, 13, 52, 46]):
        mk.column_dimensions[col].width = w
    mk["B2"] = "Mercado · Product Manager · España (ejemplo)"
    mk["B2"].font = TITLE
    mk["B3"] = "Cada dato con su fuente, su número de sueldos y su fecha. Sin fecha, un dato no sirve."
    mk["B3"].font = NOTE
    header(mk, 4, ["", "Fuente", "Dato", "Valor (€)", "N.º", "Fecha", "Enlace", "Población"])
    for i, (src, kind, val, n, date, url, popl) in enumerate(MARKET):
        row = 5 + i
        mk.cell(row=row, column=2, value=src)
        mk.cell(row=row, column=3, value=kind)
        for col, v in ((4, val), (5, n), (6, date)):
            c = mk.cell(row=row, column=col, value=v)
            c.fill = INPUT
        mk.cell(row=row, column=4).number_format = EUR
        mk.cell(row=row, column=7, value=url)
        mk.cell(row=row, column=8, value=popl)
        for col in range(2, 9):
            mk.cell(row=row, column=col).border = BOX
    mk["B12"] = "Mediana elegida para el ancla"
    mk["B12"].font = BOLD
    put(mk, "C12", "=D6", INPUT, EUR, True)
    mk["D12"] = "← por defecto, la mediana de Levels.fyi (D6). Escribe otra si tu empresa se parece más a otra población."
    mk["D12"].font = NOTE
    mk["B13"] = "Brecha entre fuentes"
    put(mk, "C13", "=IFERROR(D6/D9-1,\"—\")", CALC, PCT)
    mk["D13"] = "Levels.fyi frente a Indeed: dos poblaciones distintas, no un error."
    mk["D13"].font = NOTE
    mk["B14"] = "Tu ancla frente a la mediana"
    put(mk, "C14", "=IFERROR(Contraoferta!C9/C12-1,\"—\")", CALC, PCT)

    # ── 3. Contraoferta ──
    co = wb.create_sheet("Contraoferta")
    for col, w in zip("ABCDE", [4, 52, 16, 44, 30]):
        co.column_dimensions[col].width = w
    co["B2"] = "Tus tres números y la escalera de concesiones"
    co["B2"].font = TITLE
    co["B4"] = "TUS TRES NÚMEROS (privados)"
    co["B4"].font = Font(bold=True, color=GREEN)
    items = [
        (5, "Mínimo (walk-away): por debajo, digo que no", WALK, INPUT, EUR),
        (6, "Objetivo: lo que de verdad quiero", TARGET, INPUT, EUR),
        (7, "Margen del ancla sobre el objetivo", MARGIN, INPUT, PCT),
        (8, "Mediana de mercado (de la pestaña Mercado)", "=Mercado!C12", CALC, EUR),
        (9, "ANCLA: la cifra que digo en voz alta", "=CEILING(MAX(C6*(1+C7),C8),500)", CALC, EUR),
        (10, "Margen para ceder (ancla − objetivo)", "=C9-C6", CALC, EUR),
        (11, "Sueldo actual (sólo para ti)", CURRENT, INPUT, EUR),
        (12, "Subida del objetivo sobre el actual", "=IFERROR(C6/C11-1,\"—\")", CALC, PCT),
    ]
    for row, lab, v, fill, fmt in items:
        co.cell(row=row, column=1, value=row).font = Font(color="9A96AD")
        co.cell(row=row, column=2, value=lab).border = BOX
        put(co, f"C{row}", v, fill, fmt, row == 9)
    co["B9"].font = BOLD
    co["D9"] = "MULTIPLO.SUPERIOR en Excel en español: redondea hacia arriba a 500 €."
    co["D9"].font = NOTE
    co["B14"] = "Comprobaciones"
    co["B14"].font = Font(bold=True, color=GREEN)
    checks = [
        (15, "El objetivo está por encima del mínimo", '=IF(C6>=C5,"✓","⚠ Revisa: objetivo < mínimo")'),
        (16, "El ancla está por encima del objetivo", '=IF(C9>C6,"✓","⚠ Sube el margen")'),
        (17, "El ancla no pasa del p90 de Levels.fyi", '=IF(C9<=Mercado!D8,"✓","⚠ Muy alta: necesitarás una razón muy sólida")'),
    ]
    for row, lab, f in checks:
        co.cell(row=row, column=2, value=lab).border = BOX
        put(co, f"C{row}", f, CALC)
    co.conditional_formatting.add("C15:C17", FormulaRule(formula=['LEFT(C15,1)="⚠"'], fill=ALERT))
    co["B19"] = "ESCALERA DE CONCESIONES (cada paso, a cambio de algo)"
    co["B19"].font = Font(bold=True, color=GREEN)
    header(co, 20, ["", "Paso", "Base", "Qué pido a cambio", "Control"], 1)
    ladder = [
        (21, "1 · Ancla (email y llamada)", "=C9", "—"),
        (22, "2 · Primera concesión", "=CEILING(C9-C10/2,500)", "Revisión salarial a 6 meses, por escrito y con criterios"),
        (23, "3 · Objetivo", "=C6", "Bono de firma + más opciones (o formación) para cubrir la diferencia"),
        (24, "4 · Mínimo: no bajo de aquí", "=C5", "Si no llegan: «Thank you, I'll need to decline»"),
    ]
    for row, lab, f, ask in ladder:
        co.cell(row=row, column=2, value=lab).border = BOX
        put(co, f"C{row}", f, CALC, EUR)
        c = co.cell(row=row, column=4, value=ask)
        c.fill = INPUT
        c.border = BOX
        c.alignment = WRAP
        put(co, f"E{row}", f'=IF(C{row}<$C$5,"⚠ Por debajo del mínimo","✓")', CALC)
        co.row_dimensions[row].height = 30

    # ── 4. Ofertas ──
    of = wb.create_sheet("Ofertas")
    of.column_dimensions["A"].width = 4
    of.column_dimensions["B"].width = 46
    for col in "CDEF":
        of.column_dimensions[col].width = 22
    of["B1"] = "Ofertas · valor total del año 1 (bruto, orientativo)"
    of["B1"].font = TITLE
    of["B2"] = "Rellena el bloque amarillo (filas 21–35). Ejemplo inventado: sustituye las columnas por tus ofertas."
    of["B2"].font = NOTE
    header(of, 4, ["", "Concepto (año 1)"] + [o[0] for o in OFFERS])
    for j, o in enumerate(OFFERS):
        c = of.cell(row=3, column=3 + j, value=o[1])
        c.font = NOTE
        c.alignment = CENTER
    calc_rows = [
        (5, "Base bruta anual", "={c}21"),
        (6, "Bonus esperado (objetivo × probabilidad)", "={c}21*{c}22*{c}23"),
        (7, "Equity anual (con descuento por riesgo)", "=IFERROR(MAX(0,{c}26-{c}25)*{c}24/{c}27*(1-{c}28),0)"),
        (8, "Bono de firma (año 1)", "={c}29"),
        (9, "Teletrabajo (12 × mensual)", "={c}30*12"),
        (10, "Equipo (inicial ÷ 3 años)", "={c}31/3"),
        (11, "Formación anual", "={c}32"),
        (12, "Vacaciones frente a 22 días", "={c}21/$C$38*({c}33-$C$37)"),
        (13, "Horas fuera de tu franja", "=-{c}34*$C$40*({c}21/$C$39)"),
        (14, "Costes de contractor", "=-{c}35"),
    ]
    for row, lab, f in calc_rows:
        of.cell(row=row, column=1, value=row).font = Font(color="9A96AD")
        of.cell(row=row, column=2, value=lab).border = BOX
        for j in range(len(OFFERS)):
            col = "CDEF"[j]
            put(of, f"{col}{row}", f.format(c=col), CALC, EUR)
    of.cell(row=16, column=2, value="VALOR TOTAL AÑO 1").font = Font(bold=True, size=12)
    of.cell(row=17, column=2, value="Ranking (1 = mejor)").font = BOLD
    of.cell(row=18, column=2, value="Diferencia con tu empleo actual").font = BOLD
    of.cell(row=19, column=2, value="Base frente a valor total").font = BOLD
    for j in range(len(OFFERS)):
        col = "CDEF"[j]
        put(of, f"{col}16", f"=SUM({col}5:{col}14)", CALC, EUR, True)
        put(of, f"{col}17", f"=RANK({col}16,$C$16:$F$16)", CALC)
        put(of, f"{col}18", f"={col}16-$C$16", CALC, EUR)
        put(of, f"{col}19", f"=IFERROR({col}16/{col}5-1,0)", CALC, PCT)
    of.conditional_formatting.add("C17:F17", FormulaRule(formula=["C17=1"], fill=GOOD, font=Font(bold=True, color="0B7A6B")))
    of.conditional_formatting.add("C19:F19", FormulaRule(formula=["C19<0"], fill=ALERT))
    of["B20"] = "DATOS DE CADA OFERTA (entrada)"
    of["B20"].font = Font(bold=True, color=GREEN)
    inputs = [
        (21, "Base bruta anual (€)", 2, EUR),
        (22, "Bonus objetivo (% de la base)", 3, PCT),
        (23, "Probabilidad de cobrar el bonus", 4, "0%"),
        (24, "Número de opciones o RSU", 5, "#,##0"),
        (25, "Precio de ejercicio por acción (€; 0 si son RSU)", 6, "0.00"),
        (26, "Valor de referencia por acción (€)", 7, "0.00"),
        (27, "Años de vesting", 8, "0"),
        (28, "Descuento por riesgo (startup: 50 % si no sabes más)", 9, "0%"),
        (29, "Bono de firma (€)", 10, EUR),
        (30, "Teletrabajo mensual (€)", 11, EUR),
        (31, "Equipo inicial (€)", 12, EUR),
        (32, "Formación anual (€)", 13, EUR),
        (33, "Días de vacaciones pagados (laborables)", 14, "0"),
        (34, "Horas a la semana fuera de tu franja", 15, "0.0"),
        (35, "Costes anuales de contractor (cuota, gestoría, seguro) (€)", 16, EUR),
    ]
    for row, lab, idx, fmt in inputs:
        of.cell(row=row, column=1, value=row).font = Font(color="9A96AD")
        of.cell(row=row, column=2, value=lab).border = BOX
        for j, o in enumerate(OFFERS):
            put(of, f"{'CDEF'[j]}{row}", o[idx], INPUT, fmt)
    of["B36"] = "SUPUESTOS"
    of["B36"].font = Font(bold=True, color=GREEN)
    for row, lab, v in ((37, "Días de vacaciones de referencia", REF_DAYS), (38, "Días laborables al año", WORK_DAYS), (39, "Horas de trabajo al año", HOURS_YEAR), (40, "Semanas trabajadas al año", WEEKS)):
        of.cell(row=row, column=2, value=lab).border = BOX
        put(of, f"C{row}", v, INPUT)
    of["B42"] = "Los 4.800 € de costes de Brightmoss son un EJEMPLO para el caso inventado: calcula los tuyos con tu gestoría (cuota de autónomos, gestoría, seguros, equipo). Comparación en bruto: el neto depende de tus impuestos."
    of["B42"].font = NOTE
    of["B42"].alignment = WRAP
    of.merge_cells("B42:F43")
    of.freeze_panes = "C5"
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Valor total año 1"
    ch.height, ch.width = 7, 16
    ch.add_data(Reference(of, min_col=3, max_col=6, min_row=16), from_rows=True, titles_from_data=False)
    ch.set_categories(Reference(of, min_col=3, max_col=6, min_row=4))
    ch.legend = None
    of.add_chart(ch, "H4")

    # ── 5. Equity ──
    eq = wb.create_sheet("Equity")
    for col, w in zip("ABCDEF", [4, 46, 16, 16, 16, 40]):
        eq.column_dimensions[col].width = w
    eq["B2"] = "Equity · valor por año de vesting (Quillfern, ejemplo)"
    eq["B2"].font = TITLE
    eq_in = [
        (4, "Número de opciones", 3000, "#,##0"),
        (5, "Precio de ejercicio (€)", 4, "0.00"),
        (6, "Valor de referencia por acción (€) (última ronda o valoración)", 10, "0.00"),
        (7, "Años de vesting", 4, "0"),
        (8, "Cliff (meses)", 12, "0"),
        (9, "Descuento por riesgo", 0.5, "0%"),
        (10, "Ventana de ejercicio si te vas (días)", 90, "0"),
        (11, "Acciones totalmente diluidas de la empresa (si te lo dicen)", None, "#,##0"),
    ]
    for row, lab, v, fmt in eq_in:
        eq.cell(row=row, column=2, value=lab).border = BOX
        put(eq, f"C{row}", v, INPUT, fmt)
    eq["B12"] = "% de la empresa"
    put(eq, "C12", '=IFERROR(C4/C11,"pregúntalo")', CALC, "0.000%")
    eq["B13"] = "Valor de papel total (sin descuento)"
    put(eq, "C13", "=MAX(0,C6-C5)*C4", CALC, EUR)
    eq["B14"] = "Valor anual con descuento por riesgo"
    put(eq, "C14", "=IFERROR(C13/C7*(1-C9),0)", CALC, EUR, True)
    header(eq, 16, ["", "Año", "Opciones adquiridas (acum.)", "Valor de papel (acum.)", "Con descuento", "Nota"], 1)
    for i in range(1, 7):
        row = 16 + i
        put(eq, f"B{row}", i)
        put(eq, f"C{row}", f'=IF(B{row}*12<$C$8,0,MIN(1,B{row}/$C$7))*$C$4', CALC, "#,##0")
        put(eq, f"D{row}", f"=C{row}*MAX(0,$C$6-$C$5)", CALC, EUR)
        put(eq, f"E{row}", f"=D{row}*(1-$C$9)", CALC, EUR)
        put(eq, f"F{row}", f'=IF(B{row}*12<$C$8,"Antes del cliff: si te vas, 0",IF(B{row}>=$C$7,"Todo adquirido",""))', CALC)
    eq["B24"] = "Preguntas para RR. HH. (en inglés)"
    eq["B24"].font = Font(bold=True, color=GREEN)
    for i, q in enumerate([
        "How many options, and at what strike price?",
        "What percentage of fully diluted shares does that represent?",
        "What's the vesting schedule and the cliff?",
        "How long is the exercise window if I leave?",
        "What was the price per share at the last valuation or funding round?",
        "Is there any acceleration if the company is acquired?",
    ]):
        eq.cell(row=25 + i, column=2, value=f"{i + 1}. {q}")
    eq["B32"] = "El valor de referencia y el descuento son supuestos: las opciones de una empresa no cotizada pueden acabar valiendo cero. Para la fiscalidad de las opciones, consulta a un profesional."
    eq["B32"].font = NOTE

    path = OUT / "comparador-ofertas.xlsx"
    wb.save(path)
    return path


# ── DOCX ──────────────────────────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(9.5)
        shade(c, GREEN)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(9.5)
    if widths:
        for row in t.rows:
            for i, w in enumerate(widths):
                row.cells[i].width = Cm(w)
    doc.add_paragraph()
    return t


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]
    c.text = ""
    r = c.paragraphs[0].add_run(text)
    r.font.size = Pt(9.5)
    shade(c, fill)
    doc.add_paragraph()


def block(doc, text):
    for ln in text.split("\n"):
        p = doc.add_paragraph(ln)
        p.paragraph_format.space_after = Pt(2)
        if ln.isupper() or re.match(r"^\d · [A-ZÁÉÍÓÚ]", ln):
            if p.runs:
                p.runs[0].bold = True


OBJECTIONS = [
    ("That's above our band.", "I understand. What's the top of the band? And beyond base, where do you have flexibility: sign-on, equity or an early review?"),
    ("We don't negotiate.", "I appreciate the transparency. Then could we look at the non-salary parts: start date, learning budget, equipment or a six-month review?"),
    ("This is our best offer.", "Thank you. Could you give me until Friday to think it through? I want to give you a considered yes."),
    ("What's your current salary?", "I'd prefer to keep it private and focus on the value of this role. My expectations are based on market data."),
    ("Other candidates accepted this range.", "That makes sense. My number reflects the scope we discussed and my experience launching payments in two new markets."),
    ("We need an answer by tomorrow.", "I'm very excited. I'm finishing another process; could I have until Friday? Is there a specific reason for the deadline?"),
    ("Our salaries are set by location.", "That's fair. Could you share the band for Spain for this level? I'd like to see where my offer sits in it."),
    ("We can revisit it at your annual review.", "Happy to. Could we put a six-month review in the offer, in writing, with the criteria to reach [X]?"),
    ("Equity is where the upside is.", "I'd love to understand it better: what percentage of fully diluted shares is it, and what was the last price per share?"),
    ("The budget is fixed this year.", "Understood. Would a one-off sign-on bonus be possible, so the yearly budget isn't affected?"),
    ("Why do you want more than your current salary?", "Because this role has a bigger scope: [EU market, team, budget]. I'm pricing the role, not my past."),
    ("If you need more, maybe this isn't the right fit.", "I really want this to work, and I think we're close. What could we do to bridge the gap?"),
]


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.1)
        s.top_margin = s.bottom_margin = Cm(1.9)
    h = doc.add_heading("Guion de negociación de una oferta remota", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    doc.add_paragraph().add_run("45 MIN CHALLENGE · ActiveXRemote · Remote Professional").bold = True
    doc.add_paragraph("Caso de EJEMPLO inventado: Dani Ortega (product manager, Valencia) negocia con Quillfern (fintech ficticia, Dublín, contrato vía EOR en España) y compara con Brightmoss (SaaS ficticia, Berlín, contractor). Las frases en inglés son para decir o enviar tal cual; cambia las cifras por las tuyas.")
    note(doc, "Aviso: información general, no asesoramiento legal ni fiscal. Las cifras de mercado son públicas y con fecha (diciembre de 2026) y cambian: compruébalas el día que negocies.", "FDECEA")

    doc.add_heading("1. Tus tres números", 1)
    table(doc, ["Número", "Qué es", "Ejemplo"], [
        ("Mínimo (walk-away)", "Por debajo, dices que no. Sale de tus gastos, tu sueldo actual y lo que te cuesta cambiar. Privado.", f"{WALK:,} €".replace(",", ".")),
        ("Objetivo", "Lo que de verdad quieres. Privado.", f"{TARGET:,} €".replace(",", ".")),
        ("Ancla", "Lo que dices en voz alta: objetivo + 5–6 %, nunca por debajo de la mediana elegida, redondeado a 500 € (cifra precisa).", f"{ANCHOR:,} €".replace(",", ".")),
    ], [3.4, 10, 3.2])

    doc.add_heading("2. Cómo leer los datos de mercado", 1)
    table(doc, ["Fuente", "Dato (PM · España)", "Quién está detrás", "Úsala si…"], [
        ("Levels.fyi", "Mediana 82.396 € de compensación total; p25 62.853; p75 106.291; p90 136.205 (87 sueldos, 03/12/2026)", "Profesionales de empresas tecnológicas; incluye bonus y acciones", "Te contrata una tecnológica o una empresa internacional"),
        ("Indeed Salarios", "Media 48.970 € (404 sueldos, 29/11/2026)", "Mercado local general", "Te contrata una empresa local o tradicional"),
        ("Glassdoor", "Sueldos y opiniones por empresa", "Empleados de esa empresa", "Quieres saber cómo paga y negocia esa empresa"),
        ("Rangos publicados", "Ofertas de la misma empresa en Colorado, California, Nueva York, Washington…", "La propia empresa, por ley", "Quieres conocer su banda real (en dólares y para EE. UU.)"),
    ], [2.6, 5.4, 4.3, 4.3])
    doc.add_paragraph("Dos fuentes, dos poblaciones. No se contradicen: compárate con la que se parece a quien te contrata y cita siempre la fecha.")

    doc.add_heading("3. «What are your salary expectations?»", 1)
    block(doc, SCRIPT_EXPECTATIONS)
    note(doc, "La Directiva (UE) 2023/970 de transparencia retributiva reconoce el derecho de quien se presenta a un puesto a recibir información sobre el salario inicial o su banda, y prohíbe preguntar por el historial salarial. El plazo de transposición acabó el 7 de junio de 2026: comprueba cómo se ha incorporado en tu país (en España, en el BOE). Información general, no asesoramiento legal.", "EEF4FA")

    doc.add_heading("4. La compensación total: qué preguntar", 1)
    table(doc, ["Componente", "Qué preguntar"], [
        ("Base", "Bruto anual, moneda, número de pagas y día de pago. ¿Cuándo es la próxima revisión?"),
        ("Bonus", "Objetivo en %, de qué depende y cuánto se pagó de media el año pasado."),
        ("Equity", "Número, tipo (opciones o RSU), precio de ejercicio, vesting y cliff, % totalmente diluido, ventana de ejercicio si te vas, aceleración si compran la empresa."),
        ("Bono de firma", "Importe, cuándo se paga y si hay que devolverlo si te vas antes de X meses."),
        ("Teletrabajo y equipo", "Portátil y monitor, presupuesto inicial y mensual, coworking."),
        ("Formación", "Presupuesto anual, conferencias, idiomas; si caduca."),
        ("Vacaciones", "Días al año (laborables o naturales), festivos de qué país, cierre de empresa."),
        ("Horario y zona horaria", "Horas de solape obligatorias, reuniones fuera de tu franja, guardias."),
        ("Entidad y contrato", "¿Empresa, EOR o contractor? Periodo de prueba, preaviso, legislación aplicable, moneda."),
    ], [3.4, 13.2])

    doc.add_heading("5. La llamada, palabra por palabra", 1)
    block(doc, CALL_SCRIPT)

    doc.add_heading("6. Doce objeciones y qué responder", 1)
    table(doc, ["Te dicen", "Respondes"], OBJECTIONS, [5.6, 11])

    doc.add_heading("7. La escalera de concesiones (ejemplo)", 1)
    table(doc, ["Paso", "Base", "A cambio de"], [
        ("1 · Ancla", f"{ANCHOR:,} €".replace(",", "."), "—"),
        ("2 · Primera concesión", "82.500 €", "Revisión salarial a 6 meses, por escrito y con criterios"),
        ("3 · Objetivo", "80.000 €", "Bono de firma de 3.000 € + 1.000 opciones más + 500 € más de formación"),
        ("4 · Mínimo", "74.000 €", "Por debajo: «Thank you, I'll need to decline»"),
    ], [4, 3, 9.6])
    doc.add_paragraph("Nunca bajes dos escalones seguidos sin pedir nada. Si ceden en algo, agradécelo y pasa a la siguiente palanca; si llegáis a tu objetivo, cierra con condición y pide la oferta por escrito.")

    doc.add_heading("8. Ofertas que caducan", 1)
    block(doc, EXPLODING)

    doc.add_heading("9. Qué tiene que estar por escrito antes de firmar", 1)
    for s in [
        "Base, moneda y número de pagas.",
        "Bonus: objetivo y criterios.",
        "Equity: número, precio de ejercicio, vesting, cliff y ventana de ejercicio (y el documento del plan).",
        "Bono de firma y condiciones de devolución.",
        "Revisión salarial a 6 meses con criterios, si la has conseguido.",
        "Teletrabajo, equipo, formación y vacaciones.",
        "Entidad que te contrata (empresa o EOR), legislación aplicable, periodo de prueba y preaviso.",
        "Fecha de incorporación.",
    ]:
        doc.add_paragraph(s, style="List Bullet")

    doc.add_heading("10. Los cinco errores que más dinero cuestan", 1)
    table(doc, ["Error", "Arreglo"], [
        ("Dar el primer número", "Pide el rango; si te obligan, rango que empieza en tu ancla."),
        ("Dar tu sueldo actual", "«I'd prefer to keep it private…» y vuelve a los datos de mercado."),
        ("Mirar sólo la base", "Valor total año 1 en el comparador, con horas fuera de franja y costes de contractor."),
        ("Aceptar en la llamada", "«Thank you. Could you send me the updated offer in writing?»"),
        ("Negociar por chat", "El email abre (consta tu cifra); la llamada cierra."),
    ], [5, 11.6])
    note(doc, "Fuentes: Levels.fyi (levels.fyi/t/product-manager/locations/spain, 03/12/2026), Indeed (es.indeed.com/career/product-manager/salaries, 29/11/2026), Directiva (UE) 2023/970 (eur-lex.europa.eu). Sobre anclas precisas: Mason, Lee, Wiley y Ames (2013), «Precise offers are potent anchors», Journal of Experimental Social Psychology.", "EEF4FA")
    path = OUT / "guion-negociacion.docx"
    doc.save(path)
    return path


# ── Emails ────────────────────────────────────────────────
EMAIL_TEMPLATE = """Subject: [Role] offer – next steps

Hi [Name],

Thank you again for the offer. I'm really excited about joining [Company] and about [something specific: the team, the product, the culture].

Before I sign, I'd like to discuss the compensation. Based on the scope of the role ([one concrete reason]) and market data for [role] at [type of company] in [region], I was expecting a base salary of [ANCHOR].

I'd also like to confirm a few details of the package:
- [Equity: number of options, strike price, vesting schedule and % of fully diluted shares]
- [A salary review at six months, in writing, with clear criteria]
- [Learning budget / home-office stipend / start date]

If we can get closer to that number, I'm ready to move forward quickly. Would you have 20 minutes on [day] or [day] to talk it through?

Best,
[Your name]"""


def build_emails():
    path = OUT / "email-contraoferta.md"
    path.write_text(f"""# Emails de negociación (en inglés) · 45 MIN CHALLENGE · PRO

Caso de EJEMPLO inventado: Dani Ortega → Quillfern / Brightmoss (empresas ficticias). Máximo 180 palabras por email, una sola cifra, una pregunta al final.

## 1. Contraoferta · ejemplo de Dani
```
{EMAIL_COUNTER}
```

## 1b. Contraoferta · plantilla
```
{EMAIL_TEMPLATE}
```

## 2. Pedir más tiempo (oferta que caduca)
```
Subject: Re: Your offer from [Company]

Hi [Name],

Thank you, I'm very excited about this offer. I'm in the final stage of another process and I want to give you a considered yes.

Could I have until [Friday the 11th] to reply? And is there a specific reason for the current deadline?

Best,
[Your name]
```

## 3. Acelerar el otro proceso
```
Subject: Update on my application – [Role]

Hi [Name],

I wanted to let you know that I've received an offer with a deadline of [Friday the 11th]. [Company] is my first choice, so I'd love to see if there's any way to speed up the next steps.

Thank you for your help,
[Your name]
```

## 4. Pedir la oferta actualizada por escrito (después de la llamada)
```
Subject: Re: Offer – summary of our call

Hi [Name],

Thank you for the call today. To make sure we're aligned, this is what I understood:
- Base salary: [€80,000]
- Sign-on bonus: [€3,000], paid with the first salary
- Equity: [4,000 options], [4-year vesting, 1-year cliff]
- Salary review at six months, with the criteria we discussed
- Learning budget: [€1,500 per year]

Could you send me the updated offer letter with these details? I'll review it the same day.

Best,
[Your name]
```

## 5. Aceptar
```
Subject: Re: Updated offer – accepted

Hi [Name],

Thank you for the updated offer. I'm happy to accept it and I'm really looking forward to starting on [date].

Please let me know the next steps for the contract and onboarding.

Best,
[Your name]
```

## 6. Rechazar con elegancia (y dejar la puerta abierta)
```
Subject: Re: Your offer from [Company]

Hi [Name],

Thank you for the offer and for your time during the process. After a lot of thought, I've decided to decline, as we couldn't find a package that works for both of us.

I really enjoyed meeting the team, and I'd be glad to stay in touch for future opportunities.

Best regards,
[Your name]
```
""", encoding="utf-8")
    return path


PROMPT_EMAIL = """Con mis datos del proyecto, escribe mi email de contraoferta en inglés:
- Máximo 180 palabras.
- Abre con gracias y entusiasmo concreto por [algo de la empresa].
- UNA cifra: mi ancla, con una razón (alcance del puesto + datos de mercado con fuente).
- Una lista corta con lo que quiero confirmar del paquete: [equity / revisión a 6 meses / formación / teletrabajo].
- Cierra proponiendo una llamada de 20 minutos con dos huecos.
- Nada de disculpas, nada de «I know it's a lot», nada de mencionar mi sueldo actual ni mi mínimo.
Después, dame una versión un 20 % más corta y dime qué frase quitarías si sólo pudiera quedarme con 4."""

PROMPT_EVE = """Mañana tengo la llamada de negociación con [empresa]. Prepárame una tarjeta de una página:
1. Mi frase de apertura y mi pedida, palabra por palabra, con mi ancla.
2. «Calla hasta 7» en grande.
3. Mis 3 palancas por orden (las que más valen para mí y menos le cuestan a la empresa).
4. Mi cierre con condición.
5. Las 3 objeciones más probables con mi respuesta en una frase.
6. Mi mínimo, para mí: si no llegan, cómo lo digo.
Formato: listas cortas, en inglés lo que voy a decir y en español las notas."""


def build_prompts():
    path = OUT / "prompts-claude-negociacion.md"
    path.write_text(f"""# Prompts para Claude · Negocia tu oferta remota (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado (Dani Ortega, Quillfern, Brightmoss). Cambia lo que va entre [CORCHETES].

## Cómo montarlo
1. claude.ai › Proyectos › Crear proyecto › «Negociación [empresa]».
2. Instrucciones del proyecto: pega el bloque 1 con TUS números (pestaña Contraoferta del comparador).
3. Añade como archivos la carta de oferta (o el email) y, si quieres, guion-negociacion.docx.
4. Cada tarea, en un chat nuevo dentro del proyecto: así no se mezclan.
Plan gratuito: hasta 5 proyectos (comprobado el 4 dic. 2026).

## 1. Instrucciones del proyecto
```
{CLAUDE_PROJECT}
```

## 2. Revisar la oferta
```
{PROMPT_OFFER}
```

## 3. Escribir el email de contraoferta
```
{PROMPT_EMAIL}
```

## 4. Ensayar la llamada con un recruiter que resiste
```
{PROMPT_ROLEPLAY}
```

## 5. La víspera: tu tarjeta de la llamada
```
{PROMPT_EVE}
```

## Truco: ensayar hablando
Si quieres ensayar en voz alta, pega el prompt 4 en ChatGPT y usa el modo de voz: al terminar, la transcripción queda en el chat y puedes pedir la nota de cada respuesta.
""", encoding="utf-8")
    return path


CHECKLIST = [
    ("Sueldo", "Base bruta anual y moneda", "What's the gross annual base salary, and in which currency?", "La moneda decide quién asume el riesgo de cambio.", "Carta de oferta · contrato"),
    ("Sueldo", "Número de pagas y día de pago", "How many payments per year, and on which day of the month?", "12 o 14 pagas cambian tu flujo de caja.", "Contrato"),
    ("Sueldo", "Revisión salarial", "When is the first salary review, and what are the criteria?", "Una revisión a 6 meses por escrito vale dinero.", "Carta de oferta (pídelo)"),
    ("Sueldo", "Banda del puesto", "What's the salary band for this level in my location?", "Te dice cuánto margen queda.", "Pregunta a RR. HH."),
    ("Bonus", "Objetivo y criterios", "What's the bonus target, and what does it depend on?", "Un bonus sin criterios es una promesa.", "Plan de bonus"),
    ("Bonus", "Pago histórico", "What percentage of the target was paid on average last year?", "Es la probabilidad real de cobrarlo.", "Pregunta a RR. HH."),
    ("Equity", "Número y tipo", "How many options or RSUs, and what type?", "Opciones y RSU no valen lo mismo.", "Carta de oferta · plan de incentivos"),
    ("Equity", "Precio de ejercicio", "What's the strike price per share?", "Lo que pagarías por cada acción.", "Plan de incentivos"),
    ("Equity", "Porcentaje diluido", "What percentage of fully diluted shares does that represent?", "El número de opciones solo no dice nada.", "Pregunta a RR. HH. o a finanzas"),
    ("Equity", "Vesting y cliff", "What's the vesting schedule and the cliff?", "Si te vas antes del cliff, cero.", "Plan de incentivos"),
    ("Equity", "Ventana de ejercicio", "How long is the exercise window if I leave?", "A veces son 90 días: puede obligarte a pagar mucho de golpe.", "Plan de incentivos"),
    ("Equity", "Última valoración", "What was the price per share at the last funding round or valuation?", "Base para estimar el valor.", "Pregunta a finanzas"),
    ("Equity", "Aceleración", "Is there any acceleration if the company is acquired?", "Protege tu equity en una venta.", "Plan de incentivos"),
    ("Bono de firma", "Importe y devolución", "Is the sign-on bonus repayable if I leave before a certain date?", "Cláusula de devolución habitual.", "Carta de oferta"),
    ("Remoto", "Presupuesto de teletrabajo", "Is there a home-office budget, one-off or monthly?", "Silla, monitor, internet.", "Política de remoto"),
    ("Remoto", "Equipo", "Which equipment is provided, and is it mine to keep?", "Portátil y periféricos.", "Política de equipos"),
    ("Remoto", "Coworking", "Do you cover a coworking space?", "Útil si no puedes trabajar en casa.", "Política de remoto"),
    ("Remoto", "Viajes", "How often are offsites, and who pays for travel?", "Tiempo y dinero.", "Política de viajes"),
    ("Horario", "Solape obligatorio", "What are the core hours I need to overlap with the team?", "Define tu día real.", "Pregunta al manager"),
    ("Horario", "Reuniones fuera de franja", "How many meetings fall outside 9:00–18:00 my time?", "Cada hora fuera de franja tiene coste.", "Pregunta al manager"),
    ("Horario", "Guardias", "Is there an on-call rotation, and is it paid?", "Disponibilidad no pagada.", "Contrato · política"),
    ("Tiempo libre", "Vacaciones", "How many paid days off, working or calendar days?", "25 laborables no son 25 naturales.", "Contrato"),
    ("Tiempo libre", "Festivos", "Which country's public holidays apply?", "Los tuyos o los de la empresa.", "Contrato"),
    ("Tiempo libre", "Bajas y permisos", "What's the policy for sick leave and parental leave?", "Mejoras sobre el mínimo legal.", "Manual del empleado"),
    ("Formación", "Presupuesto", "Is there a learning budget, and does it expire?", "Conferencias, cursos, idiomas.", "Política de formación"),
    ("Contrato", "Entidad", "Which entity will employ me: the company, an EOR or a contractor agreement?", "Cambia tus derechos y tus impuestos.", "Contrato"),
    ("Contrato", "Legislación aplicable", "Which country's law governs the contract?", "Dónde reclamar si algo va mal.", "Contrato"),
    ("Contrato", "Periodo de prueba", "How long is the probation period?", "Durante la prueba es más fácil el despido.", "Contrato"),
    ("Contrato", "Preaviso", "What's the notice period on both sides?", "Planifica tu salida actual.", "Contrato"),
    ("Contrato", "Fecha de incorporación", "Is the start date flexible?", "Palanca de negociación sin coste para la empresa.", "Carta de oferta"),
]


def build_csv():
    path = OUT / "checklist-compensacion-total.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["N.º", "Categoría", "Punto", "Pregunta (en inglés)", "Por qué importa", "Dónde suele estar", "Respuesta de la empresa", "Revisado (Sí/No)"])
        for i, row in enumerate(CHECKLIST, start=1):
            w.writerow([i, *row, "", ""])
    return path


def build_png():
    Wd, Hd = 1600, 900
    img = Image.new("RGB", (Wd, Hd), "#f7f9f2")
    d = ImageDraw.Draw(img)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 44)
        h2 = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 27)
        num = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 78)
        txt = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 23)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 19)
    except OSError:
        big = h2 = num = txt = sm = ImageFont.load_default()
    d.rectangle((0, 0, Wd, 88), fill="#3f6212")
    d.text((50, 20), "Tarjeta de la llamada · Quillfern · Senior PM", font=big, fill="white")
    d.text((1180, 36), "Ejemplo inventado (Dani Ortega)", font=sm, fill="#d9f99d")
    # Columna izquierda: el ancla
    d.rounded_rectangle((50, 115, 520, 455), radius=22, fill="white", outline="#d6e4c3", width=3)
    d.text((76, 135), "MI ANCLA", font=h2, fill="#3f6212")
    d.text((76, 180), f"{ANCHOR:,} €".replace(",", "."), font=num, fill="#161326")
    d.text((76, 280), "«eighty-four thousand", font=txt, fill="#161326")
    d.text((76, 312), "five hundred euros»", font=txt, fill="#161326")
    d.text((76, 365), "Razón: alcance (pagos UE) +", font=txt, fill="#6c6880")
    d.text((76, 397), "Levels.fyi, mediana 82.396 €", font=txt, fill="#6c6880")
    d.rounded_rectangle((50, 480, 520, 760), radius=22, fill="#fff4dc", outline="#f0d9a0", width=3)
    d.text((76, 500), "CALLA HASTA 7", font=h2, fill="#8a5a00")
    d.text((76, 548), "Después de decir la cifra,", font=txt, fill="#161326")
    d.text((76, 580), "no rellenes el silencio.", font=txt, fill="#161326")
    d.text((76, 640), "Mínimo (sólo para mí): 74.000 €", font=txt, fill="#b3261e")
    d.text((76, 690), "«Thank you, I'll need to decline»", font=sm, fill="#6c6880")
    # Columna central: los 6 pasos
    d.rounded_rectangle((545, 115, 1075, 760), radius=22, fill="white", outline="#d6e4c3", width=3)
    d.text((571, 135), "LOS 6 PASOS", font=h2, fill="#3f6212")
    steps = [
        ("1 Abre", "I'm really excited and I want to make this work."),
        ("2 Pide", "…I was expecting a base of €84,500."),
        ("3 Calla", "Cuenta hasta 7."),
        ("4 Palancas", "Sign-on, equity or a review at six months?"),
        ("5 Cierra", "If we get to 80k + 3k sign-on, I'll sign this week."),
        ("6 Por escrito", "Could you send me the updated offer in writing?"),
    ]
    y = 190
    for k, s in steps:
        d.text((571, y), k, font=h2, fill="#161326")
        d.text((571, y + 36), s, font=sm, fill="#3d3950")
        y += 92
    # Columna derecha: palancas y objeciones
    d.rounded_rectangle((1100, 115, 1550, 760), radius=22, fill="white", outline="#d6e4c3", width=3)
    d.text((1126, 135), "PALANCAS", font=h2, fill="#3f6212")
    for i, s in enumerate(["Bono de firma 3.000 €", "+1.000 opciones", "Revisión a 6 meses", "Formación 1.500 €", "Fecha de inicio"]):
        d.text((1126, 185 + i * 44), f"{i + 1}. {s}", font=txt, fill="#161326")
    d.text((1126, 430), "OBJECIONES", font=h2, fill="#3f6212")
    for i, (a, b) in enumerate([("Above our band", "Top of the band? Flexibility?"), ("We don't negotiate", "Review, learning, start date"), ("Answer by tomorrow", "Until Friday? Why the deadline?")]):
        d.text((1126, 478 + i * 88), f"«{a}»", font=txt, fill="#161326")
        d.text((1126, 510 + i * 88), f"→ {b}", font=sm, fill="#3d3950")
    d.text((50, 790), "Nunca aceptes en la llamada: gracias, y la oferta actualizada por escrito. Cada concesión, a cambio de algo.", font=txt, fill="#6c6880")
    d.text((50, 840), "45 MIN CHALLENGE · ActiveXRemote · Cámbiala por tus números con la pestaña Contraoferta del comparador.", font=sm, fill="#9a96ad")
    path = OUT / "tarjeta-llamada.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    files = [build_xlsx(), build_docx(), build_emails(), build_prompts(), build_csv(), build_png()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print(f"\nAncla del ejemplo: {ANCHOR} €")
    for o in OFFERS:
        print(f"  {o[0]:<28} base {o[2]:>7} · valor total año 1 {value(o):>10,.0f} €")
