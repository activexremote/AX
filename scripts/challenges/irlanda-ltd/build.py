#!/usr/bin/env python3
"""
Challenge 67 · Irlanda: Ltd al 12,5 % con sustancia real (línea GLOBAL)

Genera los descargables en private/challenges/irlanda-ltd/:

  costes-plazos-irlanda-ltd.xlsx            Supuestos, costes año 1 y siguientes, impuesto, cronograma,
                                            calendario, comparativa ponderada y fuentes
  guia-senior-irlanda-ltd.docx              Guía senior: cuándo sirve, pasos, plazos, banca, riesgos, preguntas
  documentos-modelo-irlanda-ltd.zip         Checklist de documentación + 7 modelos editables (.docx)
  calendario-obligaciones-irlanda-ltd.ics   Obligaciones del caso con aviso 7 días antes
  calendario-obligaciones-irlanda-ltd.csv   Las mismas fechas con regla y fuente
  prompts-irlanda-ltd.md                    Prompts para revisar documentos y preparar a los asesores

Ejecuta:  python3 scripts/challenges/irlanda-ltd/build.py

El caso («Lúmina Analytics Limited»: Marta Quintana y Andrés Vélez) es
INVENTADO. Cifras comprobadas el 4 dic. 2026 en cro.ie, revenue.ie, rbo.gov.ie,
irishstatutebook.ie, boe.es y en las páginas de precios de los proveedores;
cambian. No es asesoramiento legal ni fiscal.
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
OUT = ROOT / "private" / "challenges" / "irlanda-ltd"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
AVISO = (
    "Información general con un caso INVENTADO (Lúmina Analytics Limited: Marta Quintana y Andrés Vélez). "
    "Cifras comprobadas el " + VERIFIED + " en fuentes oficiales y en las páginas de precios de los proveedores; cambian. "
    "No es asesoramiento legal ni fiscal: confírmalo con un chartered accountant o solicitor en Irlanda y con un "
    "asesor fiscal colegiado en España."
)
MODELO = (
    "MODELO EDITABLE — no es un documento oficial ni un formulario del CRO o de Revenue. "
    "Debe revisarlo un profesional en Irlanda (solicitor, chartered accountant o tu proveedor) antes de firmarlo."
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
EUR = '#,##0.00" €"'
EUR0 = '#,##0" €"'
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
SUPUESTOS = [
    ("Sociedad", "Lúmina Analytics Limited (inventada)", "Nombre comprobado en CORE"),
    ("Actividad", "Consultoría de analítica de datos B2B", "Clientes en IE, DE y NL; factura en EUR"),
    ("Socia 1 · directora", "Marta Quintana · 70 % · Madrid → Cork (ene. 2027)", "Residente en el EEE antes y después de mudarse"),
    ("Socio 2 · director", "Andrés Vélez · 30 % · Medellín (Colombia)", "Sin PPSN → Form VIF → IPN"),
    ("¿Directora residente en el EEE? (sí/no)", "sí", "Si «no»: bono de 25.000 € (s.137) o certificado s.140 (Form B67)"),
    ("Secretaría", "Servicio del proveedor", "Con un director único, la secretaría tiene que ser otra persona"),
    ("Beneficio comercial año 1 (€)", 40000, "Pasa a la pestaña Impuesto"),
    ("Ingresos pasivos año 1 (€)", 2000, "Intereses, alquileres, royalties"),
    ("Decisiones desde", "Cork · consejos trimestrales", "La fila clave para la residencia de la sociedad"),
    ("Fecha de incorporación prevista", date(2027, 1, 25), "Pasa a la pestaña Calendario"),
]
TITULARES = [("Marta Quintana", 0.70, "PPSN (tras mudarse)"), ("Andrés Vélez", 0.30, "IPN (Form VIF)")]

# (concepto, precio publicado sin IVA o con IVA, IVA a sumar, tipo, fuente)
COSTES = [
    ("Constitución LTD · Company Formations Ireland (incluye tasa del CRO e IVA)", 295, 0, "Única",
     "https://www.companyformations.ie/company-formations/company-formations-price-list/"),
    ("Domicilio social (servicio) · desde 375 € + IVA/año", 375, 0.23, "Anual",
     "https://www.companyformations.ie/corporate-secretarial-services/registered-office-service-ireland/"),
    ("Secretaría y mantenimiento (B1, registros, actas) · 595 € + IVA/año", 595, 0.23, "Anual",
     "https://www.companyformations.ie/corporate-secretarial-services/annual-company-secretarial-service/"),
    ("Contabilidad y CT1 · referencia publicada 149 €/mes + IVA (confirma qué incluye)", 1788, 0.23, "Anual",
     "https://openforest.co/pricing"),
    ("Wise Business · comisión única de alta", 60, 0, "Única", "https://wise.com/ie/pricing/business/"),
    ("Tasa del annual return B1 (CRO, online)", 20, 0, "Anual", "https://cro.ie/publications/fees/company/"),
]
BOND = 1957.50  # IVA incluido, 2 años · companyformations.ie

FESTIVOS_IE_2027 = [
    (date(2027, 1, 1), "Año Nuevo"),
    (date(2027, 2, 1), "St Brigid's Day"),
    (date(2027, 3, 17), "St Patrick's Day"),
    (date(2027, 3, 29), "Easter Monday"),
    (date(2027, 5, 3), "May Day"),
    (date(2027, 6, 7), "June Bank Holiday"),
    (date(2027, 8, 2), "August Bank Holiday"),
    (date(2027, 10, 25), "October Bank Holiday"),
    (date(2027, 12, 27), "Navidad (trasladado)"),
    (date(2027, 12, 28), "St Stephen's Day (trasladado)"),
]

CRITERIOS = [
    ("Encaje con dónde vive y decide quien dirige", 30),
    ("Coste anual de mantener la sociedad", 15),
    ("Facturar B2B a la UE (IVA intracomunitario)", 20),
    ("Banca y cobros en EUR", 10),
    ("Credibilidad con clientes europeos", 15),
    ("Gestión en remoto", 10),
]
ALTERNATIVAS = ["Irlanda LTD", "España SL", "Reino Unido Ltd", "Estonia OÜ"]
NOTAS = [  # 1–5 para el caso inventado (Marta vive en Cork desde 2027)
    [5, 2, 2, 2],
    [3, 4, 4, 4],
    [5, 5, 2, 5],
    [4, 5, 4, 3],
    [5, 4, 4, 3],
    [3, 3, 4, 5],
]
POR_QUE = [
    "Marta vive y decide en Cork: la LTD coincide con la realidad. Las otras serían una sociedad dirigida desde Irlanda (residencia discutible).",
    "Presupuestos del caso; el de Irlanda está en la pestaña Costes. El resto, pide presupuesto.",
    "UE: IVA intracomunitario y VIES. Reino Unido está fuera de la UE desde 2021.",
    "Wise/Revolut sirven para las cuatro; banco local más fácil donde vives.",
    "Clientes de IE, DE y NL: sociedad irlandesa o de la UE.",
    "Estonia, 100 % digital con e-Residency; Irlanda pide firmas con testigo.",
]

FUENTES = [
    ("CRO", "Tasas: A1 50 € online, reserva de nombre 25 €, B1 20 €, recargos de B1", "https://cro.ie/publications/fees/company/"),
    ("CRO", "Vías de registro (CORE, A1 online)", "https://cro.ie/registration/company/registration-methods/"),
    ("CRO", "Info Leaflet 1 · modelo de constitución LTD (apéndice 5)", "https://cro.ie/wp-content/uploads/2024/04/Info-Leaflet-1-v8.2-2014-Act.pdf"),
    ("CRO", "Leaflet 17 · director residente en el EEE, bono y s.140", "https://cro.ie/information-leaflets/european-economic-area-resident-director-leaflet-17"),
    ("Irish Statute Book", "Companies Act 2014, s.137", "https://www.irishstatutebook.ie/eli/2014/act/38/section/137"),
    ("CRO", "Cargos: secretaría y directores", "https://cro.ie/registration/company/incidental-obligations/company-officers/"),
    ("CRO", "Form VIF (personas sin PPSN) y testigo presencial desde el 30 abr. 2026", "https://cro.ie/vif-form-amendment-and-update-30-april-2026/"),
    ("CRO", "Annual return: plazos y recargos", "https://cro.ie/annual-return/missed-deadlines/"),
    ("RBO", "Plazo de 5 meses, gratuito, cambios en 14 días", "https://rbo.gov.ie/faqs/"),
    ("Revenue", "eRegistration (no disponible sin directores residentes en Irlanda)", "https://www.revenue.ie/en/starting-a-business/registering-for-tax/eregistration.aspx"),
    ("Revenue", "Form TR2 (FT) para sociedades no residentes", "https://www.revenue.ie/en/self-assessment-and-self-employment/documents/form-tr2-non-resident.pdf"),
    ("Revenue", "TDM 38-01-03b · pruebas de actividad para registrarse", "https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-38/38-01-03b.pdf"),
    ("Revenue", "Umbrales de IVA: 42.500 € servicios / 85.000 € bienes", "https://www.revenue.ie/en/vat/vat-registration/who-should-register-for-vat/persons-required-register-goods-services-abroad.aspx"),
    ("Revenue", "Tipos del impuesto: 12,5 % comercial, 25 % no comercial", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/corporation-tax/basis-of-charge.aspx"),
    ("Revenue", "Recargo de sociedades cerradas (s.440)", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/close-companies/surcharge.aspx"),
    ("Revenue", "Recargo de sociedades de servicios (s.441), TDM 13-02-06", "https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-13/13-02-06.pdf"),
    ("Revenue", "Impuesto a cuenta: sin pago el primer ejercicio si < 200.000 €", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/corporation-tax-payment-and-filing/preliminary-ct.aspx"),
    ("Revenue", "Plazo del CT1 (TDM 38-02-07)", "https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-38/38-02-07.pdf"),
    ("Revenue", "Residencia de sociedades", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/corporation-tax/company-residency-rules.aspx"),
    ("Revenue", "Retención sobre dividendos (25 %)", "https://www.revenue.ie/en/companies-and-charities/dividend-withholding-tax/index.aspx"),
    ("Revenue", "Alivio para start-ups (s.486C): cálculo", "https://www.revenue.ie/en/starting-a-business/initiatives-startup-businesses-smes/tax-relief-for-new-startup-companies/how-is-the-relief-calculated.aspx"),
    ("BOE", "Ley 27/2014, art. 8 (residencia) y art. 100 (transparencia fiscal internacional)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("BOE", "Orden HFP/115/2023 · jurisdicciones no cooperativas (Irlanda no figura)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("Hacienda", "Convenio España–Irlanda (BOE 27-12-1994)", "https://www.boe.es/buscar/act.php?id=BOE-A-1994-28597"),
    ("Proveedor", "Company Formations Ireland · precios", "https://www.companyformations.ie/company-formations/company-formations-price-list/"),
    ("Proveedor", "Bono s.137 · Company Formations Ireland (1.957,50 € / 2 años)", "https://www.companyformations.ie/corporate-secretarial-services/irish-non-resident-director-bond/"),
    ("Proveedor", "Open Forest · precios (paquete, IPN, bono, contabilidad)", "https://openforest.co/pricing"),
    ("Banco", "Wise Business Irlanda · tarifas", "https://wise.com/ie/pricing/business/"),
    ("Festivos", "Festivos de Irlanda (confírmalos)", "https://www.citizensinformation.ie/en/employment/employment-rights-and-conditions/leave-and-holidays/public-holidays/"),
]


# ── Calendario del caso (también para .ics y .csv) ────────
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


INC = date(2027, 1, 25)
YE = date(2027, 12, 31)
ARD1 = add_months(INC, 6)
EVENTS = [
    (add_months(INC, 5), "RBO: fin del plazo para registrar titulares reales", "5 meses desde la incorporación (gratis, online)", "https://rbo.gov.ie/faqs/"),
    (date(2027, 3, 15), "Consejo trimestral en Cork (acta)", "Sustancia: lugar, hora, asistentes y decisiones", "Caso inventado"),
    (date(2027, 3, 23), "IVA: declaración bimestral ene.–feb. (confírmalo con tu contable)", "Periodo bimestral; día 23 por ROS", "https://www.revenue.ie/"),
    (date(2027, 5, 23), "IVA: declaración bimestral mar.–abr. (confírmalo con tu contable)", "Periodo bimestral; día 23 por ROS", "https://www.revenue.ie/"),
    (date(2027, 6, 15), "Consejo trimestral en Cork (acta)", "Sustancia", "Caso inventado"),
    (ARD1, "B1: fecha del primer annual return", "6 meses desde la incorporación; sin estados financieros", "https://cro.ie/annual-return/"),
    (ARD1 + timedelta(days=56), "B1: último día para presentarlo (20 €)", "56 días desde la fecha del B1; tarde: 100 € + 3 €/día hasta 1.200 €", "https://cro.ie/annual-return/missed-deadlines/"),
    (date(2027, 9, 15), "Consejo trimestral en Cork (acta)", "Sustancia", "Caso inventado"),
    (date(2027, 12, 15), "Consejo trimestral en Cork (acta) · decidir reparto (s.441)", "Recargo si no se reparte en 18 meses", "https://www.revenue.ie/"),
    (YE, "Cierre del primer ejercicio", "Fecha de cierre del caso", "Caso inventado"),
    (add_months(ARD1, 12), "B1: fecha del segundo annual return (con estados financieros)", "12 meses después del anterior", "https://cro.ie/annual-return/"),
    (add_months(ARD1, 12) + timedelta(days=56), "B1: último día para presentar el segundo", "56 días", "https://cro.ie/annual-return/missed-deadlines/"),
    (date(2028, 9, 23), "CT1 del ejercicio 2027: presentar y pagar por ROS", "Día 23 del noveno mes tras el cierre", "https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-38/38-02-07.pdf"),
    (date(2028, 11, 23), "Impuesto a cuenta del ejercicio 2028 (si aplica)", "Un mes antes del cierre, día 23 por ROS", "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/corporation-tax-payment-and-filing/preliminary-ct.aspx"),
    (add_months(INC, 24), "Renovación del bono s.137 (solo si lo usas)", "Los proveedores lo venden por 2 años", "https://www.companyformations.ie/corporate-secretarial-services/irish-non-resident-director-bond/"),
]


# ══════════════════════════════════════════════════════════
#  XLSX
# ══════════════════════════════════════════════════════════
def build_xlsx() -> Path:
    wb = Workbook()

    # ── Supuestos ──
    ws = wb.active
    ws.title = "Supuestos"
    title(ws, "Supuestos del caso · cambia las celdas amarillas")
    head(ws, 3, ["Supuesto", "Valor", "Nota"])
    for i, (k, v, n) in enumerate(SUPUESTOS):
        r = 4 + i
        put(ws, f"B{r}", k, F_B)
        put(ws, f"C{r}", v, fill=FILL_IN, fmt=DATE if isinstance(v, date) else (EUR0 if isinstance(v, int) else None))
        put(ws, f"D{r}", n, F_S, wrap=True)
    dv = DataValidation(type="list", formula1='"sí,no"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add("C8")
    head(ws, 15, ["Titular real (> 25 %)", "Participación", "Identificador"])
    for i, (n, p, idn) in enumerate(TITULARES):
        r = 16 + i
        put(ws, f"B{r}", n, fill=FILL_IN)
        put(ws, f"C{r}", p, fill=FILL_IN, fmt="0%")
        put(ws, f"D{r}", idn, fill=FILL_IN)
    for r in (18, 19):
        for col in "BCD":
            put(ws, f"{col}{r}", None, fill=FILL_IN)
    put(ws, "B20", "Suma de participaciones", F_B)
    put(ws, "C20", "=SUM(C16:C19)", F_B, fmt="0%")
    ws.conditional_formatting.add("C20", CellIsRule(operator="notEqual", formula=["1"], fill=FILL_BAD))
    widths(ws, [3, 40, 52, 64])

    # ── Costes ──
    ws = wb.create_sheet("Costes")
    title(ws, "Coste del año 1 y de cada año siguiente (EUR)")
    head(ws, 3, ["Concepto", "Precio publicado", "IVA a sumar", "Con IVA", "Tipo", "Año 1", "Años siguientes", "Fuente (4 dic. 2026)"])
    r = 4
    for k, p, iva, tipo, src in COSTES:
        put(ws, f"B{r}", k, wrap=True)
        put(ws, f"C{r}", p, fill=FILL_IN, fmt=EUR)
        put(ws, f"D{r}", iva, fill=FILL_IN, fmt="0%")
        put(ws, f"E{r}", f"=C{r}*(1+D{r})", fmt=EUR, fill=FILL_OUT)
        put(ws, f"F{r}", tipo, fill=FILL_IN)
        put(ws, f"G{r}", f"=E{r}", fmt=EUR, fill=FILL_OUT)
        put(ws, f"H{r}", f'=IF(F{r}="Anual",E{r},0)', fmt=EUR, fill=FILL_OUT)
        put(ws, f"I{r}", src, F_S, wrap=True)
        r += 1
    dvt = DataValidation(type="list", formula1='"Única,Anual"')
    ws.add_data_validation(dvt)
    dvt.add("F4:F9")
    # Bono s.137 (solo si no hay director del EEE)
    put(ws, f"B{r}", "Bono s.137 de 25.000 € (solo si Supuestos!C8 = «no») · 2 años, IVA incl.", wrap=True)
    put(ws, f"C{r}", BOND, fill=FILL_IN, fmt=EUR)
    put(ws, f"D{r}", 0, fill=FILL_IN, fmt="0%")
    put(ws, f"E{r}", f"=C{r}*(1+D{r})", fmt=EUR, fill=FILL_OUT)
    put(ws, f"F{r}", "Cada 2 años")
    put(ws, f"G{r}", f'=IF(Supuestos!$C$8="no",E{r},0)', fmt=EUR, fill=FILL_OUT)
    put(ws, f"H{r}", f'=IF(Supuestos!$C$8="no",E{r}/2,0)', fmt=EUR, fill=FILL_OUT)
    put(ws, f"I{r}", "https://www.companyformations.ie/corporate-secretarial-services/irish-non-resident-director-bond/", F_S, wrap=True)
    r += 1
    put(ws, f"B{r}", "Form VIF / IPN para quien no tiene PPSN: tasa del CRO (confírmala) y testigo presencial (presupuesto)", wrap=True)
    for col in "CD":
        put(ws, f"{col}{r}", None, fill=FILL_IN)
    put(ws, f"E{r}", f"=C{r}*(1+D{r})", fmt=EUR, fill=FILL_OUT)
    put(ws, f"F{r}", "Única", fill=FILL_IN)
    put(ws, f"G{r}", f"=E{r}", fmt=EUR, fill=FILL_OUT)
    put(ws, f"H{r}", 0, fmt=EUR, fill=FILL_OUT)
    put(ws, f"I{r}", "https://cro.ie/services-and-help/core/core-help/new-form-vif/ · sin importe: pide presupuesto", F_S, wrap=True)
    last = r
    r += 1
    put(ws, f"B{r}", "TOTAL (sin nóminas ni seguros)", F_B)
    put(ws, f"G{r}", f"=SUM(G4:G{last})", F_B, FILL_OK, EUR)
    put(ws, f"H{r}", f"=SUM(H4:H{last})", F_B, FILL_OK, EUR)
    tot = r
    put(ws, f"B{r + 2}", "Total a 3 años", F_B)
    put(ws, f"G{r + 2}", f"=G{tot}+2*H{tot}", F_B, FILL_OUT, EUR)
    ws[f"B{r + 4}"] = "Sustituye cada precio por el presupuesto escrito de tu proveedor. Si un precio ya incluye IVA, deja la columna D a 0 %."
    ws[f"B{r + 4}"].font = F_S
    ch = BarChart()
    ch.title = "Año 1 vs. años siguientes"
    ch.add_data(Reference(ws, min_col=7, max_col=8, min_row=tot, max_row=tot), from_rows=True, titles_from_data=False)
    ch.height, ch.width = 7, 12
    ws.add_chart(ch, "K4")
    widths(ws, [3, 58, 14, 11, 13, 12, 13, 15, 60])

    # ── Impuesto ──
    ws = wb.create_sheet("Impuesto")
    title(ws, "Impuesto sobre sociedades del caso (cálculo simplificado)")
    head(ws, 3, ["Concepto", "Importe", "Cómo se calcula"])
    rows = [
        ("Beneficio comercial (trading)", "=Supuestos!C10", "Viene de Supuestos (puedes escribir encima)", True),
        ("Ingresos pasivos (no comerciales)", "=Supuestos!C11", "Intereses, alquileres, royalties", True),
        ("Reparto previsto en los 18 meses siguientes", 0, "Dividendos que piensas pagar", True),
        ("Impuesto comercial (12,5 %)", "=C4*12.5%", "revenue.ie · basis of charge", False),
        ("Impuesto no comercial (25 %)", "=C5*25%", "revenue.ie · basis of charge", False),
        ("Total impuesto antes de alivios", "=C7+C8", "", False),
        ("Renta de servicios no repartida (estimación)", "=MAX(0,C4-C7-C6)", "Simplificado: beneficio comercial después de impuesto menos reparto", False),
        ("Recargo s.441 estimado (15 % de la mitad)", "=C10/2*15%", "Sociedad cerrada de servicios profesionales; si no repartes en 18 meses", False),
        ("Recargo s.440 sobre renta pasiva no repartida (20 %)", "=IF((C5-C8)<=2000,0,(C5-C8)*20%)", "Exento si el exceso es de 2.000 € o menos (simplificado)", False),
        ("Alivio start-up s.486C (lo calcula tu contable)", 0, "Ligado al PRSI de empleador: 5.000 € por empleado, máx. 40.000 €", True),
        ("Impuesto neto estimado (incluye recargos)", "=MAX(0,C9-C13)+C11+C12", "", False),
    ]
    for i, (k, v, n, inp) in enumerate(rows):
        r = 4 + i
        put(ws, f"B{r}", k, F_B if i in (5, 10) else F_N)
        put(ws, f"C{r}", v, F_B if i in (5, 10) else F_N, FILL_IN if inp else FILL_OUT, EUR)
        put(ws, f"D{r}", n, F_S, wrap=True)
    ws["B17"] = "Retención sobre dividendos: 25 % salvo exención por declaración (residentes UE / convenio). Andrés (Colombia): pregúntalo."
    ws["B17"].font = F_S
    ws["B18"] = "Cálculo ilustrativo: no sustituye al CT1 ni al criterio de un chartered accountant."
    ws["B18"].font = F_S
    widths(ws, [3, 52, 16, 70])

    # ── Cronograma ──
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día (días hábiles irlandeses)")
    put(ws, "B3", "Fecha de inicio (firmas)", F_B)
    put(ws, "C3", date(2027, 1, 11), fill=FILL_IN, fmt=DATE)
    put(ws, "B4", "Días hábiles que tarda el CRO (mira cro.ie el día que presentes)", F_B, wrap=True)
    put(ws, "C4", 9, fill=FILL_IN)
    head(ws, 6, ["Hito", "Fecha", "Regla", "Fuente"])
    hitos = [
        ("Firmas: constitución (con testigo y fecha) y consentimientos", "=C3", "Día 0", "cro.ie · required steps"),
        ("VIF de Andrés resuelto (IPN) — hazlo ANTES", "=WORKDAY(C3,-5,$H$7:$H$16)", "5 hábiles antes", "cro.ie · Form VIF"),
        ("A1 presentado en CORE (50 €)", "=WORKDAY(C3,1,$H$7:$H$16)", "+1 hábil", "cro.ie · fees"),
        ("Certificado de incorporación (estimado)", "=WORKDAY(C9,C4,$H$7:$H$16)", "+C4 hábiles (cola del CRO)", "cro.ie · tiempos diarios"),
        ("Alta en Revenue (eRegistration o TR2)", "=WORKDAY(C10,5,$H$7:$H$16)", "+5 hábiles", "revenue.ie · eRegistration"),
        ("Fin de los 30 días para el alta en sociedades", "=C10+30", "30 días desde que empieza a operar", "revenue.ie · TDM 38-01-03a"),
        ("Solicitud de cuenta Wise Business", "=WORKDAY(C10,1,$H$7:$H$16)", "Con el certificado", "wise.com"),
        ("Fin del plazo del RBO", "=EDATE(C10,5)", "5 meses", "rbo.gov.ie"),
        ("Fecha del primer B1", "=EDATE(C10,6)", "6 meses", "cro.ie"),
        ("Último día para presentar el primer B1", "=C15+56", "56 días", "cro.ie"),
    ]
    for i, (k, f, rule, src) in enumerate(hitos):
        r = 7 + i
        put(ws, f"B{r}", k, wrap=True)
        put(ws, f"C{r}", f, fill=FILL_OUT, fmt=DATE)
        put(ws, f"D{r}", rule)
        put(ws, f"E{r}", src, F_S)
    head(ws, 6, ["Festivos IE 2027 (confírmalos)", ""], col=7)
    for i, (d, n) in enumerate(FESTIVOS_IE_2027):
        put(ws, f"H{7 + i}", d, fmt=DATE, fill=FILL_IN)
        put(ws, f"G{7 + i}", n, F_S)
    widths(ws, [3, 54, 18, 30, 28, 3, 26, 18])

    # ── Calendario ──
    ws = wb.create_sheet("Calendario")
    title(ws, "Calendario de obligaciones (cambia la fecha de incorporación y el cierre)")
    put(ws, "B3", "Fecha de incorporación", F_B)
    put(ws, "C3", "=Supuestos!C13", fill=FILL_IN, fmt=DATE)
    put(ws, "B4", "Cierre del primer ejercicio", F_B)
    put(ws, "C4", YE, fill=FILL_IN, fmt=DATE)
    head(ws, 6, ["Obligación", "Fecha", "Regla", "Fuente"])
    cal = [
        ("RBO: titulares reales", "=EDATE(C3,5)", "5 meses desde la incorporación", "rbo.gov.ie"),
        ("B1: fecha del primer annual return", "=EDATE(C3,6)", "6 meses", "cro.ie"),
        ("B1: último día para presentarlo", "=C8+56", "56 días · 20 €", "cro.ie"),
        ("B1: segundo annual return (con cuentas)", "=EDATE(C8,12)", "12 meses después", "cro.ie"),
        ("B1: último día del segundo", "=C10+56", "56 días", "cro.ie"),
        ("CT1 del primer ejercicio (presentar y pagar)", "=DATE(YEAR(C4),MONTH(C4)+9,23)", "Día 23 del 9.º mes tras el cierre (ROS)", "revenue.ie · TDM 38-02-07"),
        ("Impuesto a cuenta del 2.º ejercicio (si aplica)", "=DATE(YEAR(C4)+1,MONTH(C4)-1,23)", "Día 23 del mes anterior al cierre (ROS)", "revenue.ie · preliminary tax"),
        ("Decidir reparto para evitar el recargo s.441", "=EDATE(C4,18)", "18 meses desde el cierre", "revenue.ie · s.441"),
        ("Renovación del bono s.137 (si lo usas)", "=EDATE(C3,24)", "2 años (según proveedores)", "companyformations.ie"),
    ]
    for i, (k, f, rule, src) in enumerate(cal):
        r = 7 + i
        put(ws, f"B{r}", k)
        put(ws, f"C{r}", f, fill=FILL_OUT, fmt=DATE)
        put(ws, f"D{r}", rule)
        put(ws, f"E{r}", src, F_S)
    ws["B18"] = "El .ics del challenge trae estas fechas para el caso. Si cambias C3 o C4, exporta esta tabla a CSV e impórtala en tu agenda."
    ws["B18"].font = F_S
    widths(ws, [3, 50, 18, 42, 30])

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
    put(ws, "B10", "Suma de pesos (debe dar 100)", F_B)
    put(ws, "C10", "=SUM(C4:C9)", F_B)
    ws.conditional_formatting.add("C10", CellIsRule(operator="notEqual", formula=["100"], fill=FILL_BAD))
    ws.conditional_formatting.add("C10", CellIsRule(operator="equal", formula=["100"], fill=FILL_OK))
    put(ws, "B11", "Nota ponderada (sobre 5)", F_B)
    put(ws, "B12", "Puesto", F_B)
    for j in range(4):
        col = chr(68 + j)
        put(ws, f"{col}11", f"=SUMPRODUCT($C$4:$C$9,{col}4:{col}9)/100", F_B, FILL_OUT, "0.00")
        put(ws, f"{col}12", f"=RANK({col}11,$D$11:$G$11)", F_B, FILL_OUT)
    put(ws, "B14", "Gana", F_B)
    put(ws, "D14", "=INDEX($D$3:$G$3,MATCH(MAX(D11:G11),D11:G11,0))", F_B, FILL_OK)
    dvn = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ws.add_data_validation(dvn)
    dvn.add("D4:G9")
    ws["B16"] = "Las notas son del caso (Marta vive en Cork). Si tú vives en España y diriges desde aquí, la fila 1 cambia por completo: rehaz la matriz."
    ws["B16"].font = F_S
    ch = BarChart()
    ch.title = "Nota ponderada"
    ch.add_data(Reference(ws, min_col=4, max_col=7, min_row=11, max_row=11), from_rows=True, titles_from_data=False)
    ch.set_categories(Reference(ws, min_col=4, max_col=7, min_row=3, max_row=3))
    ch.height, ch.width = 7, 14
    ws.add_chart(ch, "J4")
    widths(ws, [3, 46, 8, 14, 14, 16, 14, 70])

    # ── Fuentes ──
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedores (comprobadas el " + VERIFIED + ")")
    head(ws, 3, ["Organismo", "Dato", "URL", "Comprobado", "Estado"])
    for i, (o, d, u) in enumerate(FUENTES):
        r = 4 + i
        put(ws, f"B{r}", o, F_B)
        put(ws, f"C{r}", d, wrap=True)
        put(ws, f"D{r}", u, F_S)
        put(ws, f"E{r}", VERIFIED)
        put(ws, f"F{r}", "Verificado", fill=FILL_IN)
    dvs = DataValidation(type="list", formula1='"Verificado,Pregunta para asesoría,Cambiado"')
    ws.add_data_validation(dvs)
    dvs.add(f"F4:F{3 + len(FUENTES)}")
    widths(ws, [3, 18, 60, 70, 14, 22])

    p = OUT / "costes-plazos-irlanda-ltd.xlsx"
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


def build_guide() -> Path:
    d = new_doc("LTD en Irlanda con sustancia real · guía senior", "45 MIN CHALLENGE · línea Global · comprobado el " + VERIFIED)

    d.add_heading("1. Cuándo te sirve y cuándo NO", 1)
    bullets(d, [
        "Te sirve si vives o vas a vivir en Irlanda (o allí vive y decide quien dirige), facturas servicios a empresas de la UE y puedes pagar contable, oficina y, cuando toque, una nómina allí.",
        "No te sirve si sigues viviendo en España y diriges desde aquí. Art. 8 Ley 27/2014: es residente en España la entidad con su sede de dirección efectiva en territorio español. La sociedad sería residente en los dos países y decidiría el convenio España–Irlanda: con la dirección aquí, normalmente pierdes.",
        "Transparencia fiscal internacional (art. 100 LIS): si controlas (50 % o más) una sociedad que paga menos del 75 % de lo que pagaría en España, se te pueden imputar ciertas rentas. Para entidades de la UE/EEE no aplica si acreditas actividad económica real: sustancia.",
        "Irlanda no figura en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, actualizada por la Orden HAC/649/2026).",
        "CRS: tus cuentas en Irlanda y en neobancos se comunican a la Agencia Tributaria si eres residente en España. No hay nada que «esconder»: se trata de cumplir.",
        "Siempre: consulta con un asesor fiscal colegiado en España y un chartered accountant en Irlanda antes de constituir.",
    ])

    d.add_heading("2. Requisitos", 1)
    table(d, ["Requisito", "Regla", "Fuente"], [
        ("Directores", "Al menos 1 en una LTD; con un director único, la secretaría tiene que ser otra persona (o una sociedad).", "cro.ie · company officers"),
        ("Director del EEE (s.137)", "Al menos uno residente en el EEE; si no, bono de 25.000 € (se presenta con el A1) o certificado s.140 (Form B67, 40 €, con declaración de Revenue de menos de 2 meses).", "irishstatutebook.ie · cro.ie Leaflet 17"),
        ("Secretaría", "Mayor de 18 años; los directores deben asegurarse de que tiene la capacidad necesaria. Si la misma persona firma como directora y secretaria un formulario que pide las dos firmas, el CRO lo rechaza.", "cro.ie · Leaflet 16"),
        ("Domicilio social", "En Irlanda. Puede ser un servicio del proveedor.", "cro.ie"),
        ("Identificador", "PPSN o, si no se tiene, IPN mediante Form VIF (testigo presencial desde el 30 abr. 2026).", "cro.ie · Form VIF"),
        ("Titulares reales", "RBO en 5 meses desde la incorporación; cambios en 14 días; gratis.", "rbo.gov.ie"),
    ])

    d.add_heading("3. Pasos en orden con plazos", 1)
    table(d, ["#", "Paso", "Coste", "Plazo / tiempo"], [
        ("1", "Comprobar el nombre en CORE; reservarlo solo si vas a tardar", "0 € / 25 € (se descuenta del A1 si presentas en 28 días)", "Inmediato"),
        ("2", "VIF para quien no tenga PPSN (testigo presencial)", "Tasa del CRO: confírmala", "Antes del A1"),
        ("3", "Constitución LTD + consentimientos; firmas con testigo y fecha", "Incluida en el paquete del proveedor", "Día 0"),
        ("4", "Form A1 en CORE", "50 € (solo online)", "El CRO tramita por fecha de entrada; el 4 dic. 2026 iba por las entradas del 17 nov. (ordinario)"),
        ("5", "Alta en Revenue: eRegistration (con director residente en Irlanda) o TR2 / TR2 (FT)", "0 €", "Sociedades: 30 días desde que empiezas a operar"),
        ("6", "IVA: obligatorio desde 42.500 € (servicios) / 85.000 € (bienes); para B2B en la UE, valora registrarte desde el principio", "0 €", "Con pruebas de actividad (TDM 38-01-03b)"),
        ("7", "Cuenta: Wise Business (alta 60 €) y, más adelante, banco irlandés", "60 €", "Días"),
        ("8", "RBO", "0 €", "5 meses"),
        ("9", "Primer B1", "20 €", "Fecha a los 6 meses; 56 días para presentarlo"),
    ])

    d.add_heading("4. Documentos y apostillas", 1)
    bullets(d, [
        "Pasaporte o DNI vigente de cada director, secretaria y titular real; copia certificada si la pide el proveedor o el banco (pregunta qué certificación aceptan: notario, solicitor, otra).",
        "Prueba de domicilio reciente (menos de 3–6 meses según quien la pida).",
        "Para el VIF: comprueba en el formulario quién puede actuar como testigo y si un documento extranjero necesita apostilla (España y Colombia son parte del Convenio de La Haya).",
        "Si un documento no está en inglés o irlandés, pregunta al proveedor si necesitas traducción y de qué tipo.",
        "Para Revenue: contrato del coworking u oficina, contratos o cartas de intención de clientes, previsión de ingresos.",
    ])

    d.add_heading("5. Coste del caso (IVA incluido)", 1)
    rows = []
    total1 = totaln = 0.0
    for k, p, iva, tipo, _ in COSTES:
        v = round(p * (1 + iva), 2)
        total1 += v
        if tipo == "Anual":
            totaln += v
        rows.append((k, f"{v:,.2f} €".replace(",", "X").replace(".", ",").replace("X", "."), "—" if tipo == "Única" else f"{v:,.2f} €".replace(",", "X").replace(".", ",").replace("X", ".")))
    rows.append(("TOTAL", f"{total1:,.2f} €".replace(",", "X").replace(".", ",").replace("X", "."), f"{totaln:,.2f} €".replace(",", "X").replace(".", ",").replace("X", ".")))
    table(d, ["Concepto", "Año 1", "Años siguientes"], rows)
    d.add_paragraph("Sin director del EEE: suma el bono (1.957,50 € IVA incl. por 2 años en Company Formations Ireland; 1.600 € + IVA en Open Forest). No incluye nóminas, seguros ni la asesoría en España.")

    d.add_heading("6. Impuestos que debes entender", 1)
    bullets(d, [
        "12,5 % sobre beneficio comercial; 25 % sobre rentas no comerciales y de actividades excluidas (revenue.ie).",
        "Recargo de sociedad cerrada (s.440): 20 % sobre renta pasiva no repartida en 18 meses (exento si el exceso es de 2.000 € o menos).",
        "Sociedad de servicios profesionales (s.441): además, 15 % sobre la mitad de la renta de servicios no repartida. Es lo que más sorprende a consultoras y agencias.",
        "Retención sobre dividendos: 25 %, con exenciones por declaración para residentes en la UE o países con convenio.",
        "Primer ejercicio: sin impuesto a cuenta si el impuesto es inferior a 200.000 €; se paga con el CT1 (día 23 del 9.º mes tras el cierre, por ROS).",
        "Alivio start-up (s.486C): primeros 5 años, ligado al PRSI de empleador (5.000 € por empleado, máx. 40.000 €). Los presupuestos de 2027 anuncian su prórroga hasta 2030: confirma que la ley está aprobada.",
    ])

    d.add_heading("7. Sustancia y dirección efectiva", 1)
    bullets(d, [
        "Consejos en Irlanda con acta: lugar, hora, asistentes, decisiones. Trimestrales como mínimo.",
        "Oficina (aunque sea un coworking) con contrato a nombre de la LTD.",
        "Banca y firmas operadas desde Irlanda; contratos firmados allí.",
        "Personal: una nómina en Irlanda cuando la actividad lo justifique.",
        "Coherencia: correos, viajes y calendario cuentan la misma historia que las actas.",
    ])

    d.add_heading("8. Banca", 1)
    table(d, ["Opción", "Coste publicado", "Nota"], [
        ("Wise Business", "60 € una vez; sin cuota", "Datos en EUR con IBAN belga; multidivisa; apertura remota"),
        ("Revolut Business", "Basic 10 €/mes, Grow 35 €/mes, Scale 125 €/mes (confirma)", "IBAN irlandés en todos los planes"),
        ("AIB", "Tarifa de AIB", "Formulario BAO.01; identificación en sucursal; documentos extra si un director no reside"),
    ])

    d.add_heading("9. Obligaciones anuales", 1)
    bullets(d, [
        "B1 cada año (56 días desde su fecha), con estados financieros a partir del segundo. Recargo: 100 € + 3 €/día hasta 1.200 €.",
        "Desde el 16 jul. 2025, la exención de auditoría se pierde 2 años si presentas tarde más de una vez en 5 años.",
        "CT1 y pago; impuesto a cuenta desde el 2.º ejercicio si aplica.",
        "IVA según la frecuencia que asigne Revenue; declaraciones VIES si facturas B2B a la UE.",
        "RBO: cambios en 14 días. Registros societarios y actas al día.",
    ])

    d.add_heading("10. Riesgos, pros y contras", 1)
    table(d, ["Pros", "Contras / riesgos"], [
        ("12,5 % sobre beneficio comercial con sustancia real", "Si la dirección está en España, residencia española y doble cumplimiento"),
        ("Dentro de la UE: IVA intracomunitario, credibilidad con clientes europeos", "Coste anual de contable, domicilio y secretaría mayor que en otras jurisdicciones"),
        ("Inglés como idioma de trabajo y ecosistema tecnológico", "Recargos s.440/s.441 si no repartes"),
        ("Registro y plazos públicos y previsibles", "Bono o certificado s.140 si no hay director del EEE; VIF con testigo presencial"),
    ])

    d.add_heading("11. Preguntas para el proveedor", 1)
    bullets(d, [
        "¿Qué incluye exactamente el paquete y qué no (domicilio, secretaría, RBO, B1, bono, VIF)? ¿Precio con IVA y tasas?",
        "¿Quién presenta el A1 y quién firma como presentador? ¿Qué pasa si el CRO lo devuelve?",
        "¿Qué documentos de identidad aceptáis y con qué certificación?",
        "¿Cuánto cuesta renovar cada servicio el año 2 y cómo se cancela?",
        "¿Podéis presentar el RBO y el alta en Revenue como agentes?",
    ])
    d.add_heading("12. Preguntas para tus asesores", 1)
    bullets(d, [
        "Con mis consejos en Irlanda, ¿dónde está la dirección efectiva según el convenio España–Irlanda?",
        "¿Qué declaro en España el año que me mudo (IRPF, posible residencia parcial, modelo 720/721 si aplica)?",
        "¿Aplica el art. 100 LIS a alguna renta de la LTD? ¿Qué sustancia necesito para la excepción UE?",
        "¿Me aplica el recargo s.441? ¿Cuánto repartir y cuándo?",
        "¿Puedo aplicar el s.486C? ¿Cuánto me cuesta la nómina (PAYE/PRSI)?",
        "¿Qué retención y qué obligaciones tiene el socio que vive fuera de la UE?",
    ])

    d.add_heading("Fuentes", 1)
    for o, txt, u in FUENTES:
        d.add_paragraph(f"{o} · {txt} · {u}", style="List Bullet")
    p = OUT / "guia-senior-irlanda-ltd.docx"
    d.save(p)
    return p


# ── Modelos para el ZIP ───────────────────────────────────
def model_doc(title_text, paras: list[str]) -> bytes:
    d = new_doc(title_text, "Caso inventado: Lúmina Analytics Limited", MODELO)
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


CHECKLIST_MD = f"""# Checklist de documentación · LTD en Irlanda

