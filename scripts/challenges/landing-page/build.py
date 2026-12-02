#!/usr/bin/env python3
"""
Descargables del 45 MIN CHALLENGE «Construye tu landing page» (versión PRO).

Escribe en private/challenges/landing-page/:
  - plantilla-landing-orbita.zip      web lista para Netlify Drop (index, gracias, css, js)
  - framework-copy-landing.docx       framework de copy de 7 bloques con el caso Órbita
  - prompts-copy-landing.md           instrucciones de proyecto + 5 prompts para Claude
  - plan-medicion-y-embudo.xlsx       plan de eventos GTM/GA4/Meta, embudo, escenarios, UTM, QA
  - checklist-lanzamiento-landing.pdf 36 comprobaciones antes de meter tráfico

Uso:  python3 scripts/challenges/landing-page/build.py
El caso «Órbita» es ficticio; las cifras son ilustrativas.
"""
from __future__ import annotations

import shutil
import zipfile
from pathlib import Path

from docx import Document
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
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Flowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


class Box(Flowable):
    """Casilla vacía para marcar a mano."""

    def wrap(self, *_):
        return 3.6 * mm, 3.6 * mm

    def draw(self):
        self.canv.setStrokeColor(colors.HexColor("#5B3DF0"))
        self.canv.setLineWidth(0.8)
        self.canv.rect(0, 0, 3.6 * mm, 3.6 * mm)


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = ROOT / "private" / "challenges" / "landing-page"
OUT.mkdir(parents=True, exist_ok=True)

VIOLET = "5B3DF0"
INK = "161326"
INPUT_FILL = PatternFill("solid", fgColor="FFF4CC")  # celdas de entrada
HEAD_FILL = PatternFill("solid", fgColor=VIOLET)
SOFT_FILL = PatternFill("solid", fgColor="F1EEFE")
TOTAL_FILL = PatternFill("solid", fgColor="E7F6F3")
THIN = Side(style="thin", color="D9D5EA")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
PCT = "0.0%"
INT = "#,##0"


# ══════════════════════════════════════════════════════════
#  1 · Plantilla web (.zip)
# ══════════════════════════════════════════════════════════
README = """PLANTILLA DE LANDING · 45 MIN CHALLENGE · ActiveXRemote
Caso de ejemplo: «Órbita» (empresa ficticia). Cambia los textos por los tuyos.

Archivos
  index.html   la landing de 7 bloques, con formulario, UTM y Consent Mode v2
  gracias.html página de gracias: aquí se mide el lead y se reserva en Cal.com
  styles.css   estilos; cambia los tokens de :root (color de marca, fuente)
  script.js    banner de cookies, UTM a campos ocultos y eventos al dataLayer

Publicar en 2 minutos (gratis)
  1. Descomprime el .zip.
  2. Abre https://app.netlify.com/drop y arrastra la carpeta.
  3. Netlify te da una URL. En Site configuration > Forms activa la detección
     de formularios y vuelve a desplegar: los envíos aparecen en Forms.
  4. Busca «CAMBIA:» en los archivos para ver todo lo que tienes que tocar.

Medición
  Sustituye GTM-XXXXXXX por tu contenedor. En GTM crea las etiquetas de la
  pestaña «Plan de eventos» de plan-medicion-y-embudo.xlsx.

Aviso: los textos legales (privacidad, cookies) son orientativos. Revísalos
con un profesional antes de publicar.
"""


def build_zip() -> Path:
    web = HERE / "web"
    dest = OUT / "plantilla-landing-orbita.zip"
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
        for name in ["index.html", "gracias.html", "styles.css", "script.js"]:
            z.write(web / name, f"landing-orbita/{name}")
        z.writestr("landing-orbita/LEEME.txt", README)
    return dest


# ══════════════════════════════════════════════════════════
#  2 · Prompts (.md)
# ══════════════════════════════════════════════════════════
def build_md() -> Path:
    dest = OUT / "prompts-copy-landing.md"
    shutil.copyfile(HERE / "prompts-copy-landing.md", dest)
    return dest


# ══════════════════════════════════════════════════════════
#  3 · Hoja de cálculo: plan de medición y embudo (.xlsx)
# ══════════════════════════════════════════════════════════
def head(ws, row, values, widths=None):
    for i, v in enumerate(values, start=1):
        c = ws.cell(row=row, column=i, value=v)
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = HEAD_FILL
        c.alignment = Alignment(vertical="center", wrap_text=True)
        c.border = BOX
    if widths:
        for i, w in enumerate(widths, start=1):
            ws.column_dimensions[get_column_letter(i)].width = w


def title(ws, text, sub=None):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=INK)
    if sub:
        ws["A2"] = sub
        ws["A2"].font = Font(italic=True, size=10, color="6C6880")


