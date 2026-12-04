#!/usr/bin/env python3
"""
Genera los descargables del challenge «Lee 30 ofertas con IA y descubre las 5
skills que te faltan (y cómo certificarlas gratis)» en
private/challenges/skill-gap-ofertas/.

    python3 scripts/challenges/skill-gap-ofertas/build.py

Caso de EJEMPLO, inventado: Dani Ortega, seis años en marketing de CRM en un
e-commerce de Valencia, que apunta a puestos de «Lifecycle Marketing Manager»
en remoto para Europa. Las 30 ofertas y sus empresas también son inventadas;
cualquier parecido es casual. Los datos coinciden con el vídeo
(components/challenges/videos/skill-gap-ofertas.tsx).

Archivos:
  1. analisis-skill-gap.xlsx        Matriz de 30 ofertas, frecuencias, nivel, gap con pesos, top 5, plan y certificaciones.
  2. prompts-skill-gap.md           5 prompts: extraer, autoevaluar, plan, CV/LinkedIn y recalibrar.
  3. plantilla-30-ofertas.docx      Dónde y cómo recoger las 30 ofertas, con separadores y búsquedas.
  4. plan-30-dias.docx              El plan de 30 días del ejemplo, las pruebas de trabajo y cómo enseñarlas.
  5. certificaciones-gratis.csv     Catálogo de credenciales gratuitas por skill, con enlace y qué es gratis.
  6. plan-30-dias.ics               Las 30 sesiones en tu calendario (Google Calendar › Importar).
"""

from __future__ import annotations

import csv
import datetime as dt
import random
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
OUT = ROOT / "private" / "challenges" / "skill-gap-ofertas"
OUT.mkdir(parents=True, exist_ok=True)

START = dt.date(2026, 12, 7)  # lunes: día 1 del plan del ejemplo

# ── Las 14 skills del ejemplo y cuántas ofertas las exigen (M) o valoran (N) ──
# (clave corta, nombre en la hoja, M, N, nivel que piden 1–3, nivel de Dani 0–3, evidencia)
SKILLS = [
    ("ingles", "Inglés profesional (C1)", 28, 2, 3, 2, "B2 sin certificar; reuniones con proveedores en inglés"),
    ("ga4", "GA4 / analítica web", 24, 4, 3, 1, "Miro informes que monta otra persona"),
    ("email", "Email y automatización (HubSpot, Braze, Klaviyo)", 21, 5, 3, 2, "Flujos de bienvenida y carrito en Klaviyo"),
    ("ab", "Experimentación / A/B testing", 16, 8, 2, 0, "Nunca he diseñado un test con hipótesis y muestra"),
    ("sql", "SQL", 13, 9, 2, 0, "No he escrito una consulta"),
    ("crm", "CRM (HubSpot / Salesforce)", 12, 7, 2, 2, "Segmentos y propiedades en HubSpot"),
    ("copy", "Copywriting en inglés", 11, 4, 2, 2, "Newsletters en inglés para el mercado UK"),
    ("meta", "Paid social (Meta Ads)", 9, 8, 2, 2, "Campañas de retargeting con agencia"),
    ("looker", "Dashboards (Looker Studio)", 8, 10, 2, 0, "Uso los de otros; no he creado ninguno"),
    ("seo", "SEO", 6, 9, 2, 2, "Fichas de producto y blog"),
    ("amplitude", "Analítica de producto (Amplitude / Mixpanel)", 4, 9, 1, 0, "Sin experiencia"),
    ("nocode", "Automatización no-code (Zapier / Make)", 2, 10, 1, 1, "Un Zap de formularios a la hoja"),
    ("python", "Python", 1, 5, 1, 0, "Sin experiencia"),
    ("figma", "Figma", 0, 6, 1, 1, "Retoco plantillas de email"),
]
N_ADS = 30

COMPANIES = [
    ("Quillo", "Lifecycle Marketing Manager"), ("Fernlight", "CRM & Lifecycle Manager"), ("Braidwave", "Lifecycle Marketing Lead"),
    ("Tilio Health", "Retention Marketing Manager"), ("Vantly", "Lifecycle Marketing Manager"), ("Orbitline", "Email & Lifecycle Specialist"),
    ("Kestrel Pay", "Lifecycle Marketing Manager"), ("Lumacart", "CRM Marketing Manager"), ("Fieldnote", "Growth Marketing Manager (Lifecycle)"),
    ("Pondra", "Lifecycle Marketing Manager"), ("Glimra", "Retention & CRM Lead"), ("Saltbox Apps", "Lifecycle Marketing Manager"),
    ("Mirabel Learning", "Lifecycle Marketing Manager"), ("Nordvik Travel", "CRM Manager"), ("Trevo", "Lifecycle Marketer"),
    ("Hallon", "Lifecycle & Retention Manager"), ("Corvid Data", "Lifecycle Marketing Manager"), ("Pebbleway", "Email Marketing Manager"),
    ("Asterly", "Lifecycle Marketing Manager"), ("Brume", "Senior Lifecycle Marketer"), ("Kinfolk Games", "Player Lifecycle Manager"),
    ("Ondara", "Lifecycle Marketing Manager"), ("Yarrow Finance", "CRM & Lifecycle Manager"), ("Lantern Labs", "Lifecycle Marketing Manager"),
    ("Moss & Co", "Retention Marketing Lead"), ("Petrel", "Lifecycle Marketing Manager"), ("Zinnia Shop", "CRM Marketing Specialist"),
    ("Arvo", "Lifecycle Marketing Manager"), ("Calder Health", "Lifecycle Marketing Manager"), ("Wrenly", "Growth & Lifecycle Manager"),
]


