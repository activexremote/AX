#!/usr/bin/env python3
"""
Genera los descargables del challenge «Tu banco de 12 historias STAR para
cualquier pregunta de comportamiento» (versión PRO) en
private/challenges/historias-star/.

    python3 scripts/challenges/historias-star/build.py

Caso de EJEMPLO, inventado: Noa Prats, Customer Success Manager en «Tándem
Software» (SaaS ficticio), que prepara un puesto remoto de Senior CSM en
«Kestrel Cloud» (empresa ficticia). Clientes, personas y cifras son inventados.

Las 12 historias, las 30 preguntas y los prompts se leen del guion del vídeo
(src/lib/challenges/videos/historias-star.ts) para que vídeo y archivos digan
exactamente lo mismo.

Archivos:
  1. banco-historias-star.xlsx         Supuestos, inventario, historias con diagnóstico, matriz, preguntas y cuantificar.
  2. guia-historias-star.docx          Guía STAR-L con plantilla de una página.
  3. prompts-historias-star.md         Instrucciones del proyecto de Claude + 7 prompts.
  4. 30-preguntas-comportamiento.csv   Las 30 preguntas ES/EN con competencia, historia y repregunta.
  5. notion-banco-historias.csv        El banco, listo para Importar › CSV en Notion.
  6. chuleta-ensayo-12-historias.png   Tres palabras por historia para ensayar sin leer.
"""

from __future__ import annotations

import csv
import json
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "historias-star"
OUT.mkdir(parents=True, exist_ok=True)
TS = ROOT / "src" / "lib" / "challenges" / "videos" / "historias-star.ts"

SRC = TS.read_text(encoding="utf-8")


def json_block(tag: str, name: str):
    m = re.search(rf"// <{tag}>\nexport const {name}: \w+\[\] = (\[.*?\]);\n// </{tag}>", SRC, re.S)
    if not m:
        raise SystemExit(f"No encuentro el bloque {tag} en {TS}")
    return json.loads(m.group(1))


def ts_string(name: str) -> str:
    m = re.search(rf"export const {name} = `(.*?)`;", SRC, re.S)
    if not m:
        raise SystemExit(f"No encuentro {name} en {TS}")
    return m.group(1)


STORIES = json_block("stories-json", "STORIES")
QUESTIONS = json_block("questions-json", "QUESTIONS")
PROMPTS = {k: ts_string(k) for k in ["PROJECT_INSTRUCTIONS", "PROMPT_MINE", "PROMPT_DRAFT", "PROMPT_TIGHTEN", "PROMPT_QUANTIFY", "PROMPT_ANGLE", "PROMPT_FOLLOWUP", "PROMPT_ENGLISH", "STAR_TEMPLATE", "GMAIL_SEARCH", "SLACK_SEARCH"]}

COMPS = [
    ("Own", "Responsabilidad", "Ownership", "Que asumes resultados y problemas aunque no te los asignen."),
    ("Conf", "Conflicto", "Conflict", "Cómo discrepas, escuchas y llegas a un acuerdo sin romper la relación."),
    ("Frac", "Error o fracaso", "Failure", "Que reconoces errores propios, reaccionas rápido y cambias algo para que no se repitan."),
    ("Infl", "Influencia sin autoridad", "Influence", "Que consigues que otras personas cambien sin poder mandarlas."),
    ("Amb", "Ambigüedad", "Ambiguity", "Que avanzas con información incompleta y reduces la incertidumbre con método."),
    ("Rem", "Trabajo remoto y asíncrono", "Remote collaboration", "Que trabajas por escrito, entre husos y sin depender de reuniones."),
    ("Cli", "Cliente difícil", "Customer focus", "Que entiendes el problema real del cliente y lo resuelves con criterio."),
    ("Pres", "Presión y prioridades", "Prioritisation", "Que decides qué no hacer, lo comunicas pronto y cumples lo importante."),
    ("Dat", "Decisiones con datos", "Data-driven", "Que usas datos para decidir y convencer, y sabes sus límites."),
    ("Lid", "Liderazgo y mentoría", "Leadership", "Que haces crecer a otras personas y lideras sin necesitar el cargo."),
    ("Apr", "Aprender rápido", "Learning agility", "Que aprendes deprisa algo nuevo y lo aplicas a un problema real."),
    ("Inic", "Iniciativa y mejora", "Initiative", "Que mejoras procesos sin que te lo pidan y mides el efecto."),
]
CK = [c[0] for c in COMPS]
CES = {c[0]: c[1] for c in COMPS}

# Las 3 palabras de la chuleta (las de H01, H03 y H07 salen en el vídeo).
KEYWORDS = {
    "H01": "6 usuarios · plan 30 días · +12 %",
    "H02": "esperas · 12 vídeos · 41 → 23 días",
    "H03": "fórmula · llamé esa tarde · checklist",
    "H04": "queja sin datos · 18 % ingresos · 40 → 6",
    "H05": "7 campos · probé con 1 · 4 de 5",
    "H06": "puntué riesgo · pedí por escrito · 3 de 3",
    "H07": "3 señales · probé con 12 · 5 de 6",
    "H08": "plan 30-60-90 · grabé casos · 18 cuentas",
    "H09": "45 min diarios · preguntas reales · 40 consultas",
    "H10": "dejé hablar · las 13:00 · 3 opciones",
    "H11": "5 hipótesis · 6 empresas · 9 clientes",
    "H12": "viernes · aviso en 40 min · 2 reglas",
}

