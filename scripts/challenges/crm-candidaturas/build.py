#!/usr/bin/env python3
"""
Genera los descargables del challenge «Tu CRM de candidaturas: pipeline,
métricas y seguimientos que no se te olvidan» (45 MIN CHALLENGE 29 · Remote
Professional) en private/challenges/crm-candidaturas/.

    python3 scripts/challenges/crm-candidaturas/build.py

Caso de EJEMPLO, inventado: Dani Ortega (persona ficticia), Senior Product
Designer en Valencia que busca empleo en remoto en empresas de producto
europeas. Las 30 empresas de la lista también son inventadas; cualquier
parecido es casual. Los nombres de ATS (Greenhouse, Lever, Ashby, Workable,
Teamtailor, Personio) son herramientas reales y sólo indican por dónde se
envió la candidatura.

Archivos:
  1. crm-candidaturas.xlsx              Hoja para Google Sheets / Excel: pipeline, fechas de seguimiento en días
                                        laborables, embudo con tasas por etapa y por canal, semanas y gráficos.
  2. notion-candidaturas.csv            La misma base de datos, lista para Settings › Import › CSV en Notion.
  3. guia-notion-crm.md                 Propiedades, fórmulas (copiar y pegar), vistas y plantilla de Notion.
  4. recordatorios-seguimiento.gs       Apps Script: un correo cada mañana con los seguimientos que vencen.
  5. playbook-pipeline-candidaturas.docx Etapas con criterio de salida, cadencia, plantillas de seguimiento,
                                        diagnóstico por etapa y ritual semanal.
  6. prompts-revision-semanal.md        Prompts largos para la revisión semanal, los seguimientos y el post mortem.
  7. ritual-candidaturas.ics            Dos eventos recurrentes: 10 min diarios y la revisión de los viernes.
"""

from __future__ import annotations

import csv
import datetime as dt
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "crm-candidaturas"
OUT.mkdir(parents=True, exist_ok=True)

D = dt.date
TODAY = D(2026, 12, 4)  # viernes: día de la revisión semanal del ejemplo

STAGES = [
    ("Guardada", "La oferta encaja (≥ 70 % de requisitos), es remota de verdad para tu país y sabes la fecha límite o la has guardado hoy.", 2),
    ("Preparada", "CV adaptado a las palabras clave de la oferta, respuestas del formulario escritas y una persona de dentro buscada.", 2),
    ("Enviada", "Enviada por el mejor canal disponible, con fecha. Sale de aquí cuando responde una persona (no un correo automático).", 15),
    ("Screening", "Llamada con recruiter hecha o agendada. Sale con el siguiente paso confirmado por escrito.", 10),
    ("Entrevistas", "Entrevista con hiring manager o panel. Sale con invitación a prueba o a la ronda final.", 10),
    ("Prueba", "Caso, ejercicio o prueba técnica entregada dentro de plazo.", 10),
    ("Final", "Última ronda o referencias pedidas. Sale con oferta o con un no.", 10),
    ("Oferta", "Oferta por escrito con sueldo, tipo de contrato y fecha de inicio.", 5),
]
STATES = ["Activa", "Descartada", "Sin respuesta", "Retirada", "Aceptada"]
CHANNELS = ["Easy Apply", "Web / ATS", "Referencia", "Recruiter", "Red / evento"]
HOLIDAYS = [
    (D(2026, 12, 8), "Inmaculada Concepción"),
    (D(2026, 12, 25), "Navidad"),
    (D(2027, 1, 1), "Año Nuevo"),
    (D(2027, 1, 6), "Epifanía del Señor"),
    (D(2027, 3, 19), "San José (Comunitat Valenciana)"),
    (D(2027, 3, 26), "Viernes Santo"),
    (D(2027, 3, 29), "Lunes de Pascua (Comunitat Valenciana)"),
    (D(2027, 5, 1), "Fiesta del Trabajo"),
]
HOL = {h for h, _ in HOLIDAYS}
CAD = dict(s1=5, s2=10, close=5, after=5, saved=2)

# ── Las 30 candidaturas del ejemplo (empresas inventadas) ──
# empresa, puesto, canal, zona, ATS, sueldo publicado, encaje, guardada, enviada,
# etapa máxima, estado, último contacto, seguimientos hechos, notas
ROWS = [
    ("Nórdika", "Product Designer", "Easy Apply", "UE · CET ±2", "LinkedIn", "", 75, D(2026, 11, 2), D(2026, 11, 2), "Screening", "Descartada", D(2026, 11, 12), 0, "Screening bien; descartada por horario: pedían solape con EST."),
    ("Brisa Pay", "Senior Product Designer", "Easy Apply", "Europa", "LinkedIn", "", 80, D(2026, 11, 3), D(2026, 11, 3), "Enviada", "Sin respuesta", D(2026, 11, 3), 2, "Dos seguimientos sin respuesta."),
    ("Kumo Health", "UX Designer", "Easy Apply", "UE", "LinkedIn", "", 60, D(2026, 11, 4), D(2026, 11, 4), "Enviada", "Descartada", D(2026, 11, 6), 0, "Rechazo automático a las 48 h."),
    ("Tilo Learning", "Product Designer", "Easy Apply", "España", "LinkedIn", "", 70, D(2026, 11, 5), D(2026, 11, 5), "Enviada", "Sin respuesta", D(2026, 11, 5), 2, ""),
    ("Orbe Maps", "Senior UX/UI Designer", "Easy Apply", "EMEA", "LinkedIn", "", 65, D(2026, 11, 6), D(2026, 11, 6), "Enviada", "Sin respuesta", D(2026, 11, 6), 2, "Más de 500 solicitudes según la oferta."),
    ("Quilla", "Product Designer II", "Easy Apply", "UE", "LinkedIn", "", 70, D(2026, 11, 10), D(2026, 11, 10), "Enviada", "Descartada", D(2026, 11, 13), 0, ""),
    ("Sendai Labs", "Senior Product Designer", "Easy Apply", "Europa", "LinkedIn", "", 80, D(2026, 11, 11), D(2026, 11, 11), "Enviada", "Sin respuesta", D(2026, 11, 11), 2, ""),
    ("Pólux", "Design Systems Designer", "Easy Apply", "UE", "LinkedIn", "", 65, D(2026, 11, 13), D(2026, 11, 13), "Enviada", "Descartada", D(2026, 11, 19), 0, ""),
    ("Ferro Mobility", "Product Designer", "Easy Apply", "España", "LinkedIn", "", 70, D(2026, 11, 18), D(2026, 11, 18), "Enviada", "Activa", D(2026, 11, 18), 2, "Último seguimiento hecho el 02/12."),
    ("Marea Studio", "Senior Product Designer", "Easy Apply", "UE · CET ±2", "LinkedIn", "", 85, D(2026, 11, 20), D(2026, 11, 20), "Enviada", "Activa", D(2026, 11, 20), 1, "Seguimiento 1 enviado el 27/11."),
    ("Cobre Analytics", "Product Designer", "Easy Apply", "Europa", "LinkedIn", "", 70, D(2026, 11, 24), D(2026, 11, 24), "Enviada", "Activa", D(2026, 11, 24), 1, ""),
    ("Alba Insurtech", "UX Designer", "Easy Apply", "España", "LinkedIn", "", 65, D(2026, 12, 2), D(2026, 12, 2), "Enviada", "Activa", D(2026, 12, 2), 0, "El festivo del 8/12 mueve el seguimiento al 10/12."),
    ("Halden", "Senior Product Designer", "Web / ATS", "UE · CET ±2", "Greenhouse", "60–70 k€", 90, D(2026, 11, 25), D(2026, 11, 27), "Enviada", "Activa", D(2026, 11, 27), 0, "Job ID en la URL de Greenhouse."),
    ("Vantia", "Product Designer, Growth", "Web / ATS", "Europa", "Lever", "", 80, D(2026, 11, 24), D(2026, 11, 26), "Enviada", "Activa", D(2026, 11, 26), 0, ""),
    ("Tundra Games", "Senior UX Designer", "Web / ATS", "EMEA", "Ashby", "55–65 k€", 85, D(2026, 11, 3), D(2026, 11, 4), "Prueba", "Activa", D(2026, 12, 1), 0, "Prueba entregada el 01/12: rediseño del onboarding."),
    ("Rumbo Travel", "Product Designer", "Web / ATS", "España", "Workable", "38–45 k€", 75, D(2026, 11, 9), D(2026, 11, 9), "Screening", "Descartada", D(2026, 11, 20), 0, "Me retiré del proceso: banda por debajo de mi mínimo."),
    ("Zafiro HR", "Senior Product Designer", "Web / ATS", "UE", "Teamtailor", "", 75, D(2026, 11, 11), D(2026, 11, 12), "Enviada", "Sin respuesta", D(2026, 11, 12), 2, ""),
    ("Nimbo Cloud", "Product Designer", "Web / ATS", "Europa", "Personio", "", 70, D(2026, 11, 16), D(2026, 11, 16), "Enviada", "Descartada", D(2026, 11, 25), 0, ""),
    ("Atlas Commerce", "Senior Product Designer", "Web / ATS", "UE", "Greenhouse", "", 80, D(2026, 11, 16), D(2026, 11, 17), "Enviada", "Activa", D(2026, 11, 17), 2, ""),
    ("Delta Docs", "UX Designer", "Web / ATS", "Europa", "Lever", "", 65, D(2026, 11, 19), D(2026, 11, 19), "Enviada", "Descartada", D(2026, 11, 27), 0, ""),
    ("Pico Fintech", "Senior Product Designer", "Referencia", "UE · CET ±2", "Greenhouse", "65–75 k€", 90, D(2026, 11, 4), D(2026, 11, 5), "Final", "Activa", D(2026, 12, 3), 0, "Ronda final el 09/12. Referida por una diseñadora del equipo."),
    ("Faro Security", "Product Designer", "Referencia", "Europa", "Ashby", "", 85, D(2026, 11, 20), D(2026, 11, 23), "Screening", "Activa", D(2026, 12, 2), 0, "Entrevista con hiring manager el 10/12."),
    ("Bruma AI", "Senior Product Designer", "Referencia", "UE", "Lever", "", 85, D(2026, 11, 30), D(2026, 12, 1), "Enviada", "Activa", D(2026, 12, 1), 0, ""),
    ("Selva Foods", "Lead Product Designer", "Recruiter", "Europa", "Workable", "", 70, D(2026, 11, 10), D(2026, 11, 10), "Entrevistas", "Descartada", D(2026, 11, 26), 0, "Buscaban más experiencia en research."),
    ("Lumora", "Senior Product Designer · Payments", "Referencia", "Europa · remoto", "Greenhouse", "", 90, D(2026, 12, 3), None, "Guardada", "Activa", None, 0, "Buscar referencia en el equipo de Payments (challenge 30)."),
    ("Ícaro Energy", "Product Designer", "Web / ATS", "UE", "Teamtailor", "", 75, D(2026, 12, 2), None, "Preparada", "Activa", None, 0, "CV adaptado; falta la pregunta del formulario."),
    ("Kairo Legal", "Senior UX Designer", "Easy Apply", "España", "LinkedIn", "", 70, D(2026, 12, 1), None, "Guardada", "Activa", None, 0, ""),
    ("Oasis Health", "Product Designer", "Web / ATS", "Europa", "Ashby", "", 80, D(2026, 12, 3), None, "Preparada", "Activa", None, 0, ""),
    ("Lince Data", "Senior Product Designer", "Referencia", "UE", "Greenhouse", "", 85, D(2026, 12, 4), None, "Guardada", "Activa", None, 0, "Hay una exalumna de mi máster en el equipo."),
    ("Trébol Commerce", "Product Designer", "Web / ATS", "Alemania", "Personio", "", 70, D(2026, 11, 30), None, "Guardada", "Retirada", None, 0, "Pedían 3 días de oficina en Múnich."),
]
N = len(ROWS)
STAGE_N = {s[0]: i + 1 for i, s in enumerate(STAGES)}


