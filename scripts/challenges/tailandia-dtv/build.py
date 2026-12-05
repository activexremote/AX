#!/usr/bin/env python3
"""
Genera los descargables del challenge «Tailandia: DTV, el visado de 5 años
para nómadas, y la regla de remesas» (línea GLOBAL) en
private/challenges/tailandia-dtv/.

    python3 scripts/challenges/tailandia-dtv/build.py

Caso de EJEMPLO, inventado: Leo Arranz (desarrollo web freelance, pasaporte
español, Barcelona → Chiang Mai desde el 01/03/2027) y sus clientes
ficticios. El tipo de cambio EUR/THB de 37 es un EJEMPLO, no un dato.

Datos comprobados el 4 de diciembre de 2026 en fuentes oficiales (pestaña
Fuentes). Es información general, no asesoramiento.

Archivos:
  1. costes-plazos-dtv.xlsx            10 pestañas con fórmulas.
  2. guia-senior-dtv-tailandia.docx    Guía senior con fuentes.
  3. documentos-modelo-dtv.zip         Checklist y modelos editables (.md y .docx).
  4. calendario-obligaciones-dtv.ics   Calendario con avisos.
  5. calendario-obligaciones-dtv.csv   El mismo calendario en tabla.
  6. prompts-asesores-dtv.md           Cinco prompts.
"""

from __future__ import annotations

import csv
import datetime as dt
import io
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "tailandia-dtv"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
LLEGADA = dt.date(2027, 3, 1)
SALIDA_ES = dt.date(2026, 12, 1)  # inicio del plan

# ── Datos comprobados ─────────────────────────────────────
FUENTES = [
    ("Embajada de Tailandia en Madrid · DTV (actualizada el 22-9-2026)", "https://madrid.thaiembassy.org/en/publicservice/dtv?cate=5d7ce71215e39c3e04000520"),
    ("Thai e-Visa (solicitud oficial)", "https://www.thaievisa.go.th/"),
    ("MFA Tailandia · infografía DTV (validez, estancia, prórroga, tasa)", "https://image.mfa.go.th/mfa/0/xJ3BrCz2xe/DTV_Infographic.pdf"),
    ("MFA Tailandia · requisitos DTV de la misión de Tokio (3 meses de extractos, antecedentes)", "https://image.mfa.go.th/mfa/0/RzaiZWKBzF/consular/Visa/18.Destination_Thailand_Visa_(DTV).pdf.pdf"),
    ("Revenue Department · guía de ingresos del extranjero y crédito fiscal (nov. 2025)", "https://www.rd.go.th/fileadmin/user_upload/porphor/GuideTaxFromAbroad_EN.pdf"),
    ("Revenue Department · orden P.161/2566", "https://www.rd.go.th/fileadmin/user_upload/kormor/newlaw/dn161A.pdf"),
    ("Revenue Department · orden P.162/2566", "https://www.rd.go.th/fileadmin/user_upload/kormor/newlaw/dn162A.pdf"),
    ("Revenue Department · impuesto sobre la renta (tramos, residencia, plazos)", "https://www.rd.go.th/english/6045.html"),
    ("Revenue Department · e-Filing", "https://efiling.rd.go.th/"),
    ("BOI · guía de Inmigración (prórroga TM.7: 1.900 THB)", "https://www.boi.go.th/upload/content/7.%20Learning%20on%20Immigration%20Regulations%20of%20Thailand_5e270c1d4439e.pdf"),
    ("Inmigración · aviso de 90 días en línea (TM47)", "https://tm47.immigration.go.th/tm47/#/login"),
    ("Convenio España–Tailandia, BOE 9-10-1998 (BOE-A-1998-23417)", "https://www.boe.es/buscar/act.php?id=BOE-A-1998-23417"),
    ("Hacienda · convenios de doble imposición y textos sintéticos (MLI)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx"),
    ("Ley 35/2006 del IRPF (art. 8 y 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("AEAT · modelo 030 (cambio de domicilio)", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G322.shtml"),
    ("Ministerio de Justicia · certificado de antecedentes penales", "https://sede.mjusticia.gob.es/es/tramites/certificado-antecedentes"),
    ("Genki Traveler (precio publicado)", "https://genki.world/products/explorer"),
    ("SafetyWing Nomad Insurance (precio publicado)", "https://safetywing.com/nomad-insurance"),
]

TRAMOS = [(0, 150000, 0), (150000, 300000, 5), (300000, 500000, 10), (500000, 750000, 15), (750000, 1000000, 20), (1000000, 2000000, 25), (2000000, 4000000, 30), (4000000, None, 35)]

# días respecto a la llegada, fase, tarea, país, responsable, fuente
CRONO = [
    (-90, "Decide", "Supuestos y fondos en la hoja; categoría y misión elegidas.", "ES", "Tú", "Hoja · Supuestos"),
    (-85, "Papeles", "Pide el certificado de antecedentes penales en línea.", "ES", "Tú", "Ministerio de Justicia"),
    (-85, "Papeles", "Pide certificado de saldo y descarga 3 meses de extractos.", "ES", "Banco / Wise", "Embajada en Madrid · MFA"),
    (-80, "Papeles", "Carta de cliente firmada + contrato o portfolio.", "ES", "Cliente", "Embajada en Madrid"),
    (-78, "Papeles", "Escanea todo: JPG o PDF de menos de 3 MB por archivo.", "ES", "Tú", "Thai e-Visa"),
    (-75, "Papeles", "Escribe a la embajada si dudas de traducción o legalización del certificado.", "ES", "Tú", "Embajada en Madrid"),
    (-52, "Solicitud", "Cuenta en Thai e-Visa, solicitud DTV con Madrid como misión y tasa pagada.", "ES", "Tú", "Thai e-Visa"),
    (-45, "Solicitud", "Revisa el correo cada dos días: si piden algo, contesta en 48 h.", "ES", "Tú", "Embajada en Madrid"),
    (-30, "España", "Consulta con asesoría fiscal colegiada: residencia, 030, autónomos e IVA.", "ES", "Asesoría ES", "LIRPF art. 9"),
    (-25, "Dinero", "Separa saldo A (ahorros de años sin residencia TH) y saldo B; guarda extractos de cierre.", "ES", "Tú", "RD P.161/2566"),
    (-20, "Salud", "Contrata el seguro con inicio el día de llegada.", "ES", "Tú", "Genki / SafetyWing"),
    (-7, "Viaje", "Imprime la aprobación del DTV y lleva copias de fondos y seguro.", "ES", "Tú", "Thai e-Visa"),
    (0, "Llegada", "Entrada con DTV: estancia de 180 días (cuenta el día de entrada).", "TH", "Tú", "MFA"),
    (1, "Llegada", "TM30: quien te aloja comunica tu dirección (24 h). Pide el resguardo.", "TH", "Alojamiento", "Inmigración"),
    (14, "Asienta", "Consulta con asesoría tailandesa: número fiscal, remesas y declaración.", "TH", "Asesoría TH", "Revenue Department"),
    (89, "90 días", "Primer aviso de 90 días (TM47), normalmente en persona.", "TH", "Tú", "Inmigración"),
    (161, "Estancia", "Decide: salir antes del día 180 o pedir la prórroga (TM.7, 1.900 THB).", "TH", "Tú", "BOI · Inmigración"),
    (179, "Estancia", "Último día permitido de la estancia 1 (si no prorrogas).", "TH", "Tú", "MFA"),
]

