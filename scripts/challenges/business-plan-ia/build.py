#!/usr/bin/env python3
"""Genera los descargables del challenge «Construye tu Business Plan con IA».

    python3 scripts/challenges/business-plan-ia/build.py

Escribe en private/challenges/business-plan-ia/:
  pista-modelo-financiero-24m.xlsx   modelo de 7 pestañas con fórmulas
  plantilla-plan-de-negocio.docx     plan de 11 secciones con el ejemplo
  prompts-proyecto-claude.md         instrucciones del proyecto + 9 prompts
  registro-hipotesis.csv             las hipótesis a validar, para Sheets
  resumen-ejecutivo-pista.pdf        el one-pager de ejemplo

El caso, «Pista», es un EJEMPLO FICTICIO. Las cifras salen de model.py, que es
la misma cuenta que hacen las fórmulas de la hoja (lo comprueba check.py).
"""

import csv
import os
import sys

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from model import A, MERCADO, MONTHS, NAMES, S, eur, kpis, run, unit  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
OUT = os.path.join(ROOT, "private", "challenges", "business-plan-ia")
os.makedirs(OUT, exist_ok=True)

ROWS = [run(i) for i in range(3)]
K = [kpis(r) for r in ROWS]
U = [unit(i) for i in range(3)]
BASE = 1

# ══════════════════════════════════════════════════════════
#  1 · El modelo financiero (xlsx)
# ══════════════════════════════════════════════════════════
INK = "2C2370"
F_TITLE = Font(name="Arial", size=15, bold=True, color=INK)
F_H = Font(name="Arial", size=10, bold=True, color="FFFFFF")
F_SEC = Font(name="Arial", size=10, bold=True, color=INK)
F_IN = Font(name="Arial", size=10, color="1F4EAA", bold=True)  # entrada: azul
F_LINK = Font(name="Arial", size=10, color="137333")  # enlace a otra pestaña: verde
F_TXT = Font(name="Arial", size=10, color="202124")
F_NOTE = Font(name="Arial", size=9, italic=True, color="6B6880")
F_KPI = Font(name="Arial", size=16, bold=True, color=INK)
FILL_H = PatternFill("solid", fgColor=INK)
FILL_IN = PatternFill("solid", fgColor="DCEBFF")
FILL_SEC = PatternFill("solid", fgColor="EEEBFB")
FILL_TOT = PatternFill("solid", fgColor="F4F3FB")
FILL_KPI = PatternFill("solid", fgColor="FFF4DC")
THIN = Side(style="thin", color="D6D3E6")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EURF = '#,##0 "€";[Red]-#,##0 "€"'
EURF2 = '#,##0.00 "€"'
PCT = "0.0%"
NUM1 = "#,##0.0"
NUM0 = "#,##0"

wb = Workbook()


def title(ws, text, sub=None):
    ws["A1"] = text
    ws["A1"].font = F_TITLE
    if sub:
        ws["A2"] = sub
        ws["A2"].font = F_NOTE


def head(ws, row, labels, col=1):
    for i, l in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=l)
        c.font = F_H
        c.fill = FILL_H
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)


def section(ws, row, text, ncols):
    for c in range(1, ncols + 1):
        ws.cell(row=row, column=c).fill = FILL_SEC
    ws.cell(row=row, column=1, value=text).font = F_SEC


# ── Instrucciones ─────────────────────────────────────────
ws = wb.active
ws.title = "Instrucciones"
title(ws, "Pista · Modelo financiero a 24 meses", "EJEMPLO FICTICIO de ActiveXRemote · 45 MIN CHALLENGE «Construye tu Business Plan con IA»")
lines = [
    ("Cómo se usa", None),
    ("1", "Sube este archivo a Google Sheets: sheets.new → Archivo → Importar → Subir → «Reemplazar hoja de cálculo». También funciona en Excel."),
    ("2", "Cambia SOLO las celdas azules (pestaña Supuestos y Mercado). Todo lo demás son fórmulas: no escribas números encima."),
    ("3", "Elige el escenario activo en Supuestos!B2 (desplegable). Previsión, Unit economics y Dashboard se recalculan."),
    ("4", "Escenarios calcula los tres a la vez: ahí ves si la caja aguanta en el pesimista y cuánto dinero te falta."),
    ("5", "Copia las cifras del Dashboard al plan y al resumen ejecutivo. La IA no escribe números: los lee de aquí."),
    ("Código de colores", None),
    ("Azul", "Supuesto que escribes tú (entrada)."),
    ("Verde", "Dato que viene de otra pestaña."),
    ("Negro", "Fórmula. No la sobrescribas."),
    ("Amarillo", "Indicador clave: lo que va al plan."),
    ("Las pestañas", None),
    ("Supuestos", "Todos los números que pueden cambiar, con su escenario y de dónde sale cada uno."),
    ("Mercado", "TAM, SAM y SOM. El SOM sale de la previsión (de abajo arriba), no de un porcentaje."),
    ("Previsión", "24 meses: embudo, clientes, cuenta de resultados y caja del escenario activo."),
    ("Unit economics", "ARPA, margen, CAC, LTV, LTV/CAC y payback, con semáforo."),
    ("Escenarios", "Pesimista, base y optimista calculados a la vez, con gráfico de caja."),
    ("Dashboard", "Los indicadores y gráficos que copiarás al plan."),
    ("Aviso", None),
    ("!", "Cifras ilustrativas de un negocio inventado. Precios sin IVA. Impuestos, cotizaciones y costes laborales: confírmalos con tu gestoría o asesoría antes de decidir."),
    ("!", "Comisión de cobro tomada de la tarifa pública de Stripe para tarjetas estándar del EEE (stripe.com/es/pricing, 2 dic. 2026): compruébala con tu pasarela."),
]
r = 4
for k, v in lines:
    if v is None:
        r += 1
        ws.cell(row=r, column=1, value=k).font = F_SEC
    else:
        a = ws.cell(row=r, column=1, value=k)
        a.font = Font(name="Arial", size=10, bold=True, color="1F4EAA" if k == "Azul" else "137333" if k == "Verde" else "202124")
        if k == "Azul":
            a.fill = FILL_IN
        if k == "Amarillo":
            a.fill = FILL_KPI
        b = ws.cell(row=r, column=2, value=v)
        b.font = F_TXT
        b.alignment = Alignment(wrap_text=True, vertical="top")
    r += 1
ws.column_dimensions["A"].width = 16
ws.column_dimensions["B"].width = 110

# ── Supuestos ─────────────────────────────────────────────
sp = wb.create_sheet("Supuestos")
title(sp, "Supuestos del modelo · Pista (ejemplo ficticio)")
sp["A2"] = "Escenario activo"
sp["A2"].font = F_SEC
sp["B2"] = "Base"
sp["B2"].font = F_IN
sp["B2"].fill = FILL_IN
sp["B2"].border = BOX
sp["C2"] = "← Elige Pesimista, Base u Optimista"
sp["C2"].font = F_NOTE
sp["A3"] = "Índice del escenario"
sp["A3"].font = F_TXT
sp["B3"] = "=MATCH(B2,$C$5:$E$5,0)"
dv = DataValidation(type="list", formula1='"Pesimista,Base,Optimista"', allow_blank=False, showDropDown=False)
dv.error = "Elige Pesimista, Base u Optimista"
dv.errorTitle = "Escenario"
sp.add_data_validation(dv)
dv.add("B2")
head(sp, 5, ["Supuesto", "En uso", "Pesimista", "Base", "Optimista", "Unidad", "De dónde sale / cómo comprobarlo"])

