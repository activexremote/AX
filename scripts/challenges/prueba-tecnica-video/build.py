#!/usr/bin/env python3
"""
Genera los descargables del challenge «Gana la prueba de trabajo y la
entrevista asíncrona en vídeo» (Remote Professional, versión PRO) en
private/challenges/prueba-tecnica-video/.

    python3 scripts/challenges/prueba-tecnica-video/build.py

Caso de EJEMPLO, inventado: Dani Ferrán, analista de datos de producto, y la
empresa ficticia Lumo Analytics, que le manda una prueba para llevar a casa
de unas 4 horas y una entrevista asíncrona de tres preguntas. Cualquier
parecido con personas o empresas reales es casual. Los datos coinciden con
los del vídeo (src/lib/challenges/videos/prueba-tecnica-video.ts).

Archivos:
  1. planificador-take-home.xlsx      Time-box, cronómetro de respuestas y rúbrica, con fórmulas.
  2. playbook-prueba-y-video.docx     El método completo y el caso de ejemplo.
  3. plantillas-take-home.md          Email, supuestos, decisiones, recorte, README y guion del Loom.
  4. prompts-claude-prueba-video.md   Instrucciones del Proyecto y 5 prompts.
  5. tarjeta-respuestas-video.png     Tarjetas de ensayo de 3 palabras (ejemplo y en blanco).
  6. checklist-camara-luz-audio.md    Plató, invitación y rutina de los 10 minutos antes.
"""

from __future__ import annotations

import datetime as dt
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "prueba-tecnica-video"
OUT.mkdir(parents=True, exist_ok=True)

CASE = "Caso de EJEMPLO inventado: Dani Ferrán (analista de datos de producto) y Lumo Analytics (empresa ficticia). Cambia los datos por los tuyos."

# ── Los datos del caso (los mismos que en el vídeo) ───────
BRIEF = [
    "Lumo Analytics · Prueba para Product Data Analyst (remoto, UE)",
    "Te adjuntamos suscripciones.csv (12.000 filas, enero–junio).",
    "1. ¿Qué explica la caída de retención del mes 2?",
    "2. Propón tres acciones priorizadas.",
    "Tiempo recomendado: unas 4 horas. Entrega en 5 días naturales:",
    "un repositorio o carpeta con tu análisis y un vídeo de 5 minutos como máximo.",
    "Valoramos: claridad, criterio y comunicación.",
]

PLAN = [
    ("Leer el enunciado y listar dudas", "Arranque", 15),
    ("Email de preguntas (y seguir sin esperar)", "Arranque", 10),
    ("Supuestos y plan en una página", "Arranque", 15),
    ("Explorar y limpiar los datos", "Núcleo", 40),
    ("Análisis principal (lo imprescindible)", "Núcleo", 65),
    ("Tres recomendaciones priorizadas", "Núcleo", 25),
    ("README y entregable", "Entrega", 25),
    ("Grabar el Loom (≤ 5 min, 2 tomas)", "Entrega", 20),
    ("Colchón y revisión final", "Colchón", 25),
]
assert sum(m for _, _, m in PLAN) == 240

LOOM = [
    ("0:00", "Contexto", 20, "Quién eres, qué te pidieron y en qué vas a centrar el vídeo."),
    ("0:20", "Resultado", 70, "El hallazgo y las tres acciones. Lo primero, no lo último."),
    ("1:30", "Cómo", 90, "El recorrido por el análisis: solo las dos o tres pantallas clave."),
    ("3:00", "Decisiones", 60, "Supuestos, lo que descartaste y por qué. Aquí se ve el criterio."),
    ("4:00", "Siguiente paso", 40, "Qué harías con más tiempo y una invitación a comentarlo juntos."),
]
assert sum(x[2] for x in LOOM) == 280  # 4:40

PARTS = [("Titular", 0.125), ("Prueba", 0.625), ("Puente", 0.25)]

QUESTIONS = [
    ("Cuéntanos un análisis tuyo que cambiara una decisión de producto.", 30, 120, ("Onboarding: 3 pasos → 1", "Activación +9 pts", "Lumo: retención mes 2")),
    ("¿Cómo trabajas con un equipo repartido en varias zonas horarias?", 30, 90, ("Doc antes de reunión", "Loom de 3 min", "Solape: 2 h fijas")),
    ("¿Por qué Lumo Analytics y por qué ahora?", 30, 60, ("Producto que uso", "Datos de suscripción", "Lo que aporto en 90 días")),
]

ASSUMPTIONS = [
    ("S1", "Retención del mes 2 = seguir activo a los 60 días del alta.", "Es la definición más habitual en suscripción.", "Recalculo con la definición de Lumo; el resto del análisis no cambia."),
    ("S2", "Las bajas por impago no son bajas voluntarias.", "Tienen otra causa y otra solución (cobros).", "Las sumo y lo indico en Limitaciones."),
    ("S3", "Entrego notebook + README en un repositorio.", "Es lo que permite reproducir el análisis.", "Exporto el notebook a PDF."),
]
DECISIONS = [
    ("09:40", "Analizo por cohorte de alta mensual.", "Retención global por mes.", "La caída solo aparece en las cohortes de marzo a junio."),
    ("10:15", "Separo las bajas por impago (S2).", "Tratarlas como voluntarias.", "Mezclarlas esconde el efecto del onboarding."),
    ("11:30", "Dejo fuera el modelo predictivo de bajas.", "Entrenar un modelo.", "No cabe en 4 h; va a «Con más tiempo haría»."),
]
CUT = {
    "Imprescindible": ["Responder a las dos preguntas del enunciado.", "Tres acciones priorizadas con su impacto esperado.", "README que se lee en 2 minutos y vídeo de menos de 5."],
    "Deseable": ["Un panel interactivo.", "Tests del código de limpieza."],
    "Fuera de alcance (Con más tiempo haría)": ["Un modelo predictivo de bajas.", "Cruzar con datos de soporte."],
}

# ── Estilos de la hoja ────────────────────────────────────
NAVY = "1F2A44"
ACCENT = "625DF5"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=NAVY)
SOFT = PatternFill("solid", fgColor="EEF0FB")
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=NAVY)
MUTED = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
HHMM = "hh:mm"
PCT = "0%"
PCT1 = "0.0%"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = CENTER
        cell.border = BOX


def box(ws, rng):
    for row in ws[rng]:
        for c in row:
            c.border = BOX


