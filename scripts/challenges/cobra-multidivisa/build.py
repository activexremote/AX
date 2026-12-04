#!/usr/bin/env python3
"""
Genera los descargables del challenge «Cobra en dólares y pierde menos en el
cambio: cuentas multidivisa y tu calendario fiscal» (versión PRO) en
private/challenges/cobra-multidivisa/.

    python3 scripts/challenges/cobra-multidivisa/build.py

Caso de EJEMPLO, inventado (sigue al del challenge 37): Irene Sanz, contractor
en Valencia de «Lumora Health Inc.» (EE. UU., 4.900 USD/mes) y de «Nordvik
Studio AB» (Suecia, 1.200 €/mes). Cualquier parecido es casual.

Tarifas comprobadas el 4 dic. 2026 en las páginas oficiales (ver pestaña
Fuentes). Fiscalidad: informativa; confírmala con tu gestoría.

Archivos:
  1. calculadora-cobros-multidivisa.xlsx       Tarifas, rutas, último cobro, registro, trimestres y fuentes.
  2. calendario-fiscal-2027.ics                 Plazos de 2027 con avisos, para tu agenda.
  3. calendario-fiscal-2027.csv                 Los mismos plazos en tabla.
  4. plantilla-factura-cliente-extranjero.docx  Facturas de ejemplo para EE. UU. y la UE.
  5. guia-cobros-y-fiscalidad.docx              Guía informativa con fuentes.
  6. emails-instrucciones-de-pago.md            Emails para clientes.
"""

from __future__ import annotations

import csv
import datetime as dt
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "cobra-multidivisa"
OUT.mkdir(parents=True, exist_ok=True)
TS = (ROOT / "src/lib/challenges/videos/cobra-multidivisa.ts").read_text(encoding="utf-8")
VERIFIED = "4 dic. 2026"


def ts_const(name: str) -> str:
    m = re.search(rf"export const {name} = `(.*?)`;", TS, re.S)
    assert m, name
    return m.group(1)


CLIENT_EMAIL = ts_const("CLIENT_EMAIL")
PROMPT_AUDIT = ts_const("PROMPT_AUDIT")
INVOICE_MENTIONS = ts_const("INVOICE_MENTIONS")

USD, MID = 4900.0, 0.9262

# ── Tarifas (pestaña Tarifas): valor, unidad, fuente ──────
TARIFFS = [
    # fila, clave, concepto, valor, formato, fuente, url
    (5, "wise_ach", "Wise · recibir USD por ACH (por pago)", 0, "0.00", "Wise · Precios de recibir dinero", "https://wise.com/es/pricing/receive"),
    (6, "wise_wire", "Wise · recibir USD por wire/SWIFT (USD por pago)", 6.11, "0.00", "Wise · Precios de recibir dinero", "https://wise.com/es/pricing/receive"),
    (7, "wise_fx", "Wise · convertir USD→EUR desde el saldo (%)", 0.0031, "0.00%", "Wise · calculadora de envío: 9,20 USD por 3.000 USD desde el saldo (≈0,31 %). Cambia con el importe: compruébalo", "https://wise.com/es/pricing/send-money"),
    (8, "deel_wise", "Deel · retirar a Wise (%)", 0, "0.00%", "Deel · contractor withdrawal options (22 jul. 2026): sin comisión de retirada", "https://www.deel.com/blog/contractor-payment-withdrawal-options-on-deel/"),
    (9, "deel_rev", "Deel · retirar a Revolut, solo USD (%)", 0, "0.00%", "Deel · ídem: sin comisión de retirada", "https://www.deel.com/blog/contractor-payment-withdrawal-options-on-deel/"),
    (10, "deel_pyr", "Deel · retirar a Payoneer, solo USD (%)", 0.01, "0.00%", "Deel · ídem: 1 %", "https://www.deel.com/blog/contractor-payment-withdrawal-options-on-deel/"),
    (11, "rev_std_lim", "Revolut Estándar · cambio sin comisión al mes (EUR)", 1000, "#,##0", "Revolut · Comisiones plan Estándar (desde 1 sep. 2026)", "https://www.revolut.com/es-ES/legal/standard-fees/"),
    (12, "rev_std_fee", "Revolut Estándar · comisión por encima del límite (%)", 0.01, "0.00%", "Revolut · ídem", "https://www.revolut.com/es-ES/legal/standard-fees/"),
    (13, "rev_plus_lim", "Revolut Plus · cambio sin comisión al mes (EUR)", 3000, "#,##0", "Revolut · ídem (sección cambio de divisas)", "https://www.revolut.com/es-ES/legal/standard-fees/"),
    (14, "rev_plus_fee", "Revolut Plus · comisión por encima del límite (%)", 0.005, "0.00%", "Revolut · ídem", "https://www.revolut.com/es-ES/legal/standard-fees/"),
    (15, "rev_plus_price", "Revolut Plus · cuota (EUR/mes)", 3.99, "0.00", "Revolut · página del plan Plus", "https://www.revolut.com/es-ES/revolut-plus/"),
    (16, "rev_prem_price", "Revolut Premium · cuota (EUR/mes), sin límite de cambio", 9.99, "0.00", "Revolut · página del plan Premium", "https://www.revolut.com/es-ES/revolut-premium/"),
    (17, "rev_weekend", "Revolut Estándar · fin de semana (vie 17:00–dom 18:00 NY) (%)", 0.01, "0.00%", "Revolut · Comisiones plan Estándar", "https://www.revolut.com/es-ES/legal/standard-fees/"),
    (18, "rev_margin", "Revolut · margen de su tipo frente al medio (%) · MÍRALO EN LA APP", 0, "0.00%", "Tu app de Revolut: compara su tipo con el medio del momento", ""),
    (19, "pyr_fx", "Payoneer · convertir entre saldos (%)", 0.005, "0.00%", "Payoneer · Precios", "https://www.payoneer.com/es/about/pricing/"),
    (20, "bank_fee", "Tu banco · comisión por SWIFT entrante (EUR)", None, "0.00", "Tu banco: libro de tarifas", ""),
    (21, "bank_rate", "Tu banco · tipo que te aplica (EUR por USD)", None, "0.0000", "Tu banco: extracto del cobro", ""),
]
T = {k: f"Tarifas!$C${r}" for r, k, *_ in TARIFFS}

