#!/usr/bin/env python3
"""Descargables del challenge «Valida tu idea en 45 minutos» (versión PRO).

Genera en private/challenges/valida-tu-idea/:
  - validacion-delega.xlsx             cuadro de mando de validación (9 pestañas, fórmulas)
  - guion-entrevista-descubrimiento.docx  guion de entrevista (20 min) + notas + RGPD
  - lienzo-validacion-experimentos.pdf  lienzo de la idea, tarjetas de experimento y escalera de señales
  - landing-preventa-delega.zip        landing de preventa (index.html + styles.css + script.js)
  - prompts-validacion.md              prompts de sistema para ChatGPT

El caso «Delega» es ficticio: todas las cifras son de ejemplo, no datos de
mercado. Reproducible: python3 scripts/challenges/valida-tu-idea/build.py
"""

from __future__ import annotations

import random
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas as pdfcanvas

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "valida-tu-idea"
OUT.mkdir(parents=True, exist_ok=True)

VIOLET = "5B4BF5"
INK = "161326"
INPUT = "FFF4CC"
SOFT = "F1EFFC"
OKC = "D9F2EC"
BADC = "FDE2DF"

# ══════════════════════════════════════════════════════════
#  1 · Hoja de cálculo
# ══════════════════════════════════════════════════════════

thin = Side(style="thin", color="D9D6E8")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
H_FONT = Font(bold=True, color="FFFFFF")
H_FILL = PatternFill("solid", fgColor=VIOLET)
IN_FILL = PatternFill("solid", fgColor=INPUT)
SOFT_FILL = PatternFill("solid", fgColor=SOFT)
TOT_FONT = Font(bold=True)
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
PCT = "0.0%"
INT = "#,##0"


def title(ws, text: str, sub: str):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, size=10, color="6C6880")


def header(ws, row: int, cols: list[str], start: int = 1):
    for i, c in enumerate(cols):
        cell = ws.cell(row=row, column=start + i, value=c)
        cell.font = H_FONT
        cell.fill = H_FILL
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        cell.border = BOX


