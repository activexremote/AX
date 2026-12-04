#!/usr/bin/env python3
"""
Genera los descargables del challenge «Tu portfolio de prueba de trabajo: un
caso real publicado en 45 minutos» (Remote Professional, versión PRO) en
private/challenges/portfolio-prueba/.

    python3 scripts/challenges/portfolio-prueba/build.py

Caso de EJEMPLO, inventado: Noa Rivas, Customer Success Manager ficticia, y
un proyecto de un empleo también ficticio bajo NDA («Rutalia Logistics»),
que se anonimiza como «una SaaS B2B de logística de unas 80 personas». El
dominio noarivas.com es de ejemplo. Los datos coinciden con el vídeo
(src/lib/challenges/videos/portfolio-prueba.ts).

Archivos:
  1. portfolio-caso.xlsx           Elegir proyecto, anonimizar cifras, rúbrica y enlaces con UTM.
  2. plantilla-caso-estudio.docx   La estructura de 7 bloques, el ejemplo y una versión en blanco.
  3. prompts-caso-claude.md        Instrucciones del proyecto + 6 prompts.
  4. guion-loom-90s.md             Guion de 90 s en 5 bloques y ajustes de Loom.
  5. anonimizacion-nda.md          Las 5 capas, cifras, correo para pedir permiso y avisos.
  6. imagen-social-1200x630.png    Imagen de vista previa del caso.
"""

from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "portfolio-prueba"
OUT.mkdir(parents=True, exist_ok=True)

# ── El caso (inventado) ───────────────────────────────────
CASE_TITLE = "Onboarding de clientes: de 21 a 9 días"
CASE_URL = "noarivas.com/casos/onboarding-21-a-9"
TLDR = "Rediseñé el onboarding de clientes de una SaaS B2B de logística (unas 80 personas): de 21 a 9 días hasta el primer envío, sin contratar a nadie más."
SECTIONS = [
    ("Titular + TL;DR", "1 línea + 30–40", "El resultado en el titular (menos de 70 caracteres) y un resumen que se entienda sin leer nada más.", TLDR),
    ("Problema", "60–80", "Qué pasaba y por qué le importaba al negocio. Empieza por el dato.", "Los clientes nuevos tardaban 21 días de media en hacer su primer envío. El 30 % de las bajas del primer trimestre ocurrían antes de ese primer envío: cada semana de espera era riesgo de perder la cuenta."),
    ("Restricciones", "30–50", "Presupuesto, plazo, equipo y herramientas. Las restricciones dan mérito al resultado.", "Sin presupuesto para herramientas nuevas, un equipo de 3 personas y unos 40 clientes nuevos al mes. El proyecto tenía que convivir con el trabajo diario."),
    ("Mi papel", "30–50", "Qué hiciste tú y qué hicieron otras personas. Sin atribuirte lo ajeno.", "Lideré el proyecto: diagnóstico, diseño del nuevo proceso y formación del equipo. Producto hizo dos cambios en el panel de clientes; yo escribí los requisitos."),
    ("Proceso", "120–180", "3–4 pasos. En cada uno, la decisión clave y por qué.", "1. Entrevisté a 12 clientes y medí en qué paso se paraba cada uno: el 70 % se atascaba en la importación de datos. 2. Quité 4 de los 9 pasos, que no aportaban nada al primer envío. 3. Creé una plantilla de importación y una llamada de 30 minutos el día 1, en lugar de un correo con un manual. 4. Puse una alerta cuando un cliente lleva más de 48 h parado en un paso."),
    ("Resultado", "40–60", "Métrica antes y después, plazo y cómo se midió.", "De 21 a 9 días de media hasta el primer envío (−57 %) en 2 trimestres, medido en el CRM sobre todas las altas. Las bajas del primer trimestre bajaron 16 puntos porcentuales en el mismo periodo."),
    ("Qué haría después", "40–60", "Lo siguiente que probarías y lo que aprendiste. Enseña criterio.", "Automatizaría la alerta de 48 h y probaría un onboarding sin llamada para clientes pequeños, que hoy ocupan el 40 % de las llamadas. Aprendí a medir antes de rediseñar: el problema no estaba donde creíamos."),
]
LOOM = [
    ("0–10 s", "Resultado", "La página del caso: titular y métricas", "Hi, I'm Noa. In this case I took customer onboarding from 21 days to 9, without hiring anyone.", "Hola, soy Noa. En este caso reduje el onboarding de clientes de 21 a 9 días, sin contratar a nadie."),
    ("10–25 s", "Problema", "El bloque Problema", "New customers took three weeks to ship for the first time, and a third of early churn happened before that.", "Los clientes nuevos tardaban tres semanas en su primer envío, y un tercio de las bajas tempranas ocurría antes."),
    ("25–55 s", "Proceso", "El esquema antes/después (recreado)", "I interviewed 12 customers, cut four steps nobody needed, and added a day-one call with an import template. The key decision was to fix the import first: that's where 70 % of customers got stuck.", "Entrevisté a 12 clientes, quité cuatro pasos que no hacían falta y añadí una llamada el día 1 con una plantilla de importación. La decisión clave fue arreglar primero la importación: ahí se atascaba el 70 %."),
    ("55–75 s", "Resultado", "La fila de métricas", "Two quarters later, time to first shipment was down 57 %, measured on every new account in our CRM.", "Dos trimestres después, el tiempo hasta el primer envío bajó un 57 %, medido en el CRM sobre todas las altas."),
    ("75–90 s", "Después", "Qué haría después + contacto", "Next, I'd automate the 48-hour alert. Happy to walk you through it on a call.", "Lo siguiente: automatizar la alerta de 48 h. Encantada de contártelo en una llamada."),
]
DNS = [("A", "@", "31.43.160.6"), ("A", "@", "31.43.161.6"), ("CNAME", "www", "sites.framer.app")]

