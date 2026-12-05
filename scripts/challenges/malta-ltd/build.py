#!/usr/bin/env python3
"""
Challenge 69 · Malta: Ltd y el sistema de devoluciones que baja el tipo efectivo cerca del 5 %

Genera en private/challenges/malta-ltd/:

  hoja-costes-devoluciones-malta.xlsx  Perfil, Devolución, Costes, Cronograma, Comparativa, Quién, Fuentes
  guia-senior-malta-ltd.docx           Guía senior: requisitos, devoluciones, holding, 15 % final, banca, obligaciones
  documentos-modelo-malta.zip          Modelos editables (md) y checklist de apostillas y traducciones
  calendario-obligaciones-malta.ics    Calendario de obligaciones para Google Calendar / Outlook
  calendario-obligaciones-malta.csv    Las mismas fechas, con organismo, coste y fuente
  prompts-malta-ltd.md                 Prompts para revisar documentos, calcular escenarios y preparar asesores

Ejecuta:  python3 scripts/challenges/malta-ltd/build.py

El caso (Andrés Quiroga, Quiroga Growth Ltd y Quiroga Holdings Ltd) es INVENTADO.
Cifras comprobadas el 4-5 dic. 2026 en las fuentes citadas; cambian. No es
asesoramiento legal ni fiscal: confírmalo con un asesor fiscal colegiado en
España y otro en Malta.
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
SLUG = "malta-ltd"
OUT = ROOT / "private" / "challenges" / SLUG
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
AVISO = (
    "Información general comprobada el " + VERIFIED + " en fuentes oficiales y en webs de proveedores. "
    "Caso inventado (Andrés Quiroga, Quiroga Growth Ltd y Quiroga Holdings Ltd) con cifras ilustrativas. "
    "No es asesoramiento legal ni fiscal: confírmalo con un asesor fiscal colegiado en España y otro en Malta."
)

SOURCES = [
    ("Malta Business Registry · tasas", "https://mbr.mt/fees/", "Registro electrónico: 100 € hasta 1.500 € de capital autorizado; tramos superiores"),
    ("Malta Business Registry · BAROS obligatorio", "https://www.mbr.mt/post/mandatory-submission-of-incorporations-of-companies-and-dissolutions-as-from-1st-march-2025-1", "Constituciones por BAROS desde el 1-3-2025"),
    ("Vivid · constituir en Malta", "https://vivid.money/en-mt/blog/company-registration-malta/", "Capital mínimo 1.164,69 €, 20 % desembolsado; secretaría; plazos de declaración anual, cuentas e impuesto"),
    ("KPMG Malta · The Malta tax system", "https://assets.kpmg.com/content/dam/kpmg/mt/pdf/2024/04/malta-tax-system.pdf", "35 %, imputación total y devoluciones de 6/7, 5/7 y 2/3"),
    ("KPMG · Malta 15 % elective tax (sept. 2025)", "https://kpmg.com/us/en/taxnewsflash/news/2025/09/tnf-malta-regulations-on-15-percent-elective-tax-published.html", "Impuesto final del 15 % sin imputación (LN 188/2025)"),
    ("Deloitte Malta · Final Income Tax Without Imputation Regulations 2025", "https://www.deloitte.com/mt/en/services/tax/perspectives/tax-alerts/2025/Final-Income-Tax-Without-Imputation-Regulations-2025.html", "Elección, permanencia de 5 años, sin devoluciones"),
    ("KPMG Malta · Audit exemption rules (ago. 2025)", "https://kpmg.com/mt/en/insights/2025/08/malta-audit-exemption-rules.html", "Umbrales: 46.600 € balance, 93.000 € facturación, 2 empleados; LN 139/2025"),
    ("MTCA · Malta Tax and Customs Administration", "https://mtca.gov.mt/", "Agencia tributaria (antes CFR): número fiscal, IVA, devoluciones, elección del 15 %"),
    ("Binderr · coste de una sociedad en Malta (GCS Malta)", "https://binderr.com/marketplace/mt/how-much-does-a-malta-company-cost", "Alta desde 1.299 €; holding + operativa desde 1.750 € + IVA; tarifas anuales"),
    ("Icon Partners · Malta", "https://www.icon.partners/malta-company-registration", "Start 3.460 €, Lite 4.460 €, Business 4.710 €, Pro 5.960 € (oferta hasta 31-12-2026)"),
    ("Revolut Business · prueba gratuita", "https://www.revolut.com/es-ES/legal/business-pm-trial-terms/", "Un mes de prueba en Basic, Grow o Scale"),
    ("BOE · Convenio España–Malta", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-15574", "Residencia y dividendos"),
    ("BOE · Ley 27/2014 (arts. 8 y 100)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328", "Sede de dirección efectiva y transparencia fiscal internacional"),
    ("BOE · Ley 35/2006 (art. 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764", "Residencia fiscal de personas en España"),
    ("BOE · Orden HFP/115/2023 (consolidada 27-06-2026)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508", "Malta no figura en la lista de jurisdicciones no cooperativas"),
    ("Ministerio de Justicia · apostilla", "https://sede.mjusticia.gob.es/", "Apostilla electrónica de documentos públicos españoles"),
    ("OCDE · CRS", "https://www.oecd.org/tax/automatic-exchange/", "Intercambio automático de información financiera"),
]

PERFIL = [
    ("Actividad y clientes (países y moneda)", "Consultoría de marketing de resultados B2B · 50 % UE (EUR) · 30 % Reino Unido (GBP) · 20 % EE. UU. (USD)"),
    ("Beneficio previsto del año 1", "200.000 €"),
    ("Dónde vives hoy y dónde vivirás (fechas)", "Madrid · La Valeta desde el 01-02-2027"),
    ("Quién dirigirá cada sociedad y desde dónde firmará", "Andrés, administrador de las dos, desde Malta"),
    ("¿Domicilio de origen en Malta?", "No: Argentina → non-dom en Malta"),
    ("¿Necesitas la holding?", "Sí: la devolución la cobra la holding"),
    ("Presupuesto anual máximo para mantener la estructura", "16.000 €"),
    ("Bancos o cuentas de pago que ya usas", "Ninguno a nombre de la sociedad"),
    ("Fecha objetivo para facturar con la Ltd", "01-04-2027"),
]

# Partida, operativa, holding, fuente
COSTS = [
    ("Domicilio social", 900, 900, "Binderr (desde) + IVA"),
    ("Secretaría", 900, 900, "Binderr (desde) + IVA"),
    ("Cumplimiento y archivo societario", 600, 600, "Binderr (desde) + IVA"),
    ("Contabilidad y estados financieros", 1500, 1500, "Binderr (desde) + IVA"),
    ("Auditoría (operativa) / auditoría o revisión (holding)", 3000, 1000, "Binderr: hasta ≈ 3.000 € · holding ilustrativo"),
    ("Declaración del impuesto", 500, 500, "Binderr (desde) + IVA"),
    ("Declaración anual: 85 € de tasa + 200 € de preparación", 285, 285, "Binderr · confirma la tasa en MBR"),
    ("Revolut Business Basic: 12 × 10 €", 120, 120, "revolut.com"),
    ("Reclamación de la devolución", 0, 500, "Ilustrativo: pide el precio por escrito"),
]
ONCE = [
    ("Constitución de holding + operativa (desde)", 1750, "Binderr + IVA"),
    ("Alta de IVA de la operativa (desde)", 300, "Binderr"),
    ("Capital desembolsado (20 % de 1.164,69 € por sociedad) · no es gasto", 0, "Se queda en la sociedad: ≈ 233 € cada una"),
]

TIMELINE = [
    ("Pedir referencia bancaria en inglés", 1, 7, "Tú · tu banco"),
    ("Legitimar pasaporte y domicilio en notaría", 1, 2, "Tú · notaría"),
    ("Apostilla electrónica", 3, 2, "Ministerio de Justicia"),
    ("Diligencia debida del CSP", 3, 7, "CSP"),
    ("Registro de la holding por BAROS", 10, 3, "CSP · MBR"),
    ("Registro de la operativa (socia: la holding)", 13, 3, "CSP · MBR"),
    ("Desembolso del 20 % del capital", 13, 3, "Tú · CSP"),
    ("Abrir Revolut Business", 16, 7, "Tú"),
    ("Alta de IVA", 16, 20, "CSP · MTCA"),
    ("Banco local (diligencia debida)", 16, 75, "Tú · banco"),
    ("Primera factura de la operativa", 24, 1, "Tú"),
]

CRITERIA = [("Impuesto efectivo sobre tu beneficio", 25), ("Coste anual de mantener la estructura", 20), ("Facilidad de residencia para ti", 15), ("Banca y cobros", 15), ("Simplicidad y gestión en remoto", 15), ("Riesgo e imagen ante clientes", 10)]
OPTIONS = ["Malta Ltd + holding", "Malta Ltd 15 % final", "Chipre Ltd", "Irlanda Ltd", "Estonia OÜ"]
SCORES = [
    [5, 3, 3, 3, 3],
    [2, 4, 4, 3, 4],
    [5, 5, 2, 2, 2],
    [2, 3, 3, 4, 4],
    [1, 3, 3, 4, 5],
    [3, 3, 4, 5, 4],
]

QUIEN = [
    ("Sí", "Vives en Malta o fuera de España y diriges desde allí con sustancia"),
    ("Sí", "Beneficio alto y estable (por encima del punto de equilibrio de la pestaña Devolución)"),
    ("Sí", "Clientes internacionales y servicios que no exigen facturar desde España"),
    ("Sí", "Puedes adelantar el 35 % y esperar la devolución"),
    ("No", "Vives o diriges desde España: sede de dirección efectiva y TFI"),
    ("No", "Beneficio pequeño: los costes fijos de dos sociedades se comen el ahorro"),
    ("No", "Necesitas banco local en dos semanas"),
    ("No", "No quieres dos contabilidades, dos auditorías o revisiones y dos declaraciones"),
]

ACC = "C8102E"
F_H = Font(bold=True, color="FFFFFF")
FILL_H = PatternFill("solid", fgColor=ACC)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_TOT = PatternFill("solid", fgColor="E8F5EA")
B = Font(bold=True)
WRAP = Alignment(wrap_text=True, vertical="top")
EUR = '#,##0.00 "€"'


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels, col):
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


def money(c):
    c.number_format = EUR
    return c


def build_xlsx() -> Path:
    wb = Workbook()

    ws = wb.active
    ws.title = "Perfil"
    title(ws, "Perfil · rellena la columna B (celdas amarillas)")
    header(ws, 3, ["Pregunta", "Respuesta (caso inventado)"])
    for i, (q, a) in enumerate(PERFIL, 4):
        ws.cell(row=i, column=1, value=q)
        ws.cell(row=i, column=2, value=a).fill = FILL_IN
    ws.cell(row=15, column=1, value="Si en «Quién dirigirá cada sociedad» pones «desde España», lee el apartado 1 de la guía: las sociedades serían probablemente residentes en España (art. 8 LIS).").font = Font(italic=True, color="B3261E")
    widths(ws, {"A": 52, "B": 86})

    # Devolución
    ws = wb.create_sheet("Devolución")
    title(ws, "Devolución · 35 % con 6/7, impuesto final del 15 % y punto de equilibrio")
    rows = [
        ("A3", "Beneficio de la operativa (€)", "B3", 200000, EUR),
        ("A4", "Impuesto de sociedades", "B4", 0.35, "0.00%"),
        ("A5", "Fracción de devolución (6/7 comercial · 5/7 pasivo)", "B5", "=6/7", "0.0000"),
        ("A6", "Impuesto final opcional (LN 188/2025)", "B6", 0.15, "0.00%"),
        ("A8", "Impuesto pagado por la operativa (€)", "B8", "=B3*B4", EUR),
        ("A9", "Dividendo neto a la holding (€)", "B9", "=B3-B8", EUR),
        ("A10", "Devolución a la holding (€)", "B10", "=B8*B5", EUR),
        ("A11", "Impuesto neto en Malta (€) · tipo efectivo en C11", "B11", "=B8-B10", EUR),
    ]
    for la, lt, va, v, fmt in rows:
        ws[la] = lt
        ws[va] = v
        ws[va].number_format = fmt
    for ref in ("B3", "B4", "B5", "B6"):
        ws[ref].fill = FILL_IN
    ws["C11"] = "=B11/B3"
    ws["C11"].number_format = "0.00%"
    ws["C10"] = "Caja de la holding: "
    ws["D10"] = "=B9+B10"
    money(ws["D10"])
    header(ws, 12, ["Escenario", "Impuesto Malta (€)", "Estructura/año (€)", "Total (€)"])
    ws["A13"], ws["B13"], ws["C13"] = "35 % + devolución con holding", "=B11", "=Costes!B13+Costes!C13"
    ws["A14"], ws["B14"], ws["C14"] = "Impuesto final del 15 % (una sociedad)", "=B3*B6", "=Costes!B13"
    ws["A15"], ws["B15"], ws["C15"] = "35 % sin reclamar devolución", "=B8", "=Costes!B13"
    for r in (13, 14, 15):
        ws[f"D{r}"] = f"=B{r}+C{r}"
        for col in "BCD":
            money(ws[f"{col}{r}"])
    ws.conditional_formatting.add("D13:D15", CellIsRule(operator="equal", formula=["MIN($D$13:$D$15)"], fill=PatternFill("solid", fgColor="BFE5C6")))
    ws["A16"] = "Gana"
    ws["A16"].font = B
    ws["B16"] = "=INDEX(A13:A15,MATCH(MIN(D13:D15),D13:D15,0))"
    ws["A18"] = "Punto de equilibrio: beneficio a partir del cual la holding con devolución gana al 15 % final (€)"
    ws["A18"].alignment = WRAP
    ws["B18"] = "=Costes!C13/(B6-B4*(1-B5))"
    money(ws["B18"])
    ws["B18"].font = B
    ws["A20"] = "El 15 % final no puede dejar menos impuesto que el sistema de devoluciones, te ata 5 años y tiene plazo de elección (para 2025 venció el 28-11-2025). No incluye cómo tributas tú al recibir dividendos de la holding: depende de tu residencia."
    ws["A20"].alignment = WRAP
    ws.row_dimensions[20].height = 60
    ws.row_dimensions[18].height = 32
    widths(ws, {"A": 58, "B": 22, "C": 20, "D": 18})

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Costes anuales de la estructura · EUR sin IVA (IVA en Malta 18 %)")
    header(ws, 3, ["Partida", "Operativa", "Holding", "Fuente / nota"])
    for i, (n, a, h, src) in enumerate(COSTS, 4):
        ws.cell(row=i, column=1, value=n)
        money(ws.cell(row=i, column=2, value=a)).fill = FILL_IN
        money(ws.cell(row=i, column=3, value=h)).fill = FILL_IN
        ws.cell(row=i, column=4, value=src)
    ws["A13"] = "Total anual por sociedad"
    ws["B13"] = "=SUM(B4:B12)"
    ws["C13"] = "=SUM(C4:C12)"
    ws["A14"] = "Total anual de las dos sociedades"
    ws["B14"] = "=B13+C13"
    for ref in ("A13", "A14", "B13", "C13", "B14"):
        ws[ref].font = B
    for ref in ("B13", "C13", "B14"):
        money(ws[ref]).fill = FILL_TOT
    header(ws, 16, ["Partida única (año 1)", "Importe", "", "Fuente / nota"])
    for i, (n, v, src) in enumerate(ONCE, 17):
        ws.cell(row=i, column=1, value=n)
        money(ws.cell(row=i, column=2, value=v)).fill = FILL_IN
        ws.cell(row=i, column=4, value=src)
    ws["A21"] = "Total año 1 (únicos + anual de las dos)"
    ws["B21"] = "=SUM(B17:B19)+B14"
    ws["A22"] = "Año 1 con IVA (si todo llevara 18 %)"
    ws["B22"] = "=B21*1.18"
    ws["A23"] = "Coste a 3 años (año 1 + 2 siguientes)"
    ws["B23"] = "=B21+2*B14"
    for ref in ("B21", "B22", "B23"):
        money(ws[ref]).font = B
    ws["A25"] = "Auditoría: exentas sólo las sociedades que no superan dos de tres umbrales (46.600 € de balance, 93.000 € de facturación, 2 empleados) · Companies Act art. 185(2) y LN 139/2025 (KPMG Malta, ago. 2025)."
    ws["A25"].alignment = WRAP
    ws.row_dimensions[25].height = 46
    widths(ws, {"A": 62, "B": 16, "C": 16, "D": 46})

    # Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día · cambia B3")
    ws["A3"], ws["B3"] = "Fecha de inicio", date(2027, 2, 1)
    ws["B3"].number_format = "DD/MM/YYYY"
    ws["B3"].fill = FILL_IN
    header(ws, 7, ["Tarea", "Día de inicio", "Días", "", "Empieza", "Termina", "Hecho", "Responsable"])
    for i, (k, d0, dn, who) in enumerate(TIMELINE, 8):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=d0).fill = FILL_IN
        ws.cell(row=i, column=3, value=dn).fill = FILL_IN
        ws.cell(row=i, column=5, value=f"=$B$3+B{i}-1").number_format = "DD/MM/YYYY"
        ws.cell(row=i, column=6, value=f"=E{i}+C{i}").number_format = "DD/MM/YYYY"
        ws.cell(row=i, column=7, value="No").fill = FILL_IN
        ws.cell(row=i, column=8, value=who)
    last = 7 + len(TIMELINE)
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(f"G8:G{last}")
    ws.conditional_formatting.add(f"G8:G{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=PatternFill("solid", fgColor="BFE5C6")))
    ws.cell(row=last + 2, column=1, value="Comprobación: la holding se registra antes que la operativa").font = B
    ws.cell(row=last + 2, column=2, value='=IF(F12<=E13,"OK","Revisa el orden")')
    ws.cell(row=last + 3, column=1, value="Hecho").font = B
    ws.cell(row=last + 3, column=2, value=f'=COUNTIF(G8:G{last},"Sí")&" de "&ROWS(G8:G{last})')
    ws.cell(row=last + 4, column=1, value="Plazos ilustrativos: el registro puede ser muy rápido con el expediente completo; mandan la diligencia debida del CSP y el banco local.").alignment = WRAP
    widths(ws, {"A": 46, "B": 13, "C": 8, "D": 2, "E": 13, "F": 13, "G": 9, "H": 26})

    # Comparativa
    ws = wb.create_sheet("Comparativa")
    title(ws, "Comparativa ponderada · notas 1–5 del caso (subjetivas: pon las tuyas)")
    header(ws, 3, ["Criterio", "Peso", *OPTIONS])
    for i, ((k, w), row) in enumerate(zip(CRITERIA, SCORES), 4):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=w).fill = FILL_IN
        for j, v in enumerate(row, 3):
            ws.cell(row=i, column=j, value=v).fill = FILL_IN
    end = 3 + len(CRITERIA)
    ws.cell(row=end + 1, column=1, value="Suma de pesos (debe dar 100)").font = B
    ws.cell(row=end + 1, column=2, value=f"=SUM(B4:B{end})")
    ws.cell(row=end + 2, column=1, value="Nota ponderada").font = B
    ws.cell(row=end + 3, column=1, value="Puesto").font = B
    for col in "CDEFG":
        ws[f"{col}{end + 2}"] = f"=SUMPRODUCT($B$4:$B${end},{col}4:{col}{end})/100"
        ws[f"{col}{end + 2}"].number_format = "0.00"
        ws[f"{col}{end + 3}"] = f"=RANK({col}{end + 2},$C${end + 2}:$G${end + 2})"
    ws.cell(row=end + 5, column=1, value="Ganador").font = B
    ws.cell(row=end + 5, column=2, value=f"=INDEX($C$3:$G$3,MATCH(MAX(C{end + 2}:G{end + 2}),C{end + 2}:G{end + 2},0))")
    ws.cell(row=end + 7, column=1, value="Ojo: una sociedad de otro país dirigida desde Malta podría ser residente en Malta (y una dirigida desde España, en España). Si sigues viviendo en España, la alternativa real es una SL española.").alignment = WRAP
    widths(ws, {"A": 40, "B": 8, "C": 18, "D": 18, "E": 13, "F": 13, "G": 13})

    # Quién
    ws = wb.create_sheet("Quién")
    title(ws, "¿A quién le sirve? Marca lo que se cumple en tu caso")
    header(ws, 3, ["Tipo", "Situación", "¿Se cumple? (Sí/No)"])
    for i, (tp, s) in enumerate(QUIEN, 4):
        ws.cell(row=i, column=1, value=tp)
        ws.cell(row=i, column=2, value=s)
        ws.cell(row=i, column=3, value="").fill = FILL_IN
    lastq = 3 + len(QUIEN)
    dvq = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ws.add_data_validation(dvq)
    dvq.add(f"C4:C{lastq}")
    ws.cell(row=lastq + 2, column=1, value="Lectura").font = B
    ws.cell(row=lastq + 2, column=2, value=f'=IF(COUNTIFS(A4:A{lastq},"No",C4:C{lastq},"Sí")>0,"Hay al menos una señal de NO: habla con tu asesor antes de seguir",IF(COUNTIFS(A4:A{lastq},"Sí",C4:C{lastq},"Sí")>=3,"Encaja: pide presupuestos","Dudoso: completa la lista"))')
    widths(ws, {"A": 8, "B": 86, "C": 20})

    # Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedores · comprobadas el " + VERIFIED)
    header(ws, 3, ["Fuente", "URL", "Dato", "Comprobado"])
    for i, (n, u, dato) in enumerate(SOURCES, 4):
        ws.cell(row=i, column=1, value=n)
        c = ws.cell(row=i, column=2, value=u)
        c.hyperlink = u
        c.font = Font(color="1A73E8", underline="single")
        ws.cell(row=i, column=3, value=dato).alignment = WRAP
        ws.cell(row=i, column=4, value="2026-12-04")
    widths(ws, {"A": 48, "B": 62, "C": 60, "D": 12})

    p = OUT / "hoja-costes-devoluciones-malta.xlsx"
    wb.save(p)
    return p


GUIDE = [
    ("0. Aviso", [AVISO]),
    ("1. Antes de nada: ¿desde dónde diriges?", [
        "Una Ltd maltesa no cambia dónde tributas tú. Si sigues viviendo en España (más de 183 días, o tu centro de intereses económicos o tu familia aquí: art. 9 Ley 35/2006), tributas en España por tu renta mundial.",
        "Si diriges las sociedades desde España, pueden ser residentes fiscales en España por su sede de dirección efectiva (art. 8 Ley 27/2014).",
        "Con un tipo efectivo del 5 %, muy por debajo del 75 % del impuesto español, y sin medios materiales y personales, se aplica la transparencia fiscal internacional (art. 100 Ley 27/2014).",
        "Malta no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, consolidada a 27-06-2026) e intercambia información por CRS (OCDE).",
    ]),
    ("2. El sistema de imputación y devoluciones", [
        "La sociedad paga el 35 % sobre su beneficio. Al repartir, el dividendo lleva un crédito por el impuesto pagado (imputación total).",
        "La persona socia registrada reclama la devolución: 6/7 del impuesto sobre beneficios comerciales (≈ 5 % efectivo), 5/7 sobre intereses y cánones pasivos (≈ 10 %), 2/3 cuando la sociedad pidió alivio por doble imposición.",
        "La devolución exige que el impuesto esté pagado y que la socia esté registrada. Plazo de pago: confírmalo con tu asesor.",
        "Caso: 200.000 € → 70.000 € de impuesto → 130.000 € de dividendo → 60.000 € de devolución → 10.000 € netos (5 %).",
        "Fuente: Ley del Impuesto sobre la Renta de Malta (art. 48); resumen KPMG Malta «The Malta tax system».",
    ]),
    ("3. Por qué casi siempre hay una holding", [
        "La devolución la cobra una sociedad (la holding) y no tú: no llega a tu bolsillo hasta que la holding reparte, y cómo tributa entonces depende de tu residencia.",
        "Separa el riesgo de la operativa del dinero acumulado y permite reinvertir sin repartirte cada año.",
        "Precio: dos sociedades con domicilio, secretaría, contabilidad, auditoría o revisión y declaraciones. En el caso, 14.110 € al año.",
    ]),
    ("4. La alternativa: impuesto final del 15 %", [
        "Desde 2025 una sociedad puede elegir un impuesto final del 15 % sin imputación ni devoluciones (LN 188/2025).",
        "No puede dejar menos impuesto que el sistema de devoluciones. La elección se mantiene al menos 5 años; si sales, 5 años en el régimen ordinario.",
        "Para 2025 la elección vencía el 28-11-2025; plazos de años siguientes: confírmalos con la MTCA.",
        "Con una sola sociedad, puede ganar por debajo del punto de equilibrio (≈ 63.050 € de beneficio en el caso).",
    ]),
    ("5. Requisitos de la Ltd", [
        "Capital autorizado mínimo 1.164,69 € con al menos el 20 % desembolsado de cada acción suscrita (≈ 233 €).",
        "Al menos una persona socia y una administradora; secretaría obligatoria (un administrador único no puede ser también secretario, salvo sociedades exentas).",
        "Domicilio social en Malta (puede ser el del CSP). Registro de titulares reales.",
        "Constitución sólo por BAROS desde el 1-3-2025. Tasa de registro electrónico: 100 € hasta 1.500 € de capital autorizado (mbr.mt/fees).",
    ]),
    ("6. Pasos y plazos", [
        "1. Diligencia debida del CSP: pasaporte y domicilio legitimados y apostillados, referencia bancaria, CV, origen de fondos.",
        "2. Registro de la holding y después de la operativa con la holding como socia fundadora.",
        "3. Desembolso del capital y justificante.",
        "4. Número fiscal (se asigna al registrar), IVA si toca y registro de la holding como socia para las devoluciones.",
        "5. Cuenta de pago en días; banco local en semanas o meses.",
    ]),
    ("7. Banca", [
        "La banca local es la parte difícil: diligencia debida reforzada y, a veces, rechazo de estructuras con holding.",
        "Abre primero una cuenta de pago (Revolut Business, Wise Business) y solicita a la vez un banco local (por ejemplo, Bank of Valletta) con el dosier completo y respuestas coherentes.",
    ]),
    ("8. Obligaciones anuales", [
        "Declaración anual al Registro en los 42 días siguientes a su fecha (85 € en el tramo más bajo según proveedores; confírmalo).",
        "Cuentas aprobadas en 10 meses tras el cierre y depositadas en los 42 días siguientes.",
        "Declaración del impuesto a los 9 meses del cierre o el 31 de marzo, según el ejercicio. Pagos a cuenta en plazos: confirma fechas con tu contable.",
        "Auditoría salvo sociedades muy pequeñas (no superar dos de: 46.600 € de balance, 93.000 € de facturación, 2 empleados). IVA según régimen. Reclamación de la devolución tras pagar y repartir.",
    ]),
    ("9. Costes", [
        "Año 1 (sin IVA): 16.160 € · años siguientes: 14.110 €/año para las dos sociedades (pestaña Costes). Precios «desde»: pide un presupuesto cerrado por escrito.",
    ]),
    ("10. Pros y contras", [
        "Pros: país de la UE, inglés oficial, tipo efectivo cercano al 5 % en beneficios comerciales, alternativa del 15 % final, red de convenios.",
        "Contras: adelantas el 35 %; dos sociedades; auditoría; banca lenta; sustancia exigente; cómo tributan los dividendos a ti depende de tu residencia.",
    ]),
    ("11. Quién sí y quién no", [
        "Sí: vives en Malta o fuera de España y diriges desde allí; beneficio alto y estable; clientes internacionales; puedes adelantar el 35 %.",
        "No: vives o diriges desde España; beneficio pequeño; necesitas banco local en dos semanas; no quieres el coste de dos sociedades.",
    ]),
    ("12. Preguntas para el proveedor (CSP)", [
        "¿Qué incluye exactamente el alta y qué cuesta cada servicio anual por sociedad?",
        "¿Cuánto cobráis por cada reclamación de devolución?",
        "¿Qué auditor recomendáis y cuál es su presupuesto para la operativa y para la holding?",
        "¿Qué bancos locales abren hoy a una estructura holding + operativa de servicios?",
        "¿Tramitáis la elección del 15 % final si nos conviene? ¿Con qué plazo?",
    ]),
    ("13. Preguntas para tus asesores (España y Malta)", [
        "¿Cuándo dejo de ser residente en España y cómo desempata el convenio España–Malta?",
        "¿Qué documento para que las dos sociedades se dirijan desde Malta y no se aplique la TFI?",
        "¿Cómo tributo yo cuando la holding me reparte dividendos, como non-dom residente en Malta?",
        "¿Me conviene el 15 % final con mi beneficio? ¿Qué plazo de elección tengo?",
        "¿Cómo facturo el IVA a clientes de la UE, del Reino Unido y de EE. UU.?",
        "¿Coste anual cerrado por escrito de las dos sociedades?",
    ]),
]


def build_docx() -> Path:
    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(11)
    h = d.add_heading("Guía senior · Ltd en Malta y el sistema de devoluciones", 0)
    h.runs[0].font.color.rgb = RGBColor(0xC8, 0x10, 0x2E)
    d.add_paragraph("ActiveXRemote · 45 MIN CHALLENGE · línea Global · comprobado el " + VERIFIED)
    for head, paras in GUIDE:
        d.add_heading(head, 1)
        for ptxt in paras:
            numbered = ptxt[:2] in ("1.", "2.", "3.", "4.", "5.")
            d.add_paragraph(ptxt, style=None if numbered or head == "0. Aviso" else "List Bullet")
    d.add_heading("Fuentes", 1)
    for n, u, dato in SOURCES:
        d.add_paragraph(f"{n} — {dato} — {u}", style="List Bullet")
    p = OUT / "guia-senior-malta-ltd.docx"
    d.save(p)
    return p


MODEL_HEAD = "> MODELO GENÉRICO Y EDITABLE. No es un documento oficial. Debe revisarlo un abogado o asesor colegiado en Malta antes de usarlo. Caso inventado.\n\n"
MODELS = {
    "01-checklist-apostillas-traducciones.md": """# Checklist de documentación: apostillas, traducciones y copias legitimadas

