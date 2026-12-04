#!/usr/bin/env python3
"""
Genera los descargables del challenge «LinkedIn que aparece en las búsquedas
de los reclutadores» (Remote Professional, versión PRO) en
private/challenges/linkedin-reclutadores/.

    python3 scripts/challenges/linkedin-reclutadores/build.py

Caso de EJEMPLO, inventado: Irene Salas, Product Designer ficticia en
Valencia que busca remoto en empresas SaaS de la UE. Las cinco ofertas son de
empresas inventadas (Lumbra, Vectra Cloud, Hilo Payments, Brote Health y Orbe
Analytics); cualquier parecido es casual. Los datos coinciden con el vídeo
(src/lib/challenges/videos/linkedin-reclutadores.ts).

Archivos:
  1. perfil-reclutadores.xlsx              Palabras clave, titular, aptitudes y medición, con fórmulas.
  2. guia-linkedin-recruiter.docx          Cómo busca Recruiter y qué hacer en cada campo.
  3. prompts-proyecto-claude.md            Instrucciones del proyecto + 6 prompts.
  4. titulos-estandar-por-rol.csv          Título interno o creativo → título estándar en inglés.
  5. portada-linkedin-1584x396.png         Portada de ejemplo del caso.
  6. plantilla-zonas-seguras-1584x396.png  Guía de zonas seguras para importar en Canva.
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
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "linkedin-reclutadores"
OUT.mkdir(parents=True, exist_ok=True)

TODAY = dt.date(2026, 12, 4)

# ── El caso (inventado) ───────────────────────────────────
HEADLINE_BEFORE = "Diseñadora UX/UI | Apasionada por crear experiencias increíbles"
HEADLINE = "Senior Product Designer | SaaS B2B | Design Systems · User Research · Figma | 6 años en producto | Remote (EU, CET)"
CARGO = "Senior Product Designer"
OFFERS = [
    ("Lumbra", "Senior Product Designer", "SaaS de RR. HH."),
    ("Vectra Cloud", "Product Designer, Design Systems", "Infraestructura"),
    ("Hilo Payments", "Product Designer (B2B)", "Fintech"),
    ("Brote Health", "Senior UX / Product Designer", "Healthtech"),
    ("Orbe Analytics", "Product Designer", "Analítica"),
]
# palabra clave, presencia en cada oferta (1/0), ¿en el perfil de partida?, ¿imprescindible?
KEYWORDS = [
    ("Figma", [1, 1, 1, 1, 1], "Sí", "Sí"),
    ("Design systems", [1, 1, 1, 1, 1], "No", "Sí"),
    ("B2B SaaS", [1, 0, 1, 1, 1], "No", "Sí"),
    ("User research", [1, 1, 0, 1, 1], "No", "Sí"),
    ("Prototyping", [1, 1, 1, 0, 1], "Sí", "Sí"),
    ("Product discovery", [1, 0, 1, 0, 1], "No", "No"),
    ("Usability testing", [0, 1, 1, 1, 0], "No", "No"),
    ("Interaction design", [1, 0, 0, 1, 1], "Sí", "No"),
    ("Accessibility (WCAG)", [0, 1, 0, 1, 0], "No", "No"),
    ("Stakeholder management", [1, 0, 1, 0, 0], "No", "No"),
    ("Data-informed design", [0, 0, 1, 0, 1], "No", "No"),
    ("Workshop facilitation", [1, 0, 0, 0, 0], "No", "No"),
]
TOP_SKILLS = ["Product Design", "Design Systems", "User Research", "Figma", "Prototyping"]
OTW_TITLES = ["Product Designer", "Senior Product Designer", "UX Designer", "Product Design Lead", "UI/UX Designer"]
CUSTOM_URL = "linkedin.com/in/irene-salas-product"
BOOLEAN = '("Product Designer" OR "UX Designer" OR "Product Design Lead") AND ("design system" OR "design systems") AND Figma NOT (intern OR junior)'

# ── Estilos ───────────────────────────────────────────────
BLUE = "0A66C2"
NAVY = "1F2A44"
INPUT = PatternFill("solid", fgColor="FFF4DC")
CALC = PatternFill("solid", fgColor="F3F2F8")
HEAD = PatternFill("solid", fgColor=NAVY)
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WARNF = PatternFill("solid", fgColor="FFF4DC")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=NAVY)
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = BOX


def box(ws, rng, fill=None):
    for row in ws[rng]:
        for c in row:
            c.border = BOX
            if fill:
                c.fill = fill


def widths(ws, d):
    for k, v in d.items():
        ws.column_dimensions[k].width = v


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    widths(ws, {"A": 4, "B": 110})
    ws["B2"] = "Perfil de LinkedIn para reclutadores · 45 MIN CHALLENGE PRO"
    ws["B2"].font = TITLE
    lines = [
        "Caso de EJEMPLO inventado: Irene Salas, Product Designer en Valencia. Personas, empresas y ofertas son ficticias. Sustitúyelo todo por lo tuyo.",
        "",
        "Celdas amarillas: las rellenas tú. Celdas grises: fórmulas, no las toques.",
        "",
        "1. Palabras clave: pega 5 ofertas en Claude (prompt 1) y copia aquí cada palabra con un 1 en las ofertas que la piden.",
        "   En «¿En mi perfil?» pon Sí o No. La hoja calcula el total, la prioridad y tu cobertura ponderada (C18).",
        "   Si necesitas más filas, insértalas DENTRO del rango 4–15 (encima de la fila 15) para que las fórmulas las incluyan.",
        "2. Titular: escribe tu cargo estándar (C3) y tu titular (C4). La hoja cuenta caracteres, comprueba el límite de 220,",
        "   si empieza por el cargo y cuántas de tus 3 palabras clave más pedidas incluye. Prueba hasta 5 alternativas abajo.",
        "3. Aptitudes: marca si dominas cada palabra clave. La hoja propone tus 5 aptitudes principales (Acerca de) y",
        "   te dice qué aptitudes actuales sobran porque no las pide ninguna oferta.",
        "4. Medición: cada lunes apunta las apariciones en búsquedas (Perfil › Analíticas) y los cargos de quienes te buscan.",
        "   La hoja calcula la variación semanal y la media de 4 semanas.",
        "",
        "Nada de esta hoja automatiza LinkedIn: todo se copia a mano, respetando sus condiciones de uso.",
        "Funciona en Excel y en Google Sheets (Archivo › Importar). En Excel en español las fórmulas se ven traducidas (SI, LARGO, SUMAPRODUCTO…).",
    ]
    for i, l in enumerate(lines, start=4):
        ws.cell(row=i, column=2, value=l).alignment = WRAP

    # ── Palabras clave ──
    kw = wb.create_sheet("Palabras clave")
    widths(kw, {"A": 28, "B": 12, "C": 12, "D": 12, "E": 12, "F": 12, "G": 9, "H": 15, "I": 14, "J": 16})
    kw["A1"] = "Palabras clave de 5 ofertas · ejemplo inventado"
    kw["A1"].font = TITLE
    kw["A2"] = "1 = la oferta la pide · 0 = no. «¿En mi perfil?»: Sí / No. «¿Imprescindible?»: sale en requisitos."
    header(kw, 3, ["Palabra clave"] + [o[0] for o in OFFERS] + ["Total", "¿En mi perfil?", "Prioridad", "¿Imprescindible?"])
    dv_yn = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    dv_01 = DataValidation(type="whole", operator="between", formula1="0", formula2="1", allow_blank=True)
    kw.add_data_validation(dv_yn)
    kw.add_data_validation(dv_01)
    for i, (k, m, mine, must) in enumerate(KEYWORDS):
        r = 4 + i
        kw.cell(row=r, column=1, value=k).fill = INPUT
        for j, v in enumerate(m):
            c = kw.cell(row=r, column=2 + j, value=v)
            c.fill = INPUT
            c.alignment = CENTER
            dv_01.add(c)
        kw.cell(row=r, column=7, value=f"=SUM(B{r}:F{r})").fill = CALC
        c = kw.cell(row=r, column=8, value=mine)
        c.fill = INPUT
        c.alignment = CENTER
        dv_yn.add(c)
        kw.cell(row=r, column=9, value=f'=IF(A{r}="","",IF(H{r}="Sí","—",IF(G{r}>=3,"Añadir ya","Después")))').fill = CALC
        c = kw.cell(row=r, column=10, value=must)
        c.fill = INPUT
        c.alignment = CENTER
        dv_yn.add(c)
    box(kw, "A3:J15")
    for col in "GI":
        for r in range(4, 16):
            kw[f"{col}{r}"].alignment = CENTER
    kw.conditional_formatting.add("I4:I15", CellIsRule(operator="equal", formula=['"Añadir ya"'], fill=BADF))
    kw.conditional_formatting.add("I4:I15", CellIsRule(operator="equal", formula=['"Después"'], fill=WARNF))
    kw.conditional_formatting.add("H4:H15", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    kw["A17"] = "Resultados"
    kw["A17"].font = BOLD
    rows = [
        ("Cobertura ponderada de tu perfil", '=IFERROR(SUMPRODUCT(G4:G15,--(H4:H15="Sí"))/SUM(G4:G15),0)', "0%"),
        ("Cobertura si añades las «Añadir ya»", '=IFERROR(SUMPRODUCT(G4:G15,--((H4:H15="Sí")+(I4:I15="Añadir ya")>0))/SUM(G4:G15),0)', "0%"),
        ("Palabras clave «Añadir ya»", '=COUNTIF(I4:I15,"Añadir ya")', "0"),
        ("Imprescindibles que te faltan", '=COUNTIFS(J4:J15,"Sí",H4:H15,"No")', "0"),
        ("Objetivo de cobertura", 0.8, "0%"),
        ("¿Llegas al objetivo?", '=IF(C18>=C22,"Sí","Todavía no")', "@"),
    ]
    for i, (lab, f, fmt) in enumerate(rows):
        r = 18 + i
        kw.cell(row=r, column=1, value=lab)
        kw.merge_cells(start_row=r, start_column=1, end_row=r, end_column=2)
        c = kw.cell(row=r, column=3, value=f)
        c.number_format = fmt
        c.fill = INPUT if isinstance(f, float) else CALC
        c.font = BOLD
    box(kw, "A18:C23")
    kw.conditional_formatting.add("C18", CellIsRule(operator="lessThan", formula=["$C$22"], fill=BADF))
    kw.conditional_formatting.add("C18", CellIsRule(operator="greaterThanOrEqual", formula=["$C$22"], fill=OKF))
    kw["E17"] = "Ofertas analizadas (empresas inventadas)"
    kw["E17"].font = BOLD
    for i, (co, role, sec) in enumerate(OFFERS):
        kw.cell(row=18 + i, column=5, value=co)
        kw.cell(row=18 + i, column=6, value=role)
        kw.cell(row=18 + i, column=9, value=sec)
    ch = BarChart()
    ch.type = "bar"
    ch.title = "En cuántas ofertas sale cada palabra"
    ch.y_axis.title = "Ofertas (de 5)"
    ch.add_data(Reference(kw, min_col=7, min_row=3, max_row=15), titles_from_data=True)
    ch.set_categories(Reference(kw, min_col=1, min_row=4, max_row=15))
    ch.height, ch.width = 9, 16
    ch.legend = None
    kw.add_chart(ch, "L3")
    kw.freeze_panes = "B4"

    # ── Titular ──
    ti = wb.create_sheet("Titular")
    widths(ti, {"A": 4, "B": 34, "C": 100, "D": 12, "E": 12})
    ti["B1"] = "Titular · contador y comprobaciones"
    ti["B1"].font = TITLE
    ti["B3"], ti["C3"] = "Cargo estándar (como lo busca el reclutador)", CARGO
    ti["B4"], ti["C4"] = "Tu titular (máx. 220)", HEADLINE
    ti["C3"].fill = ti["C4"].fill = INPUT
    ti["C4"].alignment = WRAP
    checks = [
        ("Caracteres", "=LEN(C4)"),
        ("Estado", '=IF(LEN(C4)<=220,"OK","Recorta "&LEN(C4)-220)'),
        ("Empieza por el cargo", '=IF(LEFT(C4,LEN(C3))=C3,"Sí","No: pon el cargo delante")'),
        ("Top 3 palabras clave incluidas", "=SUMPRODUCT(--ISNUMBER(SEARCH('Palabras clave'!A4:A6,C4)))&\" de 3\""),
        ("Menciona remoto", '=IF(ISNUMBER(SEARCH("remote",C4)),"Sí",IF(ISNUMBER(SEARCH("remoto",C4)),"Sí","No"))'),
        ("Palabras vacías", '=IF(SUMPRODUCT(--ISNUMBER(SEARCH({"apasionad","ninja","gurú","proactiv","motivad"},C4)))>0,"Quítalas","Ninguna")'),
    ]
    for i, (lab, f) in enumerate(checks):
        r = 5 + i
        ti.cell(row=r, column=2, value=lab)
        c = ti.cell(row=r, column=3, value=f)
        c.fill = CALC
        c.font = BOLD
    box(ti, "B3:C10")
    ti.conditional_formatting.add("C6", FormulaRule(formula=['LEFT(C6,2)="OK"'], fill=OKF))
    ti.conditional_formatting.add("C6", FormulaRule(formula=['LEFT(C6,2)<>"OK"'], fill=BADF))
    ti["B12"] = "Prueba alternativas (pega las de Claude)"
    ti["B12"].font = BOLD
    header(ti, 13, ["Alternativa", "Titular", "Caracteres", "Estado"], col0=2)
    alts = [
        HEADLINE_BEFORE,
        "Senior Product Designer | B2B SaaS | Design Systems, User Research, Figma | Remote (EU)",
        "Product Designer / UX Designer | SaaS B2B | Design Systems · Figma | Remote (CET)",
        "",
        "",
    ]
    for i, a in enumerate(alts):
        r = 14 + i
        ti.cell(row=r, column=2, value=("Antes (caso)" if i == 0 else f"Alternativa {i}"))
        c = ti.cell(row=r, column=3, value=a)
        c.fill = INPUT
        ti.cell(row=r, column=4, value=f'=IF(C{r}="","",LEN(C{r}))').fill = CALC
        ti.cell(row=r, column=5, value=f'=IF(C{r}="","",IF(LEN(C{r})<=220,"OK","Largo"))').fill = CALC
    box(ti, "B13:E18")
    ti["B20"] = "Fórmula: [Cargo estándar en inglés] | [Sector] | [3 palabras clave] | [Prueba: años o logro] | [Remote (zona horaria)]"

    # ── Aptitudes ──
    ap = wb.create_sheet("Aptitudes")
    widths(ap, {"A": 28, "B": 14, "C": 14, "D": 12, "E": 22, "F": 4, "G": 28, "H": 16, "I": 14})
    ap["A1"] = "Aptitudes · principales y las que sobran"
    ap["A1"].font = TITLE
    header(ap, 3, ["Aptitud (nombre de LinkedIn)", "Ofertas (de 5)", "¿La dominas?", "Puntos", "¿Principal? (top 5)"])
    # «B2B SaaS» es un sector, no una aptitud: va en el titular, no aquí.
    skills = [("Product Design", 5, "Sí")] + [(k, None, "Sí" if k not in ("Workshop facilitation", "Stakeholder management") else "No") for k, *_ in KEYWORDS if k != "B2B SaaS"]
    last = 3 + len(skills)
    for i, (s, fixed, dom) in enumerate(skills):
        r = 4 + i
        ap.cell(row=r, column=1, value=s).fill = INPUT
        if fixed is None:
            f = f"=IFERROR(INDEX('Palabras clave'!$G$4:$G$15,MATCH(A{r},'Palabras clave'!$A$4:$A$15,0)),0)"
            ap.cell(row=r, column=2, value=f).fill = CALC
        else:
            ap.cell(row=r, column=2, value=fixed).fill = INPUT
        c = ap.cell(row=r, column=3, value=dom)
        c.fill = INPUT
        # puntos: frecuencia si la dominas; el desempate por orden de la lista
        ap.cell(row=r, column=4, value=f'=IF(C{r}="Sí",B{r}+(100-ROW())/1000,0)').fill = CALC
        ap.cell(row=r, column=5, value=f'=IF(D{r}=0,"",IF(RANK(D{r},$D$4:$D${last})<=5,"Sí · n.º "&RANK(D{r},$D$4:$D${last}),""))').fill = CALC
    dv3 = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ap.add_data_validation(dv3)
    dv3.add(f"C4:C{last}")
    box(ap, f"A3:E{last}")
    ap.conditional_formatting.add(f"E4:E{last}", FormulaRule(formula=['LEFT(E4,2)="Sí"'], fill=OKF))
    for r in range(4, last + 1):
        ap[f"D{r}"].number_format = "0.0"
    ap["G2"] = "Tus aptitudes actuales: ¿las pide alguna oferta?"
    ap["G2"].font = BOLD
    header(ap, 3, ["Aptitud actual", "Ofertas que la piden", "Acción"], col0=7)
    current = ["Figma", "Prototyping", "Interaction design", "Photoshop", "Microsoft Office", "Trabajo en equipo", "Illustrator", "", "", ""]
    for i, s in enumerate(current):
        r = 4 + i
        ap.cell(row=r, column=7, value=s).fill = INPUT
        ap.cell(row=r, column=8, value=f"=IF(G{r}=\"\",\"\",IFERROR(INDEX('Palabras clave'!$G$4:$G$15,MATCH(G{r},'Palabras clave'!$A$4:$A$15,0)),0))").fill = CALC
        ap.cell(row=r, column=9, value=f'=IF(G{r}="","",IF(H{r}=0,"Quitar","Mantener"))').fill = CALC
    box(ap, "G3:I13")
    ap.conditional_formatting.add("I4:I13", CellIsRule(operator="equal", formula=['"Quitar"'], fill=BADF))
    ap["A19"] = "Recuerda: en LinkedIn, elige el nombre de aptitud que te propone al escribir y asóciala a los puestos donde la usaste."

    # ── Medición ──
    me = wb.create_sheet("Medición")
    widths(me, {"A": 7, "B": 14, "C": 13, "D": 10, "E": 46, "F": 13, "G": 16, "H": 14})
    me["A1"] = "Medición semanal · Perfil › Analíticas › Apariciones en búsquedas"
    me["A1"].font = TITLE
    me["A2"] = "Apunta cada lunes el dato de los últimos 7 días. Semana 0 = ejemplo del caso (sustitúyelo por el tuyo)."
    header(me, 4, ["Semana", "Fecha (lunes)", "Apariciones", "Var.", "Cargos de quienes te buscan", "Media 4 sem.", "¿Hay reclutadores?", "Resume Worded"])
    for w in range(13):
        r = 5 + w
        me.cell(row=r, column=1, value=w).alignment = CENTER
        if w == 0:
            c = me.cell(row=r, column=2, value=TODAY)
            c.fill = INPUT
        else:
            c = me.cell(row=r, column=2, value=f"=B{r-1}+7")
            c.fill = CALC
        c.number_format = "DD/MM/YYYY"
        me.cell(row=r, column=3, value=9 if w == 0 else None).fill = INPUT
        d = me.cell(row=r, column=4, value=None if w == 0 else f'=IF(OR(C{r}="",C{r-1}=""),"",(C{r}-C{r-1})/MAX(C{r-1},1))')
        d.fill = CALC
        d.number_format = "0%"
        me.cell(row=r, column=5, value="Diseñador gráfico, Estudiante, Desarrollador front-end" if w == 0 else None).fill = INPUT
        f = me.cell(row=r, column=6, value=None if w < 3 else f'=IF(COUNT(C{r-3}:C{r})<4,"",AVERAGE(C{r-3}:C{r}))')
        f.fill = CALC
        f.number_format = "0.0"
        g = me.cell(row=r, column=7, value="No" if w == 0 else None)
        g.fill = INPUT
        me.cell(row=r, column=8, value=54 if w == 0 else None).fill = INPUT
    dv4 = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    me.add_data_validation(dv4)
    dv4.add("G5:G17")
    box(me, "A4:H17")
    me["A19"] = "Lectura"
    me["A19"].font = BOLD
    me["A20"] = "Semanas con reclutadores entre quienes te buscan"
    me["E20"] = '=COUNTIF(G5:G17,"Sí")'
    me["A21"] = "Mejor semana (apariciones)"
    me["E21"] = "=IF(COUNT(C5:C17)=0,\"\",MAX(C5:C17))"
    me["A22"] = "Diagnóstico"
    me["E22"] = '=IF(COUNT(C5:C17)<2,"Apunta al menos 2 semanas",IF(COUNTIF(G5:G17,"Sí")=0,"Revisa cargo y aptitudes: no te encuentran reclutadores","Vas bien: sigue midiendo"))'
    for r in (20, 21, 22):
        me[f"E{r}"].fill = CALC
        me[f"E{r}"].font = BOLD
    me["A24"] = "Las cifras de LinkedIn cambian por semana y dependen de tu actividad: mira la tendencia de 4 semanas, no un dato suelto."
    ch2 = BarChart()
    ch2.title = "Apariciones en búsquedas por semana"
    ch2.add_data(Reference(me, min_col=3, min_row=4, max_row=17), titles_from_data=True)
    ch2.set_categories(Reference(me, min_col=1, min_row=5, max_row=17))
    ch2.height, ch2.width = 8, 16
    ch2.legend = None
    me.add_chart(ch2, "J4")

    path = OUT / "perfil-reclutadores.xlsx"
    wb.save(path)
    return path


# ── Títulos estándar ──────────────────────────────────────
TITLES = [
    # familia, título interno o creativo, título estándar, aptitudes, variantes de búsqueda
    ("Diseño", "Diseñador/a UX/UI", "Product Designer", "Figma; Design Systems; User Research", "UX Designer; UI/UX Designer; Product Design Lead"),
    ("Diseño", "Diseñador/a gráfico/a digital", "Visual Designer", "Figma; Brand Identity; Adobe Creative Cloud", "Graphic Designer; Brand Designer"),
    ("Diseño", "Investigador/a de usuarios", "UX Researcher", "User Research; Usability Testing; Qualitative Research", "User Researcher; Design Researcher"),
    ("Diseño", "Ninja / Rockstar del diseño", "Product Designer", "Figma; Prototyping; Interaction Design", "UX Designer"),
    ("Producto", "Responsable de producto", "Product Manager", "Product Discovery; Roadmapping; Stakeholder Management", "Senior Product Manager; Product Owner"),
    ("Producto", "Dueño/a de producto", "Product Owner", "Scrum; Backlog Management; User Stories", "Product Manager"),
    ("Producto", "Analista funcional", "Business Analyst", "Requirements Gathering; SQL; Process Mapping", "Product Analyst; Systems Analyst"),
    ("Ingeniería", "Programador/a web", "Frontend Developer", "React; TypeScript; CSS", "Frontend Engineer; Software Engineer (Frontend)"),
    ("Ingeniería", "Programador/a back", "Backend Developer", "Node.js; Python; PostgreSQL", "Backend Engineer; Software Engineer"),
    ("Ingeniería", "Desarrollador/a full stack", "Full Stack Developer", "React; Node.js; AWS", "Full Stack Engineer; Software Engineer"),
    ("Ingeniería", "Técnico/a de sistemas", "DevOps Engineer", "Kubernetes; Terraform; CI/CD", "Site Reliability Engineer; Platform Engineer"),
    ("Ingeniería", "Técnico/a QA / tester", "QA Engineer", "Test Automation; Cypress; Manual Testing", "Quality Assurance Engineer; SDET"),
    ("Ingeniería", "Programador/a de apps", "Mobile Developer", "Swift; Kotlin; React Native", "iOS Developer; Android Developer"),
    ("Datos", "Analista de datos jr.", "Data Analyst", "SQL; Power BI; Excel", "Business Intelligence Analyst; Analytics Specialist"),
    ("Datos", "Científico/a de datos", "Data Scientist", "Python; Machine Learning; Statistics", "Machine Learning Engineer; Applied Scientist"),
    ("Datos", "Ingeniero/a de datos", "Data Engineer", "SQL; Airflow; dbt", "Analytics Engineer; Big Data Engineer"),
    ("Marketing", "Responsable de marketing online", "Digital Marketing Manager", "SEO; Google Ads; Marketing Automation", "Growth Marketing Manager; Performance Marketing Manager"),
    ("Marketing", "Community manager", "Social Media Manager", "Content Strategy; Social Media Marketing; Copywriting", "Community Manager; Content Marketing Manager"),
    ("Marketing", "Redactor/a de contenidos", "Content Writer", "Copywriting; SEO Writing; Content Strategy", "Copywriter; Content Marketing Specialist"),
    ("Marketing", "Técnico/a SEO", "SEO Specialist", "Technical SEO; Google Search Console; Keyword Research", "SEO Manager"),
    ("Marketing", "Growth hacker", "Growth Marketing Manager", "Experimentation; Funnel Optimization; Analytics", "Growth Manager"),
    ("Ventas", "Comercial / ejecutivo/a de cuentas", "Account Executive", "B2B Sales; Salesforce; Negotiation", "Sales Executive; Enterprise Account Executive"),
    ("Ventas", "Prospector/a comercial", "Sales Development Representative", "Outbound Prospecting; Cold Calling; HubSpot", "SDR; Business Development Representative"),
    ("Ventas", "Responsable de cuentas", "Customer Success Manager", "Customer Onboarding; Churn Reduction; Gainsight", "Account Manager; Client Success Manager"),
    ("Ventas", "Preventa", "Solutions Engineer", "Technical Demos; Solution Design; SaaS", "Sales Engineer; Pre-Sales Consultant"),
    ("Soporte", "Técnico/a de soporte", "Customer Support Specialist", "Zendesk; Technical Support; Customer Service", "Customer Support Representative; Support Engineer"),
    ("Soporte", "Atención al cliente bilingüe", "Customer Support Specialist", "Customer Service; Intercom; English", "Customer Experience Specialist"),
    ("Operaciones", "Coordinador/a de operaciones", "Operations Manager", "Process Improvement; Project Management; Notion", "Business Operations Manager; Operations Specialist"),
    ("Operaciones", "Asistente de dirección", "Executive Assistant", "Calendar Management; Google Workspace; Travel Coordination", "Virtual Assistant; Chief of Staff (sénior)"),
    ("Operaciones", "Jefe/a de proyecto", "Project Manager", "Agile; Jira; Stakeholder Management", "Program Manager; Delivery Manager"),
    ("Personas", "Técnico/a de selección", "Talent Acquisition Specialist", "Sourcing; Interviewing; Greenhouse", "Recruiter; Technical Recruiter"),
    ("Personas", "Técnico/a de RR. HH.", "HR Generalist", "Employee Relations; HRIS; Onboarding", "People Partner; HR Business Partner"),
    ("Personas", "Responsable de personas", "People Operations Manager", "People Operations; HR Policies; Payroll", "Head of People; HR Manager"),
    ("Finanzas", "Contable", "Accountant", "IFRS; Month-end Close; Reconciliations", "Senior Accountant; Staff Accountant"),
    ("Finanzas", "Controller", "Financial Controller", "FP&A; Budgeting; Reporting", "Finance Manager"),
    ("Finanzas", "Analista financiero/a", "Financial Analyst", "Financial Modeling; Excel; Forecasting", "FP&A Analyst"),
    ("Legal", "Abogado/a de empresa", "Legal Counsel", "Commercial Contracts; GDPR; Corporate Law", "Corporate Counsel; Privacy Counsel"),
    ("Formación", "Formador/a", "Instructional Designer", "E-learning; Articulate 360; Curriculum Design", "Learning Experience Designer; L&D Specialist"),
    ("Formación", "Profesor/a de inglés online", "Online English Teacher", "ESL; Lesson Planning; CEFR", "ESL Teacher; Language Instructor"),
    ("Traducción", "Traductor/a", "Translator", "Localization; CAT Tools; Proofreading", "Localization Specialist; Linguist"),
]


def build_titles_csv():
    path = OUT / "titulos-estandar-por-rol.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Familia", "Título interno o creativo (ejemplo)", "Título estándar que busca el reclutador", "3 aptitudes asociadas", "Variantes de búsqueda"])
        for row in TITLES:
            w.writerow(row)
    return path


# ── Guía ──────────────────────────────────────────────────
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
        shade(c, NAVY)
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


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)

    doc.add_heading("Guía: un perfil de LinkedIn que aparece en las búsquedas de los reclutadores", 0)
    doc.add_paragraph("45 MIN CHALLENGE · Remote Professional · versión PRO · comprobado el 4 de diciembre de 2026")
    note(doc, "Caso de EJEMPLO inventado: Irene Salas, Product Designer en Valencia que busca remoto en empresas SaaS de la UE. Las empresas y ofertas son ficticias. LinkedIn cambia nombres de menús y funciones a menudo: si algo no está donde dice esta guía, busca el nombre del ajuste en la Ayuda de LinkedIn.")

    doc.add_heading("1. Cómo busca un reclutador", 1)
    doc.add_paragraph("La mayoría de reclutadores de empresas internacionales buscan en LinkedIn Recruiter, la versión de pago para selección. Combinan filtros y cada filtro lee un campo concreto de tu perfil. Si el campo no coincide, no sales, por bueno que sea el resto.")
    table(doc, ["Filtro de Recruiter", "Qué lee de tu perfil", "Qué hacer"], [
        ("Job titles (cargos)", "El cargo de tus puestos, sobre todo el actual", "Título estándar del mercado, en inglés. El interno, en la descripción."),
        ("Skills (aptitudes)", "Tu sección de aptitudes", "Las palabras clave de las ofertas como aptitudes, con el nombre que propone LinkedIn, asociadas a tus puestos."),
        ("Locations", "La ubicación de tu perfil", "Tu ciudad real. Nunca «Remote» ni «Worldwide»."),
        ("Keywords", "Todo el perfil (admite booleanas)", "Palabras clave dentro de frases en titular, Acerca de y experiencia."),
        ("Spotlights · Open to work", "Tus preferencias de empleo", "Open to Work activado, con 5 cargos y «En remoto»."),
        ("Years of experience", "Las fechas de tus puestos", "Fechas completas y coherentes; no mezcles prácticas con puestos sin indicarlo."),
        ("Spoken languages", "Tu sección de idiomas", "Añade inglés con su nivel real."),
    ], [4, 5, 7.5])
    note(doc, "Lo dice la propia Ayuda de LinkedIn sobre la relevancia en búsquedas: las palabras clave que describen con precisión tu experiencia ayudan, pero un perfil que parece sobreoptimizado («keyword stuffing») puede verse afectado por los sistemas de detección de spam. Los resultados, además, se personalizan según quién busca y su red.")

    doc.add_heading("2. Saca tus palabras clave de 5 ofertas", 1)
    bullets(doc, [
        "Elige 5 ofertas en remoto en las que encajes de verdad (no aspiracionales).",
        "Pégalas en tu proyecto de Claude con el prompt 1 (prompts-proyecto-claude.md).",
        "Copia la tabla a perfil-reclutadores.xlsx › Palabras clave. Marca con 1 las ofertas que piden cada palabra.",
        "Prioridad: lo que falta y sale en 3 o más ofertas, se añade hoy. Objetivo: cobertura ponderada ≥ 80 %.",
    ])
    table(doc, ["Palabra clave (caso)", "Ofertas", "En el perfil de partida"], [(k, sum(m), mine) for k, m, mine, _ in KEYWORDS], [7, 3, 5])

    doc.add_heading("3. El cargo de tu puesto actual", 1)
    doc.add_paragraph("Es el cambio que más resultados mueve. Si tu empresa usa un título interno («Diseñadora UX/UI», «Técnico de sistemas II», «Ninja de producto»), ponlo en la descripción y usa en el campo Cargo el título estándar que escribe un reclutador internacional. Consulta titulos-estandar-por-rol.csv.")
    bullets(doc, [
        "Perfil › Experiencia › lápiz del puesto › Cargo: título estándar en inglés.",
        "Descripción, primera línea: «Título interno: …».",
        "No inventes seniority: si tu cargo real es junior, no pongas Senior.",
    ])

    doc.add_heading("4. El titular (máximo 220 caracteres)", 1)
    doc.add_paragraph("En un resultado de búsqueda se lee el principio del titular junto a tu nombre. Pon el cargo delante.")
    doc.add_paragraph("Fórmula: [Cargo estándar en inglés] | [Sector o tipo de producto] | [3 palabras clave más pedidas] | [Prueba: años o un logro] | [Remote (zona horaria)]")
    table(doc, ["", "Titular"], [("Antes", HEADLINE_BEFORE), ("Después", f"{HEADLINE} ({len(HEADLINE)} caracteres)")], [3, 13.5])

    doc.add_heading("5. Aptitudes", 1)
    bullets(doc, [
        "Hasta 100 aptitudes. Añade las palabras clave que te faltan: Perfil › Añadir sección › Principal › Añadir aptitudes.",
        "Al escribir, elige el nombre que propone LinkedIn (es el que se filtra), en inglés si tu perfil principal o secundario está en inglés.",
        "Asocia cada aptitud a los puestos donde la usaste.",
        f"Acerca de › Aptitudes principales: hasta 5. Caso: {', '.join(TOP_SKILLS)}.",
        "Quita las que no pide ninguna oferta (la pestaña Aptitudes de la hoja te las marca).",
    ])

    doc.add_heading("6. Acerca de", 1)
    bullets(doc, [
        "Máximo 2.600 caracteres. Lo que cuenta son las 3 primeras líneas (antes de «ver más»): qué haces, para quién y un resultado real.",
        "Después: cómo trabajas (con tus palabras clave en contexto), 3 logros con cifra, herramientas y qué buscas (remoto, zona horaria, tipo de empresa).",
        "Sin listas de palabras sueltas repetidas.",
    ])

    doc.add_heading("7. Open to Work", 1)
    doc.add_paragraph("Perfil › Abierto a › Buscar un nuevo empleo (o Empleos › Preferencias › Open to work).")
    table(doc, ["Campo", "Caso", "Por qué"], [
        ("Cargos", ", ".join(OTW_TITLES), "Son los títulos con los que te buscarán."),
        ("Tipos de lugar de trabajo", "En remoto (y Híbrido si te vale)", "Declara el remoto aquí, no en tu ubicación."),
        ("Ubicaciones (en remoto)", "España; Unión Europea", "Los países desde donde puedes trabajar."),
        ("Fecha de inicio", "Inmediatamente / flexible", "La real."),
        ("Tipos de empleo", "Jornada completa", "Añade contrato o freelance sólo si lo aceptas."),
        ("Visibilidad", "Solo reclutadores", "Visible para quien usa Recruiter, sin marco verde."),
    ], [4, 6, 6.5])
    note(doc, "Visibilidad, según la Ayuda de LinkedIn: «Todos los miembros de LinkedIn» añade el marco #OpenToWork a tu foto y lo ve también la gente de tu empresa actual. «Solo reclutadores» lo ven sólo quienes usan LinkedIn Recruiter; LinkedIn intenta ocultarlo a los reclutadores de tu empresa actual, pero avisa de que no puede garantizar una privacidad total. Si dejas de responder a los InMails de reclutadores, LinkedIn te pedirá que lo confirmes o lo desactivará.")

    doc.add_heading("8. La señal de interés (casi nadie la activa)", 1)
    bullets(doc, [
        "Ajustes y privacidad › Privacidad de datos › Preferencias de búsqueda de empleo › «Señala tu interés a los reclutadores de empresas para las que has creado alertas de empleo»: Sí.",
        "Empleos › crea alertas en tus 10 empresas objetivo (por nombre de empresa y cargo).",
    ])

    doc.add_heading("9. Portada, Destacado, URL y perfil en inglés", 1)
    bullets(doc, [
        "Portada: 1584 × 396 px, PNG o JPG. En escritorio la foto tapa la esquina inferior izquierda; en móvil se recortan los laterales. Lo esencial (cargo y promesa) en el centro-derecha. Usa plantilla-zonas-seguras-1584x396.png como capa guía en Canva y bórrala antes de descargar.",
        "Destacado: tu caso de portfolio (enlace), tu CV en inglés en PDF y una publicación que demuestre criterio.",
        f"URL: linkedin.com/public-profile/settings › Editar tu URL personalizada. Caso: {CUSTOM_URL}.",
        "Perfil en inglés: Ver perfil › Añadir perfil en otro idioma. Quien busca en inglés ve esa versión.",
    ])

    doc.add_heading("10. Compruébate como lo haría un reclutador", 1)
    doc.add_paragraph("Barra de búsqueda › Personas, con una búsqueda booleana y el filtro de ubicación. Comillas para frases exactas; AND, OR y NOT en mayúsculas; paréntesis para agrupar.")
    note(doc, BOOLEAN, fill="EEF4FA")
    doc.add_paragraph("Los resultados dependen de tu red y de tu historial: tómalo como una comprobación orientativa, no como el ranking real de Recruiter. Mira los perfiles que salen arriba y copia lo que hacen bien (cargo, aptitudes, primeras líneas).")

    doc.add_heading("11. Mide cada lunes", 1)
    bullets(doc, [
        "Perfil › Analíticas › Apariciones en búsquedas: el número de los últimos 7 días, dónde apareciste y los cargos de quienes te buscan.",
        "Apúntalo en la pestaña Medición. Mira la media de 4 semanas, no un dato suelto.",
        "Si sube el número pero no aparecen reclutadores ni gente del sector, revisa el cargo y las aptitudes: son los filtros que más pesan.",
    ])

    doc.add_heading("12. Errores que te sacan de las búsquedas", 1)
    table(doc, ["Error", "Arreglo"], [
        ("Cargo creativo o interno («Ninja del diseño»)", "Título estándar en el campo Cargo; el interno en la descripción."),
        ("«Remote» o «Worldwide» como ubicación", "Tu ciudad real; el remoto, en Open to Work."),
        ("Relleno de palabras clave", "Palabras clave en frases y como aptitudes asociadas."),
        ("Open to Work sin cargos o sin remoto", "5 cargos, «En remoto» y ubicaciones en remoto."),
        ("Aptitudes con nombres propios («UX/UI wizard»)", "El nombre que propone LinkedIn."),
        ("Perfil sólo en español para empresas internacionales", "Perfil secundario en inglés."),
        ("Usar extensiones o bots que automatizan LinkedIn", "Todo a mano: incumplen sus condiciones y arriesgan tu cuenta."),
    ], [7, 9.5])

    doc.add_heading("Checklist", 1)
    for c in [
        "Línea base apuntada (apariciones y Resume Worded).",
        "Cobertura de palabras clave ≥ 80 %.",
        "Cargo actual con título estándar.",
        "Titular con el cargo delante y ≤ 220 caracteres.",
        "Aptitudes añadidas, asociadas y 5 principales.",
        "Acerca de con las 3 primeras líneas claras.",
        "Open to Work: 5 cargos, En remoto, visibilidad elegida.",
        "Señal de interés activada y 10 alertas.",
        "Portada, Destacado, URL y perfil en inglés.",
        "Recordatorio de los lunes.",
    ]:
        doc.add_paragraph("☐ " + c)

    path = OUT / "guia-linkedin-recruiter.docx"
    doc.save(path)
    return path


PROJECT_INSTRUCTIONS = """Eres mi especialista en perfiles de LinkedIn para búsquedas de reclutadores (LinkedIn Recruiter). Escribes en el idioma que te pida, con frases cortas, sin emojis y sin adjetivos vacíos («apasionada», «proactiva», «ninja», «gurú»).

