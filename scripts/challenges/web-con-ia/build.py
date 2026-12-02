#!/usr/bin/env python3
"""Descargables del challenge «Crea una web profesional con IA» (web-con-ia).

Genera en private/challenges/web-con-ia/:
  - planificador-web-pausa.xlsx   planificador: sitemap/SEO, costes, escenarios, lanzamiento, KPI
  - plantilla-web-pausa.zip       web estática lista para Netlify Drop (de ./plantilla-web)
  - supabase-solicitudes.sql      tabla + RLS + permisos mínimos + pruebas
  - prompts-lovable-pausa.md      instrucciones del proyecto y prompts en orden
  - sop-publicar-web.pdf          SOP: dominio/DNS, seguridad, SEO, medición, legal, mantenimiento

Uso:  python3 scripts/challenges/web-con-ia/build.py
Caso de ejemplo ficticio («Pausa»). Las cifras son ilustrativas.
"""
from __future__ import annotations

import shutil
import zipfile
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = ROOT / "private" / "challenges" / "web-con-ia"

# ── Estilos de la hoja ─────────────────────────────────────
BRAND = "D9774A"
INK = "2A2320"
INPUT = PatternFill("solid", fgColor="FFF2CC")   # celdas de entrada: amarillo
HEAD = PatternFill("solid", fgColor="2A2320")
SOFT = PatternFill("solid", fgColor="FBEFE8")
TOTAL = PatternFill("solid", fgColor="F1E4DB")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=INK)
NOTE = Font(italic=True, size=9, color="6B5D55")
THIN = Side(style="thin", color="E2D6CE")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
USD = '#,##0.00 "$"'
PCT = "0.0%"
WRAP = Alignment(wrap_text=True, vertical="top")


def header(ws, row: int, labels: list[str], widths: list[int] | None = None) -> None:
    for i, lab in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=lab)
        c.fill, c.font, c.border = HEAD, WHITE_B, BOX
        c.alignment = Alignment(wrap_text=True, vertical="center")
    if widths:
        for i, w in enumerate(widths, start=1):
            ws.column_dimensions[get_column_letter(i)].width = w


def title(ws, text: str, sub: str) -> None:
    ws["A1"] = text
    ws["A1"].font = TITLE
    ws["A2"] = sub
    ws["A2"].font = NOTE


def inp(cell, value, fmt: str | None = None) -> None:
    cell.value = value
    cell.fill = INPUT
    cell.border = BOX
    if fmt:
        cell.number_format = fmt