def widths(ws, ws_widths: list[int]):
    for i, w in enumerate(ws_widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w


def put(ws, ref: str, value, fmt: str | None = None, inp: bool = False, bold: bool = False):
    c = ws[ref]
    c.value = value
    c.border = BOX
    if fmt:
        c.number_format = fmt
    if inp:
        c.fill = IN_FILL
    if bold:
        c.font = TOT_FONT
    return c


wb = Workbook()

# ── Instrucciones ─────────────────────────────────────────
ws = wb.active
ws.title = "Instrucciones"
title(ws, "Validación de idea · Cuadro de mando", "45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo ficticio: «Delega» (todas las cifras son de ejemplo)")
rows = [
    ("Cómo se usa", ""),
    ("1", "Las celdas AMARILLAS son de entrada: cámbialas por las de tu idea. Las blancas llevan fórmulas: no las toques."),
    ("2", "Supuestos: escribe 6–8 suposiciones, puntúa impacto e incertidumbre (1–5). Ataca primero las de mayor riesgo."),
    ("3", "Demanda: pega lo que te da el Planificador de palabras clave de Google Ads (búsquedas y pujas). Salen el volumen ponderado y el CPC medio."),
    ("4", "Entrevistas: una fila por entrevista grabada con Fathom. La señal de compromiso suma puntos automáticamente."),
    ("5", "Respuestas: pega aquí la exportación CSV de Tally (Resultados > Descargar CSV) respetando las columnas. Encuesta resume solo."),
    ("6", "Mercado y Economía: tamaño de mercado de abajo arriba, margen, CAC estimado con el CPC real y LTV/CAC con tres escenarios."),
    ("7", "Dashboard: escribe tus umbrales ANTES de lanzar. El veredicto (SEGUIR / AJUSTAR / DESCARTAR) se calcula solo."),
    ("", ""),
    ("Colores", "Amarillo = entrada · Violeta = cabecera · Verde/rojo en Dashboard = cumple / no cumple."),
    ("Fórmulas", "Escritas en inglés: Excel, Google Sheets y LibreOffice las traducen al idioma de tu programa."),
    ("Aviso", "Las cifras de mercado (autónomos, porcentajes) son ilustrativas. Usa la fuente oficial: estadísticas de afiliación de la Seguridad Social (seg-social.es) o INE (ine.es)."),
    ("RGPD", "Si guardas emails o grabaciones de personas, informa de para qué, pide consentimiento y bórralos cuando ya no los necesites."),
]
for i, (a, b) in enumerate(rows, start=4):
    ws.cell(row=i, column=1, value=a).font = Font(bold=True, color=VIOLET)
    ws.cell(row=i, column=2, value=b).alignment = Alignment(wrap_text=True, vertical="top")
widths(ws, [12, 110])

# ── Supuestos ─────────────────────────────────────────────
ws = wb.create_sheet("Supuestos")
title(ws, "Supuestos y matriz de riesgo", "Riesgo = Impacto si es falsa × Incertidumbre. Prioridad 1 = la primera que hay que comprobar.")
cols = ["#", "Suposición", "Tipo", "Impacto si es falsa (1–5)", "Incertidumbre (1–5)", "Riesgo", "Prioridad", "Experimento", "Señal de éxito", "Umbral", "Estado"]
header(ws, 4, cols)
SUP = [
    ("Quien diseña en freelance con 3–8 clientes pierde más de 4 h/semana en administración", "Deseabilidad", 5, 4, "Encuesta Tally + 10 entrevistas", "% que marca más de 4 h", "50 %", "Validada"),
    ("Le duele tanto que ya ha intentado resolverlo (app, gestoría, asistente)", "Deseabilidad", 5, 3, "Entrevistas (pregunta por el último intento)", "% con intento previo", "60 %", "Validada"),
    ("Pagaría 190 €/mes por 10 h de asistencia compartida", "Viabilidad", 5, 5, "Preventa: reserva de 29 € reembolsable", "Reservas pagadas", "3", "En curso"),
    ("Confía en dar acceso a su correo y su facturación a un tercero", "Deseabilidad", 4, 4, "Entrevistas + objeciones en Reddit", "% sin objeción de confianza", "60 %", "Pendiente"),
    ("Podemos captar clientes por menos de 250 € (CAC)", "Viabilidad", 4, 4, "CPC del Planificador + conversión de la landing", "CAC estimado", "250 €", "En curso"),
    ("Una asistente cubre 12 clientes con 10 h/mes cada uno sin perder calidad", "Factibilidad", 3, 3, "Piloto con 2 clientes fundadores", "Horas reales por cliente", "10 h", "Pendiente"),
    ("Se queda al menos 12 meses (baja mensual menor del 8 %)", "Viabilidad", 4, 3, "Seguimiento del piloto", "Baja mensual", "8 %", "Pendiente"),
    ("La encontramos en comunidades donde se permite preguntar", "Factibilidad", 2, 2, "Revisar normas de 5 comunidades", "Comunidades útiles", "3", "Validada"),
]
for i, s in enumerate(SUP):
    r = 5 + i
    put(ws, f"A{r}", i + 1)
    put(ws, f"B{r}", s[0], inp=True).alignment = Alignment(wrap_text=True, vertical="top")
    put(ws, f"C{r}", s[1], inp=True)
    put(ws, f"D{r}", s[2], inp=True)
    put(ws, f"E{r}", s[3], inp=True)
    put(ws, f"F{r}", f"=D{r}*E{r}", bold=True)
    put(ws, f"G{r}", f"=RANK(F{r},$F$5:$F$12)+COUNTIF($F$5:F{r},F{r})-1")
    put(ws, f"H{r}", s[4], inp=True).alignment = Alignment(wrap_text=True, vertical="top")
    put(ws, f"I{r}", s[5], inp=True)
    put(ws, f"J{r}", s[6], inp=True)
    put(ws, f"K{r}", s[7], inp=True)
put(ws, "B14", "Riesgo medio", bold=True)
put(ws, "F14", "=AVERAGE(F5:F12)", "0.0", bold=True)
put(ws, "B15", "Suposiciones validadas", bold=True)
put(ws, "F15", '=COUNTIF(K5:K12,"Validada")&" de "&COUNTA(B5:B12)', bold=True)
dv_tipo = DataValidation(type="list", formula1='"Deseabilidad,Viabilidad,Factibilidad"', allow_blank=True)
dv_15 = DataValidation(type="whole", operator="between", formula1="1", formula2="5", showErrorMessage=True, error="Del 1 al 5")
dv_est = DataValidation(type="list", formula1='"Pendiente,En curso,Validada,Refutada"', allow_blank=True)
for dv, rng in ((dv_tipo, "C5:C12"), (dv_15, "D5:E12"), (dv_est, "K5:K12")):
    ws.add_data_validation(dv)
    dv.add(rng)
ws.conditional_formatting.add("F5:F12", CellIsRule(operator="greaterThanOrEqual", formula=["16"], fill=PatternFill("solid", fgColor=BADC)))
ws.conditional_formatting.add("K5:K12", CellIsRule(operator="equal", formula=['"Validada"'], fill=PatternFill("solid", fgColor=OKC)))
ws.conditional_formatting.add("K5:K12", CellIsRule(operator="equal", formula=['"Refutada"'], fill=PatternFill("solid", fgColor=BADC)))
widths(ws, [4, 52, 14, 12, 12, 9, 10, 34, 26, 10, 12])
ws.freeze_panes = "C5"

# ── Demanda ───────────────────────────────────────────────
ws = wb.create_sheet("Demanda")
title(ws, "Demanda de búsqueda (Planificador de palabras clave)", "España · español · últimos 12 meses. Cifras DE EJEMPLO: pega las tuyas desde Google Ads > Herramientas > Planificador de palabras clave.")
cols = ["Palabra clave", "Intención", "Búsquedas/mes", "Competencia", "Puja baja (parte sup.)", "Puja alta (parte sup.)", "Puja media", "Relevancia (1–3)", "Búsquedas ponderadas"]
header(ws, 4, cols)
KW = [
    ("asistente virtual para autónomos", "Solución", 320, "Media", 1.10, 3.40, 3),
    ("secretaria virtual", "Solución", 1600, "Media", 0.70, 2.20, 2),
    ("asistente administrativo freelance", "Solución", 170, "Baja", 0.90, 2.80, 3),
    ("externalizar tareas administrativas", "Solución", 210, "Media", 1.40, 4.10, 3),
    ("cómo organizar facturas autónomo", "Problema", 590, "Baja", 0.40, 1.30, 2),
    ("reclamar factura impagada autónomo", "Problema", 480, "Baja", 0.60, 1.90, 2),
    ("no tengo tiempo para la administración", "Problema", 90, "Baja", 0.30, 1.10, 3),
    ("programa facturación autónomos", "Competidor", 4400, "Alta", 2.10, 6.80, 1),
    ("gestoría online autónomos", "Competidor", 2900, "Alta", 3.20, 9.50, 1),
    ("asistente virtual precio hora", "Solución", 260, "Media", 0.80, 2.60, 3),
]
for i, k in enumerate(KW):
    r = 5 + i
    put(ws, f"A{r}", k[0], inp=True)
    put(ws, f"B{r}", k[1], inp=True)
    put(ws, f"C{r}", k[2], INT, inp=True)
    put(ws, f"D{r}", k[3], inp=True)
    put(ws, f"E{r}", k[4], EUR, inp=True)
    put(ws, f"F{r}", k[5], EUR, inp=True)
    put(ws, f"G{r}", f"=AVERAGE(E{r}:F{r})", EUR)
    put(ws, f"H{r}", k[6], inp=True)
    put(ws, f"I{r}", f"=C{r}*H{r}/3", INT)
put(ws, "A15", "TOTAL", bold=True)
put(ws, "C15", "=SUM(C5:C14)", INT, bold=True)
put(ws, "I15", "=SUM(I5:I14)", INT, bold=True)
put(ws, "A17", "CPC medio ponderado (solo relevancia 2–3)", bold=True)
put(ws, "C17", '=SUMPRODUCT((H5:H14>=2)*C5:C14*G5:G14)/SUMIF(H5:H14,">=2",C5:C14)', EUR, bold=True)
put(ws, "A18", "Búsquedas de PROBLEMA al mes", bold=True)
put(ws, "C18", '=SUMIF(B5:B14,"Problema",C5:C14)', INT, bold=True)
put(ws, "A19", "Búsquedas de SOLUCIÓN al mes", bold=True)
put(ws, "C19", '=SUMIF(B5:B14,"Solución",C5:C14)', INT, bold=True)
put(ws, "A20", "Lectura", bold=True)
put(ws, "C20", '=IF(C19>=1000,"Hay demanda que ya busca solución: prueba anuncios de búsqueda",IF(C18>=500,"La gente busca el problema, no la solución: contenido y comunidades","Demanda de búsqueda baja: valida por comunidades y entrevistas"))')
dv_int = DataValidation(type="list", formula1='"Problema,Solución,Competidor"', allow_blank=True)
dv_rel = DataValidation(type="whole", operator="between", formula1="1", formula2="3")
ws.add_data_validation(dv_int)
dv_int.add("B5:B14")
ws.add_data_validation(dv_rel)
dv_rel.add("H5:H14")
ch = BarChart()
ch.type = "bar"
ch.title = "Búsquedas ponderadas por relevancia"
ch.y_axis.title = "Búsquedas/mes"
ch.add_data(Reference(ws, min_col=9, min_row=4, max_row=14), titles_from_data=True)
ch.set_categories(Reference(ws, min_col=1, min_row=5, max_row=14))
ch.height, ch.width = 9, 18
ch.legend = None
ws.add_chart(ch, "K4")
widths(ws, [40, 12, 13, 12, 13, 13, 11, 11, 13])
ws.freeze_panes = "A5"

# ── Entrevistas ───────────────────────────────────────────
ws = wb.create_sheet("Entrevistas")
title(ws, "Registro de entrevistas de descubrimiento", "Una fila por entrevista (grabada con Fathom y con consentimiento). Personas ficticias del ejemplo.")
cols = ["#", "Fecha", "Perfil", "Clientes activos", "Horas admin/semana", "Dolor (1–5)", "¿Ya paga por resolverlo?", "Gasto actual €/mes", "Cómo lo resuelve hoy", "Frase literal", "Señal de compromiso", "Puntos", "Encaja"]
header(ws, 4, cols)
ENT = [
    ("2026-12-03", "Diseñadora UX, Valencia", 6, 6, 5, "Sí", 45, "App de facturación + domingos", "Los domingos por la noche son para facturas.", "Reserva"),
    ("2026-12-03", "Ilustrador, Bilbao", 4, 3, 3, "No", 0, "Hoja de cálculo", "Lo hago a ratos, no me mata.", "Ninguna"),
    ("2026-12-04", "Estudio de branding (2 personas), Madrid", 8, 9, 5, "Sí", 120, "Gestoría + becaria", "Pagaría solo por que alguien contestara a clientes.", "Llamada"),
    ("2026-12-04", "Diseñadora web, Sevilla", 5, 5, 4, "No", 0, "Recordatorios y Notion", "Tardé más en explicarlo que en hacerlo yo.", "Email"),
    ("2026-12-05", "Motion designer, Barcelona", 3, 4, 4, "Sí", 30, "App de facturación", "Persigo facturas cada mes.", "Email"),
    ("2026-12-05", "Diseñador de producto, Málaga", 7, 7, 5, "Sí", 90, "Asistente por horas (dejó de funcionar)", "La anterior no entendía cómo trabajo.", "Reserva"),
    ("2026-12-06", "Copy y diseño, Zaragoza", 2, 2, 2, "No", 0, "Nada", "Tengo pocos clientes, me apaño.", "Ninguna"),
    ("2026-12-06", "Diseñadora editorial, A Coruña", 5, 5, 4, "No", 0, "Hoja de cálculo", "Mi pareja me ayuda con las facturas.", "Llamada"),
    ("2026-12-07", "Estudio 3D, Valencia", 6, 8, 5, "Sí", 150, "Gestoría", "La gestoría no me agenda reuniones.", "Reserva"),
    ("2026-12-07", "Diseñador gráfico, Murcia", 4, 4, 3, "No", 0, "A ratos", "Me molesta, pero no pagaría mucho.", "Email"),
    ("2026-12-08", "Fotógrafa y diseño, Palma", 5, 6, 4, "Sí", 40, "App de facturación", "Los emails de clientes me comen la mañana.", "Llamada"),
    ("2026-12-08", "Product designer, Granada", 3, 3, 3, "No", 0, "Calendario y Gmail", "Lo tengo bastante controlado.", "Ninguna"),
]
for i, e in enumerate(ENT):
    r = 5 + i
    put(ws, f"A{r}", i + 1)
    put(ws, f"B{r}", e[0], inp=True)
    put(ws, f"C{r}", e[1], inp=True)
    put(ws, f"D{r}", e[2], inp=True)
    put(ws, f"E{r}", e[3], inp=True)
    put(ws, f"F{r}", e[4], inp=True)
    put(ws, f"G{r}", e[5], inp=True)
    put(ws, f"H{r}", e[6], EUR0, inp=True)
    put(ws, f"I{r}", e[7], inp=True)
    put(ws, f"J{r}", e[8], inp=True).alignment = Alignment(wrap_text=True)
    put(ws, f"K{r}", e[9], inp=True)
    put(ws, f"L{r}", f"=IFERROR(VLOOKUP(K{r},$O$5:$P$8,2,FALSE),0)")
    put(ws, f"M{r}", f'=IF(AND(F{r}>=4,E{r}>=4),"Sí","No")')
header(ws, 4, ["Señal", "Puntos"], start=15)
for i, (s, p) in enumerate((("Ninguna", 0), ("Email", 1), ("Llamada", 2), ("Reserva", 5))):
    put(ws, f"O{5 + i}", s, inp=True)
    put(ws, f"P{5 + i}", p, inp=True)
put(ws, "C18", "Entrevistas hechas", bold=True)
put(ws, "E18", "=COUNTA(C5:C16)", bold=True)
put(ws, "C19", "% con dolor 4–5", bold=True)
put(ws, "E19", '=COUNTIF(F5:F16,">=4")/E18', PCT, bold=True)
put(ws, "C20", "% que ya paga por resolverlo", bold=True)
put(ws, "E20", '=COUNTIF(G5:G16,"Sí")/E18', PCT, bold=True)
put(ws, "C21", "Horas admin/semana (media)", bold=True)
put(ws, "E21", "=AVERAGE(E5:E16)", "0.0", bold=True)
put(ws, "C22", "Gasto actual medio de quien ya paga", bold=True)
put(ws, "E22", '=IFERROR(AVERAGEIF(G5:G16,"Sí",H5:H16),0)', EUR0, bold=True)
put(ws, "C23", "Puntos de compromiso (total)", bold=True)
put(ws, "E23", "=SUM(L5:L16)", bold=True)
put(ws, "C24", "Perfiles que encajan", bold=True)
put(ws, "E24", '=COUNTIF(M5:M16,"Sí")&" de "&E18', bold=True)
dv_si = DataValidation(type="list", formula1='"Sí,No"')
dv_sig = DataValidation(type="list", formula1="=$O$5:$O$8")
dv_d = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
for dv, rng in ((dv_si, "G5:G16"), (dv_sig, "K5:K16"), (dv_d, "F5:F16")):
    ws.add_data_validation(dv)
    dv.add(rng)
ws.conditional_formatting.add("M5:M16", CellIsRule(operator="equal", formula=['"Sí"'], fill=PatternFill("solid", fgColor=OKC)))
widths(ws, [4, 11, 34, 9, 10, 8, 10, 10, 30, 44, 13, 8, 8, 2, 12, 8])
ws.freeze_panes = "D5"

# ── Respuestas (formato de exportación de Tally) ─────────
ws = wb.create_sheet("Respuestas")
title(ws, "Respuestas de la encuesta (exportación CSV de Tally)", "Pega desde la fila 5. Respuestas generadas para el ejemplo: no son datos reales.")
cols = ["Submission ID", "Submitted at", "origen", "¿Trabajas en freelance para clientes en remoto?", "¿Cuántos clientes activos tienes?", "Horas a la semana en facturas, emails y agenda", "¿Cómo lo resuelves hoy?", "Precio razonable por 10 h al mes", "Email (opcional)"]
header(ws, 4, cols)
rnd = random.Random(42)
HORAS = ["Menos de 2 h", "2–4 h", "4–8 h", "Más de 8 h"]
PRECIO = ["Nada", "Hasta 90 €", "90–150 €", "150–250 €", "Más de 250 €"]
ORIGEN = ["dm", "reddit", "linkedin", "slack-diseno"]
SOL = ["Hoja de cálculo", "App de facturación", "Gestoría", "A ratos, cuando puedo"]
N_RESP = 42
for i in range(N_RESP):
    r = 5 + i
    h = rnd.choices(HORAS, weights=[14, 30, 36, 20])[0]
    p = rnd.choices(PRECIO, weights=[8, 22, 38, 24, 8])[0]
    email = ""
    if (h in HORAS[2:] and rnd.random() < 0.34) or rnd.random() < 0.05:
        email = f"persona{i + 1:02d}@ejemplo.com"
    vals = [
        f"w{rnd.randrange(16**5):05x}",
        f"2026-12-{3 + i // 9:02d} {9 + i % 9:02d}:{rnd.randrange(60):02d}",
        rnd.choices(ORIGEN, weights=[30, 25, 30, 15])[0],
        rnd.choices(["Sí, a tiempo completo", "Sí, a tiempo parcial"], weights=[75, 25])[0],
        rnd.choices(["1–2", "3–8", "Más de 8"], weights=[20, 65, 15])[0],
        h,
        rnd.choice(SOL),
        p,
        email,
    ]
    for k, v in enumerate(vals):
        c = ws.cell(row=r, column=k + 1, value=v)
        c.border = BOX
widths(ws, [12, 17, 13, 24, 14, 20, 22, 20, 26])
ws.freeze_panes = "A5"
RLAST = 300  # rango generoso para que quepan más respuestas pegadas

# ── Encuesta (resumen) ────────────────────────────────────
ws = wb.create_sheet("Encuesta")
title(ws, "Resumen de la encuesta", "Se calcula solo a partir de la pestaña Respuestas.")
put(ws, "A4", "Respuestas totales", bold=True)
put(ws, "B4", f"=COUNTA(Respuestas!A5:A{RLAST})", INT, bold=True)
header(ws, 6, ["Horas admin/semana", "Respuestas", "%"])
for i, h in enumerate(HORAS):
    r = 7 + i
    put(ws, f"A{r}", h)
    put(ws, f"B{r}", f"=COUNTIF(Respuestas!$F$5:$F${RLAST},A{r})", INT)
    put(ws, f"C{r}", f"=IF($B$4=0,0,B{r}/$B$4)", PCT)
put(ws, "A11", "Más de 4 h (señal de dolor)", bold=True)
put(ws, "C11", "=C9+C10", PCT, bold=True)
header(ws, 13, ["Precio razonable", "Respuestas", "%"])
for i, p in enumerate(PRECIO):
    r = 14 + i
    put(ws, f"A{r}", p)
    put(ws, f"B{r}", f"=COUNTIF(Respuestas!$H$5:$H${RLAST},A{r})", INT)
    put(ws, f"C{r}", f"=IF($B$4=0,0,B{r}/$B$4)", PCT)
put(ws, "A19", "Tramo más marcado", bold=True)
put(ws, "C19", "=INDEX(A14:A18,MATCH(MAX(B14:B18),B14:B18,0))", bold=True)
put(ws, "A20", "% que acepta 150 € o más", bold=True)
put(ws, "C20", "=C17+C18", PCT, bold=True)
put(ws, "A22", "Dejan su email (señal de compromiso)", bold=True)
put(ws, "B22", f'=COUNTIF(Respuestas!I5:I{RLAST},"*@*")', INT, bold=True)
put(ws, "C22", "=IF($B$4=0,0,B22/$B$4)", PCT, bold=True)
header(ws, 24, ["Origen (campo oculto)", "Respuestas", "Emails", "% email"])
for i, o in enumerate(ORIGEN):
    r = 25 + i
    put(ws, f"A{r}", o)
    put(ws, f"B{r}", f"=COUNTIF(Respuestas!$C$5:$C${RLAST},A{r})", INT)
    put(ws, f"C{r}", f'=COUNTIFS(Respuestas!$C$5:$C${RLAST},A{r},Respuestas!$I$5:$I${RLAST},"*@*")', INT)
    put(ws, f"D{r}", f"=IF(B{r}=0,0,C{r}/B{r})", PCT)
put(ws, "A29", "TOTAL", bold=True)
put(ws, "B29", "=SUM(B25:B28)", INT, bold=True)
put(ws, "C29", "=SUM(C25:C28)", INT, bold=True)
put(ws, "D29", "=IF(B29=0,0,C29/B29)", PCT, bold=True)
for ref_rows, anchor, ttl in (((6, 10), "F4", "Horas de administración a la semana"), ((13, 18), "F21", "Precio que les parece razonable")):
    ch = BarChart()
    ch.title = ttl
    ch.add_data(Reference(ws, min_col=2, min_row=ref_rows[0], max_row=ref_rows[1]), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=1, min_row=ref_rows[0] + 1, max_row=ref_rows[1]))
    ch.legend = None
    ch.height, ch.width = 7.5, 14
    ws.add_chart(ch, anchor)