# ── Fills / estilos ───────────────────────────────────────
BLUE = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
CALC = PatternFill("solid", fgColor="F3F2F8")
BEST = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
EUR = '#,##0.00 "€"'
USDF = '#,##0.00 "USD"'
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX


def put(ws, ref, value, fill=None, fmt=None, bold=False):
    c = ws[ref]
    c.value = value
    c.border = BOX
    if fill is not None:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    return c


# Las rutas: (fila, nombre, cómo, fórmula de EUR recibidos)
def routes():
    ideal = "$C$6"
    return [
        (10, "ACH a Wise (o Deel → Wise) y convertir", "Recibir ACH gratis · convertir ≈0,31 %", f"=($C$4-{T['wise_ach']})*(1-{T['wise_fx']})*$C$5"),
        (11, "Wire/SWIFT a Wise y convertir", "6,11 USD por pago · convertir ≈0,31 %", f"=($C$4-{T['wise_wire']})*(1-{T['wise_fx']})*$C$5"),
        (12, "Deel → Revolut Estándar (entre semana)", "1.000 € sin comisión · 1 % el resto", f"={ideal}*(1-{T['rev_margin']})-MAX(0,{ideal}-{T['rev_std_lim']})*{T['rev_std_fee']}"),
        (13, "Deel → Revolut Plus (entre semana)", "3.000 € sin comisión · 0,5 % el resto · 3,99 €/mes", f"={ideal}*(1-{T['rev_margin']})-MAX(0,{ideal}-{T['rev_plus_lim']})*{T['rev_plus_fee']}-{T['rev_plus_price']}"),
        (14, "Deel → Revolut Premium (entre semana)", "Sin límite de cambio · 9,99 €/mes", f"={ideal}*(1-{T['rev_margin']})-{T['rev_prem_price']}"),
        (15, "Deel → Payoneer y convertir", "1 % de Deel · 0,5 % de conversión (+ retirada)", f"=$C$4*(1-{T['deel_pyr']})*(1-{T['pyr_fx']})*$C$5"),
        (16, "SWIFT directo a tu banco", "Comisión de recepción + tipo del banco", f'=IF(OR({T["bank_rate"]}="",{T["bank_fee"]}=""),"",$C$4*{T["bank_rate"]}-{T["bank_fee"]})'),
    ]


def py_routes():
    ideal = USD * MID
    return {
        10: (USD - 0) * (1 - 0.0031) * MID,
        11: (USD - 6.11) * (1 - 0.0031) * MID,
        12: ideal - max(0, ideal - 1000) * 0.01,
        13: ideal - max(0, ideal - 3000) * 0.005 - 3.99,
        14: ideal - 9.99,
        15: USD * 0.99 * 0.995 * MID,
    }


def check_against_ts():
    want = {m.group(1): float(m.group(2)) for m in re.finditer(r'key: "(\w+)",.*?cost: ([\d.]+)', TS)}
    keys = {"wise": 10, "wire": 11, "standard": 12, "plus": 13, "premium": 14, "payoneer": 15}
    got = {k: round(USD * MID - py_routes()[r], 2) for k, r in keys.items()}
    for k, v in got.items():
        assert abs(v - want[k]) < 0.01, f"{k}: hoja {v} != guion {want[k]}"
    return got


# Registro de ejemplo: 12 cobros (inventados) con tipos ilustrativos.
REGISTRO = [
    # fecha, cliente, moneda, importe, recibido EUR, vía, tipo medio del día
    (dt.date(2027, 2, 12), "Lumora Health Inc.", "USD", 4900, 4519.80, "ACH → Wise", 0.9253),
    (dt.date(2027, 2, 15), "Nordvik Studio AB", "EUR", 1200, 1200.00, "SEPA", 1),
    (dt.date(2027, 3, 12), "Lumora Health Inc.", "USD", 4900, 4531.10, "ACH → Wise", 0.9276),
    (dt.date(2027, 3, 15), "Nordvik Studio AB", "EUR", 1200, 1200.00, "SEPA", 1),
    (dt.date(2027, 4, 13), "Lumora Health Inc.", "USD", 4900, 4498.20, "Wire → Wise", 0.9240),
    (dt.date(2027, 4, 15), "Nordvik Studio AB", "EUR", 1200, 1200.00, "SEPA", 1),
]

