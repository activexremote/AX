#!/usr/bin/env python3
"""
Genera los descargables del challenge «El mercado oculto: ofertas remotas que
no ves en LinkedIn» (Remote Professional · versión PRO) en
private/challenges/mercado-oculto/.

    python3 scripts/challenges/mercado-oculto/build.py

Caso de EJEMPLO, inventado: Dani Navas, Customer Success Manager en Valencia.
Las empresas y ofertas (Nubo Analytics, Ferrum Pay, Lumo Health…) también son
ficticias; cualquier parecido es casual. Los dominios de los ATS, los
operadores de Google y los feeds se comprobaron el 4 de diciembre de 2026.

Archivos:
  1. mercado-oculto-buscador.xlsx      Criterios → búsquedas X-ray con enlace, bolsas, registro y panel.
  2. chuleta-xray-ats.md               Dominios de 12 ATS, operadores, 24 búsquedas listas y enlaces JSON.
  3. directorio-bolsas-remotas.csv     16 bolsas con filtro de ubicación, feed o alertas y coste.
  4. feeds-empleo-remoto.opml          Los feeds en un archivo para Feedly o Inoreader.
  5. guia-leer-ofertas-remotas.docx    Cómo leer ubicación, contratación y solape; señales y rutina.
  6. plan-mercado-oculto.md            La plantilla del plan de búsqueda.
"""

from __future__ import annotations

import csv
from pathlib import Path
from xml.sax.saxutils import escape

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "mercado-oculto"
OUT.mkdir(parents=True, exist_ok=True)

# ── Estilos ───────────────────────────────────────────────
VIOLET = "4A3BD6"
GREEN = "107C41"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=VIOLET)
CALC = PatternFill("solid", fgColor="F3F2F8")
SOFT = PatternFill("solid", fgColor="EEF0FF")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=VIOLET)
SUB = Font(bold=True, size=12, color=VIOLET)
MUTED = Font(italic=True, color="6C6880")
LINK = Font(color="1A73E8", underline="single")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")
DATE = "DD/MM/YYYY"

# ── El caso (inventado) ───────────────────────────────────
TITLES = ["customer success manager", "customer success lead", "account manager", "", ""]
REGIONS = ["EMEA", "Europe", "Spain", "CET"]
EXCLUDE = ["US only", "United States only", "hybrid", ""]

ATS = [
    ("Greenhouse", "(site:job-boards.greenhouse.io OR site:boards.greenhouse.io)", "Muy usado por scale-ups tecnológicas de EE. UU. y Europa."),
    ("Lever", "(site:jobs.lever.co OR site:jobs.eu.lever.co)", "jobs.eu.lever.co = empresas con datos en la UE."),
    ("Ashby", "site:jobs.ashbyhq.com", "Startups jóvenes; cada oferta marca si es remota."),
    ("Workable", "site:apply.workable.com", "Pymes y empresas europeas."),
    ("SmartRecruiters", "site:jobs.smartrecruiters.com", "Empresas medianas y grandes, muchas europeas."),
    ("Teamtailor", "site:teamtailor.com", "Muy usado en el norte de Europa (subdominio por empresa)."),
    ("Personio", "(site:jobs.personio.com OR site:jobs.personio.de)", "Pymes de Alemania, España y resto de Europa."),
    ("Recruitee", "site:recruitee.com", "Pymes europeas (subdominio por empresa)."),
    ("Breezy", "site:breezy.hr", "Pymes y startups (subdominio por empresa)."),
]

