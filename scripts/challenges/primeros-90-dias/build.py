#!/usr/bin/env python3
"""
Genera los descargables del challenge «Tus primeros 90 días en remoto: plan
30-60-90, visibilidad y comunicación asíncrona» (versión PRO) en
private/challenges/primeros-90-dias/.

    python3 scripts/challenges/primeros-90-dias/build.py

Caso de EJEMPLO, inventado: Sam Ortega, analista de producto, empieza el
11/01/2027 en «Fjord Analytics» (empresa ficticia). Su equipo también es
inventado; cualquier parecido es casual.

Archivos:
  1. plan-30-60-90-remoto.xlsx              Plan, stakeholders, updates, impact log y panel.
  2. plantilla-notion-primeros-90-dias.md   Página para importar en Notion.
  3. impact-log-notion.csv                  Base de datos del impact log.
  4. stakeholders-notion.csv                Base de datos del mapa de personas.
  5. manual-de-mi.docx                      Plantilla + ejemplo + preguntas.
  6. updates-asincronos-y-prompts.md        Formato, ejemplos, normas, guion de demo y prompts.
"""

from __future__ import annotations

import csv
import datetime as dt
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, DataBarRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "primeros-90-dias"
OUT.mkdir(parents=True, exist_ok=True)

INICIO = dt.date(2027, 1, 11)

PLAN = [
    ("Aprender", "10 conversaciones de escucha con las 3 preguntas", "Hecho"),
    ("Aprender", "Mapa de métricas de activación documentado", "Hecho"),
    ("Aprender", "Manual de mí publicado y update cada viernes", "Hecho"),
    ("Contribuir", "Análisis de abandono en el onboarding con 3 recomendaciones", "En curso"),
    ("Contribuir", "Demo de 4 minutos en Loom para el equipo", "Hecho"),
    ("Contribuir", "2 objetivos medibles acordados con Ingrid", "Pendiente"),
    ("Liderar", "Experimento A/B del onboarding lanzado con producto", "Pendiente"),
    ("Liderar", "Panel semanal de activación que usan otros equipos", "Pendiente"),
    ("Liderar", "Revisión de 90 días con el impact log", "Pendiente"),
]
WINS = {"Aprender": "Una única definición de «cuenta activada»", "Contribuir": "Entregable propio, con fecha y con dueño", "Liderar": "Algo que el equipo usa sin pedírtelo"}
SEMANAS = {"Aprender": 4, "Contribuir": 8, "Liderar": 13}

# nombre, rol, ciudad, UTC, influencia, interés, cadencia
STAKE = [
    ("Ingrid Holm", "Head of Product · tu manager", "Ámsterdam", 1, 5, 5, "1:1 semanal (martes)"),
    ("Lucía Paredes", "VP Product", "Lisboa", 0, 5, 4, "Skip-level mensual"),
    ("Ben Carter", "Sales Lead", "Londres", 0, 4, 2, "Update mensual por Slack"),
    ("Tomás Reyes", "Customer Success Lead", "Madrid", 1, 3, 5, "Quincenal 30 min"),
    ("Priya Nair", "Data Engineer", "Bangalore", 5.5, 3, 4, "Semanal 20 min (09:00 CET)"),
    ("Jonas Berg", "Product Designer", "Ámsterdam", 1, 2, 4, "Canal #onboarding-squad"),
    ("Aiko Mori", "Engineering Manager", "Ámsterdam", 1, 4, 3, "Quincenal 30 min"),
    ("Marc Soler", "Analista de datos (buddy)", "Madrid", 1, 2, 3, "Café virtual semanal"),
]


def cuadrante(i, n):
    if i >= 4 and n >= 4:
        return "Gestionar de cerca"
    if i >= 4:
        return "Mantener satisfecho"
    if n >= 4:
        return "Mantener informado"
    return "Seguir de lejos"


