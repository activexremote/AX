#!/usr/bin/env python3
"""
Challenge 72 · Reino Unido: Ltd en 24 horas desde fuera, Companies House y
cuenta en libras (línea GLOBAL)

Genera los descargables en private/challenges/uk-ltd/:

  costes-plazos-uk-ltd.xlsx            Supuestos, costes en GBP año 1 y siguientes, Corporation Tax con
                                       desgravación marginal, cronograma, calendario, comparativa y fuentes
  guia-senior-uk-ltd.docx              Guía senior: cuándo no sirve, identidad, pasos, banca, IVA, riesgos, preguntas
  documentos-modelo-uk-ltd.zip         Checklist de documentación + 7 modelos editables (.docx)
  calendario-obligaciones-uk-ltd.ics   Obligaciones del caso con aviso 7 días antes
  calendario-obligaciones-uk-ltd.csv   Las mismas fechas con regla y fuente
  prompts-uk-ltd.md                    Prompts para revisar documentos y preparar a los asesores

Ejecuta:  python3 scripts/challenges/uk-ltd/build.py

El caso («Brisa Studio Ltd»: Inés Aranda, residente en Ciudad de México) es
INVENTADO. Cifras comprobadas el 4 dic. 2026 en gov.uk (Companies House y
HMRC), legislation.gov.uk, boe.es y en las páginas de precios de los
proveedores; cambian. No es asesoramiento legal ni fiscal.
"""
from __future__ import annotations

import csv
import io
import zipfile
from datetime import date, timedelta
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "uk-ltd"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
AVISO = (
    "Información general con un caso INVENTADO (Brisa Studio Ltd: Inés Aranda, residente en Ciudad de México). "
    "Cifras comprobadas el " + VERIFIED + " en gov.uk y en las páginas de precios de los proveedores; cambian. "
    "No es asesoramiento legal ni fiscal: confírmalo con un accountant en el Reino Unido y con un asesor fiscal de tu "
    "país de residencia (en España, un asesor fiscal colegiado)."
)
MODELO = (
    "MODELO EDITABLE — no es un documento oficial ni un formulario de Companies House o de HMRC. "
    "Debe revisarlo un profesional en el Reino Unido (accountant, solicitor o tu proveedor) antes de firmarlo."
)

