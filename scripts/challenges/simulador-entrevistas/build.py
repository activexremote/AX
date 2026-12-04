#!/usr/bin/env python3
"""
Genera los descargables del challenge «Simulador de entrevistas con IA:
practica con un entrevistador que te puntúa» (versión PRO) en
private/challenges/simulador-entrevistas/.

    python3 scripts/challenges/simulador-entrevistas/build.py

Caso de EJEMPLO, inventado: Dani Ortega, Customer Success Manager ficticio,
prepara la oferta «Senior Customer Success Manager · Remote (EMEA)» de Lumora,
empresa también inventada. Las notas de las cinco sesiones y las métricas de
expresión son de ejemplo y coinciden con el vídeo
(src/components/challenges/videos/simulador-entrevistas.tsx).

Los prompts se leen del guion (src/lib/challenges/videos/simulador-entrevistas.ts)
para que el kit y el vídeo digan exactamente lo mismo.

Archivos:
  1. simulador-entrevistas.xlsx        Oferta, Rúbrica, Sesiones, Expresión y Preguntas.
  2. prompt-entrevistador-ia.md        Prompt largo, variantes, rúbrica, reescritura y comandos.
  3. banco-10-preguntas-remoto.docx    Las 10 de remoto: qué miden y cómo responder.
  4. guion-grabacion-y-revision.md     Cámara, luz, sonido y 15 puntos de revisión.
  5. plan-7-sesiones.csv               5 entrevistas y 2 repasos en dos semanas.
  6. rubrica-entrevista-a4.png         La rúbrica en una página.
"""

from __future__ import annotations

import csv
import datetime as dt
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.formula import Tokenizer
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "simulador-entrevistas"
OUT.mkdir(parents=True, exist_ok=True)
TS = (ROOT / "src" / "lib" / "challenges" / "videos" / "simulador-entrevistas.ts").read_text(encoding="utf-8")

VERIFIED = "4 dic. 2026"
START = dt.date(2026, 12, 7)  # lunes


def ts_const(name: str) -> str:
    """El texto de una constante `export const NAME = \`...\`;` del guion."""
    m = re.search(rf"export const {name} = `(.*?)`;", TS, re.S)
    if not m:
        raise SystemExit(f"No encuentro {name} en el guion")
    return m.group(1)


SYSTEM_PROMPT = ts_const("SYSTEM_PROMPT")
RUBRIC_PROMPT = ts_const("RUBRIC_PROMPT")
REWRITE_PROMPT = ts_const("REWRITE_PROMPT")
JOB_TEMPLATE = ts_const("JOB_TEMPLATE")
REMOTE_FORMULA = ts_const("REMOTE_FORMULA")
assert "${" not in SYSTEM_PROMPT + RUBRIC_PROMPT + REWRITE_PROMPT + JOB_TEMPLATE + REMOTE_FORMULA

# ── El caso (inventado) ───────────────────────────────────
OFFER = [
    ("Puesto", "Senior Customer Success Manager · Lumora (SaaS de gestión de clínicas, ficticia)"),
    ("Modalidad y husos", "Remoto EMEA · async-first · solapamiento 10:00–15:00 CET"),
    ("Competencia 1", "Retención y expansión de una cartera de ~40 cuentas (NRR)"),
    ("Competencia 2", "Onboarding de clientes nuevos en 30 días"),
    ("Competencia 3", "Comunicación escrita y asíncrona (updates semanales, docs en Notion)"),
    ("Competencia 4", "Autonomía: priorizar sin supervisión"),
    ("Competencia 5", "Colaborar con Producto y Ventas en husos distintos"),
    ("Herramientas", "HubSpot, Notion, Loom, Slack"),
    ("Lo que les preocupa", "Que la persona funcione sin reuniones y escriba claro"),
    ("Ronda que practico", "Hiring manager (45 min)"),
    ("Idioma", "Inglés"),
    ("Palabras de la oferta", "retention, expansion, NRR, onboarding, async-first, written updates, prioritise, time zones"),
]

