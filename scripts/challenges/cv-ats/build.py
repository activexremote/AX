#!/usr/bin/env python3
"""
Genera los descargables del challenge «CV que supera el ATS: de 40 a 85+
puntos de coincidencia con una oferta real» en private/challenges/cv-ats/.

    python3 scripts/challenges/cv-ats/build.py

Caso de EJEMPLO, inventado: Dani Ortega, seis años en marketing de CRM en un
e-commerce de Valencia («Tienda Albufera», también inventada), que se presenta
a «Lifecycle Marketing Manager» en Quillo, empresa inventada, en remoto para la
Unión Europea. La oferta, el CV de antes y el de después coinciden con el vídeo
(components/challenges/videos/cv-ats.tsx). Las cifras de los logros son del
personaje: en tu CV, solo las tuyas y reales.

Archivos:
  1. plantilla-cv-ats.docx        Plantilla de una columna, con estilos de título reales y sin tablas.
  2. cv-ejemplo-dani-ortega.docx  El CV del ejemplo, ya reescrito para la oferta.
  3. escaner-palabras-clave.xlsx  Mini escáner: palabras de la oferta contra tu CV, con pesos, cobertura y exceso.
  4. checklist-ats.md             30 comprobaciones de formato, contenido y envío, y la prueba del texto plano.
  5. prompts-cv-ats.md            Prompts: palabras clave, bullets, resumen y titular, adaptación por oferta y revisión de honestidad.
  6. banco-verbos-logros.csv      60 verbos de acción en inglés con su equivalente y una plantilla de logro.
"""

from __future__ import annotations

import csv
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, DataBarRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "cv-ats"
OUT.mkdir(parents=True, exist_ok=True)

# ── La oferta (inventada) ──────────────────────────────────
JOB_AD = """Lifecycle Marketing Manager — Quillo (Remote, EU · CET ± 2h)
[Oferta INVENTADA para el ejemplo]

About the role
You will own Quillo's lifecycle marketing across email, push notifications and in-app messaging for 1.2M users, from onboarding to retention and win-back.

What you'll do
- Design and run customer journeys in Braze: onboarding, activation, retention and churn prevention.
- Build segmentation with SQL and our CRM data; define audiences with Product and Data.
- Run A/B testing and experimentation on every journey and report results in GA4 and Looker Studio.
- Partner with cross-functional teams (Product, Design, Data) and manage stakeholders across markets.

What you bring (required)
- 4+ years in lifecycle marketing, CRM or email marketing at a B2C app or e-commerce.
- Hands-on with an ESP / marketing automation platform (Braze, HubSpot, Klaviyo or similar).
- Solid SQL and analytics (GA4); comfortable reading experiment results.
- Fluent English (C1); copywriting skills.

Nice to have
- Looker Studio, Amplitude, Figma.
"""

# (palabra clave tal como se busca, nivel, peso, dónde aparece en la oferta)
KEYWORDS = [
    ("Lifecycle Marketing Manager", "Título", 3, "Título del puesto"),
    ("lifecycle marketing", "Imprescindible", 3, "Rol y requisitos"),
    ("CRM", "Imprescindible", 3, "Requisitos"),
    ("email marketing", "Imprescindible", 3, "Requisitos"),
    ("segmentation", "Imprescindible", 3, "Responsabilidades"),
    ("A/B testing", "Imprescindible", 3, "Responsabilidades"),
    ("retention", "Imprescindible", 3, "Rol y responsabilidades"),
    ("SQL", "Imprescindible", 3, "Requisitos"),
    ("customer journeys", "Importante", 2, "Responsabilidades"),
    ("Braze", "Importante", 2, "Responsabilidades"),
    ("marketing automation", "Importante", 2, "Requisitos"),
    ("GA4", "Importante", 2, "Requisitos"),
    ("onboarding", "Importante", 2, "Rol"),
    ("churn", "Importante", 2, "Responsabilidades"),
    ("push notifications", "Importante", 2, "Rol"),
    ("experimentation", "Importante", 2, "Responsabilidades"),
    ("HubSpot", "Importante", 2, "Requisitos"),
    ("Klaviyo", "Importante", 2, "Requisitos"),
    ("in-app", "Extra", 1, "Rol"),
    ("Looker Studio", "Extra", 1, "Nice to have"),
    ("cross-functional", "Extra", 1, "Responsabilidades"),
    ("stakeholders", "Extra", 1, "Responsabilidades"),
    ("copywriting", "Extra", 1, "Requisitos"),
    ("English", "Extra", 1, "Requisitos"),
]

# ── El CV de antes (dos columnas de Canva, en español), tal como lo lee un parser ──
CV_BEFORE_PLAIN = """DANI ORTEGA      PERFIL
Especialista CRM      Apasionada/o del marketing digital y de las
□ □ □      personas, con ganas de nuevos retos.
MI TRAYECTORIA      HABILIDADES
2020 – hoy      Email ●●●●○
Tienda Albufera      Klaviyo ●●●●●
Responsable de las campañas de email y la newsletter.      HubSpot ●●●○○
Gestión del CRM y de la segmentación de clientes.      Google Analytics ●●○○○
2018 – 2020      Tests A/B ●●○○○
Agencia Marea      IDIOMAS
Apoyo en campañas de email marketing para clientes.      Inglés ●●●●○
FORMACIÓN
Grado en Publicidad y RR. PP. — Universitat de València"""