# ── Estilos ───────────────────────────────────────────────
NAVY = "1F2A44"
ACC = "E0663A"
INPUT = PatternFill("solid", fgColor="FFF4DC")
CALC = PatternFill("solid", fgColor="F3F2F8")
HEAD = PatternFill("solid", fgColor=NAVY)
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=NAVY)
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)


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


def widths(ws, d):
    for k, v in d.items():
        ws.column_dimensions[k].width = v


def build_xlsx():
    wb = Workbook()
    ws = wb.active
    ws.title = "Instrucciones"
    widths(ws, {"A": 4, "B": 110})
    ws["B2"] = "Tu caso de portfolio · 45 MIN CHALLENGE PRO"
    ws["B2"].font = TITLE
    for i, l in enumerate([
        "Caso de EJEMPLO inventado: Noa Rivas, Customer Success Manager. La empresa («Rutalia Logistics») y sus cifras son ficticias.",
        "",
        "Celdas amarillas: las rellenas tú. Celdas grises: fórmulas.",
        "",
        "1. Elegir proyecto: escribe 3 proyectos y puntúa cada criterio de 1 a 5. Ajusta los pesos (deben sumar 100 %). Gana la media más alta.",
        "   Un riesgo de NDA de 1–2 descarta el proyecto salvo que tengas permiso por escrito.",
        "2. Anonimizar: escribe tus cifras reales en Antes/Después y elige el tipo. La columna E te da la versión publicable.",
        "   Esta hoja con tus cifras reales se queda en tu ordenador: no la subas a ninguna IA ni la compartas.",
        "3. Rúbrica: puntúa tu caso de 0 a 2 en 10 criterios. Con 14 o más, está listo para enviar.",
        "4. Enlaces: escribe la URL de tu caso y la campaña. La hoja crea una URL con UTM para cada canal.",
        "",
        "Funciona en Excel y en Google Sheets. En Excel en español las fórmulas se ven traducidas (SUMAPRODUCTO, SI, TEXTO…).",
    ], start=4):
        ws.cell(row=i, column=2, value=l).alignment = WRAP

    # ── Elegir proyecto ──
    ep = wb.create_sheet("Elegir proyecto")
    widths(ep, {"A": 4, "B": 40, "C": 15, "D": 15, "E": 15, "F": 17, "G": 15, "H": 11, "I": 18})
    ep["B1"] = "Rol al que aspiras:"
    ep["B1"].font = BOLD
    ep["C1"] = "Customer Success Manager · SaaS B2B · remoto UE"
    ep["C1"].fill = INPUT
    ep.merge_cells("C1:G1")
    header(ep, 2, ["Proyecto", "Relación con el puesto", "Resultado medible", "Tu papel claro", "Riesgo NDA (5 = ninguno)", "Material visual", "Media", "Veredicto"], col0=2)
    ep["B3"] = "Peso"
    ep["B3"].font = BOLD
    for j, w in enumerate([0.30, 0.25, 0.20, 0.15, 0.10]):
        c = ep.cell(row=3, column=3 + j, value=w)
        c.fill = INPUT
        c.number_format = "0%"
        c.alignment = CENTER
    ep["H3"] = "=SUM(C3:G3)"
    ep["H3"].number_format = "0%"
    ep["H3"].fill = CALC
    ep["I3"] = '=IF(ROUND(H3,4)=1,"Pesos OK","Deben sumar 100 %")'
    ep["I3"].fill = CALC
    cands = [
        ("Onboarding de clientes 21 → 9 días", [5, 5, 5, 3, 4]),
        ("Migración del centro de ayuda", [4, 3, 3, 4, 5]),
        ("Encuesta NPS trimestral", [3, 2, 4, 5, 3]),
    ]
    dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True)
    ep.add_data_validation(dv)
    for i, (p, sc) in enumerate(cands):
        r = 4 + i
        ep.cell(row=r, column=2, value=p).fill = INPUT
        for j, v in enumerate(sc):
            c = ep.cell(row=r, column=3 + j, value=v)
            c.fill = INPUT
            c.alignment = CENTER
            dv.add(c)
        h = ep.cell(row=r, column=8, value=f"=SUMPRODUCT(C{r}:G{r},$C$3:$G$3)")
        h.fill = CALC
        h.number_format = "0.0"
        h.font = BOLD
        ep.cell(row=r, column=9, value=f'=IF(B{r}="","",IF(F{r}<=2,"NDA: descartar",IF(H{r}=MAX($H$4:$H$6),"Elegido","Otro mes")))').fill = CALC
    box(ep, "B2:I6")
    ep.conditional_formatting.add("I4:I6", CellIsRule(operator="equal", formula=['"Elegido"'], fill=OKF))
    ep.conditional_formatting.add("I4:I6", CellIsRule(operator="equal", formula=['"NDA: descartar"'], fill=BADF))
    ep["B8"] = "Criterios: 1 = muy poco · 5 = mucho. Riesgo NDA: 5 = ningún riesgo, 1 = información confidencial que no se puede anonimizar."
    ep["B9"] = "Ejemplo inventado. Media del ganador: 4,6 (5×30 % + 5×25 % + 5×20 % + 3×15 % + 4×10 %)."

    # ── Anonimizar ──
    an = wb.create_sheet("Anonimizar")
    widths(an, {"A": 34, "B": 18, "C": 18, "D": 20, "E": 30, "F": 50})
    an["A1"] = "Anonimizar cifras · las columnas B y C son PRIVADAS"
    an["A1"].font = TITLE
    an["A2"] = "Escribe tus cifras reales en B y C (sólo en tu ordenador). Elige el tipo en D. La columna E es lo que se publica."
    header(an, 4, ["Dato", "Antes (real, privado)", "Después (real, privado)", "Tipo", "Se publica", "Frase para el caso"])
    tipos = '"Cambio %,Rango,Índice base 100,Puntos porcentuales"'
    dvt = DataValidation(type="list", formula1=tipos, allow_blank=True)
    an.add_data_validation(dvt)
    data = [
        ("Días hasta el primer envío", 21, 9, "Cambio %", "0", '="De "&B5&" a "&C5&" días ("&E5&")"'),
        ("Clientes activos", 1240, None, "Rango", "#,##0", '="Con "&LOWER(E6)&" clientes activos"'),
        ("Ingresos del segmento (M€)", 3.2, 3.9, "Índice base 100", "0.0", '="Ingresos del segmento: índice "&E7'),
        ("Bajas en el primer trimestre", 0.30, 0.14, "Puntos porcentuales", "0%", '="Bajas del primer trimestre: "&E8'),
        ("", None, None, "", "0", ""),
        ("", None, None, "", "0", ""),
    ]
    for i, (k, b, c, tp, fmt, frase) in enumerate(data):
        r = 5 + i
        an.cell(row=r, column=1, value=k or None).fill = INPUT
        cb = an.cell(row=r, column=2, value=b)
        cb.fill = INPUT
        cb.number_format = fmt
        cc = an.cell(row=r, column=3, value=c)
        cc.fill = INPUT
        cc.number_format = fmt
        cd = an.cell(row=r, column=4, value=tp or None)
        cd.fill = INPUT
        dvt.add(cd)
        f = (
            f'=IF(OR(D{r}="",B{r}=""),"",'
            f'IF(D{r}="Cambio %",TEXT((C{r}-B{r})/B{r},"+0%;-0%"),'
            f'IF(D{r}="Rango",IF(B{r}>=1000,"Más de "&TEXT(ROUNDDOWN(B{r},-3),"#,##0"),"Más de "&ROUNDDOWN(B{r},-1)),'
            f'IF(D{r}="Índice base 100","100 → "&ROUND(C{r}/B{r}*100,0),'
            f'IF(D{r}="Puntos porcentuales",TEXT((C{r}-B{r})*100,"+0;-0")&" p. p.","")))))'
        )
        ce = an.cell(row=r, column=5, value=f)
        ce.fill = CALC
        ce.font = BOLD
        an.cell(row=r, column=6, value=frase or None).fill = CALC
    box(an, "A4:F10")
    an["A12"] = "Las 5 capas"
    an["A12"].font = BOLD
    header(an, 13, ["Capa", "Antes (ejemplo inventado)", "", "", "Después", ""])
    capas = [
        ("Empresa", "Rutalia Logistics S.L.", "Una SaaS B2B de logística de unas 80 personas"),
        ("Clientes y personas", "TransGalicia · Marta P. (COO)", "Una distribuidora regional · su directora de operaciones"),
        ("Herramientas internas", "Panel Atlas v2", "El panel de clientes"),
        ("Capturas", "Pantalla real del CRM", "Esquema recreado con datos ficticios"),
        ("Cifras de negocio", "1.240 clientes · 3,2 M€", "Más de mil clientes · índice base 100"),
    ]
    for i, (k, a, b) in enumerate(capas):
        r = 14 + i
        an.cell(row=r, column=1, value=k).font = BOLD
        an.cell(row=r, column=2, value=a)
        an.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4)
        an.cell(row=r, column=5, value=b)
        an.merge_cells(start_row=r, start_column=5, end_row=r, end_column=6)
    box(an, "A13:F18")
    an["A20"] = "No es asesoramiento legal. Si tu contrato o tu NDA lo prohíben, pide permiso por escrito o elige otro proyecto."

    # ── Rúbrica ──
    ru = wb.create_sheet("Rúbrica")
    widths(ru, {"A": 40, "B": 9, "C": 46, "D": 62})
    ru["A1"] = "Rúbrica del caso · 10 criterios de 0 a 2"
    ru["A1"].font = TITLE
    ru["A2"] = "0 = no está · 1 = está a medias · 2 = está y se entiende en una lectura en diagonal."
    header(ru, 3, ["Criterio", "0–2", "Nota", "Qué es un 2"])
    rubric = [
        ("Resultado en el titular", 2, "", "El titular dice el resultado con una cifra o un cambio claro."),
        ("TL;DR de 30–40 palabras", 2, "", "Se entiende el caso entero sin leer nada más."),
        ("Problema con impacto de negocio", 2, "", "Dice por qué importaba (dinero, clientes, tiempo, riesgo)."),
        ("Restricciones reales", 1, "Añadir el plazo del proyecto", "Presupuesto, plazo, equipo o herramientas concretos."),
        ("Tu papel separado del equipo", 2, "", "Queda claro qué hiciste tú y qué hicieron otras personas."),
        ("Decisiones en el proceso", 2, "", "Cada paso tiene una decisión y su porqué."),
        ("Resultado medido y cómo se midió", 1, "Di cómo se midió (CRM, todas las altas)", "Antes/después, plazo y fuente de la medida."),
        ("Qué harías después", 1, "Más concreto", "Un siguiente paso concreto y un aprendizaje."),
        ("Anonimizado (5 capas)", 2, "", "Nadie podría identificar a la empresa ni a sus clientes."),
        ("Vídeo ≤ 90 s y móvil legible", 1, "Recortar 10 s", "Loom de 90 s o menos y la página se lee en el móvil sin zoom."),
    ]
    dvr = DataValidation(type="whole", operator="between", formula1="0", formula2="2", allow_blank=True)
    ru.add_data_validation(dvr)
    for i, (k, v, n, g) in enumerate(rubric):
        r = 4 + i
        ru.cell(row=r, column=1, value=k)
        c = ru.cell(row=r, column=2, value=v)
        c.fill = INPUT
        c.alignment = CENTER
        dvr.add(c)
        ru.cell(row=r, column=3, value=n or None).fill = INPUT
        ru.cell(row=r, column=4, value=g).alignment = WRAP
    box(ru, "A3:D13")
    ru["A15"] = "Puntuación"
    ru["A15"].font = BOLD
    ru["B15"] = '=SUM(B4:B13)&" / 20"'
    ru["B15"].fill = CALC
    ru["B15"].font = BOLD
    ru["A16"] = "Veredicto"
    ru["A16"].font = BOLD
    ru["B16"] = '=IF(COUNT(B4:B13)<10,"Puntúa los 10 criterios",IF(SUM(B4:B13)>=14,"Listo para enviar","Revísalo antes de enviarlo"))'
    ru["B16"].fill = CALC
    ru["B16"].font = BOLD
    ru.merge_cells("B16:C16")
    ru["A17"] = "Lo que más sube la nota"
    ru["B17"] = '=IFERROR(INDEX(A4:A13,MATCH(MIN(B4:B13),B4:B13,0)),"")'
    ru["B17"].fill = CALC
    ru.merge_cells("B17:C17")
    ru.conditional_formatting.add("B16", FormulaRule(formula=['LEFT(B16,5)="Listo"'], fill=OKF))
    ru.conditional_formatting.add("B16", FormulaRule(formula=['LEFT(B16,5)="Revís"'], fill=BADF))
    ru.conditional_formatting.add("B4:B13", CellIsRule(operator="lessThan", formula=["2"], fill=BADF))

    # ── Enlaces ──
    en = wb.create_sheet("Enlaces")
    widths(en, {"A": 18, "B": 50, "C": 18, "D": 110})
    en["A1"] = "Enlaces con UTM por canal"
    en["A1"].font = TITLE
    en["A2"] = "URL del caso"
    en["B2"] = "https://" + CASE_URL
    en["A3"] = "Campaña"
    en["B3"] = "busqueda-2027"
    en["B2"].fill = en["B3"].fill = INPUT
    header(en, 4, ["Canal", "utm_source", "utm_medium", "URL para pegar"])
    canales = [
        ("LinkedIn", "linkedin", "featured"),
        ("CV", "cv", "pdf"),
        ("Candidatura", "candidatura", "formulario"),
        ("Carta", "carta", "texto"),
        ("Firma de email", "email", "firma"),
        ("Mensaje directo", "linkedin", "mensaje"),
    ]
    for i, (k, s, m) in enumerate(canales):
        r = 5 + i
        en.cell(row=r, column=1, value=k).fill = INPUT
        en.cell(row=r, column=2, value=s).fill = INPUT
        en.cell(row=r, column=3, value=m).fill = INPUT
        en.cell(row=r, column=4, value=f'=$B$2&"?utm_source="&B{r}&"&utm_medium="&C{r}&"&utm_campaign="&$B$3').fill = CALC
    box(en, "A4:D10")
    en["A12"] = "Las UTM sólo sirven si tu web tiene analíticas. En el CV en PDF, el texto visible puede ser la URL corta (" + CASE_URL + ") y el enlace, la versión con UTM."
    en["A13"] = "Si LinkedIn enseña una vista previa vieja o vacía: linkedin.com/post-inspector › pega la URL › Inspect."

    path = OUT / "portfolio-caso.xlsx"
    wb.save(path)
    return path