# ── Las mismas cuentas que hace la hoja, para comprobarla ──
def workday(d0: dt.date, n: int) -> dt.date:
    d = d0
    while n > 0:
        d += dt.timedelta(days=1)
        if d.weekday() < 5 and d not in HOL:
            n -= 1
    return d


def plan(r):
    emp, _p, _c, _z, _a, _s, _e, saved, sent, stage, state, last, done, _n = r
    k = STAGE_N[stage]
    s1 = workday(sent, CAD["s1"]) if sent else None
    s2 = workday(sent, CAD["s2"]) if sent else None
    if state != "Activa":
        return "—", None, "", s1, s2
    if k <= 2:
        act, nxt = "Enviar la candidatura", workday(saved, CAD["saved"])
    elif k == 3:
        act = ["Seguimiento 1", "Seguimiento 2", "Cerrar: Sin respuesta"][min(done, 2)]
        nxt = [s1, s2, workday(s2, CAD["close"])][min(done, 2)]
    elif k == 8:
        act, nxt = "Responder a la oferta", workday(last, CAD["after"])
    else:
        act, nxt = "Seguir tras la entrevista", workday(last, CAD["after"])
    if nxt < TODAY:
        al = "Vencido"
    elif nxt == TODAY:
        al = "Hoy"
    elif nxt <= workday(TODAY, 2):
        al = "Próximo"
    else:
        al = "OK"
    return act, nxt, al, s1, s2


def funnel():
    reached = [sum(1 for r in ROWS if STAGE_N[r[9]] >= k) for k in range(1, 9)]
    by_ch = {}
    for ch in CHANNELS:
        sent = sum(1 for r in ROWS if r[2] == ch and STAGE_N[r[9]] >= 3)
        scr = sum(1 for r in ROWS if r[2] == ch and STAGE_N[r[9]] >= 4)
        itv = sum(1 for r in ROWS if r[2] == ch and STAGE_N[r[9]] >= 5)
        by_ch[ch] = (sent, scr, itv)
    return reached, by_ch


# ── Estilos ──
NAVY = "1F2A44"
NOTION = "191919"
GREEN = "188038"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=NAVY)
CALC = PatternFill("solid", fgColor="F3F2F8")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=NAVY)
SUB = Font(bold=True, size=12, color=NAVY)
GREY_I = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")
PCT = "0%"
DATE = "DD/MM/YYYY"
FIRST, LAST = 5, 204  # filas de datos con fórmulas preparadas (200 candidaturas)
FEST = "Config!$H$6:$H$25"
HOY = "Config!$C$23"


def header(ws, row, labels, col0=1, fill=HEAD):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = fill
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def rng(col: str) -> str:
    return f"Candidaturas!${col}${FIRST}:${col}${LAST}"