widths(ws, [36, 12, 10, 10])

# ── Mercado ───────────────────────────────────────────────
ws = wb.create_sheet("Mercado")
title(ws, "Tamaño de mercado de abajo arriba (TAM · SAM · SOM)", "Cifras ILUSTRATIVAS. Sustituye la fila 5 por el dato oficial (Seguridad Social o INE) y cita la fuente.")
header(ws, 4, ["Supuesto", "Valor", "Fuente / nota"])
MER = [
    ("Personas autónomas en actividades profesionales, creativas y digitales (España)", 180000, INT, "Ilustrativo. Fuente oficial: estadísticas de afiliación al RETA, seg-social.es"),
    ("% que trabaja con 3–8 clientes en remoto", 0.25, PCT, "Encuesta: pregunta de clientes activos"),
    ("% con más de 4 h/semana de administración", "=Encuesta!C11", PCT, "Calculado: pestaña Encuesta"),
    ("% dispuesto a pagar 150 € o más", "=Encuesta!C20", PCT, "Calculado: pestaña Encuesta (pista, no promesa)"),
    ("Precio mensual", "='Economía'!B5", EUR0, "Pestaña Economía"),
    ("Cuota alcanzable en el año 1", 0.004, "0.00%", "Supuesto prudente: clientes que puedes atender"),
]
for i, (k, v, f, n) in enumerate(MER):
    r = 5 + i
    put(ws, f"A{r}", k).alignment = Alignment(wrap_text=True)
    put(ws, f"B{r}", v, f, inp=not str(v).startswith("="))
    put(ws, f"C{r}", n)
