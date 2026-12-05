#!/usr/bin/env python3
"""
Genera los descargables del challenge 79 «Malta: Nomad Residence Permit con
tributación del 10 % y renovación» (línea GLOBAL) en
private/challenges/malta-nomada/.

    python3 scripts/challenges/malta-nomada/build.py

Caso de EJEMPLO, inventado: Camila Herrera (colombiana, desarrollo front-end
freelance) con dos clientes ficticios de fuera de Malta: Brightloop Inc.
(EE. UU.) y Kranich Digital GmbH (Alemania). Alquiler, seguro, traducción y
asesoría del caso son supuestos inventados, no precios de mercado.

Fuentes oficiales comprobadas el 4-5 de diciembre de 2026: Residency Malta
(elegibilidad, checklist v11 de marzo de 2026, FAQ v14.1 de abril de 2026),
S.L. 123.210 (Legal Notice 277 of 2023) en legislation.mt e Identità.
Información general, no asesoramiento.

Archivos:
  1. malta-nomada-costes-y-plazos.xlsx   8 pestañas con fórmulas.
  2. guia-senior-malta-nomada.docx       Guía senior con fuentes.
  3. documentos-modelo-malta.zip         Checklist y modelos (md).
  4. calendario-malta-nomada.ics         Plazos y obligaciones.
  5. calendario-malta-nomada.csv         Lo mismo en tabla.
  6. comparativa-alternativas-malta.csv  Matriz ponderada.
  7. prompts-malta-nomada.md             Prompts de revisión y asesoría.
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
OUT = ROOT / "private" / "challenges" / "malta-nomada"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
CASO = "CASO DE EJEMPLO INVENTADO: Camila Herrera (colombiana, desarrollo front-end freelance) con los clientes ficticios Brightloop Inc. (EE. UU.) y Kranich Digital GmbH (Alemania). Cambia cada dato por los tuyos."
AVISO = "Información general, no asesoramiento. Requisitos, tasas e impuestos cambian: confírmalos en la fuente oficial (pestaña Fuentes), con Residency Malta y con asesoría fiscal colegiada en Malta y en tu país."

ENVIO = dt.date(2027, 1, 11)
LLEGADA = dt.date(2027, 3, 1)
INGRESOS = 54000

URL = {
    "eleg": "https://nomad.residencymalta.gov.mt/nomad-eligibility/",
    "check": "https://nomad.residencymalta.gov.mt/checklist/",
    "faq": "https://nomad.residencymalta.gov.mt/new-faqs/",
    "portal": "https://portal.residencymalta.gov.mt/",
    "ley": "https://legislation.mt/eli/sl/123.210/eng",
    "mtca": "https://mtca.gov.mt/",
    "identita": "https://identita.gov.mt/expatriates-unit-main-page/eu-nationals/eresidence-document-application/",
    "cvu": "https://identita.gov.mt/central-visa-unit/",
    "rent": "https://housingauthority.gov.mt/mt/services/rent-registration/",
    "servizz": "https://www.servizz.gov.mt/en/services/web-05163",
    "cdi": "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx",
    "irpf": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
    "schengen": "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en",
}

FUENTES = [
    ("Residency Malta · elegibilidad (42.000 €, tercer país, 3 categorías)", URL["eleg"]),
    ("Residency Malta · checklist de documentos (versión 11, marzo 2026)", URL["check"]),
    ("Residency Malta · FAQ (versión 14.1, 17/04/2026): tasas, plazos, seguro, vivienda, renovación", URL["faq"]),
    ("Residency Malta · portal de solicitudes y renovaciones", URL["portal"]),
    ("S.L. 123.210 Nomad Residence Permits (Income Tax) Rules · Legal Notice 277 of 2023 (7/12/2023)", URL["ley"]),
    ("Malta Tax and Customs Administration (MTCA)", URL["mtca"]),
    ("Identità · eResidence para ciudadanía UE/EEE", URL["identita"]),
    ("Identità · Central Visa Unit", URL["cvu"]),
    ("Housing Authority · registro de alquileres", URL["rent"]),
    ("Servizz · registro de contrato de alquiler residencial", URL["servizz"]),
    ("España · convenios de doble imposición", URL["cdi"]),
    ("España · Ley 35/2006 del IRPF (art. 8 y 9)", URL["irpf"]),
    ("UE · calculadora de estancias cortas 90/180", URL["schengen"]),
]

# ── Estilos ───────────────────────────────────────────────
TEAL = "0F5F58"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=TEAL)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
AMBF = PatternFill("solid", fgColor="FFF4C2")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=TEAL)
NOTE = Font(italic=True, size=9, color="6C6880")
LINK = Font(color="1A73E8", underline="single")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
EUR0 = '#,##0 "€"'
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


def widths(ws, w):
    for col, v in w.items():
        ws.column_dimensions[col].width = v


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


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ─────────────────────────────────────
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Malta · Nomad Residence Permit: costes, plazos e impuestos", f"45 MIN CHALLENGE · Global · ActiveXRemote · fuentes oficiales comprobadas el {VERIFIED}")
    lines = [
        CASO,
        AVISO,
        "",
        "CÓMO SE USA",
        "1. Supuestos: rellena lo amarillo. Todo lo demás lee de aquí.",
        "2. Requisitos: semáforo de los 8 requisitos de Residency Malta (verde = cumples; ámbar = se entrega tras la aprobación; rojo = revisa).",
        "3. Cronograma: fechas calculadas con días hábiles (DIA.LAB / WORKDAY). No descuenta festivos de Malta: suma 1-2 días de margen.",
        "4. Impuestos: exención de 12 meses desde la emisión del permiso y 10 % después (S.L. 123.210). Cálculo orientativo por año natural.",
        "5. Costes: año 1 y cada año siguiente. Gris = dato oficial; amarillo = supuesto del caso que debes sustituir por tu presupuesto.",
        "6. Comparativa: matriz ponderada con 5 alternativas. Notas 1-5 = juicios del caso, no datos de mercado.",
        "",
        "COLORES",
        "Amarillo: lo rellenas tú · Gris: se calcula o es dato oficial · Verde/rojo/ámbar: alertas.",
        "",
        "LAS FÓRMULAS CLAVE",
        "Aprobación en principio = DIA.LAB(fecha de pago; 30). Entrega de pruebas como tarde = DIA.LAB(aprobación; 30).",
        "Tarjeta prevista = biometría + 28 días (la FAQ dice 3-4 semanas). Caducidad = FECHA.MES(tarjeta; 12) − 1.",
        "Ventana de renovación = entre FECHA.MES(caducidad; −3) y FECHA.MES(caducidad; −2).",
        "Base gravada del año = ingresos × días gravados del año / días del año. Impuesto = base × 10 %, salvo «Sí» en impuesto pagado fuera ≥ 10 % (regla 4(3)).",
    ]
    for i, l in enumerate(lines, start=4):
        c = ins.cell(row=i, column=2, value=l)
        c.alignment = WRAP
        if l.isupper() or l.startswith("CASO"):
            c.font = BOLD
    widths(ins, {"A": 3, "B": 140})

    # ── Supuestos ─────────────────────────────────────────
    sup = wb.create_sheet("Supuestos")
    title(sup, "Supuestos", "Lo amarillo es tuyo. Caso de ejemplo inventado.")
    rows = [
        (4, "Tú", None),
        (5, "Nacionalidad (escribe «UE» si tienes pasaporte de la UE, del EEE o suizo)", "Colombia"),
        (6, "Tipo de trabajo (Empleo / Empresa propia / Freelance)", "Freelance"),
        (7, "¿Algún cliente o empleador con base en Malta? (Sí/No)", "No"),
        (8, "Ingresos brutos de los últimos 12 meses (€)", INGRESOS),
        (9, "Meses de ingreso garantizado desde la fecha de envío", 11),
        (10, "Dependientes que vienen contigo", 0),
        (11, "Fecha de envío de la solicitud", ENVIO),
        (12, "¿Necesitas visado de entrada? (lista de la FAQ)", "No"),
        (13, "Fecha de llegada a Malta (tras la aprobación)", LLEGADA),
        (14, "¿Pagas ya ≥ 10 % de impuesto fuera por esta renta y lo puedes acreditar? (Sí/No)", "No"),
        (15, "País donde eres residente fiscal hoy", "Colombia"),
        (16, "Solicitaste antes del 1/4/2024 (Sí/No)", "No"),
    ]
    for r, k, v in rows:
        sup.cell(row=r, column=2, value=k)
        if v is None:
            sup.cell(row=r, column=2).font = Font(bold=True, color=TEAL)
            continue
        put(sup, f"C{r}", v, INPUT, DATE if isinstance(v, dt.date) else (EUR0 if r == 8 else None))
    sup["B18"] = "Resultados"
    sup["B18"].font = Font(bold=True, color=TEAL)
    res = [
        (19, "Umbral de ingresos que te aplica (€)", '=IF(C16="Sí",32400,42000)', EUR0),
        (20, "¿Elegible en lo que puedes comprobar hoy?", '=IF(AND(C5<>"UE",C7="No",C8>=C19,C9>=5),"Elegible","Revisar")', None),
        (21, "Pago de la tasa (día siguiente al envío)", "=C11+1", DATE),
        (22, "Letter of Approval in Principle (30 días hábiles)", "=WORKDAY(C21,30)", DATE),
        (23, "Tarjeta prevista", "=Cronograma!D12", DATE),
        (24, "Caducidad de la tarjeta", "=EDATE(C23,12)-1", DATE),
        (25, "Fin de la exención de 12 meses", "=EDATE(C23,12)-1", DATE),
        (26, "Ventana de renovación: desde", "=EDATE(C24,-3)", DATE),
        (27, "Ventana de renovación: hasta", "=EDATE(C24,-2)", DATE),
        (28, "Tasas oficiales del año 1 (€)", "=(1+C10)*(300+100)", EUR0),
    ]
    for r, k, f, fmt in res:
        sup.cell(row=r, column=2, value=k)
        put(sup, f"C{r}", f, CALC, fmt, bold=True)
    sup.conditional_formatting.add("C20", CellIsRule(operator="equal", formula=['"Elegible"'], fill=OKF))
    sup.conditional_formatting.add("C20", CellIsRule(operator="equal", formula=['"Revisar"'], fill=BADF))
    for ref, opts in (("C7", "Sí,No"), ("C12", "Sí,No"), ("C14", "Sí,No"), ("C16", "Sí,No"), ("C6", "Empleo,Empresa propia,Freelance")):
        dv = DataValidation(type="list", formula1=f'"{opts}"', allow_blank=False)
        sup.add_data_validation(dv)
        dv.add(ref)
    widths(sup, {"A": 3, "B": 78, "C": 18})

    # ── Requisitos ────────────────────────────────────────
    rq = wb.create_sheet("Requisitos")
    title(rq, "Requisitos de Residency Malta · semáforo", "FAQ v14.1 y checklist v11. Verde: cumples · Ámbar: tras la aprobación · Rojo: revisa.")
    header(rq, 4, ["Requisito", "Lo que pide la fuente oficial", "Tu dato", "Estado", "Cómo lo pruebas"])
    req = [
        ("Nacionalidad", "Tercer país: fuera de la UE, del EEE y de Suiza. 18 años o más. Algunas nacionalidades no son elegibles (lista en la FAQ).", "=Supuestos!C5", '=IF(Supuestos!C5="UE","Rojo","Verde")', "Pasaporte completo, un PDF por persona"),
        ("Trabajo", "En remoto con telecomunicaciones, para empleador extranjero, empresa propia extranjera o clientes con sede fuera de Malta.", "=Supuestos!C6", '=IF(Supuestos!C6="","Rojo","Verde")', "Contrato de empleo / certificado de constitución y registro de socios / contratos de servicios"),
        ("Sin servicios a Malta", "Excluye a quien da servicio, directa o indirectamente, a empresas o personas con base en Malta (o a la filial maltesa de su cliente).", "=Supuestos!C7", '=IF(Supuestos!C7="No","Verde","Rojo")', "Contratos y facturas: dirección de cada cliente"),
        ("Ingresos", "42.000 € brutos al año (32.400 € si solicitaste antes del 1/4/2024).", "=Supuestos!C8", '=IF(Supuestos!C8>=Supuestos!C19,"Verde","Rojo")', "3 últimos extractos oficiales en PDF, sin tachar, ingresos abonados directamente"),
        ("Ingreso garantizado", "Al menos 5 meses (acumulados) desde el día de la solicitud.", "=Supuestos!C9", '=IF(Supuestos!C9>=5,"Verde","Rojo")', "Contratos vigentes con fechas y tarifa"),
        ("Antecedentes penales", "Original, de menos de 6 meses al enviar, certificado por la policía nacional; en inglés o traducido.", "=Cronograma!D5", '="Verde"', "Certificado original + traducción"),
        ("Seguro de salud", "Completo, anual, prepagado, ≥ 100.000 € en la UE (incl. Malta) y Reino Unido; tabla de coberturas mínimas. No vale el de viaje ni el de pago mensual.", "Tras la aprobación", '="Ámbar"', "Póliza, recibo, tabla de coberturas y declaración de gastos adicionales"),
        ("Vivienda", "Temporal de 15 días a 1 mes y, para la tarjeta, contrato de 12 meses en vivienda residencial registrada. No hostales, barcos ni caravanas.", "Tras la aprobación", '="Ámbar"', "Contrato, registro de la Housing Authority, factura ARMS, fotos, m² y dormitorios"),
    ]
    for i, (k, v, dato, est, prueba) in enumerate(req):
        r = 5 + i
        for j, x in enumerate([k, v, dato, est, prueba]):
            c = rq.cell(row=r, column=2 + j, value=x)
            c.alignment = WRAP
            c.border = BOX
        rq.cell(row=r, column=4).fill = CALC
        rq.cell(row=r, column=5).fill = CALC
        rq.row_dimensions[r].height = 48
    rq["D8"].number_format = EUR0
    rq["D10"].number_format = DATE
    rq.conditional_formatting.add("E5:E12", CellIsRule(operator="equal", formula=['"Verde"'], fill=OKF))
    rq.conditional_formatting.add("E5:E12", CellIsRule(operator="equal", formula=['"Rojo"'], fill=BADF))
    rq.conditional_formatting.add("E5:E12", CellIsRule(operator="equal", formula=['"Ámbar"'], fill=AMBF))
    rq["B14"] = "Verdes"
    put(rq, "C14", '=COUNTIF(E5:E12,"Verde")&" de 8 · ámbar "&COUNTIF(E5:E12,"Ámbar")&" · rojo "&COUNTIF(E5:E12,"Rojo")', CALC, bold=True)
    rq["B16"] = "Ingresos de los 3 extractos (apunta cada abono directo de tu trabajo)"
    rq["B16"].font = BOLD
    header(rq, 17, ["Fecha", "Ordenante", "Importe (€)", "¿Directo a tu cuenta?"])
    movs = [
        (dt.date(2026, 10, 2), "Brightloop Inc.", 2900), (dt.date(2026, 10, 16), "Kranich Digital GmbH", 1650),
        (dt.date(2026, 11, 3), "Brightloop Inc.", 2900), (dt.date(2026, 11, 17), "Kranich Digital GmbH", 1650),
        (dt.date(2026, 12, 2), "Brightloop Inc.", 2900), (dt.date(2026, 12, 15), "Kranich Digital GmbH", 1650),
    ]
    for i, (f, o, v) in enumerate(movs):
        r = 18 + i
        put(rq, f"B{r}", f, INPUT, DATE)
        put(rq, f"C{r}", o, INPUT)
        put(rq, f"D{r}", v, INPUT, EUR0)
        put(rq, f"E{r}", "Sí", INPUT)
    for r in range(24, 30):
        for col in "BCDE":
            put(rq, f"{col}{r}", None, INPUT)
    rq["B31"] = "Total de 3 meses (sólo directos)"
    put(rq, "D31", '=SUMIF(E18:E29,"Sí",D18:D29)', CALC, EUR0, True)
    rq["B32"] = "Ritmo anual (× 4)"
    put(rq, "D32", "=D31*4", CALC, EUR0, True)
    rq.conditional_formatting.add("D32", FormulaRule(formula=["D32<Supuestos!$C$19"], fill=BADF))
    rq.conditional_formatting.add("D32", FormulaRule(formula=["D32>=Supuestos!$C$19"], fill=OKF))
    widths(rq, {"A": 3, "B": 22, "C": 60, "D": 18, "E": 14, "F": 52})

    # ── Cronograma ────────────────────────────────────────
    cr = wb.create_sheet("Cronograma")
    title(cr, "Cronograma día a día", "Las fechas salen de Supuestos y de los plazos oficiales. DIA.LAB no descuenta festivos de Malta.")
    header(cr, 4, ["Hito", "Regla (fuente)", "Fecha", "Qué haces", "¿Hecho?"])
    crono = [
        ("Pedir antecedentes", "< 6 meses al enviar (checklist)", "=Supuestos!C11-9", "Pide el certificado y la traducción al inglés. Caduca a efectos de envío: ver fila siguiente."),
        ("Antecedentes: último día válido para enviar", "Emisión + 6 meses", "=EDATE(D5,6)-1", "Si te retrasas más allá de esta fecha, pide uno nuevo."),
        ("Envío de la solicitud", "Online (FAQ)", "=Supuestos!C11", "Formulario N4 y documentos en el portal. Un PDF por documento."),
        ("Pago de la tasa", "300 € por persona, desde tu cuenta (FAQ)", "=Supuestos!C21", "Transferencia con la referencia del recibo."),
        ("Letter of Approval in Principle", "30 días hábiles desde el pago (FAQ)", "=Supuestos!C22", "Si necesitas visado, te contacta la Central Visa Unit."),
        ("Límite para entregar seguro y vivienda", "30 días hábiles desde la aprobación (FAQ)", "=WORKDAY(D9,30)", "Póliza anual prepagada + alojamiento temporal o contrato de 12 meses."),
        ("Llegada a Malta", "Supuestos", "=Supuestos!C13", "Con alojamiento temporal prepagado (15 días a 1 mes)."),
        ("Firma del contrato de 12 meses", "Llegada + 7 (caso)", "=D11+7", "El propietario lo registra; pide la aprobación del registro."),
        ("Cita de biometría", "Llegada + 14 (caso)", "=D11+14", "Email a nomad.residencymalta@gov.mt. Pagas 100 € de tarjeta (sólo con tarjeta bancaria)."),
        ("Recogida de la tarjeta", "3-4 semanas (FAQ): +28 días", "=D13+28", "En persona, con el pasaporte. Empiezan el año de permiso y la exención."),
        ("Abrir ventana de renovación", "2-3 meses antes de caducar (FAQ)", "=Supuestos!C26", "Prueba de 5 meses en Malta con movimientos bancarios."),
        ("Cerrar ventana de renovación", "2 meses antes de caducar", "=Supuestos!C27", "No lo dejes para el último día."),
        ("Fin de la exención de 12 meses", "S.L. 123.210, regla 3(3)", "=Supuestos!C25", "Desde el día siguiente, el trabajo autorizado tributa al 10 %."),
        ("Caducidad de la tarjeta", "1 año desde la emisión (FAQ)", "=Supuestos!C24", "Con la renovación aprobada, recoges la nueva tarjeta."),
        ("Máximo del programa", "Inicial + 3 renovaciones = 4 años (FAQ)", "=EDATE(D14,48)-1", "No lleva a residencia permanente ni a ciudadanía."),
    ]
    for i, (k, regla, f, que) in enumerate(crono):
        r = 5 + i
        put(cr, f"B{r}", k, bold=True)
        put(cr, f"C{r}", regla)
        put(cr, f"D{r}", f, CALC, DATE)
        put(cr, f"E{r}", que)
        put(cr, f"F{r}", "No", INPUT)
        cr[f"E{r}"].alignment = WRAP
        cr[f"C{r}"].alignment = WRAP
        cr.row_dimensions[r].height = 32
    last = 4 + len(crono)
    dvh = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    cr.add_data_validation(dvh)
    dvh.add(f"F5:F{last}")
    cr.conditional_formatting.add(f"B5:F{last}", FormulaRule(formula=['$F5="Sí"'], fill=OKF))
    cr.conditional_formatting.add(f"D5:D{last}", FormulaRule(formula=['AND($F5="No",$D5<TODAY())'], fill=BADF))
    widths(cr, {"A": 3, "B": 40, "C": 40, "D": 13, "E": 70, "F": 9})
    cr.freeze_panes = "B5"
    # Supuestos!C23 lee la tarjeta prevista de aquí: D14.
    sup["C23"] = "=Cronograma!D14"

    # ── Impuestos ─────────────────────────────────────────
    im = wb.create_sheet("Impuestos")
    title(im, "Impuesto en Malta sobre tu trabajo autorizado (S.L. 123.210)", "Orientativo, por año natural. La base exacta y si admite gastos, confírmalo con tu asesoría.")
    put(im, "B4", "Ingresos brutos anuales (€)")
    put(im, "C4", "=Supuestos!C8", CALC, EUR0)
    put(im, "B5", "Emisión del permiso (tarjeta)")
    put(im, "C5", "=Supuestos!C23", CALC, DATE)
    put(im, "B6", "Fin de la exención")
    put(im, "C6", "=Supuestos!C25", CALC, DATE)
    put(im, "B7", "Fin máximo del programa (4 años)")
    put(im, "C7", "=EDATE(C5,48)-1", CALC, DATE)
    put(im, "B8", "Tipo")
    put(im, "C8", 0.10, CALC, "0%")
    put(im, "B9", "Impuesto pagado fuera ≥ 10 % y acreditado (regla 4(3))")
    put(im, "C9", "=Supuestos!C14", CALC)
    header(im, 11, ["Año", "Días en el permiso", "Días exentos", "Días gravados al 10 %", "Base gravada (€)", "Impuesto en Malta (€)", "Nota"])
    y0 = 2027
    for i in range(6):
        r = 12 + i
        y = y0 + i
        put(im, f"B{r}", y, bold=True)
        ini, fin = f"DATE(B{r},1,1)", f"DATE(B{r},12,31)"
        put(im, f"C{r}", f"=MAX(0,MIN({fin},$C$7)-MAX({ini},$C$5)+1)", CALC)
        put(im, f"D{r}", f"=MAX(0,MIN({fin},$C$6)-MAX({ini},$C$5)+1)", CALC)
        put(im, f"E{r}", f"=C{r}-D{r}", CALC)
        put(im, f"F{r}", f"=ROUND($C$4*E{r}/({fin}-{ini}+1),0)", CALC, EUR0)
        put(im, f"G{r}", f'=IF($C$9="Sí",0,ROUND(F{r}*$C$8,0))', CALC, EUR0)
        put(im, f"H{r}", f'=IF(AND($C$9="Sí",E{r}>0),"Regla 4(3): no se declara en Malta; guarda el justificante",IF(E{r}=0,"Exento o fuera del permiso",""))')
    put(im, "B18", "Total", bold=True)
    put(im, "G18", "=SUM(G12:G17)", CALC, EUR0, True)
    notas = [
        "Regla 3(1): 10 % sobre la renta imponible derivada del trabajo autorizado, con alivio por doble imposición (Parte X de la Income Tax Act).",
        "Regla 3(3): no tributa antes de 12 meses desde la emisión del permiso o el 1/1/2024 (lo posterior), salvo declaración de residencia «no meramente casual».",
        "Regla 3(4)-(5): otras rentas y las de tus familiares incluidos en el permiso, por el régimen general.",
        "Regla 3(7): si obtienes un permiso nuevo en menos de 2 años desde que dejaste el anterior, no hay nueva exención de 12 meses.",
        "Regla 4: registro fiscal obligatorio; declaración de la renta cuando proceda. Regla 4(3): si acreditas ≥ 10 % pagado fuera, no declaras esa renta en Malta.",
        "Regla 7: tu presencia en Malta no hace por sí sola que tu empleador o tus clientes obtengan rentas en Malta.",
        "Tu país de origen aplica sus propias reglas de residencia: revisa días, familia, intereses y nacionalidad, y el convenio si existe.",
    ]
    for i, n in enumerate(notas):
        c = im.cell(row=20 + i, column=2, value=n)
        c.font = NOTE
    widths(im, {"A": 3, "B": 48, "C": 16, "D": 13, "E": 18, "F": 16, "G": 18, "H": 54})

    # ── Costes ────────────────────────────────────────────
    co = wb.create_sheet("Costes")
    title(co, "Costes del año 1 y de cada año siguiente", "Gris = dato oficial (Residency Malta / S.L. 123.210). Amarillo = supuesto del caso: pon tu presupuesto.")
    header(co, 4, ["Concepto", "Año 1 (€)", "Cada año siguiente (€)", "Tipo", "Nota / fuente"])
    costes = [
        ("Tasa de solicitud (por persona)", "=300*(1+Supuestos!C10)", "=300*(1+Supuestos!C10)", "Oficial", "FAQ: 300 € por persona, no reembolsable. Renovación: confirma la tasa; el caso supone la misma."),
        ("Tarjeta de residencia (por persona)", "=100*(1+Supuestos!C10)", "=100*(1+Supuestos!C10)", "Oficial", "FAQ: 100 € por persona, con tarjeta en Residency Malta."),
        ("Antecedentes + traducción al inglés", 140, 0, "Supuesto", "Supuesto del caso. Coste según tu país y traductor."),
        ("Seguro de salud anual prepagado", 1450, 1450, "Supuesto", "Supuesto del caso: pide presupuesto (Cigna Global, Genki con pago anual, otros)."),
        ("Alojamiento temporal (15 noches)", 950, 0, "Supuesto", "Supuesto del caso."),
        ("Alquiler 12 meses", "=1150*12", "=1150*12", "Supuesto", "Supuesto del caso: 1.150 €/mes en Gżira."),
        ("Fianza (recuperable)", 1150, 0, "Supuesto", "Supuesto del caso: 1 mes."),
        ("Asesoría fiscal en Malta", 600, 600, "Supuesto", "Supuesto del caso. En la 2.ª y 3.ª renovación, declaración de cumplimiento fiscal."),
        ("Impuesto en Malta (10 %)", "=Impuestos!G12", "=ROUND(Supuestos!C8*10%,0)*(Supuestos!C14<>\"Sí\")", "Oficial", "Año 1 del caso exento; un año siguiente completo: 10 % (S.L. 123.210)."),
        ("Vuelo y otros (tuyo)", 0, 0, "Supuesto", "Añade lo tuyo."),
    ]
    for i, (k, a1, an, tipo, nota) in enumerate(costes):
        r = 5 + i
        fill = CALC if tipo == "Oficial" else INPUT
        put(co, f"B{r}", k, bold=True)
        put(co, f"C{r}", a1, fill, EUR0)
        put(co, f"D{r}", an, fill, EUR0)
        put(co, f"E{r}", tipo)
        put(co, f"F{r}", nota)
        co[f"F{r}"].alignment = WRAP
    last = 4 + len(costes)
    put(co, f"B{last + 1}", "Total", bold=True)
    put(co, f"C{last + 1}", f"=SUM(C5:C{last})", CALC, EUR0, True)
    put(co, f"D{last + 1}", f"=SUM(D5:D{last})", CALC, EUR0, True)
    put(co, f"B{last + 2}", "Por mes")
    put(co, f"C{last + 2}", f"=C{last + 1}/12", CALC, EUR0)
    put(co, f"D{last + 2}", f"=D{last + 1}/12", CALC, EUR0)
    put(co, f"B{last + 3}", "% del año 1 que es vivienda")
    put(co, f"C{last + 3}", f"=(C9+C10+C11)/C{last + 1}", CALC, "0%")
    put(co, f"B{last + 4}", "% de tus ingresos (año siguiente)")
    put(co, f"D{last + 4}", f"=D{last + 1}/Supuestos!C8", CALC, "0%")
    widths(co, {"A": 3, "B": 40, "C": 14, "D": 20, "E": 11, "F": 80})

    # ── Comparativa ───────────────────────────────────────
    cp = wb.create_sheet("Comparativa")
    title(cp, "Comparativa ponderada de alternativas", "Notas 1-5: juicios del caso, no datos de mercado. Cifras de umbral comprobadas en fuentes oficiales el 04/12/2026 (ver Fuentes y el challenge de nómada digital).")
    pesos = [("Requisito de ingresos", 25), ("Fiscalidad del trabajo", 25), ("Duración y renovación", 20), ("Coste de vida (caso)", 15), ("Idioma y trámites", 15)]
    put(cp, "B3", "Pesos (suman 100) →", bold=True)
    for j, (k, w) in enumerate(pesos):
        col = chr(ord("F") + j)
        put(cp, f"{col}3", w, INPUT, bold=True)
    put(cp, "K3", "=SUM(F3:J3)", CALC, bold=True)
    cp.conditional_formatting.add("K3", CellIsRule(operator="notEqual", formula=["100"], fill=BADF))
    header(cp, 4, ["Alternativa", "Umbral de ingresos", "Fiscalidad del trabajo", "Duración"] + [k for k, _ in pesos] + ["Total (0-100)", "Puesto"])
    alts = [
        ("Malta · Nomad Residence Permit", "42.000 €/año", "Exento 12 meses, luego 10 % (S.L. 123.210)", "1 año + 3 renovaciones (4 años)", [4, 5, 5, 2, 5]),
        ("España · visado de teletrabajo internacional", "200 % del SMI: 34.188 €/año (SMI 2026)", "IRPF o régimen de impatriados (art. 93 LIRPF)", "Residencia de 3 años (UGE)", [5, 3, 5, 3, 4]),
        ("Croacia · estancia de nómada digital", "3.622,50 €/mes (MUP)", "Exención del trabajo para empleador no croata", "Hasta 18 meses; nueva solicitud 6 meses después", [4, 5, 2, 4, 3]),
        ("Portugal · visado D8", "4 × salario mínimo: 3.680 €/mes", "Régimen general: confírmalo", "Visado de residencia renovable", [4, 2, 4, 3, 3]),
        ("Estonia · Digital Nomad Visa", "4.500 € brutos/mes", "Riesgo de residencia si pasas de 183 días", "Hasta 365 días", [3, 3, 2, 3, 4]),
    ]
    for i, (k, umb, fis, dur, p) in enumerate(alts):
        r = 5 + i
        put(cp, f"B{r}", k, bold=True)
        put(cp, f"C{r}", umb)
        put(cp, f"D{r}", fis)
        put(cp, f"E{r}", dur)
        for j, v in enumerate(p):
            put(cp, f"{chr(ord('F') + j)}{r}", v, INPUT)
        put(cp, f"K{r}", f"=SUMPRODUCT(F{r}:J{r},$F$3:$J$3)/5", CALC, "0", True)
        put(cp, f"L{r}", f"=RANK(K{r},$K$5:$K$9)", CALC)
        for col in "CDE":
            cp[f"{col}{r}"].alignment = WRAP
        cp.row_dimensions[r].height = 34
    cp.conditional_formatting.add("L5:L9", CellIsRule(operator="equal", formula=["1"], fill=OKF))
    cp["B11"] = "Pasaporte de la UE: ninguno de estos permisos es para ti dentro de la UE; vas por libre circulación y tributas por las reglas generales del país."
    cp["B11"].font = NOTE
    widths(cp, {"A": 3, "B": 40, "C": 30, "D": 36, "E": 32, "F": 11, "G": 11, "H": 11, "I": 11, "J": 11, "K": 12, "L": 8})

    # ── Fuentes ───────────────────────────────────────────
    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales", f"Comprobadas el {VERIFIED}.")
    header(fu, 4, ["Qué", "Enlace"])
    for i, (k, u) in enumerate(FUENTES):
        r = 5 + i
        put(fu, f"B{r}", k)
        c = put(fu, f"C{r}", u)
        c.hyperlink = u
        c.font = LINK
    widths(fu, {"A": 3, "B": 80, "C": 100})

    path = OUT / "malta-nomada-costes-y-plazos.xlsx"
    wb.save(path)
    return path


# ── Fechas del caso (las mismas que da la hoja) ───────────
def workday(d: dt.date, n: int) -> dt.date:
    while n > 0:
        d += dt.timedelta(days=1)
        if d.weekday() < 5:
            n -= 1
    return d


def add_months(d: dt.date, m: int) -> dt.date:
    y, mo = divmod(d.month - 1 + m, 12)
    y += d.year
    mo += 1
    import calendar

    return dt.date(y, mo, min(d.day, calendar.monthrange(y, mo)[1]))


PAGO = ENVIO + dt.timedelta(days=1)
APROB = workday(PAGO, 30)
LIMITE = workday(APROB, 30)
CONTRATO = LLEGADA + dt.timedelta(days=7)
BIOM = LLEGADA + dt.timedelta(days=14)
TARJETA = BIOM + dt.timedelta(days=28)
CADUCA = add_months(TARJETA, 12) - dt.timedelta(days=1)
REN_DESDE = add_months(CADUCA, -3)
REN_HASTA = add_months(CADUCA, -2)
ANTEC = ENVIO - dt.timedelta(days=9)

EVENTOS = [
    (ANTEC, "Pedir antecedentes penales y traducción", "Tú", "Checklist Residency Malta: original de menos de 6 meses al enviar."),
    (ENVIO - dt.timedelta(days=3), "Revisar la carpeta con el prompt de revisión", "Tú", "prompts-malta-nomada.md"),
    (ENVIO, "Enviar la solicitud en el portal", "Tú", URL["portal"]),
    (PAGO, "Pagar 300 € desde tu cuenta", "Tú", "FAQ Residency Malta"),
    (APROB, "Previsto: Letter of Approval in Principle", "Residency Malta", "30 días hábiles desde el pago (FAQ)"),
    (APROB + dt.timedelta(days=2), "Contratar seguro anual prepagado (≥ 100.000 € UE + Reino Unido)", "Tú", "FAQ: tabla de coberturas mínimas"),
    (LIMITE, "Límite para entregar seguro y alojamiento", "Tú", "30 días hábiles desde la aprobación (FAQ)"),
    (LLEGADA, "Llegada a Malta con alojamiento temporal", "Tú", "15 días a 1 mes, prepagado"),
    (CONTRATO, "Firmar contrato de 12 meses y pedir registro en la Housing Authority", "Tú + propietario", URL["rent"]),
    (BIOM, "Biometría y pago de 100 € de tarjeta", "Tú", "nomad.residencymalta@gov.mt"),
    (TARJETA, "Previsto: recoger la tarjeta de residencia", "Tú", "3-4 semanas (FAQ)"),
    (TARJETA + dt.timedelta(days=30), "Confirmar tu registro fiscal en Malta con la MTCA", "Tú + asesoría", URL["mtca"]),
    (dt.date(TARJETA.year, 12, 1), "Revisión anual: días en tu país de origen y residencia fiscal", "Tú + asesoría", "Convenio y reglas de tu país"),
    (REN_DESDE, "Abrir ventana de renovación (prueba de 5 meses en Malta)", "Tú", "FAQ: 2-3 meses antes de caducar"),
    (REN_HASTA, "Cerrar ventana de renovación", "Tú", "FAQ"),
    (CADUCA, "Fin de la exención de 12 meses: desde mañana, 10 %", "Tú + asesoría", URL["ley"]),
    (dt.date(CADUCA.year + 1, 3, 1), "Preparar declaración en Malta del año anterior (plazo: confírmalo con la MTCA)", "Tú + asesoría", URL["mtca"]),
    (add_months(CADUCA, 9), "2.ª renovación: pedir declaración de cumplimiento fiscal a un profesional local", "Asesoría", "Checklist v11: segunda y tercera renovación"),
]


def build_calendar():
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE Malta//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Malta Nomad Residence Permit (caso de ejemplo)"]
    for i, (d, k, who, src) in enumerate(EVENTOS):
        ics += [
            "BEGIN:VEVENT",
            f"UID:malta-nomada-{i}@activexremote",
            f"DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"DTEND;VALUE=DATE:{(d + dt.timedelta(days=1)):%Y%m%d}",
            f"SUMMARY:{k}",
            f"DESCRIPTION:Responsable: {who}. Fuente: {src}. Caso de ejemplo: cambia las fechas por las de tu hoja.",
            "BEGIN:VALARM",
            "TRIGGER:-P3D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{k}",
            "END:VALARM",
            "END:VEVENT",
        ]
    ics.append("END:VCALENDAR")
    p1 = OUT / "calendario-malta-nomada.ics"
    p1.write_text("\r\n".join(ics) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-malta-nomada.csv"
    with p2.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Obligación", "Responsable", "Fuente", "Hecho"])
        for d, k, who, src in EVENTOS:
            w.writerow([d.strftime("%d/%m/%Y"), k, who, src, "No"])
    return p1, p2


def build_comparativa():
    p = OUT / "comparativa-alternativas-malta.csv"
    pesos = [25, 25, 20, 15, 15]
    rows = [
        ("Malta · Nomad Residence Permit", "42.000 €/año", "Exento 12 meses, luego 10 %", "1 año + 3 renovaciones", [4, 5, 5, 2, 5], "nomad.residencymalta.gov.mt"),
        ("España · teletrabajo internacional", "34.188 €/año (SMI 2026)", "IRPF o impatriados (art. 93)", "Residencia de 3 años", [5, 3, 5, 3, 4], "exteriores.gob.es"),
        ("Croacia · nómada digital", "3.622,50 €/mes", "Exento (empleador no croata)", "Hasta 18 meses", [4, 5, 2, 4, 3], "mup.gov.hr"),
        ("Portugal · visado D8", "3.680 €/mes", "Régimen general: confírmalo", "Residencia renovable", [4, 2, 4, 3, 3], "vistos.mne.gov.pt"),
        ("Estonia · Digital Nomad Visa", "4.500 €/mes", "Riesgo de residencia > 183 días", "Hasta 365 días", [3, 3, 2, 3, 4], "e-resident.gov.ee"),
    ]
    with p.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Alternativa", "Umbral", "Fiscalidad del trabajo", "Duración", "Ingresos (25)", "Fiscalidad (25)", "Duración (20)", "Coste de vida (15)", "Idioma y trámites (15)", "Total 0-100", "Fuente", "Nota"])
        for k, u, fi, du, pp, src in rows:
            tot = round(sum(a * b for a, b in zip(pp, pesos)) / 5)
            w.writerow([k, u, fi, du, *pp, tot, src, "Notas = juicios del caso inventado, no datos de mercado"])
    return p


# ── DOCX ──────────────────────────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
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


def bullets(doc, items, style="List Bullet"):
    for it in items:
        doc.add_paragraph(it, style=style)


def f(d: dt.date) -> str:
    return d.strftime("%d/%m/%Y")


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2)
        s.top_margin = s.bottom_margin = Cm(2)

    doc.add_heading("Malta · Nomad Residence Permit: guía senior", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · Global · ActiveXRemote. Fuentes oficiales comprobadas el {VERIFIED}.")
    note(doc, AVISO + " " + CASO)

    doc.add_heading("1. ¿Es tu vía?", 1)
    bullets(doc, [
        "Es para nacionales de terceros países (fuera de la UE, del EEE y de Suiza), mayores de 18 años, que trabajan en remoto para un empleador extranjero, una empresa propia registrada fuera de Malta o clientes cuyo establecimiento permanente está fuera de Malta.",
        "No es para ti si das servicio, directa o indirectamente, a empresas o personas con base en Malta, ni si tu cliente te contrata para dar servicio a su filial maltesa.",
        "Nacionalidades no elegibles hoy según la FAQ: Afganistán, Corea del Norte, Irán, República Democrática del Congo, Somalia, Sudán del Sur, Sudán, Yemen y Venezuela (o vínculos estrechos con ellos), además de Rusia y Bielorrusia. La lista puede cambiar.",
        "Con pasaporte de la UE, del EEE o suizo: libre circulación. Hasta 3 meses sin trámites; para quedarte más, solicitas el documento eResidence en el Expatriates Unit de Identità (gratis, normalmente 5 años, online cuando ya resides en Malta). Sin el régimen del 10 %: tributas por las reglas generales de la Income Tax Act.",
    ])

    doc.add_heading("2. Requisitos y cómo se prueban", 1)
    table(doc, ["Requisito", "Fuente oficial", "Prueba"], [
        ("Ingresos", "42.000 € brutos/año (32.400 € para solicitudes anteriores al 1/4/2024)", "3 últimos extractos oficiales en PDF, sin tachar, ingresos abonados directamente en la cuenta a tu nombre"),
        ("Ingreso garantizado", "Al menos 5 meses acumulados desde la solicitud", "Contratos vigentes"),
        ("Empleo", "Contrato que muestre obligaciones, funciones y que el trabajo puede hacerse en remoto", "Contrato + extractos con la nómina"),
        ("Empresa propia", "Certificado de constitución y registro de socios (o equivalentes)", "Documentos societarios + extractos"),
        ("Freelance", "Contratos de servicios con funciones y tarifa", "Contratos + extractos con los cobros"),
        ("Antecedentes", "Original, < 6 meses al enviar, certificado por la policía nacional; traducido al inglés si hace falta", "Certificado; si tu policía lo envía directamente, a nomad.residencymalta@gov.mt"),
        ("Seguro", "Completo, anual, prepagado, ≥ 100.000 € en UE (incl. Malta) y Reino Unido, cubre la validez de la tarjeta", "Póliza, recibo, tabla de coberturas y declaración de gastos adicionales"),
        ("Vivienda", "Contrato de 12 meses en vivienda residencial (temporal previo de 15 días a 1 mes)", "Contrato, aprobación de registro de la Housing Authority, factura ARMS, fotos, m² y dormitorios"),
    ], [3, 7, 7])

    doc.add_heading("3. Pasos en orden, con plazos (caso)", 1)
    table(doc, ["Fecha (caso)", "Paso", "Plazo oficial"], [
        (f(ANTEC), "Pedir antecedentes y traducción", "< 6 meses al enviar"),
        (f(ENVIO), "Enviar la solicitud en el portal (N4 + documentos)", "Online; 2-3 meses antes de que caduque tu estancia permitida si ya estás en Schengen"),
        (f(PAGO), "Pagar 300 € por persona desde tu cuenta", "Tras el recibo de la agencia"),
        (f(APROB), "Letter of Approval in Principle", "30 días hábiles desde el pago (sin contar visados)"),
        (f(LIMITE), "Entregar seguro y alojamiento", "30 días hábiles desde la aprobación"),
        (f(LLEGADA), "Llegada con alojamiento temporal", "Con visado: entrada en 90 días; estancia temporal mínima de 15 noches"),
        (f(BIOM), "Biometría y 100 € de tarjeta", "Pides cita por email al llegar"),
        (f(TARJETA), "Recoger la tarjeta", "3-4 semanas"),
        (f(REN_DESDE) + " – " + f(REN_HASTA), "Renovación", "Entre 2 y 3 meses antes de caducar"),
        (f(CADUCA), "Fin de la exención fiscal y de la tarjeta del año 1", "12 meses desde la emisión"),
    ], [3.2, 7, 6.8])

    doc.add_heading("4. Impuestos en Malta (S.L. 123.210)", 1)
    bullets(doc, [
        "Regla 3(1): el trabajo autorizado tributa al 10 % sobre la renta imponible, con alivio por doble imposición. Esa renta es la primera capa de tu renta del año (regla 3(2)).",
        "Regla 3(3): no tributa antes de 12 meses desde la emisión del permiso o el 1/1/2024, lo que sea posterior, salvo que presentes a Residency Malta una declaración de que tu residencia en Malta no es meramente casual.",
        "Regla 3(4)-(5): el resto de tus rentas imponibles en Malta y las de tus familiares incluidos en el permiso siguen el régimen general.",
        "Regla 3(6): si eres asalariado/a, tu sueldo no pasa por la retención FSS: pagas tú.",
        "Regla 3(7): si obtienes un permiso nuevo en menos de 2 años desde que perdiste el anterior, no hay nueva exención.",
        "Regla 4: registro fiscal obligatorio (también por el periodo exento) y declaración cuando corresponda. Durante los 12 meses exentos no declaras esa renta salvo que hayas presentado la declaración de residencia no casual.",
        "Regla 4(3): si acreditas con documentación oficial que pagaste al menos un 10 % fuera por esa renta, no la declaras en Malta.",
        "Regla 6: cláusula antiabuso. Regla 7: tu presencia no hace por sí sola que tu empleador o tus clientes obtengan renta en Malta.",
        "Confírmalo: la base exacta (si admite gastos), los plazos de declaración y el número fiscal, con la MTCA o tu asesoría. Segunda y tercera renovación: declaración de cumplimiento fiscal de un profesional local.",
    ])
    table(doc, ["Año", "Periodo gravado (caso)", "Base aproximada", "10 %"], [
        ("2027", "Exento", "—", "0 €"),
        ("2028", f"{f(CADUCA + dt.timedelta(days=1))} – 31/12/2028", "38.951 €", "3.895 €"),
        ("2029", "Año completo", "54.000 €", "5.400 €"),
    ], [2, 7, 4, 4])

    doc.add_heading("5. Residencia fiscal y convenios", 1)
    bullets(doc, [
        "El permiso no te quita la residencia fiscal de tu país. Cada país aplica sus reglas: días de presencia, vivienda, familia, centro de intereses y, en algunos países, nacionalidad. Pregunta en tu país de origen qué pasa al irte y qué debes comunicar.",
        "Si dos países te consideran residente, decide el convenio de doble imposición si existe (modelo OCDE: vivienda permanente, centro de intereses vitales, estancia habitual, nacionalidad, acuerdo mutuo). Comprueba en la web de la MTCA y en la de tu país si hay convenio.",
        "Si vienes desde España: sigues siendo residente fiscal si pasas más de 183 días del año en España o aquí está el núcleo de tus intereses económicos; se presume si tu cónyuge no separado y tus hijos menores viven aquí (art. 9 LIRPF). Las ausencias esporádicas cuentan como días en España salvo que acredites residencia fiscal en otro país. España y Malta tienen convenio. Revisa también la lista española de jurisdicciones no cooperativas antes de cualquier mudanza (art. 8.2 LIRPF).",
        "Intercambio de información: tus cuentas en Malta se comunican a tu país de residencia fiscal por CRS. Declara todo donde corresponda.",
    ])

    doc.add_heading("6. Banca y pagos", 1)
    bullets(doc, [
        "Para solicitar: extractos oficiales de un banco, en PDF descargado del portal o la app, con tus ingresos abonados directamente. Si cobras a través de una plataforma, cambia la cuenta de cobro tres meses antes.",
        "La tasa de 300 € se paga desde la cuenta de la persona solicitante; la tarjeta de 100 €, sólo con tarjeta bancaria en la oficina.",
        "Para renovar: movimientos bancarios hechos en Malta que prueben 5 meses en los últimos 12. Usa tarjeta en Malta para el día a día.",
    ])

    doc.add_heading("7. Obligaciones anuales", 1)
    bullets(doc, [
        "Mantener el seguro anual vigente durante toda la tarjeta y el contrato de vivienda (cambio de domicilio: avisar en 10 días hábiles, formularios N3 y K, 50 €).",
        "Registro fiscal en Malta y declaración cuando corresponda (confírmalo con la MTCA).",
        "Revisión anual de tu residencia fiscal en tu país de origen.",
        "Renovación entre 2 y 3 meses antes de caducar, con prueba de 5 meses en Malta.",
    ])

    doc.add_heading("8. Pros y contras", 1)
    table(doc, ["Pros", "Contras"], [
        ("12 meses exentos y 10 % fijo después sobre el trabajo autorizado", "Coste de vida alto: la vivienda es la mayor parte del presupuesto"),
        ("Hasta 4 años con renovaciones", "No lleva a residencia permanente ni a ciudadanía"),
        ("Inglés como idioma oficial y trámites online", "Ningún cliente en Malta: limita tu negocio local"),
        ("Regla 4(3) si ya tributas ≥ 10 % fuera", "Seguro anual prepagado obligatorio y requisitos de vivienda exigentes"),
        ("Viajes por Schengen con el permiso (90 días de cada 180 fuera de Malta)", "Decisión discrecional, sin recurso; 12 meses de espera si te la deniegan"),
    ], [8.5, 8.5])

    doc.add_heading("9. Cuándo NO te conviene", 1)
    bullets(doc, [
        "Si tienes pasaporte europeo: no puedes pedirlo.",
        "Si tu negocio depende de clientes en Malta o quieres trabajar para empresas maltesas: necesitas otro permiso (por ejemplo, el Single Permit) y otro régimen fiscal.",
        "Si tu país de origen te seguirá considerando residente fiscal por nacionalidad, familia o intereses: el 10 % puede no ahorrarte nada.",
        "Si buscas una residencia que lleve a permanencia o ciudadanía.",
        "Si no puedes asumir un año de alquiler y un seguro prepagado.",
    ])

    doc.add_heading("10. Riesgos y errores que retrasan semanas", 1)
    bullets(doc, [
        "Seguro mensual o de viaje: se rechaza.",
        "Extractos editados, recortados o de una plataforma que no es tu banco.",
        "Antecedentes de más de 6 meses o sin traducción.",
        "Contratos que no dicen que el trabajo es en remoto o con cliente en Malta.",
        "Vivienda sin registro en la Housing Authority, sin factura ARMS o con personas registradas que no son tú.",
        "Quedarte sin días de Schengen mientras se tramita: el recibo no prorroga tu estancia.",
    ])

    doc.add_heading("11. Preguntas para Residency Malta", 1)
    bullets(doc, [
        "¿Mi póliza (adjunto la tabla de beneficios) cumple la tabla de coberturas mínimas vigente?",
        "Mis cobros pasan por [banco/plataforma]: ¿se consideran abonados directamente?",
        "¿Necesito apostilla en el certificado de antecedentes de [país]?",
        "¿Qué tasa se aplica en la renovación?",
    ], "List Number")
    doc.add_heading("12. Preguntas para tu asesoría (Malta y tu país)", 1)
    bullets(doc, [
        "¿Sobre qué base exacta se aplica el 10 %? ¿Puedo deducir gastos?",
        "¿Cuándo y cómo me registro en la MTCA y qué declaro el primer año?",
        "¿Me conviene acreditar impuesto pagado fuera (regla 4(3))?",
        "¿Mi país me seguirá considerando residente? ¿Qué tengo que comunicar al irme?",
        "¿Hay convenio entre mi país y Malta? ¿Qué artículo aplica a mis rentas?",
        "¿Tengo obligaciones de cotización social en algún país?",
        "¿Qué pasa con mis otras rentas (alquileres, dividendos, cripto)?",
        "¿Quién firmará la declaración de cumplimiento fiscal en la 2.ª y 3.ª renovación y cuánto cuesta?",
    ], "List Number")

    doc.add_heading("Fuentes", 1)
    for k, u in FUENTES:
        doc.add_paragraph(f"{k}: {u}", style="List Bullet")

    path = OUT / "guia-senior-malta-nomada.docx"
    doc.save(path)
    return path


# ── ZIP de documentos modelo ──────────────────────────────
MODELO = "> MODELO GENÉRICO. No es un documento oficial ni asesoramiento: adáptalo y haz que lo revise un profesional local. Caso de ejemplo inventado.\n\n"

DOCS_ZIP = {
    "00-checklist-documentos.md": MODELO + f"""# Checklist de documentación · Nomad Residence Permit

