#!/usr/bin/env python3
"""
Genera los descargables del challenge «Mapa del mercado remoto: qué roles
pagan más y qué empresas te contratan desde tu país» (Remote Professional,
challenge 21) en private/challenges/mapa-mercado-remoto/.

    python3 scripts/challenges/mapa-mercado-remoto/build.py

Caso de EJEMPLO, inventado: Noa Ribas, Senior Product Designer en Valencia,
que busca un empleo en remoto para una empresa internacional. Las 36
empresas de la hoja también son INVENTADAS (nombres, sectores, rangos y
datos): sirven para enseñar el método, no son ofertas reales.

Los sueldos de referencia por rol SÍ son datos públicos reales de
Levels.fyi (España, compensación total, consultados el 4 de diciembre de
2026) y el tipo de cambio es el de referencia del BCE del 3 de diciembre de
2026. Cambian: actualízalos el día que uses la hoja.

Archivos:
  1. mapa-mercado-remoto.xlsx            Sueldos por rol, 36 empresas puntuadas, prioridad y resumen.
  2. busquedas-linkedin-remoto.md        Parámetros de URL de LinkedIn Empleos, URLs listas y búsquedas X-ray.
  3. guia-leer-ofertas-remotas.docx      Semáforo «remote» vs «remote US-only», EOR, preguntas al reclutador.
  4. prompts-claude-mapa.md              Instrucciones del proyecto y 5 prompts.
  5. fuentes-empresas-remotas.csv        Bolsas, directorios y páginas reales donde buscar, con su filtro clave.
  6. empresas-objetivo-plantilla.csv     Las 36 filas del ejemplo, para importar en Sheets, Notion o Airtable.
  7. sueldos-por-rol-espana.png          Gráfico de medianas y percentiles por rol (Levels.fyi).
"""

from __future__ import annotations

import csv
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, DataBarRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "mapa-mercado-remoto"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"

# ── Datos públicos reales (Levels.fyi, España, compensación total en €) ──
# rol, p25, p50, p75, p90, salarios reportados, URL
LEVELS = [
    ("Product Manager", 62853, 82396, 106291, 136205, 87, "https://www.levels.fyi/t/product-manager/locations/spain"),
    ("Software Engineer", 40658, 57036, 77763, 96739, 1365, "https://www.levels.fyi/t/software-engineer/locations/spain"),
    ("Data Scientist", 39750, 52579, 78833, 90019, 115, "https://www.levels.fyi/t/data-scientist/locations/spain"),
    ("Product Designer", 35680, 49517, 67651, 83654, 47, "https://www.levels.fyi/t/product-designer/locations/spain"),
]
US_PD = ("Product Designer · EE. UU. (USD)", 113000, 170000, 237000, 338000, 1460, "https://www.levels.fyi/t/product-designer/locations/united-states")
ECB_EURUSD = 1.0827  # 1 EUR = 1,0827 USD (BCE, 3 dic. 2026)
USD_EUR = round(1 / ECB_EURUSD, 4)  # 0,9236

# ── Pesos de la puntuación (0–100) ──
WGT = dict(eor=25, contractor=15, unknown=8, sal_hi=25, sal_mid=18, sal_lo=10, sal_none=8, ov_hi=15, ov_lo=8, rf=10, jobs_hi=10, jobs_lo=5, contact=10, fit_hi=5, fit_mid=2)
PRIO_A, PRIO_B = 70, 50
ELIG = ["Entidad o EOR en España", "Contractor desde España", "Desconocido", "No (solo EE. UU.)"]