# fecha, qué hice, resultado, quién se benefició, evidencia, competencia, ¿lo sabe tu manager?
IMPACT = [
    (dt.date(2027, 1, 22), "Mapa de métricas de activación", "0 → 1 documento de referencia (14 métricas)", "Producto y CS", "notion.so/fjord/mapa-metricas", "Ejecución", "Sí"),
    (dt.date(2027, 1, 29), "Definición única de «cuenta activada»", "3 definiciones → 1", "Producto, CS y Ventas", "Hilo en #producto-updates", "Impacto", "Sí"),
    (dt.date(2027, 2, 5), "10 conversaciones de escucha", "Mapa de 3 dolores priorizados", "Ingrid", "notion.so/fjord/escucha", "Colaboración", "Sí"),
    (dt.date(2027, 2, 19), "Demo de 4 minutos en Loom", "Sustituyó una reunión de 30 min con 6 personas", "Equipo de producto", "loom.com/share/…", "Comunicación", "Sí"),
    (dt.date(2027, 2, 26), "Análisis de abandono en el onboarding", "3 recomendaciones, 2 aprobadas", "Producto", "Documento de análisis", "Impacto", "Sí"),
    (dt.date(2027, 3, 5), "Panel semanal de activación", "De cálculo manual a automático: 2 h a la semana menos para CS", "Customer Success", "Panel en la herramienta de BI", "Ejecución", "No"),
    (dt.date(2027, 3, 19), "Ayuda a Marc con su primer análisis de cohortes", "Entregado a tiempo", "Marc", "Comentarios en el documento", "Colaboración", "No"),
    (dt.date(2027, 4, 2), "Experimento A/B del onboarding lanzado", "En marcha con el 50 % de las altas nuevas", "Producto e Ingeniería", "Ticket del experimento", "Ejecución", "Sí"),
]
COMPETENCIAS = ["Impacto", "Ejecución", "Colaboración", "Comunicación", "Liderazgo"]

UPDATE_FORMAT = """Update semanal · [tu nombre] · semana [n] ([fechas])

Hecho
• [resultado, no actividad: «X listo, sirve para Y»]
• [máximo 3 puntos]

Siguiente
• [lo que harás la semana que viene, con día si lo tiene]

Bloqueos
• [qué te frena y desde cuándo; «ninguno» también vale]

Pido
• @[persona]: [qué necesitas] antes del [día]"""

UPDATES_EJEMPLO = [
    ("Semana 1 (11–15 ene)", """Hecho
• Accesos listos (Notion, Slack, BI). Plan 30-60-90 enviado a Ingrid para corregir.
• 3 de 10 conversaciones de escucha.

Siguiente
• 7 conversaciones más. Martes: 1:1 con Ingrid para cerrar el plan.

Bloqueos
• Ninguno.

Pido
• @Ingrid: comentarios al plan antes del martes."""),
    ("Semana 2 (18–22 ene)", """Hecho
• 7 de 10 conversaciones de escucha. Resumen en Notion: los 3 dolores que más se repiten.
• Mapa de métricas de activación: 14 métricas, 3 con definición distinta en Producto y en CS.

Siguiente
• Cerrar las conversaciones con Ben y Aiko.
• Jueves: propuesta de una única definición de «cuenta activada».

Bloqueos
• Sin acceso de lectura al warehouse de producción (ticket DATA-412, desde el lunes).

Pido
• @Priya: acceso de lectura antes del miércoles.
• @Ingrid: 15 min el jueves para validar la definición."""),
    ("Semana 6 (15–19 feb)", """Hecho
• Demo de 4 min en Loom sobre la nueva definición: 11 visualizaciones, decisión tomada en el hilo.
• Análisis de abandono: el 60 % del trabajo; la caída está en el paso de integración.

Siguiente
• Viernes 26: análisis completo con 3 recomendaciones.

Bloqueos
• Ninguno.

Pido
• @Tomás: 3 clientes que hayan abandonado en la integración, para entrevistar, antes del miércoles."""),
]

CLAUDE_INSTRUCCIONES = """Eres mi editor de updates semanales en el trabajo. Escribes en español de España (o en inglés si te lo pido), con frases cortas, sin emojis y sin adornos.

CONTEXTO
- Soy [rol] en [empresa]. Mi manager es [nombre]. Mis prioridades de este trimestre: [1], [2], [3].
- Formato fijo: Hecho / Siguiente / Bloqueos / Pido. Máximo 150 palabras.

REGLAS
1. «Hecho» habla de resultados, no de actividad. Si sólo te doy actividad, pregúntame qué resultado tuvo.
2. Nunca inventes cifras, nombres ni logros. Si falta un dato, escribe [CORCHETES].
3. Cada «Pido» lleva persona, qué y antes de cuándo.
4. Si un bloqueo dura más de 5 días laborables, súbelo al principio.
5. Al final, dime en una línea qué punto debería ir también a mi impact log.
6. No incluyas datos de clientes, datos personales ni nada marcado como confidencial: si los veo en mis notas, avísame."""

MANUAL_SECCIONES = [
    ("Horario y huso", "Madrid, UTC+1. Trabajo de 9:00 a 17:30. Foco sin reuniones: 9:00–11:00."),
    ("Cómo prefiero que me escribas", "Slack, en hilo, con el contexto en el primer mensaje. Email para gente de fuera."),
    ("Lo urgente", "Mención + «urgente» en el primer mensaje. Respondo en menos de 1 hora en mi horario."),
    ("Cómo trabajo mejor", "Con la pregunta de negocio escrita antes del análisis."),
    ("Feedback", "Directo y en privado, mejor por escrito para poder pensarlo."),
    ("Lo que valoro", "Definiciones claras, decisiones por escrito, que me digan «no sé»."),
    ("Mis puntos ciegos", "Me cuesta pedir ayuda pronto; me pongo un límite de 2 horas atascado antes de preguntar."),
    ("Lo que aún no sé", "El modelo de precios y el ciclo de ventas de Fjord."),
    ("Algo sobre mí", "Corro los domingos y me encantan los mapas antiguos."),
]