CV_AFTER = {
    "name": "DANI ORTEGA",
    "title": "Lifecycle Marketing Manager · CRM & Email Marketing",
    "contact": "Valencia, Spain (remote, CET) · dani.ortega@example.com · +34 600 000 000 · linkedin.com/in/dani-ortega-ejemplo",
    "summary": "Lifecycle marketing specialist with 6 years in B2C e-commerce. I design customer journeys from onboarding to retention and win-back, run A/B testing and experimentation on every flow, and build segmentation with SQL and GA4 data. Hands-on with Klaviyo and HubSpot marketing automation. Fluent English (C1).",
    "skills": [
        ("Lifecycle & CRM", "Lifecycle marketing, CRM, email marketing, push notifications, customer journeys, onboarding, retention, churn prevention"),
        ("Tools", "Klaviyo, HubSpot (marketing automation), GA4, Looker Studio, SQL (BigQuery)"),
        ("Testing & data", "A/B testing, experimentation, segmentation, cohort analysis"),
        ("Languages", "Spanish (native), English (C1, EF SET 2026)"),
    ],
    "jobs": [
        ("CRM Marketing Specialist", "Tienda Albufera (e-commerce, 180k subscribers)", "Valencia, Spain", "03/2020 – Present", [
            "Launched 9 lifecycle journeys in Klaviyo (welcome, onboarding, cart recovery, win-back), lifting email-attributed revenue from 14% to 22% of online sales in 12 months.",
            "Cut 90-day churn of first-time buyers from 61% to 52% with a retention journey triggered by product category and purchase date.",
            "Ran 24 A/B tests on subject lines, timing and offers; documented each result and rolled out 9 winners as the new default.",
            "Rebuilt customer segmentation in HubSpot CRM with SQL exports, moving from 3 to 11 behaviour-based segments.",
            "Partnered with cross-functional teams (product, design, customer service) and reported weekly to marketing leadership with a GA4 and Looker Studio dashboard.",
        ]),
        ("Email Marketing Assistant", "Agencia Marea (digital agency)", "Valencia, Spain", "09/2018 – 02/2020", [
            "Built and QA'd 300+ email marketing campaigns for 8 retail clients, keeping a zero-error send record over 18 months.",
            "Wrote copywriting variants in English and Spanish for UK and Spain launches.",
        ]),
    ],
    "education": [("BA in Advertising and Public Relations", "Universitat de València", "2018")],
    "certs": [
        "Google Analytics Certification — Google Skillshop, 2026",
        "Intro to SQL — Kaggle Learn, 2026",
        "Inbound Marketing — HubSpot Academy, 2025",
    ],
}


def cv_after_text() -> str:
    c = CV_AFTER
    parts = [c["name"], c["title"], c["contact"], "", "SUMMARY", c["summary"], "", "SKILLS"]
    parts += [f"{k}: {v}" for k, v in c["skills"]]
    parts += ["", "EXPERIENCE"]
    for title, co, loc, dates, bullets in c["jobs"]:
        parts += [f"{title} — {co} — {loc} — {dates}"] + [f"- {b}" for b in bullets]
    parts += ["", "EDUCATION"] + [f"{a} — {b} — {y}" for a, b, y in c["education"]]
    parts += ["", "CERTIFICATIONS"] + c["certs"]
    return "\n".join(parts)


CV_AFTER_TEXT = cv_after_text()


def coverage(text: str) -> tuple[float, list[tuple[str, int]]]:
    low = text.lower()
    tot = sum(k[2] for k in KEYWORDS)
    hit = 0
    counts = []
    for kw, _, w, _ in KEYWORDS:
        n = low.count(kw.lower())
        counts.append((kw, n))
        if n:
            hit += w
    return hit / tot, counts


# ── Estilos de la hoja ────────────────────────────────────
BRAND = "4A3BD6"
INPUT = PatternFill("solid", fgColor="FFF4DC")
CALC = PatternFill("solid", fgColor="F3F2F8")
HEAD = PatternFill("solid", fgColor=BRAND)
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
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