N = {}  # clave → referencia absoluta a la celda «en uso»
SC = {}  # clave → fila (para los escenarios)
SPEC = [
    ("INGRESOS",),
    ("precio", "Precio por plaza y mes (sin IVA)", EURF, "€/plaza/mes", "Precio de lista. Compáralo con 3 alternativas y pregúntalo en 10 entrevistas."),
    ("plazas", "Plazas medias por empresa cliente", NUM0, "plazas", "Un grupo de 6 por empresa en el piloto. Revísalo con los primeros 5 clientes."),
    ("ini", "Empresas clientes al empezar", NUM0, "empresas", "Pilotos ya firmados antes de lanzar."),
    ("COSTES VARIABLES",),
    ("prof", "Profesorado por plaza y mes", EURF, "€/plaza/mes", "4 clases de 60 min a 30 €/h por grupo de 6 = 120 € / 6 = 20 €."),
    ("plat", "Plataforma y materiales por plaza y mes", EURF, "€/plaza/mes", "Licencia de videollamada y materiales prorrateados."),
    ("com_pct", "Comisión de cobro (%)", PCT, "% ingresos", "Stripe, tarjeta estándar del EEE: 1,5 % + 0,25 € (stripe.com/es/pricing)."),
    ("com_fijo", "Comisión de cobro (fija por cobro)", EURF2, "€/cobro", "Un cobro al mes por empresa cliente."),
    ("ADQUISICIÓN",),
    ("ads", "Presupuesto de anuncios al mes", EURF, "€/mes", "LinkedIn Ads + Google Ads. Fíjalo tú: es una decisión, no un dato."),
    ("cpl", "Coste por lead (CPL)", EURF, "€/lead", "Mídelo en 2 semanas con 300 € de prueba antes de fiarte."),
    ("ld", "Lead → demo", PCT, "%", "Leads que reservan una demo. Sale del CRM tras 30 leads."),
    ("dc", "Demo → cliente", PCT, "%", "Demos que firman. Sale de tus primeras 10 demos."),
    ("ref", "Clientes por referidos y outbound al mes", NUM1, "empresas/mes", "Lo que consigues tú sin anuncios. Sé conservador."),
    ("churn", "Bajas mensuales de empresas (churn)", PCT, "%/mes", "Empresas que cancelan cada mes. 3 % = vida media de 33 meses."),
    ("COSTES FIJOS",),
    ("fund", "Sueldo de la persona fundadora (coste total)", EURF, "€/mes", "Inclúyelo siempre. Confirma cotizaciones con tu gestoría."),
    ("herr", "Herramientas y software", EURF, "€/mes", "CRM, videollamada, web, correo, IA."),
    ("gest", "Gestoría y asesoría", EURF, "€/mes", "Presupuesto de tu gestoría."),
    ("otros", "Otros fijos", EURF, "€/mes", "Seguros, banco, imprevistos."),
    ("EQUIPO",),
    ("hire_mes", "Mes en que se incorpora comercial", NUM0, "mes (1–24)", "Cuando el pipeline lo justifique."),
    ("hire_coste", "Coste de comercial al mes", EURF, "€/mes", "Coste empresa ilustrativo: calcula el tuyo con tu gestoría."),
    ("hire_extra", "Clientes extra al mes por comercial", NUM1, "empresas/mes", "Hipótesis a validar: pídele objetivos por escrito."),
    ("FINANCIACIÓN",),
    ("caja", "Caja inicial (fondos propios)", EURF, "€", "Lo que hay en la cuenta el día 1."),
    ("prestamo", "Préstamo o ronda", EURF, "€", "Escribe aquí el importe si lo pides (ENISA, banco, inversores)."),
    ("prest_mes", "Mes en que entra el préstamo", NUM0, "mes (1–24)", "Los préstamos públicos tardan meses: sé realista."),
    ("colchon", "Colchón mínimo de caja", EURF, "€", "Lo que nunca quieres bajar. Mínimo: 1–2 meses de gastos fijos."),
]
r = 6
for spec in SPEC:
    if len(spec) == 1:
        section(sp, r, spec[0], 7)
        r += 1
        continue
    key, label, fmt, unit_, src = spec
    sp.cell(row=r, column=1, value=label).font = F_TXT
    b = sp.cell(row=r, column=2)
    if key in S:
        b.value = f"=INDEX(C{r}:E{r},$B$3)"
        b.font = Font(name="Arial", size=10, bold=True, color="202124")
        for j, v in enumerate(S[key]):
            c = sp.cell(row=r, column=3 + j, value=v)
            c.font = F_IN
            c.fill = FILL_IN
            c.number_format = fmt
            c.border = BOX
        SC[key] = r
    else:
        b.value = A[key]
        b.font = F_IN
        b.fill = FILL_IN
        b.border = BOX
    b.number_format = fmt
    sp.cell(row=r, column=6, value=unit_).font = F_NOTE
    g = sp.cell(row=r, column=7, value=src)
    g.font = F_NOTE
    g.alignment = Alignment(wrap_text=True, vertical="top")
    N[key] = f"Supuestos!$B${r}"
    r += 1
SP_LAST = r - 1

# validaciones: porcentajes entre 0 y 1, meses entre 1 y 24, importes ≥ 0
dv_pct = DataValidation(type="decimal", operator="between", formula1="0", formula2="1")
dv_pct.error = "Escribe un porcentaje entre 0 % y 100 %"
dv_mes = DataValidation(type="whole", operator="between", formula1="1", formula2="24")
dv_mes.error = "Un mes entre 1 y 24"
dv_pos = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0")
dv_pos.error = "No puede ser negativo"
for dvx in (dv_pct, dv_mes, dv_pos):
    sp.add_data_validation(dvx)
for key, ref in N.items():
    rr = int(ref.split("$")[-1])
    cells = [f"C{rr}", f"D{rr}", f"E{rr}"] if key in S else [f"B{rr}"]
    target = dv_pct if key in ("com_pct", "ld", "dc", "churn") else dv_mes if key in ("hire_mes", "prest_mes") else dv_pos
    for c in cells:
        target.add(c)
for col, w in zip("ABCDEFG", (44, 14, 13, 13, 13, 15, 70)):
    sp.column_dimensions[col].width = w
sp.freeze_panes = "B6"


def n(key):
    return N[key]


# ── Previsión ─────────────────────────────────────────────
pv = wb.create_sheet("Previsión")
title(pv, "Previsión a 24 meses · escenario activo")
pv["A2"] = '="Escenario: "&Supuestos!B2'
pv["A2"].font = F_SEC
MC = [get_column_letter(2 + m) for m in range(1, MONTHS + 1)]  # C..Z
TOT = get_column_letter(3 + MONTHS)  # AA
FIRST, LAST = MC[0], MC[-1]
pv.cell(row=3, column=1, value="Mes").font = F_H
pv.cell(row=3, column=2, value="Unidad").font = F_H
for c in (1, 2):
    pv.cell(row=3, column=c).fill = FILL_H
for i, col in enumerate(MC):
    c = pv[f"{col}3"]
    c.value = i + 1
    c.font = F_H
    c.fill = FILL_H
    c.alignment = Alignment(horizontal="center")
    pv[f"{col}4"] = f"=IF({col}3<=12,1,2)"
    pv[f"{col}4"].font = F_NOTE
    pv[f"{col}4"].alignment = Alignment(horizontal="center")
pv[f"{TOT}3"] = "Total 24 m"
pv[f"{TOT}3"].font = F_H
pv[f"{TOT}3"].fill = FILL_H
pv["A4"] = "Año"
pv["A4"].font = F_NOTE

# (fila, etiqueta, unidad, formato, fórmula(col, prev) | None para sección, ¿total?)
PR = {}


def prow(row, label, unit_, fmt, f, total=False, bold=False):
    PR[label] = row
    pv.cell(row=row, column=1, value=label).font = Font(name="Arial", size=10, bold=bold, color="202124")
    pv.cell(row=row, column=2, value=unit_).font = F_NOTE
    for i, col in enumerate(MC):
        prev = MC[i - 1] if i else None
        c = pv[f"{col}{row}"]
        c.value = f(col, prev)
        c.number_format = fmt
        c.font = Font(name="Arial", size=10, bold=bold, color="202124")
    if total:
        t = pv[f"{TOT}{row}"]
        t.value = f"=SUM({FIRST}{row}:{LAST}{row})"
        t.number_format = fmt
        t.font = Font(name="Arial", size=10, bold=True)
        t.fill = FILL_TOT


def psec(row, text):
    section(pv, row, text, 3 + MONTHS)


psec(6, "EMBUDO")
prow(7, "Leads", "leads", NUM1, lambda c, p: f"={n('ads')}/{n('cpl')}", True)
prow(8, "Demos", "demos", NUM1, lambda c, p: f"={c}7*{n('ld')}", True)
prow(9, "Clientes nuevos", "empresas", NUM1,
     lambda c, p: f"={c}8*{n('dc')}+{n('ref')}+IF({c}$3>={n('hire_mes')},{n('hire_extra')},0)", True, True)
psec(10, "CLIENTES")
prow(11, "Empresas al inicio", "empresas", NUM1, lambda c, p: f"={n('ini')}" if p is None else f"={p}13")
prow(12, "Bajas", "empresas", NUM1, lambda c, p: f"={c}11*{n('churn')}", True)
prow(13, "Empresas al final", "empresas", NUM1, lambda c, p: f"={c}11+{c}9-{c}12", bold=True)
prow(14, "Plazas activas", "plazas", NUM0, lambda c, p: f"={c}13*{n('plazas')}")
psec(15, "CUENTA DE RESULTADOS")
prow(16, "Ingresos (MRR)", "€", EURF, lambda c, p: f"={c}14*{n('precio')}", True, True)
prow(17, "Profesorado", "€", EURF, lambda c, p: f"={c}14*{n('prof')}", True)
prow(18, "Plataforma y materiales", "€", EURF, lambda c, p: f"={c}14*{n('plat')}", True)
prow(19, "Comisiones de cobro", "€", EURF, lambda c, p: f"={c}16*{n('com_pct')}+{c}13*{n('com_fijo')}", True)
prow(20, "Margen bruto", "€", EURF, lambda c, p: f"={c}16-{c}17-{c}18-{c}19", True, True)
prow(21, "Margen bruto %", "%", PCT, lambda c, p: f"=IF({c}16=0,0,{c}20/{c}16)")
prow(22, "Anuncios", "€", EURF, lambda c, p: f"={n('ads')}", True)
prow(23, "Sueldo fundador/a", "€", EURF, lambda c, p: f"={n('fund')}", True)
prow(24, "Herramientas, gestoría y otros", "€", EURF, lambda c, p: f"={n('herr')}+{n('gest')}+{n('otros')}", True)
prow(25, "Equipo comercial", "€", EURF, lambda c, p: f"=IF({c}$3>={n('hire_mes')},{n('hire_coste')},0)", True)
prow(26, "Gastos operativos", "€", EURF, lambda c, p: f"=SUM({c}22:{c}25)", True, True)
prow(27, "Resultado (EBITDA)", "€", EURF, lambda c, p: f"={c}20-{c}26", True, True)
psec(28, "CAJA")
prow(29, "Financiación recibida", "€", EURF, lambda c, p: f"=IF({c}$3={n('prest_mes')},{n('prestamo')},0)", True)
prow(30, "Caja al final del mes", "€", EURF,
     lambda c, p: f"={n('caja')}+{c}27+{c}29" if p is None else f"={p}30+{c}27+{c}29", bold=True)