def build_xlsx(path: Path) -> None:
    wb = Workbook()

    # ── 1 · Instrucciones ─────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Planificador de web profesional · Pausa (ejemplo)", "45 MIN CHALLENGE · ActiveXRemote · Caso ficticio: cambia los datos por los tuyos")
    ws.column_dimensions["A"].width = 24
    ws.column_dimensions["B"].width = 96
    rows = [
        ("Cómo se usa", "Las celdas AMARILLAS son entradas: cámbialas. El resto son fórmulas: no las sobrescribas."),
        ("1 · Supuestos", "Visitas, conversión, cierre, ticket medio y tipo de cambio. Todo lo demás sale de aquí."),
        ("2 · Sitemap-SEO", "Una fila por página: H1, title y meta description. La hoja cuenta caracteres y te dice si te pasas. Pega los textos en el prompt 6 de Lovable."),
        ("3 · Costes", "Precio mensual de cada herramienta en tres escenarios (Gratis, Lanzamiento, Crecimiento), en su moneda. Se convierte a euros."),
        ("4 · Escenarios", "Solicitudes, clientes, ingresos y coste por solicitud de cada escenario. Te dice cuándo compensa pagar."),
        ("5 · Lanzamiento", "Checklist de 22 tareas por fase. Marca el estado con el desplegable: el % de avance se calcula solo."),
        ("6 · Dashboard", "Cada lunes copia visitas (Umami) y solicitudes (Supabase) de la semana. Conversión y gráfico se actualizan."),
        ("Precios", "Precios publicados comprobados el 2 dic. 2026 (lovable.dev, supabase.com, umami.is, cloudflare.com). Cambian: revísalos antes de contratar."),
        ("Aviso", "Cifras ilustrativas de un caso ficticio. No son datos reales de ningún negocio ni de ActiveXRemote."),
    ]
    for i, (a, b) in enumerate(rows, start=4):
        ws.cell(row=i, column=1, value=a).font = BOLD
        c = ws.cell(row=i, column=2, value=b)
        c.alignment = WRAP
        ws.row_dimensions[i].height = 30
    ws["A14"] = "Leyenda"
    ws["A14"].font = BOLD
    inp(ws["B14"], "Celda de entrada (cámbiala)")

    # ── 2 · Supuestos ─────────────────────────────────────
    sp = wb.create_sheet("Supuestos")
    title(sp, "Supuestos", "Entradas del modelo. Todas las demás hojas leen de aquí.")
    sp.column_dimensions["A"].width = 44
    sp.column_dimensions["B"].width = 16
    sp.column_dimensions["C"].width = 70
    header(sp, 4, ["Supuesto", "Valor", "De dónde sale"])
    sup = [
        ("Tasa de conversión del formulario", 0.03, PCT, "Solicitudes / visitas. Una web de servicios bien hecha: 2-5 %. Mídela con Umami."),
        ("Tasa de cierre (solicitud → cliente)", 0.40, PCT, "De cada 10 solicitudes, cuántas pagan. Sale de tu tabla «solicitudes» (estado = cita)."),
        ("Ticket medio por cliente", 95, EUR, "Media ponderada de tus servicios (45 €, 120 €, 35 €)."),
        ("Tipo de cambio USD → EUR", 0.86, "0.0000", "Actualízalo el día que lo uses (Banco Central Europeo)."),
        ("IVA aplicado a herramientas", 0.21, PCT, "Las herramientas de EE. UU. cobran IVA si no das un NIF-IVA válido. Pon 0 % si aplicas inversión del sujeto pasivo."),
        ("Meses del horizonte", 12, "0", "Para el coste anual."),
    ]
    for i, (a, v, fmt, src) in enumerate(sup, start=5):
        sp.cell(row=i, column=1, value=a).border = BOX
        inp(sp.cell(row=i, column=2), v, fmt)
        c = sp.cell(row=i, column=3, value=src)
        c.alignment, c.font = WRAP, NOTE
        sp.row_dimensions[i].height = 28
    dv = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", allow_blank=False,
                        error="Pon un porcentaje entre 0 % y 100 %", errorTitle="Valor no válido")
    sp.add_data_validation(dv)
    for ref in ("B5", "B6", "B9"):
        dv.add(sp[ref])
    # Supuestos: B5 conversión, B6 cierre, B7 ticket, B8 cambio, B9 IVA, B10 meses

    # ── 3 · Sitemap-SEO ───────────────────────────────────
    se = wb.create_sheet("Sitemap-SEO")
    title(se, "Sitemap y SEO por página", "Title 30-60 caracteres · Description 120-155 · un H1 por página")
    header(se, 4, ["Página", "Ruta", "Objetivo", "H1", "Title", "Car.", "¿Title OK?", "Meta description", "Car.", "¿Desc. OK?", "Palabra clave", "Indexar"],
           [13, 14, 26, 34, 44, 6, 11, 60, 6, 11, 26, 9])
    pages = [
        ("Inicio", "/", "Pedir valoración", "Trabaja sin dolor de espalda desde casa",
         "Fisioterapia online para teletrabajo | Pausa",
         "Valoración por videollamada y un plan de ejercicios de 10 minutos al día para trabajar desde casa sin dolor de espalda ni de cuello.",
         "fisioterapia online", "Sí"),
        ("Servicios", "/servicios", "Elegir servicio", "Servicios y precios",
         "Servicios y precios de fisioterapia online | Pausa",
         "Valoración online de 30 minutos, plan de ejercicios de cuatro semanas y revisión ergonómica de tu puesto de trabajo en casa. Precios claros.",
         "fisioterapia online precio", "Sí"),
        ("Sobre", "/sobre", "Generar confianza", "Quién está detrás de Pausa",
         "Quiénes somos y cómo trabajamos | Pausa",
         "Fisioterapia y ergonomía por videollamada: entendemos tu jornada y tu puesto y te damos pocos ejercicios, bien explicados y fáciles de seguir.",
         "ergonomía teletrabajo", "Sí"),
        ("Contacto", "/contacto", "Enviar solicitud", "Pide tu cita",
         "Pide tu primera valoración online | Pausa",
         "Rellena el formulario y te respondemos en 24 horas laborables para concertar tu valoración online. Sin compromiso y desde tu casa.",
         "cita fisioterapia online", "Sí"),
        ("Privacidad", "/privacidad", "Cumplir RGPD", "Política de privacidad",
         "Política de privacidad | Pausa",
         "Cómo tratamos los datos del formulario de cita de Pausa: responsable, finalidad, base jurídica, conservación, encargados y tus derechos.",
         "", "No"),
        ("Aviso legal", "/aviso-legal", "Cumplir LSSI", "Aviso legal",
         "Aviso legal | Pausa",
         "Datos del titular de la web de Pausa según el artículo 10 de la LSSI: identificación, contacto, datos registrales y profesión regulada.",
         "", "No"),
    ]
    first = 5
    for r, p in enumerate(pages, start=first):
        for col, val in zip((1, 2, 3, 4), p[:4]):
            inp(se.cell(row=r, column=col), val)
        inp(se.cell(row=r, column=5), p[4])
        se.cell(row=r, column=6, value=f"=LEN(E{r})")
        se.cell(row=r, column=7, value=f'=IF(F{r}>60,"Largo",IF(F{r}<30,"Corto","OK"))')
        inp(se.cell(row=r, column=8), p[5])
        se.cell(row=r, column=9, value=f"=LEN(H{r})")
        se.cell(row=r, column=10, value=f'=IF(I{r}>155,"Larga",IF(I{r}<120,"Corta","OK"))')
        inp(se.cell(row=r, column=11), p[6])
        inp(se.cell(row=r, column=12), p[7])
        for col in range(1, 13):
            se.cell(row=r, column=col).border = BOX
            se.cell(row=r, column=col).alignment = WRAP
        se.row_dimensions[r].height = 48
    last = first + len(pages) - 1
    ok_fill = PatternFill("solid", fgColor="D7F2EA")
    bad_fill = PatternFill("solid", fgColor="FBDAD6")
    for colL in ("G", "J"):
        rng = f"{colL}{first}:{colL}{last}"
        se.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"OK"'], fill=ok_fill))
        se.conditional_formatting.add(rng, CellIsRule(operator="notEqual", formula=['"OK"'], fill=bad_fill))
    dv_idx = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    se.add_data_validation(dv_idx)
    dv_idx.add(f"L{first}:L{last + 10}")
    tr = last + 2
    se.cell(row=tr, column=1, value="Resumen").font = BOLD
    se.cell(row=tr, column=4, value="Titles OK")
    se.cell(row=tr, column=5, value=f'=COUNTIF(G{first}:G{last},"OK")&" de "&COUNTA(A{first}:A{last})')
    se.cell(row=tr + 1, column=4, value="Descriptions OK")
    se.cell(row=tr + 1, column=5, value=f'=COUNTIF(J{first}:J{last},"OK")&" de "&COUNTA(A{first}:A{last})')
    se.cell(row=tr + 2, column=4, value="Páginas en el sitemap")
    se.cell(row=tr + 2, column=5, value=f'=COUNTIF(L{first}:L{last},"Sí")')
    se.freeze_panes = "B5"

    # ── 4 · Costes ────────────────────────────────────────
    co = wb.create_sheet("Costes")
    title(co, "Costes de herramientas por escenario", "Precio mensual en la moneda de la herramienta (sin IVA). El dominio: precio anual / 12.")
    header(co, 4, ["Herramienta", "Trabajo", "Moneda", "Gratis /mes", "Lanzamiento /mes", "Crecimiento /mes",
                   "Gratis € /mes", "Lanzamiento € /mes", "Crecimiento € /mes", "Plan en cada escenario"],
           [22, 26, 9, 12, 15, 15, 13, 17, 17, 70])
    tools = [
        ("Lovable", "Construir y publicar", "USD", 0, 25, 50, "Gratis: Free (5 créditos/día, máx. 30/mes, sin dominio propio) · Lanzamiento: Pro 100 créditos 25 $ · Crecimiento: Pro 200 créditos 50 $"),
        ("Supabase", "Base de datos", "USD", 0, 0, 25, "Gratis y Lanzamiento: Free (2 proyectos, 500 MB, se pausa tras 1 semana sin actividad) · Crecimiento: Pro desde 25 $"),
        ("Cloudflare Registrar", "Dominio .com", "USD", 0, 0.87, 0.87, "Gratis: sin dominio · Lanzamiento y Crecimiento: .com a precio de coste. Precio de ejemplo: pon el precio anual que veas en el buscador / 12"),
        ("Umami Cloud", "Analítica sin cookies", "USD", 0, 0, 20, "Gratis y Lanzamiento: Hobby (100.000 eventos/mes, 1 web) · Crecimiento: Pro 20 $"),
        ("Correo profesional", "hola@tudominio (opcional)", "EUR", 0, 0, 0, "Pon el precio de tu proveedor de correo si lo contratas"),
    ]
    r0 = 5
    for r, tl in enumerate(tools, start=r0):
        co.cell(row=r, column=1, value=tl[0]).font = BOLD
        co.cell(row=r, column=2, value=tl[1])
        inp(co.cell(row=r, column=3), tl[2])
        for k, col in enumerate((4, 5, 6)):
            inp(co.cell(row=r, column=col), tl[3 + k], '#,##0.00')
        for k, (src, dst) in enumerate((("D", 7), ("E", 8), ("F", 9))):
            c = co.cell(row=r, column=dst, value=f'=IF($C{r}="USD",{src}{r}*Supuestos!$B$8,{src}{r})*(1+Supuestos!$B$9)')
            c.number_format = EUR
        co.cell(row=r, column=10, value=tl[6]).alignment = WRAP
        for col in range(1, 11):
            co.cell(row=r, column=col).border = BOX
        co.row_dimensions[r].height = 30
    rl = r0 + len(tools) - 1
    dv_cur = DataValidation(type="list", formula1='"USD,EUR"', allow_blank=False)
    co.add_data_validation(dv_cur)
    dv_cur.add(f"C{r0}:C{rl}")
    rt = rl + 1
    co.cell(row=rt, column=1, value="TOTAL al mes (con IVA)").font = BOLD
    for col in (7, 8, 9):
        L = get_column_letter(col)
        c = co.cell(row=rt, column=col, value=f"=SUM({L}{r0}:{L}{rl})")
        c.number_format, c.font = EUR, BOLD
    co.cell(row=rt + 1, column=1, value="TOTAL al año (con IVA)").font = BOLD
    for col in (7, 8, 9):
        L = get_column_letter(col)
        c = co.cell(row=rt + 1, column=col, value=f"={L}{rt}*Supuestos!$B$10")
        c.number_format, c.font = EUR0, BOLD
    for rr in (rt, rt + 1):
        for col in range(1, 11):
            co.cell(row=rr, column=col).fill = TOTAL
    co.cell(row=rt + 3, column=1, value="Ojo: en el escenario Gratis la web vive en un subdominio lovable.app con el distintivo «Edit with Lovable». El dominio propio y quitar el distintivo piden plan Pro.").font = NOTE
    CO_TOT = rt  # fila del total mensual

    # ── 5 · Escenarios ────────────────────────────────────
    es = wb.create_sheet("Escenarios")
    title(es, "Escenarios: cuándo compensa pagar", "Visitas al mes por escenario (entrada). El resto, calculado.")
    header(es, 4, ["Métrica", "Gratis", "Lanzamiento", "Crecimiento", "Cómo se calcula"], [34, 15, 15, 15, 60])
    E = {}
    metr = [
        ("visitas", "Visitas al mes", None, "Entrada: tráfico que esperas (Umami te dará el real)."),
        ("sol", "Solicitudes al mes", "={c}5*Supuestos!$B$5", "Visitas × conversión."),
        ("cli", "Clientes al mes", "={c}6*Supuestos!$B$6", "Solicitudes × tasa de cierre."),
        ("ing", "Ingresos al mes", "={c}7*Supuestos!$B$7", "Clientes × ticket medio."),
        ("coste", "Coste de herramientas al mes", "=Costes!{k}" + str(CO_TOT), "Total de la hoja Costes."),
        ("cps", "Coste por solicitud", '=IF({c}6=0,0,{c}9/{c}6)', "Coste / solicitudes."),
        ("margen", "Ingresos menos herramientas", "={c}8-{c}9", "Lo que queda para pagar tu tiempo."),
        ("ratio", "Herramientas sobre ingresos", '=IF({c}8=0,0,{c}9/{c}8)', "Por debajo del 5 %, no te preocupes por el coste."),
        ("break", "Clientes para cubrir herramientas", '=IF(Supuestos!$B$7=0,0,ROUNDUP({c}9/Supuestos!$B$7,0))', "Coste / ticket medio, redondeado hacia arriba."),
    ]
    visitas = (300, 1200, 4000)
    for i, (key, lab, f, how) in enumerate(metr, start=5):
        E[key] = i
        es.cell(row=i, column=1, value=lab).font = BOLD
        for j, (c, k) in enumerate((("B", "G"), ("C", "H"), ("D", "I"))):
            cell = es.cell(row=i, column=2 + j)
            if f is None:
                inp(cell, visitas[j], "#,##0")
            else:
                cell.value = f.format(c=c, k=k)
            cell.border = BOX
        es.cell(row=i, column=5, value=how).font = NOTE
    for i in (E["sol"], E["cli"]):
        for j in range(3):
            es.cell(row=i, column=2 + j).number_format = "#,##0.0"
    for i in (E["ing"], E["coste"], E["cps"], E["margen"]):
        for j in range(3):
            es.cell(row=i, column=2 + j).number_format = EUR
    for j in range(3):
        es.cell(row=E["ratio"], column=2 + j).number_format = PCT
        es.cell(row=E["break"], column=2 + j).number_format = "0"
    es.conditional_formatting.add(f"B{E['ratio']}:D{E['ratio']}",
                                  CellIsRule(operator="greaterThan", formula=["0.05"], fill=PatternFill("solid", fgColor="FBDAD6")))
    ch = BarChart()
    ch.type = "col"
    ch.title = "Ingresos y coste de herramientas al mes"
    ch.y_axis.title = "€"
    data = Reference(es, min_col=1, max_col=4, min_row=E["ing"], max_row=E["coste"])
    ch.add_data(data, from_rows=True, titles_from_data=True)
    ch.set_categories(Reference(es, min_col=2, max_col=4, min_row=4, max_row=4))
    ch.height, ch.width = 8, 16
    es.add_chart(ch, "B16")

    # ── 6 · Lanzamiento ───────────────────────────────────
    la = wb.create_sheet("Lanzamiento")
    title(la, "Checklist de lanzamiento", "Estado con el desplegable. «Hecho» cuenta para el avance.")
    header(la, 4, ["#", "Fase", "Tarea", "Herramienta", "Cómo se comprueba", "Estado", "Hecho"], [5, 14, 46, 16, 52, 13, 8])
    tasks = [
        ("Preparar", "Brief y datos reales (servicios, precios, formación)", "Este archivo", "Hoja Sitemap-SEO completa, sin [PENDIENTE]"),
        ("Preparar", "Instrucciones del proyecto pegadas", "Lovable", "Project settings > Instructions con el bloque 0"),
        ("Construir", "Plan aprobado en modo Plan", "Lovable", "Plan con 6 rutas y formulario"),
        ("Construir", "Primera versión generada", "Lovable", "Las 6 rutas abren en la vista previa"),
        ("Construir", "Versión buena guardada con marcador", "Lovable", "History > Bookmarks"),
        ("Construir", "Textos revisados uno a uno", "Lovable", "Ni cifras ni testimonios inventados"),
        ("Datos", "Proyecto Supabase en región UE", "Supabase", "Project Settings > General: Central EU (Frankfurt)"),
        ("Datos", "SQL de solicitudes ejecutado", "Supabase", "SQL Editor: Success; tabla con candado RLS"),
        ("Datos", "Pruebas A, B y C del SQL", "Supabase", "A inserta; B y C fallan"),
        ("Datos", "Supabase conectado al proyecto", "Lovable", "Settings > General > External Supabase"),
        ("Datos", "Formulario inserta una fila", "Supabase", "Table Editor > solicitudes: fila nueva"),
        ("Publicar", "Publicada en lovable.app", "Lovable", "URL abre en ventana privada"),
        ("Publicar", "Dominio .com comprado", "Cloudflare", "Domain Registration > Manage domains"),
        ("Publicar", "Registros A y TXT añadidos (DNS only)", "Cloudflare", "DNS > Records: nube gris"),
        ("Publicar", "Dominio verificado y primario", "Lovable", "More > Domains: Active"),
        ("Medir", "Script de Umami en <head>", "Umami", "Realtime muestra tu visita"),
        ("Medir", "Evento solicitud_enviada", "Umami", "Events: aparece al enviar"),
        ("Medir", "Sitemap enviado a Search Console", "Google", "Sitemaps: Correcto"),
        ("Blindar", "Security scan sin críticos", "Lovable", "More > Security"),
        ("Blindar", "Sin sb_secret_ ni service_role en el código", "Lovable", "Prompt 9 en modo Chat"),
        ("Blindar", "Privacidad y aviso legal publicados", "Lovable", "Enlaces en el pie y en la casilla"),
        ("Blindar", "PageSpeed móvil 90 o más", "PageSpeed", "pagespeed.web.dev con tu dominio"),
    ]
    t0 = 5
    estados = ["Hecho"] * 6 + ["Hecho", "Hecho", "En curso"] + ["Pendiente"] * 13
    for i, (fase, tarea, tool, check) in enumerate(tasks):
        r = t0 + i
        la.cell(row=r, column=1, value=i + 1)
        la.cell(row=r, column=2, value=fase)
        la.cell(row=r, column=3, value=tarea).alignment = WRAP
        la.cell(row=r, column=4, value=tool)
        la.cell(row=r, column=5, value=check).alignment = WRAP
        inp(la.cell(row=r, column=6), estados[i])
        la.cell(row=r, column=7, value=f'=IF(F{r}="Hecho",1,0)')
        for col in range(1, 8):
            la.cell(row=r, column=col).border = BOX
        la.row_dimensions[r].height = 28
    tl_ = t0 + len(tasks) - 1
    dv_st = DataValidation(type="list", formula1='"Pendiente,En curso,Hecho,No aplica"', allow_blank=False)
    la.add_data_validation(dv_st)
    dv_st.add(f"F{t0}:F{tl_}")
    la.conditional_formatting.add(f"A{t0}:G{tl_}", FormulaRule(formula=[f'$F{t0}="Hecho"'], fill=PatternFill("solid", fgColor="D7F2EA")))
    la.conditional_formatting.add(f"A{t0}:G{tl_}", FormulaRule(formula=[f'$F{t0}="En curso"'], fill=PatternFill("solid", fgColor="FFF2CC")))
    ra = tl_ + 2
    la.cell(row=ra, column=3, value="Avance (sin contar «No aplica»)").font = BOLD
    c = la.cell(row=ra, column=7, value=f'=IF(COUNTA(F{t0}:F{tl_})-COUNTIF(F{t0}:F{tl_},"No aplica")=0,0,SUM(G{t0}:G{tl_})/(COUNTA(F{t0}:F{tl_})-COUNTIF(F{t0}:F{tl_},"No aplica")))')
    c.number_format, c.font = PCT, BOLD
    LA_AV = f"Lanzamiento!G{ra}"
    la.freeze_panes = "C5"

    # ── 7 · Dashboard ─────────────────────────────────────
    da = wb.create_sheet("Dashboard")
    title(da, "Dashboard semanal", "Cada lunes: visitas de Umami y solicitudes de Supabase (vista solicitudes_por_semana).")
    header(da, 4, ["Semana (lunes)", "Visitas", "Solicitudes", "Conversión", "Citas", "Cierre", "Ingresos estimados"], [16, 11, 12, 12, 9, 10, 18])
    weeks = [
        ("2026-12-07", 140, 3, 1), ("2026-12-14", 190, 5, 2), ("2026-12-21", 160, 4, 2), ("2026-12-28", 120, 3, 1),
        ("2027-01-04", 260, 9, 4), ("2027-01-11", 310, 10, 4), ("2027-01-18", 290, 8, 3), ("2027-01-25", 340, 12, 5),
    ]
    d0 = 5
    for i, (wk, v, s, ct) in enumerate(weeks):
        r = d0 + i
        inp(da.cell(row=r, column=1), wk)
        inp(da.cell(row=r, column=2), v, "#,##0")
        inp(da.cell(row=r, column=3), s, "0")
        da.cell(row=r, column=4, value=f'=IF(B{r}=0,"",C{r}/B{r})').number_format = PCT
        inp(da.cell(row=r, column=5), ct, "0")
        da.cell(row=r, column=6, value=f'=IF(C{r}=0,"",E{r}/C{r})').number_format = PCT
        da.cell(row=r, column=7, value=f"=E{r}*Supuestos!$B$7").number_format = EUR
        for col in range(1, 8):
            da.cell(row=r, column=col).border = BOX
    dl = d0 + len(weeks) - 1
    dt = dl + 1
    da.cell(row=dt, column=1, value="TOTAL").font = BOLD
    for col, f, fmt in ((2, f"=SUM(B{d0}:B{dl})", "#,##0"), (3, f"=SUM(C{d0}:C{dl})", "0"),
                        (4, f'=IF(B{dt}=0,"",C{dt}/B{dt})', PCT), (5, f"=SUM(E{d0}:E{dl})", "0"),
                        (6, f'=IF(C{dt}=0,"",E{dt}/C{dt})', PCT), (7, f"=SUM(G{d0}:G{dl})", EUR)):
        c = da.cell(row=dt, column=col, value=f)
        c.number_format, c.font, c.fill = fmt, BOLD, TOTAL
    da.cell(row=dt, column=1).fill = TOTAL
    k0 = dt + 2
    kpis = [
        ("Conversión media", f"=D{dt}", PCT, "Objetivo: Supuestos!B5"),
        ("Objetivo de conversión", "=Supuestos!B5", PCT, ""),
        ("¿Por encima del objetivo?", f'=IF(D{dt}="","",IF(D{dt}>=Supuestos!B5,"Sí","No"))', None, ""),
        ("Coste de herramientas / mes (Lanzamiento)", f"=Costes!H{CO_TOT}", EUR, ""),
        ("Coste por solicitud real (8 semanas)", f'=IF(C{dt}=0,"",Costes!H{CO_TOT}*8/4.33/C{dt})', EUR, "Coste de 8 semanas / solicitudes"),
        ("Avance del lanzamiento", f"={LA_AV}", PCT, ""),
    ]
    for i, (lab, f, fmt, note) in enumerate(kpis):
        r = k0 + i
        da.cell(row=r, column=1, value=lab).font = BOLD
        da.merge_cells(start_row=r, start_column=1, end_row=r, end_column=3)
        c = da.cell(row=r, column=4, value=f)
        c.font = Font(bold=True, size=12, color=BRAND)
        if fmt:
            c.number_format = fmt
        da.cell(row=r, column=5, value=note).font = NOTE
    lc = LineChart()
    lc.title = "Solicitudes y citas por semana"
    lc.add_data(Reference(da, min_col=3, max_col=3, min_row=4, max_row=dl), titles_from_data=True)
    lc.add_data(Reference(da, min_col=5, max_col=5, min_row=4, max_row=dl), titles_from_data=True)
    lc.set_categories(Reference(da, min_col=1, min_row=d0, max_row=dl))
    lc.height, lc.width = 8, 18
    da.add_chart(lc, "I4")
    bc = BarChart()
    bc.title = "Visitas por semana"
    bc.add_data(Reference(da, min_col=2, max_col=2, min_row=4, max_row=dl), titles_from_data=True)
    bc.set_categories(Reference(da, min_col=1, min_row=d0, max_row=dl))
    bc.height, bc.width = 8, 18
    da.add_chart(bc, "I22")

    for w in wb.worksheets:
        w.sheet_view.showGridLines = False
    wb.save(path)