put(ws, "A12", "TAM · todo el segmento, al año", bold=True)
put(ws, "B12", "=B5*B9*12", EUR0, bold=True)
put(ws, "A13", "SAM · segmento con el problema y el perfil", bold=True)
put(ws, "B13", "=B5*B6*B7*B9*12", EUR0, bold=True)
put(ws, "A14", "SOM · lo que puedes captar el año 1", bold=True)
put(ws, "B14", "=B13*B10", EUR0, bold=True)
put(ws, "A15", "Clientes que eso supone", bold=True)
put(ws, "B15", "=ROUND(B5*B6*B7*B10,0)", INT, bold=True)
put(ws, "A16", "Clientes que pagan 150 € o más (dentro del SOM)", bold=True)
put(ws, "B16", "=ROUND(B15*B8,0)", INT, bold=True)
widths(ws, [62, 16, 64])

# ── Economía ──────────────────────────────────────────────
ws = wb.create_sheet("Economía")
title(ws, "Economía unitaria y escenarios", "Margen, CAC estimado con el CPC real del Planificador y LTV/CAC. Cifras de ejemplo.")
header(ws, 4, ["Concepto", "Base", "Nota"])
ECO = [
    ("Precio mensual por cliente", 190, EUR0, "Plan Delega 10 h"),
    ("Horas incluidas al mes", 10, INT, ""),
    ("Coste por hora de la asistente (coste empresa)", 12, EUR, "Ilustrativo: confirma con tu asesoría laboral"),
    ("Herramientas por cliente al mes", 6, EUR, "Gestor de tareas, gestor de contraseñas"),
    ("Margen bruto mensual", "=B5-B6*B7-B8", EUR, "Precio − horas × coste − herramientas"),
    ("Margen bruto %", "=B9/B5", PCT, ""),
    ("Baja mensual (churn)", 0.06, PCT, "Supuesto: compruébalo en el piloto"),
    ("Vida media del cliente (meses)", "=1/B11", "0.0", "1 / churn"),
    ("LTV (margen × vida media)", "=B9*B12", EUR0, ""),
    ("CPC medio (Planificador)", "=Demanda!C17", EUR, "Pestaña Demanda"),
    ("Conversión visita → lead", 0.06, PCT, "Landing de preventa (usa tu dato real)"),
    ("Conversión lead → cliente", 0.15, PCT, "Llamada de 20 min"),
    ("CAC estimado", "=B14/(B15*B16)", EUR0, "CPC / (conv1 × conv2)"),
    ("LTV / CAC", "=B13/B17", "0.0", "Sano: 3 o más"),
    ("Meses para recuperar el CAC", "=B17/B9", "0.0", "Sano: 12 o menos"),
]
for i, (k, v, f, n) in enumerate(ECO):
    r = 5 + i
    put(ws, f"A{r}", k, bold=str(v).startswith("="))
    put(ws, f"B{r}", v, f, inp=not str(v).startswith("="))
    put(ws, f"C{r}", n)
header(ws, 22, ["Escenario", "Pesimista", "Base", "Optimista"])
SC = [
    ("Precio mensual", (149, "=B5", 229), EUR0),
    ("Conversión visita → lead", (0.03, "=B15", 0.09), PCT),
    ("Conversión lead → cliente", (0.10, "=B16", 0.20), PCT),
    ("Baja mensual", (0.09, "=B11", 0.04), PCT),
]
for i, (k, vals, f) in enumerate(SC):
    r = 23 + i
    put(ws, f"A{r}", k)
    for j, v in enumerate(vals):
        col = "BCD"[j]
        put(ws, f"{col}{r}", v, f, inp=not str(v).startswith("="))
OUTS = [
    ("Margen mensual", "={c}23-$B$6*$B$7-$B$8", EUR),
    ("LTV", "={c}27/{c}26", EUR0),
    ("CAC", "=$B$14/({c}24*{c}25)", EUR0),
    ("LTV / CAC", "={c}28/{c}29", "0.0"),
]
for i, (k, tpl, f) in enumerate(OUTS):
    r = 27 + i
    put(ws, f"A{r}", k, bold=True)
    for col in "BCD":
        put(ws, f"{col}{r}", tpl.format(c=col), f, bold=True)
ws.conditional_formatting.add("B30:D30", CellIsRule(operator="greaterThanOrEqual", formula=["3"], fill=PatternFill("solid", fgColor=OKC)))
ws.conditional_formatting.add("B30:D30", CellIsRule(operator="lessThan", formula=["3"], fill=PatternFill("solid", fgColor=BADC)))
ch = BarChart()
ch.title = "LTV / CAC por escenario"
ch.add_data(Reference(ws, min_col=1, max_col=4, min_row=30), from_rows=True, titles_from_data=True)
ch.set_categories(Reference(ws, min_col=2, max_col=4, min_row=22))
ch.legend = None
ch.height, ch.width = 7, 13
ws.add_chart(ch, "F22")
widths(ws, [46, 14, 14, 14])