# ── Plantilla del caso (docx) ─────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]
    c.text = ""
    r = c.paragraphs[0].add_run(text)
    r.font.size = Pt(9.5)
    shade(c, fill)
    doc.add_paragraph()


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


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)

    doc.add_heading("Plantilla de caso de portfolio · prueba de trabajo", 0)
    doc.add_paragraph("45 MIN CHALLENGE · Remote Professional · versión PRO")
    note(doc, "Caso de EJEMPLO inventado: Noa Rivas, Customer Success Manager. La empresa del proyecto es ficticia y se anonimiza como «una SaaS B2B de logística de unas 80 personas».")

    doc.add_heading("Cómo se lee un caso", 1)
    doc.add_paragraph("Quien contrata lo lee en diagonal: titular, primer párrafo y la primera frase de cada bloque. Busca tres cosas: qué resultado conseguiste, qué hiciste tú y cómo piensas. Por eso cada bloque empieza por su frase más importante y el resultado va en el titular.")

    doc.add_heading("La estructura de 7 bloques", 1)
    table(doc, ["Bloque", "Palabras", "Qué tiene que decir"], [(k, w, g) for k, w, g, _ in SECTIONS], [3.5, 2.5, 10.5])

    doc.add_heading("Ejemplo completo (caso inventado)", 1)
    doc.add_heading(CASE_TITLE, 2)
    doc.add_paragraph(f"URL: {CASE_URL} · Vídeo: recorrido de 1:27 en Loom")
    for k, _, _, ex in SECTIONS:
        if k == "Titular + TL;DR":
            p = doc.add_paragraph()
            r = p.add_run("TL;DR. ")
            r.bold = True
            p.add_run(ex)
            continue
        doc.add_heading(k, 3)
        doc.add_paragraph(ex)
    doc.add_paragraph("Métricas para la fila de arriba: −57 % días hasta el primer envío · 2 trimestres · 0 contrataciones extra.")
    doc.add_page_break()

    doc.add_heading("Tu caso (en blanco)", 1)
    doc.add_paragraph("Titular con el resultado (menos de 70 caracteres): ______________________________________")
    doc.add_paragraph("URL: tudominio.com/casos/________________ · Vídeo de Loom: ________________")
    starts = {
        "Titular + TL;DR": "En [tipo de empresa anonimizada], [qué cambié] de [antes] a [después] en [plazo], [con qué restricción].",
        "Problema": "[Dato del problema]. Importaba porque [impacto en negocio: dinero, clientes, tiempo o riesgo].",
        "Restricciones": "Teníamos [presupuesto], [plazo] y [equipo]. Además, [otra limitación].",
        "Mi papel": "Yo [qué hice]. [Otra área] se encargó de [qué hizo].",
        "Proceso": "1. [Paso] → decidí [decisión] porque [motivo]. 2. … 3. … 4. …",
        "Resultado": "[Métrica] pasó de [antes] a [después] ([cambio]) en [plazo], medido en [fuente] sobre [universo].",
        "Qué haría después": "Lo siguiente sería [paso concreto]. Aprendí que [aprendizaje].",
    }
    for k, w, g, _ in SECTIONS:
        doc.add_heading(f"{k} ({w} palabras)", 3)
        p = doc.add_paragraph()
        r = p.add_run("Empieza así: " + starts[k])
        r.italic = True
        doc.add_paragraph("_" * 90)
        doc.add_paragraph("_" * 90)

    doc.add_heading("Antes de publicar", 1)
    for c in [
        "El resultado está en el titular y en el TL;DR.",
        "Cada bloque empieza por su frase más importante.",
        "«Mi papel» separa lo que hice yo de lo que hizo el equipo.",
        "No hay nombres de empresa, clientes, personas ni herramientas internas.",
        "Las cifras de negocio van en porcentaje, índice o rango.",
        "Las imágenes son esquemas recreados, nunca capturas reales.",
        "El vídeo dura 90 s o menos y se ve dentro de la página.",
        "La página se lee en el móvil sin hacer zoom.",
        "Tengo permiso o el NDA no lo impide (no es asesoramiento legal).",
    ]:
        doc.add_paragraph("☐ " + c)

    path = OUT / "plantilla-caso-estudio.docx"
    doc.save(path)
    return path


