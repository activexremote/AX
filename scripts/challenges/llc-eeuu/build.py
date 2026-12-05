#!/usr/bin/env python3
"""
Challenge 71 · LLC en EE. UU. para no residentes (PRO, línea GLOBAL)

Genera los descargables en private/challenges/llc-eeuu/:

  costes-plazos-llc.xlsx      Diagnóstico, costes año 1 / siguientes, proveedores, cronograma,
                              matriz ponderada, escenarios, movimientos para el 5472 y fuentes
  guia-senior-llc.docx        Guía senior: requisitos, pasos, banca, obligaciones, riesgos, preguntas
  documentos-modelo-llc.zip   Operating Agreement, acta del miembro, guía del SS-4, carta al banco,
                              registro de movimientos y checklist de documentación
  calendario-llc-2027.ics     Obligaciones 2027 con aviso
  calendario-llc-2027.csv     Las mismas fechas con organismo y fuente
  prompts-llc.md              Prompts de revisión y de preparación del asesor

Ejecuta:  python3 scripts/challenges/llc-eeuu/build.py

El caso (Álex Navarro, Norte Pixel LLC) es INVENTADO. Cifras comprobadas en fuentes oficiales y en
las páginas de precios de cada proveedor el 4 dic. 2026; cambian. No es asesoramiento legal ni fiscal.
"""
from __future__ import annotations

import csv
import io
import zipfile
from datetime import date, timedelta
from pathlib import Path

from docx import Document
from docx.shared import Cm, Pt
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "llc-eeuu"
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
#  Datos del caso (coinciden con src/lib/challenges/videos/llc-eeuu.ts)
# ══════════════════════════════════════════════════════════
VERIFIED = "4 dic. 2026"
LLC = "Norte Pixel LLC"
AVISO = (
    "Caso ficticio (Álex Navarro, Norte Pixel LLC). Información general comprobada el " + VERIFIED +
    " en fuentes oficiales y páginas de precios de los proveedores; cambia. No es asesoramiento legal ni fiscal: "
    "confírmalo con un asesor fiscal colegiado en España y un preparador en EE. UU."
)

DIAG = [
    ("Dónde vivo y dónde soy residente fiscal", "España (Valencia)"),
    ("Dónde hago el trabajo", "Valencia, en remoto"),
    ("Clientes por país y moneda (%)", "70 % EE. UU. (USD) · 30 % UE (EUR)"),
    ("Facturación prevista del año 1 (USD)", 84000),
    ("Por qué quiero una LLC", "Cobrar por ACH y Stripe US; contratos con entidad de EE. UU."),
    ("¿Alguna razón es «pagar menos impuestos»? (Sí/No)", "No"),
    ("¿Productos digitales o solo servicios?", "Solo servicios"),
    ("Presencia física en EE. UU. (oficina, empleados, inventario, viajes de trabajo)", "Ninguna"),
    ("Presupuesto anual máximo para mantener la LLC (USD)", 1500),
]

# Partida, tipo, año 1, años siguientes, fuente
COSTS = [
    ("Firstbase Start (constitución + EIN acelerado)", 99, 0, "https://www.firstbase.io/pricing (99 USD, antes 399)"),
    ("Tasa de constitución de Wyoming (Articles of Organization)", 100, 0, "https://sos.wyo.gov/business/docs/businessfees.pdf"),
    ("Agente registrado (Firstbase)", 299, 299, "https://www.firstbase.io/pricing (299 USD/año por estado)"),
    ("Form 5472 + 1120 pro forma (Firstbase, LLC unipersonal de no residente)", 899, 899, "https://www.firstbase.io/pricing (899 USD/año)"),
    ("Informe anual de Wyoming (mínimo 60 USD o 0,0002 × activos en WY)", 0, 60, "https://sos.wyo.gov/business/docs/businessfees.pdf"),
    ("Mercury (plan base)", 0, 0, "https://mercury.com/pricing (0 USD/mes)"),
]

PROVIDERS = [
    ("Firstbase · Start + agente + declaración", "WY o DE", 99, 299, 899, "Alta 99 USD + tasa del estado; agente 299/año; 5472+1120 899/año", "https://www.firstbase.io/pricing"),
    ("doola · Tax and Compliance (precio de lista)", "Cualquiera", 1999, 0, 0, "1.999 USD/año con agente, informe anual y declaraciones IRS (confirma el 5472 por escrito)", "https://www.doola.com/pricing/"),
    ("Stripe Atlas · Delaware", "Solo DE", 500, 100, 0, "500 USD incl. tasa estatal, EIN y 1.er año de agente; 100 USD/año después; 5472 no incluido", "https://stripe.com/atlas"),
]

TIMELINE = [
    (0, "Diagnóstico y llamada con tu asesor en España", "Tú + asesor", "Hoja Diagnóstico; decide si sigues"),
    (1, "Buscar nombre en el registro de Wyoming", "Tú", "wyobiz.wyo.gov → Search"),
    (1, "Pedido en Firstbase (LLC, Wyoming, agente, miembro, pasaporte)", "Tú", "onboarding.firstbase.io/start"),
    (2, "Presentación de los Articles of Organization", "Firstbase", "Plazo de aprobación según la cola del estado: confírmalo"),
    (4, "Articles aprobados: guardar PDF sellado", "Estado de Wyoming", "Carpeta LLC/01-constitución"),
    (4, "Firmar el Operating Agreement (modelo revisado)", "Tú", "Mismo nombre que el certificado"),
    (5, "SS-4 enviado (Foreign en 7b)", "Firstbase o tú", "Fax 304-707-9471 desde fuera de EE. UU. o teléfono 267-941-1099"),
    (9, "EIN recibido (fax: en general 4 días hábiles)", "IRS", "Carpeta LLC/02-EIN"),
    (10, "Solicitud de cuenta en Mercury", "Tú", "Articles + EIN + Operating Agreement + pasaporte"),
    (14, "Cuenta aprobada (plazo variable: confírmalo)", "Mercury", "Plan B: Wise Business"),
    (15, "W-9 de la LLC a clientes y primera factura con datos ACH", "Tú", "Datos de cuenta en la factura"),
    (15, "Abrir pestaña Movimientos y anotar aportaciones/retiradas", "Tú", "Base del 5472"),
    (16, "Importar calendario de obligaciones", "Tú", "calendario-llc-2027.ics"),
]