# 20 momentos del inventario (12 pasan al banco).
INVENTORY = [
    ("Norvía avisó de que no renovaría", 2024, "Gmail: agradecimiento del cliente", "Ronda con 6 usuarios y plan de 30 días", "Renovación +12 % en 28 días", "Cliente difícil, Responsabilidad", "Sí"),
    ("Onboarding para México y Chile", 2025, "Slack #latam", "Seis llamadas → 12 vídeos y 1 llamada", "De 41 a 23 días", "Trabajo remoto, Iniciativa", "Sí"),
    ("Informe de Farola con la fórmula mal", 2024, "Gmail: «gracias por avisar tan rápido»", "Llamé esa tarde y creé una checklist", "15 licencias salvadas", "Error o fracaso", "Sí"),
    ("Bug de sincronización sin priorizar", 2024, "Evaluación anual", "Etiqueté 6 meses de tickets", "De 40 a 6 tickets al mes", "Conflicto, Datos", "Sí"),
    ("Plantilla de traspaso de ventas", 2024, "Gmail: equipo de ventas", "Plantilla de 7 campos, probada con 1 persona", "4 de 5 la usan", "Influencia", "Sí"),
    ("Tres renovaciones la misma semana", 2025, "Gmail: dirección de CS", "Puntué riesgo y pedí ayuda por escrito", "3 de 3, 160.000 €", "Presión y prioridades", "Sí"),
    ("Panel de salud de clientes", 2025, "OKR del semestre", "3 señales validadas con 12 bajas", "5 de 6 cuentas recuperadas", "Datos, Iniciativa", "Sí"),
    ("Mentoría de una incorporación en remoto", 2025, "Evaluación anual", "Plan 30-60-90 y casos grabados", "18 cuentas en el día 75", "Liderazgo", "Sí"),
    ("Aprender SQL en tres semanas", 2025, "Slack #cs-datos", "45 minutos diarios con preguntas reales", "Informes en 2 h en vez de 1 semana", "Aprender rápido", "Sí"),
    ("Cliente furioso por 60 entregas retrasadas", 2024, "Calendario: llamada de crisis", "Hora concreta y tres opciones", "Renovó sin compensación", "Cliente difícil, Conflicto", "Sí"),
    ("Abrir Portugal sin manual", 2024, "OKR del trimestre", "5 hipótesis comprobadas en 2 semanas", "9 clientes activos", "Ambigüedad, Liderazgo", "Sí"),
    ("Migración fallida un viernes", 2025, "Slack #incidencias", "Vuelta atrás coordinada por escrito", "11 migraciones sin incidencias", "Error o fracaso", "Sí"),
    ("Charla interna sobre renovaciones", 2025, "Calendario", "Preparé la sesión para el equipo", "[FALTA]", "Liderazgo", "No"),
    ("Encuesta de satisfacción rediseñada", 2023, "Evaluación anual", "Reduje la encuesta a 3 preguntas", "Más respuestas [FALTA cuántas]", "Iniciativa", "No"),
    ("Cambio de herramienta de tickets", 2023, "Calendario", "Coordiné la migración del equipo", "[FALTA]", "Aprender rápido", "No"),
    ("Feedback difícil a un compañero de proyecto", 2024, "Notas personales", "Conversación 1:1 con ejemplos", "[FALTA]", "Conflicto", "No"),
    ("Cliente que pidió una función a medida", 2023, "Gmail", "Dije que no y propuse otra vía", "Siguió como cliente", "Cliente difícil", "No"),
    ("Formación a soporte de Rías Logística", 2021, "CV", "Preparé 4 sesiones", "[FALTA]", "Liderazgo", "No"),
    ("Turno de guardia en Navidad", 2022, "Calendario", "Cubrí incidencias críticas", "0 incidencias sin atender", "Responsabilidad", "No"),
    ("Documentación de la API para clientes", 2023, "Slack", "Escribí la guía de integración", "[FALTA]", "Trabajo remoto", "No"),
]

TOOLS_LINE = "Claude (Proyectos) · Notion · Yoodli · Google Sheets"

# ── Estilos ───────────────────────────────────────────────
BLUE = "1F4E79"
VIOLET = "5B4BF5"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
CALC = PatternFill("solid", fgColor="F3F2F8")
GREEN = PatternFill("solid", fgColor="E7F6F3")
AMBER = PatternFill("solid", fgColor="FFF4DC")
RED = PatternFill("solid", fgColor="FDECEA")
DARK = PatternFill("solid", fgColor=BLUE)
LIGHT = PatternFill("solid", fgColor="9CC2E5")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
MUTED = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)


def words(s: str) -> int:
    return len(s.split())


def secs(st) -> int:
    return round(sum(words(st[k]) for k in ("s", "ta", "a", "r", "l")) / 140 * 60)


def mmss(n: int) -> str:
    return f"{n // 60}:{n % 60:02d}"


def header(ws, row, labels, fill=HEAD, start=1):
    for c, lab in enumerate(labels, start=start):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = fill
        cell.font = WHITE_B
        cell.alignment = CENTER
        cell.border = BOX


def title(ws, text, sub):
    ws["A1"] = text
    ws["A1"].font = TITLE
    ws["A2"] = sub
    ws["A2"].font = MUTED


def wc(ref: str) -> str:
    """Palabras de una celda (igual que str.split de Python si no hay saltos de línea)."""
    return f'IF(LEN(TRIM({ref}))=0,0,LEN(TRIM({ref}))-LEN(SUBSTITUTE(TRIM({ref})," ",""))+1)'