PROJECT_INSTRUCTIONS = """Eres mi editor/a de casos de portfolio para candidaturas en remoto. Escribes en el idioma que te pida, con frases cortas, en primera persona, sin emojis ni adjetivos vacíos.

QUIÉN SOY
- Rol al que aspiro: [Customer Success Manager en SaaS B2B, remoto, UE]
- Proyecto del caso: [rediseño del onboarding de clientes]
- Empresa (NO la nombres nunca): [descríbela como «una SaaS B2B de logística de unas 80 personas»]

ESTRUCTURA FIJA DEL CASO (en este orden)
1. Titular con el resultado + TL;DR de 30–40 palabras.
2. Problema (60–80 palabras): qué pasaba y por qué importaba al negocio.
3. Restricciones (30–50): presupuesto, plazo, equipo, herramientas.
4. Mi papel (30–50): qué hice yo y qué hicieron otras personas.
5. Proceso (120–180): 3–4 pasos con la decisión clave de cada uno.
6. Resultado (40–60): métrica antes/después, plazo y cómo se midió.
7. Qué haría después (40–60).

REGLAS
1. Nunca inventes cifras, clientes ni resultados. Si falta un dato, escribe [CORCHETES].
2. Anonimiza: nada de nombres de empresa, clientes, personas, herramientas internas ni cifras de negocio absolutas. Usa porcentajes, índices (base 100) o rangos.
3. Separa lo que hice yo de lo que hizo el equipo. Nada de «lideré» si no lo lideré.
4. Cada sección empieza por la frase más importante: quien lo lee en diagonal tiene que entenderlo leyendo sólo la primera frase de cada bloque.
5. Al final, lista los datos que podrían identificar a la empresa para que los revise."""