> {MODELO}
> Caso inventado: Lúmina Analytics Limited. Comprobado el {VERIFIED}.

## Por persona (directores, secretaría, titulares reales)
- [ ] Pasaporte o DNI vigente (copia en color, legible, las dos caras si es DNI)
- [ ] Copia certificada si la pide el proveedor o el banco (pregunta qué certificación aceptan)
- [ ] Prueba de domicilio reciente (factura o extracto bancario; pregunta la antigüedad máxima)
- [ ] PPSN, o Form VIF firmado ante testigo EN PERSONA (desde el 30 abr. 2026) para obtener el IPN
- [ ] Fecha de nacimiento, nacionalidad, profesión y domicilio completos (los pide el A1)
- [ ] Consentimiento para ser director/a o secretaria firmado

## Por la sociedad
- [ ] Nombre comprobado en CORE (y reserva de 25 € solo si vas a tardar)
- [ ] Constitución LTD revisada por tu proveedor o un solicitor, firmada y fechada ante testigo
- [ ] Domicilio social en Irlanda (propio o servicio con contrato)
- [ ] Actividad descrita en una frase
- [ ] Capital y reparto de acciones (en el caso: 100 acciones de 1 €, 70/30)
- [ ] Decisión sobre el s.137: directora del EEE, bono de 25.000 € o certificado s.140 (Form B67)

