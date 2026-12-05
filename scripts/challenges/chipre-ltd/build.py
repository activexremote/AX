#!/usr/bin/env python3
"""
Challenge 68 · Chipre: Ltd, estatus non-dom y residencia fiscal con la regla de los 60 días

Genera en private/challenges/chipre-ltd/:

  hoja-costes-plazos-chipre.xlsx       Perfil, Costes, Impuestos, Cronograma, Dias60, Comparativa, Fuentes
  guia-senior-chipre-ltd.docx          Guía senior: requisitos, pasos, banca, obligaciones, riesgos, preguntas
  documentos-modelo-chipre.zip         Modelos editables (md) y checklist de apostillas y traducciones
  calendario-obligaciones-chipre.ics   Calendario de obligaciones para Google Calendar / Outlook
  calendario-obligaciones-chipre.csv   Las mismas fechas, con organismo, coste y fuente
  prompts-chipre-ltd.md                Prompts para revisar documentos y preparar asesores

Ejecuta:  python3 scripts/challenges/chipre-ltd/build.py

El caso (Sara Lledó, Lledó Digital Ltd) es INVENTADO. Las cifras se comprobaron
el 4-5 dic. 2026 en las fuentes citadas y cambian. No es asesoramiento legal ni
fiscal: confírmalo con un asesor fiscal colegiado en España y otro en Chipre.
"""
from __future__ import annotations

import csv
import zipfile
from datetime import date, timedelta
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
SLUG = "chipre-ltd"
OUT = ROOT / "private" / "challenges" / SLUG
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
AVISO = (
    "Información general comprobada el " + VERIFIED + " en fuentes oficiales y en la web del proveedor. "
    "Caso inventado (Sara Lledó, Lledó Digital Ltd) con cifras ilustrativas. No es asesoramiento legal ni fiscal: "
    "confírmalo con un asesor fiscal colegiado en España y otro en Chipre."
)