CRIT = [
    ("Estructura", 25, "Divagas; el resultado no llega o llega al final", "Hay situación y acción; el resultado llega tarde", "Situación → acción → resultado en unos 90 s"),
    ("Evidencia", 25, "Nada concreto; «normalmente…»", "Un ejemplo real sin cifras o sin tu papel", "Ejemplo real, tu papel («yo») y una cifra"),
    ("Encaje con la oferta", 20, "Respuesta genérica, vale para cualquier empresa", "Toca una competencia de la oferta", "Usa sus competencias y sus palabras"),
    ("Comunicación en remoto", 20, "«Siempre estoy disponible»", "Nombra herramientas, sin hábitos", "Hábito + ejemplo + razón + recurso (HERR)"),
    ("Claridad y concisión", 10, "> 3 min o muletillas constantes", "2–3 min, algo de relleno", "60–120 s, pausas, sin relleno"),
]
SESSIONS = [
    (START - dt.timedelta(days=3), "Hiring manager", [2, 2, 3, 2, 2], "Una cifra en cada respuesta"),
    (START - dt.timedelta(days=1), "Hiring manager", [3, 2, 3, 3, 3], "Evidencia: «yo», no «nosotros»"),
    (START + dt.timedelta(days=1), "Recruiter", [3, 3, 4, 3, 3], "Estructura: resultado antes del minuto 1"),
    (START + dt.timedelta(days=3), "Hiring manager", [4, 3, 4, 4, 4], "Evidencia: cifra en las de remoto"),
    (START + dt.timedelta(days=7), "Panel", [4, 4, 4, 4, 5], "Mantener; ensayo con cámara"),
]
# minutos analizados, muletillas, palabras, duración media de respuesta (s)
EXPR = [(3, 27, 546, 155), (5, 32, 850, 132), (4, 18, 644, 112), (3, 10, 459, 98), (4, 10, 592, 90)]

QUESTIONS = [
    ("¿Por qué quieres trabajar en remoto y por qué con nosotros?", "Why do you want to work remotely, and why with us?", "Motivación que no sea solo «no desplazarme»",
     "Empezar por las ventajas para ti (no viajar, flexibilidad).", "Lo que te permite rendir mejor + algo concreto de la empresa (producto, cliente, forma de trabajar)."),
    ("¿Cómo comunicas tus avances cuando nadie te los pide?", "How do you keep people updated when nobody asks?", "Comunicación asíncrona y escrita",
     "«Siempre estoy disponible en Slack».", "Un hábito con formato fijo (update semanal de 5 líneas) + un ejemplo con cifra."),
    ("Cuéntame cómo trabajas con un equipo en otro huso horario.", "Tell me how you work with a team in a different time zone.", "Husos horarios, solapamiento y traspasos",
     "«Me adapto a cualquier horario».", "Tu solapamiento real, cómo traspasas el trabajo (documento, Loom) y qué decides sin esperar."),
    ("Háblame de una decisión que tomaste sin poder consultar a nadie.", "Tell me about a decision you made without being able to check with anyone.", "Autonomía y criterio",
     "Un ejemplo trivial o uno en el que te saltaste a alguien.", "El contexto, cómo acotaste el riesgo, a quién informaste después y el resultado."),
    ("¿Cómo organizas una semana sin supervisión?", "How do you plan a week with no one supervising you?", "Priorización y autogestión",
     "«Soy muy organizado/a».", "Tu sistema (lunes: prioridades; bloques de foco; viernes: revisión) y una herramienta."),
    ("Cuéntame un malentendido por escrito y cómo lo resolviste.", "Tell me about a written miscommunication and how you fixed it.", "Claridad escrita y reparación",
     "Culpar a la otra persona.", "Qué se entendió mal, cómo lo detectaste, cómo lo arreglaste y qué cambiaste en tu forma de escribir."),
    ("¿Cómo construyes relación con gente a la que no ves?", "How do you build relationships with people you never meet in person?", "Colaboración y confianza en remoto",
     "«Soy muy sociable».", "Rituales concretos (1:1 cortos, café virtual, reconocer en público) y un ejemplo."),
    ("¿Qué herramientas usas y cómo es tu puesto de trabajo?", "What tools do you use, and what does your home setup look like?", "Madurez remota y fiabilidad",
     "Una lista de 15 herramientas.", "3–4 herramientas con para qué las usas + conexión, espacio y plan B si falla."),
    ("Cuéntame un error que cometiste y qué cambiaste después.", "Tell me about a mistake you made and what you changed afterwards.", "Responsabilidad y aprendizaje",
     "Un falso error («trabajo demasiado»).", "Un error real y acotado, su impacto, cómo lo reparaste y el cambio de proceso."),
    ("¿Qué necesitas de tu manager para rendir en remoto?", "What do you need from a manager to do your best work remotely?", "Autoconocimiento y expectativas realistas",
     "«Nada, soy autónomo/a».", "Expectativas claras, feedback frecuente y por escrito, y cómo prefieres recibirlo."),
]

WEAK = re.search(r'export const WEAK_ANSWER = "(.*?)";', TS).group(1)
STRONG = re.search(r'export const STRONG_ANSWER = "(.*?)";', TS).group(1)