CHECKS = [
    # (bloque, comprobación)
    ("Formato", "Una sola columna, de arriba abajo. Nada de barras laterales."),
    ("Formato", "Sin tablas, cuadros de texto ni columnas de Word para maquetar."),
    ("Formato", "Nombre y contacto en el cuerpo del documento, no en el encabezado ni en el pie."),
    ("Formato", "Sin iconos en lugar de palabras: «Email:», «Phone:», «LinkedIn:» escritos."),
    ("Formato", "Sin barras ni estrellas de nivel en las skills: el parser no las lee."),
    ("Formato", "Sin foto, gráficos ni texto dentro de imágenes."),
    ("Formato", "Fuente estándar (Calibri, Arial, Garamond…) a 10–12 pt; títulos a 12–14 pt."),
    ("Formato", "Títulos de sección estándar: Summary, Skills, Experience, Education, Certifications."),
    ("Formato", "Fechas en un formato único: MM/AAAA – MM/AAAA o «Mar 2020 – Present»."),
    ("Formato", "Viñetas simples (• o -), sin símbolos raros."),
    ("Formato", "1 página si tienes menos de 8–10 años de experiencia; 2 como máximo."),
    ("Contenido", "El titular repite el título exacto de la oferta (Lifecycle Marketing Manager)."),
    ("Contenido", "Resumen de 3–4 líneas con 4–6 palabras clave imprescindibles, en frases naturales."),
    ("Contenido", "Cada palabra clave imprescindible aparece al menos una vez en Skills y otra en un logro."),
    ("Contenido", "Siglas con su forma larga al menos una vez: Search Engine Optimization (SEO)."),
    ("Contenido", "Cada bullet: verbo + qué + métrica (o alcance). Ninguno empieza por «Responsable de»."),
    ("Contenido", "Las métricas son reales y las puedes explicar en la entrevista."),
    ("Contenido", "Ninguna palabra clave más de 4–5 veces: más es relleno y se nota."),
    ("Contenido", "Nada de texto en blanco ni palabras escondidas: quien recluta lo ve al seleccionar el texto."),
    ("Contenido", "El idioma del CV es el de la oferta."),
    ("Contenido", "Solo pones skills que de verdad tienes. «Learning X» o «in progress» si estás en ello."),
    ("Prueba", "Prueba del texto plano: copias todo y lo pegas en un editor sin formato; se lee en orden."),
    ("Prueba", "Escáner de la hoja: 80 % o más de cobertura ponderada."),
    ("Prueba", "Jobscan (u otra herramienta): Match Rate de 75 % o más, sin forzar el texto."),
    ("Prueba", "Revisas las sugerencias una a una: solo añades lo que es verdad."),
    ("Envío", "Nombre de archivo: Nombre-Apellido-CV-Puesto.pdf (o .docx si lo piden)."),
    ("Envío", "PDF exportado desde el procesador de texto (texto seleccionable), no escaneado ni «imprimir como imagen»."),
    ("Envío", "Si el portal autocompleta los campos con tu CV, revisa que fechas y cargos salen bien y corrígelos."),
    ("Envío", "Respondes con cuidado las preguntas eliminatorias (permiso de trabajo, idioma, años, zona horaria)."),
    ("Envío", "Guardas la versión enviada con la fecha y el nombre de la empresa."),
]

VERBS = [
    ("Launched", "Lancé", "lanzamiento"), ("Built", "Construí", "creación"), ("Designed", "Diseñé", "creación"), ("Led", "Lideré", "liderazgo"),
    ("Owned", "Fui responsable de", "liderazgo"), ("Drove", "Impulsé", "resultado"), ("Increased", "Aumenté", "resultado"), ("Grew", "Hice crecer", "resultado"),
    ("Lifted", "Subí", "resultado"), ("Boosted", "Mejoré", "resultado"), ("Cut", "Reduje", "eficiencia"), ("Reduced", "Reduje", "eficiencia"),
    ("Saved", "Ahorré", "eficiencia"), ("Automated", "Automaticé", "eficiencia"), ("Streamlined", "Simplifiqué", "eficiencia"), ("Rebuilt", "Rehíce", "mejora"),
    ("Redesigned", "Rediseñé", "mejora"), ("Optimised", "Optimicé", "mejora"), ("Improved", "Mejoré", "mejora"), ("Scaled", "Escalé", "crecimiento"),
    ("Expanded", "Amplié", "crecimiento"), ("Introduced", "Introduje", "lanzamiento"), ("Implemented", "Implanté", "lanzamiento"), ("Migrated", "Migré", "proyecto"),
    ("Delivered", "Entregué", "proyecto"), ("Shipped", "Publiqué", "proyecto"), ("Ran", "Ejecuté", "proyecto"), ("Tested", "Probé", "experimentación"),
    ("Analysed", "Analicé", "análisis"), ("Measured", "Medí", "análisis"), ("Forecast", "Estimé", "análisis"), ("Identified", "Detecté", "análisis"),
    ("Segmented", "Segmenté", "análisis"), ("Modelled", "Modelé", "análisis"), ("Reported", "Informé", "comunicación"), ("Presented", "Presenté", "comunicación"),
    ("Wrote", "Escribí", "comunicación"), ("Negotiated", "Negocié", "negociación"), ("Secured", "Conseguí", "negociación"), ("Closed", "Cerré", "ventas"),
    ("Converted", "Convertí", "ventas"), ("Retained", "Retuve", "clientes"), ("Onboarded", "Incorporé", "clientes"), ("Supported", "Di soporte a", "clientes"),
    ("Partnered with", "Colaboré con", "colaboración"), ("Coordinated", "Coordiné", "colaboración"), ("Aligned", "Alineé", "colaboración"), ("Mentored", "Formé y acompañé a", "personas"),
    ("Trained", "Formé a", "personas"), ("Hired", "Contraté", "personas"), ("Managed", "Gestioné", "gestión"), ("Planned", "Planifiqué", "gestión"),
    ("Prioritised", "Prioricé", "gestión"), ("Standardised", "Estandaricé", "procesos"), ("Documented", "Documenté", "procesos"), ("Audited", "Audité", "procesos"),
    ("Resolved", "Resolví", "problemas"), ("Prevented", "Evité", "problemas"), ("Won", "Gané", "reconocimiento"), ("Pioneered", "Fui pionero/a en", "innovación"),
]
assert len(VERBS) == 60