# ── Calendario fiscal 2027 (informativo) ──────────────────
AEAT = {
    "130": "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G601.shtml",
    "303": "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml",
    "349": "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/GI28.shtml",
    "390": "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G412.shtml",
    "720": "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/GI34.shtml",
    "036": "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G322.shtml",
    "cal": "https://sede.agenciatributaria.gob.es/Sede/calendario-contribuyente.html",
}
CALENDAR = [
    # fecha, título, modelo, qué es, a quién aplica, fuente
    (dt.date(2027, 1, 25), "Domiciliación 4T 2026: 130 y 303 (orientativa)", "130/303", "Con domiciliación el plazo acaba unos días antes del fin de plazo: confirma el día exacto en la AEAT.", "Si domicilias", AEAT["303"]),
    (dt.date(2027, 2, 1), "4T 2026: modelo 130 (IRPF)", "130", "Pago fraccionado del IRPF del 4.º trimestre de 2026. Plazo 1–30 de enero; el 30 es sábado, pasa al lunes 1 de febrero.", "Autónomos en estimación directa sin retención en el 70 % de sus ingresos", AEAT["130"]),
    (dt.date(2027, 2, 1), "4T 2026: modelo 303 (IVA)", "303", "IVA del 4.º trimestre de 2026 (incluye casillas 59 y 120 de operaciones sin IVA).", "Autónomos sujetos a IVA", AEAT["303"]),
    (dt.date(2027, 2, 1), "4T 2026: modelo 349", "349", "Declaración recapitulativa de operaciones intracomunitarias del 4.º trimestre.", "Si facturas a empresas de otros países de la UE", AEAT["349"]),
    (dt.date(2027, 2, 1), "Resumen anual de IVA 2026: modelo 390", "390", "Resumen anual del IVA de 2026.", "Autónomos sujetos a IVA (salvo exoneración)", AEAT["390"]),
    (dt.date(2027, 3, 31), "Modelo 720 (bienes en el extranjero)", "720", "Declaración informativa de cuentas y bienes en el extranjero de 2026, plazo 1 enero–31 marzo.", "Si tus cuentas fuera de España superan 50.000 € en conjunto (o variaron más de 20.000 € desde la última)", AEAT["720"]),
    (dt.date(2027, 4, 15), "Domiciliación 1T 2027: 130 y 303", "130/303", "Último día para presentar con domiciliación.", "Si domicilias", AEAT["303"]),
    (dt.date(2027, 4, 20), "1T 2027: modelos 130, 303 y 349", "130/303/349", "Pagos e IVA del 1.er trimestre de 2027.", "Autónomos (349 solo con clientes UE)", AEAT["130"]),
    (dt.date(2027, 6, 30), "Renta 2026: fin de plazo (fecha habitual, confírmala)", "100", "Declaración de la Renta de 2026. La campaña suele ir de abril al 30 de junio; las fechas exactas salen en el calendario del contribuyente.", "Todas las personas obligadas", AEAT["cal"]),
    (dt.date(2027, 7, 15), "Domiciliación 2T 2027: 130 y 303", "130/303", "Último día para presentar con domiciliación.", "Si domicilias", AEAT["303"]),
    (dt.date(2027, 7, 20), "2T 2027: modelos 130, 303 y 349", "130/303/349", "Pagos e IVA del 2.º trimestre de 2027.", "Autónomos (349 solo con clientes UE)", AEAT["130"]),
    (dt.date(2027, 10, 15), "Domiciliación 3T 2027: 130 y 303", "130/303", "Último día para presentar con domiciliación.", "Si domicilias", AEAT["303"]),
    (dt.date(2027, 10, 20), "3T 2027: modelos 130, 303 y 349", "130/303/349", "Pagos e IVA del 3.er trimestre de 2027.", "Autónomos (349 solo con clientes UE)", AEAT["130"]),
    (dt.date(2028, 1, 25), "Domiciliación 4T 2027: 130 y 303", "130/303", "Último día para presentar con domiciliación.", "Si domicilias", AEAT["303"]),
    (dt.date(2028, 1, 31), "4T 2027: modelos 130, 303, 349 y 390", "130/303/349/390", "Plazo 1–30 de enero; el 30 es domingo, pasa al lunes 31.", "Autónomos", AEAT["130"]),
    (dt.date(2027, 1, 4), "Revisa el calendario oficial de 2027", "—", "La AEAT publica el calendario del contribuyente: comprueba estas fechas y añade las de tu caso.", "Todas", AEAT["cal"]),
]
assert len(CALENDAR) == 16