## Apostillas y traducciones
- [ ] ¿Algún documento extranjero que deba presentarse ante un organismo irlandés? Pregunta si necesita apostilla (España y Colombia son parte del Convenio de La Haya)
- [ ] ¿Algún documento que no esté en inglés o irlandés? Pregunta si necesitas traducción y de qué tipo
- [ ] Guarda los originales: el banco puede pedirlos más adelante

## Para Revenue (pruebas de actividad · TDM 38-01-03b)
- [ ] Contrato del coworking u oficina
- [ ] Contratos o cartas de intención de clientes
- [ ] Facturas de compra y venta (si ya las hay)
- [ ] Lista de clientes y proveedores previstos
- [ ] Proyección de ingresos del primer año

## Para el banco
- [ ] Certificado de incorporación y constitución
- [ ] Identificación de directores y titulares de más del 25 %
- [ ] Secciones FATCA/CRS del formulario
- [ ] Descripción de la actividad, clientes y países
"""


def build_zip() -> Path:
    files: dict[str, bytes] = {"01-checklist-documentacion.md": CHECKLIST_MD.encode("utf-8")}
    files["02-consentimiento-cargos.docx"] = model_doc("Consentimiento para actuar como director/a o secretaria", [
        "Sociedad: Lúmina Analytics Limited (en constitución).",
        "Yo, [nombre completo], con [PPSN / IPN], nacido/a el [fecha], con domicilio en [dirección], acepto actuar como [director/a | secretaria] de la sociedad desde su incorporación.",
        "Declaro conocer los deberes de los directores (Parte 5 de la Companies Act 2014) y, si actúo como secretaria, que tengo la capacidad necesaria (s.129(4)).",
        "Si la sociedad tiene un único director, confirmo que no firmaré como directora y secretaria a la vez.",
        "Firma: ________________   Fecha: ___/___/______",
        "Testigo (si lo pide el proveedor): nombre, dirección y firma ________________",
    ])
    files["03-notas-constitucion-ltd.docx"] = model_doc("Notas para la constitución de la LTD", [
        "Parte del modelo del CRO (Info Leaflet 1, apéndice 5, basado en el anexo 1 de la Companies Act 2014). El CRO no redacta constituciones: tu proveedor o un solicitor la adaptan.",
        "# Datos a decidir",
        "- Nombre: Lúmina Analytics Limited",
        "- Tipo: private company limited by shares (LTD)",
        "- Capital: acciones ordinarias de 1 €; emitidas 100 (Marta 70, Andrés 30)",
        "- Directores: mínimo 1 (en el caso, 2); la secretaría es el servicio del proveedor",
        "- Consejo: cláusula para que las reuniones se celebren en Irlanda (sustancia por escrito; lo que cuenta es que se celebren allí)",
        "- Transmisión de acciones: derecho de adquisición preferente de los otros socios (coordinar con el pacto de socios)",
        "# Firmas",
        "- Cada suscriptor firma y fecha ante testigo; el testigo pone nombre, dirección y firma.",
        "- Una firma sin testigo o sin fecha es el motivo de devolución más común.",
    ])
    files["04-acta-primer-consejo.docx"] = model_doc("Acta del primer consejo de administración", [
        "Lúmina Analytics Limited · Acta del consejo celebrado en [dirección en Cork, Irlanda] el [fecha] a las [hora].",
        "Asistentes: Marta Quintana (directora, presente en Cork), Andrés Vélez (director, por videollamada desde Medellín), secretaría: [proveedor].",
        "# Acuerdos",
        "- Tomar nota del certificado de incorporación y de la constitución.",
        "- Emitir 100 acciones ordinarias de 1 € (70 a Marta Quintana, 30 a Andrés Vélez) y actualizar el registro de socios.",
        "- Aprobar la apertura de una cuenta en [banco] y designar como firmante a Marta Quintana.",
        "- Encargar el alta en Revenue (sociedades, IVA y empleador) y el registro en el RBO antes del [fecha].",
        "- Fijar la fecha de cierre del ejercicio el 31 de diciembre.",
        "- Calendario de consejos trimestrales en Irlanda.",
        "Sin más asuntos, se levanta la sesión a las [hora].",
        "Firma de la presidencia: ________________   Firma de la secretaría: ________________",
    ])
    files["05-contrato-domiciliacion.docx"] = model_doc("Contrato de servicio de domicilio social (modelo)", [
        "Entre [proveedor], con domicilio en [dirección], y Lúmina Analytics Limited.",
        "1. Objeto: uso de la dirección [dirección] como domicilio social registrado en el CRO.",
        "2. Correo: recepción y [escaneo / reenvío] de la correspondencia oficial (CRO, Revenue) en [plazo].",
        "3. Precio: [importe] € + IVA al año, pagadero por adelantado. Renovación automática salvo aviso con [30] días.",
        "4. Fin del servicio: la sociedad presentará el cambio de domicilio en el CRO (Form B2) antes de que termine el contrato.",
        "5. Prevención de blanqueo: la sociedad entregará la identificación de directores y titulares reales.",
        "6. Ley aplicable: Irlanda.",
        "Firmas: ________________ / ________________",
    ])
    files["06-pacto-socios-basico.docx"] = model_doc("Pacto de socios básico (modelo)", [
        "Partes: Marta Quintana (70 %) y Andrés Vélez (30 %), socios de Lúmina Analytics Limited.",
        "# Cláusulas",
        "- Decisiones reservadas (unanimidad): nuevos socios, endeudamiento > [importe], venta del negocio, cambio de domicilio fiscal o de dirección.",
        "- Dirección efectiva: los socios acuerdan que la dirección y el control se ejercen desde Irlanda y documentarán cada consejo.",
        "- Dedicación y no competencia durante [plazo].",
        "- Transmisión: derecho de adquisición preferente; arrastre (drag-along) y acompañamiento (tag-along) a partir de [porcentaje].",
        "- Salida: buen y mal abandono (good/bad leaver) con valoración [método].",
        "- Dividendos: política de reparto revisada cada año con el contable (recargos s.440/s.441).",
        "- Bloqueo y mediación; ley aplicable y jurisdicción: Irlanda.",
        "Firmas: ________________ / ________________",
    ])
    files["07-carta-banco.docx"] = model_doc("Carta de presentación al banco (modelo)", [
        "[Fecha] · A la atención de [banco], departamento de empresas.",
        "Lúmina Analytics Limited, constituida en Irlanda el [fecha] (número de sociedad [número]), solicita abrir una cuenta de empresa.",
        "Actividad: consultoría de analítica de datos para empresas de Irlanda, Alemania y Países Bajos. Facturación prevista año 1: [importe] €, cobros por SEPA.",
        "Directores: Marta Quintana (residente en Cork) y Andrés Vélez (residente en Colombia). Titulares reales: los mismos (70 % / 30 %).",
        "Adjuntamos: certificado de incorporación, constitución, identificación y prueba de domicilio de directores y titulares, contrato de la oficina y dos contratos con clientes.",
        "Contacto: Marta Quintana · [correo] · [teléfono].",
    ])
    files["08-poder-representacion.docx"] = model_doc("Autorización al proveedor para presentar formularios (modelo)", [
        "Lúmina Analytics Limited autoriza a [proveedor] a presentar en su nombre ante el CRO el Form A1 y, cuando proceda, el B1 y el registro en el RBO, con la información que le facilitan los directores.",
        "La autorización no permite firmar contratos, disponer de fondos ni asumir obligaciones en nombre de la sociedad.",
        "Vigencia: hasta el [fecha] o hasta su revocación por escrito.",
        "Si necesitas un poder notarial con efectos en Irlanda, pide a un solicitor el formato y si requiere apostilla.",
        "Firma de los directores: ________________ / ________________",
    ])
    p = OUT / "documentos-modelo-irlanda-ltd.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files.items():
            z.writestr(name, data)
    return p


# ── Calendario ────────────────────────────────────────────
def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace(",", "\\,").replace(";", "\\;")


def build_ics() -> Path:
    out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//irlanda-ltd//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:LTD Irlanda (caso inventado)"]
    for i, (d0, s, rule, src) in enumerate(sorted(EVENTS)):
        out += [
            "BEGIN:VEVENT",
            f"UID:irlanda-ltd-{i}@activexremote",
            "DTSTAMP:20261204T000000Z",
            f"DTSTART;VALUE=DATE:{d0:%Y%m%d}",
            f"DTEND;VALUE=DATE:{d0 + timedelta(days=1):%Y%m%d}",
            "SUMMARY:" + esc(s),
            "DESCRIPTION:" + esc(f"{rule}. Fuente: {src}. Caso inventado: adapta la fecha a tu incorporación. No es asesoramiento."),
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            "DESCRIPTION:" + esc(s),
            "END:VALARM",
            "END:VEVENT",
        ]
    out.append("END:VCALENDAR")
    p = OUT / "calendario-obligaciones-irlanda-ltd.ics"
    p.write_text("\r\n".join(out) + "\r\n", encoding="utf-8")
    return p


def build_csv() -> Path:
    p = OUT / "calendario-obligaciones-irlanda-ltd.csv"
    with p.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Subject", "Start Date", "All Day Event", "Description", "Regla", "Fuente"])
        for d0, s, rule, src in sorted(EVENTS):
            w.writerow([s, d0.strftime("%m/%d/%Y"), "True", "Caso inventado: adapta la fecha.", rule, src])
    return p


# ── Prompts ───────────────────────────────────────────────
def build_md() -> Path:
    ts = (ROOT / "src/lib/challenges/videos/irlanda-ltd.ts").read_text(encoding="utf-8")

    def grab(name: str) -> str:
        start = ts.index(f"export const {name} = `") + len(f"export const {name} = `")
        return ts[start: ts.index("`;", start)]

    md = f"""# Prompts · LTD en Irlanda (45 MIN CHALLENGE)