prow(31, "¿Resultado ≥ 0?", "1 = sí", NUM0, lambda c, p: f"=IF({c}27>=0,1,0)")
for col in MC:
    pv[f"{col}31"].font = F_NOTE

RNG = lambda row: f"{FIRST}{row}:{LAST}{row}"  # noqa: E731
psec(33, "INDICADORES CLAVE (escenario activo)")
KP = {}
kp_rows = [
    ("equilibrio", "Mes de equilibrio (primer resultado ≥ 0)", f'=IFERROR(MATCH(1,{RNG(31)},0),"Más de 24")', NUM0),
    ("caja_min", "Caja mínima", f"=MIN({RNG(30)})", EURF),
    ("mes_caja_min", "Mes de la caja mínima", f"=MATCH(C35,{RNG(30)},0)", NUM0),
    ("financiacion", "Financiación necesaria (con colchón)", f"=MAX(0,{n('colchon')}-C35)", EURF),
    ("ing1", "Ingresos año 1", f"=SUM(C16:N16)", EURF),
    ("ing2", "Ingresos año 2", f"=SUM(O16:Z16)", EURF),
    ("mrr12", "MRR del mes 12", "=N16", EURF),
    ("mrr24", "MRR del mes 24", "=Z16", EURF),
    ("clientes24", "Empresas clientes en el mes 24", "=Z13", NUM1),
    ("res24", "Resultado acumulado 24 meses", f"=SUM({RNG(27)})", EURF),
]
for i, (key, label, f, fmt) in enumerate(kp_rows):
    row = 34 + i
    pv.cell(row=row, column=1, value=label).font = F_TXT
    c = pv.cell(row=row, column=3, value=f)
    c.number_format = fmt
    c.font = Font(name="Arial", size=11, bold=True, color=INK)
    c.fill = FILL_KPI
    KP[key] = f"'Previsión'!$C${row}"
assert pv["C35"].value.startswith("=MIN"), "la caja mínima tiene que estar en C35"
pv.conditional_formatting.add(RNG(30), CellIsRule(operator="lessThan", formula=["0"], fill=PatternFill("solid", fgColor="FCE8E6")))
pv.conditional_formatting.add(RNG(27), CellIsRule(operator="greaterThanOrEqual", formula=["0"], font=Font(color="137333")))
pv.column_dimensions["A"].width = 40
pv.column_dimensions["B"].width = 10
for col in MC:
    pv.column_dimensions[col].width = 10.5
pv.column_dimensions[TOT].width = 13
pv.freeze_panes = "C5"

# ── Mercado ───────────────────────────────────────────────
mk = wb.create_sheet("Mercado", 2)
title(mk, "Mercado · TAM, SAM y SOM", "El SOM no es «el 1 % del mercado»: sale de la previsión (empresas que de verdad puedes captar en 24 meses).")
head(mk, 4, ["Dato", "Valor", "Unidad", "Fuente / cómo comprobarlo"])
mrows = [
    ("Empresas de 20 a 199 asalariados en tu país", MERCADO["empresas"], NUM0, "empresas", "EJEMPLO: sustitúyelo por el dato del INE · DIRCE (empresas por estrato de asalariados, últimos datos).", True),
    ("% que trabaja en remoto o híbrido", MERCADO["remoto"], PCT, "%", "SUPUESTO: compruébalo con 15 entrevistas o una encuesta sectorial con fuente.", True),
    ("% con necesidad de inglés profesional", MERCADO["ingles"], PCT, "%", "SUPUESTO: pregúntalo en las entrevistas («¿perdéis reuniones por el inglés?»).", True),
    ("Plazas medias por empresa", f"={n('plazas')}", NUM0, "plazas", "Viene de Supuestos.", False),
    ("Precio anual por plaza", f"={n('precio')}*12", EURF, "€/año", "Viene de Supuestos.", False),
    ("Valor anual por empresa", "=B8*B9", EURF, "€/año", "Plazas × precio anual.", False),
]
for i, (label, v, fmt, u, src, inp) in enumerate(mrows):
    row = 5 + i
    mk.cell(row=row, column=1, value=label).font = F_TXT
    c = mk.cell(row=row, column=2, value=v)
    c.number_format = fmt
    c.font = F_IN if inp else F_LINK
    if inp:
        c.fill = FILL_IN
        c.border = BOX
    mk.cell(row=row, column=3, value=u).font = F_NOTE
    g = mk.cell(row=row, column=4, value=src)
    g.font = F_NOTE
    g.alignment = Alignment(wrap_text=True)
dv_m = DataValidation(type="decimal", operator="between", formula1="0", formula2="1")
mk.add_data_validation(dv_m)
dv_m.add("B6")
dv_m.add("B7")
head(mk, 12, ["Capa", "Empresas", "€ al año", "Cómo se calcula"])
layers = [
    ("TAM · mercado total", "=B5", "=B13*$B$10", "Todas las empresas del segmento × valor anual."),
    ("SAM · a las que llegas", "=B5*B6*B7", "=B14*$B$10", "TAM × remoto o híbrido × necesidad de inglés."),
    ("SOM · lo que captas en 24 meses", f"={KP['clientes24']}", "=B15*$B$10", "Empresas clientes del mes 24 en Previsión (de abajo arriba)."),
]
for i, (label, e, v, how) in enumerate(layers):
    row = 13 + i
    mk.cell(row=row, column=1, value=label).font = F_SEC
    b = mk.cell(row=row, column=2, value=e)
    b.number_format = NUM0
    b.font = F_LINK if i == 2 else F_TXT
    c = mk.cell(row=row, column=3, value=v)
    c.number_format = EURF
    c.fill = FILL_KPI
    c.font = Font(name="Arial", size=11, bold=True, color=INK)
    mk.cell(row=row, column=4, value=how).font = F_NOTE
mk["A17"] = "SOM como % del SAM"
mk["A17"].font = F_TXT
mk["B17"] = "=IF(B14=0,0,B15/B14)"
mk["B17"].number_format = "0.00%"
mk["B17"].font = Font(name="Arial", size=11, bold=True, color=INK)
mk["D17"] = "Si pasa del 5 % en 24 meses, revisa el embudo: probablemente es demasiado optimista."
mk["D17"].font = F_NOTE
for col, w in zip("ABCD", (44, 16, 16, 80)):
    mk.column_dimensions[col].width = w

# ── Unit economics ────────────────────────────────────────
ue = wb.create_sheet("Unit economics")
title(ue, "Unit economics · lo que gana o pierde cada empresa cliente", "Escenario activo (Supuestos!B2). Reglas orientativas para B2B por suscripción.")
head(ue, 4, ["Indicador", "Valor", "Cómo se calcula", "Lectura"])
urows = [
    ("ARPA · ingreso por empresa y mes", f"={n('plazas')}*{n('precio')}", EURF2, "Plazas × precio.", None),
    ("Coste variable por empresa y mes", f"={n('plazas')}*({n('prof')}+{n('plat')})+B5*{n('com_pct')}+{n('com_fijo')}", EURF2, "Profesorado + plataforma + comisión de cobro.", None),
    ("Margen bruto por empresa y mes", "=B5-B6", EURF2, "ARPA − coste variable.", None),
    ("Margen bruto %", "=IF(B5=0,0,B7/B5)", PCT, "Margen / ARPA.", '=IF(B8>=0.6,"Sano (≥ 60 %)","Bajo: revisa precio o costes")'),
    ("Clientes de pago al mes (embudo)", f"={n('ads')}/{n('cpl')}*{n('ld')}*{n('dc')}", "0.00", "Anuncios / CPL × lead→demo × demo→cliente.", None),
    ("CAC de pago", "=IF(B9=0,0,%s/B9)" % n("ads"), EURF, "Anuncios del mes / clientes que traen.", None),
    ("Vida media del cliente", f"=IF({n('churn')}=0,0,1/{n('churn')})", NUM1, "1 / churn mensual (meses).", None),
    ("LTV · margen de toda la vida", "=B7*B11", EURF, "Margen mensual × vida media.", None),
    ("LTV / CAC", "=IF(B10=0,0,B12/B10)", "0.0", "Cuántas veces recuperas lo que cuesta captar.",
     '=IF(B13>=3,"Sano (≥ 3)",IF(B13>=1,"Ajustado (1–3)","Pierdes dinero (< 1)"))'),
    ("Payback del CAC (meses)", "=IF(B7=0,0,B10/B7)", NUM1, "Meses de margen para recuperar el CAC.",
     '=IF(B14<=12,"Bien (≤ 12 meses)","Largo (> 12 meses)")'),
    ("Empresas para cubrir fijos (sin comercial)", f"=({n('ads')}+{n('fund')}+{n('herr')}+{n('gest')}+{n('otros')})/B7", NUM1, "Gastos operativos / margen por empresa.", None),
    ("Empresas para cubrir fijos (con comercial)", f"=({n('ads')}+{n('fund')}+{n('herr')}+{n('gest')}+{n('otros')}+{n('hire_coste')})/B7", NUM1, "Igual, sumando el coste de comercial.", None),
]
UE = {}
for i, (label, f, fmt, how, read) in enumerate(urows):
    row = 5 + i
    ue.cell(row=row, column=1, value=label).font = F_TXT
    c = ue.cell(row=row, column=2, value=f)
    c.number_format = fmt
    c.font = Font(name="Arial", size=11, bold=True, color=INK)
    if read:
        c.fill = FILL_KPI
        ue.cell(row=row, column=4, value=read).font = F_SEC
    ue.cell(row=row, column=3, value=how).font = F_NOTE
    UE[label] = f"'Unit economics'!$B${row}"