Fuente: checklist de Residency Malta (versión 11, marzo de 2026) y FAQ v14.1. Comprobado el {VERIFIED}.

## Solicitud nueva (antes de enviar)
- [ ] Formulario N4 (uno por persona). Consentimiento de ambos progenitores si hay menores.
- [ ] Carta de intención firmada y fechada (01-carta-de-intencion.md).
- [ ] Pasaporte: copia de TODAS las páginas, también en blanco. Un único PDF por persona.
- [ ] CV con trayectoria y estudios (02-cv-una-pagina.md).
- [ ] 3 últimos extractos bancarios oficiales en PDF descargados del banco, sin tachar, con los ingresos abonados directamente (03-carta-al-banco.md si necesitas que el banco los emita).
- [ ] Prueba de la actividad: contrato de empleo (funciones, remoto) / certificado de constitución y registro de socios / contratos de servicios (funciones y tarifa).
- [ ] Ingresos garantizados al menos 5 meses desde la solicitud.
- [ ] Antecedentes penales: original, < 6 meses al enviar, certificado por la policía nacional; traducción al inglés si no está en inglés. Si tu policía sólo lo envía a instituciones: nomad.residencymalta@gov.mt.
- [ ] Certificado de matrimonio o declaración de pareja de hecho (+2 años, fotos y 2 documentos) si incluyes pareja; partidas de nacimiento de hijos.
- [ ] Declaración de representante (firmada por ambos y un testigo) sólo si usas representante.
- [ ] Todo en PDF y en inglés o con traducción.