def build_xlsx():
    wb = Workbook()
    nk = len(KEYWORDS)
    last = 4 + nk  # 28

    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 26
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Escáner de palabras clave · CV contra oferta"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado (Dani Ortega → Lifecycle Marketing Manager en Quillo). Sustituye los datos por los tuyos."
    ws["B3"].font = MUTE
    rows = [
        ("1 · Oferta", "Pega en B5:B28 las palabras clave de la oferta (prompt 1) con su nivel y peso: Título 3, Imprescindible 3, Importante 2, Extra 1. Escríbelas como salen en la oferta."),
        ("2 · CV", "Pega el texto de tu CV en la celda A3 de la pestaña CV (copia todo desde Word o Docs). La de antes y la de después van en A3 y A6 para comparar."),
        ("3 · Resultado", "Por cada palabra: si aparece, cuántas veces y si te pasas. Arriba, tu cobertura ponderada (objetivo: 80 % o más) y la del CV de antes."),
        ("4 · Bullets", "Constructor de logros: verbo + qué + métrica + cómo. Te dice si el bullet empieza por verbo, si lleva número y si pasa de 220 caracteres."),
        ("5 · Checklist", "30 comprobaciones de formato, contenido, prueba y envío. Marca Sí/No: el porcentaje se calcula solo."),
        ("", ""),
        ("Cómo cuenta", "Busca la palabra clave como texto, sin distinguir mayúsculas (HALLAR/SEARCH). «A/B testing» no cuenta si escribes «tests A/B»: por eso se copia la forma exacta de la oferta. Evita * y ? en las palabras clave (son comodines)."),
        ("Lo que NO es", "No es el algoritmo de ningún ATS ni garantiza entrevistas. Mide lo mismo que mira quien recluta cuando busca en el ATS: si tus palabras coinciden con las de la oferta."),
        ("Colores", "Amarillo: lo rellenas tú. Gris: fórmula. Verde: aparece. Rojo: falta o te pasas."),
    ]
    for i, (k, v) in enumerate(rows, start=5):
        ws.cell(row=i, column=2, value=k).font = BOLD
        c = ws.cell(row=i, column=3, value=v)
        c.alignment = WRAP
        ws.row_dimensions[i].height = 34 if len(v) > 100 else 18

    # ── CV ──
    cv = wb.create_sheet("CV")
    cv["A1"] = "Pega el texto de tu CV (después) en A3 y el de antes en A6"
    cv["A1"].font = TITLE
    cv["A2"] = "CV después (el que vas a enviar)"
    cv["A2"].font = BOLD
    cv["A3"] = CV_AFTER_TEXT
    cv["A5"] = "CV antes (para comparar)"
    cv["A5"].font = BOLD
    cv["A6"] = CV_BEFORE_PLAIN
    for c in ("A3", "A6"):
        cv[c].fill = INPUT
        cv[c].alignment = WRAP
    cv.column_dimensions["A"].width = 140
    cv.row_dimensions[3].height = 400
    cv.row_dimensions[6].height = 220
    cv["A8"] = "Caracteres del CV después:"
    cv["B8"] = "=LEN(A3)"
    cv["B8"].fill = CALC

    # ── Oferta y Resultado (una sola pestaña) ──
    rs = wb.create_sheet("Resultado")
    rs["B2"] = "Palabras clave de la oferta contra tu CV"
    rs["B2"].font = TITLE
    rs["B3"] = "Cobertura ponderada (después):"
    rs["E3"] = f"=SUMPRODUCT(D5:D{last},--(F5:F{last}>0))/SUM(D5:D{last})"
    rs["E3"].number_format = "0%"
    rs["E3"].font = Font(bold=True, size=16, color="0F9D8A")
    rs["F3"] = "Antes:"
    rs["G3"] = f"=SUMPRODUCT(D5:D{last},--(I5:I{last}>0))/SUM(D5:D{last})"
    rs["G3"].number_format = "0%"
    rs["G3"].font = Font(bold=True, size=14, color="B3261E")
    for c in ("E3", "G3"):
        rs[c].fill = CALC
    head_row(rs, 4, ["Palabra clave (como en la oferta)", "Nivel", "Peso", "¿Aparece?", "Veces", "Aviso", "Dónde está en la oferta", "Veces antes"], col0=2)
    for c, w in zip("ABCDEFGHI", [3, 34, 15, 7, 11, 8, 20, 22, 11]):
        rs.column_dimensions[c].width = w
    dv = DataValidation(type="list", formula1='"Título,Imprescindible,Importante,Extra"', allow_blank=True)
    rs.add_data_validation(dv)
    for i, (kw, lvl, w, where) in enumerate(KEYWORDS):
        r = 5 + i
        for col, val in ((2, kw), (3, lvl), (4, w), (8, where)):
            x = rs.cell(row=r, column=col, value=val)
            x.fill = INPUT
            x.border = BOX
        dv.add(f"C{r}")
        rs.cell(row=r, column=5, value=f'=IF(B{r}="","",IF(ISNUMBER(SEARCH(B{r},CV!$A$3)),"Sí","Falta"))')
        rs.cell(row=r, column=6, value=f'=IF(B{r}="",0,(LEN(CV!$A$3)-LEN(SUBSTITUTE(LOWER(CV!$A$3),LOWER(B{r}),"")))/LEN(B{r}))')
        rs.cell(row=r, column=7, value=f'=IF(B{r}="","",IF(F{r}=0,"Añádela",IF(F{r}>5,"Te pasas: suena a relleno",IF(AND(C{r}="Imprescindible",F{r}<2),"Ponla también en un logro","OK"))))')
        rs.cell(row=r, column=9, value=f'=IF(B{r}="",0,(LEN(CV!$A$6)-LEN(SUBSTITUTE(LOWER(CV!$A$6),LOWER(B{r}),"")))/LEN(B{r}))')
        for col in (5, 6, 7, 9):
            x = rs.cell(row=r, column=col)
            x.fill = CALC
            x.border = BOX
            x.alignment = CENTER
    rs.conditional_formatting.add(f"E5:E{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF, font=Font(bold=True, color="0B7A6B")))
    rs.conditional_formatting.add(f"E5:E{last}", CellIsRule(operator="equal", formula=['"Falta"'], fill=BADF, font=Font(bold=True, color="B3261E")))
    rs.conditional_formatting.add(f"G5:G{last}", FormulaRule(formula=[f'AND(G5<>"OK",G5<>"")'], fill=BADF))
    rs.conditional_formatting.add(f"F5:F{last}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=6, color="7C6CF5"))
    rs.freeze_panes = "B5"

    # ── Bullets ──
    bl = wb.create_sheet("Bullets")
    bl["B2"] = "Constructor de logros: verbo + qué + métrica + cómo"
    bl["B2"].font = TITLE
    bl["B3"] = "Escribe en inglés si la oferta está en inglés. Las cifras, solo reales."
    bl["B3"].font = MUTE
    head_row(bl, 5, ["Verbo (pasado)", "Qué hiciste (con la palabra clave)", "Métrica o alcance", "Cómo / con qué", "Bullet resultante", "Caracteres", "¿Número?", "Revisión"], col0=2)
    for c, w in zip("ABCDEFGHI", [3, 14, 42, 34, 30, 70, 10, 10, 26]):
        bl.column_dimensions[c].width = w
    examples = [
        ("Launched", "9 lifecycle journeys in Klaviyo (welcome, onboarding, cart recovery, win-back)", "lifting email-attributed revenue from 14% to 22% of online sales in 12 months", ""),
        ("Cut", "90-day churn of first-time buyers", "from 61% to 52%", "with a retention journey triggered by product category and purchase date"),
        ("Ran", "24 A/B tests on subject lines, timing and offers, documenting every result", "and rolled out 9 winners as the new default", ""),
        ("Rebuilt", "customer segmentation in HubSpot CRM", "from 3 to 11 behaviour-based segments", "with SQL exports"),
        ("Responsable de", "las campañas de email", "", ""),
    ]
    for i in range(12):
        r = 6 + i
        ex = examples[i] if i < len(examples) else ("", "", "", "")
        for j, v in enumerate(ex):
            x = bl.cell(row=r, column=2 + j, value=v or None)
            x.fill = INPUT
            x.border = BOX
            x.alignment = WRAP
        bl.cell(row=r, column=6, value=f'=IF(B{r}="","",TRIM(B{r}&" "&C{r}&IF(D{r}="",""," "&D{r})&IF(E{r}="",""," "&E{r}))&".")')
        bl.cell(row=r, column=7, value=f'=IF(F{r}="","",LEN(F{r}))')
        bl.cell(row=r, column=8, value=f'=IF(F{r}="","",IF(SUMPRODUCT(--ISNUMBER(SEARCH({{"0","1","2","3","4","5","6","7","8","9"}},F{r})))>0,"Sí","No"))')
        bl.cell(row=r, column=9, value=f'=IF(F{r}="","",IF(OR(LEFT(B{r},11)="Responsable",LEFT(B{r},11)="Responsible",LEFT(B{r},7)="Helped "),"Empieza por un verbo de acción",IF(H{r}="No","Añade una cifra o el alcance",IF(G{r}>220,"Recórtalo (máx. 220)","OK"))))')
        for col in (6, 7, 8, 9):
            x = bl.cell(row=r, column=col)
            x.fill = CALC
            x.border = BOX
            x.alignment = WRAP
        bl.row_dimensions[r].height = 44
    bl.conditional_formatting.add("I6:I17", FormulaRule(formula=['AND(I6<>"OK",I6<>"")'], fill=BADF))
    bl.conditional_formatting.add("I6:I17", CellIsRule(operator="equal", formula=['"OK"'], fill=OKF))

    # ── Checklist ──
    ck = wb.create_sheet("Checklist")
    ck["B2"] = "Checklist ATS · 30 comprobaciones"
    ck["B2"].font = TITLE
    ck["B3"] = "Hecho:"
    ck["C3"] = '=COUNTIF(E6:E35,"Sí")/30'
    ck["C3"].number_format = "0%"
    ck["C3"].font = Font(bold=True, size=14, color="0F9D8A")
    ck["C3"].fill = CALC
    head_row(ck, 5, ["#", "Bloque", "Comprobación", "¿Hecho?"], col0=2)
    for c, w in zip("ABCDE", [3, 5, 12, 100, 10]):
        ck.column_dimensions[c].width = w
    dvc = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ck.add_data_validation(dvc)
    for i, (blq, txt) in enumerate(CHECKS):
        r = 6 + i
        ck.cell(row=r, column=2, value=i + 1)
        ck.cell(row=r, column=3, value=blq)
        ck.cell(row=r, column=4, value=txt).alignment = WRAP
        x = ck.cell(row=r, column=5, value="No")
        x.fill = INPUT
        x.alignment = CENTER
        dvc.add(f"E{r}")
    ck.conditional_formatting.add("B6:E35", FormulaRule(formula=['$E6="Sí"'], fill=OKF))

    # ── Oferta (texto de referencia) ──
    of = wb.create_sheet("Oferta")
    of["A1"] = "La oferta del ejemplo (INVENTADA). Pega aquí la tuya para tenerla a mano."
    of["A1"].font = TITLE
    of["A3"] = JOB_AD
    of["A3"].alignment = WRAP
    of["A3"].fill = INPUT
    of.column_dimensions["A"].width = 130
    of.row_dimensions[3].height = 420

    wb.move_sheet("Resultado", offset=-1)
    wb.save(OUT / "escaner-palabras-clave.xlsx")


# ── Word ──
def set_font(doc, name="Calibri", size=10.5):
    st = doc.styles["Normal"]
    st.font.name = name
    st.font.size = Pt(size)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), name)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2)
        s.top_margin = s.bottom_margin = Cm(1.6)
    for lvl, size_ in (("Heading 1", 12), ("Title", 20)):
        h = doc.styles[lvl]
        h.font.name = name
        h.font.size = Pt(size_)
        h.font.bold = True
        h.font.color.rgb = RGBColor(0x1F, 0x2A, 0x44)