# ── Dashboard ─────────────────────────────────────────────
ws = wb.create_sheet("Dashboard")
title(ws, "Dashboard · ¿Sigo, ajusto o descarto?", "Escribe los umbrales ANTES de lanzar. Todo lo demás se calcula.")
header(ws, 4, ["Criterio", "Umbral", "Resultado", "¿Cumple?", "De dónde sale"])
put(ws, "A13", "Preventa (entrada)", bold=True)
put(ws, "A14", "Visitas a la landing de preventa")
put(ws, "B14", 380, INT, inp=True)
put(ws, "A15", "Emails en la lista de espera")
put(ws, "B15", 31, INT, inp=True)
put(ws, "A16", "Reservas pagadas (29 € reembolsables)")
put(ws, "B16", 4, INT, inp=True)
CRIT = [
    ("Respuestas a la encuesta", 30, INT, "=Encuesta!B4", INT, ">=", "Encuesta"),
    ("% con más de 4 h/semana de administración", 0.5, PCT, "=Encuesta!C11", PCT, ">=", "Encuesta"),
    ("% que deja su email", 0.2, PCT, "=Encuesta!C22", PCT, ">=", "Encuesta"),
    ("% de entrevistas con dolor 4–5", 0.6, PCT, "=Entrevistas!E19", PCT, ">=", "Entrevistas"),
    ("Conversión de la landing (email / visita)", 0.05, PCT, "=IF(B14=0,0,B15/B14)", PCT, ">=", "Preventa"),
    ("Reservas pagadas", 3, INT, "=B16", INT, ">=", "Preventa"),
    ("LTV / CAC (escenario base)", 3, "0.0", "='Economía'!B18", "0.0", ">=", "Economía"),
]
for i, (k, u, uf, res, rf, op, src) in enumerate(CRIT):
    r = 5 + i
    put(ws, f"A{r}", k)
    put(ws, f"B{r}", u, uf, inp=True)
    put(ws, f"C{r}", res, rf, bold=True)
    put(ws, f"D{r}", f'=IF(C{r}{op}B{r},"Sí","No")', bold=True)
    put(ws, f"E{r}", src)
put(ws, "A18", "Criterios cumplidos", bold=True)
put(ws, "C18", '=COUNTIF(D5:D11,"Sí")', bold=True)
put(ws, "D18", '="de "&COUNTA(A5:A11)', bold=True)
put(ws, "A19", "VEREDICTO", bold=True)
v = put(ws, "C19", '=IF(AND(C18>=6,D10="Sí"),"SEGUIR",IF(C18>=4,"AJUSTAR","DESCARTAR O CAMBIAR DE CLIENTE"))', bold=True)
v.font = Font(bold=True, size=14, color=VIOLET)
put(ws, "A20", "Siguiente paso", bold=True)
put(ws, "C20", '=IF(C19="SEGUIR","Piloto de pago con las reservas: 2 clientes fundadores en 30 días",IF(C19="AJUSTAR","Cambia lo que falla (precio, cliente o canal) y repite 7 días","Vuelve a Supuestos: cambia de cliente o de problema"))')
put(ws, "A21", "Tramo de precio más marcado", bold=True)
put(ws, "C21", "=Encuesta!C19", bold=True)
put(ws, "A22", "Alerta de precio", bold=True)
put(ws, "C22", '=IF(Encuesta!C20<0.4,"Menos del 40 % acepta 150 € o más: prueba un plan de entrada","El precio aguanta")')
ws.conditional_formatting.add("D5:D11", CellIsRule(operator="equal", formula=['"Sí"'], fill=PatternFill("solid", fgColor=OKC)))
ws.conditional_formatting.add("D5:D11", CellIsRule(operator="equal", formula=['"No"'], fill=PatternFill("solid", fgColor=BADC)))
ws.conditional_formatting.add("C19", FormulaRule(formula=['C19="SEGUIR"'], fill=PatternFill("solid", fgColor=OKC)))
widths(ws, [46, 12, 22, 11, 14])
wb.move_sheet("Dashboard", offset=-(len(wb.sheetnames) - 2))
wb.save(OUT / "validacion-delega.xlsx")

# ══════════════════════════════════════════════════════════
#  2 · Guion de entrevista (.docx)
# ══════════════════════════════════════════════════════════