def build_matrix():
    """Reparte M y N entre las 30 ofertas con las cifras exactas de SKILLS (semilla fija)."""
    rnd = random.Random(23)
    m = [["" for _ in SKILLS] for _ in range(N_ADS)]
    for j, s in enumerate(SKILLS):
        idx = list(range(N_ADS))
        rnd.shuffle(idx)
        for i in idx[: s[2]]:
            m[i][j] = "M"
        for i in idx[s[2] : s[2] + s[3]]:
            m[i][j] = "N"
    return m


MATRIX = build_matrix()


def importance(s):
    return round((2 * s[2] + s[3]) / (2 * N_ADS) * 100, 1)


def gap_score(s):
    return importance(s) * max(0, s[4] - s[5]) / 3


RANKED = sorted(SKILLS, key=lambda s: -gap_score(s))
TOP5 = RANKED[:5]

# ── Credenciales gratuitas (comprobadas el 2026-12-04; cambian: revísalas) ──
CERTS = [
    # skill, proveedor, credencial, qué es gratis, enlace
    ("GA4 / analítica web", "Google Skillshop", "Certificación de Google Analytics", "Formación y examen gratis; certificado con validez de 1 año", "https://skillshop.withgoogle.com/"),
    ("GA4 / analítica web", "Google Analytics", "Cuenta de demostración (Google Merchandise Store)", "Acceso gratis a datos reales para practicar", "https://support.google.com/analytics/answer/6367342"),
    ("SQL", "Kaggle Learn", "Intro to SQL (certificado de finalización)", "Curso y certificado PDF gratis (sin ID de credencial); practicas con BigQuery", "https://www.kaggle.com/learn/intro-to-sql"),
    ("SQL", "Kaggle Learn", "Advanced SQL", "Curso y certificado gratis", "https://www.kaggle.com/learn/advanced-sql"),
    ("SQL", "freeCodeCamp", "Relational Databases", "Curso y certificación gratis", "https://www.freecodecamp.org/learn"),
    ("Dashboards (Looker Studio)", "Google Cloud Skills Boost", "Looker Studio Pro Essentials (insignia de finalización)", "Sin coste, según la ficha del curso", "https://www.cloudskillsboost.google/course_templates/1185"),
    ("Inglés profesional (C1)", "EF SET", "EF SET 50 (lectura y comprensión oral, CEFR)", "Examen y certificado gratis; botón para añadirlo a LinkedIn", "https://www.efset.org/ef-set-50/"),
    ("Inglés profesional (C1)", "EF SET", "EF SET de 4 destrezas (90 min)", "Examen y certificado gratis", "https://www.efset.org/4-skill/"),
    ("Email y automatización", "HubSpot Academy", "Inbound Marketing / Digital Marketing / Marketing Hub Software", "Cursos y certificados gratis", "https://academy.hubspot.com/certification-overview"),
    ("CRM (HubSpot / Salesforce)", "Salesforce Trailhead", "Insignias y superinsignias", "Insignias gratis (las certificaciones oficiales son de pago)", "https://trailhead.salesforce.com/"),
    ("Paid social (Meta Ads)", "Meta Blueprint", "Cursos de Meta Blueprint", "Cursos gratis; los exámenes de certificación son de pago", "https://www.facebook.com/business/learn"),
    ("Experimentación / A/B testing", "Coursera", "Curso de A/B testing o estadística con ayuda económica", "Vista previa gratis del primer módulo (desde 2025 sustituye a la auditoría); la ayuda económica se pide por curso y puede tardar unas dos semanas", "https://www.coursera.org/search?query=a%2Fb%20testing"),
    ("SEO", "Semrush Academy", "Cursos de SEO con certificado", "Cursos y certificados gratis con cuenta de Semrush; anuncia cambio de plataforma el 16/12: comprueba el enlace", "https://www.semrush.com/academy/"),
    ("Python", "Kaggle Learn", "Python (certificado de finalización)", "Curso y certificado gratis", "https://www.kaggle.com/learn/python"),
]

# ── El plan de 30 días del ejemplo (45 min al día) ──
PLAN = []
def _w(skill, tasks):
    for t in tasks:
        PLAN.append((skill, t))

_w("GA4 / analítica web", [
    "Skillshop: crea tu perfil y empieza la ruta de Google Analytics. Y pide ya la ayuda económica del curso de Coursera del día 22.",
    "Añade la cuenta de demostración de GA4 (Google Merchandise Store) y recorre Informes › Adquisición.",
    "Skillshop: módulos de eventos y conversiones. En la demo, localiza 3 eventos clave.",
    "Demo de GA4: crea una exploración de embudo (vista › compra) y anota la mayor caída.",
    "Skillshop: módulos de audiencias y atribución. Simulacro de preguntas.",
    "Prueba de trabajo: informe de 1 página «3 hallazgos en la tienda demo y qué haría en CRM».",
    "Examen de la certificación de Google Analytics. Guarda el enlace del certificado.",
])
_w("SQL", [
    "Kaggle Learn · Intro to SQL: lección 1 (BigQuery y datasets públicos).",
    "Intro to SQL: SELECT, FROM, WHERE. Haz los ejercicios del cuaderno.",
    "Intro to SQL: GROUP BY, HAVING y COUNT.",
    "Intro to SQL: ORDER BY y fechas. Termina el curso y descarga el certificado.",
    "Practica con bigquery-public-data.ga4_obfuscated_sample_ecommerce: usuarios por país.",
    "Prueba de trabajo: 5 consultas de retención (compradores que repiten) con comentarios.",
    "Sube las consultas a un GitHub Gist o a un Google Doc público y enlázalo.",
])
_w("Dashboards (Looker Studio)", [
    "Cloud Skills Boost: inscríbete en Looker Studio Pro Essentials y haz el primer módulo.",
    "Looker Studio: conecta la propiedad de demostración de GA4 como fuente de datos.",
    "Crea la página 1 del panel: sesiones, usuarios y conversiones por canal.",
    "Página 2: cohortes de compradores y filtro por país.",
    "Termina los módulos del curso y guarda la insignia.",
    "Prueba de trabajo: panel «Lifecycle de la tienda demo» compartido con enlace de solo lectura.",
    "Graba un Loom de 2 minutos explicando el panel (opcional, muy útil en candidaturas).",
])
_w("Experimentación / A/B testing", [
    "Coursera: elige un curso de A/B testing; mira gratis el primer módulo. (La ayuda económica la pediste el día 1: tarda.)",
    "Curso: hipótesis, métrica principal y métricas de control.",
    "Curso: tamaño de muestra y potencia. Calcúlalo en la pestaña Gap › calculadora.",
    "Prueba de trabajo: brief de un test de email (asunto A vs B) con hipótesis, muestra y criterio de parada.",
    "Analiza un resultado simulado: diferencia, intervalo y decisión. Escríbelo en 5 líneas.",
    "Inglés: EF SET 50 (50 minutos). Descarga el certificado y añádelo a LinkedIn.",
    "Actualiza CV y LinkedIn con las 4 credenciales y las 4 pruebas de trabajo.",
])
_w("Revisión", [
    "Recoge 10 ofertas nuevas, pásalas por el prompt 1 y compara la matriz con la de hace 30 días.",
    "Recalcula tu nivel en la hoja (pestaña Mi nivel) y elige el siguiente bloque de 30 días.",
])
assert len(PLAN) == 30, len(PLAN)

