#!/usr/bin/env python3
"""
Challenge 73 · Georgia: Individual Entrepreneur con estatus de pequeño negocio al 1 % (PRO, línea GLOBAL)

Genera los descargables en private/challenges/georgia-ie/:

  costes-plazos-georgia.xlsx      Diagnóstico, costes año 1 / siguientes (GEL y EUR), cronograma,
                                  ingresos con 1 % y control del umbral, contador de 183 días,
                                  matriz ponderada, escenarios y fuentes
  guia-senior-georgia.docx        Guía senior
  documentos-modelo-georgia.zip   Consentimiento del propietario, poder notarial, carta al banco,
                                  descripción de actividad, registro de días y checklist
  calendario-georgia-2027.ics     Declaraciones mensuales y fechas clave con aviso
  calendario-georgia-2027.csv     Las mismas fechas con organismo y fuente
  prompts-georgia.md              Prompts de revisión y de preparación del asesor

Ejecuta:  python3 scripts/challenges/georgia-ie/build.py

El caso (Noa Vidal) es INVENTADO. Cifras comprobadas en fuentes oficiales y en la página de precios del
proveedor el 4–5 dic. 2026; cambian. No es asesoramiento legal ni fiscal.
"""
from __future__ import annotations

import csv
import zipfile
from datetime import date, timedelta
from pathlib import Path

from docx import Document
from docx.shared import Cm, Pt
from openpyxl import Workbook
from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "georgia-ie"
OUT.mkdir(parents=True, exist_ok=True)

# ── Utilidades comunes (xlsx, docx, ics, zip) ─────────────
INK = "161326"
VIOLET = "5B4BF5"
F_TITLE = Font(name="Calibri", size=16, bold=True, color=INK)
F_H = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_B = Font(name="Calibri", size=11, bold=True, color=INK)
F_N = Font(name="Calibri", size=11, color=INK)
F_S = Font(name="Calibri", size=9, italic=True, color="6C6880")
FILL_H = PatternFill("solid", fgColor=VIOLET)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_CALC = PatternFill("solid", fgColor="EEF0FF")
FILL_TOT = PatternFill("solid", fgColor="DCEFD9")
FILL_WARN = PatternFill("solid", fgColor="F8D7D3")
THIN = Side(style="thin", color="DADCE0")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)


def title(ws, text, sub=None):
    ws["A1"] = text
    ws["A1"].font = F_TITLE
    if sub:
        ws["A2"] = sub
        ws["A2"].font = F_S
        ws["A2"].alignment = Alignment(wrap_text=False)


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font = F_H
        c.fill = FILL_H
        c.alignment = CENTER
        c.border = BOX


def put(ws, row, col, value, fill=None, bold=False, fmt=None, wrap=True):
    c = ws.cell(row=row, column=col, value=value)
    c.font = F_B if bold else F_N
    c.border = BOX
    if fill is not None:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if wrap:
        c.alignment = WRAP
    return c


def widths(ws, ws_widths):
    for i, w in enumerate(ws_widths):
        ws.column_dimensions[get_column_letter(i + 1)].width = w


# ── docx ──────────────────────────────────────────────────
def doc_new(title_text, sub):
    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    h = d.add_heading(title_text, level=0)
    p = d.add_paragraph(sub)
    p.runs[0].italic = True
    return d


def doc_aviso(d, text):
    p = d.add_paragraph()
    r = p.add_run("Aviso: " + text)
    r.italic = True
    r.font.size = Pt(9)


def doc_table(d, head, rows, col_widths=None):
    tb = d.add_table(rows=1, cols=len(head))
    tb.style = "Light Grid Accent 1"
    for i, h in enumerate(head):
        tb.rows[0].cells[i].text = h
        for r in tb.rows[0].cells[i].paragraphs[0].runs:
            r.bold = True
    for row in rows:
        cells = tb.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = str(v)
    if col_widths:
        for row in tb.rows:
            for i, w in enumerate(col_widths):
                row.cells[i].width = Cm(w)
    d.add_paragraph()
    return tb


def doc_bullets(d, items, style="List Bullet"):
    for it in items:
        d.add_paragraph(it, style=style)


def md_to_docx(path, md_text):
    """Convierte un markdown sencillo (#, -, 1., texto) en docx."""
    d = Document()
    d.styles["Normal"].font.name = "Calibri"
    d.styles["Normal"].font.size = Pt(10.5)
    for line in md_text.splitlines():
        s = line.rstrip()
        if s.startswith("# "):
            d.add_heading(s[2:], level=1)
        elif s.startswith("## "):
            d.add_heading(s[3:], level=2)
        elif s.startswith("- [ ] "):
            d.add_paragraph("☐ " + s[6:])
        elif s.startswith("- "):
            d.add_paragraph(s[2:], style="List Bullet")
        elif len(s) > 2 and s[0].isdigit() and s[1:3] in (". ", ") "):
            d.add_paragraph(s[3:], style="List Number")
        elif s.startswith("> "):
            p = d.add_paragraph()
            r = p.add_run(s[2:])
            r.italic = True
        elif s == "":
            continue
        else:
            d.add_paragraph(s)
    d.save(path)


# ── ics ───────────────────────────────────────────────────
def ics_write(path, events, prodid):
    """events: (yyyymmdd, resumen, descripción, rrule|None)"""
    out = ["BEGIN:VCALENDAR", "VERSION:2.0", f"PRODID:-//ActiveXRemote//{prodid}//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"]
    for i, (day, summary, desc, rrule) in enumerate(events):
        y, m, dd = int(day[:4]), int(day[4:6]), int(day[6:])
        end = (date(y, m, dd) + timedelta(days=1)).strftime("%Y%m%d")
        out += [
            "BEGIN:VEVENT",
            f"UID:{prodid}-{i}-{day}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{day}",
            f"DTEND;VALUE=DATE:{end}",
            "SUMMARY:" + ics_esc(summary),
            "DESCRIPTION:" + ics_esc(desc),
        ]
        if rrule:
            out.append("RRULE:" + rrule)
        out += ["BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", "DESCRIPTION:" + ics_esc(summary), "END:VALARM", "END:VEVENT"]
    out.append("END:VCALENDAR")
    path.write_text("\r\n".join(fold(l) for l in out) + "\r\n", encoding="utf-8")


def ics_esc(s):
    return s.replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")


def fold(line):
    b = line.encode("utf-8")
    if len(b) <= 74:
        return line
    parts, cur = [], ""
    for ch in line:
        if len((cur + ch).encode("utf-8")) > 73:
            parts.append(cur)
            cur = " " + ch
        else:
            cur += ch
    parts.append(cur)
    return "\r\n".join(parts)


