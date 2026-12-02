#!/usr/bin/env python3
"""
Challenge 14 · Tu departamento de marketing con IA en 45 minutos (versión PRO)

Genera los descargables en private/challenges/marketing-con-ia/:

  faro-sistema-de-contenido.xlsx      calendario, UTM, métricas y dashboard con fórmulas
  notion-calendario-contenido.csv      base de datos lista para Importar → CSV en Notion
  canva-crear-en-bloque.csv            datos para «Crear en bloque» de Canva (12 portadas)
  proyecto-ia-instrucciones.md         instrucciones del proyecto de Claude + biblioteca de prompts
  guia-de-voz-y-playbook.docx          guía de voz, especificaciones, rutina y cumplimiento

El caso, «Faro Estudio», es FICTICIO: un estudio de identidad de marca para
startups remotas. Las cifras de métricas son datos de ejemplo.

Uso:  python3 scripts/challenges/marketing-con-ia/build.py
"""

from __future__ import annotations

import csv
import datetime as dt
from pathlib import Path

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "marketing-con-ia"
OUT.mkdir(parents=True, exist_ok=True)

# ── El caso (ficticio) ────────────────────────────────────
MARCA = "Faro Estudio"
WEB = "https://faroestudio.example/revision"  # cámbialo por tu URL
CAMPANA = "contenido-2027-01"

PILARES = [
    # nombre, objetivo de mezcla, etapa, para qué sirve
    ("Errores de marca", 0.35, "Atracción", "Que te descubran: errores que hacen que una startup parezca pequeña."),
    ("Del boceto a la marca", 0.20, "Confianza", "Enseñar el proceso para que se fíen antes de hablar contigo."),
    ("Herramientas sin diseñador", 0.30, "Utilidad", "Contenido que se guarda y se comparte: lo que el equipo hace solo."),
    ("Casos y oferta", 0.15, "Conversión", "Pedir la reserva: cómo trabajas y qué incluye la revisión."),
]

FORMATOS = [
    # formato, horas de producción, nota
    ("Texto", 0.5, "Solo copy. LinkedIn: gancho en las dos primeras líneas."),
    ("Imagen", 0.75, "Copy + una pieza 1080×1350 desde la plantilla."),
    ("Carrusel", 1.5, "Instagram: 6 diapositivas 1080×1350."),
    ("Carrusel PDF", 1.5, "LinkedIn: documento PDF de 6 páginas 1080×1350."),
]

CANALES = ["LinkedIn", "Instagram"]
ESTADOS = ["Idea", "Borrador", "Revisado", "Diseñado", "Programado", "Publicado"]

LI1 = """Tu web dice una cosa. Tu deck, otra.
Y quien lo recibe lo nota antes de leer una sola cifra.

No hace falta un rebranding. Hace falta un sistema mínimo:
· dos colores, siempre los mismos;
· una tipografía para títulos y otra para texto;
· una plantilla de deck que use todo el equipo.

Con los equipos con los que trabajo, lo primero es poner la web y el deck uno al lado del otro. Las diferencias saltan a la vista en cinco minutos.

¿Cuántas versiones de tu logo hay ahora mismo en vuestro Drive?

Si quieres que lo miremos juntos, la revisión de marca de 30 minutos es gratuita: el enlace está en el primer comentario."""

IG2 = """Dos colores. Siempre los mismos.
Es la regla más barata para que tu startup parezca más grande de lo que es.
Desliza: cómo elegirlos en una tarde y dónde guardarlos para que el equipo no los cambie.
Guárdalo para tu próximo deck.
Revisión de marca gratuita: enlace en la bio."""

LI3 = """Antes de dibujar nada, hago siempre las mismas cinco preguntas.
Ninguna es sobre colores.

1. ¿Quién decide la compra y quién la usa?
2. ¿Con quién te comparan en la primera reunión?
3. ¿Qué frase te gustaría que repitieran de ti?
4. ¿Qué no queréis parecer nunca?
5. ¿Dónde se va a ver la marca la mayor parte del tiempo?

La última cambia todo: si vives en un deck y en LinkedIn, no diseñes para una valla.

En el documento tienes las cinco, con lo que hago con cada respuesta.
¿Cuál de las cinco os costaría más contestar?"""

LI4 = """5 señales de que tu logo te resta seriedad (y ninguna es «es feo»):

1. Tiene tres versiones y nadie sabe cuál es la buena.
2. No se lee a 32 píxeles, el tamaño de una foto de perfil.
3. Solo funciona sobre fondo blanco.
4. Lleva un degradado que no sale igual en ninguna pantalla.
5. La tipografía es la misma que la de tu competidor directo.

Si marcas dos o más, no necesitas un logo nuevo: necesitas ordenarlo.
¿Cuántas has marcado?"""

