#!/usr/bin/env python3
"""
Challenge 19 · Abre tu empresa internacional: elige el país adecuado (PRO)

Genera los descargables en private/challenges/empresa-internacional/:

  matriz-pais-nomada-code.xlsx        Matriz ponderada + coste a 3 años + escenarios + fuentes + dashboard
  guion-reunion-asesoria.docx         Guion de 20 preguntas y resumen de decisión de una página
  rutas-constitucion-4-paises.pdf     Pasos, organismos y costes ilustrativos de SL, OÜ, Ltd y LLC
  fuentes-oficiales.csv               Fuentes oficiales por país y criterio, para importar en Sheets
  prompts-investigacion-pais.md       Instrucciones del proyecto de ChatGPT + 4 prompts

Ejecuta:  python3 scripts/challenges/empresa-internacional/build.py

El caso («Nómada Code») es INVENTADO. Las cifras son ilustrativas y se
comprobaron en las fuentes oficiales citadas el 2 dic. 2026; cambian. Nada
de esto es asesoramiento legal ni fiscal: se confirma con una asesoría.
"""
from __future__ import annotations

import csv
import os
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import ColorScaleRule, CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "empresa-internacional"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "2 dic. 2026"
COUNTRIES = ["España (SL)", "Estonia (OÜ)", "Irlanda (Ltd)", "EE. UU. (LLC Delaware)"]
SHORT = ["España", "Estonia", "Irlanda", "EE. UU."]

AVISO = (
    "Ejemplo ficticio con cifras ilustrativas comprobadas en fuentes oficiales el "
    + VERIFIED
    + ". No es asesoramiento legal ni fiscal: confirma cada dato y la decisión con una asesoría "
    "que conozca tu país de residencia y el país donde abrirás la sociedad."
)

# ── Datos del caso ────────────────────────────────────────
# Partidas: (nombre, tipo, [ES EUR, EE EUR, IE EUR, US USD], nota/fuente)
PARTIDAS = [
    ("Tasas de constitución y registro", "Única", [150, 265, 50, 500],
     "ES: aranceles reducidos con estatutos tipo (RD 421/2015) + certificado de denominación · EE: tasa estatal 265 € · IE: tasa CRO online · US: Stripe Atlas 500 USD (incluye tasa de Delaware y 1.er año de agente)"),
    ("Notaría, gestoría o servicio de constitución", "Única", [300, 25, 400, 0],
     "ES: notaría + gestoría de apoyo (presupuesto ilustrativo) · EE: servicio de registro online · IE: formation agent · US: incluido en Atlas"),
    ("e-Residency (dos personas socias)", "Única", [0, 300, 0, 0],
     "EE: 150 € por persona (e-resident.gov.ee)"),
    ("Apertura de cuenta de empresa", "Única", [60, 60, 60, 0],
     "Wise Business: 60 € de comisión única · US: según banco (verificar)"),
    ("Contabilidad y declaraciones", "Anual", [1800, 1188, 3000, 1500],
     "Presupuestos ilustrativos · EE: Xolo Leap Standard 99 €/mes + IVA · US: Form 1065 + K-1 (LLC con dos socios)"),
    ("Domicilio, agente registrado o persona de contacto", "Anual", [0, 300, 600, 100],
     "EE: 200–400 €/año (e-resident.gov.ee) · US: agente registrado de Atlas 100 USD/año desde el 2.º año"),
    ("Tasas anuales del registro o del estado", "Anual", [60, 0, 0, 400],
     "ES: depósito de cuentas · US: impuesto anual de Delaware para LLC 400 USD (corp.delaware.gov)"),
    ("Seguros y otros gastos", "Anual", [300, 200, 200, 0], "RC profesional y varios (ilustrativo)"),
    ("Asesoría en el país de residencia (doble cumplimiento)", "Anual", [0, 1200, 1200, 1330],
     "Si diriges la empresa desde España, también necesitas asesoría aquí · US en USD (≈ 1.200 €)"),
]
FX = 0.90  # USD → EUR, ilustrativo
YEARS = 3

CRITERIA = [
    ("Fiscalidad y doble imposición", 25),
    ("Coste total a 3 años", 15),
    ("Estructura societaria", 10),
    ("Banca y cobros en EUR y USD", 20),
    ("Credibilidad con tus clientes", 15),
    ("Gestión 100 % en remoto", 15),
]
# Puntuaciones 1–5 del caso (la fila de coste la calcula la hoja Coste3)
SCORES = {
    0: [4, 2, 2, 2],
    2: [4, 4, 3, 4],
    3: [4, 3, 4, 5],
    4: [4, 3, 4, 5],
    5: [3, 5, 3, 4],
}
WHY = {
    0: "Dirigida desde Valencia: la sede de dirección efectiva tiende a llevar la residencia fiscal a España (art. 8 LIS). LLC transparente: rentas atribuidas a cada socia (verificar)",
    1: "Calculada en Coste3 a partir de Supuestos (no se escribe a mano)",
    2: "SL desde 1 € de capital; OÜ sencilla; Ltd con requisito de director del EEE; LLC flexible (verificar)",
    3: "Wise da datos de cuenta en USD a cualquiera de las cuatro; la LLC cobra en USD de forma nativa",
    4: "Clientes europeos: SL e IE generan confianza; clientes de EE. UU.: la LLC es lo que esperan",
    5: "OÜ 100 % digital con e-Residency; SL ya permite constitución telemática pero con notaría",
}
SCENARIOS = {
    "Base": [w for _, w in CRITERIA],
    "Clientes EE. UU.": [20, 10, 10, 20, 25, 15],
    "Coste mínimo": [20, 30, 10, 15, 10, 15],
}