def build_xlsx():
    wb = Workbook()

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 30
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Tu CRM de candidaturas · pipeline, métricas y seguimientos"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Remote Professional · Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer (persona y empresas ficticias). Sustituye los datos por los tuyos."
    ws["B3"].font = GREY_I
    rows = [
        ("Cómo se usa", ""),
        ("0 · Ábrelo en Google Sheets", "drive.google.com › Nuevo › Subir archivo › crm-candidaturas.xlsx › Abrir con Hojas de cálculo de Google › Archivo › Guardar como Hojas de cálculo de Google. Así funcionan los gráficos, el formato condicional y el script de recordatorios."),
        ("1 · Config", "Revisa las etapas y su criterio de salida, la cadencia (+5 y +10 días laborables), tus festivos (columna H) y los objetivos. En «Fecha de hoy» (C23) el ejemplo usa el 04/12/2026: escribe =HOY() (o =TODAY()) cuando metas tus datos."),
        ("2 · Candidaturas", "Una fila por oferta. Rellena lo amarillo. «Etapa» es la etapa MÁS ALTA a la que llegaste y no se baja nunca; «Estado» dice si sigue viva (Activa) o cómo terminó. Así el embudo no miente cuando llegan los noes."),
        ("3 · Seguimientos", "Seguimiento 1 y 2 se calculan con WORKDAY (DIA.LAB) desde la fecha de envío, saltando los festivos de Config. Cuando envíes un seguimiento, suma 1 en «Seg. hechos». «Próxima acción», «Fecha próxima» y «Alerta» se recalculan solas."),
        ("4 · Embudo", "Tasa de conversión por etapa y por canal, y un diagnóstico de dónde fallas. Mira primero el paso Enviada → Screening: si es bajo, el problema está antes de la entrevista (CV, encaje o canal)."),
        ("5 · Semanas", "Candidaturas enviadas y guardadas por semana contra tu objetivo. Escribe cada viernes el único cambio que pruebas la semana siguiente."),
        ("6 · Revisión", "El ritual de los viernes en 30 minutos, paso a paso."),
        ("7 · Recordatorios", "Extensiones › Apps Script › pega recordatorios-seguimiento.gs › ejecuta crearDisparador una vez. Cada mañana te llega un correo con lo vencido y lo de hoy."),
        ("", ""),
        ("Leyenda de colores", ""),
        ("Amarillo", "Celda de entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques. Copia la fila entera si necesitas más de 200."),
        ("", ""),
        ("Avisos", "Los umbrales de diagnóstico son reglas de trabajo de este challenge, no estadísticas de mercado. Mide 4 semanas con tus datos y ajústalos. Guarda sólo lo necesario de cada oferta y de las personas con las que hablas."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        a.font = BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        if v == "" and k:
            a.font = SUB
        ws.row_dimensions[r].height = 34 if len(v) > 100 else 18
        r += 1

    # ── 2. Config ──
    cf = wb.create_sheet("Config")
    for col, w in zip("ABCDEFGHI", [3, 46, 70, 14, 3, 18, 3, 14, 34]):
        cf.column_dimensions[col].width = w
    cf["B2"] = "Config (amarillo = entrada)"
    cf["B2"].font = TITLE
    cf["B4"] = "Etapas del pipeline y criterio de salida"
    cf["B4"].font = SUB
    header(cf, 5, ["Etapa", "Criterio de salida (pasa a la siguiente cuando…)", "Máx. días lab. en la etapa"], col0=2)
    for i, (s, crit, mx) in enumerate(STAGES):
        rr = 6 + i
        for c, v in ((2, s), (3, crit), (4, mx)):
            cell = cf.cell(row=rr, column=c, value=v)
            cell.fill = INPUT
            cell.border = BOX
            cell.alignment = WRAP
        cf.row_dimensions[rr].height = 30
    cf["F4"] = "Estados"
    cf["F4"].font = SUB
    for i, s in enumerate(STATES):
        cell = cf.cell(row=6 + i, column=6, value=s)
        cell.border = BOX
    cf["F12"] = "Canales"
    cf["F12"].font = SUB
    for i, s in enumerate(CHANNELS):
        cell = cf.cell(row=13 + i, column=6, value=s)
        cell.fill = INPUT
        cell.border = BOX
    cf["B16"] = "Cadencia de seguimiento"
    cf["B16"].font = SUB
    cad = [
        (17, "Seguimiento 1 · días laborables desde el envío", CAD["s1"]),
        (18, "Seguimiento 2 · días laborables desde el envío", CAD["s2"]),
        (19, "Cerrar como «Sin respuesta» · días lab. tras el seguimiento 2", CAD["close"]),
        (20, "Tras screening o entrevista, seguir a los · días lab.", CAD["after"]),
        (21, "Oferta guardada o preparada: enviarla antes de · días lab.", CAD["saved"]),
    ]
    for rr, lab, v in cad:
        cf.cell(row=rr, column=2, value=lab).border = BOX
        c = cf.cell(row=rr, column=3, value=v)
        c.fill = INPUT
        c.border = BOX
    cf["B23"] = "Fecha de hoy (ejemplo: 04/12/2026 · escribe =HOY() con tus datos)"
    cf["B23"].font = BOLD
    cf["C23"] = TODAY
    cf["C23"].number_format = DATE
    cf["C23"].fill = INPUT
    cf["C23"].border = BOX
    cf["B25"] = "Objetivos semanales"
    cf["B25"].font = SUB
    for rr, lab, v in ((26, "Candidaturas enviadas por semana", 6), (27, "Referencias internas pedidas por semana", 3), (28, "Ofertas guardadas por semana", 8)):
        cf.cell(row=rr, column=2, value=lab).border = BOX
        c = cf.cell(row=rr, column=3, value=v)
        c.fill = INPUT
        c.border = BOX
    cf["B30"] = "Umbrales de diagnóstico (reglas de trabajo del challenge, no datos de mercado)"
    cf["B30"].font = SUB
    for rr, lab, v in (
        (31, "Mínimo de candidaturas enviadas para sacar conclusiones", 20),
        (32, "Enviada → Screening: por debajo de esto, revisa CV, encaje y canal", 0.30),
        (33, "Screening → Entrevistas: por debajo, revisa pitch, sueldo e idioma", 0.40),
        (34, "Entrevistas → Oferta: por debajo, revisa historias y prueba", 0.25),
    ):
        cf.cell(row=rr, column=2, value=lab).border = BOX
        c = cf.cell(row=rr, column=3, value=v)
        c.fill = INPUT
        c.border = BOX
        if isinstance(v, float):
            c.number_format = PCT
    cf["H4"] = "Festivos (no cuentan como laborables)"
    cf["H4"].font = SUB
    header(cf, 5, ["Fecha", "Festivo"], col0=8)
    for i in range(20):
        c = cf.cell(row=6 + i, column=8, value=HOLIDAYS[i][0] if i < len(HOLIDAYS) else None)
        c.fill = INPUT
        c.border = BOX
        c.number_format = DATE
        d = cf.cell(row=6 + i, column=9, value=HOLIDAYS[i][1] if i < len(HOLIDAYS) else None)
        d.border = BOX
    cf["H27"] = "Ejemplo con festivos nacionales y de la Comunitat Valenciana. Pon los de tu comunidad, tu ciudad y el país de la empresa si lo sabes."
    cf["H27"].font = GREY_I

    # ── 3. Candidaturas ──
    cs = wb.create_sheet("Candidaturas")
    cols = [
        ("#", 4), ("Empresa", 16), ("Puesto", 28), ("Enlace a la oferta", 30), ("Canal", 12), ("Zona / país", 13), ("ATS", 11),
        ("Sueldo publicado", 11), ("Encaje %", 8), ("Guardada", 11), ("Enviada", 11), ("Etapa (máx.)", 12), ("Estado", 12),
        ("Último contacto", 11), ("Seg. hechos", 7), ("Nº etapa", 6), ("Seguimiento 1", 11), ("Seguimiento 2", 11),
        ("Próxima acción", 24), ("Fecha próxima", 11), ("Alerta", 9), ("Días lab. sin respuesta", 9), ("Notas", 44),
    ]
    cs["A1"] = "Candidaturas · pipeline de Dani Ortega (EJEMPLO inventado)"
    cs["A1"].font = TITLE
    cs["A2"] = "Amarillo = entrada · Gris = fórmula · Fechas de seguimiento en días laborables (WORKDAY) sin festivos · Etapa = la más alta alcanzada · Estado = si sigue viva."
    cs["A2"].font = GREY_I
    cs["A3"] = "Las empresas son ficticias; los ATS son herramientas reales. Borra las filas del ejemplo (no las columnas grises) y empieza con las tuyas."
    cs["A3"].font = GREY_I
    header(cs, 4, [c[0] for c in cols])
    cs.row_dimensions[4].height = 36
    for i, (_, w) in enumerate(cols, start=1):
        cs.column_dimensions[get_column_letter(i)].width = w
    for r in range(FIRST, LAST + 1):
        i = r - FIRST
        if i < N:
            emp, pue, can, zona, ats, sue, enc, saved, sent, stage, state, last, done, notes = ROWS[i]
            slug = emp.lower().replace(" ", "").replace("ó", "o").replace("í", "i").replace("é", "e")
            link = f"https://empleo.ejemplo/{slug}/{4800000 + i * 137}"
            vals = [i + 1, emp, pue, link, can, zona, ats, sue, enc / 100, saved, sent, stage, state, last, done]
        else:
            vals = [None] * 15
        for c, v in enumerate(vals, start=1):
            cell = cs.cell(row=r, column=c, value=v)
            cell.border = BOX
            if c >= 2:
                cell.fill = INPUT
            if c in (10, 11, 14):
                cell.number_format = DATE
            if c == 9:
                cell.number_format = PCT
        cs.cell(row=r, column=16, value=f'=IF(L{r}="","",IFERROR(MATCH(L{r},Config!$B$6:$B$13,0),""))')
        cs.cell(row=r, column=17, value=f'=IF(K{r}="","",WORKDAY(K{r},Config!$C$17,{FEST}))')
        cs.cell(row=r, column=18, value=f'=IF(K{r}="","",WORKDAY(K{r},Config!$C$18,{FEST}))')
        cs.cell(row=r, column=19, value=(
            f'=IF(B{r}="","",IF(M{r}<>"Activa","—",IF(P{r}<=2,"Enviar la candidatura",IF(P{r}=3,'
            f'IF(O{r}=0,"Seguimiento 1",IF(O{r}=1,"Seguimiento 2","Cerrar: Sin respuesta")),'
            f'IF(P{r}=8,"Responder a la oferta","Seguir tras la entrevista")))))'
        ))
        cs.cell(row=r, column=20, value=(
            f'=IFERROR(IF(OR(B{r}="",M{r}<>"Activa"),"",IF(P{r}<=2,WORKDAY(J{r},Config!$C$21,{FEST}),IF(P{r}=3,'
            f'IF(O{r}=0,Q{r},IF(O{r}=1,R{r},WORKDAY(R{r},Config!$C$19,{FEST}))),WORKDAY(N{r},Config!$C$20,{FEST})))),"")'
        ))
        cs.cell(row=r, column=21, value=f'=IF(T{r}="","",IF(T{r}<{HOY},"Vencido",IF(T{r}={HOY},"Hoy",IF(T{r}<=WORKDAY({HOY},2,{FEST}),"Próximo","OK"))))')
        cs.cell(row=r, column=22, value=f'=IF(OR(N{r}="",M{r}<>"Activa"),"",NETWORKDAYS(N{r},{HOY},{FEST})-1)')
        if i < N:
            cs.cell(row=r, column=23, value=ROWS[i][13] or None)
        for c in range(16, 24):
            cell = cs.cell(row=r, column=c)
            cell.border = BOX
            cell.fill = INPUT if c == 23 else CALC
            if c in (17, 18, 20):
                cell.number_format = DATE
        cs.cell(row=r, column=21).alignment = CENTER
    cs.freeze_panes = "D5"
    cs.auto_filter.ref = f"A4:W{LAST}"
    dv_stage = DataValidation(type="list", formula1="=Config!$B$6:$B$13", allow_blank=True)
    dv_state = DataValidation(type="list", formula1="=Config!$F$6:$F$10", allow_blank=True)
    dv_ch = DataValidation(type="list", formula1="=Config!$F$13:$F$17", allow_blank=True)
    dv_done = DataValidation(type="whole", operator="between", formula1="0", formula2="2", allow_blank=True)
    for dv, col in ((dv_stage, "L"), (dv_state, "M"), (dv_ch, "E"), (dv_done, "O")):
        cs.add_data_validation(dv)
        dv.add(f"{col}{FIRST}:{col}{LAST}")
    red = PatternFill("solid", fgColor="FDE2DF")
    amber = PatternFill("solid", fgColor="FFE8B3")
    green = PatternFill("solid", fgColor="DDF3EC")
    cs.conditional_formatting.add(f"U{FIRST}:U{LAST}", CellIsRule(operator="equal", formula=['"Vencido"'], fill=red, font=Font(bold=True, color="B3261E")))
    cs.conditional_formatting.add(f"U{FIRST}:U{LAST}", CellIsRule(operator="equal", formula=['"Hoy"'], fill=amber, font=Font(bold=True, color="8A5A00")))
    cs.conditional_formatting.add(f"U{FIRST}:U{LAST}", CellIsRule(operator="equal", formula=['"Próximo"'], fill=green))
    # Toda la fila en gris cuando la candidatura ya no está viva.
    cs.conditional_formatting.add(f"B{FIRST}:O{LAST}", FormulaRule(formula=[f'AND($B{FIRST}<>"",$M{FIRST}<>"Activa")'], font=Font(color="9A96AD")))

    # ── 4. Embudo ──
    em = wb.create_sheet("Embudo")
    for col, w in zip("ABCDEFGH", [3, 26, 12, 16, 16, 3, 3, 3]):
        em.column_dimensions[col].width = w
    em["B2"] = "Embudo · dónde se pierden tus candidaturas"
    em["B2"].font = TITLE
    em["B3"] = "Cuenta cuántas candidaturas llegaron AL MENOS a cada etapa (columna «Etapa (máx.)»), estén vivas o no."
    em["B3"].font = GREY_I
    header(em, 4, ["Etapa", "Llegaron", "Conversión desde la anterior", "Conversión desde Enviada"], col0=2)
    for i, (s, _c, _m) in enumerate(STAGES):
        r = 5 + i
        em.cell(row=r, column=2, value=f"=Config!B{6 + i}").border = BOX
        c = em.cell(row=r, column=3, value=f'=COUNTIF({rng("P")},">="&{i + 1})')
        c.border = BOX
        c.fill = CALC
        d = em.cell(row=r, column=4, value=f'=IF(OR(ROW()=5,C{r - 1}=0),"",C{r}/C{r - 1})' if i > 0 else "")
        d.border = BOX
        d.fill = CALC
        d.number_format = PCT
        e = em.cell(row=r, column=5, value=f'=IF(OR($C$7=0,{i + 1}<3),"",C{r}/$C$7)')
        e.border = BOX
        e.fill = CALC
        e.number_format = PCT
    em["B14"] = "Diagnóstico"
    em["B14"].font = SUB
    em["B15"] = (
        '=IF(C7<Config!C31,"Aún pocos datos: llega a "&Config!C31&" enviadas antes de cambiar nada.",'
        'IF(D8<Config!C32,"Falla Enviada → Screening ("&TEXT(D8,"0%")&"): el problema está antes de hablar con nadie. Revisa CV contra la oferta, encaje real y canal (prueba referencias).",'
        'IF(D9<Config!C33,"Falla Screening → Entrevistas ("&TEXT(D9,"0%")&"): revisa tu pitch de 60 segundos, expectativas salariales y horario.",'
        'IF(IF(C9=0,0,C12/C9)<Config!C34,"Falla de entrevistas a oferta: prepara historias STAR con cifras y practica la prueba.",'
        '"El embudo funciona: mantén la calidad y sube volumen poco a poco."))))'
    )
    em["B15"].alignment = WRAP
    em.merge_cells("B15:E17")
    em.row_dimensions[15].height = 30
    mx = '_xlfn.MAXIFS($E$21:$E$25,$C$21:$C$25,">=3")'
    mn = '_xlfn.MINIFS($E$21:$E$25,$C$21:$C$25,">=3")'
    em["B18"] = (
        f'=IFERROR("Mejor canal (con 3 o más enviadas): "&INDEX($B$21:$B$25,MATCH({mx},$E$21:$E$25,0))&" "&TEXT({mx},"0%")'
        f'&" · Peor: "&INDEX($B$21:$B$25,MATCH({mn},$E$21:$E$25,0))&" "&TEXT({mn},"0%"),"Aún no hay canales con 3 enviadas.")'
    )
    em["B18"].font = Font(bold=True, color="0B7A6B")
    em["B19"] = "Por canal"
    em["B19"].font = SUB
    header(em, 20, ["Canal", "Enviadas", "Llegaron a screening", "Tasa a screening", "Llegaron a entrevista"], col0=2)
    for i, ch in enumerate(CHANNELS):
        r = 21 + i
        em.cell(row=r, column=2, value=f"=Config!F{13 + i}").border = BOX
        for c, f in (
            (3, f'=COUNTIFS({rng("E")},B{r},{rng("P")},">=3")'),
            (4, f'=COUNTIFS({rng("E")},B{r},{rng("P")},">=4")'),
            (5, f'=IF(C{r}=0,"",D{r}/C{r})'),
            (6, f'=COUNTIFS({rng("E")},B{r},{rng("P")},">=5")'),
        ):
            cell = em.cell(row=r, column=c, value=f)
            cell.border = BOX
            cell.fill = CALC
            if c == 5:
                cell.number_format = PCT
    em.column_dimensions["F"].width = 14
    em["B27"] = "Estado actual"
    em["B27"].font = SUB
    header(em, 28, ["Estado", "Candidaturas"], col0=2)
    for i, s in enumerate(STATES):
        r = 29 + i
        em.cell(row=r, column=2, value=f"=Config!F{6 + i}").border = BOX
        c = em.cell(row=r, column=3, value=f'=COUNTIF({rng("M")},B{r})')
        c.border = BOX
        c.fill = CALC
    em["B35"] = "Seguimientos vencidos o de hoy"
    em["B35"].font = BOLD
    em["C35"] = f'=COUNTIF({rng("U")},"Vencido")+COUNTIF({rng("U")},"Hoy")'
    em["C35"].fill = CALC
    em["C35"].font = Font(bold=True, color="B3261E")
    ch1 = BarChart()
    ch1.type = "bar"
    ch1.style = 10
    ch1.title = "Embudo: candidaturas que llegaron a cada etapa"
    ch1.add_data(Reference(em, min_col=3, min_row=4, max_row=12), titles_from_data=True)
    ch1.set_categories(Reference(em, min_col=2, min_row=5, max_row=12))
    ch1.legend = None
    ch1.x_axis.scaling.orientation = "maxMin"
    ch1.height, ch1.width = 8, 16
    em.add_chart(ch1, "H4")
    ch2 = BarChart()
    ch2.title = "Tasa a screening por canal"
    ch2.add_data(Reference(em, min_col=5, min_row=20, max_row=25), titles_from_data=True)
    ch2.set_categories(Reference(em, min_col=2, min_row=21, max_row=25))
    ch2.legend = None
    ch2.y_axis.number_format = "0%"
    ch2.height, ch2.width = 8, 16
    em.add_chart(ch2, "H21")

    # ── 5. Semanas ──
    sm = wb.create_sheet("Semanas")
    for col, w in zip("ABCDEFGHIJ", [3, 13, 11, 11, 11, 11, 14, 14, 44, 44]):
        sm.column_dimensions[col].width = w
    sm["B2"] = "Semanas · volumen contra objetivo y un cambio cada vez"
    sm["B2"].font = TITLE
    header(sm, 4, ["Semana (lunes)", "Guardadas", "Enviadas", "Objetivo", "% objetivo", "Respuestas (a mano)", "Referencias pedidas (a mano)", "El cambio que pruebo la semana siguiente", "Qué aprendí"], col0=2)
    week0 = D(2026, 11, 2)
    manual = {
        0: (2, 0, "Nada todavía: medir.", "Easy Apply es rápido pero casi nadie contesta."),
        1: (3, 1, "Adaptar el CV a cada oferta (palabras clave).", "Mejor respuesta en Web / ATS."),
        2: (2, 1, "Pedir 3 referencias por semana.", "Las referidas llegan a screening."),
        3: (3, 2, "Dejar Easy Apply salvo encaje ≥ 85 %.", "Pico Fintech pasa a la final."),
        4: (2, 2, "Pitch de 60 s grabado antes de cada screening.", ""),
    }
    for i in range(12):
        r = 5 + i
        c = sm.cell(row=r, column=2, value=week0 + dt.timedelta(days=7 * i))
        c.number_format = DATE
        c.border = BOX
        for col, f in (
            (3, f'=COUNTIFS({rng("J")},">="&B{r},{rng("J")},"<"&B{r}+7)'),
            (4, f'=COUNTIFS({rng("K")},">="&B{r},{rng("K")},"<"&B{r}+7)'),
            (5, "=Config!$C$26"),
            (6, f'=IF(E{r}=0,"",D{r}/E{r})'),
        ):
            cell = sm.cell(row=r, column=col, value=f)
            cell.border = BOX
            cell.fill = CALC
            if col == 6:
                cell.number_format = PCT
        m = manual.get(i)
        for col, v in zip((7, 8, 9, 10), m if m else (None, None, None, None)):
            cell = sm.cell(row=r, column=col, value=v)
            cell.border = BOX
            cell.fill = INPUT
            cell.alignment = WRAP
    sm["B18"] = "Regla: cambia UNA cosa por semana. Si cambias CV, canal y pitch a la vez, no sabrás qué funcionó."
    sm["B18"].font = GREY_I
    lc = BarChart()
    lc.title = "Enviadas por semana"
    lc.add_data(Reference(sm, min_col=4, min_row=4, max_row=16), titles_from_data=True)
    lc.set_categories(Reference(sm, min_col=2, min_row=5, max_row=16))
    lc.height, lc.width = 7, 16
    goal = LineChart()
    goal.add_data(Reference(sm, min_col=5, min_row=4, max_row=16), titles_from_data=True)
    lc += goal
    sm.add_chart(lc, "B20")

    # ── 6. Revisión ──
    rv = wb.create_sheet("Revisión")
    rv.column_dimensions["A"].width = 3
    rv.column_dimensions["B"].width = 16
    rv.column_dimensions["C"].width = 96
    rv.column_dimensions["D"].width = 10
    rv["B2"] = "Revisión semanal · viernes, 30 minutos"
    rv["B2"].font = TITLE
    header(rv, 4, ["Minuto", "Qué haces", "Hecho"], col0=2)
    steps = [
        ("0–5", "Inbox a cero: cada correo de un ATS o recruiter se refleja en la fila (Etapa, Estado, Último contacto). Filtro de Gmail con la etiqueta «Candidaturas»."),
        ("5–10", "Seguimientos: filtra Alerta = Vencido u Hoy y envíalos. Suma 1 en «Seg. hechos». Cierra como «Sin respuesta» las que lo piden."),
        ("10–15", "Embudo: anota Enviadas, tasa a screening y tasa por canal. Lee el diagnóstico."),
        ("15–20", "Decide UN cambio para la semana siguiente y escríbelo en Semanas (columna I)."),
        ("20–25", "Llena el pipeline: guarda 8 ofertas con encaje ≥ 70 % y elige las 6 que enviarás. Para 3, busca una persona de dentro (referencia)."),
        ("25–30", "Agenda: bloques para preparar entrevistas de la semana y para enviar. Revisa la fecha de cada prueba."),
    ]
    for i, (m, s) in enumerate(steps):
        r = 5 + i
        rv.cell(row=r, column=2, value=m).border = BOX
        c = rv.cell(row=r, column=3, value=s)
        c.alignment = WRAP
        c.border = BOX
        d = rv.cell(row=r, column=4, value="☐")
        d.alignment = CENTER
        d.fill = INPUT
        d.border = BOX
        rv.row_dimensions[r].height = 32

    for sh in wb.worksheets:
        sh.sheet_view.showGridLines = sh.title in ("Candidaturas",)
    wb.active = 2
    path = OUT / "crm-candidaturas.xlsx"
    wb.save(path)
    return path


def build_notion_csv():
    path = OUT / "notion-candidaturas.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Candidatura", "Empresa", "Puesto", "Enlace", "Canal", "Zona", "ATS", "Encaje", "Guardada", "Enviada", "Etapa", "Estado", "Último contacto", "Seguimientos hechos", "Notas"])
        for i, r in enumerate(ROWS):
            emp, pue, can, zona, ats, _s, enc, saved, sent, stage, state, last, done, notes = r
            slug = emp.lower().replace(" ", "").replace("ó", "o").replace("í", "i").replace("é", "e")
            w.writerow([
                f"{emp} · {pue}", emp, pue, f"https://empleo.ejemplo/{slug}/{4800000 + i * 137}", can, zona, ats, enc,
                saved.isoformat() if saved else "", sent.isoformat() if sent else "", stage, state,
                last.isoformat() if last else "", done, notes,
            ])
    return path