QUIÉN SOY
- Cargo estándar al que aspiro: [Senior Product Designer]
- Años de experiencia en ese tipo de puesto: [6]
- Sector o tipo de empresa: [SaaS B2B]
- Ciudad y país reales: [Valencia, España] · Zona horaria: [CET]
- Modalidad: [remoto, empresas de la UE]
- Logros reales y medibles (no inventes otros): [rediseño del alta de clientes: de 9 a 4 pasos; design system de 140 componentes usado por 3 equipos; 18 entrevistas de research por trimestre]

LAS PALABRAS CLAVE
Te pego el texto de varias ofertas reales. Las palabras clave son las que se repiten: herramientas, métodos, tipo de producto y títulos. Trabaja siempre con las mías, en el orden de frecuencia que te dé.

REGLAS
1. Nunca inventes logros, cifras, empresas ni títulos. Si falta un dato, escribe [CORCHETES].
2. Titular: máximo 220 caracteres. Empieza por el cargo estándar en inglés, tal como lo escribe un reclutador en el buscador.
3. Cada palabra clave aparece de forma natural: titular, Acerca de, experiencia y aptitudes. Nada de listas de palabras sueltas repetidas: LinkedIn penaliza el relleno de palabras clave.
4. Acerca de: máximo 2.600 caracteres. Las 3 primeras líneas (lo que se ve antes de «ver más») dicen qué hago, para quién y con qué resultado.
5. Cuenta los caracteres de cada texto y escribe la cifra entre paréntesis al final.
6. Si te pido la versión en inglés, no traduzcas palabra por palabra: escribe como lo haría una persona nativa del sector."""

PROMPTS_MD = f"""# Instrucciones y prompts · Proyecto de Claude «Perfil LinkedIn»

