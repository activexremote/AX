#!/usr/bin/env python3
"""
Genera los descargables del challenge «Lee tu contrato remoto con IA: EOR,
contractor y las 9 cláusulas que debes revisar» (versión PRO) en
private/challenges/contrato-remoto/.

    python3 scripts/challenges/contrato-remoto/build.py

Caso de EJEMPLO, inventado: Irene Sanz, diseñadora de producto en Valencia, y
«Lumora Health Inc.», empresa ficticia de Delaware. Cualquier parecido con
personas o empresas reales es casual.

Los prompts, el email y las 9 cláusulas se leen del guion
(src/lib/challenges/videos/contrato-remoto.ts) para que el vídeo y el kit
digan exactamente lo mismo.

Archivos:
  1. revision-contrato-remoto.xlsx     Comparador, 9 cláusulas, fechas y fuentes, con fórmulas.
  2. contrato-ejemplo-lumora.docx      Contrato de práctica (inventado) con los problemas típicos.
  3. guia-9-clausulas-contrato.docx    Guía informativa: modalidades y las 9 cláusulas.
  4. prompts-revision-claude.md        Anonimizar, instrucciones del proyecto y 5 prompts.
  5. email-preguntas-rrhh.md           3 emails para RR. HH. (inglés y español).
  6. chuleta-9-clausulas.png           Chuleta de una página.
"""

from __future__ import annotations

import datetime as dt
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "contrato-remoto"
OUT.mkdir(parents=True, exist_ok=True)
TS = (ROOT / "src/lib/challenges/videos/contrato-remoto.ts").read_text(encoding="utf-8")
VERIFIED = "4 dic. 2026"


def ts_const(name: str) -> str:
    m = re.search(rf"export const {name} = `(.*?)`;", TS, re.S)
    assert m, name
    return m.group(1)


PROJECT_INSTRUCTIONS = ts_const("PROJECT_INSTRUCTIONS")
PROMPT_REVIEW = ts_const("PROMPT_REVIEW")
PROMPT_EXPLAIN = ts_const("PROMPT_EXPLAIN")
PROMPT_EMAIL = ts_const("PROMPT_EMAIL")
ANONYMIZE = ts_const("ANONYMIZE")
EMAIL_TEMPLATE = ts_const("EMAIL_TEMPLATE")


def ts_clauses():
    block = re.search(r"export const CLAUSES: Clause\[\] = \[(.*?)\n\];", TS, re.S).group(1)
    out = []
    for obj in re.findall(r"\{(.*?)\n  \}", block, re.S):
        d = {}
        for k in ("key", "name", "quote", "light", "why", "ask", "q"):
            d[k] = re.search(rf'{k}: "(.*?)",', obj).group(1)
        d["n"] = int(re.search(r"n: (\d+),", obj).group(1))
        out.append(d)
    assert len(out) == 9
    return out


CLAUSES = ts_clauses()
LIGHT_ES = {"rojo": "Rojo", "ambar": "Ámbar", "verde": "Verde"}

# Qué buscar en cada cláusula (guía y hoja).
LOOK = {
    "ip": "Qué se cede (solo lo creado para la empresa o todo), fuera de horario, trabajos previos.",
    "nocompete": "Duración, sector, territorio y si hay compensación. No captación aparte.",
    "termination": "Preaviso de cada parte, causas, qué se paga al terminar.",
    "payment": "Importe, moneda, plazo (Net X), forma de pago, quién paga comisiones, facturas.",
    "hours": "Horas fijas o solapamiento, zona horaria, disponibilidad, guardias.",
    "equipment": "Quién pone y paga el equipo, gastos de conexión, software de monitorización.",
    "confidentiality": "Qué es confidencial, cuánto dura, exclusiones (lo público), portfolio.",
    "law": "Qué ley, qué tribunales o arbitraje, idioma y costes de un litigio.",
    "probation": "Duración, si se paga todo lo trabajado, preaviso durante la prueba.",
}

# ── El caso del comparador (mismos valores que CASE en el guion) ──
CASE = dict(eor=52000, ss=0.065, usd=4900, rate=0.9262, fx=0.0031, days=30, workdays=250, cuota=400, costs=1920)


def case_results():
    c = CASE
    eor_net = c["eor"] * (1 - c["ss"])
    factor = 12 * c["rate"] * (1 - c["fx"]) * (1 - c["days"] / c["workdays"])
    con_net = c["usd"] * factor - c["cuota"] * 12 - c["costs"]
    breakeven = (eor_net + c["cuota"] * 12 + c["costs"]) / factor
    return eor_net, con_net, breakeven


def check_against_ts():
    eor_net, con_net, be = case_results()
    want = {k: int(re.search(rf"{k}: (\d+),", TS).group(1)) for k in ("eorNet", "contractorNet", "breakEvenUsd")}
    got = {"eorNet": round(eor_net), "contractorNet": round(con_net), "breakEvenUsd": round(be)}
    assert got == want, f"El guion y la hoja no coinciden: {got} != {want}"
    return got