# ── Estilos ──
INK = "161326"
BRAND = "4A3BD6"
INPUT = PatternFill("solid", fgColor="FFF4DC")
CALC = PatternFill("solid", fgColor="F3F2F8")
HEAD = PatternFill("solid", fgColor=BRAND)
TOPF = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BRAND)
MUTE = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)


def head_row(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        x = ws.cell(row=row, column=c, value=lab)
        x.fill = HEAD
        x.font = WHITE_B
        x.alignment = CENTER
        x.border = BOX


def build_xlsx():
    wb = Workbook()
    nsk = len(SKILLS)
    first_skill_col = 4  # D
    last_col_letter = chr(ord("A") + first_skill_col - 1 + nsk - 1)  # Q
    last_row = 4 + N_ADS  # 34

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 28
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Análisis de skill gap · 30 ofertas"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado (Dani Ortega, Lifecycle Marketing Manager en remoto). Sustituye los datos por los tuyos."
    ws["B3"].font = MUTE
    rows = [
        ("1 · Ofertas", f"Pega en A4 la matriz que te devuelve el prompt 1 (cabecera + 30 filas, separadas por tabulador). M = la oferta lo exige; N = lo valora; vacío = no lo menciona. Columnas D–{last_col_letter}: tus 14 skills."),
        ("2 · Frecuencia", "Se calcula sola: cuántas ofertas exigen y valoran cada skill e Importancia (0–100) = (2 × M + N) / (2 × nº de ofertas) × 100. Una skill exigida pesa el doble que una valorada."),
        ("3 · Mi nivel", "Rellena lo amarillo: el nivel que piden (1–3, del prompt 1) y el tuyo (0–3) con la rúbrica y una evidencia. Sin evidencia, baja un punto."),
        ("4 · Gap", "Brecha = nivel pedido − tu nivel (mínimo 0). Puntuación de gap = Importancia × Brecha / 3 (0–100). El top 5 sale ordenado solo; abajo, una calculadora de tamaño de muestra para practicar A/B testing."),
        ("5 · Plan 30 días", "Pon la fecha de inicio (C3). Cada día tiene una tarea de 45 minutos; marca «Sí» al hacerla y mira el progreso."),
        ("6 · Certificaciones", "Credenciales gratuitas por skill, con su enlace. Comprobadas el 4 de diciembre de 2026: las condiciones cambian, revísalas antes de empezar."),
        ("", ""),
        ("Rúbrica de nivel", "0 = no la he usado · 1 = curso o tutorial · 2 = la he usado en un trabajo o proyecto real con resultado · 3 = la domino y tengo una prueba pública (caso, panel, certificado + proyecto)."),
        ("Colores", "Amarillo: lo rellenas tú. Gris: fórmula, no la toques. Verde: tu top 5."),
        ("Importante", "Las ofertas y las empresas de este archivo son inventadas. Haz el análisis con 30 ofertas reales del puesto exacto al que apuntas, publicadas en los últimos 30 días."),
    ]
    for i, (k, v) in enumerate(rows, start=5):
        ws.cell(row=i, column=2, value=k).font = BOLD
        c = ws.cell(row=i, column=3, value=v)
        c.alignment = WRAP
        ws.row_dimensions[i].height = 34 if len(v) > 100 else 18
    ws["B13"].fill = INPUT

    # ── 2. Ofertas ──
    of = wb.create_sheet("Ofertas")
    of["A1"] = "Matriz de requisitos · pega aquí la salida del prompt 1 (A4)"
    of["A1"].font = TITLE
    of["A2"] = "M = exige (must-have) · N = valora (nice-to-have) · vacío = no lo menciona. Ofertas y empresas inventadas."
    of["A2"].font = MUTE
    head_row(of, 4, ["#", "Empresa", "Puesto"] + [s[1] for s in SKILLS])
    of.row_dimensions[4].height = 64
    of.column_dimensions["A"].width = 5
    of.column_dimensions["B"].width = 18
    of.column_dimensions["C"].width = 34
    for j in range(nsk):
        of.column_dimensions[chr(ord("D") + j)].width = 11
    dv = DataValidation(type="list", formula1='"M,N"', allow_blank=True)
    of.add_data_validation(dv)
    for i in range(N_ADS):
        r = 5 + i
        of.cell(row=r, column=1, value=i + 1)
        of.cell(row=r, column=2, value=COMPANIES[i][0])
        of.cell(row=r, column=3, value=COMPANIES[i][1])
        for j in range(nsk):
            c = of.cell(row=r, column=first_skill_col + j, value=MATRIX[i][j] or None)
            c.alignment = CENTER
            c.fill = INPUT
            c.border = BOX
        dv.add(f"D{r}:{last_col_letter}{r}")
    rng = f"D5:{last_col_letter}{last_row}"
    of.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"M"'], fill=PatternFill("solid", fgColor="C9C3FF"), font=Font(bold=True, color=BRAND)))
    of.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"N"'], fill=PatternFill("solid", fgColor="FFE3B3")))
    of.freeze_panes = "D5"

    # ── 3. Frecuencia ──
    fr = wb.create_sheet("Frecuencia")
    fr["B2"] = "Frecuencia de cada skill en las ofertas"
    fr["B2"].font = TITLE
    fr["B3"] = "Nº de ofertas analizadas:"
    fr["D3"] = f"=COUNTA(Ofertas!B5:B{last_row})"
    fr["D3"].fill = CALC
    fr["D3"].font = BOLD
    head_row(fr, 4, ["Skill", "Exigen (M)", "Valoran (N)", "% que la exige", "Importancia (0–100)"], col0=2)
    for c, w in zip("ABCDEF", [3, 46, 12, 12, 14, 18]):
        fr.column_dimensions[c].width = w
    for j in range(nsk):
        r = 5 + j
        k = j + 1
        fr.cell(row=r, column=2, value=f"=INDEX(Ofertas!$D$4:${last_col_letter}$4,{k})")
        fr.cell(row=r, column=3, value=f'=COUNTIF(INDEX(Ofertas!$D$5:${last_col_letter}${last_row},0,{k}),"M")')
        fr.cell(row=r, column=4, value=f'=COUNTIF(INDEX(Ofertas!$D$5:${last_col_letter}${last_row},0,{k}),"N")')
        fr.cell(row=r, column=5, value=f"=IF($D$3=0,0,C{r}/$D$3)").number_format = "0%"
        fr.cell(row=r, column=6, value=f"=IF($D$3=0,0,ROUND((2*C{r}+D{r})/(2*$D$3)*100,1))")
        for cc in range(2, 7):
            fr.cell(row=r, column=cc).fill = CALC
            fr.cell(row=r, column=cc).border = BOX
    end = 4 + nsk
    fr.conditional_formatting.add(f"F5:F{end}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=100, color="7C6CF5"))
    ch = BarChart()
    ch.type = "bar"
    ch.style = 10
    ch.title = "Ofertas que exigen / valoran cada skill"
    ch.grouping = "stacked"
    ch.overlap = 100
    data = Reference(fr, min_col=3, max_col=4, min_row=4, max_row=end)
    cats = Reference(fr, min_col=2, min_row=5, max_row=end)
    ch.add_data(data, titles_from_data=True)
    ch.set_categories(cats)
    ch.y_axis.title = "Ofertas"
    ch.height = 11
    ch.width = 20
    ch.x_axis.scaling.orientation = "maxMin"
    fr.add_chart(ch, "H4")

    # ── 4. Mi nivel ──
    mn = wb.create_sheet("Mi nivel")
    mn["B2"] = "Tu nivel, con evidencia"
    mn["B2"].font = TITLE
    mn["B3"] = "0 = no la he usado · 1 = curso o tutorial · 2 = trabajo o proyecto real con resultado · 3 = dominio con prueba pública. Sin evidencia, baja un punto."
    mn["B3"].font = MUTE
    head_row(mn, 4, ["Skill", "Nivel que piden (1–3)", "Mi nivel (0–3)", "Evidencia (qué puedo enseñar)"], col0=2)
    for c, w in zip("ABCDE", [3, 46, 14, 14, 70]):
        mn.column_dimensions[c].width = w
    dvl = DataValidation(type="whole", operator="between", formula1="0", formula2="3", allow_blank=False)
    mn.add_data_validation(dvl)
    for j, s in enumerate(SKILLS):
        r = 5 + j
        mn.cell(row=r, column=2, value=f"=Frecuencia!B{r}").fill = CALC
        a = mn.cell(row=r, column=3, value=s[4])
        b = mn.cell(row=r, column=4, value=s[5])
        e = mn.cell(row=r, column=5, value=s[6])
        for x in (a, b, e):
            x.fill = INPUT
            x.border = BOX
        a.alignment = b.alignment = CENTER
        dvl.add(f"C{r}:D{r}")

    # ── 5. Gap ──
    gp = wb.create_sheet("Gap")
    gp["B2"] = "Puntuación de gap y top 5"
    gp["B2"].font = TITLE
    gp["B3"] = "Puntuación = Importancia × Brecha / 3. Una skill que exigen todas y en la que estás a 2 niveles puntúa alto; una que nadie pide, poco, aunque no la sepas."
    gp["B3"].font = MUTE
    head_row(gp, 4, ["Skill", "Importancia", "Brecha", "Puntuación de gap", "Puesto"], col0=2)
    for c, w in zip("ABCDEFGHIJK", [3, 46, 13, 10, 18, 10, 3, 6, 46, 18, 46]):
        gp.column_dimensions[c].width = w
    for j in range(nsk):
        r = 5 + j
        gp.cell(row=r, column=2, value=f"=Frecuencia!B{r}")
        gp.cell(row=r, column=3, value=f"=Frecuencia!F{r}")
        gp.cell(row=r, column=4, value=f"=MAX(0,'Mi nivel'!C{r}-'Mi nivel'!D{r})")
        gp.cell(row=r, column=5, value=f"=ROUND(C{r}*D{r}/3,1)")
        gp.cell(row=r, column=6, value=f"=RANK(E{r},$E$5:$E${end})+COUNTIF($E$5:E{r},E{r})-1")
        for cc in range(2, 7):
            gp.cell(row=r, column=cc).fill = CALC
            gp.cell(row=r, column=cc).border = BOX
    gp.conditional_formatting.add(f"B5:F{end}", FormulaRule(formula=["$F5<=5"], fill=TOPF, font=Font(bold=True)))
    gp.conditional_formatting.add(f"E5:E{end}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=100, color="0F9D8A"))
    gp["H4"] = "#"
    gp["I4"] = "Tu top 5 (lo que más te acerca a las ofertas)"
    gp["J4"] = "Puntuación"
    gp["K4"] = "Credencial gratuita sugerida"
    for c in ("H4", "I4", "J4", "K4"):
        gp[c].fill = HEAD
        gp[c].font = WHITE_B
        gp[c].alignment = CENTER
    for k in range(1, 6):
        r = 4 + k
        gp.cell(row=r, column=8, value=k).alignment = CENTER
        gp.cell(row=r, column=9, value=f"=INDEX($B$5:$B${end},MATCH({k},$F$5:$F${end},0))").font = BOLD
        gp.cell(row=r, column=10, value=f"=INDEX($E$5:$E${end},MATCH({k},$F$5:$F${end},0))")
        gp.cell(row=r, column=11, value=f'=IFERROR(INDEX(Certificaciones!$C$5:$C$40,MATCH(I{r}&"*",Certificaciones!$B$5:$B$40,0)),"Busca en Certificaciones")')
        for cc in range(8, 12):
            gp.cell(row=r, column=cc).fill = TOPF
            gp.cell(row=r, column=cc).border = BOX
    # Calculadora de tamaño de muestra (aprox. normal, alfa 5 %, potencia 80 %)
    gp["H13"] = "Calculadora de muestra para un A/B test (práctica del bloque de experimentación)"
    gp["H13"].font = Font(bold=True, color=BRAND)
    calc = [
        ("Tasa actual (p. ej. apertura o conversión)", 0.04, "0.0%"),
        ("Mejora mínima que quieres detectar (relativa)", 0.20, "0%"),
        ("Z de alfa (5 % bilateral)", 1.96, "0.00"),
        ("Z de potencia (80 %)", 0.84, "0.00"),
    ]
    for i, (lab, val, fmt) in enumerate(calc):
        r = 14 + i
        gp.cell(row=r, column=9, value=lab)
        c = gp.cell(row=r, column=10, value=val)
        c.fill = INPUT
        c.number_format = fmt
        c.border = BOX
    gp["I18"] = "Tasa esperada en la variante B"
    gp["J18"] = "=J14*(1+J15)"
    gp["J18"].number_format = "0.0%"
    gp["I19"] = "Personas necesarias POR variante"
    gp["J19"] = "=ROUNDUP(((J16+J17)^2*(J14*(1-J14)+J18*(1-J18)))/(J18-J14)^2,0)"
    gp["J19"].number_format = "#,##0"
    gp["I19"].font = BOLD
    for c in ("J18", "J19"):
        gp[c].fill = CALC
        gp[c].border = BOX
    gp["I20"] = "Fórmula de aproximación normal para dos proporciones. Para decisiones reales, usa la calculadora de tu herramienta de testing."
    gp["I20"].font = MUTE

    # ── 6. Plan 30 días ──
    pl = wb.create_sheet("Plan 30 días")
    pl["B2"] = "Plan de 30 días · 45 minutos al día"
    pl["B2"].font = TITLE
    pl["B3"] = "Fecha de inicio:"
    pl["C3"] = START
    pl["C3"].number_format = "DD/MM/YYYY"
    pl["C3"].fill = INPUT
    pl["E3"] = "Progreso:"
    pl["F3"] = '=COUNTIF(G6:G35,"Sí")/30'
    pl["F3"].number_format = "0%"
    pl["F3"].font = Font(bold=True, size=14, color="0F9D8A")
    pl["F3"].fill = CALC
    head_row(pl, 5, ["Día", "Fecha", "Bloque", "Tarea (45 min)", "Min", "Hecho"], col0=2)
    for c, w in zip("ABCDEFG", [3, 6, 13, 30, 80, 6, 9]):
        pl.column_dimensions[c].width = w
    dvh = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    pl.add_data_validation(dvh)
    for i, (sk, task) in enumerate(PLAN):
        r = 6 + i
        pl.cell(row=r, column=2, value=i + 1).alignment = CENTER
        f = pl.cell(row=r, column=3, value=f"=$C$3+{i}")
        f.number_format = "DDD DD/MM"
        f.fill = CALC
        pl.cell(row=r, column=4, value=sk)
        pl.cell(row=r, column=5, value=task).alignment = WRAP
        pl.cell(row=r, column=6, value=45).alignment = CENTER
        h = pl.cell(row=r, column=7, value="Sí" if i < 3 else "No")
        h.fill = INPUT
        h.alignment = CENTER
        dvh.add(f"G{r}")
        pl.row_dimensions[r].height = 30
    pl.conditional_formatting.add("B6:G35", FormulaRule(formula=['$G6="Sí"'], fill=TOPF))
    pl["E37"] = "Total de horas del plan:"
    pl["F37"] = "=SUM(F6:F35)/60"
    pl["F37"].number_format = "0.0"
    pl.freeze_panes = "B6"

    # ── 7. Certificaciones ──
    ce = wb.create_sheet("Certificaciones")
    ce["B2"] = "Credenciales gratuitas por skill (comprobadas el 04/12/2026)"
    ce["B2"].font = TITLE
    ce["B3"] = "Revisa cada enlace antes de empezar: proveedores y condiciones cambian. «Gratis» se refiere a lo que dice la columna E."
    ce["B3"].font = MUTE
    head_row(ce, 4, ["Skill", "Credencial", "Proveedor", "Qué es gratis", "Enlace"], col0=2)
    for c, w in zip("ABCDEF", [3, 34, 52, 24, 52, 60]):
        ce.column_dimensions[c].width = w
    for i, (sk, prov, cred, free, url) in enumerate(CERTS):
        r = 5 + i
        ce.cell(row=r, column=2, value=sk)
        ce.cell(row=r, column=3, value=f"{cred} · {prov}")
        ce.cell(row=r, column=4, value=prov)
        ce.cell(row=r, column=5, value=free).alignment = WRAP
        l = ce.cell(row=r, column=6, value=url)
        l.hyperlink = url
        l.font = Font(color="0A66C2", underline="single")
        ce.row_dimensions[r].height = 30

    wb.save(OUT / "analisis-skill-gap.xlsx")


# ── Prompts ──
P_PROYECTO = """Eres mi analista de mercado laboral y reclutador técnico para puestos en remoto. Escribes en español de España, con frases cortas.

QUIÉN SOY
- Puesto objetivo: [Lifecycle Marketing Manager, remoto, Europa]
- Experiencia: [6 años en marketing de CRM en un e-commerce]
- Disponibilidad para formarme: [45 minutos al día durante 30 días]

REGLAS
1. Nunca inventes requisitos, cifras ni certificaciones. Si algo no está en el texto de las ofertas, no existe.
2. Distingue siempre lo que se EXIGE (must-have) de lo que se VALORA (nice-to-have).
3. Cuando cites una oferta, di su número (OFERTA 7).
4. Solo recomiendas credenciales de la lista que te doy; si no hay ninguna gratuita, dilo.
5. Si te falta un dato, escribe [CORCHETES] y pregúntamelo al final."""

P_EXTRAE = """Te adjunto 30 ofertas del mismo puesto, separadas por «=== OFERTA n ===».

1. Lee cada oferta entera. Marca como M (exige) lo que aparece como requisito: «required», «must», «you have», «X+ years of», «requirements», «requisitos». Marca como N (valora): «nice to have», «bonus», «a plus», «preferred», «ideally», «se valorará».
2. Normaliza sinónimos en una sola skill. Ejemplo: «Google Analytics 4», «GA4» y «web analytics» → «GA4 / analítica web». Agrupa herramientas de la misma familia (HubSpot, Braze, Klaviyo, Customer.io → «Email y automatización») salvo que una sola aparezca en más de 8 ofertas.
3. Quédate con las 14 skills más frecuentes (M + N). El idioma cuenta como skill si lo piden. Ignora rasgos genéricos («team player», «proactive», «passion») salvo que sean un requisito medible.

DEVUÉLVEME, en este orden:
A) Diccionario: Skill normalizada | Cómo aparece en las ofertas (literal).
B) Matriz para pegar en Google Sheets, en un bloque de código, separada por TABULADORES. Primera fila: # · Empresa · Puesto · las 14 skills. Después, una fila por oferta (30 filas). En cada skill: M, N o vacío. Sin texto dentro del bloque.
C) Nivel que piden por skill: 1 (familiaridad), 2 (uso práctico: «hands-on», «experience with») o 3 (dominio: «expert», «advanced», «own», «X+ years»), según la redacción más habitual, con una cita corta.
D) Comprobación: por cada skill, cuántas M y cuántas N has contado. Recuenta la matriz y corrige si no cuadra.
E) Tres señales del mercado que te llamen la atención."""

P_NIVEL = """Ahora mi nivel. Te pego mi CV (o mi perfil de LinkedIn) y la lista de las 14 skills.

Para cada skill, propón mi nivel de 0 a 3 con esta rúbrica, y sé estricto:
0 = no la he usado · 1 = curso o tutorial · 2 = la he usado en un trabajo o proyecto real con un resultado · 3 = la domino y tengo una prueba pública (caso, panel, certificado + proyecto).

Por cada skill dame: nivel · la frase de mi CV que lo justifica (literal) · qué prueba me falta para subir un nivel.
Si mi CV no dice nada de una skill, el nivel es 0 aunque yo crea que sé algo: dímelo y pregúntame.
Termina con una tabla de dos columnas (Skill · Mi nivel) para pegar en la pestaña «Mi nivel»."""

P_PLAN = """Mi top 5 de gap, de la hoja: [pega el top 5 con su puntuación].
Tengo [45] minutos al día durante 30 días, empezando el [lunes 7 de diciembre].
Credenciales gratuitas disponibles (usa SOLO estas, con su enlace): [pega las filas de la pestaña Certificaciones].

Diseña un plan de 30 días:
1. Un bloque por skill, ordenados para encadenarlos (lo que aprendo en uno sirve al siguiente).
2. Cada día: una tarea concreta de 45 minutos que empiece por un verbo, y el recurso exacto.
3. Cada bloque termina en una PRUEBA DE TRABAJO pública (informe, consultas, panel, brief) con el mismo caso de datos si es posible.
4. Marca los trámites que tardan (ayudas económicas, reservas de examen) para hacerlos el día 1.
5. Días 29 y 30: examen pendiente y revisión con ofertas nuevas.
Devuélvelo como tabla: Día · Bloque · Tarea · Recurso · Entregable."""

P_MUESTRA = """Acabo de conseguir: [credencial, emisor, fecha, URL de verificación] y he hecho esta prueba de trabajo: [qué, con qué datos, enlace].
Puesto objetivo: [Lifecycle Marketing Manager].

Escríbeme, en inglés:
1. La línea de la sección «Certifications» del CV: Nombre exacto — Emisor, año.
2. Un logro para la experiencia o la sección de proyectos con la fórmula verbo + qué + resultado o alcance. Sin inventar cifras: si no hay resultado real, describe el alcance (datos, periodo, cohortes).
3. Los campos de LinkedIn › Licencias y certificaciones (Nombre, Organización emisora, Fecha, ID y URL de la credencial) y las 3 aptitudes que debo asociarle.
4. Un post de LinkedIn de menos de 900 caracteres contando qué aprendí y qué construí, sin «I'm thrilled» ni emojis."""

P_RECALIBRA = """Hace 30 días analicé 30 ofertas y esta era la frecuencia: [pega la pestaña Frecuencia].
Te adjunto 10 ofertas nuevas del mismo puesto, publicadas esta semana.
1. Haz la misma matriz M/N con las mismas 14 skills (añade una columna «Otra» si aparece algo nuevo en 3 o más).
2. Dime qué skills suben o bajan y si alguna nueva debería entrar en mi top 5.
3. Con mi nivel actualizado [pega la pestaña Mi nivel], dime si cambio de bloque para los próximos 30 días."""

PROMPTS_MD = f"""# Prompts · Skill gap con 30 ofertas (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega, Lifecycle Marketing Manager en remoto. Cambia lo que va entre [corchetes].
Funcionan en Claude (recomendado: crea un Proyecto), ChatGPT o Gemini.

## 0. Instrucciones del proyecto (Claude › Proyectos › Crear proyecto › Instrucciones)
```
{P_PROYECTO}
```

## 1. Extraer la matriz de las 30 ofertas
Adjunta plantilla-30-ofertas.docx (o pega el texto) y envía:
```
{P_EXTRAE}
```
Pega el bloque B en analisis-skill-gap.xlsx › Ofertas › celda A4 (en Sheets: Edición › Pegado especial no hace falta; los tabuladores separan las columnas solos).

## 2. Autoevaluar tu nivel con evidencia
```
{P_NIVEL}
```

## 3. El plan de 30 días
```
{P_PLAN}
```

## 4. Enseñarlo en el CV y en LinkedIn
```
{P_MUESTRA}
```

## 5. Recalibrar a los 30 días
```
{P_RECALIBRA}
```

## Trucos
- Si las ofertas no caben en un mensaje, súbelas como archivo al proyecto: Claude las lee como conocimiento del proyecto.
- Pide siempre el bloque D (comprobación): obliga al modelo a recontar y evita matrices que no cuadran.
- Las certificaciones, solo de la lista que pegas: los modelos inventan cursos y enlaces con facilidad.
"""

PROMPTS = PROMPTS_MD


def build_prompts():
    (OUT / "prompts-skill-gap.md").write_text(PROMPTS, encoding="utf-8")


def build_csv():
    with open(OUT / "certificaciones-gratis.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Skill", "Proveedor", "Credencial", "Que es gratis", "Enlace", "Comprobado"])
        for sk, prov, cred, free, url in CERTS:
            w.writerow([sk, prov, cred, free, url, "2026-12-04"])


def build_ics():
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE skill gap//ES", "CALSCALE:GREGORIAN"]
    stamp = "20261204T090000Z"
    for i, (sk, task) in enumerate(PLAN):
        d = START + dt.timedelta(days=i)
        ds = d.strftime("%Y%m%d")
        desc = task.replace(",", "\\,").replace(";", "\\;")
        lines += [
            "BEGIN:VEVENT",
            f"UID:skill-gap-dia-{i + 1}-{ds}@activexremote",
            f"DTSTAMP:{stamp}",
            f"DTSTART;TZID=Europe/Madrid:{ds}T190000",
            f"DTEND;TZID=Europe/Madrid:{ds}T194500",
            f"SUMMARY:Skill gap · Día {i + 1} · {sk}",
            f"DESCRIPTION:{desc}",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    (OUT / "plan-30-dias.ics").write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")


# ── Word ──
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
        shade(c, BRAND)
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


def base_doc():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)
    return doc


def bullets(doc, items):
    for x in items:
        doc.add_paragraph(x, style="List Bullet")


def build_plantilla_docx():
    doc = base_doc()
    doc.add_heading("Plantilla · Recoge tus 30 ofertas", 0)
    doc.add_paragraph("45 MIN CHALLENGE · ActiveXRemote. Pega aquí las 30 ofertas y sube este documento (o su texto) al proyecto de Claude. Nada de extensiones ni robots: se copian a mano.")
    doc.add_heading("Reglas de la muestra", 1)
    bullets(doc, [
        "El mismo puesto (o dos títulos equivalentes). Mezclar «Lifecycle Manager» con «Head of Growth» ensucia la matriz.",
        "Publicadas en los últimos 30 días y en remoto para tu zona horaria o país.",
        "De al menos 3 fuentes distintas, para no copiar la misma empresa repetida.",
        "Pega la oferta entera: título, empresa, ubicación, responsabilidades, requisitos y «nice to have». Quita el texto legal y de beneficios si es muy largo.",
        "Si una empresa publica el mismo puesto en dos países, quédate con una sola.",
    ])
    doc.add_heading("Dónde buscar (y cómo filtrar)", 1)
    table(doc, ["Fuente", "Cómo", "Truco"], [
        ("LinkedIn Empleos", "Buscar «Lifecycle Marketing Manager» › Ubicación: Unión Europea › filtro «En remoto» › Fecha de publicación: último mes.", "En la URL, &f_WT=2 deja solo remoto y &f_TPR=r2592000 los últimos 30 días (r604800 = 7 días)."),
        ("Búsqueda booleana en LinkedIn", '"lifecycle marketing" OR "CRM manager" NOT intern', "Comillas para frases exactas, OR y NOT en mayúsculas."),
        ("Portales de empleo de las empresas", 'Google: site:boards.greenhouse.io "lifecycle marketing" remote', "También site:jobs.lever.co y site:jobs.ashbyhq.com: ofertas que no siempre llegan a LinkedIn."),
        ("Bolsas de remoto", "We Work Remotely, Remote OK, Himalayas, Remotive", "Filtra por la región que te permite el puesto (EMEA, Europa, «anywhere»)."),
    ], widths=[3.6, 7, 6.4])
    note(doc, "Respeta las condiciones de uso: copiar el texto a mano para tu análisis personal está bien; scraping o extensiones que extraen datos de LinkedIn, no.")
    doc.add_heading("Formato", 1)
    doc.add_paragraph("Separa cada oferta con una línea exacta así (el prompt la usa para contarlas):")
    for i in range(1, 31):
        doc.add_paragraph(f"=== OFERTA {i} ===")
        doc.add_paragraph("Puesto: \nEmpresa: \nUbicación / zona horaria: \nEnlace: \nTexto completo:\n")
    doc.save(OUT / "plantilla-30-ofertas.docx")


def build_plan_docx():
    doc = base_doc()
    doc.add_heading("Plan de 30 días · cierra tu skill gap", 0)
    doc.add_paragraph("Caso de EJEMPLO inventado: Dani Ortega, CRM en un e-commerce de Valencia, apunta a «Lifecycle Marketing Manager» en remoto para Europa. Análisis hecho con 30 ofertas inventadas. Cambia skills, credenciales y fechas por las tuyas (prompt 3).")
    doc.add_heading("1. El diagnóstico", 1)
    table(doc, ["#", "Skill", "Importancia", "Piden", "Dani", "Gap"], [
        (i + 1, s[1], f"{importance(s):.1f}", s[4], s[5], f"{gap_score(s):.1f}") for i, s in enumerate(TOP5)
    ], widths=[0.8, 7, 2.4, 1.6, 1.6, 1.8])
    doc.add_paragraph("Fuera del top 5 aunque falten: analítica de producto (gap 9,4) y Python (3,9). Las piden pocas ofertas o solo como valoradas: no rinden en 30 días.")
    doc.add_heading("2. El método en 4 reglas", 1)
    bullets(doc, [
        "Una credencial sola no basta: cada bloque termina en una prueba de trabajo pública (informe, consultas, panel, brief).",
        "45 minutos al día, a la misma hora. Lo que no está en el calendario no pasa: importa plan-30-dias.ics.",
        "Encadena: la demo de GA4 alimenta las consultas SQL (dataset público de BigQuery) y el panel de Looker Studio. Tres skills, un mismo caso.",
        "El día 29 haces el examen de inglés y el 30 vuelves a medir con ofertas nuevas.",
    ])
    doc.add_heading("3. Día a día", 1)
    table(doc, ["Día", "Fecha", "Bloque", "Tarea"], [
        (i + 1, (START + dt.timedelta(days=i)).strftime("%d/%m"), sk, task) for i, (sk, task) in enumerate(PLAN)
    ], widths=[1, 1.6, 4, 10.4])
    doc.add_heading("4. Las pruebas de trabajo", 1)
    table(doc, ["Skill", "Prueba", "Dónde la enseñas"], [
        ("GA4", "Informe de 1 página: 3 hallazgos en la tienda demo y la acción de CRM que harías.", "Destacado de LinkedIn y enlace en el CV."),
        ("SQL", "5 consultas de retención sobre ga4_obfuscated_sample_ecommerce, comentadas.", "Gist público o Google Doc enlazado."),
        ("Looker Studio", "Panel «Lifecycle de la tienda demo» con enlace de solo lectura.", "Proyectos de LinkedIn y CV."),
        ("A/B testing", "Brief de un test de asunto de email: hipótesis, muestra, criterio de parada y lectura.", "Portfolio y entrevista (es un gran ejemplo STAR)."),
        ("Inglés", "Certificado EF SET con nivel CEFR.", "Licencias y certificaciones de LinkedIn; línea de idiomas del CV."),
    ], widths=[2.6, 9, 5.4])
    doc.add_heading("5. Cómo enseñarlo en LinkedIn y en el CV", 1)
    bullets(doc, [
        "LinkedIn: Ver perfil › Añadir sección › Recomendado › Añadir licencias y certificaciones. Rellena Nombre, Organización emisora, Fecha de expedición, ID y URL de la credencial (que se pueda verificar).",
        "Asocia cada certificación a sus aptitudes (campo Aptitudes del mismo formulario) para que cuenten en las búsquedas.",
        "Proyectos: Añadir sección › Recomendado › Añadir proyectos, con el enlace a la prueba de trabajo.",
        "CV: una sección «Certifications» con nombre exacto, emisor y año (Google Analytics Certification — Google, 2026). Nada de logotipos: el ATS no los lee.",
        "Y lo más importante: lleva la skill a un logro en la experiencia. «Built a GA4 + Looker Studio lifecycle dashboard (demo data) tracking repeat purchase by cohort» dice más que el certificado.",
        "¿Aún no lo tienes? En el CV puedes poner «(in progress, expected Jan 2027)». En LinkedIn, solo cuando lo tengas.",
    ])
    note(doc, "Las credenciales y condiciones se comprobaron el 4 de diciembre de 2026 en las webs de cada proveedor. Pueden cambiar sin aviso: revísalas antes de empezar.")
    doc.save(OUT / "plan-30-dias.docx")


if __name__ == "__main__":
    build_xlsx()
    build_prompts()
    build_csv()
    build_ics()
    build_plantilla_docx()
    build_plan_docx()
    print("Top 5:", [(s[1], round(gap_score(s), 1)) for s in TOP5])
    print("Generado en", OUT)
    for p in sorted(OUT.iterdir()):
        print(" ", p.name, p.stat().st_size)