45 MIN CHALLENGE · Remote Professional · LinkedIn que aparece en las búsquedas de los reclutadores.
Caso de EJEMPLO inventado (Irene Salas, Product Designer). Cambia todo lo que va entre [corchetes].

## Cómo montar el proyecto (2 minutos)
1. claude.ai › Proyectos › Crear proyecto › nombre «Perfil LinkedIn».
2. «Instrucciones del proyecto»: pega el bloque de abajo con tus datos reales.
3. Conocimiento del proyecto: sube tu CV actual (PDF) y, cuando la tengas, la hoja perfil-reclutadores.xlsx.
4. Cada tarea, en un chat nuevo dentro del proyecto.
Funciona igual en un Proyecto de ChatGPT o en un Gem de Gemini.

## Instrucciones del proyecto
```
{PROJECT_INSTRUCTIONS}
```

## Prompt 1 · Palabras clave de 5 ofertas
```
Te pego 5 ofertas en las que encajo. Para cada una, extrae:
- Título exacto del puesto.
- Herramientas, métodos y conocimientos que pide (en inglés, como los escribe la oferta).
Después, dame una tabla única con cada palabra clave, en cuántas de las 5 ofertas sale (0–5) y si es «imprescindible» (sale en la sección de requisitos) o «deseable».
Ordénala de más a menos frecuente. Junta sinónimos («Design System» y «design systems»), pero no inventes ninguna.
Añade una columna por oferta con 1 o 0, en el mismo orden en que te las pego, para copiarla a mi hoja.

[OFERTA 1]
[OFERTA 2]
[OFERTA 3]
[OFERTA 4]
[OFERTA 5]
```