PROMPTS_MD = f"""# Instrucciones y prompts · Proyecto de Claude «Portfolio»

45 MIN CHALLENGE · Remote Professional · Tu portfolio de prueba de trabajo.
Caso de EJEMPLO inventado (Noa Rivas, Customer Success Manager). Cambia todo lo que va entre [corchetes].

## Cómo montar el proyecto
1. claude.ai › Proyectos › Crear proyecto › «Portfolio».
2. «Instrucciones del proyecto»: pega el bloque de abajo con tus datos.
3. No subas documentos internos de tu empresa ni la hoja con tus cifras reales: pega sólo tus notas ya anonimizadas.
4. Cada tarea, en un chat nuevo dentro del proyecto. Funciona igual en un Proyecto de ChatGPT o un Gem de Gemini.

## Instrucciones del proyecto
```
{PROJECT_INSTRUCTIONS}
```

## Prompt 1 · Borrador del caso
```
Con mis notas en bruto (abajo), escribe el caso completo con la estructura fija del proyecto.
Después:
- Dame 3 titulares alternativos, todos con el resultado y en menos de 70 caracteres.
- Marca entre [CORCHETES] cada dato que falte.
- Lista los datos que podrían identificar a la empresa.

MIS NOTAS
[pega aquí todo lo que recuerdes: contexto, qué hiciste, números ya anonimizados, qué salió mal]
```

## Prompt 2 · Revisión de anonimización
```
Revisa este caso como si fueras la persona responsable legal de mi antigua empresa.
1. Señala cualquier dato que permita identificar a la empresa, a sus clientes o a personas (nombres, cifras absolutas de negocio, ciudades, fechas exactas, nombres de herramientas internas, capturas).
2. Propón la versión anonimizada de cada uno: descriptor de sector y tamaño, porcentaje, índice base 100 o rango.
3. No cambies el resultado ni el sentido del caso.
[PEGA EL CASO]
```

## Prompt 3 · Titular y TL;DR
```
Dame 5 titulares para este caso, de menos de 70 caracteres, que empiecen por el área («Onboarding de clientes:») y terminen con el resultado («de 21 a 9 días»).
Y 2 TL;DR de 30–40 palabras: uno en español y otro en inglés.
[PEGA EL CASO]
```

## Prompt 4 · Guion de Loom (75–90 s)
```
Escribe el guion de un vídeo de Loom de 75–90 segundos (unas 150–200 palabras en inglés) para presentar este caso a un hiring manager.
Bloques y tiempos:
0–10 s: el resultado en una frase.
10–25 s: el problema y por qué importaba.
25–55 s: el proceso, con las 2 decisiones clave (mientras enseño la página).
55–75 s: el resultado y cómo se midió.
75–90 s: qué haría después y una invitación a hablar.
Frases cortas, para decir en voz alta. Marca entre [ ] lo que enseño en pantalla en cada bloque.
[PEGA EL CASO]
```

## Prompt 5 · Texto SEO e imagen social
```
Para la página de este caso, dame:
- Título SEO de 50–60 caracteres (caso + mi nombre).
- Descripción de 140–155 caracteres con el resultado.
- El texto de una imagen social de 1200 × 630: una cifra grande, una línea de contexto y mi nombre.
- Una ruta corta para la URL (/casos/…), en minúsculas y con guiones.
[PEGA EL CASO]
```

## Prompt 6 · Revisión como hiring manager
```
Actúa como hiring manager de una empresa SaaS europea que contrata en remoto para [rol].
Lee este caso en 60 segundos, como lo harías de verdad, y dime:
1. Qué te has quedado tras leer sólo el titular y la primera frase de cada bloque.
2. Qué te haría llamarme y qué te haría descartarme.
3. Puntúa de 0 a 2 estos 10 criterios: resultado en el titular, TL;DR, problema con impacto, restricciones, mi papel, decisiones del proceso, resultado medido, qué haría después, anonimización, vídeo ≤ 90 s.
4. Los 3 cambios con más impacto. No inventes datos.
[PEGA EL CASO]
```
"""


