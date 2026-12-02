#!/usr/bin/env python3
"""
Descargables del challenge «Pon precio a tus servicios como un profesional».

Escribe en private/challenges/precios-servicios/:
  - modelo-precios-estudio-brio.xlsx      Modelo de costes, coste por hora, niveles, escenarios y dashboard
  - propuesta-tres-niveles-estudio-brio.docx  Propuesta con tres niveles + condiciones orientativas
  - guion-llamada-y-objeciones.pdf        Guion de la llamada de propuesta y respuestas a objeciones
  - prompts-consultor-precios.md          Instrucciones del Proyecto de ChatGPT + cadena de prompts
  - pagina-precios-estudio-brio.zip       Página de precios lista para Netlify Drop

El caso es inventado: «Estudio Brío», estudio de una persona que diseña marca y
web para pequeños negocios en remoto, y su cliente de ejemplo «Horno Lumbre».
Las cifras fiscales son ilustrativas: confírmalas con tu gestoría.

Uso:  python3 scripts/challenges/precios-servicios/build.py
"""

from __future__ import annotations

import io
import math
import zipfile
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "precios-servicios"
OUT.mkdir(parents=True, exist_ok=True)

# ── Datos del ejemplo (los mismos que enseña el vídeo) ─────────────────────
COSTS = [
    ("Software de diseño y web (Adobe, Figma, Framer, Workspace)", 95, "Suma de tus suscripciones mensuales. Las anuales, divididas entre 12."),
    ("Coworking e internet", 140, "Si trabajas en casa, pon la parte proporcional de internet y luz."),
    ("Gestoría", 65, "Cuota mensual de tu asesoría."),
    ("Cuota de autónomos (ilustrativa)", 320, "Depende de tus rendimientos netos: consulta la tabla de la Seguridad Social."),
    ("Seguro de responsabilidad civil", 25, "Prima anual / 12."),
    ("Formación y libros", 45, "Cursos, libros, eventos."),
    ("Amortización del equipo", "=2400/36", "Portátil y pantalla de 2.400 € que te duran 3 años (36 meses)."),
    ("Marketing (dominio, web, anuncios)", 60, "Lo que gastas al mes en conseguir clientes."),
]
TASKS = [
    ("Briefing y descubrimiento", 2, 3, 4, "Llamada de arranque, cuestionario y resumen escrito."),
    ("Investigación y moodboard", 2, 3, 4, "Competencia, referencias y dirección visual."),
    ("Logotipo y variantes", 6, 6, 8, "Propuesta principal, versión horizontal, icono y monocromo."),
    ("Paleta y tipografías", 1.5, 1.5, 2, "Colores con códigos y tipografías con licencia."),
    ("Guía de marca", 2, 4, 6, "1 página (Esencial), 6 páginas (Profesional), 12 páginas (Completo)."),
    ("Web de 5 páginas en Framer", 0, 16, 20, "Inicio, servicios, sobre, contacto y una página extra."),
    ("Textos de la web", 0, 3, 4, "Revisión y adaptación de los textos del cliente."),
    ("Plantillas para redes", 0, 0, 6, "10 plantillas editables en Canva."),
    ("Formación para editar la web", 0, 1, 2, "Sesión grabada para que el cliente sea autónomo."),
    ("Soporte durante 3 meses", 0, 0, 9, "Hasta 3 h al mes de cambios pequeños."),
    ("Rondas de revisión (2 incluidas)", 2, 4, 6, "Las rondas incluidas se presupuestan aquí, no se regalan."),
]
TIERS = ["Esencial", "Profesional", "Completo"]
FINAL_PRICES = [1490, 3950, 6900]

# ── Estilo de la hoja ──────────────────────────────────────────────────────
INK = "1D1A24"
VIOLET = "5B4BF5"
ORANGE = "E0702E"
F_TITLE = Font(name="Calibri", size=16, bold=True, color=INK)
F_SUB = Font(name="Calibri", size=10, italic=True, color="6C6880")
F_HEAD = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_SEC = Font(name="Calibri", size=11, bold=True, color=VIOLET)
F_BOLD = Font(name="Calibri", size=11, bold=True, color=INK)
F_NOTE = Font(name="Calibri", size=10, color="6C6880")
FILL_HEAD = PatternFill("solid", fgColor=INK)
FILL_SEC = PatternFill("solid", fgColor="EDEBFD")
FILL_IN = PatternFill("solid", fgColor="FFF2CC")  # Celdas de entrada
FILL_KEY = PatternFill("solid", fgColor="FDE9DC")  # Resultado clave
FILL_TOTAL = PatternFill("solid", fgColor="F1F1F6")
THIN = Side(style="thin", color="D9D6E6")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
PCT = "0.0%"
HRS = '0.0 "h"'


def title(ws, text: str, sub: str) -> None:
    ws["A1"] = text
    ws["A1"].font = F_TITLE
    ws["A2"] = sub
    ws["A2"].font = F_SUB


def section(ws, row: int, text: str, cols: int = 3) -> None:
    ws.cell(row=row, column=1, value=text).font = F_SEC
    for c in range(1, cols + 1):
        ws.cell(row=row, column=c).fill = FILL_SEC


def header(ws, row: int, labels: list[str]) -> None:
    for i, l in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=l)
        c.font = F_HEAD
        c.fill = FILL_HEAD
        c.alignment = Alignment(horizontal="center" if i > 1 else "left", vertical="center")


def put(ws, ref: str, value, fmt: str | None = None, fill=None, bold=False, note: str | None = None, note_col: str = "C"):
    c = ws[ref]
    c.value = value
    if fmt:
        c.number_format = fmt
    if fill is not None:
        c.fill = fill
    c.border = BOX
    if bold:
        c.font = F_BOLD
    if note:
        n = ws[f"{note_col}{c.row}"]
        n.value = note
        n.font = F_NOTE
        n.alignment = Alignment(wrap_text=True, vertical="center")
    return c