DIGITS = '{"0","1","2","3","4","5","6","7","8","9"}'


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ─────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Banco de historias STAR-L · 45 MIN CHALLENGE (PRO)", "Caso de EJEMPLO inventado: Noa Prats, CSM en «Tándem Software» (empresa ficticia). Sustituye cada dato por los tuyos.")
    steps = [
        ("Celdas amarillas", "Las rellenas tú. Las grises son fórmulas: no las toques."),
        ("1 · Supuestos", "Lee una historia en voz alta con cronómetro y pon tu ritmo (palabras por minuto) en C5. Ajusta los límites si tu entrevista los marca."),
        ("2 · Inventario", "Apunta 20 momentos (agradecimientos de Gmail y Slack, evaluaciones, OKR, calendario). Marca «Sí» en los 12 que pasan al banco."),
        ("3 · Historias", "Pega cada historia por partes en C–G (S, T, A, R, L) y el titular en H. La hoja calcula palabras, duración, % de contexto y de acción, y el Diagnóstico (U)."),
        ("4 · Diagnóstico", "Pule hasta que diga «Lista»: entre 1 y 2 minutos, S+T ≤ 30 %, Acción ≥ 45 %, un número en el Resultado y sin «nosotros» en la Acción."),
        ("5 · Matriz", "Un 2 en la competencia para la que la historia es la mejor, un 1 donde también sirve. Máximo dos «2» por historia. La fila 20 dice Cubierta, Débil o HUECO."),
        ("6 · Preguntas", "Las 30 preguntas más habituales (ES/EN). La hoja busca en la Matriz la historia principal y la de reserva de cada una. Las columnas J–L son auxiliares."),
        ("7 · Cuantificar", "Calculadoras para convertir tiempo, antes/después y dinero en juego en una frase con número. Si es una estimación, «≈» y el cálculo."),
        ("Valores de la empresa", "Antes de cada entrevista, escribe sus valores publicados en la fila 4 de la Matriz (en lugar de las competencias que no te pidan). Las Preguntas se recalculan con esos nombres si los usas también en la columna D."),
        ("Excel en español", "Las fórmulas se ven traducidas (SI, CONTAR.SI, INDICE, COINCIDIR, K.ESIMO.MENOR). En Google Sheets funcionan igual."),
        ("Herramientas", TOOLS_LINE),
    ]
    for i, (k, v) in enumerate(steps, start=4):
        ws.cell(row=i, column=1, value=k).font = BOLD
        c = ws.cell(row=i, column=2, value=v)
        c.alignment = WRAP
        ws.row_dimensions[i].height = 34
    ws.column_dimensions["A"].width = 24
    ws.column_dimensions["B"].width = 110

    # ── Supuestos ─────────────────────────────────────────
    sp = wb.create_sheet("Supuestos")
    title(sp, "Supuestos", "Tu ritmo y los límites que usa el Diagnóstico.")
    header(sp, 4, ["", "Parámetro", "Valor", "Nota"])
    params = [
        ("Ritmo de lectura (palabras por minuto)", 140, "Ritmo de ejemplo. Cronométrate leyendo una historia y pon el tuyo."),
        ("Duración máxima (segundos)", 120, "La regla de los 2 minutos."),
        ("Duración mínima (segundos)", 60, "Menos de 1 minuto suele quedarse sin acción o sin resultado."),
        ("Máximo de contexto S + T", 0.30, "Situación y tarea juntas."),
        ("Mínimo de Acción", 0.45, "Lo que hiciste tú."),
        ("Historias mínimas por competencia", 2, "Una principal y otra de reserva."),
    ]
    for i, (k, v, n) in enumerate(params, start=5):
        sp.cell(row=i, column=2, value=k)
        c = sp.cell(row=i, column=3, value=v)
        c.fill = INPUT
        c.border = BOX
        if isinstance(v, float):
            c.number_format = "0%"
        sp.cell(row=i, column=4, value=n).font = MUTED
    sp.column_dimensions["A"].width = 3
    sp.column_dimensions["B"].width = 42
    sp.column_dimensions["C"].width = 12
    sp.column_dimensions["D"].width = 70

    # ── Inventario ────────────────────────────────────────
    iv = wb.create_sheet("Inventario")
    title(iv, "Inventario de momentos", f"Busca en Gmail: {PROMPTS['GMAIL_SEARCH']}   ·   En Slack: {PROMPTS['SLACK_SEARCH']}")
    header(iv, 4, ["#", "Momento", "Año", "Fuente", "Qué hice yo", "Resultado", "Competencias candidatas", "¿Al banco?", "¿Resultado con número?"])
    for i, row in enumerate(INVENTORY, start=5):
        iv.cell(row=i, column=1, value=i - 4)
        for j, v in enumerate(row, start=2):
            c = iv.cell(row=i, column=j, value=v)
            c.fill = INPUT
            c.border = BOX
            c.alignment = WRAP
        f = iv.cell(row=i, column=9, value=f'=IF(F{i}="","",IF(SUMPRODUCT(--ISNUMBER(FIND({DIGITS},F{i})))>0,"Sí","Falta"))')
        f.fill = CALC
        f.border = BOX
    n = len(INVENTORY) + 4
    iv.cell(row=n + 2, column=2, value="Momentos al banco").font = BOLD
    iv.cell(row=n + 2, column=3, value=f'=COUNTIF(H5:H{n},"Sí")').fill = CALC
    iv.cell(row=n + 3, column=2, value="Con número en el resultado").font = BOLD
    iv.cell(row=n + 3, column=3, value=f'=COUNTIF(I5:I{n},"Sí")').fill = CALC
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    iv.add_data_validation(dv)
    dv.add(f"H5:H{n}")
    for col, w in zip("ABCDEFGHI", [4, 38, 7, 30, 38, 28, 28, 11, 14]):
        iv.column_dimensions[col].width = w
    iv.freeze_panes = "C5"
    iv.conditional_formatting.add(f"I5:I{n}", CellIsRule(operator="equal", formula=['"Falta"'], fill=RED))

    # ── Historias ─────────────────────────────────────────
    hs = wb.create_sheet("Historias")
    title(hs, "Historias STAR-L", "Pega cada parte en su columna. Lo gris se calcula: palabras, duración, reparto y diagnóstico.")
    cols = ["#", "Título", "S · Situación", "T · Tarea", "A · Acción", "R · Resultado", "L · Aprendizaje", "Titular (resultado en una línea)",
            "Pal. S", "Pal. T", "Pal. A", "Pal. R", "Pal. L", "Palabras", "Segundos", "Duración", "% S+T", "% Acción", "¿Número en R?", "«nosotros» en A", "Diagnóstico"]
    header(hs, 4, cols)
    for i, st in enumerate(STORIES, start=5):
        vals = [st["id"], st["t"], st["s"], st["ta"], st["a"], st["r"], st["l"], st["m"]]
        for j, v in enumerate(vals, start=1):
            c = hs.cell(row=i, column=j, value=v)
            c.fill = INPUT
            c.border = BOX
            c.alignment = WRAP
        for j, src in enumerate("CDEFG", start=9):
            c = hs.cell(row=i, column=j, value=f"={wc(f'{src}{i}')}")
            c.fill = CALC
        formulas = {
            14: f"=SUM(I{i}:M{i})",
            15: f'=IF(N{i}=0,"",ROUND(N{i}/Supuestos!$C$5*60,0))',
            16: f'=IF(N{i}=0,"",O{i}/86400)',
            17: f'=IF(N{i}=0,"",(I{i}+J{i})/N{i})',
            18: f'=IF(N{i}=0,"",K{i}/N{i})',
            19: f'=IF(F{i}="","",IF(SUMPRODUCT(--ISNUMBER(FIND({DIGITS},F{i})))>0,"Sí","No"))',
            20: f'=IF(E{i}="","",(LEN(LOWER(E{i}))-LEN(SUBSTITUTE(LOWER(E{i}),"nosotros","")))/8)',
            21: (f'=IF(N{i}=0,"",IF(O{i}>Supuestos!$C$6,"Recorta: pasa de 2 min",IF(O{i}<Supuestos!$C$7,"Corta: añade acción o resultado",'
                 f'IF(Q{i}>Supuestos!$C$8,"Mucho contexto",IF(R{i}<Supuestos!$C$9,"Poca acción: más «yo hice»",'
                 f'IF(S{i}<>"Sí","Falta un número en el resultado",IF(T{i}>0,"Cambia «nosotros» por «yo»","Lista")))))))'),
        }
        for j, f in formulas.items():
            c = hs.cell(row=i, column=j, value=f)
            c.fill = CALC
            c.border = BOX
            c.alignment = CENTER
        hs.cell(row=i, column=16).number_format = "[m]:ss"
        hs.cell(row=i, column=17).number_format = "0%"
        hs.cell(row=i, column=18).number_format = "0%"
        hs.row_dimensions[i].height = 120
    last = 4 + len(STORIES)
    hs.cell(row=last + 2, column=2, value="Historias «Lista»").font = BOLD
    hs.cell(row=last + 2, column=3, value=f'=COUNTIF(U5:U{last},"Lista")&" / "&COUNTA(B5:B{last})').fill = CALC
    hs.cell(row=last + 3, column=2, value="Duración media").font = BOLD
    c = hs.cell(row=last + 3, column=3, value=f"=AVERAGE(O5:O{last})/86400")
    c.number_format = "[m]:ss"
    c.fill = CALC
    widths = [5, 26, 34, 28, 60, 34, 34, 30] + [6] * 5 + [9, 9, 9, 8, 9, 10, 10, 26]
    for j, w in enumerate(widths, start=1):
        hs.column_dimensions[get_column_letter(j)].width = w
    hs.freeze_panes = "C5"
    hs.conditional_formatting.add(f"U5:U{last}", CellIsRule(operator="equal", formula=['"Lista"'], fill=GREEN))
    hs.conditional_formatting.add(f"U5:U{last}", CellIsRule(operator="notEqual", formula=['"Lista"'], fill=AMBER))

    # ── Matriz ────────────────────────────────────────────
    mx = wb.create_sheet("Matriz")
    title(mx, "Matriz de cobertura", "2 = historia principal para esa competencia · 1 = también sirve · vacío = no. Máximo dos «2» por historia.")
    header(mx, 4, ["#", "Historia"] + [c[1] for c in COMPS] + ["Sirve para", "Aviso"])
    for i, st in enumerate(STORIES, start=5):
        mx.cell(row=i, column=1, value=f"=Historias!A{i}")
        mx.cell(row=i, column=2, value=f'=IF(Historias!B{i}="","",Historias!A{i}&" · "&Historias!B{i})')
        for j, k in enumerate(CK, start=3):
            c = mx.cell(row=i, column=j, value=st["c"].get(k))
            c.fill = INPUT
            c.border = BOX
            c.alignment = CENTER
        mx.cell(row=i, column=15, value=f'=COUNTIF(C{i}:N{i},">0")').fill = CALC
        mx.cell(row=i, column=16, value=f'=IF(COUNTIF(C{i}:N{i},2)>2,"Más de dos «2»","")').fill = CALC
    dv2 = DataValidation(type="list", formula1='"1,2"', allow_blank=True)
    mx.add_data_validation(dv2)
    dv2.add("C5:N16")
    labels = {18: "Principales (2)", 19: "Historias que sirven", 20: "Estado"}
    for r, lab in labels.items():
        mx.cell(row=r, column=2, value=lab).font = BOLD
    for j in range(3, 15):
        L = get_column_letter(j)
        mx.cell(row=18, column=j, value=f"=COUNTIF({L}5:{L}16,2)").fill = CALC
        mx.cell(row=19, column=j, value=f'=COUNTIF({L}5:{L}16,">0")').fill = CALC
        c = mx.cell(row=20, column=j, value=f'=IF({L}19=0,"HUECO",IF(OR({L}18=0,{L}19<Supuestos!$C$10),"Débil","Cubierta"))')
        c.font = BOLD
        c.alignment = CENTER
        for r in (18, 19, 20):
            mx.cell(row=r, column=j).border = BOX
            mx.cell(row=r, column=j).alignment = CENTER
    mx.cell(row=22, column=2, value="Competencias cubiertas").font = BOLD
    mx.cell(row=22, column=3, value='=COUNTIF(C20:N20,"Cubierta")&" / 12"').fill = CALC
    mx.cell(row=23, column=2, value="Huecos").font = BOLD
    mx.cell(row=23, column=3, value='=COUNTIF(C20:N20,"HUECO")').fill = CALC
    mx.cell(row=24, column=2, value="Débiles").font = BOLD
    mx.cell(row=24, column=3, value='=COUNTIF(C20:N20,"Débil")').fill = CALC
    # Auxiliar para la historia de reserva (posición 1–12 si la celda sirve).
    mx.cell(row=26, column=2, value="Auxiliar (no tocar): posición de cada historia que sirve").font = MUTED
    for i in range(5, 17):
        for j in range(3, 15):
            L = get_column_letter(j)
            c = mx.cell(row=i + 22, column=j, value=f'=IF({L}{i}>0,ROW({L}{i})-4,"")')
            c.font = Font(color="9A96AD", size=8)
    mx.column_dimensions["A"].width = 5
    mx.column_dimensions["B"].width = 44
    for j in range(3, 15):
        mx.column_dimensions[get_column_letter(j)].width = 13
    mx.column_dimensions["O"].width = 10
    mx.column_dimensions["P"].width = 16
    mx.row_dimensions[4].height = 46
    mx.freeze_panes = "C5"
    mx.conditional_formatting.add("C5:N16", CellIsRule(operator="equal", formula=["2"], fill=DARK, font=Font(bold=True, color="FFFFFF")))
    mx.conditional_formatting.add("C5:N16", CellIsRule(operator="equal", formula=["1"], fill=LIGHT, font=Font(bold=True, color=BLUE)))
    mx.conditional_formatting.add("C20:N20", CellIsRule(operator="equal", formula=['"Cubierta"'], fill=GREEN))
    mx.conditional_formatting.add("C20:N20", CellIsRule(operator="equal", formula=['"Débil"'], fill=AMBER))
    mx.conditional_formatting.add("C20:N20", CellIsRule(operator="equal", formula=['"HUECO"'], fill=RED))

    # ── Preguntas ─────────────────────────────────────────
    pq = wb.create_sheet("Preguntas")
    title(pq, "Las 30 preguntas de comportamiento más habituales", "La competencia (D) tiene que coincidir con la fila 4 de la Matriz. Principal y reserva se calculan solas.")
    header(pq, 4, ["#", "Pregunta", "Question (EN)", "Competencia", "Historia principal", "Historia de reserva", "Repregunta típica", "Usada en (entrevista)", "Notas", "aux: columna", "aux: principal", "aux: reserva"])
    for i, q in enumerate(QUESTIONS, start=5):
        pq.cell(row=i, column=1, value=i - 4)
        pq.cell(row=i, column=2, value=q["es"]).alignment = WRAP
        pq.cell(row=i, column=3, value=q["en"]).alignment = WRAP
        c = pq.cell(row=i, column=4, value=CES[q["c"]])
        c.fill = INPUT
        col = f"INDEX(Matriz!$C$5:$N$16,0,J{i})"
        aux = f"INDEX(Matriz!$C$27:$N$38,0,J{i})"
        pq.cell(row=i, column=10, value=f"=IFERROR(MATCH(D{i},Matriz!$C$4:$N$4,0),0)")
        pq.cell(row=i, column=11, value=f"=IF(J{i}=0,0,IFERROR(MATCH(2,{col},0),IFERROR(MATCH(1,{col},0),0)))")
        pq.cell(row=i, column=12, value=f"=IF(J{i}=0,0,IFERROR(IF(SMALL({aux},1)=K{i},SMALL({aux},2),SMALL({aux},1)),0))")
        pq.cell(row=i, column=5, value=f'=IF(K{i}=0,"HUECO",INDEX(Matriz!$B$5:$B$16,K{i}))')
        pq.cell(row=i, column=6, value=f'=IF(L{i}=0,"Sin reserva",INDEX(Matriz!$B$5:$B$16,L{i}))')
        pq.cell(row=i, column=7, value=q["f"]).alignment = WRAP
        for j in (8, 9):
            pq.cell(row=i, column=j).fill = INPUT
        for j in (5, 6, 10, 11, 12):
            pq.cell(row=i, column=j).fill = CALC
            pq.cell(row=i, column=j).alignment = WRAP
        for j in range(1, 13):
            pq.cell(row=i, column=j).border = BOX
        pq.row_dimensions[i].height = 42
    dv3 = DataValidation(type="list", formula1="=Matriz!$C$4:$N$4", allow_blank=False)
    pq.add_data_validation(dv3)
    dv3.add(f"D5:D{4 + len(QUESTIONS)}")
    for col, w in zip("ABCDEFGHIJKL", [4, 44, 44, 22, 34, 34, 34, 20, 20, 8, 8, 8]):
        pq.column_dimensions[col].width = w
    for col in "JKL":
        pq.column_dimensions[col].hidden = True
    pq.freeze_panes = "C5"
    pq.conditional_formatting.add(f"E5:F{4 + len(QUESTIONS)}", FormulaRule(formula=['OR(E5="HUECO",E5="Sin reserva")'], fill=RED))

    # ── Cuantificar ───────────────────────────────────────
    cq = wb.create_sheet("Cuantificar")
    title(cq, "Cuantificar sin inventar", "Convierte lo que hiciste en un número honesto. Si es una estimación, empieza por «≈» y di cómo la calculaste.")

    def block(r0, name, rows, result_label, result_formula, phrase):
        cq.cell(row=r0 - 1, column=2, value=name).font = Font(bold=True, color=BLUE, size=12)
        for k, (lab, v, fmt) in enumerate(rows):
            r = r0 + k
            cq.cell(row=r, column=2, value=lab)
            c = cq.cell(row=r, column=3, value=v)
            c.fill = INPUT
            c.border = BOX
            if fmt:
                c.number_format = fmt
        r = r0 + len(rows)
        cq.cell(row=r, column=2, value=result_label).font = BOLD
        c = cq.cell(row=r, column=3, value=result_formula)
        c.fill = CALC
        c.font = BOLD
        c.border = BOX
        cq.cell(row=r + 1, column=2, value="Frase para la historia").font = MUTED
        p = cq.cell(row=r + 1, column=3, value=phrase)
        p.fill = GREEN
        return r

    r = block(5, "A · Tiempo ahorrado", [("Horas ahorradas por persona y semana", 3, None), ("Personas que lo usan", 4, None), ("Semanas de trabajo al año", 46, None)], "Horas al año (≈)", "=C5*C6*C7",
              '="≈ "&TEXT(ROUND(C8,-1),"#,##0")&" horas al año: "&C5&" h/semana × "&C6&" personas × "&C7&" semanas"')
    block(12, "B · Antes y después", [("Antes", 41, None), ("Después", 23, None), ("Unidad", "días", None)], "Mejora", "=IF(C12=0,\"\",(C12-C13)/C12)",
          '="De "&C12&" a "&C13&" "&C14&" ("&TEXT(C15,"0%")&" menos)"')
    cq["C15"].number_format = "0%"
    block(19, "C · Dinero en juego", [("Importe anual de la cuenta (€)", 84000, '#,##0 "€"'), ("Ampliación al renovar (%)", 0.12, "0%")], "Importe nuevo (€)", "=C19*(1+C20)",
          '="Renovación de "&TEXT(C19,"#,##0")&" € con un "&TEXT(C20,"0%")&" más ("&TEXT(C21,"#,##0")&" € al año)"')
    cq["C21"].number_format = '#,##0 "€"'
    block(25, "D · Alcance", [("Cuentas", 35, None), ("Países", 3, None), ("Personas del equipo", 6, None)], "Total de puntos de alcance", "=C25+C26+C27",
          '=C25&" cuentas en "&C26&" países, con un equipo de "&C27&" personas"')

    cq.cell(row=32, column=2, value="Proxies cuando no hay euros").font = Font(bold=True, color=BLUE, size=12)
    header(cq, 33, ["Tipo", "Pregunta para encontrarlo", "Ejemplo del caso"], start=2)
    proxies = [
        ("Tiempo", "¿Cuánto tardaba antes y cuánto después?", "De 41 a 23 días hasta el primer uso real"),
        ("Volumen", "¿Cuántos tickets, clientes, personas o pedidos tocó?", "De 40 a 6 tickets al mes"),
        ("Antes → después", "¿Qué indicador cambió y cuánto?", "De 2 a 6 funciones en uso"),
        ("Frecuencia", "¿Cada cuánto pasa ahora algo que antes no?", "El panel se actualiza cada lunes"),
        ("Dinero en juego", "¿Cuánto valía lo que estaba en riesgo?", "Renovación de 84.000 € al año"),
        ("Alcance", "¿Cuántos equipos, países o cuentas?", "35 cuentas · 3 países"),
        ("Ranking", "¿Fue lo primero, lo único, lo mejor de algo?", "La satisfacción de clientes más alta del equipo"),
        ("Adopción", "¿Cuántas personas lo usan sin que se lo pidas?", "4 de las 5 personas del equipo comercial"),
    ]
    for k, row in enumerate(proxies, start=34):
        for j, v in enumerate(row, start=2):
            c = cq.cell(row=k, column=j, value=v)
            c.border = BOX
            c.alignment = WRAP
    cq.column_dimensions["A"].width = 3
    cq.column_dimensions["B"].width = 42
    cq.column_dimensions["C"].width = 64
    cq.column_dimensions["D"].width = 46

    path = OUT / "banco-historias-star.xlsx"
    wb.save(path)
    return path