def build_prompts():
    path = OUT / "prompts-caso-claude.md"
    path.write_text(PROMPTS_MD, encoding="utf-8")
    return path


def build_loom_md():
    rows = "\n".join(f"| {s} | {k} | {screen} | {en} | {es} |" for s, k, screen, en, es in LOOM)
    words = sum(len(en.split()) for *_, en, _ in LOOM)
    md = f"""# Guion de Loom de 90 segundos

45 MIN CHALLENGE · Remote Professional · Tu portfolio de prueba de trabajo.
Caso de EJEMPLO inventado (Noa Rivas). El guion de ejemplo tiene {words} palabras en inglés (unos 50–60 s a ritmo tranquilo). Para llegar a 90 s, amplía el proceso hasta 150–200 palabras.

## Los 5 bloques
| Tiempo | Bloque | Qué enseñas en pantalla | Ejemplo (inglés) | Ejemplo (español) |
|---|---|---|---|---|
{rows}

## Reglas
- 90 segundos como máximo. Si pasa de ahí, recorta el proceso, no el resultado.
- El resultado, en la primera frase. Quien no siga viendo ya lo sabe.
- Una decisión clave en el proceso, con su porqué: es lo que enseña cómo piensas.
- En inglés si te presentas a empresas internacionales; en español, si el puesto es en español.
- Léelo una vez en voz alta antes de grabar. Si una frase no te sale natural, cámbiala.
- Nada de pantallas reales de tu empresa: graba sobre tu página del caso o sobre el esquema recreado.

## En Loom (plan Starter, gratis)
1. loom.com › Nueva grabación (o la app de escritorio).
2. Modo: Pantalla y cámara · Pantalla completa o una pestaña · tu micrófono.
3. Abre la página del caso antes de empezar. Pulsa Empezar a grabar y espera la cuenta atrás.
4. Graba de un tirón. Si te equivocas, haz una pausa y repite la frase: luego lo recortas.
5. Editar › Recortar el inicio y el final.
6. Pon un título que se lea: «{CASE_TITLE} · 90 s».
7. Compartir › «Cualquiera con el enlace puede ver» › Copiar enlace.
8. En Framer: Insertar › Embed › pega el enlace. En Notion: escribe /embed y pega el enlace.

El plan Starter de Loom permite 25 vídeos por persona y grabaciones de hasta 5 minutos (comprobado el 4 de diciembre de 2026; puede cambiar).
"""
    path = OUT / "guion-loom-90s.md"
    path.write_text(md, encoding="utf-8")
    return path