NOTION_S1 = 'dateAdd(prop("Enviada"), if(day(prop("Enviada")) == 6, 6, if(day(prop("Enviada")) == 7, 5, 7)), "days")'
NOTION_S2 = 'dateAdd(prop("Enviada"), if(day(prop("Enviada")) == 6, 13, if(day(prop("Enviada")) == 7, 12, 14)), "days")'
NOTION_NEXT = 'if(prop("Estado") == "Activa" and prop("Etapa") == "Enviada", if(prop("Seguimientos hechos") == 0, prop("Seguimiento 1"), prop("Seguimiento 2")), dateAdd(now(), 3650, "days"))'
NOTION_NUM = 'ifs(prop("Etapa") == "Guardada", 1, prop("Etapa") == "Preparada", 2, prop("Etapa") == "Enviada", 3, prop("Etapa") == "Screening", 4, prop("Etapa") == "Entrevistas", 5, prop("Etapa") == "Prueba", 6, prop("Etapa") == "Final", 7, prop("Etapa") == "Oferta", 8, 0)'
NOTION_DAYS = 'if(empty(prop("Último contacto")), 0, dateBetween(now(), prop("Último contacto"), "days"))'
NOTION_ALERT = 'if(prop("Estado") != "Activa" or prop("Etapa") != "Enviada", "", if(prop("Seguimientos hechos") >= 2, "Cerrar", if(formatDate(prop("Próximo seguimiento"), "YYYY-MM-DD") < formatDate(now(), "YYYY-MM-DD"), "Vencido", if(formatDate(prop("Próximo seguimiento"), "YYYY-MM-DD") == formatDate(now(), "YYYY-MM-DD"), "Hoy", ""))))'