# ── Estilos ───────────────────────────────────────────────
TEAL = "0E5F75"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=TEAL)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
WARNF = PatternFill("solid", fgColor="FFF4DC")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=TEAL)
NOTE = Font(italic=True, size=9, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col=2):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = CENTER
        c.border = BOX


def title(ws, text, sub):
    ws["B1"] = text
    ws["B1"].font = TITLE
    ws["B2"] = sub
    ws["B2"].font = NOTE


def widths(ws, d):
    for k, v in d.items():
        ws.column_dimensions[k].width = v


def build_xlsx():
    wb = Workbook()

    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Tus primeros 90 días en remoto · plan 30-60-90", "45 MIN CHALLENGE · PRO · ActiveXRemote")
    lines = [
        "CASO DE EJEMPLO INVENTADO: Sam Ortega, analista de producto en la empresa ficticia Fjord Analytics. Las personas del equipo también son inventadas. Cambia cada dato por los tuyos.",
        "",
        "CÓMO SE USA",
        "1. Plan: escribe tu fecha de inicio (C4) y tu huso (C5). Los hitos (fin de las semanas 4, 8 y 13) y el avance de cada fase se calculan solos. Cambia el Estado de cada objetivo.",
        "2. Stakeholders: influencia e interés de 1 a 5. La hoja calcula el cuadrante y qué hora es para cada persona cuando en tu ciudad son las 9:00.",
        "3. Updates: las 13 semanas con su viernes. Marca «Enviado» cada semana y apunta qué respuesta tuvo.",
        "4. Impact log: una fila por logro, con antes → después y evidencia. La columna «Línea para la evaluación» se escribe sola.",
        "5. Panel: el resumen para tu 1:1 mensual y para la revisión de los 90 días.",
        "",
        "COLORES",
        "Amarillo: lo rellenas tú · Gris: se calcula solo.",
        "",
        "EL RITMO",
        "Lunes: 3 prioridades en el canal · Cada día: estado al empezar y al terminar · Viernes: update (≤ 150 palabras, antes de las 15:00 de tu equipo) + 10 minutos de impact log · Una vez al mes: 30 minutos con tu manager para revisar el plan.",
    ]
    for i, l in enumerate(lines, start=4):
        c = ins.cell(row=i, column=2, value=l)
        c.alignment = WRAP
        if l.isupper() or l.startswith("CASO"):
            c.font = BOLD
    widths(ins, {"A": 3, "B": 130})

    # ── Plan ──────────────────────────────────────────────
    pl = wb.create_sheet("Plan")
    title(pl, "Plan 30-60-90", "Hitos: fin de la semana 4, 8 y 13 desde tu fecha de inicio.")
    pl["B4"] = "Fecha de inicio"
    pl["C4"] = INICIO
    pl["C4"].number_format = DATE
    pl["C4"].fill = INPUT
    pl["B5"] = "Tu huso (UTC, en invierno)"
    pl["C5"] = 1
    pl["C5"].fill = INPUT
    for c in ("B4", "B5"):
        pl[c].font = BOLD
    header(pl, 6, ["Fase", "Objetivo", "Hito", "Estado", "Notas", "Avance"])
    for i, (fase, obj, est) in enumerate(PLAN):
        r = 7 + i
        pl.cell(row=r, column=2, value=fase).fill = INPUT
        pl.cell(row=r, column=3, value=obj).fill = INPUT
        h = pl.cell(row=r, column=4, value=f'=IF(B{r}="Aprender",$C$4+7*4-3,IF(B{r}="Contribuir",$C$4+7*8-3,$C$4+7*13-3))')
        h.number_format = DATE
        h.fill = CALC
        pl.cell(row=r, column=5, value=est).fill = INPUT
        pl.cell(row=r, column=6).fill = INPUT
        a = pl.cell(row=r, column=7, value=f'=IF(E{r}="Hecho",1,IF(E{r}="En curso",0.5,0))')
        a.number_format = "0%"
        a.fill = CALC
        for col in range(2, 8):
            pl.cell(row=r, column=col).border = BOX
            pl.cell(row=r, column=col).alignment = WRAP
    dv = DataValidation(type="list", formula1='"Pendiente,En curso,Hecho"', allow_blank=False)
    pl.add_data_validation(dv)
    dv.add("E7:E15")
    dvf = DataValidation(type="list", formula1='"Aprender,Contribuir,Liderar"', allow_blank=False)
    pl.add_data_validation(dvf)
    dvf.add("B7:B15")
    pl.conditional_formatting.add("E7:E15", CellIsRule(operator="equal", formula=['"Hecho"'], fill=OKF))
    pl.conditional_formatting.add("E7:E15", CellIsRule(operator="equal", formula=['"En curso"'], fill=WARNF))
    pl.conditional_formatting.add("D7:D15", FormulaRule(formula=['AND($E7<>"Hecho",$D7<TODAY())'], fill=BADF))
    header(pl, 6, ["Fase", "Hito", "Avance", "Victoria rápida"], col=9)
    for i, fase in enumerate(["Aprender", "Contribuir", "Liderar"]):
        r = 7 + i
        pl.cell(row=r, column=9, value=fase).font = BOLD
        j = pl.cell(row=r, column=10, value=f"=$C$4+7*{SEMANAS[fase]}-3")
        j.number_format = DATE
        j.fill = CALC
        k = pl.cell(row=r, column=11, value=f"=AVERAGEIF($B$7:$B$15,I{r},$G$7:$G$15)")
        k.number_format = "0%"
        k.fill = CALC
        pl.cell(row=r, column=12, value=WINS[fase]).fill = INPUT
        for col in range(9, 13):
            pl.cell(row=r, column=col).border = BOX
    pl.conditional_formatting.add("K7:K9", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=1, color="0891B2"))
    pl["B17"] = "Respuesta literal de tu manager a «¿Qué tendría que haber conseguido el día 90 para que digas que ha sido un buen fichaje?»"
    pl["B17"].font = BOLD
    pl["B18"] = "«Que el equipo tenga una definición única de cuenta activada y que hayamos lanzado al menos un experimento en el onboarding.»"
    pl["B18"].fill = INPUT
    pl.merge_cells("B18:G18")
    pl["B19"] = "Ejemplo a mitad de camino (semana 7): Aprender al 100 %, Contribuir al 50 %."
    pl["B19"].font = NOTE
    widths(pl, {"A": 3, "B": 13, "C": 52, "D": 12, "E": 12, "F": 24, "G": 9, "H": 3, "I": 12, "J": 12, "K": 12, "L": 42})

    # ── Stakeholders ─────────────────────────────────────
    st = wb.create_sheet("Stakeholders")
    title(st, "Mapa de stakeholders", "Influencia: cuánto pesa su opinión en tu evaluación y tus proyectos. Interés: cuánto le afecta tu trabajo. De 1 a 5.")
    header(st, 4, ["Persona", "Rol", "Ciudad", "Influencia", "Interés", "Cuadrante", "Cadencia", "UTC", "Su hora cuando tú empiezas (9:00)", "Horas de solape (tu 9–17:30 con su 9–18)", "Conversación de escucha", "Notas"])
    for i, (n, rol, ciu, utc, inf, it, cad) in enumerate(STAKE):
        r = 5 + i
        for j, v in enumerate([n, rol, ciu, inf, it]):
            st.cell(row=r, column=2 + j, value=v).fill = INPUT
        st.cell(row=r, column=7, value=f'=IF(AND(E{r}>=4,F{r}>=4),"Gestionar de cerca",IF(E{r}>=4,"Mantener satisfecho",IF(F{r}>=4,"Mantener informado","Seguir de lejos")))').fill = CALC
        st.cell(row=r, column=8, value=cad).fill = INPUT
        st.cell(row=r, column=9, value=utc).fill = INPUT
        h = st.cell(row=r, column=10, value=f"=MOD(9-Plan!$C$5+I{r},24)/24")
        h.number_format = "hh:mm"
        h.fill = CALC
        st.cell(row=r, column=11, value=f"=MAX(0,MIN(17.5-Plan!$C$5,18-I{r})-MAX(9-Plan!$C$5,9-I{r}))").fill = CALC
        st.cell(row=r, column=12, value="Hecha" if i < 7 else "Agendada").fill = INPUT
        st.cell(row=r, column=13).fill = INPUT
        for col in range(2, 14):
            st.cell(row=r, column=col).border = BOX
            st.cell(row=r, column=col).alignment = WRAP
    st.conditional_formatting.add("G5:G20", CellIsRule(operator="equal", formula=['"Gestionar de cerca"'], fill=OKF))
    st.conditional_formatting.add("K5:K20", CellIsRule(operator="lessThan", formula=["4"], fill=BADF))
    st["B15"] = "Cadencias de referencia: Gestionar de cerca → semanal o quincenal · Mantener satisfecho → update mensual breve · Mantener informado → canal y update semanal · Seguir de lejos → nada fijo."
    st["B15"].font = NOTE
    widths(st, {"A": 3, "B": 16, "C": 28, "D": 12, "E": 10, "F": 9, "G": 20, "H": 26, "I": 6, "J": 16, "K": 18, "L": 14, "M": 24})

    # ── Updates ───────────────────────────────────────────
    up = wb.create_sheet("Updates")
    title(up, "Updates semanales", "Formato: Hecho / Siguiente / Bloqueos / Pido · ≤ 150 palabras · viernes antes de las 15:00 de tu equipo.")
    header(up, 4, ["Semana", "Viernes", "Enviado", "Palabras", "Respuestas / decisiones en el hilo", "Va al impact log"])
    notas = ["Plan enviado a Ingrid", "Priya dio acceso en el hilo", "Definición aprobada", "", "", "Demo: decisión en el hilo", "", "", "", "", "", "", ""]
    for n in range(1, 14):
        r = 4 + n
        up.cell(row=r, column=2, value=n)
        f = up.cell(row=r, column=3, value=f"=Plan!$C$4+7*B{r}-3")
        f.number_format = DATE
        f.fill = CALC
        up.cell(row=r, column=4, value="Sí" if n <= 12 else "No").fill = INPUT
        up.cell(row=r, column=5, value=[118, 142, 131, 126, 109, 137, 121, 128, 133, 119, 140, 125, None][n - 1]).fill = INPUT
        up.cell(row=r, column=6, value=notas[n - 1]).fill = INPUT
        up.cell(row=r, column=7, value="Sí" if notas[n - 1] else "").fill = INPUT
        for col in range(2, 8):
            up.cell(row=r, column=col).border = BOX
    dvu = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    up.add_data_validation(dvu)
    dvu.add("D5:D17")
    up.conditional_formatting.add("E5:E17", CellIsRule(operator="greaterThan", formula=["150"], fill=BADF))
    up.conditional_formatting.add("D5:D17", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    up["B19"] = "Enviados"
    up["C19"] = '=COUNTIF(D5:D17,"Sí")&" de 13"'
    up["C19"].fill = CALC
    widths(up, {"A": 3, "B": 9, "C": 12, "D": 10, "E": 10, "F": 44, "G": 16})

    # ── Impact log ────────────────────────────────────────
    il = wb.create_sheet("Impact log")
    title(il, "Impact log", "Una fila por logro. Resultado con antes → después y una evidencia. 10 minutos cada viernes, después del update.")
    header(il, 4, ["Fecha", "Qué hice", "Resultado (antes → después)", "Quién se benefició", "Evidencia", "Competencia", "¿Lo sabe tu manager?", "Línea para la evaluación"])
    for i, row in enumerate(IMPACT):
        r = 5 + i
        for j, v in enumerate(row):
            c = il.cell(row=r, column=2 + j, value=v)
            c.fill = INPUT
            c.border = BOX
            c.alignment = WRAP
        il.cell(row=r, column=2).number_format = DATE
        ln = il.cell(row=r, column=9, value=f'=IF(C{r}="","",C{r}&" → "&D{r}&" ("&E{r}&")")')
        ln.fill = CALC
        ln.alignment = WRAP
        ln.border = BOX
    for r in range(5 + len(IMPACT), 31):
        for col in range(2, 9):
            il.cell(row=r, column=col).fill = INPUT
            il.cell(row=r, column=col).border = BOX
        il.cell(row=r, column=9, value=f'=IF(C{r}="","",C{r}&" → "&D{r}&" ("&E{r}&")")').fill = CALC
    dvc = DataValidation(type="list", formula1='"' + ",".join(COMPETENCIAS) + '"', allow_blank=True)
    il.add_data_validation(dvc)
    dvc.add("G5:G30")
    dvs = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    il.add_data_validation(dvs)
    dvs.add("H5:H30")
    il.conditional_formatting.add("H5:H30", CellIsRule(operator="equal", formula=['"No"'], fill=BADF))
    widths(il, {"A": 3, "B": 12, "C": 36, "D": 38, "E": 22, "F": 28, "G": 14, "H": 12, "I": 70})
    il.freeze_panes = "C5"

    # ── Panel ─────────────────────────────────────────────
    pa = wb.create_sheet("Panel")
    title(pa, "Panel · para tu 1:1 mensual y la revisión de 90 días", "Todo se calcula solo.")
    pa["B4"] = "Avance del plan"
    pa["B4"].font = BOLD
    for i, fase in enumerate(["Aprender", "Contribuir", "Liderar"]):
        pa.cell(row=5 + i, column=2, value=fase)
        c = pa.cell(row=5 + i, column=3, value=f"=Plan!K{7 + i}")
        c.number_format = "0%"
        c.fill = CALC
    pa["B9"] = "Updates enviados"
    pa["C9"] = '=COUNTIF(Updates!D5:D17,"Sí")'
    pa["C9"].fill = CALC
    pa["B10"] = "Palabras de media"
    pa["C10"] = "=ROUND(AVERAGE(Updates!E5:E17),0)"
    pa["C10"].fill = CALC
    pa["B11"] = "Conversaciones de escucha hechas"
    pa["C11"] = '=COUNTIF(Stakeholders!L5:L20,"Hecha")'
    pa["C11"].fill = CALC
    pa["B13"] = "Logros por competencia"
    pa["B13"].font = BOLD
    for i, comp in enumerate(COMPETENCIAS):
        r = 14 + i
        pa.cell(row=r, column=2, value=comp)
        pa.cell(row=r, column=3, value=f"=COUNTIF('Impact log'!$G$5:$G$30,B{r})").fill = CALC
    pa["B20"] = "Logros que tu manager aún no conoce"
    pa["C20"] = "=COUNTIF('Impact log'!H5:H30,\"No\")"
    pa["C20"].fill = CALC
    pa.conditional_formatting.add("C20", CellIsRule(operator="greaterThan", formula=["0"], fill=BADF))
    pa["B21"] = "Llévalos a tu próximo 1:1."
    pa["B21"].font = NOTE
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Logros por competencia"
    ch.add_data(Reference(pa, min_col=3, min_row=14, max_row=18), titles_from_data=False)
    ch.set_categories(Reference(pa, min_col=2, min_row=14, max_row=18))
    ch.legend = None
    ch.height = 7
    ch.width = 14
    pa.add_chart(ch, "E4")
    widths(pa, {"A": 3, "B": 36, "C": 12})

    path = OUT / "plan-30-60-90-remoto.xlsx"
    wb.save(path)
    return path


def build_csvs():
    p1 = OUT / "impact-log-notion.csv"
    with p1.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Qué hice", "Fecha", "Resultado", "Quién se benefició", "Evidencia", "Competencia", "Lo sabe tu manager"])
        for fecha, que, res, quien, ev, comp, sabe in IMPACT:
            w.writerow([que, fecha.strftime("%d/%m/%Y"), res, quien, ev, comp, sabe])
    p2 = OUT / "stakeholders-notion.csv"
    with p2.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Persona", "Rol", "Ciudad", "UTC", "Influencia", "Interés", "Cuadrante", "Cadencia"])
        for n, rol, ciu, utc, inf, it, cad in STAKE:
            w.writerow([n, rol, ciu, str(utc).replace(".", ","), inf, it, cuadrante(inf, it), cad])
    return p1, p2


def build_notion_md():
    plan = "\n\n".join(
        f"### {fase} · hasta el fin de la semana {SEMANAS[fase]}\n" + "\n".join(f"- [ ] {o}" for fa, o, _ in PLAN if fa == fase) + f"\n- Victoria rápida: {WINS[fase]}"
        for fase in ["Aprender", "Contribuir", "Liderar"]
    )
    md = f"""# Mis primeros 90 días

> Plantilla del 45 MIN CHALLENGE «Tus primeros 90 días en remoto» (ActiveXRemote). Caso de ejemplo inventado: Sam Ortega, Fjord Analytics. Sustituye lo que está entre [corchetes].

**Inicio:** [11/01/2027] · **Manager:** [nombre] · **Huso:** [Madrid, UTC+1] · **Hitos:** fin de las semanas 4, 8 y 13

---

## 1. Primer 1:1 y conversaciones de escucha

### Primer 1:1 con tu manager (30 min)
1. ¿Qué tendría que haber conseguido el día 90 para que digas que ha sido un buen fichaje?
2. ¿Cuáles son las 3 prioridades del equipo este trimestre, en orden?
3. ¿Qué decisiones puedo tomar sin preguntarte y cuáles no?
4. ¿Cómo prefieres que te cuente avances: update escrito, 1:1, canal?
5. ¿Qué ha salido mal antes con personas nuevas en este puesto?

**Respuestas literales:**
- 1.
- 2.
- 3.

### Conversaciones de escucha (20 min, en las 2 primeras semanas)
1. ¿Qué tendría que conseguir en 90 días para que te ayude de verdad?
2. ¿Qué es lo que nadie me va a contar y debería saber?
3. ¿Con quién más debería hablar?

| Persona | Fecha | Lo que más le preocupa | Me recomienda hablar con |
|---|---|---|---|
| | | | |

## 2. Plan 30-60-90

{plan}

## 3. Stakeholders

Importa **stakeholders-notion.csv** aquí (/ › Importar › CSV). Cambia «Influencia» e «Interés» a Número y «Cuadrante» a Selección.

## 4. Manual de mí

Crea una subpágina «Manual de mí» con la plantilla de **manual-de-mi.docx** y publícala (Compartir › Publicar) para enlazarla en Slack.

## 5. Updates e impact log

### Updates
Crea una base de datos «Updates» con las propiedades Semana (número), Viernes (fecha), Enviado (casilla).
Plantilla de la base de datos: «Update semanal», con este contenido, y en el menú de la plantilla › **Repetir** › cada semana › viernes:

```
{UPDATE_FORMAT}
```

### Impact log
Importa **impact-log-notion.csv** (/ › Importar › CSV). Después:
- «Fecha» → tipo Fecha. «Competencia» → Selección (Impacto, Ejecución, Colaboración, Comunicación, Liderazgo). «Lo sabe tu manager» → Casilla o Selección.
- Añade la propiedad **Fórmula** «Línea para la evaluación»:

```
prop("Qué hice") + " → " + prop("Resultado") + " (" + prop("Quién se benefició") + ")"
```

- Vista «Para la evaluación»: tabla agrupada por Competencia y ordenada por Fecha.

## Ritmo
- Lunes: 3 prioridades en el canal del equipo.
- Cada día: estado de Slack al empezar y al terminar.
- Viernes: update (≤ 150 palabras, antes de las 15:00 de tu equipo) + 10 minutos de impact log.
- Una vez al mes: 30 minutos con tu manager para revisar este plan.
"""
    path = OUT / "plantilla-notion-primeros-90-dias.md"
    path.write_text(md, encoding="utf-8")
    return path


def build_updates_md():
    ejemplos = "\n\n".join(f"### {k}\n```\n{v}\n```" for k, v in UPDATES_EJEMPLO)
    md = f"""# Updates asíncronos, normas y prompts · Tus primeros 90 días en remoto

45 MIN CHALLENGE · PRO · ActiveXRemote. Caso de ejemplo inventado: Sam Ortega, analista de producto en la empresa ficticia Fjord Analytics.

## 1. El formato

```
{UPDATE_FORMAT}
```

Reglas:
- **Hecho = resultados, no actividad.** «He tenido 7 reuniones» no dice nada; «7 de 10 conversaciones; los 3 dolores que más se repiten están en Notion» sí.
- **Cada «Pido» con persona, qué y antes de cuándo.** Así se resuelve en el hilo, sin reunión.
- **Bloqueos con fecha de inicio.** Si dura más de 5 días laborables, súbelo al principio.
- **≤ 150 palabras.** El viernes antes de las 15:00 de tu equipo, en el canal (no por privado).

## 2. Tres ejemplos (caso inventado)

{ejemplos}

## 3. Normas de Slack (o Teams, o Google Chat)

1. **Un tema, un hilo.** El primer mensaje lleva todo el contexto. Nada de «Hola» + «¿tienes un momento?» por separado.
2. **Programa para el horario de quien lo lee.** Flecha junto a Enviar › Programar mensaje. Un mensaje a Bangalore a las 18:00 de Madrid le llega a las 22:30: prográmalo para las 9:00 de Madrid (13:30 allí).
3. **El update, en el canal.** Que lo vea quien tiene que verlo.
4. **Estado con borrado automático.** Tu foto › Actualizar tu estado › «Foco hasta las 11:00» › Borrar después de › hoy a las 11:00.
5. **Horario de notificaciones = tu jornada.** Preferencias › Notificaciones › Horario de notificaciones.
6. **Lo urgente se marca.** Mención + «urgente» en el primer mensaje, y sólo si lo es.

## 4. Guion de una demo en Loom (≤ 5 minutos)

| Tramo | Duración | Qué dices |
|---|---|---|
| Resultado | 15 s | «Os propongo una única definición de cuenta activada.» |
| Contexto | 30 s | Por qué importa y qué pasaba antes. |
| Demo | 2–3 min | Enseña sólo lo necesario para decidir. |
| Decide / pido | 30 s | «Ingrid y Tomás: ¿os vale? Respuesta en el hilo antes del martes.» |

- Graba en Pantalla y cámara. Recorta el principio. Título con la decisión y la duración: «Demo: definición de cuenta activada · 4 min».
- **Escribe 3 líneas encima del enlace** con qué se ve, qué se decide y qué pides: mucha gente no le dará al play.
- El plan gratuito de Loom (Starter) graba hasta 5 minutos por vídeo y 25 vídeos por persona.

## 5. Política de IA: comprobación antes de usarla

- [ ] He leído la política de IA de mi empresa.
- [ ] Uso la herramienta y la cuenta que aprueba (si es una cuenta de empresa, mejor).
- [ ] No pego datos de clientes, datos personales ni documentos marcados como confidenciales.
- [ ] Reviso cada cifra y cada nombre antes de enviar.
- [ ] Si la política lo pide, indico que el texto se redactó con ayuda de IA.

## 6. Instrucciones del proyecto de Claude (o de tu asistente aprobado)

```
{CLAUDE_INSTRUCCIONES}
```

## 7. Prompts

### 7.1 Update semanal
```
Aquí van mis notas sueltas de la semana [n]. Conviértelas en mi update con el formato del proyecto:

[pega tus notas: tareas, reuniones, mensajes, lo que te frenó]

Después, dame una versión de 2 líneas para el canal del equipo.
```

### 7.2 Preparar el 1:1 con tu manager
```
Mañana tengo 1:1 con [manager]. Te pego mis 4 últimos updates y mi plan 30-60-90. Prepárame: 3 cosas que quiero contar (resultados), 2 decisiones que necesito, 1 pregunta sobre prioridades y 1 cosa que debería pedir como feedback. Máximo 120 palabras.
```

### 7.3 Revisión de los 90 días
```
Te pego mi impact log (filas con fecha, qué hice, resultado, quién se benefició y competencia) y mi plan 30-60-90. Escribe mi autoevaluación de 90 días en 5 apartados (uno por competencia), con 2–3 logros cada uno, citando el resultado antes → después. Sin inventar nada que no esté en el log. Termina con 3 objetivos para los próximos 90 días.
```

### 7.4 Traducir el update al inglés
```
Traduce este update al inglés profesional, natural para un equipo internacional, sin cambiar cifras, nombres ni fechas. Mantén el formato Done / Next / Blockers / Asks.

[pega el update]
```

### 7.5 Manual de mí en 10 minutos
```
Hazme 10 preguntas, de una en una, para escribir mi «manual de mí» (horario y huso, foco, canales, urgente, feedback, lo que valoro, puntos ciegos, lo que aún no sé, algo sobre mí). Al final, júntalo en una página de menos de 200 palabras con mis palabras.
```
"""
    path = OUT / "updates-asincronos-y-prompts.md"
    path.write_text(md, encoding="utf-8")
    return path


def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def build_docx():
    doc = Document()
    stl = doc.styles["Normal"]
    stl.font.name = "Calibri"
    stl.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)

    doc.add_heading("Manual de mí", 0)
    doc.add_paragraph("Una página para que tu equipo sepa cómo trabajar contigo sin tener que adivinarlo. 45 MIN CHALLENGE · PRO · ActiveXRemote.")

    def two_col(rows, fill_left="E0F2FE"):
        t = doc.add_table(rows=0, cols=2)
        t.style = "Table Grid"
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        for k, v in rows:
            cells = t.add_row().cells
            cells[0].text = ""
            r = cells[0].paragraphs[0].add_run(k)
            r.bold = True
            r.font.size = Pt(10)
            shade(cells[0], fill_left)
            cells[1].text = ""
            r2 = cells[1].paragraphs[0].add_run(v)
            r2.font.size = Pt(10)
            cells[0].width = Cm(5)
            cells[1].width = Cm(11.5)
        doc.add_paragraph()

    doc.add_heading("Plantilla · [tu nombre] · [rol]", 1)
    two_col([(k, "[…]") for k, _ in MANUAL_SECCIONES])

    doc.add_heading("Ejemplo (caso inventado) · Sam Ortega · Analista de producto", 1)
    two_col(MANUAL_SECCIONES, fill_left="FFF4DC")

    doc.add_heading("10 preguntas para escribir el tuyo en 10 minutos", 1)
    for q in [
        "¿En qué ciudad y huso trabajas, y cuál es tu horario real?",
        "¿Qué franja proteges para trabajo de foco?",
        "¿Por qué canal quieres que te escriban según el tipo de mensaje?",
        "¿Qué es urgente para ti y cómo te lo deben marcar?",
        "¿En cuánto tiempo respondes, en tu horario?",
        "¿Cómo trabajas mejor: qué necesitas antes de empezar algo?",
        "¿Cómo te gusta recibir feedback? ¿Y darlo?",
        "¿Qué tres cosas valoras en un equipo?",
        "¿Qué punto ciego tienes y qué haces para compensarlo?",
        "¿Qué no sabes todavía y te gustaría que te explicaran?",
    ]:
        doc.add_paragraph(q, style="List Number")

    doc.add_heading("Dónde publicarlo", 1)
    for x in [
        "En Notion: Compartir › Publicar, y copia el enlace.",
        "En el canal del equipo: un mensaje con el enlace y fíjalo (Más acciones › Fijar en el canal).",
        "En tu perfil de Slack, si tu espacio tiene un campo de enlace o de «Sobre mí».",
        "Revísalo en tu 1:1 del día 30: ¿lo que escribiste se cumple?",
    ]:
        doc.add_paragraph(x, style="List Bullet")

    path = OUT / "manual-de-mi.docx"
    doc.save(path)
    return path


if __name__ == "__main__":
    outs = [build_xlsx(), build_notion_md(), *build_csvs(), build_docx(), build_updates_md()]
    for p in outs:
        print(f"✓ {p.relative_to(ROOT)}  ({p.stat().st_size // 1024} KB)")
