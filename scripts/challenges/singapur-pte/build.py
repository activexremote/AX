#!/usr/bin/env python3
"""
Challenge 64 · Singapur: Pte Ltd con director residente, cuenta corporativa y
exenciones de startup (línea GLOBAL).

Genera en private/challenges/singapur-pte/:

  singapur-pte-costes-plazos.xlsx       Perfil, Costes, Impuesto, Cronograma, Calendario,
                                        Proveedores, Banca, Comparativa y Fuentes (con fórmulas)
  guia-senior-singapur-pte.docx         Guía senior: requisitos, pasos, banca, impuesto, riesgos…
  documentos-modelo-singapur.zip        Modelos (md + docx) y checklist de documentación
  calendario-obligaciones-singapur.ics  Obligaciones del primer ejercicio, para importar
  calendario-obligaciones-singapur.csv  Lo mismo con organismo, norma y fuente
  prompts-singapur-pte.md               Prompts para revisar documentos y preparar asesores

Ejecuta:  python3 scripts/challenges/singapur-pte/build.py

El caso (Diego Arce, Arce Analytics Pte. Ltd.) es INVENTADO. Cifras comprobadas
en fuentes oficiales y webs de proveedores el 4 dic. 2026; cambian. Nada de esto
es asesoramiento legal ni fiscal.

La función build(spec) es genérica: la reutiliza scripts/challenges/hong-kong-ltd/build.py.
"""
from __future__ import annotations

import csv
import io
import zipfile
from datetime import date, datetime, timedelta
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[3]

# ── Estilos comunes ───────────────────────────────────────
INK = "161326"
VIOLET = "5B4BF5"
F_TITLE = Font(name="Calibri", size=16, bold=True, color=INK)
F_H = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_B = Font(name="Calibri", size=11, bold=True, color=INK)
F_N = Font(name="Calibri", size=11, color=INK)
F_S = Font(name="Calibri", size=9, italic=True, color="6C6880")
F_LINK = Font(name="Calibri", size=10, color="1A73E8", underline="single")
FILL_H = PatternFill("solid", fgColor=VIOLET)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_CALC = PatternFill("solid", fgColor="EEF0FF")
FILL_TOT = PatternFill("solid", fgColor="DCEFD9")
FILL_WARN = PatternFill("solid", fgColor="FDECEA")
THIN = Side(style="thin", color="DADCE0")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
NUM = "#,##0"
DATEF = "dd/mm/yyyy"


def head(ws, row, labels, col=1):
    for i, h in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=h)
        c.font = F_H
        c.fill = FILL_H
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX


def put(ws, r, c, v, font=F_N, fill=None, fmt=None, wrap=False):
    x = ws.cell(row=r, column=c, value=v)
    x.font = font
    x.border = BOX
    if fill:
        x.fill = fill
    if fmt:
        x.number_format = fmt
    if wrap:
        x.alignment = WRAP
    return x