for col, w in zip("ABCD", (44, 16, 46, 30)):
    ue.column_dimensions[col].width = w

# ── Escenarios ────────────────────────────────────────────
es = wb.create_sheet("Escenarios")
title(es, "Escenarios · los tres a la vez", "Usa las columnas C, D y E de Supuestos. Mismo cálculo que Previsión, resumido.")
es.cell(row=3, column=1, value="Mes").font = F_H
es.cell(row=3, column=1).fill = FILL_H
es.cell(row=3, column=2).fill = FILL_H
for i, col in enumerate(MC):
    c = es[f"{col}3"]
    c.value = i + 1
    c.font = F_H
    c.fill = FILL_H
    c.alignment = Alignment(horizontal="center")
SCOL = "CDE"
BLK = {}
for si, name in enumerate(NAMES):
    L = SCOL[si]
    r0 = 5 + si * 8
    section(es, r0, name.upper(), 2 + MONTHS)
    sv = lambda key: f"Supuestos!${L}${SC[key]}"  # noqa: E731
    rows_ = {
        "nuevos": r0 + 1,
        "fin": r0 + 2,
        "ing": r0 + 3,
        "res": r0 + 4,
        "caja": r0 + 5,
        "pos": r0 + 6,
    }
    labels = {"nuevos": "Clientes nuevos", "fin": "Empresas al final", "ing": "Ingresos", "res": "Resultado", "caja": "Caja", "pos": "¿Resultado ≥ 0?"}
    for k, row in rows_.items():
        es.cell(row=row, column=1, value=labels[k]).font = F_NOTE if k == "pos" else F_TXT
    for i, col in enumerate(MC):
        prev = MC[i - 1] if i else None
        es[f"{col}{rows_['nuevos']}"] = (
            f"={n('ads')}/{sv('cpl')}*{sv('ld')}*{sv('dc')}+{sv('ref')}+IF({col}$3>={n('hire_mes')},{n('hire_extra')},0)"
        )
        start = n("ini") if prev is None else f"{prev}{rows_['fin']}"
        es[f"{col}{rows_['fin']}"] = f"={start}*(1-{sv('churn')})+{col}{rows_['nuevos']}"
        es[f"{col}{rows_['ing']}"] = f"={col}{rows_['fin']}*{n('plazas')}*{n('precio')}"
        es[f"{col}{rows_['res']}"] = (
            f"={col}{rows_['ing']}-{col}{rows_['fin']}*{n('plazas')}*({n('prof')}+{n('plat')})"
            f"-{col}{rows_['ing']}*{n('com_pct')}-{col}{rows_['fin']}*{n('com_fijo')}"
            f"-({n('ads')}+{n('fund')}+{n('herr')}+{n('gest')}+{n('otros')})"
            f"-IF({col}$3>={n('hire_mes')},{n('hire_coste')},0)"
        )
        cprev = n("caja") if prev is None else f"{prev}{rows_['caja']}"
        es[f"{col}{rows_['caja']}"] = f"={cprev}+{col}{rows_['res']}+IF({col}$3={n('prest_mes')},{n('prestamo')},0)"
        es[f"{col}{rows_['pos']}"] = f"=IF({col}{rows_['res']}>=0,1,0)"
        for k, fmt in (("nuevos", NUM1), ("fin", NUM1), ("ing", EURF), ("res", EURF), ("caja", EURF), ("pos", NUM0)):
            es[f"{col}{rows_[k]}"].number_format = fmt
            es[f"{col}{rows_[k]}"].font = F_NOTE if k == "pos" else F_TXT
    es.conditional_formatting.add(f"{FIRST}{rows_['caja']}:{LAST}{rows_['caja']}",
                                  CellIsRule(operator="lessThan", formula=["0"], fill=PatternFill("solid", fgColor="FCE8E6")))
    BLK[name] = rows_

SR = 30
head(es, SR, ["Indicador", "Pesimista", "Base", "Optimista"], col=1)
summary = [
    ("Mes de equilibrio", lambda b: f'=IFERROR(MATCH(1,{FIRST}{b["pos"]}:{LAST}{b["pos"]},0),"Más de 24")', NUM0),
    ("Caja mínima", lambda b: f"=MIN({FIRST}{b['caja']}:{LAST}{b['caja']})", EURF),
    ("Financiación necesaria (con colchón)", None, EURF),
    ("Ingresos año 1", lambda b: f"=SUM(C{b['ing']}:N{b['ing']})", EURF),
    ("Ingresos año 2", lambda b: f"=SUM(O{b['ing']}:Z{b['ing']})", EURF),
    ("Empresas clientes mes 24", lambda b: f"=Z{b['fin']}", NUM1),
    ("Caja en el mes 24", lambda b: f"=Z{b['caja']}", EURF),
]
for i, (label, f, fmt) in enumerate(summary):
    row = SR + 1 + i
    es.cell(row=row, column=1, value=label).font = F_SEC
    for si, name in enumerate(NAMES):
        col = get_column_letter(2 + si)
        if f is None:
            val = f"=MAX(0,{n('colchon')}-{col}{SR + 2})"
        else:
            val = f(BLK[name])
        c = es[f"{col}{row}"]
        c.value = val
        c.number_format = fmt
        c.font = Font(name="Arial", size=11, bold=True, color=INK)
        c.fill = FILL_KPI
es[f"A{SR + 9}"] = "Comprobación con Previsión"
es[f"A{SR + 9}"].font = F_NOTE
es[f"B{SR + 9}"] = f'=IF(ABS({KP["caja_min"]}-INDEX(B{SR + 2}:D{SR + 2},Supuestos!$B$3))<1,"OK: cuadra con el escenario activo","Revisa: Previsión y Escenarios no cuadran")'
es[f"B{SR + 9}"].font = F_NOTE
es.column_dimensions["A"].width = 36
es.column_dimensions["B"].width = 14
for col in MC:
    es.column_dimensions[col].width = 10.5
for col in "BCD":
    es.column_dimensions[col].width = max(es.column_dimensions[col].width or 0, 14)
es.freeze_panes = "C4"

ch = LineChart()
ch.title = "Caja al final de cada mes (€)"
ch.y_axis.title = "€"
ch.x_axis.title = "Mes"
ch.height = 9
ch.width = 22
for name in NAMES:
    row = BLK[name]["caja"]
    ref = Reference(es, min_col=3, max_col=2 + MONTHS, min_row=row, max_row=row)
    ch.add_data(ref, from_rows=True, titles_from_data=False)
for s_, name, color in zip(ch.series, NAMES, ("D93025", "5B4BF5", "188038")):
    from openpyxl.chart.series import SeriesLabel

    s_.tx = SeriesLabel(v=name)
    s_.graphicalProperties.line.solidFill = color
    s_.graphicalProperties.line.width = 28000
    s_.smooth = False
ch.set_categories(Reference(es, min_col=3, max_col=2 + MONTHS, min_row=3, max_row=3))
es.add_chart(ch, f"F{SR}")