def bottom_border(p):
    ppr = p._p.get_or_add_pPr()
    b = OxmlElement("w:pBdr")
    e = OxmlElement("w:bottom")
    e.set(qn("w:val"), "single")
    e.set(qn("w:sz"), "6")
    e.set(qn("w:space"), "1")
    e.set(qn("w:color"), "9AA3B5")
    b.append(e)
    ppr.append(b)


def section(doc, title):
    p = doc.add_paragraph(title.upper(), style="Heading 1")
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(3)
    bottom_border(p)


def para(doc, text, bold=False, italic=False, size=None, after=2):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.bold = bold
    r.italic = italic
    if size:
        r.font.size = Pt(size)
    p.paragraph_format.space_after = Pt(after)
    return p


def bullet(doc, text):
    p = doc.add_paragraph(text, style="List Bullet")
    p.paragraph_format.space_after = Pt(1)
    return p


def build_cv(path, c, template=False):
    doc = Document()
    set_font(doc)
    t = doc.add_paragraph(c["name"], style="Title")
    t.paragraph_format.space_after = Pt(0)
    para(doc, c["title"], bold=True, size=12, after=0)
    para(doc, c["contact"], after=4)
    section(doc, "Summary")
    para(doc, c["summary"])
    section(doc, "Skills")
    for k, v in c["skills"]:
        p = doc.add_paragraph()
        r = p.add_run(f"{k}: ")
        r.bold = True
        p.add_run(v)
        p.paragraph_format.space_after = Pt(1)
    section(doc, "Experience")
    for title, co, loc, dates, bullets in c["jobs"]:
        p = doc.add_paragraph()
        r = p.add_run(title)
        r.bold = True
        p.add_run(f" — {co}")
        p.paragraph_format.space_after = Pt(0)
        para(doc, f"{loc} | {dates}", italic=True, after=1)
        for b in bullets:
            bullet(doc, b)
    section(doc, "Education")
    for a, b, y in c["education"]:
        p = doc.add_paragraph()
        p.add_run(a).bold = True
        p.add_run(f" — {b} | {y}")
    section(doc, "Certifications")
    for x in c["certs"]:
        bullet(doc, x)
    if template:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(14)
        r = p.add_run("Borra esta nota antes de enviar. Plantilla ATS (45 MIN CHALLENGE · ActiveXRemote): una columna, sin tablas, sin encabezado ni pie, títulos con el estilo «Título 1», viñetas estándar. Cambia la fuente si quieres (Calibri, Arial, Garamond), no la estructura. Exporta a PDF desde Archivo › Descargar › PDF (Docs) o Archivo › Guardar como › PDF (Word).")
        r.italic = True
        r.font.size = Pt(8.5)
        r.font.color.rgb = RGBColor(0x88, 0x88, 0x88)
    doc.core_properties.title = f"{c['name']} — CV"
    doc.core_properties.author = c["name"].title()
    doc.save(path)