def build_notion_md():
    md = f"""# Tu CRM de candidaturas en Notion · guía de montaje

45 MIN CHALLENGE · ActiveXRemote · Remote Professional
Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer (persona y empresas ficticias).
Archivo que acompaña a esta guía: `notion-candidaturas.csv` (30 candidaturas de ejemplo).

## 1. Importar la base de datos (3 min)
1. En Notion: barra lateral › **Settings** (Configuración) › **Import** › **CSV**. También puedes escribir `/csv` en una página.
2. Sube `notion-candidaturas.csv` y elige **crear una base de datos nueva**.
3. En el mapeo de columnas, fija el tipo de cada propiedad:

| Propiedad | Tipo | Opciones |
|---|---|---|
| Candidatura | Título | «Empresa · Puesto» |
| Empresa, Puesto, Zona, ATS, Notas | Texto | |
| Enlace | URL | |
| Canal | Select | Easy Apply · Web / ATS · Referencia · Recruiter · Red / evento |
| Etapa | Select (o Status) | Guardada · Preparada · Enviada · Screening · Entrevistas · Prueba · Final · Oferta |
| Estado | Select | Activa · Descartada · Sin respuesta · Retirada · Aceptada |
| Encaje | Número (formato %) si lo divides entre 100, o número 0–100 | |
| Guardada, Enviada, Último contacto | Fecha | |
| Seguimientos hechos | Número | 0, 1 o 2 |

Si una fecha se importa como texto, cambia el tipo de la propiedad a **Fecha**: Notion convierte `2026-11-27` sin perder el dato.
Para añadir más filas otro día desde un CSV: abre la base de datos a página completa › `••` › **Merge with CSV**. Ojo: añade filas, no actualiza las que ya existen, y las cabeceras deben llamarse igual que las propiedades.

## 2. Fórmulas (copiar y pegar)
Crea cada propiedad como **Fórmula** con estos nombres exactos.

**Seguimiento 1** (+5 días laborables). En Notion `day()` devuelve 1 = lunes … 7 = domingo. Si envías entre semana, +5 laborables son exactamente +7 naturales; si envías en sábado, +6; en domingo, +5.
```
{NOTION_S1}
```

**Seguimiento 2** (+10 días laborables = +14 naturales entre semana):
```
{NOTION_S2}
```
Notion no conoce tus festivos: si entre medias hay uno (8 de diciembre, por ejemplo), suma un día a mano o fíate de la hoja de Google Sheets, que sí los salta.

**Próximo seguimiento** (sólo cuenta si la candidatura está viva y en «Enviada»; si no, la manda lejos para que no salga en la vista de hoy):
```
{NOTION_NEXT}
```

**Alerta**:
```
{NOTION_ALERT}
```

**Nº etapa** (para ordenar y para el embudo):
```
{NOTION_NUM}
```

**Días sin respuesta**:
```
{NOTION_DAYS}
```

## 3. Vistas (5 min)
1. **Pipeline** · Tablero agrupado por **Etapa**. Filtro: Estado = Activa. Ordena por Nº etapa. Arrastra cada tarjeta cuando cumpla el criterio de salida (abajo).
2. **Hoy toca seguir** · Tabla. Filtros: Estado = Activa · Etapa = Enviada · Próximo seguimiento **es igual o anterior a** Hoy. Propiedades visibles: Candidatura, Canal, Enviada, Seguimientos hechos, Próximo seguimiento, Alerta, Enlace.
3. **Cerradas** · Tabla. Filtro: Estado no es Activa. Agrupa por Estado. Es tu archivo: no lo borres, lo necesitas para el embudo.
4. **Por canal** · Tabla agrupada por **Canal** con el cálculo «Contar» al pie y filtro Nº etapa ≥ 3. Cambia el filtro a ≥ 4 para ver cuántas llegaron a screening en cada canal.
5. Si tu plan incluye vistas de **Gráfico**, crea uno de barras con eje X = Etapa y filtro Nº etapa ≥ 3. Si no, usa la pestaña Embudo de la hoja.

## 4. Recordatorio dentro de Notion
Las fórmulas no admiten recordatorio. Si quieres que Notion te avise, añade una propiedad **Fecha** «Recordar» y, al enviar, copia ahí el Seguimiento 1 y elige en el calendario **Recordatorio › El día del evento (9:00)**. El aviso automático diario sin tocar nada está en la hoja: `recordatorios-seguimiento.gs`.

## 5. Plantilla de página para cada candidatura
En la base de datos: flecha junto a **Nuevo** › **+ Nueva plantilla** › «Candidatura». Dentro:
- **Oferta (copia literal)**: pega aquí el texto completo de la oferta el día que la guardas. Las ofertas se borran cuando cierran y lo necesitarás para preparar la entrevista. El Web Clipper de Notion (notion.com/web-clipper) la guarda en un clic.
- **Por qué encajo (3 viñetas con cifras)**.
- **Persona de dentro**: nombre, rol, cómo la encontré, fecha del mensaje.
- **Registro**: fecha · qué pasó · siguiente paso.
- **Preguntas que me hicieron** (después de cada entrevista, en 5 minutos).

## 6. Criterios de salida de cada etapa
| Etapa | Pasa a la siguiente cuando… |
|---|---|
{chr(10).join(f"| {s} | {c} |" for s, c, _m in STAGES)}

Cierres: **Descartada** (te dicen que no), **Sin respuesta** (dos seguimientos y 5 días laborables más sin nada), **Retirada** (te retiras tú: anota por qué), **Aceptada**.
Regla: la Etapa nunca baja. Un «no» cambia el Estado, no la Etapa. Así sabes hasta dónde llegaste.

## 7. Alternativa: Teal
Si prefieres no montar nada, el tracker gratuito de Teal (extensión de Chrome «Teal - Job Search Companion») guarda ofertas de los portales con un clic y tiene su propio tablero por etapas. Exporta o copia tus datos cada viernes a la hoja para mantener el embudo por canal, que es lo que de verdad te dice dónde fallas.
"""
    path = OUT / "guia-notion-crm.md"
    path.write_text(md, encoding="utf-8")
    return path