def shade(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcPr.append(shd)


def table(doc, rows, head=True, widths_cm=None):
    t = doc.add_table(rows=len(rows), cols=len(rows[0]))
    t.style = "Table Grid"
    for i, r in enumerate(rows):
        for j, v in enumerate(r):
            c = t.cell(i, j)
            c.text = ""
            p = c.paragraphs[0]
            run = p.add_run(str(v))
            run.font.size = Pt(9.5)
            if head and i == 0:
                run.bold = True
                run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
                shade(c, VIOLET)
            if widths_cm:
                c.width = Cm(widths_cm[j])
    doc.add_paragraph()
    return t


doc = Document()
st = doc.styles["Normal"]
st.font.name = "Calibri"
st.font.size = Pt(10.5)
for s in ("Heading 1", "Heading 2", "Heading 3"):
    doc.styles[s].font.color.rgb = RGBColor(0x5B, 0x4B, 0xF5)

h = doc.add_heading("Guion de entrevista de descubrimiento", 0)
p = doc.add_paragraph("45 MIN CHALLENGE · Valida tu idea · ActiveXRemote. Caso de ejemplo ficticio: «Delega», asistencia administrativa para freelance. Cambia los textos entre corchetes por los tuyos.")
p.runs[0].italic = True

doc.add_heading("1. Para qué sirve", 1)
doc.add_paragraph("Veinte minutos para saber si el problema es real, cuánto le cuesta hoy a la persona y qué ha hecho ya para resolverlo. No vendes nada: escuchas. Haz al menos 10 entrevistas con personas que encajan en tu perfil y no te conocen.")

doc.add_heading("2. Las cinco reglas", 1)
for r in [
    "Pregunta por el pasado, no por el futuro: «¿Qué hiciste la última vez?», nunca «¿Lo usarías?».",
    "Hechos antes que opiniones: horas, euros, herramientas, fechas.",
    "No cuentes tu solución hasta el minuto 15, y solo si te la piden.",
    "Habla menos del 20 % del tiempo. El silencio después de una respuesta saca la parte buena.",
    "Termina siempre pidiendo algo que cueste: una llamada de seguimiento, presentarte a alguien o una reserva.",
]:
    doc.add_paragraph(r, style="List Number")

doc.add_heading("3. Consentimiento y protección de datos (léelo al empezar)", 1)
doc.add_paragraph("«Antes de empezar: ¿te importa que grabe la llamada con Fathom para no tener que tomar notas? Solo la usaré yo para este estudio, no la compartiré y la borraré en 30 días. Si prefieres que no grabe, tomo notas a mano.»")
doc.add_paragraph("Apunta la respuesta en la hoja (pestaña Entrevistas). Si dice que no, no grabes. Si guardas su email para avisarle, dile para qué y ofrécele darse de baja. Este texto es orientativo: si tratas datos de forma habitual, revisa tu caso con un profesional de protección de datos.").runs[0].italic = True

doc.add_heading("4. Estructura (20 minutos)", 1)
table(doc, [
    ["Min", "Bloque", "Objetivo"],
    ["0–2", "Apertura y consentimiento", "Romper el hielo, pedir permiso para grabar"],
    ["2–5", "Contexto", "Quién es, cómo trabaja, cuántos clientes"],
    ["5–12", "El problema en su último episodio", "Horas, coste, emociones, intentos"],
    ["12–16", "Lo que ya ha probado", "Soluciones actuales, gasto, por qué no le valen"],
    ["16–19", "Prioridad y dinero", "Dónde está este problema en su lista; presupuesto"],
    ["19–20", "Cierre con petición", "Compromiso: llamada, presentación o reserva"],
], widths_cm=[1.6, 5.4, 9])

doc.add_heading("5. Las preguntas", 1)
Q = [
    ("Contexto", ["Cuéntame cómo es una semana normal de trabajo.", "¿Con cuántos clientes trabajas ahora? ¿Dónde están?", "¿Quién se encarga hoy de facturas, emails de clientes y agenda?"]),
    ("El último episodio", ["Piensa en la última vez que esto te quitó tiempo. ¿Qué pasó exactamente?", "¿Cuánto tiempo te llevó? ¿Qué dejaste de hacer por eso?", "¿Qué parte te molesta más? ¿Por qué?", "¿Cuántas veces al mes te pasa algo así?"]),
    ("Lo que ya ha probado", ["¿Qué has hecho para quitártelo de encima?", "¿Cuánto pagas hoy por eso (herramientas, gestoría, ayuda)?", "¿Qué no te gustó de lo que probaste? ¿Por qué lo dejaste?"]),
    ("Prioridad y dinero", ["Si pudieras quitarte un problema del trabajo mañana, ¿cuál sería?", "¿Dónde quedaría este en esa lista?", "¿Quién decide en tu caso si se gasta dinero en algo así?"]),
    ("Cierre", ["¿Hay algo que debería haberte preguntado y no he preguntado?", "¿Conoces a otra persona con este problema que quiera hablar 20 minutos?", "Estamos abriendo 5 plazas fundadoras con reserva reembolsable de 29 €. ¿Te paso el enlace?"]),
]
for blk, qs in Q:
    doc.add_heading(blk, 3)
    for q in qs:
        doc.add_paragraph(q, style="List Bullet")

doc.add_heading("6. Preguntas que NO debes hacer (y cómo reformularlas)", 1)
table(doc, [
    ["En vez de…", "Pregunta…", "Por qué"],
    ["¿Comprarías esto?", "¿Qué hiciste la última vez que te pasó?", "El futuro es gratis: todo el mundo dice que sí"],
    ["¿Te parece buena idea?", "¿Cuánto te cuesta hoy, en horas o en euros?", "Pide hechos, no opiniones"],
    ["¿Cuánto pagarías?", "¿Cuánto pagas hoy por resolverlo?", "El gasto actual es el mejor indicador de precio"],
    ["¿Verdad que es un rollo facturar?", "¿Cómo te organizas con las facturas?", "No sugieras la respuesta"],
    ["Mi solución hace X, Y y Z…", "(silencio) ¿Y qué pasó después?", "Si explicas, dejas de aprender"],
], widths_cm=[5, 6, 5])

doc.add_heading("7. Hoja de notas (una por entrevista)", 1)
table(doc, [
    ["Campo", "Notas"],
    ["Fecha y perfil", ""],
    ["¿Consiente grabar? (sí/no)", ""],
    ["Clientes activos", ""],
    ["Horas a la semana en el problema", ""],
    ["Dolor (1–5) y por qué", ""],
    ["¿Ya paga por resolverlo? ¿Cuánto?", ""],
    ["Cómo lo resuelve hoy", ""],
    ["Frase literal más potente", ""],
    ["Objeciones", ""],
    ["Señal de compromiso (ninguna / email / llamada / reserva)", ""],
], widths_cm=[6.5, 9.5])

doc.add_heading("8. Mensajes para conseguir entrevistas", 1)
doc.add_heading("Mensaje directo (LinkedIn o comunidad, uno a uno)", 3)
doc.add_paragraph("Hola, [nombre]. Vi tu comentario en [comunidad] sobre [tema]. Estoy investigando cómo quienes diseñan en freelance gestionan la administración con varios clientes. No vendo nada: ¿te vendrían bien 20 minutos esta semana? Te comparto las conclusiones del estudio. Puedes elegir hora aquí: [enlace de reserva].")
doc.add_heading("Seguimiento (solo uno, a los 4 días)", 3)
doc.add_paragraph("Hola de nuevo, [nombre]. Por si se perdió mi mensaje: con 20 minutos me ayudas muchísimo. Si no te encaja, sin problema, no vuelvo a escribirte.")
doc.add_paragraph("Respeta las normas de cada comunidad y de LinkedIn: nada de mensajes masivos ni automatizados, y no escribas más de una vez a quien no conteste.").runs[0].italic = True

doc.add_heading("9. Después de cada entrevista (5 minutos)", 1)
for s in [
    "Abre el resumen de Fathom y copia 2–3 frases literales en la pestaña Entrevistas.",
    "Puntúa el dolor de 1 a 5 con hechos (horas, euros), no con tu impresión.",
    "Elige la señal de compromiso en el desplegable: la hoja suma los puntos sola.",
    "Si la persona encaja y dijo que sí a algo, envíale lo prometido hoy mismo.",
]:
    doc.add_paragraph(s, style="List Number")
doc.save(OUT / "guion-entrevista-descubrimiento.docx")

# ══════════════════════════════════════════════════════════
#  3 · Lienzo y tarjetas de experimento (.pdf)
# ══════════════════════════════════════════════════════════

PV = colors.HexColor("#5B4BF5")
PI = colors.HexColor("#161326")
PM = colors.HexColor("#6C6880")
PS = colors.HexColor("#F1EFFC")
PA = colors.HexColor("#FFF4CC")
PO = colors.HexColor("#0F9D8A")


def wrap(c, text, x, y, w, size=9, lead=11.5, font="Helvetica", color=PI):
    c.setFont(font, size)
    c.setFillColor(color)
    words = text.split()
    line = ""
    for wd in words:
        test = (line + " " + wd).strip()
        if c.stringWidth(test, font, size) > w:
            c.drawString(x, y, line)
            y -= lead
            line = wd
        else:
            line = test
    if line:
        c.drawString(x, y, line)
        y -= lead
    return y


def box(c, x, y, w, h, head, body, fill=colors.white, example=None):
    c.setFillColor(fill)
    c.setStrokeColor(colors.HexColor("#D9D6E8"))
    c.roundRect(x, y, w, h, 6, stroke=1, fill=1)
    c.setFillColor(PV)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(x + 8, y + h - 16, head)
    yy = wrap(c, body, x + 8, y + h - 30, w - 16, size=7.8, lead=9.6, color=PM)
    if example:
        c.setFillColor(PA)
        eh = 12 + 10 * max(1, int(c.stringWidth(example, "Helvetica", 8.2) / (w - 24)) + 1)
        c.roundRect(x + 6, y + 6, w - 12, eh, 4, stroke=0, fill=1)
        wrap(c, "Ejemplo: " + example, x + 12, y + eh - 4, w - 24, size=8.2, lead=10)


def footer(c, W, n):
    c.setFont("Helvetica", 7.5)
    c.setFillColor(PM)
    c.drawString(28, 16, "45 MIN CHALLENGE · Valida tu idea · ActiveXRemote · Caso de ejemplo ficticio: Delega")
    c.drawRightString(W - 28, 16, f"{n}/3")


W, Hh = landscape(A4)
c = pdfcanvas.Canvas(str(OUT / "lienzo-validacion-experimentos.pdf"), pagesize=landscape(A4))
c.setTitle("Lienzo de validación y tarjetas de experimento")

# Página 1 · Lienzo
c.setFillColor(PI)
c.setFont("Helvetica-Bold", 18)
c.drawString(28, Hh - 40, "Lienzo de validación de la idea")
c.setFont("Helvetica", 9)
c.setFillColor(PM)
c.drawString(28, Hh - 54, "Rellénalo en 10 minutos antes de abrir ninguna herramienta. Lo amarillo es el ejemplo: táchalo y escribe lo tuyo.")
gx, gy, gw, gh = 28, 34, W - 56, Hh - 100
cw, rh = gw / 4, gh / 2
CELLS = [
    (0, 1, "Cliente concreto", "Oficio, situación y momento en que más le duele.", "Diseño freelance con 3–8 clientes en remoto, a final de mes."),
    (1, 1, "Problema (con sus palabras)", "La frase literal que más se repite en comunidades y entrevistas.", "«Los domingos por la noche son para facturas.»"),
    (2, 1, "Cómo lo resuelve hoy", "Herramientas, personas y dinero que ya dedica.", "Hoja de cálculo, app de facturación, gestoría: 0–150 €/mes."),
    (3, 1, "Suposición más arriesgada", "La que, si es falsa, tumba todo. Riesgo = impacto × incertidumbre.", "Pagaría 190 €/mes por 10 h de asistencia (riesgo 25)."),
    (0, 0, "Solución mínima", "Lo mínimo que resuelve el problema, en una frase.", "Asistente compartida 10 h/mes: facturas, emails y agenda."),
    (1, 0, "Precio y modelo", "Precio, qué incluye y cómo se paga.", "190 €/mes, sin permanencia. Reserva fundadora 29 € reembolsable."),
    (2, 0, "Canales para llegar", "Dónde está y si sus normas permiten preguntar.", "20 mensajes uno a uno, 2 comunidades de diseño, LinkedIn."),
    (3, 0, "Criterios de decisión", "Escritos antes de lanzar. Fecha de revisión.", "30 respuestas, 50 % dolor, 20 % email, 3 reservas. Día 7."),
]
for col, row, hd, bd, ex in CELLS:
    box(c, gx + col * cw + 3, gy + row * rh + 3, cw - 6, rh - 6, hd, bd, fill=PS if row == 1 else colors.white, example=ex)
footer(c, W, 1)
c.showPage()

# Página 2 · Tarjetas de experimento
c.setFillColor(PI)
c.setFont("Helvetica-Bold", 18)
c.drawString(28, Hh - 40, "Tarjetas de experimento")
c.setFont("Helvetica", 9)
c.setFillColor(PM)
c.drawString(28, Hh - 54, "Una tarjeta por suposición. Si no puedes escribir el criterio con un número, el experimento no está listo.")
CARDS = [
    ("1 · Dolor", [("Creemos que", "quien diseña en freelance con 3–8 clientes pierde más de 4 h/semana en administración."), ("Para comprobarlo", "encuesta en Tally (7 preguntas) + 10 entrevistas grabadas con Fathom."), ("Mediremos", "% que marca 4–8 h o más de 8 h; % de entrevistas con dolor 4–5."), ("Acertamos si", "al menos el 50 % y el 60 %, con 30 respuestas mínimo."), ("Coste y plazo", "0 € · 5 días.")]),
    ("2 · Demanda", [("Creemos que", "hay búsquedas suficientes para captar por menos de 250 €."), ("Para comprobarlo", "Planificador de palabras clave: 10 términos de problema y de solución."), ("Mediremos", "búsquedas de solución al mes y CPC medio ponderado."), ("Acertamos si", "más de 1.000 búsquedas de solución y CAC estimado menor de 250 €."), ("Coste y plazo", "0 € · 1 hora.")]),
    ("3 · Pago", [("Creemos que", "pagaría 190 €/mes por 10 h de asistencia."), ("Para comprobarlo", "landing de preventa con reserva fundadora de 29 € reembolsable (Tally + Stripe)."), ("Mediremos", "conversión visita a email y reservas pagadas."), ("Acertamos si", "conversión del 5 % o más y 3 reservas en 7 días."), ("Coste y plazo", "0 € (comisiones de pago) · 7 días.")]),
]
cw2 = (W - 56 - 24) / 3
for i, (hd, rows_) in enumerate(CARDS):
    x = 28 + i * (cw2 + 12)
    y0, hgt = 40, Hh - 110
    c.setFillColor(colors.white)
    c.setStrokeColor(PV)
    c.setLineWidth(1.4)
    c.roundRect(x, y0, cw2, hgt, 8, stroke=1, fill=1)
    c.setFillColor(PV)
    c.roundRect(x, y0 + hgt - 34, cw2, 34, 8, stroke=0, fill=1)
    c.rect(x, y0 + hgt - 34, cw2, 12, stroke=0, fill=1)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 13)
    c.drawString(x + 12, y0 + hgt - 23, hd)
    yy = y0 + hgt - 54
    for k, v in rows_:
        c.setFont("Helvetica-Bold", 9)
        c.setFillColor(PV)
        c.drawString(x + 12, yy, k.upper())
        yy = wrap(c, v, x + 12, yy - 13, cw2 - 24, size=9.5, lead=12) - 10
    c.setStrokeColor(colors.HexColor("#D9D6E8"))
    c.setLineWidth(0.8)
    c.setFillColor(PM)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(x + 12, y0 + 64, "RESULTADO REAL")
    c.line(x + 12, y0 + 48, x + cw2 - 12, y0 + 48)
    c.drawString(x + 12, y0 + 28, "DECISIÓN:   seguir  /  ajustar  /  descartar")