def ok_bad(ws, rng, ok_text="✓"):
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'LEFT({rng.split(":")[0]},1)="{ok_text}"'], fill=OKF, font=Font(bold=True, color="0B7A6B")))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'LEFT({rng.split(":")[0]},1)="✕"'], fill=BADF, font=Font(bold=True, color="B3261E")))


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 110
    lines = [
        ("Planificador de take-home y entrevista en vídeo · 45 MIN CHALLENGE · PRO", TITLE),
        (CASE, MUTED),
        ("", None),
        ("Cómo se usa", BOLD),
        ("1. Rellena solo las celdas amarillas. Las grises se calculan solas.", None),
        ("2. Plan: hora de inicio (C4), horas recomendadas (C5) y minutos de cada bloque (columna D). El total tiene que cuadrar con las horas recomendadas.", None),
        ("3. El colchón (fase «Colchón») debe ser ≥ el mínimo de C6 (10 % por defecto). «Entrega cerrada» es la hora a la que cierras el entregable: lo que falte pasa a «Con más tiempo haría».", None),
        ("4. Respuestas: tus preguntas probables, el tiempo para pensar y el de respuesta (60, 90 o 120 s). La hoja reparte Titular / Prueba / Puente y te dice cuántas palabras caben a tu ritmo.", None),
        ("5. Rúbrica: puntúa de 1 a 5 cada criterio en dos versiones (borrador y final; toma 1 y toma 2). Por debajo del 80 %, aplica la mejora con más peso que te indica la hoja.", None),
        ("", None),
        ("El enunciado de ejemplo (inventado)", BOLD),
        *[(x, None) for x in BRIEF],
        ("", None),
        ("Reglas que no se negocian", BOLD),
        ("· Pregunta en los primeros 30 minutos, cada duda con su «(Supongo: …)», y sigue sin esperar respuesta.", None),
        ("· Respeta el tiempo recomendado y decláralo en el README: «Tiempo invertido: 3 h 50 min (recomendado: 4 h)».", None),
        ("· El resultado va primero: TL;DR en el README y antes del segundo 30 en el vídeo.", None),
        ("· En vídeo: tarjeta de 3 palabras, lente a la altura de los ojos, luz delante y terminar 5–10 s antes del límite.", None),
        ("", None),
        ("Excel en español muestra las fórmulas con sus nombres en español (SUMA, SI, SUMAR.SI, SUMAPRODUCTO, INDICE, COINCIDIR). Google Sheets las abre igual.", MUTED),
    ]
    for i, (txt, font) in enumerate(lines, start=1):
        c = ws.cell(row=i, column=2, value=txt)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        if font:
            c.font = font

    # ── Plan ──
    ws = wb.create_sheet("Plan")
    for col, w in zip("ABCDEFGH", [5, 44, 13, 11, 10, 10, 12, 13]):
        ws.column_dimensions[col].width = w
    ws["A1"] = "Time-box de la prueba para llevar a casa"
    ws["A1"].font = TITLE
    ws["A2"] = CASE
    ws["A2"].font = MUTED
    params = [
        (4, "Hora de inicio", dt.time(9, 0), HHMM),
        (5, "Horas recomendadas por la empresa", 4, "0.0"),
        (6, "Colchón mínimo (% del total)", 0.10, PCT),
    ]
    for r, lab, val, fmt in params:
        ws.cell(row=r, column=2, value=lab).font = BOLD
        c = ws.cell(row=r, column=3, value=val)
        c.fill = INPUT
        c.number_format = fmt
        c.border = BOX
    header(ws, 8, ["#", "Bloque", "Fase", "Minutos", "Inicio", "Fin", "% del total", "Acumulado (min)"])
    first, last = 9, 9 + len(PLAN) - 1
    for i, (b, fase, m) in enumerate(PLAN):
        r = first + i
        ws.cell(row=r, column=1, value=i + 1).alignment = CENTER
        ws.cell(row=r, column=2, value=b).fill = INPUT
        ws.cell(row=r, column=3, value=fase).fill = INPUT
        ws.cell(row=r, column=4, value=m).fill = INPUT
        ws.cell(row=r, column=5, value="=$C$4" if i == 0 else f"=F{r-1}")
        ws.cell(row=r, column=6, value=f"=E{r}+D{r}/1440")
        ws.cell(row=r, column=7, value=f"=IF($D${last+1}=0,0,D{r}/$D${last+1})")
        ws.cell(row=r, column=8, value=f"=SUM($D${first}:D{r})")
        for col, fmt in ((5, HHMM), (6, HHMM), (7, PCT1)):
            ws.cell(row=r, column=col).number_format = fmt
        for col in (5, 6, 7, 8):
            ws.cell(row=r, column=col).fill = CALC
    dv = DataValidation(type="list", formula1='"Arranque,Núcleo,Entrega,Colchón"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add(f"C{first}:C{last}")
    tot = last + 1
    ws.cell(row=tot, column=2, value="Total").font = BOLD
    ws.cell(row=tot, column=4, value=f"=SUM(D{first}:D{last})").font = BOLD
    ws.cell(row=tot, column=5, value="Objetivo:").alignment = Alignment(horizontal="right")
    ws.cell(row=tot, column=6, value="=C5*60")
    ws.cell(row=tot, column=7, value=f'=IF(D{tot}=F{tot},"✓ Cuadra",IF(D{tot}>F{tot},"✕ Sobran "&(D{tot}-F{tot})&" min","✕ Faltan "&(F{tot}-D{tot})&" min"))')
    ws.merge_cells(start_row=tot, start_column=7, end_row=tot, end_column=8)
    box(ws, f"A8:H{tot}")
    ok_bad(ws, f"G{tot}:G{tot}")

    r0 = tot + 2
    summary = [
        ("Minutos por fase · Arranque", f'=SUMIF($C${first}:$C${last},"Arranque",$D${first}:$D${last})', "0"),
        ("Minutos por fase · Núcleo", f'=SUMIF($C${first}:$C${last},"Núcleo",$D${first}:$D${last})', "0"),
        ("Minutos por fase · Entrega", f'=SUMIF($C${first}:$C${last},"Entrega",$D${first}:$D${last})', "0"),
        ("Minutos por fase · Colchón", f'=SUMIF($C${first}:$C${last},"Colchón",$D${first}:$D${last})', "0"),
        ("Colchón (% del total)", f"=IF(D{tot}=0,0,C{r0+3}/D{tot})", PCT1),
        ("Entrega cerrada a las", f"=$C$4+(D{tot}-C{r0+3})/1440", HHMM),
        ("Email de preguntas enviado, como tarde, a las", f"=F{first+1}", HHMM),
        ("Fin del time-box", f"=F{last}", HHMM),
    ]
    for i, (lab, fx, fmt) in enumerate(summary):
        r = r0 + i
        ws.cell(row=r, column=2, value=lab).font = BOLD
        c = ws.cell(row=r, column=3, value=fx)
        c.number_format = fmt
        c.fill = CALC
        c.border = BOX
    # Avisos
    ws.cell(row=r0 + 4, column=4, value=f'=IF(C{r0+4}>=$C$6,"✓ Colchón suficiente","✕ Sube el colchón al "&TEXT($C$6,"0%"))')
    ws.cell(row=r0 + 6, column=4, value=f'=IF(C{r0+6}-$C$4<=30/1440,"✓ Dentro de los primeros 30 min","✕ Envíalo antes: mueve el bloque 2")')
    ws.merge_cells(start_row=r0 + 4, start_column=4, end_row=r0 + 4, end_column=8)
    ws.merge_cells(start_row=r0 + 6, start_column=4, end_row=r0 + 6, end_column=8)
    ok_bad(ws, f"D{r0+4}:D{r0+4}")
    ok_bad(ws, f"D{r0+6}:D{r0+6}")
    ws.cell(row=r0 + 9, column=2, value="Apunta en tu calendario «Entrega cerrada». Desde esa hora solo revisas, no añades.").font = MUTED
    ws.freeze_panes = "A9"
    plan_refs = dict(tot=tot, r0=r0)

    # ── Respuestas ──
    ws = wb.create_sheet("Respuestas")
    widths = [5, 46, 11, 12, 10, 10, 10, 12, 11, 22, 22, 22]
    for i, w in enumerate(widths):
        ws.column_dimensions[chr(65 + i)].width = w
    ws["A1"] = "Cronómetro de respuestas para la entrevista asíncrona"
    ws["A1"].font = TITLE
    ws["A2"] = CASE
    ws["A2"].font = MUTED
    rp = [
        (4, "Tu ritmo (palabras por minuto; mídelo en un ensayo)", 140, "0"),
        (5, "Titular (% del tiempo de respuesta)", 0.125, PCT1),
        (6, "Prueba (% del tiempo de respuesta)", 0.625, PCT1),
        (7, "Puente (% del tiempo de respuesta)", 0.25, PCT1),
        (8, "Margen: termina antes del límite (segundos)", 8, "0"),
    ]
    for r, lab, val, fmt in rp:
        ws.cell(row=r, column=2, value=lab).font = BOLD
        c = ws.cell(row=r, column=3, value=val)
        c.fill = INPUT
        c.number_format = fmt
        c.border = BOX
    ws["D7"] = '=IF(ROUND(C5+C6+C7,4)=1,"✓ Suman 100 %","✕ Los tres % deben sumar 100 %")'
    ws.merge_cells("D7:H7")
    ok_bad(ws, "D7:D7")
    header(ws, 10, ["#", "Pregunta", "Pensar (s)", "Respuesta (s)", "Titular (s)", "Prueba (s)", "Puente (s)", "Termina en el s", "Palabras máx.", "Tarjeta · Titular", "Tarjeta · Prueba", "Tarjeta · Puente"])
    for i in range(6):
        r = 11 + i
        q = QUESTIONS[i] if i < len(QUESTIONS) else ("", None, None, ("", "", ""))
        ws.cell(row=r, column=1, value=i + 1).alignment = CENTER
        ws.cell(row=r, column=2, value=q[0] or None).fill = INPUT
        ws.cell(row=r, column=3, value=q[1]).fill = INPUT
        ws.cell(row=r, column=4, value=q[2]).fill = INPUT
        ws.cell(row=r, column=5, value=f'=IF(D{r}="","",ROUND(D{r}*$C$5,0))')
        ws.cell(row=r, column=6, value=f'=IF(D{r}="","",ROUND(D{r}*$C$6,0))')
        ws.cell(row=r, column=7, value=f'=IF(D{r}="","",D{r}-E{r}-F{r})')
        ws.cell(row=r, column=8, value=f'=IF(D{r}="","",D{r}-$C$8)')
        ws.cell(row=r, column=9, value=f'=IF(D{r}="","",ROUND(H{r}/60*$C$4,0))')
        for j, word in enumerate(q[3]):
            ws.cell(row=r, column=10 + j, value=word or None).fill = INPUT
        for col in range(5, 10):
            ws.cell(row=r, column=col).fill = CALC
            ws.cell(row=r, column=col).alignment = CENTER
        ws.cell(row=r, column=2).alignment = WRAP
        ws.row_dimensions[r].height = 32
    box(ws, "A10:L16")
    dv2 = DataValidation(type="list", formula1='"60,90,120,180"', allow_blank=True)
    ws.add_data_validation(dv2)
    dv2.add("D11:D16")
    ws["B18"] = "Referencia rápida (con los % de arriba)"
    ws["B18"].font = BOLD
    header(ws, 19, ["Respuesta (s)", "Titular (s)", "Prueba (s)", "Puente (s)"], col0=2)
    for i, secs in enumerate([60, 90, 120, 180]):
        r = 20 + i
        ws.cell(row=r, column=2, value=secs).alignment = CENTER
        ws.cell(row=r, column=3, value=f"=ROUND(B{r}*$C$5,0)")
        ws.cell(row=r, column=4, value=f"=ROUND(B{r}*$C$6,0)")
        ws.cell(row=r, column=5, value=f"=B{r}-C{r}-D{r}")
        for col in (3, 4, 5):
            ws.cell(row=r, column=col).fill = CALC
            ws.cell(row=r, column=col).alignment = CENTER
    box(ws, "B19:E23")
    ws["B25"] = "En el tiempo para pensar escribe solo las 3 palabras de la tarjeta. Nunca frases para leer."
    ws["B25"].font = MUTED

    # ── Rúbrica ──
    ws = wb.create_sheet("Rúbrica")
    for col, w in zip("ABCDEFGH", [4, 44, 9, 12, 12, 12, 12, 40]):
        ws.column_dimensions[col].width = w
    ws["A1"] = "Rúbrica de autoevaluación (1 = flojo · 5 = excelente)"
    ws["A1"].font = TITLE
    ws["A2"] = CASE
    ws["A2"].font = MUTED
    ws["B3"] = "Objetivo para enviar"
    ws["B3"].font = BOLD
    ws["C3"] = 0.8
    ws["C3"].number_format = PCT
    ws["C3"].fill = INPUT
    blocks = [
        ("A · El take-home", ("Borrador", "Final"), [
            ("Resuelve exactamente lo que pide el enunciado", 30, 3, 5, "Las dos preguntas respondidas, con un número cada una."),
            ("README claro: TL;DR, cómo ejecutarlo y tiempo invertido", 20, 2, 5, "Se entiende en 2 minutos sin abrir el código."),
            ("Supuestos y decisiones explícitos", 15, 3, 4, "Cada supuesto con «si es falso…»; decisiones con hora."),
            ("Calidad técnica (reproducible, limpio)", 20, 4, 4, "Un comando lo ejecuta de principio a fin."),
            ("Walkthrough en vídeo (≤ 5 min, resultado primero)", 15, 3, 4, "Resultado antes del segundo 30; cara visible."),
        ]),
        ("B · Las respuestas en vídeo", ("Toma 1", "Toma 2"), [
            ("Estructura en 3 partes (Titular · Prueba · Puente)", 30, 3, 5, "El titular llega en los primeros 15 s."),
            ("Prueba con un dato real", 25, 4, 4, "Situación, qué hiciste y resultado con número."),
            ("Tiempo: termina 5–10 s antes del límite", 15, 3, 5, "Sin cortes a media frase."),
            ("Mirada a la lente, sin leer", 15, 3, 4, "Tarjeta de 3 palabras bajo la cámara."),
            ("Sonido y luz", 15, 4, 4, "Voz clara, sin eco; luz delante."),
        ]),
    ]
    r = 5
    for title, (v1, v2), crits in blocks:
        ws.cell(row=r, column=1, value=title).font = Font(bold=True, size=13, color=ACCENT)
        r += 1
        header(ws, r, ["", "Criterio", "Peso", v1, v2, f"Margen {v1}", f"Margen {v2}", "Qué mirar"])
        r += 1
        a = r
        for crit, w, s1, s2, look in crits:
            ws.cell(row=r, column=2, value=crit).alignment = WRAP
            ws.cell(row=r, column=3, value=w).fill = INPUT
            for col, s in ((4, s1), (5, s2)):
                c = ws.cell(row=r, column=col, value=s)
                c.fill = INPUT
                c.alignment = CENTER
            ws.cell(row=r, column=6, value=f"=C{r}*(5-D{r})").fill = CALC
            ws.cell(row=r, column=7, value=f"=C{r}*(5-E{r})").fill = CALC
            ws.cell(row=r, column=8, value=look).alignment = WRAP
            ws.row_dimensions[r].height = 30
            r += 1
        b = r - 1
        dv3 = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
        ws.add_data_validation(dv3)
        dv3.add(f"D{a}:E{b}")
        ws.cell(row=r, column=2, value="Peso total (debe ser 100)").font = BOLD
        ws.cell(row=r, column=3, value=f"=SUM(C{a}:C{b})").font = BOLD
        ws.cell(row=r + 1, column=2, value="Nota").font = BOLD
        for col, L in ((4, "D"), (5, "E")):
            c = ws.cell(row=r + 1, column=col, value=f"=SUMPRODUCT($C${a}:$C${b},{L}{a}:{L}{b})/(5*SUM($C${a}:$C${b}))")
            c.number_format = PCT
            c.font = Font(bold=True, size=13)
            c.fill = CALC
            c.alignment = CENTER
            ws.conditional_formatting.add(f"{L}{r+1}", CellIsRule(operator="greaterThanOrEqual", formula=["$C$3"], fill=OKF))
            ws.conditional_formatting.add(f"{L}{r+1}", CellIsRule(operator="lessThan", formula=["$C$3"], fill=BADF))
        ws.cell(row=r + 2, column=2, value="Siguiente mejora (la de más peso por ganar)").font = BOLD
        for col, L in ((4, "F"), (5, "G")):
            c = ws.cell(row=r + 2, column=col, value=f'=IF(MAX({L}{a}:{L}{b})=0,"Nada que mejorar",INDEX($B${a}:$B${b},MATCH(MAX({L}{a}:{L}{b}),{L}{a}:{L}{b},0)))')
            c.alignment = WRAP
            c.fill = CALC
        ws.row_dimensions[r + 2].height = 48
        box(ws, f"B{a-1}:H{b}")
        r += 5

    path = OUT / "planificador-take-home.xlsx"
    wb.save(path)
    return path, plan_refs


# ── Comprobación: lo que deben dar las fórmulas ───────────
def expected():
    tot = sum(m for *_, m in PLAN)
    col = sum(m for _, f, m in PLAN if f == "Colchón")
    start = dt.datetime(2026, 12, 4, 9, 0)
    close = start + dt.timedelta(minutes=tot - col)
    email = start + dt.timedelta(minutes=PLAN[0][2] + PLAN[1][2])
    print(f"Plan: total {tot} min · colchón {col} min ({col/tot:.1%}) · entrega cerrada {close:%H:%M} · email {email:%H:%M} · fin {(start + dt.timedelta(minutes=tot)):%H:%M}")
    for q, think, resp, _ in QUESTIONS:
        t = round(resp * 0.125 + 1e-9)
        p = round(resp * 0.625 + 1e-9)
        print(f"  {resp:>3} s → titular {t} · prueba {p} · puente {resp - t - p} · termina en {resp - 8} · {round((resp - 8) / 60 * 140)} palabras")
    rubric = {"A": ([30, 20, 15, 20, 15], [3, 2, 3, 4, 3], [5, 5, 4, 4, 4]), "B": ([30, 25, 15, 15, 15], [3, 4, 3, 3, 4], [5, 4, 5, 4, 4])}
    for k, (w, s1, s2) in rubric.items():
        n = lambda s: sum(a * b for a, b in zip(w, s)) / (5 * sum(w))
        print(f"  Rúbrica {k}: {n(s1):.0%} → {n(s2):.0%}")


def check_xlsx(path):
    wb = load_workbook(path)
    n = 0
    for ws in wb.worksheets:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and c.value.startswith("="):
                    n += 1
                    assert c.value.count("(") == c.value.count(")"), (ws.title, c.coordinate, c.value)
    print(f"  {path.name}: {len(wb.worksheets)} pestañas, {n} fórmulas con paréntesis equilibrados")


# ── Plantillas (md) ──────────────────────────────────────
CLARIFY_TEMPLATE = """Asunto: Prueba de [puesto] · 3 preguntas rápidas antes de empezar

Hola, [nombre]:

Gracias por la prueba. Empiezo hoy y la entrego antes del [fecha].
Tres preguntas rápidas; si no puedes responder, sigo con los supuestos entre paréntesis:

1. [Pregunta de alcance] (Supongo: [supuesto 1].)
2. [Pregunta sobre los datos o el entorno] (Supongo: [supuesto 2].)
3. [Pregunta sobre el formato de entrega] (Supongo: [supuesto 3].)

Mantendré el tiempo en unas [4] horas y te indicaré en el README lo que haría con más tiempo.

Un saludo,
[Tu nombre]"""

CLARIFY_EXAMPLE = """Asunto: Prueba de Product Data Analyst · 3 preguntas rápidas antes de empezar

Hola, Irene:

Gracias por la prueba. Empiezo hoy y la entrego antes del martes 8.
Tres preguntas rápidas; si no puedes responder, sigo con los supuestos entre paréntesis:

1. ¿«Retención del mes 2» es seguir activo a los 60 días del alta? (Supongo que sí.)
2. ¿Las cancelaciones por impago cuentan como bajas? (Supongo que no: las separo.)
3. ¿Preferís un notebook o un informe en PDF? (Supongo notebook + README.)

Mantendré el tiempo en unas 4 horas y te indicaré en el README lo que haría con más tiempo.

Un saludo,
Dani"""

README_TEMPLATE = """# [Título del entregable en una frase con el resultado]

**TL;DR** · [El hallazgo principal en una línea, con su número.]
[Las tres recomendaciones, en orden, una línea cada una.]

Vídeo de 5 minutos: [enlace de Loom]
Tiempo invertido: [3 h 50 min] (recomendado: [4 h]).

## Cómo ejecutarlo
1. Requisitos: [versión, librerías].
2. `[un solo comando]`
3. Resultado: [dónde aparecen los gráficos o el informe].

## Qué he hecho
- [Pasos, en 3–5 viñetas.]

## Resultados
[Gráfico o tabla clave + una frase de lectura.]

## Decisiones y supuestos
- [S1…, D1…: enlaza al documento de supuestos.]

## Limitaciones
- [Qué no cubre y por qué.]

## Con más tiempo haría
1. [Lo siguiente más valioso.]
2. [Otra mejora concreta.]"""

README_EXAMPLE = """# La retención del mes 2 cae por el onboarding de 3 pasos de las cohortes de marzo a junio

**TL;DR** · Las cohortes que pasaron por el onboarding nuevo retienen menos en el mes 2 que las anteriores. Es un resultado del EJEMPLO inventado: en tu prueba, pon tu número.
1. Volver a un onboarding de 1 paso para el plan mensual.
2. Email de activación el día 3 a quien no ha creado su primer informe.
3. Separar las bajas por impago y tratarlas con reintentos de cobro.

Vídeo de 5 minutos: [enlace de Loom]
Tiempo invertido: 3 h 50 min (recomendado: 4 h).

## Cómo ejecutarlo
1. Requisitos: Python 3.12, pandas, matplotlib (requirements.txt).
2. `make report`
3. Resultado: informe en `output/retencion.html`.

## Decisiones y supuestos
- S1: retención del mes 2 = activo a los 60 días del alta.
- S2: las bajas por impago se analizan aparte.
- D3: el modelo predictivo queda fuera por tiempo.

## Limitaciones
- Solo seis meses de datos: no se puede ver estacionalidad.

## Con más tiempo haría
1. Un modelo predictivo de bajas con las señales de la primera semana.
2. Cruzar con los tiques de soporte del primer mes."""


def build_templates():
    md = [
        "# Plantillas para la prueba para llevar a casa (take-home)",
        "",
        f"_{CASE}_",
        "",
        "## 1. Email de preguntas (envíalo en los primeros 30 minutos)",
        "",
        "Regla: tres preguntas como máximo, numeradas, y cada una con su supuesto. Después sigues trabajando: no esperas la respuesta.",
        "",
        "### Plantilla",
        "```",
        CLARIFY_TEMPLATE,
        "```",
        "",
        "### Ejemplo (inventado)",
        "```",
        CLARIFY_EXAMPLE,
        "```",
        "",
        "## 2. Supuestos y decisiones",
        "",
        "### Supuestos (si alguno es falso, cambia esto)",
        "| # | Supuesto | Por qué | Si es falso… |",
        "|---|---|---|---|",
        *[f"| {a} | {b} | {c} | {d} |" for a, b, c, d in ASSUMPTIONS],
        "| S4 | | | |",
        "",
        "### Registro de decisiones",
        "| Hora | Decisión | Alternativa descartada | Motivo |",
        "|---|---|---|---|",
        *[f"| {a} | {b} | {c} | {d} |" for a, b, c, d in DECISIONS],
        "| | | | |",
        "",
        "## 3. Lista de recorte (decídela antes de que falte tiempo)",
        "",
        *sum(([f"**{k}**", *[f"- [ ] {x}" for x in v], ""] for k, v in CUT.items()), []),
        "Lo que queda fuera no desaparece: pasa a «Con más tiempo haría» en el README.",
        "",
        "## 4. README",
        "",
        "### Plantilla",
        "```markdown",
        README_TEMPLATE,
        "```",
        "",
        "### Ejemplo (inventado, recortado)",
        "```markdown",
        README_EXAMPLE,
        "```",
        "",
        "## 5. Guion del walkthrough en Loom (≤ 5 minutos)",
        "",
        "| Minuto | Parte | Segundos | Qué dices y enseñas |",
        "|---|---|---|---|",
        *[f"| {t} | {k} | {d} | {x} |" for t, k, d, x in LOOM],
        "| | **Total** | **280 (4:40)** | Te quedan 20 s de margen antes del corte de 5 minutos del plan gratuito. |",
        "",
        "Antes de grabar: abre las pestañas en el orden del guion (README › análisis › gráfico clave › supuestos), cierra notificaciones y pon tu cara en la burbuja de cámara.",
        "Después: recorta inicio y final, título «[Tu nombre] · Prueba [puesto] · [empresa]» y pega el enlace arriba del README.",
        "",
    ]
    path = OUT / "plantillas-take-home.md"
    path.write_text("\n".join(md), encoding="utf-8")
    return path


PROJECT_INSTRUCTIONS = """Eres mi preparador para pruebas de trabajo y entrevistas asíncronas en vídeo. Escribes en español de España (o en el idioma que te pida), tuteando, con frases cortas y sin emojis.

QUIÉN SOY
- Puesto al que opto: [puesto] en [empresa], remoto.
- Mi experiencia relevante (solo hechos reales): [3–5 viñetas con números verdaderos].
- La prueba: [pega el enunciado].

REGLAS
1. Nunca inventes cifras, logros ni experiencia. Si falta un dato, escribe [CORCHETES].
2. Respeta el tiempo recomendado de la prueba: si algo no cabe, propón dejarlo en «Con más tiempo haría».
3. Las respuestas en vídeo siguen tres partes: Titular, Prueba y Puente. Indica los segundos de cada parte.
4. Nada de frases de relleno: «es una gran pregunta», «soy una persona apasionada», «trabajo duro».
5. Cuando revises una transcripción, cuenta muletillas, frases de más de 25 palabras y si el titular llega en los primeros 15 segundos.
6. Para las tarjetas de ensayo da 3–5 palabras clave por pregunta, nunca frases para leer."""

PROMPTS = [
    ("1 · Preguntas y plan (minuto 0 de la prueba)", """Este es el enunciado de la prueba: [pega].
1. Lista las ambigüedades que cambiarían el resultado (máximo 5), de más a menos importantes.
2. Elige las 3 que merecen una pregunta y, para cada una, escribe un supuesto razonable.
3. Redacta el email de preguntas con la plantilla: tres preguntas numeradas, cada una con «(Supongo: …)», y la frase de que sigo trabajando con esos supuestos.
4. Propón cómo repartir [4] horas en bloques, con un colchón de al menos el 10 %."""),
    ("2 · Respuesta en 3 partes y tarjeta", """Pregunta de la entrevista en vídeo: «[pregunta]».
Tiempo de respuesta: [120] segundos. Tiempo para pensar: [30] segundos.
Mi material real: [la historia o los datos que quiero usar].
Escribe:
A) La respuesta en tres partes (Titular [15 s], Prueba [75 s], Puente [30 s]), a unas 140 palabras por minuto, marcando los segundos.
B) La tarjeta de ensayo: 3 palabras clave, una por parte.
C) Las dos preguntas de repregunta más probables si fuera una entrevista en directo."""),
    ("3 · Revisión de la transcripción", """Te pego la transcripción de mi ensayo de la pregunta «[pregunta]» ([duración] s).
Evalúa de 1 a 5, con una frase de motivo: estructura en tres partes, prueba con dato, cierre ligado al puesto, ajuste al tiempo y claridad.
Señala: muletillas (cuántas y cuáles), frases de más de 25 palabras y el segundo en que llega el titular.
Termina con UNA sola mejora para la próxima toma."""),
    ("4 · README desde tus notas", """Estas son mis notas del análisis: [pega hallazgos, números, comandos, supuestos y decisiones].
Rellena la plantilla de README del proyecto:
- Título que diga el resultado, no el tema.
- TL;DR de 2 líneas con el número principal y las 3 acciones en orden.
- «Cómo ejecutarlo» con un solo comando.
- «Tiempo invertido: [x] (recomendado: [y])».
- Decisiones y supuestos (enlazados a S1…, D1…), Limitaciones y «Con más tiempo haría».
No añadas ningún hallazgo o número que no esté en mis notas."""),
    ("5 · Guion del Loom", """Con el README de arriba, escribe el guion del walkthrough en 5 partes: Contexto (20 s), Resultado (70 s), Cómo (90 s), Decisiones (60 s) y Siguiente paso (40 s).
Para cada parte: qué pantalla enseño y 2–3 frases que diría (no para leer: para ensayar).
El resultado tiene que quedar dicho antes del segundo 30. Total: menos de 4:45."""),
]


def build_prompts():
    md = [
        "# Proyecto de Claude · Prueba de trabajo y entrevista en vídeo",
        "",
        f"_{CASE}_",
        "",
        "## Cómo montarlo (2 minutos)",
        "1. claude.ai › Proyectos › Crear proyecto › nombre «Prueba y vídeo».",
        "2. Instrucciones del proyecto: pega el bloque de abajo y sustituye los [CORCHETES] con tus datos reales.",
        "3. Conocimiento del proyecto: sube el enunciado de la prueba y plantillas-take-home.md.",
        "4. Abre un chat nuevo para cada tarea (email, README, cada respuesta, cada revisión).",
        "",
        "Funciona igual en ChatGPT (Proyectos) o en Gemini (un Gem con estas instrucciones).",
        "",
        "## Instrucciones del proyecto",
        "```",
        PROJECT_INSTRUCTIONS,
        "```",
        "",
    ]
    for title, body in PROMPTS:
        md += [f"## Prompt {title}", "```", body, "```", ""]
    md += [
        "## Uso responsable",
        "- La IA prepara y revisa; la prueba la haces tú. Si la empresa prohíbe usar IA en la prueba, respétalo y úsala solo para el ensayo de la entrevista.",
        "- En la entrevista en vídeo no leas un texto generado: usa la tarjeta de 3 palabras.",
        "",
    ]
    path = OUT / "prompts-claude-prueba-video.md"
    path.write_text("\n".join(md), encoding="utf-8")
    return path


def build_checklist():
    md = [
        "# Checklist de plató y del día de la entrevista en vídeo",
        "",
        f"_{CASE}_",
        "",
        "## Cámara",
        "- [ ] La lente, a la altura de los ojos (portátil sobre dos o tres libros, o una caja).",
        "- [ ] A un brazo de distancia: cabeza y hombros, con un palmo de aire sobre la cabeza.",
        "- [ ] Ojos en el tercio superior de la imagen.",
        "- [ ] Lente limpia (un paño de gafas).",
        "- [ ] Pósit con una flecha junto a la lente: ahí miras, no a tu cara.",
        "",
        "## Luz",
        "- [ ] La fuente de luz, delante de ti: ventana enfrente o lámpara detrás de la pantalla.",
        "- [ ] Nada brillante detrás (ventana a la espalda = silueta).",
        "- [ ] Si la luz es dura, una cortina fina o una hoja blanca para suavizarla.",
        "",
        "## Audio (pesa más que la imagen)",
        "- [ ] Micro cerca de la boca: auriculares con micro o un micro USB.",
        "- [ ] Sala con textiles (cortinas, alfombra, sofá) para quitar el eco.",
        "- [ ] Notificaciones y móvil en silencio; ventanas y puerta cerradas.",
        "- [ ] Graba 10 segundos y escúchalos con auriculares.",
        "",
        "## Fondo y conexión",
        "- [ ] Fondo ordenado y neutro; nada que distraiga en el encuadre.",
        "- [ ] Portátil enchufado y navegador actualizado.",
        "- [ ] Si puedes, cable de red; si no, cerca del router y sin descargas en marcha.",
        "",
        "## Lee la invitación antes de empezar",
        "- [ ] Plazo para completarla (fecha y hora, y zona horaria).",
        "- [ ] Número de preguntas.",
        "- [ ] Tiempo para pensar por pregunta.",
        "- [ ] Tiempo máximo de respuesta.",
        "- [ ] ¿Hay repeticiones? ¿Cuántas?",
        "- [ ] ¿Hay preguntas de práctica? (En las On-Demand de HireVue, sí: genéricas, ilimitadas y la empresa no las ve.)",
        "- [ ] Mi regla de repetición: solo si me quedo en blanco o me corta el tiempo.",
        "",
        "## Los 10 minutos antes",
        "1. Agua cerca y fuera del plano.",
        "2. Tarjeta de 3 palabras pegada bajo la cámara.",
        "3. Dos preguntas de práctica (si las hay) y vuelve a verlas: luz, sonido, encuadre.",
        "4. Respira: inspira 4 s, espira 6 s, tres veces.",
        "5. Empieza con el titular. Termina 5–10 s antes del límite.",
        "",
        "## Recursos gratuitos para practicar el formato",
        "- HireVue · consejos para candidatos: https://www.hirevue.com/candidates/interview-tips",
        "- Spark Hire · Candidate Boot Camp: https://www.sparkhire.com/candidates/",
        "- Google Interview Warmup (en inglés; disponibilidad según país): https://grow.google/interview-warmup",
        "- Yoodli (plan gratuito con 5 sesiones): https://app.yoodli.ai/",
        "",
        "Comprobado el 4 de diciembre de 2026. Las condiciones de cada plataforma cambian: revisa siempre tu invitación.",
        "",
    ]
    path = OUT / "checklist-camara-luz-audio.md"
    path.write_text("\n".join(md), encoding="utf-8")
    return path


# ── Playbook (docx) ──────────────────────────────────────
def shade(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcPr.append(shd)


def table(doc, head, rows):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(c, NAVY)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = str(v)
    for row in t.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(9.5)
    doc.add_paragraph()
    return t


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    c = t.rows[0].cells[0]
    c.text = text
    shade(c, fill)
    doc.add_paragraph()


def mono(doc, text):
    for line in text.split("\n"):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(line or " ")
        r.font.name = "Courier New"
        r.font.size = Pt(9)
    doc.add_paragraph()


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    h = doc.add_heading("Gana la prueba de trabajo y la entrevista asíncrona en vídeo", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    doc.add_paragraph("Playbook · 45 MIN CHALLENGE · Remote Professional · PRO")
    note(doc, CASE)

    doc.add_heading("1. Lee el enunciado como un contrato", 1)
    doc.add_paragraph("Antes de abrir los datos o el código, subraya cuatro cosas y escríbelas arriba de tu documento de trabajo:")
    for x in ["Qué entregas exactamente (archivo, repositorio, vídeo, formato).", "Cómo te evalúan (criterios explícitos: «claridad, criterio y comunicación»).", "Tiempo recomendado y plazo de entrega.", "Formato y límite del vídeo, si lo hay."]:
        doc.add_paragraph(x, style="List Bullet")
    doc.add_paragraph("Enunciado del ejemplo (inventado):")
    mono(doc, "\n".join(BRIEF))
    doc.add_paragraph("Si el enunciado dice «unas 4 horas», ese es el presupuesto. Quien evalúa compara entregas hechas en el tiempo pedido: entregar el triple no se lee como esfuerzo, sino como falta de criterio para priorizar.")

    doc.add_heading("2. Time-box de 4 horas", 1)
    rows, t0 = [], dt.datetime(2026, 12, 4, 9, 0)
    for i, (b, f, m) in enumerate(PLAN):
        t1 = t0 + dt.timedelta(minutes=m)
        rows.append((i + 1, b, f, m, f"{t0:%H:%M}–{t1:%H:%M}"))
        t0 = t1
    table(doc, ["#", "Bloque", "Fase", "Min", "Horario"], rows)
    doc.add_paragraph("Reglas: el colchón es al menos el 10 % del total (aquí, 25 de 240 minutos). La entrega se cierra al empezar el colchón (12:35 en el ejemplo): desde ahí solo revisas. El email de preguntas sale antes de las 9:25, dentro de los primeros 30 minutos. El planificador (pestaña Plan) calcula todo esto y te avisa si no cuadra.")

    doc.add_heading("3. El email de preguntas con supuestos", 1)
    doc.add_paragraph("Tres preguntas como máximo, numeradas, y cada una con su «(Supongo: …)». Si no te responden, ya has dicho cómo vas a seguir y no pierdes tiempo esperando. Quien evalúa ve criterio antes de ver tu entrega.")
    mono(doc, CLARIFY_TEMPLATE)
    doc.add_paragraph("Ejemplo (inventado):")
    mono(doc, CLARIFY_EXAMPLE)

    doc.add_heading("4. Supuestos y registro de decisiones", 1)
    table(doc, ["#", "Supuesto", "Por qué", "Si es falso…"], ASSUMPTIONS)
    table(doc, ["Hora", "Decisión", "Descartada", "Motivo"], DECISIONS)
    doc.add_paragraph("Este documento alimenta la parte «Decisiones» del README y del vídeo: es donde se ve tu criterio.")

    doc.add_heading("5. Qué recortar", 1)
    for k, v in CUT.items():
        p = doc.add_paragraph()
        p.add_run(k).bold = True
        for x in v:
            doc.add_paragraph(x, style="List Bullet")
    doc.add_paragraph("Decide la lista al empezar, no cuando falten 20 minutos. Lo de «Fuera de alcance» va al README como «Con más tiempo haría».")

    doc.add_heading("6. El README que se entiende en 2 minutos", 1)
    for x in ["Título que dice el resultado, no el tema.", "TL;DR: el hallazgo con su número y las tres acciones en orden.", "Enlace al vídeo y «Tiempo invertido: 3 h 50 min (recomendado: 4 h)».", "Cómo ejecutarlo: requisitos y un solo comando.", "Qué he hecho, resultados, decisiones y supuestos, limitaciones.", "Con más tiempo haría: 2–3 mejoras concretas."]:
        doc.add_paragraph(x, style="List Number")
    mono(doc, README_TEMPLATE)

    doc.add_heading("7. El walkthrough en Loom (≤ 5 min)", 1)
    table(doc, ["Minuto", "Parte", "Segundos", "Qué dices y enseñas"], LOOM)
    doc.add_paragraph("Total: 4:40. El plan gratuito de Loom (Starter) graba hasta 5 minutos por vídeo y 25 vídeos por persona: úsalo como alarma. Pantalla y cámara, con la cara visible en la burbuja. Abre las pestañas en el orden del guion antes de grabar. Recorta inicio y final, título con tu nombre y la prueba, y pega el enlace arriba del README.")

    doc.add_heading("8. La entrevista asíncrona (one-way)", 1)
    doc.add_paragraph("Recibes una invitación, ves cada pregunta en pantalla, tienes un tiempo para pensar y grabas tu respuesta con un límite. Nadie te escucha en directo: el equipo ve las grabaciones después. Plataformas muy usadas: HireVue y Spark Hire. Las reglas (tiempo para pensar, tiempo de respuesta, repeticiones, plazo) las fija cada empresa en su invitación: léelas antes de empezar.")
    for x in [
        "HireVue: en las entrevistas On-Demand hay preguntas de práctica dentro de la invitación. Son genéricas, puedes hacer tantas como quieras, la empresa no las ve y puedes volver a verlas: es tu ocasión de comprobar luz y sonido. Consejos oficiales: hirevue.com/candidates/interview-tips.",
        "Spark Hire: Candidate Boot Camp gratuito (sparkhire.com/candidates) con el formato de una vía y en directo, preguntas habituales y qué hacer (y no) con IA.",
        "Para ensayar con medición: Yoodli (plan gratuito con 5 sesiones) o Google Interview Warmup (gratis, en inglés; disponibilidad según país).",
    ]:
        doc.add_paragraph(x, style="List Bullet")

    doc.add_heading("9. El plató", 1)
    table(doc, ["Elemento", "Regla"], [
        ("Cámara", "Lente a la altura de los ojos (portátil sobre libros). Mira a la lente, no a tu cara: pósit con una flecha junto a la lente."),
        ("Luz", "Delante de ti: ventana enfrente o lámpara detrás de la pantalla. Nunca una ventana a la espalda."),
        ("Encuadre", "Cabeza y hombros, ojos en el tercio superior, un palmo de aire sobre la cabeza."),
        ("Audio", "Micro cerca de la boca (auriculares con micro valen). Sala con textiles. Pesa más que la imagen."),
        ("Prueba", "Graba 10 segundos y escúchalos con auriculares antes de la primera pregunta real."),
    ])

    doc.add_heading("10. La respuesta cronometrada en 3 partes", 1)
    table(doc, ["Parte", "% del tiempo", "En 60 s", "En 90 s", "En 120 s", "Qué es"], [
        ("Titular", "12,5 %", "8", "11", "15", "La respuesta en una frase. Sin preámbulo."),
        ("Prueba", "62,5 %", "38", "56", "75", "Un ejemplo real: situación, qué hiciste y el resultado con número."),
        ("Puente", "25 %", "14", "23", "30", "Por qué importa para este puesto y este equipo."),
    ])
    doc.add_paragraph("Termina 5–10 segundos antes del límite: un corte a media frase es lo que más se nota. A unas 140 palabras por minuto, en 112 segundos caben unas 260 palabras (mide tu propio ritmo en un ensayo y cámbialo en la hoja).")

    doc.add_heading("11. La tarjeta, no el teleprompter", 1)
    doc.add_paragraph("Leer se nota en los ojos. Por cada pregunta, 3 palabras (una por parte) en una tarjeta pegada bajo la cámara. En el tiempo para pensar, escribe solo esas 3 palabras. Tarjeta de Dani (ejemplo):")
    table(doc, ["Pregunta", "Titular", "Prueba", "Puente"], [(q, *c) for q, _, _, c in QUESTIONS])
    table(doc, ["Pregunta", "Titular", "Prueba", "Puente"], [("", "", "", "")] * 4)

    doc.add_heading("12. Repeticiones y tiempo para pensar", 1)
    for x in ["Decide la regla antes de empezar: repites solo si te quedas en blanco o te corta el tiempo. Por un tropiezo, no.", "Si solo hay una repetición, guárdala para la pregunta que más te importa.", "El tiempo para pensar es para escribir tus 3 palabras y respirar, no para redactar."]:
        doc.add_paragraph(x, style="List Bullet")

    doc.add_heading("13. Errores que descartan candidaturas", 1)
    table(doc, ["Error", "Arreglo"], [
        ("Entregar mucho más de lo pedido (12 h para una prueba de 4).", "El tiempo pedido, declarado en el README, y una lista de «Con más tiempo haría»."),
        ("Callar las dudas o inventar el alcance sin decirlo.", "Email de preguntas con supuestos en los primeros 30 minutos y documento de supuestos."),
        ("README sin resultado o sin instrucciones para ejecutarlo.", "TL;DR con el número arriba y un solo comando."),
        ("Vídeo de 9 minutos que empieza por la configuración.", "Guion de 5 partes, 4:40, el resultado antes del segundo 30."),
        ("Leer un guion mirando la pantalla en la entrevista asíncrona.", "Tarjeta de 3 palabras y mirada a la lente."),
        ("Ventana a la espalda y audio con eco.", "Luz delante, micro cerca, sala con textiles."),
    ])

    doc.add_heading("14. Rúbrica antes de enviar", 1)
    doc.add_paragraph("Puntúa de 1 a 5 cada criterio en la pestaña Rúbrica del planificador. Por debajo del 80 %, aplica la mejora con más peso que te indica la hoja y repite una vez. En el ejemplo, el take-home pasa del 60 % (borrador) al 90 % (final) y las respuestas del 68 % (toma 1) al 89 % (toma 2).")

    note(doc, "Información orientativa. Las condiciones de cada plataforma y herramienta cambian: comprobadas el 4 de diciembre de 2026. Si la empresa prohíbe usar IA en la prueba, respétalo.", fill="EEF0FB")
    path = OUT / "playbook-prueba-y-video.docx"
    doc.save(path)
    return path


# ── Tarjeta (png) ────────────────────────────────────────
def font(name, size):
    for p in (f"/System/Library/Fonts/Supplemental/{name}.ttf", "/Library/Fonts/Arial.ttf"):
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            continue
    return ImageFont.load_default()


def build_card():
    Wd, Hd = 2100, 1440
    img = Image.new("RGB", (Wd, Hd), "white")
    d = ImageDraw.Draw(img)
    big, mid, sm, xs = font("Arial Bold", 44), font("Arial Bold", 30), font("Arial", 24), font("Arial", 20)
    d.text((60, 40), "Tarjetas de ensayo · 3 palabras por pregunta", font=big, fill="#1f2a44")
    d.text((60, 100), "Imprime, recorta y pega bajo la cámara. Caso de EJEMPLO inventado (Dani Ferrán · Lumo Analytics) arriba; en blanco abajo.", font=sm, fill="#6c6880")
    cw, ch, gx = 640, 560, 30
    colors = ("#625df5", "#e08a00", "#0f9d8a")
    for row in range(2):
        for i in range(3):
            x = 60 + i * (cw + gx)
            y = 160 + row * (ch + 40)
            d.rounded_rectangle((x, y, x + cw, y + ch), radius=24, outline="#c9c6da", width=3)
            for k in range(0, cw, 24):
                d.line((x + k, y + ch + 18, x + k + 12, y + ch + 18), fill="#c9c6da", width=2)
            label = f"PREGUNTA {i + 1}"
            d.text((x + 28, y + 24), label, font=xs, fill="#6c6880")
            if row == 0:
                q, _, resp, words = QUESTIONS[i]
                lines, cur = [], ""
                for w in q.split():
                    if d.textlength(cur + " " + w, font=sm) > cw - 56:
                        lines.append(cur)
                        cur = w
                    else:
                        cur = (cur + " " + w).strip()
                lines.append(cur)
                for j, ln in enumerate(lines[:3]):
                    d.text((x + 28, y + 56 + j * 30), ln, font=sm, fill="#161326")
                d.text((x + cw - 150, y + 24), f"{resp} s", font=xs, fill="#6c6880")
            for j, (part, _) in enumerate(PARTS):
                yy = y + 170 + j * 125
                d.rounded_rectangle((x + 28, yy, x + 196, yy + 44), radius=22, fill=colors[j])
                d.text((x + 50, yy + 9), part.upper(), font=xs, fill="white")
                if row == 0:
                    d.text((x + 28, yy + 58), QUESTIONS[i][3][j], font=mid, fill="#161326")
                else:
                    d.line((x + 28, yy + 96, x + cw - 28, yy + 96), fill="#c9c6da", width=2)
    d.text((60, Hd - 44), "Titular 12,5 % · Prueba 62,5 % · Puente 25 % del tiempo · Termina 5–10 s antes del límite · Mira a la lente", font=xs, fill="#6c6880")
    path = OUT / "tarjeta-respuestas-video.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    xlsx, _ = build_xlsx()
    files = [xlsx, build_docx(), build_templates(), build_prompts(), build_card(), build_checklist()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print("\nComprobación:")
    check_xlsx(xlsx)
    expected()