# ── Fuentes ───────────────────────────────────────────────
SOURCES = [
    ("Registrar of Companies · aprobación de nombre", "https://www.companies.gov.cy/en/knowledgebase/form-for-name-approval", "10 € por nombre; +20 € por la vía urgente"),
    ("Registrar of Companies · constitución", "https://www.companies.gov.cy/en/business-entities/2-company/5-lifecycle/1-starting-a-company/15-guidance/incorporating-a-company/applying-to-incorporate-a-company", "HE1 jurada por abogado, HE2, HE3, estatutos en griego; 165 € (+100 € urgente); traducciones +160 €"),
    ("Registrar of Companies · tasa anual", "https://www.companies.gov.cy/en/business-entities/2-company/5-lifecycle/1-running-a-company/5-guidance/other-filings-in-the-companie-s-register/2-payment-of-annual-fee", "Tasa anual de 350 € derogada desde 2024 (Ley 25(I)/2024)"),
    ("Registrar of Companies · declaración anual", "https://companies.gov.cy/en/business-entities/partnership/1-lifecycle/1-running-a-partnership/6-guidance/filing-annual-return-and-financial-statements/1-annual-return-filing-fee", "Tasa de la declaración anual: 20 €"),
    ("EY Global Tax News · Cyprus enacts major tax reform (7-1-2026)", "https://taxnews.ey.com/news/2026-0140-cyprus-enacts-major-tax-reform-legislation", "Sociedades 15 % desde 2026; SDC sobre dividendos 5 %; fin de la distribución presunta; leyes publicadas el 31-12-2025"),
    ("PwC Tax Summaries · Chipre, residencia (rev. 4-8-2026)", "https://taxsummaries.pwc.com/cyprus/individual/residence", "Regla de los 60 días; desde 2026 ya no exige no ser residente en otro Estado"),
    ("Tax Department · Tax For All", "https://taxforall.mof.gov.cy/", "Registro fiscal (TIC), IVA y declaraciones"),
    ("Legarithm · formación en Chipre", "https://legarithm.io/company-formation/cyprus/", "Starter 1.699 € + IVA; contabilidad desde 290 €/mes; IVA 350 €; VIES 149 €; plazos"),
    ("Expanship · precios Chipre", "https://www.expanship.com/cy/incorporation/pricing", "Basic 1.799 USD; Premium 2.999 USD"),
    ("Icon Partners · Chipre", "https://www.icon.partners/cyprus-company-registration", "Start desde 700 € (oferta hasta 31-12-2026)"),
    ("Revolut Business · prueba gratuita", "https://www.revolut.com/es-ES/legal/business-pm-trial-terms/", "Un mes de prueba en Basic, Grow o Scale"),
    ("BOE · Convenio España–Chipre", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-5485", "Desempate de residencia y dividendos"),
    ("BOE · Ley 27/2014 (arts. 8 y 100)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328", "Sede de dirección efectiva y transparencia fiscal internacional"),
    ("BOE · Ley 35/2006 (art. 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764", "Residencia fiscal de personas en España"),
    ("BOE · Orden HFP/115/2023 (consolidada 27-06-2026)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508", "Chipre no figura en la lista de jurisdicciones no cooperativas"),
    ("Ministerio de Justicia · apostilla", "https://sede.mjusticia.gob.es/", "Apostilla electrónica de documentos públicos españoles"),
    ("OCDE · CRS", "https://www.oecd.org/tax/automatic-exchange/", "Intercambio automático de información financiera"),
]

# ── Datos del caso ────────────────────────────────────────
PERFIL = [
    ("Actividad y clientes (países y moneda)", "Diseño de producto y desarrollo web B2B · 60 % UE (EUR) · 40 % Reino Unido (GBP)"),
    ("Facturación prevista del año 1", "220.000 €"),
    ("Beneficio previsto del año 1", "140.000 €"),
    ("Dónde vives hoy y dónde vivirás (fechas)", "Valencia · Limasol desde el 15-01-2027"),
    ("Días previstos por país el año del cambio", "Chipre 95 · España 120 · Portugal 45 · otros 40"),
    ("Quién dirigirá la sociedad y desde dónde firmará", "Sara, administradora única, desde Limasol"),
    ("Vivienda en Chipre", "Piso alquilado en Limasol, contrato de 12 meses a su nombre"),
    ("Domicilio de origen", "España → non-dom en Chipre"),
    ("Presupuesto anual máximo para mantener la Ltd", "8.000 €"),
    ("Fecha objetivo para facturar con la Ltd", "01-03-2027"),
]

COSTS_Y1 = [
    ("Paquete Starter de Legarithm (nombre, tasas 175 €, domicilio y secretaría año 1, TIC)", 1699, "Proveedor", "legarithm.io"),
    ("Alta de IVA", 350, "Proveedor", "legarithm.io"),
    ("Alta en VIES", 149, "Proveedor", "legarithm.io"),
    ("Notaría en España: legitimaciones y poder", 120, "Ilustrativo", "Pide presupuesto"),
    ("Apostilla electrónica (Ministerio de Justicia)", 0, "Oficial", "sede.mjusticia.gob.es"),
    ("Contabilidad, IVA e impuestos: 12 × 290 €", 3480, "Proveedor", "legarithm.io (desde)"),
    ("Auditoría de cuentas", 1800, "Ilustrativo", "Pide presupuesto a dos auditores"),
    ("Revolut Business Basic: 12 × 10 €", 120, "Proveedor", "revolut.com"),
]
COSTS_NEXT = [
    ("Domicilio social y secretaría (renovación)", 900, "Ilustrativo", "Pide el precio por escrito"),
    ("Contabilidad, IVA e impuestos: 12 × 290 €", 3480, "Proveedor", "legarithm.io (desde)"),
    ("Auditoría de cuentas", 1800, "Ilustrativo", "Pide presupuesto"),
    ("Revolut Business Basic: 12 × 10 €", 120, "Proveedor", "revolut.com"),
    ("Declaración anual HE32", 20, "Oficial", "companies.gov.cy"),
    ("Tasa anual del Registro", 0, "Oficial", "Derogada desde 2024 (Ley 25(I)/2024)"),
]

# Tarea, día de inicio, duración normal, duración urgente, responsable
TIMELINE = [
    ("Pedir referencia bancaria en inglés", 1, 7, 7, "Tú · tu banco"),
    ("Legitimar pasaporte y domicilio en notaría", 1, 2, 2, "Tú · notaría"),
    ("Apostilla electrónica", 3, 2, 1, "Ministerio de Justicia"),
    ("Aprobación del nombre", 3, 2, 1, "Proveedor · Registro"),
    ("Firma de estatutos y HE1, HE2, HE3", 5, 2, 2, "Abogado · tú"),
    ("Constitución en el Registro", 7, 7, 3, "Registro"),
    ("Abrir Revolut Business", 19, 7, 7, "Tú"),
    ("Número fiscal (TIC) · ≤ 60 días", 19, 30, 30, "Proveedor · Tax Department"),
    ("Alta de IVA y VIES", 21, 30, 30, "Proveedor · Tax Department"),
    ("Registro de titulares reales · ≤ 90 días", 19, 40, 40, "Proveedor · Registro"),
    ("Banco local (cita y diligencia debida)", 19, 70, 70, "Tú · banco"),
    ("Primera factura con la Ltd", 26, 1, 1, "Tú"),
]

STAYS = [
    ("España", date(2027, 1, 1), date(2027, 1, 15)),
    ("Chipre", date(2027, 1, 15), date(2027, 2, 14)),
    ("España", date(2027, 2, 14), date(2027, 3, 6)),
    ("Portugal", date(2027, 3, 6), date(2027, 3, 26)),
    ("Chipre", date(2027, 3, 26), date(2027, 4, 20)),
    ("España", date(2027, 4, 20), date(2027, 5, 20)),
    ("Otros", date(2027, 5, 20), date(2027, 6, 9)),
    ("Chipre", date(2027, 8, 13), date(2027, 9, 2)),
    ("España", date(2027, 9, 2), date(2027, 10, 28)),
    ("Portugal", date(2027, 10, 28), date(2027, 11, 22)),
    ("Otros", date(2027, 11, 22), date(2027, 12, 12)),
    ("Chipre", date(2027, 12, 12), date(2028, 1, 1)),
]

CRITERIA = [("Impuesto efectivo sobre tu beneficio", 25), ("Coste anual de mantener la sociedad", 20), ("Facilidad de residencia para ti", 20), ("Banca y cobros", 15), ("Rapidez y gestión en remoto", 10), ("Riesgo e imagen ante clientes", 10)]
OPTIONS = ["Chipre Ltd", "Malta Ltd", "Irlanda Ltd", "Estonia OÜ", "SL en España"]
SCORES = [
    [4, 4, 3, 3, 2],
    [4, 2, 3, 4, 4],
    [4, 3, 2, 2, 3],
    [3, 2, 4, 4, 5],
    [4, 3, 4, 5, 3],
    [4, 3, 5, 4, 5],
]

# ── Estilos ───────────────────────────────────────────────
ACC = "C2611F"
F_H = Font(bold=True, color="FFFFFF")
FILL_H = PatternFill("solid", fgColor=ACC)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_TOT = PatternFill("solid", fgColor="E8F5EA")
B = Font(bold=True)
WRAP = Alignment(wrap_text=True, vertical="top")
EUR = '#,##0.00 "€"'


def header(ws, row, labels):
    for i, lab in enumerate(labels, 1):
        c = ws.cell(row=row, column=i, value=lab)
        c.font = F_H
        c.fill = FILL_H
        c.alignment = Alignment(vertical="center", wrap_text=True)


def widths(ws, ws_w):
    for col, w in ws_w.items():
        ws.column_dimensions[col].width = w


def title(ws, text):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=14, color=ACC)
    ws["A2"] = AVISO
    ws["A2"].alignment = WRAP
    ws.row_dimensions[2].height = 42