def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ──────────────────────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 110
    ws["B1"] = "Modelo de precios en tres niveles · Estudio Brío (caso de ejemplo)"
    ws["B1"].font = F_TITLE
    ws["B2"] = "ActiveXRemote · 45 MIN CHALLENGE · Pon precio a tus servicios como un profesional"
    ws["B2"].font = F_SUB
    lines = [
        ("CÓMO SE USA", True),
        ("1. Supuestos: cambia SOLO las celdas amarillas por tus datos (gastos, sueldo neto, tiempo y política de precios).", False),
        ("2. Coste: no se toca. Te da el total que tienes que cubrir cada mes y tu coste por hora (tu suelo).", False),
        ("3. Niveles: cambia las horas de cada tarea (amarillo) y escribe tu PRECIO FINAL en la fila 21. La fila 23 te avisa si un nivel queda por debajo del margen objetivo.", False),
        ("4. Escenarios: mira qué pasa con un 15 % más de horas o con un descuento, y cuántos proyectos al mes necesitas.", False),
        ("5. Dashboard: el resumen para pegar en tu propuesta y para revisar cada trimestre.", False),
        ("", False),
        ("COLORES", True),
        ("Amarillo = dato tuyo (entrada). Gris = cálculo. Naranja = resultado clave. No borres filas: las fórmulas apuntan a celdas concretas.", False),
        ("", False),
        ("GOOGLE SHEETS", True),
        ("sheets.new → Archivo → Importar → Subir → este archivo → «Reemplazar hoja de cálculo». Las fórmulas se traducen solas a tu idioma (SUM → SUMA, CEILING → MULTIPLO.SUPERIOR).", False),
        ("Si prefieres Excel: ábrelo tal cual. Si lo abres en Numbers, revisa la pestaña Escenarios: el gráfico puede cambiar de aspecto.", False),
        ("", False),
        ("AVISO", True),
        ("Las cifras de cuota de autónomos, IRPF, IVA y retenciones son ILUSTRATIVAS. Dependen de tu actividad, tus rendimientos y tu comunidad autónoma.", False),
        ("Confírmalas con tu gestoría. Tablas oficiales: seg-social.es (Bases y tipos de cotización de autónomos) y sede.agenciatributaria.gob.es (IRPF e IVA).", False),
        ("Estudio Brío y Horno Lumbre son inventados: no son clientes ni marcas reales de ActiveXRemote.", False),
    ]
    for i, (txt, strong) in enumerate(lines, start=4):
        c = ws.cell(row=i, column=2, value=txt)
        c.font = F_SEC if strong else Font(name="Calibri", size=11, color=INK)
        c.alignment = Alignment(wrap_text=True, vertical="top")
    ws["B12"].fill = FILL_IN

    # ── Supuestos ──────────────────────────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    s.column_dimensions["A"].width = 58
    s.column_dimensions["B"].width = 16
    s.column_dimensions["C"].width = 70
    title(s, "Supuestos · Estudio Brío (ejemplo)", "Celdas amarillas = tus datos. El resto se calcula solo.")
    section(s, 4, "GASTOS FIJOS AL MES (media de los últimos 3 meses)")
    for i, (label, v, note) in enumerate(COSTS):
        r = 5 + i
        s[f"A{r}"] = label
        put(s, f"B{r}", v, EUR, FILL_IN, note=note)
    s["A13"] = "Total gastos fijos"
    s["A13"].font = F_BOLD
    put(s, "B13", "=SUM(B5:B12)", EUR, FILL_TOTAL, bold=True, note="Lo que te cuesta el negocio aunque no factures nada.")

    section(s, 15, "SUELDO E IMPUESTOS")
    s["A16"] = "Sueldo neto que quieres cobrar al mes"
    put(s, "B16", 2400, EUR, FILL_IN, note="Lo que quieres que llegue a tu cuenta personal cada mes.")
    s["A17"] = "Tipo efectivo de IRPF estimado"
    put(s, "B17", 0.22, PCT, FILL_IN, note="Ilustrativo. Pide a tu gestoría tu tipo medio del último año (no el marginal).")
    s["A18"] = "Sueldo bruto necesario (antes de IRPF)"
    put(s, "B18", "=B16/(1-B17)", EUR, FILL_TOTAL, note="Neto / (1 - IRPF). No es neto x 1,22: así se queda corto.")
    s["A19"] = "Colchón para meses flojos e imprevistos"
    put(s, "B19", 0.10, PCT, FILL_IN, note="Sobre gastos + sueldo. Entre 10 % y 20 % según lo estable que sea tu demanda.")

    section(s, 21, "TIEMPO")
    s["A22"] = "Semanas de trabajo al año"
    put(s, "B22", 46, "0", FILL_IN, note="52 menos vacaciones (4) y festivos (~2).")
    s["A23"] = "Días de trabajo por semana"
    put(s, "B23", 5, "0", FILL_IN)
    s["A24"] = "Horas de trabajo por día"
    put(s, "B24", 7, "0.0", FILL_IN)
    s["A25"] = "% de horas que se pueden facturar"
    put(s, "B25", 0.60, PCT, FILL_IN, note="Ventas, emails, facturas y formación no se facturan. 55-65 % es lo normal en un estudio de una persona.")
    s["A26"] = "Horas facturables al mes"
    put(s, "B26", "=B22*B23*B24*B25/12", HRS, FILL_KEY, bold=True, note="No son 160. Con estos datos, Brío factura unas 80 h al mes.")

    section(s, 28, "POLÍTICA DE PRECIOS")
    s["A29"] = "Margen objetivo sobre el precio"
    put(s, "B29", 0.35, PCT, FILL_IN, note="Beneficio de la empresa por encima de tu sueldo. Entre 30 % y 45 % es lo habitual en servicios.")
    s["A30"] = "Redondear precios hacia arriba a múltiplos de"
    put(s, "B30", 50, EUR0, FILL_IN, note="10, 50 o 100 €.")
    s["A31"] = "IVA"
    put(s, "B31", 0.21, PCT, FILL_IN, note="Tipo general en España (ilustrativo; confirma el de tu servicio).")
    s["A32"] = "Retención de IRPF en factura"
    put(s, "B32", 0, PCT, FILL_IN, note="0 % si tu actividad es empresarial o facturas a particulares; 15 % (7 % los primeros años) si es profesional y facturas a empresas. Confírmalo.")
    s["A33"] = "Gestión y coordinación sobre las horas de tarea"
    put(s, "B33", 0.15, PCT, FILL_IN, note="Emails, llamadas y entregas que nadie apunta. Entre 10 % y 20 %.")
    s["A34"] = "Horas de una ronda de revisión extra"
    put(s, "B34", 3, "0.0", FILL_IN)
    s["A35"] = "Validez de la oferta (días)"
    put(s, "B35", 15, "0", FILL_IN)
    s["A36"] = "Señal al aceptar"
    put(s, "B36", 0.5, PCT, FILL_IN, note="50 % al empezar y 50 % al entregar.")

    dv_pct = DataValidation(type="decimal", operator="between", formula1="0", formula2="0.5", showErrorMessage=True, errorTitle="Fuera de rango", error="Escribe un porcentaje entre 0 % y 50 %.")
    dv_fact = DataValidation(type="decimal", operator="between", formula1="0.3", formula2="0.9", showErrorMessage=True, errorTitle="Fuera de rango", error="Entre 30 % y 90 %. Nadie factura el 100 % de sus horas.")
    dv_margin = DataValidation(type="decimal", operator="between", formula1="0.2", formula2="0.6", showErrorMessage=True, errorTitle="Fuera de rango", error="Entre 20 % y 60 %. Por debajo del 20 % no te queda colchón.")
    dv_round = DataValidation(type="list", formula1='"10,50,100"', showDropDown=False)
    dv_ret = DataValidation(type="decimal", operator="between", formula1="0", formula2="0.2", showErrorMessage=True, error="0 %, 7 % o 15 % según tu caso.")
    dv_weeks = DataValidation(type="whole", operator="between", formula1="30", formula2="52", showErrorMessage=True, error="Entre 30 y 52 semanas.")
    for dv, ref in [(dv_pct, "B17"), (dv_pct, "B19"), (dv_pct, "B33"), (dv_fact, "B25"), (dv_margin, "B29"), (dv_round, "B30"), (dv_ret, "B32"), (dv_weeks, "B22")]:
        s.add_data_validation(dv)
        dv.add(ref)

    # ── Coste ──────────────────────────────────────────────────────────────
    c = wb.create_sheet("Coste")
    c.column_dimensions["A"].width = 44
    c.column_dimensions["B"].width = 18
    c.column_dimensions["C"].width = 66
    title(c, "Coste · lo que tienes que cubrir cada mes", "No hay nada que escribir aquí: todo sale de Supuestos.")
    header(c, 3, ["Concepto", "€ al mes", "Cómo se calcula"])
    rows = [
        ("Gastos fijos", "=Supuestos!B13", EUR, "Supuestos!B13"),
        ("Sueldo bruto necesario", "=Supuestos!B18", EUR, "Supuestos!B18"),
        ("Subtotal", "=B4+B5", EUR, "Gastos + sueldo bruto"),
        ("Colchón para meses flojos", "=B6*Supuestos!B19", EUR, "Subtotal x colchón"),
        ("Total a cubrir al mes", "=B6+B7", EUR, "Lo mínimo que tiene que entrar cada mes"),
        ("Horas facturables al mes", "=Supuestos!B26", HRS, "Supuestos!B26"),
        ("Coste por hora (tu suelo)", "=B8/B9", EUR, "Total / horas facturables. Por debajo, pierdes dinero."),
        ("Precio por hora mínimo con margen", "=B10/(1-Supuestos!B29)", EUR, "Coste / (1 - margen). Solo para ti: no se enseña al cliente."),
        ("Ingresos anuales necesarios", "=B8*12", EUR0, "Total al mes x 12"),
        ("Facturación mensual objetivo (con margen)", "=B8/(1-Supuestos!B29)", EUR0, "Lo que deberías facturar al mes para cumplir el margen"),
    ]
    for i, (label, f, fmt, how) in enumerate(rows):
        r = 4 + i
        c[f"A{r}"] = label
        key = r in (8, 10)
        put(c, f"B{r}", f, fmt, FILL_KEY if key else FILL_TOTAL, bold=key)
        c[f"C{r}"] = how
        c[f"C{r}"].font = F_NOTE
        if key:
            c[f"A{r}"].font = F_BOLD

    # ── Niveles ────────────────────────────────────────────────────────────
    n = wb.create_sheet("Niveles")
    n.column_dimensions["A"].width = 40
    for col in "BCD":
        n.column_dimensions[col].width = 16
    n.column_dimensions["E"].width = 62
    title(n, "Niveles · horas, coste, precio y margen", "Amarillo: horas de cada tarea y tu precio final (fila 21).")
    header(n, 3, ["Tarea", *TIERS, "Qué entrega"])
    for i, (task, e, p, cmp_, note) in enumerate(TASKS):
        r = 4 + i
        n[f"A{r}"] = task
        for col, v in zip("BCD", (e, p, cmp_)):
            put(n, f"{col}{r}", v, "0.0", FILL_IN)
        n[f"E{r}"] = note
        n[f"E{r}"].font = F_NOTE
    calc = [
        (15, "Subtotal horas de tarea", "=SUM({c}4:{c}14)", HRS, FILL_TOTAL),
        (16, "Gestión y coordinación", "={c}15*Supuestos!$B$33", HRS, FILL_TOTAL),
        (17, "Horas totales", "={c}15+{c}16", HRS, FILL_TOTAL),
        (18, "Coste", "={c}17*Coste!$B$10", EUR, FILL_TOTAL),
        (19, "Precio mínimo con margen", "={c}18/(1-Supuestos!$B$29)", EUR, FILL_TOTAL),
        (20, "Precio sugerido (redondeado)", "=CEILING({c}19,Supuestos!$B$30)", EUR0, FILL_TOTAL),
        (21, "PRECIO FINAL (sin IVA)", None, EUR0, FILL_IN),
        (22, "Margen real", "=({c}21-{c}18)/{c}21", PCT, FILL_KEY),
        (23, "Control", '=IF({c}22>=Supuestos!$B$29,"OK","Sube el precio o recorta alcance")', "@", FILL_TOTAL),
        (24, "Precio con IVA", "={c}21*(1+Supuestos!$B$31)", EUR, FILL_TOTAL),
        (25, "Retención de IRPF", "={c}21*Supuestos!$B$32", EUR, FILL_TOTAL),
        (26, "Total a cobrar", "={c}24-{c}25", EUR, FILL_TOTAL),
        (27, "Señal al aceptar", "={c}26*Supuestos!$B$36", EUR, FILL_TOTAL),
        (28, "Precio por hora implícito (no se enseña)", "={c}21/{c}17", EUR, FILL_TOTAL),
    ]
    for r, label, f, fmt, fill in calc:
        n[f"A{r}"] = label
        n[f"A{r}"].font = F_BOLD if r in (17, 21, 22) else Font(name="Calibri", size=11, color=INK)
        for j, col in enumerate("BCD"):
            v = FINAL_PRICES[j] if f is None else f.format(c=col)
            put(n, f"{col}{r}", v, fmt, fill, bold=r in (21, 22))
    n["E21"] = "Tu decisión: igual o por encima del sugerido. Termina en 90 o en 50, no en 00 exacto si quieres que parezca calculado."
    n["E21"].font = F_NOTE
    n["E22"] = "Se pone en rojo si queda por debajo del margen objetivo."
    n["E22"].font = F_NOTE
    n["A30"] = "Precio de una ronda de revisión extra"
    n["A30"].font = F_BOLD
    put(n, "B30", "=CEILING(Supuestos!B34*Coste!B10/(1-Supuestos!B29),10)", EUR0, FILL_KEY, bold=True)
    n["E30"] = "Horas de una ronda x coste por hora, con margen, redondeado a 10 €."
    n["E30"].font = F_NOTE
    n.conditional_formatting.add("B22:D22", CellIsRule(operator="lessThan", formula=["Supuestos!$B$29"], fill=PatternFill("solid", fgColor="F8D7DA"), font=Font(color="B3261E", bold=True)))
    n.freeze_panes = "B4"

    # ── Escenarios ─────────────────────────────────────────────────────────
    e = wb.create_sheet("Escenarios")
    e.column_dimensions["A"].width = 46
    for col in "BCDE":
        e.column_dimensions[col].width = 16
    e.column_dimensions["F"].width = 26
    e.column_dimensions["G"].width = 12
    title(e, "Escenarios · ¿aguanta tu margen?", "Cambia G4 y G5 (amarillo) para probar otros sustos.")
    header(e, 3, ["Margen por escenario", *TIERS])
    e["F4"] = "Horas de más (revisiones)"
    put(e, "G4", 0.15, PCT, FILL_IN)
    e["F5"] = "Descuento que te piden"
    put(e, "G5", 0.10, PCT, FILL_IN)
    scen = [
        (4, "Base", "=Niveles!{c}22"),
        (5, "Con horas de más", "=(Niveles!{c}21-Niveles!{c}18*(1+$G$4))/Niveles!{c}21"),
        (6, "Con descuento", "=(Niveles!{c}21*(1-$G$5)-Niveles!{c}18)/(Niveles!{c}21*(1-$G$5))"),
        (7, "Con horas de más y descuento", "=(Niveles!{c}21*(1-$G$5)-Niveles!{c}18*(1+$G$4))/(Niveles!{c}21*(1-$G$5))"),
    ]
    for r, label, f in scen:
        e[f"A{r}"] = label
        for col in "BCD":
            put(e, f"{col}{r}", f.format(c=col), PCT, FILL_TOTAL)
    e["A8"] = "Precio para mantener el margen con horas de más"
    e["A8"].font = F_BOLD
    for col in "BCD":
        put(e, f"{col}8", f"=CEILING(Niveles!{col}18*(1+$G$4)/(1-Supuestos!$B$29),Supuestos!$B$30)", EUR0, FILL_KEY, bold=True)
    e.conditional_formatting.add("B4:D7", CellIsRule(operator="lessThan", formula=["Supuestos!$B$29"], fill=PatternFill("solid", fgColor="F8D7DA"), font=Font(color="B3261E")))

    section(e, 10, "MES TIPO: ¿cuántos proyectos necesitas?", cols=5)
    header(e, 11, ["Concepto", *TIERS, "Total"])
    e["A12"] = "Proyectos al mes"
    for col, v in zip("BCD", (1, 1, 0)):
        put(e, f"{col}12", v, "0.0", FILL_IN)
    e["A13"] = "Ingresos (sin IVA)"
    e["A14"] = "Horas usadas"
    for col in "BCD":
        put(e, f"{col}13", f"={col}12*Niveles!{col}21", EUR0, FILL_TOTAL)
        put(e, f"{col}14", f"={col}12*Niveles!{col}17", HRS, FILL_TOTAL)
    put(e, "E13", "=SUM(B13:D13)", EUR0, FILL_TOTAL, bold=True)
    put(e, "E14", "=SUM(B14:D14)", HRS, FILL_TOTAL, bold=True)
    tail = [
        (15, "Capacidad (horas facturables)", "=Supuestos!B26", HRS),
        (16, "Ocupación", "=E14/E15", PCT),
        (17, "Total a cubrir al mes", "=Coste!B8", EUR0),
        (18, "Resultado del mes (ingresos - total a cubrir)", "=E13-E17", EUR0),
        (19, "Estado", '=IF(E16>1,"No cabe: sube precios o haz menos proyectos",IF(E18>=0,"Cubres el mes","No cubres el mes"))', "@"),
    ]
    for r, label, f, fmt in tail:
        e[f"A{r}"] = label
        put(e, f"E{r}", f, fmt, FILL_KEY if r in (18, 19) else FILL_TOTAL, bold=r in (18, 19))
    dv_proj = DataValidation(type="decimal", operator="between", formula1="0", formula2="10", showErrorMessage=True, error="Entre 0 y 10 proyectos al mes.")
    e.add_data_validation(dv_proj)
    dv_proj.add("B12:D12")
    dv_g = DataValidation(type="decimal", operator="between", formula1="0", formula2="0.6")
    e.add_data_validation(dv_g)
    dv_g.add("G4:G5")

    ch = BarChart()
    ch.type = "col"
    ch.title = "Margen por nivel y escenario"
    ch.y_axis.title = "Margen"
    ch.y_axis.numFmt = "0%"
    ch.y_axis.majorGridlines = None
    data = Reference(e, min_col=2, max_col=4, min_row=3, max_row=7)
    cats = Reference(e, min_col=1, min_row=4, max_row=7)
    ch.add_data(data, titles_from_data=True)
    ch.set_categories(cats)
    ch.height = 8
    ch.width = 18
    e.add_chart(ch, "A22")

    # ── Dashboard ──────────────────────────────────────────────────────────
    d = wb.create_sheet("Dashboard")
    d.column_dimensions["A"].width = 34
    for col in "BCD":
        d.column_dimensions[col].width = 18
    title(d, "Dashboard · Estudio Brío (ejemplo)", "Revísalo cada trimestre y antes de enviar una propuesta.")
    kpis = [
        (4, "Total a cubrir al mes", "=Coste!B8", EUR0),
        (5, "Horas facturables al mes", "=Supuestos!B26", HRS),
        (6, "Coste por hora", "=Coste!B10", EUR),
        (7, "Ronda de revisión extra", "=Niveles!B30", EUR0),
        (8, "Validez de la oferta (días)", "=Supuestos!B35", "0"),
    ]
    for r, label, f, fmt in kpis:
        d[f"A{r}"] = label
        d[f"A{r}"].font = F_BOLD
        put(d, f"B{r}", f, fmt, FILL_KEY, bold=True)
    header(d, 10, ["Nivel", "Coste", "Precio final", "Margen"])
    for i, col in enumerate("BCD"):
        r = 11 + i
        d[f"A{r}"] = f"=Niveles!{col}3"
        put(d, f"B{r}", f"=Niveles!{col}18", EUR0, FILL_TOTAL)
        put(d, f"C{r}", f"=Niveles!{col}21", EUR0, FILL_TOTAL, bold=True)
        put(d, f"D{r}", f"=Niveles!{col}22", PCT, FILL_TOTAL)
    d["A14"] = "Total si vendes uno de cada"
    d["A14"].font = F_BOLD
    put(d, "B14", "=SUM(B11:B13)", EUR0, FILL_TOTAL, bold=True)
    put(d, "C14", "=SUM(C11:C13)", EUR0, FILL_TOTAL, bold=True)
    put(d, "D14", "=(C14-B14)/C14", PCT, FILL_TOTAL, bold=True)
    bc = BarChart()
    bc.type = "col"
    bc.title = "Coste y precio por nivel"
    bc.y_axis.numFmt = '#,##0 "€"'
    bc.y_axis.majorGridlines = None
    bc.add_data(Reference(d, min_col=2, max_col=3, min_row=10, max_row=13), titles_from_data=True)
    bc.set_categories(Reference(d, min_col=1, min_row=11, max_row=13))
    bc.height = 8
    bc.width = 18
    d.add_chart(bc, "F3")

    for sh in (s, c, n, e, d):
        sh.sheet_view.showGridLines = False
    s.sheet_properties.tabColor = "F2C94C"
    n.sheet_properties.tabColor = "F2C94C"
    d.sheet_properties.tabColor = ORANGE
    wb.active = 1

    path = OUT / "modelo-precios-estudio-brio.xlsx"
    wb.save(path)
    return path