# empresa, título, ATS, url, días desde publicación (respecto a hoy), fuente, ubicación,
# país admitido, idioma ok, título encaja, zona horaria ok, seniority ok, sueldo publicado, notas
OFFERS = [
    ("Nubo Analytics", "Customer Success Manager, EMEA", "https://job-boards.greenhouse.io/nuboanalytics/jobs/4810235", 2, "X-ray Google", "Remote · EMEA", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí", "Sueldo publicado en euros."),
    ("Ferrum Pay", "Senior Customer Success Manager (Spain or Portugal)", "https://jobs.eu.lever.co/ferrumpay/7c1e2a90-55d1-4b0e-9a11-3f2d6c0b8e41", 3, "X-ray Google", "Remote · Spain, Portugal", "Sí", "Sí", "Sí", "Sí", "Sí", "No", "Nombra España explícitamente."),
    ("Lumo Health", "Customer Success Manager – Remote (EMEA)", "https://jobs.ashbyhq.com/lumohealth/2f6b9e3a-1c4d-4a8e-b7f0-9d2c5e6a1b34", 4, "X-ray Google", "Remote · EMEA", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí", "Contrata vía employer of record."),
    ("Kelvin Robotics", "Customer Success Lead, Europe", "https://apply.workable.com/kelvin-robotics/j/9A41C7E2D0/", 6, "We Work Remotely", "Remote · Europe", "Sí", "Sí", "Sí", "Sí", "Sí", "No", ""),
    ("Quanta Billing", "Account Manager, EMEA", "https://job-boards.eu.greenhouse.io/quantabilling/jobs/5523901", 4, "Alerta Google", "Remote · EMEA", "Sí", "Sí", "Sí", "Sí", "Sí", "No", "Horario CET."),
    ("Tilde Security", "Account Manager, Europe (US East overlap)", "https://jobs.ashbyhq.com/tildesecurity/8d3f1a2b-6e7c-4f90-a1b2-c3d4e5f60718", 1, "Wellfound", "Remote · Europe", "Sí", "Sí", "Sí", "No", "Sí", "Sí", "Pide 4 h de solape con ET: hasta las 19:00 en Valencia."),
    ("Orbe Learning", "Customer Success Manager (US only)", "https://boards.greenhouse.io/orbelearning/jobs/7741203", 2, "X-ray Google", "Remote · US", "No", "Sí", "Sí", "No", "Sí", "Sí", "Solo EE. UU."),
    ("Prisma Docs", "Onboarding Specialist, Europe", "https://jobs.lever.co/prismadocs/0b9e8d7c-6a5f-4e3d-2c1b-a09f8e7d6c5b", 9, "X-ray Google", "Remote · Europe", "Sí", "Sí", "No", "Sí", "Sí", "No", "Título cercano, no exacto."),
    ("Vento Logistics", "CSM DACH (German required)", "https://jobs.smartrecruiters.com/VentoLogistics/744000012345678", 5, "X-ray Google", "Remote · Germany, Spain", "Sí", "No", "Sí", "Sí", "Sí", "No", "Alemán C1 obligatorio."),
    ("Cobre CRM", "Customer Success Manager", "https://cobrecrm.jobs.personio.com/job/1842201", 22, "X-ray Google", "Remote · Spain", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí", "Publicada hace más de 14 días."),
    ("Mareta Travel", "Customer Success Manager (hybrid, Barcelona)", "https://maretatravel.teamtailor.com/jobs/3301822-customer-success-manager", 3, "X-ray Google", "Hybrid · Barcelona", "No", "Sí", "Sí", "Sí", "Sí", "No", "Híbrido: no es remoto."),
    ("Alba Studio", "Customer Success Manager", "https://albastudio.teamtailor.com/jobs/3290017-customer-success-manager", 7, "Himalayas", "Remote · Europe", "Sí", "Sí", "Sí", "Sí", "No", "No", "Perfil mid, no senior."),
    ("Nubo Analytics", "Customer Success Manager, EMEA", "https://job-boards.greenhouse.io/nuboanalytics/jobs/4810235", 2, "Alerta Google", "Remote · EMEA", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí", "La misma oferta, llegada por la alerta."),
    ("Hoja Apps", "Customer Support Lead", "https://hojaapps.recruitee.com/o/customer-support-lead", 3, "Remotive", "Remote · EU", "Sí", "Sí", "No", "Sí", "Sí", "No", ""),
    ("Faro CX", "Senior Customer Success Manager", "https://jobs.lever.co/faro-cx/5e4d3c2b-1a09-4f8e-7d6c-5b4a39281706", 14, "X-ray Google", "Remote · Europe", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí", "14 días: baja a B."),
    ("Pino Data", "Renewals Manager", "https://jobs.ashbyhq.com/pinodata/a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d", 8, "Wellfound", "Remote · EMEA", "Sí", "Sí", "No", "Sí", "Sí", "Sí", ""),
    ("Sauce HR", "Customer Success Manager, Southern Europe", "https://apply.workable.com/sauce-hr/j/4C7D2E9F1A/", 2, "Himalayas", "Remote · Spain, Italy", "Sí", "Sí", "Sí", "No", "Sí", "No", "Horario de LatAm."),
    ("Brezo Energy", "CSM (Remote, US East)", "https://job-boards.greenhouse.io/brezoenergy/jobs/6610455", 1, "X-ray Google", "Remote · US", "No", "Sí", "Sí", "No", "Sí", "Sí", "Solo EE. UU."),
    ("Glaciar Labs", "Implementation Manager", "https://glaciarlabs.breezy.hr/p/7e2c1b9a0d3f-implementation-manager", 10, "X-ray Google", "Remote · Europe", "Sí", "Sí", "No", "Sí", "Sí", "No", ""),
    ("Ciervo Analytics", "Customer Success Associate", "https://apply.workable.com/ciervo-analytics/j/2B8E6F4A1C/", 5, "We Work Remotely", "Remote · Iberia", "Sí", "Sí", "Sí", "Sí", "No", "No", "Puesto junior."),
]


def score(o):
    pais, idioma, tit, tz, sen, sue = o[6:12]
    if pais == "No" or idioma == "No":
        return 0
    return (40 if tit == "Sí" else 0) + (30 if tz == "Sí" else 0) + (15 if sen == "Sí" else 0) + (15 if sue == "Sí" else 0)


def prio(i, o):
    if any(OFFERS[j][2] == o[2] for j in range(i)):
        return "DUP"
    s = score(o)
    if s == 0:
        return "Descartada"
    if s >= 75 and o[3] < 14:
        return "A"
    return "B" if s >= 50 else "C"


EXPECTED = [prio(i, o) for i, o in enumerate(OFFERS)]
assert EXPECTED.count("A") == 5, EXPECTED  # el vídeo dice «cinco A»


def header(ws, row, labels, col0=1, fill=HEAD):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = fill
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def widths(ws, ws_widths):
    for col, w in ws_widths.items():
        ws.column_dimensions[col].width = w


# ══════════════════════════════════════════════════════════
#  1 · La hoja
# ══════════════════════════════════════════════════════════
def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    widths(ws, {"A": 3, "B": 30, "C": 100})
    ws["B2"] = "El mercado oculto · buscador y registro de ofertas remotas"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Remote Professional · Caso de EJEMPLO inventado: Dani Navas (Customer Success Manager, Valencia). Empresas y ofertas ficticias."
    ws["B3"].font = MUTED
    rows = [
        ("Cómo se usa", None),
        ("1 · Criterios", "Rellena las celdas amarillas: títulos en inglés (C5:C9), región (C11:C14), exclusiones (C16:C19), sueldo (C21), zona horaria (C22) y días hacia atrás (C23). C24 es la fecha de hoy y se calcula sola."),
        ("2 · Generador X-ray", "Cada fila es un ATS. La búsqueda se escribe sola con tus criterios y el enlace la abre en Google con after: de hace N días. Una búsqueda por ATS: Google recorta las búsquedas muy largas."),
        ("   En Excel", "Excel limita los enlaces de HIPERVINCULO a 255 caracteres: si «Abrir en Google» no abre, copia la celda de la columna C y pégala en Google, o abre este archivo en Google Sheets (Archivo › Importar), donde los enlaces funcionan."),
        ("3 · Bolsas", "Las bolsas remotas con su enlace, su filtro de ubicación y su feed RSS. Marca las que usas y pega tus feeds en la columna F."),
        ("4 · Ofertas", "Una fila por oferta. Pega el enlace en B: la hoja detecta el ATS y si ya la tenías (DUPLICADO). Rellena lo amarillo con Sí/No. Puntuación, prioridad y próxima acción se calculan solas."),
        ("   Puntuación", "País admitido = No o Idioma = No → 0 (descartada). Si no: título 40 + zona horaria 30 + seniority 15 + sueldo publicado 15. Prioridad A: ≥ 75 puntos y menos de 14 días; B: ≥ 50; C: el resto."),
        ("   Ejemplo", "Las 20 filas de Dani usan fechas relativas a hoy (=Criterios!C24-n) para que el ejemplo funcione cualquier día. Tus ofertas: escribe la fecha real de publicación."),
        ("5 · Panel", "Cuántas ofertas tienes por prioridad, por fuente y por ATS, y cuántas candidaturas has enviado. Míralo los viernes."),
        ("", None),
        ("Leyenda", None),
        ("Amarillo", "Entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", None),
        ("Radar en Google Sheets", "IMPORTFEED no existe en Excel. En una hoja de Google Sheets: =IMPORTFEED(\"URL del feed\";\"items\";VERDADERO;20) (configuración regional España) o =IMPORTFEED(\"URL\",\"items\",TRUE,20) (EE. UU.)."),
        ("Normas", "Usa buscadores, feeds y enlaces públicos tal como sus dueños los ofrecen. Nada de robots ni extracción masiva, y nada de automatizar LinkedIn. Respeta las condiciones de cada bolsa (Remotive pide citar la fuente y no consultar su API más de 4 veces al día)."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        if v is None:
            a.font = SUB
        else:
            a.font = BOLD
            c = ws.cell(row=r, column=3, value=v)
            c.alignment = WRAP
            ws.row_dimensions[r].height = 15 * max(1, len(v) // 95 + 1)
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        r += 1

    # ── Criterios ──
    cr = wb.create_sheet("Criterios")
    widths(cr, {"A": 3, "B": 34, "C": 34, "D": 3, "E": 90})
    cr["B2"] = "Criterios de búsqueda (amarillo = entrada)"
    cr["B2"].font = TITLE
    cr["E3"] = "Columna E: bloques que usa el Generador (fórmulas, no tocar)"
    cr["E3"].font = MUTED

    def label(row, text, head=False):
        c = cr.cell(row=row, column=2, value=text)
        c.font = SUB if head else Font()

    label(4, "Títulos (en inglés, como se publican)", True)
    for i, v in enumerate(TITLES):
        row = 5 + i
        label(row, f"Título {i + 1}")
        cr.cell(row=row, column=3, value=v or None).fill = INPUT
        # E: bloque acumulado de títulos: "a" OR "b" OR …
        prev = f"E{row - 1}" if i else '""'
        cr.cell(row=row, column=5, value=f'=IF(C{row}="",{prev},IF({prev}="","",{prev}&" OR ")&""""&C{row}&"""")' if i else f'=IF(C{row}="","",""""&C{row}&"""")').fill = CALC
    cr["E9"].value = '=IF(C9="",E8,IF(E8="","",E8&" OR ")&""""&C9&"""")'
    # El bloque final de títulos, entre paréntesis, en E9 (sobrescribe con la versión con paréntesis en E10 y la referencia el Generador).
    cr["D9"] = "→"
    cr["E10"] = '="("&E9&")"'
    cr["E10"].fill = CALC

    label(10, "Región (palabras de la oferta)", True)
    for i, v in enumerate(REGIONS):
        row = 11 + i
        label(row, f"Región {i + 1}")
        cr.cell(row=row, column=3, value=v).fill = INPUT
        prev = f"F{row - 1}" if i else '""'
        f = f'=IF(C{row}="",{prev},IF({prev}="","",{prev}&" OR ")&C{row})' if i else f'=IF(C{row}="","",C{row})'
        cr.cell(row=row, column=6, value=f).fill = CALC
    cr["E14"] = '=IF(F14="","","("&F14&")")'
    cr["E14"].fill = CALC

    label(15, "Descarto (se excluyen con el signo menos)", True)
    for i, v in enumerate(EXCLUDE):
        row = 16 + i
        label(row, f"Excluir {i + 1}")
        cr.cell(row=row, column=3, value=v or None).fill = INPUT
        prev = f"F{row - 1}" if i else '""'
        f = f'=IF(C{row}="",{prev},IF({prev}="","",{prev}&" ")&"-"&""""&C{row}&"""")' if i else f'=IF(C{row}="","","-"&""""&C{row}&"""")'
        cr.cell(row=row, column=6, value=f).fill = CALC
    cr["E19"] = "=F19"
    cr["E19"].fill = CALC
    cr.column_dimensions["F"].width = 40

    label(21, "Sueldo mínimo (€ brutos/año)")
    cr["C21"] = 50000
    cr["C21"].number_format = '#,##0 "€"'
    label(22, "Mi zona horaria (UTC)")
    cr["C22"] = "+1"
    label(23, "Días hacia atrás (after:)")
    cr["C23"] = 7
    label(24, "Hoy (se calcula sola)")
    cr["C24"] = "=TODAY()"
    cr["C24"].number_format = DATE
    cr["C24"].fill = CALC
    label(25, "Fecha after: (AAAA-MM-DD)")
    cr["C25"] = '=YEAR(C24-C23)&"-"&RIGHT("0"&MONTH(C24-C23),2)&"-"&RIGHT("0"&DAY(C24-C23),2)'
    cr["C25"].fill = CALC
    for row in (21, 22, 23):
        cr.cell(row=row, column=3).fill = INPUT
    cr["B27"] = "Ejemplo inventado: el sueldo mínimo es un objetivo personal de Dani, no un dato de mercado."
    cr["B27"].font = MUTED
    cr["E5"].alignment = cr["E10"].alignment = WRAP

    # ── Generador X-ray ──
    gx = wb.create_sheet("Generador X-ray")
    widths(gx, {"A": 18, "B": 52, "C": 110, "D": 18, "E": 44})
    gx["A1"] = "Generador de búsquedas X-ray · una por ATS"
    gx["A1"].font = TITLE
    gx["A2"] = "La columna C se escribe sola con la pestaña Criterios. D abre Google con after: de hace N días (Criterios!C23)."
    gx["A2"].font = MUTED
    header(gx, 4, ["ATS", "B · site:", "C · Búsqueda (se escribe sola)", "D · Enlace", "Notas"])
    for i, (name, site, note) in enumerate(ATS):
        row = 5 + i
        gx.cell(row=row, column=1, value=name).font = BOLD
        gx.cell(row=row, column=2, value=site).fill = INPUT
        gx.cell(row=row, column=3, value=f'=B{row}&" "&Criterios!$E$10&" remote "&Criterios!$E$14&" "&Criterios!$E$19').fill = CALC
        q = f'C{row}&" after:"&Criterios!$C$25'
        enc = f'SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE({q},"%","%25"),"&","%26"),"#","%23")," ","+"),"""","%22"),":","%3A")'
        link = gx.cell(row=row, column=4, value=f'=HYPERLINK("https://www.google.com/search?q="&{enc},"Abrir en Google")')
        link.font = LINK
        link.fill = CALC
        gx.cell(row=row, column=5, value=note).alignment = WRAP
        for c in range(1, 6):
            gx.cell(row=row, column=c).border = BOX
            gx.cell(row=row, column=c).alignment = Alignment(wrap_text=True, vertical="top")
        gx.row_dimensions[row].height = 48
    r0 = 5 + len(ATS) + 1
    extras = [
        ("Señal de contratación internacional", '("employer of record" OR EOR OR contractor) Spain remote'),
        ("Solo ofertas que nombran España", 'remote ("Spain" OR "España") -"US only"'),
        ("Sueldo publicado", '("salary range" OR "€" OR "EUR") remote EMEA'),
    ]
    gx.cell(row=r0, column=1, value="Añadidos útiles").font = SUB
    for j, (k, v) in enumerate(extras):
        gx.cell(row=r0 + 1 + j, column=1, value=k).alignment = WRAP
        gx.cell(row=r0 + 1 + j, column=3, value=f"Añade a cualquier fila: {v}")
        gx.row_dimensions[r0 + 1 + j].height = 30

    # ── Bolsas ──
    bo = wb.create_sheet("Bolsas")
    widths(bo, {"A": 22, "B": 40, "C": 34, "D": 44, "E": 10, "F": 60})
    bo["A1"] = "Bolsas de empleo remoto (directorio completo en directorio-bolsas-remotas.csv)"
    bo["A1"].font = TITLE
    header(bo, 3, ["Bolsa", "Enlace", "Filtro de ubicación", "Feed / alertas", "¿La uso?", "Mi feed (pega aquí la URL .rss)"])
    for i, b in enumerate(BOARDS[:10]):
        row = 4 + i
        vals = [b[0], b[1], b[3], b[4], None, None]
        for c, v in enumerate(vals, start=1):
            cell = bo.cell(row=row, column=c, value=v)
            cell.border = BOX
            cell.alignment = Alignment(wrap_text=True, vertical="top")
        bo.cell(row=row, column=5).fill = INPUT
        bo.cell(row=row, column=6).fill = INPUT
        bo.row_dimensions[row].height = 32
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    bo.add_data_validation(dv)
    dv.add("E4:E13")

    # ── Ofertas ──
    of = wb.create_sheet("Ofertas")
    cols = {"A": 4, "B": 46, "C": 18, "D": 13, "E": 40, "F": 12, "G": 7, "H": 15, "I": 16, "J": 22, "K": 9, "L": 9, "M": 9, "N": 9, "O": 9, "P": 9, "Q": 10, "R": 12, "S": 14, "T": 14, "U": 14, "V": 40}
    widths(of, cols)
    of["A1"] = "Ofertas · una fila por oferta (las 20 primeras son el ejemplo inventado de Dani)"
    of["A1"].font = TITLE
    of["A2"] = "Amarillo = lo rellenas tú. País o idioma «No» descarta. A = ≥ 75 puntos y < 14 días."
    of["A2"].font = MUTED
    heads = ["#", "Enlace de la oferta", "Empresa", "Duplicado", "Título", "Publicada", "Días", "ATS", "Fuente", "Ubicación", "País admitido", "Idioma ok", "Título encaja", "Zona horaria ok", "Seniority ok", "Sueldo publicado", "Puntuación", "Prioridad", "Próxima acción", "Candidatura enviada", "Estado", "Notas"]
    header(of, 4, heads)
    of.row_dimensions[4].height = 34
    last = 5 + 199  # 200 filas preparadas
    for i in range(200):
        row = 5 + i
        o = OFFERS[i] if i < len(OFFERS) else None
        of.cell(row=row, column=1, value=i + 1)
        if o:
            of.cell(row=row, column=2, value=o[2])
            of.cell(row=row, column=3, value=o[0])
            of.cell(row=row, column=5, value=o[1])
            of.cell(row=row, column=6, value=f"=Criterios!$C$24-{o[3]}")
            of.cell(row=row, column=9, value=o[4])
            of.cell(row=row, column=10, value=o[5])
            for k, v in enumerate(o[6:12]):
                of.cell(row=row, column=11 + k, value=v)
            of.cell(row=row, column=21, value="Por solicitar" if EXPECTED[i] == "A" else ("Duplicada" if EXPECTED[i] == "DUP" else ("Descartada" if EXPECTED[i] == "Descartada" else "Guardada")))
            of.cell(row=row, column=22, value=o[12])
        of.cell(row=row, column=4, value=f'=IF(B{row}="","",IF(COUNTIF($B$5:B{row},B{row})>1,"DUPLICADO",""))')
        of.cell(row=row, column=7, value=f'=IF(F{row}="","",Criterios!$C$24-F{row})')
        of.cell(row=row, column=8, value=(
            f'=IF(B{row}="","",IF(ISNUMBER(SEARCH("greenhouse",B{row})),"Greenhouse",IF(ISNUMBER(SEARCH("lever.co",B{row})),"Lever",IF(ISNUMBER(SEARCH("ashbyhq",B{row})),"Ashby",'
            f'IF(ISNUMBER(SEARCH("workable",B{row})),"Workable",IF(ISNUMBER(SEARCH("smartrecruiters",B{row})),"SmartRecruiters",IF(ISNUMBER(SEARCH("teamtailor",B{row})),"Teamtailor",'
            f'IF(ISNUMBER(SEARCH("personio",B{row})),"Personio",IF(ISNUMBER(SEARCH("recruitee",B{row})),"Recruitee",IF(ISNUMBER(SEARCH("breezy",B{row})),"Breezy","Otro / bolsa"))))))))))'
        ))
        of.cell(row=row, column=17, value=f'=IF(B{row}="","",IF(OR(K{row}="No",L{row}="No"),0,IF(M{row}="Sí",40,0)+IF(N{row}="Sí",30,0)+IF(O{row}="Sí",15,0)+IF(P{row}="Sí",15,0)))')
        of.cell(row=row, column=18, value=f'=IF(B{row}="","",IF(D{row}<>"","DUP",IF(Q{row}=0,"Descartada",IF(AND(Q{row}>=75,G{row}<14),"A",IF(Q{row}>=50,"B","C")))))')
        of.cell(row=row, column=19, value=f'=IF(T{row}<>"","Seguimiento "&TEXT(WORKDAY(T{row},7),"dd/mm"),IF(R{row}="A",Criterios!$C$24,IF(R{row}="B",WORKDAY(Criterios!$C$24,2),"")))')
        for c in (2, 3, 5, 6, 9, 10, 11, 12, 13, 14, 15, 16, 20, 21, 22):
            of.cell(row=row, column=c).fill = INPUT
        for c in (4, 7, 8, 17, 18, 19):
            of.cell(row=row, column=c).fill = CALC
        for c in (6, 19, 20):
            of.cell(row=row, column=c).number_format = DATE
        if i >= len(OFFERS):
            of.cell(row=row, column=1).font = Font(color="9A96AD")
    yn = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    st = DataValidation(type="list", formula1='"Guardada,Por solicitar,Solicitada,Entrevista,Oferta,Rechazada,Descartada,Duplicada,Archivada"', allow_blank=True)
    of.add_data_validation(yn)
    of.add_data_validation(st)
    yn.add(f"K5:P{last}")
    st.add(f"U5:U{last}")
    of.conditional_formatting.add(f"R5:R{last}", CellIsRule(operator="equal", formula=['"A"'], fill=PatternFill("solid", fgColor="D7F2EA"), font=Font(bold=True, color="0B7A6B")))
    of.conditional_formatting.add(f"R5:R{last}", CellIsRule(operator="equal", formula=['"B"'], fill=PatternFill("solid", fgColor="FFF0CC")))
    of.conditional_formatting.add(f"D5:D{last}", CellIsRule(operator="equal", formula=['"DUPLICADO"'], fill=PatternFill("solid", fgColor="FDE2E0"), font=Font(bold=True, color="B3261E")))
    of.conditional_formatting.add(f"G5:G{last}", FormulaRule(formula=[f'AND(ISNUMBER(G5),G5>=14)'], font=Font(bold=True, color="B3261E")))
    of.freeze_panes = "C5"
    of.auto_filter.ref = f"A4:V{last}"

    # ── Panel ──
    pa = wb.create_sheet("Panel")
    widths(pa, {"A": 3, "B": 34, "C": 14, "D": 4, "E": 22, "F": 14, "G": 4, "H": 22, "I": 14})
    pa["B2"] = "Panel · míralo los viernes"
    pa["B2"].font = TITLE
    rng = f"Ofertas!$R$5:$R${last}"
    header(pa, 4, ["Prioridad", "Ofertas"], col0=2)
    for j, k in enumerate(["A", "B", "C", "Descartada", "DUP"]):
        pa.cell(row=5 + j, column=2, value=k)
        pa.cell(row=5 + j, column=3, value=f'=COUNTIF({rng},B{5 + j})').fill = CALC
    pa["B10"] = "Total registradas"
    pa["B10"].font = BOLD
    pa["C10"] = f'=COUNTA(Ofertas!$B$5:$B${last})'
    pa["B11"] = "Candidaturas enviadas"
    pa["C11"] = f'=COUNT(Ofertas!$T$5:$T${last})'
    pa["B12"] = "Puntuación media (sin descartadas)"
    pa["C12"] = f'=IFERROR(AVERAGEIF(Ofertas!$Q$5:$Q${last},">0"),0)'
    pa["C12"].number_format = "0"
    pa["B13"] = "% con país admitido"
    pa["C13"] = f'=IFERROR(COUNTIF(Ofertas!$K$5:$K${last},"Sí")/COUNTA(Ofertas!$K$5:$K${last}),0)'
    pa["C13"].number_format = "0%"
    pa["B14"] = "Más de 14 días sin candidatura (archivar)"
    pa["C14"] = f'=COUNTIFS(Ofertas!$G$5:$G${last},">=14",Ofertas!$T$5:$T${last},"")'
    for rr in range(10, 15):
        pa.cell(row=rr, column=3).fill = CALC

    header(pa, 4, ["Fuente", "Ofertas"], col0=5)
    for j, k in enumerate(["X-ray Google", "Alerta Google", "Himalayas", "We Work Remotely", "Wellfound", "Remotive", "HiringCafe", "Otra"]):
        pa.cell(row=5 + j, column=5, value=k)
        pa.cell(row=5 + j, column=6, value=f'=COUNTIF(Ofertas!$I$5:$I${last},E{5 + j})').fill = CALC
    header(pa, 4, ["ATS", "Ofertas"], col0=8)
    for j, (k, _, _) in enumerate(ATS):
        pa.cell(row=5 + j, column=8, value=k)
        pa.cell(row=5 + j, column=9, value=f'=COUNTIF(Ofertas!$H$5:$H${last},H{5 + j})').fill = CALC

    ch = BarChart()
    ch.type = "col"
    ch.title = "Ofertas por prioridad"
    ch.y_axis.title = "Ofertas"
    ch.add_data(Reference(pa, min_col=3, min_row=4, max_row=9), titles_from_data=True)
    ch.set_categories(Reference(pa, min_col=2, min_row=5, max_row=9))
    ch.height, ch.width = 7, 12
    pa.add_chart(ch, "B17")
    ch2 = BarChart()
    ch2.type = "bar"
    ch2.title = "Ofertas por fuente"
    ch2.add_data(Reference(pa, min_col=6, min_row=4, max_row=12), titles_from_data=True)
    ch2.set_categories(Reference(pa, min_col=5, min_row=5, max_row=12))
    ch2.height, ch2.width = 7, 12
    pa.add_chart(ch2, "F17")

    wb["Criterios"].sheet_properties.tabColor = "FFB547"
    wb["Ofertas"].sheet_properties.tabColor = GREEN
    path = OUT / "mercado-oculto-buscador.xlsx"
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  2 · Directorio de bolsas
# ══════════════════════════════════════════════════════════
# nombre, enlace, perfiles, filtro de ubicación, feed / alertas, coste para quien busca
BOARDS = [
    ("Himalayas", "https://himalayas.app/jobs/countries/spain", "Todos (tech, CS, ventas, marketing, operaciones)", "País y zona horaria en cada oferta; páginas por país", "RSS https://himalayas.app/jobs/rss · alertas (Free semanal, Plus diaria)", "Free · Plus 9 $/mes · Max 29 $/mes"),
    ("We Work Remotely", "https://weworkremotely.com/", "Programación, soporte, ventas y marketing, diseño, producto", "Región (Anywhere in the World, Europe Only, EMEA Only…) y países admitidos en cada oferta", "RSS por categoría: https://weworkremotely.com/categories/remote-sales-and-marketing-jobs.rss (cambia la categoría)", "Gratis"),
    ("Wellfound", "https://wellfound.com/candidates/remote", "Startups: producto, ingeniería, ventas, operaciones", "Solo remoto, tu zona horaria y si aceptas horario de EE. UU. (en el perfil)", "Alertas desde el perfil", "Gratis"),
    ("Remotive", "https://remotive.com/", "Tech, CS, ventas, marketing, producto, datos", "Ubicación admitida en cada oferta", "RSS por categoría: https://remotive.com/remote-jobs/feed/customer-service (API con 24 h de retraso, máx. 4 consultas/día)", "Gratis"),
    ("HiringCafe", "https://hiringcafe.com/", "Todos: reúne ofertas de las webs de empleo de las empresas", "Remoto, sueldo, empresa", "Búsquedas guardadas", "Gratis"),
    ("Working Nomads", "https://www.workingnomads.com/jobs", "Desarrollo, marketing, soporte, diseño, gestión", "Por región y país (Jobs by Location)", "Alertas por correo: https://www.workingnomads.com/subscribe", "Gratis · Premium de pago"),
    ("Jobicy", "https://jobicy.com/", "Tech, marketing, soporte, finanzas", "Ubicación (geo) y sector", "RSS https://jobicy.com/feed/job_feed · constructor de feeds en https://jobicy.com/jobs-rss-feed", "Gratis"),
    ("Jobspresso", "https://jobspresso.co/", "Desarrollo, marketing, soporte, diseño", "Ubicación en cada oferta", "RSS https://jobspresso.co/feed/?post_type=job_listing", "Gratis"),
    ("NoDesk", "https://nodesk.co/remote-jobs/", "Tech y no tech, empresas remotas", "Región en cada oferta", "RSS https://nodesk.co/remote-jobs/index.xml", "Gratis"),
    ("EU Remote Jobs", "https://euremotejobs.com/", "Ofertas remotas abiertas a Europa", "Solo Europa", "Alertas por correo", "Gratis"),
    ("Remote Rocketship", "https://www.remoterocketship.com/", "Tech, ventas, CS: ofertas de las webs de las empresas", "País y zona horaria", "Alertas (plan de pago)", "Gratis con límites · plan de pago"),
    ("Remote OK", "https://remoteok.com/", "Tech, marketing, ventas", "Región en cada oferta", "Web (su antiguo feed RSS ya no responde)", "Gratis"),
    ("Welcome to the Jungle", "https://www.welcometothejungle.com/es/jobs", "Startups y scale-ups europeas", "Filtro de teletrabajo y país", "Alertas", "Gratis"),
    ("Get on Board", "https://www.getonbrd.com/", "Tech en LatAm y España", "Filtro remoto y país", "Alertas", "Gratis"),
    ("Tecnoempleo", "https://www.tecnoempleo.com/", "Tech en España", "Filtro de teletrabajo", "Alertas por correo", "Gratis"),
    ("4 Day Week", "https://4dayweek.io/", "Tech con semana de 4 días o jornada reducida", "Filtro remoto y región", "Alertas por correo", "Gratis"),
]


def build_boards_csv():
    path = OUT / "directorio-bolsas-remotas.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Bolsa", "Enlace", "Para qué perfiles", "Filtro de ubicación", "Feed RSS o alertas", "Coste para quien busca", "Comprobado"])
        for b in BOARDS:
            w.writerow([*b, "2026-12-04"])
    return path


# ══════════════════════════════════════════════════════════
#  3 · OPML
# ══════════════════════════════════════════════════════════
FEEDS = {
    "We Work Remotely": [
        ("WWR · Sales and Marketing", "https://weworkremotely.com/categories/remote-sales-and-marketing-jobs.rss"),
        ("WWR · Customer Support", "https://weworkremotely.com/categories/remote-customer-support-jobs.rss"),
        ("WWR · Product", "https://weworkremotely.com/categories/remote-product-jobs.rss"),
        ("WWR · Programming", "https://weworkremotely.com/categories/remote-programming-jobs.rss"),
        ("WWR · Design", "https://weworkremotely.com/categories/remote-design-jobs.rss"),
        ("WWR · Management and Finance", "https://weworkremotely.com/categories/remote-management-and-finance-jobs.rss"),
    ],
    "Remotive": [
        ("Remotive · Customer Service", "https://remotive.com/remote-jobs/feed/customer-service"),
        ("Remotive · Sales", "https://remotive.com/remote-jobs/feed/sales"),
        ("Remotive · Marketing", "https://remotive.com/remote-jobs/feed/marketing"),
        ("Remotive · Product", "https://remotive.com/remote-jobs/feed/product"),
    ],
    "Himalayas": [("Himalayas · todas", "https://himalayas.app/jobs/rss")],
    "Otras": [
        ("Jobicy", "https://jobicy.com/feed/job_feed"),
        ("NoDesk", "https://nodesk.co/remote-jobs/index.xml"),
    ],
}


def build_opml():
    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<opml version="2.0">', "  <head>", "    <title>Feeds de empleo remoto · 45 MIN CHALLENGE (ActiveXRemote)</title>", "    <dateCreated>Fri, 04 Dec 2026 09:00:00 GMT</dateCreated>", "  </head>", "  <body>"]
    for folder, items in FEEDS.items():
        lines.append(f'    <outline text="{escape(folder)}" title="{escape(folder)}">')
        for t, u in items:
            lines.append(f'      <outline type="rss" text="{escape(t)}" title="{escape(t)}" xmlUrl="{escape(u)}" />')
        lines.append("    </outline>")
    lines += ["  </body>", "</opml>", ""]
    path = OUT / "feeds-empleo-remoto.opml"
    path.write_text("\n".join(lines), encoding="utf-8")
    return path


# ══════════════════════════════════════════════════════════
#  4 · Chuleta de X-ray
# ══════════════════════════════════════════════════════════
PROFILES = [
    ("Customer Success", '"customer success manager" OR "customer success lead" OR "CSM"'),
    ("Ventas", '"account executive" OR "sales development representative" OR SDR'),
    ("Marketing", '"growth marketing manager" OR "content marketing manager" OR "product marketing manager"'),
    ("Producto", '"product manager" OR "senior product manager" OR "product owner"'),
    ("Desarrollo", '"backend engineer" OR "frontend engineer" OR "full stack engineer"'),
    ("Datos", '"data analyst" OR "analytics engineer" OR "data scientist"'),
    ("Diseño", '"product designer" OR "UX designer" OR "UI designer"'),
    ("Operaciones", '"operations manager" OR "business operations" OR "revenue operations"'),
]
REGION = "remote (EMEA OR Europe OR Spain OR CET)"
EXC = '-"US only" -"United States only" -hybrid'


def build_cheatsheet():
    gh, lv, ab = ATS[0][1], ATS[1][1], ATS[2][1]
    out = [
        "# Chuleta de búsquedas X-ray en los ATS (45 MIN CHALLENGE · PRO)",
        "",
        "ActiveXRemote · Remote Professional · comprobado el 4 dic. 2026. Una búsqueda por ATS: Google recorta las búsquedas muy largas (el límite conocido es de 32 palabras, operadores incluidos).",
        "",
        "## 1. Operadores que funcionan en Google",
        "",
        "| Operador | Ejemplo | Qué hace |",
        "|---|---|---|",
        "| `site:` | `site:jobs.ashbyhq.com` | Solo ese dominio. Sin espacio después de los dos puntos. |",
        '| `"…"` | `"customer success manager"` | Frase exacta. |',
        "| `OR` | `(EMEA OR Europe)` | Una u otra. En mayúsculas. Agrupa con paréntesis. |",
        '| `-` | `-"US only"` | Excluye. Pegado a la palabra. |',
        "| `after:` | `after:2026-11-27` | Páginas actualizadas después de esa fecha (documentado por Google). |",
        "| `before:` | `before:2026-12-01` | Antes de esa fecha. Combínalo con after: para un intervalo. |",
        "| Menú de fecha | Herramientas › Cualquier fecha › Última semana | Lo mismo sin escribirlo (no viaja en el enlace). |",
        "",
        "## 2. Los dominios de los ATS",
        "",
        "| ATS | site: | Notas |",
        "|---|---|---|",
    ]
    for name, site, note in ATS:
        out.append(f"| {name} | `{site}` | {note} |")
    out += [
        "| Workday | `site:myworkdayjobs.com` | Grandes empresas; muchas ofertas no son remotas. |",
        "| Jobvite | `site:jobs.jobvite.com` | Empresas medianas de EE. UU. |",
        "| BambooHR | `site:bamboohr.com/careers` | Pymes (subdominio por empresa). |",
        "",
        "## 3. 24 búsquedas listas (8 perfiles × Greenhouse, Lever, Ashby)",
        "",
        f"Región usada: `{REGION}` · Exclusiones: `{EXC}`. Cambia los títulos y la región por los tuyos y añade `after:AAAA-MM-DD`.",
        "",
    ]
    for prof, titles in PROFILES:
        out.append(f"### {prof}")
        out.append("")
        for site in (gh, lv, ab):
            out.append("```")
            out.append(f"{site} ({titles}) {REGION} {EXC}")
            out.append("```")
        out.append("")
    out += [
        "## 4. Enlaces públicos (JSON) de cada empresa",
        "",
        "Ábrelos en el navegador y busca con Ctrl/Cmd + F (Remote, Spain, EMEA). Son públicos y están pensados para mostrar ofertas; no hace falta ningún robot.",
        "",
        "```",
        "Greenhouse  https://boards-api.greenhouse.io/v1/boards/NOMBRE/jobs",
        "Lever       https://api.lever.co/v0/postings/NOMBRE?mode=json",
        "Lever (UE)  https://api.eu.lever.co/v0/postings/NOMBRE?mode=json",
        "Ashby       https://api.ashbyhq.com/posting-api/job-board/NOMBRE   (incluye isRemote y workplaceType)",
        "```",
        "",
        "NOMBRE es lo que va detrás del dominio en cualquier oferta de esa empresa: job-boards.greenhouse.io/**nuboanalytics**/jobs/4810235 (empresa ficticia).",
        "",
        "## 5. Cómo descubrir el ATS de una empresa",
        "",
        "1. Abre su web › Careers / Jobs / Trabaja con nosotros › pulsa una oferta.",
        "2. Mira la dirección: si cambia a job-boards.greenhouse.io, jobs.lever.co, jobs.ashbyhq.com, apply.workable.com… ese es su ATS.",
        "3. Si la oferta se abre dentro de su web, mira el botón «Apply»: suele apuntar al ATS. O busca en el pie «Powered by…».",
        "4. Apúntalo en tu lista de 10 empresas objetivo con su enlace JSON (plan-mercado-oculto.md, sección 5).",
        "",
        "## 6. Añadidos que filtran mejor",
        "",
        "- Contratación internacional: `(\"employer of record\" OR EOR OR contractor) Spain`",
        "- Solo las que nombran tu país: `(\"Spain\" OR \"España\")`",
        "- Con sueldo publicado: `(\"salary range\" OR \"€\" OR EUR)`",
        "- Fuera híbridos y presenciales: `-hybrid -\"on-site\" -onsite`",
        "- No excluyas `-\"United States\"` a secas: muchas ofertas abiertas a Europa nombran también EE. UU.",
        "",
        "## 7. Alertas de Google",
        "",
        "google.com/alerts › pega la búsqueda (sin after:) › Mostrar opciones › Frecuencia: Como máximo una vez al día · Idioma: Inglés · Cantidad: Todos los resultados · Enviar a: tu correo o Feed RSS › Crear alerta. Una por ATS. Las alertas indexan menos que la búsqueda manual: son una red de seguridad.",
        "",
    ]
    path = OUT / "chuleta-xray-ats.md"
    path.write_text("\n".join(out), encoding="utf-8")
    return path


# ══════════════════════════════════════════════════════════
#  5 · Guía para leer una oferta remota (docx)
# ══════════════════════════════════════════════════════════
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths_cm=None):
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
        shade(c, VIOLET)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(9.5)
    if widths_cm:
        for row in t.rows:
            for i, w in enumerate(widths_cm):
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


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)

    h = doc.add_heading("Cómo leer una oferta remota antes de solicitarla", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    p.add_run("45 MIN CHALLENGE · ActiveXRemote · Remote Professional").bold = True
    doc.add_paragraph("Caso de ejemplo inventado: Dani Navas, Customer Success Manager en Valencia (UTC+1). Las citas de ofertas son ejemplos redactados para esta guía, no anuncios reales.")

    doc.add_heading("1. La ubicación: qué significa cada fórmula", 1)
    table(doc, ["La oferta dice", "Qué significa en la práctica", "¿Solicitas desde España?"], [
        ("Remote", "Por sí solo no dice nada: busca en el texto dónde contratan.", "Lee el resto antes de decidir."),
        ("Remote, US / Remote (United States)", "Remoto dentro de EE. UU.", "No."),
        ("Remote — EMEA / Europe", "Zona amplia; muchas empresas solo contratan en algunos países.", "Sí, si no hay una lista que excluya España."),
        ("Must be based in / must reside in …", "Requisito literal de residencia.", "Solo si estás en uno de esos países."),
        ("Anywhere in the World (WWR)", "Contratan en cualquier país.", "Sí; comprueba el horario."),
        ("Remote within CET ±2 / Remote (UTC+0 to UTC+3)", "Requisito de zona horaria, no de país.", "Sí (España peninsular es UTC+1 en invierno)."),
        ("Hybrid / On-site / In office X days", "No es remoto.", "Solo si vives cerca."),
        ("Remote-first, hubs in Madrid and Lisbon", "Remoto con oficinas opcionales.", "Sí."),
    ], [5, 6.5, 4.5])

    doc.add_heading("2. Cómo contratan: la señal más útil", 1)
    table(doc, ["Lo que ves", "Qué suele implicar", "Pregunta para la primera llamada"], [
        ("«We hire through an employer of record (EOR)»", "Te contratan con nómina local a través de un tercero que es empleador legal en tu país.", "¿Qué EOR usáis y en qué países tenéis ya personas?"),
        ("«Contractor» / «B2B contract»", "Facturas como autónomo; tú gestionas impuestos y Seguridad Social.", "¿Contrato indefinido como contractor o por proyecto? ¿En qué moneda pagáis?"),
        ("«We have an entity in Spain»", "Contrato laboral español directo.", "¿Convenio y vacaciones según el contrato español?"),
        ("No dice nada", "Pregúntalo: es una pregunta normal en remoto internacional.", "¿Cómo contratáis a personas que viven en España?"),
    ], [5, 6, 5])
    note(doc, "Información orientativa, no asesoramiento legal ni fiscal. Las condiciones de cada forma de contratación (EOR, autónomo, contrato local) cambian con la normativa y con tu situación: consúltalo con un profesional antes de firmar.")

    doc.add_heading("3. El solape horario: haz la cuenta", 1)
    table(doc, ["La oferta pide", "En Valencia (UTC+1, invierno)", "¿Te encaja?"], [
        ("4 h de solape con US Eastern (9:00–13:00 ET)", "15:00–19:00", "Depende de tu horario: anótalo en la columna «Zona horaria ok»."),
        ("Core hours 10:00–15:00 CET", "10:00–15:00", "Sí."),
        ("Overlap with Pacific Time (9:00–12:00 PT)", "18:00–21:00", "Normalmente, no."),
        ("UTC+0 to UTC+3", "Dentro del rango", "Sí."),
    ], [6, 4.5, 5.5])
    doc.add_paragraph("Recuerda los cambios de hora: Europa y EE. UU. no cambian el mismo día, y durante unas semanas al año la diferencia es una hora menor.")

    doc.add_heading("4. Señales de oferta que no merece tu tiempo", 1)
    for x in [
        "Publicada hace más de 30 días y sin cambios: muchas siguen abiertas sin proceso activo.",
        "La misma oferta repetida en muchas ciudades sin decir dónde contratan.",
        "Pide pagar algo, instalar software o mandar documentos de identidad antes de una entrevista: no sigas.",
        "Correo de contacto genérico (gmail.com, outlook.com) para una «empresa internacional».",
        "Sueldo muy por encima de lo habitual sin explicar el puesto.",
        "El enlace de «Apply» no lleva al ATS ni a la web de la empresa.",
    ]:
        doc.add_paragraph(x, style="List Bullet")

    doc.add_heading("5. Antes de pulsar «Apply»: 6 comprobaciones", 1)
    table(doc, ["Comprobación", "Dónde lo miras", "En la hoja"], [
        ("¿Admite tu país?", "Ubicación y texto («must be based in»)", "País admitido"),
        ("¿Tienes el idioma que piden?", "Requirements", "Idioma ok"),
        ("¿Es tu título o un sinónimo real?", "Título y responsabilidades", "Título encaja"),
        ("¿Encaja el horario?", "Working hours / overlap", "Zona horaria ok"),
        ("¿Encaja tu seniority?", "Años de experiencia y alcance", "Seniority ok"),
        ("¿Publica el sueldo?", "Compensation / salary range", "Sueldo publicado"),
    ], [5, 6, 5])

    doc.add_heading("6. Rutina semanal (20 minutos al día)", 1)
    table(doc, ["Cuándo", "Qué", "Tiempo"], [
        ("Lunes, miércoles y viernes", "Búsquedas X-ray del Generador con after: de hace 3 días", "10 min"),
        ("Cada día", "Alertas de Google (etiqueta «Empleo · X-ray») y radar de feeds", "10 min"),
        ("Lunes", "Enlaces JSON de tus 10 empresas objetivo", "5 min"),
        ("Viernes", "Panel de la hoja; archivar lo de más de 14 días sin candidatura", "10 min"),
    ], [5, 9, 2])

    doc.add_heading("7. Normas", 1)
    doc.add_paragraph("Usa buscadores, feeds y enlaces públicos tal y como sus dueños los ofrecen. Nada de robots ni extracción masiva de páginas, y nada de automatizar LinkedIn (lo prohíben sus condiciones de uso). Remotive pide citar la fuente si compartes sus ofertas y no consultar su API más de 4 veces al día.")

    path = OUT / "guia-leer-ofertas-remotas.docx"
    doc.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  6 · Plan (la plantilla del vídeo)
# ══════════════════════════════════════════════════════════
PLAN = """# El mercado oculto · plan de búsqueda (45 MIN CHALLENGE · PRO)

Caso de ejemplo inventado: Dani Navas, Customer Success Manager (Valencia).
Sustituye cada línea por la tuya.

## 1. Mis criterios
Títulos en inglés (3–5, sinónimos reales del puesto):
Seniority (junior / mid / senior / lead):
Dónde puedo trabajar legalmente (países):
Mi zona horaria y el solape máximo que acepto:
Idiomas con nivel (los que puedo usar en una entrevista):
Sueldo bruto anual mínimo y moneda:
Descarto (palabras que eliminan la oferta):

## 2. Mis búsquedas X-ray (una por ATS)
- Greenhouse:
- Lever:
- Ashby:
- Workable / otro:
Filtro de fecha: after:AAAA-MM-DD (hace 7 días) o Herramientas › Cualquier fecha › Última semana.

## 3. Mis alertas (google.com/alerts)
- [ ] Greenhouse · como máximo una vez al día · Todos los resultados
- [ ] Lever
- [ ] Ashby

## 4. Mis bolsas y feeds
- Himalayas: país ___ · zona horaria ___ · alerta guardada [ ]
- We Work Remotely: categoría ___ · feed .rss ___
- Wellfound: solo remoto [ ] · zona horaria ___ · horario de EE. UU. sí/no
- Remotive: feed de categoría ___

## 5. Mis 10 empresas objetivo (enlace público del ATS)
| Empresa | ATS | Nombre en el ATS | Enlace JSON | Última revisión |
|---|---|---|---|---|

## 6. Registro (hoja mercado-oculto-buscador.xlsx › Ofertas)
- Ofertas registradas hoy:
- Prioridad A (≥ 75 y < 14 días):
- Candidaturas enviadas por la web de la empresa:

## 7. Rutina (20 minutos al día)
- L · X · V: búsquedas X-ray con after: de hace 3 días.
- Cada día: alertas y radar de feeds.
- Viernes: panel de la hoja y archivar lo de más de 14 días.
"""


def build_plan():
    path = OUT / "plan-mercado-oculto.md"
    path.write_text(PLAN, encoding="utf-8")
    return path


if __name__ == "__main__":
    for fn in (build_xlsx, build_boards_csv, build_opml, build_cheatsheet, build_docx, build_plan):
        print("✓", fn().relative_to(ROOT))