## Tras la Letter of Approval in Principle (30 días hábiles)
- [ ] Seguro de salud anual prepagado, ≥ 100.000 € en UE (incl. Malta) y Reino Unido, tabla de beneficios, recibo y declaración de gastos adicionales (06-declaracion-gastos-medicos.md).
- [ ] Alojamiento temporal (15 días a 1 mes, prepagado, con reserva y recibo) o contrato de 12 meses.
- [ ] Contrato de 12 meses: contrato firmado, m² y dormitorios, factura ARMS residencial a nombre del propietario (< 6 meses), fotos de fachada y puerta, aprobación del registro en la Housing Authority, baja de personas no autorizadas si las hay (04-carta-al-propietario.md).

## Traducciones, copias y apostillas
- Traducción al inglés de todo lo que no esté en inglés (la agencia no pide traductor jurado en la checklist: pregúntalo si dudas).
- Apostilla: la checklist no la menciona para los antecedentes; pide confirmación a Residency Malta para tu país antes de pedir el certificado.
- Guarda los originales: el certificado de antecedentes debe ser original.

## Renovación (2-3 meses antes de caducar)
- [ ] N4, pasaporte completo, extractos de 3 meses, contratos nuevos si han cambiado.
- [ ] Prueba de 5 meses en Malta en los últimos 12 (movimientos bancarios en Malta).
- [ ] 2.ª y 3.ª renovación: declaración de cumplimiento fiscal de un profesional local (descárgala del portal).
""",
    "01-carta-de-intencion.md": MODELO + """# Letter of Intent (modelo en inglés)