# ── Cálculo en Python (para comprobar y para los demás documentos) ─────────
def numbers() -> dict:
    fixed = sum(v if isinstance(v, (int, float)) else 2400 / 36 for _, v, _ in COSTS)
    gross = 2400 / (1 - 0.22)
    total = (fixed + gross) * 1.10
    hours = 46 * 5 * 7 * 0.60 / 12
    hourly = total / hours
    tiers = []
    for j, name in enumerate(TIERS):
        sub = sum(t[1 + j] for t in TASKS)
        h = sub * 1.15
        cost = h * hourly
        mn = cost / 0.65
        price = FINAL_PRICES[j]
        tiers.append(dict(name=name, sub=sub, hours=h, cost=cost, min=mn, rounded=math.ceil(mn / 50) * 50, price=price, margin=(price - cost) / price, iva=price * 1.21))
    extra = math.ceil(3 * hourly / 0.65 / 10) * 10
    return dict(fixed=fixed, gross=gross, total=total, hours=hours, hourly=hourly, tiers=tiers, extra=extra)


def eur(x: float, dec: bool = False) -> str:
    s = f"{x:,.2f}" if dec else f"{round(x):,}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".") + " €"


# ── Propuesta (.docx) ──────────────────────────────────────────────────────
def build_docx(N: dict) -> Path:
    from docx import Document
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Pt, RGBColor, Cm

    doc = Document()
    sec = doc.sections[0]
    sec.left_margin = sec.right_margin = Cm(2.2)
    sec.top_margin = sec.bottom_margin = Cm(2)
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)

    def shade(cell, hex_):
        tcPr = cell._tc.get_or_add_tcPr()
        shd = OxmlElement("w:shd")
        shd.set(qn("w:val"), "clear")
        shd.set(qn("w:color"), "auto")
        shd.set(qn("w:fill"), hex_)
        tcPr.append(shd)

    def h(text, level=1):
        p = doc.add_heading(text, level=level)
        for r in p.runs:
            r.font.color.rgb = RGBColor(0x1D, 0x1A, 0x24)
        return p

    def para(text, bold=False, italic=False, size=None, color=None):
        p = doc.add_paragraph()
        r = p.add_run(text)
        r.bold, r.italic = bold, italic
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = RGBColor.from_string(color)
        return p

    def bullets(items):
        for it in items:
            doc.add_paragraph(it, style="List Bullet")

    # Cuadro de uso
    box = doc.add_table(rows=1, cols=1)
    box.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = box.rows[0].cells[0]
    shade(cell, "FFF2CC")
    cell.text = ""
    p = cell.paragraphs[0]
    r = p.add_run("CÓMO USAR ESTA PLANTILLA (borra este cuadro antes de enviarla)")
    r.bold = True
    for line in [
        "1. Sustituye todo lo que está [entre corchetes] y los datos de Horno Lumbre por los de tu cliente.",
        "2. Los precios salen de la pestaña Niveles de modelo-precios-estudio-brio.xlsx (fila 21). No los cambies aquí sin cambiarlos allí.",
        "3. Sube el .docx a PandaDoc (Documents → + New → Upload) y arrastra los campos Signature y Date en la página de aceptación.",
        "4. Envíatela primero a ti para ver cómo la recibe el cliente.",
        "Estudio Brío y Horno Lumbre son un ejemplo inventado. Las condiciones son orientativas: revísalas con un profesional antes de usarlas.",
    ]:
        cell.add_paragraph(line)
    doc.add_paragraph()

    t = doc.add_paragraph()
    r = t.add_run("ESTUDIO BRÍO")
    r.bold = True
    r.font.size = Pt(11)
    r.font.color.rgb = RGBColor(0xE0, 0x70, 0x2E)
    t.add_run("   ·   Marca y web para pequeños negocios   ·   hola@estudiobrio.example").font.size = Pt(9)
    title_p = doc.add_paragraph()
    tr = title_p.add_run("Propuesta para Horno Lumbre: tu marca lista para vender encargos online")
    tr.bold = True
    tr.font.size = Pt(22)
    para("Preparada para: Marta Ibáñez, Horno Lumbre (Valencia) · Fecha: [fecha] · Válida 15 días · Ref. BRIO-2026-014", size=9, color="6C6880")

    h("1. Lo que nos contaste", 2)
    bullets([
        "Horno Lumbre lleva 6 años en el barrio y el 30 % de las ventas de fin de semana llegan por WhatsApp, sin orden.",
        "La marca actual es un logotipo antiguo que no se lee en el móvil ni en las cajas de encargo.",
        "Quieres que los clientes encarguen tartas y pan de masa madre online y lo recojan en tienda.",
    ])
    h("2. El objetivo", 2)
    para("Que en 6 semanas Horno Lumbre tenga una marca coherente en tienda, cajas y redes, y una web donde se entienda qué se puede encargar y cómo.")

    h("3. Tres formas de trabajar", 2)
    rows = [
        ("", "Esencial", "Profesional (recomendado)", "Completo"),
        ("Para quién", "Si solo necesitas verte profesional ya.", "Si quieres empezar a recibir encargos online.", "Si quieres olvidarte durante tres meses."),
        ("Incluye", "Logotipo y variantes · Paleta y tipografías · Guía de marca de 1 página", "Todo lo del Esencial · Guía de 6 páginas · Web de 5 páginas en Framer · Textos revisados · 1 h de formación", "Todo lo del Profesional · Guía de 12 páginas · 10 plantillas para redes · 3 meses de soporte (3 h/mes)"),
        ("No incluye", "Web ni plantillas", "Plantillas para redes ni soporte mensual", "Fotografía de producto"),
        ("Rondas de revisión", "2", "2", "2 + soporte"),
        ("Plazo", "2 semanas", "5 semanas", "6 semanas + 3 meses"),
        ("Precio (sin IVA)", eur(N["tiers"][0]["price"]), eur(N["tiers"][1]["price"]), eur(N["tiers"][2]["price"])),
        ("Precio con IVA (21 %)", eur(N["tiers"][0]["iva"], True), eur(N["tiers"][1]["iva"], True), eur(N["tiers"][2]["iva"], True)),
    ]
    tb = doc.add_table(rows=len(rows), cols=4)
    tb.style = "Table Grid"
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            cl = tb.cell(i, j)
            cl.text = val
            for pp in cl.paragraphs:
                for rr in pp.runs:
                    rr.font.size = Pt(9.5)
                    if i == 0 or j == 0 or i >= 6:
                        rr.bold = True
            if i == 0:
                shade(cl, "1D1A24")
                for pp in cl.paragraphs:
                    for rr in pp.runs:
                        rr.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
            elif j == 2:
                shade(cl, "FDE9DC")
    doc.add_paragraph()
    para("Los precios no incluyen IVA salvo en la última fila. Brío factura sin retención de IRPF en este ejemplo; si tu actividad es profesional y facturas a empresas, añade la línea de retención.", italic=True, size=8.5, color="6C6880")

    h("4. Cómo seguimos", 2)
    for i, s_ in enumerate([
        "Eliges el nivel y aceptas esta propuesta con tu firma electrónica.",
        f"Pagas la señal del 50 % con el enlace de pago ({eur(N['tiers'][1]['iva'] / 2, True)} en el Profesional, IVA incluido).",
        "Llamada de arranque de 45 minutos esa misma semana y empezamos en 7 días.",
    ], start=1):
        doc.add_paragraph(f"{i}. {s_}")

    h("5. Calendario (nivel Profesional)", 2)
    cal = [("Semana 1", "Briefing, investigación y moodboard"), ("Semanas 2-3", "Logotipo, paleta, tipografías y guía"), ("Semanas 3-5", "Web en Framer, textos y formación"), ("Semana 5", "Publicación y entrega de archivos")]
    tc = doc.add_table(rows=len(cal), cols=2)
    tc.style = "Table Grid"
    for i, (a, b) in enumerate(cal):
        tc.cell(i, 0).text = a
        tc.cell(i, 1).text = b

    h("6. Condiciones", 2)
    bullets([
        f"Rondas de revisión: 2 incluidas por entregable. Una ronda extra cuesta {eur(N['extra'])} + IVA.",
        "Forma de pago: 50 % al aceptar y 50 % a la entrega, por tarjeta o transferencia. Facturas emitidas con sistema de facturación verificable.",
        "Plazo: empieza a contar cuando se recibe la señal y el material del cliente (textos, fotos, accesos).",
        "Cambios de alcance: cualquier tarea fuera de la tabla se presupuesta aparte antes de hacerla.",
        "Validez: 15 días desde la fecha de la propuesta.",
    ])

    h("7. Aceptación", 2)
    para("Nivel elegido: ☐ Esencial   ☐ Profesional   ☐ Completo")
    para("Nombre y cargo: ______________________________")
    para("Firma: ______________________________   Fecha: ______________")
    para("(En PandaDoc, sustituye estas líneas por los campos Signature y Date asignados al rol Client.)", italic=True, size=8.5, color="6C6880")

    doc.add_page_break()
    h("Anexo · Condiciones generales de servicio (orientativas)", 1)
    p = para("AVISO: texto orientativo para un estudio de una persona en España. No es asesoramiento jurídico. Revísalo con un abogado o tu gestoría antes de usarlo, sobre todo los apartados de propiedad intelectual, protección de datos y cancelación.", bold=True, size=9, color="B3261E")
    clauses = [
        ("1. Objeto", "Estas condiciones regulan los servicios de diseño de marca y web descritos en la propuesta aceptada. Lo que no aparece en la tabla de niveles no está incluido."),
        ("2. Revisiones", "Cada entregable incluye el número de rondas indicado. Una ronda es una lista única de cambios enviada por escrito. Las rondas adicionales se facturan al precio indicado en la propuesta."),
        ("3. Pagos", "50 % al aceptar y 50 % a la entrega. Los pagos pendientes más de 15 días después del vencimiento pausan el trabajo y pueden devengar el interés de demora legal aplicable."),
        ("4. Material del cliente", "El cliente aporta textos, imágenes y accesos en un plazo de 5 días hábiles desde el arranque, y garantiza que tiene derechos sobre ellos."),
        ("5. Propiedad intelectual", "Con el pago completo, el cliente recibe los derechos de explotación de los diseños finales para su actividad. Las propuestas descartadas, los bocetos y las herramientas propias del estudio siguen siendo del estudio. El estudio puede mostrar el trabajo en su portafolio salvo que se pacte lo contrario por escrito."),
        ("6. Cancelación", "Si el cliente cancela después de empezar, la señal no se devuelve y se factura el trabajo hecho que la supere. Si cancela el estudio, devuelve la parte no ejecutada."),
        ("7. Protección de datos", "Cada parte trata los datos personales de la otra solo para ejecutar el servicio y conforme al RGPD. Si el estudio accede a datos de clientes de Horno Lumbre (por ejemplo, en formularios de la web), se firmará un contrato de encargo del tratamiento."),
        ("8. Responsabilidad", "La responsabilidad del estudio se limita al importe cobrado por el servicio. El estudio no responde de los resultados comerciales de la marca o de la web."),
        ("9. Legislación", "Se aplica la legislación española. Las partes intentarán resolver cualquier desacuerdo de forma amistosa antes de acudir a los tribunales del domicilio del cliente cuando este sea consumidor."),
    ]
    for head, body in clauses:
        pp = doc.add_paragraph()
        rr = pp.add_run(head + ". ")
        rr.bold = True
        pp.add_run(body)
    for pgp in doc.paragraphs:
        pgp.alignment = pgp.alignment or WD_ALIGN_PARAGRAPH.LEFT

    path = OUT / "propuesta-tres-niveles-estudio-brio.docx"
    doc.save(path)
    return path


