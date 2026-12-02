#!/usr/bin/env python3
"""Genera los descargables PRO del challenge «Crea tu primer producto digital».

Uso:  python3 scripts/challenges/producto-digital/build.py
Salida: private/challenges/producto-digital/

Caso de ejemplo (inventado): «Semana Remota», un sistema de Notion para
freelance con varios clientes, creado por «Alex Ferrer». Nombres, cifras,
clientes y precios son del ejemplo, no datos reales.

Archivos:
  1. semana-remota-bases-notion.zip      CSV importables + páginas .md + fórmulas
  2. precio-y-lanzamiento.xlsx           comparador de plataformas, precio y escenarios
  3. ficha-de-producto.docx              lienzo del producto + página de venta + legal
  4. guia-visual-canva.pdf               medidas, bocetos de la galería y exportación
  5. emails-y-prompts-lanzamiento.md     prompts de sistema + 4 emails + 3 posts
"""

from __future__ import annotations

import csv
import io
import zipfile
from datetime import date, timedelta
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "producto-digital"
OUT.mkdir(parents=True, exist_ok=True)

INK = "161326"
TEAL = "0F5C55"
AMBER = "FFB547"
VIOLET = "5B4BF5"
CREAM = "FFF7E6"

WEEK = date(2026, 12, 7)  # lunes de la semana de ejemplo
LAUNCH = date(2026, 12, 14)  # día de apertura de ventas del ejemplo

# ══════════════════════════════════════════════════════════
#  Datos del ejemplo (los mismos que salen en el vídeo)
# ══════════════════════════════════════════════════════════
CLIENTES = [
    # nombre, tarifa €/h, estado, contacto, notas
    ("Estudio Nube", 45, "Activo", "hola@estudionube.example", "Retainer mensual de diseño web"),
    ("Ferro & Co", 60, "Activo", "marta@ferroco.example", "Newsletter y piezas para LinkedIn"),
    ("Kiosco Verde", 40, "Activo", "pedidos@kioscoverde.example", "Campaña puntual de verano"),
    ("Interno", 0, "Activo", "", "Administración, ventas y formación propia"),
]
PROYECTOS = [
    # proyecto, cliente, estado, entrega, presupuesto h, tarifa €/h
    ("Rediseño web", "Estudio Nube", "En curso", WEEK + timedelta(days=10), 30, 45),
    ("Newsletter diciembre", "Ferro & Co", "En curso", WEEK + timedelta(days=4), 3.5, 60),
    ("Campaña verano", "Kiosco Verde", "Propuesta", WEEK + timedelta(days=32), 12, 40),
    ("Administración", "Interno", "Continuo", WEEK + timedelta(days=24), 6, 0),
]
TAREAS = [
    # tarea, proyecto, día, estado, estimado h, prioridad
    ("Wireframes home y servicios", "Rediseño web", "Lun", "Hecho", 3, "Alta"),
    ("Reunión semanal con Marta", "Newsletter diciembre", "Lun", "Hecho", 1, "Media"),
    ("Maquetar home en Figma", "Rediseño web", "Mar", "En curso", 4, "Alta"),
    ("Redactar newsletter", "Newsletter diciembre", "Mar", "En curso", 2, "Alta"),
    ("Facturas de noviembre", "Administración", "Mié", "Pendiente", 1.5, "Alta"),
    ("Propuesta campaña verano", "Campaña verano", "Mié", "Pendiente", 2, "Media"),
    ("Revisión con Estudio Nube", "Rediseño web", "Jue", "Pendiente", 1, "Media"),
    ("Programar newsletter", "Newsletter diciembre", "Jue", "Pendiente", 0.5, "Media"),
    ("Métricas de la semana", "Administración", "Vie", "Pendiente", 1, "Baja"),
    ("Planificar la semana siguiente", "Administración", "Vie", "Pendiente", 0.5, "Alta"),
]
DAY_OFFSET = {"Lun": 0, "Mar": 1, "Mié": 2, "Jue": 3, "Vie": 4}
HORAS = [
    # entrada, proyecto, día, horas, facturable
    ("Wireframes", "Rediseño web", "Lun", 3, True),
    ("Reunión semanal", "Newsletter diciembre", "Lun", 1, True),
    ("Maquetación home", "Rediseño web", "Mar", 2.5, True),
    ("Borrador newsletter", "Newsletter diciembre", "Mar", 1.5, True),
    ("Emails y facturas", "Administración", "Mié", 1.5, False),
    ("Maquetación home", "Rediseño web", "Mié", 2, True),
    ("Propuesta verano", "Campaña verano", "Mié", 1, False),
    ("Revisión cliente", "Rediseño web", "Jue", 1, True),
    ("Ajustes newsletter", "Newsletter diciembre", "Jue", 0.5, True),
    ("Métricas y planificación", "Administración", "Vie", 1.5, False),
]


# ══════════════════════════════════════════════════════════
#  1 · ZIP de bases de Notion
# ══════════════════════════════════════════════════════════
def csv_text(header: list[str], rows: list[list]) -> str:
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(header)
    for r in rows:
        w.writerow(r)
    return buf.getvalue()


def fmt_num(x: float) -> str:
    # Notion lee el punto decimal en CSV; no usamos coma para no romper columnas.
    return f"{x:g}"


LEEME = """# Semana Remota · Bases para importar en Notion (EJEMPLO)

Este paquete monta en 10 minutos el corazón del producto del challenge:
4 bases de datos relacionadas + 3 páginas de texto. Los datos son de un caso
inventado (Alex Ferrer, freelance de diseño): sustitúyelos por los tuyos o
bórralos antes de publicar.

## Contenido
- 1-Clientes.csv      → base «Clientes» (tarifa por hora, estado, contacto)
- 2-Proyectos.csv     → base «Proyectos» (cliente, entrega, presupuesto en horas)
- 3-Tareas.csv        → base «Tareas» (día, estado, estimación, prioridad)
- 4-Horas.csv         → base «Registro de horas» (lo que facturas)
- Empieza aqui.md     → página de bienvenida (3 pasos)
- Como usarla.md      → la rutina del lunes y del viernes
- Soporte.md          → contacto, actualizaciones y política de reembolso

## Paso 1 · Importar (5 min)
1. Crea una página vacía llamada «Semana Remota».
2. Importa cada CSV: menú Importar (en la barra lateral o en Ajustes, según
   tu versión de Notion) → CSV. Importa en este orden: 1, 2, 3, 4.
3. Mueve las cuatro bases dentro de «Semana Remota» (arrastrar en la barra
   lateral) e importa también los tres .md como páginas.

## Paso 2 · Tipos de propiedad (3 min)
Notion importa casi todo como texto. Cambia el tipo (clic en el nombre de la
columna → Editar propiedad → Tipo):

| Base       | Propiedad      | Tipo nuevo                          |
|------------|----------------|-------------------------------------|
| Clientes   | Tarifa €/h     | Número · formato Euro               |
| Clientes   | Estado         | Selección (Activo, Pausado)         |
| Clientes   | Contacto       | Correo electrónico                  |
| Proyectos  | Cliente        | Relación → Clientes (bidireccional) |
| Proyectos  | Estado         | Estado (Propuesta, En curso, Continuo, Cerrado) |
| Proyectos  | Entrega        | Fecha                               |
| Proyectos  | Presupuesto h  | Número                              |
| Proyectos  | Tarifa €/h     | Número · formato Euro               |
| Tareas     | Proyecto       | Relación → Proyectos                |
| Tareas     | Día            | Selección (Lun, Mar, Mié, Jue, Vie) |
| Tareas     | Fecha          | Fecha                               |
| Tareas     | Estado         | Estado                              |
| Tareas     | Estimado h     | Número                              |
| Tareas     | Prioridad      | Selección (Alta, Media, Baja)       |
| Horas      | Proyecto       | Relación → Proyectos (bidireccional, nombre en Proyectos: «Registro de horas») |
| Horas      | Fecha          | Fecha                               |
| Horas      | Horas          | Número                              |
| Horas      | Facturable     | Casilla                             |

Al convertir texto en Relación, revisa que cada fila quede enlazada; si alguna
queda vacía, asígnala a mano (son pocas filas).

## Paso 3 · Fórmulas (copiar y pegar, sintaxis de fórmulas 2.0)

### Registro de horas → nueva propiedad «Importe» (Fórmula)
    if(prop("Facturable"), prop("Horas") * prop("Proyecto").first().prop("Tarifa €/h"), 0)
Formato: número · Euro.

### Proyectos → «Horas usadas» (Fórmula)
    prop("Registro de horas").map(current.prop("Horas")).sum()

### Proyectos → «% consumido» (Fórmula)
    if(prop("Presupuesto h") > 0, prop("Horas usadas") / prop("Presupuesto h"), 0)
Formato: número · Porcentaje · Mostrar como: Barra.

### Proyectos → «Semáforo» (Fórmula)
    ifs(prop("% consumido") >= 1, "Pasado de horas", prop("% consumido") >= 0.8, "Atención", "En plazo")

### Proyectos → «Facturado» (Fórmula)
    prop("Registro de horas").map(current.prop("Importe")).sum()

### Clientes → «Facturado mes» (Fórmula)
    prop("Proyectos").map(current.prop("Facturado")).sum()

## Paso 4 · Vistas (4 min)
- Tareas → vista Tablero agrupada por «Día», filtro Estado ≠ Hecho, ordenar por Prioridad.
- Tareas → vista Calendario por «Fecha».
- Registro de horas → vista Gráfico (barras) por Proyecto, suma de Horas.
- Proyectos → vista Tabla con Horas usadas, % consumido y Semáforo.

## Paso 5 · Plantilla que se repite
En Tareas → flecha junto a «Nuevo» → «+ Nueva plantilla» → título
«Planificar la semana» → menú ··· de la plantilla → Repetir → cada semana, el
lunes a las 8:00. Cada lunes aparece la tarea sola.

## Paso 6 · Publicar como plantilla
Compartir → Publicar → Publicar → activa «Duplicar como plantilla».
Copia el enlace y ábrelo en una ventana privada: debe salir el botón Duplicar.
"""