# ── CSV ───────────────────────────────────────────────────
def main_and_reserve(k):
    main = next((s for s in STORIES if s["c"].get(k) == 2), None) or next((s for s in STORIES if s["c"].get(k) == 1), None)
    res = next((s for s in STORIES if s["c"].get(k, 0) > 0 and s is not main), None)
    return main, res


def build_questions_csv():
    path = OUT / "30-preguntas-comportamiento.csv"
    what = {c[0]: c[3] for c in COMPS}
    en = {c[0]: c[2] for c in COMPS}
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["n", "Pregunta", "Question (EN)", "Competencia", "Competency", "Qué evalúan", "Historia principal (ejemplo)", "Historia de reserva (ejemplo)", "Repregunta típica"])
        for i, q in enumerate(QUESTIONS, start=1):
            m, r = main_and_reserve(q["c"])
            w.writerow([i, q["es"], q["en"], CES[q["c"]], en[q["c"]], what[q["c"]], f"{m['id']} · {m['t']}" if m else "HUECO", f"{r['id']} · {r['t']}" if r else "Sin reserva", q["f"]])
    return path


def build_notion_csv():
    path = OUT / "notion-banco-historias.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Nombre", "Competencias", "Principal para", "Titular", "Situación", "Tarea", "Acción", "Resultado", "Aprendizaje", "Palabras", "Segundos", "Palabras clave", "Estado"])
        for s in STORIES:
            comps = ", ".join(CES[k] for k in CK if k in s["c"])
            main = ", ".join(CES[k] for k in CK if s["c"].get(k) == 2)
            n = sum(words(s[k]) for k in ("s", "ta", "a", "r", "l"))
            w.writerow([s["t"], comps, main, s["m"], s["s"], s["ta"], s["a"], s["r"], s["l"], n, secs(s), KEYWORDS[s["id"]], "Lista"])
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
        shade(c, BLUE)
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