# ── Guion de llamada y objeciones (.pdf) ───────────────────────────────────
def build_pdf(N: dict) -> Path:
    from reportlab.lib import colors
    from reportlab.lib.enums import TA_LEFT
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
    from reportlab.lib.units import mm
    from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

    path = OUT / "guion-llamada-y-objeciones.pdf"
    ss = getSampleStyleSheet()
    ink = colors.HexColor("#1D1A24")
    vio = colors.HexColor("#5B4BF5")
    org = colors.HexColor("#E0702E")
    H1 = ParagraphStyle("h1", parent=ss["Heading1"], fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=ink, spaceAfter=4)
    H2 = ParagraphStyle("h2", parent=ss["Heading2"], fontName="Helvetica-Bold", fontSize=13, leading=16, textColor=vio, spaceBefore=10, spaceAfter=4)
    B = ParagraphStyle("b", parent=ss["BodyText"], fontName="Helvetica", fontSize=9.5, leading=13, textColor=ink, alignment=TA_LEFT)
    S = ParagraphStyle("s", parent=B, fontSize=8, leading=10.5, textColor=colors.HexColor("#6C6880"))
    C = ParagraphStyle("c", parent=B, fontSize=8.8, leading=11.5)
    CB = ParagraphStyle("cb", parent=C, fontName="Helvetica-Bold")

    def tbl(data, widths, head_bg=ink):
        HW = ParagraphStyle("hw", parent=CB, textColor=colors.white)
        rows = [[Paragraph(str(x), HW if i == 0 else C) for x in r] for i, r in enumerate(data)]
        t = Table(rows, colWidths=widths, repeatRows=1)
        t.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), head_bg),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6E6")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F6F5FB")]),
            ("LEFTPADDING", (0, 0), (-1, -1), 5),
            ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ]))
        return t

    p = N["tiers"]
    story = [
        Paragraph("ActiveXRemote · 45 MIN CHALLENGE · Pon precio a tus servicios", S),
        Paragraph("Guion de la llamada de propuesta y respuestas a objeciones", H1),
        Paragraph(f"Caso de ejemplo: Estudio Brío presenta a Horno Lumbre tres niveles: Esencial {eur(p[0]['price'])}, Profesional {eur(p[1]['price'])} (recomendado) y Completo {eur(p[2]['price'])}, sin IVA. Cambia nombres y cifras por los tuyos.", B),
        Paragraph("Regla de oro: nunca bajes el precio sin quitar alcance. Si cedes margen a la primera, el cliente aprende que el precio era negociable.", B),
        Paragraph("1. La llamada de 30 minutos, minuto a minuto", H2),
        tbl([
            ["Minuto", "Qué haces", "Frase de ejemplo"],
            ["0-3", "Contexto y permiso", "«Te cuento cómo lo veo y al final eliges tú. ¿Te parece que repasemos primero lo que me contaste?»"],
            ["3-12", "Diagnóstico: que el cliente diga el problema con sus palabras", "«¿Cuántos encargos te llegan por WhatsApp un sábado? ¿Qué pasa con los que se pierden?»"],
            ["12-15", "Cuantifica el coste de no hacer nada", "«Si se pierden 5 encargos de 30 € cada fin de semana, son unos 600 € al mes.»"],
            ["15-22", "Presenta los tres niveles empezando por el COMPLETO (ancla) y termina en el recomendado", "«La mayoría de negocios como el tuyo eligen el Profesional, porque es el que te deja vendiendo online.»"],
            ["22-27", "Objeciones: escucha, pregunta, responde (ver tabla)", "«¿Qué es lo que te hace dudar exactamente?»"],
            ["27-30", "Cierre con siguiente paso y fecha", "«Te envío la propuesta para firmar hoy. Si firmas antes del viernes, empezamos el lunes 14.»"],
        ], [16 * mm, 62 * mm, 92 * mm]),
        Paragraph("2. Preguntas de diagnóstico que justifican el precio", H2),
    ]
    for q in [
        "¿Qué tiene que pasar en los próximos 3 meses para que digas que esto ha valido la pena?",
        "¿Cuánto vendes hoy por encargo y cuánto te gustaría vender?",
        "¿Quién va a mantener la web cuando la entregue? ¿Cuántas horas a la semana tiene esa persona?",
        "¿Has trabajado antes con alguien de diseño? ¿Qué salió bien y qué no?",
        "¿Hay una fecha que importe (una campaña, la Navidad, una apertura)?",
        "¿Quién más decide? ¿Necesita ver la propuesta antes de firmar?",
    ]:
        story.append(Paragraph("• " + q, B))
    story.append(Paragraph("3. Objeciones y respuestas (sin bajar el precio)", H2))
    story.append(tbl([
        ["Objeción", "Qué suele significar", "Respuesta", "Si hay que ajustar"],
        ["«Es caro»", "No ve el valor o no le cabe en la caja", "«¿Caro comparado con qué? Si recuperas 5 encargos por semana, el Profesional se paga en unos 6 meses.»", "Ofrece el Esencial ahora y la web en un segundo proyecto."],
        ["«Me lo pienso»", "Falta información o falta urgencia", "«Claro. ¿Qué parte quieres pensar: el alcance, el precio o el momento?»", "Propón una fecha de respuesta y envía resumen escrito."],
        ["«Otra persona lo hace por la mitad»", "Compara precio, no alcance", "«Puede ser. Compara qué incluye: rondas, web publicada, formación y soporte. Te dejo la tabla.»", "Nunca igualar: quita la web o la guía extendida."],
        ["«¿Me haces un descuento?»", "Prueba de negociación", "«El precio está calculado para que el proyecto salga bien. Lo que sí puedo es ajustar el alcance.»", "Pago único por adelantado a cambio de 1 ronda extra, no de dinero."],
        ["«No tengo presupuesto ahora»", "Problema de caja", "«¿Te ayudaría dividirlo en tres pagos: 40 %, 30 % y 30 %?»", "Cambia calendario de pagos, no el total."],
        ["«Solo quiero el logo»", "Quiere el nivel más bajo", "«Perfecto, eso es el Esencial. Incluye también paleta y una guía para que se use bien.»", "Venta del Esencial: no lo rebajes."],
        ["«¿Cuántas horas son?»", "Quiere comparar por hora", "«Trabajo por resultados cerrados, no por horas: así tú sabes el precio final desde el principio.»", "No des el precio por hora (está en la hoja solo para ti)."],
        ["«Lo tengo que consultar»", "Hay otra persona que decide", "«¿Quieres que hagamos 15 minutos los tres para resolver dudas?»", "Agenda la llamada antes de colgar."],
    ], [30 * mm, 33 * mm, 62 * mm, 45 * mm], head_bg=org))
    story.append(Paragraph("4. Frases que te restan", H2))
    story.append(tbl([
        ["En vez de…", "Di…"],
        ["«Es que mis precios son un poco altos…»", "«Este es el precio del nivel Profesional.» (y silencio)"],
        ["«Si te parece caro, lo podemos ver»", "«¿Qué parte del alcance quieres revisar?»"],
        ["«Te lo hago por X horas»", "«Te entrego la marca, la web y la formación.»"],
        ["«Me da igual el nivel que elijas»", "«Para lo que me contaste, te recomiendo el Profesional.»"],
    ], [80 * mm, 90 * mm]))
    story.append(Paragraph("5. Seguimiento por email", H2))
    story.append(KeepTogether([
        Paragraph("<b>A las 48 horas</b> · Asunto: Tu propuesta de marca y web", B),
        Paragraph("Hola, Marta: te dejo de nuevo el enlace a la propuesta. Si quieres, la repasamos en 10 minutos mañana a las 10:00 o a las 17:00. La propuesta es válida hasta el [fecha].", B),
        Spacer(1, 4),
        Paragraph("<b>A los 7 días</b> · Asunto: ¿Lo dejamos para más adelante?", B),
        Paragraph("Hola, Marta: no quiero llenarte el correo. Si ahora no es el momento, dímelo y lo retomamos en enero. Si sigues interesada, firma la propuesta y te reservo el hueco del lunes 14.", B),
    ]))
    story.append(Spacer(1, 10))
    story.append(Paragraph("Estudio Brío y Horno Lumbre son un caso inventado. Las cifras son de ejemplo. Envía emails solo a personas que te han pedido la propuesta (RGPD).", S))

    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=16 * mm, title="Guion de llamada y objeciones · Estudio Brío", author="ActiveXRemote")
    doc.build(story)
    return path