GS = r"""/**
 * Recordatorios de seguimiento · CRM de candidaturas
 * 45 MIN CHALLENGE · ActiveXRemote · Remote Professional
 *
 * Qué hace: cada mañana lee la pestaña «Candidaturas» y te envía UN correo con
 * las candidaturas cuya Alerta es «Vencido» u «Hoy» (columna U de la hoja),
 * con la acción, la fecha y el enlace a la oferta. Si no hay nada, no escribe.
 *
 * Cómo se instala (5 minutos):
 *  1. Abre tu hoja en Google Sheets (no en Excel) › Extensiones › Apps Script.
 *  2. Borra lo que haya en Código.gs y pega este archivo entero. Guarda (icono del disquete).
 *  3. Arriba, en el desplegable de funciones, elige «crearDisparador» y pulsa Ejecutar.
 *  4. Google te pide permiso: Revisar permisos › tu cuenta › Configuración avanzada ›
 *     Ir a (nombre del proyecto) › Permitir. Es tu propio script sobre tu propia hoja.
 *  5. Para probarlo ya: elige «enviarResumen» y pulsa Ejecutar. Mira tu bandeja de entrada.
 *
 * Para pararlo: Apps Script › Activadores (icono del reloj) › borra el activador.
 * Usa sólo tu cuenta: no envía nada a nadie más que a ti.
 */

const HOJA = 'Candidaturas';
const FILA_CABECERA = 4;
const HORA = 8; // entre las 8 y las 9 de la mañana, en la zona horaria del proyecto

function crearDisparador() {
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'enviarResumen'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('enviarResumen').timeBased().everyDays(1).atHour(HORA).create();
}

function enviarResumen() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName(HOJA);
  if (!hoja) throw new Error('No encuentro la pestaña ' + HOJA);
  const datos = hoja.getDataRange().getDisplayValues();
  const cab = datos[FILA_CABECERA - 1];
  const col = function (nombre) {
    const i = cab.indexOf(nombre);
    if (i < 0) throw new Error('Falta la columna «' + nombre + '»');
    return i;
  };
  const c = {
    empresa: col('Empresa'), puesto: col('Puesto'), enlace: col('Enlace a la oferta'),
    canal: col('Canal'), accion: col('Próxima acción'), fecha: col('Fecha próxima'), alerta: col('Alerta'),
  };
  const filas = datos.slice(FILA_CABECERA).filter(function (f) {
    return f[c.empresa] && (f[c.alerta] === 'Vencido' || f[c.alerta] === 'Hoy');
  });
  if (filas.length === 0) return;

  filas.sort(function (a, b) { return a[c.alerta] === b[c.alerta] ? 0 : a[c.alerta] === 'Vencido' ? -1 : 1; });
  const vencidas = filas.filter(function (f) { return f[c.alerta] === 'Vencido'; }).length;
  const asunto = 'Candidaturas: ' + filas.length + ' acciones hoy' + (vencidas ? ' (' + vencidas + ' vencidas)' : '');
  const lineas = filas.map(function (f) {
    return '• [' + f[c.alerta] + '] ' + f[c.empresa] + ' · ' + f[c.puesto] + ' — ' + f[c.accion] +
      ' (' + f[c.fecha] + ', ' + f[c.canal] + ')' + (f[c.enlace] ? '\n  ' + f[c.enlace] : '');
  });
  const cuerpo = 'Esto toca hoy:\n\n' + lineas.join('\n') +
    '\n\nCuando envíes un seguimiento, suma 1 en «Seg. hechos».\nHoja: ' + libro.getUrl();
  MailApp.sendEmail(Session.getActiveUser().getEmail(), asunto, cuerpo);
}
"""


def build_gs():
    path = OUT / "recordatorios-seguimiento.gs"
    path.write_text(GS, encoding="utf-8")
    return path