def build_xlsx() -> Path:
    wb = Workbook()

    # Perfil
    ws = wb.active
    ws.title = "Perfil"
    title(ws, "Perfil · rellena la columna B (celdas amarillas)")
    header(ws, 3, ["Pregunta", "Respuesta (caso inventado)"])
    for i, (q, a) in enumerate(PERFIL, 4):
        ws.cell(row=i, column=1, value=q)
        c = ws.cell(row=i, column=2, value=a)
        c.fill = FILL_IN
    ws.cell(row=16, column=1, value="Si en «Quién dirigirá la sociedad» pones «desde España», lee el apartado 1 de la guía: la Ltd sería probablemente residente en España (art. 8 LIS).").font = Font(italic=True, color="B3261E")
    widths(ws, {"A": 52, "B": 80})

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Costes de la sociedad · EUR sin IVA (IVA chipriota 19 %: confírmalo en la factura)")
    header(ws, 3, ["Partida · año 1", "Tipo", "Importe (€)", "Fuente / nota"])
    r = 4
    for n, v, tp, src in COSTS_Y1:
        ws.cell(row=r, column=1, value=n)
        ws.cell(row=r, column=2, value=tp)
        c = ws.cell(row=r, column=3, value=v)
        c.number_format = EUR
        c.fill = FILL_IN
        ws.cell(row=r, column=4, value=src)
        r += 1
    y1_end = r - 1
    ws.cell(row=r, column=1, value="Total año 1").font = B
    c = ws.cell(row=r, column=3, value=f"=SUM(C4:C{y1_end})")
    c.number_format = EUR
    c.font = B
    c.fill = FILL_TOT
    y1_tot = r
    r += 2
    header(ws, r, ["Partida · años siguientes", "Tipo", "Importe (€/año)", "Fuente / nota"])
    r += 1
    n_start = r
    for n, v, tp, src in COSTS_NEXT:
        ws.cell(row=r, column=1, value=n)
        ws.cell(row=r, column=2, value=tp)
        c = ws.cell(row=r, column=3, value=v)
        c.number_format = EUR
        c.fill = FILL_IN
        ws.cell(row=r, column=4, value=src)
        r += 1
    ws.cell(row=r, column=1, value="Total cada año siguiente").font = B
    c = ws.cell(row=r, column=3, value=f"=SUM(C{n_start}:C{r - 1})")
    c.number_format = EUR
    c.font = B
    c.fill = FILL_TOT
    nx_tot = r
    r += 2
    ws.cell(row=r, column=1, value="Coste a 3 años (año 1 + 2 siguientes)").font = B
    c = ws.cell(row=r, column=3, value=f"=C{y1_tot}+2*C{nx_tot}")
    c.number_format = EUR
    c.font = B
    r += 1
    ws.cell(row=r, column=1, value="Coste año 1 con IVA (si todo llevara 19 %)")
    c = ws.cell(row=r, column=3, value=f"=C{y1_tot}*1.19")
    c.number_format = EUR
    r += 2
    ws.cell(row=r, column=1, value="Aparte (personal): alquiler de la vivienda en Chipre, seguro médico, asesor en España para la salida. No los mezcles con la sociedad.").font = Font(italic=True)
    widths(ws, {"A": 72, "B": 14, "C": 18, "D": 46})

    # Impuestos
    ws = wb.create_sheet("Impuestos")
    title(ws, "Del beneficio a tu bolsillo · régimen 2026 y referencia 2025")
    ws["A3"], ws["B3"] = "Beneficio antes de impuestos (€)", 140000
    ws["A4"], ws["B4"] = "Estatus de la persona socia", "Non-dom"
    ws["A5"], ws["B5"], ws["C5"] = "Impuesto de sociedades", 0.15, 0.125
    ws["A6"], ws["B6"], ws["C6"] = "Impuesto de sociedades (€)", "=B3*B5", "=B3*C5"
    ws["A7"], ws["B7"], ws["C7"] = "Dividendo repartible (€)", "=B3-B6", "=B3-C6"
    ws["A8"], ws["B8"], ws["C8"] = "GeSY sobre dividendos", 0.0265, 0.0265
    ws["A9"], ws["B9"], ws["C9"] = "GeSY (€) · tiene tope de base: confírmalo", "=B7*B8", "=C7*C8"
    ws["A10"], ws["B10"], ws["C10"] = "SDC sobre dividendos (domiciliado)", 0.05, 0.17
    ws["A11"], ws["B11"], ws["C11"] = "SDC (€)", '=IF(B4="Domiciliada",B7*B10,0)', '=IF(B4="Domiciliada",C7*C10,0)'
    ws["A12"], ws["B12"], ws["C12"] = "Neto en tu bolsillo (€)", "=B7-B9-B11", "=C7-C9-C11"
    ws["A13"], ws["B13"], ws["C13"] = "Tipo efectivo total", "=1-B12/B3", "=1-C12/B3"
    ws["A14"], ws["B14"] = "Coste anual de la sociedad (de Costes)", f"=Costes!C{nx_tot}"
    ws["A15"], ws["B15"] = "Neto menos coste de la sociedad (€)", "=B12-B14"
    ws["B2"] = "2026 (vigente)"
    ws["C2"] = "2025 (referencia)"
    ws["B2"].font = ws["C2"].font = B
    for ref in ("B3", "B4", "B5", "B8", "B10"):
        ws[ref].fill = FILL_IN
    for ref in ("B5", "C5", "B8", "C8", "B10", "C10", "B13", "C13"):
        ws[ref].number_format = "0.00%"
    for ref in ("B3", "B6", "C6", "B7", "C7", "B9", "C9", "B11", "C11", "B12", "C12", "B14", "B15"):
        ws[ref].number_format = EUR
    ws["A12"].font = ws["B12"].font = B
    ws["B12"].fill = FILL_TOT
    dv = DataValidation(type="list", formula1='"Non-dom,Domiciliada"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add("B4")
    ws["A17"] = "Fuentes: sociedades 15 % y SDC 5 % desde 2026 (leyes publicadas el 31-12-2025; resumen EY 7-1-2026). Non-dom: exento de SDC. No incluye tu salario, IRPF chipriota ni cotizaciones: pregúntalo a tu asesor."
    ws["A17"].alignment = WRAP
    ws.row_dimensions[17].height = 48
    widths(ws, {"A": 48, "B": 20, "C": 20})

    # Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día · cambia B3 y B4")
    ws["A3"], ws["B3"] = "Fecha de inicio", date(2027, 1, 4)
    ws["B3"].number_format = "DD/MM/YYYY"
    ws["A4"], ws["B4"] = "Vía (Normal / Urgente)", "Normal"
    ws["A5"], ws["B5"] = "Coste extra por vía urgente (€)", '=IF(B4="Urgente",20*3+100,0)'
    ws["B5"].number_format = EUR
    for ref in ("B3", "B4"):
        ws[ref].fill = FILL_IN
    dv2 = DataValidation(type="list", formula1='"Normal,Urgente"', allow_blank=False)
    ws.add_data_validation(dv2)
    dv2.add("B4")
    header(ws, 7, ["Tarea", "Día de inicio", "Días (normal)", "Días (urgente)", "Empieza", "Termina", "Hecho", "Responsable"])
    for i, (k, d0, dn, du, who) in enumerate(TIMELINE, 8):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=d0)
        ws.cell(row=i, column=3, value=dn)
        ws.cell(row=i, column=4, value=du)
        c = ws.cell(row=i, column=5, value=f"=$B$3+B{i}-1")
        c.number_format = "DD/MM/YYYY"
        c = ws.cell(row=i, column=6, value=f'=E{i}+IF($B$4="Urgente",D{i},C{i})')
        c.number_format = "DD/MM/YYYY"
        c = ws.cell(row=i, column=7, value="No")
        c.fill = FILL_IN
        ws.cell(row=i, column=8, value=who)
    last = 7 + len(TIMELINE)
    dv3 = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ws.add_data_validation(dv3)
    dv3.add(f"G8:G{last}")
    ws.conditional_formatting.add(f"G8:G{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=PatternFill("solid", fgColor="BFE5C6")))
    ws.cell(row=last + 2, column=1, value="Hecho").font = B
    ws.cell(row=last + 2, column=2, value=f'=COUNTIF(G8:G{last},"Sí")&" de "&ROWS(G8:G{last})')
    ws.cell(row=last + 3, column=1, value="Plazos: registro 8–12 días laborables, TIC ≤ 60 días, titulares reales ≤ 90 días, banco local 4–12 semanas (Legarithm). Vía urgente del Registro: +20 € por nombre y +100 € en la constitución (companies.gov.cy).").alignment = WRAP
    widths(ws, {"A": 46, "B": 13, "C": 13, "D": 14, "E": 13, "F": 13, "G": 9, "H": 30})

    # Dias60
    ws = wb.create_sheet("Dias60")
    title(ws, "Contador de la regla de los 60 días · año 2027 del caso")
    header(ws, 3, ["País", "Entrada", "Salida", "Días"])
    for i, (cc, a, b) in enumerate(STAYS, 4):
        ws.cell(row=i, column=1, value=cc).fill = FILL_IN
        c = ws.cell(row=i, column=2, value=a)
        c.number_format = "DD/MM/YYYY"
        c.fill = FILL_IN
        c = ws.cell(row=i, column=3, value=b)
        c.number_format = "DD/MM/YYYY"
        c.fill = FILL_IN
        ws.cell(row=i, column=4, value=f'=IF(OR(B{i}="",C{i}=""),0,MIN(C{i},DATE(2027,12,31)+1)-MAX(B{i},DATE(2027,1,1)))')
    last = 60
    ws["F3"], ws["G3"], ws["H3"] = "Comprobación", "Días", "Resultado"
    for ref in ("F3", "G3", "H3"):
        ws[ref].font = F_H
        ws[ref].fill = FILL_H
    ws["F4"], ws["G4"] = "Días en Chipre (≥ 60)", f'=SUMIF(A4:A{last},"Chipre",D4:D{last})'
    ws["H4"] = '=IF(G4>=60,"OK","Faltan "&(60-G4))'
    ws["F5"], ws["G5"] = "Máximo en otro Estado (≤ 183)", "=MAX(G8:G11)"
    ws["H5"] = '=IF(G5<=183,"OK","Revisa: supera 183")'
    ws["F7"] = "Días por país"
    ws["F7"].font = B
    for i, cc in enumerate(["España", "Portugal", "Otros", "Reino Unido"], 8):
        ws.cell(row=i, column=6, value=cc)
        ws.cell(row=i, column=7, value=f'=SUMIF(A4:A{last},"{cc}",D4:D{last})')
    ws.conditional_formatting.add("H4:H5", CellIsRule(operator="equal", formula=['"OK"'], fill=PatternFill("solid", fgColor="BFE5C6")))
    ws["F13"] = "Criterio de conteo: el día de llegada cuenta en el destino y el de salida no (fórmula Salida − Entrada). Confirma el criterio con tu asesor y la guía de residencia del Tax Department."
    ws["F13"].alignment = WRAP
    ws.row_dimensions[13].height = 60
    ws["F15"] = "Las otras dos condiciones: negocio, empleo o cargo en una sociedad residente en Chipre todo el año, y vivienda permanente (propia o alquilada). Desde 2026 ya no se exige «no ser residente en otro Estado»."
    ws["F15"].alignment = WRAP
    ws.row_dimensions[15].height = 60
    widths(ws, {"A": 16, "B": 13, "C": 13, "D": 8, "E": 3, "F": 40, "G": 10, "H": 22})

    # Comparativa
    ws = wb.create_sheet("Comparativa")
    title(ws, "Comparativa ponderada · notas 1–5 del caso (subjetivas: pon las tuyas)")
    header(ws, 3, ["Criterio", "Peso", *OPTIONS])
    for i, ((k, w), row) in enumerate(zip(CRITERIA, SCORES), 4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=2, value=w)
        c.fill = FILL_IN
        for j, v in enumerate(row, 3):
            c = ws.cell(row=i, column=j, value=v)
            c.fill = FILL_IN
    end = 3 + len(CRITERIA)
    ws.cell(row=end + 1, column=1, value="Suma de pesos (debe dar 100)").font = B
    ws.cell(row=end + 1, column=2, value=f"=SUM(B4:B{end})")
    ws.cell(row=end + 2, column=1, value="Nota ponderada").font = B
    ws.cell(row=end + 3, column=1, value="Puesto").font = B
    cols = "CDEFG"
    for col in cols:
        ws[f"{col}{end + 2}"] = f"=SUMPRODUCT($B$4:$B${end},{col}4:{col}{end})/100"
        ws[f"{col}{end + 2}"].number_format = "0.00"
        ws[f"{col}{end + 3}"] = f"=RANK({col}{end + 2},$C${end + 2}:$G${end + 2})"
    ws.cell(row=end + 5, column=1, value="Ganador").font = B
    ws.cell(row=end + 5, column=2, value=f"=INDEX($C$3:$G$3,MATCH(MAX(C{end + 2}:G{end + 2}),C{end + 2}:G{end + 2},0))")
    ws.cell(row=end + 7, column=1, value="La SL española gana si sigues viviendo en España: ninguna sociedad extranjera cambia dónde tributas tú. Notas ilustrativas del caso de Sara, que se muda de verdad.").alignment = WRAP
    widths(ws, {"A": 40, "B": 8, "C": 13, "D": 13, "E": 13, "F": 13, "G": 13})

    # Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y del proveedor · comprobadas el " + VERIFIED)
    header(ws, 3, ["Fuente", "URL", "Dato", "Comprobado"])
    for i, (n, u, dato) in enumerate(SOURCES, 4):
        ws.cell(row=i, column=1, value=n)
        c = ws.cell(row=i, column=2, value=u)
        c.hyperlink = u
        c.font = Font(color="1A73E8", underline="single")
        ws.cell(row=i, column=3, value=dato).alignment = WRAP
        ws.cell(row=i, column=4, value="2026-12-04")
    widths(ws, {"A": 46, "B": 60, "C": 60, "D": 12})

    p = OUT / "hoja-costes-plazos-chipre.xlsx"
    wb.save(p)
    return p


# ── Guía senior (docx) ────────────────────────────────────
GUIDE = [
    ("0. Aviso", [AVISO]),
    ("1. Antes de nada: ¿te vas de verdad?", [
        "Una Ltd chipriota no cambia dónde tributas tú. Si sigues viviendo en España (más de 183 días, o tu centro de intereses económicos o tu familia aquí: art. 9 Ley 35/2006), tributas en España por tu renta mundial.",
        "Si diriges la Ltd desde España, puede ser residente fiscal en España por su sede de dirección efectiva (art. 8 Ley 27/2014). Si no tiene medios propios, puede aplicarse la transparencia fiscal internacional (art. 100 Ley 27/2014).",
        "Chipre no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, consolidada a 27-06-2026) y participa en el intercambio automático de información (CRS de la OCDE): tu cuenta chipriota se comunica a la Agencia Tributaria si eres residente en España.",
        "Conclusión: sólo tiene sentido si te mudas de verdad, diriges desde Chipre y la sociedad tiene sustancia. Consulta a un asesor fiscal colegiado en España y otro en Chipre.",
    ]),
    ("2. Lo que cambió el 1-1-2026", [
        "Impuesto de sociedades: del 12,5 % al 15 %.",
        "SDC (contribución especial de defensa) sobre dividendos para residentes domiciliados: del 17 % al 5 %.",
        "Se suprime la distribución presunta de dividendos para beneficios generados desde 2026; aparece un régimen de dividendos encubiertos (retención del 10 % para residentes domiciliados).",
        "Pérdidas compensables durante 7 años (antes 5). Se suprime el impuesto de actos jurídicos documentados (stamp duty).",
        "Regla de los 60 días: ya no se exige «no ser residente fiscal en otro Estado».",
        "Fuente: leyes publicadas en la Gaceta Oficial el 31-12-2025 (resumen EY Global Tax News, 7-1-2026); PwC Tax Summaries (rev. 4-8-2026). La tasa anual de 350 € del Registro está derogada desde 2024 (Ley 25(I)/2024, companies.gov.cy).",
    ]),
    ("3. Requisitos de la Ltd", [
        "Al menos una persona socia y una administradora (pueden ser la misma). Secretaría obligatoria (persona o sociedad). Domicilio social en Chipre.",
        "Estatutos (memorandum and articles) en griego, o en inglés con archivo de traducciones (+160 €).",
        "La HE1 (declaración de cumplimiento) la firma y jura ante el tribunal el abogado que presenta la constitución.",
        "Capital: no hay mínimo legal general para una Ltd privada; el caso usa 1.000 acciones de 1 € (confírmalo con el abogado).",
    ]),
    ("4. Pasos y plazos", [
        "1. Diligencia debida del proveedor: pasaporte y prueba de domicilio legitimados y apostillados, referencia bancaria, CV y origen de fondos.",
        "2. Aprobación del nombre: 10 € por nombre (+20 € urgente).",
        "3. Constitución: HE1, HE2 (domicilio), HE3 (administración y secretaría) y estatutos; 165 € (+100 € urgente). Con Legarithm, 8–12 días laborables desde que reciben los documentos.",
        "4. Número fiscal (TIC) en los 60 días siguientes, titulares reales en 90, IVA y VIES si facturas B2B en la UE.",
        "5. Cuenta de pago en días (Revolut, Wise); banco local en 4–12 semanas.",
    ]),
    ("5. Regla de los 60 días (todas a la vez, en el mismo año natural)", [
        "a) No pasar más de 183 días en total en ningún otro Estado.",
        "b) Estar al menos 60 días en Chipre.",
        "c) Ejercer un negocio, tener empleo o ser administrador/a de una sociedad residente en Chipre en algún momento del año, sin que termine antes de fin de año.",
        "d) Tener vivienda permanente en Chipre, en propiedad o alquilada.",
        "Ojo: cumplirla te hace residente en Chipre, pero España puede seguir considerándote residente (art. 9 LIRPF). Si los dos países te consideran residente, desempata el convenio España–Chipre (BOE-A-2014-5485): vivienda permanente, centro de intereses vitales, estancia habitual, nacionalidad.",
    ]),
    ("6. Non-dom, GeSY y dividendos", [
        "Non-dom: persona cuyo domicilio de origen no está en Chipre. Exenta del SDC sobre dividendos e intereses durante un número limitado de años; después existe un régimen opcional de pago fijo. Confirma tus años con tu asesor.",
        "GeSY (sistema nacional de salud): 2,65 % sobre dividendos también para non-doms, con tope de base anual (confírmalo en gesy.org.cy).",
        "Tras la reforma, la ventaja del non-dom sobre dividendos es de 5 puntos (antes 17).",
        "Caso: 140.000 € de beneficio → 21.000 € de impuesto → 119.000 € de dividendo → 3.153,50 € de GeSY → 115.846,50 € netos (non-dom).",
    ]),
    ("7. IP box", [
        "Exime el 80 % del beneficio cualificado de activos de propiedad intelectual cualificados (patentes, software protegido por derechos de autor) con enfoque nexo de la OCDE: el beneficio cualificado depende de tu gasto de desarrollo propio.",
        "Con el 15 %, el tipo efectivo sobre ese beneficio ronda el 3 %. Marcas y servicios a medida no cuentan. Confirma el régimen vigente con el Tax Department.",
    ]),
    ("8. Sustancia", [
        "Actas firmadas en Chipre, administración residente, cuenta gestionada desde Chipre, despacho o coworking con contrato, contabilidad y auditoría locales, carpeta de pruebas (contratos, facturas, alquiler, tarjetas de embarque).",
    ]),
    ("9. Banca", [
        "Dos cuentas: una de pago (Revolut Business, Wise Business) para facturar en días y un banco local (por ejemplo, Bank of Cyprus) para la sustancia.",
        "Dosier: certificado de constitución, estatutos, registro de titulares reales, contratos con clientes, facturación prevista, contrato de alquiler, CV. Responde igual en todos los formularios.",
    ]),
    ("10. Obligaciones anuales", [
        "Impuesto provisional en dos plazos (31 de julio y 31 de diciembre). IVA trimestral. Declaración anual HE32 (20 €; la primera a los 18 meses de constituir). Cuentas auditadas cada año (hay comentarios sobre una revisión limitada para sociedades muy pequeñas desde 2026: confírmalo con tu auditor). Declaración del impuesto: la reforma cambió el plazo; confírmalo.",
    ]),
    ("11. Costes", [
        "Año 1 (sin IVA): 7.718 € · años siguientes: 6.320 €/año (hoja Costes). Partidas ilustrativas marcadas: sustitúyelas por presupuestos escritos.",
    ]),
    ("12. Pros y contras", [
        "Pros: país de la UE con IBAN en euros, idioma de negocios inglés, régimen non-dom, IP box, regla de los 60 días para quien viaja mucho, sin tasa anual del Registro desde 2024.",
        "Contras: el 15 % ya no es el 12,5 % de los folletos; auditoría anual; banca local lenta; sustancia exigente; doble cumplimiento el año de la mudanza; GeSY sobre dividendos.",
    ]),
    ("13. Cuándo NO conviene", [
        "Si sigues viviendo en España o diriges desde aquí. Si tu beneficio es pequeño (los costes fijos pesan más que el ahorro). Si no puedes probar vivienda y días. Si tu cliente principal exige facturar desde España.",
    ]),
    ("14. Preguntas para el proveedor", [
        "¿Qué incluye exactamente el precio y qué cuesta la renovación de domicilio y secretaría?",
        "¿Quién firma la HE1 y en cuántos días presentáis desde que recibís los documentos?",
        "¿Tramitáis TIC, IVA, VIES y titulares reales? ¿Con qué coste?",
        "¿Qué auditor recomendáis y cuál es su presupuesto anual?",
        "¿Qué bancos locales abren hoy para una sociedad de servicios digitales con una única socia non-dom?",
    ]),
    ("15. Preguntas para tus asesores (España y Chipre)", [
        "¿Cuándo dejo de ser residente fiscal en España y qué presento?",
        "¿Cómo pruebo cada condición de la regla de los 60 días?",
        "Si los dos países me consideran residente, ¿cómo desempata el convenio?",
        "¿Qué documento para que la Ltd tenga su sede de dirección en Chipre y no se aplique la TFI?",
        "¿Cuánto pago al repartir dividendos (GeSY, SDC) y cuándo me conviene repartir?",
        "¿Cómo facturo el IVA a clientes de la UE y del Reino Unido?",
        "¿Presupuesto anual cerrado por escrito?",
    ]),
]


def build_docx() -> Path:
    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(11)
    h = d.add_heading("Guía senior · Ltd en Chipre, non-dom y regla de los 60 días", 0)
    h.runs[0].font.color.rgb = RGBColor(0xC2, 0x61, 0x1F)
    d.add_paragraph("ActiveXRemote · 45 MIN CHALLENGE · línea Global · comprobado el " + VERIFIED)
    for head, paras in GUIDE:
        d.add_heading(head, 1)
        for ptxt in paras:
            d.add_paragraph(ptxt, style="List Bullet" if not ptxt.startswith(("1.", "2.", "3.", "4.", "5.")) and head != "0. Aviso" else None)
    d.add_heading("Fuentes", 1)
    for n, u, dato in SOURCES:
        d.add_paragraph(f"{n} — {dato} — {u}", style="List Bullet")
    p = OUT / "guia-senior-chipre-ltd.docx"
    d.save(p)
    return p


# ── Documentos modelo (zip) ───────────────────────────────
MODEL_HEAD = "> MODELO GENÉRICO Y EDITABLE. No es un documento oficial. Debe revisarlo un abogado o asesor colegiado en Chipre antes de usarlo. Caso inventado.\n\n"
MODELS = {
    "01-checklist-apostillas-traducciones.md": """# Checklist de documentación: apostillas, traducciones y copias legitimadas

| Documento | Dónde se consigue | Legitimar | Apostilla | Traducción | Hecho |
|---|---|---|---|---|---|
| Pasaporte (copia) | Notaría en España | Sí | Sí (Ministerio de Justicia, electrónica) | No (inglés) | [ ] |
| Prueba de domicilio < 3 meses | Factura o certificado de empadronamiento | Sí | Sí | Si está en español: pregunta al proveedor | [ ] |
| Referencia bancaria en inglés | Tu banco | Firma del banco | Según el proveedor | No | [ ] |
| CV de una página | Tú | No | No | No | [ ] |
| Origen de fondos (capital) | Extracto bancario | Según el proveedor | Según el proveedor | Según el proveedor | [ ] |
| Poder (si no viajas a firmar) | Notaría | — | Sí | Bilingüe o traducido | [ ] |

Orden que ahorra semanas: 1) pide la referencia bancaria, 2) notaría, 3) apostilla electrónica, 4) envía todo junto.
""",
    "02-solicitud-nombre.md": """# Solicitud de nombre (borrador para el proveedor)

- Nombre 1: [LLEDÓ DIGITAL LTD]
- Nombre 2: [ ]
- Nombre 3: [ ]
- Actividad principal (una línea, la misma que en el banco): [Digital product design and web development services]
- Vía: [Normal 10 € por nombre / Urgente +20 € por nombre]
- Evitar: bank, insurance, trust, fund, palabras reguladas o nombres casi idénticos a otros registrados.
""",
    "03-acta-nombramiento.md": """# Acta de la junta de la administración (modelo bilingüe resumido)

MINUTES OF A MEETING OF THE BOARD OF DIRECTORS OF [COMPANY] LTD (HE [número])
Held at [dirección en Chipre] on [fecha] at [hora]

Present: [nombre], sole director.

1. Appointment of secretary: [nombre del proveedor] is appointed as company secretary.
2. Registered office: the registered office is confirmed at [dirección].
3. Bank accounts: the director is authorised to open accounts with [banco] and [entidad de pago] and to sign alone.
4. Accounting and audit: [contable] is engaged for bookkeeping; [auditor] is proposed as auditor.

Lugar de la firma: Chipre. Firma: ____________
""",
    "04-contrato-domiciliacion.md": """# Contrato de domiciliación y secretaría (modelo)

Entre [proveedor], con domicilio en [ ], y [COMPANY] LTD (HE [ ]).
1. Servicio: domicilio social en [dirección], recepción y escaneo de correo, secretaría de la sociedad.
2. Precio: [importe] € + IVA al año. Renovación: [importe] € + IVA. Revisión de precios: [condiciones].
3. Duración: 12 meses, renovable. Preaviso: [30] días.
4. Obligaciones de la sociedad: mantener datos de titulares reales y administración al día; facilitar diligencia debida.
5. Protección de datos y confidencialidad: [cláusula].
6. Ley aplicable: Chipre.
""",
    "05-carta-banco.md": """# Carta de presentación al banco (modelo)

To: [Bank], Business Banking
Subject: Account opening request — [COMPANY] LTD (HE [ ])

[COMPANY] LTD provides digital product design and web development services to business clients in the EU and the UK.
- Expected annual turnover: [220,000] EUR. Main clients: [países, sector]. Payments: SEPA and GBP transfers.
- Director and 100 % beneficial owner: [nombre], tax resident in Cyprus from [fecha], living at [dirección en Chipre].
- Substance: registered office at [ ], workspace at [coworking], bookkeeping by [ ], audit by [ ].
Enclosed: certificate of incorporation, M&A, registers, UBO, client contracts, rental agreement, CV, bank reference.
""",
    "06-poder-notarial.md": """# Poder especial (guion para la notaría)

Otorgante: [nombre, DNI/pasaporte]. Apoderado: [abogado/proveedor en Chipre].
Facultades: solicitar nombre, firmar estatutos y formularios HE2 y HE3 en nombre de la persona socia fundadora, presentar ante el Registrar of Companies, solicitar TIC e IVA.
Forma: bilingüe español–inglés; apostilla de La Haya. Vigencia: [6] meses.
Pregunta al proveedor si lo necesita: muchos firman por firma electrónica o con tu firma legitimada.
""",
    "07-pacto-socios-basico.md": """# Pacto de socios básico (sólo si entra otra persona socia)

1. Capital y participaciones: [ ] % / [ ] %.
2. Administración y decisiones reservadas (unanimidad): presupuesto anual, deuda > [ ] €, nuevas socias, reparto de dividendos.
3. Transmisión: derecho de adquisición preferente; arrastre (drag-along) y acompañamiento (tag-along).
4. Permanencia y no competencia: [ ] meses.
5. Salida: valoración por [método]; good leaver / bad leaver.
6. Resolución de conflictos: mediación y después [tribunales/arbitraje] de [ ].
""",
}


def build_zip() -> Path:
    p = OUT / "documentos-modelo-chipre.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.md", "# Documentos modelo · Ltd en Chipre\n\n" + MODEL_HEAD + "Cada archivo es un borrador para trabajar con tu proveedor y tu abogado.\n")
        for name, body in MODELS.items():
            z.writestr(name, MODEL_HEAD + body)
    return p