# ── Las 36 empresas candidatas (INVENTADAS) ──
# empresa, sector, fuente, rol, elegibilidad, solape h con CET, sal mín, sal máx, moneda, remote-first, ofertas, contacto, encaje, próximo paso
CO = [
    ("Brightloop", "SaaS B2B (EE. UU.)", "LinkedIn · España + remoto", "Senior Product Designer", ELIG[0], 4, 62000, 78000, "EUR", "Sí", 4, "Sí", "Alto", "Pedir referencia a su diseñadora (contacto en común)"),
    ("Kestrel Health", "Healthtech (Reino Unido)", "Wellfound", "Product Designer II", ELIG[0], 7, 55000, 70000, "EUR", "Sí", 3, "No", "Alto", "Aplicar hoy: oferta de hace 2 días"),
    ("Orbita Pay", "Fintech (Países Bajos)", "X-ray Ashby", "Senior Product Designer", ELIG[0], 8, 60000, 75000, "EUR", "Sí", 2, "No", "Alto", "Adaptar portfolio a pagos"),
    ("Lumen Data", "Analítica (Alemania)", "Himalayas · España", "Senior UX Designer", ELIG[0], 8, 58000, 72000, "EUR", "Sí", 3, "No", "Alto", "Aplicar y escribir al hiring manager"),
    ("Northpeak", "DevTools (EE. UU.)", "LinkedIn · mundo + EMEA", "Product Designer, Platform", ELIG[1], 3, 85000, 110000, "USD", "Sí", 5, "No", "Alto", "Preguntar si contratan contractors en España"),
    ("Tidewell", "Climate tech (Suecia)", "Directorio remote-first", "Product Designer", ELIG[0], 8, 52000, 64000, "EUR", "Sí", 2, "Sí", "Alto", "Café virtual con su contacto"),
    ("Quartz Labs", "IA aplicada (EE. UU.)", "X-ray Greenhouse", "Senior Product Designer", ELIG[0], 2, 120000, 150000, "USD", "Sí", 6, "No", "Alto", "Aplicar: publican rango y EMEA"),
    ("Velaro", "Viajes (España)", "LinkedIn · España + remoto", "Product Designer", ELIG[0], 8, 42000, 52000, "EUR", "No", 1, "Sí", "Medio", "Mantener en reserva"),
    ("Hexa Commerce", "E-commerce (Irlanda)", "Wellfound", "Senior Product Designer", ELIG[0], 7, 60000, 72000, "EUR", "Sí", 2, "No", "Alto", "Aplicar con caso de checkout"),
    ("Marlow Learning", "Edtech (Reino Unido)", "Himalayas · España", "Product Designer", ELIG[1], 7, 50000, 60000, "EUR", "Sí", 1, "No", "Medio", "Confirmar contrato B2B"),
    ("Cobalt Grid", "Energía (Dinamarca)", "Directorio remote-first", "UX Designer", ELIG[2], 8, None, None, "EUR", "Sí", 2, "No", "Medio", "Preguntar países admitidos"),
    ("Pinecrest", "SaaS RR. HH. (Canadá)", "LinkedIn · mundo + EMEA", "Senior Product Designer", ELIG[1], 3, 95000, 115000, "USD", "Sí", 3, "No", "Alto", "Revisar solape: pide 4 h con EST"),
    ("Sable Security", "Ciberseguridad (Israel)", "X-ray Lever", "Product Designer", ELIG[0], 7, 55000, 68000, "EUR", "No", 2, "No", "Medio", "Aplicar si sigue abierta el lunes"),
    ("Fernway", "Proptech (Portugal)", "LinkedIn · España + remoto", "Product Designer", ELIG[0], 9, 45000, 55000, "EUR", "Sí", 1, "Sí", "Medio", "Pedir referencia"),
    ("Atlas Robotics", "Hardware (EE. UU.)", "LinkedIn · mundo", "Product Designer", ELIG[3], 0, 140000, 170000, "USD", "No", 2, "No", "Alto", "Descartar: «must be US-based»"),
    ("Moonfield", "Consumo (EE. UU.)", "Wellfound", "Senior Product Designer", ELIG[3], 0, 130000, 160000, "USD", "Sí", 1, "No", "Alto", "Descartar: W-2 y 401(k)"),
    ("Gridline", "Logística (Alemania)", "Himalayas · España", "Product Designer", ELIG[0], 8, 54000, 66000, "EUR", "No", 3, "No", "Medio", "Aplicar con caso B2B"),
    ("Opal Insurance", "Insurtech (Francia)", "X-ray Ashby", "Senior Product Designer", ELIG[0], 9, 58000, 70000, "EUR", "No", 2, "No", "Alto", "Aplicar"),
    ("Beacon CRM", "SaaS (EE. UU.)", "LinkedIn · mundo + EMEA", "Product Designer", ELIG[2], 3, 90000, 120000, "USD", "Sí", 4, "No", "Alto", "Confirmar si «EMEA» incluye España"),
    ("Rivet", "Fintech (EE. UU.)", "LinkedIn · mundo", "Senior Product Designer", ELIG[3], 0, 150000, 180000, "USD", "Sí", 2, "No", "Alto", "Descartar: «authorized to work in the US»"),
    ("Clearpath AI", "IA aplicada (Reino Unido)", "Wellfound", "Product Designer", ELIG[0], 7, 65000, 85000, "EUR", "Sí", 3, "No", "Alto", "Aplicar hoy"),
    ("Nimbus Docs", "Productividad (EE. UU.)", "Directorio remote-first", "Product Designer", ELIG[0], 2, 100000, 130000, "USD", "Sí", 2, "No", "Alto", "Revisar su página «dónde contratamos»"),
    ("Saltmarsh", "Media (Reino Unido)", "LinkedIn · España + remoto", "UX/UI Designer", ELIG[1], 7, 40000, 48000, "EUR", "No", 1, "No", "Bajo", "Baja prioridad"),
    ("Arcadia Games", "Videojuegos (Finlandia)", "Himalayas · España", "Product Designer", ELIG[0], 8, 50000, 62000, "EUR", "Sí", 1, "No", "Medio", "Aplicar si encaja el portfolio"),
    ("Polar Metrics", "Analítica (EE. UU.)", "X-ray Greenhouse", "Product Designer", ELIG[3], 0, 125000, 145000, "USD", "Sí", 3, "No", "Alto", "Descartar: «US-only (PST)»"),
    ("Kinetic Fleet", "Movilidad (Países Bajos)", "LinkedIn · España + remoto", "Product Designer", ELIG[0], 8, 50000, 60000, "EUR", "No", 2, "No", "Medio", "Aplicar"),
    ("Harbor Legal", "Legaltech (Irlanda)", "Wellfound", "Product Designer", ELIG[2], 7, None, None, "EUR", "Sí", 1, "No", "Medio", "Preguntar rango y países"),
    ("Mosaic Bio", "Biotech (Suiza)", "Directorio remote-first", "UX Designer", ELIG[0], 8, 70000, 85000, "EUR", "No", 1, "No", "Medio", "Revisar requisitos de idioma"),
    ("Thistle", "SaaS (Reino Unido)", "X-ray Lever", "Senior Product Designer", ELIG[1], 7, 60000, 75000, "EUR", "Sí", 2, "Sí", "Alto", "Escribir a su contacto"),
    ("Juniper Care", "Healthtech (EE. UU.)", "LinkedIn · mundo", "Product Designer", ELIG[3], 0, 110000, 140000, "USD", "No", 1, "No", "Medio", "Descartar: «US residents only»"),
    ("Driftwood", "Turismo (España)", "LinkedIn · España + remoto", "Product Designer", ELIG[0], 8, 38000, 46000, "EUR", "No", 1, "No", "Bajo", "Baja prioridad"),
    ("Lattice Ops", "DevTools (Alemania)", "Himalayas · España", "Senior Product Designer", ELIG[0], 8, 62000, 76000, "EUR", "Sí", 2, "No", "Alto", "Aplicar"),
    ("Corvid Analytics", "Analítica (EE. UU.)", "LinkedIn · mundo + EMEA", "Product Designer", ELIG[2], 3, None, None, "USD", "Sí", 2, "No", "Medio", "Preguntar si contratan vía EOR"),
    ("Sunrise Fintech", "Fintech (Reino Unido)", "X-ray Ashby", "Product Designer", ELIG[0], 7, 52000, 62000, "EUR", "No", 2, "No", "Medio", "Aplicar"),
    ("Meridian Maps", "Geodatos (EE. UU.)", "Wellfound", "Product Designer", ELIG[3], 0, 115000, 135000, "USD", "Sí", 1, "No", "Alto", "Descartar: «must reside in US»"),
    ("Aster Studio", "Agencia (Portugal)", "LinkedIn · España + remoto", "UI Designer", ELIG[1], 9, 32000, 40000, "EUR", "No", 1, "No", "Bajo", "Baja prioridad"),
]

P50_ROLE = 49517  # Product Designer, España (Levels.fyi)


def score(c):
    _, _, _, _, el, ov, smin, smax, cur, rf, jobs, contact, fit, _ = c
    if el == ELIG[3]:
        return 0, None
    pts = {ELIG[0]: WGT["eor"], ELIG[1]: WGT["contractor"], ELIG[2]: WGT["unknown"]}[el]
    mid = None
    if smin is None:
        pts += WGT["sal_none"]
    else:
        mid = (smin + smax) / 2 * (USD_EUR if cur == "USD" else 1)
        ratio = mid / P50_ROLE
        pts += WGT["sal_hi"] if ratio >= 1.25 else WGT["sal_mid"] if ratio >= 1.0 else WGT["sal_lo"] if ratio >= 0.85 else 0
    pts += WGT["ov_hi"] if ov >= 4 else WGT["ov_lo"] if ov >= 2 else 0
    pts += WGT["rf"] if rf == "Sí" else 0
    pts += WGT["jobs_hi"] if jobs >= 3 else WGT["jobs_lo"] if jobs >= 1 else 0
    pts += WGT["contact"] if contact == "Sí" else 0
    pts += WGT["fit_hi"] if fit == "Alto" else WGT["fit_mid"] if fit == "Medio" else 0
    return pts, mid


def prio(s, el):
    if el == ELIG[3]:
        return "Descartada"
    return "A" if s >= PRIO_A else "B" if s >= PRIO_B else "C"