# ══════════════════════════════════════════════════════════
#  Datos del caso (coinciden con src/lib/challenges/videos/georgia-ie.ts)
# ══════════════════════════════════════════════════════════
VERIFIED = "4 dic. 2026"
FX = 2.7966  # GEL por EUR, Banco Nacional de Georgia, 5 dic. 2026
AVISO = (
    "Caso ficticio (Noa Vidal). Información general comprobada el " + VERIFIED +
    " en fuentes oficiales (napr.gov.ge, matsne.gov.ge, boe.es, sede.agenciatributaria.gob.es, nbg.gov.ge) y en la "
    "página de precios del proveedor; cambia. No es asesoramiento legal ni fiscal: confírmalo con un asesor fiscal "
    "colegiado en España y un contable en Georgia."
)

DIAG = [
    ("Dónde viviré los próximos 12 meses", "Tiflis desde febrero de 2027"),
    ("¿Dejo de ser residente fiscal en España?", "Sí: dejo el piso de alquiler; sin pareja ni hijos en España"),
    ("Actividad exacta (como en mis facturas)", "Desarrollo de aplicaciones móviles por encargo"),
    ("¿Es consultoría o necesita licencia o permiso? (Sí/No)", "No"),
    ("Clientes: país y tipo", "Empresas de Alemania, Países Bajos y EE. UU."),
    ("Facturación anual prevista (GEL)", 168000),
    ("¿Superaré 500.000 GEL al año? (Sí/No)", "No"),
    ("¿Dirección con consentimiento del propietario?", "No: domicilio legal virtual"),
    ("¿En persona o por poder notarial?", "En persona en el Public Service Hall"),
]

COSTS = [
    ("ExpatHub: registro IE + my.gov.ge + rs.ge + estatus (incluye tasa estatal)", 600, 0, "https://expathub.ge/individual-entrepreneur-georgia-business-registration/ (desde 600 GEL + IVA)"),
    ("Domicilio legal virtual", 390, 390, "https://expathub.ge/individual-entrepreneur-georgia-business-registration/ (390 GEL/año + IVA)"),
    ("Declaraciones mensuales · ExpatHub Lite (12 × 250)", 3000, 3000, "https://expathub.ge/accounting-pricing/ (250 GEL/mes + IVA, hasta 10 operaciones)"),
    ("Solicitud de cuenta TBC (no residente)", 50, 0, "https://www.tbcbank.ge/web/en/application-fee-for-non-resident-individuals"),
]

TIMELINE = [
    (-30, "Diagnóstico de residencia y de actividad", "Tú", "Pestaña Diagnóstico · prompt de actividad"),
    (-25, "Reunión con tu asesor en España (salida y último IRPF)", "Tú + asesor", "Prompt de preguntas"),
    (-20, "Contratar domicilio legal virtual o pedir consentimiento al propietario", "Tú / ExpatHub", "Modelo de consentimiento"),
    (0, "Llegada a Tiflis: guarda la tarjeta de embarque", "Tú", "Pestaña Días"),
    (1, "Número de teléfono georgiano", "Tú", "Necesario para el registro y el SMS de rs.ge"),
    (2, "Registro de IE en el Public Service Hall (26 GEL, 1 día hábil)", "Tú / ExpatHub", "napr.gov.ge"),
    (3, "Extracto del registro (también en inglés)", "NAPR", "20 GEL + 26 GEL en inglés"),
    (3, "Acceso a rs.ge activado", "Tú / ExpatHub", "Usuario, contraseña y SMS"),
    (4, "Solicitud del estatus de pequeño negocio", "Tú / ExpatHub", "rs.ge"),
    (5, "Estatus concedido: anota la fecha de efecto", "Revenue Service", "Confírmala con tu contable"),
    (6, "Solicitud de cuenta (TBC o Bank of Georgia)", "Tú", "Pasaporte, extracto, contratos"),
    (10, "Primera factura con los datos de la cuenta", "Tú", "Descripción de actividad idéntica"),
    (40, "Primera declaración mensual (antes del día 15)", "Tú / contable", "rs.ge"),
    (183, "183 días en Georgia: pide el certificado de residencia fiscal", "Tú", "Revenue Service"),
]

INCOME = [
    (date(2027, 3, 5), "Cliente A (DE)", 2500, "EUR", 2.80),
    (date(2027, 3, 20), "Cliente B (US)", 2600, "USD", 2.6923),
    (date(2027, 4, 6), "Cliente A (DE)", 2500, "EUR", 2.80),
    (date(2027, 4, 22), "Cliente C (NL)", 2500, "EUR", 2.80),
]

OPTIONS = ["IE Georgia 1 %", "LLC georgiana", "Estonia OÜ", "Autónomo en España"]
CRITERIA = [
    ("Carga fiscal en tu situación real", 25),
    ("Sencillez y coste de cumplimiento", 20),
    ("Banca y cobros", 15),
    ("Encaje con dónde vas a vivir", 20),
    ("Tu actividad está admitida", 10),
    ("Credibilidad con clientes", 10),
]
SCORES = [
    [5, 3, 3, 2],
    [4, 3, 3, 3],
    [3, 3, 4, 5],
    [5, 4, 3, 1],
    [3, 5, 5, 5],
    [2, 3, 4, 4],
]
WHY = [
    "IE: 1 % de los ingresos (art. 90) si vives allí; resto: confírmalo con asesor",
    "IE: una declaración mensual sencilla; LLC y OÜ, contabilidad completa",
    "España: banca local; Georgia: bancos selectivos con no residentes",
    "Noa vive en Tiflis: autónomo en España no encaja",
    "IE: lista de excluidas (consultoría…); resto sin esa lista",
    "Valoración del caso",
]
SCENARIOS = {
    "Base (pesos de Noa)": [25, 20, 15, 20, 10, 10],
    "Prioridad sencillez": [15, 35, 15, 20, 10, 5],
    "Prioridad credibilidad": [15, 15, 20, 20, 10, 20],
}