# Estancias del caso
ESTANCIAS = [(dt.date(2027, 3, 1), dt.date(2027, 8, 9)), (dt.date(2027, 8, 31), dt.date(2028, 2, 26))]

OBLIGACIONES = [
    (dt.date(2027, 1, 8), "Solicitud DTV en Thai e-Visa (misión: Madrid)", "ES", "Thai e-Visa"),
    (dt.date(2027, 2, 1), "Asesoría fiscal en España: residencia, modelo 030, autónomos e IVA", "ES", "AEAT · LIRPF"),
    (dt.date(2027, 3, 1), "Llegada a Tailandia con DTV (estancia 1)", "TH", "MFA"),
    (dt.date(2027, 3, 2), "Resguardo del TM30 de tu alojamiento", "TH", "Inmigración"),
    (dt.date(2027, 5, 29), "Aviso de 90 días (TM47) · estancia 1", "TH", "Inmigración"),
    (dt.date(2027, 8, 9), "Salida a España (antes del último día, 27/08)", "TH", "MFA"),
    (dt.date(2027, 8, 27), "Último día permitido de la estancia 1 (si no hubieras salido)", "TH", "MFA"),
    (dt.date(2027, 8, 31), "Entrada 2 con el mismo DTV: nuevo reloj de 180 días", "TH", "MFA"),
    (dt.date(2027, 11, 28), "Aviso de 90 días (TM47) · estancia 2", "TH", "Inmigración"),
    (dt.date(2027, 12, 31), "Cierre de año: extractos de saldo A y saldo B guardados en PDF", "TH/ES", "RD P.161/2566"),
    (dt.date(2028, 2, 26), "Último día permitido de la estancia 2: sal o pide prórroga antes", "TH", "MFA"),
    (dt.date(2028, 3, 31), "Declaración tailandesa de 2027 (último día de marzo) si remitiste ingresos de 2027", "TH", "Revenue Department"),
    (dt.date(2028, 4, 1), "España: confirma con tu asesoría si debes declarar el IRPF de 2027 (campaña abril–junio)", "ES", "AEAT"),
    (dt.date(2031, 12, 1), "El DTV caduca a los 5 años de su emisión: revisa la fecha exacta en tu visado", "TH", "MFA"),
]

ALTERNATIVAS = [
    # opción, requisito clave, duración, puntuaciones 1–5: legal, fiscal, coste, flexibilidad, trámite
    ("DTV (workcation)", "500.000 THB en fondos y prueba de trabajo remoto para fuera", "5 años · 180 días por entrada + 1 prórroga", (5, 3, 5, 5, 4)),
    ("LTR · Work-from-Thailand Professional", "Requisitos de ingresos y empleador más altos: confírmalos en ltr.boi.go.th", "Hasta 10 años (confírmalo)", (5, 3, 2, 4, 2)),
    ("Entrada sin visado (estancias cortas)", "Días permitidos según nacionalidad: confírmalos (cambiaron en 2026 según varias fuentes)", "Corta", (2, 4, 5, 2, 5)),
    ("Malasia · DE Rantau Nomad Pass", "Umbral de ingresos y requisitos: confírmalos en mdec.my", "Hasta 12 meses + renovación (confírmalo)", (4, 3, 4, 3, 3)),
]
PESOS = [("Legal", 30), ("Fiscal", 20), ("Coste", 15), ("Flexibilidad", 20), ("Trámite", 15)]

# ── Estilos ───────────────────────────────────────────────
TEAL = "0F5F58"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=TEAL)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=TEAL)
NOTE = Font(italic=True, size=9, color="6C6880")
LINK = Font(color="1A73E8", underline="single")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
EUR = '#,##0 "€"'
THB = '#,##0 "THB"'
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col=2):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = CENTER
        c.border = BOX


def title(ws, text, sub):
    ws["B1"] = text
    ws["B1"].font = TITLE
    ws["B2"] = sub
    ws["B2"].font = NOTE


def widths(ws, ws_widths):
    for col, w in ws_widths.items():
        ws.column_dimensions[col].width = w