POSTS = [
    # id, fecha, hora, canal, formato, pilar, título, gancho, cta, estado, copy
    (1, dt.date(2027, 1, 12), "08:30", "LinkedIn", "Texto", 0, "Tu deck y tu web, ¿la misma empresa?", "Tu web dice una cosa. Tu deck, otra.", "Reservar revisión", "Programado", LI1),
    (2, dt.date(2027, 1, 13), "13:00", "Instagram", "Carrusel", 2, "Dos colores, siempre los mismos", "Dos colores. Siempre los mismos.", "Guardar", "Programado", IG2),
    (3, dt.date(2027, 1, 14), "08:30", "LinkedIn", "Carrusel PDF", 1, "Qué pregunto antes de dibujar nada", "Antes de dibujar nada, hago siempre las mismas cinco preguntas.", "Comentar", "Diseñado", LI3),
    (4, dt.date(2027, 1, 19), "08:30", "LinkedIn", "Texto", 0, "5 señales de que tu logo te resta seriedad", "5 señales de que tu logo te resta seriedad (y ninguna es «es feo»)", "Comentar", "Revisado", LI4),
    (5, dt.date(2027, 1, 20), "13:00", "Instagram", "Carrusel", 2, "Una guía de marca en una página", "Tu guía de marca no necesita 40 páginas. Necesita una.", "Guardar", "Borrador", ""),
    (6, dt.date(2027, 1, 21), "08:30", "LinkedIn", "Imagen", 3, "Cómo presento una marca por videollamada", "Presentar una marca por videollamada tiene una regla: nunca compartas la pantalla primero.", "Reservar revisión", "Borrador", ""),
    (7, dt.date(2027, 1, 26), "08:30", "LinkedIn", "Carrusel PDF", 1, "Una paleta en una tarde: mi método", "Así elijo una paleta en una tarde, sin teoría del color.", "Guardar", "Borrador", ""),
    (8, dt.date(2027, 1, 27), "13:00", "Instagram", "Carrusel", 0, "El error de las cuatro tipografías", "Cuatro tipografías en un deck. Ese es el problema.", "Guardar", "Borrador", ""),
    (9, dt.date(2027, 1, 28), "08:30", "LinkedIn", "Texto", 2, "Revisar un diseño sin saber de diseño", "Tres preguntas para revisar un diseño sin saber de diseño.", "Comentar", "Idea", ""),
    (10, dt.date(2027, 2, 2), "08:30", "LinkedIn", "Texto", 0, "Tu logo no necesita un rediseño", "Tu logo probablemente no necesita un rediseño.", "Comentar", "Idea", ""),
    (11, dt.date(2027, 2, 3), "13:00", "Instagram", "Carrusel", 2, "Plantillas que el equipo no rompe", "Si el equipo rompe tus plantillas, el problema es la plantilla.", "Guardar", "Idea", ""),
    (12, dt.date(2027, 2, 4), "08:30", "LinkedIn", "Imagen", 3, "Abro 4 revisiones de marca en febrero", "Abro cuatro revisiones de marca gratuitas en febrero.", "Reservar revisión", "Idea", ""),
]

# Enlace al diseño de Canva (solo las piezas ya diseñadas; en el ejemplo, ficticio)
DISENO = {1: "https://www.canva.com/design/EJEMPLO-01/view", 2: "https://www.canva.com/design/EJEMPLO-02/view", 3: "https://www.canva.com/design/EJEMPLO-03/view"}

# Métricas de EJEMPLO a 7 días (impresiones, reacciones, comentarios, guardados+compartidos, clics, reservas)
METRICAS = {
    1: (2140, 46, 12, 9, 31, 2),
    2: (980, 61, 4, 38, 6, 0),
    3: (1720, 39, 15, 22, 18, 1),
    4: (3050, 88, 27, 14, 22, 1),
    5: (1110, 72, 6, 51, 9, 0),
    6: (1380, 29, 8, 5, 25, 2),
}


def utm_content(i: int) -> str:
    return f"post-{i:02d}"


# ══════════════════════════════════════════════════════════
#  1 · Hoja de cálculo
# ══════════════════════════════════════════════════════════
NAVY = "12263A"
INPUT = PatternFill("solid", fgColor="FFF4D6")  # celdas de entrada
HEAD = PatternFill("solid", fgColor=NAVY)
TOTAL = PatternFill("solid", fgColor="E7F6F3")
thin = Side(style="thin", color="D9D9E3")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
WHITE_B = Font(bold=True, color="FFFFFF")
EUR = '#,##0.00 "€"'
PCT = "0.0%"


def head_row(ws, row: int, labels: list[str], widths: list[int] | None = None):
    for c, label in enumerate(labels, start=1):
        cell = ws.cell(row=row, column=c, value=label)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        cell.border = BOX
    if widths:
        for c, w in enumerate(widths, start=1):
            ws.column_dimensions[get_column_letter(c)].width = w
    ws.row_dimensions[row].height = 30