## Prompt 2 · Titular
```
Con mis palabras clave (de más a menos frecuente), escribe 5 titulares de LinkedIn de 220 caracteres como máximo.
Fórmula: [Cargo estándar en inglés] | [Sector o tipo de producto] | [3 palabras clave más frecuentes] | [Prueba: años o un logro] | [Remote (zona)].
Variantes: 2 con la fórmula exacta, 1 que meta un logro medible, 1 en menos de 120 caracteres y 1 que nombre dos cargos («Product Designer / UX Designer»).
Para cada uno, dime qué palabras clave cubre y cuántos caracteres tiene.
```

## Prompt 3 · Acerca de (en inglés)
```
Escribe mi sección «Acerca de» en inglés, entre 1.300 y 2.000 caracteres.
Líneas 1–3: qué hago, para quién y un resultado real.
Después: cómo trabajo (3 frases con mis palabras clave en contexto), 3 logros con cifra en viñetas, herramientas, y qué busco (remoto, zona horaria, tipo de empresa).
Termina con una línea de contacto sin enlaces acortados.
Al final, lista qué palabras clave de mi tabla has usado y cuáles faltan.
```

## Prompt 4 · Aptitudes
```
Con mi tabla de palabras clave y mi experiencia, propón:
1. Mis 5 aptitudes principales (las que van en «Acerca de»), en el nombre exacto que usa LinkedIn en inglés.
2. 25 aptitudes más, agrupadas por puesto de mi experiencia, para asociarlas a cada uno.
3. Las aptitudes que tengo ahora y conviene quitar porque no las pide ninguna oferta.
No inventes aptitudes que no aparezcan en mi experiencia.
Mis aptitudes actuales: [pega la lista]
```