def bullets(doc, items):
    for x in items:
        doc.add_paragraph(x, style="List Bullet")


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)

    doc.add_heading("Guía STAR-L: tu banco de 12 historias", 0)
    note(doc, "Caso de EJEMPLO inventado: Noa Prats, Customer Success Manager en «Tándem Software» (empresa ficticia), prepara un puesto remoto de Senior CSM en «Kestrel Cloud» (también ficticia). Personas, clientes y cifras son inventados: cambia cada dato por los tuyos. Acompaña a banco-historias-star.xlsx.")

    doc.add_heading("1. Qué buscan con «cuéntame una vez que…»", 1)
    doc.add_paragraph("Las preguntas de comportamiento piden pruebas de lo que ya hiciste, no opiniones sobre cómo eres. En una entrevista estructurada, quien entrevista tiene una ficha con competencias y una escala (por ejemplo, de 1 a 4) y solo puede puntuar lo que describes: qué pasó, qué hiciste tú y qué salió. «Soy muy orientada al cliente» no da nada que puntuar; una historia, sí.")

    doc.add_heading("2. La fórmula STAR-L y su reparto", 1)
    table(doc, ["Parte", "Qué cuenta", "Peso", "En 2 minutos"], [
        ("S · Situación", "Contexto en una frase con un dato de escala", "S + T ≤ 30 %", "≈ 15 s"),
        ("T · Tarea", "Qué te tocaba a ti", "", "≈ 15 s"),
        ("A · Acción", "3–5 pasos en primera persona y una decisión tuya", "≥ 45 %", "≈ 60 s"),
        ("R · Resultado", "Con un número, o «≈» y cómo lo estimaste", "", "≈ 18 s"),
        ("L · Aprendizaje", "Qué haces distinto desde entonces", "", "≈ 12 s"),
    ], [3, 7.5, 2.5, 2.5])
    bullets(doc, [
        "Regla de los 2 minutos: entre 140 y 280 palabras a unas 140 palabras por minuto. Cronométrate y pon tu ritmo en Supuestos!C5.",
        "Titular primero: «Es la historia de cómo salvé una renovación de 84.000 € en 28 días». Quien te escucha sabe adónde vas.",
        "Cierra ofreciendo más: «Si quieres, te cuento cómo lo medí». Eliges tú la repregunta.",
        "La Acción en singular: «hablé», «preparé», «negocié». Si fue un trabajo de equipo, di qué parte fue tuya.",
    ])

    doc.add_heading("3. Mina tus historias", 1)
    doc.add_paragraph("Las historias ya existen: están en lo que otras personas te agradecieron. Dedica 10 minutos a buscarlas antes de escribir.")
    bullets(doc, [
        f"Gmail: {PROMPTS['GMAIL_SEARCH']}",
        f"Slack: {PROMPTS['SLACK_SEARCH']} (repite con \"thanks\" y con cada año).",
        "Evaluaciones de desempeño: lo que te elogiaron y lo que te pidieron mejorar (este último es tu historia de aprendizaje).",
        "Tus OKR u objetivos: cada uno con su resultado.",
        "Tu calendario de hace 12 meses: proyectos con fecha, crisis, lanzamientos.",
    ])
    doc.add_paragraph("Apunta 20 momentos en la pestaña Inventario y quédate con los 12 que tengan resultado y te dejen como protagonista.")

    doc.add_heading("4. Cuantificar sin inventar", 1)
    table(doc, ["Tipo", "Ejemplo del caso"], [
        ("Tiempo", "De 41 a 23 días hasta el primer uso real"),
        ("Volumen", "De 40 a 6 tickets al mes"),
        ("Antes → después", "De 2 a 6 funciones en uso"),
        ("Dinero en juego", "Renovación de 84.000 € al año"),
        ("Alcance", "35 cuentas · 3 países"),
        ("Ranking", "La satisfacción de clientes más alta del equipo"),
        ("Estimación", "≈ 550 horas al año: 3 h/semana × 4 personas × 46 semanas"),
    ], [4, 12])
    note(doc, "Nunca inventes una cifra: te la pueden repreguntar. Si es una estimación, empieza por «≈» y explica el cálculo en una frase.")

    doc.add_heading("5. La matriz de cobertura", 1)
    doc.add_paragraph("Historias en filas, 12 competencias en columnas. Pon un 2 donde la historia es tu mejor respuesta y un 1 donde también sirve. Máximo dos «2» por historia.")
    bullets(doc, [
        "Cubierta: al menos una historia principal (2) y al menos dos que sirvan.",
        "Débil: una sola historia. En una entrevista larga, o en dos rondas, te preguntan dos veces por lo mismo.",
        "HUECO: ninguna. Escribe una historia nueva; no estires otra.",
        "Antes de cada entrevista, escribe los valores publicados de la empresa en la fila 4 y repasa qué historia encaja con cada uno.",
    ])
    table(doc, ["Competencia", "En inglés", "Qué comprueban"], [(c[1], c[2], c[3]) for c in COMPS], [4, 3.5, 8.5])

    doc.add_heading("6. Las repreguntas y la capa 2", 1)
    doc.add_paragraph("Lo que separa una historia vivida de una aprendida son las repreguntas. Prepara tres detalles de reserva por historia: una herramienta, una fecha y una objeción.")
    bullets(doc, ["¿Qué hiciste tú exactamente?", "¿Qué alternativa descartaste y por qué?", "¿Cómo sabes que funcionó?", "¿Qué harías distinto hoy?", "¿Quién no estaba de acuerdo?"])

    doc.add_heading("7. Si el puesto es remoto", 1)
    bullets(doc, [
        "Escribes con claridad: una historia de una decisión o un proceso que impulsaste por escrito.",
        "Decides sin esperar a una reunión: qué hiciste cuando no había nadie a quien preguntar.",
        "Trabajas entre husos: qué cambiaste para que el trabajo no dependiera de coincidir en horario.",
    ])

    doc.add_heading("8. Ensayo", 1)
    bullets(doc, [
        "Yoodli: usa las 5 sesiones gratuitas en tus 5 preguntas más probables y mira duración, ritmo y muletillas.",
        "Para el resto, la grabadora del móvil y un cronómetro.",
        "Ensaya con la chuleta (tres palabras por historia), nunca leyendo el texto.",
        "15 minutos, tres días por semana, dos historias cada vez.",
    ])

    doc.add_heading("9. Errores que descartan candidaturas", 1)
    table(doc, ["Error", "Arreglo"], [
        ("Hablar en plural («nosotros decidimos…»)", "Di qué hiciste tú, aunque fuera un trabajo de equipo."),
        ("El falso fracaso («soy perfeccionista»)", "Un error tuyo con consecuencias, lo que cambiaste y la prueba de que no se ha repetido."),
        ("Tres minutos de contexto", "S + T en dos frases y a la acción."),
        ("Un final sin resultado («salió bastante bien»)", "Un número, o una estimación honesta con «≈»."),
        ("Una historia para todo", "La matriz: una principal y una de reserva por competencia."),
        ("Recitar de memoria", "Ensaya con tres palabras clave; cada vez saldrá un poco distinta, y eso suena natural."),
    ], [6, 10])

    doc.add_heading(f"10. Ejemplo completo (inventado): {STORIES[0]['t']}", 1)
    s0 = STORIES[0]
    doc.add_paragraph(f"Titular: {s0['m']}.").runs[0].bold = True
    for k, lab in (("s", "S · Situación"), ("ta", "T · Tarea"), ("a", "A · Acción"), ("r", "R · Resultado"), ("l", "L · Aprendizaje")):
        p = doc.add_paragraph()
        p.add_run(f"{lab}. ").bold = True
        p.add_run(s0[k])
    n = sum(words(s0[k]) for k in ("s", "ta", "a", "r", "l"))
    doc.add_paragraph(f"{n} palabras · {mmss(secs(s0))} a 140 palabras por minuto.").runs[0].italic = True

    doc.add_heading("11. El banco del ejemplo", 1)
    table(doc, ["#", "Historia", "Resultado", "Duración", "Principal para"], [
        (s["id"], s["t"], s["m"], mmss(secs(s)), ", ".join(CES[k] for k in CK if s["c"].get(k) == 2)) for s in STORIES
    ], [1.2, 5, 5.3, 1.8, 3.7])

    doc.add_page_break()
    doc.add_heading("Plantilla de una historia (una página)", 1)
    for line in PROMPTS["STAR_TEMPLATE"].split("\n"):
        t = doc.add_table(rows=1, cols=1)
        t.style = "Table Grid"
        c = t.rows[0].cells[0]
        c.text = ""
        c.paragraphs[0].add_run(line).bold = True
        for _ in range(3):
            c.add_paragraph("")
        doc.add_paragraph()

    path = OUT / "guia-historias-star.docx"
    doc.save(path)
    return path