footer(c, W, 2)
c.showPage()

# Página 3 · Escalera de señales y decisión
c.setFillColor(PI)
c.setFont("Helvetica-Bold", 18)
c.drawString(28, Hh - 40, "La escalera de señales y la decisión")
c.setFont("Helvetica", 9)
c.setFillColor(PM)
c.drawString(28, Hh - 54, "Una opinión no cuesta nada. Cuanto más le cuesta a la persona, más vale la señal. Los puntos son los de la hoja (pestaña Entrevistas).")
STEPS = [("«Me encanta la idea»", "0 pts", "Opinión gratis"), ("Responde la encuesta", "0 pts", "2 minutos"), ("Deja su email", "1 pt", "Acepta que le escribas"), ("Acepta una llamada de 20 min", "2 pts", "Su tiempo"), ("Te presenta a otra persona", "2 pts", "Su reputación"), ("Paga una reserva", "5 pts", "Su dinero")]
bw, bh = 118, 34
for i, (k, pts, why) in enumerate(STEPS):
    x = 40 + i * (bw + 8)
    y = 120 + i * 46
    c.setFillColor(PV if i == len(STEPS) - 1 else PS)
    c.roundRect(x, y, bw, bh + 10, 6, stroke=0, fill=1)
    col = colors.white if i == len(STEPS) - 1 else PI
    c.setFillColor(col)
    c.setFont("Helvetica-Bold", 8.6)
    c.drawString(x + 7, y + bh - 6, k[:28])
    c.setFont("Helvetica", 8)
    c.drawString(x + 7, y + 14, why)
    c.setFont("Helvetica-Bold", 9)
    c.drawRightString(x + bw - 7, y + 4, pts)
c.setFillColor(PI)
c.setFont("Helvetica-Bold", 13)
c.drawString(40, 92, "Regla de decisión (la misma que calcula el Dashboard)")
for i, (k, v, colr) in enumerate([("SEGUIR", "6 o 7 criterios cumplidos y al menos 3 reservas pagadas.", PO), ("AJUSTAR", "4 o 5 criterios: cambia precio, cliente o canal y repite 7 días.", colors.HexColor("#E08A00")), ("DESCARTAR", "0 a 3 criterios: vuelve a Supuestos con otro cliente o problema.", colors.HexColor("#C0392B"))]):
    x = 40 + i * 250
    c.setFillColor(colr)
    c.roundRect(x, 36, 240, 44, 6, stroke=0, fill=1)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(x + 10, 64, k)
    wrap(c, v, x + 10, 51, 220, size=8.2, lead=10, color=colors.white)
footer(c, W, 3)
c.showPage()
c.save()

# ══════════════════════════════════════════════════════════
#  4 · Landing de preventa (.zip)
# ══════════════════════════════════════════════════════════

INDEX = """<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- CAMBIA: título y descripción (lo que sale en Google y al compartir) -->
  <title>Delega · Tu administración de freelance, en manos de alguien de confianza</title>
  <meta name="description" content="Asistencia administrativa compartida para quien diseña en freelance: facturas, emails de clientes y agenda. 10 horas al mes. Plazas fundadoras." />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <!-- ════════════════════════════════════════════════════
       Landing de preventa (smoke test) · 45 MIN CHALLENGE
       Caso de ejemplo ficticio: «Delega». Cambia todo lo
       marcado con CAMBIA. Súbela arrastrando la carpeta a
       https://app.netlify.com/drop
       ════════════════════════════════════════════════════ -->
  <a class="skip" href="#reserva">Saltar a la reserva</a>

  <header class="nav">
    <a class="brand" href="#" aria-label="Delega, inicio">
      <span class="brand__dot" aria-hidden="true"></span> Delega
    </a>
    <a class="btn btn--small" href="#reserva">Reservar plaza</a>
  </header>

  <main>
    <section class="hero">
      <!-- CAMBIA: a quién va dirigido -->
      <p class="kicker">Para quien diseña en freelance con 3 a 8 clientes</p>
      <!-- CAMBIA: el titular habla del resultado del cliente, no de ti -->
      <h1>Recupera tus domingos: nosotros llevamos facturas, emails y agenda</h1>
      <p class="lead">Una asistente compartida, 10 horas al mes, que aprende cómo trabajas. Tú diseñas; el resto lo tenemos al día.</p>
      <a class="btn" href="#reserva">Quiero una plaza fundadora</a>
      <p class="micro">5 plazas · reserva de 29 € reembolsable · sin permanencia</p>
    </section>

    <section class="pains" aria-labelledby="t-pains">
      <h2 id="t-pains">¿Te suena?</h2>
      <!-- CAMBIA: frases literales de tus entrevistas y comunidades -->
      <ul>
        <li>«Los domingos por la noche son para facturas.»</li>
        <li>«Persigo facturas todos los meses.»</li>
        <li>«Los emails de clientes me comen la mañana.»</li>
      </ul>
    </section>

    <section class="how" aria-labelledby="t-how">
      <h2 id="t-how">Cómo funciona</h2>
      <ol>
        <li><b>Reservas tu plaza</b><span>29 € que se descuentan de tu primer mes, o te los devolvemos.</span></li>
        <li><b>Llamada de 20 minutos</b><span>Vemos tus clientes, tus herramientas y qué delegar primero.</span></li>
        <li><b>Empezamos en 7 días</b><span>Facturas emitidas y cobradas, bandeja al día y agenda ordenada.</span></li>
      </ol>
    </section>

    <section class="price" aria-labelledby="t-price">
      <h2 id="t-price">Precio</h2>
      <div class="card">
        <!-- CAMBIA: precio y lo que incluye -->
        <p class="card__price"><b>190 €</b>/mes</p>
        <ul>
          <li>10 horas de asistencia al mes</li>
          <li>Emisión y seguimiento de facturas</li>
          <li>Respuesta a emails de clientes con tus plantillas</li>
          <li>Agenda y recordatorios</li>
        </ul>
        <p class="micro">Precio fundador garantizado 12 meses. Sin permanencia.</p>
      </div>
    </section>

    <section id="reserva" class="form" aria-labelledby="t-form">
      <h2 id="t-form">Reserva tu plaza fundadora</h2>
      <p>Si aún no quieres reservar, déjanos tu email y te avisamos cuando abramos.</p>
      <!-- CAMBIA: pega aquí el ID de tu formulario de Tally (Compartir > Insertar > Estándar).
           El script.js añade a la URL los parámetros utm_source / utm_campaign
           para que lleguen a los campos ocultos «origen» y «campana» de Tally. -->
      <iframe
        id="tally"
        data-tally-src="https://tally.so/embed/TU_ID_DE_TALLY?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
        loading="lazy"
        width="100%"
        height="520"
        frameborder="0"
        title="Formulario de reserva de Delega"></iframe>
      <noscript><p><a href="https://tally.so/r/TU_ID_DE_TALLY">Abrir el formulario de reserva</a></p></noscript>
    </section>

    <section class="faq" aria-labelledby="t-faq">
      <h2 id="t-faq">Preguntas frecuentes</h2>
      <details><summary>¿Y si no me convence?</summary><p>Te devolvemos los 29 € de la reserva, sin preguntas, hasta el día en que empecemos.</p></details>
      <details><summary>¿Quién accede a mi correo y mi facturación?</summary><p>Una sola persona de nuestro equipo, con acceso delegado y un gestor de contraseñas. Puedes retirarlo cuando quieras.</p></details>
      <details><summary>¿Hacéis la contabilidad o los impuestos?</summary><p>No. Preparamos y enviamos facturas y lo dejamos ordenado para tu gestoría.</p></details>
    </section>
  </main>

  <footer class="foot">
    <!-- CAMBIA: tus datos legales. Texto orientativo: revísalo con un profesional. -->
    <p>Delega es un proyecto en validación. Usaremos tu email solo para avisarte del lanzamiento; puedes darte de baja en cualquier momento. Responsable: [tu nombre o empresa], [email de contacto].</p>
  </footer>

  <script src="script.js"></script>
  <script async src="https://tally.so/widgets/embed.js" onload="Tally.loadEmbeds()"></script>
</body>
</html>
"""