def build_nda_md():
    md = f"""# Anonimizar un proyecto real bajo NDA

45 MIN CHALLENGE · Remote Professional · Tu portfolio de prueba de trabajo.
Caso de EJEMPLO inventado: «Rutalia Logistics» y sus clientes son ficticios.

> Esto es una guía práctica, no asesoramiento legal. Lo que manda es tu contrato y tu acuerdo de confidencialidad (NDA). Si tienes dudas, consulta con un profesional o con tu antigua empresa.

## 1. Antes de escribir
- Relee tu contrato y el NDA. Busca cláusulas de confidencialidad, propiedad intelectual y uso de la marca.
- Si el proyecto es de tu empleo actual, pide permiso siempre.
- Si lo prohíben de forma clara, elige otro proyecto o un proyecto personal equivalente.

## 2. Las 5 capas
| Capa | Antes (ejemplo inventado) | Después |
|---|---|---|
| Empresa | Rutalia Logistics S.L. | Una SaaS B2B de logística de unas 80 personas |
| Clientes y personas | TransGalicia · Marta P. (COO) | Una distribuidora regional · su directora de operaciones |
| Herramientas internas | Panel Atlas v2 | El panel de clientes |
| Capturas | Pantalla real del CRM | Esquema recreado con datos ficticios |
| Cifras de negocio | 1.240 clientes · 3,2 M€ | Más de mil clientes · índice base 100 |

## 3. Cómo convertir cifras (pestaña Anonimizar de la hoja)
- Cambio en porcentaje: 21 → 9 días = −57 %.
- Rango: 1.240 clientes = «más de mil».
- Índice base 100: ingresos 3,2 → 3,9 M€ = «100 → 122».
- Puntos porcentuales: bajas del 30 % al 14 % = «−16 p. p.».
- Fechas: «en 2 trimestres» mejor que «de marzo a septiembre de 2025».

## 4. Lo que nunca se publica
- Nombres de la empresa, de clientes o de compañeros sin permiso.
- Capturas reales (aunque las difumines: los menús y la estructura identifican).
- Cifras absolutas de ingresos, precios, márgenes o número de clientes.
- Documentos internos, presentaciones o código de la empresa.
- Información de clientes o datos personales.

## 5. Correo para pedir permiso
```
Asunto: Permiso para publicar un caso anonimizado del proyecto de onboarding

Hola, [nombre]:

Estoy preparando mi portfolio profesional y me gustaría publicar un caso sobre el proyecto de onboarding de clientes en el que trabajé.

Lo he anonimizado: no aparece el nombre de la empresa ni de clientes, las cifras van en porcentajes o índices y las imágenes están recreadas con datos ficticios. Te adjunto el texto completo tal como se publicaría.

¿Te parece bien que lo publique así? Si prefieres que cambie o quite algo, lo ajusto sin problema.

Gracias,
[tu nombre]
```

## 6. Si no hay permiso
- Cuenta el método sin el contexto: «Cómo reduciría el tiempo de onboarding de una SaaS B2B» con datos ficticios declarados como tales.
- O haz un proyecto propio de prueba (una auditoría de onboarding de un producto público) y publícalo como tal.
- Dilo en el caso: «Datos ficticios: el proyecto real está bajo NDA».

URL del caso de ejemplo: {CASE_URL}
"""
    path = OUT / "anonimizacion-nda.md"
    path.write_text(md, encoding="utf-8")
    return path