SOURCES = [
    ("Georgia", "NAPR: tasas del registro de IE (26 GEL / 75 GEL) y extractos", "https://napr.gov.ge/en/page/fees-and-terms"),
    ("Georgia", "NAPR: consentimiento del propietario y representación", "https://napr.gov.ge/EN/page/frequently-asked-questions"),
    ("Georgia", "Código Tributario (inglés): arts. 34, 88–90, 162¹, 165", "https://matsne.gov.ge/en/document/view/1043717"),
    ("Georgia", "Resolución n.º 415 de 2010, anexo 4: actividades excluidas (confirma la versión vigente)", "https://matsne.gov.ge/ka/document/view/1164635"),
    ("Georgia", "Ley de pensiones acumulativas (4 % para autónomos, voluntaria)", "https://matsne.gov.ge/en/document/view/4280127"),
    ("Georgia", "Revenue Service: portal y vídeo de la declaración mensual", "https://www.rs.ge/VideoInstructions-en"),
    ("Georgia", "Banco Nacional de Georgia: tipo de cambio oficial", "https://nbg.gov.ge/en/monetary-policy/currency"),
    ("Banco", "TBC: tasa de solicitud de no residentes (50 GEL)", "https://www.tbcbank.ge/web/en/application-fee-for-non-resident-individuals"),
    ("Banco", "Bank of Georgia: no residentes", "https://bankofgeorgia.ge/en/retail/non-resident"),
    ("Proveedor", "ExpatHub: registro de IE (desde 600 GEL + IVA; remoto +600; domicilio 390/año)", "https://expathub.ge/individual-entrepreneur-georgia-business-registration/"),
    ("Proveedor", "ExpatHub: contabilidad (Lite 250, Business 350, Premium 750 GEL/mes + IVA)", "https://expathub.ge/accounting-pricing/"),
    ("España", "Convenio España–Georgia (BOE-A-2011-9527, en vigor 1 jul. 2011)", "https://www.boe.es/buscar/doc.php?id=BOE-A-2011-9527"),
    ("España", "Jurisdicciones no cooperativas (Georgia no está)", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/anexos/jurisdicciones-no-cooperativas.html"),
    ("España", "Ley del IRPF, art. 9: residencia fiscal", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
]


def cal_events():
    ev = []
    months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
    for m in range(3, 13):
        prev = months[m - 2]
        ev.append((f"2027{m:02d}10", f"Preparar la declaración de {prev} (presentar y pagar antes del 15)", "Revenue Service", "Declaración mensual de pequeño negocio", "rs.ge", "https://www.rs.ge/VideoInstructions-en"))
    ev.append(("20280110", "Preparar la declaración de diciembre (antes del 15 de enero)", "Revenue Service", "Declaración mensual", "rs.ge", "https://www.rs.ge/VideoInstructions-en"))
    ev += [
        ("20270201", "Llegada a Tiflis: empieza el registro de días", "Tú", "Pestaña Días", "Guarda tarjeta de embarque", "https://matsne.gov.ge/en/document/view/1043717"),
        ("20270630", "Revisión semestral del umbral (acumulado frente a 500.000 GEL)", "Tú + contable", "Pestaña Ingresos", "Hoja", "https://matsne.gov.ge/en/document/view/1043717"),
        ("20270803", "183 días en Georgia (si llegaste el 1 feb.): pide el certificado de residencia fiscal", "Revenue Service", "Certificado de residencia", "rs.ge", "https://matsne.gov.ge/en/document/view/1043717"),
        ("20270601", "Campaña de la renta en España: último IRPF como residente si aplica (fechas: confírmalas con tu asesor)", "AEAT", "Modelo 100", "Renta Web", "https://sede.agenciatributaria.gob.es/"),
        ("20271201", "Revisión anual: umbral, IVA (100.000 GEL en 12 meses) y renovación del domicilio legal", "Tú + contable", "Revisión", "Hoja", "https://matsne.gov.ge/en/document/view/1043717"),
    ]
    return sorted(ev)


# ══════════════════════════════════════════════════════════
#  1. Hoja
# ══════════════════════════════════════════════════════════
def build_xlsx():
    wb = Workbook()
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Georgia · Individual Entrepreneur al 1 %: costes, plazos y control", AVISO)
    for i, l in enumerate([
        "Celdas amarillas = las tuyas. Celdas lilas = fórmulas.",
        "1. Diagnóstico: residencia y actividad. B16 te dice si encaja.",
        "2. Costes: año 1 y siguientes en GEL y EUR, con fuente. Añade el IVA de los servicios y tu asesor en España.",
        "3. Cronograma: día a día desde la preparación hasta el certificado de residencia.",
        "4. Ingresos: un cobro por fila con el tipo oficial del BNG de ese día. Impuesto y acumulado contra 500.000 GEL.",
        "5. Días: cada entrada y salida de Georgia; cuenta los días en los últimos 12 meses.",
        "6. Matriz y Escenarios: IE frente a LLC georgiana, OÜ estonia y autónomo en España.",
        "7. Fuentes: abre cada URL y anota la fecha.",
    ]):
        ws.cell(row=4 + i, column=1, value=l).font = F_N
    widths(ws, [120])

    # Diagnóstico
    ws = wb.create_sheet("Diagnóstico")
    title(ws, "Diagnóstico de residencia y actividad", "Caso ficticio de ejemplo.")
    header(ws, 3, ["Pregunta", "Tu respuesta"])
    for i, (q, a) in enumerate(DIAG):
        put(ws, 4 + i, 1, q)
        put(ws, 4 + i, 2, a, fill=FILL_IN, fmt="#,##0" if isinstance(a, int) else None)
    put(ws, 13, 1, "Facturación anual en EUR (tipo BNG en Costes!B12)", bold=True)
    put(ws, 13, 2, "=B9/Costes!B12", fill=FILL_CALC, fmt='#,##0 "€"')
    put(ws, 14, 1, "Días previstos en España este año", bold=True)
    put(ws, 14, 2, 55, fill=FILL_IN)
    put(ws, 15, 1, "¿Cónyuge o hijos menores viven en España? (Sí/No)", bold=True)
    put(ws, 15, 2, "No", fill=FILL_IN)
    dv = DataValidation(type="list", formula1='"Sí,No"')
    ws.add_data_validation(dv)
    for c in ("B7", "B10", "B15"):
        dv.add(c)
    put(ws, 16, 1, "Veredicto", bold=True)
    put(ws, 16, 2, '=IF(OR(B14>183,B15="Sí"),"Sigues siendo residente en España: el 1 % no te sirve",IF(B7="Sí","Actividad excluida: no puedes tener el estatus",IF(B9>500000,"Por encima del umbral: 3 % y riesgo de perder el estatus","Encaja: vives en Georgia y tu actividad está admitida")))', fill=FILL_CALC, bold=True)
    put(ws, 17, 1, "Impuesto anual estimado (1 %)", bold=True)
    put(ws, 17, 2, "=B9*0.01", fill=FILL_CALC, fmt='#,##0 "GEL"')
    widths(ws, [60, 80])

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Coste del caso (GEL, sin IVA de los servicios)", "Precios publicados el " + VERIFIED + ". Sustituye por tus presupuestos.")
    header(ws, 3, ["Partida", "Año 1", "Años siguientes", "Fuente"])
    for i, (k, y1, y2, src) in enumerate(COSTS):
        r = 4 + i
        put(ws, r, 1, k)
        put(ws, r, 2, y1, fill=FILL_IN, fmt="#,##0")
        put(ws, r, 3, y2, fill=FILL_IN, fmt="#,##0")
        put(ws, r, 4, src)
    put(ws, 8, 1, "Impuesto del 1 % (Diagnóstico!B17)")
    put(ws, 8, 2, "=ROUND(Diagnóstico!B17,0)", fill=FILL_CALC, fmt="#,##0")
    put(ws, 8, 3, "=B8", fill=FILL_CALC, fmt="#,##0")
    put(ws, 8, 4, "Código Tributario, art. 90 · https://matsne.gov.ge/en/document/view/1043717")
    put(ws, 9, 1, "Total (GEL)", bold=True)
    put(ws, 9, 2, "=SUM(B4:B8)", fill=FILL_TOT, bold=True, fmt="#,##0")
    put(ws, 9, 3, "=SUM(C4:C8)", fill=FILL_TOT, bold=True, fmt="#,##0")
    put(ws, 10, 1, "Total (EUR)", bold=True)
    put(ws, 10, 2, "=B9/$B$12", fill=FILL_CALC, bold=True, fmt='#,##0 "€"')
    put(ws, 10, 3, "=C9/$B$12", fill=FILL_CALC, bold=True, fmt='#,##0 "€"')
    put(ws, 12, 1, "GEL por EUR (Banco Nacional de Georgia, 5 dic. 2026: actualízalo)")
    put(ws, 12, 2, FX, fill=FILL_IN, fmt="0.0000")
    put(ws, 13, 1, "IVA de los servicios de ExpatHub (%): consulta el tipo vigente y escríbelo")
    put(ws, 13, 2, 0, fill=FILL_IN, fmt="0%")
    put(ws, 14, 1, "IVA de los servicios, año 1 / siguientes (GEL)")
    put(ws, 14, 2, "=SUM(B4:B6)*B13", fill=FILL_CALC, fmt="#,##0")
    put(ws, 14, 3, "=SUM(C4:C6)*B13", fill=FILL_CALC, fmt="#,##0")
    put(ws, 15, 1, "Asesor en España (año de salida): tu presupuesto en EUR")
    put(ws, 15, 2, 0, fill=FILL_IN, fmt='#,##0 "€"')
    put(ws, 16, 1, "Sin contable (declaras tú en rs.ge): años siguientes (GEL)", bold=True)
    put(ws, 16, 3, "=C9-C6", fill=FILL_CALC, fmt="#,##0")
    widths(ws, [72, 14, 16, 90])

    # Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día (día 0 = llegada a Tiflis)", "Plazos del registro según napr.gov.ge; el resto, orientativos.")
    put(ws, 2, 5, "Día 0", bold=True)
    put(ws, 2, 6, date(2027, 2, 1), fill=FILL_IN, fmt="dd/mm/yyyy")
    header(ws, 3, ["Día", "Paso", "Quién", "Cómo / dónde", "Fecha", "Hecho (Sí/No)"])
    dvh = DataValidation(type="list", formula1='"Sí,No"')
    ws.add_data_validation(dvh)
    for i, (d, step, who, how) in enumerate(TIMELINE):
        r = 4 + i
        put(ws, r, 1, d)
        put(ws, r, 2, step)
        put(ws, r, 3, who)
        put(ws, r, 4, how)
        put(ws, r, 5, f"=$F$2+A{r}", fill=FILL_CALC, fmt="dd/mm/yyyy")
        put(ws, r, 6, "No", fill=FILL_IN)
        dvh.add(f"F{r}")
    last = 3 + len(TIMELINE)
    put(ws, last + 2, 2, "Avance", bold=True)
    put(ws, last + 2, 6, f'=COUNTIF(F4:F{last},"Sí")/COUNTA(F4:F{last})', fill=FILL_CALC, fmt="0%")
    ws.conditional_formatting.add(f"F4:F{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=FILL_TOT))
    widths(ws, [6, 64, 18, 44, 13, 14])

    # Ingresos
    ws = wb.create_sheet("Ingresos")
    title(ws, "Ingresos, impuesto y control del umbral (GEL)", "Un cobro por fila. Tipo oficial del BNG del día del cobro (nbg.gov.ge). Los tipos del ejemplo son ilustrativos.")
    header(ws, 3, ["Fecha", "Cliente", "Importe", "Moneda", "GEL por unidad (BNG)", "Importe en GEL", "Impuesto", "Acumulado año"])
    for r in range(4, 64):
        i = r - 4
        if i < len(INCOME):
            f, c, imp, cur, rate = INCOME[i]
            vals = [f, c, imp, cur, rate]
        else:
            vals = [None] * 5
        for j, v in enumerate(vals):
            put(ws, r, 1 + j, v, fill=FILL_IN, fmt="#,##0.00" if j == 2 else ("0.0000" if j == 4 else ("dd/mm/yyyy" if j == 0 else None)))
        put(ws, r, 6, f'=IF(C{r}="","",ROUND(C{r}*E{r},2))', fill=FILL_CALC, fmt="#,##0.00")
        put(ws, r, 8, f'=IF(F{r}="","",SUM($F$4:F{r}))', fill=FILL_CALC, fmt="#,##0")
        put(ws, r, 7, f'=IF(F{r}="","",ROUND(F{r}*IF(H{r}>$J$9,$J$11,$J$10),2))', fill=FILL_CALC, fmt="#,##0.00")
    put(ws, 3, 9, "Control", bold=True)
    put(ws, 4, 9, "Acumulado del año")
    put(ws, 4, 10, "=SUM(F4:F63)", fill=FILL_TOT, bold=True, fmt='#,##0 "GEL"')
    put(ws, 5, 9, "Falta hasta el umbral")
    put(ws, 5, 10, "=J9-J4", fill=FILL_CALC, fmt='#,##0 "GEL"')
    put(ws, 6, 9, "Estado")
    put(ws, 6, 10, '=IF(J4>J9,"Umbral superado: 3 % desde ese mes",IF(J4>=J9*0.8,"Aviso: más del 80 % del umbral","OK"))', fill=FILL_CALC, bold=True)
    put(ws, 7, 9, "Impuesto total del año")
    put(ws, 7, 10, "=SUM(G4:G63)", fill=FILL_CALC, fmt='#,##0.00 "GEL"')
    put(ws, 9, 9, "Umbral anual (art. 90)")
    put(ws, 9, 10, 500000, fill=FILL_IN, fmt="#,##0")
    put(ws, 10, 9, "Tipo hasta el umbral")
    put(ws, 10, 10, 0.01, fill=FILL_IN, fmt="0%")
    put(ws, 11, 9, "Tipo por encima")
    put(ws, 11, 10, 0.03, fill=FILL_IN, fmt="0%")
    put(ws, 13, 9, "Impuesto de marzo de 2027")
    put(ws, 13, 10, '=SUMIFS(G4:G63,A4:A63,">="&DATE(2027,3,1),A4:A63,"<"&DATE(2027,4,1))', fill=FILL_CALC, fmt="#,##0.00")
    ws["I15"] = "Nota: simplificación. El 3 % se aplica desde el mes en que se supera el umbral hasta final de año; confírmalo con tu contable."
    ws["I15"].font = F_S
    ws.conditional_formatting.add("J6", CellIsRule(operator="notEqual", formula=['"OK"'], fill=FILL_WARN))
    widths(ws, [12, 20, 12, 9, 18, 16, 12, 16, 26, 36])

    # Días
    ws = wb.create_sheet("Días")
    title(ws, "Días en Georgia (art. 34: cualquier parte de un día cuenta)", "Una fila por estancia. Fecha de hoy en B2 para contar los últimos 12 meses.")
    put(ws, 2, 1, "Fecha de corte", bold=True)
    put(ws, 2, 2, date(2027, 8, 3), fill=FILL_IN, fmt="dd/mm/yyyy")
    header(ws, 3, ["Entrada", "Salida", "Días de la estancia", "Días dentro de los 12 meses anteriores al corte", "Prueba guardada"])
    stays = [(date(2027, 2, 1), date(2027, 4, 20), "Tarjeta de embarque + sello"), (date(2027, 5, 2), date(2027, 8, 3), "Sello + contrato de alquiler")]
    for r in range(4, 24):
        i = r - 4
        if i < len(stays):
            a, b, p = stays[i]
        else:
            a = b = p = None
        put(ws, r, 1, a, fill=FILL_IN, fmt="dd/mm/yyyy")
        put(ws, r, 2, b, fill=FILL_IN, fmt="dd/mm/yyyy")
        put(ws, r, 3, f'=IF(A{r}="","",B{r}-A{r}+1)', fill=FILL_CALC)
        put(ws, r, 4, f'=IF(A{r}="","",MAX(0,MIN(B{r},$B$2)-MAX(A{r},$B$2-364)+1))', fill=FILL_CALC)
        put(ws, r, 5, p, fill=FILL_IN)
    put(ws, 25, 3, "Total en los 12 meses", bold=True)
    put(ws, 25, 4, "=SUM(D4:D23)", fill=FILL_TOT, bold=True)
    put(ws, 26, 3, "¿183 días?", bold=True)
    put(ws, 26, 4, '=IF(D25>=183,"Sí: pide el certificado de residencia","Faltan "&(183-D25)&" días")', fill=FILL_CALC, bold=True)
    widths(ws, [13, 13, 18, 40, 36])

    # Matriz
    ws = wb.create_sheet("Matriz")
    title(ws, "Matriz ponderada: IE en Georgia frente a las alternativas", "Notas 1–5 del caso ficticio; pesos en B4:B9 (suman 100).")
    header(ws, 3, ["Criterio", "Peso"] + OPTIONS + ["Por qué (caso)"])
    for i, (k, w) in enumerate(CRITERIA):
        r = 4 + i
        put(ws, r, 1, k)
        put(ws, r, 2, w, fill=FILL_IN)
        for j in range(4):
            put(ws, r, 3 + j, SCORES[i][j], fill=FILL_IN)
        put(ws, r, 7, WHY[i])
    dv1 = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ws.add_data_validation(dv1)
    dv1.add("C4:F9")
    put(ws, 10, 1, "Suma de pesos", bold=True)
    put(ws, 10, 2, "=SUM(B4:B9)", fill=FILL_CALC, bold=True)
    put(ws, 10, 3, '=IF(B10=100,"OK","Los pesos deben sumar 100")', fill=FILL_CALC, bold=True)
    ws.conditional_formatting.add("B10", CellIsRule(operator="notEqual", formula=["100"], fill=FILL_WARN))
    put(ws, 12, 1, "Nota ponderada (sobre 5)", bold=True)
    put(ws, 13, 1, "Puesto", bold=True)
    for j in range(4):
        col = get_column_letter(3 + j)
        put(ws, 12, 3 + j, f"=SUMPRODUCT($B$4:$B$9,{col}4:{col}9)/100", fill=FILL_CALC, bold=True, fmt="0.00")
        put(ws, 13, 3 + j, f"=RANK({col}12,$C$12:$F$12)", fill=FILL_CALC)
    put(ws, 14, 1, "Ganador", bold=True)
    put(ws, 14, 3, "=INDEX($C$3:$F$3,MATCH(MAX(C12:F12),C12:F12,0))", fill=FILL_TOT, bold=True)
    put(ws, 15, 1, "Ventaja sobre el segundo", bold=True)
    put(ws, 15, 3, "=LARGE(C12:F12,1)-LARGE(C12:F12,2)", fill=FILL_CALC, fmt="0.00")
    put(ws, 16, 1, "Si te quedas en España, pon «Encaje» del IE a 1 y mira quién gana", bold=True)
    widths(ws, [40, 8, 16, 16, 14, 20, 64])

    # Escenarios
    ws = wb.create_sheet("Escenarios")
    title(ws, "Escenarios de pesos", "Cada columna suma 100. Las notas salen de Matriz.")
    names = list(SCENARIOS.keys())
    header(ws, 3, ["Criterio"] + names)
    for i, (k, _) in enumerate(CRITERIA):
        put(ws, 4 + i, 1, k)
        for j, n in enumerate(names):
            put(ws, 4 + i, 2 + j, SCENARIOS[n][i], fill=FILL_IN)
    put(ws, 10, 1, "Suma", bold=True)
    for j in range(3):
        c = get_column_letter(2 + j)
        put(ws, 10, 2 + j, f"=SUM({c}4:{c}9)", fill=FILL_CALC)
    header(ws, 12, ["Opción"] + names)
    for o in range(4):
        r = 13 + o
        mcol = get_column_letter(3 + o)
        put(ws, r, 1, f"=Matriz!{mcol}3", bold=True)
        for j in range(3):
            c = get_column_letter(2 + j)
            put(ws, r, 2 + j, f"=SUMPRODUCT({c}$4:{c}$9,Matriz!${mcol}$4:${mcol}$9)/100", fill=FILL_CALC, fmt="0.00")
    put(ws, 18, 1, "Ganador", bold=True)
    for j in range(3):
        c = get_column_letter(2 + j)
        put(ws, 18, 2 + j, f"=INDEX($A$13:$A$16,MATCH(MAX({c}13:{c}16),{c}13:{c}16,0))", fill=FILL_TOT, bold=True)
    widths(ws, [40, 22, 22, 24])

    # Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedor", "Comprobadas el " + VERIFIED + ".")
    header(ws, 3, ["Ámbito", "Dato", "URL", "Comprobado el", "Estado"])
    dvs = DataValidation(type="list", formula1='"Verificado,Pendiente,Pregunta para asesor"')
    ws.add_data_validation(dvs)
    for i, (a, d, u) in enumerate(SOURCES):
        r = 4 + i
        put(ws, r, 1, a)
        put(ws, r, 2, d)
        c = put(ws, r, 3, u)
        c.hyperlink = u
        put(ws, r, 4, "04/12/2026", fill=FILL_IN)
        put(ws, r, 5, "Pendiente" if "confirma" in d else "Verificado", fill=FILL_IN)
        dvs.add(f"E{r}")
    widths(ws, [12, 80, 70, 14, 22])
    wb.save(OUT / "costes-plazos-georgia.xlsx")


# ══════════════════════════════════════════════════════════
#  2. Guía senior
# ══════════════════════════════════════════════════════════
def build_guide():
    d = doc_new("Georgia: Individual Entrepreneur con estatus de pequeño negocio · Guía senior", "45 MIN CHALLENGE PRO · línea Global · comprobado el " + VERIFIED)
    doc_aviso(d, AVISO)

    d.add_heading("1. Cuándo NO te sirve (léelo primero)", level=1)
    doc_bullets(d, [
        "Sigues siendo residente fiscal en España: más de 183 días aquí en el año, tu centro de intereses económicos aquí, o la presunción por cónyuge no separado e hijos menores que viven aquí (Ley del IRPF, art. 9). Entonces España grava tu renta mundial y el 1 % georgiano no sustituye al IRPF.",
        "Tu actividad está excluida del estatus: consultoría (incluida la fiscal), actividades con licencia o permiso, operaciones de cambio de divisa, actividad médica, arquitectónica, jurídica, notarial o de auditoría, juego, cesión de personal y bienes con impuestos especiales (Resolución n.º 415 de 2010, anexo 4, texto original; confirma la versión vigente en matsne.gov.ge).",
        "Facturas más de 500.000 GEL al año: 3 % desde el mes en que lo superas hasta final de año, y si lo superas dos años seguidos pierdes el estatus desde el año siguiente (Código Tributario, arts. 89 y 90).",
        "Necesitas sustancia o socios: el IE es una persona física; si vas a tener socios o empleados, compáralo con una LLC georgiana con tu asesor.",
        "Clientes que exigen sociedad europea o IVA intracomunitario: un IE georgiano no tiene NIF-IVA europeo.",
    ])
    d.add_paragraph("Contexto: Georgia no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, modificada por la Orden HAC/649/2026). Hay convenio para evitar la doble imposición entre España y Georgia (firmado el 7 jun. 2010, en vigor el 1 jul. 2011, BOE-A-2011-9527). Los bancos intercambian información de cuentas; da por hecho que Hacienda verá tus cuentas.")

    d.add_heading("2. Cifras clave", level=1)
    doc_table(d, ["Concepto", "Dato", "Fuente"], [
        ["Registro de IE (NAPR)", "26 GEL en 1 día hábil · 75 GEL en el día", "napr.gov.ge/en/page/fees-and-terms"],
        ["Extracto del registro", "20 GEL (1 día) · en inglés +26 GEL", "napr.gov.ge"],
        ["Impuesto del estatus", "1 % de los ingresos de la actividad", "Código Tributario, art. 90"],
        ["Umbral", "500.000 GEL/año; 3 % desde el mes en que se supera", "Art. 90"],
        ["Pérdida del estatus", "Más de 500.000 GEL dos años seguidos", "Art. 89"],
        ["Declaración y pago", "Antes del día 15 del mes siguiente", "Código Tributario"],
        ["IVA", "Registro obligatorio al superar 100.000 GEL en 12 meses (solicitud en 2 días hábiles)", "Art. 165"],
        ["Pensión acumulativa", "Voluntaria para autónomos, 4 %; alcanza a extranjeros con residencia permanente", "Ley de pensiones acumulativas"],
        ["Residencia fiscal", "183 días en cualquier periodo continuo de 12 meses que acabe en el año", "Art. 34"],
        ["Tipo de cambio del caso", "1 EUR = 2,7966 GEL (5 dic. 2026)", "nbg.gov.ge"],
    ])

    d.add_heading("3. Proveedor recomendado y precio cerrado", level=1)
    doc_table(d, ["Concepto", "Año 1 (GEL)", "Años siguientes (GEL)", "Fuente"], [[k, a, b, s] for k, a, b, s in COSTS] + [["Impuesto 1 % sobre 168.000 GEL", 1680, 1680, "Art. 90"], ["Total", 5720, 5070, "Sin IVA de servicios ni asesor en España"]])
    d.add_paragraph("Incluye (ExpatHub, desde 600 GEL + IVA): registro en el registro público, alta en my.gov.ge y rs.ge, estatus de pequeño negocio opcional y la tasa estatal estándar. No incluye: domicilio legal virtual (390 GEL/año + IVA), el trámite remoto por poder (+600 GEL), la contabilidad mensual ni el asesoramiento fiscal. Pide la oferta por escrito con el IVA desglosado.")

    d.add_heading("4. Trámites en orden y plazos", level=1)
    for day, step, who, how in TIMELINE:
        d.add_paragraph(f"Día {day} · {step} · {who} · {how}", style="List Number")

    d.add_heading("5. Documentos, apostillas y traducciones", level=1)
    doc_bullets(d, [
        "Pasaporte en vigor (original en ventanilla).",
        "Dirección legal: consentimiento del propietario (modelo en la carpeta) o contrato de domicilio legal virtual. No hace falta consentimiento si la dirección es la de tu documento de identidad.",
        "Número de teléfono georgiano y correo electrónico.",
        "Por representante: poder notarial firmado en España, con apostilla de La Haya y traducción al georgiano. La NAPR exige documento notarial o que acredite la representación; el formato exacto (traducción y legalización de la traducción) confírmalo con quien lo presente.",
        "Para el banco: pasaporte, extracto del registro (en inglés si es posible), contratos o facturas de clientes.",
        "Para España: certificado de residencia fiscal georgiano cuando cumplas los 183 días; pregunta a tu asesor si lo necesitas apostillado y traducido.",
    ])

    d.add_heading("6. Banca", level=1)
    doc_table(d, ["Banco", "Coste publicado", "Notas"], [
        ["TBC Bank", "50 GEL por estudiar la solicitud de no residente (no reembolsable)", "Página de tasa de no residentes en tbcbank.ge"],
        ["Bank of Georgia", "Tasa de estudio: no publica el importe", "Solicitud en línea para no residentes (kyc.bog.ge); no se devuelve si rechazan"],
        ["Wise (cuenta personal)", "Ver wise.com/es/pricing", "Respaldo para cobrar EUR/USD; comprueba que admite tu país de residencia"],
    ])
    d.add_paragraph("Truco: describe el negocio con clientes, contratos y volumen mensual. Las descripciones vagas («consultoría», «varios») retrasan la apertura y además chocan con el estatus.")

    d.add_heading("7. Obligaciones", level=1)
    doc_bullets(d, [
        "Cada mes: declaración de pequeño negocio y pago antes del día 15 del mes siguiente, en rs.ge. Presenta también los meses sin ingresos (proveedores locales informan de multas desde 2026; no confirmado en fuente oficial).",
        "Cada cobro: conviértelo a GEL con el tipo oficial del Banco Nacional de Georgia de su fecha.",
        "Cada mes: acumulado del año frente a 500.000 GEL (pestaña Ingresos).",
        "IVA: vigila los 100.000 GEL de operaciones sujetas en 12 meses; los servicios a empresas de fuera se localizan, en general, donde está el cliente (art. 162¹): confírmalo.",
        "Al cumplir 183 días: certificado de residencia fiscal.",
        "Cada año: renovación del domicilio legal y revisión con tu contable.",
    ])

    d.add_heading("8. Residencia fiscal en Georgia", level=1)
    d.add_paragraph("Art. 34: residente si estás 183 días o más en cualquier periodo continuo de 12 meses que termine en el año fiscal; cualquier parte de un día cuenta como un día. Existe una vía para personas de alto patrimonio (art. 34.6) regulada por orden del Ministerio de Finanzas: sus requisitos no los hemos podido comprobar en fuente oficial, así que confírmalos antes de contar con ella.")

    d.add_heading("9. España", level=1)
    doc_bullets(d, [
        "Residencia (Ley del IRPF, art. 9): más de 183 días en el año, núcleo principal o base de actividades o intereses económicos en España, o presunción por cónyuge no separado e hijos menores residentes.",
        "Convenio España–Georgia: art. 4 para desempatar si los dos países te consideran residente.",
        "El año de la salida: tu asesor te dirá si eres residente ese año completo y qué declarar (IRPF, modelo 720 si mantienes bienes en el extranjero por encima de 50.000 € por bloque siendo residente).",
        "Baja: domicilio fiscal, Seguridad Social (si eras autónomo en España) y comunicación a tus clientes españoles.",
    ])

    d.add_heading("10. Pros y contras", level=1)
    doc_table(d, ["Pros", "Contras"], [
        ["1 % sobre los ingresos con estatus de pequeño negocio", "Solo si vives en Georgia y dejas de ser residente en España"],
        ["Registro en un día por 26 GEL", "Lista de actividades excluidas (consultoría…)"],
        ["Una declaración mensual sencilla", "Declaración cada mes, también a cero"],
        ["Convenio con España y fuera de la lista de no cooperativas", "Bancos selectivos con no residentes; tasas de estudio no reembolsables"],
        ["Sin capital mínimo ni sociedad", "Sin NIF-IVA europeo; menos credibilidad con algunos clientes"],
    ])

    d.add_heading("11. Preguntas para el proveedor", level=1)
    doc_bullets(d, [
        "¿El precio incluye la tasa del registro, el alta en rs.ge y el estatus? ¿Con qué IVA?",
        "¿Qué fecha de efecto tendrá mi estatus tras los cambios de 2026?",
        "¿Mi actividad descrita así encaja en el estatus? ¿Qué código de actividad usaréis?",
        "Si voy por poder: ¿qué formato de poder, apostilla y traducción aceptáis?",
        "¿Qué pasa si un mes no facturo? ¿Presentáis la declaración a cero?",
    ], style="List Number")

    d.add_heading("12. Preguntas para tu asesor en España", level=1)
    doc_bullets(d, [
        "¿Dejo de ser residente fiscal en España en 2027 con mi calendario de días y mi situación familiar?",
        "¿Qué pruebas guardo (contrato de alquiler, certificado georgiano, billetes)?",
        "¿Qué declaro en España el año de la salida y qué ya no?",
        "¿Cómo aplico el convenio España–Georgia si los dos países me consideran residente?",
        "¿Qué hago con mi alta de autónomo y con los clientes españoles?",
        "¿Qué pasa si vuelvo a España antes de lo previsto?",
    ], style="List Number")

    d.add_heading("13. Fuentes", level=1)
    for a, dd, u in SOURCES:
        d.add_paragraph(f"{a} · {dd}: {u}", style="List Bullet")
    d.save(OUT / "guia-senior-georgia.docx")


# ══════════════════════════════════════════════════════════
#  3. Documentos modelo
# ══════════════════════════════════════════════════════════
MODEL_NOTE = "MODELO GENÉRICO para adaptar. No es un documento oficial ni asesoramiento legal: revísalo con un profesional en Georgia antes de firmar y confirma el formato que acepta el Public Service Hall."

CONSENT = f"""# CONSENT OF THE OWNER OF REAL ESTATE / თანხმობა (traducir al georgiano)
> {MODEL_NOTE}

I, [owner full name], personal number [ ], owner of the real estate located at [full address, Tbilisi, Georgia], cadastral code [ ],
hereby give my consent to register this address as the legal address of the Individual Entrepreneur [your full name], passport [number].

Period of consent: from [date] to [date].
This consent does not create a lease, a right of residence or any other right over the property.

Owner signature: ____________________   Date: ____________
Contact phone of the owner: [ ]
"""

POA = f"""# PODER ESPECIAL PARA REGISTRO DE INDIVIDUAL ENTREPRENEUR EN GEORGIA
> {MODEL_NOTE} Se otorga ante notario en España, se apostilla (Convenio de La Haya) y se traduce al georgiano.

Yo, [nombre completo], con pasaporte n.º [ ] y domicilio en [ ], otorgo poder especial a favor de [nombre del representante o empresa], con [documento], para que en mi nombre:
1. Solicite mi registro como Individual Entrepreneur ante la National Agency of Public Registry (Public Service Hall) de Georgia, con la actividad «[desarrollo de aplicaciones móviles por encargo]» y el domicilio legal [ ].
2. Solicite y recoja extractos del registro, en georgiano y en inglés.
3. Me dé de alta en el portal del Revenue Service (rs.ge) y solicite el estatus de pequeño negocio.
4. Firme los formularios y pague las tasas necesarias para lo anterior.
Este poder no autoriza a abrir cuentas bancarias, contraer deudas ni disponer de bienes. Vigencia: [6 meses].

Firma: ____________________   Lugar y fecha: ____________
"""

BANK = f"""# Business description for the bank (Individual Entrepreneur)
> {MODEL_NOTE}

Applicant: [full name] · Individual Entrepreneur ID [ ] · registered on [date] in Tbilisi
Small business status: [granted on / requested on]
1. Activity: [mobile application development to order] for [companies in Germany, the Netherlands and the US].
2. Clients: B2B, service agreements (copies attached). No consumers, no client funds held.
3. Incoming payments: [EUR and USD] bank transfers; expected [14,000] GEL per month.
4. Outgoing payments: software, taxes, rent, personal withdrawals.
5. Tax residency: Georgia from [date] (days log available).
Attached: passport, registry extract (English), small business certificate, contracts or invoices.
"""

ACTIVITY = """# Descripción de la actividad (para el registro, rs.ge y facturas)

> Escribe una descripción precisa y veraz y úsala igual en los tres sitios. Revísala con el prompt de actividad.

| Mal (riesgo) | Bien (si es verdad) |
|---|---|
| Consultoría tecnológica | Desarrollo de aplicaciones móviles por encargo |
| Asesoría digital | Diseño y desarrollo de sitios web |
| Servicios profesionales varios | Edición de vídeo para empresas |
| Consultoría de marketing | Producción de contenidos y gestión de campañas publicitarias (confírmalo) |

Lista de excluidas (Resolución n.º 415 de 2010, anexo 4, texto original): consultoría (incluida la fiscal), actividades con
licencia o permiso, cambio de divisa, actividad médica, arquitectónica, jurídica/notarial, auditoría, juego, cesión de
personal, bienes con impuestos especiales. Confirma la versión vigente en matsne.gov.ge.
"""

DAYS = """# Registro de días en Georgia

> Cualquier parte de un día cuenta (Código Tributario, art. 34). Copia también la pestaña Días de la hoja.

| Entrada | Salida | Días | Prueba guardada |
|---|---|---|---|
| 01/02/2027 | 20/04/2027 | 79 | Tarjeta de embarque + sello |
| 02/05/2027 | 03/08/2027 | 94 | Sello + contrato de alquiler |
| | | | |

Total en los 12 meses: 173 (ejemplo ficticio; faltan 10 días al corte del 03/08/2027).
"""

CHECK = """# Checklist de documentación · IE en Georgia

## Antes de viajar
- [ ] Diagnóstico de residencia: días en España, familia, vivienda (pestaña Diagnóstico)
- [ ] Actividad revisada frente a las excluidas
- [ ] Reunión con tu asesor fiscal en España
- [ ] Pasaporte con más de 6 meses de validez
- [ ] Si vas por poder: poder notarial · apostilla de La Haya · traducción al georgiano (confirma el formato)

## En Tiflis
- [ ] Número de teléfono georgiano
- [ ] Consentimiento del propietario firmado o domicilio legal virtual
- [ ] Registro de IE (26 GEL, 1 día hábil) y extracto en inglés
- [ ] Acceso a rs.ge con SMS
- [ ] Estatus de pequeño negocio: certificado y fecha de efecto
- [ ] Cuenta bancaria de IE

## Cada mes
- [ ] Cobros con tipo oficial del BNG
- [ ] Declaración y pago antes del día 15 (también a cero)
- [ ] Acumulado frente a 500.000 GEL e IVA frente a 100.000 GEL en 12 meses

## Residencia
- [ ] Pestaña Días al día con pruebas
- [ ] Certificado de residencia fiscal al cumplir 183 días
- [ ] Pregunta a tu asesor si lo necesitas apostillado y con traducción jurada para España
"""


def build_zip():
    files = {}
    for name, md in [("consentimiento-propietario.docx", CONSENT), ("poder-notarial-registro.docx", POA), ("carta-banco-georgia.docx", BANK)]:
        tmp = OUT / ("_" + name)
        md_to_docx(tmp, md)
        files[name] = tmp.read_bytes()
        tmp.unlink()
    files["descripcion-actividad.md"] = ACTIVITY.encode("utf-8")
    files["registro-dias.md"] = DAYS.encode("utf-8")
    files["checklist-documentacion.md"] = CHECK.encode("utf-8")
    files["LEEME.md"] = ("# Documentos modelo · IE en Georgia\n\n" + MODEL_NOTE + "\n\nCaso ficticio: Noa Vidal. Comprobado el " + VERIFIED + ".\n").encode("utf-8")
    with zipfile.ZipFile(OUT / "documentos-modelo-georgia.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files.items():
            z.writestr("documentos-modelo-georgia/" + name, data)


# ══════════════════════════════════════════════════════════
#  4. Calendario
# ══════════════════════════════════════════════════════════
def build_calendar():
    ev = cal_events()
    ics_write(OUT / "calendario-georgia-2027.ics", [(e[0], e[1], f"{e[2]} · {e[3]} · {e[4]} · Fuente: {e[5]} · Caso ficticio; confírmalo con tu contable.", None) for e in ev], "georgia-ie")
    with open(OUT / "calendario-georgia-2027.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["fecha", "obligacion", "organismo", "tramite", "como", "fuente"])
        for e in ev:
            w.writerow([f"{e[0][:4]}-{e[0][4:6]}-{e[0][6:]}", e[1], e[2], e[3], e[4], e[5]])


# ══════════════════════════════════════════════════════════
#  5. Prompts
# ══════════════════════════════════════════════════════════
def build_prompts():
    src = (ROOT / "src/lib/challenges/videos/georgia-ie.ts").read_text(encoding="utf-8")

    def grab(name):
        a = src.index(f"export const {name} = `") + len(f"export const {name} = `")
        return src[a: src.index("`;", a)]

    devil = (
        "Quiero mudarme a Georgia y tributar como Individual Entrepreneur al 1 %. Mi situación: [días previstos en España,\n"
        "familia, vivienda, actividad, clientes, facturación]. Haz de abogado del diablo: los 5 motivos más fuertes por los que\n"
        "podría salir mal (residencia fiscal en España, actividad excluida, banca, umbral, credibilidad con clientes), ordenados\n"
        "por riesgo, con la fuente oficial de cada uno (boe.es, matsne.gov.ge, rs.ge). Termina con lo que debo preguntar a mi asesor."
    )
    md = f"""# Prompts · Georgia, Individual Entrepreneur al 1 %

> Úsalos con tu asistente de IA para revisar y preparar preguntas. **No sustituyen a un asesor ni a un contable.**
> No pegues datos que no quieras compartir (pasaporte, número personal). Comprobado el {VERIFIED}.

## 1. ¿Mi actividad está admitida?

```
{grab("PROMPT_ACTIVITY")}
```

## 2. Preparar la declaración mensual

```
{grab("PROMPT_MONTHLY")}
```

## 3. Preguntas para tu asesor en España

```
{grab("PROMPT_ADVISER")}
```

## 4. Abogado del diablo

```
{devil}
```
"""
    (OUT / "prompts-georgia.md").write_text(md, encoding="utf-8")


if __name__ == "__main__":
    build_xlsx()
    build_guide()
    build_zip()
    build_calendar()
    build_prompts()
    for p in sorted(OUT.iterdir()):
        print(f"{p.name:34s} {p.stat().st_size:>8,d} B")