# ── Plantillas de seguimiento (mismas que el vídeo) ──
FOLLOW = [
    ("Seguimiento 1 · +5 días laborables", "En el MISMO hilo del correo de confirmación o del mensaje al recruiter (Responder, sin cambiar el asunto).",
     "Hola, [nombre]:\n\nEl [día] envié mi candidatura a [puesto] ([ID de la oferta]). Me sigue interesando mucho por [un motivo concreto de la empresa].\n\nDesde entonces he [un dato nuevo y útil: un caso publicado, una métrica, una certificación]. Te dejo el enlace: [enlace].\n\n¿Hay algo más que te ayude a valorar mi candidatura?\n\nGracias,\n[Tu nombre]"),
    ("Seguimiento 2 · +10 días laborables", "Más corto. Abre la puerta a un no.",
     "Hola, [nombre]:\n\nVuelvo sobre mi candidatura a [puesto] ([ID]). Si el proceso sigue abierto, me encantaría hablar 20 minutos. Y si ya habéis avanzado con otras personas, también me ayuda saberlo para cerrar mi seguimiento.\n\nUn saludo,\n[Tu nombre]"),
    ("Agradecimiento · < 24 h tras cada entrevista", "A cada persona que te entrevistó, por separado.",
     "Hola, [nombre]:\n\nGracias por la conversación de hoy sobre [puesto]. Me quedo con [algo concreto que dijo]. Me encaja especialmente porque [conexión con tu experiencia, una frase].\n\nComo comentamos, te adjunto [lo prometido].\n\nQuedo pendiente de los siguientes pasos que me dijisteis para el [fecha].\n\n[Tu nombre]"),
    ("Tras la fecha que te dieron · +1 día laborable", "Si te dijeron «te decimos algo el jueves» y es viernes.",
     "Hola, [nombre]:\n\nMe dijisteis que tendríais noticias del proceso de [puesto] hacia el [fecha]. ¿Hay novedades o una nueva fecha que pueda anotar?\n\nGracias,\n[Tu nombre]"),
    ("Respuesta a un no · el mismo día", "Corto, amable y con una sola pregunta. Abre la puerta para la próxima vacante.",
     "Hola, [nombre]:\n\nGracias por avisarme. Si tienes un minuto, ¿qué es lo que más habría reforzado mi candidatura? Me ayudaría mucho.\n\nMe encantaría que contarais conmigo para futuras vacantes de [área].\n\n[Tu nombre]"),
    ("Retirarte del proceso", "Cuando no encaja (sueldo, horario, oficina). Sin quemar el puente.",
     "Hola, [nombre]:\n\nGracias por el proceso de [puesto]. Después de pensarlo, me retiro: [motivo breve y neutro, p. ej. «necesito un puesto 100 % remoto desde España»].\n\nMe ha encantado conocer al equipo y me gustaría seguir en contacto.\n\n[Tu nombre]"),
]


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
        shade(c, NAVY)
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