def title(ws, text: str, sub: str):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=NAVY)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, color="6C6880")


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ─────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, f"Sistema de contenido · {MARCA} (EJEMPLO FICTICIO)", "45 MIN CHALLENGE · Tu departamento de marketing con IA · ActiveXRemote")
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 110
    pasos = [
        "Cómo se usa esta hoja",
        "1. Supuestos: cambia las celdas amarillas (URL de destino, campaña, tarifa interna, horas que tienes cada semana). Todo lo demás se calcula.",
        "2. Pilares: escribe tus 4 pilares y el % objetivo de cada uno. Deben sumar 100 % (la celda de control se pone en rojo si no).",
        "3. Calendario: una fila por publicación. Elige Canal, Formato, Pilar y Estado de las listas desplegables. Etapa, horas, enlace con UTM y «Listo» se rellenan solos.",
        "4. Métricas: a los 7 días de publicar, copia los números de la analítica de LinkedIn / Instagram (o de Buffer) en las celdas amarillas.",
        "5. Dashboard: mira qué pilar genera interacción y reservas, y mueve el % objetivo del mes siguiente.",
        "",
        "Importante",
        "· Las fórmulas están escritas en inglés; Excel y Google Sheets las muestran en tu idioma automáticamente.",
        "· Los datos del caso Faro Estudio y las métricas son de EJEMPLO. Bórralos (celdas amarillas) antes de usar la hoja con tu marca.",
        "· El enlace con UTM se copia tal cual en Buffer. En Instagram los enlaces del texto no son clicables: úsalo en la bio o en una historia.",
        "· Exporta la pestaña Calendario como CSV si prefieres importarla en Notion (Notion → Importar → CSV).",
        "",
        "Leyenda: amarillo = lo rellenas tú · verde = totales · azul oscuro = cabeceras.",
    ]
    for i, p in enumerate(pasos, start=4):
        c = ws.cell(row=i, column=2, value=p)
        c.alignment = Alignment(wrap_text=True)
        if p in ("Cómo se usa esta hoja", "Importante"):
            c.font = Font(bold=True, size=12, color=NAVY)
    ws["B17"].fill = INPUT

    # ── Supuestos ─────────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos", "Cambia solo las celdas amarillas.")
    s.column_dimensions["A"].width = 38
    s.column_dimensions["B"].width = 44
    s.column_dimensions["C"].width = 60
    rows = [
        ("Marca", MARCA, "Nombre que aparece en los informes"),  # B4
        ("URL de destino (sin parámetros)", WEB, "La página donde se reserva la revisión"),  # B5
        ("utm_medium", "social", "GA4 lo agrupa como «Organic Social»"),  # B6
        ("utm_campaign", CAMPANA, "Una por mes: contenido-AAAA-MM"),  # B7
        ("Tarifa interna (€/hora)", 60, "Lo que vale tu hora; sirve para calcular el coste real del contenido"),  # B8
        ("Horas disponibles por semana", 3.5, "Tiempo que de verdad puedes dedicar"),  # B9
        ("Semanas del plan", 4, ""),  # B10
        ("Objetivo de reservas del mes", 6, "Revisiones de marca reservadas"),  # B11
    ]
    for i, (k, v, n) in enumerate(rows, start=4):
        s.cell(row=i, column=1, value=k).font = Font(bold=True)
        c = s.cell(row=i, column=2, value=v)
        c.fill = INPUT
        c.border = BOX
        s.cell(row=i, column=3, value=n).font = Font(color="6C6880")
    s["B8"].number_format = EUR
    # Formatos (tabla de búsqueda)
    s["A14"] = "Formatos y horas de producción"
    s["A14"].font = Font(bold=True, size=12, color=NAVY)
    head_row(s, 15, ["Formato", "Horas por pieza", "Nota"])
    for i, (f, h, n) in enumerate(FORMATOS, start=16):
        s.cell(row=i, column=1, value=f).border = BOX
        c = s.cell(row=i, column=2, value=h)
        c.fill = INPUT
        c.border = BOX
        c.number_format = "0.00"
        s.cell(row=i, column=3, value=n).border = BOX
    # Capacidad
    s["A22"] = "Capacidad"
    s["A22"].font = Font(bold=True, size=12, color=NAVY)
    s["A23"] = "Horas necesarias (todo el plan)"
    s["B23"] = "=SUM(Calendario!N5:N16)"
    s["A24"] = "Horas necesarias por semana"
    s["B24"] = "=IFERROR(B23/B10,0)"
    s["A25"] = "¿Cabe en tu semana?"
    s["B25"] = '=IF(B24<=B9,"Sí: cabe","No: quita una pieza o cambia carrusel por texto")'
    s["A26"] = "Coste interno del plan"
    s["B26"] = "=B23*B8"
    s["B26"].number_format = EUR
    for r in range(23, 27):
        s.cell(row=r, column=1).font = Font(bold=True)
        s.cell(row=r, column=2).fill = TOTAL
    s["B23"].number_format = "0.00"
    s["B24"].number_format = "0.00"

    # ── Pilares ───────────────────────────────────────────
    p = wb.create_sheet("Pilares")
    title(p, "Pilares de contenido", "Cuatro temas de los que hablarás siempre. El % objetivo debe sumar 100 %.")
    head_row(p, 4, ["Pilar", "% objetivo", "Etapa", "Para qué sirve", "Piezas en el plan", "% real", "Desvío"], [30, 12, 14, 64, 16, 10, 10])
    for i, (n, pct, etapa, para) in enumerate(PILARES, start=5):
        for col, val in enumerate([n, pct, etapa, para], start=1):
            c = p.cell(row=i, column=col, value=val)
            c.fill = INPUT
            c.border = BOX
            c.alignment = Alignment(wrap_text=True, vertical="top")
        p.cell(row=i, column=2).number_format = "0%"
        p.cell(row=i, column=5, value=f"=COUNTIF(Calendario!$H$5:$H$16,A{i})").border = BOX
        c = p.cell(row=i, column=6, value=f"=IFERROR(E{i}/$E$9,0)")
        c.number_format = "0%"
        c.border = BOX
        c = p.cell(row=i, column=7, value=f"=F{i}-B{i}")
        c.number_format = "+0%;-0%;0%"
        c.border = BOX
    p["A9"] = "Total"
    p["B9"] = "=SUM(B5:B8)"
    p["E9"] = "=SUM(E5:E8)"
    p["F9"] = "=SUM(F5:F8)"
    for col in "ABCDEFG":
        p[f"{col}9"].fill = TOTAL
        p[f"{col}9"].font = Font(bold=True)
    p["B9"].number_format = "0%"
    p["F9"].number_format = "0%"
    p["A10"] = '=IF(ROUND(B9,4)=1,"Control: los % suman 100 %","Control: los % NO suman 100 %, corrígelos")'
    p.conditional_formatting.add("A10", FormulaRule(formula=["ROUND($B$9,4)<>1"], font=Font(bold=True, color="B3261E")))
    p.conditional_formatting.add("G5:G8", CellIsRule(operator="lessThan", formula=["-0.1"], font=Font(color="B3261E", bold=True)))

    # ── Calendario ────────────────────────────────────────
    c = wb.create_sheet("Calendario")
    title(c, "Calendario de contenido · enero–febrero 2027 (ejemplo)", "Amarillo = lo rellenas tú. Etapa, día, semana, horas, enlace y «Listo» se calculan.")
    cols = ["ID", "Fecha", "Día", "Semana", "Hora", "Canal", "Formato", "Pilar", "Etapa", "Título", "Gancho (1.ª línea)", "CTA", "Estado", "Horas", "Enlace con UTM", "¿Listo para programar?"]
    head_row(c, 4, cols, [5, 12, 6, 8, 7, 11, 13, 26, 12, 40, 56, 18, 12, 7, 70, 16])
    for r, post in enumerate(POSTS, start=5):
        pid, fecha, hora, canal, formato, pil, tit, gancho, cta, estado, _copy = post
        vals = {1: pid, 2: fecha, 5: hora, 6: canal, 7: formato, 8: PILARES[pil][0], 10: tit, 11: gancho, 12: cta, 13: estado}
        for col, v in vals.items():
            cell = c.cell(row=r, column=col, value=v)
            cell.fill = INPUT
        c.cell(row=r, column=2).number_format = "DD/MM/YYYY"
        c.cell(row=r, column=3, value=f'=CHOOSE(WEEKDAY(B{r},2),"Lun","Mar","Mié","Jue","Vie","Sáb","Dom")')
        c.cell(row=r, column=4, value=f"=WEEKNUM(B{r},2)")
        c.cell(row=r, column=9, value=f'=IFERROR(VLOOKUP(H{r},Pilares!$A$5:$C$8,3,FALSE),"Elige pilar")')
        c.cell(row=r, column=14, value=f"=IFERROR(VLOOKUP(G{r},Supuestos!$A$16:$B$19,2,FALSE),0)").number_format = "0.00"
        c.cell(
            row=r,
            column=15,
            value=f'=Supuestos!$B$5&"?utm_source="&LOWER(F{r})&"&utm_medium="&Supuestos!$B$6&"&utm_campaign="&Supuestos!$B$7&"&utm_content=post-"&TEXT(A{r},"00")',
        )
        c.cell(row=r, column=16, value=f'=IF(OR(M{r}="Diseñado",M{r}="Programado",M{r}="Publicado"),"Sí","No")')
        for col in range(1, 17):
            cell = c.cell(row=r, column=col)
            cell.border = BOX
            cell.alignment = Alignment(vertical="top", wrap_text=col in (10, 11))
    tr = 17
    c.cell(row=tr, column=1, value="Total")
    c.cell(row=tr, column=10, value='=COUNTA(J5:J16)&" publicaciones"')
    c.cell(row=tr, column=13, value='=COUNTIF(P5:P16,"Sí")&" listas"')
    c.cell(row=tr, column=14, value="=SUM(N5:N16)").number_format = "0.00"
    for col in range(1, 17):
        c.cell(row=tr, column=col).fill = TOTAL
        c.cell(row=tr, column=col).font = Font(bold=True)
    c.freeze_panes = "C5"
    # Validaciones
    dv_canal = DataValidation(type="list", formula1='"' + ",".join(CANALES) + '"', allow_blank=True)
    dv_form = DataValidation(type="list", formula1="=Supuestos!$A$16:$A$19", allow_blank=True)
    dv_pil = DataValidation(type="list", formula1="=Pilares!$A$5:$A$8", allow_blank=True)
    dv_est = DataValidation(type="list", formula1='"' + ",".join(ESTADOS) + '"', allow_blank=True)
    dv_fecha = DataValidation(type="date", operator="greaterThan", formula1="DATE(2020,1,1)", allow_blank=True)
    for dv, rng in ((dv_canal, "F5:F16"), (dv_form, "G5:G16"), (dv_pil, "H5:H16"), (dv_est, "M5:M16"), (dv_fecha, "B5:B16")):
        dv.error = "Elige un valor de la lista"
        dv.showErrorMessage = True
        c.add_data_validation(dv)
        dv.add(rng)
    c.conditional_formatting.add("P5:P16", CellIsRule(operator="equal", formula=['"Sí"'], fill=PatternFill("solid", fgColor="DBEDDB")))
    c.conditional_formatting.add("M5:M16", CellIsRule(operator="equal", formula=['"Idea"'], font=Font(color="8A8597")))

    # ── UTM ───────────────────────────────────────────────
    u = wb.create_sheet("UTM")
    title(u, "Constructor de enlaces UTM", "Para enlaces sueltos (bio de Instagram, historias, firma). Rellena lo amarillo.")
    head_row(u, 4, ["Dónde va el enlace", "utm_source", "utm_content", "Enlace final"], [34, 16, 22, 100])
    utm_rows = [("Bio de Instagram", "instagram", "bio"), ("Historia con sticker de enlace", "instagram", "historia"), ("Primer comentario de LinkedIn", "linkedin", "primer-comentario"), ("Sección Destacado del perfil de LinkedIn", "linkedin", "destacado")]
    for i, (d, src, cont) in enumerate(utm_rows, start=5):
        for col, v in enumerate([d, src, cont], start=1):
            cell = u.cell(row=i, column=col, value=v)
            cell.fill = INPUT
            cell.border = BOX
        u.cell(row=i, column=4, value=f'=Supuestos!$B$5&"?utm_source="&B{i}&"&utm_medium="&Supuestos!$B$6&"&utm_campaign="&Supuestos!$B$7&"&utm_content="&C{i}').border = BOX
    u["A11"] = "Reglas: todo en minúsculas, sin espacios ni tildes; una campaña por mes; utm_content distinto en cada pieza para saber cuál trajo la reserva."
    u["A11"].font = Font(italic=True, color="6C6880")

    # ── Métricas ──────────────────────────────────────────
    m = wb.create_sheet("Métricas")
    title(m, "Métricas a 7 días (DATOS DE EJEMPLO)", "Copia los números de la analítica de cada red a los 7 días de publicar. Bórralos antes de usar la hoja.")
    head_row(
        m,
        4,
        ["ID", "Título", "Canal", "Pilar", "Impresiones", "Reacciones", "Comentarios", "Guardados + compartidos", "Clics al enlace", "Reservas", "Interacciones", "Tasa de interacción", "CTR", "Coste interno", "Coste por reserva"],
        [5, 40, 11, 26, 12, 11, 12, 13, 11, 10, 12, 12, 9, 12, 12],
    )
    for r, post in enumerate(POSTS, start=5):
        pid = post[0]
        m.cell(row=r, column=1, value=pid)
        m.cell(row=r, column=2, value=f'=IFERROR(VLOOKUP(A{r},Calendario!$A$5:$J$16,10,FALSE),"")')
        m.cell(row=r, column=3, value=f'=IFERROR(VLOOKUP(A{r},Calendario!$A$5:$F$16,6,FALSE),"")')
        m.cell(row=r, column=4, value=f'=IFERROR(VLOOKUP(A{r},Calendario!$A$5:$H$16,8,FALSE),"")')
        vals = METRICAS.get(pid)
        for k in range(6):
            cell = m.cell(row=r, column=5 + k, value=vals[k] if vals else None)
            cell.fill = INPUT
            cell.number_format = "#,##0"
        m.cell(row=r, column=11, value=f"=SUM(F{r}:H{r})").number_format = "#,##0"
        m.cell(row=r, column=12, value=f'=IF(E{r}>0,K{r}/E{r},"")').number_format = PCT
        m.cell(row=r, column=13, value=f'=IF(E{r}>0,I{r}/E{r},"")').number_format = PCT
        m.cell(row=r, column=14, value=f"=IFERROR(VLOOKUP(A{r},Calendario!$A$5:$N$16,14,FALSE)*Supuestos!$B$8,0)").number_format = EUR
        m.cell(row=r, column=15, value=f'=IF(J{r}>0,N{r}/J{r},"")').number_format = EUR
        for col in range(1, 16):
            m.cell(row=r, column=col).border = BOX
    tr = 17
    m.cell(row=tr, column=1, value="Total")
    for col in range(5, 12):
        L = get_column_letter(col)
        m.cell(row=tr, column=col, value=f"=SUM({L}5:{L}16)").number_format = "#,##0"
    m.cell(row=tr, column=12, value='=IF(E17>0,K17/E17,"")').number_format = PCT
    m.cell(row=tr, column=13, value='=IF(E17>0,I17/E17,"")').number_format = PCT
    m.cell(row=tr, column=14, value="=SUM(N5:N16)").number_format = EUR
    m.cell(row=tr, column=15, value='=IF(J17>0,N17/J17,"")').number_format = EUR
    for col in range(1, 16):
        m.cell(row=tr, column=col).fill = TOTAL
        m.cell(row=tr, column=col).font = Font(bold=True)
    m.freeze_panes = "C5"
    dv_num = DataValidation(type="whole", operator="greaterThanOrEqual", formula1="0", allow_blank=True)
    dv_num.error = "Solo números enteros, 0 o más"
    m.add_data_validation(dv_num)
    dv_num.add("E5:J16")

    # ── Dashboard ─────────────────────────────────────────
    d = wb.create_sheet("Dashboard")
    title(d, f"Dashboard · {MARCA}", "Se calcula solo a partir de Calendario y Métricas.")
    kpis = [
        ("Publicaciones planificadas", "=COUNTA(Calendario!J5:J16)", "0"),  # B4
        ("Publicaciones con métricas", '=COUNTIF(Métricas!E5:E16,">0")', "0"),  # B5
        ("Impresiones", "=Métricas!E17", "#,##0"),  # B6
        ("Tasa de interacción media", "=Métricas!L17", PCT),  # B7
        ("Clics al enlace", "=Métricas!I17", "#,##0"),  # B8
        ("Reservas", "=Métricas!J17", "0"),  # B9
        ("Objetivo de reservas", "=Supuestos!B11", "0"),  # B10
        ("Avance hacia el objetivo", "=IFERROR(B9/B10,0)", "0%"),  # B11
        ("Coste interno por reserva", "=Métricas!O17", EUR),  # B12
    ]
    d.column_dimensions["A"].width = 30
    for col, w in zip("BCDEFGH", [16, 14, 14, 16, 14, 14, 14]):
        d.column_dimensions[col].width = w
    for i, (k, f, fmt) in enumerate(kpis, start=4):
        d.cell(row=i, column=1, value=k).font = Font(bold=True)
        cell = d.cell(row=i, column=2, value=f)
        cell.number_format = fmt
        cell.fill = TOTAL
        cell.font = Font(bold=True, size=12, color=NAVY)
        cell.border = BOX
    head_row(d, 15, ["Pilar", "Piezas", "% real", "% objetivo", "Impresiones", "Interacciones", "Tasa interacción", "Reservas"])
    for i in range(4):
        r = 16 + i
        d.cell(row=r, column=1, value=f"=Pilares!A{5 + i}")
        d.cell(row=r, column=2, value=f"=COUNTIF(Calendario!$H$5:$H$16,A{r})")
        d.cell(row=r, column=3, value=f"=Pilares!F{5 + i}").number_format = "0%"
        d.cell(row=r, column=4, value=f"=Pilares!B{5 + i}").number_format = "0%"
        d.cell(row=r, column=5, value=f"=SUMIF(Métricas!$D$5:$D$16,A{r},Métricas!$E$5:$E$16)").number_format = "#,##0"
        d.cell(row=r, column=6, value=f"=SUMIF(Métricas!$D$5:$D$16,A{r},Métricas!$K$5:$K$16)").number_format = "#,##0"
        d.cell(row=r, column=7, value=f"=IF(E{r}>0,F{r}/E{r},0)").number_format = PCT
        d.cell(row=r, column=8, value=f"=SUMIF(Métricas!$D$5:$D$16,A{r},Métricas!$J$5:$J$16)")
        for col in range(1, 9):
            d.cell(row=r, column=col).border = BOX
    head_row(d, 22, ["Canal", "Piezas", "Impresiones", "Interacciones", "Tasa interacción", "Clics", "Reservas"])
    for i, canal in enumerate(CANALES):
        r = 23 + i
        d.cell(row=r, column=1, value=canal)
        d.cell(row=r, column=2, value=f"=COUNTIF(Calendario!$F$5:$F$16,A{r})")
        d.cell(row=r, column=3, value=f"=SUMIF(Métricas!$C$5:$C$16,A{r},Métricas!$E$5:$E$16)").number_format = "#,##0"
        d.cell(row=r, column=4, value=f"=SUMIF(Métricas!$C$5:$C$16,A{r},Métricas!$K$5:$K$16)").number_format = "#,##0"
        d.cell(row=r, column=5, value=f"=IF(C{r}>0,D{r}/C{r},0)").number_format = PCT
        d.cell(row=r, column=6, value=f"=SUMIF(Métricas!$C$5:$C$16,A{r},Métricas!$I$5:$I$16)")
        d.cell(row=r, column=7, value=f"=SUMIF(Métricas!$C$5:$C$16,A{r},Métricas!$J$5:$J$16)")
        for col in range(1, 8):
            d.cell(row=r, column=col).border = BOX
    d["A26"] = "Cómo leerlo: sube el % del pilar con más tasa de interacción y reservas; baja el que no genera nada después de 3 piezas. Cambia una variable cada mes."
    d["A26"].font = Font(italic=True, color="6C6880")

    ch = BarChart()
    ch.type = "bar"
    ch.title = "Tasa de interacción por pilar"
    ch.y_axis.numFmt = "0%"
    ch.add_data(Reference(d, min_col=7, min_row=15, max_row=19), titles_from_data=True)
    ch.set_categories(Reference(d, min_col=1, min_row=16, max_row=19))
    ch.height = 7
    ch.width = 16
    ch.legend = None
    d.add_chart(ch, "J3")

    ch2 = BarChart()
    ch2.title = "Reservas por pilar"
    ch2.add_data(Reference(d, min_col=8, min_row=15, max_row=19), titles_from_data=True)
    ch2.set_categories(Reference(d, min_col=1, min_row=16, max_row=19))
    ch2.height = 7
    ch2.width = 16
    ch2.legend = None
    d.add_chart(ch2, "J20")

    wb.save(OUT / "faro-sistema-de-contenido.xlsx")