QA_CHECKS = [
    ("Mensaje", "Se entiende qué es, para quién y qué hacer en 5 segundos", "Enseña el hero 5 s a alguien y pídele que lo repita"),
    ("Mensaje", "Titular sobre el resultado del cliente, < 10 palabras", "Cuenta las palabras; ¿habla de él o de ti?"),
    ("Mensaje", "Una sola acción; todos los botones van al formulario", "Haz clic en cada botón"),
    ("Mensaje", "Toda la prueba es real y verificable", "Ni testimonios ni cifras sin fuente"),
    ("Mensaje", "Las FAQ responden las objeciones del mapa de mensaje", "Compara con el Prompt 1"),
    ("Formulario", "Máximo 3 campos + casilla de privacidad", "Cuenta los campos"),
    ("Formulario", "El botón dice el beneficio, no «Enviar»", "Lee el botón"),
    ("Formulario", "El envío llega al correo (o al webhook)", "Envía una prueba con tu email"),
    ("Formulario", "Tras enviar, redirige a /gracias", "Envía y mira la URL"),
    ("Formulario", "/gracias está en noindex", "Framer: página → SEO → Ocultar de buscadores"),
    ("Reservas", "Calendario de Cal.com incrustado en /gracias", "Abre /gracias en móvil"),
    ("Reservas", "Tras reservar, redirige a /reserva-confirmada", "Haz una reserva de prueba y cancélala"),
    ("Reservas", "Recordatorios 24 h y 1 h activados", "Cal.com → Workflows"),
    ("Medición", "GTM instalado en head y body en todas las páginas", "Tag Assistant: contenedor encontrado"),
    ("Medición", "GA4: page_view en Tiempo real", "GA4 → Informes → Tiempo real"),
    ("Medición", "GA4: generate_lead en DebugView", "GA4 → Administrar → DebugView"),
    ("Medición", "generate_lead marcado como evento clave", "GA4 → Administrar → Eventos clave"),
    ("Medición", "Meta: PageView y Lead en Probar eventos", "Administrador de eventos → Probar eventos"),
    ("Medición", "Ninguna etiqueta se dispara dos veces", "Tag Assistant: cuenta los disparos"),
    ("Medición", "UTM llegan a GA4 (Adquisición de tráfico)", "Abre una URL de la pestaña UTM"),
    ("RGPD", "Banner de cookies con Aceptar y Rechazar al mismo nivel", "Mira el banner en móvil"),
    ("RGPD", "Consent Mode v2: todo denegado por defecto", "Tag Assistant → pestaña Consent"),
    ("RGPD", "Sin consentimiento no se carga el píxel de Meta", "Rechaza y mira la red (fbevents.js)"),
    ("RGPD", "Política de privacidad y cookies enlazadas y revisadas", "Revisión con un profesional"),
    ("RGPD", "Casilla de privacidad no premarcada", "Mira el formulario"),
    ("Rendimiento", "PageSpeed móvil: LCP < 2,5 s", "pagespeed.web.dev"),
    ("Rendimiento", "CLS < 0,1 e INP < 200 ms", "pagespeed.web.dev"),
    ("Rendimiento", "Imágenes en WebP/AVIF y < 200 KB", "Framer optimiza; revisa las subidas"),
    ("Móvil", "El botón se ve sin hacer scroll en un móvil de 390 px", "DevTools o tu teléfono"),
    ("Móvil", "Texto ≥ 16 px y botones ≥ 44 px de alto", "Inspecciona en móvil"),
    ("Accesibilidad", "Contraste AA en texto y botones", "Comprobador de contraste del navegador"),
    ("Accesibilidad", "Se navega con teclado y el foco se ve", "Tabulador de arriba abajo"),
    ("SEO", "Título ≤ 60 y descripción ≤ 155 caracteres", "Framer → Site Settings → SEO"),
    ("SEO", "Imagen para redes (Open Graph) 1200 × 630", "Pega la URL en un chat y mira la vista previa"),
    ("Dominio", "Dominio propio con HTTPS (o subdominio de Framer)", "Candado en el navegador"),
    ("Dominio", "Search Console verificada", "search.google.com/search-console"),
]