OPTIONS = ["LLC Wyoming", "LLC New Mexico", "LLC Delaware", "Autónomo + Wise"]
CRITERIA = [
    ("Coste total", 20),
    ("Carga de cumplimiento (EE. UU. + España)", 20),
    ("Cobro en USD y pasarelas de EE. UU.", 15),
    ("Credibilidad con clientes de EE. UU.", 15),
    ("Privacidad del titular", 10),
    ("Protección y ley de LLC del estado", 20),
]
SCORES = [
    [3, 4, 2, 5],
    [3, 4, 3, 5],
    [5, 5, 5, 3],
    [4, 3, 5, 2],
    [4, 5, 4, 2],
    [5, 3, 4, 3],
]
WHY = [
    "DE: 400 USD/año de impuesto; NM: tasa baja (verificar); autónomo: sin estructura extra",
    "LLC: 5472 + informe estatal + IRPF; NM sin informe anual hasta ahora (verificar)",
    "Con LLC: Mercury/Stripe US nativos; autónomo: datos USD de Wise",
    "Delaware es lo más conocido; autónomo extranjero, lo menos",
    "Valoración del caso (verificar en el registro de cada estado)",
    "Valoración del caso; consulta a un abogado de EE. UU. si es tu criterio clave",
]
SCENARIOS = {
    "Base (pesos de Álex)": [20, 20, 15, 15, 10, 20],
    "Solo coste": [35, 25, 15, 10, 5, 10],
    "Clientes de EE. UU. exigentes": [10, 10, 25, 25, 10, 20],
}

MOVES = [
    ("07/12/2026", "Aportación", "Pago de la constitución y del agente con la tarjeta personal", 498),
    ("10/12/2026", "Aportación", "Software de diseño pagado por el propietario", 60),
    ("15/01/2027", "Ingreso de cliente", "Cliente ficticio A (no es operación con el propietario)", 7000),
    ("31/01/2027", "Distribución", "Transferencia a la cuenta personal de Álex", 4500),
]

SOURCES = [
    ("EE. UU.", "Wyoming: tasas de LLC (Articles 100 USD; informe anual 60 USD o 0,0002 × activos)", "https://sos.wyo.gov/business/docs/businessfees.pdf"),
    ("EE. UU.", "Wyoming: FAQ del informe anual (mes de aniversario)", "https://sos.wyo.gov/faqs.aspx?root=BUS"),
    ("EE. UU.", "Delaware: Certificate of Formation 110 USD", "https://corpfiles.delaware.gov/LLC_Forms/LLC%20Formation.pdf"),
    ("EE. UU.", "Delaware: impuesto anual de LLC 400 USD, 1 de junio, recargo 200 USD + 1,5 %/mes", "https://corp.delaware.gov/alt-entitytaxinstructions/"),
    ("EE. UU.", "New Mexico: Secretary of State (tasa y obligación de informe: confírmalo)", "https://www.sos.nm.gov/business-services/"),
    ("EE. UU.", "IRS: instrucciones del SS-4 (Foreign en 7b, fax, teléfono internacional, correo)", "https://www.irs.gov/instructions/iss4"),
    ("EE. UU.", "IRS: ITIN (Form W-7)", "https://www.irs.gov/individuals/individual-taxpayer-identification-number"),
    ("EE. UU.", "IRS: instrucciones del Form 5472 (no e-file, fax 855-887-7737, multa 25.000 USD)", "https://www.irs.gov/instructions/i5472"),
    ("EE. UU.", "IRS: Effectively Connected Income", "https://www.irs.gov/individuals/international-taxpayers/effectively-connected-income-eci"),
    ("EE. UU.", "IRS: origen de la renta de no residentes (servicios: donde se prestan)", "https://www.irs.gov/individuals/international-taxpayers/nonresident-aliens-source-of-income"),
    ("EE. UU.", "FinCEN: BOI (regla final de 11 ago. 2026; sociedades de EE. UU. exentas)", "https://www.fincen.gov/boi"),
    ("España", "Resolución DGT 6 feb. 2020: entidades en atribución de rentas constituidas en el extranjero", "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2020-2108"),
    ("España", "Orden HFP/115/2023: jurisdicciones no cooperativas (EE. UU. no está; algunos territorios sí)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("España", "Modelo 720: bienes y derechos en el extranjero (umbral 50.000 € por bloque)", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/GI34.shtml"),
    ("España", "Convenios de doble imposición (España–EE. UU.)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI_Alfa.aspx"),
    ("Proveedor", "Firstbase: precios (Start 99 USD, agente 299 USD/año, declaración 899 USD/año)", "https://www.firstbase.io/pricing"),
    ("Proveedor", "doola: precios (Starter 297, Tax and Compliance 1.999 USD/año, lista)", "https://www.doola.com/pricing/"),
    ("Proveedor", "Stripe Atlas: 500 USD; agente 100 USD/año desde el 2.º año", "https://stripe.com/atlas"),
    ("Proveedor", "Mercury: precios (plan base 0 USD/mes)", "https://mercury.com/pricing"),
    ("Proveedor", "Wise Business EE. UU.: datos de cuenta 31 USD", "https://wise.com/us/pricing/business"),
]

