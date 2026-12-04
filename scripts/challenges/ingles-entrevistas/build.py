#!/usr/bin/env python3
"""
Genera los descargables del challenge «Entrevista en inglés sin bloquearte:
tu rutina diaria de speaking con IA» (versión PRO) en
private/challenges/ingles-entrevistas/.

    python3 scripts/challenges/ingles-entrevistas/build.py

Caso de EJEMPLO, inventado: Dani Ortega, product manager en Cobalto Pagos
(empresa ficticia), prepara su entrevista del 18 de diciembre de 2026 con
Quillfern (fintech ficticia de Dublín). Cualquier parecido es casual.

Los prompts se leen del guion (src/lib/challenges/videos/ingles-entrevistas.ts)
para que el vídeo y el kit digan exactamente lo mismo.

Archivos:
  1. rutina-speaking-14-dias.xlsx       Rutina, preguntas, errores y panel, con fórmulas.
  2. respuestas-entrevista-ingles.docx  Pitch, 15 respuestas, frases, falsos amigos y día D.
  3. prompts-voz-chatgpt.md             Los prompts del pitch, respuestas, voz y análisis.
  4. pronunciacion-50-palabras.csv      50 palabras con su sílaba fuerte y enlace a YouGlish.
  5. rutina-14-dias.ics                 14 citas de 15 minutos para el calendario.
  6. chuleta-camara.png                 Chuleta de ejemplo para tener junto a la cámara.
"""

from __future__ import annotations

import csv
import datetime as dt
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "ingles-entrevistas"
OUT.mkdir(parents=True, exist_ok=True)
TS = (ROOT / "src" / "lib" / "challenges" / "videos" / "ingles-entrevistas.ts").read_text(encoding="utf-8")


def ts_const(name: str) -> str:
    m = re.search(rf"export const {name} = `(.*?)`;", TS, re.S)
    if not m:
        raise SystemExit(f"No encuentro {name} en el guion")
    return m.group(1)


PITCH_TEMPLATE = ts_const("PITCH_TEMPLATE")
PITCH_EXAMPLE = ts_const("PITCH_EXAMPLE")
PROMPT_PITCH = ts_const("PROMPT_PITCH")
PROMPT_ANSWERS = ts_const("PROMPT_ANSWERS")
VOICE_PROMPT = ts_const("VOICE_PROMPT")
ANALYSIS_PROMPT = ts_const("ANALYSIS_PROMPT")

START = dt.date(2026, 12, 4)
INTERVIEW = dt.date(2026, 12, 18)

# ── Las 15 preguntas, con la respuesta de EJEMPLO de Dani ──
# (n, grupo, pregunta, palabras clave, respuesta de ejemplo, repregunta probable)
QUESTIONS = [
    (1, "Tú", "Tell me about yourself.", "fintech · checkout · 18 % · Portugal-Mexico · async", "Mi pitch de 60 segundos (apartado 1).", "What are you most proud of in that role?"),
    (2, "Tú", "Why are you leaving your current job?", "grown a lot · remote-first · bigger scope · no complaints", "I've grown a lot at Cobalto and I'm proud of what we built. Now I'm looking for a remote-first company with a bigger product scope and a strong writing culture. It's about what I want next, not about what I'm leaving.", "What would make you stay?"),
    (3, "Tú", "Why do you want to work at Quillfern?", "async handbook · SMB payments · Europe · product-led", "Three reasons. Your async handbook: that's how I already work. Your focus on payments for small businesses, which is my background. And you're growing in Europe, where I've launched products before.", "What do you know about our competitors?"),
    (4, "Tú", "What makes you a good fit for this role?", "payments · remote team · data · launches · writing", "The role asks for three things: payments experience, leading a remote team and making decisions with data. I've done the three for six years, and I write everything down, which matters in a distributed company.", "Which of those is your weakest?"),
    (5, "Experiencia", "What's the achievement you're most proud of?", "checkout · 18 % · 3 months · A/B · team", "STAR · S: our checkout lost one in four users. T: I owned the redesign. A: I ran five user interviews, prioritised three changes and A/B tested them for three months. R: conversion went up eighteen percent.", "How did you decide which changes to test first?"),
    (6, "Experiencia", "Tell me about a time you failed.", "loyalty feature · no research · 4 % · learned · discovery", "STAR · S: I pushed a loyalty feature without enough research. T: adoption had to reach 20 %. A: we launched; only 4 % used it. I stopped it after six weeks and wrote a post-mortem. R: since then, nothing goes into the roadmap without five customer interviews.", "What would you do differently today?"),
    (7, "Experiencia", "Tell me about a conflict with a stakeholder.", "legal · deadline · data · trade-off · shipped", "STAR · S: legal wanted to delay a launch two weeks. T: keep the date without the risk. A: I pulled the data, proposed a smaller first release and wrote the trade-offs in one page. R: we shipped on time with zero incidents in three months.", "How did legal react to the smaller release?"),
    (8, "Experiencia", "Tell me about a decision you made with incomplete data.", "Mexico pricing · 2 weeks · proxy data · reversible · reviewed", "STAR · S: we had to set prices for Mexico in two weeks. T: decide without local data. A: I used proxy data from Portugal, made it a reversible decision and set a review after 30 days. R: we adjusted once and hit our target in the second month.", "What's a reversible decision for you?"),
    (9, "Experiencia", "How do you prioritise when everything is urgent?", "impact × effort · one list · say no · write why", "I put everything in one list and score impact against effort with the team. The top three get done; for the rest, I write down why not now, so stakeholders see the trade-off instead of hearing a no.", "Give me an example of something you said no to."),
    (10, "Remoto", "How do you work with a team across time zones?", "async doc · overlap 2 h · Loom · decisions log", "Async by default. Every decision starts as a written doc, we keep a two-hour overlap for live discussion, and I record short videos for context. A decisions log means nobody waits for my time zone.", "How do you handle urgent issues outside the overlap?"),
    (11, "Remoto", "How do you stay productive and visible working remotely?", "weekly update · outcomes · calendar blocks · demos", "I send a weekly written update with outcomes, not activity. I block focus time in my calendar and share short demos when something ships. Visibility comes from results that are easy to find.", "What tools do you use for that?"),
    (12, "Trampa", "What's your greatest weakness?", "over-detail · one-page rule · feedback · now faster", "I used to write very long specs. My team told me, so I adopted a one-page rule: problem, options, decision. My specs are faster to read now, and I still keep the details in an appendix.", "How do you know it's improved?"),
    (13, "Trampa", "Where do you see yourself in three years?", "bigger scope · mentor PMs · same company · impact", "Leading a bigger part of the product, ideally here, and mentoring other product managers. I'd like to be the person new PMs learn async product work from.", "Do you want to manage people?"),
    (14, "Trampa", "What are your salary expectations?", "range first · full package · market data · flexible", "Desvío (no des la primera cifra): \"I'd like to understand the full package first. Could you share the range for this role?\" Si insisten: lo trabajamos en el challenge «Negocia tu oferta remota».", "Our range is X–Y. Does that work for you?"),
    (15, "Cierre", "Do you have any questions for us?", "first 90 days · decisions async · team · next steps", "\"What does success look like in the first 90 days?\" \"How does the team make decisions asynchronously?\" \"What are the next steps in the process?\"", "—"),
]