# ── Estilos ───────────────────────────────────────────────
BLUE = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
CALC = PatternFill("solid", fgColor="F3F2F8")
RED = PatternFill("solid", fgColor="FDECEA")
AMB = PatternFill("solid", fgColor="FFF4DC")
GRN = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
SUB = Font(bold=True, color=BLUE)
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
EUR = '#,##0 "€";-#,##0 "€"'
USD = '#,##0 "USD"'
PCT = "0.00%"
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX


def put(ws, ref, value, fill=None, fmt=None, bold=False):
    c = ws[ref]
    c.value = value
    c.border = BOX
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    return c


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws["A1"] = "Revisión de contrato remoto · 45 MIN CHALLENGE · PRO"
    ws["A1"].font = TITLE
    lines = [
        "Caso de EJEMPLO inventado: Irene Sanz (Valencia) y «Lumora Health Inc.» (Delaware). Cambia los datos por los tuyos.",
        "INFORMATIVO: no es asesoramiento legal ni fiscal. Si queda algún rojo, consulta a una persona profesional antes de firmar.",
        "",
        "Celdas amarillas = las rellenas tú. Celdas grises = fórmulas (no las toques).",
        "1. Comparador: tu oferta de empleo (EOR o directo) frente a la de contractor, con cuota, días sin facturar, gastos y cambio.",
        "   Resultado: «Importe mensual de equilibrio», lo que tendrías que cobrar como contractor para quedarte igual.",
        "2. Cláusulas: las 9 cláusulas con su cita, semáforo (desplegable), por qué importa, qué pides y si es imprescindible.",
        "3. Fechas: fin del periodo de prueba y último día con cada preaviso.",
        "4. Fuentes: de dónde sale cada dato y cuándo se comprobó.",
        "",
        "En Google Sheets: Archivo › Importar › Subir. Las fórmulas funcionan igual (Excel en español las muestra traducidas: FECHA.MES, CONTAR.SI…).",
        f"Datos externos comprobados el {VERIFIED}. Cambian: revísalos en la pestaña Fuentes.",
    ]
    for i, l in enumerate(lines, start=3):
        ws.cell(row=i, column=1, value=l).alignment = Alignment(wrap_text=True)
    ws.column_dimensions["A"].width = 130

    # ── Comparador ──
    ws = wb.create_sheet("Comparador")
    ws["A1"] = "Comparador · empleo (EOR o directo) frente a contractor"
    ws["A1"].font = TITLE
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 46
    ws.column_dimensions["C"].width = 18
    ws.column_dimensions["D"].width = 70
    rows = [
        (4, "Modalidad que revisas", "Contractor", INPUT, None, "Desplegable: EOR, Contractor o Empleo directo."),
        (6, "EMPLEO (EOR o directo)", None, None, None, None),
        (7, "Bruto anual ofrecido", CASE["eor"], INPUT, EUR, "Lo que dice la oferta de empleo, en bruto anual."),
        (8, "Tu cotización a la Seguridad Social (% del bruto)", CASE["ss"], INPUT, PCT, "Aprox. 6,50 % en 2026 (contingencias comunes 4,70 + desempleo 1,55 + FP 0,10 + MEI 0,15). Compruébalo en seg-social.es."),
        (9, "Ingresos comparables (antes de IRPF)", "=C7*(1-C8)", CALC, EUR, "Bruto menos tu cotización."),
        (11, "CONTRACTOR", None, None, None, None),
        (12, "Importe al mes (USD)", CASE["usd"], INPUT, USD, "Si te pagan en euros, pon el importe en euros y 1 en el tipo de cambio."),
        (13, "Tipo de cambio (EUR por 1 USD)", CASE["rate"], INPUT, "0.0000", "Tipo medio del día (p. ej. conversor de Wise). En el ejemplo: 0,9262 (Wise, 4 dic. 2026)."),
        (14, "Coste del cambio (%)", CASE["fx"], INPUT, PCT, "Lo que te cuesta convertir. Wise mostró 9,20 USD por convertir 3.000 USD desde el saldo (≈0,31 %) el 4 dic. 2026."),
        (15, "Días laborables sin facturar al año", CASE["days"], INPUT, "0", "Vacaciones, festivos y enfermedad que no cobras (si te pagan por día trabajado). Sobre 250 laborables."),
        (16, "Cuota de autónomos al mes (EJEMPLO)", CASE["cuota"], INPUT, EUR, "EJEMPLO, no oficial. Pon la tuya del simulador RETA de la Seguridad Social: depende de tus rendimientos netos."),
        (17, "Gastos propios al año (equipo, gestoría, seguros)", CASE["costs"], INPUT, EUR, "Ejemplo: 1.200 € equipo y conexión + 720 € gestoría."),
        (18, "Ingresos comparables (antes de IRPF)", "=C12*12*C13*(1-C14)*(1-C15/250)-C16*12-C17", CALC, EUR, "Lo que te queda tras cambio, días sin facturar, cuota y gastos."),
        (20, "Diferencia contractor − empleo (al año)", "=C18-C9", CALC, EUR, "Negativo = como contractor ganas menos."),
        (21, "Importe mensual de equilibrio (USD)", "=(C9+C16*12+C17)/(12*C13*(1-C14)*(1-C15/250))", CALC, USD, "Lo que tendrías que cobrar al mes como contractor para quedarte igual."),
        (22, "Diferencia con lo ofrecido (%)", "=C21/C12-1", CALC, PCT, "Cuánto más tendrías que pedir."),
    ]
    header(ws, 3, ["", "Concepto", "Valor", "Nota"])
    for r, k, v, fill, fmt, note_ in rows:
        b = ws.cell(row=r, column=2, value=k)
        b.border = BOX
        if v is None:
            b.font = SUB
            continue
        put(ws, f"C{r}", v, fill, fmt, bold=fill is CALC)
        n = ws.cell(row=r, column=4, value=note_)
        n.alignment = WRAP
    dv = DataValidation(type="list", formula1='"EOR,Contractor,Empleo directo"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add("C4")
    ws["B24"] = "Aviso: comparación simplificada antes de IRPF. El IRPF de un empleo y el de un autónomo se calculan distinto: consulta a tu gestoría."
    ws["B24"].alignment = WRAP
    ws.merge_cells("B24:D25")
    ws.conditional_formatting.add("C20", CellIsRule(operator="lessThan", formula=["0"], font=Font(bold=True, color="B3261E")))

    # ── Cláusulas ──
    ws = wb.create_sheet("Cláusulas")
    ws["A1"] = "Las 9 cláusulas · semáforo y qué pides"
    ws["A1"].font = TITLE
    ws["A2"] = "Ejemplo relleno con el contrato de práctica (contrato-ejemplo-lumora.docx). Sustitúyelo por el tuyo."
    cols = ["Nº", "Cláusula", "Qué buscar", "Cita del contrato", "Semáforo", "Por qué importa", "Qué pido", "¿Imprescindible?", "Pregunta para RR. HH. (inglés)"]
    header(ws, 4, cols)
    widths = [5, 24, 40, 55, 12, 40, 44, 14, 55]
    for i, w in enumerate(widths):
        ws.column_dimensions[chr(65 + i)].width = w
    imprescindible = {"nocompete", "ip", "probation"}
    for i, c in enumerate(CLAUSES):
        r = 5 + i
        vals = [c["n"], c["name"], LOOK[c["key"]], c["quote"], LIGHT_ES[c["light"]], c["why"], c["ask"], "Sí" if c["key"] in imprescindible else "No", c["q"]]
        for j, v in enumerate(vals):
            cell = ws.cell(row=r, column=j + 1, value=v)
            cell.alignment = WRAP
            cell.border = BOX
            if j in (3, 4, 5, 6, 7):
                cell.fill = INPUT
        ws.row_dimensions[r].height = 62
    sem = DataValidation(type="list", formula1='"Rojo,Ámbar,Verde,No encontrada"')
    imp = DataValidation(type="list", formula1='"Sí,No"')
    ws.add_data_validation(sem)
    ws.add_data_validation(imp)
    sem.add("E5:E13")
    imp.add("H5:H13")
    ws.conditional_formatting.add("E5:E13", CellIsRule(operator="equal", formula=['"Rojo"'], fill=RED, font=Font(bold=True, color="B3261E")))
    ws.conditional_formatting.add("E5:E13", CellIsRule(operator="equal", formula=['"Ámbar"'], fill=AMB, font=Font(bold=True, color="8A5A00")))
    ws.conditional_formatting.add("E5:E13", CellIsRule(operator="equal", formula=['"Verde"'], fill=GRN, font=Font(bold=True, color="0B7A6B")))
    put(ws, "B15", "Rojos", bold=True)
    put(ws, "C15", '=COUNTIF(E5:E13,"Rojo")', CALC)
    put(ws, "D15", "Ámbar", bold=True)
    put(ws, "E15", '=COUNTIF(E5:E13,"Ámbar")', CALC)
    put(ws, "F15", "Verdes", bold=True)
    put(ws, "G15", '=COUNTIF(E5:E13,"Verde")', CALC)
    put(ws, "B16", "Imprescindibles (máx. 3)", bold=True)
    put(ws, "C16", '=COUNTIF(H5:H13,"Sí")', CALC)
    put(ws, "D16", '=IF(C16>3,"Demasiados: deja 3","OK")', CALC)
    put(ws, "B17", "Email enviado (fecha)", bold=True)
    put(ws, "C17", None, INPUT, DATE)
    put(ws, "B18", "¿Revisión profesional?", bold=True)
    put(ws, "C18", '=IF(C15>0,"Recomendada: hay rojos","Opcional")', CALC)

    # ── Fechas ──
    ws = wb.create_sheet("Fechas")
    ws["A1"] = "Fechas · periodo de prueba y preavisos"
    ws["A1"].font = TITLE
    ws.column_dimensions["B"].width = 46
    ws.column_dimensions["C"].width = 16
    ws.column_dimensions["D"].width = 60
    header(ws, 3, ["", "Concepto", "Valor", "Nota"])
    frows = [
        (4, "Fecha de inicio", dt.date(2027, 1, 11), INPUT, DATE, "Ejemplo: lunes 11 de enero de 2027."),
        (5, "Días de prueba del contrato", 90, INPUT, "0", "El contrato de ejemplo dice 90 días."),
        (6, "Fin del periodo de prueba", "=C4+C5", CALC, DATE, "Inicio + días."),
        (7, "Meses de prueba si es EOR en España (ejemplo)", 3, INPUT, "0", "En un contrato laboral español la prueba se pacta en meses, con los límites del art. 14 ET."),
        (8, "Fin de la prueba si es EOR", "=EDATE(C4,C7)", CALC, DATE, "FECHA.MES en Excel en español."),
        (10, "Fecha en que alguien avisa (ejemplo)", dt.date(2027, 6, 2), INPUT, DATE, ""),
        (11, "Preaviso que das tú (días)", 60, INPUT, "0", "Lo que dice el contrato."),
        (12, "Último día si avisas tú", "=C10+C11", CALC, DATE, ""),
        (13, "Preaviso que te dan (días)", 0, INPUT, "0", "«at any time without notice» = 0."),
        (14, "Último día si avisan ellos", "=C10+C13", CALC, DATE, ""),
        (16, "Asimetría (días)", "=C11-C13", CALC, "0", "Si es mayor que 0, pide preaviso mutuo."),
    ]
    for r, k, v, fill, fmt, n in frows:
        ws.cell(row=r, column=2, value=k).border = BOX
        put(ws, f"C{r}", v, fill, fmt, bold=fill is CALC)
        ws.cell(row=r, column=4, value=n).alignment = WRAP

    # ── Fuentes ──
    ws = wb.create_sheet("Fuentes")
    ws["A1"] = f"Fuentes (comprobadas el {VERIFIED}) · informativo"
    ws["A1"].font = TITLE
    header(ws, 3, ["Dato", "Fuente", "URL"])
    src = [
        ("Estatuto de los Trabajadores (prueba art. 14, no competencia art. 21.2, despido arts. 53 y 56)", "BOE · RDL 2/2015", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430"),
        ("Trabajo a distancia: acuerdo por escrito, equipo y gastos", "BOE · Ley 10/2021", "https://www.boe.es/buscar/act.php?id=BOE-A-2021-11472"),
        ("Propiedad intelectual de obras y programas creados por personas asalariadas (arts. 51 y 97)", "BOE · RDL 1/1996", "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930"),
        ("Ley aplicable al contrato de trabajo (art. 8)", "Reglamento (CE) 593/2008, Roma I", "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32008R0593"),
        ("Cuotas de autónomos según rendimientos", "Seguridad Social · simulador RETA", "https://portal.seg-social.gob.es/wps/portal/importass/importass/tramites/simuladorRETAPublico/inicio/"),
        ("Tipo medio USD/EUR (ejemplo 0,9262)", "Wise · conversor", "https://wise.com/es/currency-converter/usd-to-eur-rate"),
        ("Recibir USD: ACH gratis; wire/SWIFT 6,11 USD por pago", "Wise · precios de recibir", "https://wise.com/es/pricing/receive"),
        ("Precios de Deel para empresas (contractors desde 49 $, EOR desde 599 $)", "Deel · pricing", "https://www.deel.com/pricing"),
    ]
    for i, row in enumerate(src, start=4):
        for j, v in enumerate(row):
            ws.cell(row=i, column=j + 1, value=v).alignment = WRAP
    ws.column_dimensions["A"].width = 70
    ws.column_dimensions["B"].width = 34
    ws.column_dimensions["C"].width = 80

    wb["Comparador"].sheet_view.tabSelected = False
    path = OUT / "revision-contrato-remoto.xlsx"
    wb.save(path)
    return path


def verify_xlsx(path):
    """Relee la hoja con openpyxl y reproduce sus fórmulas en Python."""
    wb = load_workbook(path)
    ws = wb["Comparador"]
    v = lambda r: ws[f"C{r}"].value  # noqa: E731
    assert ws["C18"].value.startswith("=") and ws["C21"].value.startswith("=")
    c9 = v(7) * (1 - v(8))
    c18 = v(12) * 12 * v(13) * (1 - v(14)) * (1 - v(15) / 250) - v(16) * 12 - v(17)
    c21 = (c9 + v(16) * 12 + v(17)) / (12 * v(13) * (1 - v(14)) * (1 - v(15) / 250))
    f = wb["Fechas"]
    end = f["C4"].value + dt.timedelta(days=f["C5"].value)
    assert end.date() == dt.date(2027, 4, 11), end
    cl = wb["Cláusulas"]
    lights = [cl[f"E{r}"].value for r in range(5, 14)]
    return round(c9), round(c18), round(c21), {k: lights.count(k) for k in ("Rojo", "Ámbar", "Verde")}


# ── Word ─────────────────────────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths=None, size=9.5):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(size)
        shade(c, BLUE)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(size)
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


def base_doc(font="Calibri", size=10.5):
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = font
    st.font.size = Pt(size)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.3)
        s.top_margin = s.bottom_margin = Cm(2)
    return doc


# El contrato de práctica: 14 secciones, inventado. Las 9 cláusulas del vídeo
# usan el texto exacto del guion (CLAUSES[*].quote).
def contract_sections():
    q = {c["key"]: c["quote"] for c in CLAUSES}
    return [
        ("1. Intellectual Property", q["ip"] + " Contractor hereby assigns to Company all rights, title and interest in such Work Product. Contractor shall list any prior inventions in Exhibit A; inventions not listed are deemed not to exist."),
        ("2. Non-Competition", q["nocompete"]),
        ("2.2 Non-Solicitation", "For 12 months after termination, Contractor shall not solicit Company's clients or employees."),
        ("3. Termination", q["termination"] + " Upon termination Contractor shall return all Company materials within five (5) days."),
        ("4. Fees and Payment", q["payment"] + " Contractor shall submit one invoice per calendar month. Fees are fixed in USD; Contractor bears any currency exchange risk."),
        ("5. Availability", q["hours"] + " Contractor shall attend the daily stand-up meeting at 9:30 a.m. Eastern Time and respond to messages within 30 minutes during those hours."),
        ("6. Equipment", q["equipment"]),
        ("7. Confidentiality", q["confidentiality"]),
        ("8. Governing Law", q["law"]),
        ("9. Trial Period", q["probation"]),
        ("10. Exclusivity", "Contractor shall work exclusively for Company during the Term and shall not provide services to any third party without Company's prior written consent."),
        ("11. Independent Contractor Status", "Contractor is an independent contractor and not an employee. Contractor is solely responsible for all taxes, social security contributions and insurance. Contractor is not entitled to paid time off or any employee benefits."),
        ("12. Reporting", "Contractor shall report to the Head of Design, who shall assign tasks, set priorities and review Contractor's performance quarterly."),
        ("13. Term", "This Agreement starts on January 11, 2027 and continues until terminated under Section 3."),
        ("14. Entire Agreement", "This Agreement is the entire agreement between the parties and supersedes all prior discussions. Any amendment must be in writing and signed by both parties."),
    ]


def build_contract():
    doc = base_doc("Times New Roman", 11)
    note(doc, "EJEMPLO INVENTADO PARA PRACTICAR (45 MIN CHALLENGE · contrato-remoto). Lumora Health Inc., sus personas y este texto son ficticios. "
         "Contiene a propósito cláusulas desequilibradas: NO es un modelo de contrato ni sirve para firmarlo.", "FDECEA")
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run("INDEPENDENT CONTRACTOR AGREEMENT")
    r.bold = True
    r.font.size = Pt(15)
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run("Version 1 · December 2026").italic = True
    doc.add_paragraph(
        "This Independent Contractor Agreement (the «Agreement») is entered into between Lumora Health Inc., a Delaware corporation "
        "with offices at [ADDRESS], Wilmington, Delaware («Company»), and [CONTRACTOR], residing in Valencia, Spain («Contractor»)."
    )
    doc.add_paragraph("Services: product design for Company's patient-scheduling app, as described in Exhibit B.")
    for title, body in contract_sections():
        h = doc.add_paragraph()
        h.add_run(title).bold = True
        doc.add_paragraph(body)
    doc.add_paragraph()
    h = doc.add_paragraph()
    h.add_run("Exhibit A – Prior Inventions").bold = True
    doc.add_paragraph("[left blank]")
    h = doc.add_paragraph()
    h.add_run("Exhibit B – Services").bold = True
    doc.add_paragraph("Product design (UX research, wireframes, UI in Figma, design system maintenance) for the Lumora scheduling app.")
    doc.add_paragraph()
    t = doc.add_table(rows=2, cols=2)
    t.rows[0].cells[0].text = "LUMORA HEALTH INC.\n\nBy: [NAME], Head of People\nDate:"
    t.rows[0].cells[1].text = "CONTRACTOR\n\n[CONTRACTOR]\nDate:"
    path = OUT / "contrato-ejemplo-lumora.docx"
    doc.save(path)
    return path


def build_guide():
    doc = base_doc()
    doc.add_heading("EOR, contractor y las 9 cláusulas de un contrato remoto", 0)
    note(doc, "Guía INFORMATIVA (45 MIN CHALLENGE · PRO). No es asesoramiento legal ni fiscal: cada contrato y cada país es distinto. "
         "Antes de firmar, y siempre que quede algún rojo, consulta a una persona profesional (abogacía laboralista o gestoría). "
         f"Referencias legales de España y la UE comprobadas el {VERIFIED} en boe.es y eur-lex.europa.eu.")

    doc.add_heading("1. Las tres modalidades", 1)
    table(doc, ["", "Empleo directo", "EOR (Employer of Record)", "Contractor"], [
        ("Quién te contrata", "La empresa, con sociedad en España", "Un EOR con entidad en España (p. ej. Deel, Remote, Oyster) es tu empleador legal; trabajas para otra empresa", "Firmas tú, como autónomo/a, un contrato de servicios"),
        ("Qué firmas", "Contrato laboral español", "Contrato laboral español con el EOR", "Contrato mercantil (Contractor Agreement)"),
        ("Seguridad Social", "La empresa paga su parte; tu cotización se descuenta en nómina", "Igual: la paga el EOR y se repercute a la empresa", "Pagas tu cuota de autónomos (RETA) según tus rendimientos"),
        ("IRPF", "Retención en nómina", "Retención en nómina", "Pagos fraccionados (modelo 130) y renta anual"),
        ("Vacaciones y festivos", "Pagados (art. 38 ET: 30 días naturales como mínimo)", "Pagados", "Solo si los negocias; si cobras por día trabajado, no cobras"),
        ("Fin del contrato", "Preaviso e indemnización según la ley (arts. 53 y 56 ET)", "Igual que un empleo", "Lo que diga el contrato"),
        ("Equipo y gastos", "Ley 10/2021: acuerdo de teletrabajo por escrito y compensación de equipo y gastos", "Igual que un empleo", "Por tu cuenta, salvo pacto"),
        ("Quién paga la plataforma", "—", "La empresa (EOR desde 599 $/persona/mes en Deel, Remote y Oyster)", "La empresa (Deel desde 49 $/mes; Remote y Oyster desde 29 $/mes)"),
    ], widths=[3, 4.2, 4.8, 4.5], size=8.5)

    doc.add_heading("Indicios de falso autónomo", 2)
    doc.add_paragraph("En España, una relación es laboral si hay dependencia (trabajas dentro de la organización y bajo las órdenes de otra persona) y ajenidad (el resultado y el riesgo son de la empresa). Indicios habituales:")
    for s in ["Horario fijo impuesto (p. ej. 9:00–17:00 ET y stand-up diario obligatorio).", "Exclusividad: prohibido trabajar para terceros.", "Una persona que te asigna tareas, fija prioridades y evalúa tu rendimiento.", "Email, equipo, software y procesos de la empresa como cualquier empleado.", "Importe fijo mensual sin relación con entregables concretos."]:
        doc.add_paragraph(s, style="List Bullet")
    note(doc, "En el contrato de ejemplo se dan varios (cláusulas 5, 10 y 12). No significa que sea ilegal: significa que conviene preguntar si existe la opción EOR y consultarlo con una persona profesional.", "ECEBFF")

    doc.add_heading("2. Las 9 cláusulas", 1)
    extra = {
        "ip": "Referencia (empleo en España): la Ley de Propiedad Intelectual presume la cesión a la empresa de lo creado por personas asalariadas en el ejercicio de sus funciones (art. 51; para programas de ordenador, art. 97.4). Como contractor, solo se cede lo que diga el contrato: por eso su redacción importa tanto.",
        "nocompete": "Referencia (empleo en España): art. 21.2 del Estatuto de los Trabajadores. El pacto de no competencia posterior exige interés industrial o comercial efectivo y compensación económica adecuada, y no puede exceder 2 años (técnicos) o 6 meses (resto).",
        "termination": "Referencia (empleo en España): el despido objetivo procedente da 20 días por año (máx. 12 mensualidades) y el improcedente 33 días por año (máx. 24), arts. 53 y 56 ET. Como contractor, solo rige lo pactado.",
        "payment": "Pide: moneda, plazo (Net 15 es razonable), forma de pago (ACH a datos USD locales, o por la plataforma) y quién paga las comisiones de envío. Ver el challenge «Cobra en dólares y pierde menos en el cambio».",
        "hours": "9:00–17:00 ET son las 15:00–23:00 en España casi todo el año (y las 14:00–22:00 las semanas de marzo y finales de octubre en que solo un lado ha cambiado de hora).",
        "equipment": "Referencia (empleo en España): la Ley 10/2021 obliga a dotar de medios y compensar los gastos del trabajo a distancia. Para el software de monitorización, pregunta qué datos recoge y quién los ve (RGPD).",
        "confidentiality": "Habitual: 2–5 años, o indefinida solo para secretos comerciales, con exclusiones (información pública, ya conocida, exigida por ley).",
        "law": "Referencia (empleo): el Reglamento Roma I (art. 8) impide que la ley elegida prive a la persona trabajadora de la protección de las normas imperativas del país donde trabaja habitualmente. Como contractor, no aplica esa protección.",
        "probation": "Referencia (empleo en España): art. 14 ET, máximo 6 meses para técnicos titulados y 2 meses para el resto (3 en empresas de menos de 25 personas), salvo convenio. Durante la prueba se cobra todo lo trabajado.",
    }
    for c in CLAUSES:
        doc.add_heading(f"{c['n']}. {c['name']}  ·  {LIGHT_ES[c['light']]} en el ejemplo", 2)
        table(doc, ["Qué buscar", "Señal roja (ejemplo)", "Qué conviene pedir"], [(LOOK[c["key"]], f"«{c['quote']}»", c["ask"])], widths=[4.5, 7, 5], size=8.5)
        doc.add_paragraph(extra[c["key"]])
        p = doc.add_paragraph()
        p.add_run("Pregunta para RR. HH.: ").bold = True
        p.add_run(c["q"]).italic = True

    doc.add_heading("3. Cómo usar la IA sin riesgos", 1)
    for s in ["Anonimiza antes: nombre, documento, dirección, cuenta y nombres de terceros entre corchetes.", "Revisa la privacidad de tu herramienta (en Claude: Configuración › Privacidad).", "Pide siempre la cita literal: si la IA no cita, no lo des por bueno.", "La IA explica y ayuda a preguntar; no sustituye a una persona profesional."]:
        doc.add_paragraph(s, style="List Bullet")

    doc.add_heading("4. Antes de firmar", 1)
    for s in ["Comparador hecho: sabes tu importe de equilibrio.", "Email con un máximo de 5 preguntas enviado.", "Versión final comparada con la revisada (Draftable o Google Docs).", "Rojos revisados por una persona profesional.", "Copia firmada en PDF, con fecha."]:
        doc.add_paragraph(s, style="List Number")
    path = OUT / "guia-9-clausulas-contrato.docx"
    doc.save(path)
    return path


def build_prompts():
    md = f"""# Prompts para revisar tu contrato con Claude (45 MIN CHALLENGE · PRO)

Informativo: la IA te ayuda a entender y a preguntar. No es asesoramiento legal.
Caso de ejemplo inventado: contrato-ejemplo-lumora.docx.

## 0. Antes de subir nada: anonimiza
{ANONYMIZE}

Y en Claude: Configuración › Privacidad › decide si tus chats pueden usarse para mejorar los modelos.

## 1. Monta el proyecto
1. claude.ai › Proyectos › Crear proyecto › nombre: «Contratos remotos».
2. «Instrucciones del proyecto»: pega el bloque de abajo y cambia lo que está [entre corchetes].
3. Conocimiento del proyecto: sube guia-9-clausulas-contrato.docx.
4. Un chat por versión del contrato (v1, v2…): las reglas son las mismas en todos.

```
{PROJECT_INSTRUCTIONS}
```

## 2. Revisión completa
```
{PROMPT_REVIEW}
```

## 3. Explicar una cláusula
```
{PROMPT_EXPLAIN}
```

## 4. Indicios de falso autónomo
```
Con el contrato adjunto, enumera los indicios de relación laboral (dependencia y ajenidad) que veas:
horario, exclusividad, quién asigna tareas y evalúa, herramientas y equipo de la empresa, forma de pago.
Para cada uno: cita literal y por qué es un indicio. No concluyas si es legal o no:
dime qué preguntaría a una abogada laboralista y si tendría sentido pedir la opción EOR.
```

## 5. Email a RR. HH.
```
{PROMPT_EMAIL}
```

## 6. Comparar dos versiones
```
Te adjunto la versión 1 (la que revisé) y la versión 2 (la nueva) del contrato.
Haz una tabla | Sección | Versión 1 | Versión 2 | ¿Lo pedí yo? | Qué cambia para mí |
Marca en negrita cualquier cambio que NO aparezca en mi email (te lo pego debajo).
```
Consejo: compara también con draftable.com/compare. Si la IA y el comparador no coinciden, manda el comparador.
"""
    path = OUT / "prompts-revision-claude.md"
    path.write_text(md, encoding="utf-8")
    return path


def build_emails():
    md = f"""# Emails para RR. HH. (45 MIN CHALLENGE · PRO)

Ejemplo inventado: Lumora Health Inc. Cambia nombres, secciones y alternativas por las tuyas.
Reglas: máximo 5 preguntas, cada una con una alternativa concreta, menos de 220 palabras.

## 1. Preguntas antes de firmar (inglés)
```
{EMAIL_TEMPLATE}
```

### Versión en español (si la empresa trabaja en español)
```
Asunto: Contrato – unas preguntas antes de firmar

Hola, [Nombre]:

Gracias de nuevo por la oferta. Me hace ilusión incorporarme a [Empresa] y quiero firmar pronto. Antes, tengo unas preguntas sobre el contrato:

1. No competencia (cláusula [x]): 24 meses en todo el sector y en todo el mundo me impedirían trabajar. ¿Podemos quitarla y mantener la no captación de 12 meses?
2. Propiedad intelectual (cláusula [x]): ¿podemos limitarla a lo creado para [Empresa] y adjuntar una lista de mis trabajos previos?
3. Preaviso (cláusula [x]): ¿podría ser mutuo, de 30 días para las dos partes?
4. Periodo de prueba (cláusula [x]): si el contrato termina durante la prueba, ¿se pagarían todos los días trabajados?
5. Pago (cláusula [x]): ¿podríamos pasar a 15 días, por transferencia local en USD y con las comisiones de envío a cargo de [Empresa]?

¿Me enviáis la versión actualizada? ¿Os va bien una llamada de 20 minutos esta semana?

Un saludo,
[Tu nombre]
```

## 2. Respuesta a una versión nueva
```
Subject: Re: Contractor Agreement – v2

Hi [Name],

Thank you for the updated version and for removing the non-compete; the mutual 30-day notice works for me.
I noticed one change I hadn't asked about: payment terms moved from Net 45 to Net 60 (section 4).
Could we keep Net 15, or at least Net 30? Everything else looks good on my side.

Best regards,
[Your name]
```

## 3. Aceptación con condiciones
```
Subject: Accepting the offer – next steps

Hi [Name],

I'm happy to accept the offer. As agreed on our call, the final agreement will include:
- [IP limited to work created for the company, with Exhibit A listing my prior work]
- [mutual 30-day notice]
- [Net 15 via ACH to my USD account details]
Once I receive the final version with these points, I'll sign it within two business days.

Best regards,
[Your name]
```

## Frases útiles
- Pedir tiempo: «I'd like to review the agreement carefully; could I get back to you by [Thursday]?»
- Proponer en lugar de pedir: «Would [30 days for both parties] work for you?»
- Si dicen que es un contrato estándar: «I understand. Which of these points has some flexibility?»
- Si no cambian una cláusula: «Understood. In that case, could we reflect it in the rate?»
"""
    path = OUT / "email-preguntas-rrhh.md"
    path.write_text(md, encoding="utf-8")
    return path


def font(size, bold=False):
    for p in (["/System/Library/Fonts/Supplemental/Arial Bold.ttf"] if bold else []) + ["/System/Library/Fonts/Supplemental/Arial.ttf", "/Library/Fonts/Arial.ttf"]:
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            continue
    return ImageFont.load_default()


def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if d.textlength(test, font=f) <= width:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def build_cheatsheet():
    Wd, Hd = 1240, 1754
    img = Image.new("RGB", (Wd, Hd), "white")
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, Wd, 170), fill=(22, 19, 38))
    d.text((60, 42), "LAS 9 CLÁUSULAS DE TU CONTRATO REMOTO", font=font(44, True), fill="white")
    d.text((60, 108), "45 MIN CHALLENGE · ActiveXRemote · Informativo: no es asesoramiento legal", font=font(24), fill=(185, 178, 255))
    cols = {"rojo": (228, 70, 47), "ambar": (242, 165, 22), "verde": (15, 157, 138)}
    y = 200
    for c in CLAUSES:
        d.rounded_rectangle((50, y, Wd - 50, y + 150), radius=18, outline=(220, 218, 232), width=2)
        d.ellipse((72, y + 22, 122, y + 72), fill=cols[c["light"]])
        d.text((97, y + 47), str(c["n"]), font=font(28, True), fill="white", anchor="mm")
        d.text((145, y + 24), c["name"], font=font(30, True), fill=(22, 19, 38))
        d.text((145, y + 64), "Busca: " + LOOK[c["key"]][:88], font=font(20), fill=(108, 104, 128))
        for i, line in enumerate(wrap(d, "Pide: " + c["ask"], font(21, True), Wd - 230)[:2]):
            d.text((145, y + 96 + i * 26), line, font=font(21, True), fill=(11, 122, 107))
        y += 162
    d.text((60, Hd - 44), "Ejemplo inventado (Lumora Health). Si queda algún rojo, consulta a una persona profesional antes de firmar.", font=font(20), fill=(108, 104, 128))
    path = OUT / "chuleta-9-clausulas.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    got = check_against_ts()
    files = [build_xlsx(), build_contract(), build_guide(), build_prompts(), build_emails(), build_cheatsheet()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    c9, c18, c21, lights = verify_xlsx(OUT / "revision-contrato-remoto.xlsx")
    print(f"\nComparador: empleo {c9} € · contractor {c18} € · equilibrio {c21} USD/mes (guion: {got})")
    print(f"Semáforos: {lights}")