| Documento | Dónde se consigue | Legitimar | Apostilla | Traducción | Hecho |
|---|---|---|---|---|---|
| Pasaporte (copia) | Notaría en España | Sí | Sí (Ministerio de Justicia, electrónica) | No (inglés) | [ ] |
| Prueba de domicilio < 3 meses | Factura o certificado de empadronamiento | Sí | Sí | Pregunta al CSP | [ ] |
| Referencia bancaria en inglés | Tu banco | Firma del banco | Según el CSP | No | [ ] |
| CV de una página | Tú | No | No | No | [ ] |
| Origen de fondos | Extracto bancario | Según el CSP | Según el CSP | Según el CSP | [ ] |
| Justificante del desembolso del capital | Banco o CSP | — | — | — | [ ] |

Orden que ahorra semanas: 1) referencia bancaria, 2) notaría, 3) apostilla electrónica, 4) envía todo junto al CSP.
""",
    "02-nombres-y-estructura.md": """# Nombres y estructura (borrador para el CSP)

- Holding: [QUIROGA HOLDINGS LIMITED] · socia: [persona] 100 %
- Operativa: [QUIROGA GROWTH LIMITED] · socia fundadora: la holding 100 %
- Actividad de la operativa (una línea, la misma que en el banco): [Performance marketing consultancy services]
- Capital de cada una: [1.200 €] autorizado · [20 %] desembolsado
- Administración: [persona] · Secretaría: [CSP]
- Régimen fiscal elegido: [35 % + devolución] / [15 % final] (decidir con el asesor)
""",
    "03-acta-nombramiento.md": """# Acta de la administración (modelo resumido)