> {AVISO}
> Los prompts preparan preguntas y revisan textos: **no sustituyen** a un chartered accountant, a un solicitor
> irlandés ni a un asesor fiscal colegiado en España.

## 1. Tu perfil (pégalo al principio de cada chat)

```
{grab("PERFIL_TEMPLATE")}
```

Ejemplo del caso inventado:

```
{grab("PERFIL_EXAMPLE")}
```

## 2. Revisar un documento (constitución, acta, contrato, pacto)

```
{grab("PROMPT_REVIEW")}
```

## 3. Preparar las dos reuniones (Irlanda y España)

```
{grab("PROMPT_ADVISER")}
```

## 4. Abogado del diablo: ¿dónde está la dirección efectiva?

```
{grab("PROMPT_SUBSTANCE")}
```

## 5. Comparar presupuestos de proveedores

```
Te pego dos o tres presupuestos para constituir y mantener una LTD irlandesa.
Haz una tabla con: constitución, domicilio social, secretaría, B1, RBO, bono s.137, VIF/IPN, contabilidad, IVA incluido o no,
renovación del año 2 y condiciones de cancelación. Marca con (falta) lo que un presupuesto no diga.
Calcula el coste del año 1 y del año 2 de cada uno con IVA (23 %) y dime qué preguntar a cada proveedor.
No recomiendes uno: solo compara.
```

## 6. Revisar el calendario

```
Esta es mi lista de obligaciones (pego la pestaña Calendario). Fecha de incorporación: [fecha]. Cierre: [fecha].
Comprueba cada fecha con la regla que indico y dime cuál no cuadra. Para cada obligación, dame la URL oficial
(cro.ie, rbo.gov.ie, revenue.ie) donde confirmarla. No inventes plazos.
```
"""
    p = OUT / "prompts-irlanda-ltd.md"
    p.write_text(md, encoding="utf-8")
    return p


def check_xlsx(p: Path) -> None:
    wb = load_workbook(p)
    assert wb["Costes"]["G12"].value.startswith("=SUM"), "total año 1"
    assert wb["Comparativa"]["D11"].value.startswith("=SUMPRODUCT")


if __name__ == "__main__":
    x = build_xlsx()
    check_xlsx(x)
    for f in (x, build_guide(), build_zip(), build_ics(), build_csv(), build_md()):
        print("✓", f.relative_to(ROOT), f"{f.stat().st_size:,} B")