EMPIEZA = """# Empieza aquí

Bienvenida a Semana Remota. En 15 minutos tendrás tu semana planificada.

## 1 · Duplica y renombra
Ya la tienes en tu Notion. Cambia el icono y escribe tu nombre en el título.

## 2 · Borra el ejemplo
Las bases traen una semana de ejemplo (Estudio Nube, Ferro & Co, Kiosco Verde).
Mírala, entiende cómo queda y bórrala: selecciona las filas y pulsa Suprimir.

## 3 · Planifica tu primer lunes
Crea tus clientes con su tarifa, un proyecto por encargo y las tareas de la
semana en el tablero. El viernes, revisa «Registro de horas» y factura.

> ¿Dudas? Mira «Cómo usarla» o escribe a la dirección de «Soporte».
"""

COMO = """# Cómo usarla

## Lunes · 15 minutos
1. Abre el tablero «Esta semana»: la tarea «Planificar la semana» ya está creada.
2. Arrastra a cada día las tareas pendientes. Máximo 6 horas estimadas por día.
3. Revisa el semáforo de Proyectos: lo que esté en «Atención» va primero.

## Cada día · 2 minutos
- Al terminar un bloque de trabajo, añade una fila en «Registro de horas».
- Marca «Facturable» si se cobra al cliente.

## Viernes · 10 minutos
1. Vista Gráfico: horas por proyecto de la semana.
2. Proyectos → columna «Facturado»: lo que vas a facturar.
3. Mueve lo no terminado a la semana siguiente.
"""

SOPORTE = """# Soporte y novedades

- Escríbeme: soporte@semanaremota.example (respuesta en 48 h laborables).
- Actualizaciones: cuando haya una versión nueva, te llega un email con el
  enlace. Vuelve a duplicarla; tus datos actuales no se tocan.
- Reembolsos: ver la política de la página de venta.

Ejemplo ficticio del 45 MIN CHALLENGE de ActiveXRemote.
"""


def build_zip() -> Path:
    path = OUT / "semana-remota-bases-notion.zip"
    clientes = [[c[0], c[1], c[2], c[3], c[4]] for c in CLIENTES]
    proyectos = [[p[0], p[1], p[2], p[3].isoformat(), p[4], p[5]] for p in PROYECTOS]
    tareas = [
        [t[0], t[1], t[2], (WEEK + timedelta(days=DAY_OFFSET[t[2]])).isoformat(), t[3], fmt_num(t[4]), t[5]]
        for t in TAREAS
    ]
    horas = [
        [h[0], h[1], (WEEK + timedelta(days=DAY_OFFSET[h[2]])).isoformat(), fmt_num(h[3]), "Yes" if h[4] else "No"]
        for h in HORAS
    ]
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.md", LEEME)
        z.writestr("1-Clientes.csv", csv_text(["Nombre", "Tarifa €/h", "Estado", "Contacto", "Notas"], clientes))
        z.writestr(
            "2-Proyectos.csv",
            csv_text(["Proyecto", "Cliente", "Estado", "Entrega", "Presupuesto h", "Tarifa €/h"], proyectos),
        )
        z.writestr(
            "3-Tareas.csv",
            csv_text(["Tarea", "Proyecto", "Día", "Fecha", "Estado", "Estimado h", "Prioridad"], tareas),
        )
        z.writestr("4-Horas.csv", csv_text(["Entrada", "Proyecto", "Fecha", "Horas", "Facturable"], horas))
        z.writestr("Empieza aqui.md", EMPIEZA)
        z.writestr("Como usarla.md", COMO)
        z.writestr("Soporte.md", SOPORTE)
    return path


# ══════════════════════════════════════════════════════════
#  2 · Hoja de cálculo: precio, plataformas y lanzamiento
# ══════════════════════════════════════════════════════════
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
PCT = "0.0%"
F_IN = PatternFill("solid", fgColor="FFF2CC")
F_HEAD = PatternFill("solid", fgColor=INK)
F_SUB = PatternFill("solid", fgColor="E9E5FF")
F_TOT = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
THIN = Side(style="thin", color="D6D3E6")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)


def head(ws, row: int, values: list[str], col: int = 1):
    for i, v in enumerate(values):
        c = ws.cell(row=row, column=col + i, value=v)
        c.fill = F_HEAD
        c.font = WHITE_B
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BOX


def title(ws, text: str, sub: str):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, size=10, color="6C6880")


def widths(ws, ws_widths: dict[str, int]):
    for k, v in ws_widths.items():
        ws.column_dimensions[k].width = v