def build_xlsx():
    wb = Workbook()
    ws = wb.active
    ws.title = "Instrucciones"
    ws["A1"] = "Calculadora de cobros multidivisa · 45 MIN CHALLENGE · PRO"
    ws["A1"].font = TITLE
    lines = [
        "Caso de EJEMPLO inventado: Irene Sanz (Valencia), contractor de «Lumora Health Inc.» (EE. UU., 4.900 USD/mes) y de «Nordvik Studio AB» (Suecia, 1.200 €/mes).",
        "INFORMATIVO: no es asesoramiento financiero ni fiscal. Las tarifas cambian: revísalas en la pestaña Tarifas antes de decidir.",
        "",
        "Celdas amarillas = las rellenas tú. Celdas grises = fórmulas.",
        "1. Tarifas: cada tarifa con su fuente y la fecha de comprobación. Cámbiala si la tuya es distinta (p. ej. tu plan o tu banco).",
        "2. Calculadora: importe en USD y tipo medio del día → lo que recibes por cada ruta, coste por cobro, coste al año y puesto. Más abajo, «Mi último cobro».",
        "3. Registro: cada cobro con el tipo medio del día → tipo efectivo, coste y margen oculto.",
        "4. Trimestres: suma lo facturado por trimestre para las casillas 59 y 120 del modelo 303 y una estimación del modelo 130.",
        "5. Fuentes: enlaces oficiales.",
        "",
        "Coste de un cobro = comisiones visibles + (tipo medio − tipo aplicado) × importe.  Margen oculto = 1 − tipo aplicado / tipo medio.",
        f"Datos comprobados el {VERIFIED}.",
    ]
    for i, l in enumerate(lines, start=3):
        ws.cell(row=i, column=1, value=l).alignment = Alignment(wrap_text=True)
    ws.column_dimensions["A"].width = 140

    # ── Tarifas ──
    ws = wb.create_sheet("Tarifas")
    ws["A1"] = f"Tarifas (comprobadas el {VERIFIED})"
    ws["A1"].font = TITLE
    header(ws, 4, ["", "Concepto", "Valor", "Fuente", "URL"])
    for r, _k, label, val, fmt, src, url in TARIFFS:
        ws.cell(row=r, column=2, value=label).border = BOX
        put(ws, f"C{r}", val, INPUT, fmt)
        ws.cell(row=r, column=4, value=src).alignment = WRAP
        ws.cell(row=r, column=5, value=url)
    for col, w in zip("ABCDE", (3, 62, 12, 70, 60)):
        ws.column_dimensions[col].width = w

    # ── Calculadora ──
    ws = wb.create_sheet("Calculadora")
    ws["A1"] = "Calculadora · lo que te llega por cada ruta"
    ws["A1"].font = TITLE
    for col, w in zip("ABCDEFG", (3, 44, 46, 16, 14, 14, 9)):
        ws.column_dimensions[col].width = w
    ws["B4"], ws["B5"], ws["B6"], ws["B7"] = "Importe del cobro (USD)", "Tipo medio del día (EUR por 1 USD)", "Al tipo medio (EUR)", "Ruta elegida"
    put(ws, "C4", USD, INPUT, USDF)
    put(ws, "C5", MID, INPUT, "0.0000")
    put(ws, "C6", "=C4*C5", CALC, EUR, bold=True)
    put(ws, "C7", "ACH a Wise (o Deel → Wise) y convertir", INPUT)
    ws["D5"] = "Ejemplo: 0,9262 (conversor de Wise, 4 dic. 2026). Pon el del día."
    header(ws, 9, ["", "Ruta", "Cómo", "Recibes (EUR)", "Coste/cobro", "Coste/año", "Puesto"])
    names = []
    for r, name, how, formula in routes():
        names.append(name)
        ws.cell(row=r, column=2, value=name).border = BOX
        ws.cell(row=r, column=3, value=how).border = BOX
        put(ws, f"D{r}", formula, CALC, EUR)
        put(ws, f"E{r}", f'=IF(D{r}="","",$C$6-D{r})', CALC, EUR, bold=True)
        put(ws, f"F{r}", f'=IF(E{r}="","",E{r}*12)', CALC, EUR)
        put(ws, f"G{r}", f'=IF(E{r}="","",RANK(E{r},$E$10:$E$16,1))', CALC, "0")
    ws.conditional_formatting.add("G10:G16", CellIsRule(operator="equal", formula=["1"], fill=BEST, font=Font(bold=True, color="0B7A6B")))
    dv = DataValidation(type="list", formula1="=$B$10:$B$16")
    ws.add_data_validation(dv)
    dv.add("C7")
    ws["B17"] = "Revolut: solo si conviertes entre semana; pon en Tarifas!C18 la diferencia de su tipo con el medio. Las cuotas de plan cuentan enteras como coste."
    ws["B17"].alignment = WRAP
    ws.merge_cells("B17:G18")
    ws["B20"] = "Cuota fija frente a porcentaje: con Wise, una cuota de 9,99 €/mes sale a cuenta desde (USD/mes)"
    ws["B20"].alignment = WRAP
    put(ws, "D20", f"={T['rev_prem_price']}/($C$5*{T['wise_fx']})", CALC, USDF, bold=True)

    ws["B23"] = "MI ÚLTIMO COBRO"
    ws["B23"].font = Font(bold=True, color=BLUE)
    rows = [
        (24, "USD que envió el cliente", 4900, INPUT, USDF),
        (25, "EUR que te llegaron", 4498.20, INPUT, EUR),
        (26, "Tipo medio de ese día (EUR por USD)", 0.9240, INPUT, "0.0000"),
        (27, "Tipo efectivo (EUR recibidos / USD)", "=C25/C24", CALC, "0.0000"),
        (28, "Coste total frente al tipo medio (EUR)", "=C24*C26-C25", CALC, EUR),
        (29, "Coste (%)", "=C28/(C24*C26)", CALC, "0.00%"),
        (30, "Si se repite 12 veces al año (EUR)", "=C28*12", CALC, EUR),
    ]
    for r, k, v, fill, fmt in rows:
        ws.cell(row=r, column=2, value=k).border = BOX
        put(ws, f"C{r}", v, fill, fmt, bold=fill is CALC)
    ws["D24"] = "Ejemplo inventado: un wire de abril (6,11 USD de recepción + conversión)."

    # ── Registro ──
    ws = wb.create_sheet("Registro")
    ws["A1"] = "Registro de cobros · tipo real y coste"
    ws["A1"].font = TITLE
    cols = ["Fecha", "Cliente", "Moneda", "Importe", "EUR recibidos", "Vía", "Tipo medio del día", "Tipo efectivo", "Coste (EUR)", "Margen oculto"]
    header(ws, 3, cols)
    for col, w in zip("ABCDEFGHIJ", (12, 24, 9, 12, 14, 14, 14, 13, 12, 13)):
        ws.column_dimensions[col].width = w
    for i in range(12):
        r = 4 + i
        data = REGISTRO[i] if i < len(REGISTRO) else (None,) * 7
        for j, v in enumerate(data):
            c = put(ws, f"{'ABCDEFG'[j]}{r}", v, INPUT)
            c.number_format = DATE if j == 0 else ("#,##0.00" if j in (3, 4) else ("0.0000" if j == 6 else "General"))
        put(ws, f"H{r}", f'=IF(OR(D{r}="",E{r}=""),"",E{r}/D{r})', CALC, "0.0000")
        put(ws, f"I{r}", f'=IF(OR(D{r}="",E{r}="",G{r}=""),"",D{r}*G{r}-E{r})', CALC, "#,##0.00")
        put(ws, f"J{r}", f'=IF(OR(H{r}="",G{r}=""),"",1-H{r}/G{r})', CALC, "0.00%")
    put(ws, "H17", "Total coste", bold=True)
    put(ws, "I17", "=SUM(I4:I15)", CALC, "#,##0.00")
    dv = DataValidation(type="list", formula1='"USD,EUR,GBP"')
    ws.add_data_validation(dv)
    dv.add("C4:C15")

    # ── Trimestres ──
    ws = wb.create_sheet("Trimestres")
    ws["A1"] = "Trimestres 2027 · lo que lleva tu gestoría (estimación informativa)"
    ws["A1"].font = TITLE
    ws.column_dimensions["A"].width = 52
    for col in "BCDE":
        ws.column_dimensions[col].width = 15
    header(ws, 3, ["Concepto", "1T", "2T", "3T", "4T"])
    tri = [
        (4, "Facturado a empresas de fuera de la UE (EUR, casilla 120)", [3 * round(4900 * 0.9262, 2), None, None, None], INPUT),
        (5, "Facturado a empresas de la UE (EUR, casilla 59 y modelo 349)", [3600, None, None, None], INPUT),
        (6, "Facturado en España con IVA (base, EUR)", [0, None, None, None], INPUT),
        (7, "Gastos deducibles del trimestre (EUR)", [1200 + 180 + 300, None, None, None], INPUT),
    ]
    for r, k, vals, fill in tri:
        ws.cell(row=r, column=1, value=k).border = BOX
        for j, v in enumerate(vals):
            put(ws, f"{'BCDE'[j]}{r}", v, fill, "#,##0.00")
    calc = [
        (9, "Ingresos del trimestre", "={c}4+{c}5+{c}6"),
        (10, "Rendimiento neto del trimestre", "={c}9-{c}7"),
        (11, "Rendimiento neto acumulado del año", None),
        (12, "Pago fraccionado acumulado (20 %)", "=MAX(0,{c}11*0.2)"),
        (13, "Modelo 130 a ingresar este trimestre (estimación)", None),
    ]
    for r, k, f in calc:
        ws.cell(row=r, column=1, value=k).border = BOX
        for j, c in enumerate("BCDE"):
            if r == 11:
                f2 = "=B10" if c == "B" else f"={'BCDE'[j - 1]}11+{c}10"
            elif r == 13:
                f2 = "=B12" if c == "B" else f"=MAX(0,{c}12-SUM($B$13:{'BCDE'[j - 1]}13))"
            else:
                f2 = f.format(c=c)
            put(ws, f"{c}{r}", f2, CALC, "#,##0.00", bold=r == 13)
    ws["A15"] = ("Estimación simplificada: el 130 real resta también las retenciones soportadas y puede tener deducciones. "
                 "Los importes en USD se pasan a euros con el tipo del BCE del día de cada factura. Confírmalo con tu gestoría.")
    ws["A15"].alignment = WRAP
    ws.merge_cells("A15:E17")

    # ── Fuentes ──
    ws = wb.create_sheet("Fuentes")
    ws["A1"] = f"Fuentes (comprobadas el {VERIFIED})"
    ws["A1"].font = TITLE
    header(ws, 3, ["Dato", "URL"])
    src = [
        ("Wise: recibir USD (ACH gratis; wire/SWIFT 6,11 USD)", "https://wise.com/es/pricing/receive"),
        ("Wise: calculadora de envío y conversión", "https://wise.com/es/pricing/send-money"),
        ("Wise: conversor y tipo medio", "https://wise.com/es/currency-converter/usd-to-eur-rate"),
        ("Revolut: comisiones del plan Estándar (cambio, límites, fin de semana)", "https://www.revolut.com/es-ES/legal/standard-fees/"),
        ("Revolut: plan Plus (3,99 €/mes)", "https://www.revolut.com/es-ES/revolut-plus/"),
        ("Revolut: plan Premium (9,99 €/mes)", "https://www.revolut.com/es-ES/revolut-premium/"),
        ("Deel: opciones de retirada para contractors (22 jul. 2026)", "https://www.deel.com/blog/contractor-payment-withdrawal-options-on-deel/"),
        ("Payoneer: precios", "https://www.payoneer.com/es/about/pricing/"),
        ("BCE: tipos de cambio de referencia del euro", "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"),
        ("AEAT: modelo 130", AEAT["130"]),
        ("AEAT: modelo 303 (instrucciones: casillas 59 y 120)", AEAT["303"]),
        ("AEAT: modelo 349", AEAT["349"]),
        ("AEAT: modelo 390", AEAT["390"]),
        ("AEAT: modelo 720", AEAT["720"]),
        ("AEAT: modelo 036 (alta y ROI)", AEAT["036"]),
        ("AEAT: calendario del contribuyente", AEAT["cal"]),
        ("Ley 37/1992 del IVA (art. 69, reglas de localización)", "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740"),
        ("Reglamento de facturación, RD 1619/2012 (moneda de la factura)", "https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696"),
        ("VIES: comprobar un NIF-IVA", "https://ec.europa.eu/taxation_customs/vies/"),
    ]
    for i, (k, u) in enumerate(src, start=4):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=u)
    ws.column_dimensions["A"].width = 70
    ws.column_dimensions["B"].width = 100

    path = OUT / "calculadora-cobros-multidivisa.xlsx"
    wb.save(path)
    return path