# ── Estilos ───────────────────────────────────────────────
DARK = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=DARK)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE_F = Font(bold=True, size=16, color=DARK)
NOTE_F = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 24
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Simulador de entrevistas con IA · tu hoja de sesiones"
    ws["B2"].font = TITLE_F
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado: Dani Ortega y la oferta de Lumora (ficticias). Sustituye los datos por los tuyos."
    ws["B3"].font = NOTE_F
    rows = [
        ("Cómo se usa", ""),
        ("1 · Oferta", "Resume la oferta real: competencias con SUS palabras, herramientas, husos y lo que les preocupa. Pégala en el prompt del entrevistador (prompt-entrevistador-ia.md)."),
        ("2 · Rúbrica", "Cinco criterios con su peso y lo que significa un 1, un 3 y un 5. Puedes cambiar los pesos (C5:C9; suman 100): Sesiones los usa."),
        ("3 · Sesiones", "Tras cada entrevista, pide la rúbrica por texto y pega la línea de 5 notas en C:G. La hoja calcula la nota sobre 100, el criterio más flojo y cuánto te falta para 75."),
        ("4 · Expresión", "Mide un fragmento de tu grabación con Yoodli o con el Entrenador de discursos de PowerPoint: minutos analizados, muletillas y palabras. La hoja calcula por minuto."),
        ("5 · Preguntas", "Las 10 que salen siempre en remoto. Marca su estado y escribe tu respuesta con la fórmula HERR (hábito, ejemplo, razón, recurso)."),
        ("", ""),
        ("Leyenda", ""),
        ("Amarillo", "Celda de entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", ""),
        ("Herramientas", f"Comprobadas el {VERIFIED}. ChatGPT: voz en el plan gratuito con uso limitado; Plus hasta 3 h por 24 h; la voz pasa a «Live» el 11 dic. 2026 y la transcripción no es literal. Yoodli Starter: 5 sesiones en total. Entrenador de discursos de PowerPoint en la web: gratis, español e inglés. OBS Studio: gratis. Cambian: compruébalo."),
        ("Ojo con la nota", "La rúbrica de la IA orienta, no decide. Compárala con tu grabación y, si puedes, con una persona que haya contratado para ese puesto."),
        ("Orientación", "Menos de 3 muletillas por minuto y respuestas de 60–120 segundos son objetivos de práctica de este challenge, no normas. Mide tu punto de partida y baja desde ahí."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        a.font = Font(bold=True, size=12, color=DARK) if (k and not v) else BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        ws.row_dimensions[r].height = 18 if len(v) < 100 else 15 * (len(v) // 95 + 1)
        r += 1

    # ── Oferta ──
    of = wb.create_sheet("Oferta")
    of.column_dimensions["A"].width = 3
    of.column_dimensions["B"].width = 26
    of.column_dimensions["C"].width = 90
    of["B1"] = "La oferta en una ficha (ejemplo inventado)"
    of["B1"].font = TITLE_F
    for i, (k, v) in enumerate(OFFER):
        row = 2 + i
        of.cell(row=row, column=2, value=k).font = BOLD
        c = of.cell(row=row, column=3, value=v)
        c.fill = INPUT
        c.border = BOX
        c.alignment = WRAP
    of.cell(row=16, column=2, value="Pega aquí la oferta completa:").font = BOLD
    of.merge_cells("C16:C30")
    of["C16"].fill = INPUT
    of["C16"].alignment = WRAP

    # ── Rúbrica ──
    ru = wb.create_sheet("Rúbrica")
    for col, w in zip("ABCDEF", [3, 26, 9, 34, 34, 34]):
        ru.column_dimensions[col].width = w
    ru["B2"] = "La rúbrica (1 = flojo · 3 = aceptable · 5 = contrataría mañana)"
    ru["B2"].font = TITLE_F
    header(ru, 4, ["", "Criterio", "Peso", "1", "3", "5"])
    for i, (k, w, d1, d3, d5) in enumerate(CRIT):
        row = 5 + i
        ru.cell(row=row, column=2, value=k).font = BOLD
        c = ru.cell(row=row, column=3, value=w)
        c.fill = INPUT
        c.border = BOX
        c.alignment = CENTER
        for j, d in enumerate([d1, d3, d5]):
            x = ru.cell(row=row, column=4 + j, value=d)
            x.alignment = WRAP
            x.border = BOX
        ru.row_dimensions[row].height = 34
    ru["B10"] = "Suma de pesos (debe ser 100)"
    ru["C10"] = "=SUM(C5:C9)"
    ru["C10"].fill = CALC
    ru["C10"].font = BOLD
    ru.conditional_formatting.add("C10", CellIsRule(operator="notEqual", formula=["100"], fill=BADF))
    ru["B12"] = "Nota sobre 100 = Σ (nota × peso) ÷ 5. Objetivo de la simulación para pasar de ronda: 75."
    ru["B12"].font = NOTE_F

    # ── Sesiones ──
    se = wb.create_sheet("Sesiones")
    for col, w in zip("ABCDEFGHIJKLM", [8, 14, 12, 12, 12, 12, 12, 12, 20, 34, 12, 12, 40]):
        se.column_dimensions[col].width = w
    se["A1"] = "Sesiones del simulador (notas del caso de ejemplo)"
    se["A1"].font = TITLE_F
    header(se, 3, ["Sesión", "Fecha", "Estructura", "Evidencia", "Encaje", "Remoto", "Claridad", "Nota /100", "Criterio más flojo", "Objetivo de la siguiente", "Falta para 75", "Cambio", "Ronda · notas"])
    se["A4"] = "Peso"
    se["A4"].font = BOLD
    for j in range(5):
        c = se.cell(row=4, column=3 + j, value=f"='Rúbrica'!C{5 + j}")
        c.fill = CALC
        c.alignment = CENTER
    for i in range(7):
        row = 5 + i
        se.cell(row=row, column=1, value=f"S{i + 1}").font = BOLD
        for col in range(2, 8):
            se.cell(row=row, column=col).fill = INPUT
            se.cell(row=row, column=col).border = BOX
        se.cell(row=row, column=10).fill = INPUT
        se.cell(row=row, column=13).fill = INPUT
        if i < len(SESSIONS):
            d, ronda, notes, obj = SESSIONS[i]
            se.cell(row=row, column=2, value=d).number_format = DATE
            for j, n in enumerate(notes):
                se.cell(row=row, column=3 + j, value=n).alignment = CENTER
            se.cell(row=row, column=10, value=obj)
            se.cell(row=row, column=13, value=ronda)
        se.cell(row=row, column=2).number_format = DATE
        h = se.cell(row=row, column=8, value=f'=IF(COUNT(C{row}:G{row})<5,"",ROUND(SUMPRODUCT(C{row}:G{row},$C$4:$G$4)/5,0))')
        h.fill = CALC
        h.font = BOLD
        h.alignment = CENTER
        se.cell(row=row, column=9, value=f'=IF(H{row}="","",INDEX($C$3:$G$3,MATCH(MIN(C{row}:G{row}),C{row}:G{row},0)))').fill = CALC
        se.cell(row=row, column=11, value=f'=IF(H{row}="","",MAX(0,75-H{row}))').fill = CALC
        se.cell(row=row, column=12, value="" if i == 0 else f'=IF(OR(H{row}="",H{row - 1}=""),"",H{row}-H{row - 1})').fill = CALC
    dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5", showErrorMessage=True, error="Notas del 1 al 5")
    se.add_data_validation(dv)
    dv.add("C5:G11")
    se.conditional_formatting.add("H5:H11", CellIsRule(operator="greaterThanOrEqual", formula=["75"], fill=OKF, font=Font(bold=True, color="0B7A6B")))
    se.conditional_formatting.add("C5:G11", CellIsRule(operator="lessThanOrEqual", formula=["2"], fill=BADF))
    ch = LineChart()
    ch.title = "Nota por sesión (sobre 100)"
    ch.y_axis.title = "Nota"
    ch.y_axis.scaling.min = 0
    ch.y_axis.scaling.max = 100
    ch.height = 8
    ch.width = 18
    ch.add_data(Reference(se, min_col=8, min_row=3, max_row=11), titles_from_data=True)
    ch.set_categories(Reference(se, min_col=1, min_row=5, max_row=11))
    se.add_chart(ch, "B14")
    se.freeze_panes = "C5"

    # ── Expresión ──
    ex = wb.create_sheet("Expresión")
    for col, w in zip("ABCDEFGHI", [8, 14, 14, 12, 12, 16, 16, 18, 30]):
        ex.column_dimensions[col].width = w
    ex["A1"] = "Cómo hablas: muletillas, ritmo y duración (métricas del caso de ejemplo)"
    ex["A1"].font = TITLE_F
    header(ex, 3, ["Sesión", "Herramienta", "Min. analizados", "Muletillas", "Palabras", "Muletillas/min", "Palabras/min", "Respuesta media (s)", "Nota"])
    for i in range(7):
        row = 4 + i
        ex.cell(row=row, column=1, value=f"S{i + 1}").font = BOLD
        for col in (2, 3, 4, 5, 8, 9):
            ex.cell(row=row, column=col).fill = INPUT
            ex.cell(row=row, column=col).border = BOX
        if i < len(EXPR):
            mins, fill_, words, secs = EXPR[i]
            ex.cell(row=row, column=2, value="Yoodli" if i in (0, 4) else "Entrenador PPT")
            ex.cell(row=row, column=3, value=mins)
            ex.cell(row=row, column=4, value=fill_)
            ex.cell(row=row, column=5, value=words)
            ex.cell(row=row, column=8, value=secs)
        f = ex.cell(row=row, column=6, value=f'=IF(C{row}>0,ROUND(D{row}/C{row},1),"")')
        f.fill = CALC
        f.font = BOLD
        w = ex.cell(row=row, column=7, value=f'=IF(C{row}>0,ROUND(E{row}/C{row},0),"")')
        w.fill = CALC
        w.font = BOLD
    ex.conditional_formatting.add("F4:F10", CellIsRule(operator="lessThan", formula=["3"], fill=OKF))
    ex.conditional_formatting.add("H4:H10", CellIsRule(operator="between", formula=["60", "120"], fill=OKF))
    ex["A13"] = "Objetivos de práctica (orientativos): menos de 3 muletillas por minuto y respuestas de 60–120 segundos. Cuenta muletillas en tu grabación, no en la transcripción del chat (no es literal)."
    ex["A13"].font = NOTE_F

    # ── Preguntas ──
    pq = wb.create_sheet("Preguntas")
    for col, w in zip("ABCDEFGHIJ", [4, 46, 46, 32, 16, 30, 30, 26, 26, 10]):
        pq.column_dimensions[col].width = w
    pq["B1"] = "Las 10 preguntas que salen siempre en remoto"
    pq["B1"].font = TITLE_F
    header(pq, 3, ["#", "Pregunta", "En inglés", "Qué mide", "Estado", "H · Hábito", "E · Ejemplo (con cifra)", "R · Razón", "R · Recurso", "Segundos"])
    for i, (q, en, mide, _, _) in enumerate(QUESTIONS):
        row = 4 + i
        for col, v in enumerate([i + 1, q, en, mide], start=1):
            c = pq.cell(row=row, column=col, value=v)
            c.alignment = WRAP
            c.border = BOX
        for col in range(5, 11):
            pq.cell(row=row, column=col).fill = INPUT
            pq.cell(row=row, column=col).border = BOX
            pq.cell(row=row, column=col).alignment = WRAP
        pq.cell(row=row, column=5, value="Sin preparar")
        pq.row_dimensions[row].height = 36
    r2 = 5
    pq.cell(row=r2, column=5, value="Practicada ×3")
    pq.cell(row=r2, column=6, value="Update escrito de 5 líneas cada viernes")
    pq.cell(row=r2, column=7, value="38 cuentas con Producto en Bangalore: sustituyó una reunión semanal de 45 min")
    pq.cell(row=r2, column=8, value="En remoto el silencio se lee como problema")
    pq.cell(row=r2, column=9, value="Plantilla en Notion + Loom de 2 min")
    pq.cell(row=r2, column=10, value=35)
    st = DataValidation(type="list", formula1='"Sin preparar,Borrador,Practicada ×1,Practicada ×3"', allow_blank=True)
    pq.add_data_validation(st)
    st.add("E4:E13")
    pq.conditional_formatting.add("E4:E13", CellIsRule(operator="equal", formula=['"Practicada ×3"'], fill=OKF))
    pq.conditional_formatting.add("J4:J13", CellIsRule(operator="greaterThan", formula=["120"], fill=BADF))
    pq["B15"] = "Preparadas (×3)"
    pq["C15"] = '=COUNTIF(E4:E13,"Practicada ×3")&" de 10"'
    pq["C15"].fill = CALC
    pq["C15"].font = BOLD

    path = OUT / "simulador-entrevistas.xlsx"
    wb.save(path)
    return path


def check_xlsx(path):
    wb = load_workbook(path)
    n = 0
    for ws in wb.worksheets:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and c.value.startswith("="):
                    Tokenizer(c.value)
                    n += 1
    weights = [w for _, w, *_ in CRIT]
    assert sum(weights) == 100
    notes = [round(sum(a * b for a, b in zip(s[2], weights)) / 5) for s in SESSIONS]
    assert notes == [44, 55, 64, 75, 82], notes
    per_min = [round(f / m, 1) for m, f, _, _ in EXPR]
    wpm = [round(w / m) for m, _, w, _ in EXPR]
    assert per_min == [9.0, 6.4, 4.5, 3.3, 2.5], per_min
    assert wpm == [182, 170, 161, 153, 148], wpm
    return n, notes, per_min, wpm


# ── docx ──────────────────────────────────────────────────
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
        shade(c, DARK)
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
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)
    doc.add_heading("Banco de las 10 preguntas que salen siempre en remoto", 0)
    note(doc, "45 MIN CHALLENGE · ActiveXRemote. Los ejemplos son del caso inventado (Dani Ortega, Customer Success Manager ficticio). Usa la estructura y pon tus datos; no inventes cifras.")

    doc.add_heading("Qué buscan de verdad quienes contratan en remoto", 1)
    for b in [
        "Que funciones sin supervisión: decides, priorizas y avisas sin que te lo pidan.",
        "Que escribas claro: en remoto, casi todo lo importante se dice por escrito.",
        "Que gestiones husos horarios y traspasos sin bloquear a nadie.",
        "Que tengas hábitos y herramientas, no buenas intenciones.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("La fórmula HERR para las preguntas de remoto", 1)
    for line in REMOTE_FORMULA.split("\n"):
        doc.add_paragraph(line)
    table(doc, ["", "Respuesta"], [("Floja (Remoto 2/5)", WEAK), ("Fuerte (Remoto 5/5, caso inventado)", STRONG)], [4, 12])
    note(doc, "Para preguntas de comportamiento (conflicto, error, logro) usa STAR: situación, tarea, acción («yo») y resultado con cifra. Para las de remoto, HERR: el entrevistador busca hábitos repetibles.")

    doc.add_heading("Las 10 preguntas", 1)
    for i, (q, en, mide, bad, good) in enumerate(QUESTIONS, start=1):
        doc.add_heading(f"{i}. {q}", 2)
        p = doc.add_paragraph()
        p.add_run("En inglés: ").bold = True
        p.add_run(en)
        p = doc.add_paragraph()
        p.add_run("Qué mide: ").bold = True
        p.add_run(mide)
        p = doc.add_paragraph()
        p.add_run("Señal de alarma: ").bold = True
        p.add_run(bad)
        p = doc.add_paragraph()
        p.add_run("Qué debe tener tu respuesta: ").bold = True
        p.add_run(good)
        doc.add_paragraph("Tu respuesta (H · E · R · R, 60–120 s): ____________________________________________")

    doc.add_heading("Repreguntas que debes esperar", 1)
    for b in [
        "«¿Cuánto exactamente? ¿De qué a qué?» → ten la cifra antes de entrar.",
        "«¿Qué hiciste tú, no el equipo?» → di «yo» y tu acción concreta.",
        "«¿Qué harías distinto?» → un cambio real, no «nada».",
        "«Dame otro ejemplo» → ten dos historias por competencia.",
        "«¿Cómo lo mediste?» → la herramienta o el informe de donde sale el número.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("Tus preguntas para el final (elige 2)", 1)
    for b in [
        "How do you measure success in this role in the first 90 days?",
        "What does a typical week look like in terms of meetings versus async work?",
        "How are decisions documented, and where would I find them on day one?",
        "What do people who do well here have in common?",
        "What's the biggest challenge the team is facing this quarter?",
    ]:
        doc.add_paragraph(b, style="List Number")

    path = OUT / "banco-10-preguntas-remoto.docx"
    doc.save(path)
    return path


# ── md ────────────────────────────────────────────────────
def build_prompt_md():
    variants = {
        "Recruiter de cribado (20–30 min)": "Eres recruiter de [EMPRESA]. Tu objetivo es cribar: motivación, por qué remoto, disponibilidad, expectativas salariales (pregunta la banda, no la negocies), nivel de inglés y encaje básico con los requisitos. Preguntas cortas, 6 en total. Sé cordial y rápido.",
        "Hiring manager (45 min)": "Eres la persona que dirigiría mi equipo en [EMPRESA]. Profundizas en 2–3 competencias de la oferta con ejemplos reales, repreguntas por cifras y por mi papel, e incluyes al menos 2 preguntas de trabajo en remoto (asíncrono, husos, autonomía).",
        "Panel técnico o de caso (45–60 min)": "Sois un panel de 2 personas de [EMPRESA]: [rol 1] y [rol 2]. Os turnáis. Me planteáis un caso práctico del puesto ([describe el caso típico]) y me pedís que piense en voz alta. Repreguntáis por supuestos, riesgos y cómo lo comunicaría por escrito al equipo.",
    }
    commands = [
        ("listo", "Termina tu respuesta: el entrevistador puede seguir."),
        ("más difícil", "Sube el nivel: repreguntas más duras y menos paciencia."),
        ("repite la pregunta", "Si no la has entendido. En la real también se puede pedir."),
        ("cambia a inglés / a español", "Sigue la entrevista en el otro idioma sin salir del personaje."),
        ("pausa", "Para pensar o beber agua. En la web también puedes silenciar el micrófono."),
        ("fin de la entrevista", "Sal del personaje. Después, escribe el prompt de rúbrica por TEXTO."),
    ]
    md = f"""# Prompt del entrevistador de IA (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega y la oferta de Lumora (ficticias). Comprobado el {VERIFIED}.

## Cómo se usa (ChatGPT)
1. chatgpt.com › chat nuevo. Pega el prompt de abajo con tu oferta y envíalo por TEXTO.
2. Cuando el entrevistador se presente, pulsa el botón de voz en ese mismo chat («Start Voice» en la web; icono de voz en el móvil).
3. Termina cada respuesta diciendo «listo». Al acabar, di «fin de la entrevista», sal de la voz y escribe el prompt de rúbrica.
4. La transcripción que deja la voz no es literal (lo avisa OpenAI): mide muletillas en tu grabación.
5. La voz de ChatGPT pasa a «Live» el 11 dic. 2026 (Advanced y Standard se retiran). El plan gratuito tiene uso limitado; Plus, hasta 3 horas por 24 h.

Funciona también en Gemini Live o en el modo voz de Claude, con el mismo prompt.

## 1. Ficha de la oferta
{JOB_TEMPLATE}

## 2. Prompt del entrevistador
{SYSTEM_PROMPT}

## 3. Variantes del personaje (sustituye el bloque TU PERSONAJE)
""" + "\n".join(f"### {k}\n{v}\n" for k, v in variants.items()) + f"""
## 4. Prompt de rúbrica (por texto, al terminar)
{RUBRIC_PROMPT}

## 5. Prompt para reescribir tu respuesta más floja
{REWRITE_PROMPT}

## 6. Comandos de voz
""" + "\n".join(f"- «{k}»: {v}" for k, v in commands) + f"""

## 7. Fórmula para las preguntas de remoto
{REMOTE_FORMULA}

## 8. Prompt de revisión entre sesiones
Te pego las notas de mis sesiones (pestaña Sesiones) y mis métricas de expresión (pestaña Expresión).
1) ¿Qué criterio ha mejorado menos y por qué crees que es?
2) Diseña la siguiente sesión: personaje, 6 preguntas que ataquen ese criterio y una regla extra para el entrevistador.
3) Dame un ejercicio de 5 minutos para hacer antes de empezar.
"""
    path = OUT / "prompt-entrevistador-ia.md"
    path.write_text(md, encoding="utf-8")
    return path


def build_recording_md():
    md = f"""# Guion para grabarte y revisarte (45 MIN CHALLENGE · PRO)

Comprobado el {VERIFIED}. La grabación es tuya y se queda en tu ordenador: no la subas a ningún sitio que no quieras.

## Antes de grabar (5 minutos)
- Auriculares con micrófono: evitan que la IA se oiga a sí misma y te interrumpa.
- Cámara a la altura de los ojos (sube el portátil con libros). Tus ojos, en el tercio superior de la imagen.
- Luz de frente o de lado, nunca una ventana detrás.
- Fondo neutro y ordenado. Notificaciones del móvil y del ordenador, en silencio.
- Un vaso de agua. La oferta y tus cifras, en papel al lado (no en la pantalla: se nota cuando lees).

## OBS Studio (Windows, macOS, Linux · gratis)
1. obsproject.com/download › instala y abre. Si te ofrece el asistente de configuración automática, elige «Optimizar para grabación».
2. Fuentes › ＋ › Dispositivo de captura de vídeo › tu cámara.
3. Mezclador de audio: habla y comprueba que la barra de «Mic/Aux» se mueve (verde-amarillo, sin llegar al rojo).
4. Ajustes › Salida › Ruta de grabación: elige una carpeta. Formato: mp4 o mkv (si usas mkv: Archivo › Remuxear grabaciones para convertir a mp4).
5. Controles › Iniciar grabación. Al terminar, Detener grabación.

## QuickTime Player (Mac · incluido)
Archivo › Nueva grabación de película › flecha junto al botón rojo: elige cámara y micrófono › grabar. Archivo › Guardar.

## Revisión en 15 puntos (mírala una vez sin sonido y otra con sonido)
Sin sonido:
1. ¿Miras a la cámara al empezar y al terminar cada respuesta?
2. ¿Tus manos se ven tranquilas o tocan la cara y el pelo?
3. ¿Te balanceas o te mueves en la silla al dudar?
4. ¿Sonríes al saludar y al despedirte?
5. ¿Se te ve entero el rostro, con luz suficiente?
Con sonido:
6. ¿Cuántas muletillas en un minuto? («bueno», «o sea», «um», «like», «you know»)
7. ¿Aceleras cuando dudas? Marca el minuto.
8. ¿El resultado llega antes del minuto 1 de cada respuesta?
9. ¿Hay una cifra en cada respuesta de logro?
10. ¿Dices «yo» al contar tu acción, o «nosotros»?
11. ¿Usas las palabras de la oferta?
12. ¿Cierras cada respuesta o se apaga sola? (Termina con el resultado o con lo que aprendiste.)
13. ¿Haces pausas de un segundo en vez de rellenar?
14. ¿Alguna respuesta pasa de 2 minutos? Anota cuál.
15. ¿Tus preguntas finales demuestran que has leído la oferta?

## Después
- Apunta muletillas por minuto, palabras por minuto y duración media en la pestaña Expresión.
- Elige UNA mejora para la siguiente sesión (la del criterio más flojo de la hoja).
- Borra las grabaciones que ya no necesites.
"""
    path = OUT / "guion-grabacion-y-revision.md"
    path.write_text(md, encoding="utf-8")
    return path


def build_plan_csv():
    plan = [
        (0, "Sesión 1 · Hiring manager completa (25 min) grabada", "Línea base: rúbrica + Yoodli (1.ª sesión gratuita)", "Nota /100 y muletillas/min"),
        (2, "Sesión 2 · Hiring manager · foco en Evidencia", "Una cifra y «yo» en cada respuesta", "Evidencia ≥ 3"),
        (3, "Repaso · 3 preguntas de remoto con el Entrenador de PowerPoint", "Cada respuesta ×3 con HERR", "60–120 s cada una"),
        (4, "Sesión 3 · Recruiter de cribado", "Motivación, remoto, disponibilidad y banda salarial", "Claridad ≥ 3"),
        (7, "Sesión 4 · Hiring manager · «más difícil»", "Repreguntas duras; resultado antes del minuto 1", "Estructura ≥ 4"),
        (8, "Repaso · tu respuesta más floja reescrita ×3", "Memoriza estructura y cifras, no frases", "< 3 muletillas/min"),
        (10, "Sesión 5 · Panel con cámara (ensayo general)", "Como si fuera Zoom; Yoodli (2.ª sesión gratuita)", "Nota ≥ 75"),
    ]
    path = OUT / "plan-7-sesiones.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Sesión", "Foco", "Métrica objetivo", "Duración (min)", "Hecho"])
        for off, s, foco, met in plan:
            d = START + dt.timedelta(days=off)
            w.writerow([d.strftime("%d/%m/%Y"), s, foco, met, 25 if s.startswith("Sesión") else 15, ""])
    return path


def build_rubric_png():
    Wd, Hd = 1240, 1754  # A4 a 150 ppp
    img = Image.new("RGB", (Wd, Hd), "white")
    d = ImageDraw.Draw(img)

    def font(size, bold=False):
        try:
            return ImageFont.truetype(f"/System/Library/Fonts/Supplemental/Arial{' Bold' if bold else ''}.ttf", size)
        except OSError:
            return ImageFont.load_default()

    def wrap(text, f, width):
        words, lines, cur = text.split(), [], ""
        for w in words:
            t = (cur + " " + w).strip()
            if d.textlength(t, font=f) <= width:
                cur = t
            else:
                lines.append(cur)
                cur = w
        if cur:
            lines.append(cur)
        return lines

    d.rectangle((0, 0, Wd, 210), fill=(31, 78, 121))
    d.text((80, 60), "Rúbrica de entrevista · simulador con IA", font=font(48, True), fill="white")
    d.text((80, 130), "1 = flojo · 3 = aceptable · 5 = contrataría mañana · Nota /100 = Σ (nota × peso) ÷ 5", font=font(26), fill=(220, 235, 250))
    y = 260
    cols = [(80, 300), (300, 420), (420, 680), (680, 940), (940, 1170)]
    heads = ["Criterio", "Peso", "1", "3", "5"]
    d.rectangle((70, y - 10, 1170, y + 50), fill=(243, 242, 248))
    for (x0, _), h in zip(cols, heads):
        d.text((x0 + 10, y), h, font=font(28, True), fill=(22, 19, 38))
    y += 70
    for k, w, d1, d3, d5 in CRIT:
        cells = [k, str(w), d1, d3, d5]
        hs = []
        for (x0, x1), txt in zip(cols, cells):
            hs.append(len(wrap(txt, font(24, x0 == 80), x1 - x0 - 24)))
        h = max(hs) * 32 + 40
        d.line((70, y - 12, 1170, y - 12), fill=(220, 218, 232), width=2)
        for (x0, x1), txt in zip(cols, cells):
            for li, line in enumerate(wrap(txt, font(24, x0 == 80), x1 - x0 - 24)):
                d.text((x0 + 10, y + li * 32), line, font=font(24, x0 == 80), fill=(22, 19, 38))
        y += h
    y += 30
    d.rounded_rectangle((70, y, 1170, y + 300), radius=24, fill=(255, 244, 220))
    d.text((100, y + 30), "Para las preguntas de remoto: H · E · R · R", font=font(32, True), fill=(22, 19, 38))
    for i, line in enumerate(["Hábito: qué haces siempre", "Ejemplo: una vez concreta, con cifra", "Razón: qué evita o qué permite", "Recurso: la herramienta o plantilla"]):
        d.text((100, y + 90 + i * 48), line, font=font(28), fill=(22, 19, 38))
    y += 340
    d.text((80, y), "Objetivos de práctica (orientativos): nota ≥ 75 · < 3 muletillas/min · respuestas de 60–120 s.", font=font(24), fill=(108, 104, 128))
    d.text((80, y + 40), "La nota de la IA orienta; tu grabación es la prueba.", font=font(24), fill=(108, 104, 128))
    d.text((80, Hd - 80), "ActiveXRemote · 45 MIN CHALLENGE · Simulador de entrevistas con IA", font=font(22), fill=(150, 146, 170))
    path = OUT / "rubrica-entrevista-a4.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    xlsx = build_xlsx()
    files = [xlsx, build_prompt_md(), build_docx(), build_recording_md(), build_plan_csv(), build_rubric_png()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    n, notes, per_min, wpm = check_xlsx(xlsx)
    print(f"\n{n} fórmulas comprobadas. Notas: {notes} · Muletillas/min: {per_min} · ppm: {wpm}")