# 2027: fecha, evento, organismo, formulario/acción, cómo, fuente
CAL = [
    ("20270331", "Modelo 720 (si las cuentas en el extranjero superan 50.000 €)", "AEAT", "Modelo 720", "Sede electrónica de la AEAT", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/GI34.shtml"),
    ("20270401", "Preparar 5472 + 1120: enviar movimientos al preparador", "Tú", "Pestaña Movimientos", "Correo al preparador", "https://www.irs.gov/instructions/i5472"),
    ("20270415", "Form 5472 + 1120 pro forma (o Form 7004 de prórroga antes de hoy)", "IRS", "5472 + 1120 / 7004", "Fax 855-887-7737 o correo a Ogden (no e-file)", "https://www.irs.gov/instructions/i5472"),
    ("20270601", "Campaña de la renta en curso: declarar la renta atribuida de la LLC (fechas: confírmalas con tu asesor)", "AEAT", "Modelo 100", "Renta Web", "https://sede.agenciatributaria.gob.es/"),
    ("20270901", "Revisar el estado del BOI en FinCEN", "FinCEN", "BOI", "fincen.gov/boi", "https://www.fincen.gov/boi"),
    ("20271015", "Form 5472 + 1120 si pediste prórroga con el 7004", "IRS", "5472 + 1120", "Fax o correo", "https://www.irs.gov/instructions/i5472"),
    ("20271101", "Renovar el agente registrado (un mes antes)", "Firstbase", "Agente registrado", "Panel de Firstbase", "https://www.firstbase.io/pricing"),
    ("20271201", "Informe anual de Wyoming (mes de aniversario; cambia la fecha a la tuya)", "Wyoming SOS", "Annual Report", "wyobiz.wyo.gov", "https://sos.wyo.gov/faqs.aspx?root=BUS"),
    ("20271215", "Revisión anual con tu asesor en España y cierre de Movimientos", "Tú + asesor", "Reunión", "Videollamada", "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2020-2108"),
]


# ══════════════════════════════════════════════════════════
#  1. Hoja de costes y plazos
# ══════════════════════════════════════════════════════════
def build_xlsx():
    wb = Workbook()
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "LLC en EE. UU. para no residentes · costes, plazos y matriz", AVISO)
    lines = [
        "Celdas amarillas = las tuyas. Celdas lilas = fórmulas (no las toques).",
        "1. Diagnóstico: responde las 9 preguntas. B15 te dice si seguir.",
        "2. Costes: año 1 y años siguientes por partida, con su fuente. Añade el presupuesto de tu asesor en España.",
        "3. Proveedores: compara Firstbase, doola y Stripe Atlas con precio publicado.",
        "4. Cronograma: día a día desde el diagnóstico hasta la primera factura.",
        "5. Matriz: reparte 100 puntos de peso y puntúa de 1 a 5 cuatro opciones (incluida no abrir la LLC).",
        "6. Escenarios: prueba otros pesos y mira si cambia el ganador.",
        "7. Movimientos: anota cada aportación o retirada entre tu cuenta y la de la LLC (base del Form 5472).",
        "8. Fuentes: abre cada URL, comprueba el dato y escribe la fecha.",
        "Abrir en Google Sheets: Drive → Nuevo → Subir archivo → Abrir con Google Sheets.",
    ]
    for i, l in enumerate(lines):
        ws.cell(row=4 + i, column=1, value=l).font = F_N
    widths(ws, [120])

    # Diagnóstico
    ws = wb.create_sheet("Diagnóstico")
    title(ws, "Diagnóstico: ¿te sirve una LLC?", "Caso ficticio de ejemplo: sustituye las respuestas por las tuyas.")
    header(ws, 3, ["Pregunta", "Tu respuesta"])
    for i, (q, a) in enumerate(DIAG):
        put(ws, 4 + i, 1, q)
        put(ws, 4 + i, 2, a, fill=FILL_IN, fmt='#,##0' if isinstance(a, int) else None)
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add("B9")
    put(ws, 14, 1, "Coste anual estimado de la LLC (años siguientes, USD)", bold=True)
    put(ws, 14, 2, "=Costes!C11", fill=FILL_CALC, fmt='#,##0 "USD"')
    put(ws, 15, 1, "Veredicto", bold=True)
    put(ws, 15, 2, '=IF(AND(ISNUMBER(SEARCH("España",B4)),LEFT(B9,2)="Sí"),"No abras la LLC por esto: vives en España y la renta tributa aquí","Seguir: motivos operativos, no fiscales")', fill=FILL_CALC, bold=True)
    put(ws, 16, 1, "Presencia física en EE. UU.", bold=True)
    put(ws, 16, 2, '=IF(OR(B11="Ninguna",B11="No"),"Sin presencia: servicios prestados desde fuera","Revisa renta conectada (ECI) con un preparador")', fill=FILL_CALC)
    put(ws, 17, 1, "¿Cabe en tu presupuesto?", bold=True)
    put(ws, 17, 2, '=IF(B14<=B12,"Sí","No: el mantenimiento supera tu presupuesto")', fill=FILL_CALC)
    widths(ws, [70, 75])

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Coste del camino del caso: Firstbase + Wyoming (USD)", "Precios publicados el " + VERIFIED + ". Sustituye por tus presupuestos.")
    header(ws, 3, ["Partida", "Año 1", "Años siguientes", "Fuente"])
    for i, (k, y1, y2, src) in enumerate(COSTS):
        r = 4 + i
        put(ws, r, 1, k)
        put(ws, r, 2, y1, fill=FILL_IN, fmt='#,##0 "USD"')
        put(ws, r, 3, y2, fill=FILL_IN, fmt='#,##0 "USD"')
        put(ws, r, 4, src)
    r = 4 + len(COSTS)  # 10
    put(ws, r, 1, "Asesoría en España (pon tu presupuesto)")
    put(ws, r, 2, 0, fill=FILL_IN, fmt='#,##0 "USD"')
    put(ws, r, 3, 0, fill=FILL_IN, fmt='#,##0 "USD"')
    put(ws, r, 4, "Presupuesto cerrado por escrito de un asesor fiscal colegiado")
    put(ws, 11, 1, "Total", bold=True)
    put(ws, 11, 2, "=SUM(B4:B10)", fill=FILL_TOT, bold=True, fmt='#,##0 "USD"')
    put(ws, 11, 3, "=SUM(C4:C10)", fill=FILL_TOT, bold=True, fmt='#,##0 "USD"')
    put(ws, 12, 1, "Total a 3 años", bold=True)
    put(ws, 12, 2, "=B11+2*C11", fill=FILL_TOT, bold=True, fmt='#,##0 "USD"')
    put(ws, 13, 1, "Tipo de cambio USD→EUR (escribe el del día; en Sheets: =GOOGLEFINANCE(\"CURRENCY:USDEUR\"))")
    put(ws, 13, 2, 0.86, fill=FILL_IN, fmt="0.0000")
    put(ws, 14, 1, "Año 1 en EUR (aprox.)")
    put(ws, 14, 2, "=B11*B13", fill=FILL_CALC, fmt='#,##0 "€"')
    put(ws, 15, 1, "Años siguientes en EUR (aprox.)")
    put(ws, 15, 2, "=C11*B13", fill=FILL_CALC, fmt='#,##0 "€"')
    ws["A17"] = "El tipo de cambio de B13 es un valor de ejemplo: cámbialo por el del día."
    ws["A17"].font = F_S
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Coste por partida (año 1 / siguientes)"
    ch.add_data(Reference(ws, min_col=2, max_col=3, min_row=3, max_row=10), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=1, min_row=4, max_row=10))
    ch.height, ch.width = 8, 16
    ws.add_chart(ch, "F3")
    widths(ws, [62, 14, 16, 60])

    # Proveedores
    ws = wb.create_sheet("Proveedores")
    title(ws, "Proveedores con precio publicado (USD)", "Precios de lista del " + VERIFIED + "; las tasas del estado van aparte salvo en Stripe Atlas.")
    header(ws, 3, ["Proveedor", "Estados", "Alta / paquete", "Agente/año", "5472/año", "Tasa estatal año 1", "Año 1", "Años siguientes", "Qué incluye", "Fuente"])
    state_fee = [100, 100, 0]
    annual_state = [60, 60, 400]
    for i, (name, st, alta, ag, tax, inc, src) in enumerate(PROVIDERS):
        r = 4 + i
        put(ws, r, 1, name, bold=True)
        put(ws, r, 2, st)
        put(ws, r, 3, alta, fill=FILL_IN, fmt="#,##0")
        put(ws, r, 4, ag, fill=FILL_IN, fmt="#,##0")
        put(ws, r, 5, tax, fill=FILL_IN, fmt="#,##0")
        put(ws, r, 6, state_fee[i], fill=FILL_IN, fmt="#,##0")
        put(ws, r, 7, f"=C{r}+F{r}+E{r}" + ("" if i == 2 else f"+D{r}"), fill=FILL_CALC, fmt="#,##0")
        if i == 1:
            put(ws, r, 8, f"=C{r}+{annual_state[i]}", fill=FILL_CALC, fmt="#,##0")
        else:
            put(ws, r, 8, f"=D{r}+E{r}+{annual_state[i]}", fill=FILL_CALC, fmt="#,##0")
        put(ws, r, 9, inc)
        put(ws, r, 10, src)
    ws["A8"] = "Stripe Atlas no incluye el 5472: añade el presupuesto de un preparador en E6. Delaware: 400 USD/año de impuesto desde el año siguiente."
    ws["A8"].font = F_S
    ws["A9"] = "Más barato el año 1:"
    ws["A9"].font = F_B
    ws["B9"] = "=INDEX(A4:A6,MATCH(MIN(G4:G6),G4:G6,0))"
    ws["B9"].fill = FILL_CALC
    widths(ws, [44, 12, 14, 12, 12, 16, 12, 16, 60, 40])

    # Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día (caso: empieza el 4 dic. 2026)", "Los plazos del estado, del IRS y del banco varían: los días son orientativos.")
    put(ws, 2, 5, "Fecha de inicio", bold=True)
    put(ws, 2, 6, date(2026, 12, 4), fill=FILL_IN, fmt="dd/mm/yyyy")
    header(ws, 3, ["Día", "Paso", "Quién", "Cómo / dónde", "Fecha", "Hecho (Sí/No)"])
    dvh = DataValidation(type="list", formula1='"Sí,No"')
    ws.add_data_validation(dvh)
    for i, (d, step, who, how) in enumerate(TIMELINE):
        r = 4 + i
        put(ws, r, 1, d, fmt="0")
        put(ws, r, 2, step)
        put(ws, r, 3, who)
        put(ws, r, 4, how)
        put(ws, r, 5, f"=WORKDAY($F$2,A{r})", fill=FILL_CALC, fmt="dd/mm/yyyy")
        put(ws, r, 6, "No", fill=FILL_IN)
        dvh.add(f"F{r}")
    last = 3 + len(TIMELINE)
    put(ws, last + 2, 2, "Avance", bold=True)
    put(ws, last + 2, 6, f'=COUNTIF(F4:F{last},"Sí")/COUNTA(F4:F{last})', fill=FILL_CALC, fmt="0%")
    ws.conditional_formatting.add(f"F4:F{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=FILL_TOT))
    widths(ws, [6, 60, 18, 56, 13, 14])

    # Matriz
    ws = wb.create_sheet("Matriz")
    title(ws, "Matriz ponderada: estado (o no abrirla)", "Notas 1–5 del caso ficticio; pesos en B4:B9 (suman 100).")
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
    put(ws, 11, 1, "(fila reservada)")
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
    put(ws, 16, 1, "Lectura", bold=True)
    put(ws, 16, 3, '=IF(C15<0.2,"Ajustada: revisa escenarios y pregunta","Ventaja clara")', fill=FILL_CALC)
    widths(ws, [44, 8, 14, 16, 14, 16, 70])

    # Escenarios
    ws = wb.create_sheet("Escenarios")
    title(ws, "Escenarios de pesos", "Cada columna de pesos suma 100. Las notas salen de Matriz.")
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
    put(ws, 20, 1, "Escenarios que gana el ganador base", bold=True)
    put(ws, 20, 2, "=COUNTIF(B18:D18,B18)", fill=FILL_CALC)
    widths(ws, [44, 22, 16, 28])

    # Movimientos
    ws = wb.create_sheet("Movimientos")
    title(ws, "Movimientos con el propietario (base del Form 5472)", "Anota cada aportación, gasto pagado por ti o retirada. Ejemplo ficticio.")
    header(ws, 3, ["Fecha", "Tipo", "Concepto", "Importe (USD)", "¿Operación con el propietario?"])
    dvt = DataValidation(type="list", formula1='"Aportación,Distribución,Préstamo,Gasto pagado por el propietario,Ingreso de cliente"')
    ws.add_data_validation(dvt)
    for i, (f, tp, cpt, imp) in enumerate(MOVES):
        r = 4 + i
        put(ws, r, 1, f)
        put(ws, r, 2, tp, fill=FILL_IN)
        dvt.add(f"B{r}")
        put(ws, r, 3, cpt, fill=FILL_IN)
        put(ws, r, 4, imp, fill=FILL_IN, fmt="#,##0")
        put(ws, r, 5, f'=IF(B{r}="Ingreso de cliente","No","Sí: va al 5472")', fill=FILL_CALC)
    for r in range(8, 30):
        dvt.add(f"B{r}")
        for c in range(1, 5):
            ws.cell(row=r, column=c).fill = FILL_IN
        ws.cell(row=r, column=5, value=f'=IF(B{r}="","",IF(B{r}="Ingreso de cliente","No","Sí: va al 5472"))').fill = FILL_CALC
    put(ws, 31, 3, "Total aportaciones y gastos pagados por el propietario", bold=True)
    put(ws, 31, 4, '=SUMIF(B4:B29,"Aportación",D4:D29)+SUMIF(B4:B29,"Gasto pagado por el propietario",D4:D29)', fill=FILL_TOT, fmt="#,##0")
    put(ws, 32, 3, "Total distribuciones al propietario", bold=True)
    put(ws, 32, 4, '=SUMIF(B4:B29,"Distribución",D4:D29)', fill=FILL_TOT, fmt="#,##0")
    widths(ws, [12, 30, 60, 14, 26])

    # Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedor", "Comprobadas el " + VERIFIED + ". Vuelve a abrirlas antes de pagar o presentar.")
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
        put(ws, r, 5, "Verificado" if "confírmalo" not in d else "Pendiente", fill=FILL_IN)
        dvs.add(f"E{r}")
    widths(ws, [12, 80, 70, 14, 22])

    wb.save(OUT / "costes-plazos-llc.xlsx")


# ══════════════════════════════════════════════════════════
#  2. Guía senior
# ══════════════════════════════════════════════════════════
def build_guide():
    d = doc_new("LLC en EE. UU. para no residentes · Guía senior", "45 MIN CHALLENGE PRO · línea Global · comprobado el " + VERIFIED)
    doc_aviso(d, AVISO)

    d.add_heading("1. Lo primero: si vives en España, no es un ahorro fiscal", level=1)
    d.add_paragraph(
        "Una LLC unipersonal de EE. UU. es, por defecto, una «disregarded entity»: EE. UU. no la grava como sociedad. "
        "Para España, una entidad extranjera que no tributa por un impuesto personal en su país y cuyas rentas se atribuyen a sus "
        "miembros se trata como entidad en régimen de atribución de rentas (Resolución de la DGT de 6 de febrero de 2020, "
        "BOE-A-2020-2108). Consecuencia: si eres residente fiscal en España, la renta de la LLC se declara en tu IRPF."
    )
    doc_bullets(d, [
        "Residencia fiscal: si vives en España más de 183 días o aquí está tu centro de intereses, tributas aquí por tu renta mundial.",
        "Sede de dirección efectiva y establecimiento permanente: si diriges la LLC desde España, también se analiza desde aquí.",
        "Intercambio de información: los bancos y plataformas comunican cuentas y pagos; asume que Hacienda lo verá.",
        "Lista española de jurisdicciones no cooperativas (Orden HFP/115/2023): EE. UU. no está; Guam, Samoa Americana, Islas Marianas e Islas Vírgenes de EE. UU. sí.",
        "Cuándo SÍ tiene sentido: necesitas cobrar y contratar como empresa de EE. UU. (ACH, Stripe US, clientes que exigen entidad local) y aceptas el coste doble de cumplimiento.",
        "Cuándo NO: tu motivo es pagar menos; o facturas poco y el coste anual (más de 1.250 USD en el caso) se come la ventaja.",
    ])

    d.add_heading("2. Elegir estado", level=1)
    doc_table(d, ["Estado", "Alta", "Cada año", "Plazo", "Fuente"], [
        ["Wyoming", "100 USD", "Informe anual: 60 USD o 0,0002 × activos en WY", "Mes de aniversario", "sos.wyo.gov"],
        ["Delaware", "110 USD", "Impuesto anual LLC: 400 USD", "1 de junio; recargo 200 USD + 1,5 %/mes", "corp.delaware.gov"],
        ["New Mexico", "Tasa baja (confírmala)", "Sin informe anual hasta ahora (confírmalo: hay propuestas de cambio)", "—", "sos.nm.gov"],
    ])
    d.add_paragraph("Stripe Atlas solo constituye en Delaware (LLC o C corp) y es la vía estándar si vas a levantar capital; para una persona que factura servicios, una LLC en Wyoming o New Mexico suele bastar.")

    d.add_heading("3. Proveedor recomendado y precio cerrado", level=1)
    doc_table(d, ["Concepto", "Año 1", "Años siguientes", "Fuente"], [[k, f"{a} USD", f"{b} USD", s] for k, a, b, s in COSTS] + [["Total", "1.397 USD", "1.258 USD", "Más tu asesoría en España"]])
    d.add_paragraph("Incluye: constitución, EIN acelerado, agente registrado y la declaración 5472 + 1120. No incluye: tu asesoría en España, el banco si eliges plan de pago, ni el impuesto o informe de otros estados. Pregunta a Firstbase si el agente del primer año va incluido en el Start (su página no lo dice): en la hoja se cuenta desde el año 1 para no quedarse corto.")

    d.add_heading("4. Trámites en orden y plazos", level=1)
    for day, step, who, how in TIMELINE:
        d.add_paragraph(f"Día {day} · {step} · {who} · {how}", style="List Number")

    d.add_heading("5. Documentos", level=1)
    doc_bullets(d, [
        "Pasaporte en vigor (copia a color). No hace falta apostilla para la constitución con proveedor; si un banco o notario de EE. UU. pide una copia certificada, pregunta qué formato aceptan.",
        "Articles of Organization sellados (PDF del estado).",
        "Operating Agreement firmado (modelo en la carpeta).",
        "Carta del IRS con el EIN.",
        "Comprobante de domicilio personal (para el banco).",
        "W-9 de la LLC para tus clientes de EE. UU. (la LLC unipersonal usa el EIN; pregunta a tu preparador cómo rellenarlo siendo disregarded entity de propietario extranjero).",
    ])

    d.add_heading("6. EIN sin SSN", level=1)
    doc_bullets(d, [
        "Desde fuera de EE. UU. no puedes usar la solicitud en línea: SS-4 por fax (304-707-9471; en general 4 días hábiles), teléfono internacional (267-941-1099, lunes a viernes de 6:00 a 23:00 hora del Este) o correo (unas 4 semanas).",
        "Línea 7b: «Foreign» o N/A si no tienes ni puedes tener SSN o ITIN.",
        "Tercero autorizado (Third Party Designee): su autorización termina cuando se asigna el EIN.",
        "ITIN (W-7): solo si tienes un motivo fiscal personal en EE. UU.; no hace falta para el EIN.",
    ])

    d.add_heading("7. Banca", level=1)
    doc_table(d, ["Banco", "Coste", "Para qué", "Ojo"], [
        ["Mercury", "Plan base 0 USD/mes; FX 1 %", "Cuenta principal en USD", "Comprueba que tu país de residencia está admitido"],
        ["Wise Business", "31 USD datos de cuenta; wire entrante 6,11 USD", "Plan B y cobros multidivisa", "No es un banco de EE. UU."],
        ["Relay", "Plan gratuito disponible", "Subcuentas", "Requisitos sin SSN contradictorios: pregúntalo"],
    ])
    d.add_paragraph("Carta de presentación: describe clientes, servicios, web y volumen mensual. Las respuestas vagas («consultoría», «varios») son el primer motivo de rechazo.")

    d.add_heading("8. Obligaciones anuales", level=1)
    doc_table(d, ["Fecha 2027", "Obligación", "Cómo"], [[f"{c[0][6:]}/{c[0][4:6]}", c[1], c[4]] for c in CAL])
    d.add_paragraph("Form 5472 + 1120 pro forma: obligatorio para la LLC unipersonal de propietario extranjero aunque no tenga ingresos en EE. UU. No se puede presentar electrónicamente. Multa: 25.000 USD por formulario y otros 25.000 si continúa más de 90 días después del aviso del IRS. Prórroga con Form 7004 (con «Foreign-owned U.S. DE» arriba) hasta el 15 de octubre.")
    d.add_paragraph("BOI: desde la regla final de FinCEN (11 ago. 2026, en vigor el 14 ago.), las sociedades constituidas en EE. UU. están exentas. Revísalo cada año.")

    d.add_heading("9. Riesgos", level=1)
    doc_bullets(d, [
        "Renta conectada (ECI): los servicios prestados físicamente en EE. UU., una oficina, empleados o un agente dependiente allí pueden generar obligaciones en EE. UU.",
        "Sales tax: los servicios suelen no estar sujetos, pero los productos digitales pueden estarlo según el estado y su umbral de nexo económico. Revísalo con un preparador si vendes a consumidores.",
        "Mezclar cuentas: cada pago personal desde la cuenta de la LLC es una distribución que hay que anotar.",
        "Disolución administrativa: por no presentar el informe anual o no tener agente registrado.",
        "Doble cumplimiento: EE. UU. (5472, estado) y España (IRPF, posible 720, IVA, autónomo).",
    ])

    d.add_heading("10. Pros y contras", level=1)
    doc_table(d, ["Pros", "Contras"], [
        ["Cobro en USD por ACH y pasarelas de EE. UU.", "No reduce impuestos si vives en España"],
        ["Credibilidad con clientes y plataformas de EE. UU.", "Coste fijo anual (1.258 USD en el caso) + asesoría"],
        ["Constitución rápida y 100 % en remoto", "Multa de 25.000 USD si olvidas el 5472"],
        ["Sin impuesto federal de sociedades para la LLC disregarded", "Bancos selectivos con algunos países de residencia"],
    ])

    d.add_heading("11. Preguntas para el proveedor", level=1)
    doc_bullets(d, [
        "¿El Start incluye el agente registrado del primer año o se cobra desde el día 1?",
        "¿La declaración de 899 USD incluye el Form 5472 y el 1120 pro forma, el envío por fax y el 7004 si hace falta?",
        "¿Quién firma el SS-4 y cuándo recibo la carta del EIN?",
        "¿Presentáis el informe anual de Wyoming o lo hago yo? ¿Con qué aviso?",
        "¿Qué pasa con el precio si cambio de estado o cierro la LLC?",
    ], style="List Number")

    d.add_heading("12. Preguntas para tu asesor en España", level=1)
    doc_bullets(d, [
        "¿Mi LLC cumple los criterios de la Resolución de la DGT de 6 de febrero de 2020 para ser entidad en atribución de rentas?",
        "¿Cómo declaro la renta atribuida en el IRPF y con qué calificación (actividad económica)?",
        "¿Debo seguir de alta como autónomo? ¿Cómo afecta a la cotización?",
        "¿Qué IVA aplica a mis servicios a clientes de EE. UU. y de la UE?",
        "¿Me afecta el modelo 720 por la cuenta de la LLC?",
        "¿Qué documentación debo conservar (extractos, facturas, 5472)?",
        "¿Qué cambia si dejo de ser residente en España?",
    ], style="List Number")

    d.add_heading("13. Fuentes", level=1)
    for a, dd, u in SOURCES:
        d.add_paragraph(f"{a} · {dd}: {u}", style="List Bullet")
    d.save(OUT / "guia-senior-llc.docx")


# ══════════════════════════════════════════════════════════
#  3. Documentos modelo
# ══════════════════════════════════════════════════════════
MODEL_NOTE = "MODELO GENÉRICO para adaptar. No es un documento oficial ni asesoramiento legal: revísalo con un profesional de EE. UU. antes de firmar."

OA = f"""# OPERATING AGREEMENT OF [NOMBRE] LLC
> {MODEL_NOTE}
A [Wyoming] Limited Liability Company · Single-Member

This Operating Agreement is made effective as of [date] by [Member full name] (the "Member").
1. Formation. The Company was formed on [date] by filing Articles of Organization with the [Wyoming] Secretary of State. The name of the Company is [NOMBRE] LLC.
2. Purpose. The Company may engage in any lawful business, including [digital product design and web development services].
3. Registered Agent and Office. The Company's registered agent and office are as stated in the Articles of Organization, as amended from time to time.
4. Sole Member. The Member owns 100% of the membership interest in the Company.
5. Management. The Company is member-managed. The Member has full authority to bind the Company, open and operate bank accounts and sign contracts.
6. Capital Contributions. The Member may contribute capital as the Member decides. Contributions are recorded in the Company's books.
7. Distributions. Distributions are made at the times and in the amounts determined by the Member and are recorded in the Company's books.
8. Fiscal Year. The fiscal year of the Company ends on December 31.
9. Tax Classification. The Company is a single-member LLC treated as a disregarded entity for U.S. federal income tax purposes unless an election is made otherwise.
10. Books and Records. The Company keeps separate bank accounts and records, including transactions with the Member.
11. Limited Liability. The Member is not personally liable for the debts and obligations of the Company except as provided by law.
12. Dissolution. The Company dissolves upon the written decision of the Member or as required by law.
13. Governing Law. This Agreement is governed by the laws of the State of [Wyoming].

Member signature: ______________________  Name: [Member full name]  Date: [date]
"""

ACTA = f"""# Written Consent of the Sole Member of [NOMBRE] LLC
> {MODEL_NOTE}
Date: [date]

The undersigned, being the sole Member of [NOMBRE] LLC, a [Wyoming] limited liability company, adopts the following resolutions:
1. RESOLVED, that the Articles of Organization filed on [date] are ratified.
2. RESOLVED, that the Operating Agreement dated [date] is adopted.
3. RESOLVED, that the Member is authorized to apply for an Employer Identification Number and to appoint [provider] as Third Party Designee on Form SS-4.
4. RESOLVED, that the Member is authorized to open business accounts with [bank] and to sign all related documents.
5. RESOLVED, that [provider] is appointed as registered agent in [Wyoming].

Sole Member: ______________________  [Member full name]
"""

SS4 = """# Guía de líneas del Form SS-4 (LLC unipersonal, propietario sin SSN)
> Guía de ayuda, no sustituye a las instrucciones oficiales: https://www.irs.gov/instructions/iss4 (comprobado el 4 dic. 2026).

| Línea | Qué poner | Ejemplo ficticio |
|---|---|---|
| 1 | Nombre exacto, igual que en los Articles | Norte Pixel LLC |
| 2 | Nombre comercial (si lo hay) | — |
| 3 | Care of (opcional) | — |
| 4a-4b | Dirección postal de la LLC | Dirección postal que figure en los Articles |
| 5a-5b | Dirección física (si es distinta) | — |
| 6 | Condado y estado de la actividad principal | [Condado], WY |
| 7a | Responsable (responsible party) | Álex Navarro |
| 7b | SSN/ITIN: «Foreign» o N/A si no tienes ni puedes tener | Foreign |
| 8a | ¿Es una LLC? | Yes |
| 8b | Número de miembros | 1 |
| 8c | ¿Organizada en EE. UU.? | Yes |
| 9a | Tipo de entidad | Other: Foreign-owned disregarded entity |
| 10 | Motivo | Started new business: [actividad] |
| 11 | Fecha de inicio | [fecha de constitución] |
| 12 | Mes de cierre del ejercicio | December |
| 13 | Empleados previstos | 0 |
| 16 | Actividad principal | Other: [describe] |
| Third Party Designee | Proveedor que lo tramita (si lo hay) | [Proveedor] |
| Firma | Responsable, con cargo «Member» | Álex Navarro, Member |

Envío: fax desde fuera de EE. UU. 304-707-9471 (indica tu fax de respuesta; en general 4 días hábiles) ·
teléfono internacional 267-941-1099 (lunes a viernes 6:00–23:00 hora del Este) · correo: Internal Revenue Service,
Attn: EIN International Operation, Cincinnati, OH 45999 (unas 4 semanas).
"""

BANK = f"""# Carta de presentación del negocio para el banco
> {MODEL_NOTE}

To: [Bank] onboarding team
Company: [NOMBRE] LLC · EIN [XX-XXXXXXX] · formed in [Wyoming] on [date]
Sole member: [Member full name], resident of [Spain]

1. What we do: [digital product design and web development] for [early-stage startups in the US and the EU].
2. Who pays us: B2B clients under monthly service agreements. Main clients: [Client A, Client B] (contracts available on request).
3. How we get paid: ACH and wire transfers in USD; card payments through [payment processor].
4. Expected monthly volume: [7,000] USD incoming; [2,000] USD outgoing (software, contractors, owner distributions).
5. Countries involved: United States, Spain, [EU countries].
6. Website: [https://...] · Professional profile: [link]
7. We do not hold client funds, do not exchange currencies for third parties and do not operate in restricted industries.

Attached: Articles of Organization, EIN letter, Operating Agreement, passport.
"""

CHECK = """# Checklist de documentación · LLC para no residentes

> Marca cada punto. Guarda una carpeta «LLC» con subcarpetas 01-constitución, 02-EIN, 03-banco, 04-impuestos, 05-España.

## Antes de pagar
- [ ] Diagnóstico hecho: residencia fiscal, desde dónde trabajas, por qué la LLC (no «pagar menos»)
- [ ] Reunión o consulta con un asesor fiscal colegiado en España
- [ ] Nombre comprobado en el registro del estado (con y sin «LLC» y con comas)

## Constitución
- [ ] Pasaporte en vigor escaneado en color (sin apostilla para el proveedor; pregunta si un tercero la exige)
- [ ] Comprobante de domicilio reciente (para el banco)
- [ ] Articles of Organization sellados (PDF)
- [ ] Operating Agreement firmado (mismo nombre exacto)
- [ ] Acta del miembro único firmada

## EIN
- [ ] SS-4 revisado línea a línea (7b Foreign, 9a disregarded, 12 December)
- [ ] Carta del IRS con el EIN guardada

## Banco
- [ ] Lista de países admitidos comprobada
- [ ] Carta de presentación del negocio
- [ ] Datos ACH en la plantilla de factura · W-9 de la LLC preparado

## Cada año
- [ ] Pestaña Movimientos al día (aportaciones, gastos pagados por ti, distribuciones)
- [ ] 5472 + 1120 antes del 15 de abril (o 7004)
- [ ] Informe anual del estado en el mes de aniversario
- [ ] Agente registrado renovado
- [ ] BOI revisado en fincen.gov/boi
- [ ] IRPF y, si aplica, modelo 720 con tu asesor

## Traducciones
- [ ] Si tu asesor o un organismo español pide los documentos de EE. UU. en español, pregunta si basta traducción simple o si exige traducción jurada.
"""

MOVES_MD = """# Registro de movimientos con el propietario (para el Form 5472)

> Copia también la pestaña Movimientos de costes-plazos-llc.xlsx. Ejemplo ficticio.

| Fecha | Tipo | Concepto | Importe USD | ¿Va al 5472? |
|---|---|---|---|---|
""" + "\n".join(f"| {f} | {tp} | {c} | {i} | {'No' if tp == 'Ingreso de cliente' else 'Sí'} |" for f, tp, c, i in MOVES) + """

Tipos: Aportación · Gasto pagado por el propietario · Préstamo · Distribución · Ingreso de cliente (este último no es operación con el propietario).
"""


def build_zip():
    buf_files = {}
    for name, md in [("operating-agreement-unipersonal.docx", OA), ("acta-decisiones-miembro-unico.docx", ACTA), ("carta-presentacion-banco.docx", BANK)]:
        tmp = OUT / ("_" + name)
        md_to_docx(tmp, md)
        buf_files[name] = tmp.read_bytes()
        tmp.unlink()
    buf_files["ss4-guia-lineas.md"] = SS4.encode("utf-8")
    buf_files["checklist-documentacion.md"] = CHECK.encode("utf-8")
    buf_files["registro-movimientos-5472.md"] = MOVES_MD.encode("utf-8")
    buf_files["LEEME.md"] = ("# Documentos modelo · LLC en EE. UU.\n\n" + MODEL_NOTE + "\n\nCaso ficticio: Álex Navarro, Norte Pixel LLC. Comprobado el " + VERIFIED + ".\n").encode("utf-8")
    with zipfile.ZipFile(OUT / "documentos-modelo-llc.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in buf_files.items():
            z.writestr("documentos-modelo-llc/" + name, data)


# ══════════════════════════════════════════════════════════
#  4. Calendario
# ══════════════════════════════════════════════════════════
def build_calendar():
    ics_write(OUT / "calendario-llc-2027.ics", [(c[0], c[1], f"{c[2]} · {c[3]} · {c[4]} · Fuente: {c[5]} · Caso ficticio; confirma las fechas con tu asesor.", None) for c in CAL], "llc-eeuu")
    with open(OUT / "calendario-llc-2027.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["fecha", "obligacion", "organismo", "formulario", "como", "fuente"])
        for c in CAL:
            w.writerow([f"{c[0][:4]}-{c[0][4:6]}-{c[0][6:]}", c[1], c[2], c[3], c[4], c[5]])


# ══════════════════════════════════════════════════════════
#  5. Prompts
# ══════════════════════════════════════════════════════════
def build_prompts():
    src = (ROOT / "src/lib/challenges/videos/llc-eeuu.ts").read_text(encoding="utf-8")

    def grab(name):
        a = src.index(f"export const {name} = `") + len(f"export const {name} = `")
        return src[a: src.index("`;", a)]

    devil = (
        "Mi matriz da como ganadora [opción] con [nota] y una ventaja de [x] sobre [segunda].\n"
        "Vivo en [país] y facturo [importe] a clientes de [países].\n"
        "Haz de abogado del diablo: los 5 motivos más fuertes por los que abrir una LLC en EE. UU. podría ser una mala\n"
        "decisión para mi caso (coste anual, doble cumplimiento, banca, tributación en mi país, riesgo de multas),\n"
        "ordenados por riesgo y con la fuente oficial de cada uno. Termina con lo que debería preguntar a mi asesor."
    )
    md = f"""# Prompts · LLC en EE. UU. para no residentes

> Úsalos con tu asistente de IA para revisar y preparar preguntas. **No sustituyen a un asesor**:
> no pegues datos que no quieras compartir (número de pasaporte, EIN completo). Comprobado el {VERIFIED}.

## 1. Revisar el Operating Agreement

```
{grab("PROMPT_REVIEW")}
```

## 2. Preparar la información del Form 5472

```
{grab("PROMPT_5472")}
```

## 3. Preguntas para tu asesor en España

```
{grab("PROMPT_ADVISER")}
```

## 4. Abogado del diablo sobre tu decisión

```
{devil}
```

## 5. Revisar la carta al banco

```
Revisa esta carta de presentación de mi LLC para el banco. Marca lo vago o lo que pueda disparar una revisión
(«consultoría», «varios», países sin explicar, volúmenes sin cifra) y propón una versión concreta en inglés
de 150 palabras. No inventes clientes ni cifras: deja [corchetes] donde falten datos.
[pega la carta]
```
"""
    (OUT / "prompts-llc.md").write_text(md, encoding="utf-8")


if __name__ == "__main__":
    build_xlsx()
    build_guide()
    build_zip()
    build_calendar()
    build_prompts()
    for p in sorted(OUT.iterdir()):
        print(f"{p.name:34s} {p.stat().st_size:>8,d} B")