def verify_xlsx(path):
    wb = load_workbook(path)
    ws = wb["Calculadora"]
    for r, *_ in routes():
        assert str(ws[f"D{r}"].value).startswith("="), r
    tar = wb["Tarifas"]
    assert tar["C6"].value == 6.11 and tar["C11"].value == 1000
    return {r: round(USD * MID - v, 2) for r, v in py_routes().items()}


# ── Calendario ───────────────────────────────────────────
def build_ics():
    stamp = "20261204T090000Z"
    out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE cobra-multidivisa//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Impuestos 2027 (informativo)"]

    def esc(s):
        return s.replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")

    for i, (d, title, model, what, who, url) in enumerate(CALENDAR):
        end = d + dt.timedelta(days=1)
        days = 10 if "Domiciliación" in title else 5
        desc = f"{what}\nA quién aplica: {who}.\nFicha oficial: {url}\nInformativo (45 MIN CHALLENGE · ActiveXRemote): comprueba la fecha en el calendario del contribuyente de la AEAT y confírmalo con tu gestoría."
        out += [
            "BEGIN:VEVENT",
            f"UID:cobra-multidivisa-2027-{i:02d}@activexremote",
            f"DTSTAMP:{stamp}",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"DTEND;VALUE=DATE:{end:%Y%m%d}",
            f"SUMMARY:{esc(title)}",
            f"DESCRIPTION:{esc(desc)}",
            f"URL:{url}",
            "TRANSP:TRANSPARENT",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{esc(title)}",
            f"TRIGGER:-P{days}D",
            "END:VALARM",
            "END:VEVENT",
        ]
    out.append("END:VCALENDAR")
    def fold(line):
        b = line.encode("utf-8")
        parts = []
        while len(b) > 74:
            cut = 74
            while (b[cut] & 0xC0) == 0x80:
                cut -= 1
            parts.append(b[:cut].decode("utf-8"))
            b = b[cut:]
        parts.append(b.decode("utf-8"))
        return "\r\n ".join(parts)

    path = OUT / "calendario-fiscal-2027.ics"
    path.write_text("\r\n".join(fold(l) for l in out) + "\r\n", encoding="utf-8")
    return path