TEMPLATE_CV = {
    "name": "NOMBRE APELLIDO",
    "title": "[Título exacto del puesto de la oferta] · [Especialidad 1] & [Especialidad 2]",
    "contact": "[Ciudad, País] (remote, [zona horaria]) · [email] · [teléfono con prefijo] · linkedin.com/in/[tu-url]",
    "summary": "[Puesto o especialidad] with [X] years in [sector]. I [lo que haces, con 2–3 palabras clave imprescindibles de la oferta]. [Una prueba: logro principal con cifra real]. [Herramientas clave de la oferta que dominas]. [Idiomas].",
    "skills": [
        ("[Área 1]", "[palabra clave], [palabra clave], [palabra clave] (como aparecen en la oferta)"),
        ("Tools", "[herramienta], [herramienta], [herramienta]"),
        ("[Área 2]", "[palabra clave], [palabra clave]"),
        ("Languages", "[idioma (nivel)], [idioma (nivel, certificado)]"),
    ],
    "jobs": [
        ("[Cargo]", "[Empresa] ([qué es, tamaño])", "[Ciudad, País]", "MM/AAAA – Present", [
            "[Verbo en pasado] + [qué, con palabra clave] + [métrica: de X a Y / en Z meses] + [cómo, con qué herramienta].",
            "[Verbo] + [qué] + [métrica].",
            "[Verbo] + [qué] + [métrica].",
            "[Verbo] + [qué] + [alcance: nº de personas, mercados, presupuesto] .",
        ]),
        ("[Cargo]", "[Empresa]", "[Ciudad, País]", "MM/AAAA – MM/AAAA", [
            "[Verbo] + [qué] + [métrica].",
            "[Verbo] + [qué] + [métrica].",
        ]),
    ],
    "education": [("[Título]", "[Universidad o centro]", "[Año]")],
    "certs": ["[Nombre exacto de la credencial] — [Emisor], [año]", "[Credencial en curso] — [Emisor] (in progress, expected [mes año])"],
}