# ── Calendario ────────────────────────────────────────────
INC = date(2027, 1, 18)  # fecha de constitución del caso
EVENTS = [
    (INC + timedelta(days=60), "Límite para el número fiscal (TIC) de la Ltd", "Tax Department", "Incluido en el paquete", "Plazo publicado por Legarithm: 60 días desde la constitución"),
    (INC + timedelta(days=90), "Registro de titulares reales", "Registrar of Companies", "Incluido en el paquete", "Plazo publicado por Legarithm: 90 días"),
    (date(2027, 5, 10), "Declaración de IVA · 1.er trimestre (confirma la fecha)", "Tax Department", "Contabilidad", "Confírmala con tu contable"),
    (date(2027, 7, 31), "Impuesto provisional · 1.er plazo", "Tax Department", "Según beneficio estimado", "Confírmalo con tu asesor"),
    (date(2027, 8, 10), "Declaración de IVA · 2.º trimestre (confirma la fecha)", "Tax Department", "Contabilidad", "Confírmala con tu contable"),
    (date(2027, 9, 30), "Revisar el contador de días (pestaña Dias60)", "Tú", "0 €", "Regla de los 60 días"),
    (date(2027, 11, 10), "Declaración de IVA · 3.er trimestre (confirma la fecha)", "Tax Department", "Contabilidad", "Confírmala con tu contable"),
    (date(2027, 12, 31), "Impuesto provisional · 2.º plazo", "Tax Department", "Según beneficio estimado", "Confírmalo con tu asesor"),
    (date(2027, 12, 31), "Fin del año: ≥ 60 días en Chipre, ≤ 183 en otro Estado, cargo y vivienda vigentes", "Tú", "0 €", "Regla de los 60 días"),
    (date(2028, 3, 31), "Cuentas de 2027 cerradas y enviadas al auditor", "Contable · auditor", "Auditoría", "Plan interno"),
    (INC + timedelta(days=548), "Primera declaración anual HE32 (18 meses desde la constitución)", "Registrar of Companies", "20 €", "companies.gov.cy · Legarithm"),
    (date(2028, 6, 30), "Revisión del presupuesto anual y renovación de domicilio y secretaría", "Proveedor", "Renovación", "Pide precio por escrito"),
]