# ── Dashboard ─────────────────────────────────────────────
db = wb.create_sheet("Dashboard", 1)
title(db, "Dashboard · lo que va al plan")
db["A2"] = '="Escenario activo: "&Supuestos!B2&"  ·  cambia el escenario en Supuestos!B2"'
db["A2"].font = F_SEC
tiles = [
    ("Mes de equilibrio", f"={KP['equilibrio']}", NUM0),
    ("Caja mínima", f"={KP['caja_min']}", EURF),
    ("Financiación necesaria", f"={KP['financiacion']}", EURF),
    ("Ingresos año 1", f"={KP['ing1']}", EURF),
    ("MRR mes 12", f"={KP['mrr12']}", EURF),
    ("Empresas mes 24", f"={KP['clientes24']}", NUM1),
    ("LTV / CAC", f"={UE['LTV / CAC']}", "0.0"),
    ("Payback del CAC (meses)", f"={UE['Payback del CAC (meses)']}", NUM1),
]
for i, (label, f, fmt) in enumerate(tiles):
    col = 1 + (i % 4) * 2
    row = 4 + (i // 4) * 3
    a = db.cell(row=row, column=col, value=label)
    a.font = F_NOTE
    b = db.cell(row=row + 1, column=col, value=f)
    b.font = F_KPI
    b.number_format = fmt
    b.fill = FILL_KPI
    b.alignment = Alignment(horizontal="left")
for col in "ABCDEFGH":
    db.column_dimensions[col].width = 17 if col in "ACEG" else 3
bar = BarChart()
bar.title = "Ingresos mensuales (MRR)"
bar.height = 8
bar.width = 18
bar.add_data(Reference(pv, min_col=3, max_col=2 + MONTHS, min_row=16, max_row=16), from_rows=True, titles_from_data=False)
bar.set_categories(Reference(pv, min_col=3, max_col=2 + MONTHS, min_row=3, max_row=3))
bar.series[0].graphicalProperties.solidFill = "5B4BF5"
bar.legend = None
db.add_chart(bar, "A11")
line = LineChart()
line.title = "Caja al final del mes"
line.height = 8
line.width = 18
line.add_data(Reference(pv, min_col=3, max_col=2 + MONTHS, min_row=30, max_row=30), from_rows=True, titles_from_data=False)
line.set_categories(Reference(pv, min_col=3, max_col=2 + MONTHS, min_row=3, max_row=3))
line.series[0].graphicalProperties.line.solidFill = "188038"
line.legend = None
db.add_chart(line, "A28")

for w in wb.worksheets:
    w.sheet_view.showGridLines = w.title not in ("Instrucciones", "Dashboard")
wb.active = 0
XLSX = os.path.join(OUT, "pista-modelo-financiero-24m.xlsx")
wb.save(XLSX)

# ══════════════════════════════════════════════════════════
#  2 · Los prompts (md)
# ══════════════════════════════════════════════════════════
kb = K[BASE]
kp_ = K[0]
ub = U[BASE]
PROJECT_INSTRUCTIONS = """Eres analista de negocio para empresas pequeñas y startups en fase inicial.
Trabajas sobre el plan de negocio de este proyecto. En «Conocimiento del proyecto» tienes:
el brief de contexto y, cuando lo suba, el modelo financiero (pestañas Supuestos, Previsión,
Unit economics, Escenarios y Dashboard).

Reglas fijas:
1. Las cifras del plan salen SOLO del modelo financiero o del brief. Si necesitas una que no
   está, escribe [SUPUESTO: valor · cómo comprobarlo] y no la uses en cálculos.
2. Datos de mercado: cita la fuente exacta (organismo, tabla, fecha). Si no la tienes,
   escribe [VERIFICAR] y di dónde buscarla (INE, Eurostat, informe sectorial con fecha).
   Nunca inventes estudios, estadísticas ni citas.
3. El SOM se calcula de abajo arriba: empresas que el embudo puede captar en 24 meses.
4. Escribe en español de España, frases cortas, sin jerga ni adjetivos vacíos.
5. Cuando escribas una sección del plan, hazlo en un artefacto con encabezados ##.
6. Temas fiscales, laborales o legales: da el marco general y recomienda confirmarlo con
   una gestoría o asesoría. No des asesoramiento individual.
7. Antes de cerrar una respuesta larga, lista las 3 dudas que más cambiarían el resultado."""

BRIEF_TEMPLATE = """Negocio en una frase:
Quién paga (cargo, tamaño de empresa, país):
Quién usa (si no es quien paga):
Problema, con sus palabras:
Cómo lo resuelves hoy y qué cambia:
Alternativa que usan ahora y cuánto les cuesta:
Precio y forma de cobro (sin IVA):
Costes que ya conoces (fijos y por cliente):
Canal de captación principal y presupuesto al mes:
Caja con la que empiezas:
Objetivo a 24 meses:"""

BRIEF_EXAMPLE = f"""Negocio en una frase: clases de inglés profesional en directo, en grupos de 6, para equipos que trabajan en remoto
Quién paga (cargo, tamaño de empresa, país): responsable de personas de empresas de 20 a 199 personas, España
Quién usa (si no es quien paga): equipos comerciales y de producto con clientes internacionales
Problema, con sus palabras: «perdemos reuniones y propuestas porque el equipo no se atreve en inglés»
Cómo lo resuelves hoy y qué cambia: 4 clases al mes de 60 min, por videollamada, sobre sus reuniones reales
Alternativa que usan ahora y cuánto les cuesta: academia presencial o apps de idiomas; poca asistencia
Precio y forma de cobro (sin IVA): {A['precio']} € por plaza y mes, suscripción mensual por tarjeta o SEPA
Costes que ya conoces (fijos y por cliente): profesorado {A['prof']} €/plaza, plataforma {A['plat']} €/plaza, sueldo {eur(A['fund'])}, herramientas {A['herr']} €, gestoría {A['gest']} €
Canal de captación principal y presupuesto al mes: LinkedIn Ads y Google Ads, {eur(A['ads'])}/mes + referidos
Caja con la que empiezas: {eur(A['caja'])}
Objetivo a 24 meses: ser rentable sin financiación externa y con una persona comercial"""

PROMPTS = [
    ("P1 · Investigación de mercado con fuentes",
     """Busca en la web los datos para dimensionar el mercado de mi brief.
Necesito, para España:
1. Número de empresas de 20 a 199 asalariados (INE, DIRCE, último año disponible).
2. Porcentaje de empresas con teletrabajo o trabajo híbrido (fuente oficial o encuesta con fecha).
3. Gasto o adopción de formación en idiomas en empresas (si existe una fuente fiable).
Devuélvemelo en una tabla: Dato · Valor · Fuente exacta (organismo, tabla, fecha) · Enlace · Fiabilidad (alta/media/baja).
Si un dato no lo encuentras con fuente, escribe [VERIFICAR] y no lo estimes."""),
    ("P2 · TAM, SAM y SOM de abajo arriba",
     """Con la tabla anterior, calcula TAM, SAM y SOM para mi negocio.
- TAM: empresas del segmento × valor anual por empresa (plazas × precio × 12).
- SAM: la parte a la que llego con mi canal, mi idioma y mi formato. Explica cada filtro.
- SOM: NO es un porcentaje del SAM. Calcúlalo con mi embudo: presupuesto / CPL × lead→demo × demo→cliente,
  más referidos, menos bajas, durante 24 meses.
Dame la tabla y las 2 cifras que más cambian el resultado."""),
    ("P3 · Borrador del plan en 11 secciones",
     """Redacta en un artefacto el borrador del plan de negocio con estas secciones:
1 Resumen ejecutivo (déjalo para el final: solo el título) · 2 Problema y cliente · 3 Solución y propuesta de valor
4 Mercado (TAM, SAM, SOM) · 5 Competencia y posicionamiento · 6 Modelo de negocio e ingresos
7 Plan comercial y de marketing · 8 Operaciones y equipo · 9 Plan financiero · 10 Riesgos e hipótesis
11 Financiación y uso de fondos.
Máximo 150 palabras por sección. En el plan financiero deja huecos [DEL MODELO] donde vayan cifras: las copiaré de la hoja."""),
    ("P4 · Supuestos del modelo",
     """Prepara los supuestos de mi modelo financiero en una tabla para pegar en la pestaña Supuestos:
Supuesto · Pesimista · Base · Optimista · Unidad · De dónde sale / cómo comprobarlo.
Incluye: CPL, lead→demo, demo→cliente, clientes por referidos al mes y churn mensual.
Reglas: el pesimista tiene que doler; si no tienes dato, usa el valor más prudente y márcalo [SUPUESTO]."""),
    ("P5 · Lectura del modelo",
     """He subido el modelo financiero al proyecto. Lee las pestañas Dashboard y Escenarios y dime:
1. En qué mes llego al equilibrio en cada escenario y por qué.
2. Cuál es la caja mínima y en qué mes, y si en el pesimista necesito financiación y cuánta.
3. Los 3 supuestos a los que el resultado es más sensible (si cambian un 20 %, ¿qué pasa con la caja mínima?).
Usa solo cifras de la hoja. Si una celda no la ves, dímelo."""),
    ("P6 · Inversor escéptico",
     """Ahora haz de inversor escéptico que ha visto 500 planes.
Revisa el plan y el modelo y dime las 5 hipótesis más débiles, de más a menos peligrosa. Para cada una:
- por qué es débil,
- qué celda del modelo la contiene y qué pasa con la caja mínima si sale un 30 % peor,
- un experimento barato para comprobarla en 14 días (coste en €, métrica y umbral de éxito)."""),
    ("P7 · Registro de hipótesis",
     """Convierte las 5 hipótesis en filas para mi registro de hipótesis (CSV), con estas columnas exactas:
id,hipotesis,tipo,celda_del_modelo,valor_en_modelo,umbral_de_exito,experimento,coste_eur,responsable,fecha_limite,estado,resultado
tipo es deseabilidad, viabilidad o factibilidad. estado = «Pendiente». Devuélvelo en un bloque de código."""),
    ("P8 · Resumen ejecutivo con cifras exactas",
     f"""Escribe el resumen ejecutivo en una página (máximo 300 palabras), en un artefacto.
Estructura: problema · solución · cliente · mercado (TAM, SAM, SOM) · modelo de ingresos · números clave · qué necesito.
Usa EXACTAMENTE estas cifras de mi Dashboard y no añadas otras:
- Mes de equilibrio (base): [ ]      ejemplo Pista: {kb['equilibrio']}
- Caja mínima (base): [ ]            ejemplo Pista: {eur(kb['caja_min'])}
- Ingresos año 1 (base): [ ]         ejemplo Pista: {eur(kb['ing1'])}
- MRR mes 12 (base): [ ]             ejemplo Pista: {eur(kb['mrr12'])}
- LTV/CAC (base): [ ]                ejemplo Pista: {ub['ratio']:.1f}
- Pesimista: equilibrio mes [ ], financiación necesaria [ ]   ejemplo Pista: {kp_['equilibrio']}, {eur(kp_['financiacion'])}"""),
    ("P9 · Prompt para Gamma (one-pager y deck de 8 tarjetas)",
     """Pega en Gamma → Crear con IA → Pegar texto, y elige «Documento» para el one-pager o «Presentación» para el deck:

Convierte este resumen ejecutivo en [un one-pager A4 | una presentación de 8 tarjetas] para un banco o inversor.
Tarjetas: 1 Problema · 2 Solución · 3 Mercado (TAM/SAM/SOM en un embudo) · 4 Modelo de ingresos y unit economics
5 Tracción y embudo · 6 Previsión 24 meses (tabla de 3 escenarios) · 7 Equipo y uso de fondos · 8 Próximos 90 días.
Estilo sobrio, una idea por tarjeta, cifras grandes. No cambies ninguna cifra ni añadas datos.
[pega aquí el resumen ejecutivo]"""),
]

md = [
    "# Business Plan con IA · Prompts del proyecto de Claude",
    "",
    "ActiveXRemote · 45 MIN CHALLENGE. El caso «Pista» es un ejemplo ficticio.",
    "",
    "## 1. Instrucciones del proyecto",
    "",
    "Claude → Proyectos → Crear proyecto → «Pista · Plan de negocio» → Instrucciones del proyecto → pega esto:",
    "",
    "```",
    PROJECT_INSTRUCTIONS,
    "```",
    "",
    "## 2. Brief de contexto (súbelo como archivo a «Conocimiento del proyecto»)",
    "",
    "Plantilla:",
    "",
    "```",
    BRIEF_TEMPLATE,
    "```",
    "",
    "Ejemplo (Pista, ficticio):",
    "",
    "```",
    BRIEF_EXAMPLE,
    "```",
    "",
    "## 3. Los prompts, en orden",
    "",
]
for t, p in PROMPTS:
    md += [f"### {t}", "", "```", p, "```", ""]
md += [
    "## 4. Reglas de oro",
    "",
    "- La IA redacta y critica. Las cifras salen de la hoja.",
    "- Todo dato de mercado lleva fuente con fecha o la etiqueta [VERIFICAR].",
    "- Un chat por tarea dentro del mismo proyecto: el proyecto guarda el contexto, el chat corto evita que se pierda.",
    "- Fiscalidad, cotizaciones y contratos: confírmalos con una gestoría o asesoría.",
    "",
]
with open(os.path.join(OUT, "prompts-proyecto-claude.md"), "w", encoding="utf-8") as fh:
    fh.write("\n".join(md))

# ══════════════════════════════════════════════════════════
#  3 · Registro de hipótesis (csv)
# ══════════════════════════════════════════════════════════
def cell(key, scen=None):
    """La celda de Supuestos de un supuesto (la de su escenario si cambia con él)."""
    row = N[key].split("$")[-1]
    return f"Supuestos!{'CDE'[scen]}{row}" if scen is not None else f"Supuestos!B{row}"


HYP = [
    ("H1", "Un responsable de personas paga 79 €/plaza/mes sin negociar a la baja", "viabilidad", cell("precio"), "79 €", "≥ 3 de 10 aceptan el precio en la llamada", "10 llamadas con propuesta de precio cerrada", 0, "Fundador/a", "2027-01-15"),
    ("H2", "El CPL en LinkedIn Ads para RR. HH. de 20–199 personas es ≤ 85 €", "viabilidad", cell("cpl", 1), "85 €", "CPL ≤ 85 € con 300 € gastados", "Campaña de formulario nativo, 300 €, 14 días", 300, "Fundador/a", "2027-01-20"),
    ("H3", "El 28 % de los leads reserva una demo", "deseabilidad", cell("ld", 1), "28 %", "≥ 8 demos de 30 leads", "Secuencia de 3 emails + enlace de agenda", 0, "Fundador/a", "2027-01-31"),
    ("H4", "El 22 % de las demos firma", "viabilidad", cell("dc", 1), "22 %", "≥ 2 firmas de 10 demos", "10 demos con piloto de 1 mes", 0, "Fundador/a", "2027-02-15"),
    ("H5", "Las empresas cancelan menos del 3 % al mes", "deseabilidad", cell("churn", 1), "3 %", "Asistencia media ≥ 75 % en el piloto", "Piloto de 2 meses con 2 empresas y registro de asistencia", 0, "Coordinación", "2027-03-01"),
    ("H6", "Un profesor freelance cobra 30 €/h por grupo de 6", "factibilidad", cell("prof"), "20 €/plaza", "3 profesores aceptan 30 €/h", "Oferta en 2 bolsas de empleo docente", 0, "Fundador/a", "2027-01-10"),
    ("H7", "Cada empresa empieza con 6 plazas", "viabilidad", cell("plazas"), "6 plazas", "Media ≥ 6 en las 5 primeras firmas", "Propuesta con mínimo de un grupo", 0, "Fundador/a", "2027-02-28"),
    ("H8", "Conseguimos 1 empresa al mes por referidos y outbound", "viabilidad", cell("ref", 1), "1,0", "≥ 1 empresa firmada por referidos en 30 días", "Programa de referidos: 1 mes gratis por empresa referida", 79, "Fundador/a", "2027-02-28"),
    ("H9", "Una persona comercial añade 1 empresa al mes desde el mes 10", "viabilidad", cell("hire_extra"), "1,0", "Pipeline ≥ 3× objetivo antes de contratar", "Prueba de 3 meses a comisión antes del contrato fijo", 0, "Fundador/a", "2027-09-01"),
    ("H10", "Con 20.000 € de caja no hace falta financiación en el escenario base", "viabilidad", "Dashboard!C5", eur(kb["caja_min"]), "Caja mínima ≥ colchón (5.000 €)", "Revisar el modelo cada mes con datos reales", 0, "Fundador/a", "2027-03-31"),
]
with open(os.path.join(OUT, "registro-hipotesis.csv"), "w", encoding="utf-8-sig", newline="") as fh:
    w = csv.writer(fh)
    w.writerow(["id", "hipotesis", "tipo", "celda_del_modelo", "valor_en_modelo", "umbral_de_exito", "experimento", "coste_eur", "responsable", "fecha_limite", "estado", "resultado"])
    for h in HYP:
        w.writerow(list(h) + ["Pendiente", ""])

# ══════════════════════════════════════════════════════════
#  4 · La plantilla del plan (docx)
# ══════════════════════════════════════════════════════════
from docx import Document  # noqa: E402
from docx.enum.table import WD_TABLE_ALIGNMENT  # noqa: E402
from docx.oxml import OxmlElement  # noqa: E402
from docx.oxml.ns import qn  # noqa: E402
from docx.shared import Pt, RGBColor, Cm  # noqa: E402

doc = Document()
for s in doc.sections:
    s.left_margin = s.right_margin = Cm(2.2)
    s.top_margin = s.bottom_margin = Cm(2)
st = doc.styles["Normal"]
st.font.name = "Arial"
st.font.size = Pt(10.5)
for lvl, size in ((1, 17), (2, 13)):
    h = doc.styles[f"Heading {lvl}"]
    h.font.name = "Arial"
    h.font.size = Pt(size)
    h.font.color.rgb = RGBColor(0x2C, 0x23, 0x70)

GREY = RGBColor(0x6B, 0x68, 0x80)


def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    sh = OxmlElement("w:shd")
    sh.set(qn("w:val"), "clear")
    sh.set(qn("w:color"), "auto")
    sh.set(qn("w:fill"), hexcolor)
    tcPr.append(sh)


def guide(text):
    p = doc.add_paragraph()
    r_ = p.add_run(text)
    r_.italic = True
    r_.font.color.rgb = GREY
    r_.font.size = Pt(9.5)


def example(text):
    t = doc.add_table(rows=1, cols=1)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    c = t.rows[0].cells[0]
    shade(c, "F4F3FB")
    c.paragraphs[0].add_run("Ejemplo · Pista (ficticio)").bold = True
    for line in text.split("\n"):
        c.add_paragraph(line)
    doc.add_paragraph()


def table(headers, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]
        c.text = ""
        run_ = c.paragraphs[0].add_run(h)
        run_.bold = True
        run_.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(c, "2C2370")
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = str(v)
    if widths:
        for row in t.rows:
            for i, wdt in enumerate(widths):
                row.cells[i].width = Cm(wdt)
    doc.add_paragraph()


def write_here():
    p = doc.add_paragraph("[Escribe aquí tu versión]")
    p.runs[0].font.color.rgb = RGBColor(0x1F, 0x4E, 0xAA)


doc.add_heading("Plan de negocio · [Nombre de tu empresa]", 0)
p = doc.add_paragraph("Plantilla de ActiveXRemote · 45 MIN CHALLENGE «Construye tu Business Plan con IA». Versión 1.0 · [fecha]")
p.runs[0].font.color.rgb = GREY
guide("Cómo usarla: en cada sección tienes para qué sirve (gris), un ejemplo de un negocio inventado, «Pista» (recuadro), "
      "y el hueco para tu versión (azul). Pega aquí el borrador que te da Claude y corrígelo. Las cifras, SIEMPRE del modelo "
      "financiero (pista-modelo-financiero-24m.xlsx), nunca escritas por la IA. Borra los textos grises y el ejemplo antes de enviarlo.")

doc.add_heading("1. Resumen ejecutivo", 1)
guide("Una página. Se escribe AL FINAL (prompt P8). Problema, solución, cliente, mercado, modelo, números clave y qué necesitas.")
example(f"Pista ofrece clases de inglés profesional en directo, en grupos de 6, para empresas de 20 a 199 personas que trabajan en remoto. "
        f"Cobramos {A['precio']} € por plaza y mes. En el escenario base llegamos al equilibrio en el mes {kb['equilibrio']}, con una caja mínima de "
        f"{eur(kb['caja_min'])} e ingresos de {eur(kb['ing1'])} el primer año. En el pesimista necesitaríamos {eur(kp_['financiacion'])}.")
write_here()

doc.add_heading("2. Problema y cliente", 1)
guide("Quién paga, quién usa, qué le duele (con sus palabras) y qué evidencia tienes (entrevistas, datos con fuente).")
example("Paga: responsable de personas. Usa: equipos comerciales y de producto.\n"
        "Dolor: «perdemos reuniones y propuestas porque el equipo no se atreve en inglés».\n"
        "Evidencia: [n.º] entrevistas hechas · [n.º] de ellas lo citan como problema prioritario.")
write_here()

doc.add_heading("3. Solución y propuesta de valor", 1)
guide("Qué haces, cómo, y por qué es mejor que la alternativa que ya usan. Una frase de propuesta de valor.")
example("4 clases de 60 min al mes por videollamada, sobre las reuniones reales del equipo. Frente a la academia presencial: "
        "sin desplazamientos y con contenido de su trabajo. Propuesta: «Tu equipo, cómodo en sus reuniones en inglés en 90 días».")
write_here()

doc.add_heading("4. Mercado: TAM, SAM y SOM", 1)
guide("Pestaña Mercado del modelo. TAM y SAM con fuente; SOM de abajo arriba (empresas que tu embudo capta en 24 meses).")
mv = A["plazas"] * A["precio"] * 12
sam = MERCADO["empresas"] * MERCADO["remoto"] * MERCADO["ingles"]
table(["Capa", "Empresas", "€ al año", "Fuente / cálculo"], [
    ("TAM", f"{MERCADO['empresas']:,}".replace(",", "."), eur(MERCADO["empresas"] * mv), "EJEMPLO: sustituir por INE · DIRCE"),
    ("SAM", f"{round(sam):,}".replace(",", "."), eur(sam * mv), "TAM × 35 % remoto/híbrido × 30 % necesidad [SUPUESTOS]"),
    ("SOM (24 m)", f"{kb['clientes24']:.1f}".replace(".", ","), eur(kb["clientes24"] * mv), "Previsión: empresas clientes del mes 24"),
], [3, 3, 3.5, 7])

doc.add_heading("5. Competencia y posicionamiento", 1)
guide("Tres alternativas reales que usa tu cliente hoy (también «no hacer nada»). Compara en lo que le importa a quien paga.")
table(["Alternativa", "Precio orientativo", "Lo bueno", "Lo que falla", "Nuestra ventaja"], [
    ("Academia presencial", "[comprobar]", "Profesorado conocido", "Desplazamientos, horarios", "En remoto y sobre su trabajo"),
    ("App de idiomas", "[comprobar]", "Barata", "Poca práctica oral, abandono", "Grupo en directo"),
    ("No hacer nada", "0 €", "Sin coste", "Se pierden reuniones", "Medimos el progreso"),
], [3.2, 2.6, 3, 3.4, 3.4])
write_here()

doc.add_heading("6. Modelo de negocio e ingresos", 1)
guide("Precio, forma de cobro y unit economics (pestaña Unit economics).")
table(["Indicador", "Pista · base", "Tu negocio"], [
    ("ARPA (€/empresa/mes)", eur(ub["arpa"]), ""),
    ("Margen bruto por empresa", f"{eur(ub['mb'])} ({ub['mbp'] * 100:.0f} %)".replace(".", ","), ""),
    ("CAC de pago", eur(ub["cac"]), ""),
    ("LTV", eur(ub["ltv"]), ""),
    ("LTV / CAC", f"{ub['ratio']:.1f}".replace(".", ","), ""),
    ("Payback del CAC", f"{ub['payback']:.1f} meses".replace(".", ","), ""),
], [6, 4, 6])

doc.add_heading("7. Plan comercial y de marketing", 1)
guide("Embudo con cifras: presupuesto → leads → demos → clientes. Canales, mensaje y calendario de los primeros 90 días.")
example(f"{eur(A['ads'])}/mes en LinkedIn Ads y Google Ads · CPL {S['cpl'][1]} € · lead→demo {S['ld'][1] * 100:.0f} % · demo→cliente "
        f"{S['dc'][1] * 100:.0f} % · + {S['ref'][1]:.0f} empresa/mes por referidos. Resultado: ≈ {ub['pagos'] + S['ref'][1]:.1f} empresas nuevas al mes.".replace(".", ","))
write_here()

doc.add_heading("8. Operaciones y equipo", 1)
guide("Quién hace qué, qué se subcontrata y cuándo se contrata (y con qué condición). Costes laborales: confírmalos con tu gestoría.")
example(f"Fundador/a: ventas y coordinación. Profesorado freelance por grupo. Comercial desde el mes {A['hire_mes']} "
        f"({eur(A['hire_coste'])}/mes de coste ilustrativo), solo si el pipeline triplica el objetivo.")
write_here()

doc.add_heading("9. Plan financiero", 1)
guide("Copia la tabla de la pestaña Escenarios. Explica en 3 frases qué tiene que pasar para el base y qué haces si llega el pesimista.")
table(["Indicador", "Pesimista", "Base", "Optimista"], [
    ("Mes de equilibrio", *[str(k["equilibrio"] or "> 24") for k in K]),
    ("Caja mínima", *[eur(k["caja_min"]) for k in K]),
    ("Financiación necesaria", *[eur(k["financiacion"]) for k in K]),
    ("Ingresos año 1", *[eur(k["ing1"]) for k in K]),
    ("Ingresos año 2", *[eur(k["ing2"]) for k in K]),
    ("Empresas mes 24", *[f"{k['clientes24']:.1f}".replace(".", ",") for k in K]),
], [5, 3.6, 3.6, 3.6])
write_here()

doc.add_heading("10. Riesgos e hipótesis", 1)
guide("Matriz de riesgos (probabilidad × impacto) y las hipótesis del registro-hipotesis.csv con su experimento.")
table(["Riesgo", "Prob.", "Impacto", "Mitigación", "Cómo lo compruebo"], [
    ("CPL real por encima de 110 €", "Media", "Alto", "Probar Google Ads y referidos", "H2 · 300 € en 14 días"),
    ("Baja asistencia → churn alto", "Media", "Alto", "Horario fijado con el equipo", "H5 · piloto 2 meses"),
    ("Precio percibido alto", "Baja", "Medio", "Plan anual con descuento", "H1 · 10 llamadas"),
    ("Contratar demasiado pronto", "Media", "Alto", "Prueba a comisión", "H9 · pipeline 3×"),
], [4, 1.6, 1.8, 4, 4])
write_here()

doc.add_heading("11. Financiación y uso de fondos", 1)
guide("Cuánto necesitas (Dashboard: financiación necesaria del pesimista), para qué y en qué plazo. Opciones: fondos propios, banco, "
      "préstamos participativos públicos (p. ej. ENISA: comprueba requisitos y convocatoria vigente en enisa.es), inversores.")
table(["Uso", "Importe", "Mes"], [
    ("Colchón de caja para el escenario pesimista", eur(kp_["financiacion"]), "Antes del mes 7"),
    ("[otro uso]", "", ""),
], [8, 3.5, 3.5])
doc.add_heading("Próximos 90 días", 2)
table(["Hito", "Métrica", "Fecha"], [
    ("Validar precio (H1)", "≥ 3 de 10 aceptan", "[ ]"),
    ("Medir CPL (H2)", "≤ 85 €", "[ ]"),
    ("Firmar 5 empresas", "5 contratos", "[ ]"),
], [7, 5, 3])
p = doc.add_paragraph()
r_ = p.add_run("Aviso: cifras ilustrativas de un negocio inventado. Este documento no es asesoramiento fiscal, laboral ni financiero: "
               "revisa impuestos, cotizaciones, contratos y condiciones de financiación con un profesional.")
r_.italic = True
r_.font.size = Pt(8.5)
r_.font.color.rgb = GREY
doc.save(os.path.join(OUT, "plantilla-plan-de-negocio.docx"))

# ══════════════════════════════════════════════════════════
#  5 · El one-pager de ejemplo (pdf)
# ══════════════════════════════════════════════════════════
from reportlab.lib.colors import HexColor, white  # noqa: E402
from reportlab.lib.pagesizes import A4  # noqa: E402
from reportlab.pdfbase import pdfmetrics  # noqa: E402
from reportlab.pdfbase.ttfonts import TTFont  # noqa: E402
from reportlab.pdfgen import canvas  # noqa: E402

FONT, FONTB = "Helvetica", "Helvetica-Bold"
for path, nm in (("/System/Library/Fonts/Supplemental/Arial.ttf", "Arial"), ("/System/Library/Fonts/Supplemental/Arial Bold.ttf", "ArialB")):
    if os.path.exists(path):
        pdfmetrics.registerFont(TTFont(nm, path))
if "Arial" in pdfmetrics.getRegisteredFontNames() and "ArialB" in pdfmetrics.getRegisteredFontNames():
    FONT, FONTB = "Arial", "ArialB"

PDF = os.path.join(OUT, "resumen-ejecutivo-pista.pdf")
c = canvas.Canvas(PDF, pagesize=A4)
c.setTitle("Pista · Resumen ejecutivo (ejemplo ficticio)")
W_, H_ = A4
M = 40
VIO, INKC, MUT = HexColor("#5B4BF5"), HexColor("#2C2370"), HexColor("#6B6880")
c.setFillColor(INKC)
c.rect(0, H_ - 96, W_, 96, stroke=0, fill=1)
c.setFillColor(white)
c.setFont(FONTB, 22)
c.drawString(M, H_ - 48, "Pista · Resumen ejecutivo")
c.setFont(FONT, 10.5)
c.drawString(M, H_ - 68, "Inglés profesional en directo para equipos remotos · Plan a 24 meses · EJEMPLO FICTICIO")


def para(x, y, w, text, size=9.5, font=FONT, color=HexColor("#202124"), lead=13):
    c.setFont(font, size)
    c.setFillColor(color)
    words = text.split()
    line_ = ""
    for wd in words:
        trial = (line_ + " " + wd).strip()
        if c.stringWidth(trial, font, size) > w:
            c.drawString(x, y, line_)
            y -= lead
            line_ = wd
        else:
            line_ = trial
    if line_:
        c.drawString(x, y, line_)
        y -= lead
    return y


colw = (W_ - 2 * M - 24) / 3
blocks = [
    ("Problema", "Los equipos que venden en inglés pierden reuniones y propuestas porque no se sienten cómodos hablando. Las academias presenciales no encajan con el trabajo en remoto."),
    ("Solución", "Grupos de 6 personas, 4 clases al mes de 60 minutos por videollamada, sobre las reuniones reales del equipo. Progreso medido cada mes."),
    ("Cliente", f"Responsables de personas de empresas de 20 a 199 personas en España. {A['precio']} € por plaza y mes, sin IVA, suscripción mensual."),
]
y0 = H_ - 128
for i, (h, t) in enumerate(blocks):
    x = M + i * (colw + 12)
    c.setFillColor(VIO)
    c.setFont(FONTB, 11)
    c.drawString(x, y0, h.upper())
    para(x, y0 - 16, colw, t)

ky = y0 - 120
tiles = [
    ("Equilibrio (base)", f"mes {kb['equilibrio']}"),
    ("Caja mínima (base)", eur(kb["caja_min"])),
    ("Ingresos año 1", eur(kb["ing1"])),
    ("LTV / CAC", f"{ub['ratio']:.1f}".replace(".", ",")),
]
tw = (W_ - 2 * M - 30) / 4
for i, (k_, v) in enumerate(tiles):
    x = M + i * (tw + 10)
    c.setFillColor(HexColor("#FFF4DC"))
    c.roundRect(x, ky - 50, tw, 60, 8, stroke=0, fill=1)
    c.setFillColor(MUT)
    c.setFont(FONT, 8.5)
    c.drawString(x + 10, ky - 6, k_)
    c.setFillColor(INKC)
    c.setFont(FONTB, 17)
    c.drawString(x + 10, ky - 34, v)

# gráfico de caja de los tres escenarios
gx, gy, gw, gh = M, ky - 250, W_ - 2 * M, 170
c.setFillColor(INKC)
c.setFont(FONTB, 11)
c.drawString(gx, gy + gh + 14, "Caja al final de cada mes · tres escenarios")
allv = [r["caja"] for rows in ROWS for r in rows]
vmin, vmax = min(allv + [0]), max(allv)
sy = lambda v: gy + (v - vmin) / (vmax - vmin) * gh  # noqa: E731
sx = lambda m: gx + 30 + (m - 1) / (MONTHS - 1) * (gw - 40)  # noqa: E731
c.setStrokeColor(HexColor("#D6D3E6"))
c.setLineWidth(0.6)
c.line(gx + 30, sy(0), gx + gw - 10, sy(0))
c.setFont(FONT, 7.5)
c.setFillColor(MUT)
c.drawRightString(gx + 26, sy(0) - 3, "0 €")
c.drawRightString(gx + 26, sy(vmax) - 3, eur(vmax))
c.drawRightString(gx + 26, sy(vmin) - 3, eur(vmin))
for m in (1, 6, 12, 18, 24):
    c.drawCentredString(sx(m), gy - 12, f"mes {m}")
for rows, col, nm in zip(ROWS, ("#D93025", "#5B4BF5", "#188038"), NAMES):
    c.setStrokeColor(HexColor(col))
    c.setLineWidth(2)
    pth = c.beginPath()
    for j, r in enumerate(rows):
        (pth.moveTo if j == 0 else pth.lineTo)(sx(r["mes"]), sy(r["caja"]))
    c.drawPath(pth, stroke=1, fill=0)
    c.setFillColor(HexColor(col))
    c.setFont(FONTB, 8)
    c.drawString(sx(24) - 40, sy(rows[-1]["caja"]) + 5, nm)

ty = gy - 44
c.setFillColor(INKC)
c.setFont(FONTB, 11)
c.drawString(M, ty, "Escenarios")
cols_x = [M, M + 190, M + 290, M + 390]
c.setFont(FONTB, 8.5)
c.setFillColor(MUT)
for x, h in zip(cols_x, ["", *NAMES]):
    c.drawString(x, ty - 18, h)
srows = [
    ("Mes de equilibrio", [str(k["equilibrio"] or "> 24") for k in K]),
    ("Caja mínima", [eur(k["caja_min"]) for k in K]),
    ("Financiación necesaria", [eur(k["financiacion"]) for k in K]),
    ("Ingresos año 2", [eur(k["ing2"]) for k in K]),
]
for i, (lab, vals) in enumerate(srows):
    yy = ty - 34 - i * 15
    c.setFont(FONT, 9)
    c.setFillColor(HexColor("#202124"))
    c.drawString(cols_x[0], yy, lab)
    for x, v in zip(cols_x[1:], vals):
        c.drawString(x, yy, v)

ny = ty - 110
c.setFillColor(VIO)
c.setFont(FONTB, 11)
c.drawString(M, ny, "QUÉ NECESITAMOS")
para(M, ny - 16, colw * 1.45, f"Arrancamos con {eur(A['caja'])} propios, suficientes en el escenario base. Para cubrir el pesimista "
     f"buscamos {eur(kp_['financiacion'])} antes del mes 7 (préstamo o línea de crédito).")
c.setFillColor(VIO)
c.setFont(FONTB, 11)
c.drawString(M + colw * 1.6, ny, "PRÓXIMOS 90 DÍAS")
para(M + colw * 1.6, ny - 16, colw * 1.4, "Validar precio con 10 llamadas · medir CPL con 300 € · firmar las 5 primeras empresas · contratar comercial solo con pipeline 3×.")
c.setFont(FONT, 7.5)
c.setFillColor(MUT)
c.drawString(M, 30, "Ejemplo ficticio de ActiveXRemote. Cifras ilustrativas del modelo pista-modelo-financiero-24m.xlsx. No es asesoramiento financiero.")
c.showPage()
c.save()

print("OK →", OUT)
for f in sorted(os.listdir(OUT)):
    print(f"  {f:40s} {os.path.getsize(os.path.join(OUT, f)):>8,d} B")