# ══════════════════════════════════════════════════════════
#  2 · CSV para Notion
# ══════════════════════════════════════════════════════════
def build_notion_csv():
    path = OUT / "notion-calendario-contenido.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Título", "Fecha", "Canal", "Formato", "Pilar", "Etapa", "Estado", "Gancho", "CTA", "Copy", "Diseño", "Enlace UTM"])
        for pid, fecha, hora, canal, formato, pil, tit, gancho, cta, estado, copy in POSTS:
            enlace = f"{WEB}?utm_source={canal.lower()}&utm_medium=social&utm_campaign={CAMPANA}&utm_content={utm_content(pid)}"
            w.writerow([tit, f"{fecha.isoformat()} {hora}", canal, formato, PILARES[pil][0], PILARES[pil][2], estado, gancho, cta, copy, DISENO.get(pid, ""), enlace])


# ══════════════════════════════════════════════════════════
#  3 · CSV para «Crear en bloque» de Canva
# ══════════════════════════════════════════════════════════
def build_canva_csv():
    path = OUT / "canva-crear-en-bloque.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        # Los nombres de columna son los que conectas con los textos de la plantilla.
        w.writerow(["numero", "pilar", "titular", "apoyo", "pie"])
        for pid, fecha, hora, canal, formato, pil, tit, gancho, cta, estado, copy in POSTS:
            apoyo = {
                "Reservar revisión": "Revisión de marca gratuita · 30 min",
                "Guardar": "Guárdalo para tu próximo deck",
                "Comentar": "Te leo en comentarios",
            }[cta]
            w.writerow([f"{pid:02d}", PILARES[pil][0].upper(), tit, apoyo, f"faro · {canal.lower()}"])