def build_calendar() -> tuple[Path, Path]:
    ics = OUT / "calendario-obligaciones-chipre.ics"
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE chipre-ltd//ES", "CALSCALE:GREGORIAN"]
    for i, (d, k, org, cost, src) in enumerate(sorted(EVENTS, key=lambda e: e[0])):
        lines += [
            "BEGIN:VEVENT",
            f"UID:{SLUG}-{i}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d.strftime('%Y%m%d')}",
            f"DTEND;VALUE=DATE:{(d + timedelta(days=1)).strftime('%Y%m%d')}",
            f"SUMMARY:{k}",
            f"DESCRIPTION:{org} · {cost} · {src} · Caso inventado: ajusta las fechas a tu constitución. No es asesoramiento.",
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{k}",
            "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    ics.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    cs = OUT / "calendario-obligaciones-chipre.csv"
    with cs.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Obligación", "Organismo", "Coste", "Fuente / nota"])
        for d, k, org, cost, src in sorted(EVENTS, key=lambda e: e[0]):
            w.writerow([d.isoformat(), k, org, cost, src])
    return ics, cs


# ── Prompts ───────────────────────────────────────────────
PROMPTS = """# Prompts · Ltd en Chipre

> Ayudan a revisar documentos y preparar preguntas. No sustituyen a un abogado ni a un asesor fiscal colegiado.
> Caso inventado: Sara Lledó, Lledó Digital Ltd. Comprobado el {v}.

## 1. Revisar estatutos, actas o contratos

```
Actúa como revisor de documentos societarios. No das asesoramiento legal: señalas dudas para un abogado chipriota.
Te paso [estatutos / acta / contrato de domiciliación] de una Ltd chipriota (Companies Law, Cap. 113).
1. Resume en 10 líneas qué dice: capital, clases de acciones, administradores, quórum, firma, transmisión de acciones.
2. Marca todo lo que no encaje con este perfil: socia única no domiciliada, administradora única que vive en Limasol, actividad de servicios digitales.
3. Lista cláusulas que suelen negociarse (suscripción preferente, arrastre y acompañamiento, mayorías reforzadas).
4. Termina con 8 preguntas para el abogado que firma la HE1.
Cita el artículo o la cláusula de cada observación.
```

## 2. Contar días desde tus vuelos

```
Te paso mis vuelos y estancias de [año] (fecha de entrada, fecha de salida, país).
Cuenta los días por país con el criterio que te indique mi asesor (por defecto: el día de llegada cuenta en el país
de destino y el de salida no; confírmalo con la guía de residencia del Tax Department antes de fiarte).
Devuélveme: días por país, si algún país supera 183 días, si llego a 60 en Chipre y qué fechas me quedan de margen.
Tabla: País | Días | ¿>183? | Comentario.
```

## 3. Veinte preguntas para dos asesores

```
Prepara 20 preguntas para dos asesores fiscales colegiados: uno en España y otro en Chipre.
Perfil: [pega tu perfil]. Sociedad: Ltd chipriota, beneficio previsto [x] €. Cambio de residencia previsto el [fecha].
Agrupa en: 1) cuándo dejo de ser residente en España (183 días, centro de intereses económicos, núcleo familiar) y qué presento;
2) regla de los 60 días: cómo pruebo cada condición; 3) convenio España–Chipre: desempate y dividendos;
4) sede de dirección efectiva de la Ltd (art. 8 LIS) y transparencia fiscal internacional (art. 100 LIS);
5) non-dom, GeSY y SDC al repartir; 6) IVA de servicios B2B; 7) sustancia y auditoría; 8) coste anual cerrado por escrito.
Ordénalas por riesgo. No respondas tú: sólo las preguntas.
```

## 4. Comparar presupuestos de proveedores

```
Te pego tres presupuestos para constituir y mantener una Ltd en Chipre.
Haz una tabla: alta, qué incluye (tasas, domicilio, secretaría, TIC, IVA, VIES, titulares reales), renovación anual,
contabilidad, auditoría, banco y plazos. Marca con (falta) lo que un presupuesto no diga y redacta un correo
pidiendo esos datos por escrito. Comprueba que nadie cobra la tasa anual de 350 €, derogada desde 2024.
```

## 5. Abogado del diablo

```
Mi plan: mudarme a Chipre el [fecha] y facturar con una Ltd. Haz de abogado del diablo:
los 7 motivos más probables por los que Hacienda española podría seguir considerándome residente o considerar
residente a la Ltd, y qué prueba documental me falta para cada uno. Sin inventar normas: cita el artículo.
```
""".format(v=VERIFIED)


def build_md() -> Path:
    p = OUT / "prompts-chipre-ltd.md"
    p.write_text(PROMPTS, encoding="utf-8")
    return p


if __name__ == "__main__":
    for path in (build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_md()):
        print("✓", path.relative_to(ROOT), f"{path.stat().st_size:,} B")