def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ──────────────────────────────────────
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Precio y lanzamiento de tu producto digital", "45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo ficticio: «Semana Remota»")
    lines = [
        ("Qué hace", "Calcula cuánto te queda de cada venta en 5 plataformas, qué precio usar y cuántas ventas esperar en el lanzamiento (3 escenarios)."),
        ("1 · Supuestos", "Cambia SOLO las celdas amarillas: precios de tus versiones, mezcla de ventas, descuento de lanzamiento, tipo de cambio y comisiones."),
        ("2 · Plataformas", "Comprueba las comisiones en la web de cada plataforma (fecha de comprobación en la pestaña). Las fórmulas recalculan el neto por venta."),
        ("3 · Lanzamiento", "Rellena tu lista de espera y tus visitas previstas por escenario. Elige el escenario activo y la plataforma en Supuestos."),
        ("4 · Dashboard", "Resumen: neto por venta, ventas e ingreso neto del lanzamiento, horas de creación recuperadas y gráficos."),
        ("5 · Calendario", "Plan de 14 días del lanzamiento. Cambia la fecha de apertura en Supuestos y las fechas se mueven solas."),
        ("Impuestos", "Las plataformas que actúan como merchant of record (Gumroad, Polar, Notion Marketplace) calculan y liquidan el IVA de la venta. Tus ingresos siguen tributando en tu IRPF o IS. Cifras ilustrativas: confirma tu caso con tu gestoría."),
        ("Colores", "Amarillo = dato que cambias. Lila = cálculo. Verde = total. No sobrescribas las celdas con fórmula."),
    ]
    for i, (k, v) in enumerate(lines, start=4):
        ins.cell(row=i, column=1, value=k).font = BOLD
        c = ins.cell(row=i, column=2, value=v)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        ins.row_dimensions[i].height = 48
    widths(ins, {"A": 18, "B": 110})

    # ── Supuestos ──────────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos (amarillo = cámbialo)", "Valores del ejemplo «Semana Remota». Comisiones comprobadas el 02/12/2026 en la web oficial de cada plataforma.")
    head(s, 4, ["Concepto", "Valor", "Nota"])
    sup = [
        ("Precio versión Básica", 19, EUR, "Plantilla + guía + ejemplo relleno"),
        ("Precio versión Pro", 39, EUR, "Básica + módulo de facturación + vídeo de 12 min + plantilla de propuesta"),
        ("% de ventas que eligen Pro", 0.35, PCT, "Con dos versiones, entre un 25 % y un 40 % suele ir a la cara (supuesto, mídelo)"),
        ("Descuento de lanzamiento", 0.30, PCT, "Código LANZAMIENTO, 72 h, solo para la lista"),
        ("% de ventas con descuento", 0.55, PCT, "Las ventas del lanzamiento a la lista usan el código"),
        ("% de reembolsos", 0.03, PCT, "Reserva para devoluciones"),
        ("Tipo de cambio (EUR por 1 USD)", 0.86, "0.0000", "Ilustrativo: ponlo al día; las comisiones fijas se publican en USD"),
        ("Cuota mensual de herramientas (€)", 0, EUR, "Notion, Canva y Kit en plan gratuito = 0 €"),
        ("Horas dedicadas a crear el producto", 30, "0", "Para saber cuándo recuperas tu tiempo"),
        ("Tu valor hora (€)", 40, EUR, "Tu tarifa de referencia"),
        ("Fecha de apertura de ventas", LAUNCH, "dd/mm/yyyy", "Mueve todo el calendario"),
        ("Escenario activo", "Base", "@", "Pesimista, Base u Optimista"),
        ("Plataforma elegida", "Gumroad", "@", "Debe coincidir con un nombre de la tabla de plataformas"),
    ]
    for i, (k, v, fmt, note) in enumerate(sup, start=5):
        s.cell(row=i, column=1, value=k).border = BOX
        c = s.cell(row=i, column=2, value=v)
        c.fill = F_IN
        c.number_format = fmt
        c.border = BOX
        s.cell(row=i, column=3, value=note).font = Font(size=9, color="6C6880")
    # B5 Básica · B6 Pro · B7 mix · B8 desc · B9 %desc · B10 reemb · B11 FX · B12 cuota
    # B13 horas · B14 valor hora · B15 fecha · B16 escenario · B17 plataforma
    s["A19"] = "Precio medio por venta (sin descuento)"
    s["B19"] = "=B5*(1-B7)+B6*B7"
    s["A20"] = "Precio medio efectivo (con descuento)"
    s["B20"] = "=B19*(1-B8*B9)"
    for r in (19, 20):
        s.cell(row=r, column=1).font = BOLD
        s.cell(row=r, column=2).number_format = EUR
        s.cell(row=r, column=2).fill = F_SUB
        s.cell(row=r, column=2).border = BOX

    dv_esc = DataValidation(type="list", formula1='"Pesimista,Base,Optimista"', allow_blank=False)
    dv_plat = DataValidation(type="list", formula1="=Plataformas!$A$5:$A$9", allow_blank=False)
    dv_pct = DataValidation(type="decimal", operator="between", formula1="0", formula2="1")
    s.add_data_validation(dv_esc)
    s.add_data_validation(dv_plat)
    s.add_data_validation(dv_pct)
    dv_esc.add("B16")
    dv_plat.add("B17")
    for ref in ("B7", "B8", "B9", "B10"):
        dv_pct.add(ref)
    widths(s, {"A": 38, "B": 16, "C": 80})

    # ── Plataformas ────────────────────────────────────────
    p = wb.create_sheet("Plataformas")
    title(p, "Comparador de plataformas de venta", "Comisiones publicadas (02/12/2026). Procesamiento de pago separado donde la plataforma lo cobra aparte.")
    head(
        p,
        4,
        [
            "Plataforma",
            "% plataforma",
            "Fijo plataforma (USD)",
            "% procesamiento",
            "Fijo procesamiento (EUR)",
            "Cuota mensual (USD)",
            "Gestiona IVA/impuestos",
            "Comisión por venta (€)",
            "Neto por venta (€)",
            "% que te quedas",
            "Neto lanzamiento (€)",
            "Ranking",
            "Fuente / nota",
        ],
    )
    plats = [
        ("Gumroad", 0.10, 0.50, 0.029, "=0.30*Supuestos!$B$11", 0, "Sí (merchant of record mundial)", "gumroad.com/pricing · +2,9 % + 0,30 USD de tarjeta según su ayuda"),
        ("Payhip Free", 0.05, 0, 0.015, 0.25, 0, "IVA UE/UK", "payhip.com/pricing · procesamiento de Stripe/PayPal aparte (estimado, revisa tu tarifa)"),
        ("Payhip Plus", 0.02, 0, 0.015, 0.25, 29, "IVA UE/UK", "payhip.com/pricing · 29 USD/mes"),
        ("Polar Starter", 0.065, 0.50, 0, 0, 0, "Sí (merchant of record)", "polar.sh/resources/pricing · 5 % + 0,50 USD + 1,5 % tarjetas no EE. UU."),
        ("Notion Marketplace", 0.08, 0.40, 0, 0, 0, "Sí (merchant of record)", "notion.com/help/selling-on-marketplace · requiere aprobación (lista de espera)"),
    ]
    for i, row in enumerate(plats, start=5):
        name, pct, fix_usd, ppct, pfix, fee_usd, tax, note = row
        vals = [name, pct, fix_usd, ppct, pfix, fee_usd, tax]
        fmts = ["@", PCT, '#,##0.00 "$"', PCT, EUR, '#,##0 "$"', "@"]
        for j, (v, f) in enumerate(zip(vals, fmts), start=1):
            c = p.cell(row=i, column=j, value=v)
            c.number_format = f
            c.border = BOX
            if j in (2, 3, 4, 5, 6):
                c.fill = F_IN
        # Comisión por venta sobre el precio medio efectivo
        p.cell(row=i, column=8, value=f"=Supuestos!$B$20*(B{i}+D{i})+C{i}*Supuestos!$B$11+E{i}")
        p.cell(row=i, column=9, value=f"=Supuestos!$B$20-H{i}")
        p.cell(row=i, column=10, value=f"=IF(Supuestos!$B$20>0,I{i}/Supuestos!$B$20,0)")
        p.cell(row=i, column=11, value=f"=Lanzamiento!$E$12*I{i}-F{i}*Supuestos!$B$11")
        p.cell(row=i, column=12, value=f"=RANK(K{i},$K$5:$K$9)")
        p.cell(row=i, column=13, value=note).font = Font(size=9, color="6C6880")
        for j, f in ((8, EUR), (9, EUR), (10, PCT), (11, EUR), (12, "0")):
            c = p.cell(row=i, column=j)
            c.number_format = f
            c.fill = F_SUB
            c.border = BOX
    p["A11"] = "Mejor neto en el escenario activo"
    p["A11"].font = BOLD
    p["B11"] = "=INDEX(A5:A9,MATCH(MAX(K5:K9),K5:K9,0))"
    p["B11"].fill = F_TOT
    p["A12"] = "Ventas/mes a partir de las que Payhip Plus sale mejor que Payhip Free"
    p["A12"].font = BOLD
    p["B12"] = "=IF(I7>I6,ROUNDUP(F7*Supuestos!$B$11/(I7-I6),0),\"-\")"
    p["B12"].fill = F_TOT
    p["A13"] = "Diferencia por venta Gumroad vs. la más barata, sin cuotas (€)"
    p["A13"].font = BOLD
    p["B13"] = "=MAX(I5:I9)-I5"
    p["B13"].number_format = EUR
    p["B13"].fill = F_TOT
    p["A15"] = (
        "Lectura: Gumroad es la más cara por venta pero la más rápida de montar, liquida impuestos en todo el mundo "
        "y trae versiones, códigos, afiliados y emails de postventa. Cuando vendas de forma constante, compara aquí."
    )
    p["A15"].alignment = Alignment(wrap_text=True)
    p.merge_cells("A15:M16")
    p.row_dimensions[15].height = 30
    p.conditional_formatting.add("L5:L9", CellIsRule(operator="equal", formula=["1"], fill=F_TOT, font=BOLD))
    widths(p, {"A": 22, "B": 12, "C": 14, "D": 14, "E": 15, "F": 13, "G": 26, "H": 15, "I": 14, "J": 12, "K": 16, "L": 9, "M": 70})
    p.row_dimensions[4].height = 44

    # ── Lanzamiento ────────────────────────────────────────
    L = wb.create_sheet("Lanzamiento")
    title(L, "Lanzamiento: 3 escenarios", "Embudo de la primera semana de ventas. Ejemplo: lista de espera en Kit + 3 publicaciones en LinkedIn.")
    head(L, 4, ["Paso del embudo", "Pesimista", "Base", "Optimista", "Activo", "Cómo se calcula"])
    rows = [
        ("Suscriptores en la lista de espera", 120, 220, 350, "0", "Dato: los que tienes el día de apertura"),
        ("Tasa de apertura del email de apertura", 0.40, 0.50, 0.60, PCT, "Dato: tu histórico o el del sector"),
        ("Clic al producto (sobre abiertos)", 0.20, 0.28, 0.35, PCT, "Dato"),
        ("Conversión de la página (lista)", 0.12, 0.18, 0.25, PCT, "Dato: la lista ya te conoce"),
        ("Visitas desde redes (orgánico)", 300, 600, 1200, "0", "Dato: suma de clics de tus publicaciones"),
        ("Conversión de la página (frío)", 0.01, 0.02, 0.03, PCT, "Dato"),
    ]
    for i, (k, a, b, c, fmt, how) in enumerate(rows, start=5):
        L.cell(row=i, column=1, value=k).border = BOX
        for j, v in enumerate((a, b, c), start=2):
            cell = L.cell(row=i, column=j, value=v)
            cell.number_format = fmt
            cell.fill = F_IN
            cell.border = BOX
        L.cell(row=i, column=5, value=f'=INDEX(B{i}:D{i},MATCH(Supuestos!$B$16,$B$4:$D$4,0))').number_format = fmt
        L.cell(row=i, column=5).fill = F_SUB
        L.cell(row=i, column=6, value=how).font = Font(size=9, color="6C6880")
    calc = [
        (11, "Ventas desde la lista", "=ROUND({c}5*{c}6*{c}7*{c}8,0)", "0", "Lista × apertura × clic × conversión"),
        (12, "Ventas totales", "={c}11+ROUND({c}9*{c}10,0)", "0", "Lista + orgánico"),
        (13, "Ingreso bruto (€)", "={c}12*Supuestos!$B$20", EUR, "Ventas × precio medio efectivo"),
        (14, "Comisiones (€)", "={c}12*INDEX(Plataformas!$H$5:$H$9,MATCH(Supuestos!$B$17,Plataformas!$A$5:$A$9,0))", EUR, "Ventas × comisión de la plataforma elegida"),
        (15, "Reembolsos (€)", "={c}13*Supuestos!$B$10", EUR, "Bruto × % reembolsos"),
        (16, "Cuotas del mes (€)", "=Supuestos!$B$12+INDEX(Plataformas!$F$5:$F$9,MATCH(Supuestos!$B$17,Plataformas!$A$5:$A$9,0))*Supuestos!$B$11", EUR, "Herramientas + cuota de la plataforma"),
        (17, "Ingreso neto (€)", "={c}13-{c}14-{c}15-{c}16", EUR, "Lo que te queda antes de impuestos"),
        (18, "Horas de creación recuperadas", "=IF(Supuestos!$B$14>0,{c}17/Supuestos!$B$14,0)", "0.0", "Neto ÷ tu valor hora"),
        (19, "¿Recuperas las horas invertidas?", '=IF({c}18>=Supuestos!$B$13,"Sí","Todavía no")', "@", "Compara con las horas de creación"),
    ]
    for r, label, f, fmt, how in calc:
        L.cell(row=r, column=1, value=label).font = BOLD
        L.cell(row=r, column=1).border = BOX
        for col in ("B", "C", "D", "E"):
            cell = L[f"{col}{r}"]
            cell.value = f.format(c=col)
            cell.number_format = fmt
            cell.fill = F_TOT if r in (12, 17) else F_SUB
            cell.border = BOX
        L.cell(row=r, column=6, value=how).font = Font(size=9, color="6C6880")
    # La columna «Activo» de los cálculos usa sus propios datos activos (filas 5–10), así que la fórmula vale igual.
    widths(L, {"A": 38, "B": 14, "C": 14, "D": 14, "E": 14, "F": 44})

    # ── Dashboard ──────────────────────────────────────────
    d = wb.create_sheet("Dashboard")
    title(d, "Dashboard del lanzamiento", "Se actualiza con Supuestos, Plataformas y Lanzamiento.")
    kpis = [
        ("Escenario activo", "=Supuestos!B16", "@"),
        ("Plataforma elegida", "=Supuestos!B17", "@"),
        ("Precio medio efectivo", "=Supuestos!B20", EUR),
        ("Neto por venta en la plataforma elegida", "=INDEX(Plataformas!I5:I9,MATCH(Supuestos!B17,Plataformas!A5:A9,0))", EUR),
        ("Ventas previstas", "=Lanzamiento!E12", "0"),
        ("Ingreso bruto", "=Lanzamiento!E13", EUR),
        ("Ingreso neto", "=Lanzamiento!E17", EUR),
        ("Horas recuperadas", "=Lanzamiento!E18", "0.0"),
        ("Plataforma con mejor neto", "=Plataformas!B11", "@"),
    ]
    head(d, 4, ["Indicador", "Valor"])
    for i, (k, f, fmt) in enumerate(kpis, start=5):
        d.cell(row=i, column=1, value=k).border = BOX
        c = d.cell(row=i, column=2, value=f)
        c.number_format = fmt
        c.fill = F_TOT
        c.border = BOX
        c.font = BOLD
    widths(d, {"A": 40, "B": 18})

    ch = BarChart()
    ch.type = "bar"
    ch.title = "Neto del lanzamiento por plataforma (€)"
    ch.y_axis.title = "€"
    ch.add_data(Reference(p, min_col=11, min_row=4, max_row=9), titles_from_data=True)
    ch.set_categories(Reference(p, min_col=1, min_row=5, max_row=9))
    ch.height, ch.width = 7.5, 16
    ch.legend = None
    d.add_chart(ch, "D4")

    ch2 = BarChart()
    ch2.title = "Ingreso neto por escenario (€)"
    ch2.add_data(Reference(L, min_col=2, max_col=4, min_row=17, max_row=17), from_rows=True, titles_from_data=False)
    ch2.set_categories(Reference(L, min_col=2, max_col=4, min_row=4, max_row=4))
    ch2.height, ch2.width = 7.5, 16
    ch2.legend = None
    d.add_chart(ch2, "D20")

    # ── Calendario ─────────────────────────────────────────
    k = wb.create_sheet("Calendario")
    title(k, "Calendario de lanzamiento (14 días)", "Día 0 = apertura de ventas (Supuestos!B15). Cambia «Estado» con el desplegable.")
    head(k, 4, ["Día", "Fecha", "Canal", "Acción", "Recurso del challenge", "Estado"])
    cal = [
        (-7, "Kit", "Abre la lista de espera: landing de Kit + doble opt-in", "emails-y-prompts · Email 0"),
        (-6, "LinkedIn", "Post 1: el problema del lunes sin plan (sin enlace a la venta)", "emails-y-prompts · Post 1"),
        (-5, "Notion", "Termina las 4 bases y las 3 páginas; prueba de duplicado en ventana privada", "semana-remota-bases-notion.zip"),
        (-4, "Canva", "Portada 1280×720, miniatura 600×600 y 5 imágenes de galería", "guia-visual-canva.pdf"),
        (-3, "LinkedIn", "Post 2: cómo planificas tu semana (enseña el tablero)", "emails-y-prompts · Post 2"),
        (-2, "Gumroad", "Producto, versiones Básica/Pro, descripción, contenido y recibo", "ficha-de-producto.docx"),
        (-1, "Gumroad", "Compra de prueba con código del 100 %; borra el código", "Checklist del challenge"),
        (0, "Kit", "Email de apertura a la lista con el código LANZAMIENTO (72 h)", "emails-y-prompts · Email 1"),
        (0, "LinkedIn", "Post 3: ya está a la venta (enlace en el primer comentario)", "emails-y-prompts · Post 3"),
        (2, "Kit", "Recordatorio: el precio de lanzamiento acaba mañana", "emails-y-prompts · Email 2"),
        (3, "Gumroad", "Desactiva el código LANZAMIENTO a las 23:59", "Gumroad → Checkout → Descuentos"),
        (4, "Gumroad", "Email de postventa automático: cómo empezar en 15 min", "emails-y-prompts · Email 3"),
        (5, "Hoja", "Rellena ventas reales en Lanzamiento y compara con el escenario", "precio-y-lanzamiento.xlsx"),
        (7, "Notion Marketplace", "Envía la versión gratuita reducida como imán de clientes", "Truco del challenge"),
    ]
    dv_est = DataValidation(type="list", formula1='"Pendiente,Hecho,Descartado"', allow_blank=False)
    k.add_data_validation(dv_est)
    for i, (off, canal, acc, rec) in enumerate(cal, start=5):
        k.cell(row=i, column=1, value=off)
        c = k.cell(row=i, column=2, value=f"=Supuestos!$B$15+A{i}")
        c.number_format = "ddd dd/mm"
        k.cell(row=i, column=3, value=canal)
        k.cell(row=i, column=4, value=acc).alignment = Alignment(wrap_text=True)
        k.cell(row=i, column=5, value=rec)
        e = k.cell(row=i, column=6, value="Pendiente")
        e.fill = F_IN
        dv_est.add(e)
        for j in range(1, 7):
            k.cell(row=i, column=j).border = BOX
    k.cell(row=20, column=5, value="Hechas").font = BOLD
    k.cell(row=20, column=6, value='=COUNTIF(F5:F18,"Hecho")&" / "&COUNTA(F5:F18)').fill = F_TOT
    widths(k, {"A": 7, "B": 13, "C": 20, "D": 62, "E": 34, "F": 13})

    for ws in wb.worksheets:
        ws.freeze_panes = "A5" if ws.title != "Instrucciones" else None
        ws.sheet_view.showGridLines = ws.title not in ("Instrucciones", "Dashboard")

    path = OUT / "precio-y-lanzamiento.xlsx"
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  3 · Ficha de producto (DOCX)
# ══════════════════════════════════════════════════════════
def shade(cell, hex_color: str):
    tc = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tc.append(shd)