def font(name, size):
    try:
        return ImageFont.truetype(f"/System/Library/Fonts/Supplemental/{name}", size)
    except OSError:
        return ImageFont.load_default()


def build_social():
    Wd, Hd = 1200, 630
    img = Image.new("RGB", (Wd, Hd), (251, 250, 247))
    d = ImageDraw.Draw(img, "RGBA")
    # Fondo cálido en diagonal
    for y in range(Hd):
        for x in range(0, Wd, 4):
            k = (x / Wd + y / Hd) / 2
            col = (int(251 - 4 * k), int(227 + 23 * k), int(216 + 31 * k))
            d.line((x, y, x + 3, y), fill=col)
    acc = (224, 102, 58)
    ink = (20, 20, 20)
    d.text((80, 80), "CASO · CUSTOMER SUCCESS", font=font("Arial Bold.ttf", 30), fill=acc)
    d.text((80, 150), "De 21 a 9 días", font=font("Arial Bold.ttf", 120), fill=ink)
    d.text((80, 300), "Onboarding de clientes en una SaaS B2B de logística", font=font("Arial.ttf", 40), fill=(60, 60, 60))
    # Métricas
    for i, (n, k) in enumerate([("−57 %", "días hasta el primer envío"), ("2", "trimestres"), ("0", "contrataciones extra")]):
        x = 80 + i * 330
        d.rounded_rectangle((x, 390, x + 300, 510), radius=18, fill=(255, 255, 255, 235), outline=(235, 225, 218))
        d.text((x + 24, 404), n, font=font("Arial Bold.ttf", 50), fill=acc)
        d.text((x + 24, 468), k, font=font("Arial.ttf", 21), fill=(80, 80, 80))
    d.ellipse((80, 545, 130, 595), fill=acc)
    d.text((92, 556), "NR", font=font("Arial Bold.ttf", 22), fill="white")
    d.text((146, 554), "Noa Rivas · noarivas.com", font=font("Arial Bold.ttf", 28), fill=ink)
    d.text((Wd - 380, 562), "Caso de ejemplo inventado", font=font("Arial.ttf", 22), fill=(130, 120, 115))
    path = OUT / "imagen-social-1200x630.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    files = [build_xlsx(), build_docx(), build_prompts(), build_loom_md(), build_nda_md(), build_social()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print(f"\nGuion de Loom: {sum(len(en.split()) for *_, en, _ in LOOM)} palabras en inglés")