# ── Estilos ───────────────────────────────────────────────
INK = "161326"
F_T = Font(name="Calibri", size=16, bold=True, color=INK)
F_H = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_B = Font(name="Calibri", size=11, bold=True, color=INK)
F_N = Font(name="Calibri", size=11, color=INK)
F_S = Font(name="Calibri", size=9, italic=True, color="6C6880")
FILL_H = PatternFill("solid", fgColor="5B4BF5")
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_OUT = PatternFill("solid", fgColor="EEF0FF")
FILL_OK = PatternFill("solid", fgColor="DCEFD9")
FILL_BAD = PatternFill("solid", fgColor="F8D7D3")
THIN = Side(style="thin", color="E2E3E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
GBP = '#,##0.00" £"'
GBP0 = '#,##0" £"'
DATE = "ddd dd/mm/yyyy"


def title(ws, text, sub=None):
    ws["A1"] = text
    ws["A1"].font = F_T
    ws["A2"] = sub or AVISO
    ws["A2"].font = F_S


def head(ws, row, labels, col=2):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font = F_H
        c.fill = FILL_H
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX


def put(ws, ref, value, font=F_N, fill=None, fmt=None, wrap=False):
    c = ws[ref]
    c.value = value
    c.font = font
    c.border = BOX
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if wrap:
        c.alignment = WRAP
    return c


def widths(ws, ws_widths):
    for i, w in enumerate(ws_widths):
        ws.column_dimensions[chr(65 + i)].width = w


# ── Datos del caso ────────────────────────────────────────
INC = date(2027, 1, 12)
SUPUESTOS = [
    ("Sociedad", "Brisa Studio Ltd (inventada)", "Nombre comprobado en Companies House"),
    ("Actividad", "Diseño de producto (UX/UI) B2B", "SIC 74100 · actividades de diseño especializado"),
    ("Socia y directora única", "Inés Aranda · 100 %", "También es la única PSC"),
    ("Residencia fiscal de la directora", "Ciudad de México (México)", "Cambia todo si vives en España: lee la guía, apartado 1"),
    ("Decisiones desde", "Ciudad de México", "La fila clave para la residencia de la sociedad y el IVA"),
    ("Clientes", "Startups de Londres · facturan en GBP", "B2B"),
    ("Facturación año 1 (£)", 95000, "Por encima o por debajo de 90.000 £: mira la pestaña Impuesto y la guía (IVA)"),
    ("Beneficio año 1 (£)", 60000, "Pasa a la pestaña Impuesto"),
    ("Sociedades asociadas (número)", 0, "Dividen los límites de 50.000 £ y 250.000 £"),
    ("Fecha de constitución", INC, "Pasa a la pestaña Calendario"),
    ("Personal code (no lo compartas)", None, "Companies House · verificación de identidad"),
]

# (concepto, precio publicado, IVA a sumar, tipo, fuente)
COSTES = [
    ("Paquete Non-Residents · parte de la tasa de Companies House incluida (sin IVA)", 100, 0, "Única",
     "https://www.1stformations.co.uk/package/non-residents/"),
    ("Paquete Non-Residents · resto del paquete (199,99 £ − 100 £), con IVA", 99.99, 0.20, "Única",
     "https://www.1stformations.co.uk/package/non-residents/"),
    ("Renovación de los tres domicilios (161 £ + IVA/año)", 161, 0.20, "Desde año 2",
     "https://www.1stformations.co.uk/package/non-residents/"),
    ("Renovación del servicio de cumplimiento (149,99 £; confirma si lleva IVA)", 149.99, 0, "Desde año 2",
     "https://www.1stformations.co.uk/package/non-residents/"),
    ("Contabilidad · referencia publicada 49 £ + IVA/mes (confirma qué incluye)", 588, 0.20, "Anual",
     "https://www.1stformations.co.uk/compare-packages/"),
    ("Wise Business · comisión única de los datos de cuenta", 50, 0, "Única", "https://wise.com/gb/pricing/business/receive"),
    ("Confirmation statement (tasa de Companies House, online)", 50, 0, "Desde año 2",
     "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees"),
    ("Escaneo de cartas · 0,50 £ por carta (pon tu estimación)", None, 0, "Anual",
     "https://www.1stformations.co.uk/package/non-residents/"),
]

FESTIVOS_UK_2027 = [
    (date(2027, 1, 1), "New Year's Day"),
    (date(2027, 3, 26), "Good Friday"),
    (date(2027, 3, 29), "Easter Monday"),
    (date(2027, 5, 3), "Early May bank holiday"),
    (date(2027, 5, 31), "Spring bank holiday"),
    (date(2027, 8, 30), "Summer bank holiday"),
    (date(2027, 12, 27), "Christmas Day (trasladado)"),
    (date(2027, 12, 28), "Boxing Day (trasladado)"),
]

CRITERIOS = [
    ("Lo que piden tus clientes (proveedor británico)", 25),
    ("Coste anual de mantener la sociedad", 20),
    ("Constitución y gestión desde fuera", 20),
    ("Cobro en GBP", 15),
    ("Encaje con tu residencia fiscal", 20),
]
ALTERNATIVAS = ["Reino Unido Ltd", "EE. UU. LLC", "Estonia OÜ", "Irlanda LTD"]
NOTAS = [
    [5, 3, 2, 3],
    [4, 4, 4, 2],
    [4, 5, 5, 3],
    [5, 3, 3, 3],
    [3, 3, 3, 3],
]
POR_QUE = [
    "Sus clientes de Londres piden un proveedor con Ltd y cuenta en libras.",
    "Presupuesto del caso en la pestaña Costes; para el resto, pide presupuesto.",
    "Ltd y LLC se constituyen en remoto; Estonia, con e-Residency; Irlanda pide firmas con testigo.",
    "Wise da datos de cuenta en GBP a las cuatro; la Ltd los tiene como cuenta local.",
    "Ninguna cambia dónde vive Inés: su país mira dónde se dirige la sociedad. Pregúntalo a su asesor.",
]

FUENTES = [
    ("Companies House", "Tasas: constitución 100 £ online, 156 £ el mismo día, 124 £ papel; confirmation statement 50 £", "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees"),
    ("Companies House", "Constitución online: normalmente en 24 horas", "https://www.gov.uk/limited-company-formation/register-your-company"),
    ("Companies House", "Verificación de identidad obligatoria desde el 18 nov. 2025", "https://www.gov.uk/government/news/companies-house-confirms-identity-verification-rollout-from-18-november-2025"),
    ("Companies House", "Cómo verificar (One Login o ACSP) y personal code", "https://www.gov.uk/guidance/verifying-your-identity-for-companies-house"),
    ("Companies House", "Guía de verificación (pasaporte biométrico de cualquier país)", "https://www.gov.uk/guidance/verify-your-identity-for-companies-house"),
    ("Companies House", "Domicilio apropiado, sin apartado de Correos, correo registrado", "https://www.gov.uk/limited-company-formation/company-address"),
    ("Companies House", "PSC: más del 25 %, cambios en 14 días", "https://www.gov.uk/guidance/people-with-significant-control-pscs"),
    ("Companies House", "Directores y secretaría (opcional)", "https://www.gov.uk/limited-company-formation/appoint-directors-and-company-secretary"),
    ("Companies House", "Confirmation statement: cada 12 meses, 14 días", "https://www.gov.uk/guidance/confirmation-statement-guidance"),
    ("Companies House", "Primeras cuentas: 21 meses; después, 9 meses", "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts"),
    ("Companies House", "Sanciones por cuentas tardías (150 £ a 1.500 £, doble si se repite)", "https://www.gov.uk/annual-accounts/penalties-for-late-filing"),
    ("Companies House", "Cuentas solo por software desde el 1 abr. 2028", "https://www.gov.uk/government/news/companies-house-update-to-accounts-filing-from-april-2028"),
    ("HMRC", "Tipos de Corporation Tax y desgravación marginal (3/200)", "https://www.gov.uk/government/publications/rates-and-allowances-corporation-tax/rates-and-allowances-corporation-tax"),
    ("HMRC", "Límites divididos por sociedades asociadas", "https://www.gov.uk/corporation-tax-rates"),
    ("HMRC", "Alta en Corporation Tax en 3 meses", "https://www.gov.uk/guidance/corporation-tax-trading-and-non-trading"),
    ("HMRC", "UTR por correo (unos 15 días; más si vives fuera)", "https://www.gov.uk/find-utr-number"),
    ("HMRC", "Pago: 9 meses y 1 día", "https://www.gov.uk/pay-corporation-tax"),
    ("HMRC", "CT600: 12 meses", "https://www.gov.uk/company-tax-returns"),
    ("HMRC", "IVA: umbral de 90.000 £; no establecidos sin umbral", "https://www.gov.uk/vat-registration/when-to-register"),
    ("HMRC", "VAT Notice 700/1, sección 9.2 (establecimiento)", "https://www.gov.uk/government/publications/vat-notice-7001-should-i-be-registered-for-vat/vat-notice-7001-should-i-be-registered-for-vat"),
    ("BOE", "Ley 27/2014, art. 8 y art. 100", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("BOE", "Convenio España–Reino Unido 2013 (art. 4.3: sede de dirección efectiva)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-5171"),
    ("BOE", "Orden HFP/115/2023 (Reino Unido no figura; Jersey, Guernsey, Isla de Man sí)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("Proveedor", "1st Formations · Non-Residents (199,99 £)", "https://www.1stformations.co.uk/package/non-residents/"),
    ("Proveedor", "1st Formations · comparar paquetes", "https://www.1stformations.co.uk/compare-packages/"),
    ("Proveedor", "Companies Made Simple · International (199,99 £ + IVA)", "https://www.companiesmadesimple.com/packages/non-uk-residents"),
    ("Banco", "Wise Business · tarifas (50 £ datos de cuenta)", "https://wise.com/gb/pricing/business/receive"),
    ("Banco", "Tide · quién puede abrir cuenta", "https://www.tide.co/support/joining/bank-account/who-can-open-a-tide-account/"),
    ("Festivos", "Festivos de Inglaterra y Gales", "https://www.gov.uk/bank-holidays"),
]


def add_months(d: date, m: int) -> date:
    y, mo = divmod(d.month - 1 + m, 12)
    y += d.year
    mo += 1
    for day in (d.day, 30, 29, 28):
        try:
            return date(y, mo, day)
        except ValueError:
            continue
    raise ValueError


def eomonth(d: date, m: int) -> date:
    x = add_months(date(d.year, d.month, 1), m + 1)
    return x - timedelta(days=1)


ARD = eomonth(INC, 12)                    # 31 ene. 2028
CT1_END = add_months(INC, 12) - timedelta(days=1)  # 11 ene. 2028
EVENTS = [
    (add_months(INC, 3), "HMRC: último día para el alta en Corporation Tax", "3 meses desde que empieza a operar (el caso empieza el día de la constitución)", "https://www.gov.uk/guidance/corporation-tax-trading-and-non-trading"),
    (INC + timedelta(days=20), "Comprobar que ha llegado el UTR (cartas escaneadas)", "Unos 15 días tras el alta; más si vives fuera", "https://www.gov.uk/find-utr-number"),
    (add_months(INC, 12) + timedelta(days=14), "Confirmation statement (50 £)", "12 meses desde la constitución + 14 días", "https://www.gov.uk/guidance/confirmation-statement-guidance"),
    (ARD, "Fin del primer periodo contable (accounting reference date)", "Último día del mes del primer aniversario", "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts"),
    (max(add_months(INC, 21), add_months(ARD, 3)), "Primeras cuentas en Companies House", "21 meses desde la constitución (o 3 meses desde la ARD si es más tarde)", "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts"),
    (add_months(CT1_END, 9) + timedelta(days=1), "Pago del Corporation Tax · periodo 1", "9 meses y 1 día tras el fin del periodo (12 ene. 2027 – 11 ene. 2028)", "https://www.gov.uk/pay-corporation-tax"),
    (add_months(CT1_END, 12), "CT600 · periodo 1", "12 meses tras el fin del periodo", "https://www.gov.uk/company-tax-returns"),
    (add_months(INC, 24) + timedelta(days=14), "Confirmation statement (2.º)", "12 meses después del anterior + 14 días", "https://www.gov.uk/guidance/confirmation-statement-guidance"),
    (eomonth(ARD, 21), "Segundas cuentas", "9 meses tras la segunda ARD", "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts"),
    (date(2028, 3, 1), "Preparar el cambio: cuentas solo por software desde el 1 abr. 2028", "Elige accountant o programa", "https://www.gov.uk/government/news/companies-house-update-to-accounts-filing-from-april-2028"),
    (add_months(INC, 11), "Renovación de domicilios y servicio de cumplimiento del proveedor", "Revisa precio y cancela o renueva", "https://www.1stformations.co.uk/package/non-residents/"),
]


# ══════════════════════════════════════════════════════════
#  XLSX
# ══════════════════════════════════════════════════════════
def build_xlsx() -> Path:
    wb = Workbook()

    ws = wb.active
    ws.title = "Supuestos"
    title(ws, "Supuestos del caso · cambia las celdas amarillas")
    head(ws, 3, ["Supuesto", "Valor", "Nota"])
    for i, (k, v, n) in enumerate(SUPUESTOS):
        r = 4 + i
        put(ws, f"B{r}", k, F_B)
        fmt = DATE if isinstance(v, date) else (GBP0 if isinstance(v, int) and v > 100 else None)
        put(ws, f"C{r}", v, fill=FILL_IN, fmt=fmt)
        put(ws, f"D{r}", n, F_S, wrap=True)
    widths(ws, [3, 38, 46, 70])

    # ── Costes ──
    ws = wb.create_sheet("Costes")
    title(ws, "Coste del año 1 y de cada año siguiente (GBP)")
    head(ws, 3, ["Concepto", "Precio publicado", "IVA a sumar", "Con IVA", "Tipo", "Año 1", "Años siguientes", "Fuente (4 dic. 2026)"])
    for i, (k, p, iva, tipo, src) in enumerate(COSTES):
        r = 4 + i
        put(ws, f"B{r}", k, wrap=True)
        put(ws, f"C{r}", p, fill=FILL_IN, fmt=GBP)
        put(ws, f"D{r}", iva, fill=FILL_IN, fmt="0%")
        put(ws, f"E{r}", f"=C{r}*(1+D{r})", fmt=GBP, fill=FILL_OUT)
        put(ws, f"F{r}", tipo, fill=FILL_IN)
        put(ws, f"G{r}", f'=IF(F{r}="Desde año 2",0,E{r})', fmt=GBP, fill=FILL_OUT)
        put(ws, f"H{r}", f'=IF(F{r}="Única",0,E{r})', fmt=GBP, fill=FILL_OUT)
        put(ws, f"I{r}", src, F_S, wrap=True)
    last = 3 + len(COSTES)
    dvt = DataValidation(type="list", formula1='"Única,Anual,Desde año 2"')
    ws.add_data_validation(dvt)
    dvt.add(f"F4:F{last}")
    tot = last + 1
    put(ws, f"B{tot}", "TOTAL (sin nóminas, seguros ni asesoría en tu país)", F_B)
    put(ws, f"G{tot}", f"=SUM(G4:G{last})", F_B, FILL_OK, GBP)
    put(ws, f"H{tot}", f"=SUM(H4:H{last})", F_B, FILL_OK, GBP)
    put(ws, f"B{tot + 2}", "Total a 3 años", F_B)
    put(ws, f"G{tot + 2}", f"=G{tot}+2*H{tot}", F_B, FILL_OUT, GBP)
    put(ws, f"B{tot + 3}", "Tipo de cambio GBP→EUR (escríbelo con su fecha)", F_B)
    put(ws, f"G{tot + 3}", None, fill=FILL_IN)
    put(ws, f"B{tot + 4}", "Año 1 en EUR", F_B)
    put(ws, f"G{tot + 4}", f'=IF(G{tot + 3}="","",G{tot}*G{tot + 3})', fill=FILL_OUT, fmt='#,##0.00" €"')
    ws[f"B{tot + 6}"] = "En 1st Formations el IVA solo se cobra sobre la parte del paquete que supera la tasa de 100 £: por eso el paquete va en dos filas."
    ws[f"B{tot + 6}"].font = F_S
    ch = BarChart()
    ch.title = "Año 1 vs. años siguientes (£)"
    ch.add_data(Reference(ws, min_col=7, max_col=8, min_row=tot, max_row=tot), from_rows=True, titles_from_data=False)
    ch.height, ch.width = 7, 12
    ws.add_chart(ch, "K4")
    widths(ws, [3, 60, 14, 11, 13, 13, 13, 15, 60])

    # ── Impuesto ──
    ws = wb.create_sheet("Impuesto")
    title(ws, "Corporation Tax del caso · año fiscal 2026 (cálculo simplificado, periodo de 12 meses)")
    head(ws, 3, ["Concepto", "Importe", "Cómo se calcula"])
    rows = [
        ("Beneficio del periodo", "=Supuestos!C11", "Viene de Supuestos (puedes escribir encima)", True, GBP),
        ("Sociedades asociadas", "=Supuestos!C12", "Número de otras sociedades asociadas", True, "0"),
        ("Límite inferior", "=50000/(1+C5)", "50.000 £ divididos entre la sociedad y sus asociadas", False, GBP),
        ("Límite superior", "=250000/(1+C5)", "250.000 £ divididos igual", False, GBP),
        ("Impuesto al tipo principal (25 %)", "=C4*25%", "", False, GBP),
        ("Desgravación marginal (fracción 3/200)", "=MAX(0,C7-C4)*3/200", "(límite superior − beneficio) × 3/200", False, GBP),
        ("Corporation Tax", "=IF(C4<=C6,C4*19%,IF(C4>=C7,C4*25%,C8-C9))", "19 % hasta el límite inferior; 25 % desde el superior; entre medias, 25 % menos la desgravación", False, GBP),
        ("Tipo efectivo", "=IF(C4>0,C10/C4,0)", "", False, "0.00%"),
    ]
    for i, (k, v, n, inp, fmt) in enumerate(rows):
        r = 4 + i
        bold = i == 6
        put(ws, f"B{r}", k, F_B if bold else F_N)
        put(ws, f"C{r}", v, F_B if bold else F_N, FILL_IN if inp else FILL_OUT, fmt)
        put(ws, f"D{r}", n, F_S, wrap=True)
    ws["B14"] = "Periodos de menos de 12 meses: los límites se reducen en proporción. Un primer periodo de más de 12 meses se divide en dos periodos de impuesto."
    ws["B14"].font = F_S
    ws["B15"] = "Dividendos: el Reino Unido no los grava con retención con carácter general (confírmalo); tributan en tu país de residencia según el convenio."
    ws["B15"].font = F_S
    head(ws, 17, ["Prueba rápida: beneficio", "Corporation Tax", "Tipo efectivo"])
    for i, b in enumerate([30000, 50000, 60000, 100000, 250000, 300000]):
        r = 18 + i
        put(ws, f"B{r}", b, fill=FILL_IN, fmt=GBP0)
        put(ws, f"C{r}", f"=IF(B{r}<=$C$6,B{r}*19%,IF(B{r}>=$C$7,B{r}*25%,B{r}*25%-($C$7-B{r})*3/200))", fill=FILL_OUT, fmt=GBP)
        put(ws, f"D{r}", f"=C{r}/B{r}", fill=FILL_OUT, fmt="0.00%")
    widths(ws, [3, 46, 18, 70])

    # ── Cronograma ──
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día (días hábiles de Inglaterra y Gales)")
    put(ws, "B3", "Fecha de inicio (verificación de identidad)", F_B)
    put(ws, "C3", date(2027, 1, 6), fill=FILL_IN, fmt=DATE)
    head(ws, 5, ["Hito", "Fecha", "Regla", "Fuente"])
    hitos = [
        ("Verificar identidad en GOV.UK One Login (personal code)", "=C3", "Día 0", "gov.uk · verify your identity"),
        ("Datos preparados y pedido al proveedor", "=WORKDAY(C6,3,$H$6:$H$13)", "+3 hábiles", "1stformations.co.uk"),
        ("Constitución en Companies House", "=WORKDAY(C7,1,$H$6:$H$13)", "Normalmente en 24 h", "gov.uk · register your company"),
        ("Activar escaneo de cartas y pedir Wise Business", "=C8", "El mismo día", "wise.com"),
        ("Alta en Corporation Tax (HMRC)", "=WORKDAY(C8,2,$H$6:$H$13)", "+2 hábiles", "gov.uk · corporation tax"),
        ("UTR recibido (estimado)", "=C10+15", "≈ 15 días; más si vives fuera", "gov.uk · find UTR"),
        ("Límite del alta en Corporation Tax", "=EDATE(C8,3)", "3 meses desde que empieza a operar", "gov.uk"),
        ("Confirmation statement", "=EDATE(C8,12)+14", "12 meses + 14 días", "gov.uk"),
        ("Primeras cuentas", "=EDATE(C8,21)", "21 meses", "gov.uk"),
    ]
    for i, (k, f, rule, src) in enumerate(hitos):
        r = 6 + i
        put(ws, f"B{r}", k, wrap=True)
        put(ws, f"C{r}", f, fill=FILL_OUT, fmt=DATE)
        put(ws, f"D{r}", rule)
        put(ws, f"E{r}", src, F_S)
    head(ws, 5, ["Festivos 2027 (confírmalos)", ""], col=7)
    for i, (d0, n) in enumerate(FESTIVOS_UK_2027):
        put(ws, f"G{6 + i}", n, F_S)
        put(ws, f"H{6 + i}", d0, fill=FILL_IN, fmt=DATE)
    widths(ws, [3, 54, 18, 32, 30, 3, 28, 18])

    # ── Calendario ──
    ws = wb.create_sheet("Calendario")
    title(ws, "Calendario de obligaciones (cambia la fecha de constitución)")
    put(ws, "B3", "Fecha de constitución", F_B)
    put(ws, "C3", "=Supuestos!C13", fill=FILL_IN, fmt=DATE)
    put(ws, "B4", "Primera accounting reference date (ARD)", F_B)
    put(ws, "C4", "=EOMONTH(EDATE(C3,12),0)", fill=FILL_OUT, fmt=DATE)
    head(ws, 6, ["Obligación", "Fecha", "Regla", "Fuente"])
    cal = [
        ("Límite del alta en Corporation Tax", "=EDATE(C3,3)", "3 meses desde que empieza a operar", "gov.uk"),
        ("Confirmation statement (50 £)", "=EDATE(C3,12)+14", "12 meses + 14 días", "gov.uk"),
        ("Primeras cuentas", "=MAX(EDATE(C3,21),EDATE(C4,3))", "21 meses (o 3 meses desde la ARD)", "gov.uk · life of a company"),
        ("Fin del periodo 1 de Corporation Tax", "=EDATE(C3,12)-1", "12 meses como máximo", "gov.uk"),
        ("Pago del Corporation Tax · periodo 1", "=EDATE(C10,9)+1", "9 meses y 1 día", "gov.uk · pay corporation tax"),
        ("CT600 · periodo 1", "=EDATE(C10,12)", "12 meses", "gov.uk · company tax returns"),
        ("Confirmation statement (2.º)", "=EDATE(C8,12)", "12 meses después", "gov.uk"),
        ("Segundas cuentas", "=EOMONTH(C4,21)", "9 meses tras la segunda ARD", "gov.uk"),
    ]
    for i, (k, f, rule, src) in enumerate(cal):
        r = 7 + i
        put(ws, f"B{r}", k)
        put(ws, f"C{r}", f, fill=FILL_OUT, fmt=DATE)
        put(ws, f"D{r}", rule)
        put(ws, f"E{r}", src, F_S)
    ws["B16"] = "El primer periodo contable del caso dura más de 12 meses: hay un segundo periodo de Corporation Tax corto (del 12 al 31 ene. 2028). Sus fechas, con tu accountant."
    ws["B16"].font = F_S
    widths(ws, [3, 46, 18, 40, 30])

    # ── Comparativa ──
    ws = wb.create_sheet("Comparativa")
    title(ws, "Comparativa ponderada con las alternativas (notas 1–5 del caso inventado)")
    head(ws, 3, ["Criterio", "Peso"] + ALTERNATIVAS + ["Por qué (caso)"])
    for i, (k, w) in enumerate(CRITERIOS):
        r = 4 + i
        put(ws, f"B{r}", k)
        put(ws, f"C{r}", w, fill=FILL_IN)
        for j in range(4):
            put(ws, f"{chr(68 + j)}{r}", NOTAS[i][j], fill=FILL_IN)
        put(ws, f"H{r}", POR_QUE[i], F_S, wrap=True)
    n = 3 + len(CRITERIOS)
    put(ws, f"B{n + 1}", "Suma de pesos (debe dar 100)", F_B)
    put(ws, f"C{n + 1}", f"=SUM(C4:C{n})", F_B)
    ws.conditional_formatting.add(f"C{n + 1}", CellIsRule(operator="notEqual", formula=["100"], fill=FILL_BAD))
    ws.conditional_formatting.add(f"C{n + 1}", CellIsRule(operator="equal", formula=["100"], fill=FILL_OK))
    put(ws, f"B{n + 2}", "Nota ponderada (sobre 5)", F_B)
    put(ws, f"B{n + 3}", "Puesto", F_B)
    for j in range(4):
        col = chr(68 + j)
        put(ws, f"{col}{n + 2}", f"=SUMPRODUCT($C$4:$C${n},{col}4:{col}{n})/100", F_B, FILL_OUT, "0.00")
        put(ws, f"{col}{n + 3}", f"=RANK({col}{n + 2},$D${n + 2}:$G${n + 2})", F_B, FILL_OUT)
    put(ws, f"B{n + 5}", "Gana", F_B)
    put(ws, f"D{n + 5}", f"=INDEX($D$3:$G$3,MATCH(MAX(D{n + 2}:G{n + 2}),D{n + 2}:G{n + 2},0))", F_B, FILL_OK)
    dvn = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ws.add_data_validation(dvn)
    dvn.add(f"D4:G{n}")
    ws[f"B{n + 7}"] = "Si vives en España y diriges desde aquí, pon un 1 en «Encaje con tu residencia fiscal» para las cuatro y habla con un asesor fiscal colegiado."
    ws[f"B{n + 7}"].font = F_S
    ch = BarChart()
    ch.title = "Nota ponderada"
    ch.add_data(Reference(ws, min_col=4, max_col=7, min_row=n + 2, max_row=n + 2), from_rows=True, titles_from_data=False)
    ch.set_categories(Reference(ws, min_col=4, max_col=7, min_row=3, max_row=3))
    ch.height, ch.width = 7, 14
    ws.add_chart(ch, "J4")
    widths(ws, [3, 46, 8, 16, 14, 14, 14, 70])

    # ── Fuentes ──
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedores (comprobadas el " + VERIFIED + ")")
    head(ws, 3, ["Organismo", "Dato", "URL", "Comprobado", "Estado"])
    for i, (o, d0, u) in enumerate(FUENTES):
        r = 4 + i
        put(ws, f"B{r}", o, F_B)
        put(ws, f"C{r}", d0, wrap=True)
        put(ws, f"D{r}", u, F_S)
        put(ws, f"E{r}", VERIFIED)
        put(ws, f"F{r}", "Verificado", fill=FILL_IN)
    dvs = DataValidation(type="list", formula1='"Verificado,Pregunta para asesoría,Cambiado"')
    ws.add_data_validation(dvs)
    dvs.add(f"F4:F{3 + len(FUENTES)}")
    widths(ws, [3, 18, 62, 70, 14, 22])

    p = OUT / "costes-plazos-uk-ltd.xlsx"
    wb.save(p)
    return p


# ══════════════════════════════════════════════════════════
#  DOCX
# ══════════════════════════════════════════════════════════
def new_doc(title_text, sub=None, aviso=AVISO) -> Document:
    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    d.add_heading(title_text, 0)
    if sub:
        p = d.add_paragraph(sub)
        p.runs[0].italic = True
    a = d.add_paragraph(aviso)
    a.runs[0].font.size = Pt(9)
    a.runs[0].font.color.rgb = RGBColor(0x8A, 0x53, 0x00)
    return d


def table(d, header, rows):
    t = d.add_table(rows=1, cols=len(header))
    t.style = "Light Grid Accent 1"
    for i, h in enumerate(header):
        t.rows[0].cells[i].text = h
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = str(v)
    d.add_paragraph()
    return t


def bullets(d, items):
    for x in items:
        d.add_paragraph(x, style="List Bullet")


def gbp(v: float) -> str:
    return f"{v:,.2f} £".replace(",", "X").replace(".", ",").replace("X", ".")


def build_guide() -> Path:
    d = new_doc("Ltd en el Reino Unido desde fuera · guía senior", "45 MIN CHALLENGE · línea Global · comprobado el " + VERIFIED)

    d.add_heading("1. Cuándo NO te sirve: si vives en España", 1)
    bullets(d, [
        "Art. 8 Ley 27/2014: es residente en España la entidad con su sede de dirección efectiva en territorio español («dirección y control del conjunto de sus actividades»).",
        "Convenio España–Reino Unido (Londres, 14 mar. 2013; BOE 15 may. 2014), art. 4.3: una sociedad residente en los dos Estados se considera residente solo en el Estado donde está su sede de dirección efectiva. Si la diriges desde España, gana España.",
        "Transparencia fiscal internacional (art. 100 LIS): la excepción para entidades de la UE/EEE con actividad económica no cubre al Reino Unido.",
        "El Reino Unido no figura en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023); Jersey, Guernsey y la Isla de Man sí. Gibraltar salió de la lista con la Orden HAC/649/2026.",
        "CRS: las cuentas que abras en el Reino Unido o en neobancos se comunican a la Agencia Tributaria si eres residente en España.",
        "Resultado típico: una Ltd británica que tributa en España, con contabilidad y obligaciones en los dos países. Antes de constituir, consulta a un asesor fiscal colegiado.",
    ])
    d.add_heading("Y si vives en otro país (el caso: México)", 2)
    d.add_paragraph("Muchos países miran dónde se dirige la sociedad. En México, por ejemplo, la ley del impuesto sobre la renta considera residentes a las personas morales con su administración principal o su sede de dirección efectiva en México: confírmalo con un contador público y revisa el convenio aplicable.")

    d.add_heading("2. Verificación de identidad (obligatoria)", 1)
    bullets(d, [
        "Desde el 18 nov. 2025, las directoras nuevas verifican su identidad antes de constituir o de ser nombradas. La transición de 12 meses para las existentes ya terminó.",
        "Vía 1: GOV.UK One Login (gratis): app con pasaporte biométrico de cualquier país (no vale caducado), preguntas online o, en el Reino Unido, Post Office.",
        "Vía 2: un Authorised Corporate Service Provider (ACSP), desde cualquier país; puede cobrar. 1st Formations lo incluye en sus constituciones.",
        "Resultado: un personal code que es de la persona, no de la sociedad. Se da al constituir o al ser nombrada; las PSC, al añadirlas o en 14 días.",
        "Presentadores de formularios: Companies House anuncia que también tendrán que estar verificados o presentar a través de un ACSP, sin fecha cerrada hoy.",
    ])

    d.add_heading("3. Pasos en orden con plazos", 1)
    table(d, ["#", "Paso", "Coste", "Plazo / tiempo"], [
        ("1", "Verificar identidad (One Login o ACSP)", "Gratis / incluido", "Antes de constituir"),
        ("2", "Comprobar el nombre (Limited o Ltd)", "0 £", "Inmediato"),
        ("3", "Domicilio social apropiado, dirección de servicio y correo registrado", "Paquete o servicio", "Antes de constituir"),
        ("4", "Datos: directora, PSC, capital, SIC, artículos modelo", "—", "1 día"),
        ("5", "Constitución online en Companies House", "100 £ (156 £ el mismo día; 124 £ papel)", "Normalmente 24 h"),
        ("6", "Alta en Corporation Tax (HMRC)", "0 £", "3 meses desde que empieza a operar; UTR por correo ≈ 15 días"),
        ("7", "Cuenta de empresa (Wise Business)", "50 £", "Días"),
        ("8", "IVA: decide si eres establecida o no", "0 £", "Antes de facturar"),
    ])

    d.add_heading("4. Domicilios", 1)
    bullets(d, [
        "Domicilio social: dirección física en el Reino Unido (en el país de registro), «apropiada»: el correo llega a alguien de la sociedad y se puede confirmar la entrega. Desde el 4 mar. 2024 no vale un apartado de Correos.",
        "Dirección de servicio de cada directora: pública; protege tu domicilio personal.",
        "Correo electrónico registrado: obligatorio; no se publica.",
    ])

    d.add_heading("5. Coste del caso (GBP, IVA incluido)", 1)
    rows = []
    t1 = tn = 0.0
    for k, p, iva, tipo, _ in COSTES:
        if p is None:
            rows.append((k, "tu estimación", "tu estimación"))
            continue
        v = round(p * (1 + iva), 2)
        y1 = 0 if tipo == "Desde año 2" else v
        yn = 0 if tipo == "Única" else v
        t1 += y1
        tn += yn
        rows.append((k, gbp(y1) if y1 else "—", gbp(yn) if yn else "—"))
    rows.append(("TOTAL", gbp(t1), gbp(tn)))
    table(d, ["Concepto", "Año 1", "Años siguientes"], rows)
    d.add_paragraph("Alternativa: Companies Made Simple International, 199,99 £ + IVA, con Wise Business (sujeta a aprobación), domicilio en Londres, dirección de servicio, primer confirmation statement y un año de reenvío internacional de correo.")

    d.add_heading("6. Impuestos", 1)
    bullets(d, [
        "Corporation Tax (años fiscales 2025 y 2026): 19 % hasta 50.000 £; 25 % desde 250.000 £; entre medias, desgravación marginal con fracción 3/200.",
        "Los límites se dividen entre las sociedades asociadas y se reducen en periodos de menos de 12 meses.",
        "Caso: 60.000 £ → 15.000 £ − (250.000 − 60.000) × 3/200 = 12.150 £ (20,25 % efectivo).",
        "Pago: 9 meses y 1 día después del periodo (beneficios de hasta 1,5 millones). CT600: 12 meses.",
        "IVA: umbral de 90.000 £ (baja: 88.000 £). Las empresas no establecidas no tienen umbral. VAT Notice 700/1, 9.2: una sociedad constituida en el Reino Unido se considera normalmente establecida si puede prestar o recibir servicios en su domicilio registrado; una oficina registrada, de servicio o virtual sola no basta.",
        "Dividendos: tributan en tu país de residencia según el convenio; pregunta si hay retención en origen.",
    ])

    d.add_heading("7. Banca para directoras que viven fuera", 1)
    table(d, ["Banco", "Coste publicado", "Elegibilidad (confírmala al abrir)"], [
        ("Wise Business", "50 £ una vez", "Apertura remota; Wise anuncia que no exige directora residente"),
        ("Revolut Business (UK)", "Plan mensual", "Al menos una directora o titular residente en el Reino Unido, el EEE o Suiza"),
        ("Tide", "Planes en tide.co", "Pide móvil británico; la residencia de la directora, confírmala"),
        ("Starling / ANNA", "—", "Solo residentes en el Reino Unido"),
    ])

    d.add_heading("8. Obligaciones anuales", 1)
    bullets(d, [
        "Confirmation statement: al menos uno cada 12 meses, 14 días para presentarlo, 50 £ online. Multa de hasta 5.000 £ si no se presenta.",
        "Cuentas: las primeras, 21 meses desde la constitución (o 3 meses desde la ARD si es más tarde); después, 9 meses desde el cierre.",
        "Sanciones por cuentas tardías (private company): 150 £ (hasta 1 mes), 375 £ (1–3 meses), 750 £ (3–6 meses), 1.500 £ (más de 6). El doble si se repite dos años seguidos.",
        "Desde el 1 abr. 2028, cuentas solo por software comercial; las cuentas abreviadas y simplificadas se mantienen.",
        "Registros de socios, directores y PSC al día; cambios de PSC en 14 días.",
    ])

    d.add_heading("9. Riesgos, pros y contras", 1)
    table(d, ["Pros", "Contras / riesgos"], [
        ("Constitución online en 24 h por 100 £ de tasa", "Si la diriges desde España, tributa en España (convenio, art. 4.3)"),
        ("Credibilidad con clientes británicos y cuenta en GBP", "Fuera de la UE: sin IVA intracomunitario ni excepción UE del art. 100 LIS"),
        ("Registro público, plazos claros y paquetes con precio cerrado", "IVA: si eres no establecida, puede no haber umbral"),
        ("Tipo del 19 % para beneficios pequeños", "Cuentas por software desde 2028; banca limitada para no residentes"),
    ])

    d.add_heading("10. Preguntas para el proveedor", 1)
    bullets(d, [
        "¿Incluye la verificación de identidad como ACSP para todas las personas (directoras y PSC)?",
        "¿Qué domicilios incluye, durante cuánto tiempo y cuánto cuesta renovarlos?",
        "¿Escanean el correo? ¿Precio por carta? ¿En cuánto tiempo?",
        "¿Qué no incluye (confirmation statement, constitución el mismo día, teléfono, IVA)?",
        "¿Cómo se cancela y qué pasa con el domicilio social si dejo el servicio?",
    ])
    d.add_heading("11. Preguntas para tus asesores", 1)
    bullets(d, [
        "¿Dónde es residente la sociedad si la dirijo desde mi país? ¿Qué dice el convenio?",
        "¿Somos establecidos a efectos de IVA? ¿Debo registrarme por debajo de 90.000 £?",
        "¿Nómina o dividendos? ¿Cómo tributa cada uno en mi país?",
        "¿Cuáles son las fechas de los dos periodos de Corporation Tax del primer ejercicio?",
        "¿Precio anual cerrado de contabilidad, cuentas, CT600 y confirmation statement?",
    ])
    d.add_heading("Fuentes", 1)
    for o, txt, u in FUENTES:
        d.add_paragraph(f"{o} · {txt} · {u}", style="List Bullet")
    p = OUT / "guia-senior-uk-ltd.docx"
    d.save(p)
    return p


def model_doc(title_text, paras: list[str]) -> bytes:
    d = new_doc(title_text, "Caso inventado: Brisa Studio Ltd", MODELO)
    for x in paras:
        if x.startswith("# "):
            d.add_heading(x[2:], 2)
        elif x.startswith("- "):
            d.add_paragraph(x[2:], style="List Bullet")
        else:
            d.add_paragraph(x)
    b = io.BytesIO()
    d.save(b)
    return b.getvalue()


CHECKLIST_MD = f"""# Checklist de documentación · Ltd en el Reino Unido

> {MODELO}
> Caso inventado: Brisa Studio Ltd. Comprobado el {VERIFIED}.

## Identidad (antes de constituir)
- [ ] Pasaporte biométrico vigente (la app de GOV.UK One Login no acepta pasaportes caducados)
- [ ] Móvil con NFC para leer el chip del pasaporte
- [ ] Personal code de cada directora y de cada PSC guardado en lugar seguro
- [ ] Si vas por ACSP: confirma que verifica a todas las personas y cuánto cobra

## Sociedad
- [ ] Nombre comprobado en Companies House (y en la oficina de marcas si es tu marca)
- [ ] Domicilio social apropiado en el Reino Unido (no un apartado de Correos)
- [ ] Dirección de servicio de cada directora
- [ ] Correo electrónico registrado
- [ ] Código SIC de tu actividad
- [ ] Capital y acciones (en el caso: 100 acciones ordinarias de 1 £)
- [ ] PSC y su naturaleza de control (más del 25 %)
- [ ] Artículos modelo o artículos propios revisados

## Apostillas y traducciones
- [ ] Companies House no pide apostillas para constituir online: la identidad va por One Login o ACSP
- [ ] El banco o el proveedor pueden pedir documentos adicionales (prueba de domicilio, extractos): pregunta formato, antigüedad y si necesitan traducción o apostilla
- [ ] Si firmas un poder ante notario en tu país para usarlo en el Reino Unido, pregunta a un solicitor si necesita apostilla

## Después de constituir
- [ ] Certificado de constitución descargado
- [ ] Escaneo de cartas activado (el UTR llega en papel)
- [ ] Alta en Corporation Tax antes de 3 meses
- [ ] Cuenta de empresa solicitada
- [ ] Registros de socios, directores y PSC al día
- [ ] Calendario importado
"""


def build_zip() -> Path:
    files: dict[str, bytes] = {"01-checklist-documentacion.md": CHECKLIST_MD.encode("utf-8")}
    files["02-datos-constitucion.docx"] = model_doc("Hoja de datos para la constitución", [
        "Rellena esta hoja antes de abrir el formulario del proveedor o de Companies House.",
        "# Sociedad",
        "- Nombre: Brisa Studio Ltd · Tipo: private company limited by shares · Jurisdicción: Inglaterra y Gales",
        "- Código SIC: 74100 · Domicilio social: [dirección del proveedor] · Correo registrado: [correo]",
        "# Directora",
        "- Nombre completo, fecha de nacimiento, nacionalidad, país de residencia, profesión",
        "- Personal code de Companies House: [no lo escribas aquí si vas a compartir el documento]",
        "- Dirección de servicio: [dirección] · Domicilio particular (no se publica completo): [dirección]",
        "# PSC",
        "- Inés Aranda · más del 75 % de acciones · más del 75 % de votos · derecho a nombrar a la mayoría de directores",
        "# Capital",
        "- 100 acciones ordinarias de 1 £, totalmente desembolsadas, a nombre de Inés Aranda",
        "# Artículos",
        "- Model Articles de la Companies Act 2006, salvo que un profesional recomiende otros",
    ])
    files["03-acta-primera-reunion.docx"] = model_doc("Acta de las primeras decisiones de la directora única", [
        "Brisa Studio Ltd · Decisiones de la directora única tomadas en [lugar] el [fecha].",
        "- Tomar nota del certificado de constitución, los artículos y el registro de socios.",
        "- Abrir una cuenta en [banco] con Inés Aranda como firmante.",
        "- Dar de alta la sociedad en Corporation Tax antes del [fecha] y encargar la contabilidad a [accountant].",
        "- Fijar la fecha de cierre del ejercicio en [fecha] (si se cambia, presentar el AA01).",
        "- Mantener los registros en el domicilio social.",
        "Firma: ________________",
        "Nota: el lugar donde se toman las decisiones importa para la residencia de la sociedad. Escríbelo con verdad.",
    ])
    files["04-registros-socios-directores-psc.docx"] = model_doc("Registros de socios, directores y PSC", [
        "# Registro de socios",
        "- Nombre · domicilio · fecha de alta · acciones (número y clase) · importe desembolsado · fecha de baja",
        "- Inés Aranda · [dirección] · 12/01/2027 · 100 ordinarias · 100 £ · —",
        "# Registro de directores",
        "- Nombre · dirección de servicio · nacionalidad · país de residencia · profesión · fecha de nombramiento · fecha de cese",
        "- Inés Aranda · [dirección de servicio] · mexicana · México · diseñadora · 12/01/2027 · —",
        "# Registro de PSC",
        "- Nombre · fecha desde · naturaleza del control · personal code verificado (sí/no)",
        "- Inés Aranda · 12/01/2027 · más del 75 % de acciones y votos; nombra a la mayoría de directores · sí",
        "Recuerda: cambios de PSC en 14 días; si no hay ninguna PSC, también se comunica.",
    ])
    files["05-contrato-domicilio.docx"] = model_doc("Contrato de servicio de domicilio social y de servicio (modelo)", [
        "Entre [proveedor], con domicilio en [dirección], y Brisa Studio Ltd.",
        "1. Objeto: uso de [dirección] como domicilio social registrado, dirección de servicio de la directora y dirección comercial.",
        "2. Correo: recepción, escaneo y envío digital en [plazo]; precio por carta: [importe].",
        "3. Precio: [importe] £ + IVA al año; renovación automática salvo aviso con [30] días.",
        "4. Fin del servicio: la sociedad comunicará a Companies House un nuevo domicilio apropiado antes de que termine.",
        "5. Prevención de blanqueo: identificación de directoras y PSC.",
        "6. Ley aplicable: Inglaterra y Gales.",
        "Firmas: ________________ / ________________",
    ])
    files["06-pacto-socios-basico.docx"] = model_doc("Pacto de socios básico (para cuando entre un segundo socio)", [
        "Partes: [socia 1] y [socio 2], socios de Brisa Studio Ltd.",
        "- Decisiones reservadas (unanimidad): nuevos socios, deuda > [importe], venta del negocio, cambio de dirección o domicilio.",
        "- Dirección efectiva: dónde y cómo se toman las decisiones; se documenta cada reunión.",
        "- Dedicación, confidencialidad y no competencia durante [plazo].",
        "- Transmisión de acciones: adquisición preferente; drag-along y tag-along desde [porcentaje].",
        "- Salida: good/bad leaver con valoración [método].",
        "- Dividendos: política revisada cada año con el accountant.",
        "- Ley aplicable y jurisdicción: Inglaterra y Gales.",
        "Firmas: ________________ / ________________",
    ])
    files["07-carta-banco.docx"] = model_doc("Carta de presentación al banco (modelo)", [
        "[Fecha] · A la atención de [banco].",
        "Brisa Studio Ltd (número de sociedad [número], constituida el [fecha] en Inglaterra y Gales) solicita una cuenta de empresa en GBP.",
        "Actividad: diseño de producto para startups de Londres. Facturación prevista año 1: [importe] £; cobros por transferencia en GBP.",
        "Directora y PSC única: Inés Aranda, residente en Ciudad de México.",
        "Adjuntamos: certificado de constitución, artículos, identificación de la directora, prueba de domicilio y dos contratos o propuestas con clientes.",
        "Contacto: [correo] · [teléfono].",
    ])
    files["08-autorizacion-proveedor.docx"] = model_doc("Autorización al proveedor para presentar formularios (modelo)", [
        "Brisa Studio Ltd autoriza a [proveedor] a presentar en su nombre ante Companies House la constitución y, cuando proceda, el confirmation statement, con la información que le facilita la directora.",
        "La autorización no permite firmar contratos, disponer de fondos ni asumir obligaciones en nombre de la sociedad.",
        "Vigencia: hasta el [fecha] o hasta su revocación por escrito.",
        "Firma de la directora: ________________",
    ])
    p = OUT / "documentos-modelo-uk-ltd.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files.items():
            z.writestr(name, data)
    return p


def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace(",", "\\,").replace(";", "\\;")


def build_ics() -> Path:
    out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//uk-ltd//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Ltd Reino Unido (caso inventado)"]
    for i, (d0, s, rule, src) in enumerate(sorted(EVENTS)):
        out += [
            "BEGIN:VEVENT",
            f"UID:uk-ltd-{i}@activexremote",
            "DTSTAMP:20261204T000000Z",
            f"DTSTART;VALUE=DATE:{d0:%Y%m%d}",
            f"DTEND;VALUE=DATE:{d0 + timedelta(days=1):%Y%m%d}",
            "SUMMARY:" + esc(s),
            "DESCRIPTION:" + esc(f"{rule}. Fuente: {src}. Caso inventado: adapta la fecha a tu constitución. No es asesoramiento."),
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            "DESCRIPTION:" + esc(s),
            "END:VALARM",
            "END:VEVENT",
        ]
    out.append("END:VCALENDAR")
    p = OUT / "calendario-obligaciones-uk-ltd.ics"
    p.write_text("\r\n".join(out) + "\r\n", encoding="utf-8")
    return p


def build_csv() -> Path:
    p = OUT / "calendario-obligaciones-uk-ltd.csv"
    with p.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Subject", "Start Date", "All Day Event", "Description", "Regla", "Fuente"])
        for d0, s, rule, src in sorted(EVENTS):
            w.writerow([s, d0.strftime("%m/%d/%Y"), "True", "Caso inventado: adapta la fecha.", rule, src])
    return p


def build_md() -> Path:
    ts = (ROOT / "src/lib/challenges/videos/uk-ltd.ts").read_text(encoding="utf-8")

    def grab(name: str) -> str:
        start = ts.index(f"export const {name} = `") + len(f"export const {name} = `")
        return ts[start: ts.index("`;", start)]

    md = f"""# Prompts · Ltd en el Reino Unido (45 MIN CHALLENGE)

> {AVISO}
> Los prompts preparan preguntas y revisan textos: **no sustituyen** a un accountant, a un solicitor ni a tu asesor fiscal.

## 1. Tu perfil (pégalo al principio de cada chat)

```
{grab("PERFIL_TEMPLATE")}
```

Ejemplo del caso inventado:

```
{grab("PERFIL_EXAMPLE")}
```

## 2. Revisar un documento (artículos, acta, contrato, pacto)

```
{grab("PROMPT_REVIEW")}
```

## 3. Preparar las dos reuniones

```
{grab("PROMPT_ADVISER")}
```

## 4. «Vivo en España»: abogado del diablo

```
{grab("PROMPT_SPAIN")}
```

## 5. Comparar presupuestos de proveedores

```
Te pego dos o tres presupuestos para constituir y mantener una Ltd británica desde fuera.
Haz una tabla con: constitución y tasa de Companies House, verificación de identidad (ACSP), domicilio social, dirección de servicio,
dirección comercial, escaneo de cartas, confirmation statement, alta en IVA, contabilidad, IVA incluido o no, renovación del año 2 y cancelación.
Marca con (falta) lo que un presupuesto no diga. Calcula el coste del año 1 y del año 2 de cada uno con IVA (20 %) y dime qué preguntar a cada proveedor.
No recomiendes uno: solo compara.
```

## 6. Revisar el calendario

```
Esta es mi lista de obligaciones (pego la pestaña Calendario). Fecha de constitución: [fecha]. Primera ARD: [fecha].
Comprueba cada fecha con la regla que indico y dime cuál no cuadra. Para cada obligación, dame la URL oficial de gov.uk donde confirmarla.
No inventes plazos. Si mi primer periodo dura más de 12 meses, explícame los dos periodos de Corporation Tax.
```
"""
    p = OUT / "prompts-uk-ltd.md"
    p.write_text(md, encoding="utf-8")
    return p


def check_xlsx(p: Path) -> None:
    wb = load_workbook(p)
    assert wb["Costes"]["G12"].value == "=SUM(G4:G11)", wb["Costes"]["G12"].value
    assert wb["Impuesto"]["C10"].value.startswith("=IF(C4<=C6")


if __name__ == "__main__":
    x = build_xlsx()
    check_xlsx(x)
    for f in (x, build_guide(), build_zip(), build_ics(), build_csv(), build_md()):
        print("✓", f.relative_to(ROOT), f"{f.stat().st_size:,} B")
    for d0, s, *_ in sorted(EVENTS):
        print(d0, s)