[City], [date]

To: Residency Malta Agency, Nomad Client Relations
From: [Full name], passport no. [number], [nationality]

I am writing to apply for the Nomad Residence Permit.

1. Why Malta: [your own reasons in 2-3 sentences].
2. My work: I am a [freelance front-end developer] providing services remotely to clients whose permanent establishments are outside Malta: [Client 1, country] and [Client 2, country]. Contracts attached.
3. Income: my gross income over the last 12 months was [amount] EUR, credited directly to my account at [bank]. My contracts guarantee income until [date], more than 5 months from today.
4. Malta clients: I do not and will not provide services, directly or indirectly, to companies or individuals based in Malta.
5. Housing and insurance: upon approval in principle I will submit a 12-month lease and an annual, prepaid health insurance policy covering the EU (including Malta) and the UK.

I declare that the information provided is true and complete.

[Signature] · [Date]
""",
    "02-cv-una-pagina.md": MODELO + """# CV (una página, en inglés)

**[Full name]** · [Nationality] · [Email] · [LinkedIn/portfolio]

## Professional summary
[2 lines: role, years, type of clients, remote since ...]

## Experience
- [Year–Year] · [Role] · [Client/employer, country] · remote · [one-line result]
- [Year–Year] · [Role] · [Client/employer, country] · remote