MINUTES OF A MEETING OF THE BOARD OF DIRECTORS OF [COMPANY] LIMITED (C [número])
Held at [dirección en Malta] on [fecha]

1. Appointment of [CSP] as company secretary.
2. Registered office confirmed at [dirección].
3. Bank accounts: the director is authorised to open accounts with [banco] and [entidad de pago].
4. Accounting and audit: [contable] engaged; [auditor] proposed as auditor.
5. Dividend policy: dividends to be declared by the board after approval of accounts; tax refund claims to be filed by the registered shareholder.

Lugar de la firma: Malta. Firma: ____________
""",
    "04-contrato-csp.md": """# Contrato con el proveedor de servicios societarios (CSP) · puntos que no pueden faltar

1. Servicios por sociedad: domicilio, secretaría, archivo, declaración anual, contabilidad, declaración del impuesto.
2. Precio anual por sociedad y por servicio, + IVA. Revisión de precios: [condiciones].
3. Precio de cada reclamación de devolución: [importe].
4. Auditoría: auditor independiente propuesto y su presupuesto.
5. Plazos de entrega de cuentas y declaraciones.
6. Diligencia debida y protección de datos. Ley aplicable: Malta.
""",
    "05-carta-banco.md": """# Carta de presentación al banco (modelo)