# ── Prompts ──
P_KEYWORDS = """Eres reclutador/a técnico para puestos en remoto. Te pego una oferta.

1. Extrae las palabras clave que alguien buscaría en el ATS para este puesto, tal como aparecen escritas (respeta mayúsculas, guiones y siglas).
2. Clasifícalas: Título (el nombre del puesto), Imprescindible (requisitos y responsabilidades centrales), Importante (herramientas y métodos que repite), Extra (nice to have y rasgos).
3. Para cada una: nivel, peso (Título 3, Imprescindible 3, Importante 2, Extra 1) y dónde aparece en la oferta.
4. Añade sinónimos o siglas que la oferta use para lo mismo («A/B testing» y «experimentation»).
5. Devuélvelo como tabla separada por TABULADORES con columnas: Palabra clave · Nivel · Peso · Dónde. Máximo 25 filas, ordenadas por peso.

No inventes palabras que no estén en la oferta.

OFERTA:
[pega aquí la oferta entera]"""

P_BULLETS = """Reescribe estos bullets de mi experiencia para la oferta de [puesto] en [empresa].

Fórmula: verbo de acción en pasado + qué hice (con una palabra clave de la oferta, escrita igual) + métrica o alcance + cómo o con qué.
Reglas:
1. Usa SOLO los datos que te doy. Si falta una cifra, escribe [CIFRA] y pregúntame al final; nunca la inventes.
2. Máximo 220 caracteres por bullet. Sin «Responsible for», «Helped», «Worked on».
3. Una palabra clave imprescindible por bullet como mucho; que suene natural.
4. Devuélveme cada bullet en dos versiones: la más fuerte y una más sobria.

Palabras clave imprescindibles de la oferta: [pega la lista]
Mis bullets actuales y lo que sé de cada uno (cifras, herramientas, alcance):
[pega aquí]"""

P_SUMMARY = """Con mi CV y la oferta, escribe:
1. El titular bajo mi nombre: el título exacto de la oferta + mis 2 especialidades (máx. 80 caracteres).
2. Un resumen de 3–4 líneas (máx. 400 caracteres) en primera persona implícita, con 4–6 palabras clave imprescindibles escritas como en la oferta, un logro con cifra real y mis idiomas.
3. La sección Skills en 3–4 líneas agrupadas (Área: palabras separadas por comas), solo con lo que mi CV demuestra.
Si una palabra clave imprescindible no aparece en mi experiencia, no la pongas: dime cuál es y qué podría hacer para tenerla de verdad.

CV: [pega el texto]
OFERTA: [pega la oferta]"""

P_TAILOR = """Adapta mi CV maestro a esta oferta en 20 minutos de trabajo mío. No reescribas el CV entero.

Dame, en este orden:
1. Las 5 palabras clave imprescindibles que faltan o están flojas en mi CV, y en qué línea concreta de mi experiencia encajan de verdad.
2. El titular y el resumen adaptados.
3. Qué 3 bullets subir arriba en cada puesto y cuáles quitar si no cabe en una página.
4. Las palabras de la oferta que NO debo poner porque mi CV no las demuestra.
5. El nombre del archivo: Nombre-Apellido-CV-[Puesto].pdf

CV maestro: [pega]
OFERTA: [pega]"""

P_HONESTY = """Revisa mi CV final como lo haría quien recluta en la segunda ronda.
1. Marca cualquier frase que suene a relleno de palabras clave o a texto escrito por IA genérica.
2. Marca cada cifra y dime qué pregunta me harían en la entrevista sobre ella.
3. Dime si alguna palabra clave aparece más de 5 veces.
4. Comprueba fechas, cargos y formato de fechas: ¿todo es coherente?
5. Dime qué 3 cosas quitarías para que se lea mejor en 7 segundos.

CV: [pega]"""