## Education
- [Degree], [Institution], [Year]

## Current remote work
- Clients/employer and their country (none based in Malta). Matches contracts and bank statements.
""",
    "03-carta-al-banco.md": MODELO + """# Carta al banco (extractos oficiales)

Asunto: Solicitud de extractos oficiales de [cuenta terminada en XXXX]

Buenos días:

Para un trámite de residencia en Malta necesito los extractos oficiales de mi cuenta [terminada en XXXX] de los meses [octubre, noviembre y diciembre de 2026], en PDF, con todos los movimientos, el nombre completo del titular y sin ocultar ningún dato.

Si la banca online ya los emite como extracto oficial, os agradezco que me confirméis que ese PDF es el documento oficial del banco.

Gracias,
[Nombre] · [DNI/pasaporte]
""",
    "04-carta-al-propietario.md": MODELO + """# Carta al propietario antes de firmar

Subject: Documents needed for my Nomad Residence Permit

Dear [Landlord],

I am interested in renting [address] for 12 months from [date]. For my residence card, Residency Malta requires:

1. A signed 12-month lease.
2. The Housing Authority registration approval of the lease.
3. The latest ARMS water and electricity bill (residential/domestic account, in the owner's name, not older than 6 months).
4. External photos showing the building name, number, main entrance and apartment door number.
5. A declaration of the area in square metres and the number of bedrooms.
6. If anyone not authorised is still registered at the property: the de-registration form and Housing Authority termination letter (or a police report).

Could you confirm you can provide these before I pay the deposit?

Kind regards,
[Name]
""",
    "05-guion-aseguradora.md": MODELO + """# Guion para pedir presupuesto del seguro

Asunto: Presupuesto de seguro de salud anual para el Nomad Residence Permit de Malta

Necesito una póliza de salud:
- Completa (no de viaje), para [persona(s), edades].
- Con cobertura mínima de 100.000 € en la Unión Europea (incluida Malta) y el Reino Unido.
- Que cumpla la tabla de coberturas mínimas de Residency Malta (adjunto el PDF de su web).
- Con prima anual pagada por adelantado (no mensual).
- Con fecha de inicio [fecha] y fin [fecha posterior a la caducidad prevista de mi tarjeta].
- Con certificado en inglés, tabla de beneficios y recibo de pago.

¿Me confirmáis por escrito que la póliza cumple estos puntos y el precio total?
""",
    "06-declaracion-gastos-medicos.md": MODELO + """# Declaración sobre gastos médicos adicionales (texto modelo)

Residency Malta pide, con la póliza, una declaración de la persona solicitante confirmando que asumirá los gastos médicos que no cubra su seguro. Si la agencia publica su propio formulario, usa el suyo.

I, [full name], passport no. [number], applicant for the Nomad Residence Permit (application [number]), declare that any medical expenses not covered by my health insurance policy [policy number, insurer] will be borne by me.

[Signature] · [Place and date]
""",
    "07-calendario-obligaciones.md": MODELO + "# Calendario de obligaciones del caso\n\n" + "\n".join(f"- {f(d)} · {k} ({who})" for d, k, who, _ in EVENTOS) + "\n\nImporta calendario-malta-nomada.ics para tener avisos.\n",
}


def build_zip():
    p = OUT / "documentos-modelo-malta.zip"
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in DOCS_ZIP.items():
            z.writestr(f"documentos-modelo-malta/{name}", text)
    p.write_bytes(buf.getvalue())
    return p


# ── Prompts ───────────────────────────────────────────────
def build_prompts():
    md = f"""# Prompts · Malta Nomad Residence Permit

45 MIN CHALLENGE · Global · ActiveXRemote. Comprobado el {VERIFIED}. Caso de ejemplo inventado.
Los prompts te ayudan a revisar y a preparar preguntas. No sustituyen a Residency Malta ni a una asesoría colegiada. Quita números de pasaporte y de cuenta antes de pegar nada.

## 1. Revisión de documentos contra la checklist oficial

```
Revisa estos documentos de mi solicitud del Nomad Residence Permit de Malta como lo haría un responsable de cumplimiento, sin sustituir a Residency Malta ni a un profesional.

Checklist oficial (versión de marzo de 2026): formulario N4, carta de intención firmada y fechada, pasaporte completo (todas las páginas, un PDF por persona), CV, 3 últimos extractos oficiales en PDF con los ingresos abonados directamente, antecedentes originales de menos de 6 meses (en inglés o traducidos), contratos que muestren funciones, remuneración y trabajo en remoto, ingresos garantizados al menos 5 meses.

Para cada documento que pego abajo dime:
1. ¿Cumple? (sí / no / dudoso) y por qué.
2. Qué falta o qué dato no cuadra entre documentos (nombres, fechas, importes, moneda).
3. Cualquier mención a clientes o servicios en Malta (motivo de exclusión).
No inventes requisitos que no estén en la lista. Responde en español de España.

[pega aquí el texto de cada documento]
```

## 2. Preparar las consultas con tus asesorías (Malta y tu país)

```
Actúa como mi preparador para una consulta con una persona asesora fiscal colegiada en Malta y otra en mi país. No me des asesoramiento: ayúdame a preparar las preguntas.

MI SITUACIÓN
- Nacionalidad: [ ] · residente fiscal hoy en: [ ]
- Trabajo: [empleo/empresa propia/freelance] para [clientes y países], ninguno en Malta
- Ingresos brutos: [ ] €/año
- Tarjeta prevista: [fecha]
- Días previstos en Malta y en mi país este año: [ ] / [ ]
- Otras rentas: [ ]

PIDO
1. Las 10 preguntas que debo llevar, ordenadas por riesgo: exención de 12 meses (S.L. 123.210, regla 3(3)), base del 10 %, regla 4(3), registro y declaración en Malta, residencia fiscal en mi país, convenio, cotizaciones, otras rentas, y declaración de cumplimiento de la 2.ª y 3.ª renovación.
2. Qué documentos llevar a cada consulta.
3. Qué datos me faltan y en qué fuente oficial los busco.
Sin inventar cifras ni artículos. Español de España.
```

## 3. Comparar pólizas de seguro contra los requisitos

```
Compara estas pólizas contra los requisitos del Nomad Residence Permit de Malta: salud completa (no de viaje), anual y prepagada, mínimo 100.000 € en la UE (incluida Malta) y el Reino Unido, tabla de coberturas mínimas de Residency Malta (la pego), y que cubra toda la validez de la tarjeta.
Haz una tabla: requisito | póliza A | póliza B | qué pedir por escrito a la aseguradora. No supongas coberturas que no estén en el texto.
[pega las condiciones de cada póliza y la tabla oficial]
```

## 4. Revisar el contrato de alquiler

```
Revisa este contrato de alquiler en Malta para mi Nomad Residence Permit. Comprueba: duración de 12 meses o más, que cubra la validez de mi tarjeta, dirección completa con número de puerta, m² y dormitorios, quién registra el contrato en la Housing Authority y cuándo, fianza y condiciones de devolución, y cláusulas de salida anticipada. Señala lo que falta y redacta 5 preguntas para el propietario. No es asesoramiento legal: lo revisará un profesional.
[pega el contrato]
```

## 5. Preparar la renovación

```
Prepara mi renovación del Nomad Residence Permit. Mi tarjeta caduca el [fecha]. Calcula la ventana de 2-3 meses antes, revisa si mis movimientos bancarios en Malta (pego un resumen por meses) prueban 5 meses en los últimos 12 y haz la lista de documentos (N4, pasaporte, extractos, contratos nuevos, y si es la 2.ª o 3.ª, la declaración de cumplimiento fiscal). Español de España.
```
"""
    p = OUT / "prompts-malta-nomada.md"
    p.write_text(md, encoding="utf-8")
    return p


if __name__ == "__main__":
    outs = [build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_comparativa(), build_prompts()]
    for p in outs:
        print(f"✓ {p.relative_to(ROOT)}  ({max(1, p.stat().st_size // 1024)} KB)")
    print("Fechas del caso:", f(ANTEC), f(ENVIO), f(PAGO), f(APROB), f(LIMITE), f(LLEGADA), f(BIOM), f(TARJETA), f(CADUCA), f(REN_DESDE), f(REN_HASTA))