# ── PDF: SOP ───────────────────────────────────────────────
def build_pdf(path: Path) -> None:
    ss = getSampleStyleSheet()
    ink = colors.HexColor("#2A2320")
    brand = colors.HexColor("#9C4A24")
    soft = colors.HexColor("#FBEFE8")
    H1 = ParagraphStyle("h1", parent=ss["Title"], fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=ink, alignment=0, spaceAfter=4)
    H2 = ParagraphStyle("h2", parent=ss["Heading2"], fontName="Helvetica-Bold", fontSize=13, leading=16, textColor=brand, spaceBefore=10, spaceAfter=4)
    P = ParagraphStyle("p", parent=ss["BodyText"], fontName="Helvetica", fontSize=9.5, leading=13, textColor=ink)
    S = ParagraphStyle("s", parent=P, fontSize=8, leading=10.5, textColor=colors.HexColor("#6B5D55"))
    C = ParagraphStyle("c", parent=P, fontName="Courier", fontSize=8, leading=10.5, backColor=colors.HexColor("#F4EFEA"), borderPadding=4)
    TB = ParagraphStyle("tb", parent=P, fontSize=8.5, leading=11)

    def table(rows, widths, head=True):
        data = [[Paragraph(str(c), TB) for c in r] for r in rows]
        t = Table(data, colWidths=widths, repeatRows=1 if head else 0)
        st = [("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#E2D6CE")), ("VALIGN", (0, 0), (-1, -1), "TOP"),
              ("LEFTPADDING", (0, 0), (-1, -1), 4), ("RIGHTPADDING", (0, 0), (-1, -1), 4)]
        if head:
            st += [("BACKGROUND", (0, 0), (-1, 0), soft)]
        t.setStyle(TableStyle(st))
        return t

    def check(items):
        return table([["[  ]", i] for i in items], [10 * mm, 160 * mm], head=False)

    story = [
        Paragraph("SOP · Publicar y blindar una web hecha con IA", H1),
        Paragraph("45 MIN CHALLENGE · Crea una web profesional con IA · ActiveXRemote. Caso de ejemplo ficticio: Pausa (pausa-fisio.com). "
                  "Datos de herramientas comprobados el 2 de diciembre de 2026; las interfaces cambian, sigue siempre lo que te muestre la pantalla.", S),
        Spacer(1, 6),
        Paragraph("0 · Para qué sirve", H2),
        Paragraph("Es el procedimiento que sigue una agencia antes de entregar una web: control de calidad, dominio, seguridad de datos, SEO técnico, "
                  "medición y textos legales. Imprímelo o rellénalo en pantalla y no publiques hasta tener todas las casillas marcadas.", P),

        Paragraph("1 · Control de calidad antes de publicar", H2),
        check([
            "Las 6 rutas abren sin errores: /, /servicios, /sobre, /contacto, /privacidad, /aviso-legal.",
            "Ningún [PENDIENTE] visible salvo en las páginas legales que aún revisa tu asesoría.",
            "Ni testimonios, ni cifras, ni logotipos de clientes, ni titulaciones que no puedas demostrar.",
            "Un solo H1 por página; todos los campos del formulario con etiqueta; foco visible al tabular.",
            "En un móvil de 390 x 844 px el botón principal se ve sin hacer scroll.",
            "Formulario: envío correcto, envío sin consentimiento bloqueado, email mal escrito bloqueado.",
            "Enlaces del pie y de la casilla de privacidad funcionan.",
        ]),

        Paragraph("2 · Dominio y DNS (Lovable + Cloudflare)", H2),
        Paragraph("Comprar: Cloudflare > Domain Registration > Register Domains. Cloudflare vende a precio de coste, pero no ofrece .es: "
                  "si quieres .es, cómpralo en un registrador que lo venda (p. ej. OVHcloud) y usa estos mismos registros.", P),
        Paragraph("Conectar: en Lovable, More > Domains > Connect domain (requiere plan de pago). Lovable te enseña los valores exactos: "
                  "cópialos tal cual, los de esta tabla son de referencia.", P),
        Spacer(1, 4),
        table([
            ["Tipo", "Nombre", "Valor", "Proxy (Cloudflare)", "Para qué"],
            ["A", "@", "185.158.133.1", "DNS only (nube gris)", "Dominio raíz pausa-fisio.com"],
            ["A", "www", "185.158.133.1", "DNS only (nube gris)", "www.pausa-fisio.com"],
            ["TXT", "_lovable", "lovable_verify=... (cópialo de Lovable)", "No aplica", "Verificar que el dominio es tuyo"],
        ], [14 * mm, 20 * mm, 56 * mm, 34 * mm, 46 * mm]),
        Spacer(1, 4),
        Paragraph("Borra antes cualquier registro A, AAAA o CNAME antiguo de @ y www. La propagación puede tardar hasta 72 horas; en Lovable usa "
                  "el menú de tres puntos > Check again. Cuando esté activo: Set as primary, y que www redirija al raíz (o al revés).", P),
        check([
            "Registros creados con la nube gris (DNS only).",
            "Lovable muestra el dominio como activo y primario.",
            "https:// funciona en el raíz y en www, con candado.",
        ]),

        Paragraph("3 · Seguridad de los datos (Supabase)", H2),
        Paragraph("Región del proyecto en la UE (p. ej. Central EU (Frankfurt)). Ejecuta supabase-solicitudes.sql en SQL Editor y después "
                  "las tres pruebas del final del archivo. Resultado esperado:", P),
        table([
            ["Prueba", "Qué hace", "Resultado correcto"],
            ["A", "El público inserta con consentimiento", "Success"],
            ["B", "El público inserta sin consentimiento", "new row violates row-level security policy"],
            ["C", "El público intenta leer la tabla", "permission denied for table solicitudes"],
        ], [16 * mm, 74 * mm, 80 * mm]),
        Spacer(1, 4),
        Paragraph("Comprobación desde fuera, con la clave publishable (sb_publishable_...). Debe devolver un error 401 o 403, nunca filas:", P),
        Paragraph("curl -i 'https://TU-REF.supabase.co/rest/v1/solicitudes?select=*' -H 'apikey: sb_publishable_TU_CLAVE'", C),
        Spacer(1, 4),
        check([
            "RLS activado (candado) y una sola política: INSERT para anon con consentimiento = true.",
            "En el código sólo aparece la clave publishable. Ninguna sb_secret_ ni JWT service_role.",
            "Lovable > More > Security: escaneo sin hallazgos críticos.",
            "Contraseña de la base de datos guardada en un gestor de contraseñas, no en el chat.",
        ]),

        Paragraph("4 · SEO técnico", H2),
        table([
            ["Elemento", "Objetivo", "Cómo se comprueba"],
            ["Title", "30-60 caracteres, único por página", "Hoja Sitemap-SEO del planificador"],
            ["Meta description", "120-155 caracteres, con la acción", "Hoja Sitemap-SEO"],
            ["Open Graph", "og:title, og:description, og:image 1200 x 630", "Pega la URL en un chat de WhatsApp o LinkedIn"],
            ["sitemap.xml y robots.txt", "En la raíz del dominio", "tudominio.com/sitemap.xml abre"],
            ["Search Console", "Propiedad de dominio verificada por DNS (TXT)", "Sitemaps > estado Correcto"],
            ["PageSpeed móvil", "90 o más en rendimiento y accesibilidad", "pagespeed.web.dev"],
        ], [34 * mm, 66 * mm, 70 * mm]),
        Spacer(1, 4),
        Paragraph("Las webs de Lovable son aplicaciones React que se pintan en el navegador. Google las indexa, pero tarda más: envía el sitemap "
                  "el mismo día y pide la indexación de la home en Search Console > Inspección de URLs.", P),

        Paragraph("5 · Medición sin cookies (Umami Cloud)", H2),
        Paragraph("Umami no usa cookies ni guarda datos personales, así que no necesitas banner de consentimiento sólo por la analítica. "
                  "Si añades Google Analytics, píxeles de anuncios o vídeos incrustados, sí: consulta la Guía sobre el uso de las cookies de la AEPD.", P),
        check([
            "Settings > Websites > Add website con tu dominio; script en el &lt;head&gt;.",
            "Realtime muestra tu visita desde el móvil.",
            "Evento solicitud_enviada al enviar el formulario (y cta_hero al pulsar el botón del inicio).",
            "Cada lunes: visitas y solicitudes al Dashboard del planificador.",
        ]),

        Paragraph("6 · Textos legales (orientativo, no es asesoría)", H2),
        Paragraph("Aviso legal (LSSI, art. 10): nombre o razón social, NIF, domicilio, email, datos registrales si es sociedad y, en profesiones "
                  "reguladas, colegio, número de colegiado y título. Política de privacidad (RGPD, art. 13): responsable, finalidad, base jurídica, "
                  "conservación, encargados (Supabase, hosting, analítica), transferencias fuera del EEE y derechos, con la AEPD como autoridad. "
                  "Si en el formulario pueden llegar datos de salud, pide expresamente que no se detallen y revisa el caso con un profesional "
                  "de protección de datos. Las plantillas privacidad.html y aviso-legal.html del ZIP son un punto de partida, no un texto final.", P),

        Paragraph("7 · Mantenimiento", H2),
        table([
            ["Cada", "Tarea"],
            ["Semana", "Revisar solicitudes nuevas y cambiar su estado (contactada, cita, descartada). Copiar KPI al Dashboard."],
            ["Semana", "Si la web no ha tenido envíos: entrar en Supabase. Los proyectos Free se pausan tras 1 semana sin actividad."],
            ["Mes", "Exportar la tabla a CSV (Table Editor > Export) como copia de seguridad."],
            ["Mes", "Pasar el Security scan de Lovable y PageSpeed."],
            ["Trimestre", "Revisar precios y textos; borrar solicitudes antiguas según tu política (consulta del final del SQL)."],
        ], [24 * mm, 146 * mm]),
        Spacer(1, 8),
        Paragraph("Este documento es formativo. No es asesoría legal, fiscal ni técnica individual: confirma los textos legales con un profesional y "
                  "sigue siempre la documentación oficial de cada herramienta.", S),
    ]

    def footer(canvas, doc):
        canvas.saveState()
        canvas.setFont("Helvetica", 7.5)
        canvas.setFillColor(colors.HexColor("#6B5D55"))
        canvas.drawString(18 * mm, 10 * mm, "ActiveXRemote · 45 MIN CHALLENGE · SOP publicar y blindar tu web · caso de ejemplo ficticio")
        canvas.drawRightString(192 * mm, 10 * mm, f"Página {doc.page}")
        canvas.restoreState()

    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm,
                            title="SOP · Publicar y blindar una web hecha con IA", author="ActiveXRemote")
    doc.build(story, onFirstPage=footer, onLaterPages=footer)


def build_zip(path: Path) -> None:
    src = HERE / "plantilla-web"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(src.iterdir()):
            if f.is_file() and not f.name.startswith("."):
                z.write(f, f"plantilla-web-pausa/{f.name}")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    build_xlsx(OUT / "planificador-web-pausa.xlsx")
    build_zip(OUT / "plantilla-web-pausa.zip")
    shutil.copyfile(HERE / "supabase-solicitudes.sql", OUT / "supabase-solicitudes.sql")
    shutil.copyfile(HERE / "prompts-lovable-pausa.md", OUT / "prompts-lovable-pausa.md")
    build_pdf(OUT / "sop-publicar-web.pdf")
    for f in sorted(OUT.iterdir()):
        print(f"{f.stat().st_size:>8}  {f.name}")


if __name__ == "__main__":
    main()