def build_csv():
    path = OUT / "calendario-fiscal-2027.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Día", "Plazo", "Modelo", "Qué es", "A quién aplica", "Ficha oficial"])
        dias = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
        for d, title, model, what, who, url in sorted(CALENDAR):
            w.writerow([d.strftime("%d/%m/%Y"), dias[d.weekday()], title, model, what, who, url])
    return path


# ── Word ─────────────────────────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths=None, size=9.5):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(size)
        shade(c, BLUE)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(size)
    if widths:
        for row in t.rows:
            for i, w in enumerate(widths):
                row.cells[i].width = Cm(w)
    doc.add_paragraph()
    return t


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]
    c.text = ""
    r = c.paragraphs[0].add_run(text)
    r.font.size = Pt(9.5)
    shade(c, fill)
    doc.add_paragraph()


def base_doc():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)
    return doc


def invoice(doc, number, client, client_tax, concept, amount, cur, mention, payment):
    h = doc.add_heading(f"FACTURA / INVOICE  Nº {number}", 1)
    table(doc, ["Emisor / From", "Cliente / Bill to"], [
        ("Irene Sanz Ortega [TUS DATOS]\nNIF [12345678Z] · NIF-IVA ES[12345678Z]\n[Dirección], Valencia, España\n[email]", f"{client}\n{client_tax}\n[Dirección del cliente]"),
    ], widths=[8.3, 8.3])
    table(doc, ["Fecha de factura / Invoice date", "Vencimiento / Due date", "Moneda / Currency"], [("31/01/2027", "15/02/2027 (Net 15)", cur)], widths=[5.5, 5.5, 5.5])
    table(doc, ["Concepto / Description", "Cantidad / Qty", "Precio / Price", "Importe / Amount"], [
        (concept, "1", amount, amount),
        ("Base imponible / Subtotal", "", "", amount),
        ("IVA / VAT", "", "", "0,00"),
        ("TOTAL", "", "", f"{amount} {cur}"),
    ], widths=[8, 2, 3.2, 3.4])
    if cur == "USD":
        note(doc, "Contravalor en euros / EUR equivalent: 4.900,00 USD × [tipo de referencia del BCE del 31/01/2027] = [importe] EUR", "ECEBFF")
    note(doc, mention)
    p = doc.add_paragraph()
    p.add_run("Forma de pago / Payment details: ").bold = True
    p.add_run(payment)
    doc.add_paragraph()


def build_invoice():
    doc = base_doc()
    doc.add_heading("Plantilla de factura para clientes extranjeros", 0)
    note(doc, "Ejemplo INVENTADO (Lumora Health Inc. y Nordvik Studio AB son ficticias). Sustituye todo lo que va [entre corchetes]. "
         "Informativo: confirma las menciones con tu gestoría la primera vez. Numeración correlativa por serie (2027-001, 2027-002…).", "FDECEA")
    invoice(doc, "2027-001", "Lumora Health Inc.", "EIN [xx-xxxxxxx] · Wilmington, Delaware, EE. UU. / USA", "Product design services – January 2027 / Servicios de diseño de producto – enero 2027", "4.900,00", "USD",
            "Operación no sujeta a IVA por aplicación de las reglas de localización (art. 69 de la Ley 37/1992). / Not subject to Spanish VAT (place-of-supply rules).",
            "ACH (USD) · Account holder [titular] · Routing number (ACH) [9 dígitos] · Account number [número] · Account type: Checking. Please do not change these details based on an email alone.")
    doc.add_page_break()
    invoice(doc, "2027-002", "Nordvik Studio AB", "VAT SE[número]01 (comprobado en VIES el [fecha]) · Estocolmo, Suecia / Sweden", "Diseño de producto – enero 2027 / Product design – January 2027", "1.200,00", "EUR",
            "Inversión del sujeto pasivo (art. 196 de la Directiva 2006/112/CE). / Reverse charge: VAT to be accounted for by the recipient.",
            "Transferencia SEPA · IBAN [tu IBAN en EUR] · BIC [BIC]")
    doc.add_heading("Campos obligatorios (resumen)", 1)
    for s in ["Número y serie correlativos, y fecha de expedición.", "Tus datos y NIF (y NIF-IVA si operas con la UE); datos del cliente y su número fiscal.", "Descripción, base, tipo de IVA y cuota (o la mención de por qué no lleva IVA).",
              "Si facturas en otra moneda: los importes con efecto fiscal se expresan también en euros (tipo del BCE del devengo, RD 1619/2012).", "Datos de pago claros y vencimiento."]:
        doc.add_paragraph(s, style="List Bullet")
    path = OUT / "plantilla-factura-cliente-extranjero.docx"
    doc.save(path)
    return path