SOURCES = [
    ("España", "Fiscalidad", "Residencia fiscal de la sociedad: sede de dirección efectiva (art. 8 LIS)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("España", "Fiscalidad", "Tipo general del Impuesto sobre Sociedades y tipo de entidades de nueva creación", "https://sede.agenciatributaria.gob.es/Sede/impuesto-sobre-sociedades.html"),
    ("España", "Fiscalidad", "Convenios para evitar la doble imposición (España–México, España–EE. UU.)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI_Alfa.aspx"),
    ("España", "Costes", "Aranceles de constitución telemática con estatutos tipo (RD 421/2015)", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-6520"),
    ("España", "Gestión en remoto", "Mapa de trámites del PAE electrónico (CIRCE y DUE)", "https://paeelectronico.es/es-es/CreaEmpresaPorTiMismo/Paginas/MapaTramitesPae.aspx"),
    ("España", "Estructura", "Certificado negativo de denominación social", "https://www.rmc.es/Denominaciones.aspx"),
    ("Estonia", "Costes", "Tasa estatal de registro (265 €) y persona de contacto (200–400 €/año)", "https://www.e-resident.gov.ee/start-a-company/"),
    ("Estonia", "Gestión en remoto", "Solicitud de e-Residency (150 €)", "https://www.e-resident.gov.ee/become-an-e-resident/"),
    ("Estonia", "Fiscalidad", "Impuesto sobre beneficio distribuido 22/78 y empresas de e-residents", "https://emta.ee/en/business-client/registration-business/non-residents-e-residents/tax-liabilities-companies"),
    ("Estonia", "Estructura", "Registro mercantil online (e-Business Register)", "https://ariregister.rik.ee/eng"),
    ("Irlanda", "Fiscalidad", "Impuesto sobre Sociedades (Revenue)", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/index.aspx"),
    ("Irlanda", "Fiscalidad", "Residencia fiscal de sociedades en Irlanda", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/company-residence-in-ireland/index.aspx"),
    ("Irlanda", "Estructura", "Registro de sociedades (CRO): constitución y director del EEE", "https://www.cro.ie/"),
    ("EE. UU.", "Costes", "Impuesto anual de LLC en Delaware (400 USD, 1 de junio)", "https://corp.delaware.gov/alt-entitytaxinstructions/"),
    ("EE. UU.", "Fiscalidad", "Form 1065 (LLC con dos o más socios)", "https://www.irs.gov/forms-pubs/about-form-1065"),
    ("EE. UU.", "Fiscalidad", "Form 5472 (LLC unipersonal de propiedad extranjera)", "https://www.irs.gov/forms-pubs/about-form-5472"),
    ("EE. UU.", "Costes", "Stripe Atlas: 500 USD + 100 USD/año de agente desde el 2.º año", "https://stripe.com/atlas"),
    ("México", "Fiscalidad", "Obligaciones de la persona socia residente en México (RFC, SAT)", "https://www.sat.gob.mx/portal/public/tramites/inscripcion-al-rfc"),
]

# ── Estilos ───────────────────────────────────────────────
INK = "161326"
VIOLET = "5B4BF5"
F_TITLE = Font(name="Calibri", size=16, bold=True, color=INK)
F_H = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_B = Font(name="Calibri", size=11, bold=True, color=INK)
F_N = Font(name="Calibri", size=11, color=INK)
F_S = Font(name="Calibri", size=9, italic=True, color="6C6880")
FILL_H = PatternFill("solid", fgColor=VIOLET)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")  # celdas de entrada
FILL_CALC = PatternFill("solid", fgColor="EEF0FF")
FILL_TOT = PatternFill("solid", fgColor="DCEFD9")
THIN = Side(style="thin", color="DADCE0")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0 "€";-#,##0 "€"'
USD = '#,##0 "USD"'
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")


def head(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font = F_H
        c.fill = FILL_H
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BOX


def cell(ws, ref, value, font=F_N, fill=None, fmt=None, align=None):
    c = ws[ref]
    c.value = value
    c.font = font
    c.border = BOX
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if align:
        c.alignment = align
    return c


def widths(ws, ws_widths):
    for i, w in enumerate(ws_widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w


def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    widths(ws, [4, 110])
    ws["B1"] = "Matriz para elegir el país de tu empresa · Nómada Code (EJEMPLO FICTICIO)"
    ws["B1"].font = F_TITLE
    lines = [
        AVISO,
        "",
        "CÓMO SE USA (35 minutos)",
        "1. Perfil: responde las 8 líneas. Lo más importante: dónde vive cada persona socia y desde dónde se toman las decisiones.",
        "2. Supuestos: cambia las celdas amarillas por los presupuestos reales que te den (gestoría, servicio de constitución, banco).",
        "   El tipo de cambio USD→EUR está en C15. En Google Sheets puedes sustituirlo por =GOOGLEFINANCE(\"CURRENCY:USDEUR\").",
        "3. Coste3: no se toca. Calcula el coste único, el anual, el total a 3 años y la puntuación de coste (1–5) de cada país.",
        "4. Matriz: reparte 100 puntos de peso en B4:B9 y puntúa de 1 a 5 cada país (C4:F9). La fila de coste viene de Coste3.",
        "   Escribe en la columna G por qué das cada nota y marca (verificar) lo que dependa de un dato que aún no has comprobado.",
        "5. Fuentes: por cada (verificar), abre la fuente oficial, anota la fecha y cambia el estado. Si no hay fuente clara → «Pregunta para asesoría».",
        "6. Escenarios: cambia los pesos de las columnas C y D. Si el ganador cambia con un ajuste pequeño, la decisión está ajustada: pregunta más.",
        "7. Dashboard: el resumen para llevar a la reunión con la asesoría (junto con guion-reunion-asesoria.docx).",
        "",
        "CÓDIGO DE COLORES",
        "Amarillo = celda de entrada (la cambias tú) · Azul = cálculo (no lo toques) · Verde = resultado.",
        "",
        "FÓRMULAS CLAVE (Excel y Google Sheets las traducen a tu idioma)",
        "Matriz!C11  =SUMPRODUCT($B$4:$B$9,C4:C9)/100   → nota ponderada de cada país (SUMAPRODUCTO)",
        "Matriz!C12  =RANK(C11,$C$11:$F$11)              → puesto (JERARQUIA)",
        "Coste3!F4   =ROUND(5-4*(E4-MIN($E$4:$E$7))/(MAX($E$4:$E$7)-MIN($E$4:$E$7)),0) → el más barato saca 5 y el más caro 1",
        "Escenarios!B18 =INDEX($A$13:$A$16,MATCH(MAX(B13:B16),B13:B16,0)) → ganador de cada escenario",
        "",
        "Fuentes comprobadas el " + VERIFIED + ". Los importes y las normas cambian: vuelve a comprobarlos antes de decidir.",
    ]
    for i, l in enumerate(lines, start=3):
        c = ws.cell(row=i, column=2, value=l)
        c.font = F_B if l.isupper() and l else F_N
        c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[3].height = 48

    # ── Perfil ──
    ws = wb.create_sheet("Perfil")
    widths(ws, [46, 80])
    ws["A1"] = "Perfil de la empresa (ejemplo: Nómada Code, inventada)"
    ws["A1"].font = F_TITLE
    head(ws, 3, ["Pregunta", "Respuesta"])
    perfil = [
        ("Actividad", "Consultora de desarrollo de software B2B (ejemplo ficticio)"),
        ("Dónde vive cada persona socia", "Lucía Ferrer: Valencia (España) · Diego Salas: Ciudad de México (México)"),
        ("Desde dónde se dirige (dónde se deciden las cosas)", "Decisiones a medias en videollamada; la cuenta y los contratos los gestiona Lucía desde Valencia"),
        ("Clientes y moneda", "55 % Europa (EUR) · 45 % Estados Unidos (USD)"),
        ("Facturación prevista año 1", "180.000 € (ilustrativo)"),
        ("Cómo cobráis", "Transferencia (SEPA y ACH/wire) y pasarela de pago para proyectos pequeños"),
        ("Contratación prevista", "Dos contractors en Latinoamérica en el año 2"),
        ("Presupuesto anual máximo para mantener la sociedad", "3.000 €"),
        ("Países candidatos", "España (SL), Estonia (OÜ), Irlanda (Ltd), EE. UU. (LLC en Delaware)"),
    ]
    for i, (q, a) in enumerate(perfil, start=4):
        cell(ws, f"A{i}", q, F_B, align=WRAP)
        cell(ws, f"B{i}", a, F_N, FILL_IN, align=WRAP)
        ws.row_dimensions[i].height = 32

    # ── Supuestos ──
    ws = wb.create_sheet("Supuestos")
    widths(ws, [46, 9, 14, 14, 14, 16, 90])
    ws["A1"] = "Supuestos de coste (ilustrativos · cámbialos por presupuestos reales)"
    ws["A1"].font = F_TITLE
    ws["A2"] = "Importes en EUR salvo la columna de EE. UU., en USD. " + AVISO
    ws["A2"].font = F_S
    head(ws, 3, ["Partida", "Tipo", "España (EUR)", "Estonia (EUR)", "Irlanda (EUR)", "EE. UU. (USD)", "Nota y fuente"])
    dv_tipo = DataValidation(type="list", formula1='"Única,Anual"', allow_blank=False)
    dv_num = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", showErrorMessage=True, error="Importe en número, 0 o más")
    ws.add_data_validation(dv_tipo)
    ws.add_data_validation(dv_num)
    for i, (name, tipo, vals, note) in enumerate(PARTIDAS, start=4):
        cell(ws, f"A{i}", name, F_N, align=WRAP)
        cell(ws, f"B{i}", tipo, F_N, FILL_IN, align=CENTER)
        dv_tipo.add(f"B{i}")
        for j, v in enumerate(vals):
            col = "CDEF"[j]
            cell(ws, f"{col}{i}", v, F_N, FILL_IN, USD if col == "F" else EUR)
            dv_num.add(f"{col}{i}")
        cell(ws, f"G{i}", note, F_S, align=WRAP)
        ws.row_dimensions[i].height = 30
    last = 3 + len(PARTIDAS)  # 12
    cell(ws, "A14", "Supuestos generales", F_B)
    cell(ws, "A15", "Tipo de cambio USD → EUR", F_N)
    cell(ws, "C15", FX, F_N, FILL_IN, "0.00")
    cell(ws, "G15", "Ilustrativo. En Google Sheets: =GOOGLEFINANCE(\"CURRENCY:USDEUR\")", F_S)
    cell(ws, "A16", "Años del horizonte", F_N)
    cell(ws, "C16", YEARS, F_N, FILL_IN, "0")
    dv_years = DataValidation(type="whole", operator="between", formula1="1", formula2="10")
    ws.add_data_validation(dv_years)
    dv_years.add("C16")
    cell(ws, "A18", "Referencia fiscal nominal (NO es lo que pagarás: depende de dónde se dirige)", F_B)
    refs = [
        "25 % general; 15 % los dos primeros periodos con base positiva para entidades de nueva creación (AEAT, verificar)",
        "0 % sobre beneficio no distribuido; 22/78 al distribuir (EMTA)",
        "12,5 % sobre rentas comerciales (Revenue, verificar requisitos)",
        "LLC transparente: tributa cada socia en su país de residencia (IRS + asesoría en España y México)",
    ]
    for j, r in enumerate(refs):
        cell(ws, f"{'CDEF'[j]}19", r, F_S, align=WRAP)
    ws.row_dimensions[19].height = 90
    cell(ws, "A19", "Tipo nominal de referencia", F_N, align=WRAP)

    # ── Coste3 ──
    ws = wb.create_sheet("Coste3")
    widths(ws, [26, 16, 16, 12, 18, 16, 14, 14, 14])
    ws["A1"] = "Coste de la sociedad en el horizonte (EUR) · no se edita"
    ws["A1"].font = F_TITLE
    ws["A2"] = "Únicos = filas «Única» de Supuestos; Anuales = filas «Anual». EE. UU. convertido con Supuestos!C15."
    ws["A2"].font = F_S
    head(ws, 3, ["País", "Coste único", "Coste anual", "Años", "Total horizonte", "Puntuación coste (1–5)", "Año 1", "Año 2", "Año 3"])
    for k, country in enumerate(COUNTRIES):
        r = 4 + k
        col = "CDEF"[k]
        fxm = "*Supuestos!$C$15" if col == "F" else ""
        cell(ws, f"A{r}", country, F_B)
        cell(ws, f"B{r}", f'=SUMIF(Supuestos!$B$4:$B${last},"Única",Supuestos!{col}$4:{col}${last}){fxm}', F_N, FILL_CALC, EUR)
        cell(ws, f"C{r}", f'=SUMIF(Supuestos!$B$4:$B${last},"Anual",Supuestos!{col}$4:{col}${last}){fxm}', F_N, FILL_CALC, EUR)
        cell(ws, f"D{r}", "=Supuestos!$C$16", F_N, FILL_CALC, "0")
        cell(ws, f"E{r}", f"=B{r}+C{r}*D{r}", F_B, FILL_CALC, EUR)
        cell(ws, f"F{r}", f"=IF(MAX($E$4:$E$7)=MIN($E$4:$E$7),5,ROUND(5-4*(E{r}-MIN($E$4:$E$7))/(MAX($E$4:$E$7)-MIN($E$4:$E$7)),0))", F_B, FILL_TOT, "0", CENTER)
        cell(ws, f"G{r}", f"=B{r}+C{r}", F_N, FILL_CALC, EUR)
        cell(ws, f"H{r}", f"=G{r}+C{r}", F_N, FILL_CALC, EUR)
        cell(ws, f"I{r}", f"=H{r}+C{r}", F_N, FILL_CALC, EUR)
    cell(ws, "A8", "Más barato", F_B)
    cell(ws, "E8", "=INDEX($A$4:$A$7,MATCH(MIN(E4:E7),E4:E7,0))", F_B, FILL_TOT)
    cell(ws, "A9", "Diferencia más caro − más barato", F_N)
    cell(ws, "E9", "=MAX(E4:E7)-MIN(E4:E7)", F_N, FILL_CALC, EUR)
    ch = BarChart()
    ch.type = "col"
    ch.title = "Coste acumulado por año (EUR, ilustrativo)"
    ch.y_axis.title = "EUR"
    data = Reference(ws, min_col=7, max_col=9, min_row=3, max_row=7)
    cats = Reference(ws, min_col=1, min_row=4, max_row=7)
    ch.add_data(data, titles_from_data=True)
    ch.set_categories(cats)
    ch.height, ch.width = 8, 18
    ws.add_chart(ch, "A12")

    # ── Matriz ──
    ws = wb.create_sheet("Matriz")
    widths(ws, [34, 9, 14, 14, 14, 20, 90])
    ws["A1"] = "Matriz de decisión ponderada · Nómada Code (EJEMPLO)"
    ws["A1"].font = F_TITLE
    ws["A2"] = "Pesos en B (suman 100) · notas de 1 a 5 · la fila de coste viene de Coste3 · " + AVISO
    ws["A2"].font = F_S
    head(ws, 3, ["Criterio", "Peso", *SHORT, "Por qué esta nota · (verificar) si falta comprobarlo"])
    dv_w = DataValidation(type="whole", operator="between", formula1="0", formula2="100", showErrorMessage=True, error="Peso entre 0 y 100")
    dv_s = DataValidation(type="whole", operator="between", formula1="1", formula2="5", showErrorMessage=True, error="Nota entera de 1 a 5")
    ws.add_data_validation(dv_w)
    ws.add_data_validation(dv_s)
    for i, (name, w) in enumerate(CRITERIA):
        r = 4 + i
        cell(ws, f"A{r}", name, F_B, align=WRAP)
        cell(ws, f"B{r}", w, F_N, FILL_IN, "0", CENTER)
        dv_w.add(f"B{r}")
        for k in range(4):
            col = "CDEF"[k]
            if i == 1:
                cell(ws, f"{col}{r}", f"=Coste3!F{4 + k}", F_N, FILL_CALC, "0", CENTER)
            else:
                cell(ws, f"{col}{r}", SCORES[i][k], F_N, FILL_IN, "0", CENTER)
                dv_s.add(f"{col}{r}")
        cell(ws, f"G{r}", WHY[i] + ("" if i == 1 else " (verificar)" if i in (0, 2) else ""), F_S, align=WRAP)
        ws.row_dimensions[r].height = 32
    cell(ws, "A10", "Suma de pesos", F_B)
    cell(ws, "B10", "=SUM(B4:B9)", F_B, FILL_CALC, "0", CENTER)
    cell(ws, "C10", '=IF(B10=100,"OK","Los pesos deben sumar 100")', F_B)
    cell(ws, "A11", "Nota ponderada (sobre 5)", F_B)
    cell(ws, "A12", "Puesto", F_B)
    for k in range(4):
        col = "CDEF"[k]
        cell(ws, f"{col}11", f"=SUMPRODUCT($B$4:$B$9,{col}4:{col}9)/100", F_B, FILL_TOT, "0.00", CENTER)
        cell(ws, f"{col}12", f"=RANK({col}11,$C$11:$F$11)", F_B, FILL_TOT, '0"º"', CENTER)
    cell(ws, "A14", "Ganador", F_B)
    cell(ws, "C14", "=INDEX($C$3:$F$3,MATCH(MAX(C11:F11),C11:F11,0))", F_B, FILL_TOT)
    cell(ws, "A15", "Ventaja sobre el segundo", F_N)
    cell(ws, "C15", "=LARGE(C11:F11,1)-LARGE(C11:F11,2)", F_N, FILL_CALC, "0.00")
    cell(ws, "A16", "Lectura", F_N)
    cell(ws, "C16", '=IF(C15<0.2,"Ajustada: pregunta más antes de decidir","Ventaja clara")', F_B)
    ws.conditional_formatting.add(
        "C4:F9",
        ColorScaleRule(start_type="num", start_value=1, start_color="F8D7D3", mid_type="num", mid_value=3, mid_color="FDF3C4", end_type="num", end_value=5, end_color="BFE5C6"),
    )
    ws.conditional_formatting.add("B10", CellIsRule(operator="notEqual", formula=["100"], fill=PatternFill("solid", fgColor="F8D7D3")))
    ws.freeze_panes = "B4"

    # ── Escenarios ──
    ws = wb.create_sheet("Escenarios")
    widths(ws, [34, 16, 18, 16, 50])
    ws["A1"] = "Análisis de sensibilidad: ¿aguanta el ganador si cambian tus prioridades?"
    ws["A1"].font = F_TITLE
    ws["A2"] = "La columna Base copia los pesos de Matriz. Cambia los de C y D (suman 100). Las notas vienen de Matriz."
    ws["A2"].font = F_S
    names = list(SCENARIOS)
    head(ws, 3, ["Criterio", *names, "Qué representa"])
    meaning = {
        0: "Base: tus prioridades de hoy",
        1: "Clientes EE. UU.: si el mercado americano pasa a ser lo principal",
        2: "Coste mínimo: si el presupuesto manda",
    }
    for i, (name, _) in enumerate(CRITERIA):
        r = 4 + i
        cell(ws, f"A{r}", name, F_B, align=WRAP)
        cell(ws, f"B{r}", f"=Matriz!B{r}", F_N, FILL_CALC, "0", CENTER)
        cell(ws, f"C{r}", SCENARIOS[names[1]][i], F_N, FILL_IN, "0", CENTER)
        cell(ws, f"D{r}", SCENARIOS[names[2]][i], F_N, FILL_IN, "0", CENTER)
        if i < 3:
            cell(ws, f"E{r}", meaning[i], F_S)
    cell(ws, "A10", "Suma de pesos", F_B)
    for col in "BCD":
        cell(ws, f"{col}10", f"=SUM({col}4:{col}9)", F_B, FILL_CALC, "0", CENTER)
    head(ws, 12, ["País", *names])
    for k, country in enumerate(SHORT):
        r = 13 + k
        mcol = "CDEF"[k]
        cell(ws, f"A{r}", country, F_B)
        for col in "BCD":
            cell(ws, f"{col}{r}", f"=SUMPRODUCT({col}$4:{col}$9,Matriz!${mcol}$4:${mcol}$9)/100", F_N, FILL_CALC, "0.00", CENTER)
    cell(ws, "A18", "Ganador", F_B)
    cell(ws, "A19", "Ventaja sobre el segundo", F_N)
    cell(ws, "A20", "Lectura", F_N)
    for col in "BCD":
        cell(ws, f"{col}18", f"=INDEX($A$13:$A$16,MATCH(MAX({col}13:{col}16),{col}13:{col}16,0))", F_B, FILL_TOT, align=CENTER)
        cell(ws, f"{col}19", f"=LARGE({col}13:{col}16,1)-LARGE({col}13:{col}16,2)", F_N, FILL_CALC, "0.00", CENTER)
        cell(ws, f"{col}20", f'=IF({col}19<0.2,"Ajustada","Sólida")', F_B, align=CENTER)
    cell(ws, "A22", "¿Cuántos escenarios gana el ganador base?", F_B)
    cell(ws, "D22", "=COUNTIF(B18:D18,B18)&\" de 3\"", F_B, FILL_TOT, align=CENTER)
    ch = BarChart()
    ch.type = "col"
    ch.title = "Nota por escenario"
    ch.add_data(Reference(ws, min_col=2, max_col=4, min_row=12, max_row=16), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=1, min_row=13, max_row=16))
    ch.y_axis.scaling.min = 0
    ch.y_axis.scaling.max = 5
    ch.height, ch.width = 8, 16
    ws.add_chart(ch, "F3")

    # ── Fuentes ──
    ws = wb.create_sheet("Fuentes")
    widths(ws, [10, 16, 60, 70, 14, 22, 40])
    ws["A1"] = "Fuentes oficiales: un dato, una fuente, una fecha"
    ws["A1"].font = F_TITLE
    head(ws, 3, ["País", "Criterio", "Dato a comprobar", "Fuente oficial", "Fecha consulta", "Estado", "Nota"])
    dv_e = DataValidation(type="list", formula1='"Pendiente,Verificado,Pregunta para asesoría"', allow_blank=False)
    ws.add_data_validation(dv_e)
    for i, (pais, crit, dato, url) in enumerate(SOURCES, start=4):
        cell(ws, f"A{i}", pais, F_N)
        cell(ws, f"B{i}", crit, F_N)
        cell(ws, f"C{i}", dato, F_N, align=WRAP)
        c = cell(ws, f"D{i}", url, Font(name="Calibri", size=10, color="1A73E8", underline="single"))
        c.hyperlink = url
        cell(ws, f"E{i}", VERIFIED if i < 8 else "", F_N, FILL_IN)
        cell(ws, f"F{i}", "Verificado" if i < 8 else "Pendiente", F_N, FILL_IN)
        dv_e.add(f"F{i}")
        cell(ws, f"G{i}", "", F_N, FILL_IN)
    lr = 3 + len(SOURCES)
    cell(ws, f"C{lr + 2}", "Verificados", F_B)
    cell(ws, f"F{lr + 2}", f'=COUNTIF(F4:F{lr},"Verificado")&" de "&COUNTA(F4:F{lr})', F_B, FILL_TOT)
    cell(ws, f"C{lr + 3}", "Preguntas para la asesoría", F_B)
    cell(ws, f"F{lr + 3}", f'=COUNTIF(F4:F{lr},"Pregunta para asesoría")', F_B, FILL_TOT)
    ws.conditional_formatting.add(f"F4:F{lr}", CellIsRule(operator="equal", formula=['"Verificado"'], fill=PatternFill("solid", fgColor="DCEFD9")))
    ws.conditional_formatting.add(f"F4:F{lr}", CellIsRule(operator="equal", formula=['"Pendiente"'], fill=PatternFill("solid", fgColor="F8D7D3")))

    # ── Dashboard ──
    ws = wb.create_sheet("Dashboard")
    widths(ws, [34, 18, 18, 18, 18])
    ws["A1"] = "Dashboard · lo que llevas a la asesoría"
    ws["A1"].font = F_TITLE
    ws["A2"] = AVISO
    ws["A2"].font = F_S
    rows = [
        ("Ganador con tus pesos", "=Matriz!C14"),
        ("Nota del ganador", "=MAX(Matriz!C11:F11)"),
        ("Ventaja sobre el segundo", "=Matriz!C15"),
        ("Lectura", "=Matriz!C16"),
        ("Escenarios que gana", "=Escenarios!D22"),
        ("País más barato a 3 años", "=Coste3!E8"),
        ("Fuentes verificadas", f"=Fuentes!F{lr + 2}"),
        ("Preguntas abiertas para la asesoría", f"=Fuentes!F{lr + 3}"),
    ]
    for i, (k, f) in enumerate(rows, start=4):
        cell(ws, f"A{i}", k, F_B)
        cell(ws, f"B{i}", f, F_B, FILL_TOT, "0.00" if "Nota" in k or "Ventaja" in k else None)
    head(ws, 13, ["País", "Nota", "Puesto", "Coste 3 años"])
    for k, country in enumerate(SHORT):
        r = 14 + k
        col = "CDEF"[k]
        cell(ws, f"A{r}", country, F_B)
        cell(ws, f"B{r}", f"=Matriz!{col}11", F_N, FILL_CALC, "0.00", CENTER)
        cell(ws, f"C{r}", f"=Matriz!{col}12", F_N, FILL_CALC, '0"º"', CENTER)
        cell(ws, f"D{r}", f"=Coste3!E{4 + k}", F_N, FILL_CALC, EUR)
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Nota ponderada (sobre 5)"
    ch.add_data(Reference(ws, min_col=2, min_row=13, max_row=17), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=1, min_row=14, max_row=17))
    ch.x_axis.scaling.min = 0
    ch.legend = None
    ch.height, ch.width = 7, 14
    ws.add_chart(ch, "F3")

    wb.active = wb.sheetnames.index("Instrucciones")
    p = OUT / "matriz-pais-nomada-code.xlsx"
    wb.save(p)
    return p


# ── CSV de fuentes ───────────────────────────────────────
def build_csv() -> Path:
    p = OUT / "fuentes-oficiales.csv"
    with p.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["pais", "criterio", "dato_a_comprobar", "fuente_oficial", "fecha_consulta", "estado"])
        for i, (pais, crit, dato, url) in enumerate(SOURCES):
            w.writerow([pais, crit, dato, url, "2026-12-02" if i < 4 else "", "Verificado" if i < 4 else "Pendiente"])
    return p


# ── Prompts ──────────────────────────────────────────────
PROMPTS = """# Prompts · Elegir el país de tu empresa (45 MIN CHALLENGE PRO)

> Ejemplo de uso con Nómada Code (empresa inventada). La IA sirve para investigar y preparar
> preguntas, no para decidir: nada de esto es asesoramiento legal ni fiscal. Confirma con una asesoría.

## 0. Instrucciones del proyecto (ChatGPT → Proyectos → Nuevo proyecto → Instrucciones)

Pega esto como instrucciones del proyecto «País de la empresa». Todo lo que hables dentro del
proyecto las respetará, y puedes subir al proyecto la hoja matriz-pais-nomada-code.xlsx.

```
Eres analista de expansión internacional para pequeñas empresas de servicios digitales.
Reglas:
1. No das asesoramiento legal ni fiscal. Preparas resúmenes y preguntas para una asesoría.
2. Cada dato lleva su fuente oficial (registro mercantil, agencia tributaria, boletín oficial,
   programa de gobierno) con URL. Si no la encuentras, escribe «sin fuente oficial».
3. Marca con (verificar) todo dato que pueda haber cambiado o dependa de la situación personal.
4. Siempre separas tres capas: dónde se registra la sociedad, desde dónde se dirige
   (sede de dirección efectiva) y dónde viven las personas socias.
5. Cifras en la moneda original y fecha de la fuente. Nunca inventes importes.
6. Respondes en español de España, en tablas cuando compares.
```

## 1. Investigación profunda (ChatGPT → «Investigación profunda» / Deep research)

```
Compara estos países para abrir una sociedad: España (SL), Estonia (OÜ), Irlanda (Ltd),
Estados Unidos (LLC en Delaware).

Perfil (ejemplo ficticio):
- Personas socias: una vive en Valencia (España) y otra en Ciudad de México (México).
- Las decisiones se toman a medias en videollamada; la cuenta y los contratos se gestionan desde Valencia.
- Clientes: 55 % Europa (EUR) y 45 % EE. UU. (USD). Facturación prevista: 180.000 € el año 1.
- Cobros por transferencia y pasarela. Dos contractors en Latinoamérica el año 2.

Para cada país y estos seis criterios —fiscalidad y doble imposición, coste total a 3 años
(constitución + mantenimiento anual), estructura societaria (socios no residentes, capital,
administradores), banca y cobros en EUR y USD, credibilidad con clientes europeos y
americanos, gestión 100 % en remoto— dame:
1. Lo esencial en dos frases.
2. Qué depende de dónde viven las socias y desde dónde se dirige la empresa.
3. Importes oficiales (tasas, impuestos anuales) con su URL y fecha.
4. Fuente oficial (URL).
Termina con una tabla resumen país × criterio y una lista de lo que debo verificar.
```

## 2. Puntuaciones con justificación

```
Con esa investigación, puntúa de 1 a 5 cada país en cada criterio, desde el punto de vista
de mi perfil. Una línea de justificación por nota. Marca con (verificar) las notas que dependan
de un dato que aún no he comprobado. Devuélvelo como tabla con columnas:
Criterio | España | Estonia | Irlanda | EE. UU. | Justificación
para pegarla en la pestaña Matriz (C4:F9 y columna G).
```

## 3. Abogado del diablo (antes de decidir)

```
Mi matriz da como ganador [país] con [nota] y una ventaja de [x] puntos sobre [segundo].
Haz de abogado del diablo: dame los 5 motivos más fuertes por los que podría ser una mala
elección para mi perfil, ordenados por riesgo, con la fuente oficial de cada uno.
Después dime qué escenario de pesos haría ganar al segundo país.
```

## 4. Preguntas para la asesoría

```
Prepara 20 preguntas para una asesoría internacional sobre abrir la sociedad en [país elegido].
Las socias viven en España y México; la empresa se dirige desde [lugar]; clientes en UE y EE. UU.
Agrúpalas en: residencia fiscal de la sociedad, obligaciones de cada socia en su país,
convenios de doble imposición, facturación e IVA a clientes de la UE y de EE. UU.,
banca y cobros, contabilidad y calendario de declaraciones, coste anual total, contratación de
contractors y qué pasa si una socia cambia de país. Ordénalas de más a menos importante.
```

## Truco: contraste con Perplexity

Pega el prompt 1 en Perplexity con el modo de búsqueda académica o «Investigación» y compara las
fuentes: si las dos herramientas citan la misma fuente oficial con el mismo importe, márcalo como
verificado en la pestaña Fuentes; si no coinciden, conviértelo en pregunta para la asesoría.
"""


def build_md() -> Path:
    p = OUT / "prompts-investigacion-pais.md"
    p.write_text(PROMPTS, encoding="utf-8")
    return p


# ── DOCX: guion de reunión ───────────────────────────────
QUESTIONS = {
    "1. Residencia fiscal de la sociedad": [
        "Si las decisiones se toman en videollamada y la cuenta se gestiona desde Valencia, ¿dónde tendría su sede de dirección efectiva la sociedad?",
        "¿Qué pruebas documentales (actas, firmas, ubicación de la administración) conviene guardar para que la residencia fiscal sea coherente?",
        "Si abriéramos la sociedad fuera de España, ¿qué riesgo concreto hay de que se considere residente en España (art. 8 LIS)?",
        "Para una LLC con dos socias, ¿cómo trata España las rentas que se atribuyen a la socia residente aquí?",
    ],
    "2. Obligaciones de cada persona socia": [
        "¿Qué declara la socia residente en España por su participación y por los dividendos o rentas atribuidas?",
        "¿Qué obligaciones tiene la socia residente en México ante el SAT por participar en una sociedad extranjera?",
        "¿Aplica el convenio de doble imposición España–México a nuestro caso? ¿Qué retenciones habría al repartir dividendos?",
        "Si una socia cambia de país de residencia, ¿qué hay que comunicar y qué consecuencias tiene?",
    ],
    "3. Facturación e IVA": [
        "¿Cómo facturamos servicios B2B a clientes de otros países de la UE (inversión del sujeto pasivo, ROI/VIES)?",
        "¿Cómo facturamos a clientes de EE. UU. y qué hay que declarar en España?",
        "¿Necesitamos alta en el Registro de Operadores Intracomunitarios desde el primer día?",
    ],
    "4. Banca y cobros": [
        "¿Hay algún problema en usar una cuenta de una entidad de pago (p. ej., Wise Business) con datos de cuenta en USD como cuenta principal?",
        "¿Qué declaraciones informativas implican tener cuentas o saldos en el extranjero (p. ej., modelo 720 o equivalentes)?",
        "¿Cómo se contabilizan las diferencias de cambio de cobros en USD?",
    ],
    "5. Contabilidad, calendario y coste": [
        "¿Cuál es el calendario anual de declaraciones de la sociedad y quién presenta cada una?",
        "¿Cuál es el coste anual cerrado de vuestra asesoría para una sociedad como la nuestra?",
        "¿Qué régimen de tipo reducido para entidades de nueva creación nos aplicaría y con qué requisitos?",
    ],
    "6. Contratación y salida": [
        "Para contratar dos contractors en Latinoamérica el año 2, ¿qué riesgos de relación laboral encubierta debemos vigilar?",
        "¿Qué documentación nos pedís para facturas de contractors extranjeros?",
        "Si en dos años queremos abrir una filial en EE. UU., ¿qué deberíamos preparar desde ahora?",
    ],
}


def build_docx() -> Path:
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Pt, RGBColor

    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)

    def shade(c, hex_):
        tcPr = c._tc.get_or_add_tcPr()
        s = OxmlElement("w:shd")
        s.set(qn("w:val"), "clear")
        s.set(qn("w:color"), "auto")
        s.set(qn("w:fill"), hex_)
        tcPr.append(s)

    t = d.add_heading("Guion de reunión con tu asesoría internacional", 0)
    p = d.add_paragraph("Caso de ejemplo: Nómada Code (empresa inventada) · 45 MIN CHALLENGE PRO · ActiveXRemote")
    p.runs[0].font.color.rgb = RGBColor(0x6C, 0x68, 0x80)
    av = d.add_paragraph()
    r = av.add_run("Aviso. " + AVISO)
    r.italic = True
    r.font.size = Pt(9)

    d.add_heading("Antes de la reunión (envíalo con 48 h)", 1)
    for x in [
        "Perfil de la empresa (pestaña Perfil de matriz-pais-nomada-code.xlsx).",
        "Dashboard de la matriz con el ganador, la ventaja y los escenarios.",
        "Lista de fuentes marcadas como «Pregunta para asesoría».",
        "Previsión de facturación del año 1 por moneda y país de cliente.",
        "Documento de identidad y residencia fiscal de cada persona socia (certificado si lo tenéis).",
    ]:
        d.add_paragraph(x, style="List Bullet")

    d.add_heading("Agenda de 45 minutos", 1)
    tb = d.add_table(rows=1, cols=3)
    tb.style = "Light Grid Accent 1"
    for c, h in zip(tb.rows[0].cells, ["Minuto", "Bloque", "Objetivo"]):
        c.text = h
    for row in [
        ("0–5", "Contexto", "Perfil y lo que ha salido en la matriz"),
        ("5–20", "Residencia y socias", "Bloques 1 y 2: dónde tributa la sociedad y cada socia"),
        ("20–30", "Facturación y banca", "Bloques 3 y 4"),
        ("30–40", "Calendario y coste", "Bloques 5 y 6, presupuesto cerrado"),
        ("40–45", "Decisión", "Próximo paso, responsable y fecha"),
    ]:
        cells = tb.add_row().cells
        for c, v in zip(cells, row):
            c.text = v

    d.add_heading("Las 20 preguntas", 1)
    n = 1
    for block, qs in QUESTIONS.items():
        d.add_heading(block, 2)
        for q in qs:
            para = d.add_paragraph()
            para.add_run(f"{n}. ").bold = True
            para.add_run(q)
            ans = d.add_paragraph("Respuesta: ______________________________________________")
            ans.runs[0].font.color.rgb = RGBColor(0x9A, 0x96, 0xAE)
            n += 1

    d.add_page_break()
    d.add_heading("Resumen de la decisión (una página)", 1)
    tb = d.add_table(rows=0, cols=2)
    tb.style = "Table Grid"
    for k, v in [
        ("País y forma societaria", "Ejemplo: España · SL (estatutos tipo, constitución telemática)"),
        ("Por qué (los dos criterios que más pesan)", "Fiscalidad coherente con la dirección desde Valencia; coste más bajo a 3 años"),
        ("Nota y ventaja en la matriz", "4,00 frente a 3,85 (EE. UU.): ajustada; gana 2 de 3 escenarios"),
        ("Cómo cubrimos la debilidad", "Cobros en USD con datos de cuenta en USD de la cuenta multidivisa"),
        ("Riesgos y dudas abiertas", "Tratamiento de dividendos para la socia de México; IVA de servicios a EE. UU."),
        ("Coste anual de un presupuesto real", "_____ € (pídelo por escrito)"),
        ("Próximo paso, responsable y fecha", "Certificado de denominación en el RMC · Lucía · __/__/____"),
    ]:
        cells = tb.add_row().cells
        cells[0].text = k
        cells[1].text = v
        shade(cells[0], "EEF0FF")
        cells[0].paragraphs[0].runs[0].bold = True
    f = d.add_paragraph()
    f.alignment = WD_ALIGN_PARAGRAPH.LEFT
    rr = f.add_run("\nLas cifras del ejemplo son inventadas. Rellena el tuyo con datos de un presupuesto real y la confirmación de tu asesoría.")
    rr.italic = True
    rr.font.size = Pt(9)
    p = OUT / "guion-reunion-asesoria.docx"
    d.save(p)
    return p


# ── PDF: rutas de constitución ───────────────────────────
ROUTES = [
    {
        "pais": "España · Sociedad Limitada (SL)",
        "via": "Constitución telemática con CIRCE y el DUE desde el PAE electrónico",
        "pasos": [
            "Certificado negativo de denominación en el Registro Mercantil Central (rmc.es).",
            "Certificado electrónico de al menos una persona socia (FNMT o DNIe).",
            "Abrir la cuenta de empresa y aportar el capital (desde 1 € con la Ley 18/2022) y pedir el certificado bancario.",
            "Rellenar el DUE en el PAE electrónico (Alta SRL): se genera el código CIRCE.",
            "Firma de la escritura en notaría (la cita la gestiona el sistema) con estatutos tipo.",
            "Inscripción en el Registro Mercantil, NIF definitivo y alta censal (modelo 036) a través del DUE.",
        ],
        "coste": "Aranceles reducidos con estatutos tipo (RD 421/2015) + certificado de denominación. En la hoja: 510 € con apoyo de gestoría y la apertura de cuenta (ilustrativo).",
        "ojo": "La persona socia de México necesita NIE o NIF para ser socia. Pide a la asesoría cuánto tarda.",
        "fuentes": ["paeelectronico.es → Crea tu empresa por ti mismo", "boe.es → RD 421/2015", "rmc.es → Denominaciones"],
    },
    {
        "pais": "Estonia · Osaühing (OÜ)",
        "via": "e-Residency + registro online en el e-Business Register",
        "pasos": [
            "Solicitar la e-Residency (150 € por persona) en eresident.politsei.ee; comprobación de identidad hasta 30 días.",
            "Recoger la tarjeta en el punto elegido (2–5 semanas de entrega).",
            "Contratar domicilio legal y persona de contacto (200–400 €/año) con un proveedor autorizado.",
            "Registrar la OÜ en ariregister.rik.ee (tasa estatal 265 €), 15 min–1 h con la tarjeta.",
            "Abrir cuenta de empresa (banco o entidad de pago) y contratar contabilidad.",
        ],
        "coste": "650 € de alta en la hoja (2 × 150 de e-Residency + 265 de registro + 25 de servicio + 60 de cuenta) y 2.888 €/año con contabilidad, persona de contacto y asesoría en España.",
        "ojo": "Si la OÜ se dirige desde Valencia, la sede de dirección efectiva puede estar en España: Estonia no te ahorra la asesoría española.",
        "fuentes": ["e-resident.gov.ee/start-a-company", "e-resident.gov.ee/become-an-e-resident", "emta.ee → e-residents"],
    },
    {
        "pais": "Irlanda · Private Company Limited by Shares (Ltd)",
        "via": "Registro online en el CRO (CORE), normalmente con un formation agent",
        "pasos": [
            "Comprobar el nombre y preparar la constitución (Form A1) con un agente.",
            "Al menos un director residente en el EEE o, si no, un bono de seguro (Section 137).",
            "Nombrar secretario de la sociedad y domicilio registrado en Irlanda.",
            "Registro en el CRO y alta en Revenue (TR2).",
        ],
        "coste": "510 € de alta en la hoja (con la cuenta); 5.000 €/año con contabilidad, domicilio y asesoría en España (ilustrativo).",
        "ojo": "El 12,5 % es para rentas comerciales de una sociedad que realmente se gestiona en Irlanda (verificar en Revenue).",
        "fuentes": ["cro.ie", "revenue.ie → Corporation Tax", "revenue.ie → Company residence"],
    },
    {
        "pais": "EE. UU. · LLC en Delaware",
        "via": "Stripe Atlas (o servicio de formación equivalente)",
        "pasos": [
            "Alta en dashboard.stripe.com/register/atlas y elegir LLC.",
            "Atlas presenta el Certificate of Formation y da agente registrado el primer año.",
            "Solicitud del EIN al IRS (Atlas la tramita) y operating agreement.",
            "Cuenta bancaria en USD y, si procede, Stripe para cobrar.",
            "Cada año: impuesto anual de Delaware para LLC (400 USD, 1 de junio) y declaraciones del IRS (Form 1065 con dos socias).",
        ],
        "coste": "500 USD de alta; 100 USD/año de agente desde el 2.º año + 400 USD de Delaware + contable (en la hoja, 3.330 USD/año con asesoría en España).",
        "ojo": "La LLC suele ser transparente: las rentas se imputan a cada socia en su país. Confirma el tratamiento en España y en México.",
        "fuentes": ["stripe.com/atlas", "corp.delaware.gov/alt-entitytaxinstructions", "irs.gov → Form 1065"],
    },
]


def build_pdf() -> Path:
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle
    from reportlab.lib.units import mm
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont
    from reportlab.platypus import KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

    base, bold = "Helvetica", "Helvetica-Bold"
    for reg, bd in [("/System/Library/Fonts/Supplemental/Arial.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"), ("/Library/Fonts/Arial Unicode.ttf", None)]:
        if os.path.exists(reg):
            pdfmetrics.registerFont(TTFont("AXR", reg))
            base = "AXR"
            if bd and os.path.exists(bd):
                pdfmetrics.registerFont(TTFont("AXR-B", bd))
                bold = "AXR-B"
            else:
                bold = "AXR"
            break
    ink = colors.HexColor("#161326")
    violet = colors.HexColor("#5b4bf5")
    grey = colors.HexColor("#6c6880")
    H1 = ParagraphStyle("h1", fontName=bold, fontSize=20, leading=24, textColor=ink, spaceAfter=6)
    H2 = ParagraphStyle("h2", fontName=bold, fontSize=13.5, leading=17, textColor=violet, spaceBefore=10, spaceAfter=4)
    B = ParagraphStyle("b", fontName=base, fontSize=9.5, leading=13, textColor=ink)
    S = ParagraphStyle("s", fontName=base, fontSize=8, leading=10.5, textColor=grey)
    K = ParagraphStyle("k", fontName=bold, fontSize=9.5, leading=13, textColor=ink)

    p = OUT / "rutas-constitucion-4-paises.pdf"
    doc = SimpleDocTemplate(str(p), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=16 * mm,
                            title="Rutas de constitución en 4 países", author="ActiveXRemote")
    story = [
        Paragraph("Rutas de constitución en 4 países", H1),
        Paragraph("España (SL) · Estonia (OÜ) · Irlanda (Ltd) · EE. UU. (LLC en Delaware) — 45 MIN CHALLENGE PRO · ActiveXRemote", S),
        Spacer(1, 4),
        Paragraph("<b>Aviso.</b> " + AVISO, S),
        Spacer(1, 8),
    ]
    # tabla resumen
    rows = [["", "Alta (ilustrativo)", "Gestión remota", "Lo que más pesa"]]
    rows += [
        ["España (SL)", "≈ 510 € con gestoría", "Telemática + notaría", "Residencia coherente si la diriges desde España"],
        ["Estonia (OÜ)", "≈ 650 €", "100 % digital", "e-Residency no cambia tu residencia fiscal"],
        ["Irlanda (Ltd)", "≈ 510 €", "Con agente", "Director del EEE o bono; contabilidad cara"],
        ["EE. UU. (LLC)", "500 USD", "100 % online", "Transparencia fiscal: tributan las socias"],
    ]
    tbl = Table([[Paragraph(c, K if i == 0 or j == 0 else B) for j, c in enumerate(r)] for i, r in enumerate(rows)], colWidths=[30 * mm, 34 * mm, 34 * mm, 76 * mm])
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#eef0ff")),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#dadce0")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))
    story += [tbl, Spacer(1, 6)]
    for i, r in enumerate(ROUTES):
        block = [Paragraph(r["pais"], H2), Paragraph("<b>Vía:</b> " + r["via"], B), Spacer(1, 3)]
        steps = [[Paragraph(str(k + 1), K), Paragraph(s, B)] for k, s in enumerate(r["pasos"])]
        st = Table(steps, colWidths=[8 * mm, 166 * mm])
        st.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LINEBELOW", (0, 0), (-1, -1), 0.3, colors.HexColor("#ebe9f4"))]))
        block += [st, Spacer(1, 3), Paragraph("<b>Coste:</b> " + r["coste"], B), Paragraph("<b>Ojo:</b> " + r["ojo"], B), Paragraph("Fuentes oficiales: " + " · ".join(r["fuentes"]), S)]
        story.append(KeepTogether(block))
        if i == 1:
            story.append(PageBreak())
    story += [Spacer(1, 10), Paragraph("Comprobado el " + VERIFIED + ". Las tasas y los plazos cambian: vuelve a comprobarlos en la fuente oficial antes de empezar el trámite.", S)]
    doc.build(story)
    return p


if __name__ == "__main__":
    for fn in (build_xlsx, build_csv, build_md, build_docx, build_pdf):
        out = fn()
        print(f"{out.relative_to(ROOT)}  {out.stat().st_size:,} B")