def build_docx():
    reached, by_ch = funnel()
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)
    h = doc.add_heading("Playbook · Pipeline de candidaturas", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    p.add_run("45 MIN CHALLENGE · ActiveXRemote · Remote Professional").bold = True
    doc.add_paragraph("Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer en Valencia, busca empleo en remoto en empresas de producto europeas. Lleva 4 semanas y 24 candidaturas enviadas. Persona y empresas ficticias. Cambia cada dato por los tuyos.")

    doc.add_heading("1. Las 8 etapas y su criterio de salida", 1)
    doc.add_paragraph("Una candidatura sólo avanza cuando cumple el criterio. Si no, no ha avanzado: aunque te lo parezca.")
    table(doc, ["Etapa", "Pasa a la siguiente cuando…", "Máx. días lab."], [(s, c, m) for s, c, m in STAGES], [3, 11, 2.5])
    table(doc, ["Estado final", "Cuándo"], [
        ("Activa", "Sigue viva: tiene una próxima acción con fecha."),
        ("Descartada", "Te dicen que no, en cualquier etapa."),
        ("Sin respuesta", "Dos seguimientos y 5 días laborables más sin nada. Se reabre si contestan."),
        ("Retirada", "Te retiras tú. Anota el motivo: es información para filtrar mejor."),
        ("Aceptada", "Firmaste."),
    ], [3, 13.5])
    note(doc, "La regla que hace que el embudo diga la verdad: la Etapa es la más alta que alcanzaste y no baja nunca. Un no cambia el Estado, no la Etapa.")

    doc.add_heading("2. Cadencia de seguimiento", 1)
    table(doc, ["Cuándo", "Qué", "Dónde"], [
        ("Día 0", "Envías por el mejor canal. Guardas el texto de la oferta y el job ID.", "ATS, web o referencia"),
        ("+5 días laborables", "Seguimiento 1: un dato nuevo y útil.", "Mismo hilo (Responder)"),
        ("+10 días laborables", "Seguimiento 2: corto, abre la puerta a un no.", "Mismo hilo"),
        ("+15 días laborables", "Si nada: Estado = Sin respuesta. Se acabó pensar en ella.", "La hoja"),
        ("< 24 h tras entrevista", "Agradecimiento personalizado a cada persona.", "Correo"),
        ("Fecha que te dieron + 1", "Pregunta por novedades o una nueva fecha.", "Mismo hilo"),
    ], [4, 8.5, 4])
    doc.add_paragraph("+5 días laborables desde un día entre semana son +7 naturales; +10 son +14. Los festivos los salta la hoja (WORKDAY / DIA.LAB con la lista de Config).")

    doc.add_heading("3. Plantillas de seguimiento", 1)
    for t_, when, body in FOLLOW:
        doc.add_heading(t_, 2)
        doc.add_paragraph(when).runs[0].italic = True
        note(doc, body, "F3F2F8")

    doc.add_heading("4. Diagnóstico: dónde fallas", 1)
    doc.add_paragraph(f"El ejemplo de Dani tras 4 semanas: {reached[2]} enviadas → {reached[3]} screening → {reached[4]} entrevistas → {reached[5]} prueba → {reached[6]} final → {reached[7]} ofertas.")
    table(doc, ["Canal", "Enviadas", "Screening", "Tasa"], [
        (ch, s, sc, f"{(sc / s * 100):.0f} %" if s else "—") for ch, (s, sc, _i) in by_ch.items() if s
    ], [5, 3, 3, 3])
    table(doc, ["Si falla…", "El problema suele estar en…", "Qué cambias (una cosa por semana)"], [
        ("Enviada → Screening", "Antes de hablar con nadie: CV que no casa con la oferta, encaje bajo o canal saturado.", "CV adaptado a las palabras clave; sólo ofertas con encaje ≥ 70 %; referencias en vez de Easy Apply."),
        ("Screening → Entrevistas", "La primera conversación: pitch, expectativas salariales, horario, idioma.", "Pitch de 60 s grabado; banda salarial investigada; disponibilidad horaria clara."),
        ("Entrevistas → Prueba / Final", "Historias poco concretas, falta de preguntas, encaje con el equipo.", "Historias STAR con cifras; preguntas preparadas sobre el equipo."),
        ("Prueba / Final → Oferta", "La prueba o las referencias.", "Pide criterio de evaluación de la prueba; prepara referencias con antelación."),
    ], [3.5, 6.5, 6.5])
    note(doc, "Umbrales de trabajo del challenge (no son estadísticas de mercado): con 20 o más enviadas, menos de un 30 % a screening apunta a CV/encaje/canal; menos de un 40 % de screening a entrevista apunta al pitch. Ajústalos con tus datos.")

    doc.add_heading("5. Ritual semanal (viernes, 30 minutos)", 1)
    for i, s in enumerate([
        "Inbox a cero: cada correo de un ATS se refleja en su fila.",
        "Seguimientos vencidos y de hoy: enviados y sumados.",
        "Embudo y tasa por canal anotados.",
        "Un solo cambio para la semana siguiente, escrito.",
        "Pipeline lleno: 8 guardadas, 6 a enviar, 3 con persona de dentro.",
        "Agenda: bloques para preparar y para enviar.",
    ], 1):
        doc.add_paragraph(f"{i}. {s}")
    doc.add_paragraph("Y cada día laborable, 10 minutos a las 9:00: la vista «Hoy toca seguir» y el correo de recordatorio.")

    doc.add_heading("6. Filtro de Gmail para no perder ni un correo", 1)
    doc.add_paragraph("En Gmail, en la barra de búsqueda › Mostrar opciones de búsqueda › De: pega la búsqueda de abajo › Crear filtro › Aplicar la etiqueta «Candidaturas» y «Marcar como importante». Añade los remitentes de otros ATS que te lleguen.")
    note(doc, GMAIL_QUERY, "F3F2F8")

    doc.add_heading("7. Normas", 1)
    for s in [
        "Guarda sólo lo necesario de cada oferta y de cada persona (nombre, rol y cómo contactaste). Nada de datos personales que no necesitas.",
        "Nada de extensiones que automaticen solicitudes masivas o mensajes en LinkedIn: incumplen sus condiciones y te pueden restringir la cuenta.",
        "Un seguimiento es una persona escribiendo a otra: nunca más de dos sin respuesta.",
    ]:
        doc.add_paragraph(s, style="List Bullet")
    path = OUT / "playbook-pipeline-candidaturas.docx"
    doc.save(path)
    return path


GMAIL_QUERY = "from:(greenhouse OR lever OR ashbyhq OR workable OR teamtailor OR personio OR smartrecruiters OR myworkday)"

PROMPTS = f"""# Prompts · revisión semanal y seguimientos

45 MIN CHALLENGE · ActiveXRemote · Remote Professional · Úsalos en Claude o ChatGPT.
Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer. Cambia lo que va entre [corchetes].
Antes de pegar datos: exporta la pestaña Candidaturas como CSV (Archivo › Descargar › CSV) y borra enlaces o notas con datos de otras personas.

## 1. Revisión semanal (adjunta el CSV de Candidaturas)
```
Eres mi analista de búsqueda de empleo. Adjunto mi pipeline de candidaturas en CSV.
Columnas clave: Canal, Etapa (máx.) = la etapa más alta alcanzada (Guardada < Preparada < Enviada < Screening < Entrevistas < Prueba < Final < Oferta), Estado (Activa, Descartada, Sin respuesta, Retirada, Aceptada), Enviada (fecha), Encaje %.

Hazlo en este orden y sin inventar nada que no esté en el CSV:
1. Embudo: cuántas candidaturas llegaron AL MENOS a cada etapa desde Enviada y la tasa de conversión de cada paso.
2. La misma tasa Enviada → Screening por Canal y por tramo de Encaje (< 70 %, 70–84 %, ≥ 85 %).
3. El paso con la conversión más baja y tres hipótesis de por qué, ordenadas por probabilidad, citando las filas que lo apoyan.
4. UN solo cambio para la semana que viene, medible, y cómo sabré el viernes si ha funcionado.
5. Qué candidaturas activas necesitan acción hoy (Fecha próxima ≤ [hoy]).
Si hay menos de 20 enviadas, dilo y no saques conclusiones de tasas.
Formato: tablas cortas y viñetas. Español de España.
```

## 2. Seguimiento 1 con un dato nuevo
```
Escribe el seguimiento 1 de mi candidatura. Va en el mismo hilo del correo, máximo 90 palabras, tono profesional y cercano, sin «espero que estés bien» ni «solo quería».
Puesto: [puesto] · Empresa: [empresa] · ID de la oferta: [ID] · Enviada el: [fecha]
Persona: [nombre y rol, si lo sé; si no, «equipo de selección»]
Motivo concreto por el que me interesa esta empresa: [motivo]
Dato nuevo y útil desde que la envié: [caso publicado / métrica / curso terminado + enlace]
Termina con una sola pregunta que se responda en una línea. Dame 2 versiones y el número de palabras de cada una.
```

## 3. Seguimiento 2 que abre la puerta a un no
```
Escribe el seguimiento 2 (último) de la candidatura a [puesto] en [empresa] ([ID]). Máximo 60 palabras.
Debe: recordar el puesto, ofrecer 20 minutos y decir que también me ayuda saber si ya han avanzado con otras personas.
No debe: sonar a reproche ni repetir el primer seguimiento.
```

## 4. Agradecimiento tras la entrevista
```
Acabo de tener [screening / entrevista con hiring manager / panel] para [puesto] en [empresa] con [nombre, rol].
Notas de la conversación: [3–5 viñetas: qué les preocupa, qué proyecto mencionaron, qué prometí enviar, próximos pasos y fecha].
Escribe un agradecimiento de menos de 120 palabras que retome UNA de sus preocupaciones y la conecte con una experiencia mía concreta: [experiencia con cifra].
Incluye lo que prometí enviar y la fecha de los próximos pasos que me dieron.
```

## 5. Post mortem de un no (5 minutos)
```
Me han descartado de [puesto] en [empresa] en la etapa [etapa]. Esto es lo que sé: [motivo si lo dieron, notas de la entrevista, requisitos de la oferta pegados abajo].
Compara la oferta con mi CV (pegado abajo) y dime:
1. Los 3 requisitos donde mi CV es más débil para esta oferta, citando la frase exacta de la oferta.
2. Si el problema parece de encaje (no debía haberme postulado), de CV (no lo demuestra) o de entrevista.
3. Una regla para filtrar mejor las próximas ofertas guardadas.
No me animes: sé concreto.
[OFERTA]
[MI CV]
```

## 6. Puntuar el encaje antes de guardar una oferta
```
Puntúa de 0 a 100 mi encaje con esta oferta. Reparte así: requisitos imprescindibles (50), deseables (20), remoto compatible con [España / mi zona horaria] (15), banda salarial ≥ [mi mínimo] o desconocida (15).
Lista cada requisito imprescindible con «Cumplo / Parcial / No cumplo» y la prueba de mi CV.
Si el remoto no es compatible con mi país, pon 0 en ese bloque y avísame en la primera línea.
[OFERTA]
[MI CV]
```

## 7. Búsqueda de Gmail para el filtro «Candidaturas»
```
{GMAIL_QUERY}
```
"""


def build_prompts():
    path = OUT / "prompts-revision-semanal.md"
    path.write_text(PROMPTS, encoding="utf-8")
    return path


def build_ics():
    def ev(uid, start, end, rrule, summary, desc):
        return "\r\n".join([
            "BEGIN:VEVENT",
            f"UID:{uid}@activexremote-challenge-29",
            "DTSTAMP:20261204T080000Z",
            f"DTSTART;TZID=Europe/Madrid:{start}",
            f"DTEND;TZID=Europe/Madrid:{end}",
            f"RRULE:{rrule}",
            f"SUMMARY:{summary}",
            f"DESCRIPTION:{desc}",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            "TRIGGER:-PT5M",
            f"DESCRIPTION:{summary}",
            "END:VALARM",
            "END:VEVENT",
        ])

    tz = "\r\n".join([
        "BEGIN:VTIMEZONE", "TZID:Europe/Madrid",
        "BEGIN:DAYLIGHT", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0200", "TZNAME:CEST", "DTSTART:19700329T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT",
        "BEGIN:STANDARD", "TZOFFSETFROM:+0200", "TZOFFSETTO:+0100", "TZNAME:CET", "DTSTART:19701025T030000", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD",
        "END:VTIMEZONE",
    ])
    body = "\r\n".join([
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE 29//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Búsqueda de empleo", tz,
        ev("diario", "20261207T090000", "20261207T091000", "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR", "Candidaturas · seguimientos de hoy (10 min)",
           "Vista «Hoy toca seguir» o filtro Alerta = Vencido / Hoy. Envía, suma 1 en Seg. hechos y actualiza Etapa y Estado."),
        ev("viernes", "20261211T130000", "20261211T133000", "FREQ=WEEKLY;BYDAY=FR", "Revisión semanal de candidaturas (30 min)",
           "1 Inbox a cero · 2 Seguimientos · 3 Embudo y tasa por canal · 4 Un solo cambio · 5 Pipeline lleno (8 guardadas\\, 6 a enviar\\, 3 con referencia) · 6 Agenda."),
        "END:VCALENDAR",
    ]) + "\r\n"
    path = OUT / "ritual-candidaturas.ics"
    path.write_bytes(body.encode("utf-8"))
    return path


def check(xlsx: Path):
    wb = load_workbook(xlsx)
    cs = wb["Candidaturas"]
    assert cs["Q5"].value.startswith("=IF(K5"), "fórmulas de seguimiento"
    assert cs[f"U{LAST}"].value.startswith("=IF(T"), "fórmulas hasta la última fila"
    assert wb["Embudo"]["C7"].value.startswith("=COUNTIF")
    reached, by_ch = funnel()
    print("Embudo (Enviada…Oferta):", reached[2:])
    for ch, v in by_ch.items():
        print(f"  {ch:12} enviadas {v[0]:2} · screening {v[1]} · entrevista {v[2]}")
    print("Estados:", {s: sum(1 for r in ROWS if r[10] == s) for s in STATES})
    print("Acciones a 04/12/2026:")
    for r in ROWS:
        act, nxt, al, s1, s2 = plan(r)
        if al in ("Vencido", "Hoy", "Próximo"):
            print(f"  {al:8} {r[0]:16} {act:26} {nxt}  (S1 {s1}, S2 {s2})")


if __name__ == "__main__":
    files = [build_xlsx(), build_notion_csv(), build_notion_md(), build_gs(), build_docx(), build_prompts(), build_ics()]
    for f in files:
        print("✓", f.relative_to(ROOT), f"{f.stat().st_size // 1024} KB")
    check(files[0])