def cell(ws, ref, value, fill=None, fmt=None, bold=False, wrap=False):
    c = ws[ref]
    c.value = value
    c.border = BOX
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    if wrap:
        c.alignment = WRAP
    return c


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ─────────────────────────────────────
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Tailandia · DTV: costes, plazos, estancias y remesas", f"45 MIN CHALLENGE · GLOBAL · ActiveXRemote · datos comprobados el {VERIFIED}")
    lines = [
        "CASO DE EJEMPLO INVENTADO: Leo Arranz (desarrollo web freelance, pasaporte español, Barcelona → Chiang Mai desde el 01/03/2027). Cambia cada dato amarillo por los tuyos.",
        "El tipo de cambio EUR/THB de 37 es un EJEMPLO. Pon el del día (Wise o tu banco): todos los importes en THB dependen de él.",
        "Información general, no asesoramiento. El DTV cambió el 31-8-2026 y la fiscalidad de remesas puede cambiar: comprueba cada cifra en su fuente (pestaña Fuentes) y consulta con asesorías fiscales de España y de Tailandia.",
        "",
        "CÓMO SE USA",
        "1. Supuestos: pasaporte, residencia, categoría, ahorros, cambio del día, ingresos, llegada, remesa y precio de tu seguro.",
        "2. Costes: año 1 y años siguientes. Lo amarillo sin cifra es «presupuesto» o «confírmalo»: la hoja no inventa precios.",
        "3. Cronograma: el plan día a día desde D-90 hasta el día 179 de tu primera estancia, con fechas calculadas desde tu llegada.",
        "4. Estancias: una fila por entrada. Calcula el último día permitido (entrada + 179), los días en Tailandia del año y si eres residente fiscal (≥ 180).",
        "5. Remesas: separa tu dinero por año de origen. Calcula la base que tributaría en Tailandia y el impuesto por tramos antes de deducciones.",
        "6. Alternativas: matriz ponderada (pesos que suman 100, puntuaciones 1–5) del DTV frente a otras vías.",
        "7. Obligaciones: el calendario del año en los dos países. Preguntas: lo que llevas a la embajada y a tus asesorías. Fuentes: cada dato oficial.",
        "",
        "COLORES: amarillo = lo rellenas tú · gris = fórmula · verde/rojo = semáforo.",
    ]
    for i, line in enumerate(lines, start=4):
        ins.cell(row=i, column=2, value=line).alignment = WRAP
    widths(ins, {"A": 2, "B": 130})

    # ── Supuestos ─────────────────────────────────────────
    sp = wb.create_sheet("Supuestos")
    title(sp, "Supuestos (lo amarillo es tuyo)", "Caso de ejemplo inventado · cambio EUR/THB de ejemplo")
    rows = [
        (4, "Tú", None, None, None),
        (5, "Pasaporte (nacionalidad)", "Español", INPUT, None),
        (6, "Residencia permanente (país)", "España", INPUT, None),
        (7, "Categoría DTV", "Workcation", INPUT, None),
        (8, "Ahorros acreditables (€)", 21000, INPUT, EUR),
        (9, "Tipo de cambio EUR/THB del día", 37, INPUT, "0.00"),
        (10, "Fondos en THB", "=C8*C9", CALC, THB),
        (11, "¿Llegas a 500.000 THB?", '=IF(C10>=500000,"Sí","No")', CALC, None),
        (12, "Margen sobre el mínimo", "=C10/500000-1", CALC, "0%"),
        (13, "Plan", None, None, None),
        (14, "Ingresos anuales (€)", 54000, INPUT, EUR),
        (15, "País de quien te paga", "Alemania · EE. UU.", INPUT, None),
        (16, "Fecha de llegada", LLEGADA, INPUT, DATE),
        (17, "Remesa mensual prevista (€)", 2000, INPUT, EUR),
        (18, "Misión donde pides", "Embajada Real de Tailandia en Madrid", INPUT, None),
        (19, "Seguro de salud (€/mes, tu cotización)", None, INPUT, EUR),
        (20, "Mínimo DTV (THB)", 500000, CALC, THB),
        (21, "Tasa DTV (THB)", 10000, CALC, THB),
        (22, "Prórroga TM.7 (THB)", 1900, CALC, THB),
    ]
    for r, k, v, fill, fmt in rows:
        a = sp.cell(row=r, column=2, value=k)
        a.border = BOX
        if v is None and fill is None:
            a.font = Font(bold=True, color=TEAL)
            continue
        c = sp.cell(row=r, column=3, value=v)
        c.border = BOX
        if fill:
            c.fill = fill
        if fmt:
            c.number_format = fmt
    sp["D9"] = "EJEMPLO: no es un dato. Pon el cambio del día."
    sp["D9"].font = NOTE
    sp["D19"] = "Cotiza en Genki o SafetyWing con tu edad. Vacío = 0 en Costes."
    sp["D19"].font = NOTE
    sp["D20"] = "Fuente: Embajada en Madrid · MFA"
    sp["D21"] = "Fuente: MFA (en Madrid se paga el equivalente en euros: confírmalo)"
    sp["D22"] = "Fuente: guía BOI de Inmigración"
    for r in (20, 21, 22):
        sp.cell(row=r, column=4).font = NOTE
    dv = DataValidation(type="list", formula1='"Workcation,Soft power,Familiar"', allow_blank=False)
    sp.add_data_validation(dv)
    dv.add("C7")
    sp.conditional_formatting.add("C11", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    sp.conditional_formatting.add("C11", CellIsRule(operator="equal", formula=['"No"'], fill=BADF))
    widths(sp, {"A": 2, "B": 42, "C": 34, "D": 60})

    # ── Remesas (antes que Costes, que la cita) ───────────
    rm = wb.create_sheet("Remesas")
    title(rm, "Plan de remesas por año de origen (órdenes P.161/2566 y P.162/2566)", "Tributa lo que traes si eres residente ese año y el ingreso es de un año en que eras residente. Lo de antes del 1-1-2024 no tributa al traerlo.")
    header(rm, 4, ["Bolsa", "Año de origen", "¿Residente en TH ese año?", "Remesa €/mes", "Meses", "Total traído (€)", "¿Tributa?", "Base (THB)"])
    bolsas = [
        ("Saldo A · ahorros", 2026, "No", 0, 0),
        ("Saldo B · facturación 2027", 2027, "Sí", 2000, 10),
        ("Ahorros de antes de 2024", 2023, "No", 0, 0),
    ]
    for i, (b, y, res, m, n) in enumerate(bolsas):
        r = 5 + i
        cell(rm, f"B{r}", b)
        cell(rm, f"C{r}", y, INPUT)
        cell(rm, f"D{r}", res, INPUT)
        cell(rm, f"E{r}", m, INPUT, EUR)
        cell(rm, f"F{r}", n, INPUT)
        cell(rm, f"G{r}", f"=E{r}*F{r}", CALC, EUR)
        cell(rm, f"H{r}", f'=IF(AND(C{r}>=2024,D{r}="Sí"),"Sí","No")', CALC)
        cell(rm, f"I{r}", f'=IF(H{r}="Sí",G{r}*Supuestos!$C$9,0)', CALC, THB)
    dv2 = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    rm.add_data_validation(dv2)
    dv2.add("D5:D7")
    cell(rm, "B9", "Base remitida que tributa (THB)", bold=True)
    cell(rm, "I9", "=SUM(I5:I7)", CALC, THB)
    cell(rm, "B10", "Deducciones y desgravaciones (THB) · confírmalas con tu asesoría", bold=True)
    cell(rm, "I10", 0, INPUT, THB)
    cell(rm, "B11", "Base liquidable estimada (THB)", bold=True)
    cell(rm, "I11", "=MAX(0,I9-I10)", CALC, THB)
    header(rm, 13, ["Desde (THB)", "Hasta (THB)", "Tipo %", "Diferencia de tipo", "Impuesto en el tramo"])
    prev = 0
    for i, (a, b, rate) in enumerate(TRAMOS):
        r = 14 + i
        cell(rm, f"B{r}", a, CALC, THB)
        cell(rm, f"C{r}", b if b is not None else "…", CALC, THB if b is not None else None)
        cell(rm, f"D{r}", rate, CALC)
        cell(rm, f"E{r}", rate - prev, CALC)
        top = f"C{r}" if b is not None else "$I$11"
        cell(rm, f"F{r}", f"=MAX(0,MIN($I$11,{top})-B{r})*D{r}/100", CALC, THB)
        prev = rate
    cell(rm, "B23", "Impuesto estimado antes de créditos (THB)", bold=True)
    cell(rm, "F23", "=SUMPRODUCT(($I$11>B14:B21)*($I$11-B14:B21)*E14:E21)/100", CALC, THB)
    cell(rm, "B24", "Comprobación: suma por tramos (debe coincidir)", bold=True)
    cell(rm, "F24", "=SUM(F14:F21)", CALC, THB)
    cell(rm, "B25", "En euros (al cambio de Supuestos)", bold=True)
    cell(rm, "F25", "=F23/Supuestos!C9", CALC, EUR)
    rm["B27"] = "Tramos: rd.go.th (impuesto sobre la renta). Base sin deducciones: es una cota alta. El crédito por impuestos pagados fuera depende del convenio y de que hayas pagado allí."
    rm["B28"] = "La exención por traerlo en el mismo año o el siguiente es un BORRADOR a 4-12-2026: no está en la hoja. Sacar en cajeros tailandeses con tarjeta extranjera también puede ser remesa."
    rm["B27"].font = NOTE
    rm["B28"].font = NOTE
    widths(rm, {"A": 2, "B": 46, "C": 16, "D": 22, "E": 16, "F": 18, "G": 18, "H": 12, "I": 18})

    # ── Costes ────────────────────────────────────────────
    co = wb.create_sheet("Costes", 2)
    title(co, "Costes: año 1 y años siguientes", "THB y € al cambio de Supuestos · vacío amarillo = presupuesto o confírmalo (la hoja no inventa precios)")
    header(co, 4, ["Concepto", "Unidad (THB)", "Cant. año 1", "Año 1 (THB)", "Cant. años 2–5", "Años 2–5 (THB/año)", "Año 1 (€)", "Años 2–5 (€/año)", "Fuente / nota"])
    costes = [
        ("Tasa DTV (una vez por visado de 5 años)", "=Supuestos!C21", 1, 0, "MFA · en Madrid, equivalente en euros: confírmalo"),
        ("Prórroga TM.7 en Inmigración", "=Supuestos!C22", 0, 0, "BOI · pon cuántas pedirás"),
        ("Certificado de antecedentes penales", None, 1, 0, "Ministerio de Justicia: tasa según su sede, confírmala"),
        ("Traducción jurada o legalización (si te la piden)", None, 0, 0, "Pregunta a la embajada antes de pagarla"),
        ("Seguro de salud (12 meses)", "=Supuestos!C19*Supuestos!C9", 12, 12, "Tu cotización (Supuestos C19)"),
        ("Asesoría fiscal en España", None, 1, 1, "Presupuesto"),
        ("Asesoría fiscal en Tailandia", None, 1, 1, "Presupuesto"),
        ("Impuesto tailandés estimado sobre remesas", "=Remesas!F23", 1, 1, "Pestaña Remesas (antes de créditos)"),
    ]
    for i, (k, unit, q1, q2, src) in enumerate(costes):
        r = 5 + i
        cell(co, f"B{r}", k, wrap=True)
        cell(co, f"C{r}", unit, INPUT if unit is None else CALC, THB)
        cell(co, f"D{r}", q1, INPUT)
        cell(co, f"E{r}", f"=N(C{r})*D{r}", CALC, THB)
        cell(co, f"F{r}", q2, INPUT)
        cell(co, f"G{r}", f"=N(C{r})*F{r}", CALC, THB)
        cell(co, f"H{r}", f"=E{r}/Supuestos!$C$9", CALC, EUR)
        cell(co, f"I{r}", f"=G{r}/Supuestos!$C$9", CALC, EUR)
        cell(co, f"J{r}", src, wrap=True)
    tr = 5 + len(costes)
    cell(co, f"B{tr}", "TOTAL", bold=True)
    for col in "EGHI":
        cell(co, f"{col}{tr}", f"=SUM({col}5:{col}{tr - 1})", CALC, THB if col in "EG" else EUR, bold=True)
    co[f"B{tr + 2}"] = "Nota: el seguro se calcula como €/mes × cambio × meses. El impuesto de los años siguientes depende de lo que traigas cada año: revisa Remesas cada enero."
    co[f"B{tr + 2}"].font = NOTE
    widths(co, {"A": 2, "B": 44, "C": 16, "D": 11, "E": 16, "F": 13, "G": 18, "H": 14, "I": 16, "J": 46})

    # ── Cronograma ────────────────────────────────────────
    cr = wb.create_sheet("Cronograma", 3)
    title(cr, "Cronograma día a día", "Fechas calculadas desde tu llegada (Supuestos C16). Cambia la llegada y todo se mueve.")
    header(cr, 4, ["Día", "Fecha", "Fase", "Tarea", "País", "Responsable", "Fuente", "Hecho"])
    for i, (dd, fase, tarea, pais, resp, src) in enumerate(CRONO):
        r = 5 + i
        cell(cr, f"B{r}", f"D{dd:+d}" if dd else "D0")
        cell(cr, f"C{r}", f"=Supuestos!$C$16+({dd})", CALC, DATE)
        cell(cr, f"D{r}", fase)
        cell(cr, f"E{r}", tarea, wrap=True)
        cell(cr, f"F{r}", pais)
        cell(cr, f"G{r}", resp)
        cell(cr, f"H{r}", src)
        cell(cr, f"I{r}", "", INPUT)
    cr.conditional_formatting.add(f"B5:I{4 + len(CRONO)}", FormulaRule(formula=[f'$I5="x"'], fill=OKF))
    cr[f"B{6 + len(CRONO)}"] = "Marca «x» en Hecho. Plazo de resolución: la embajada no lo publica; el cronograma deja ~7 semanas entre solicitud y llegada."
    cr[f"B{6 + len(CRONO)}"].font = NOTE
    widths(cr, {"A": 2, "B": 8, "C": 13, "D": 11, "E": 70, "F": 6, "G": 16, "H": 26, "I": 8})

    # ── Estancias ─────────────────────────────────────────
    es_ = wb.create_sheet("Estancias", 4)
    title(es_, "Estancias: 180 días por entrada y residencia fiscal", "Último día permitido = entrada + 179 (el día de entrada cuenta). Prórroga: 1 por entrada, hasta 180 días.")
    cell(es_, "B4", "Año que analizas", bold=True)
    cell(es_, "C4", 2027, INPUT)
    header(es_, 6, ["Entrada", "Fecha de entrada", "Último día permitido", "Salida real", "Días de la estancia", "¿Pasa de 180?", "Días en el año analizado"])
    for i in range(8):
        r = 7 + i
        cell(es_, f"B{r}", i + 1)
        ent, sal = (ESTANCIAS[i] if i < len(ESTANCIAS) else (None, None))
        cell(es_, f"C{r}", ent, INPUT, DATE)
        cell(es_, f"D{r}", f'=IF(C{r}="","",C{r}+179)', CALC, DATE)
        cell(es_, f"E{r}", sal, INPUT, DATE)
        cell(es_, f"F{r}", f'=IF(OR(C{r}="",E{r}=""),"",E{r}-C{r}+1)', CALC)
        cell(es_, f"G{r}", f'=IF(F{r}="","",IF(F{r}>180,"Sí: necesitas prórroga","No"))', CALC)
        cell(es_, f"H{r}", f'=IF(OR(C{r}="",E{r}=""),0,MAX(0,MIN(E{r},DATE($C$4,12,31))-MAX(C{r},DATE($C$4,1,1))+1))', CALC)
    es_.conditional_formatting.add("G7:G14", FormulaRule(formula=['LEFT($G7,2)="Sí"'], fill=BADF))
    cell(es_, "B16", "Días en Tailandia en el año", bold=True)
    cell(es_, "H16", "=SUM(H7:H14)", CALC)
    cell(es_, "B17", "Días en otros países (no España ni Tailandia)", bold=True)
    cell(es_, "H17", 0, INPUT)
    cell(es_, "B18", "Días en España (aprox.: resto del año)", bold=True)
    cell(es_, "H18", "=DATE($C$4,12,31)-DATE($C$4,1,1)+1-H16-H17", CALC)
    cell(es_, "B19", "Tailandia: ¿residente fiscal (≥ 180 días)?", bold=True)
    cell(es_, "H19", '=IF(H16>=180,"Sí","No")', CALC)
    cell(es_, "B20", "España: ¿más de 183 días? (además mira tu núcleo de intereses)", bold=True)
    cell(es_, "H20", '=IF(H18>183,"Sí","No")', CALC)
    es_.conditional_formatting.add("H19:H20", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    es_["B22"] = "Caso Leo 2027: entrada 01/03 → sale 09/08 (162 días); entrada 31/08 → sigue en 2028 (123 días en 2027). Total 285 en Tailandia y 80 en España."
    es_["B23"] = "Ojo: España también te considera residente si tu núcleo de actividades o intereses económicos está aquí (art. 9 LIRPF). Desempate: art. 4 del convenio."
    es_["B22"].font = NOTE
    es_["B23"].font = NOTE
    widths(es_, {"A": 2, "B": 50, "C": 16, "D": 18, "E": 14, "F": 14, "G": 22, "H": 22})

    # ── Alternativas ──────────────────────────────────────
    al = wb.create_sheet("Alternativas")
    title(al, "Alternativas: matriz ponderada", "Puntuaciones 1–5 = juicio del caso, no datos. Requisitos de las alternativas: confírmalos en su fuente oficial.")
    header(al, 4, ["Criterio"] + [p for p, _ in PESOS] + ["Suma"])
    cell(al, "B5", "Peso (suman 100)", bold=True)
    for j, (_, w) in enumerate(PESOS):
        cell(al, f"{chr(67 + j)}5", w, INPUT)
    cell(al, "H5", "=SUM(C5:G5)", CALC)
    header(al, 7, ["Opción"] + [p for p, _ in PESOS] + ["Total (0–100)", "Requisito clave", "Duración"])
    for i, (op, req, dur, sc) in enumerate(ALTERNATIVAS):
        r = 8 + i
        cell(al, f"B{r}", op, bold=True)
        for j, s in enumerate(sc):
            cell(al, f"{chr(67 + j)}{r}", s, INPUT)
        cell(al, f"H{r}", f"=SUMPRODUCT(C{r}:G{r},$C$5:$G$5)/5", CALC, "0")
        cell(al, f"I{r}", req, wrap=True)
        cell(al, f"J{r}", dur, wrap=True)
    al.conditional_formatting.add("H8:H11", FormulaRule(formula=["H8=MAX($H$8:$H$11)"], fill=OKF))
    widths(al, {"A": 2, "B": 38, "C": 9, "D": 9, "E": 9, "F": 13, "G": 10, "H": 14, "I": 60, "J": 34})

    # ── Obligaciones ──────────────────────────────────────
    ob = wb.create_sheet("Obligaciones")
    title(ob, "Calendario de obligaciones (caso de ejemplo)", "También en calendario-obligaciones-dtv.ics y .csv")
    header(ob, 4, ["Fecha", "Obligación", "País", "Fuente", "Días que faltan"])
    for i, (f, k, p, s) in enumerate(OBLIGACIONES):
        r = 5 + i
        cell(ob, f"B{r}", f, None, DATE)
        cell(ob, f"C{r}", k, wrap=True)
        cell(ob, f"D{r}", p)
        cell(ob, f"E{r}", s)
        cell(ob, f"F{r}", f"=B{r}-TODAY()", CALC)
    ob.conditional_formatting.add(f"F5:F{4 + len(OBLIGACIONES)}", CellIsRule(operator="between", formula=["0", "30"], fill=INPUT))
    widths(ob, {"A": 2, "B": 13, "C": 80, "D": 7, "E": 22, "F": 15})

    # ── Preguntas ─────────────────────────────────────────
    pq = wb.create_sheet("Preguntas")
    title(pq, "Preguntas para la embajada y tus asesorías", "No sustituyen a un profesional: te preparan para la consulta.")
    header(pq, 4, ["Para", "Pregunta", "Respuesta"])
    preguntas = [
        ("Embajada (correo)", "¿El certificado de antecedentes penales español debe ir traducido o legalizado? ¿Qué antigüedad máxima aceptan?"),
        ("Embajada (correo)", "Soy [nacionalidad] con residencia [temporal/permanente] en España: ¿puedo pedir el DTV en Madrid?"),
        ("Embajada (correo)", "¿Cuántos meses de extractos aceptan y qué importe en euros cobran hoy por la tasa?"),
        ("Asesoría España", "Con [80] días en España y [vivienda/familia/cuentas] aquí, ¿sigo siendo residente fiscal (art. 9 LIRPF)?"),
        ("Asesoría España", "¿Presento el modelo 030? ¿Me doy de baja en autónomos y en el censo (036)? ¿Cómo facturo a clientes UE desde fuera?"),
        ("Asesoría España", "Si España y Tailandia me consideran residente, ¿cómo aplico el art. 4 del convenio en mi caso?"),
        ("Asesoría Tailandia", "¿Cómo acredito que el saldo A es de años sin residencia tailandesa? ¿Qué extractos guardo?"),
        ("Asesoría Tailandia", "¿Necesito número de identificación fiscal? ¿Qué formulario y plazo aplico a mi declaración?"),
        ("Asesoría Tailandia", "¿Las retiradas en cajeros con tarjeta extranjera cuentan como remesa en mi caso?"),
        ("Asesoría Tailandia", "¿Puedo acreditar algún impuesto pagado fuera? ¿Qué dice el convenio para mis ingresos?"),
    ]
    for i, (p, q) in enumerate(preguntas):
        r = 5 + i
        cell(pq, f"B{r}", p)
        cell(pq, f"C{r}", q, wrap=True)
        cell(pq, f"D{r}", "", INPUT, wrap=True)
    widths(pq, {"A": 2, "B": 20, "C": 90, "D": 50})

    # ── Fuentes ───────────────────────────────────────────
    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales", f"Comprobadas el {VERIFIED}. Si una cifra cambia, manda la fuente.")
    header(fu, 4, ["Fuente", "Enlace"])
    for i, (k, u) in enumerate(FUENTES):
        r = 5 + i
        cell(fu, f"B{r}", k, wrap=True)
        c = cell(fu, f"C{r}", u)
        c.hyperlink = u
        c.font = LINK
    widths(fu, {"A": 2, "B": 70, "C": 100})

    wb.move_sheet("Remesas", offset=wb.sheetnames.index("Estancias") - wb.sheetnames.index("Remesas") + 1)
    for ws in wb.worksheets:
        ws.sheet_view.showGridLines = False
        ws.freeze_panes = "B4" if ws.title not in ("Instrucciones",) else None
    path = OUT / "costes-plazos-dtv.xlsx"
    wb.save(path)
    return path


# ── DOCX ──────────────────────────────────────────────────
def shade(c, hex_):
    tcpr = c._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths_cm=None):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(9)
        shade(c, TEAL)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(9)
    if widths_cm:
        for row in t.rows:
            for i, w in enumerate(widths_cm):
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


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    doc.add_heading("Guía senior · Tailandia: DTV y la regla de remesas", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · GLOBAL · ActiveXRemote · comprobado el {VERIFIED}")
    note(doc, "Información general, no asesoramiento. Caso de ejemplo INVENTADO (Leo Arranz y sus clientes son ficticios). Las reglas del DTV cambiaron el 31-8-2026 y la fiscalidad de remesas puede cambiar: confirma cada dato en la fuente oficial y consulta con una asesoría fiscal colegiada en España y otra en Tailandia.")

    doc.add_heading("1. El DTV en una tabla", 1)
    table(doc, ["Dato", "Valor", "Fuente"], [
        ("Categorías", "Workcation (nómada digital, trabajo remoto, freelance, talento extranjero); soft power (muay thai, cocina tailandesa, tratamiento médico, deporte, seminarios, festivales); cónyuge e hijos menores de 20 años del titular", "Embajada en Madrid · MFA"),
        ("Fondos", "500.000 THB o más (extracto, certificado de saldo o carta de patrocinio)", "Embajada en Madrid · MFA"),
        ("Validez", "5 años desde la emisión, entradas múltiples", "MFA"),
        ("Estancia", "180 días por entrada", "MFA"),
        ("Prórroga", "1 vez por entrada, hasta 180 días, en Inmigración (TM.7: 1.900 THB)", "MFA · BOI"),
        ("Tasa", "10.000 THB; en Madrid, su equivalente en euros (confírmalo)", "MFA"),
        ("Desde el 31-8-2026", "Pides en la misión del país de tu nacionalidad o residencia permanente; certificado de antecedentes penales", "Embajada en Madrid · MFA"),
        ("Madrid", "Nacionales o residentes permanentes de España o Andorra; atención por correo preferente", "Embajada en Madrid (22-9-2026)"),
    ], [3.2, 9.5, 4])

    doc.add_heading("2. Pasos en orden, con plazos", 1)
    table(doc, ["Cuándo", "Paso", "Ojo"], [
        ("D-90", "Decide categoría y misión; fondos en la hoja con el cambio del día", "Si no eres español ni residente permanente, escribe a la embajada antes"),
        ("D-85", "Antecedentes penales (sede del Ministerio de Justicia) y certificado de saldo", "Pregunta si quieren traducción o legalización"),
        ("D-80", "Carta de cliente + contrato o portfolio", "Dos pruebas de trabajo remoto, no una"),
        ("D-52", "Solicitud en Thai e-Visa con Madrid como misión; pago", "Archivos JPG o PDF de menos de 3 MB"),
        ("D-52 → D-7", "Revisión: la embajada no publica plazo", "Billete con cambio gratis; contesta por correo en 48 h"),
        ("D0", "Entrada: 180 días", "Imprime la aprobación"),
        ("D+1", "TM30 por parte de tu alojamiento", "Pide el resguardo"),
        ("D+89", "Primer aviso de 90 días (TM47)", "Los siguientes, en línea"),
        ("D+161 → D+179", "Salir o pedir la prórroga", "Salir antes abre un reloj nuevo al volver"),
    ], [2.5, 8, 6.2])

    doc.add_heading("3. Documentos y checklist de apostillas y traducciones", 1)
    bullets(doc, [
        "Pasaporte con más de 6 meses de validez (página de datos).",
        "Foto reciente (últimos 6 meses).",
        "Prueba de nacionalidad o residencia permanente en el país de la misión (DNI o tarjeta de residencia permanente).",
        "Fondos: certificado de saldo + 3 meses de extractos (Madrid no fija meses; Tokio pide 3 y emitidos hace menos de un mes).",
        "Workcation: contrato o certificado de empleo, o portfolio profesional; añade carta de cliente.",
        "Certificado de antecedentes penales del país de nacionalidad o residencia permanente (Madrid puede pedir el de otros países donde hayas vivido).",
        "Traducción jurada / apostilla: la ficha de Madrid no las exige a 4-12-2026. Pregúntalo por correo antes de pagar ninguna.",
    ])

    doc.add_heading("4. Residencia fiscal en los dos países", 1)
    bullets(doc, [
        "Tailandia: residente si pasas 180 días o más en el año natural (Revenue Code, art. 41).",
        "España: residente si pasas más de 183 días en el año, o si aquí está el núcleo principal o la base de tus actividades o intereses económicos; se presume si cónyuge no separado e hijos menores viven aquí (art. 9 LIRPF).",
        "Doble residencia: art. 4 del Convenio España–Tailandia (BOE 9-10-1998, con cambios del instrumento multilateral): vivienda permanente → centro de intereses vitales → estancia habitual → nacionalidad.",
        "Lista española de jurisdicciones no cooperativas: si te vas a una de ellas con nacionalidad española, sigues siendo contribuyente en España el año del cambio y los 4 siguientes (art. 8.2 LIRPF). Comprueba la lista vigente.",
        "Al irte: modelo 030 (domicilio en el extranjero), revisión de autónomos, IVA y censo con tu asesoría; certificado de residencia fiscal tailandés como prueba.",
    ])

    doc.add_heading("5. La regla de remesas", 1)
    bullets(doc, [
        "Desde el 1-1-2024 (órdenes P.161/2566 y P.162/2566): si eres residente en Tailandia, el ingreso del extranjero que traes a Tailandia tributa si es de un año en que eras residente.",
        "Lo ganado antes del 1-1-2024 no tributa al traerlo.",
        "Crédito fiscal: si hay convenio y pagaste impuesto en el otro país, puedes acreditarlo con límite (guía del Revenue Department, nov. 2025).",
        "La exención por traerlo en el mismo año o el siguiente es un borrador, no ley (a 4-12-2026).",
        "Técnica legal: saldos separados por año de origen, extractos de cierre de año y registro de cada remesa (modelo en el zip).",
        "Caso Leo 2027: 20.000 € (740.000 THB al cambio de ejemplo de 37) → 63.500 THB por tramos antes de deducciones y créditos.",
    ])
    table(doc, ["Tramo (THB)", "Tipo"], [(f"{a:,} – {b:,}".replace(",", ".") if b else f"Más de {a:,}".replace(",", "."), f"{r} %") for a, b, r in TRAMOS], [8, 3])

    doc.add_heading("6. Costes", 1)
    table(doc, ["Concepto", "Año 1", "Años siguientes"], [
        ("Tasa DTV", "10.000 THB (equivalente en €: confírmalo)", "0 hasta renovar a los 5 años"),
        ("Prórroga TM.7", "1.900 THB por prórroga", "Igual"),
        ("Antecedentes penales", "Tasa de la sede: confírmala", "Al renovar"),
        ("Seguro de salud", "Tu cotización (Genki Traveler desde 52,50 €/mes; SafetyWing Essential 62,72 $ / 4 semanas, 18–39 años)", "Igual"),
        ("Asesorías ES y TH", "Presupuesto", "Presupuesto"),
        ("Impuesto TH", "Según remesas", "Según remesas"),
    ], [4, 7, 5.5])

    doc.add_heading("7. Pros y contras honestos", 1)
    table(doc, ["Pros", "Contras"], [
        ("5 años con entradas múltiples y una sola tasa", "Desde agosto de 2026, solo desde tu país de nacionalidad o residencia permanente"),
        ("Requisito de fondos, no de ingresos mínimos", "No permite trabajar para clientes o empresas de Tailandia"),
        ("Trámite 100 % en línea", "Plazo de resolución no publicado"),
        ("Prórroga de 180 días sin salir", "Si eres residente, lo que traes de años con residencia tributa"),
    ], [8.2, 8.2])

    doc.add_heading("8. Cuándo NO te conviene", 1)
    bullets(doc, [
        "Si tu cliente o pagador principal está en Tailandia: necesitas permiso de trabajo, no DTV.",
        "Si sigues con familia, vivienda y negocio en España: probablemente sigues siendo residente fiscal en España aunque pases más de 183 días fuera.",
        "Si necesitas traer a Tailandia todo lo que ingresas cada año: estima el impuesto antes de decidir.",
        "Si no puedes demostrar 500.000 THB estables: espera a tenerlos tres meses.",
    ])

    doc.add_heading("9. Preguntas para la embajada y tus asesorías", 1)
    bullets(doc, [
        "Embajada: traducción y legalización del certificado; antigüedad máxima; meses de extractos; importe de la tasa en euros; tu caso si no eres residente permanente.",
        "Asesoría España: residencia (art. 9), modelo 030, autónomos, IVA, convenio (art. 4), lista de jurisdicciones no cooperativas.",
        "Asesoría Tailandia: número fiscal, declaración, documentación del saldo A, cajeros, crédito por impuestos pagados fuera.",
    ])

    doc.add_heading("Fuentes", 1)
    for k, u in FUENTES:
        doc.add_paragraph(f"{k}: {u}", style="List Bullet")
    path = OUT / "guia-senior-dtv-tailandia.docx"
    doc.save(path)
    return path


# ── ZIP de modelos ────────────────────────────────────────
AVISO = "> MODELO GENÉRICO, no es un documento oficial. Caso de ejemplo inventado. Revísalo con un profesional antes de usarlo."

MODELOS = {
    "01-checklist-documentos.md": f"""# Checklist de documentación · DTV (misión de Madrid)

{AVISO}

Comprobado el {VERIFIED} en la ficha DTV de la Embajada de Tailandia en Madrid.

| ✓ | Documento | Formato | Copia / traducción / apostilla |
|---|---|---|---|
| [ ] | Pasaporte (página de datos), > 6 meses de validez | PDF o JPG < 3 MB | Copia simple |
| [ ] | Foto reciente (últimos 6 meses) | JPG < 3 MB | — |
| [ ] | DNI o tarjeta de residencia permanente en España/Andorra | PDF < 3 MB | Copia simple |
| [ ] | Certificado de saldo ≥ 500.000 THB | PDF < 3 MB | Pregunta si lo quieren en inglés |
| [ ] | 3 meses de extractos (aunque Madrid no fije meses) | PDF < 3 MB | — |
| [ ] | Contrato o certificado de empleo, o portfolio | PDF < 3 MB | Pregunta si lo quieren en inglés |
| [ ] | Carta de cliente (modelo 02) | PDF < 3 MB | Firmada |
| [ ] | Certificado de antecedentes penales | PDF < 3 MB | Pregunta: ¿traducción?, ¿legalización?, ¿antigüedad máxima? |
| [ ] | Aprobación del DTV impresa para el viaje | Papel | — |

Nombres de archivo: 01-pasaporte.pdf, 02-foto.jpg, 03-residencia.pdf, 04-fondos.pdf, 05-carta-cliente.pdf, 06-antecedentes.pdf.
""",
    "02-carta-cliente.md": f"""# Carta de cliente (workcation)

{AVISO}

[Membrete del cliente]

A la Embajada Real de Tailandia en Madrid · Sección consular

Asunto: Confirmación de relación profesional · [nombre y apellidos], pasaporte [número]

Confirmamos que [nombre y apellidos] presta servicios de [actividad] a [cliente], con sede en [ciudad, país], desde [mes/año], de forma continuada y en remoto.

- Tipo de relación: [contrato de servicios / encargo recurrente]
- Facturación media: [importe] [moneda] al mes
- Lugar de prestación: en remoto. Ningún cliente ni pagador está en Tailandia.
- Vigencia prevista: [indefinida / hasta fecha]

[Firma, nombre, cargo, correo de contacto, fecha]
""",
    "03-carta-presentacion-workcation.md": f"""# Carta de presentación (cover letter) para el DTV

{AVISO}

To the Royal Thai Embassy in Madrid,

I, [full name], holder of Spanish passport [number], apply for a Destination Thailand Visa (DTV) in the Workcation category.

- Activity: [freelance web developer] working remotely for clients established outside Thailand ([countries]).
- Evidence: [contract / employment certificate], client letter from [client], professional portfolio.
- Funds: bank certificate and statements showing at least THB 500,000 (EUR [amount]).
- Plan: first entry on [date], residence in [city]. I will not work for any employer or client in Thailand.
- Criminal record certificate issued by the Spanish Ministry of Justice on [date].

Yours faithfully,
[name, signature, date, email]
""",
    "04-peticion-certificado-saldo.md": f"""# Petición de certificado de saldo al banco

{AVISO}

Asunto: Solicitud de certificado de saldo en inglés · cuenta [IBAN parcial]

Hola:

Necesito un certificado de saldo de mi cuenta [IBAN] a fecha de [hoy], firmado o sellado por el banco y, si es posible, en inglés, con:
- Titular y número de cuenta.
- Saldo disponible en EUR a fecha de emisión.
- Fecha de emisión.

Lo necesito para una solicitud de visado. Si tiene coste, indícamelo antes de emitirlo.

Gracias,
[nombre]
""",
    "05-registro-remesas.md": f"""# Registro de remesas por año de origen

{AVISO}

Una fila por cada transferencia o retirada en Tailandia. Guarda el extracto del día.

| Fecha | Desde (saldo) | Año de origen del dinero | Importe € | Importe THB | Medio (transferencia / cajero / tarjeta) | Extracto (archivo) |
|---|---|---|---|---|---|---|
| 05/03/2027 | Saldo A · ahorros | 2026 | 2.000 | | Transferencia | 2027-03-05-saldoA.pdf |
| | | | | | | |

Cierre de año: guarda el extracto a 31/12 de cada saldo (es la foto que demuestra de qué año es cada euro).
""",
    "06-correo-embajada.md": f"""# Correo de consulta a la embajada

{AVISO}

Para: sección consular de la Embajada Real de Tailandia en Madrid (correo de su web)
Asunto: DTV · consulta previa sobre documentos · [nombre], pasaporte [número]

Buenos días:

Voy a solicitar un DTV (workcation) por Thai e-Visa con Madrid como misión. Antes de pagar la tasa, ¿podrían confirmarme?
1. Si el certificado de antecedentes penales español debe ir traducido o legalizado, y su antigüedad máxima.
2. Cuántos meses de extractos aceptan para acreditar 500.000 THB.
3. [Si aplica] Si con mi residencia [temporal / de larga duración] en España puedo solicitarlo en Madrid.

Muchas gracias,
[nombre, teléfono]
""",
}


def build_zip():
    path = OUT / "documentos-modelo-dtv.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in MODELOS.items():
            z.writestr(f"documentos-modelo-dtv/{name}", text)
        # La carta de cliente también en .docx, para firmar con membrete.
        doc = Document()
        doc.add_paragraph("MODELO GENÉRICO · no es un documento oficial · revísalo con un profesional").runs[0].italic = True
        for line in MODELOS["02-carta-cliente.md"].splitlines()[4:]:
            doc.add_paragraph(line)
        buf = io.BytesIO()
        doc.save(buf)
        z.writestr("documentos-modelo-dtv/02-carta-cliente.docx", buf.getvalue())
    return path


# ── ICS y CSV ─────────────────────────────────────────────
def build_calendar():
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE tailandia-dtv//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Obligaciones DTV (caso de ejemplo)"]
    for i, (f, k, p, s) in enumerate(OBLIGACIONES):
        d = f.strftime("%Y%m%d")
        d2 = (f + dt.timedelta(days=1)).strftime("%Y%m%d")
        ics += [
            "BEGIN:VEVENT",
            f"UID:dtv-{i}-{d}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d}",
            f"DTEND;VALUE=DATE:{d2}",
            f"SUMMARY:[{p}] {k}",
            f"DESCRIPTION:Fuente: {s}. Caso de ejemplo: cambia la fecha por la tuya.",
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{k}",
            "END:VALARM",
            "END:VEVENT",
        ]
    ics.append("END:VCALENDAR")
    p1 = OUT / "calendario-obligaciones-dtv.ics"
    p1.write_text("\r\n".join(ics) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-obligaciones-dtv.csv"
    with p2.open("w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["Fecha", "Obligación", "País", "Responsable", "Fuente", "Aviso"])
        for f, k, p, s in OBLIGACIONES:
            w.writerow([f.strftime("%d/%m/%Y"), k, p, "Tú" if "Asesoría" not in k else "Asesoría", s, "7 días antes"])
    return p1, p2


# ── Prompts ───────────────────────────────────────────────
PROMPTS = f"""# Prompts para revisar documentos y preparar asesorías · DTV Tailandia

Caso de ejemplo inventado. Comprobado el {VERIFIED}. Estos prompts te preparan; no sustituyen a la embajada ni a una asesoría fiscal colegiada.

## 1. Preguntas para tus dos asesorías
Actúa como mi preparador para dos consultas: una con una asesoría fiscal colegiada en España y otra con una asesoría fiscal en Tailandia. No me des asesoramiento: ayúdame a preparar las preguntas y los documentos.
MI SITUACIÓN: pasaporte [español]; DTV workcation; trabajo [freelance/empleo] para clientes de fuera de Tailandia; factura [54.000 €/año]; vivo en [Chiang Mai] desde [01/03/2027]; días 2027: [285] en Tailandia y [80] en España; en España mantengo [vivienda/familia/cuentas/nada]; traeré [2.000 €/mes]; ahorros de antes de 2027: [21.000 €].
PIDO: 10 preguntas para España (art. 9 LIRPF, modelo 030, convenio art. 4, autónomos, IVA), 10 para Tailandia (180 días, P.161/2566, documentar el año de origen, número fiscal, declaración, crédito fiscal) y la lista de documentos para cada consulta. Sin inventar cifras.

## 2. Revisión de tu carpeta DTV
Revisa esta lista de documentos para un DTV workcation pedido en la Embajada de Tailandia en Madrid. Compárala con la ficha oficial que te pego debajo y dime qué falta, qué es débil y qué preguntaría yo a la embajada antes de pagar. No supongas requisitos que la ficha no diga; márcalos como «preguntar».
[Pega aquí la ficha DTV de la embajada y tu lista de archivos]

## 3. Carta de cliente
Redacta en inglés una carta de mi cliente [nombre, país] para la embajada de Tailandia que confirme: servicios que presto, desde cuándo, facturación media mensual, que es en remoto y que ningún pagador está en Tailandia. Tono sobrio, una página, sin adornos. Datos: [pega tus datos].

## 4. Plan de remesas
Con estas bolsas de dinero [saldo, año de origen, si era residente en Tailandia ese año] y este gasto mensual previsto en Tailandia [€], propón un orden para traer el dinero que minimice la base que tributa según la regla vigente (orden P.161/2566), sin ocultar nada, y dime qué extractos debo guardar. Marca como «confirmar con asesoría» todo lo que dependa de interpretación.

## 5. Correo a la embajada
Escribe un correo breve y educado, en español y en inglés, a la sección consular de la Embajada Real de Tailandia en Madrid preguntando: [traducción o legalización del certificado de antecedentes penales / meses de extractos / importe de la tasa en euros / si puedo pedirlo con mi residencia]. Una pregunta por línea, numeradas.
"""


def build_md():
    p = OUT / "prompts-asesores-dtv.md"
    p.write_text(PROMPTS, encoding="utf-8")
    return p


if __name__ == "__main__":
    for p in [build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_md()]:
        print("✓", p.relative_to(ROOT))