To: [Bank], Business Banking
Subject: Account opening request — [COMPANY] LIMITED (C [ ])

[COMPANY] LIMITED provides performance marketing consultancy services to business clients in the EU, the UK and the US.
- Expected annual turnover: [ ] EUR. Payments: SEPA, GBP and USD transfers.
- Shareholder: [HOLDING] LIMITED (100 %). Ultimate beneficial owner and director: [nombre], resident in Malta from [fecha].
- Substance: registered office at [ ], workspace at [ ], bookkeeping by [ ], audit by [ ].
Enclosed: certificates, M&A, group chart, UBO, client contracts, CV, source of funds, bank reference.
""",
    "06-guion-reclamacion-devolucion.md": """# Guion para preparar la reclamación de la devolución (lo presenta tu CSP o asesor)

Datos a reunir:
- Sociedad que pagó el impuesto: [ ] · ejercicio: [ ] · impuesto pagado: [ ] € · justificante de pago.
- Dividendo: fecha del acuerdo, importe neto, cuenta fiscal de la que sale (beneficio comercial / pasivo).
- Persona socia registrada que reclama: [holding] · número fiscal · cuenta bancaria para el abono.
- Fracción aplicable: [6/7 / 5/7 / 2/3] → importe esperado: [ ] €.
Pregunta a tu asesor el plazo de presentación y de pago.
""",
    "07-pacto-socios-basico.md": """# Pacto de socios básico (sólo si entra otra persona socia en la holding)