# ══════════════════════════════════════════════════════════
#  4 · Instrucciones del proyecto de IA + prompts
# ══════════════════════════════════════════════════════════
PROJECT_MD = f"""# Proyecto de IA · {MARCA} (ejemplo ficticio)

> 45 MIN CHALLENGE · Tu departamento de marketing con IA · ActiveXRemote
> Pega el bloque «Instrucciones del proyecto» en Claude → Proyectos → Crear proyecto → «Instrucciones».
> Sube como conocimiento del proyecto: guia-de-voz-y-playbook.docx y, si la tienes, tu página de servicios en PDF.
> Funciona igual en ChatGPT (Proyecto → Instrucciones) o en un Gem de Gemini.
> Cambia todo lo que va entre [corchetes] y los datos de Faro por los tuyos.

---

## Instrucciones del proyecto (copiar entero)

```
Eres el equipo de contenido de {MARCA}, un estudio de identidad de marca de una sola persona
para startups remotas de 2 a 15 personas (España y Latinoamérica).

OBJETIVO DEL CONTENIDO
Que equipos fundadores reserven una revisión de marca gratuita de 30 minutos
({WEB}). La oferta principal (sprint de marca de 2 semanas) no se menciona
salvo en el pilar «Casos y oferta».

PÚBLICO
Fundadores y responsables de producto sin diseñador en plantilla. Les preocupa parecer
pequeños o poco serios ante clientes e inversores. No saben de diseño y no quieren aprender teoría.

VOZ
- De tú, cercana y directa. Frases cortas. Un párrafo = una idea.
- Concreta: números de la vida real (32 píxeles, 2 colores, 5 minutos), nunca promesas.
- Sin jerga de diseño ("kerning", "branding 360", "sinergia"). Si hace falta un término, explícalo en 5 palabras.
- Prohibido: emojis, signos de exclamación seguidos, "en el dinámico mundo actual",
  "descubre", "potencia", "revoluciona", "en este artículo exploraremos".

PILARES (y su % del mes)
1. Errores de marca (35 %) · atracción
2. Del boceto a la marca (20 %) · confianza
3. Herramientas sin diseñador (30 %) · utilidad
4. Casos y oferta (15 %) · conversión

REGLAS QUE NO SE NEGOCIAN
- No inventes cifras, estudios, clientes, testimonios ni resultados. Si hace falta un dato,
  escribe [DATO: qué falta] para que lo ponga yo.
- No uses nombres ni datos de clientes reales aunque aparezcan en los archivos.
- Una sola llamada a la acción por pieza.
- Si te pido algo que contradice estas reglas, avísame antes de hacerlo.

FORMATO DE SALIDA
Devuelve siempre: (1) la pieza lista para pegar, (2) una línea "Gancho alternativo:",
(3) una línea "Revisar:" con cualquier afirmación que yo deba comprobar.
```

---

## Biblioteca de prompts

### 1 · Pilares y mezcla del mes
```
Con las instrucciones del proyecto y la guía de voz adjunta, revisa los 4 pilares.
Para cada uno dame: objetivo, etapa (atracción, confianza, utilidad o conversión),
3 subtemas que todavía no hayamos tocado y el formato que mejor le va
(texto, imagen, carrusel o carrusel PDF). Termina con una tabla: pilar | % del mes | piezas en 4 semanas
para un total de [12] piezas ([8] LinkedIn y [4] Instagram).
```

### 2 · Banco de ideas con puntuación
```
Genera 16 ideas de publicación (4 por pilar) en una tabla con columnas:
n.º | pilar | título (máx. 9 palabras) | gancho de la primera línea | formato | canal |
impacto (1–5) | confianza (1–5) | facilidad (1–5) | ICE (media de las tres).
Ordena de mayor a menor ICE. Confianza = lo seguro que estás de que le importa al público del proyecto.
Nada de ideas que necesiten datos que no tengo.
```

### 3 · Publicación de LinkedIn
```
Escribe la publicación de LinkedIn de la idea n.º [X].
Estructura: gancho (máx. 2 líneas, se tiene que entender antes del «ver más») → tensión
(el problema con las palabras del cliente) → 3 a 5 puntos concretos → cierre con una pregunta
fácil de contestar → CTA: [la de la idea].
Longitud: 120–200 palabras. Sin hashtags dentro del texto; como mucho 3 al final.
```

### 4 · Carrusel (Instagram o PDF de LinkedIn)
```
Convierte la idea n.º [X] en un carrusel de 6 diapositivas de 1080×1350.
Para cada diapositiva: titular (máx. 8 palabras) y texto de apoyo (máx. 18 palabras).
D1 = gancho, D2 = el problema, D3–D5 = un paso por diapositiva, D6 = CTA.
Después, el texto que acompaña (Instagram: 60–110 palabras; LinkedIn: 80–150) y un
«título del documento» de máx. 60 caracteres para el PDF de LinkedIn.
Devuélvelo también como tabla CSV con columnas: numero,titular,apoyo
para usarla en «Crear en bloque» de Canva.
```

### 5 · Revisión de editor y cumplimiento
```
Revisa este texto como editor exigente y responsable de cumplimiento:
1. Marca entre [corchetes] toda afirmación, cifra o ejemplo que no salga de los archivos del proyecto.
2. Señala frases genéricas o con tono de texto de IA y propone una versión más directa.
3. Comprueba: una sola CTA, sin datos personales de terceros, sin promesas de resultados,
   sin menciones a clientes sin permiso escrito.
4. Puntúa de 1 a 10: claridad, voz de la marca y utilidad. Si alguna baja de 8, reescribe solo esa parte.
No cambies nada más.
TEXTO:
[pega aquí]
```

### 6 · Reciclar una pieza en cuatro
```
A partir de esta publicación que ha funcionado, crea:
(a) un carrusel de 6 diapositivas para Instagram, (b) una versión corta de LinkedIn de 60 palabras
con otro gancho, (c) 3 historias de Instagram con un sticker de encuesta o pregunta,
(d) un párrafo para la newsletter. Mantén la idea; cambia el ángulo y el gancho en cada pieza.
PUBLICACIÓN:
[pega aquí]
```

### 7 · Análisis del mes
```
Te pego la pestaña Métricas de mi hoja (CSV). Calcula por pilar y por formato:
tasa de interacción, CTR y reservas. Dime en 5 puntos:
qué pilar subir, cuál bajar, qué formato repetir, qué gancho ha funcionado mejor y
una sola prueba para el mes que viene (cambia una variable). No saques conclusiones con menos de 3 piezas por grupo.
CSV:
[pega aquí]
```

### 8 · Respuestas a comentarios
```
Propón 3 respuestas posibles (máx. 40 palabras) a este comentario, en la voz del proyecto.
Una que aporte un dato práctico, una que haga una pregunta y una que invite a seguir por mensaje
solo si la persona ha mostrado interés. Nada de respuestas genéricas tipo «¡Gracias por comentar!».
COMENTARIO:
[pega aquí]
```

---

## Privacidad
- No subas al proyecto contratos, facturas, datos personales de clientes ni conversaciones privadas.
- Revisa la configuración de privacidad de tu herramienta (en Claude: Ajustes → Privacidad) y decide
  si permites que tus chats se usen para mejorar los modelos.
- Para hablar de un cliente en público necesitas su permiso por escrito (RGPD y su contrato contigo).
"""