def build_guide():
    doc = base_doc()
    doc.add_heading("Cobrar en dólares y tu calendario fiscal", 0)
    note(doc, f"Guía INFORMATIVA (45 MIN CHALLENGE · PRO). No es asesoramiento financiero ni fiscal. Tarifas comprobadas el {VERIFIED} en las páginas oficiales de Wise, Revolut, Deel y Payoneer; "
         "fiscalidad según las fichas de la AEAT. Todo cambia: compruébalo antes de decidir y confírmalo con tu gestoría.")

    doc.add_heading("1. El coste real de un cobro", 1)
    doc.add_paragraph("Coste = comisiones visibles + (tipo medio − tipo aplicado) × importe. Margen oculto = 1 − tipo aplicado / tipo medio.")
    doc.add_paragraph("El tipo medio (mid-market) lo ves en el conversor de Wise o en los tipos de referencia del BCE (uno al día, cada día laborable). "
                      "Ejemplo ilustrativo con un banco inventado: 4.900 USD «sin comisiones» a 0,9030 en vez de 0,9262 = 113,68 € menos (2,5 %).")

    doc.add_heading("2. Rutas para 4.900 USD (caso de ejemplo, tipo medio 0,9262)", 1)
    res = py_routes()
    names = {10: "ACH a Wise (o Deel → Wise) y convertir", 11: "Wire/SWIFT a Wise y convertir", 12: "Deel → Revolut Estándar (entre semana)", 13: "Deel → Revolut Plus (entre semana)", 14: "Deel → Revolut Premium (entre semana)", 15: "Deel → Payoneer y convertir"}
    ideal = USD * MID
    rows = sorted(((names[r], f"{v:,.2f} €".replace(",", "X").replace(".", ",").replace("X", "."), f"{ideal - v:,.2f} €".replace(",", "X").replace(".", ",").replace("X", ".")) for r, v in res.items()), key=lambda x: float(x[2].replace(" €", "").replace(".", "").replace(",", ".")))
    table(doc, ["Ruta", "Recibes", "Coste por cobro"], rows, widths=[9, 3.5, 3.5])
    doc.add_paragraph("Revolut solo sale así si conviertes entre semana y si su tipo coincide con el medio: compruébalo en la app. Las cuotas de plan se cuentan enteras como coste.")

    doc.add_heading("3. Recibir en USD: ACH frente a SWIFT", 1)
    table(doc, ["Vía", "Wise (recibir)", "Cuándo"], [
        ("ACH (transferencia local de EE. UU.)", "Gratis", "Siempre que el cliente pueda: pídela"),
        ("Wire doméstico o SWIFT", "6,11 USD por pago", "Solo si el cliente no puede enviar ACH"),
    ], widths=[6, 4, 6.5])
    doc.add_paragraph("Fuente: wise.com/es/pricing/receive. Abrir la cuenta y mantener saldos es gratis; la tarjeta tiene un pago único de 7 EUR.")

    doc.add_heading("4. Si te pagan por Deel", 1)
    table(doc, ["Método de retirada", "Coste para ti (según Deel)", "Plazo"], [
        ("Wise", "Sin comisión de retirada de Deel (pueden aplicar comisiones de Wise)", "≤ 1 día hábil"),
        ("Revolut (solo USD)", "Sin comisión de retirada", "≤ 1 día hábil"),
        ("Transferencia local", "Sin coste para la persona contractor; si cambias de moneda, se aplica tipo de cambio", "1–5 días hábiles"),
        ("PayPal (solo USD)", "2,5 % (mín. 0,25 USD)", "≤ 1 día hábil"),
        ("Payoneer (solo USD)", "1 %", "≤ 1 día hábil"),
        ("Tarjeta instantánea (fuera de EE. UU.)", "2 %, retirada mínima 5 USD, tope 15 USD, más el cambio", "Al momento"),
        ("SWIFT internacional", "Comisiones de bancos intermediarios imprevisibles", "5–7 días hábiles"),
    ], widths=[4.5, 8.5, 3.5])
    doc.add_paragraph("Fuente: Deel, «contractor payment withdrawal options», actualizado el 22 jul. 2026. La cuenta de destino tiene que estar a tu nombre. Comprueba siempre el importe en tu pantalla de retirada antes de confirmar.")

    doc.add_heading("5. Revolut: límites de cambio", 1)
    table(doc, ["Plan", "Cuota", "Cambio sin comisión al mes (entre semana)", "Por encima"], [
        ("Estándar", "Gratis", "1.000 €", "1 %"), ("Plus", "3,99 €/mes", "3.000 €", "0,5 %"), ("Premium", "9,99 €/mes", "Sin límite", "—"), ("Metal / Ultra", "Ver web", "Sin límite", "—"),
    ], widths=[3.5, 3, 6, 3])
    doc.add_paragraph("Fin de semana (de las 17:00 del viernes a las 18:00 del domingo, hora de Nueva York; en España, de las 23:00 del viernes a las 00:00 del lunes): 1 % en el plan Estándar. "
                      "Fuente: Comisiones de la cuenta de pago (plan Estándar), en vigor desde el 1 sep. 2026. Revolut usa su propio tipo de cambio.")

    doc.add_heading("6. IVA de tus servicios al extranjero", 1)
    table(doc, ["Cliente", "Factura", "Modelo 303", "Otros"], [
        ("Empresa fuera de la UE (p. ej. EE. UU.)", "Sin IVA: no sujeta por reglas de localización (art. 69 Ley 37/1992)", "Casilla 120", "—"),
        ("Empresa de otro país de la UE", "Sin IVA: inversión del sujeto pasivo; NIF-IVA de las dos partes", "Casilla 59", "Modelo 349 y alta previa en el ROI (modelo 036)"),
        ("Particular o empresa en España", "Con IVA", "Casillas de IVA devengado", "—"),
    ], widths=[4, 6, 2.8, 3.8])
    doc.add_paragraph("Casillas según las instrucciones oficiales del modelo 303 (AEAT). Comprueba el NIF-IVA de clientes UE en VIES.")

    doc.add_heading("7. IRPF: el modelo 130", 1)
    doc.add_paragraph("Los clientes extranjeros sin establecimiento en España no te practican retención. Por eso presentas el 130 cada trimestre: el 20 % del rendimiento neto acumulado del año, menos los pagos de trimestres anteriores (y las retenciones, si las hay). "
                      "No estás obligada si al menos el 70 % de los ingresos de tu actividad del año anterior tuvieron retención (instrucciones del modelo 130, AEAT).")

    doc.add_heading("8. Calendario 2027", 1)
    table(doc, ["Fecha", "Plazo", "Modelo"], [(d.strftime("%d/%m/%Y"), t, m) for d, t, m, *_ in sorted(CALENDAR)], widths=[2.6, 11, 3])
    doc.add_paragraph("Trimestres: del 1 al 20 de abril, julio y octubre; el 4.º, del 1 al 30 de enero. Si el último día es inhábil, pasa al siguiente hábil. Con domiciliación, el plazo acaba antes (hasta el 15; en enero, el 25). "
                      "Renta: la campaña suele ir de abril al 30 de junio; la AEAT publica las fechas exactas. Verifactu (facturación verificable): su obligatoriedad se ha aplazado varias veces; comprueba la fecha vigente en la sede de la AEAT.")

    doc.add_heading("9. Modelo 720", 1)
    doc.add_paragraph("Si a 31 de diciembre, o en el saldo medio del último trimestre, tus cuentas en entidades fuera de España suman más de 50.000 €, presentas el modelo 720 del 1 de enero al 31 de marzo (y de nuevo si varían más de 20.000 €). "
                      "Pista: el país de cada cuenta lo dicen las dos primeras letras de su IBAN. Confírmalo con tu gestoría.")

    doc.add_heading("10. Preguntas para tu gestoría", 1)
    for s in ["¿Cómo tratamos las diferencias de cambio entre la fecha de la factura y la del cobro?", "¿Me conviene darme de alta en el ROI ya, aunque solo tenga un cliente UE?", "¿Algún gasto de mis cuentas o comisiones de cambio es deducible?", "¿Me aplica el modelo 720 con mis saldos?", "¿Qué software de facturación uso para cumplir con Verifactu cuando sea obligatorio?"]:
        doc.add_paragraph(s, style="List Number")
    path = OUT / "guia-cobros-y-fiscalidad.docx"
    doc.save(path)
    return path