# ── Prompts (.md) ──────────────────────────────────────────────────────────
def build_md(N: dict) -> Path:
    p = N["tiers"]
    md = f"""# Consultor de precios · instrucciones y prompts

ActiveXRemote · 45 MIN CHALLENGE · Pon precio a tus servicios como un profesional

Caso de ejemplo inventado: Estudio Brío (marca y web para pequeños negocios) y su cliente Horno Lumbre.

## 1. Crea el Proyecto en ChatGPT

1. chatgpt.com → barra lateral → **Proyectos** → **Nuevo proyecto** → nombre: `Precios · <tu negocio>`.
2. Icono de los tres puntos del proyecto → **Instrucciones** → pega el bloque de la sección 2.
3. **Añadir archivos** → sube `modelo-precios-estudio-brio.xlsx` (con TUS datos) y, si la tienes, tu web o tu catálogo en PDF.
4. Todos los chats que abras dentro del proyecto usan esas instrucciones y esos archivos.

> En Claude es igual: **Projects → Create project → Set project instructions** y añade los archivos en *Project knowledge*.

## 2. Instrucciones del proyecto (copia y pega)

```
Eres consultor/a de precios para profesionales y estudios pequeños que venden servicios a distancia.
Trabajas con el archivo modelo-precios-estudio-brio.xlsx del proyecto:
- Pestaña Coste: B10 es el coste por hora. Nunca propongas un precio por debajo de Niveles fila 19 (precio mínimo con margen).
- Pestaña Niveles: columnas B, C y D son los niveles Esencial, Profesional y Completo; fila 21 es el precio final.
Reglas:
1. Hablas de resultados y entregables, nunca de horas ni de precio por hora delante del cliente.
2. Siempre tres niveles. El del medio es el recomendado; el tercero hace de ancla.
3. Si el cliente pide rebaja, propones quitar alcance o cambiar el calendario de pagos, no bajar el precio.
4. Español de España, frases cortas, tono cercano y profesional, sin emojis ni superlativos.
5. Si te falta un dato, pregúntalo antes de inventarlo. No inventes testimonios, cifras de clientes ni logotipos.
6. Las cifras fiscales (IVA, IRPF, cuota de autónomos) son orientativas: recuerda confirmarlas con la gestoría.
```

## 3. Cadena de prompts

### 3.1 Comprueba la hoja
```
Lee la hoja del proyecto. Dime en una tabla: coste por hora, total a cubrir al mes y, para cada nivel, horas totales, coste, precio final y margen.
Señala cualquier nivel con margen por debajo del objetivo de Supuestos!B29 y cualquier tarea con 0 horas que debería tener alguna.
```

### 3.2 Nombres y alcance de los niveles
```
Vendo: [tu servicio]. Cliente ideal: [a quién].
Mis niveles: Esencial {eur(p[0]['price'])}, Profesional {eur(p[1]['price'])} (el que quiero vender), Completo {eur(p[2]['price'])}.
Para cada nivel dame: nombre corto (2 palabras máximo), para quién es (1 frase), qué incluye (4 puntos como máximo, en resultados), qué NO incluye y plazo.
Haz que el Profesional sea la opción evidente para la mayoría. Nada de horas.
```

### 3.3 Objeciones
```
Escribe las 6 objeciones más probables de [cliente ideal] ante estos precios.
Para cada una: qué suele significar, una respuesta honesta de 2 frases sin bajar el precio, y qué alcance quitarías si hay que ajustar.
Formato: tabla.
```

### 3.4 La propuesta para un cliente concreto
```
Cliente: [nombre, negocio, ciudad]. Lo que me contó: [3 puntos de la llamada].
Escribe las secciones 1 (Lo que nos contaste) y 2 (El objetivo) de mi propuesta con sus palabras, en 120 palabras como máximo.
Después, el email de envío (asunto + 80 palabras) con el enlace [enlace de PandaDoc] y una fecha límite.
```

### 3.5 Texto de la página de precios
```
Con los niveles anteriores, escribe los textos de mi página de precios: titular (8 palabras como máximo), subtítulo, las tres tarjetas (nombre, para quién, 4 puntos, nota de lo que no incluye), 5 preguntas frecuentes con respuesta (plazos, revisiones, pagos, qué necesito darte, qué pasa después) y el texto del botón.
```

### 3.6 Revisión trimestral
```
Estos son mis últimos 5 proyectos: [nivel, horas reales, precio cobrado].
Compáralos con las horas de la pestaña Niveles. ¿Qué tareas se me van de horas? ¿Qué nivel debería subir de precio y cuánto, para mantener el margen objetivo?
```

## 4. Antes de dar por buena una respuesta

- ¿Algún precio está por debajo de la fila 19 de Niveles? Si sí, la IA se ha equivocado.
- ¿Ha aparecido la palabra «hora» en lo que verá el cliente? Quítala.
- ¿Ha inventado una cifra, un testimonio o un cliente? Bórralo.

Referencia del ejemplo: coste por hora {eur(N['hourly'], True)}, total a cubrir {eur(N['total'])} al mes, {N['hours']:.1f} h facturables al mes.
"""
    path = OUT / "prompts-consultor-precios.md"
    path.write_text(md, encoding="utf-8")
    return path