## Prompt 5 · Descripción de cada puesto
```
Reescribe la descripción de este puesto para LinkedIn, en inglés, en 600–900 caracteres:
- Primera línea: «Internal title: [título interno]» si es distinto del estándar.
- Una frase de contexto (producto, tamaño del equipo, mercado).
- 3–4 viñetas que empiecen por verbo de acción, con una cifra real cada una si la tengo, y con mis palabras clave en contexto.
- Una última línea «Skills: …» con 5 aptitudes de mi tabla usadas en este puesto.
Puesto: [cargo, empresa, fechas]
Lo que hice (en bruto, en español): [pega notas]
```

## Prompt 6 · Revisión final como reclutador
```
Actúa como reclutador/a técnico de una empresa SaaS europea que contrata en remoto para [cargo].
Te pego mi titular, mi Acerca de, el cargo y la descripción de mis 2 últimos puestos y mis aptitudes.
1. ¿Me encontrarías buscando [cargo] + [2 palabras clave] en LinkedIn Recruiter? ¿Por qué campo sí o no?
2. ¿Qué 3 cosas te harían descartarme en los primeros 10 segundos?
3. Dame 5 cambios concretos, ordenados por impacto. No inventes datos.
[PEGA AQUÍ TU PERFIL]
```

## Búsqueda booleana para comprobarte (buscador › Personas)
```
{BOOLEAN}
```
Operadores en MAYÚSCULAS, comillas para la frase exacta, paréntesis para agrupar. Los resultados dependen de tu red: es orientativo.
"""


def build_prompts():
    path = OUT / "prompts-proyecto-claude.md"
    path.write_text(PROMPTS_MD, encoding="utf-8")
    return path


def font(name, size):
    try:
        return ImageFont.truetype(f"/System/Library/Fonts/Supplemental/{name}", size)
    except OSError:
        return ImageFont.load_default()


def build_banner():
    Wd, Hd = 1584, 396
    img = Image.new("RGB", (Wd, Hd))
    px = img.load()
    a, b, c = (0x14, 0x21, 0x3D), (0x1F, 0x3B, 0x63), (0x2A, 0x6F, 0x97)
    for x in range(Wd):
        k = x / (Wd - 1)
        if k < 0.55:
            q = k / 0.55
            col = tuple(int(a[i] + (b[i] - a[i]) * q) for i in range(3))
        else:
            q = (k - 0.55) / 0.45
            col = tuple(int(b[i] + (c[i] - b[i]) * q) for i in range(3))
        for y in range(Hd):
            px[x, y] = col
    d = ImageDraw.Draw(img, "RGBA")
    # Rejilla de componentes (el «design system»), en la zona derecha y discreta.
    x0, y0 = 1310, 262
    for r in range(3):
        for cc in range(4):
            outline = (255, 181, 71, 255) if (r, cc) == (1, 2) else (255, 255, 255, 110)
            d.rounded_rectangle((x0 + cc * 62, y0 + r * 42, x0 + cc * 62 + 48, y0 + r * 42 + 30), radius=7, outline=outline, width=3)
    big = font("Arial Bold.ttf", 50)
    mid = font("Arial.ttf", 26)
    sm = font("Arial Bold.ttf", 22)
    # Zona segura: la foto tapa la esquina inferior izquierda en escritorio y el
    # móvil recorta los laterales: el texto va de x = 520 a x ≈ 1200.
    tx = 520
    d.text((tx, 92), "SENIOR PRODUCT DESIGNER · SAAS B2B", font=sm, fill=(255, 181, 71))
    d.text((tx, 130), "Design systems that scale.", font=big, fill="white")
    d.text((tx, 194), "Products people understand.", font=big, fill="white")
    d.text((tx, 272), "Remote (EU, CET) · Figma · User Research", font=mid, fill=(210, 225, 240))
    path = OUT / "portada-linkedin-1584x396.png"
    img.save(path, optimize=True)
    return path


def build_safezones():
    Wd, Hd = 1584, 396
    img = Image.new("RGB", (Wd, Hd), (236, 240, 246))
    d = ImageDraw.Draw(img, "RGBA")
    red = (228, 70, 47)
    # Recorte aproximado en móvil: laterales.
    side = 200
    for (xa, xb) in ((0, side), (Wd - side, Wd)):
        d.rectangle((xa, 0, xb, Hd), fill=(*red, 46))
        for k in range(xa - Hd, xb, 24):
            d.line((k, Hd, k + Hd, 0), fill=(*red, 90), width=3)
    # Limpia las rayas que se salen del lateral.
    mid_clear = Image.new("RGB", (Wd - 2 * side, Hd), (236, 240, 246))
    img.paste(mid_clear, (side, 0))
    d = ImageDraw.Draw(img, "RGBA")
    # Foto de perfil en escritorio (aproximada): círculo en la esquina inferior izquierda.
    d.ellipse((60, 170, 420, 530), fill=(*red, 70), outline=red, width=4)
    # Zona segura para el texto.
    green = (15, 157, 138)
    d.rounded_rectangle((500, 50, 1360, 346), radius=14, outline=green, width=5)
    f1 = font("Arial Bold.ttf", 30)
    f2 = font("Arial.ttf", 22)
    d.text((530, 70), "ZONA SEGURA: cargo y promesa aquí", font=f1, fill=green)
    d.text((530, 116), "Texto de 40 px o más · contraste alto · máx. 2 líneas", font=f2, fill=(40, 60, 70))
    d.text((530, 150), "Plantilla de ActiveXRemote · 1584 × 396 px · zonas aproximadas", font=f2, fill=(90, 100, 110))
    d.text((215, 236), "FOTO", font=f1, fill=(255, 255, 255))
    d.text((215, 272), "(escritorio, aprox.)", font=f2, fill=(255, 255, 255))
    for xx in (14, Wd - 186):
        d.rectangle((xx - 6, 10, xx + 170, 70), fill=(255, 255, 255))
        d.text((xx, 14), "Recorte en", font=f2, fill=red)
        d.text((xx, 40), "móvil (aprox.)", font=f2, fill=red)
    d.text((530, 300), "Borra esta capa antes de descargar tu portada en PNG.", font=f2, fill=(90, 100, 110))
    path = OUT / "plantilla-zonas-seguras-1584x396.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    files = [build_xlsx(), build_docx(), build_prompts(), build_titles_csv(), build_banner(), build_safezones()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    tot = sum(sum(m) for _, m, _, _ in KEYWORDS)
    have = sum(sum(m) for _, m, mine, _ in KEYWORDS if mine == "Sí")
    print(f"\nCobertura de partida del caso: {have}/{tot} = {have / tot:.0%} · titular: {len(HEADLINE)} caracteres")