def table(doc, header: list[str], rows: list[list[str]], widths_cm: list[float] | None = None):
    t = doc.add_table(rows=1, cols=len(header))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(header):
        c = t.rows[0].cells[i]
        c.text = ""
        r = c.paragraphs[0].add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        r.font.size = Pt(9.5)
        shade(c, INK)
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(v)
            run.font.size = Pt(9.5)
            if i == 0:
                run.bold = True
                shade(cells[i], "F4F3FB")
    if widths_cm:
        for row in t.rows:
            for i, w in enumerate(widths_cm):
                row.cells[i].width = Cm(w)
    doc.add_paragraph()
    return t


def note(doc, text: str, color: str = "FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    c = t.rows[0].cells[0]
    c.text = ""
    r = c.paragraphs[0].add_run(text)
    r.font.size = Pt(9.5)
    shade(c, color)
    doc.add_paragraph()


DESCRIPCION_VENTA = """Planifica tu semana de freelance en 15 minutos y sabe cada viernes qué vas a facturar.

Semana Remota es un sistema de Notion para quien trabaja en remoto con varios clientes. Cada lunes ves qué toca, cada día apuntas tus horas en dos clics y cada viernes tienes el importe por cliente calculado.

Para quién es
• Freelance de diseño, desarrollo, marketing o contenido con 2 a 8 clientes a la vez.
• Quien factura por horas o por proyecto y quiere saber si un encargo se está comiendo el presupuesto.

Qué incluye (versión Básica)
• 4 bases relacionadas: Clientes, Proyectos, Tareas y Registro de horas.
• Tablero «Esta semana», calendario y gráfico de horas por proyecto.
• Semáforo de presupuesto: avisa al 80 % de las horas.
• Tarea «Planificar la semana» que se crea sola cada lunes.
• Guía «Cómo usarla» y una semana de ejemplo rellena.

Versión Pro (además)
• Módulo de facturación: importe por cliente y mes, listo para pasar a tu programa de facturas.
• Vídeo de 12 minutos con la puesta en marcha.
• Plantilla de propuesta de proyecto enlazada a Proyectos.

Cómo lo recibes
Al pagar te llega un email con un botón. Abres la plantilla y pulsas «Duplicar»: se copia en tu Notion al momento. Funciona con el plan gratuito de Notion.

Preguntas frecuentes
¿Necesito pagar Notion? No. Funciona en el plan gratuito.
¿Sirve si trabajo por proyecto y no por horas? Sí: usa el presupuesto en horas como referencia interna.
¿Puedo usarla en el móvil? Sí, en la app de Notion; el registro de horas está pensado para hacerse en 10 segundos.
¿Hay actualizaciones? Sí. Te llegan por email y son gratuitas para siempre.
¿Factura con IVA? Sí: recibes la factura de la plataforma con el impuesto de tu país.
¿Y si no me sirve? Lee la política de reembolso de abajo.

[Ejemplo ficticio del 45 MIN CHALLENGE de ActiveXRemote: adapta cada línea a tu producto.]"""


def build_docx() -> Path:
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for sec in doc.sections:
        sec.left_margin = sec.right_margin = Cm(2)
        sec.top_margin = sec.bottom_margin = Cm(1.8)

    h = doc.add_heading("Ficha de producto digital", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    r = p.add_run("45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo ficticio: «Semana Remota», de Alex Ferrer")
    r.italic = True
    r.font.color.rgb = RGBColor(0x6C, 0x68, 0x80)
    doc.add_paragraph(
        "Rellena la columna «Tu producto» de cada tabla. La columna «Ejemplo» es el caso del vídeo: úsala como "
        "listón de concreción, no como texto para copiar. Cuando termines, la sección 5 es tu página de venta."
    )

    doc.add_heading("1 · La promesa", 1)
    table(
        doc,
        ["Campo", "Pregunta que responde", "Ejemplo", "Tu producto"],
        [
            ["Para quién", "¿Quién exactamente? Profesión + situación", "Freelance en remoto con 2–8 clientes a la vez", ""],
            ["Dolor del lunes", "¿Qué le pasa hoy, con sus palabras?", "«Cada lunes no sé por dónde empezar ni cuántas horas llevo con cada cliente»", ""],
            ["Resultado", "¿Qué consigue y en cuánto tiempo?", "Semana planificada en 15 min y facturación del viernes calculada", ""],
            ["Formato", "¿Qué recibe y dónde lo usa?", "Plantilla de Notion duplicable, funciona en el plan gratuito", ""],
            ["Prueba", "¿Por qué creerte? (real y pequeño)", "La uso yo desde hace 2 años con mis clientes", ""],
            ["Precio", "¿Cuánto y qué versiones?", "Básica 19 € · Pro 39 € · −30 % 72 h para la lista", ""],
        ],
        [3, 4.2, 5.2, 4.6],
    )
    note(
        doc,
        "Frase de promesa (fórmula): [Nombre]: [resultado] en [tiempo], para [quién], con [formato].\n"
        "Ejemplo: «Semana Remota: planifica tu semana de freelance en 15 minutos y sabe cada viernes qué vas a facturar, con una plantilla de Notion.»",
    )

    doc.add_heading("2 · Cliente ideal y momento de compra", 1)
    table(
        doc,
        ["Señal", "Ejemplo", "Tu producto"],
        [
            ["Dónde está", "LinkedIn (freelance de diseño y marketing), comunidades de Notion en español", ""],
            ["Qué ha probado ya", "Hojas de cálculo sueltas, Toggl gratuito, agenda en papel", ""],
            ["Disparador de compra", "Un mes en el que se le pasa facturar horas o un proyecto se come el presupuesto", ""],
            ["Objeción principal", "«No tengo tiempo de montarme un sistema»", ""],
            ["Respuesta a la objeción", "Viene montado con una semana de ejemplo; 15 minutos y lo tienes", ""],
        ],
        [4, 7.5, 5.5],
    )

    doc.add_heading("3 · Estructura del producto (5 secciones)", 1)
    table(
        doc,
        ["Sección", "Responde a", "Qué lleva en el ejemplo"],
        [
            ["1. Empieza aquí", "¿Por dónde empiezo?", "Bienvenida y 3 pasos: duplica, borra el ejemplo, planifica el lunes"],
            ["2. Cómo usarla", "¿Cómo se usa cada semana?", "Rutina del lunes (15 min), de cada día (2 min) y del viernes (10 min)"],
            ["3. La herramienta", "¿Dónde trabajo?", "4 bases relacionadas, fórmulas de importe y semáforo, 4 vistas"],
            ["4. Ejemplo relleno", "¿Cómo queda llena?", "Semana del 7 al 11 de diciembre con 3 clientes y 10 tareas"],
            ["5. Soporte y novedades", "¿Y si tengo dudas?", "Email de soporte, cómo llegan las actualizaciones, reembolsos"],
        ],
        [4, 4.5, 8.5],
    )
    note(doc, "Regla de oro: escribe cada sección para alguien que no te puede preguntar nada. Si una persona necesita escribirte para empezar, falta una línea en «Empieza aquí».", "E7F6F3")

    doc.add_heading("4 · Escalera de versiones", 1)
    table(
        doc,
        ["Versión", "Qué incluye", "Precio ejemplo", "Para qué sirve"],
        [
            ["Gratis (imán)", "Solo el tablero semanal, sin horas ni facturación", "0 €", "Captar emails y probar en Notion Marketplace"],
            ["Básica", "Las 4 bases, vistas, guía y ejemplo", "19 €", "La compra fácil"],
            ["Pro", "Básica + facturación + vídeo + propuesta", "39 €", "Ancla de precio y más margen por venta"],
        ],
        [3, 6.5, 3, 4.5],
    )

    doc.add_heading("5 · Descripción de venta (lista para pegar en Gumroad)", 1)
    for para in DESCRIPCION_VENTA.split("\n"):
        q = doc.add_paragraph(para)
        q.paragraph_format.space_after = Pt(2)
        if para in ("Para quién es", "Qué incluye (versión Básica)", "Versión Pro (además)", "Cómo lo recibes", "Preguntas frecuentes"):
            q.runs[0].bold = True
    doc.add_paragraph()

    doc.add_heading("6 · Campos de Gumroad, uno a uno", 1)
    table(
        doc,
        ["Campo", "Valor en el ejemplo", "Truco"],
        [
            ["Name", "Semana Remota · Sistema de Notion para freelance", "Nombre + qué es: se lee en el email de compra"],
            ["URL", "tu-tienda.gumroad.com/l/semana-remota", "Cámbiala antes de publicar: después rompes enlaces"],
            ["Price", "19 € (Versión Básica)", "Moneda EUR si tu público es europeo"],
            ["Versions", "Básica 19 € · Pro 39 €", "Gumroad muestra las dos en la página: la Pro hace de ancla"],
            ["Cover", "Portada 1280 × 720 + 4 imágenes de galería", "La primera imagen es la que se ve al compartir el enlace"],
            ["Thumbnail", "Cuadrada, 600 × 600 o más", "Sale en Discover, tu perfil y la biblioteca del comprador"],
            ["Summary", "«Planifica tu semana en 15 min»", "Sale junto al botón de compra"],
            ["Additional details", "Formato: Notion · Plan: gratuito · Entrega: inmediata", "Responde a «¿qué necesito?» sin leer la descripción"],
            ["Content", "Texto corto + botón con el enlace de duplicado de Notion", "Nada de PDF con un enlace: el botón directo convierte mejor"],
            ["Receipt", "Mensaje personalizado: «Empieza por la página Empieza aquí»", "Reduce los emails de soporte"],
        ],
        [3, 6.5, 7.5],
    )

    doc.add_heading("7 · Política de reembolso y desistimiento (texto orientativo)", 1)
    doc.add_paragraph(
        "Ejemplo: «Al tratarse de contenido digital que se entrega al momento, al completar la compra aceptas expresamente "
        "el inicio inmediato de la entrega y reconoces que pierdes el derecho de desistimiento. Aun así, si en los 14 días "
        "siguientes la plantilla no te sirve, escríbeme a soporte@semanaremota.example y te devuelvo el importe.»"
    )
    note(
        doc,
        "Aviso: texto orientativo, no es asesoramiento jurídico. En la UE, la excepción al derecho de desistimiento en contenido "
        "digital exige el consentimiento expreso de la persona compradora y su reconocimiento de que lo pierde (en España, "
        "art. 103.m del Real Decreto Legislativo 1/2007). Revisa el texto con un profesional antes de publicarlo. Si vendes en "
        "Notion Marketplace, aplica su ventana de reembolso de 14 días.",
        "FDECEA",
    )

    doc.add_heading("8 · Control de calidad antes de publicar", 1)
    table(
        doc,
        ["Prueba", "Cómo se comprueba", "OK"],
        [
            ["Duplicado", "Enlace en ventana privada → aparece «Duplicar» y la copia trae las 4 bases", "☐"],
            ["Relaciones", "En la copia, Proyectos muestra «Horas usadas» y el semáforo sin errores", "☐"],
            ["Ejemplo", "La semana de ejemplo se ve rellena en el tablero", "☐"],
            ["Sin datos tuyos", "Ningún email, cliente o enlace privado real en la plantilla", "☐"],
            ["Compra de prueba", "Código del 100 % → llega el email → el botón abre la plantilla", "☐"],
            ["Móvil", "La página de venta se lee y el botón de compra se ve sin buscar", "☐"],
            ["Cobros", "Ajustes → Payouts con datos bancarios y fiscales completos", "☐"],
        ],
        [3, 12, 2],
    )

    path = OUT / "ficha-de-producto.docx"
    doc.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  4 · Guía visual para Canva (PDF)
# ══════════════════════════════════════════════════════════
def build_pdf() -> Path:
    path = OUT / "guia-visual-canva.pdf"
    W, H = landscape(A4)
    c = canvas.Canvas(str(path), pagesize=(W, H))
    c.setTitle("Guía visual para Canva · Semana Remota")
    ink, teal, amber, violet = HexColor("#" + INK), HexColor("#" + TEAL), HexColor("#" + AMBER), HexColor("#" + VIOLET)
    grey = HexColor("#6C6880")
    soft = HexColor("#F4F3FB")

    def header(t: str, n: int):
        c.setFillColor(ink)
        c.rect(0, H - 54, W, 54, fill=1, stroke=0)
        c.setFillColor(HexColor("#FFFFFF"))
        c.setFont("Helvetica-Bold", 18)
        c.drawString(36, H - 35, t)
        c.setFont("Helvetica", 9)
        c.drawRightString(W - 36, H - 35, f"45 MIN CHALLENGE · ActiveXRemote · Ejemplo ficticio · {n}/4")

    def para(x: float, y: float, text: str, size: float = 10, color=ink, font: str = "Helvetica", lead: float | None = None, width: float = 330):
        c.setFillColor(color)
        c.setFont(font, size)
        lead = lead or size * 1.35
        words = text.split(" ")
        line = ""
        for w in words:
            test = (line + " " + w).strip()
            if c.stringWidth(test, font, size) > width:
                c.drawString(x, y, line)
                y -= lead
                line = w
            else:
                line = test
        if line:
            c.drawString(x, y, line)
            y -= lead
        return y

    # ── Página 1 · Medidas ─────────────────────────────────
    header("1 · Medidas y archivos que necesitas", 1)
    rows = [
        ("Pieza", "Medida", "Dónde se usa", "Formato"),
        ("Portada de Gumroad", "1280 × 720 px (16:9)", "Cabecera de la página de venta y vista previa al compartir", "PNG"),
        ("Galería (4 imágenes)", "1280 × 720 px", "Carrusel bajo la portada en Gumroad", "PNG"),
        ("Miniatura", "600 × 600 px o más (cuadrada)", "Discover, perfil y biblioteca del comprador", "PNG"),
        ("Icono de la plantilla", "280 × 280 px", "Icono de página en Notion (opcional)", "PNG"),
        ("Imagen para LinkedIn", "1200 × 1200 px", "Post de lanzamiento (carrusel o imagen)", "PNG/PDF"),
        ("Capturas de Notion", "1440 px de ancho, zoom 100 %", "Materia prima de todas las piezas", "PNG"),
    ]
    y = H - 100
    colx = [36, 200, 400, 730]
    for i, r in enumerate(rows):
        if i == 0:
            c.setFillColor(soft)
            c.rect(30, y - 8, W - 60, 24, fill=1, stroke=0)
        c.setFont("Helvetica-Bold" if i == 0 else "Helvetica", 10)
        c.setFillColor(ink)
        for x, v in zip(colx, r):
            c.drawString(x, y, v)
        y -= 30
    y -= 10
    c.setFont("Helvetica-Bold", 12)
    c.drawString(36, y, "Cómo hacerlo en Canva (plan gratuito)")
    y -= 20
    steps = [
        "1. Inicio → Crear un diseño → Tamaño personalizado → 1280 × 720 px → Crear nuevo diseño.",
        "2. Barra lateral → Subidos → sube tus capturas de Notion (zoom 100 %, modo claro, sin datos personales).",
        "3. Aplicaciones → busca «Mockups» → elige un portátil → arrastra la captura dentro de la pantalla.",
        "4. Añade 4 páginas más (icono + bajo el lienzo) para la galería: así comparten estilo y colores.",
        "5. Miniatura: diseño nuevo 600 × 600 px; copia el título y el mockup y recoloca (Redimensionar es de pago).",
        "6. Compartir → Descargar → PNG → «Todas las páginas». Revisa el nombre de cada archivo antes de subir.",
    ]
    for s_ in steps:
        y = para(40, y, s_, 10.5, width=W - 90)
    para(40, y - 6, "Las medidas de Gumroad (1280 × 720 de portada, miniatura cuadrada) son las que indica su centro de ayuda a 02/12/2026; compruébalas en el editor del producto.", 8.5, grey, width=W - 90)
    c.showPage()

    # ── Página 2 · Bocetos de la galería ───────────────────
    header("2 · La galería: 5 imágenes, un mensaje cada una", 2)
    frames = [
        ("01 · Portada", "Semana Remota", "Planifica tu semana de freelance en 15 minutos", "Mockup de portátil con el tablero semanal, a la derecha"),
        ("02 · La semana", "Tu semana, de un vistazo", "Tablero por días con 10 tareas reales", "Captura del tablero a pantalla completa, con 1 flecha"),
        ("03 · Las horas", "Sabe qué facturas el viernes", "Gráfico de horas y columna Facturado", "Captura del gráfico + recorte de la columna Importe"),
        ("04 · El semáforo", "Avisa antes de pasarte", "Proyecto al 86 %: «Atención»", "Recorte de la tabla Proyectos con la barra de % consumido"),
        ("05 · Empieza", "Lista en 3 pasos", "Duplica · Borra el ejemplo · Planifica el lunes", "Tres tarjetas numeradas, sin captura"),
    ]
    fw, fh = 240, 135
    for i, (tag, t1, t2, how) in enumerate(frames):
        col, row = i % 3, i // 3
        x = 36 + col * (fw + 34)
        yy = H - 90 - fh - row * (fh + 110)
        c.setFillColor(teal)
        c.roundRect(x, yy, fw, fh, 8, fill=1, stroke=0)
        c.setFillColor(amber)
        c.setFont("Helvetica-Bold", 7)
        c.drawString(x + 12, yy + fh - 18, tag.upper())
        c.setFillColor(HexColor("#FFFFFF"))
        c.setFont("Helvetica-Bold", 13)
        c.drawString(x + 12, yy + fh - 38, t1)
        para(x + 12, yy + fh - 52, t2, 8, HexColor("#FFF7E6"), width=fw - 24 if i else 100, lead=10)
        # zona de captura
        c.setFillColor(HexColor("#FFFFFF"))
        c.setFillAlpha(0.18)
        if i == 0:
            c.roundRect(x + 122, yy + 12, 106, 64, 5, fill=1, stroke=0)
        else:
            c.roundRect(x + 12, yy + 12, fw - 24, 54, 5, fill=1, stroke=0)
        c.setFillAlpha(1)
        para(x, yy - 16, "Composición: " + how, 8.5, grey, width=fw)
    para(36, 70, "Reglas: un titular de 3–6 palabras por imagen, el mismo color de fondo en todas, capturas al 100 % y nunca más de una flecha. La portada vende; la galería demuestra.", 10, ink, width=W - 72)
    c.showPage()

    # ── Página 3 · Paleta y tipografía ─────────────────────
    header("3 · Paleta, tipografía y textos", 3)
    pal = [("Fondo", "#0F5C55"), ("Acento", "#FFB547"), ("Texto claro", "#FFF7E6"), ("Texto oscuro", "#161326"), ("Estado OK", "#DBEDDB")]
    for i, (n, hx) in enumerate(pal):
        x = 36 + i * 150
        c.setFillColor(HexColor(hx))
        c.roundRect(x, H - 200, 130, 90, 8, fill=1, stroke=1 if hx == "#FFF7E6" else 0)
        c.setFillColor(ink)
        c.setFont("Helvetica-Bold", 10)
        c.drawString(x, H - 218, n)
        c.setFont("Helvetica", 9)
        c.drawString(x, H - 232, hx)
    y = H - 270
    c.setFont("Helvetica-Bold", 12)
    c.setFillColor(ink)
    c.drawString(36, y, "Tipografía en Canva")
    y = para(36, y - 20, "Titulares: Inter o Montserrat en negrita, 64–80 px en 1280 × 720. Texto: la misma familia en normal, 28–32 px. Máximo dos tamaños por imagen.", 10.5, width=W - 90)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(36, y - 10, "Textos de la portada (ejemplo)")
    y -= 30
    for s_ in ["Antetítulo: PLANTILLA DE NOTION", "Titular: Semana Remota", "Subtítulo: Planifica tu semana de freelance en 15 minutos", "Etiqueta: Funciona con Notion gratis"]:
        y = para(40, y, "• " + s_, 10.5, width=W - 90)
    c.showPage()

    # ── Página 4 · Checklist de exportación ────────────────
    header("4 · Checklist antes de subir a Gumroad", 4)
    checks = [
        "La portada se entiende en 2 segundos a tamaño miniatura (prueba: aleja el zoom al 25 %).",
        "Todas las capturas son del ejemplo ficticio: ningún cliente, email o importe real.",
        "Mismo fondo y misma tipografía en las 5 imágenes.",
        "Archivos nombrados en orden: 01-portada.png … 05-empieza.png (Gumroad respeta el orden en que subes).",
        "Miniatura cuadrada aparte; el título sigue legible a 150 px.",
        "PNG exportado a tamaño real (1×). Si pesa más de 2 MB, exporta en JPG calidad 85.",
        "Texto alternativo: describe cada imagen en una frase en tu descripción (accesibilidad).",
    ]
    y = H - 100
    for s_ in checks:
        c.setStrokeColor(violet)
        c.rect(40, y - 3, 12, 12, fill=0, stroke=1)
        y = para(62, y, s_, 11, width=W - 110) - 8
    y -= 16
    c.setFillColor(ink)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(36, y, "Errores típicos y su arreglo")
    y -= 22
    fixes = [
        ("Portada con 5 mensajes", "Un titular, un subtítulo, una captura. Lo demás va a la galería."),
        ("Captura borrosa", "Exporta la captura al 100 % de zoom y no la escales por encima de su tamaño en Canva."),
        ("Texto pequeño en la miniatura", "Diseña la miniatura aparte: título en 2 líneas y nada más."),
        ("Mockup con datos reales", "Haz las capturas en la copia de ejemplo, nunca en tu espacio de trabajo."),
    ]
    for a, b in fixes:
        c.setFont("Helvetica-Bold", 10.5)
        c.setFillColor(HexColor("#B3261E"))
        c.drawString(40, y, a)
        y = para(260, y, b, 10.5, width=W - 300) - 6
    c.showPage()
    c.save()
    return path


# ══════════════════════════════════════════════════════════
#  5 · Emails y prompts (Markdown)
# ══════════════════════════════════════════════════════════
EMAILS = """# Emails y prompts de lanzamiento · Semana Remota (EJEMPLO)

45 MIN CHALLENGE · ActiveXRemote. Caso ficticio: sustituye nombre, cifras y
enlaces por los tuyos. Cumple el RGPD: solo escribe a quien se ha apuntado con
doble opt-in, identifica quién envía y pon el enlace de baja (Kit lo añade
solo). Nada de listas compradas ni de contactos sacados de LinkedIn.

---

## Prompt de sistema · Redactor de páginas de venta (pégalo en Claude, ChatGPT o Gemini)

```
Eres redactor senior de páginas de venta de productos digitales pequeños
(plantillas de Notion, hojas de cálculo, guías de 10–40 €) para profesionales
de habla hispana. Escribes en español de España, en segunda persona, con
frases cortas y sin exageraciones.

Reglas:
1. La primera línea es el resultado concreto + tiempo o esfuerzo.
2. Nunca inventes testimonios, cifras de ventas ni logotipos. Si falta una
   prueba, deja [PRUEBA REAL AQUÍ].
3. Estructura fija: Promesa · Para quién es (2 viñetas) · Qué incluye
   (5–7 viñetas, cada una con su beneficio) · Versión Pro (si la hay) ·
   Cómo lo recibes · 6 preguntas frecuentes · Política de reembolso.
4. Cada viñeta de «Qué incluye» empieza por un sustantivo concreto (base,
   vista, plantilla, vídeo), no por un adjetivo.
5. Nada de «revolucionario», «definitivo», «secreto», ni signos de exclamación.
6. Al final, dame 3 alternativas de primera línea y explica en una frase cuál
   elegirías y por qué.
```

### Mensaje de usuario (rellena y pega)

```
Producto: [nombre]
Promesa: [frase de la ficha de producto]
Para quién: [quién + situación]
Qué incluye: [lista]
Versiones y precio: [Básica X € · Pro Y €]
Cómo se entrega: [enlace de duplicado de Notion por email]
Objeción principal: [la de la ficha]
Política de reembolso: [la tuya]
```

---

## Prompt · Revisor de la plantilla antes de publicar

```
Te pego la estructura de mi plantilla de Notion (páginas, bases, propiedades y
fórmulas). Actúa como una persona que la compra y no me puede preguntar nada.
Dime: (1) en qué paso se quedaría bloqueada, (2) qué propiedad o fórmula no
entendería, (3) qué falta en «Empieza aquí». Respuesta en tabla de 3 columnas:
Problema · Dónde · Arreglo en una frase.
```

---

## Email 0 · Confirmación de la lista de espera (incentivo de doble opt-in en Kit)

**Asunto:** Confirma y te aviso el día de apertura

Hola, {{ subscriber.first_name | default: "" }}:

Pulsa el botón para confirmar que quieres recibir el aviso de apertura de
Semana Remota, el sistema de Notion para planificar tu semana de freelance.

[Confirmo]

Quienes estén en la lista tendrán el precio de lanzamiento (−30 %) durante
72 horas. Si no lo pediste tú, ignora este email y no te volveremos a escribir.

Alex

---

## Email 1 · Apertura (día 0)

**Asunto:** Ya está: tu semana planificada en 15 minutos
**Previsualización:** −30 % hasta el jueves a las 23:59 con el código LANZAMIENTO

Hola:

Hoy abro Semana Remota.

Es la plantilla de Notion que uso para saber, cada lunes, qué toca con cada
cliente y, cada viernes, cuánto voy a facturar.

Qué te llevas:
- 4 bases relacionadas: clientes, proyectos, tareas y horas.
- Semáforo que avisa cuando un proyecto llega al 80 % de las horas.
- La tarea «Planificar la semana» se crea sola cada lunes.
- Funciona con Notion gratis.

Básica 19 € · Pro 39 € (con facturación y vídeo de puesta en marcha).
Con el código LANZAMIENTO tienes un 30 % hasta el jueves a las 23:59.

[Ver Semana Remota]

Alex

---

## Email 2 · Recordatorio (día 2)

**Asunto:** Mañana acaba el precio de lanzamiento

Hola:

Un aviso corto: el código LANZAMIENTO (−30 %) caduca mañana a las 23:59.

La pregunta que más me habéis hecho: «¿sirve si cobro por proyecto?». Sí: pones
el presupuesto en horas como referencia y el semáforo te dice si el proyecto te
está saliendo rentable.

[Ver Semana Remota]

Alex

---

## Email 3 · Postventa automático (Gumroad → Workflows, 1 día después de la compra)

**Asunto:** Tus primeros 15 minutos con Semana Remota

Hola:

Gracias por tu compra. Tres pasos para que no se quede en una pestaña abierta:

1. Abre «Empieza aquí» y duplica la plantilla si aún no lo has hecho.
2. Borra la semana de ejemplo (selecciona filas → Suprimir).
3. Crea tus clientes con su tarifa y planifica el próximo lunes.

Si algo no funciona, responde a este email. Lo leo yo.

Alex

---

## Post 1 · LinkedIn (día −6, sin enlace)

Cada lunes perdía 40 minutos decidiendo por dónde empezar.
Y cada fin de mes descubría horas sin facturar.

Lo arreglé con un sistema de 4 bases en Notion: clientes, proyectos, tareas y horas.
El lunes, 15 minutos. El viernes, el importe por cliente calculado.

¿Cómo planificas tú la semana cuando tienes varios clientes?

## Post 2 · LinkedIn (día −3, con captura del tablero)

Así es mi tablero de esta semana (datos de ejemplo).

- Cada tarea tiene día, estimación y proyecto.
- Cada hora apuntada suma al proyecto.
- Si un proyecto llega al 80 % del presupuesto, se pone en «Atención».

Lo estoy convirtiendo en plantilla. Si quieres el aviso (y el precio de
lanzamiento), el enlace a la lista está en el primer comentario.

## Post 3 · LinkedIn (día 0)

Semana Remota ya está a la venta.

La plantilla de Notion con la que planifico la semana en 15 minutos y sé cada
viernes qué voy a facturar. Funciona con Notion gratis.

Enlace en el primer comentario. Si estabas en la lista, revisa tu correo: tienes
un código de lanzamiento.
"""


def build_md() -> Path:
    path = OUT / "emails-y-prompts-lanzamiento.md"
    path.write_text(EMAILS, encoding="utf-8")
    return path


if __name__ == "__main__":
    for f in (build_zip(), build_xlsx(), build_docx(), build_pdf(), build_md()):
        print(f"{f.relative_to(ROOT)}  {f.stat().st_size:,} bytes")