# ── Página de precios (.zip) ───────────────────────────────────────────────
def build_zip(N: dict) -> Path:
    p = N["tiers"]
    index = f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- CAMBIA: título y descripción que salen en Google -->
  <title>Precios · Estudio Brío · Marca y web para pequeños negocios</title>
  <meta name="description" content="Tres formas de trabajar: Esencial, Profesional y Completo. Precios cerrados, sin sorpresas.">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip" href="#niveles">Saltar a los precios</a>
  <header class="top">
    <!-- CAMBIA: nombre del negocio y enlace de contacto -->
    <a class="brand" href="#">Estudio <b>Brío</b></a>
    <a class="top__cta" href="#contacto">Reservar llamada</a>
  </header>

  <main>
    <section class="hero">
      <p class="kicker">Marca y web para pequeños negocios</p>
      <!-- CAMBIA: titular (resultado para tu cliente, no lo que haces tú) -->
      <h1>Tu marca lista para vender, en tres formas de trabajar</h1>
      <p class="lead">Precio cerrado desde el primer día. Sabes lo que incluye, lo que no y cuándo lo tienes.</p>
      <div class="vat" role="group" aria-label="Mostrar precios">
        <button type="button" class="vat__btn is-on" data-vat="0" aria-pressed="true">Sin IVA</button>
        <button type="button" class="vat__btn" data-vat="1" aria-pressed="false">Con IVA (21 %)</button>
      </div>
    </section>

    <section id="niveles" class="tiers" aria-label="Niveles y precios">
      <!-- CAMBIA: data-price es el precio SIN IVA de la pestaña Niveles, fila 21 -->
      <article class="tier">
        <h2>Esencial</h2>
        <p class="tier__who">Si solo necesitas verte profesional ya.</p>
        <p class="tier__price"><span data-price="{p[0]['price']}">{eur(p[0]['price'])}</span><small class="tier__vat">sin IVA</small></p>
        <ul>
          <li>Logotipo y sus variantes</li>
          <li>Paleta y tipografías</li>
          <li>Guía de marca de 1 página</li>
          <li>2 rondas de revisión</li>
        </ul>
        <p class="tier__no">No incluye web</p>
        <a class="btn btn--ghost" href="#contacto">Quiero el Esencial</a>
      </article>

      <article class="tier tier--pick">
        <p class="tier__badge">Recomendado</p>
        <h2>Profesional</h2>
        <p class="tier__who">Si quieres empezar a recibir clientes online.</p>
        <p class="tier__price"><span data-price="{p[1]['price']}">{eur(p[1]['price'])}</span><small class="tier__vat">sin IVA</small></p>
        <ul>
          <li>Todo lo del Esencial</li>
          <li>Web de 5 páginas publicada</li>
          <li>Textos de la web revisados</li>
          <li>Formación para editarla tú</li>
        </ul>
        <p class="tier__no">No incluye soporte mensual</p>
        <a class="btn" href="#contacto">Quiero el Profesional</a>
      </article>

      <article class="tier">
        <h2>Completo</h2>
        <p class="tier__who">Si quieres olvidarte durante tres meses.</p>
        <p class="tier__price"><span data-price="{p[2]['price']}">{eur(p[2]['price'])}</span><small class="tier__vat">sin IVA</small></p>
        <ul>
          <li>Todo lo del Profesional</li>
          <li>10 plantillas para redes</li>
          <li>3 meses de cambios y soporte</li>
          <li>Guía de marca de 12 páginas</li>
        </ul>
        <p class="tier__no">No incluye fotografía</p>
        <a class="btn btn--ghost" href="#contacto">Quiero el Completo</a>
      </article>
    </section>

    <section class="steps" aria-label="Cómo seguimos">
      <h2>Cómo seguimos</h2>
      <ol>
        <li><b>Eliges nivel</b> y firmas la propuesta online.</li>
        <li><b>Pagas la señal</b> del 50 % con tarjeta.</li>
        <li><b>Empezamos en 7 días</b> con una llamada de arranque.</li>
      </ol>
    </section>

    <section class="faq" aria-label="Preguntas frecuentes">
      <h2>Preguntas frecuentes</h2>
      <!-- CAMBIA: tus condiciones reales -->
      <details><summary>¿Qué pasa si quiero más cambios?</summary><p>Cada entregable incluye 2 rondas de revisión. Una ronda extra cuesta {eur(N['extra'])} + IVA y te la confirmamos antes de hacerla.</p></details>
      <details><summary>¿Cómo se paga?</summary><p>50 % al aceptar la propuesta y 50 % a la entrega, con tarjeta o transferencia.</p></details>
      <details><summary>¿Cuánto se tarda?</summary><p>Esencial, 2 semanas. Profesional, 5 semanas. Completo, 6 semanas más 3 meses de soporte. El plazo empieza cuando recibimos la señal y tu material.</p></details>
      <details><summary>¿Qué necesitáis de mí?</summary><p>Una llamada de 45 minutos, tus textos (aunque estén en bruto), fotos si las tienes y acceso a tu dominio.</p></details>
      <details><summary>¿Los diseños son míos?</summary><p>Sí: con el pago completo recibes los derechos de uso de los diseños finales para tu negocio.</p></details>
    </section>

    <section id="contacto" class="cta">
      <h2>¿Hablamos 30 minutos?</h2>
      <p>Te digo qué nivel te encaja y te envío la propuesta el mismo día.</p>
      <!-- CAMBIA: tu enlace de reservas (Calendly, Cal.com, Google Calendar) o tu email -->
      <a class="btn btn--big" href="mailto:hola@estudiobrio.example?subject=Quiero%20una%20propuesta">Reservar llamada</a>
    </section>
  </main>

  <footer class="foot">
    <p>Estudio Brío · ejemplo inventado del 45 MIN CHALLENGE de ActiveXRemote. Precios en euros.</p>
  </footer>
  <script src="script.js"></script>