1. Capital y participaciones: [ ] % / [ ] %.
2. Decisiones reservadas (unanimidad): reparto de dividendos y uso de las devoluciones, deuda > [ ] €, nuevas socias.
3. Transmisión: adquisición preferente; arrastre y acompañamiento.
4. Salida: valoración por [método]; good leaver / bad leaver.
5. Resolución de conflictos: mediación y después [tribunales/arbitraje] de [ ].
""",
}


def build_zip() -> Path:
    p = OUT / "documentos-modelo-malta.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.md", "# Documentos modelo · Ltd en Malta\n\n" + MODEL_HEAD + "Cada archivo es un borrador para trabajar con tu CSP y tu abogado.\n")
        for name, body in MODELS.items():
            z.writestr(name, MODEL_HEAD + body)
    return p


INC = date(2027, 2, 15)  # registro de la operativa en el caso
EVENTS = [
    (date(2027, 5, 10), "IVA · primera declaración (confirma régimen y fecha)", "MTCA", "Contabilidad", "Confírmalo con tu contable"),
    (date(2027, 12, 31), "Cierre del primer ejercicio de las dos sociedades", "Contable", "—", "Ejercicio natural en el caso"),
    (INC + timedelta(days=365 + 42), "Declaración anual de la operativa al Registro (42 días tras su fecha)", "MBR", "85 € + preparación", "Plazo: vivid.money · tasa: confírmala en MBR"),
    (INC - timedelta(days=3) + timedelta(days=365 + 42), "Declaración anual de la holding al Registro", "MBR", "85 € + preparación", "Confírmala en MBR"),
    (date(2028, 3, 31), "Cuentas de 2027 enviadas al auditor", "Contable · auditor", "Auditoría", "Plan interno"),
    (date(2028, 9, 30), "Declaración del impuesto de 2027 (9 meses tras el cierre; confirma)", "MTCA", "Contabilidad", "vivid.money"),
    (date(2028, 9, 30), "Pagar el impuesto de la operativa y reclamar la devolución de 6/7", "MTCA · CSP", "Reclamación", "Confirma plazos con tu asesor"),
    (date(2028, 10, 31), "Cuentas aprobadas (10 meses tras el cierre)", "Junta", "—", "vivid.money"),
    (date(2028, 12, 12), "Depósito de cuentas en el Registro (42 días después)", "MBR", "—", "vivid.money"),
    (date(2028, 6, 30), "Revisar si conviene el 15 % final y su plazo de elección", "Asesor · MTCA", "—", "LN 188/2025"),
    (date(2028, 1, 15), "Pedir presupuestos de renovación de domicilio, secretaría y auditoría", "CSP", "—", "Por escrito"),
]


def build_calendar() -> tuple[Path, Path]:
    ics = OUT / "calendario-obligaciones-malta.ics"
    ev = sorted(EVENTS, key=lambda e: e[0])
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE malta-ltd//ES", "CALSCALE:GREGORIAN"]
    for i, (d, k, org, cost, src) in enumerate(ev):
        lines += [
            "BEGIN:VEVENT",
            f"UID:{SLUG}-{i}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d.strftime('%Y%m%d')}",
            f"DTEND;VALUE=DATE:{(d + timedelta(days=1)).strftime('%Y%m%d')}",
            f"SUMMARY:{k}",
            f"DESCRIPTION:{org} · {cost} · {src} · Caso inventado: ajusta las fechas a tus sociedades. No es asesoramiento.",
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{k}",
            "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    ics.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    cs = OUT / "calendario-obligaciones-malta.csv"
    with cs.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Obligación", "Organismo", "Coste", "Fuente / nota"])
        for d, k, org, cost, src in ev:
            w.writerow([d.isoformat(), k, org, cost, src])
    return ics, cs


PROMPTS = """# Prompts · Ltd en Malta