# ── Prompts ───────────────────────────────────────────────
def build_prompts():
    path = OUT / "prompts-historias-star.md"
    parts = [
        "# Prompts · Banco de historias STAR-L (45 MIN CHALLENGE · PRO)",
        "",
        "Caso de EJEMPLO inventado (Noa Prats, «Tándem Software»). Sustituye lo que va entre [corchetes] por tus datos.",
        "",
        "## Cómo montar el proyecto en Claude",
        "1. claude.ai › Proyectos › Crear proyecto › nombre «Banco STAR».",
        "2. Instrucciones del proyecto: pega el bloque de abajo con tus datos.",
        "3. Conocimiento del proyecto: sube tu CV y tu inventario de momentos (pestaña Inventario exportada o copiada).",
        "4. Abre un chat dentro del proyecto para cada historia.",
        "En ChatGPT funciona igual con un Proyecto (Instrucciones + Archivos).",
        "",
        "## Instrucciones del proyecto",
        "```",
        PROMPTS["PROJECT_INSTRUCTIONS"],
        "```",
    ]
    names = [
        ("1 · Encontrar 20 momentos", "PROMPT_MINE"),
        ("2 · Primer borrador STAR-L", "PROMPT_DRAFT"),
        ("3 · Recortar a 2 minutos", "PROMPT_TIGHTEN"),
        ("4 · Cuantificar sin números", "PROMPT_QUANTIFY"),
        ("5 · Otro ángulo para otra competencia", "PROMPT_ANGLE"),
        ("6 · Repreguntas y puntuación de 1 a 4", "PROMPT_FOLLOWUP"),
        ("7 · En inglés para la entrevista", "PROMPT_ENGLISH"),
    ]
    for t, k in names:
        parts += ["", f"## {t}", "```", PROMPTS[k], "```"]
    parts += ["", "## Plantilla de una historia", "```", PROMPTS["STAR_TEMPLATE"], "```", ""]
    path.write_text("\n".join(parts), encoding="utf-8")
    return path