ERRORS = [
    ("Presente perfecto (since/for)", "I've been working at… since 2020", "Gramática"),
    ("at / in con empresas", "I work at Cobalto (no in)", "Preposición"),
    ("the responsible of", "I lead / I'm in charge of", "Estructura"),
    ("-teen / -ty", "fifTEEN / FIFty: repite «one-five»", "Pronunciación"),
    ("actually = actualmente", "currently / right now", "Falso amigo"),
    ("Orden de la frase", "Sujeto + verbo + objeto, corto", "Estructura"),
    ("Falta el sujeto («is important»)", "It's important…", "Gramática"),
    ("make / do", "make a decision · do research", "Vocabulario"),
    ("people is", "people are", "Gramática"),
    ("e- delante de s («estrategy»)", "strategy, sin e inicial", "Pronunciación"),
]

# Ejemplo de Dani: día, palabras/min, muletillas, bloqueos, error principal, fluidez, pitch (s)
LOG = [
    (0, 88, 9, 4, ERRORS[0][0], 2, None),
    (1, 96, 8, 3, ERRORS[0][0], 2, 74),
    (2, 101, 8, 3, ERRORS[1][0], 2, 71),
    (3, 105, 7, 2, ERRORS[0][0], 3, 69),
    (4, 108, 6, 2, ERRORS[2][0], 3, 66),
    (5, 112, 6, 2, ERRORS[1][0], 3, 65),
    (6, 115, 5, 1, ERRORS[0][0], 3, 63),
    (7, 118, 5, 1, ERRORS[4][0], 3, 62),
    (8, 120, 4, 1, ERRORS[0][0], 3, 61),
    (9, 122, 4, 1, ERRORS[1][0], 4, 61),
    (10, 124, 3, 0, ERRORS[2][0], 4, 60),
    (11, 126, 3, 0, ERRORS[4][0], 4, 60),
    (12, 127, 3, 0, ERRORS[5][0], 4, 59),
    (13, 129, 2, 0, ERRORS[3][0], 4, 58),
    (14, 130, 2, 0, ERRORS[5][0], 4, 58),
]

# ── Estilos ───────────────────────────────────────────────
GREEN = "3F6212"
LIME = "65A30D"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=GREEN)
CALC = PatternFill("solid", fgColor="F3F2F8")
ALERT = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=GREEN)
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = CENTER
        cell.border = BOX