# ── Estilos ──
BLUE = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
SOFT = PatternFill("solid", fgColor="EEF4FA")
CALC = PatternFill("solid", fgColor="F3F2F8")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
NOTE = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")
EUR = '#,##0 "€"'
USD = '#,##0 "$"'
PCT = "0%"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def build_xlsx():
    wb = Workbook()

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 30
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Mapa del mercado remoto · 30 empresas objetivo priorizadas"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Caso de EJEMPLO inventado: Noa Ribas, Senior Product Designer en Valencia. Las 36 empresas son inventadas."
    ws["B3"].font = NOTE
    rows = [
        ("Cómo se usa", ""),
        ("1 · Supuestos", "Escribe tu rol, la mediana (p50) de tu rol en tu país, el tipo de cambio del día y, si quieres, cambia los pesos. Amarillo = lo cambias tú."),
        ("2 · Sueldos", "Datos públicos de Levels.fyi por rol (España, " + VERIFIED + "). Añade tus 3 roles objetivo y contrástalos con Glassdoor e Indeed. Fíjate en el nº de salarios: con menos de 30, es una pista, no una verdad."),
        ("3 · Empresas", "Una fila por empresa candidata (mínimo 40). Rellena lo amarillo: elegibilidad desde tu país, solape horario, rango publicado, remote-first, ofertas abiertas, contacto y encaje. La puntuación, el sueldo en € y la prioridad se calculan solas."),
        ("4 · Prioriza", "Filtra «Prioridad» ≠ Descartada y ordena por Puntuación: tus 30 primeras son tu mapa. A (≥ 70): esta semana. B (50–69): la siguiente. C: reserva."),
        ("5 · Resumen", "Cuántas A, B y C tienes, qué fuente te da más empresas buenas y la mediana de lo que pagan. Revísalo cada lunes."),
        ("", ""),
        ("Leyenda", ""),
        ("Amarillo", "Entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", ""),
        ("Regla de oro", "«Remote» no significa «desde cualquier país». La elegibilidad pesa 25 de 100 y una sola frase («must be US-based», «W-2», «authorized to work in the US») deja la puntuación en 0."),
        ("Avisos", "Sueldos y tipo de cambio cambian cada día: actualízalos. Los datos de Levels.fyi son compensación total declarada por usuarios (sueldo + bonus + acciones). Copia ofertas a mano: no automatices ni extraigas datos de LinkedIn (lo prohíben sus Condiciones de uso)."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        a.font = Font(bold=True, size=12, color=BLUE) if (k and not v) else BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        ws.row_dimensions[r].height = 34 if len(v) > 95 else 18
        r += 1

    # ── 2. Supuestos ──
    sp = wb.create_sheet("Supuestos")
    for col, w in zip("ABCD", [4, 52, 16, 60]):
        sp.column_dimensions[col].width = w
    sp["B2"] = "Supuestos (amarillo = entrada)"
    sp["B2"].font = TITLE
    sup = [
        (4, "Tu rol objetivo", "Product Designer", None, "El rol de la pestaña Sueldos que usas como referencia."),
        (5, "Mediana (p50) de tu rol en tu país (€)", P50_ROLE, EUR, "Levels.fyi · Product Designer · España · " + VERIFIED + " (47 salarios)."),
        (6, "1 USD = … EUR", USD_EUR, "0.0000", "BCE: 1 EUR = 1,0827 USD el 3 dic. 2026 → 1 USD = 0,9236 EUR. Actualízalo."),
        (7, "1 GBP = … EUR", None, "0.0000", "Rellénalo si alguna empresa publica en libras (BCE o wise.com/es/currency-converter)."),
        (9, "Elegible: entidad o EOR en tu país", WGT["eor"], None, "Te contratan como empleado/a en tu país (entidad propia o EOR: Deel, Remote, Oyster…)."),
        (10, "Elegible: contractor desde tu país", WGT["contractor"], None, "Facturas como autónomo/a. Más neto posible, menos protección."),
        (11, "Elegibilidad desconocida", WGT["unknown"], None, "Pregúntalo antes de invertir tiempo."),
        (12, "Sueldo ≥ 125 % de la p50", WGT["sal_hi"], None, ""),
        (13, "Sueldo entre 100 % y 125 % de la p50", WGT["sal_mid"], None, ""),
        (14, "Sueldo entre 85 % y 100 % de la p50", WGT["sal_lo"], None, ""),
        (15, "Rango no publicado", WGT["sal_none"], None, ""),
        (16, "Solape horario ≥ 4 h", WGT["ov_hi"], None, "Horas de su jornada que caen en la tuya (CET)."),
        (17, "Solape horario 2–3 h", WGT["ov_lo"], None, ""),
        (18, "Remote-first (todo el equipo en remoto)", WGT["rf"], None, ""),
        (19, "Ofertas abiertas ≥ 3", WGT["jobs_hi"], None, "Contratan de verdad, no una vacante suelta."),
        (20, "Ofertas abiertas 1–2", WGT["jobs_lo"], None, ""),
        (21, "Contacto dentro (1.º o 2.º grado)", WGT["contact"], None, "Una referencia interna multiplica tus opciones."),
        (22, "Encaje alto con tu perfil", WGT["fit_hi"], None, ""),
        (23, "Encaje medio", WGT["fit_mid"], None, ""),
        (25, "Prioridad A si puntuación ≥", PRIO_A, None, ""),
        (26, "Prioridad B si puntuación ≥", PRIO_B, None, ""),
    ]
    sp["B8"] = "Pesos de la puntuación (máximo 100)"
    sp["B8"].font = Font(bold=True, color=BLUE)
    for row, lab, val, fmt, note in sup:
        sp.cell(row=row, column=2, value=lab)
        c = sp.cell(row=row, column=3, value=val)
        c.fill = INPUT
        c.border = BOX
        if fmt:
            c.number_format = fmt
        sp.cell(row=row, column=4, value=note).font = NOTE
    sp["B28"] = "Elegibilidad (desplegable)"
    sp["B28"].font = Font(bold=True, color=BLUE)
    for i, e in enumerate(ELIG):
        sp.cell(row=29 + i, column=2, value=e).border = BOX

    # ── 3. Sueldos ──
    su = wb.create_sheet("Sueldos")
    for col, w in zip("ABCDEFGHI", [4, 34, 13, 13, 13, 13, 11, 16, 60]):
        su.column_dimensions[col].width = w
    su["B2"] = "Qué roles pagan más · Levels.fyi, España (compensación total)"
    su["B2"].font = TITLE
    su["B3"] = f"Datos públicos consultados el {VERIFIED}. Cambian cada semana: vuelve a mirarlos. Con pocos salarios reportados, trátalo como orden de magnitud."
    su["B3"].font = NOTE
    header(su, 5, ["Rol", "p25", "p50 (mediana)", "p75", "p90", "Salarios", "p75 / p50", "Fuente"], col0=2)
    rows = LEVELS + [US_PD]
    for i, (rol, p25, p50, p75, p90, n, url) in enumerate(rows):
        r = 6 + i
        vals = [rol, p25, p50, p75, p90, n]
        for j, v in enumerate(vals):
            c = su.cell(row=r, column=2 + j, value=v)
            c.border = BOX
            if 1 <= j <= 4:
                c.number_format = USD if "USD" in rol else EUR
        c = su.cell(row=r, column=8, value=f"=E{r}/D{r}")
        c.number_format = "0.00"
        c.fill = CALC
        c.border = BOX
        su.cell(row=r, column=9, value=url).border = BOX
    su["B12"] = "Tus roles (rellena con Levels.fyi, Glassdoor e Indeed)"
    su["B12"].font = Font(bold=True, color=BLUE)
    header(su, 13, ["Rol", "p25", "p50", "p75", "p90", "Salarios", "Glassdoor p50", "Diferencia LF vs GD"], col0=2)
    for i in range(3):
        r = 14 + i
        for j in range(7):
            c = su.cell(row=r, column=2 + j)
            c.fill = INPUT
            c.border = BOX
            if 1 <= j <= 4 or j == 6:
                c.number_format = EUR
        c = su.cell(row=r, column=9, value=f'=IF(OR(D{r}="",H{r}=""),"",D{r}/H{r}-1)')
        c.number_format = PCT
        c.fill = CALC
        c.border = BOX
    su["B18"] = "Si la diferencia entre fuentes supera el 25 %, mira cuántos salarios hay detrás de cada una y quédate con la que tiene más y más recientes."
    su["B18"].font = NOTE
    ch = BarChart()
    ch.type = "bar"
    ch.style = 10
    ch.title = "Mediana por rol en España (€)"
    ch.add_data(Reference(su, min_col=4, min_row=5, max_row=9), titles_from_data=True)
    ch.set_categories(Reference(su, min_col=2, min_row=6, max_row=9))
    ch.height, ch.width = 7, 16
    su.add_chart(ch, "B20")

    # ── 4. Empresas ──
    em = wb.create_sheet("Empresas")
    cols = [
        ("#", 4), ("Empresa", 17), ("Sector (país)", 22), ("Fuente", 22), ("Rol", 24), ("Elegibilidad desde tu país", 22), ("Solape h (CET)", 8),
        ("Sueldo mín.", 11), ("Sueldo máx.", 11), ("Moneda", 8), ("Punto medio €", 12), ("vs p50", 8), ("Remote-first", 9), ("Ofertas abiertas", 9),
        ("Contacto dentro", 9), ("Encaje", 8), ("Puntuación", 10), ("Prioridad", 11), ("Ranking", 8), ("Próximo paso", 40),
    ]
    em["A1"] = "Empresas candidatas · EJEMPLO inventado (sustitúyelas por las tuyas)"
    em["A1"].font = TITLE
    em["A2"] = "Amarillo = entrada · Gris = fórmula. Filtra Prioridad ≠ Descartada y ordena por Puntuación: las 30 primeras son tu mapa."
    em["A2"].font = NOTE
    header(em, 4, [c[0] for c in cols])
    em.row_dimensions[4].height = 34
    for i, (_, w) in enumerate(cols, start=1):
        em.column_dimensions[get_column_letter(i)].width = w
    first = 5
    last = first + len(CO) - 1 + 4  # 4 filas vacías para añadir
    S = "Supuestos!"
    for i in range(last - first + 1):
        r = first + i
        c0 = CO[i] if i < len(CO) else None
        if c0:
            name, sector, src, role, el, ov, smin, smax, cur, rf, jobs, contact, fit, nxt = c0
            vals = [i + 1, name, sector, src, role, el, ov, smin, smax, cur]
        else:
            vals = [i + 1] + [None] * 9
        for j, v in enumerate(vals, start=1):
            cell = em.cell(row=r, column=j, value=v)
            cell.border = BOX
            if j >= 2:
                cell.fill = INPUT
            if j in (8, 9):
                cell.number_format = "#,##0"
        em.cell(row=r, column=11, value=f'=IF(OR(H{r}="",I{r}=""),"",(H{r}+I{r})/2*IF(J{r}="USD",{S}$C$6,IF(J{r}="GBP",{S}$C$7,1)))').number_format = EUR
        em.cell(row=r, column=12, value=f'=IF(K{r}="","",K{r}/{S}$C$5)').number_format = PCT
        extra = [rf, jobs, contact, fit] if c0 else [None] * 4
        for j, v in enumerate(extra, start=13):
            cell = em.cell(row=r, column=j, value=v)
            cell.fill = INPUT
            cell.border = BOX
        em.cell(row=r, column=17, value=(
            f'=IF(B{r}="","",IF(F{r}={S}$B$32,0,'
            f'IF(F{r}={S}$B$29,{S}$C$9,IF(F{r}={S}$B$30,{S}$C$10,{S}$C$11))'
            f'+IF(K{r}="",{S}$C$15,IF(L{r}>=1.25,{S}$C$12,IF(L{r}>=1,{S}$C$13,IF(L{r}>=0.85,{S}$C$14,0))))'
            f'+IF(G{r}>=4,{S}$C$16,IF(G{r}>=2,{S}$C$17,0))'
            f'+IF(M{r}="Sí",{S}$C$18,0)'
            f'+IF(N{r}>=3,{S}$C$19,IF(N{r}>=1,{S}$C$20,0))'
            f'+IF(O{r}="Sí",{S}$C$21,0)'
            f'+IF(P{r}="Alto",{S}$C$22,IF(P{r}="Medio",{S}$C$23,0))))'
        ))
        em.cell(row=r, column=18, value=f'=IF(B{r}="","",IF(F{r}={S}$B$32,"Descartada",IF(Q{r}>={S}$C$25,"A",IF(Q{r}>={S}$C$26,"B","C"))))')
        em.cell(row=r, column=19, value=f'=IF(OR(B{r}="",R{r}="Descartada"),"",COUNTIFS($R${first}:$R${last},"<>Descartada",$Q${first}:$Q${last},">"&Q{r})+1)')
        em.cell(row=r, column=20, value=nxt if c0 else None).fill = INPUT
        for j in (11, 12, 17, 18, 19):
            em.cell(row=r, column=j).fill = CALC
        for j in range(11, 21):
            em.cell(row=r, column=j).border = BOX
        em.cell(row=r, column=18).alignment = CENTER
        em.cell(row=r, column=19).alignment = CENTER
    em.freeze_panes = "C5"
    em.auto_filter.ref = f"A4:T{last}"
    dv_el = DataValidation(type="list", formula1="=Supuestos!$B$29:$B$32", allow_blank=True)
    dv_yn = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    dv_fit = DataValidation(type="list", formula1='"Alto,Medio,Bajo"', allow_blank=True)
    dv_cur = DataValidation(type="list", formula1='"EUR,USD,GBP"', allow_blank=True)
    for dv in (dv_el, dv_yn, dv_fit, dv_cur):
        em.add_data_validation(dv)
    dv_el.add(f"F{first}:F{last}")
    dv_yn.add(f"M{first}:M{last}")
    dv_yn.add(f"O{first}:O{last}")
    dv_fit.add(f"P{first}:P{last}")
    dv_cur.add(f"J{first}:J{last}")
    for val, fill, color in (("A", "C8EBDD", "0B7A6B"), ("B", "FFE9B3", "8A5A00"), ("C", "E6E4EE", "6C6880"), ("Descartada", "FADBD8", "B3261E")):
        em.conditional_formatting.add(f"R{first}:R{last}", CellIsRule(operator="equal", formula=[f'"{val}"'], fill=PatternFill("solid", fgColor=fill), font=Font(bold=True, color=color)))
    em.conditional_formatting.add(f"Q{first}:Q{last}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=100, color="5B9BD5"))

    # ── 5. Resumen ──
    rs = wb.create_sheet("Resumen")
    for col, w in zip("ABCDE", [4, 40, 14, 14, 50]):
        rs.column_dimensions[col].width = w
    rs["B2"] = "Resumen del mapa · se actualiza solo"
    rs["B2"].font = TITLE
    E = "Empresas!"
    rngR = f"{E}$R${first}:$R${last}"
    rngQ = f"{E}$Q${first}:$Q${last}"
    rngK = f"{E}$K${first}:$K${last}"
    rngD = f"{E}$D${first}:$D${last}"
    header(rs, 4, ["Indicador", "Valor", "", "Lectura"], col0=2)
    ind = [
        ("Empresas candidatas", f'=COUNTA({E}$B${first}:$B${last})', "Objetivo: 40 o más para quedarte con 30."),
        ("Descartadas (no contratan desde tu país)", f'=COUNTIF({rngR},"Descartada")', "Si pasan del 30 %, busca primero con ubicación = tu país."),
        ("Prioridad A", f'=COUNTIF({rngR},"A")', "Tu semana: aplica o pide referencia."),
        ("Prioridad B", f'=COUNTIF({rngR},"B")', "La semana siguiente."),
        ("Prioridad C", f'=COUNTIF({rngR},"C")', "Reserva: revísalas si cambian (ronda, más ofertas)."),
        ("Mapa (A + B + C)", "=C7+C8+C9", "Tu lista de empresas objetivo."),
        ("Puntuación media del mapa", f'=IFERROR(ROUND(AVERAGEIF({rngR},"<>Descartada",{rngQ}),0),0)', ""),
        ("Mediana del punto medio publicado (€)", f"=IFERROR(MEDIAN({rngK}),0)", "Compárala con la p50 de Supuestos."),
    ]
    for i, (k, f, note) in enumerate(ind):
        r = 5 + i
        rs.cell(row=r, column=2, value=k).border = BOX
        c = rs.cell(row=r, column=3, value=f)
        c.fill = CALC
        c.font = BOLD
        c.border = BOX
        if "€" in k:
            c.number_format = EUR
        rs.cell(row=r, column=5, value=note).font = NOTE
    rs["B15"] = "¿Qué fuente te da más A?"
    rs["B15"].font = Font(bold=True, color=BLUE)
    header(rs, 16, ["Fuente", "Empresas", "Prioridad A"], col0=2)
    srcs = ["LinkedIn · España + remoto", "LinkedIn · mundo + EMEA", "LinkedIn · mundo", "Wellfound", "Himalayas · España", "X-ray Greenhouse", "X-ray Lever", "X-ray Ashby", "Directorio remote-first"]
    for i, s in enumerate(srcs):
        r = 17 + i
        rs.cell(row=r, column=2, value=s).border = BOX
        rs.cell(row=r, column=3, value=f'=COUNTIF({rngD},B{r})').border = BOX
        rs.cell(row=r, column=4, value=f'=COUNTIFS({rngD},B{r},{rngR},"A")').border = BOX
    ch = BarChart()
    ch.type = "col"
    ch.style = 10
    ch.title = "Empresas por prioridad"
    ch.add_data(Reference(rs, min_col=3, min_row=7, max_row=9))
    ch.set_categories(Reference(rs, min_col=2, min_row=7, max_row=9))
    ch.legend = None
    ch.height, ch.width = 7, 12
    rs.add_chart(ch, "F4")

    wb.save(OUT / "mapa-mercado-remoto.xlsx")


def check_xlsx():
    """Comprueba con openpyxl que las fórmulas existen y recalcula en Python lo mismo."""
    wb = load_workbook(OUT / "mapa-mercado-remoto.xlsx")
    em = wb["Empresas"]
    assert str(em["Q5"].value).startswith("=IF("), "falta la fórmula de puntuación"
    assert str(em["S5"].value).startswith("=IF("), "falta el ranking"
    ranked = sorted([(score(c)[0], c[0], c[4]) for c in CO], key=lambda x: -x[0])
    kept = [x for x in ranked if x[2] != ELIG[3]]
    a = sum(1 for s, _, _ in kept if s >= PRIO_A)
    b = sum(1 for s, _, _ in kept if PRIO_B <= s < PRIO_A)
    print(f"  empresas: {len(CO)} · mapa: {len(kept)} · A={a} B={b} C={len(kept) - a - b}")
    for s, n, _ in kept[:12]:
        print(f"    {s:>3}  {n}")


# ── 2. Búsquedas ──
BASE = "https://www.linkedin.com/jobs/search/"
BOOL_PD = '("product designer" OR "UX designer" OR "UI/UX designer") NOT (intern OR junior OR "graphic designer")'


def li(kw, geo, extra=""):
    from urllib.parse import quote
    return f"{BASE}?keywords={quote(kw)}&geoId={geo}&f_WT=2{extra}"


def build_md_busquedas():
    urls = [
        ("España + remoto, última semana, más recientes", li(BOOL_PD, "105646813", "&f_TPR=r604800&sortBy=DD")),
        ("España + remoto, últimas 24 h (aplica en 48 h)", li(BOOL_PD, "105646813", "&f_TPR=r86400&sortBy=DD")),
        ("España + remoto, nivel Mid-Senior y Director", li(BOOL_PD, "105646813", "&f_E=4%2C5&sortBy=DD")),
        ("Todo el mundo + remoto + Europa/EMEA/CET en el texto", li(BOOL_PD + ' AND (EMEA OR Europe OR CET OR "European time")', "92000000", "&f_TPR=r604800&sortBy=DD")),
        ("Todo el mundo + remoto + contratación vía EOR o contractor", li(BOOL_PD + ' AND (Deel OR "employer of record" OR EOR OR contractor)', "92000000", "&f_TPR=r604800")),
        ("Unión Europea + remoto", li(BOOL_PD, "91000000", "&f_TPR=r604800&sortBy=DD")),
    ]
    xray = [
        ("Greenhouse (dominio nuevo y antiguo)", f'(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) "product designer" (Spain OR EMEA OR Europe) remote'),
        ("Lever", 'site:jobs.lever.co "product designer" ("Remote - Spain" OR "Remote - EMEA" OR "Remote, Europe")'),
        ("Ashby", 'site:jobs.ashbyhq.com "product designer" (Spain OR EMEA OR Europe) remote'),
        ("Workable", 'site:apply.workable.com "product designer" remote (Spain OR Europe)'),
        ("Cualquier ATS, con rango publicado", '"product designer" remote (Spain OR EMEA) ("€" OR "EUR") ("salary range" OR "compensation")'),
        ("Páginas de «dónde contratamos»", '("countries we hire in" OR "where we hire" OR "locations we can hire") remote "Spain"'),
    ]
    md = f"""# Búsquedas para el mapa del mercado remoto

45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Comprobado el {VERIFIED}.
Caso de ejemplo inventado: Noa Ribas, Senior Product Designer en Valencia. Cambia las palabras clave por las de tu rol.

## 1. La URL de LinkedIn Empleos, parámetro a parámetro

`https://www.linkedin.com/jobs/search/?keywords=…&geoId=…&f_WT=2&f_TPR=…&sortBy=DD`

| Parámetro | Valor | Qué hace |
|---|---|---|
| `keywords` | tu búsqueda booleana (codificada) | Admite comillas, `AND`, `OR`, `NOT` en mayúsculas y paréntesis. |
| `f_WT` | `1` presencial · `2` remoto · `3` híbrido | `2` deja solo las ofertas marcadas como remotas. Puedes combinar: `2%2C3`. |
| `geoId` | `105646813` España · `91000000` Unión Europea · `92000000` todo el mundo | Con tu país, LinkedIn enseña ofertas remotas cuya ubicación incluye tu país: la señal más fuerte de que te pueden contratar. |
| `f_TPR` | `r86400` 24 h · `r604800` 7 días · `r2592000` 30 días | Es «r» + segundos. `r3600` = última hora. |
| `sortBy` | `DD` | Más recientes primero (por defecto ordena por relevancia). |
| `f_E` | `1` prácticas · `2` sin experiencia · `3` asociado · `4` intermedio-senior · `5` director · `6` ejecutivo | Separa varios con `%2C`. |
| `f_JT` | `F` jornada completa · `C` contrato · `P` parcial | `C` saca muchas ofertas de contractor. |

Truco: LinkedIn trata algunos parámetros como sugerencias. Comprueba siempre que el chip de ubicación dice lo que quieres (España, Unión Europea o «En todo el mundo») y la casilla «En remoto» está marcada.

## 2. Búsqueda booleana del ejemplo

```
{BOOL_PD}
```

## 3. Seis URLs listas (cámbiales las palabras clave)

""" + "\n".join(f"{i + 1}. **{t}**  \n   {u}" for i, (t, u) in enumerate(urls)) + """

Guarda cada una con «Activar alerta» (interruptor «Configurar alerta» encima de los resultados): te llega un correo o una notificación con las ofertas nuevas, a diario o semanalmente.

## 4. Búsquedas X-ray en Google (los ATS que usan las empresas remotas)

Muchas empresas publican primero en su ATS y días después en LinkedIn. Pega estas búsquedas en Google y filtra por «Última semana» en Herramientas.

""" + "\n".join(f"- **{t}**  \n  `{q}`" for t, q in xray) + """

## 5. Cómo leer la ubicación de una oferta en 10 segundos

| Lo que pone | Lo que suele significar | Semáforo |
|---|---|---|
| «Spain (Remote)», «Remote - Spain», «España (En remoto)» | Contratan en España (entidad o EOR) | Verde |
| «Remote - EMEA», «Europe», «CET ± 2» | Probable, pero confírmalo: a veces son solo algunos países | Ámbar |
| «Remote» sin más, ubicación «United States» | Casi siempre EE. UU. | Ámbar → pregunta |
| «US-only», «must be US-based», «authorized to work in the US», «W-2», «401(k)», «SSN» | Solo residentes en EE. UU. | Rojo |
| «we hire through Deel / Remote / Oyster», «Employer of Record», «B2B contract» | Contratan fuera de su país | Verde |

Más en guia-leer-ofertas-remotas.docx.

## Normas
Todo a mano. Nada de extensiones, bots ni scripts que extraigan datos de LinkedIn: lo prohíben sus Condiciones de uso. Copia el texto de las ofertas que te interesen y pégalo tú en Claude.
"""
    (OUT / "busquedas-linkedin-remoto.md").write_text(md, encoding="utf-8")


# ── 3. Guía docx ──
def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(11)

    def h(t, lvl=1):
        p = doc.add_heading(t, level=lvl)
        for r in p.runs:
            r.font.color.rgb = RGBColor(0x1F, 0x4E, 0x79)

    def para(t, italic=False):
        p = doc.add_paragraph(t)
        if italic:
            for r in p.runs:
                r.italic = True
        return p

    def bullets(items):
        for it in items:
            doc.add_paragraph(it, style="List Bullet")

    def table(rows, widths=None):
        tb = doc.add_table(rows=len(rows), cols=len(rows[0]))
        tb.style = "Light Grid Accent 1"
        for i, row in enumerate(rows):
            for j, v in enumerate(row):
                tb.cell(i, j).text = v
                if i == 0:
                    for r in tb.cell(i, j).paragraphs[0].runs:
                        r.bold = True
        doc.add_paragraph()

    doc.add_heading("Guía · Cómo leer una oferta remota (y saber si te pueden contratar)", 0)
    para(f"45 MIN CHALLENGE · ActiveXRemote · Remote Professional · comprobado el {VERIFIED}. Caso de ejemplo inventado: Noa Ribas. Informativo: no es asesoramiento legal ni fiscal.", italic=True)

    h("1. Remote no es «desde cualquier país»")
    para("Una empresa solo puede contratarte de una de estas tres maneras. Saber cuál usa decide si la oferta es para ti y cuánto te queda neto.")
    table([
        ["Modelo", "Cómo funciona", "Qué buscar en la oferta", "Para ti"],
        ["Entidad propia en tu país", "La empresa tiene sociedad en España y te hace contrato español.", "«Spain», «Madrid/Barcelona (Remote)», «Iberia»", "Empleado/a con nómina, vacaciones, paro y protección."],
        ["EOR (Employer of Record)", "Un tercero (Deel, Remote, Oyster…) es tu empleador legal en España y la empresa le paga.", "«via Deel», «Employer of Record», «EOR», «we hire globally»", "Igual que un empleado español. La empresa paga una cuota al EOR (Deel EOR desde 599 $/mes)."],
        ["Contractor", "Facturas como autónomo/a o con tu sociedad.", "«contractor», «B2B contract», «1099» (EE. UU.)", "Más bruto, pero pagas tu cuota de autónomo y no tienes paro ni indemnización."],
    ])

    h("2. El semáforo de la ubicación")
    table([
        ["Señal", "Ejemplos literales", "Qué haces"],
        ["Rojo", "«US-only», «must be based in the US», «authorized to work in the US», «W-2», «401(k)», «SSN», «PST hours only»", "Descarta. Puntuación 0."],
        ["Ámbar", "«Remote» sin país, «EMEA», «Europe», «Americas + Europe», «flexible location»", "Pregunta antes de aplicar (plantilla abajo)."],
        ["Verde", "«Remote - Spain», «Spain (Remote)», «we hire through Deel/Remote/Oyster», «EOR», «CET ± 2»", "Puntúa y prioriza."],
    ])
    para("Truco: en LinkedIn busca primero con ubicación = España y modalidad En remoto. Lo que sale ahí casi siempre admite España. Después amplía a «En todo el mundo» con EMEA OR Europe OR CET en las palabras clave.")

    h("3. Otras frases que cambian la oferta")
    bullets([
        "«Overlap with EST/PST»: calcula el solape. 9:00–17:00 EST son 15:00–23:00 en España (en invierno). Con PST, de 18:00 a 02:00.",
        "«Competitive salary» sin rango: pídelo en el primer contacto. Muchas empresas lo publican en su ATS aunque no en LinkedIn.",
        "«Location-based compensation» o «geo-adjusted»: el sueldo se ajusta a tu país. Compáralo con la p50 de España, no con la de EE. UU.",
        "«Equity», «RSU», «stock options»: Levels.fyi mide compensación total (incluye acciones y bonus). Compara bruto con bruto.",
        "«Async-first», «remote-first»: todo el equipo trabaja en remoto. «Remote-friendly»: hay oficina y el remoto es la excepción.",
    ])

    h("4. Cómo comprobar si una empresa contrata en tu país")
    bullets([
        "Su página de empleo o su handbook: muchas publican «where we hire» o «countries we hire in». Ejemplo real: el handbook público de GitLab tiene una página «Employment Solutions» con los países donde contrata y cómo (entidad o PEO); un asterisco indica que en ese país solo contrata ciertos roles.",
        "Su lista de ofertas en el ATS (Greenhouse, Lever, Ashby, Workable): mira las ubicaciones de todas sus ofertas, no solo de la tuya.",
        "LinkedIn › página de la empresa › Personas › filtra por ubicación «España»: si ya hay gente en España, contratan aquí.",
        "Himalayas › Remote Jobs in Spain (himalayas.app/jobs/countries/spain): ofertas cuyo requisito de ubicación incluye España.",
        "Pregunta. Una línea basta (abajo).",
    ])

    h("5. Mensajes para preguntar (copia y adapta)")
    para("Al reclutador, antes de aplicar (inglés):", italic=True)
    para("Hi [Name], I'm a Senior Product Designer based in Spain (CET) and very interested in the [Role] position. Before I apply: are you able to hire in Spain, either through an entity or an Employer of Record, or as a contractor? Thanks, [Your name]")
    para("Si contestan que sí:", italic=True)
    para("Great, thanks. Could you share the salary range for this role in Spain and the expected overlap hours with the team?")
    para("En español:", italic=True)
    para("Hola, [nombre]: soy Senior Product Designer en España (CET) y me interesa mucho la oferta de [rol]. Antes de aplicar, ¿podéis contratar en España, con entidad propia o EOR, o como contractor? Gracias.")

    h("6. Errores que te descartan (o te hacen perder semanas)")
    bullets([
        "Aplicar a ofertas US-only: el ATS te filtra con una pregunta de autorización de trabajo y nadie lee tu CV.",
        "Comparar su sueldo en dólares con la mediana de España sin pasarlo a euros al tipo del día.",
        "Fiarte de una sola fuente de sueldos con pocos datos: mira cuántos salarios hay detrás.",
        "Hacer una lista de 100 empresas sin puntuar: acabas aplicando a las primeras que ves, no a las mejores.",
        "Automatizar LinkedIn con extensiones o scripts: lo prohíben sus Condiciones de uso y te pueden restringir la cuenta.",
    ])
    h("Fuentes")
    bullets([
        "Levels.fyi, páginas por rol y ubicación (España), consultadas el " + VERIFIED + ".",
        "Banco Central Europeo, tipos de cambio de referencia EUR/USD (3 dic. 2026: 1,0827).",
        "Deel, precios publicados (deel.com/pricing): EOR desde 599 $/empleado/mes; Contractor desde 49 $/mes.",
        "GitLab Handbook, Employment Solutions (handbook.gitlab.com/handbook/people-group/employment-solutions/).",
        "Himalayas, Remote Jobs in Spain (himalayas.app/jobs/countries/spain).",
    ])
    doc.save(OUT / "guia-leer-ofertas-remotas.docx")


# ── 4. Prompts ──
PROJECT = """Eres mi analista del mercado laboral remoto. Escribes en español de España, con frases cortas y sin emojis.

QUIÉN SOY
- Rol: [Senior Product Designer]
- País de residencia y zona horaria: [España, CET]
- Idiomas: [español nativo, inglés C1]
- Mediana (p50) de mi rol en mi país: [49.517 € · Levels.fyi]
- Tipo de cambio de hoy: [1 USD = 0,9236 EUR]

REGLAS
1. Nunca inventes datos de una empresa ni de una oferta. Si algo no está en el texto que te pego, escribe «no consta».
2. Clasifica la elegibilidad desde mi país solo con frases literales de la oferta, y cítalas entre comillas.
3. Rojo si aparece: US-only, must be US-based, authorized to work in the US, W-2, 401(k), SSN o similar.
4. Verde si aparece mi país, EMEA con mi país incluido, Deel, Remote, Oyster, Employer of Record, EOR o B2B contract.
5. Convierte los sueldos a euros con el tipo de cambio de arriba y dime el porcentaje frente a mi p50.
6. Calcula el solape horario con mi zona horaria (en invierno: EST = CET − 6 h; PST = CET − 9 h).
7. Responde siempre en la tabla que te pido, sin texto de relleno."""

PROMPTS = [
    ("1 · Clasificar una oferta", """Te pego una oferta. Devuélveme una fila con estas columnas, en este orden, separadas por tabuladores (para pegar en la hoja):
Empresa | Sector (país) | Rol | Elegibilidad (Entidad o EOR en España / Contractor desde España / Desconocido / No (solo EE. UU.)) | Solape h | Sueldo mín. | Sueldo máx. | Moneda | Remote-first (Sí/No) | Frase literal que lo justifica
Después, en una línea: qué le preguntarías al reclutador si hay algo «Desconocido».

[PEGA AQUÍ EL TEXTO DE LA OFERTA]"""),
    ("2 · Clasificar diez ofertas de golpe", """Te pego 10 ofertas separadas por «-----». Haz una tabla con las columnas del prompt 1, una fila por oferta, y ordénala de verde a rojo. Al final, cuenta cuántas son verdes, ámbar y rojas."""),
    ("3 · Investigar una empresa (solo con lo que te pego)", """Te pego su página de empleo, su página «sobre nosotros» y, si la hay, su página de dónde contratan. Dime:
- ¿Remote-first o remote-friendly? (cita la frase)
- Países o regiones donde contratan (cita)
- Cuántas ofertas abiertas ves y de qué áreas
- Si mencionan EOR, Deel, Remote u Oyster
- Tres preguntas inteligentes para la primera llamada"""),
    ("4 · ¿Qué roles pagan más con mi perfil?", """Con estos datos de Levels.fyi (te pego p25, p50, p75, p90 y nº de salarios por rol), ordena los roles por p50, marca los que tienen menos de 30 salarios como «dato débil» y dime qué rol adyacente a [mi rol] podría pagar más con un salto razonable (habilidades que ya tengo y las 2 que me faltarían)."""),
    ("5 · Revisión semanal del mapa", """Te pego mi pestaña Empresas (copiada como texto). Dime:
- Las 5 A que aún no tienen próximo paso hecho
- Qué fuente me da más A y cuál debería abandonar
- Si mi mediana de sueldo publicado está por encima o por debajo de mi p50
- Tres empresas C que merecen subir (más ofertas, contacto nuevo) y por qué"""),
]


def build_prompts():
    md = f"""# Prompts para Claude · Mapa del mercado remoto

45 MIN CHALLENGE · ActiveXRemote · Remote Professional · {VERIFIED}. Caso de ejemplo inventado: Noa Ribas.

## Cómo montar el proyecto (2 minutos)
1. claude.ai › Proyectos › Crear proyecto › nombre «Mapa remoto».
2. «Establecer instrucciones del proyecto»: pega el bloque de abajo con tus datos.
3. Añade como conocimiento del proyecto busquedas-linkedin-remoto.md y guia-leer-ofertas-remotas.docx.
4. Cada oferta, en un chat dentro del proyecto. Copia el texto de la oferta a mano: nada de extensiones que extraigan datos de LinkedIn.

## Instrucciones del proyecto
```
{PROJECT}
```

""" + "\n".join(f"## {t}\n```\n{p}\n```\n" for t, p in PROMPTS)
    (OUT / "prompts-claude-mapa.md").write_text(md, encoding="utf-8")


# ── 5. Fuentes (reales) ──
FUENTES = [
    ("LinkedIn Empleos", "Bolsa", "https://www.linkedin.com/jobs/search/?f_WT=2&geoId=105646813", "f_WT=2 (remoto) + geoId de tu país; alertas", "Gratis"),
    ("Wellfound", "Bolsa de startups", "https://wellfound.com/jobs", "Filtro Remote y ubicaciones; cada oferta enseña rango de sueldo y equity", "Gratis para candidaturas"),
    ("Himalayas · Remote Jobs in Spain", "Bolsa remota", "https://himalayas.app/jobs/countries/spain", "Ofertas cuyo requisito de ubicación incluye España", "Gratis para buscar"),
    ("Remote In Tech (remoteintech.company)", "Directorio de empresas remote-friendly", "https://github.com/remoteintech/remote-jobs", "Directorio comunitario de empresas tecnológicas remotas; código abierto", "Gratis"),
    ("GitLab Handbook · Employment Solutions", "Página de «dónde contratamos» (ejemplo)", "https://handbook.gitlab.com/handbook/people-group/employment-solutions/", "Países donde contrata y con qué modelo (entidad o PEO)", "Gratis"),
    ("Levels.fyi", "Sueldos", "https://www.levels.fyi/t/product-designer/locations/spain", "Percentiles p25–p90 por rol y país; nº de salarios", "Gratis"),
    ("Glassdoor", "Sueldos y opiniones", "https://www.glassdoor.es/Sueldos/index.htm", "Sueldos por empresa; contrasta con Levels.fyi", "Gratis (pide aportar un dato para ver más)"),
    ("Indeed Salarios", "Sueldos", "https://es.indeed.com/career/salaries", "Sueldo medio por puesto y ciudad a partir de ofertas", "Gratis"),
    ("Google X-ray · Greenhouse", "ATS", "https://www.google.com/search?q=site%3Ajob-boards.greenhouse.io+%22product+designer%22+Spain+remote", "site:job-boards.greenhouse.io (y boards.greenhouse.io)", "Gratis"),
    ("Google X-ray · Lever", "ATS", "https://www.google.com/search?q=site%3Ajobs.lever.co+%22product+designer%22+%22Remote+-+Spain%22", "site:jobs.lever.co", "Gratis"),
    ("Google X-ray · Ashby", "ATS", "https://www.google.com/search?q=site%3Ajobs.ashbyhq.com+%22product+designer%22+Spain+remote", "site:jobs.ashbyhq.com", "Gratis"),
    ("BCE · tipos de referencia EUR/USD", "Tipo de cambio", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html", "Tipo oficial del día para pasar rangos a euros", "Gratis"),
]


def build_csvs():
    with open(OUT / "fuentes-empresas-remotas.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Fuente", "Tipo", "URL", "Filtro o dato clave", "Coste", f"Comprobado ({VERIFIED})"])
        for row in FUENTES:
            w.writerow(list(row) + ["Sí"])
    with open(OUT / "empresas-objetivo-plantilla.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Empresa (EJEMPLO inventado)", "Sector (país)", "Fuente", "Rol", "Elegibilidad", "Solape h", "Sueldo mín.", "Sueldo máx.", "Moneda", "Punto medio €", "Remote-first", "Ofertas abiertas", "Contacto dentro", "Encaje", "Puntuación", "Prioridad", "Próximo paso"])
        for c in CO:
            s, mid = score(c)
            w.writerow([c[0], c[1], c[2], c[3], c[4], c[5], c[6] or "", c[7] or "", c[8], round(mid) if mid else "", c[9], c[10], c[11], c[12], s, prio(s, c[4]), c[13]])


# ── 7. PNG ──
def build_png():
    W_, H_ = 1600, 900
    im = Image.new("RGB", (W_, H_), "#ffffff")
    d = ImageDraw.Draw(im)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 44)
        mid = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 26)
        bold = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 26)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 20)
    except OSError:
        big = mid = bold = sm = ImageFont.load_default()
    d.text((80, 60), "Qué roles pagan más en España (compensación total)", font=big, fill="#1f4e79")
    d.text((80, 120), f"Levels.fyi · p25–p75 (barra) y mediana (punto) · consultado el {VERIFIED}", font=mid, fill="#6c6880")
    x0, x1 = 420, 1500
    vmax = 140000
    sx = lambda v: x0 + (x1 - x0) * v / vmax  # noqa: E731
    for k in range(0, vmax + 1, 20000):
        x = sx(k)
        d.line([(x, 190), (x, 780)], fill="#ebe9f4", width=2)
        d.text((x - 24, 790), f"{k // 1000}k €", font=sm, fill="#6c6880")
    for i, (rol, p25, p50, p75, p90, n, _) in enumerate(LEVELS):
        y = 230 + i * 140
        d.text((80, y - 6), rol, font=bold, fill="#161326")
        d.text((80, y + 28), f"{n} salarios", font=sm, fill="#6c6880")
        d.rounded_rectangle([sx(p25), y - 6, sx(p75), y + 34], radius=18, fill="#c9dcf0")
        d.line([(sx(p75), y + 14), (sx(p90), y + 14)], fill="#9db8d6", width=4)
        d.ellipse([sx(p50) - 14, y, sx(p50) + 14, y + 28], fill="#1f4e79")
        d.text((sx(p50) - 40, y - 40), f"{p50:,.0f} €".replace(",", "."), font=bold, fill="#1f4e79")
    d.text((80, 840), "Datos públicos declarados por usuarios. Cambian: compruébalos en levels.fyi antes de usarlos. ActiveXRemote · 45 MIN CHALLENGES", font=sm, fill="#6c6880")
    im.save(OUT / "sueldos-por-rol-espana.png")


if __name__ == "__main__":
    build_xlsx()
    check_xlsx()
    build_md_busquedas()
    build_docx()
    build_prompts()
    build_csvs()
    build_png()
    print("OK →", OUT)
    for p in sorted(OUT.iterdir()):
        print("  ", p.name, p.stat().st_size, "bytes")