def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ──────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Plan de medición y embudo · Landing", "45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo «Órbita» (ficticio). Cifras ilustrativas.")
    rows = [
        ("Pestaña", "Para qué sirve", "Qué tocas"),
        ("Supuestos", "Las cifras de partida de tu embudo: presupuesto, CPC, conversiones y precio.", "Solo las celdas amarillas."),
        ("Embudo", "Calcula visitas, leads, reservas, clientes, CPL, CAC y retorno.", "Nada: son fórmulas."),
        ("Escenarios", "Pesimista / base / optimista para decidir presupuesto.", "Los multiplicadores amarillos."),
        ("Plan de eventos", "Las etiquetas que creas en Google Tag Manager, con su activador y consentimiento.", "Columna Estado al probar en Tag Assistant."),
        ("UTM", "Construye las URL de tus anuncios con parámetros UTM sin errores.", "Las celdas amarillas de cada fila."),
        ("QA", "36 comprobaciones antes de meter tráfico, con % completado.", "Columna Estado."),
        ("Dashboard", "Resumen para revisar cada semana.", "Nada."),
        ("", "", ""),
        ("Convención", "Amarillo = entrada · Violeta claro = cálculo · Verde = total", ""),
        ("Aviso", "Cifras ilustrativas. Sustitúyelas por las de tu cuenta en cuanto tengas 2–4 semanas de datos reales.", ""),
    ]
    for r, row in enumerate(rows, start=4):
        for c, v in enumerate(row, start=1):
            cell = ws.cell(row=r, column=c, value=v)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            if r == 4:
                cell.font = Font(bold=True, color="FFFFFF")
                cell.fill = HEAD_FILL
    ws.column_dimensions["A"].width = 18
    ws.column_dimensions["B"].width = 78
    ws.column_dimensions["C"].width = 32

    # ── Supuestos ──────────────────────────────────────────
    sp = wb.create_sheet("Supuestos")
    title(sp, "Supuestos (celdas amarillas)", "Cambia solo las amarillas. Todo lo demás se recalcula.")
    head(sp, 4, ["Supuesto", "Valor", "Unidad", "De dónde sale"], [38, 14, 12, 70])
    supuestos = [
        ("Presupuesto de anuncios al mes", 600, "€", "Lo que puedes invertir sin que te duela durante 2 meses de prueba.", EUR0),
        ("Coste por clic (CPC) medio", 0.45, "€", "Ilustrativo. Usa el de tu cuenta de Meta o Google Ads.", EUR),
        ("Visitas orgánicas y directas al mes", 300, "visitas", "Redes, email, boca a boca. GA4 → Adquisición de tráfico.", INT),
        ("Conversión visita → lead", 0.06, "%", "Landing de servicio con formulario corto: ilustrativo.", PCT),
        ("Lead → reserva en el calendario", 0.45, "%", "Cuántos reservan en la página de gracias (Cal.com).", PCT),
        ("Reserva → asiste a la llamada", 0.8, "%", "Sube con recordatorios por email/SMS 24 h y 1 h antes.", PCT),
        ("Llamada → cliente", 0.25, "%", "Tu tasa de cierre tras el diagnóstico.", PCT),
        ("Precio mensual del servicio", 79, "€", "Sin IVA. Ejemplo de Órbita.", EUR0),
        ("Meses que se queda un cliente", 10, "meses", "Retención media estimada.", INT),
        ("Margen bruto", 0.65, "%", "Lo que te queda tras el coste de prestar el servicio.", PCT),
    ]
    for i, (k, v, u, src, fmt) in enumerate(supuestos, start=5):
        sp.cell(row=i, column=1, value=k).border = BOX
        c = sp.cell(row=i, column=2, value=v)
        c.fill = INPUT_FILL
        c.number_format = fmt
        c.border = BOX
        sp.cell(row=i, column=3, value=u).border = BOX
        sp.cell(row=i, column=4, value=src).alignment = Alignment(wrap_text=True)
    pct_dv = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", showErrorMessage=True,
                            errorTitle="Porcentaje", error="Escribe un valor entre 0 y 1 (p. ej. 0,06 = 6 %).")
    sp.add_data_validation(pct_dv)
    for r in (8, 9, 10, 11, 14):
        pct_dv.add(f"B{r}")
    pos_dv = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", showErrorMessage=True,
                            error="Debe ser 0 o más.")
    sp.add_data_validation(pos_dv)
    for r in (5, 6, 7, 12, 13):
        pos_dv.add(f"B{r}")
    sp.freeze_panes = "A5"

    # ── Embudo ─────────────────────────────────────────────
    em = wb.create_sheet("Embudo")
    title(em, "Embudo mensual", "Fórmulas. Lee de Supuestos.")
    head(em, 4, ["Métrica", "Valor", "Fórmula en palabras"], [36, 16, 64])
    S = "Supuestos!"
    embudo = [
        ("Clics de anuncios", f"=IFERROR({S}B5/{S}B6,0)", "Presupuesto ÷ CPC", INT),
        ("Visitas totales", f"=B5+{S}B7", "Clics + orgánicas", INT),
        ("Leads (formularios)", f"=B6*{S}B8", "Visitas × conversión", INT),
        ("Reservas", f"=B7*{S}B9", "Leads × % reserva", "#,##0.0"),
        ("Llamadas realizadas", f"=B8*{S}B10", "Reservas × % asistencia", "#,##0.0"),
        ("Clientes nuevos", f"=B9*{S}B11", "Llamadas × % cierre", "#,##0.0"),
        ("Coste por lead (CPL)", f"=IFERROR({S}B5/B7,0)", "Presupuesto ÷ leads (todas las fuentes)", EUR),
        ("Coste por reserva", f"=IFERROR({S}B5/B8,0)", "Presupuesto ÷ reservas", EUR),
        ("Coste de adquisición (CAC)", f"=IFERROR({S}B5/B10,0)", "Presupuesto ÷ clientes", EUR),
        ("Valor de vida del cliente (LTV)", f"={S}B12*{S}B13*{S}B14", "Precio × meses × margen", EUR),
        ("LTV / CAC", "=IFERROR(B14/B13,0)", "Sano a partir de 3", "0.0"),
        ("Ingresos recurrentes nuevos al mes", f"=B10*{S}B12", "Clientes × precio", EUR0),
        ("CPL máximo rentable", f"=IFERROR(B14/3*{S}B9*{S}B10*{S}B11,0)", "Lo que puedes pagar por lead con LTV/CAC = 3", EUR),
    ]
    for i, (k, f, d, fmt) in enumerate(embudo, start=5):
        em.cell(row=i, column=1, value=k).border = BOX
        c = em.cell(row=i, column=2, value=f)
        c.number_format = fmt
        c.fill = SOFT_FILL
        c.border = BOX
        em.cell(row=i, column=3, value=d)
    for r in (13, 15):
        em.cell(row=r, column=2).fill = TOTAL_FILL
        em.cell(row=r, column=1).font = Font(bold=True)
    em.conditional_formatting.add("B15", CellIsRule(operator="lessThan", formula=["3"], fill=PatternFill("solid", fgColor="FDECEA")))
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Embudo del mes"
    ch.style = 10
    ch.y_axis.title = "Personas"
    ch.add_data(Reference(em, min_col=2, min_row=6, max_row=10), titles_from_data=False)
    ch.set_categories(Reference(em, min_col=1, min_row=6, max_row=10))
    ch.legend = None
    ch.height = 7.5
    ch.width = 16
    em.add_chart(ch, "E4")

    # ── Escenarios ─────────────────────────────────────────
    es = wb.create_sheet("Escenarios")
    title(es, "Escenarios", "Multiplicadores sobre la conversión y el CPC del escenario base.")
    head(es, 4, ["", "Pesimista", "Base", "Optimista"], [36, 16, 16, 16])
    es["A5"] = "Multiplicador de conversión"
    es["A6"] = "Multiplicador de CPC"
    for col, (mc, mp) in zip("BCD", [(0.6, 1.3), (1, 1), (1.4, 0.8)]):
        for r, v in ((5, mc), (6, mp)):
            c = es[f"{col}{r}"]
            c.value = v
            c.fill = INPUT_FILL
            c.number_format = "0.00"
            c.border = BOX
    lines = [
        ("Clics", "=IFERROR(Supuestos!$B$5/(Supuestos!$B$6*{c}6),0)", INT),
        ("Visitas", "={c}7+Supuestos!$B$7", INT),
        ("Leads", "={c}8*Supuestos!$B$8*{c}5", INT),
        ("Reservas", "={c}9*Supuestos!$B$9", "#,##0.0"),
        ("Clientes", "={c}10*Supuestos!$B$10*Supuestos!$B$11", "#,##0.0"),
        ("CPL", "=IFERROR(Supuestos!$B$5/{c}9,0)", EUR),
        ("CAC", "=IFERROR(Supuestos!$B$5/{c}11,0)", EUR),
        ("LTV / CAC", "=IFERROR(Embudo!$B$14/{c}13,0)", "0.0"),
    ]
    for i, (k, f, fmt) in enumerate(lines, start=7):
        es.cell(row=i, column=1, value=k).border = BOX
        for col in "BCD":
            c = es[f"{col}{i}"]
            c.value = f.format(c=col)
            c.number_format = fmt
            c.fill = SOFT_FILL
            c.border = BOX
    es["A16"] = "Decisión: si el pesimista tiene LTV/CAC < 1, baja presupuesto o mejora la conversión antes de escalar."
    es["A16"].font = Font(italic=True, color="6C6880")
    ch2 = BarChart()
    ch2.title = "Leads al mes por escenario"
    ch2.add_data(Reference(es, min_col=2, max_col=4, min_row=9, max_row=9), from_rows=True, titles_from_data=False)
    ch2.set_categories(Reference(es, min_col=2, max_col=4, min_row=4))
    ch2.legend = None
    ch2.height = 7
    ch2.width = 14
    es.add_chart(ch2, "F4")

    # ── Plan de eventos ────────────────────────────────────
    pe = wb.create_sheet("Plan de eventos")
    title(pe, "Plan de eventos · Google Tag Manager", "Una fila = una etiqueta en GTM. Prueba cada una en Vista previa (Tag Assistant) y marca el estado.")
    head(pe, 4, ["Evento", "Etiqueta en GTM (tipo)", "Activador", "Parámetros", "Destino", "Consentimiento requerido", "Conversión clave", "Estado"],
         [20, 34, 40, 34, 18, 26, 14, 14])
    eventos = [
        ("page_view", "Etiqueta de Google (ID G-…)", "Initialization – All Pages", "—", "GA4", "analytics_storage", "No"),
        ("PageView", "Plantilla Meta Pixel (galería de plantillas de la comunidad) · ID del píxel", "Initialization – All Pages", "—", "Meta", "ad_storage", "No"),
        ("generate_lead", "Google Analytics: evento de GA4", "Page View · Page Path contiene /gracias", "form_name=diagnostico · currency=EUR", "GA4", "analytics_storage", "Sí"),
        ("Lead", "Meta Pixel · Event Name: Lead", "Page View · Page Path contiene /gracias", "content_name=diagnostico", "Meta", "ad_storage", "Sí"),
        ("book_appointment", "Google Analytics: evento de GA4", "Page View · Page Path contiene /reserva-confirmada", "event_type=diagnostico-20-min", "GA4", "analytics_storage", "Sí"),
        ("Schedule", "Meta Pixel · Event Name: Schedule", "Page View · Page Path contiene /reserva-confirmada", "—", "Meta", "ad_storage", "Sí"),
        ("cta_click", "Google Analytics: evento de GA4", "Clic – Solo enlaces · Click URL contiene #diagnostico", "cta_position={{Click Text}}", "GA4", "analytics_storage", "No"),
        ("scroll", "Google Analytics: evento de GA4", "Profundidad de desplazamiento · 50, 75, 90 %", "percent_scrolled={{Scroll Depth Threshold}}", "GA4", "analytics_storage", "No"),
    ]
    for i, row in enumerate(eventos, start=5):
        for c, v in enumerate(row, start=1):
            cell = pe.cell(row=i, column=c, value=v)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            cell.border = BOX
        st = pe.cell(row=i, column=8, value="Pendiente")
        st.fill = INPUT_FILL
        st.border = BOX
    dv = DataValidation(type="list", formula1='"Pendiente,Probado OK,Falla"', allow_blank=False)
    pe.add_data_validation(dv)
    dv.add("H5:H12")
    pe.conditional_formatting.add("H5:H12", CellIsRule(operator="equal", formula=['"Probado OK"'], fill=PatternFill("solid", fgColor="D6F1EB")))
    pe.conditional_formatting.add("H5:H12", CellIsRule(operator="equal", formula=['"Falla"'], fill=PatternFill("solid", fgColor="FDECEA")))
    pe["A14"] = "Etiquetas probadas"
    pe["B14"] = '=COUNTIF(H5:H12,"Probado OK")&" de "&COUNTA(A5:A12)'
    pe["A14"].font = Font(bold=True)
    pe["B14"].fill = TOTAL_FILL
    pe["A15"] = "Truco: en GA4 → Administrar → Eventos clave, marca generate_lead y book_appointment para importarlos en Google Ads."
    pe["A15"].font = Font(italic=True, color="6C6880")
    pe.freeze_panes = "A5"

    # ── UTM ────────────────────────────────────────────────
    ut = wb.create_sheet("UTM")
    title(ut, "Constructor de URL con UTM", "Todo en minúsculas y sin espacios. La columna G es la URL que pegas en el anuncio.")
    head(ut, 4, ["URL de la landing", "utm_source", "utm_medium", "utm_campaign", "utm_content", "Comprobación", "URL final"],
         [34, 14, 14, 24, 22, 16, 90])
    utms = [
        ("https://orbita.framer.website/", "facebook", "paid_social", "diagnostico_dic26", "video_miedo_hacienda"),
        ("https://orbita.framer.website/", "instagram", "paid_social", "diagnostico_dic26", "carrusel_3_errores"),
        ("https://orbita.framer.website/", "google", "cpc", "busqueda_residencia_fiscal", "rsa_v1"),
        ("https://orbita.framer.website/", "newsletter", "email", "diagnostico_dic26", "boton_principal"),
        ("https://orbita.framer.website/", "linkedin", "organic_social", "diagnostico_dic26", "post_fundador"),
    ]
    for i, row in enumerate(utms, start=5):
        for c, v in enumerate(row, start=1):
            cell = ut.cell(row=i, column=c, value=v)
            cell.fill = INPUT_FILL
            cell.border = BOX
        ut.cell(row=i, column=6, value=f'=IF(OR(ISNUMBER(SEARCH(" ",B{i}&C{i}&D{i}&E{i})),EXACT(LOWER(B{i}&C{i}&D{i}&E{i}),B{i}&C{i}&D{i}&E{i})=FALSE),"Revisar","OK")').border = BOX
        ut.cell(row=i, column=7, value=f'=A{i}&IF(ISNUMBER(SEARCH("?",A{i})),"&","?")&"utm_source="&B{i}&"&utm_medium="&C{i}&"&utm_campaign="&D{i}&IF(E{i}="","","&utm_content="&E{i})').border = BOX
    src = DataValidation(type="list", formula1='"facebook,instagram,google,linkedin,newsletter,tiktok,youtube"', allow_blank=True)
    med = DataValidation(type="list", formula1='"paid_social,cpc,email,organic_social,referral,display"', allow_blank=True)
    ut.add_data_validation(src)
    ut.add_data_validation(med)
    src.add("B5:B30")
    med.add("C5:C30")
    ut.conditional_formatting.add("F5:F30", CellIsRule(operator="equal", formula=['"Revisar"'], fill=PatternFill("solid", fgColor="FDECEA")))
    ut["A11"] = "Truco Meta: en el anuncio, en «Parámetros de URL», puedes usar utm_content={{ad.name}} para que se rellene solo con el nombre del anuncio."
    ut["A11"].font = Font(italic=True, color="6C6880")

    # ── QA ─────────────────────────────────────────────────
    qa = wb.create_sheet("QA")
    title(qa, "QA antes de meter tráfico", "Marca cada punto. No lances anuncios por debajo del 90 %.")
    head(qa, 4, ["Área", "Comprobación", "Cómo se comprueba", "Estado"], [16, 56, 56, 14])
    for i, (area, chk, how) in enumerate(QA_CHECKS, start=5):
        for c, v in enumerate((area, chk, how), start=1):
            cell = qa.cell(row=i, column=c, value=v)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            cell.border = BOX
        st = qa.cell(row=i, column=4, value="No")
        st.fill = INPUT_FILL
        st.border = BOX
    last = 4 + len(QA_CHECKS)
    dv2 = DataValidation(type="list", formula1='"Sí,No,No aplica"', allow_blank=False)
    qa.add_data_validation(dv2)
    dv2.add(f"D5:D{last}")
    qa.conditional_formatting.add(f"D5:D{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=PatternFill("solid", fgColor="D6F1EB")))
    qa.cell(row=last + 2, column=1, value="Completado").font = Font(bold=True)
    c = qa.cell(row=last + 2, column=2, value=f'=IFERROR(COUNTIF(D5:D{last},"Sí")/(COUNTA(D5:D{last})-COUNTIF(D5:D{last},"No aplica")),0)')
    c.number_format = "0%"
    c.fill = TOTAL_FILL
    qa.freeze_panes = "A5"

    # ── Dashboard ──────────────────────────────────────────
    db = wb.create_sheet("Dashboard")
    title(db, "Dashboard semanal", "Lee del resto de pestañas. Revísalo cada lunes con los datos reales de GA4 y Meta.")
    head(db, 4, ["Indicador", "Plan (mes)", "Objetivo de referencia"], [34, 16, 40])
    dash = [
        ("Visitas", "=Embudo!B6", "—", INT),
        ("Leads", "=Embudo!B7", "—", INT),
        ("Conversión visita → lead", "=IFERROR(Embudo!B7/Embudo!B6,0)", "Compárala con la de Supuestos", PCT),
        ("Reservas", "=Embudo!B8", "—", "#,##0.0"),
        ("CPL", "=Embudo!B11", "≤ CPL máximo rentable", EUR),
        ("CPL máximo rentable", "=Embudo!B17", "—", EUR),
        ("CAC", "=Embudo!B13", "—", EUR),
        ("LTV / CAC", "=Embudo!B15", "≥ 3", "0.0"),
        ("Etiquetas probadas", "='Plan de eventos'!B14", "8 de 8", "@"),
        ("QA completado", f"=QA!B{last + 2}", "≥ 90 %", "0%"),
    ]
    for i, (k, f, obj, fmt) in enumerate(dash, start=5):
        db.cell(row=i, column=1, value=k).border = BOX
        c = db.cell(row=i, column=2, value=f)
        c.number_format = fmt
        c.fill = SOFT_FILL
        c.border = BOX
        db.cell(row=i, column=3, value=obj).border = BOX
    db.conditional_formatting.add("B12", CellIsRule(operator="lessThan", formula=["3"], fill=PatternFill("solid", fgColor="FDECEA")))

    for sh in wb.worksheets:
        sh.sheet_view.showGridLines = False
    dest = OUT / "plan-medicion-y-embudo.xlsx"
    wb.save(dest)
    return dest


# ══════════════════════════════════════════════════════════
#  4 · Framework de copy (.docx)
# ══════════════════════════════════════════════════════════
def shade(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tcPr.append(shd)


def table(doc, rows, widths=None, header=True):
    t = doc.add_table(rows=len(rows), cols=len(rows[0]))
    t.style = "Table Grid"
    for r, row in enumerate(rows):
        for c, v in enumerate(row):
            cell = t.cell(r, c)
            cell.text = ""
            run = cell.paragraphs[0].add_run(v)
            run.font.size = Pt(9.5)
            if header and r == 0:
                run.bold = True
                run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
                shade(cell, VIOLET)
            if widths:
                cell.width = Cm(widths[c])
    doc.add_paragraph()
    return t


def build_docx() -> Path:
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in ("Heading 1", "Heading 2", "Heading 3"):
        doc.styles[s].font.color.rgb = RGBColor(0x5B, 0x3D, 0xF0)
    sec = doc.sections[0]
    sec.left_margin = sec.right_margin = Cm(2)

    h = doc.add_heading("Framework de copy para landing de 7 bloques", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph("45 MIN CHALLENGE · Construye tu landing page · ActiveXRemote")
    p.runs[0].italic = True
    doc.add_paragraph(
        "Caso de ejemplo en todo el documento: «Órbita», asesoría fiscal online para nómadas digitales. "
        "Es una empresa ficticia; sus datos sirven para que veas el nivel de concreción que se espera. "
        "Rellena las columnas «Tu negocio» y pásale el documento a Claude con los prompts del archivo prompts-copy-landing.md."
    )

    doc.add_heading("1. El brief de 8 líneas", 1)
    doc.add_paragraph("Sin brief, la IA escribe para cualquiera. Una frase por línea; si una no te sale, ésa es la que más trabajo necesita.")
    table(doc, [
        ["Línea", "Ejemplo · Órbita", "Tu negocio"],
        ["Qué vendo", "Asesoría fiscal online para freelancers que trabajan desde otro país", ""],
        ["A quién (situación + deseo)", "Freelancers españoles de 28–40 años que pasan > 3 meses al año fuera y quieren trabajar tranquilos", ""],
        ["Qué problema le quito", "No saben dónde tributar y temen una sanción de Hacienda", ""],
        ["Cómo lo dice el cliente", "«No sé si tengo que tributar aquí o en España»", ""],
        ["Por qué deberían creerme", "Gestores colegiados (nº visible), respuesta por escrito en 24 h, informe en 20 min", ""],
        ["Objeción principal", "«Seguro que es caro» / «ya tengo gestor»", ""],
        ["Oferta de entrada", "Diagnóstico gratuito de 20 minutos con informe por escrito", ""],
        ["Acción única", "Reservar el diagnóstico (formulario → calendario)", ""],
    ], [4, 7, 6])

    doc.add_heading("2. Mapa de mensaje", 1)
    table(doc, [
        ["Elemento", "Órbita", "Regla"],
        ["Promesa", "Trabaja desde cualquier país sin miedo a Hacienda", "Resultado del cliente, < 10 palabras"],
        ["Mecanismo", "Diagnóstico de residencia fiscal en 20 min con gestor colegiado", "Por qué funciona, en 1 frase"],
        ["Dolor 1", "No saber dónde tributar", "Con las palabras del cliente"],
        ["Dolor 2", "Miedo a una carta de Hacienda", ""],
        ["Dolor 3", "Gestores que se contradicen", ""],
        ["Prueba", "Colegiación, plazo de respuesta, proceso por escrito", "Solo prueba real"],
        ["Riesgo inverso", "Diagnóstico gratis y sin compromiso", "Qué pierde si no le gusta: nada"],
    ], [4, 7, 6])

    doc.add_heading("3. Los 7 bloques", 1)
    bloques = [
        ("1 · Hero", "Titular de resultado + subtítulo (a quién y cómo) + un botón + microcopy de riesgo.",
         "Titular: Trabaja desde cualquier país sin miedo a Hacienda\nSubtítulo: En 20 minutos te decimos dónde tienes que tributar y qué tienes que presentar.\nBotón: Quiero mi diagnóstico gratis\nMicro: Sin compromiso · Respuesta en 24 h laborables",
         "Titular: «Soluciones fiscales integrales para un mundo global» (habla de ti, no dice nada)."),
        ("2 · Problema", "3 frases entre comillas, como las diría el cliente.",
         "«No sé si tengo que tributar en España, aquí o en los dos sitios.»\n«Llevo meses fuera y no he presentado nada.»\n«Cada gestor me dice una cosa distinta.»",
         "«La fiscalidad internacional es compleja» (abstracto)."),
        ("3 · Solución", "Qué haces y qué cambia, en 3 tarjetas de beneficio.",
         "Residencia fiscal clara · Papeles al día · Un gestor, siempre el mismo",
         "Una lista de 12 servicios."),
        ("4 · Prueba", "La prueba más fuerte que sea VERDAD. Sin testimonios inventados.",
         "Gestores colegiados · 24 h de respuesta · 20 min de diagnóstico",
         "«+1.000 clientes felices» sin poder demostrarlo."),
        ("5 · Cómo funciona", "3 pasos con verbo: qué hace la persona y qué recibe.",
         "1 Reservas · 2 Hablamos 20 minutos · 3 Recibes tu plan por escrito",
         "7 pasos con jerga interna."),
        ("6 · Preguntas", "Las 4–5 objeciones del mapa, una por pregunta.",
         "¿Es gratis de verdad? · Ya tengo gestor · Llevo meses sin presentar · Qué datos necesitáis",
         "Preguntas que nadie hace («¿Quiénes somos?»)."),
        ("7 · CTA + formulario", "Repite la promesa. 2–3 campos. Botón con beneficio. Privacidad clara.",
         "Tu diagnóstico, gratis y en 20 minutos · Nombre · Email · País · [Quiero mi diagnóstico gratis]",
         "8 campos y un botón que pone «Enviar»."),
    ]
    for name, rule, good, bad in bloques:
        doc.add_heading(name, 2)
        doc.add_paragraph(rule)
        table(doc, [["Bien (Órbita)", "Mal"], [good, bad]], [10, 7])

    doc.add_heading("4. Banco de fórmulas de titular", 1)
    table(doc, [
        ["Fórmula", "Plantilla", "Órbita"],
        ["Resultado sin objeción", "Consigue [resultado] sin [miedo/esfuerzo]", "Trabaja desde cualquier país sin miedo a Hacienda"],
        ["Para quién + resultado", "Para [quién] que quieren [resultado]", "Para freelancers que quieren tributar bien desde fuera"],
        ["Pregunta de dolor", "¿Sigues sin saber [dolor]?", "¿Sigues sin saber dónde tienes que tributar?"],
        ["Mecanismo + tiempo", "[Resultado] en [tiempo] con [mecanismo]", "Tu residencia fiscal, clara en 20 minutos"],
        ["Antes / después", "De [situación mala] a [situación buena]", "De «no sé qué presentar» a todo en regla"],
    ], [4, 6, 7])
    doc.add_paragraph("Puntúa cada titular de 1 a 5 en Claridad, Especificidad, Beneficio y Credibilidad. Gana el de mayor suma, no el más ingenioso.")

    doc.add_heading("5. Matriz de objeciones → FAQ y microcopy", 1)
    table(doc, [
        ["Objeción", "Dónde se responde", "Respuesta Órbita"],
        ["Es caro", "FAQ + bloque 5 (precio desde)", "Diagnóstico gratis; acompañamiento desde 79 €/mes (ejemplo)"],
        ["Ya tengo gestor", "FAQ", "Te damos un informe que puedes pasarle"],
        ["Llego tarde / me van a multar", "Problema + FAQ", "Es lo más habitual; te decimos qué regularizar primero"],
        ["No sé si es para mí", "Hero (kicker) + Problema", "Para freelancers que trabajan desde otro país"],
        ["¿Me vais a llamar sin parar?", "Microcopy del formulario", "Solo te contactamos para tu diagnóstico"],
    ], [4, 5, 8])

    doc.add_heading("6. Prueba cuando aún no tienes testimonios", 1)
    for t in [
        "Credenciales verificables: colegiación, certificaciones, años de experiencia con fecha de inicio.",
        "Proceso visible: enseña el informe de ejemplo (con datos ficticios) que recibirá el cliente.",
        "Garantía concreta: «si en 20 minutos no te aclaramos dónde tributar, te lo decimos y no te pedimos nada».",
        "Demostración: un vídeo de 60 s explicando un caso tipo (sin datos de clientes reales).",
        "Cuando tengas clientes: pide permiso por escrito para usar su nombre, foto y frase literal.",
    ]:
        doc.add_paragraph(t, style="List Bullet")

    doc.add_heading("7. Microcopy del formulario", 1)
    table(doc, [
        ["Elemento", "Texto", "Por qué"],
        ["Botón", "Quiero mi diagnóstico gratis", "Primera persona + beneficio"],
        ["Debajo del botón", "Sin compromiso · Respuesta en 24 h laborables", "Quita el riesgo"],
        ["Casilla de privacidad", "He leído la política de privacidad y acepto que me contactéis sobre mi diagnóstico", "Consentimiento informado (RGPD), no premarcada"],
        ["Mensaje de éxito", "Recibido. Ahora elige hora para tu diagnóstico.", "Lleva al siguiente paso (calendario)"],
    ], [4, 7, 6])

    doc.add_heading("8. Aviso", 1)
    doc.add_paragraph(
        "Este framework no es asesoría legal ni fiscal. Los textos de privacidad, cookies y aviso legal son orientativos: "
        "revísalos con un profesional antes de publicar. Si tu servicio es fiscal, legal o sanitario, evita prometer resultados concretos."
    )

    dest = OUT / "framework-copy-landing.docx"
    doc.save(dest)
    return dest


# ══════════════════════════════════════════════════════════
#  5 · Checklist de lanzamiento (.pdf)
# ══════════════════════════════════════════════════════════
def build_pdf() -> Path:
    dest = OUT / "checklist-lanzamiento-landing.pdf"
    doc = SimpleDocTemplate(str(dest), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=16 * mm, bottomMargin=16 * mm,
                            title="Checklist de lanzamiento de landing", author="ActiveXRemote")
    violet = colors.HexColor("#" + VIOLET)
    ink = colors.HexColor("#" + INK)
    h1 = ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=ink)
    sub = ParagraphStyle("sub", fontName="Helvetica", fontSize=9.5, leading=13, textColor=colors.HexColor("#6C6880"))
    cell = ParagraphStyle("cell", fontName="Helvetica", fontSize=8.6, leading=11, textColor=ink)
    cellb = ParagraphStyle("cellb", parent=cell, fontName="Helvetica-Bold", textColor=violet)
    story = [
        Paragraph("Checklist de lanzamiento · Landing page", h1),
        Spacer(1, 4),
        Paragraph("45 MIN CHALLENGE · ActiveXRemote. Marca cada casilla antes de meter un euro en anuncios. "
                  "Objetivo: 100 % en Medición y RGPD, ≥ 90 % en el total. Caso de ejemplo: Órbita (ficticio).", sub),
        Spacer(1, 10),
    ]
    data = [[Paragraph("", cell), Paragraph("<b>Área</b>", cell), Paragraph("<b>Comprobación</b>", cell), Paragraph("<b>Cómo se comprueba</b>", cell)]]
    for area, chk, how in QA_CHECKS:
        data.append([Box(), Paragraph(area, cellb), Paragraph(chk, cell), Paragraph(how, cell)])
    t = Table(data, colWidths=[8 * mm, 24 * mm, 74 * mm, 72 * mm], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#F1EEFE")),
        ("LINEBELOW", (0, 0), (-1, -1), 0.4, colors.HexColor("#E6E3F0")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story.append(t)
    story.append(Spacer(1, 10))
    story.append(Paragraph("Aviso: los puntos de RGPD son orientativos y no sustituyen la revisión de un profesional.", sub))
    doc.build(story)
    return dest


if __name__ == "__main__":
    for f in (build_zip(), build_md(), build_xlsx(), build_docx(), build_pdf()):
        print(f"✓ {f.relative_to(ROOT)}  ({f.stat().st_size // 1024} KB)")