def build_emails():
    md = f"""# Emails para tus clientes (45 MIN CHALLENGE · PRO)

Ejemplo inventado: Lumora Health Inc. Cambia los [corchetes] por tus datos.
Regla de seguridad: los datos bancarios se confirman siempre por una segunda vía (llamada o plataforma), nunca solo por email.

## 1. Pedir el pago por ACH
```
{CLIENT_EMAIL}
```

## 2. Cambio de datos bancarios (con verificación)
```
Subject: Change of payment details – please verify by phone

Hi [Name],

I've opened a new USD account and would like future invoices paid there.
For security, please don't update anything based on this email alone: I'll call you on [date/time] from my usual number to confirm the new details,
or you can confirm them in [Deel / your payments portal].
The new details will also appear on my next invoice (2027-00X).

Thanks,
[Your name]
```

## 3. Pedir que el pago vaya por Deel
```
Subject: Paying invoices through Deel

Hi [Name],

Since you already use Deel for other contractors, could my monthly payment go through Deel as well?
I'd withdraw in USD to my own account, which avoids wire fees on both sides.

Thanks,
[Your name]
```

## 4. Recordatorio de factura vencida
```
Subject: Invoice 2027-00X – payment reminder

Hi [Name],

A quick reminder that invoice 2027-00X (USD [amount]) was due on [date].
Could you let me know when the payment is scheduled? Payment details (ACH) are on the invoice.

Thanks,
[Your name]
```

## Versión en español del email 1
```
Asunto: Nuevos datos de pago – ACH (USD)

Hola, [Nombre]:

A partir de la próxima factura, ¿podéis pagarme por ACH a estos datos en USD (sin wire ni SWIFT)?
Titular: [Tu nombre] · Banco: [el que indique tu cuenta] · ACH routing: [9 dígitos] · Cuenta: [número] · Tipo: Checking.
Te lo confirmo también por teléfono: no aceptéis cambios de datos solo por email.

Gracias,
[Tu nombre]
```

## Prompt para auditar un cobro (Claude o ChatGPT)
```
{PROMPT_AUDIT}
```
"""
    path = OUT / "emails-instrucciones-de-pago.md"
    path.write_text(md, encoding="utf-8")
    return path


if __name__ == "__main__":
    got = check_against_ts()
    files = [build_xlsx(), build_ics(), build_csv(), build_invoice(), build_guide(), build_emails()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print("\nCoste por cobro (hoja = guion):", got)
    print("Comprobación de la hoja:", verify_xlsx(OUT / "calculadora-cobros-multidivisa.xlsx"))
    for d, title, *_ in sorted(CALENDAR):
        assert d.weekday() < 5, (d, title)
    print(f"Calendario: {len(CALENDAR)} eventos, todos en día laborable.")