</body>
</html>
"""
    css = """/* Página de precios · Estudio Brío (ejemplo)
   CAMBIA los colores de marca aquí: */
:root {
  --brand: #e0702e;      /* color principal: botones y nivel recomendado */
  --ink: #1d1a24;        /* texto */
  --muted: #6c6677;      /* texto secundario */
  --bg: #fffdf9;         /* fondo */
  --card: #ffffff;
  --line: #ece7e1;
  --ok: #0f9d8a;
  --radius: 16px;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); line-height: 1.5; }
a { color: inherit; }
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 16px; top: 16px; background: #fff; padding: 8px 12px; border-radius: 8px; z-index: 10; }
.top { display: flex; justify-content: space-between; align-items: center; max-width: 1100px; margin: 0 auto; padding: 18px 20px; }
.brand { text-decoration: none; font-size: 18px; }
.brand b { color: var(--brand); }
.top__cta { text-decoration: none; font-weight: 700; padding: 8px 16px; border-radius: 999px; border: 2px solid var(--ink); }
.hero { max-width: 760px; margin: 0 auto; padding: 40px 20px 24px; text-align: center; }
.kicker { margin: 0; font-weight: 700; color: var(--brand); letter-spacing: .04em; text-transform: uppercase; font-size: 13px; }
h1 { margin: 10px 0; font-size: clamp(30px, 5vw, 48px); line-height: 1.08; letter-spacing: -0.03em; }
.lead { color: var(--muted); font-size: 18px; margin: 0 0 22px; }
.vat { display: inline-flex; padding: 4px; border-radius: 999px; background: #f2ece5; }
.vat__btn { border: 0; background: transparent; padding: 8px 16px; border-radius: 999px; font: inherit; font-weight: 600; cursor: pointer; color: var(--muted); }
.vat__btn.is-on { background: #fff; color: var(--ink); box-shadow: 0 2px 8px rgba(0,0,0,.08); }
.vat__btn:focus-visible, .btn:focus-visible, summary:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }
.tiers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; max-width: 1100px; margin: 0 auto; padding: 20px; align-items: start; }
.tier { position: relative; background: var(--card); border: 2px solid var(--line); border-radius: var(--radius); padding: 24px 22px; display: grid; gap: 10px; }
.tier--pick { border-color: var(--brand); box-shadow: 0 18px 40px rgba(224,112,46,.18); transform: translateY(-8px); }
.tier__badge { position: absolute; top: -13px; left: 20px; margin: 0; padding: 3px 12px; border-radius: 999px; background: var(--brand); color: #fff; font-size: 12px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; }
.tier h2 { margin: 0; font-size: 22px; }
.tier__who { margin: 0; color: var(--muted); font-size: 15px; }
.tier__price { margin: 4px 0; font-size: 34px; font-weight: 800; letter-spacing: -0.03em; }
.tier--pick .tier__price { color: var(--brand); }
.tier__vat { display: block; font-size: 13px; font-weight: 500; color: var(--muted); letter-spacing: 0; }
.tier ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.tier li::before { content: "✓ "; color: var(--ok); font-weight: 800; }
.tier__no { margin: 0; font-size: 13px; color: #9a95a6; }
.btn { display: inline-block; text-align: center; text-decoration: none; padding: 12px 18px; border-radius: 999px; background: var(--brand); color: #fff; font-weight: 700; }
.btn--ghost { background: transparent; color: var(--ink); border: 2px solid var(--line); }
.btn--big { padding: 16px 28px; font-size: 18px; }
.steps, .faq, .cta { max-width: 760px; margin: 0 auto; padding: 28px 20px; }
.steps ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; padding: 0; list-style: none; counter-reset: s; }
.steps li { counter-increment: s; background: #f6f1ea; border-radius: 12px; padding: 14px; }
.steps li::before { content: counter(s); display: grid; place-items: center; width: 28px; height: 28px; margin-bottom: 8px; border-radius: 50%; background: var(--ink); color: #fff; font-weight: 800; }
.faq details { border-bottom: 1px solid var(--line); padding: 12px 0; }
.faq summary { cursor: pointer; font-weight: 700; }
.faq p { margin: 8px 0 0; color: var(--muted); }
.cta { text-align: center; }
.foot { text-align: center; color: #9a95a6; font-size: 13px; padding: 30px 20px; }
@media (max-width: 820px) {
  .tiers { grid-template-columns: 1fr; }
  .tier--pick { transform: none; order: -1; } /* En el móvil, el recomendado va primero */
  .steps ol { grid-template-columns: 1fr; }
}
"""
    js = """// Cambia los precios entre «sin IVA» y «con IVA».
// CAMBIA el tipo de IVA si no es el 21 %.
const IVA = 0.21;
const fmt = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });

document.querySelectorAll(".vat__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const withVat = btn.dataset.vat === "1";
    document.querySelectorAll(".vat__btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-price]").forEach((el) => {
      const base = Number(el.dataset.price);
      el.textContent = fmt.format(withVat ? base * (1 + IVA) : base);
    });
    document.querySelectorAll(".tier__vat").forEach((el) => {
      el.textContent = withVat ? "IVA incluido" : "sin IVA";
    });
  });
});
"""
    readme = """Página de precios · Estudio Brío (ejemplo)