def build_md():
    (OUT / "proyecto-ia-instrucciones.md").write_text(PROJECT_MD, encoding="utf-8")


# ══════════════════════════════════════════════════════════
#  5 · Guía de voz y playbook (DOCX)
# ══════════════════════════════════════════════════════════
def shade(cell, hex_color: str):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tcPr.append(shd)


def table(doc, headers, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    for i, h in enumerate(headers):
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


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for sec in doc.sections:
        sec.left_margin = sec.right_margin = Cm(2)
        sec.top_margin = sec.bottom_margin = Cm(1.8)

    h = doc.add_heading(f"Guía de voz y playbook de contenido · {MARCA}", level=0)
    h.runs[0].font.color.rgb = RGBColor(0x12, 0x26, 0x3A)
    p = doc.add_paragraph()
    r = p.add_run("Ejemplo ficticio del 45 MIN CHALLENGE «Tu departamento de marketing con IA» · ActiveXRemote. "
                  "Sustituye los datos de Faro por los tuyos. Súbelo como conocimiento a tu proyecto de IA.")
    r.italic = True
    r.font.color.rgb = RGBColor(0x6C, 0x68, 0x80)

    doc.add_heading("1. Posicionamiento en seis líneas", level=1)
    table(doc, ["Pregunta", "Faro Estudio (ejemplo)"], [
        ("Qué hago", "Identidad de marca para startups remotas que empiezan."),
        ("Para quién", "Equipos fundadores de 2 a 15 personas, sin diseñador en plantilla."),
        ("Qué le preocupa", "Parecer pequeños o poco serios ante clientes e inversores."),
        ("Cómo hablo", "De tú, cercano y directo, sin jerga de diseño."),
        ("Qué no digo nunca", "Promesas de resultados, cifras que no pueda demostrar, nombres de clientes sin permiso."),
        ("Qué quiero que hagan", "Reservar una revisión de marca gratuita de 30 minutos."),
    ], [4.5, 12.5])

    doc.add_heading("2. La voz en cuatro escalas", level=1)
    doc.add_paragraph("Puntúa de 1 a 10 dónde está tu marca en cada escala. La IA lo entiende mejor que adjetivos sueltos.")
    table(doc, ["Escala", "Faro", "Así suena", "Así no"], [
        ("Formal ← → Cercana", "8", "«Te lo enseño en cinco minutos.»", "«Le presentamos nuestra metodología.»"),
        ("Seria ← → Divertida", "4", "Una broma por pieza, como mucho.", "Memes y juegos de palabras en cada línea."),
        ("Técnica ← → Sencilla", "8", "«No se lee a 32 píxeles.»", "«Problemas de legibilidad a escala reducida.»"),
        ("Prudente ← → Atrevida", "6", "«Probablemente no necesitas un logo nuevo.»", "«Tu logo es horrible.»"),
    ], [4, 1.4, 5.8, 5.8])

    doc.add_heading("3. Palabras", level=1)
    table(doc, ["Usamos", "Evitamos"], [
        ("sistema, plantilla, regla, en una tarde, a la vista", "branding 360, sinergia, potenciar, revolucionar, disruptivo"),
        ("tu equipo, tu deck, tu web, tus clientes", "nuestros valores, nuestra pasión, somos líderes"),
        ("números concretos de la vida real (2 colores, 32 px)", "porcentajes sin fuente («el 80 % de los inversores…»)"),
    ], [8.5, 8.5])

    doc.add_heading("4. Antes y después", level=1)
    table(doc, ["Texto de IA sin guía", "Con la guía de Faro"], [
        ("En el dinámico mundo actual, la marca es clave para el éxito de tu startup.", "Tu web dice una cosa. Tu deck, otra."),
        ("El 80 % de los inversores descarta un deck por su diseño.", "[Cifra eliminada: sin fuente.] Quien lo recibe lo nota antes de leer una sola cifra."),
        ("En este artículo exploraremos cómo conseguirlo.", "En el carrusel del jueves te enseño cómo, paso a paso."),
        ("¡¡Reserva ya tu sesión GRATIS!!", "Si quieres que lo miremos juntos, la revisión de 30 minutos es gratuita."),
    ], [8.5, 8.5])

    doc.add_heading("5. Pilares y mezcla del mes", level=1)
    table(doc, ["Pilar", "% del mes", "Etapa", "Para qué sirve"], [(n, f"{int(round(p * 100))} %", e, d) for n, p, e, d in PILARES], [4.5, 2, 2.5, 8])

    doc.add_heading("6. Especificaciones por formato", level=1)
    doc.add_paragraph("Comprueba los límites en la ayuda oficial de cada red antes de publicar: cambian a menudo.")
    table(doc, ["Formato", "Tamaño", "Texto", "Notas"], [
        ("LinkedIn · texto", "Sin imagen o 1080×1350", "120–200 palabras", "El gancho tiene que entenderse en las dos primeras líneas, antes de «ver más»."),
        ("LinkedIn · carrusel PDF", "1080×1350 por página, 6 páginas", "80–150 palabras + título del documento", "Se sube como documento PDF. En Buffer el título del documento es obligatorio."),
        ("Instagram · carrusel", "1080×1350 (4:5), 6 diapositivas", "60–110 palabras", "Los enlaces del texto no son clicables: «enlace en la bio» o historia con sticker de enlace."),
        ("Imagen única", "1080×1350", "Según canal", "Siempre desde la plantilla; nunca un diseño nuevo."),
    ], [3.5, 3.8, 3.4, 6.3])

    doc.add_heading("7. Rutina semanal (unas 3 horas)", level=1)
    table(doc, ["Cuándo", "Qué", "Herramienta", "Tiempo"], [
        ("Lunes", "Eliges 3 ideas del banco por ICE y generas los textos con el proyecto de IA.", "Claude (proyecto)", "50 min"),
        ("Martes", "Revisión de editor + lectura en voz alta. Estado → Revisado.", "Claude + Notion", "35 min"),
        ("Miércoles", "Diseños con «Crear en bloque» desde la plantilla. Estado → Diseñado.", "Canva", "60 min"),
        ("Jueves", "Programas en Buffer con el enlace UTM. Estado → Programado.", "Buffer + Notion", "20 min"),
        ("Viernes (último del mes)", "Copias métricas a la hoja y decides la mezcla del mes siguiente.", "Hoja de cálculo", "15 min"),
    ], [3.3, 8.2, 3.3, 2.2])

    doc.add_heading("8. Cumplimiento: lo que no se negocia", level=1)
    for t in [
        "Datos personales (RGPD): no metas en la IA datos de clientes, contratos ni conversaciones privadas. Para usar el nombre, el logo o un resultado de un cliente necesitas su permiso por escrito.",
        "Nada de promesas ni cifras sin fuente: si no lo puedes demostrar, no lo publicas.",
        "Plataformas: cumple las condiciones de uso de LinkedIn y de Instagram. Sin bots de interacción, sin «grupos de interacción» automatizados, sin comprar seguidores, sin extraer datos de perfiles.",
        "Mensajes directos: solo a quien ha mostrado interés (ha comentado, preguntado o te ha escrito). Nada de mensajes masivos.",
        "Contenido patrocinado o colaboraciones pagadas: identifícalo como publicidad con la herramienta de la propia red.",
        "Imágenes, fuentes y música: solo con licencia (las de la biblioteca de Canva tienen su propia licencia; léela si es un uso comercial).",
        "Etiqueta de IA: si una imagen es generada por IA y parece real, márcala; algunas redes lo exigen.",
    ]:
        doc.add_paragraph(t, style="List Bullet")
    p = doc.add_paragraph()
    r = p.add_run("Aviso: esta guía es orientativa y no es asesoría legal. Si tratas datos personales o haces publicidad, "
                  "confirma tus obligaciones con un profesional y consulta la Agencia Española de Protección de Datos (aepd.es).")
    r.italic = True
    r.font.size = Pt(9)

    doc.add_heading("9. Checklist antes de programar", level=1)
    for t in [
        "Gancho comprensible en las dos primeras líneas.",
        "Una sola CTA y su enlace con UTM (utm_content distinto por pieza).",
        "Sin [corchetes] ni [DATO] pendientes.",
        "Leído en voz alta: suena a ti.",
        "Diseño hecho desde la plantilla, 1080×1350, texto legible en el móvil.",
        "Fila de Notion con Copy, Diseño y Estado = Programado.",
    ]:
        doc.add_paragraph("☐  " + t)

    doc.save(OUT / "guia-de-voz-y-playbook.docx")


if __name__ == "__main__":
    build_xlsx()
    build_notion_csv()
    build_canva_csv()
    build_md()
    build_docx()
    for f in sorted(OUT.iterdir()):
        print(f"{f.stat().st_size:>8}  {f.name}")