# ── PNG: la chuleta ───────────────────────────────────────
def build_card():
    Wd, Hd = 1600, 1170
    img = Image.new("RGB", (Wd, Hd), "#ffffff")
    d = ImageDraw.Draw(img)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 46)
        bold = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 27)
        reg = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 26)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 21)
    except OSError:
        big = bold = reg = sm = ImageFont.load_default()
    d.rectangle((0, 0, Wd, 150), fill="#1f1b4d")
    d.text((60, 38), "Chuleta de ensayo · 12 historias STAR-L", font=big, fill="white")
    d.text((60, 100), "Tres palabras por historia. No leas el texto: cuéntala. Objetivo 1:00–2:00 · ejemplo inventado (Noa Prats)", font=sm, fill="#cfc9ff")
    y = 180
    for i, s in enumerate(STORIES):
        bg = "#f6f5fb" if i % 2 == 0 else "#ffffff"
        d.rectangle((40, y - 10, Wd - 40, y + 62), fill=bg)
        d.rounded_rectangle((60, y + 2, 140, y + 48), radius=10, fill="#5b4bf5")
        d.text((74, y + 10), s["id"], font=bold, fill="white")
        d.text((165, y), s["t"], font=bold, fill="#161326")
        d.text((165, y + 33), KEYWORDS[s["id"]], font=reg, fill="#4a3bd6")
        d.text((Wd - 150, y + 12), mmss(secs(s)), font=bold, fill="#0f9d8a")
        y += 76
    d.text((60, Hd - 40), "45 MIN CHALLENGE · ActiveXRemote · Titular primero, acción en «yo», resultado con número, cierra con «Si quieres, te cuento cómo lo medí».", font=sm, fill="#6c6880")
    path = OUT / "chuleta-ensayo-12-historias.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    files = [build_xlsx(), build_docx(), build_prompts(), build_questions_csv(), build_notion_csv(), build_card()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print("\nHistorias del ejemplo:")
    for s in STORIES:
        n = sum(words(s[k]) for k in ("s", "ta", "a", "r", "l"))
        ctx = (words(s["s"]) + words(s["ta"])) / n
        acc = words(s["a"]) / n
        print(f"  {s['id']} {s['t']:<42} {n:>3} pal · {mmss(secs(s))} · S+T {ctx:.0%} · A {acc:.0%}")
    print("\nCobertura:")
    for k in CK:
        m = sum(1 for s in STORIES if s["c"].get(k) == 2)
        t = sum(1 for s in STORIES if s["c"].get(k, 0) > 0)
        print(f"  {CES[k]:<28} principales {m} · total {t} · {'HUECO' if t == 0 else 'Débil' if m == 0 or t < 2 else 'Cubierta'}")