STYLES = """/* Landing de preventa · Delega (ejemplo)
   CAMBIA los colores aquí: todo lo demás sale de estas variables. */
:root {
  --brand: #5b4bf5;      /* color principal */
  --brand-ink: #ffffff;  /* texto sobre el color principal */
  --ink: #161326;
  --muted: #5d5a70;
  --soft: #f4f3fb;
  --radius: 16px;
  --max: 980px;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 17px/1.55 system-ui, -apple-system, "Segoe UI", Inter, sans-serif; color: var(--ink); background: #fff; }
h1, h2 { letter-spacing: -0.02em; line-height: 1.12; }
h1 { font-size: clamp(2rem, 5vw, 3.3rem); margin: .4em 0; }
h2 { font-size: clamp(1.5rem, 3.2vw, 2.1rem); margin: 0 0 .6em; }
main > section, .nav, .foot { max-width: var(--max); margin: 0 auto; padding: 0 20px; }
main > section { padding-top: 56px; padding-bottom: 56px; }
.skip { position: absolute; left: -999px; }
.skip:focus { left: 12px; top: 12px; background: #fff; padding: 8px 12px; border-radius: 8px; z-index: 10; }
.nav { display: flex; justify-content: space-between; align-items: center; height: 68px; }
.brand { display: inline-flex; gap: 8px; align-items: center; font-weight: 800; color: var(--ink); text-decoration: none; font-size: 1.15rem; }
.brand__dot { width: 14px; height: 14px; border-radius: 50%; background: var(--brand); }
.btn { display: inline-block; padding: 14px 24px; border-radius: 999px; background: var(--brand); color: var(--brand-ink); font-weight: 700; text-decoration: none; }
.btn:hover { filter: brightness(1.08); }
.btn:focus-visible, summary:focus-visible, a:focus-visible { outline: 3px solid #ffb547; outline-offset: 3px; }
.btn--small { padding: 9px 16px; font-size: .92rem; }
.hero { text-align: left; }
.kicker { color: var(--brand); font-weight: 700; margin: 0; }
.lead { font-size: 1.2rem; color: var(--muted); max-width: 40ch; }
.micro { font-size: .86rem; color: var(--muted); }
.pains ul { list-style: none; padding: 0; display: grid; gap: 12px; }
.pains li { background: var(--soft); border-radius: var(--radius); padding: 16px 20px; font-size: 1.1rem; }
.how ol { list-style: none; padding: 0; display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); counter-reset: s; }
.how li { counter-increment: s; border: 1px solid #e6e4f2; border-radius: var(--radius); padding: 20px; display: grid; gap: 6px; }
.how li::before { content: counter(s); display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--brand); color: var(--brand-ink); font-weight: 800; }
.how span { color: var(--muted); }
.card { border: 2px solid var(--brand); border-radius: var(--radius); padding: 24px; max-width: 460px; }
.card__price { margin: 0; font-size: 1.1rem; }
.card__price b { font-size: 2.6rem; }
.form { background: var(--soft); border-radius: var(--radius); }
.faq details { border-bottom: 1px solid #e6e4f2; padding: 14px 0; }
.faq summary { cursor: pointer; font-weight: 700; }
.foot { padding: 32px 20px 48px; color: var(--muted); font-size: .85rem; }
@media (max-width: 560px) { body { font-size: 16px; } main > section { padding-top: 40px; padding-bottom: 40px; } }
"""

SCRIPT = """// Pasa los parámetros UTM de la URL de la landing al formulario de Tally.
// En Tally, crea dos campos ocultos llamados exactamente «origen» y «campana».
// Enlace para cada canal (ejemplo):
//   https://tu-landing.netlify.app/?utm_source=dm&utm_campaign=validacion
//   https://tu-landing.netlify.app/?utm_source=reddit&utm_campaign=validacion
(function () {
  var p = new URLSearchParams(window.location.search);
  var frame = document.getElementById("tally");
  if (!frame) return;
  var src = frame.getAttribute("data-tally-src");
  var extra = new URLSearchParams();
  extra.set("origen", p.get("utm_source") || "directo");
  extra.set("campana", p.get("utm_campaign") || "sin-campana");
  frame.setAttribute("data-tally-src", src + (src.indexOf("?") > -1 ? "&" : "?") + extra.toString());
})();
"""

README = """LANDING DE PREVENTA · DELEGA (EJEMPLO)
1. Abre index.html y cambia todo lo marcado con CAMBIA.
2. En Tally: crea el formulario, añade los campos ocultos «origen» y «campana»,
   y copia su ID (Compartir > Insertar). Sustituye TU_ID_DE_TALLY (2 veces).
3. Arrastra esta carpeta a https://app.netlify.com/drop: en segundos tienes una URL.
4. Comparte un enlace distinto por canal con ?utm_source=dm, ?utm_source=reddit, etc.
5. Revisa el texto legal del pie con un profesional antes de cobrar.
"""

with zipfile.ZipFile(OUT / "landing-preventa-delega.zip", "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("landing-preventa-delega/index.html", INDEX)
    z.writestr("landing-preventa-delega/styles.css", STYLES)
    z.writestr("landing-preventa-delega/script.js", SCRIPT)
    z.writestr("landing-preventa-delega/LEEME.txt", README)

# ══════════════════════════════════════════════════════════
#  5 · Prompts de sistema (.md)
# ══════════════════════════════════════════════════════════

PROMPTS = (ROOT / "scripts" / "challenges" / "valida-tu-idea" / "prompts-validacion.md").read_text(encoding="utf-8")
(OUT / "prompts-validacion.md").write_text(PROMPTS, encoding="utf-8")

for f in sorted(OUT.iterdir()):
    print(f"{f.name:45s} {f.stat().st_size:>8,d} bytes")