def widths(ws, ws_widths):
    for i, w in enumerate(ws_widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w


def title(ws, text, aviso):
    ws["A1"] = text
    ws["A1"].font = F_TITLE
    ws["A2"] = aviso
    ws["A2"].font = F_S


# ══════════════════════════════════════════════════════════
#  Constructor genérico
# ══════════════════════════════════════════════════════════
def build(spec: dict) -> list[Path]:
    out = ROOT / "private" / "challenges" / spec["slug"]
    out.mkdir(parents=True, exist_ok=True)
    files = [
        build_xlsx(spec, out),
        build_docx(spec, out),
        build_zip(spec, out),
        build_ics(spec, out),
        build_csv(spec, out),
        build_md(spec, out),
    ]
    for f in files:
        print("✓", f.relative_to(ROOT), f"({f.stat().st_size // 1024} KB)")
    return files


def build_xlsx(spec: dict, out: Path) -> Path:
    cur = spec["currency"]
    aviso = spec["aviso"]
    wb = Workbook()

    # ── Perfil ──
    ws = wb.active
    ws.title = "Perfil"
    title(ws, f"Perfil · {spec['case_name']} (caso inventado)", aviso)
    head(ws, 3, ["Pregunta", "Respuesta (amarillo = tuyo)"])
    for i, (q, a) in enumerate(spec["perfil"], start=4):
        put(ws, i, 1, q, F_B, wrap=True)
        put(ws, i, 2, a, fill=FILL_IN, wrap=True)
    r = 4 + len(spec["perfil"]) + 1
    ws.cell(row=r, column=1, value="Cómo usar esta hoja").font = F_B
    for j, line in enumerate(spec["howto"], start=1):
        ws.cell(row=r + j, column=1, value=f"{j}. {line}").font = F_N
    widths(ws, [44, 90])

    # ── Costes ──
    ws = wb.create_sheet("Costes")
    title(ws, f"Costes en {cur}: año 1 y años siguientes", aviso)
    ws["E3"] = f"Tipo {cur} → EUR (ilustrativo, actualízalo con fecha)"
    ws["E3"].font = F_S
    put(ws, 3, 6, spec["fx_eur"], fill=FILL_IN, fmt="0.0000")
    head(ws, 3, ["Concepto", "Año 1", "Siguientes", "Fuente / nota"])
    rows = [(k, v, None, s) for k, v, s in spec["costs_year1"]] + [(k, None, v, s) for k, v, s in spec["costs_next"]]
    for i, (k, y1, nx, s) in enumerate(rows, start=4):
        sup = "supuesto" in k.lower() or "presupuesto" in s.lower()
        put(ws, i, 1, k, wrap=True)
        put(ws, i, 2, y1, fill=FILL_IN if sup else None, fmt=NUM)
        put(ws, i, 3, nx, fill=FILL_IN if sup else None, fmt=NUM)
        put(ws, i, 4, s, F_S, wrap=True)
    last = 3 + len(rows)
    tot = last + 1
    put(ws, tot, 1, f"Total {cur}", F_B, FILL_TOT)
    put(ws, tot, 2, f"=SUM(B4:B{last})", F_B, FILL_TOT, NUM)
    put(ws, tot, 3, f"=SUM(C4:C{last})", F_B, FILL_TOT, NUM)
    put(ws, tot + 1, 1, "Total EUR (tipo de la celda F3)", F_B, FILL_CALC)
    put(ws, tot + 1, 2, f"=B{tot}*$F$3", F_B, FILL_CALC, NUM)
    put(ws, tot + 1, 3, f"=C{tot}*$F$3", F_B, FILL_CALC, NUM)
    put(ws, tot + 3, 1, "Coste a 3 años (año 1 + 2 siguientes)", F_B)
    put(ws, tot + 3, 2, f"=B{tot}+2*C{tot}", F_B, FILL_CALC, NUM)
    ws.cell(row=tot + 5, column=1, value="Las filas amarillas son supuestos del caso: sustitúyelas por presupuestos escritos.").font = F_S
    widths(ws, [58, 14, 14, 70, 30, 10])

    # ── Impuesto ──
    ws = wb.create_sheet("Impuesto")
    title(ws, spec["tax_title"], aviso)
    spec["tax_sheet"](ws)

    # ── Cronograma ──
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día del caso", aviso)
    head(ws, 3, ["Día", "Fecha", "Paso", "Quién", "Coste", "Cuidado con"])
    put(ws, 4, 8, "Fecha del día 0", F_B)
    put(ws, 4, 9, spec["day0"], fill=FILL_IN, fmt=DATEF)
    for i, (dday, paso, quien, coste, ojo) in enumerate(spec["cronograma"], start=4):
        put(ws, i, 1, dday)
        put(ws, i, 2, f"=$I$4+A{i}", fmt=DATEF)
        put(ws, i, 3, paso, wrap=True)
        put(ws, i, 4, quien)
        put(ws, i, 5, coste)
        put(ws, i, 6, ojo, F_S, wrap=True)
    widths(ws, [7, 13, 60, 18, 16, 60, 2, 16, 13])

    # ── Calendario ──
    ws = wb.create_sheet("Calendario")
    title(ws, "Calendario de obligaciones (se recalcula con las fechas amarillas)", aviso)
    for i, (k, v) in enumerate(spec["cal_inputs"], start=3):
        put(ws, i, 1, k, F_B)
        put(ws, i, 2, v, fill=FILL_IN, fmt=DATEF)
    start = 3 + len(spec["cal_inputs"]) + 1
    head(ws, start, ["Obligación", "Fecha", "Días que faltan", "Organismo", "Norma / fuente"])
    for i, ev in enumerate(spec["events"], start=start + 1):
        put(ws, i, 1, ev["k"], wrap=True)
        put(ws, i, 2, ev["f"], fill=FILL_CALC, fmt=DATEF)
        put(ws, i, 3, f"=B{i}-TODAY()", fmt="0")
        put(ws, i, 4, ev["org"])
        put(ws, i, 5, ev["src"], F_S, wrap=True)
    end = start + len(spec["events"])
    ws.conditional_formatting.add(f"C{start + 1}:C{end}", CellIsRule(operator="between", formula=["0", "30"], fill=FILL_WARN))
    widths(ws, [52, 14, 14, 18, 70])

    # ── Proveedores ──
    ws = wb.create_sheet("Proveedores")
    title(ws, "Proveedores con precio publicado (comprobado el " + spec["verified"] + ")", aviso)
    head(ws, 3, ["Proveedor y paquete", f"Precio ({cur})", "Incluye", "No incluye / aparte", "URL", "Tu presupuesto", "Respuesta del proveedor"])
    for i, row in enumerate(spec["providers"], start=4):
        name, price, inc, exc, url = row
        put(ws, i, 1, name, F_B, wrap=True)
        put(ws, i, 2, price, fmt=NUM)
        put(ws, i, 3, inc, wrap=True)
        put(ws, i, 4, exc, wrap=True)
        c = put(ws, i, 5, url, F_LINK)
        c.hyperlink = url
        put(ws, i, 6, None, fill=FILL_IN, fmt=NUM)
        put(ws, i, 7, None, fill=FILL_IN, wrap=True)
    widths(ws, [34, 12, 60, 44, 44, 14, 40])

    # ── Banca ──
    ws = wb.create_sheet("Banca")
    title(ws, "Banca: precio publicado y matriz para tu caso", aviso)
    head(ws, 3, ["Cuenta", "Precio publicado", "Lo mejor", "Ojo con", "URL"])
    for i, (n, p, good, bad, url) in enumerate(spec["banks"], start=4):
        put(ws, i, 1, n, F_B)
        put(ws, i, 2, p, wrap=True)
        put(ws, i, 3, good, wrap=True)
        put(ws, i, 4, bad, wrap=True)
        c = put(ws, i, 5, url, F_LINK)
        c.hyperlink = url
    r0 = 4 + len(spec["banks"]) + 1
    names = [b[0] for b in spec["banks"]]
    head(ws, r0, ["Criterio (nota 1–5)", "Peso"] + names)
    for j, (crit, w, notes) in enumerate(spec["bank_matrix"], start=r0 + 1):
        put(ws, j, 1, crit)
        put(ws, j, 2, w, fill=FILL_IN)
        for k, v in enumerate(notes):
            put(ws, j, 3 + k, v, fill=FILL_IN)
    rl = r0 + len(spec["bank_matrix"])
    put(ws, rl + 1, 1, "Nota ponderada", F_B, FILL_TOT)
    put(ws, rl + 1, 2, f"=SUM(B{r0 + 1}:B{rl})", F_B, FILL_TOT)
    for k in range(len(names)):
        col = get_column_letter(3 + k)
        put(ws, rl + 1, 3 + k, f"=SUMPRODUCT($B${r0 + 1}:$B${rl},{col}{r0 + 1}:{col}{rl})/100", F_B, FILL_TOT, "0.00")
    put(ws, rl + 2, 1, "Gana", F_B)
    lastc = get_column_letter(2 + len(names))
    put(ws, rl + 2, 3, f"=INDEX($C${r0}:${lastc}${r0},MATCH(MAX(C{rl + 1}:{lastc}{rl + 1}),C{rl + 1}:{lastc}{rl + 1},0))", F_B, FILL_TOT)
    widths(ws, [36, 30, 40, 40, 44])

    # ── Comparativa ──
    ws = wb.create_sheet("Comparativa")
    title(ws, "Comparativa con las alternativas (matriz ponderada, notas del caso)", aviso)
    crit = spec["matrix"]["criteria"]
    countries = spec["matrix"]["countries"]
    blocks = spec["matrix"]["scenarios"]
    r = 3
    for label, scores in blocks:
        head(ws, r, [label, "Peso"] + countries)
        for i, ((k, w), row) in enumerate(zip(crit, scores), start=r + 1):
            put(ws, i, 1, k)
            put(ws, i, 2, w, fill=FILL_IN)
            for j, v in enumerate(row):
                put(ws, i, 3 + j, v, fill=FILL_IN)
        lr = r + len(crit)
        put(ws, lr + 1, 1, "Nota ponderada (sobre 5)", F_B, FILL_TOT)
        put(ws, lr + 1, 2, f"=SUM(B{r + 1}:B{lr})", F_B, FILL_TOT)
        for j in range(len(countries)):
            col = get_column_letter(3 + j)
            put(ws, lr + 1, 3 + j, f"=SUMPRODUCT($B${r + 1}:$B${lr},{col}{r + 1}:{col}{lr})/100", F_B, FILL_TOT, "0.00")
        lastc = get_column_letter(2 + len(countries))
        put(ws, lr + 2, 1, "Gana", F_B)
        put(ws, lr + 2, 3, f"=INDEX($C${r}:${lastc}${r},MATCH(MAX(C{lr + 1}:{lastc}{lr + 1}),C{lr + 1}:{lastc}{lr + 1},0))", F_B, FILL_TOT)
        put(ws, lr + 3, 1, "Ventaja sobre el segundo", F_B)
        put(ws, lr + 3, 3, f"=LARGE(C{lr + 1}:{lastc}{lr + 1},1)-LARGE(C{lr + 1}:{lastc}{lr + 1},2)", F_B, None, "0.00")
        put(ws, lr + 3, 4, f'=IF(C{lr + 3}<0.2,"Ajustada: lleva la duda al asesor","Ventaja clara")', F_S)
        r = lr + 5
    ws.cell(row=r, column=1, value="Notas 1–5 ilustrativas del caso inventado. Pon las tuyas y comprueba si el ganador aguanta.").font = F_S
    ch = BarChart()
    ch.title = blocks[0][0]
    ch.y_axis.title = "Nota"
    lr0 = 3 + len(crit) + 1
    ch.add_data(Reference(ws, min_col=3, max_col=2 + len(countries), min_row=lr0, max_row=lr0), from_rows=True, titles_from_data=False)
    ch.set_categories(Reference(ws, min_col=3, max_col=2 + len(countries), min_row=3, max_row=3))
    ch.height, ch.width = 7, 14
    ws.add_chart(ch, "H3")
    widths(ws, [40, 8, 15, 15, 15, 15])

    # ── Checklist ──
    ws = wb.create_sheet("Checklist")
    title(ws, "Checklist de documentación (apostilla, traducción, copias certificadas)", aviso)
    head(ws, 3, ["Documento", "Para qué", "Formato", "Apostilla / traducción", "Estado"])
    for i, row in enumerate(spec["doc_checklist"], start=4):
        for j, v in enumerate(row, start=1):
            put(ws, i, j, v, wrap=True)
        put(ws, i, 5, "Pendiente", fill=FILL_IN)
    widths(ws, [42, 40, 26, 44, 14])

    # ── Fuentes ──
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedores (comprobadas el " + spec["verified"] + ")", aviso)
    head(ws, 3, ["Tema", "Dato", "URL", "Comprobado"])
    for i, (tema, dato, url) in enumerate(spec["sources"], start=4):
        put(ws, i, 1, tema, F_B)
        put(ws, i, 2, dato, wrap=True)
        c = put(ws, i, 3, url, F_LINK)
        c.hyperlink = url
        put(ws, i, 4, spec["verified"])
    widths(ws, [22, 70, 70, 14])

    for w in wb.worksheets:
        w.freeze_panes = "A4"
    p = out / spec["files"]["xlsx"]
    wb.save(p)
    return p


def build_docx(spec: dict, out: Path) -> Path:
    from docx import Document
    from docx.shared import Pt, RGBColor

    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    d.add_heading(spec["guide_title"], 0)
    p = d.add_paragraph(f"Caso de ejemplo: {spec['case_name']} (persona y empresa inventadas) · 45 MIN CHALLENGE · línea GLOBAL · ActiveXRemote")
    p.runs[0].font.color.rgb = RGBColor(0x6C, 0x68, 0x80)
    r = d.add_paragraph().add_run("Aviso. " + spec["aviso"])
    r.italic = True
    r.font.size = Pt(9)
    for h, body in spec["guide"]:
        d.add_heading(h, 1)
        for item in body:
            if isinstance(item, tuple) and item[0] == "table":
                _, cols, rows = item
                tb = d.add_table(rows=1, cols=len(cols))
                tb.style = "Light Grid Accent 1"
                for c, v in zip(tb.rows[0].cells, cols):
                    c.text = v
                for row in rows:
                    cells = tb.add_row().cells
                    for c, v in zip(cells, row):
                        c.text = str(v)
            elif isinstance(item, str) and item.startswith("- "):
                d.add_paragraph(item[2:], style="List Bullet")
            elif isinstance(item, str) and item.startswith("? "):
                d.add_paragraph(item[2:], style="List Number")
                a = d.add_paragraph("Respuesta y norma: ______________________________________")
                a.runs[0].font.color.rgb = RGBColor(0x9A, 0x96, 0xAE)
            else:
                d.add_paragraph(item)
    p = out / spec["files"]["docx"]
    d.save(p)
    return p


def _docx_bytes(title_: str, text: str, aviso: str) -> bytes:
    from docx import Document
    from docx.shared import Pt

    d = Document()
    d.styles["Normal"].font.name = "Calibri"
    d.styles["Normal"].font.size = Pt(10.5)
    d.add_heading(title_, 1)
    r = d.add_paragraph().add_run(aviso)
    r.italic = True
    r.font.size = Pt(9)
    for line in text.strip().splitlines():
        if line.startswith("# "):
            continue
        if line.startswith("## "):
            d.add_heading(line[3:], 2)
        elif line.startswith("- "):
            d.add_paragraph(line[2:], style="List Bullet")
        elif line.strip():
            d.add_paragraph(line.replace("**", ""))
    b = io.BytesIO()
    d.save(b)
    return b.getvalue()


def build_zip(spec: dict, out: Path) -> Path:
    p = out / spec["files"]["zip"]
    banner = "MODELO GENÉRICO para adaptar. No es un documento oficial ni asesoramiento: lo revisa un profesional local antes de firmar. Caso y datos de ejemplo inventados."
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.md", f"# {spec['zip_title']}\n\n> {banner}\n\n" + "\n".join(f"- {n}: {d}" for n, d, _ in spec["models"]) + "\n")
        for name, desc, body in spec["models"]:
            text = f"# {desc}\n\n> {banner}\n\n{body.strip()}\n"
            z.writestr(name, text)
            if name.endswith(".md") and not name.startswith("checklist"):
                z.writestr(name[:-3] + ".docx", _docx_bytes(desc, body, banner))
    return p


def _ics_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace(",", "\\,").replace(";", "\\;").replace("\n", "\\n")


def build_ics(spec: dict, out: Path) -> Path:
    stamp = datetime(2026, 12, 4).strftime("%Y%m%dT%H%M%SZ")
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE//ES", "CALSCALE:GREGORIAN", f"X-WR-CALNAME:{_ics_escape(spec['cal_name'])}"]
    for i, ev in enumerate(spec["events"]):
        d0: date = ev["d"]
        lines += [
            "BEGIN:VEVENT",
            f"UID:{spec['slug']}-{i}@activexremote",
            f"DTSTAMP:{stamp}",
            f"DTSTART;VALUE=DATE:{d0.strftime('%Y%m%d')}",
            f"DTEND;VALUE=DATE:{(d0 + timedelta(days=1)).strftime('%Y%m%d')}",
            f"SUMMARY:{_ics_escape(ev['k'])}",
            f"DESCRIPTION:{_ics_escape(ev['org'] + ' · ' + ev['src'] + '. Caso de ejemplo: ajusta la fecha a tu sociedad.')}",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{_ics_escape(ev['k'])}",
            f"TRIGGER:-P{ev.get('warn', 14)}D",
            "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    p = out / spec["files"]["ics"]
    p.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    return p


def build_csv(spec: dict, out: Path) -> Path:
    p = out / spec["files"]["csv"]
    with p.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["fecha", "obligacion", "organismo", "norma_o_fuente", "aviso_dias_antes"])
        for ev in spec["events"]:
            w.writerow([ev["d"].isoformat(), ev["k"], ev["org"], ev["src"], ev.get("warn", 14)])
    return p


def build_md(spec: dict, out: Path) -> Path:
    p = out / spec["files"]["md"]
    p.write_text(spec["prompts_md"], encoding="utf-8")
    return p


# ══════════════════════════════════════════════════════════
#  Datos de Singapur
# ══════════════════════════════════════════════════════════
VERIFIED = "4 dic. 2026"
AVISO = (
    "Información general comprobada en fuentes oficiales (ACRA, IRAS, MOM, BOE) y en las webs de los proveedores el "
    + VERIFIED
    + ". Caso inventado. No es asesoramiento legal ni fiscal: confírmalo con un asesor fiscal colegiado en España y un profesional en Singapur."
)


def sg_tax_sheet(ws):
    head(ws, 3, ["Concepto (SGD, año tipo)", "Importe", "Fórmula / regla"])
    rows = [
        ("Facturación", 300000, "Tu dato", True),
        ("Sueldo del director (Diego)", 96000, "8.000 SGD/mes: por encima del mínimo del EP para su edad (verificar en MOM)", True),
        ("Otros gastos deducibles", 24000, "Tu dato", True),
        ("Beneficio sujeto (chargeable income)", "=B4-B5-B6", "Simplificado: tu contable aplica ajustes fiscales", False),
        ("Exento con SUTE (3 primeros YA)", "=MIN(B7,100000)*0.75+MAX(0,MIN(B7-100000,100000))*0.5", "75 % de los primeros 100.000 + 50 % de los siguientes 100.000 (máx. 125.000)", False),
        ("Base imponible con SUTE", "=MAX(0,B7-B8)", "", False),
        ("Impuesto con SUTE (17 %)", "=B9*0.17", "Tipo general 17 %", False),
        ("Impuesto con PTE (año 4 en adelante)", "=MAX(0,B7-(MIN(B7,10000)*0.75+MAX(0,MIN(B7-10000,190000))*0.5))*0.17", "PTE: 75 % de los primeros 10.000 + 50 % de los siguientes 190.000 (máx. 102.500)", False),
        ("Impuesto sin exención", "=B7*0.17", "", False),
        ("Tipo efectivo con SUTE", "=IF(B7>0,B10/B7,0)", "", False),
        ("Tipo efectivo con PTE", "=IF(B7>0,B11/B7,0)", "", False),
    ]
    for i, (k, v, note, inp) in enumerate(rows, start=4):
        put(ws, i, 1, k, F_B if i in (7, 10) else F_N)
        put(ws, i, 2, v, fill=FILL_IN if inp else (FILL_TOT if i == 10 else FILL_CALC), fmt="0.0%" if i >= 13 else NUM)
        put(ws, i, 3, note, F_S, wrap=True)
    r = 17
    ws.cell(row=r, column=1, value="Requisitos de la SUTE (IRAS)").font = F_B
    for j, x in enumerate(
        [
            "Constituida en Singapur.",
            "Residente fiscal en Singapur ese YA: controlada y gestionada allí (normalmente, donde se reúne el consejo).",
            "Como máximo 20 accionistas durante el periodo, todos personas físicas o al menos una persona física con ≥ 10 % de las acciones ordinarias.",
            "Excluidas: sociedades de inversión (holding) y promotoras inmobiliarias.",
            "Rebaja del YA 2026: 50 % del impuesto con tope (y una ayuda en efectivo que exige empleados locales). Sólo YA 2026: no se aplica al caso, que empieza en el YA 2028.",
        ],
        start=1,
    ):
        ws.cell(row=r + j, column=1, value=f"- {x}").font = F_N
    ws.cell(row=r + 7, column=1, value="Fuente: iras.gov.sg · Corporate Income Tax Rate, Rebates & Tax Exemption Schemes.").font = F_S
    ch = BarChart()
    ch.title = "Impuesto (SGD)"
    ch.add_data(Reference(ws, min_col=2, min_row=10, max_row=12), titles_from_data=False)
    ch.set_categories(Reference(ws, min_col=1, min_row=10, max_row=12))
    ch.height, ch.width = 7, 13
    ws.add_chart(ch, "E3")
    widths(ws, [44, 14, 70])


def sg_spec() -> dict:
    inc = date(2027, 3, 15)
    fye = date(2027, 12, 31)
    events = [
        {"k": "Constitución de Arce Analytics Pte. Ltd. (caso)", "d": inc, "f": "=B3", "org": "ACRA", "src": "Bizfile · tasa 300 SGD", "warn": 7},
        {"k": "Solicitud del Employment Pass", "d": inc + timedelta(days=7), "f": "=B3+7", "org": "MOM", "src": "mom.gov.sg · tasa 105 SGD · unos 10 días hábiles", "warn": 3},
        {"k": "Traslado a Singapur, emisión del EP y dimisión del director nominal", "d": date(2027, 6, 1), "f": "=B5", "org": "MOM / ACRA", "src": "Emisión 225 SGD · Letter of Consent antes de ser director", "warn": 21},
        {"k": "Comunicar cambio de domicilio fiscal en España (consulta a tu asesor)", "d": date(2027, 6, 1), "f": "=B5", "org": "AEAT", "src": "Residencia fiscal: art. 9 Ley 35/2006 (IRPF)", "warn": 14},
        {"k": "Límite para nombrar secretario (6 meses)", "d": date(2027, 9, 15), "f": "=EDATE(B3,6)", "org": "ACRA", "src": "Companies Act · multa de hasta 1.000 SGD", "warn": 30},
        {"k": "Revisión trimestral del GST (acumulado 12 meses vs 1 M SGD)", "d": date(2027, 9, 30), "f": "=EOMONTH(B5,3)", "org": "IRAS", "src": "Umbral 1 M SGD retrospectivo/prospectivo", "warn": 7},
        {"k": "Revisión trimestral del GST", "d": date(2027, 12, 31), "f": "=EOMONTH(B5,6)", "org": "IRAS", "src": "Umbral 1 M SGD", "warn": 7},
        {"k": "Cierre del primer ejercicio", "d": fye, "f": "=B4", "org": "Sociedad", "src": "Primer ejercicio: máx. 18 meses desde la constitución", "warn": 30},
        {"k": "Si superaste 1 M SGD en el año natural: solicitar GST (1–30 ene.)", "d": date(2028, 1, 30), "f": "=DATE(YEAR(B4)+1,1,30)", "org": "IRAS", "src": "Registro retrospectivo", "warn": 14},
        {"k": "ECI · Estimated Chargeable Income (3 meses tras el cierre)", "d": date(2028, 3, 31), "f": "=EOMONTH(B4,3)", "org": "IRAS", "src": "Dispensa sólo si ingresos ≤ 5 M SGD y ECI cero", "warn": 21},
        {"k": "Junta general anual (6 meses tras el cierre)", "d": date(2028, 6, 30), "f": "=EOMONTH(B4,6)", "org": "ACRA", "src": "Ejemplo de ACRA para cierre a 31 dic.", "warn": 21},
        {"k": "IRPF del año de salida en España (si te corresponde)", "d": date(2028, 6, 30), "f": "=DATE(YEAR(B4)+1,6,30)", "org": "AEAT", "src": "Plazo habitual de la campaña de renta: confírmalo", "warn": 30},
        {"k": "Annual return en ACRA (7 meses tras el cierre)", "d": date(2028, 7, 31), "f": "=EOMONTH(B4,7)", "org": "ACRA", "src": "Tasa 60 SGD · tarde: 300 SGD (≤ 3 meses), 600 SGD después", "warn": 21},
        {"k": "Form C-S del YA 2028", "d": date(2028, 11, 30), "f": "=DATE(YEAR(B4)+1,11,30)", "org": "IRAS", "src": "C-S si ingresos ≤ 5 M SGD; C-S (Lite) si ≤ 200.000 SGD. Plazo habitual 30 nov.: confírmalo en myTax", "warn": 30},
    ]
    cronograma = [
        (-30, "Hablar con tu asesor fiscal en España y fijar la fecha de traslado", "Diego", "presupuesto", "No constituyas hasta tener la fecha: cada mes de nominal cuesta"),
        (0, "Contratar el paquete y KYC online (pasaporte, prueba de domicilio)", "Diego + Osome", "3.612 SGD", "Escaneos a color; domicilio de menos de 3 meses"),
        (1, "Comprobar y solicitar el nombre en Bizfile", "Osome", "15 SGD (incluido)", "Evita bank, finance, insurance, holdings: revisión de 14 a 60 días"),
        (3, "Nombre aprobado (hasta 3 días hábiles); reserva válida 120 días", "ACRA", "—", ""),
        (3, "Firmar constitución, consentimientos y contrato de director nominal", "Diego", "—", "Revisa poderes sobre la cuenta y condiciones de dimisión"),
        (4, "Registro en Bizfile: UEN, certificado y perfil", "Osome", "300 SGD (incluido)", "Controladores y nominales se presentan el mismo día"),
        (5, "Secretario nombrado; libros, certificados de acciones, registros", "Osome", "incluido", "El límite legal son 6 meses"),
        (5, "Solicitud de cuenta en Aspire (KYC online)", "Diego", "0 SGD", "Misma descripción de actividad que en ACRA"),
        (7, "Solicitud del Employment Pass", "Osome", "105 SGD", "Sueldo ≥ mínimo por edad (6.000 SGD desde 1 ene. 2027 a 23 años; más con la edad)"),
        (21, "Aprobación del EP (unos 10 días hábiles)", "MOM", "—", ""),
        (30, "Letter of Consent para ser director", "Osome", "400 SGD", "Sin ella no puedes ser director con EP"),
        (78, "Traslado (1 jun. 2027): emisión del EP, Diego director residente, dimite el nominal", "Diego", "225 SGD", "Presenta en ACRA el cambio de directores"),
        (78, "Primera factura de la sociedad", "Diego", "—", "Antes no: la sociedad aún se dirigiría desde España"),
        (80, "Primera reunión del consejo en Singapur, con acta", "Diego", "—", "Prueba de control y gestión en Singapur"),
    ]
    guide = [
        ("1. Cuándo NO te sirve", [
            "Una Pte Ltd no cambia dónde tributas tú ni, por sí sola, dónde tributa la sociedad.",
            "- Sede de dirección efectiva: es residente en España la entidad que tenga aquí «la dirección y control del conjunto de sus actividades» (art. 8 Ley 27/2014, boe.es/buscar/act.php?id=BOE-A-2014-12328).",
            "- Transparencia fiscal internacional (art. 100 Ley 27/2014): si sigues siendo residente en España y controlas una sociedad extranjera que tributa poco, sus rentas pueden imputarse en tu IRPF, salvo que tenga medios materiales y personales. Las condiciones exactas, con tu asesor.",
            "- IRAS: la residencia de una sociedad se determina por dónde se controla y gestiona; normalmente, dónde se reúne el consejo. Sin residencia en Singapur no hay SUTE ni certificado de residencia.",
            "- Sustancia económica: oficina, personas y decisiones reales donde dices que está la empresa.",
            "- CRS e intercambio de información: tu cuenta se comunica a tu país de residencia fiscal.",
            "- Singapur no figura en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, actualizada por la Orden HAC/649/2026, BOE-A-2023-3508). Hay convenio España–Singapur (BOE-A-2012-404).",
            "Conclusión práctica: si vas a seguir viviendo en España, habla primero con un asesor fiscal colegiado. Lo normal es que no te compense.",
        ]),
        ("2. Requisitos de ACRA", [
            "- Al menos un director residente local (ciudadano, residente permanente o titular de Employment Pass, Personalised Employment Pass u ONE Pass), mayor de 18 años. El EntrePass no figura en esa lista.",
            "- Titulares de EP: Letter of Consent de MOM antes de ser directores.",
            "- Secretario en los 6 meses siguientes al registro: persona física residente; no puede ser el director único. Multa de hasta 1.000 SGD.",
            "- Domicilio social en Singapur, abierto al público en horario laboral.",
            "- Extranjeros: reservan nombre y registran a través de un Corporate Service Provider registrado.",
            "- Desde el 9 jun. 2025 (Corporate Service Providers Act 2024) un director nominal profesional se nombra a través de un CSP registrado; desde el 16 jun. 2025 la condición de nominal es pública en el perfil de la empresa y la información de controladores se presenta al constituir.",
            "- Capital: confírmalo con el proveedor (es habitual empezar con un capital simbólico).",
        ]),
        ("3. Pasos y plazos", [("table", ["Día", "Paso", "Quién", "Coste"], [(d, s, q, c) for d, s, q, c, _ in cronograma])]),
        ("4. Documentos", [
            "- Pasaporte en vigor y prueba de domicilio de menos de 3 meses.",
            "- Constitución (modelo del proveedor), consentimientos de directores, contrato de director nominal, resolución de emisión de acciones.",
            "- Si te piden copias certificadas: notaría y apostilla (España y Singapur son parte del Convenio de La Haya de 1961). Traducción jurada si algo no está en inglés.",
            "- Carpeta «Banco»: certificado, perfil de ACRA, constitución, registro de accionistas y pasaportes.",
        ]),
        ("5. El director nominal", [
            "- Qué firma: sólo cumplimiento; nada operativo ni bancario sin instrucción escrita.",
            "- Poderes: no debe ser firmante de la cuenta.",
            "- Depósito o garantía: Osome publica sus paquetes «sin depósito»; Sleek publica 2.000 SGD/año y exige su contabilidad (desde 900 SGD/año).",
            "- Salida: dimisión el día que seas director residente; plazo y coste por escrito.",
        ]),
        ("6. Banca", [
            "- Aspire: Starter 0 SGD/mes, sin comisión de apertura; Scale 25; Max 75 SGD/mes.",
            "- Airwallex Singapur: Explore gratis; Grow 79 SGD/mes; FX desde 0,4 % sobre el interbancario en divisas principales.",
            "- DBS Business Multi-Currency: saldo medio diario mínimo 10.000 SGD (guía de comisiones de DBS).",
            "- Truco: datos de cuenta en la moneda de cada cliente en la primera factura.",
        ]),
        ("7. Impuesto de sociedades y GST", [
            "- Tipo 17 %. SUTE (3 primeros YA): 75 % de los primeros 100.000 SGD y 50 % de los siguientes 100.000 exentos. PTE después: 75 % de 10.000 y 50 % de los siguientes 190.000.",
            "- Caso: beneficio 180.000 SGD → con SUTE 11.050 SGD (6,1 %); con PTE 14.875 SGD; sin exención 30.600 SGD.",
            "- ECI en 3 meses tras el cierre (dispensa sólo si ingresos ≤ 5 M SGD y ECI cero). Form C-S (≤ 5 M SGD), C-S (Lite) (≤ 200.000 SGD) o Form C.",
            "- GST al 9 %: registro obligatorio por encima de 1 M SGD (retrospectivo por año natural o prospectivo a 12 meses).",
            "- Auditoría: exención de «small company» (2 de 3: ingresos ≤ 10 M, activos ≤ 10 M, ≤ 50 empleados). XBRL simplificado si ingresos y activos ≤ 500.000 SGD; una sociedad exenta solvente de menos de 20 socios sin socios societarios no deposita estados financieros (declara solvencia en la annual return). Confírmalo con tu contable.",
        ]),
        ("8. Obligaciones anuales", [("table", ["Fecha (caso)", "Obligación", "Organismo"], [(e["d"].strftime("%d/%m/%Y"), e["k"], e["org"]) for e in events])]),
        ("9. Pases: propiedad en remoto, EntrePass o Employment Pass", [
            "- Propiedad en remoto: puedes ser accionista sin pase, pero necesitas un director residente y la sociedad probablemente no será residente fiscal.",
            "- EntrePass: empresa con capital riesgo o tecnología propia registrada y ≥ 30 % del fundador (mom.gov.sg). No figura en la lista de ACRA de residentes locales.",
            "- Employment Pass: sueldo mínimo 5.600 SGD (23 años) a 10.700 SGD (45+); desde el 1 ene. 2027, 6.000 a 11.500 SGD para solicitudes nuevas. COMPASS 40 puntos. Tasas 105 + 225 SGD.",
        ]),
        ("10. Pros y contras honestos", [
            "- Pros: registro rápido; impuesto bajo con SUTE si eres residente; reputación con clientes de Asia-Pacífico; convenio con España.",
            "- Contras: director residente obligatorio (coste o mudanza); secretaría y contabilidad anuales; requisitos de EP altos; vivir en Singapur es caro; el ahorro desaparece si diriges desde España.",
        ]),
        ("11. Riesgos y errores típicos", [
            "- Constituir un año antes de mudarte: pagas nominal y contabilidad sin facturar.",
            "- Facturar mientras vives en España: la sociedad se dirige desde aquí.",
            "- Nombre con palabras restringidas: semanas de retraso.",
            "- Actividad descrita distinta en cada sitio: preguntas del banco o rechazo.",
            "- No preguntar el precio del año 2.",
        ]),
        ("12. Preguntas para el proveedor", [
            "? ¿Qué incluye exactamente el paquete y qué tasas oficiales van dentro?",
            "? ¿El director nominal pide depósito o garantía? ¿Qué firma y qué no?",
            "? ¿Cómo y cuándo dimite el director nominal, y cuánto cuesta?",
            "? ¿Cuál es el precio de renovación del año 2 (secretaría, domicilio, contabilidad)?",
            "? ¿Preparáis la Letter of Consent y la solicitud del EP? ¿En qué plazos?",
        ]),
        ("13. Preguntas para tus asesores", [
            "? ¿Desde qué fecha dejo de ser residente en España y qué presento (cambio de domicilio, IRPF del año)?",
            "? ¿Dónde está la sede de dirección efectiva de la sociedad antes y después del traslado?",
            "? ¿Me afecta la transparencia fiscal internacional en algún momento?",
            "? ¿Cómo se aplica el convenio España–Singapur a mi sueldo y a los dividendos?",
            "? ¿Cumple la sociedad la SUTE y desde qué YA?",
            "? ¿Qué pasa si vuelvo a España?",
        ]),
        ("14. Fuentes oficiales", [f"- {t}: {u}" for t, _, u in SG_SOURCES]),
    ]
    models = [
        ("acta-nombramiento-secretario.md", "Resolución escrita de los directores: nombramiento del secretario", """
Arce Analytics Pte. Ltd. (la «Sociedad») · Resolución escrita de los directores conforme a la constitución de la Sociedad.

Fecha: [dd/mm/aaaa]

SE RESUELVE:
1. Nombrar a [nombre completo, documento] como secretario/a de la Sociedad con efectos desde [fecha].
2. Que el secretario/a confirma ser persona física residente habitual en Singapur y no ser el director único de la Sociedad.
3. Autorizar a [proveedor] a presentar la notificación correspondiente ante ACRA.

Firmado: [Director 1] · [Director 2]
"""),
        ("resolucion-directores-cuenta-bancaria.md", "Resolución escrita de los directores: apertura de cuenta", """
Fecha: [dd/mm/aaaa]

SE RESUELVE:
1. Abrir una cuenta de empresa en [entidad] a nombre de la Sociedad.
2. Firmantes autorizados: [nombre], con firma [individual/mancomunada].
3. El director nominal, si lo hay, NO será firmante de la cuenta.
4. Facultar a [nombre] para firmar la documentación necesaria.

Firmado: [Directores]
"""),
        ("resolucion-traslado-director.md", "Resolución: dimisión del director nominal y nombramiento del director residente", """
Fecha: [dd/mm/aaaa]

1. Se acepta la dimisión de [director nominal] con efectos desde [fecha], una vez que [nombre] sea director residente local.
2. Se nombra director a [nombre], titular de Employment Pass con Letter of Consent n.º [___].
3. Se autoriza a [proveedor] a presentar los cambios en ACRA en el plazo legal.
"""),
        ("carta-encargo-proveedor.md", "Carta de encargo al proveedor (puntos que debe contener)", """
## Objeto
Constitución de una Pte Ltd, director residente nominal durante [meses], secretaría, domicilio social, contabilidad, ECI y Form C-S del primer ejercicio, solicitud de EP y Letter of Consent.

## Precio
- Tasas oficiales (ACRA 15 + 300 SGD; MOM 105 + 225 SGD) separadas de honorarios.
- Qué NO incluye.
- Precio de renovación del año 2.
- Depósitos o garantías: importe y cuándo se devuelven.

## Director nominal
- Qué firma y qué no; no firmante bancario.
- Dimisión: preaviso, plazo y coste.

## Datos y confidencialidad
- Qué datos tuyos guardan y cuánto tiempo.
"""),
        ("pacto-socios-basico.md", "Pacto de socios básico (si hay más de una persona socia)", """
## Partes y participación
- [Socio/a A] [__ %] · [Socio/a B] [__ %]

## Gobierno
- Decisiones que necesitan unanimidad: venta de la empresa, nuevos socios, endeudamiento > [__] SGD, cambio de domicilio o de país de dirección.
- Dónde y cómo se reúne el consejo (importante para la residencia fiscal).

## Transmisión de acciones
- Derecho de adquisición preferente; arrastre y acompañamiento.

## Salida
- Valoración en caso de salida; buena y mala salida; plazo de permanencia.

## Ley aplicable y disputas
- Ley de Singapur; mediación previa.
"""),
        ("poder-notarial-proveedor.md", "Poder para que el proveedor actúe ante ACRA (puntos)", """
- Otorgante: [nombre, pasaporte]. Apoderado: [proveedor y persona].
- Facultades: reservar nombre, presentar el registro y cambios posteriores en ACRA, solicitar EP y Letter of Consent ante MOM.
- Límites: sin facultades bancarias ni de disposición de fondos.
- Duración: hasta [fecha] o revocación.
- Si se otorga en España ante notario: apostilla y, si no está en inglés, traducción.
"""),
        ("contrato-domiciliacion.md", "Contrato de domicilio social (puntos)", """
- Dirección en Singapur abierta al público en horario laboral (requisito de ACRA).
- Recepción, escaneo y reenvío de correo: plazo y coste.
- Duración, renovación y aviso de cambio de dirección (hay que comunicarlo a ACRA).
"""),
        ("carta-banco.md", "Carta de presentación al banco", """
Asunto: Solicitud de cuenta de empresa · Arce Analytics Pte. Ltd. (UEN [___])

Somos una consultora de analítica de datos constituida en Singapur el [fecha]. Prestamos servicios a clientes empresariales en Australia, Japón y Singapur.

- Actividad (igual que en ACRA): [texto de 2 líneas]
- Volumen previsto año 1: [__] SGD; monedas: SGD, AUD, JPY.
- Clientes principales (sector, país): [__]
- Dirección efectiva: Singapur, desde [fecha], por [director residente].
- Web: [url]

Adjuntamos: certificado y perfil de ACRA, constitución, registro de accionistas, pasaportes y prueba de domicilio de directores y accionistas.
"""),
        ("checklist-documentacion.md", "Checklist de documentación", "\n".join(f"- [ ] {a} · {b} · {c} · {d}" for a, b, c, d in SG_DOC_CHECKLIST)),
    ]
    prompts = f"""# Prompts · Singapur Pte Ltd · 45 MIN CHALLENGE

> Úsalos para preparar, no para decidir: no sustituyen a un asesor fiscal colegiado en España ni a un profesional en Singapur.
> Caso de ejemplo inventado (Diego Arce). Comprobado el {VERIFIED}.

## 1. Correo de presupuesto al proveedor
```
{PROMPT_PROVIDER}
```

## 2. Revisar el contrato de director nominal o la constitución
```
{PROMPT_REVIEW}
```

## 3. Preguntas para tus asesores
```
{PROMPT_ADVISER}
```

## 4. Abogado del diablo
```
Mi plan: [pega tu perfil y tu cronograma]. Haz de abogado del diablo: los 5 motivos más fuertes por los que la Pte Ltd
podría ser una mala idea para mí (residencia fiscal, sede de dirección, coste, pase, banca), ordenados por riesgo,
con la fuente oficial de cada uno (acra.gov.sg, iras.gov.sg, mom.gov.sg, boe.es). Marca (verificar) lo que pueda haber cambiado.
```

## 5. Calendario a partir de tus fechas
```
Mi sociedad se constituye el [fecha] y cierra el ejercicio el [fecha]. Con las reglas de ACRA e IRAS
(secretario en 6 meses, ECI en 3 meses tras el cierre, junta en 6, annual return en 7, Form C-S habitualmente el 30 nov.)
dame una tabla con cada fecha, el organismo y la fuente. Marca (verificar) cada plazo.
```
"""
    return {
        "slug": "singapur-pte",
        "currency": "SGD",
        "fx_eur": 0.66,
        "verified": VERIFIED,
        "aviso": AVISO,
        "case_name": "Diego Arce · Arce Analytics Pte. Ltd.",
        "files": {
            "xlsx": "singapur-pte-costes-plazos.xlsx",
            "docx": "guia-senior-singapur-pte.docx",
            "zip": "documentos-modelo-singapur.zip",
            "ics": "calendario-obligaciones-singapur.ics",
            "csv": "calendario-obligaciones-singapur.csv",
            "md": "prompts-singapur-pte.md",
        },
        "perfil": [
            ("Actividad y clientes (país y moneda)", "Consultoría de analítica de datos (caso inventado) · Australia, Japón, Singapur (AUD, JPY, SGD)"),
            ("Dónde vives hoy y dónde vivirás (fecha)", "Valencia → Singapur, 1 jun. 2027"),
            ("Quién decidirá, firmará y gestionará la cuenta, y desde dónde", "Diego, desde Singapur a partir del traslado"),
            ("Pase de trabajo previsto", "Employment Pass patrocinado por su sociedad (EntrePass no encaja)"),
            ("Facturación y beneficio previstos (SGD)", "300.000 / 180.000 (año tipo)"),
            ("Sueldo y mínimo del EP para tu edad", "8.000 SGD/mes (verificar en la herramienta de MOM)"),
            ("Presupuesto anual máximo", "3.000 SGD"),
            ("Alternativas que comparas", "Hong Kong Ltd · Estonia OÜ · España"),
        ],
        "howto": [
            "Rellena el Perfil. Si la fila de quién decide dice una ciudad de España, lee la guía antes de seguir.",
            "Costes: sustituye las filas amarillas (supuestos) por presupuestos escritos y actualiza el tipo de cambio.",
            "Impuesto: tu facturación, sueldo y gastos; mira SUTE, PTE y sin exención.",
            "Calendario: cambia las fechas amarillas; las obligaciones se recalculan.",
            "Comparativa y Banca: cambia pesos y notas; comprueba si el ganador aguanta.",
        ],
        "costs_year1": [
            ("Paquete Osome «Fully compliant + Visa» (constitución con tasa ACRA 315, nominal 6 meses, secretaría, domicilio 1 año, contabilidad, ECI, C-S, solicitud EP)", 3612, "osome.com/sg/nominee-director · «desde»"),
            ("Letter of Consent (director con EP)", 400, "osome.com/sg/nominee-director · servicio aparte"),
            ("Tasas MOM del Employment Pass (105 solicitud + 225 emisión)", 330, "mom.gov.sg"),
            ("Cuenta Aspire Starter", 0, "aspireapp.com/sg/pricing"),
            ("Asesoría en España, año de salida (supuesto)", 1800, "presupuesto del caso: pide el tuyo"),
        ],
        "costs_next": [
            ("Secretaría, contabilidad, C-S y domicilio (supuesto)", 2400, "presupuesto de renovación; referencias publicadas: contabilidad Sleek desde 900 SGD/año, domicilio Osome 300 SGD/año, tasa annual return 60 SGD"),
            ("Renovación del EP (tasa MOM)", 225, "mom.gov.sg · cuando toque"),
            ("Cuenta Aspire Starter", 0, "aspireapp.com/sg/pricing"),
        ],
        "tax_title": "Impuesto de sociedades: SUTE, PTE y sin exención (IRAS)",
        "tax_sheet": sg_tax_sheet,
        "day0": inc,
        "cronograma": cronograma,
        "cal_inputs": [("Fecha de constitución", inc), ("Cierre del ejercicio", fye), ("Fecha de traslado", date(2027, 6, 1))],
        "events": events,
        "cal_name": "Arce Analytics Pte. Ltd. · cumplimiento (caso)",
        "providers": [
            ("Osome · Starter", 2228, "Constitución con tasa ACRA, nominal 3 meses, domicilio 1 año, secretaría (annual return con tasa 60), contabilidad, ECI, C-S", "Letter of Consent 400; DP 550; precio de renovación no publicado", "https://osome.com/sg/nominee-director/"),
            ("Osome · Fully compliant", 3562, "Igual que Starter con nominal 1 año", "Ídem", "https://osome.com/sg/nominee-director/"),
            ("Osome · Fully compliant + Visa", 3612, "Igual con nominal 6 meses + solicitud del Employment Pass", "Tasas MOM; Letter of Consent 400", "https://osome.com/sg/nominee-director/"),
            ("Sleek · director nominal", 2000, "Nombramiento, acuerdo de nominal, presentación en ACRA, soporte de cumplimiento (12 meses; también 3 y 6)", "Obliga a contratar contabilidad (desde 900 SGD/año); constitución aparte", "https://sleek.com/sg/nominee-director-services-in-singapore/"),
            ("CSP registrado de tu elección", 315, "Sólo tasas oficiales (15 nombre + 300 registro)", "Honorarios, director, secretaría, domicilio: presupuesto", "https://www.acra.gov.sg/manage/companies/service-transaction-fees/"),
        ],
        "banks": [
            ("Aspire", "Starter 0 SGD/mes; Scale 25; Max 75 (49 promo hasta 31 dic. 2026)", "Sin comisión de apertura; alta online", "Requisitos de elegibilidad: consúltalos", "https://aspireapp.com/sg/pricing"),
            ("Airwallex Singapur", "Explore gratis; Grow 79 SGD/mes; Accelerate desde 399", "Transferencias locales gratis; FX desde 0,4 % (principales)", "Comisiones por operación aparte", "https://www.airwallex.com/sg/pricing"),
            ("DBS Business Multi-Currency", "Saldo medio diario mínimo 10.000 SGD", "Banco local", "Comisión si bajas del saldo: consulta su guía", "https://www.dbs.com.sg/sme/contact-us.page/fees-and-charges"),
        ],
        "bank_matrix": [
            ("Coste mensual", 30, [5, 5, 3]),
            ("Rapidez de apertura en remoto", 25, [5, 4, 2]),
            ("Monedas de tus clientes (AUD, JPY, SGD)", 25, [4, 5, 4]),
            ("Banco local para terceros", 20, [3, 3, 5]),
        ],
        "matrix": {
            "criteria": [("Fiscalidad real para tu caso", 25), ("Coste anual", 15), ("Requisitos de director y residencia", 15), ("Banca y cobros", 15), ("Credibilidad con clientes de APAC", 15), ("Traslado y pase de trabajo", 15)],
            "countries": ["Singapur Pte", "Hong Kong Ltd", "Estonia OÜ", "España"],
            "scenarios": [
                ("Diego se muda a Singapur", [[5, 3, 2, 3], [3, 3, 4, 5], [4, 4, 5, 5], [4, 3, 4, 5], [5, 4, 2, 3], [5, 2, 1, 1]]),
                ("Si siguiera viviendo en España", [[1, 1, 1, 4], [2, 3, 4, 5], [2, 4, 5, 5], [4, 3, 4, 5], [5, 4, 2, 3], [1, 1, 1, 5]]),
            ],
        },
        "doc_checklist": SG_DOC_CHECKLIST,
        "sources": SG_SOURCES,
        "guide_title": "Guía senior · Pte Ltd en Singapur",
        "guide": guide,
        "zip_title": "Documentos modelo · Singapur Pte Ltd",
        "models": models,
        "prompts_md": prompts,
    }


SG_DOC_CHECKLIST = [
    ("Pasaporte en vigor", "KYC del proveedor, banco, EP", "PDF a color", "Copia certificada sólo si la piden: notaría + apostilla"),
    ("Prueba de domicilio < 3 meses", "KYC del proveedor y del banco", "Factura o extracto en PDF", "Traducción jurada si no está en inglés"),
    ("CV y títulos", "Employment Pass (COMPASS)", "PDF", "Títulos: verificación que pida MOM; traducción si no están en inglés"),
    ("Descripción de la actividad (2 líneas) y código SSIC", "ACRA, banco, EP", "Texto", "—"),
    ("Constitución y consentimientos firmados", "ACRA y banco", "PDF firmado", "—"),
    ("Contrato de director nominal revisado", "Proveedor", "PDF firmado", "Revisión por profesional"),
    ("Poder al proveedor (si lo piden)", "Actuaciones ante ACRA y MOM", "Escritura", "Notaría en España + apostilla + traducción"),
    ("Certificado y perfil de ACRA", "Banco y clientes", "PDF", "—"),
]

SG_SOURCES = [
    ("ACRA", "Tasas: nombre 15 SGD, registro 300 SGD, annual return 60 SGD", "https://www.acra.gov.sg/manage/companies/service-transaction-fees/"),
    ("ACRA", "Registro vía Bizfile; plazos; referencias de 14 a 60 días", "https://www.acra.gov.sg/register/business/registering-different-business-structures/local-company/registering-via-bizfile/"),
    ("ACRA", "Extranjeros: CSP obligatorio y quién cuenta como residente local", "https://www.acra.gov.sg/how-to-guides/foreigners-registering-a-business-in-singapore/requirements-for-local-residency"),
    ("ACRA", "Directores y secretario (6 meses, multa hasta 1.000 SGD)", "https://www.acra.gov.sg/how-to-guides/setting-up-a-local-company/appointing-directors-company-secretary-and-other-key-personnel"),
    ("ACRA", "Corporate Service Providers Act 2024 (desde 9 jun. 2025)", "https://www.acra.gov.sg/regulations/legislation/corporate-service-providers-act/"),
    ("ACRA", "Nominal público y controladores al constituir (16 jun. 2025)", "https://www.acra.gov.sg/news-events/news-announcements/872/"),
    ("ACRA", "Annual return: plazos y recargos (300/600 SGD)", "https://www.acra.gov.sg/manage/companies/legal-requirements-common-offences/filing-annual-returns-companies/penalties-enforcement-late-annual-return-filing/"),
    ("ACRA", "Exención de auditoría (small company)", "https://www.acra.gov.sg/manage/companies/legal-requirements-common-offences/preparing-financial-statements/audit-exemptions/"),
    ("ACRA", "XBRL: requisitos y exenciones", "https://www.acra.gov.sg/manage/companies/legal-requirements-common-offences/filing-financial-statements-in-xbrl-format/requirements-exemptions/"),
    ("IRAS", "Tipo 17 %, SUTE, PTE y rebaja del YA 2026", "https://www.iras.gov.sg/taxes/corporate-income-tax/basics-of-corporate-income-tax/corporate-income-tax-rate-rebates-and-tax-exemption-schemes"),
    ("IRAS", "Residencia fiscal de la sociedad (control y gestión)", "https://www.iras.gov.sg/taxes/corporate-income-tax/basics-of-corporate-income-tax/tax-residency-of-a-company-certificate-of-residence"),
    ("IRAS", "ECI: plazo y dispensa", "https://www.iras.gov.sg/taxes/corporate-income-tax/estimated-chargeable-income-(eci)-filing"),
    ("IRAS", "Form C-S, C-S (Lite) y C", "https://www.iras.gov.sg/taxes/corporate-income-tax/form-c-s-form-c-s-(lite)-form-c-filing/overview-of-form-c-s-form-c-s-(lite)-form-c"),
    ("IRAS", "GST: umbral de 1 M SGD", "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-registration-deregistration/do-i-need-to-register-for-gst"),
    ("IRAS", "GST: tipo del 9 %", "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/goods-and-services-tax-(gst)-what-it-is-and-how-it-works"),
    ("MOM", "Employment Pass: sueldo mínimo (también desde 1 ene. 2027) y COMPASS", "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility"),
    ("MOM", "Employment Pass: tasas 105 + 225 SGD", "https://www.mom.gov.sg/passes-and-permits/employment-pass/apply-for-a-pass"),
    ("MOM", "EntrePass: criterios", "https://www.mom.gov.sg/passes-and-permits/entrepass/eligibility"),
    ("BOE", "Ley 27/2014, art. 8 (sede de dirección efectiva) y art. 100 (TFI)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("BOE", "Orden HFP/115/2023: jurisdicciones no cooperativas (actualizada 2026)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("BOE", "Convenio España–Singapur", "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2012-404"),
    ("Osome", "Paquetes con director nominal (2.228 / 3.562 / 3.612 SGD)", "https://osome.com/sg/nominee-director/"),
    ("Sleek", "Director nominal 2.000 SGD/año + contabilidad desde 900", "https://sleek.com/sg/nominee-director-services-in-singapore/"),
    ("Aspire", "Planes y promoción", "https://aspireapp.com/sg/pricing"),
    ("Airwallex", "Planes Singapur", "https://www.airwallex.com/sg/pricing"),
    ("DBS", "Saldo mínimo de la cuenta multidivisa", "https://www.dbs.com.sg/sme/contact-us.page/fees-and-charges"),
]

PROMPT_PROVIDER = """Escribe un correo en inglés para [proveedor] pidiendo un presupuesto cerrado por escrito para:
constitución de una Pte Ltd, director residente nominal durante [meses], secretaría, domicilio social,
contabilidad, ECI y Form C-S del primer año, y solicitud de Employment Pass con Letter of Consent.
Pide que separen: tasas oficiales (ACRA S$15 + S$300, MOM), honorarios, depósitos o garantías, qué NO incluye,
precio de renovación del año 2 y condiciones para que el director nominal dimita cuando yo sea residente."""

PROMPT_REVIEW = """Eres un revisor de documentos societarios. No das asesoramiento legal: señalas dudas para un profesional de Singapur.
Te pego [el contrato de director nominal / la constitución / la carta de encargo del proveedor].
1. Resume en 10 líneas qué obliga a cada parte, plazos y precio.
2. Marca con (preguntar) cada cláusula sobre: depósito o garantía, indemnidad del director nominal, poderes que conserva
   sobre la cuenta bancaria, cómo y cuándo dimite, qué pasa si no pago, renovación automática y precio del año 2.
3. Compara con esta lista y dime qué falta: [pega la checklist de documentos-modelo/checklist-documentacion.md].
4. Devuelve una tabla: Cláusula | Qué dice | Riesgo para mí (bajo/medio/alto) | Pregunta para el proveedor."""

PROMPT_ADVISER = """Prepara 15 preguntas para un asesor fiscal colegiado en España y otro en Singapur.
Caso: vivo en [ciudad], me trasladaré a Singapur el [fecha] con [pase]. Mi Pte Ltd se constituye el [fecha]
y no facturará hasta el traslado. Clientes en [países].
Agrúpalas en: residencia fiscal personal del año de salida (183 días, centro de intereses), sede de dirección efectiva
de la sociedad (art. 8 Ley 27/2014) y residencia para IRAS (control y gestión), transparencia fiscal internacional
(art. 100 Ley 27/2014), convenio España–Singapur, exención de startup (SUTE) y su requisito de residencia,
sueldo y dividendos, GST, y qué pasa si vuelvo a España. Ordénalas por importancia y cita la norma de cada una."""


if __name__ == "__main__":
    build(sg_spec())