> Ayudan a revisar documentos, hacer números y preparar preguntas. No sustituyen a un abogado ni a un asesor fiscal colegiado.
> Caso inventado: Andrés Quiroga, Quiroga Growth Ltd y Quiroga Holdings Ltd. Comprobado el {v}.

## 1. Revisar estatutos, actas o el contrato con el CSP

```
Actúa como revisor de documentos societarios. No das asesoramiento legal: señalas dudas para un abogado maltés.
Te paso [memorandum and articles / acta / contrato con el CSP] de una Ltd maltesa (Companies Act, Cap. 386).
1. Resume en 10 líneas: capital autorizado y emitido, % desembolsado, clases de acciones, administración, secretaría, firma.
2. Comprueba que las acciones dan derecho a dividendos y a las devoluciones fiscales a la persona socia registrada.
3. Marca lo que no encaje con: holding maltesa como socia única, administrador residente en Malta, servicios de marketing.
4. Termina con 8 preguntas para el abogado o el CSP.
Cita el artículo o la cláusula de cada observación.
```

## 2. Tres escenarios con tus cifras

```
Con estos datos de mi estructura en Malta: beneficio [x] €, coste anual de la operativa [y] €, de la holding [z] €.
Compara tres escenarios: 35 % con devolución de 6/7 a la holding, impuesto final del 15 % y 35 % sin devolución.
Para cada uno: impuesto en Malta, coste de estructura, total y caja disponible en la holding o en la operativa.
Calcula el beneficio a partir del cual compensa la holding. Señala qué depende de mi residencia personal
(dividendos de la holding a mí) y conviértelo en preguntas para mi asesor. No inventes tipos: usa sólo los que te doy.
```