PROMPTS_MD = f"""# Prompts · CV que supera el ATS (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega → Lifecycle Marketing Manager en Quillo. Cambia lo que va entre [corchetes].
Funcionan en Claude (recomendado: un Proyecto «CV» con tu CV maestro como archivo), ChatGPT o Gemini.

## 1. Palabras clave de la oferta (para la pestaña Resultado del escáner)
```
{P_KEYWORDS}
```

## 2. Bullets con la fórmula verbo + qué + métrica
```
{P_BULLETS}
```

## 3. Titular, resumen y Skills
```
{P_SUMMARY}
```

## 4. Adaptar el CV a cada oferta (rutina de 20 minutos)
```
{P_TAILOR}
```

## 5. Revisión de honestidad antes de enviar
```
{P_HONESTY}
```

## Recordatorios
- Ningún escáner es el ATS de la empresa. El Match Rate de Jobscan es su propia medida: te dice si tus palabras coinciden con las de la oferta, no si te llamarán.
- Las cifras, solo reales. Te las preguntarán.
- Nada de texto en blanco ni palabras escondidas: se ve al seleccionar el texto y descarta al momento.
"""


def build_checklist_md():
    lines = ["# Checklist ATS · 30 comprobaciones (45 MIN CHALLENGE · PRO)", "", "Caso de EJEMPLO inventado: Dani Ortega → Lifecycle Marketing Manager en Quillo.", ""]
    cur = None
    for i, (b, txt) in enumerate(CHECKS, start=1):
        if b != cur:
            lines += ["", f"## {b}"]
            cur = b
        lines.append(f"- [ ] {i}. {txt}")
    lines += [
        "",
        "## La prueba del texto plano (2 minutos)",
        "1. Abre tu CV (PDF o Word) y selecciona todo: ⌘A / Ctrl+A. Copia.",
        "2. Pega en un editor sin formato: TextEdit › Formato › Convertir a texto normal (⇧⌘T) en Mac, o el Bloc de notas en Windows.",
        "3. Léelo de arriba abajo. Si las columnas se mezclan, faltan tu nombre o tu email, salen símbolos raros o las fechas quedan separadas de su puesto, un parser lo verá igual.",
        "4. Arregla el formato, no el texto plano.",
        "",
        "## Qué rompe a los parsers (según la documentación de los propios ATS)",
        "- Greenhouse: tablas, encabezados y pies; nombre o contacto dentro de encabezado, pie o cuadro de texto; gráficos, fotos o WordArt; CV subido como imagen; varias columnas; letras separadas por espacios. No analiza archivos de más de 2,5 MB. Recomienda subir un PDF.",
        "- Lever: no puede leer texto de imágenes (JPG, PNG). Lee Word (.docx), PDF, RTF, HTML y ODF.",
        "- Workday: «los resultados del análisis pueden variar según el formato y el orden de las palabras»; recomienda CVs sin imágenes ni estilos basados en imágenes.",
        "",
        "## Lo que descarta de verdad",
        "- Las preguntas eliminatorias del formulario (permiso de trabajo, años, idioma, ubicación): un ATS como Workday puede rechazar automáticamente si la respuesta cumple la regla de descarte configurada.",
        "- Y quien recluta, cuando busca por palabras clave y tu CV no las tiene escritas.",
        "- La puntuación de un escáner no decide nada por sí sola ni garantiza una entrevista.",
        "",
        "Fuentes comprobadas el 04/12/2026: support.greenhouse.io (Unsuccessful resume parse; Supported formats), help.lever.co (Understanding Resume Parsing), doc.workday.com (Recruiting), jobscan.co/resume-scanner.",
    ]
    (OUT / "checklist-ats.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def build_verbs_csv():
    with open(OUT / "banco-verbos-logros.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Verbo (EN)", "Equivalente (ES)", "Tipo de logro", "Plantilla"])
        for en, es, kind in VERBS:
            w.writerow([en, es, kind, f"{en} [qué, con la palabra clave] [de X a Y / en Z meses] [con qué o cómo]."])


if __name__ == "__main__":
    build_xlsx()
    build_cv(OUT / "cv-ejemplo-dani-ortega.docx", CV_AFTER)
    build_cv(OUT / "plantilla-cv-ats.docx", TEMPLATE_CV, template=True)
    (OUT / "prompts-cv-ats.md").write_text(PROMPTS_MD, encoding="utf-8")
    build_checklist_md()
    build_verbs_csv()
    b, cb = coverage(CV_BEFORE_PLAIN)
    a, ca = coverage(CV_AFTER_TEXT)
    print(f"Cobertura ponderada: antes {b:.0%} · después {a:.0%}")
    print("Faltan después:", [k for k, n in ca if n == 0])
    print("Antes aparecen:", [k for k, n in cb if n > 0])
    print("Exceso (>5):", [(k, n) for k, n in ca if n > 5])
    print("Generado en", OUT)
    for p in sorted(OUT.iterdir()):
        print(" ", p.name, p.stat().st_size)