def build_xlsx():
    wb = Workbook()

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 30
    ws.column_dimensions["C"].width = 96
    ws["B2"] = "Entrevista en inglés · Rutina de speaking de 14 días"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado (Dani Ortega, Quillfern). Borra los datos de ejemplo de las celdas amarillas y pon los tuyos."
    ws["B3"].font = Font(italic=True, color="6C6880")
    rows = [
        ("Cómo se usa", ""),
        ("1 · Rutina", "Escribe tu fecha de inicio (B2) y la de tu entrevista (D2). Las fechas, la tarea y las 2 preguntas de cada día se calculan solas. Cada día, rellena lo amarillo: palabras por minuto, muletillas, bloqueos, error principal (desplegable), fluidez de 1 a 5 y segundos del pitch."),
        ("2 · Preguntas", "Las 15 preguntas, con tus palabras clave (amarillo). «Veces» cuenta cuántos días ha salido cada una en la Rutina."),
        ("3 · Errores", "Tu lista de errores. «Días» cuenta cuántas veces ha sido tu error principal; si llega a 3, se marca en rojo: es el trabajo de mañana."),
        ("4 · Panel", "Muletillas, fluidez y pitch: tu punto de partida, tu último dato y la media de cada semana, con un gráfico."),
        ("", ""),
        ("La rutina (15 min)", ""),
        ("Min 0–3 · Calienta", "Shadowing: en ChatGPT, «Leer en voz alta» sobre tu pitch y lo repites a la vez."),
        ("Min 3–5 · Pronuncia", "ELSA Speak: las 5 palabras del análisis de ayer, hasta que salgan en verde."),
        ("Min 5–12 · Entrevista", "Modo de voz de ChatGPT con el proyecto del entrevistador: las 2 preguntas del día, sus 3 correcciones y repetir."),
        ("Min 12–15 · Apunta", "Aquí: muletillas, bloqueos, error principal, fluidez y pitch."),
        ("Días 7 y 14", "Simulacro completo: pitch cronometrado y 6 preguntas en «hard mode»."),
        ("", ""),
        ("Leyenda", ""),
        ("Amarillo", "Celda de entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("Cómo medir", "Palabras por minuto: graba 1 minuto, cuenta las palabras (o pide a ChatGPT que cuente las de la transcripción). Muletillas: eh, um, like, you know, so. Fluidez: 1 = me bloqueo, 3 = sigo con pausas, 5 = conversación natural."),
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
        ws.row_dimensions[r].height = 34 if len(v) > 95 else 18
        r += 1

    # ── 2. Rutina ──
    ru = wb.create_sheet("Rutina")
    widths = [7, 12, 20, 62, 13, 12, 11, 30, 12, 11, 9]
    for i, w in enumerate(widths):
        ru.column_dimensions[chr(65 + i)].width = w
    ru["A1"] = "Rutina de 14 días (celdas amarillas = entrada)"
    ru["A1"].font = TITLE
    ru["A2"] = "Inicio"
    ru["B2"] = START
    ru["C2"] = "Entrevista"
    ru["D2"] = INTERVIEW
    ru["E2"] = "Días"
    ru["F2"] = "=D2-B2"
    for c in ("B2", "D2"):
        ru[c].fill = INPUT
        ru[c].number_format = DATE
        ru[c].border = BOX
    for c in ("A2", "C2", "E2"):
        ru[c].font = BOLD
    ru["F2"].fill = CALC
    ru["G2"] = '=IF(F2<14,"⚠ Menos de 14 días: haz 2 sesiones de voz al día","")'
    ru["G2"].font = Font(bold=True, color="B3261E")
    header(ru, 4, ["Día", "Fecha", "Tarea", "Preguntas del día", "Palabras/min", "Muletillas", "Bloqueos", "Error principal", "Fluidez 1–5", "Pitch (s)", "Hecho"])
    ru.row_dimensions[4].height = 30
    dv = DataValidation(type="list", formula1="=Errores!$B$5:$B$14", allow_blank=True)
    dv_fl = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True)
    ru.add_data_validation(dv)
    ru.add_data_validation(dv_fl)
    for i, (d, wpm, fil, blk, err, fl, pit) in enumerate(LOG):
        row = 5 + i
        ru.cell(row=row, column=1, value=d)
        ru.cell(row=row, column=2, value=f"=IF(A{row}=0,$B$2,$B$2+A{row}-1)").number_format = DATE
        ru.cell(row=row, column=3, value=f'=IF(A{row}=0,"Diagnóstico",IF(OR(A{row}=7,A{row}=14),"Simulacro completo","Rutina 15 min"))')
        ru.cell(row=row, column=4, value=(
            f'=IF(A{row}=0,Preguntas!$C$5,IF(OR(A{row}=7,A{row}=14),"Pitch + 6 preguntas al azar en hard mode",'
            f'INDEX(Preguntas!$C$5:$C$19,MOD((A{row}-1)*2,15)+1)&" | "&INDEX(Preguntas!$C$5:$C$19,MOD((A{row}-1)*2+1,15)+1)))'
        ))
        vals = [wpm, fil, blk, err, fl, pit]
        for j, v in enumerate(vals):
            c = ru.cell(row=row, column=5 + j, value=v)
            c.fill = INPUT
            c.border = BOX
        dv.add(f"H{row}")
        dv_fl.add(f"I{row}")
        ru.cell(row=row, column=11, value=f'=IF(COUNT(E{row}:G{row},I{row})>=4,"✓","")')
        for col in (1, 2, 3, 4, 11):
            cell = ru.cell(row=row, column=col)
            cell.fill = CALC
            cell.border = BOX
        ru.cell(row=row, column=4).alignment = Alignment(wrap_text=True, vertical="center")
        ru.row_dimensions[row].height = 30
    ru.conditional_formatting.add("C5:C19", FormulaRule(formula=['C5="Simulacro completo"'], fill=PatternFill("solid", fgColor="FFE7B3"), font=Font(bold=True)))
    ru.conditional_formatting.add("F5:F19", CellIsRule(operator="greaterThan", formula=["4"], fill=ALERT))
    ru.conditional_formatting.add("F5:F19", CellIsRule(operator="lessThanOrEqual", formula=["2"], fill=PatternFill("solid", fgColor="E7F6F3")))
    ru.freeze_panes = "A5"
    ru["A21"] = "Ejemplo inventado: las cifras de Dani son ilustrativas. Bórralas (sólo lo amarillo) y empieza con tu Día 0."
    ru["A21"].font = Font(italic=True, color="6C6880")

    # ── 3. Preguntas ──
    pq = wb.create_sheet("Preguntas")
    for col, w in zip("ABCDEFG", [5, 13, 52, 46, 9, 13, 44]):
        pq.column_dimensions[col].width = w
    pq["A1"] = "Las 15 preguntas"
    pq["A1"].font = TITLE
    pq["A2"] = "Escribe en amarillo tus 5 palabras clave por respuesta. Nunca el texto entero."
    pq["A2"].font = Font(italic=True, color="6C6880")
    header(pq, 4, ["N.º", "Grupo", "Pregunta", "Mis 5 palabras clave", "Veces", "Estado", "Repregunta probable"])
    for i, (n, g, q, kw, _ans, fu) in enumerate(QUESTIONS):
        row = 5 + i
        pq.cell(row=row, column=1, value=n)
        pq.cell(row=row, column=2, value=g)
        pq.cell(row=row, column=3, value=q)
        c = pq.cell(row=row, column=4, value=kw)
        c.fill = INPUT
        # «~?» porque ? es comodín en CONTAR.SI.
        pq.cell(row=row, column=5, value=f'=COUNTIF(Rutina!$D$5:$D$19,"*"&SUBSTITUTE(C{row},"?","~?")&"*")')
        pq.cell(row=row, column=6, value=f'=IF(E{row}>=2,"Lista",IF(E{row}=1,"Practicada","Pendiente"))')
        pq.cell(row=row, column=7, value=fu)
        for col in range(1, 8):
            pq.cell(row=row, column=col).border = BOX
            pq.cell(row=row, column=col).alignment = Alignment(wrap_text=True, vertical="center")
        for col in (5, 6):
            pq.cell(row=row, column=col).fill = CALC
        pq.row_dimensions[row].height = 30
    pq.conditional_formatting.add("F5:F19", FormulaRule(formula=['F5="Pendiente"'], fill=ALERT))
    pq.conditional_formatting.add("F5:F19", FormulaRule(formula=['F5="Lista"'], fill=PatternFill("solid", fgColor="E7F6F3")))

    # ── 4. Errores ──
    er = wb.create_sheet("Errores")
    for col, w in zip("ABCDEF", [4, 36, 38, 16, 8, 24]):
        er.column_dimensions[col].width = w
    er["A1"] = "Errores que se repiten"
    er["A1"].font = TITLE
    er["A2"] = "Añade los tuyos en amarillo. Si uno es tu error principal 3 días o más, trabájalo mañana en la sesión de voz y en ELSA."
    er["A2"].font = Font(italic=True, color="6C6880")
    header(er, 4, ["", "Error", "Corrección", "Tipo", "Días", "Alerta"])
    for i, (e, fix, kind) in enumerate(ERRORS):
        row = 5 + i
        er.cell(row=row, column=1, value=i + 1)
        for j, v in enumerate((e, fix, kind)):
            c = er.cell(row=row, column=2 + j, value=v)
            c.fill = INPUT
            c.border = BOX
        er.cell(row=row, column=5, value=f"=COUNTIF(Rutina!$H$5:$H$19,B{row})").fill = CALC
        er.cell(row=row, column=6, value=f'=IF(COUNTIF(Rutina!$H$5:$H$19,B{row})>=3,"⚠ Trabájalo mañana","")').fill = CALC
        er.cell(row=row, column=6).font = Font(bold=True, color="B3261E")
    er.conditional_formatting.add("B5:F14", FormulaRule(formula=["$E5>=3"], fill=ALERT))

    # ── 5. Panel ──
    pa = wb.create_sheet("Panel")
    pa.column_dimensions["A"].width = 44
    pa.column_dimensions["B"].width = 16
    pa["A1"] = "Panel · ¿estás mejorando?"
    pa["A1"].font = TITLE
    kpis = [
        ("Fluidez media · días 1–7", "=IFERROR(AVERAGE(Rutina!I6:I12),\"—\")", "0.0"),
        ("Fluidez media · días 8–14", "=IFERROR(AVERAGE(Rutina!I13:I19),\"—\")", "0.0"),
        ("Muletillas · día 0", "=Rutina!F5", "0"),
        ("Muletillas · último día con datos", "=IFERROR(INDEX(Rutina!F5:F19,COUNT(Rutina!F5:F19)),\"—\")", "0"),
        ("Palabras por minuto · día 0", "=Rutina!E5", "0"),
        ("Palabras por minuto · último dato", "=IFERROR(INDEX(Rutina!E5:E19,COUNT(Rutina!E5:E19)),\"—\")", "0"),
        ("Pitch · primer cronometraje (s)", "=Rutina!J6", "0"),
        ("Pitch · último cronometraje (s)", "=IFERROR(INDEX(Rutina!J6:J19,COUNT(Rutina!J6:J19)),\"—\")", "0"),
        ("Días completados (de 14)", '=COUNTIF(Rutina!K6:K19,"✓")', "0"),
        ("Pitch por debajo de 60 s", '=IF(B11<=60,"Sí ✓","Todavía no: quita una frase")', "@"),
        ("Error a trabajar mañana", '=IFERROR(INDEX(Errores!B5:B14,MATCH(MAX(Errores!E5:E14),Errores!E5:E14,0)),"—")', "@"),
    ]
    for i, (k, f, fmt) in enumerate(kpis):
        row = 4 + i
        pa.cell(row=row, column=1, value=k).font = BOLD
        c = pa.cell(row=row, column=2, value=f)
        c.fill = CALC
        c.border = BOX
        c.number_format = fmt
        c.alignment = Alignment(horizontal="right")
    pa.column_dimensions["B"].width = 30
    ch = LineChart()
    ch.title = "Muletillas y fluidez por día"
    ch.y_axis.title = "Valor"
    ch.x_axis.title = "Día"
    ch.height, ch.width = 8, 18
    data = Reference(ru, min_col=6, min_row=4, max_row=19)
    data2 = Reference(ru, min_col=9, min_row=4, max_row=19)
    ch.add_data(data, titles_from_data=True)
    ch.add_data(data2, titles_from_data=True)
    ch.set_categories(Reference(ru, min_col=1, min_row=5, max_row=19))
    pa.add_chart(ch, "D3")
    ch2 = LineChart()
    ch2.title = "Pitch (segundos): objetivo ≤ 60"
    ch2.height, ch2.width = 7, 18
    ch2.add_data(Reference(ru, min_col=10, min_row=4, max_row=19), titles_from_data=True)
    ch2.set_categories(Reference(ru, min_col=1, min_row=5, max_row=19))
    pa.add_chart(ch2, "D20")

    path = OUT / "rutina-speaking-14-dias.xlsx"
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


PHRASES = [
    ("Ganar tiempo", "That's a good question. Let me think about it for a second."),
    ("Ganar tiempo", "Let me make sure I understand: you're asking about…, right?"),
    ("Ganar tiempo", "There are two parts to that. First…"),
    ("Ganar tiempo", "The best example I can think of is…"),
    ("Ganar tiempo", "Off the top of my head, I'd say…"),
    ("Pedir que repitan", "Sorry, the audio cut out for a second. Could you repeat the last part?"),
    ("Pedir que repitan", "Could you rephrase the question? I want to make sure I answer the right thing."),
    ("Reparar", "Sorry, let me rephrase that."),
    ("Reparar", "What I mean is…"),
    ("Reparar", "Sorry, I meant fifteen, one-five, not fifty."),
    ("Reparar", "Let me put it another way."),
    ("Reparar", "Let me go back one step."),
    ("Ordenar", "I'll give you the short version, and I can go deeper if useful."),
    ("Ordenar", "The context was… What I did was… The result was…"),
    ("Cerrar", "So, in short: …"),
    ("Cerrar", "Does that answer your question?"),
    ("Cerrar", "I can go deeper into the numbers if that's useful."),
    ("No sé la respuesta", "I haven't worked with that directly, but here's how I'd approach it."),
    ("No sé la respuesta", "I don't know that one, but I'd find out by…"),
    ("Final de la llamada", "Thank you, I really enjoyed the conversation. What are the next steps?"),
]

FALSE_FRIENDS = [
    ("actually", "en realidad", "actualmente → currently / right now"),
    ("eventually", "al final, con el tiempo", "eventualmente → occasionally"),
    ("assist", "ayudar", "asistir a → attend"),
    ("career", "trayectoria profesional", "carrera (estudios) → degree"),
    ("sensible", "sensato", "sensible → sensitive"),
    ("realise", "darse cuenta", "realizar → carry out / do"),
    ("attend", "asistir a", "atender → deal with / help"),
    ("library", "biblioteca", "librería → bookshop"),
    ("compromise", "acuerdo con concesiones", "compromiso → commitment"),
    ("discuss", "hablar de, debatir", "discutir (pelear) → argue"),
    ("exit", "salida", "éxito → success"),
    ("formation", "formación (geológica, de un equipo)", "formación (cursos) → training"),
]

GRAMMAR = [
    ("I'm working here since 2020.", "I've been working here since 2020."),
    ("I have 6 years working in fintech.", "I've worked in fintech for six years."),
    ("I am the responsible of payments.", "I lead payments. / I'm in charge of payments."),
    ("I work in Cobalto.", "I work at Cobalto."),
    ("Is very important for me.", "It's very important to me."),
    ("The people is very nice.", "The people are very nice."),
    ("I did a decision.", "I made a decision."),
    ("I'm agree.", "I agree."),
    ("Depends of the case.", "It depends on the case."),
    ("We are 7 engineers.", "There are seven engineers on the team."),
]


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.1)
        s.top_margin = s.bottom_margin = Cm(1.9)

    h = doc.add_heading("Entrevista en inglés: pitch, 15 respuestas y frases de rescate", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    p.add_run("45 MIN CHALLENGE · ActiveXRemote · Remote Professional").bold = True
    doc.add_paragraph("Caso de EJEMPLO inventado: Dani Ortega, product manager en Cobalto Pagos (ficticia), prepara su entrevista con Quillfern (fintech ficticia de Dublín) para «Senior Product Manager (Remote, EU)». Las respuestas son de ejemplo: cámbialas por las tuyas y no te quedes con ninguna cifra que no sea tuya.")

    doc.add_heading("1. Tu pitch de 60 segundos", 1)
    doc.add_paragraph("125–145 palabras ≈ 60 segundos a ritmo de entrevista. Cinco bloques:")
    table(doc, ["Bloque", "Tiempo", "Plantilla"], [(ln.split(":")[0].split(" (")[0], ln.split("(")[1].split(")")[0], ln.split("): ", 1)[1]) for ln in PITCH_TEMPLATE.split("\n")], [3.2, 1.6, 12])
    doc.add_paragraph("Ejemplo de Dani (" + str(len(PITCH_EXAMPLE.split())) + " palabras):").runs[0].bold = True
    q = doc.add_paragraph(PITCH_EXAMPLE)
    q.paragraph_format.left_indent = Cm(0.8)
    q.runs[0].italic = True
    doc.add_paragraph("Mi pitch (escríbelo aquí):")
    note(doc, "\n\n\n\n", "FFFFFF")
    doc.add_paragraph("Comprueba: [ ] menos de 60 s cronometrado · [ ] 2 cifras reales de mi CV · [ ] algo concreto de la empresa · [ ] termina con una pregunta · [ ] números escritos con letras")

    doc.add_heading("2. Las 15 preguntas", 1)
    doc.add_paragraph("STAR en 90 segundos para las de experiencia: Situación 20 % · Tarea 20 % · Acción 40 % (lo que hiciste TÚ: «I», no «we») · Resultado 20 % con una cifra. En la chuleta, sólo las 5 palabras clave.")
    for n, g, qq, kw, ans, fu in QUESTIONS:
        doc.add_heading(f"{n}. {qq}", 3)
        pp = doc.add_paragraph()
        pp.add_run(f"{g} · Palabras clave de ejemplo: ").bold = True
        pp.add_run(kw)
        pa = doc.add_paragraph()
        pa.add_run("Respuesta de ejemplo: ").bold = True
        pa.add_run(ans).italic = True
        pf = doc.add_paragraph()
        pf.add_run("Repregunta probable: ").bold = True
        pf.add_run(fu)
        doc.add_paragraph("Mis 5 palabras clave: ______________________________________________")

    doc.add_heading("3. Banco de frases", 1)
    table(doc, ["Para", "Frase"], PHRASES, [3.6, 13])
    note(doc, "Elige 6 (3 para ganar tiempo y 3 para reparar) y dilas en voz alta tres veces cada una. Escríbelas en tu chuleta.")

    doc.add_heading("4. Falsos amigos", 1)
    table(doc, ["Palabra", "Significa", "Lo que quieres decir → en inglés"], FALSE_FRIENDS, [3, 4.8, 8.8])

    doc.add_heading("5. Diez errores de gramática que delatan", 1)
    table(doc, ["Lo que se oye", "Lo que dice un nativo"], GRAMMAR, [8.3, 8.3])
    doc.add_paragraph("Pronunciación: fifTEEN / FIFty, eighTEEN / EIGHty (en una cifra importante, añade «one-five»). Terminación -ed: worked, launched, helped con /t/; needed, started, decided con una sílaba más. Sin «e» delante de s + consonante: strategy, Spain, startup, stakeholder (no «estrategy»).")

    doc.add_heading("6. La rutina de 14 días", 1)
    rows = []
    for d in range(0, 15):
        date = START if d == 0 else START + dt.timedelta(days=d - 1)
        if d == 0:
            qs, task = QUESTIONS[0][2], "Diagnóstico: graba 1 minuto sin preparar"
        elif d in (7, 14):
            qs, task = "Pitch + 6 preguntas al azar", "Simulacro completo en hard mode"
        else:
            a, b = ((d - 1) * 2) % 15, ((d - 1) * 2 + 1) % 15
            qs, task = f"{QUESTIONS[a][0]}. {QUESTIONS[a][2]} | {QUESTIONS[b][0]}. {QUESTIONS[b][2]}", "Rutina de 15 minutos"
        rows.append((d, date.strftime("%d/%m"), task, qs))
    table(doc, ["Día", "Fecha", "Tarea", "Preguntas"], rows, [1.1, 1.6, 4.6, 9.4])

    doc.add_heading("7. El día de la entrevista", 1)
    for s in [
        "La víspera: duerme. Repasa sólo la chuleta, no los textos.",
        "30 minutos antes: prueba cámara, micro y auriculares con micrófono. Cierra notificaciones.",
        "Coloca la ventana de la videollamada justo debajo de la cámara: mirarles es mirar a cámara.",
        "Chuleta en un pósit junto a la cámara: 5 palabras por pregunta y tus 6 frases de rescate.",
        "10 minutos antes: pitch dos veces en voz alta. Nunca entres en frío.",
        "Durante: habla un poco más despacio de lo normal. Pausa antes de cada cifra. Dos segundos de silencio antes de responder suenan a seguridad.",
        "Si no entiendes: «Sorry, the audio cut out for a second. Could you repeat the last part?».",
        "Al final: tus dos preguntas y «What are the next steps?».",
        "Después: apunta las preguntas que te hicieron. Son tu material para el siguiente simulacro.",
    ]:
        doc.add_paragraph(s, style="List Bullet")

    doc.add_heading("8. Preguntas para hacer tú (elige 2)", 1)
    for s in [
        "What does success look like in this role in the first 90 days?",
        "How does the team make decisions asynchronously?",
        "What's the biggest challenge the team is facing right now?",
        "How do you measure the impact of product decisions here?",
        "How much overlap in working hours do you expect across time zones?",
        "What do people who do well here have in common?",
        "What are the next steps in the process?",
    ]:
        doc.add_paragraph(s, style="List Bullet")
    note(doc, "Aviso: precios y funciones de las apps (ChatGPT, ELSA Speak, Speak) comprobados el 4 de diciembre de 2026; cambian por país, tienda y promoción. Revisa el precio en la app antes de pagar y cancela las pruebas desde la tienda del móvil si no vas a seguir.", "EEF4FA")

    path = OUT / "respuestas-entrevista-ingles.docx"
    doc.save(path)
    return path


# ── Prompts ───────────────────────────────────────────────
HARD_MODE = """Hard mode. From now on:
- After each of my answers, ask ONE natural follow-up question about something I said ("Why?", "What would you do differently?", "What was your role exactly?").
- Interrupt me politely if I talk for more than 2 minutes: "Sorry to interrupt — can you give me the short version?"
- Change the order of the questions.
- Keep the feedback rule: only my top 3 errors, then I repeat."""

MOCK = """Final mock interview (day 7 and day 14).
1. Ask me "Tell me about yourself" and time my answer in your head: tell me if it felt longer than 60 seconds.
2. Then ask me 6 questions from my list, in random order, in hard mode. NO feedback between questions: just a natural reaction, like a real interviewer.
3. When I say "finish", give me a scorecard from 1 to 5 for: clarity, structure (STAR), English accuracy, fluency, and confidence. One sentence per score.
4. Then my top 3 errors of the whole interview and the one answer I should rewrite before the real interview."""

def build_prompts():
    path = OUT / "prompts-voz-chatgpt.md"
    path.write_text(f"""# Prompts · Entrevista en inglés con IA de voz (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega → Quillfern (empresas ficticias). Cambia lo que va entre [CORCHETES].

## Cómo montarlo
1. chatgpt.com › Proyectos › Nuevo proyecto › «Entrevista [empresa]».
2. Instrucciones del proyecto: pega el prompt 3 (el entrevistador) con tu puesto, la empresa y las preguntas de hoy (la pestaña Rutina de la hoja te dice cuáles).
3. Añadir archivos: tu CV y la oferta. Así cada chat del proyecto los conoce.
4. Abre un chat del proyecto y pulsa el botón de voz del cuadro de mensaje (en el móvil, el icono de voz). Di «Let's start».
5. Al terminar, di «finish», cierra la voz y, en el mismo chat (con la transcripción), pega el prompt 4.

Límites de voz (comprobados el 4 dic. 2026 en la ayuda de OpenAI): el plan gratuito tiene voz limitada; Go y Plus, 3 horas cada 24 horas. La transcripción puede no coincidir exactamente con lo que dijiste.

---

## 1. Pitch de 60 segundos desde tu CV
```
{PROMPT_PITCH}
```

## 2. Tus 15 respuestas con palabras clave
```
{PROMPT_ANSWERS}
```

Las 15 preguntas:
```
{chr(10).join(f"{n}. {q}" for n, _g, q, *_ in QUESTIONS)}
```

## 3. El entrevistador de voz (instrucciones del proyecto)
```
{VOICE_PROMPT}
```

## 4. Análisis de la transcripción (por escrito, al terminar)
```
{ANALYSIS_PROMPT}
```

## 5. Modo difícil (dilo al empezar o pégalo en el chat)
```
{HARD_MODE}
```

## 6. Simulacro final (días 7 y 14)
```
{MOCK}
```

## 7. Shadowing con tu pitch
Pega tu pitch en un chat, pulsa «Leer en voz alta» bajo el mensaje (o en sus tres puntos) y habla a la vez que la voz durante 3 minutos.
""", encoding="utf-8")
    return path


# ── 50 palabras ───────────────────────────────────────────
WORDS = [
    ("stakeholder", "STAKE-hold-er", "Añadir una «e» delante: «estakeholder»", "I brought every stakeholder into one doc."),
    ("strategy", "STRAT-e-gy", "«estrategy»; acento en la 1.ª sílaba", "Our strategy was simple."),
    ("startup", "START-up", "«estartup»", "I joined a startup in 2020."),
    ("Spain", "SPAIN", "«Espain»", "I'm based in Spain."),
    ("engineer", "en-gi-NEER", "Acento en la 1.ª: EN-gi-neer", "Seven engineers across three time zones."),
    ("effortless", "EF-fort-less", "Acento en la 2.ª", "Making payments feel effortless."),
    ("eighteen", "eigh-TEEN", "Que suene como eighty", "Conversion went up eighteen percent."),
    ("eighty", "EIGH-ty", "Que suene como eighteen", "Eighty percent of users pay by card."),
    ("fifteen", "fif-TEEN", "Que suene como fifty", "Fifteen people joined the team."),
    ("fifty", "FIF-ty", "Que suene como fifteen", "Fifty thousand transactions a day."),
    ("thirteen", "thir-TEEN", "Que suene como thirty", "Thirteen markets."),
    ("thirty", "THIR-ty", "Que suene como thirteen", "A thirty-day review."),
    ("percent", "per-CENT", "Acento en la 1.ª", "Eighteen percent."),
    ("develop", "de-VEL-op", "Acento en la última", "We develop in two-week cycles."),
    ("development", "de-VEL-op-ment", "Acento en «ment»", "Product development."),
    ("analysis", "a-NAL-y-sis", "Acento en la 1.ª", "A quick analysis of the data."),
    ("analyse", "AN-a-lyse", "Acento en la 2.ª", "I analyse the funnel every week."),
    ("hypothesis", "hy-POTH-e-sis", "Acento en la 3.ª", "Our hypothesis was wrong."),
    ("strategic", "stra-TE-gic", "«estrategic»", "A strategic decision."),
    ("priority", "pri-OR-i-ty", "Acento en la última", "Our top priority."),
    ("prioritise", "pri-OR-i-tise", "Acento en la 1.ª", "I prioritise by impact."),
    ("colleague", "COL-league", "Pronunciar «co-le-a-gue»", "A colleague in Lisbon."),
    ("company", "COM-pa-ny", "Acento en la 2.ª", "A payments company."),
    ("customer", "CUS-tom-er", "Acento en la 2.ª", "Customer interviews."),
    ("executive", "ex-EC-u-tive", "Acento en la 1.ª", "The executive team."),
    ("product", "PROD-uct", "Acento en la 2.ª", "Product manager."),
    ("process", "PRO-cess", "Acento en la 2.ª", "A clear process."),
    ("determine", "de-TER-mine", "Pronunciar «de-ter-MAIN»", "To determine the price."),
    ("comfortable", "COMF-ta-ble", "Cuatro sílabas: «com-for-ta-ble»", "I'm comfortable with ambiguity."),
    ("focus", "FO-cus", "Acento en la 2.ª", "I focus on one thing."),
    ("result", "re-SULT", "Acento en la 1.ª", "The result was…"),
    ("success", "suc-CESS", "Acento en la 1.ª", "What does success look like?"),
    ("successful", "suc-CESS-ful", "Acento en la 1.ª", "A successful launch."),
    ("increase (verbo)", "in-CREASE", "Igual que el nombre (IN-crease)", "We increased conversion."),
    ("average", "AV-er-age", "Acento en la 2.ª", "On average."),
    ("revenue", "REV-e-nue", "Acento en la 2.ª", "Revenue grew."),
    ("metrics", "MET-rics", "Añadir vocal final", "Our key metrics."),
    ("asynchronous", "a-SYN-chro-nous", "Acento en la 1.ª", "Asynchronous communication."),
    ("iterate", "IT-er-ate", "Acento en la última", "We iterate every week."),
    ("roadmap", "ROAD-map", "Acento en «map»", "The product roadmap."),
    ("onboarding", "ON-board-ing", "Acento en «board»", "Remote onboarding."),
    ("negotiate", "ne-GO-ti-ate", "Pronunciar «ne-go-ci-ate»", "We negotiated a smaller scope."),
    ("opportunity", "op-por-TU-ni-ty", "Acento en la 1.ª", "A great opportunity."),
    ("achievement", "a-CHIEVE-ment", "Acento en la 1.ª", "My biggest achievement."),
    ("challenge", "CHAL-lenge", "Acento en la 2.ª", "The main challenge."),
    ("environment", "en-VI-ron-ment", "Acento en la última", "A remote environment."),
    ("technology", "tech-NOL-o-gy", "Acento en la 1.ª", "Payments technology."),
    ("worked", "WORKED (1 sílaba)", "«wor-ked», 2 sílabas", "I worked with legal."),
    ("launched", "LAUNCHED (1 sílaba)", "«laun-ched», 2 sílabas", "We launched in Mexico."),
    ("decided", "de-CI-ded (3 sílabas)", "Comerse la última", "I decided to stop it."),
    ("career", "ca-REER", "Acento en la 1.ª (como «Korea»)", "In my career…"),
]


def build_csv():
    path = OUT / "pronunciacion-50-palabras.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["N.º", "Palabra", "Sílaba fuerte", "Error típico de quien habla español", "Frase de ejemplo", "Escúchala (YouGlish)", "La uso en mis respuestas (Sí/No)", "En verde en ELSA (Sí/No)"])
        for i, (word, stress, err, ex) in enumerate(WORDS[:50], start=1):
            q = word.split(" (")[0].replace(" ", "%20")
            w.writerow([i, word, stress, err, ex, f"https://youglish.com/pronounce/{q}/english", "", ""])
    return path


# ── Calendario ────────────────────────────────────────────
def build_ics():
    path = OUT / "rutina-14-dias.ics"
    now = "20261204T080000Z"
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE ingles-entrevistas//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Speaking 15 min · 14 días"]
    for d in range(1, 15):
        day = START + dt.timedelta(days=d - 1)
        if d in (7, 14):
            title = f"Día {d} · Simulacro completo (inglés)"
            desc = "Pitch cronometrado + 6 preguntas en hard mode con el entrevistador de voz (prompt 6). Apunta la puntuación en la hoja."
        else:
            a, b = ((d - 1) * 2) % 15, ((d - 1) * 2 + 1) % 15
            title = f"Día {d} · Speaking 15 min"
            desc = f"0-3 shadowing con tu pitch · 3-5 ELSA (5 palabras) · 5-12 voz ChatGPT: «{QUESTIONS[a][2]}» y «{QUESTIONS[b][2]}» · 12-15 apunta en rutina-speaking-14-dias.xlsx."
        s = day.strftime("%Y%m%d")
        desc = desc.replace(",", "\\,").replace(";", "\\;")
        lines += [
            "BEGIN:VEVENT",
            f"UID:ingles-entrevistas-dia-{d}@activexremote",
            f"DTSTAMP:{now}",
            f"DTSTART:{s}T083000",
            f"DTEND:{s}T084500",
            f"SUMMARY:{title}",
            f"DESCRIPTION:{desc}",
            "BEGIN:VALARM",
            "TRIGGER:-PT5M",
            "ACTION:DISPLAY",
            "DESCRIPTION:Speaking en 5 minutos",
            "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    # Las líneas de un .ics no deben pasar de 75 octetos: se pliegan.
    out = []
    for ln in lines:
        b = ln.encode("utf-8")
        while len(b) > 74:
            cut = 74
            while (b[cut] & 0xC0) == 0x80:
                cut -= 1
            out.append(b[:cut].decode("utf-8"))
            b = b" " + b[cut:]
        out.append(b.decode("utf-8"))
    path.write_text("\r\n".join(out) + "\r\n", encoding="utf-8")
    return path


# ── Chuleta ───────────────────────────────────────────────
def build_png():
    Wd, Hd = 1600, 900
    img = Image.new("RGB", (Wd, Hd), "#fff8d6")
    d = ImageDraw.Draw(img)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 46)
        h2 = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 28)
        txt = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 25)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 20)
        kwf = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 23)
    except OSError:
        big = h2 = txt = sm = kwf = ImageFont.load_default()
    d.rectangle((0, 0, Wd, 90), fill="#3f6212")
    d.text((50, 22), "Chuleta junto a la cámara · Quillfern · Senior PM", font=big, fill="white")
    d.text((1170, 36), "Ejemplo inventado (Dani Ortega)", font=sm, fill="#d9f99d")
    cols = [
        ("PITCH (60 s)", ["fintech · 6 years", "checkout team · 7 eng · 3 zones", "eighteen percent (one-eight)", "Portugal + Mexico", "async handbook → question"]),
        ("PALABRAS CLAVE", [f"{n}. " + " · ".join(kw.split(" · ")[:4]) for n, _g, _q, kw, *_ in QUESTIONS[4:11]]),
        ("RESCATE", ["Let me think for a second.", "You're asking about…, right?", "The audio cut out…", "Sorry, let me rephrase.", "What I mean is…", "Does that answer it?"]),
    ]
    x = 50
    for title, items in cols:
        wcol = {"PITCH (60 s)": 430, "PALABRAS CLAVE": 600, "RESCATE": 420}[title]
        d.rounded_rectangle((x, 120, x + wcol, 760), radius=22, fill="white", outline="#e0d9a8", width=3)
        d.text((x + 24, 140), title, font=h2, fill="#3f6212")
        y = 196
        for it in items:
            d.text((x + 24, y), it, font=txt if title != "PALABRAS CLAVE" else kwf, fill="#161326")
            y += 74 if title != "PALABRAS CLAVE" else 76
        x += wcol + 25
    d.text((50, 790), "Recuerda: respira 2 s antes de responder · un poco más despacio · pausa antes de cada cifra · mira a la cámara, no a la chuleta.", font=txt, fill="#6c6880")
    d.text((50, 840), "45 MIN CHALLENGE · ActiveXRemote · Imprímela o cópiala en un pósit. Sólo palabras clave, nunca frases enteras.", font=sm, fill="#9a96ad")
    path = OUT / "chuleta-camara.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    files = [build_xlsx(), build_docx(), build_prompts(), build_csv(), build_ics(), build_png()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print(f"\nPitch de ejemplo: {len(PITCH_EXAMPLE.split())} palabras · {len(WORDS[:50])} palabras en la lista")