## 3. Veinte preguntas para dos asesores

```
Prepara 20 preguntas para dos asesores fiscales colegiados: uno en España y otro en Malta.
Perfil: [pega tu perfil]. Estructura: Ltd operativa maltesa propiedad de una holding maltesa; beneficio previsto [x] €.
Agrupa en: 1) mi residencia fiscal (salida de España, convenio España–Malta);
2) sede de dirección efectiva de las dos sociedades (art. 8 LIS) y transparencia fiscal internacional (art. 100 LIS);
3) devolución de 6/7: requisitos, plazo y quién la cobra; 4) impuesto final del 15 %: plazo de elección y permanencia;
5) cómo tributo yo al recibir dividendos de la holding (non-dom, remesas); 6) IVA de servicios B2B y B2C;
7) auditoría y sustancia; 8) coste anual cerrado por escrito de las dos sociedades.
Ordénalas por riesgo. No respondas tú: sólo las preguntas.
```

## 4. Comparar presupuestos de CSP

```
Te pego tres presupuestos de proveedores de servicios societarios en Malta para una holding y una operativa.
Haz una tabla por sociedad: alta, domicilio, secretaría, cumplimiento, contabilidad, auditoría o revisión,
declaración del impuesto, declaración anual, reclamación de devoluciones, IVA y banca. Marca con (falta) lo que
no digan y redacta un correo pidiéndolo por escrito. Suma el coste anual de las dos sociedades.
```

## 5. Abogado del diablo

```
Mi plan: vivir en Malta desde [fecha] con una operativa y una holding maltesas. Haz de abogado del diablo:
los 7 motivos más probables por los que Hacienda española podría considerar que sigo siendo residente o que las
sociedades se dirigen desde España, y qué prueba documental me falta para cada uno. Cita el artículo; no inventes normas.
```
""".format(v=VERIFIED)


def build_md() -> Path:
    p = OUT / "prompts-malta-ltd.md"
    p.write_text(PROMPTS, encoding="utf-8")
    return p


if __name__ == "__main__":
    for path in (build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_md()):
        print("✓", path.relative_to(ROOT), f"{path.stat().st_size:,} B")