1. Descomprime esta carpeta.
2. Cambia los textos marcados con «CAMBIA» en index.html y los colores en styles.css.
3. Publica: arrastra la carpeta a https://app.netlify.com/drop y te da una URL al momento.
   Para que no caduque, crea la cuenta gratuita cuando Netlify te lo pida.
4. Pega la URL en tu propuesta y en tu firma de email.
"""
    path = OUT / "pagina-precios-estudio-brio.zip"
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name, body in [("index.html", index), ("styles.css", css), ("script.js", js), ("LEEME.txt", readme)]:
            z.writestr(f"pagina-precios-estudio-brio/{name}", body)
    path.write_bytes(buf.getvalue())
    return path


if __name__ == "__main__":
    N = numbers()
    for f in (build_xlsx(), build_docx(N), build_pdf(N), build_md(N), build_zip(N)):
        print(f"✓ {f.relative_to(ROOT)} ({f.stat().st_size:,} bytes)")
    print(f"coste/h {N['hourly']:.2f} · total {N['total']:.2f} · h {N['hours']:.1f} · extra {N['extra']}")
    for t in N["tiers"]:
        print(f"  {t['name']}: {t['hours']:.2f} h · coste {t['cost']:.2f} · min {t['min']:.2f} · sug {t['rounded']} · precio {t['price']} · margen {t['margin']:.4f}")
