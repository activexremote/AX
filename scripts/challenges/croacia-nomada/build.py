#!/usr/bin/env python3
"""
Genera los descargables del challenge 80 «Croacia: residencia de nómada
digital» (línea GLOBAL) en private/challenges/croacia-nomada/.

    python3 scripts/challenges/croacia-nomada/build.py

Caso de EJEMPLO, inventado: Mateo Ibáñez (argentino, ingeniería backend con
contrato en la empresa ficticia Quillstack Inc., EE. UU.) y su pareja Lucía
Ferraro. Alquiler, seguro, traducciones y asesoría del caso son supuestos
inventados, no precios de mercado.

Fuentes oficiales comprobadas el 4-5 de diciembre de 2026: MUP (estancia
temporal de nómadas digitales), Porezna uprava (rentas no sujetas, punto 26;
OIB) y gov.hr (registro de domicilio). Información general, no asesoramiento.

Archivos:
  1. croacia-nomada-costes-y-plazos.xlsx   8 pestañas con fórmulas.
  2. guia-senior-croacia-nomada.docx       Guía senior con fuentes.
  3. documentos-modelo-croacia.zip         Checklist y modelos (md).
  4. calendario-croacia-nomada.ics         Plazos y obligaciones.
  5. calendario-croacia-nomada.csv         Lo mismo en tabla.
  6. comparativa-alternativas-croacia.csv  Matriz ponderada.
  7. prompts-croacia-nomada.md             Prompts de revisión y asesoría.
"""

from __future__ import annotations

import calendar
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
OUT = ROOT / "private" / "challenges" / "croacia-nomada"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
CASO = "CASO DE EJEMPLO INVENTADO: Mateo Ibáñez (argentino, ingeniería backend con contrato en la empresa ficticia Quillstack Inc., EE. UU.) y su pareja Lucía Ferraro. Cambia cada dato por los tuyos."
AVISO = "Información general, no asesoramiento. Requisitos, importes, tasas e impuestos cambian cada año: confírmalos en la fuente oficial (pestaña Fuentes), con el MUP, la Porezna uprava y asesoría colegiada en Croacia y en tu país."

ENTRADA = dt.date(2027, 4, 1)
SOLICITUD = dt.date(2027, 2, 8)
MESES = 18

URL = {
    "mup": "https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-digital-nomads/286833",
    "portal": "https://digitalnomadscroatia.mup.hr/Pages/Zahtjev2",
    "porezna": "https://porezna-uprava.gov.hr/hr/primici-na-koje-se-ne-placa-porez-na-dohodak/4665",
    "oib": "https://porezna-uprava.gov.hr/en/foreign-person/7873",
    "registro": "https://gov.hr/en/registration-of-temporary-residence-for-third-country-nationals/1210",
    "eee": "https://mup.gov.hr/aliens-281621/stay-and-work/short-term-temporary-and-permanent-stay-of-eea-nationals/281689",
    "eeeReg": "https://gov.hr/en/registration-of-temporary-residence-for-eea-nationals/1208",
    "mvep": "https://mvep.gov.hr/consular-information-100882/granting-stay-in-croatia-179956/179956",
    "reincidencia": "https://www.argentina.gob.ar/justicia/reincidencia",
    "hkps": "https://hkps.hr/",
    "cdi": "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx",
    "irpf": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
    "schengen": "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en",
}

FUENTES = [
    ("MUP · estancia temporal de nómadas digitales (requisitos, 3.622,50 €/mes, 43.470 € / 65.205 €, tasas, 18 meses, prórroga, 6 meses, familia, domicilio)", URL["mup"]),
    ("MUP · solicitud online", URL["portal"]),
    ("Porezna uprava · rentas no sujetas al impuesto sobre la renta (punto 26: nómadas digitales)", URL["porezna"]),
    ("Porezna uprava · OIB para personas extranjeras", URL["oib"]),
    ("gov.hr · registro de domicilio de nacionales de terceros países", URL["registro"]),
    ("MUP · estancia de nacionales del EEE", URL["eee"]),
    ("gov.hr · registro de residencia temporal del EEE (8 días tras 3 meses)", URL["eeeReg"]),
    ("Ministerio de Exteriores de Croacia · estancias", URL["mvep"]),
    ("Argentina · Registro Nacional de Reincidencia", URL["reincidencia"]),
    ("Hrvatska komora poreznih savjetnika (asesores fiscales)", URL["hkps"]),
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
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=TEAL)
NOTE = Font(italic=True, size=9, color="6C6880")
LINK = Font(color="1A73E8", underline="single")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
EUR = '#,##0.00 "€"'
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

    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Croacia · residencia temporal de nómada digital: costes, plazos e impuestos", f"45 MIN CHALLENGE · Global · ActiveXRemote · fuentes oficiales comprobadas el {VERIFIED}")
    lines = [
        CASO,
        AVISO,
        "",
        "CÓMO SE USA",
        "1. Supuestos: rellena lo amarillo. Todo lo demás lee de aquí.",
        "2. Requisitos: semáforo de los requisitos del MUP y cálculo del umbral con familia (2,5 × salario neto medio + 10 % por familiar).",
        "3. Cronograma: entrada, domicilio (3 días), OIB, reagrupación, prórroga (60 días antes), fin y nueva solicitud (6 meses después).",
        "4. Impuestos: una fila por renta. La hoja marca qué cubre la exención de los nómadas (Porezna uprava, punto 26) y qué no.",
        "5. Costes: meses 1-12 y meses 13-18. Gris = dato oficial; amarillo = supuesto del caso que debes sustituir.",
        "6. Comparativa: matriz ponderada con 5 alternativas. Notas 1-5 = juicios del caso, no datos de mercado.",
        "",
        "LAS FÓRMULAS CLAVE",
        "Umbral mensual = 2,5 × salario neto medio del año anterior + 10 % del salario neto medio × familiares.",
        "Importe en cuenta (sin familia) = umbral × meses (12 → 43.470 €; 18 → 65.205 €).",
        "Fin de la estancia = FECHA.MES(entrada; meses) − 1. Prórroga como tarde = fin − 60. Nueva solicitud = FECHA.MES(fin; 6).",
        "Pasaporte válido como mínimo hasta = FECHA.MES(fin; 3).",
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
        (4, "Tú", None, None),
        (5, "Nacionalidad (escribe «UE» si tienes pasaporte de la UE, del EEE o suizo)", "Argentina", None),
        (6, "¿Necesitas visado para Schengen? (Sí/No)", "No", None),
        (7, "País de registro del empleador o de tu empresa", "Estados Unidos", None),
        (8, "Ingresos al mes (€, como en tus extractos o nóminas)", 6000, EUR0),
        (9, "Familiares que vienen contigo", 1, None),
        (10, "Meses que pides (máximo 18)", MESES, None),
        (11, "Fecha de entrada en Croacia", ENTRADA, DATE),
        (12, "Fecha de la solicitud online", SOLICITUD, DATE),
        (13, "¿Trabajas o das servicios a empleadores en Croacia? (Sí/No)", "No", None),
        (14, "Caducidad de tu pasaporte", dt.date(2031, 6, 30), DATE),
        (15, "Salario neto medio del año anterior según el MUP (€)", 1449, EUR),
        (16, "Multiplicador del umbral (MUP)", 2.5, None),
    ]
    for r, k, v, fmt in rows:
        sup.cell(row=r, column=2, value=k)
        if v is None:
            sup.cell(row=r, column=2).font = Font(bold=True, color=TEAL)
            continue
        put(sup, f"C{r}", v, INPUT, fmt)
    sup["D15"] = "3.622,50 / 2,5. Cámbialo cuando el MUP publique la cifra nueva."
    sup["D15"].font = NOTE
    sup["B18"] = "Resultados"
    sup["B18"].font = Font(bold=True, color=TEAL)
    res = [
        (19, "Umbral mensual sin familia (€)", "=C15*C16", EUR),
        (20, "Suplemento por familiar (10 % del salario neto medio, €)", "=C15*10%", EUR),
        (21, "Umbral mensual con tu familia (€)", "=C19+C9*C20", EUR),
        (22, "¿Llegas al umbral?", '=IF(C8>=C21,"Sí","No")', None),
        (23, "Importe en cuenta equivalente (sin familia, €)", "=C19*C10", EUR),
        (24, "¿Elegible en lo que puedes comprobar hoy?", '=IF(AND(C5<>"UE",C13="No",C7<>"Croacia",C22="Sí",C10<=18,C14>=C27),"Elegible","Revisar")', None),
        (25, "Fin de la estancia", "=EDATE(C11,C10)-1", DATE),
        (26, "Prórroga: pedir como tarde (si te conceden menos)", "=C25-60", DATE),
        (27, "Pasaporte válido como mínimo hasta", "=EDATE(C25,3)", DATE),
        (28, "Nueva solicitud como nómada desde", "=EDATE(C25,6)", DATE),
        (29, "Tasas por persona en comisaría/online (€)", "=46.45+9.29+31.85", EUR),
        (30, "Tasas de tu familia (€)", "=C29*(1+C9)", EUR),
    ]
    for r, k, f, fmt in res:
        sup.cell(row=r, column=2, value=k)
        put(sup, f"C{r}", f, CALC, fmt, bold=True)
    for ref in ("C22", "C24"):
        sup.conditional_formatting.add(ref, CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
        sup.conditional_formatting.add(ref, CellIsRule(operator="equal", formula=['"Elegible"'], fill=OKF))
        sup.conditional_formatting.add(ref, CellIsRule(operator="equal", formula=['"No"'], fill=BADF))
        sup.conditional_formatting.add(ref, CellIsRule(operator="equal", formula=['"Revisar"'], fill=BADF))
    for ref, opts in (("C6", "Sí,No"), ("C13", "Sí,No")):
        dv = DataValidation(type="list", formula1=f'"{opts}"', allow_blank=False)
        sup.add_data_validation(dv)
        dv.add(ref)
    widths(sup, {"A": 3, "B": 70, "C": 18, "D": 60})

    # ── Requisitos ────────────────────────────────────────
    rq = wb.create_sheet("Requisitos")
    title(rq, "Requisitos del MUP · semáforo", "Verde: cumples · Rojo: revisa.")
    header(rq, 4, ["Requisito", "Lo que pide la fuente oficial", "Tu dato", "Estado", "Cómo lo pruebas"])
    req = [
        ("Nacionalidad", "Nacional de tercer país: fuera de la UE, del EEE y de Suiza.", "=Supuestos!C5", '=IF(Supuestos!C5="UE","Rojo","Verde")', "Pasaporte"),
        ("Empleador no croata", "Trabajas por medios de comunicación para un empleador o empresa propia NO registrados en Croacia.", "=Supuestos!C7", '=IF(Supuestos!C7="Croacia","Rojo","Verde")', "Declaración del empleador + contrato, o registro de tu empresa y prueba de trabajo"),
        ("Sin servicios en Croacia", "No trabajas ni prestas servicios a empleadores en Croacia.", "=Supuestos!C13", '=IF(Supuestos!C13="No","Verde","Rojo")', "Contrato y facturas"),
        ("Medios económicos", "2,5 × salario neto medio (3.622,50 €/mes) + 10 % por familiar; 6 meses de extractos o nóminas, o importe en cuenta.", "=Supuestos!C8", '=IF(Supuestos!C22="Sí","Verde","Rojo")', "PDF de 2 MB o menos, con la moneda; traducción autorizada"),
        ("Duración pedida", "Hasta 18 meses.", "=Supuestos!C10", '=IF(Supuestos!C10<=18,"Verde","Rojo")', "Solicitud"),
        ("Pasaporte", "Válido 3 meses más que la estancia pedida.", "=Supuestos!C14", '=IF(Supuestos!C14>=Supuestos!C27,"Verde","Rojo")', "Copia del pasaporte"),
        ("Seguro", "De viaje o salud privado que cubra Croacia durante todo el periodo.", "Certificado", '="Verde"', "Certificado de la aseguradora (traducción autorizada si hace falta)"),
        ("Antecedentes", "De tu país de nacionalidad y de cualquier país donde hayas vivido más de 1 año, legalizados. No hace falta en la prórroga.", "Apostillado", '="Verde"', "Certificado + apostilla + traducción autorizada"),
        ("Dirección en Croacia", "Una dirección; una reserva de hotel u hostal vale como temporal.", "Split", '="Verde"', "Contrato o reserva"),
    ]
    for i, (k, v, dato, est, prueba) in enumerate(req):
        r = 5 + i
        for j, x in enumerate([k, v, dato, est, prueba]):
            c = rq.cell(row=r, column=2 + j, value=x)
            c.alignment = WRAP
            c.border = BOX
        rq.cell(row=r, column=4).fill = CALC
        rq.cell(row=r, column=5).fill = CALC
        rq.row_dimensions[r].height = 46
    rq["D8"].number_format = EUR0
    rq["D10"].number_format = DATE
    rq.conditional_formatting.add("E5:E13", CellIsRule(operator="equal", formula=['"Verde"'], fill=OKF))
    rq.conditional_formatting.add("E5:E13", CellIsRule(operator="equal", formula=['"Rojo"'], fill=BADF))
    rq["B15"] = "Verdes"
    put(rq, "C15", '=COUNTIF(E5:E13,"Verde")&" de 9"', CALC, bold=True)
    rq["B17"] = "Umbral con familia"
    rq["B17"].font = BOLD
    header(rq, 18, ["Concepto", "Importe (€/mes)"])
    put(rq, "B19", "2,5 × salario neto medio")
    put(rq, "C19", "=Supuestos!C19", CALC, EUR)
    put(rq, "B20", "Familiares × 10 % del salario neto medio")
    put(rq, "C20", "=Supuestos!C9*Supuestos!C20", CALC, EUR)
    put(rq, "B21", "Total que necesitas", bold=True)
    put(rq, "C21", "=C19+C20", CALC, EUR, True)
    put(rq, "B22", "Tus ingresos al mes")
    put(rq, "C22", "=Supuestos!C8", CALC, EUR)
    put(rq, "B23", "Margen", bold=True)
    put(rq, "C23", "=C22-C21", CALC, EUR, True)
    rq.conditional_formatting.add("C23", CellIsRule(operator="lessThan", formula=["0"], fill=BADF))
    rq.conditional_formatting.add("C23", CellIsRule(operator="greaterThanOrEqual", formula=["0"], fill=OKF))
    rq["B25"] = "Alternativa en cuenta (MUP): 43.470 € para 12 meses; 65.205 € para 18. Con familia, el importe: confírmalo con el MUP."
    rq["B25"].font = NOTE
    widths(rq, {"A": 3, "B": 34, "C": 56, "D": 18, "E": 12, "F": 50})

    # ── Cronograma ────────────────────────────────────────
    cr = wb.create_sheet("Cronograma")
    title(cr, "Cronograma día a día", "Las fechas salen de Supuestos y de los plazos del MUP. El MUP no publica plazo de resolución.")
    header(cr, 4, ["Hito", "Regla (fuente)", "Fecha", "Qué haces", "¿Hecho?"])
    crono = [
        ("Pedir antecedentes, apostilla y traducción", "Lo que más tarda (caso: 3-4 semanas antes)", "=Supuestos!C12-24", "Certificado de tu país y de cada país donde viviste > 1 año."),
        ("Pedir certificado del seguro", "Cubre Croacia todo el periodo (MUP)", "=Supuestos!C12-7", "Con fechas desde la entrada hasta el fin."),
        ("Solicitud online", "Portal del MUP", "=Supuestos!C12", "Medios en un PDF ≤ 2 MB. Dirección real o de hotel."),
        ("Resolución (margen del caso)", "Sin plazo publicado", "=Supuestos!C12+42", "El caso deja 6 semanas. Si necesitas visado, súmale el visado D."),
        ("Entrada en Croacia", "Supuestos", "=Supuestos!C11", ""),
        ("Registro de domicilio", "3 días desde la entrada (MUP)", "=D9+2", "Comisaría de tu zona, formulario 16a. Repite en cada mudanza."),
        ("OIB", "Porezna uprava (en persona o con apoderado)", "=D9+5", "Con el pasaporte."),
        ("Solicitud de reagrupación de la familia", "Sólo después de la concesión al nómada (MUP)", "=D9+11", "Antes, se rechaza."),
        ("Revisión fiscal anual", "Asesoría (caso)", "=DATE(YEAR(D9),12,1)", "Días en tu país de origen y otras rentas."),
        ("Prórroga: como tarde", "60 días antes de caducar (MUP)", "=Supuestos!C26", "Sólo si te concedieron menos de lo que necesitas. Máximo 6 meses."),
        ("Fin de la estancia", "Hasta 18 meses (MUP)", "=Supuestos!C25", "Sin renovación como nómada."),
        ("Nueva solicitud como nómada", "6 meses después de caducar (MUP)", "=Supuestos!C28", "En la espera, estancia corta: 90/180 sin visado."),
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
    widths(cr, {"A": 3, "B": 40, "C": 42, "D": 13, "E": 62, "F": 9})
    cr.freeze_panes = "B5"

    # ── Impuestos ─────────────────────────────────────────
    im = wb.create_sheet("Impuestos")
    title(im, "Tus rentas: exentas y no exentas en Croacia", "Exención: rentas del trabajo o actividad para un empleador no registrado en Croacia, con estatus de nómada (Porezna uprava, punto 26).")
    header(im, 4, ["Renta", "Pagador", "País de registro del pagador", "¿La cobras con estatus de nómada vigente? (Sí/No)", "Importe anual (€)", "Resultado", "Qué hacer"])
    rentas = [
        ("Sueldo", "Quillstack Inc.", "Estados Unidos", "Sí", 72000),
        ("Alquiler de piso en Buenos Aires", "Inquilino", "Argentina", "Sí", 6000),
        ("Proyecto para empresa croata", "Empresa croata (ejemplo)", "Croacia", "Sí", 0),
        ("Sueldo tras cambiar a otro permiso", "Quillstack Inc.", "Estados Unidos", "No", 0),
    ]
    for i, (k, pag, pais, est, imp) in enumerate(rentas):
        r = 5 + i
        put(im, f"B{r}", k, INPUT)
        put(im, f"C{r}", pag, INPUT)
        put(im, f"D{r}", pais, INPUT)
        put(im, f"E{r}", est, INPUT)
        put(im, f"F{r}", imp, INPUT, EUR0)
        put(im, f"G{r}", f'=IF(D{r}="Croacia","No permitido con este estatus",IF(AND(E{r}="Sí",OR(B{r}="Sueldo",ISNUMBER(SEARCH("trabajo",B{r})),ISNUMBER(SEARCH("sueldo",B{r})))),"Exenta (punto 26)","Fuera de la exención"))', CALC)
        put(im, f"H{r}", f'=IF(G{r}="Exenta (punto 26)","Guarda contrato y nóminas; confirma si hay que presentar algo",IF(G{r}="No permitido con este estatus","No lo aceptes: excluye del estatus","Llévalo a la asesoría (Croacia y tu país)"))', CALC)
        im[f"H{r}"].alignment = WRAP
    for r in range(9, 13):
        for col in "BCDEF":
            put(im, f"{col}{r}", None, INPUT)
        put(im, f"G{r}", f'=IF(B{r}="","",IF(D{r}="Croacia","No permitido con este estatus",IF(AND(E{r}="Sí",OR(ISNUMBER(SEARCH("trabajo",B{r})),ISNUMBER(SEARCH("sueldo",B{r})))),"Exenta (punto 26)","Fuera de la exención")))', CALC)
    im.conditional_formatting.add("G5:G12", CellIsRule(operator="equal", formula=['"Exenta (punto 26)"'], fill=OKF))
    im.conditional_formatting.add("G5:G12", CellIsRule(operator="equal", formula=['"No permitido con este estatus"'], fill=BADF))
    put(im, "B14", "Total exento (€/año)", bold=True)
    put(im, "F14", '=SUMIF(G5:G12,"Exenta (punto 26)",F5:F12)', CALC, EUR0, True)
    put(im, "B15", "Total fuera de la exención (€/año)", bold=True)
    put(im, "F15", '=SUMIF(G5:G12,"Fuera de la exención",F5:F12)', CALC, EUR0, True)
    put(im, "B17", "Días previstos en tu país de origen este año", bold=True)
    put(im, "F17", 30, INPUT)
    notas = [
        "La hoja clasifica por palabras («sueldo», «trabajo»): revisa cada fila. Si trabajas como autónomo/a con empresa propia extranjera, confirma con la Porezna uprava cómo se aplica a tu caso.",
        "La exención va con el estatus: fuera de las fechas del estatus no aplica.",
        "Tu país de origen aplica sus propias reglas de residencia (días, familia, intereses, nacionalidad). Revisa también si hay convenio con Croacia.",
        "Desde España: residente si > 183 días o núcleo de intereses en España (art. 9 LIRPF). España y Croacia tienen convenio.",
    ]
    for i, n in enumerate(notas):
        im.cell(row=19 + i, column=2, value=n).font = NOTE
    widths(im, {"A": 3, "B": 36, "C": 24, "D": 22, "E": 20, "F": 16, "G": 28, "H": 56})

    # ── Costes ────────────────────────────────────────────
    co = wb.create_sheet("Costes")
    title(co, "Costes: meses 1-12 y meses 13 en adelante", "Gris = dato oficial (MUP). Amarillo = supuesto del caso: pon tu presupuesto.")
    put(co, "B4", "Personas (tú + familia)")
    put(co, "C4", "=1+Supuestos!C9", CALC)
    put(co, "B5", "Meses de estancia")
    put(co, "C5", "=Supuestos!C10", CALC)
    put(co, "B6", "Seguro por persona y mes (€)")
    put(co, "C6", 100, INPUT, EUR0)
    put(co, "D6", "Supuesto del caso", None)
    put(co, "B7", "Alquiler al mes (€)")
    put(co, "C7", 1300, INPUT, EUR0)
    put(co, "D7", "Supuesto del caso: Split", None)
    header(co, 9, ["Concepto", "Meses 1-12 (€)", "Meses 13+ (€)", "Tipo", "Nota / fuente"])
    costes = [
        ("Tasas MUP (por persona 46,45 + 9,29 + 31,85)", "=Supuestos!C30", 0, "Oficial", "MUP: comisaría/online. En misión diplomática: 55,74 € + visado D 93 € o tarjeta 41,14 €."),
        ("Antecedentes, apostilla y traducción", "=180*C4", 0, "Supuesto", "Supuesto del caso: 180 € por persona."),
        ("Traducción de seguro, medios y contrato", 240, 0, "Supuesto", "Supuesto del caso."),
        ("Seguro de salud", "=C6*C4*MIN(12,C5)", "=C6*C4*MAX(0,C5-12)", "Supuesto", "Precio por persona y mes en C6."),
        ("Alquiler", "=C7*MIN(12,C5)", "=C7*MAX(0,C5-12)", "Supuesto", "Alquiler mensual en C7."),
        ("Fianza (recuperable)", "=C7", 0, "Supuesto", "Supuesto del caso: 1 mes."),
        ("Asesoría fiscal (Croacia + tu país)", 700, 300, "Supuesto", "Supuesto del caso."),
        ("Impuesto croata sobre el sueldo del empleador no croata", 0, 0, "Oficial", "Exento con estatus de nómada (Porezna uprava, punto 26). Otras rentas: pestaña Impuestos."),
        ("Vuelos y otros (tuyo)", 0, 0, "Supuesto", "Añade lo tuyo."),
    ]
    for i, (k, a, b, tipo, nota) in enumerate(costes):
        r = 10 + i
        fill = CALC if tipo == "Oficial" else INPUT
        put(co, f"B{r}", k, bold=True)
        put(co, f"C{r}", a, fill, EUR)
        put(co, f"D{r}", b, fill, EUR)
        put(co, f"E{r}", tipo)
        put(co, f"F{r}", nota)
        co[f"F{r}"].alignment = WRAP
    last = 9 + len(costes)
    put(co, f"B{last + 1}", "Total", bold=True)
    put(co, f"C{last + 1}", f"=SUM(C10:C{last})", CALC, EUR, True)
    put(co, f"D{last + 1}", f"=SUM(D10:D{last})", CALC, EUR, True)
    put(co, f"B{last + 2}", "Total de toda la estancia", bold=True)
    put(co, f"C{last + 2}", f"=C{last + 1}+D{last + 1}", CALC, EUR, True)
    put(co, f"B{last + 3}", "Coste medio al mes")
    put(co, f"C{last + 3}", f"=C{last + 2}/C5", CALC, EUR)
    widths(co, {"A": 3, "B": 50, "C": 16, "D": 16, "E": 11, "F": 80})

    # ── Comparativa ───────────────────────────────────────
    cp = wb.create_sheet("Comparativa")
    title(cp, "Comparativa ponderada de alternativas (plan de 18 meses)", "Notas 1-5: juicios del caso, no datos de mercado. Umbrales comprobados en fuentes oficiales el 04/12/2026.")
    pesos = [("Requisito de ingresos", 20), ("Fiscalidad del trabajo", 30), ("Duración", 10), ("Coste de vida (caso)", 25), ("Idioma y trámites", 15)]
    put(cp, "B3", "Pesos (suman 100) →", bold=True)
    for j, (_, w) in enumerate(pesos):
        put(cp, f"{chr(ord('F') + j)}3", w, INPUT, bold=True)
    put(cp, "K3", "=SUM(F3:J3)", CALC, bold=True)
    cp.conditional_formatting.add("K3", CellIsRule(operator="notEqual", formula=["100"], fill=BADF))
    header(cp, 4, ["Alternativa", "Umbral de ingresos", "Fiscalidad del trabajo", "Duración"] + [k for k, _ in pesos] + ["Total (0-100)", "Puesto"])
    alts = [
        ("Croacia · estancia de nómada digital", "3.622,50 €/mes (MUP)", "Exención del trabajo para empleador no croata", "Hasta 18 meses; nueva solicitud 6 meses después", [4, 5, 2, 4, 3]),
        ("Malta · Nomad Residence Permit", "42.000 €/año", "12 meses exentos, luego 10 % (S.L. 123.210)", "1 año + 3 renovaciones", [4, 4, 5, 2, 5]),
        ("España · visado de teletrabajo internacional", "200 % del SMI: 34.188 €/año (SMI 2026)", "IRPF o régimen de impatriados", "Residencia de 3 años", [5, 3, 5, 3, 4]),
        ("Estonia · Digital Nomad Visa", "4.500 € brutos/mes", "Riesgo de residencia si pasas de 183 días", "Hasta 365 días", [3, 3, 2, 3, 4]),
        ("Portugal · visado D8", "4 × salario mínimo: 3.680 €/mes", "Régimen general: confírmalo", "Visado de residencia renovable", [4, 2, 4, 3, 3]),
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
    widths(cp, {"A": 3, "B": 40, "C": 30, "D": 36, "E": 32, "F": 11, "G": 11, "H": 11, "I": 11, "J": 11, "K": 12, "L": 8})

    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales", f"Comprobadas el {VERIFIED}.")
    header(fu, 4, ["Qué", "Enlace"])
    for i, (k, u) in enumerate(FUENTES):
        r = 5 + i
        put(fu, f"B{r}", k)
        c = put(fu, f"C{r}", u)
        c.hyperlink = u
        c.font = LINK
    widths(fu, {"A": 3, "B": 100, "C": 100})

    path = OUT / "croacia-nomada-costes-y-plazos.xlsx"
    wb.save(path)
    return path


def add_months(d: dt.date, m: int) -> dt.date:
    y, mo = divmod(d.month - 1 + m, 12)
    y += d.year
    mo += 1
    return dt.date(y, mo, min(d.day, calendar.monthrange(y, mo)[1]))


FIN = add_months(ENTRADA, MESES) - dt.timedelta(days=1)
PRORROGA = FIN - dt.timedelta(days=60)
NUEVA = add_months(FIN, 6)
PASAPORTE = add_months(FIN, 3)
ANTEC = SOLICITUD - dt.timedelta(days=24)

EVENTOS = [
    (ANTEC, "Pedir antecedentes, apostilla y traducción autorizada", "Tú", URL["reincidencia"]),
    (SOLICITUD - dt.timedelta(days=7), "Pedir el certificado del seguro (todo el periodo, cubre Croacia)", "Tú", URL["mup"]),
    (SOLICITUD - dt.timedelta(days=3), "Revisar la carpeta con el prompt de revisión", "Tú", "prompts-croacia-nomada.md"),
    (SOLICITUD, "Enviar la solicitud online", "Tú", URL["portal"]),
    (SOLICITUD + dt.timedelta(days=42), "Margen del caso: resolución prevista (sin plazo oficial)", "MUP", URL["mup"]),
    (ENTRADA, "Entrada en Croacia", "Tú", ""),
    (ENTRADA + dt.timedelta(days=2), "Límite para registrar el domicilio en comisaría (formulario 16a)", "Tú", URL["registro"]),
    (ENTRADA + dt.timedelta(days=5), "Pedir el OIB en la Porezna uprava", "Tú", URL["oib"]),
    (ENTRADA + dt.timedelta(days=11), "Solicitud de reagrupación de la familia", "Tú + familia", URL["mup"]),
    (dt.date(ENTRADA.year, 12, 1), "Revisión fiscal anual: días en tu país y otras rentas", "Tú + asesoría", URL["porezna"]),
    (dt.date(ENTRADA.year + 1, 12, 1), "Revisión fiscal anual: días en tu país y otras rentas", "Tú + asesoría", URL["porezna"]),
    (PRORROGA, "Último día para pedir prórroga (si te concedieron menos)", "Tú", URL["mup"]),
    (FIN - dt.timedelta(days=90), "Plan de salida: dónde estarás los 6 meses de espera", "Tú", URL["schengen"]),
    (FIN, "Fin de la estancia de nómada digital", "Tú", URL["mup"]),
    (NUEVA, "Puedes volver a solicitar como nómada", "Tú", URL["mup"]),
]


def build_calendar():
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE Croacia//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Croacia nómada digital (caso de ejemplo)"]
    for i, (d, k, who, src) in enumerate(EVENTOS):
        ics += [
            "BEGIN:VEVENT",
            f"UID:croacia-nomada-{i}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"DTEND;VALUE=DATE:{(d + dt.timedelta(days=1)):%Y%m%d}",
            f"SUMMARY:{k}",
            f"DESCRIPTION:Responsable: {who}. Fuente: {src or 'tu plan'}. Caso de ejemplo: cambia las fechas por las de tu hoja.",
            "BEGIN:VALARM",
            "TRIGGER:-P3D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{k}",
            "END:VALARM",
            "END:VEVENT",
        ]
    ics.append("END:VCALENDAR")
    p1 = OUT / "calendario-croacia-nomada.ics"
    p1.write_text("\r\n".join(ics) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-croacia-nomada.csv"
    with p2.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Obligación", "Responsable", "Fuente", "Hecho"])
        for d, k, who, src in EVENTOS:
            w.writerow([d.strftime("%d/%m/%Y"), k, who, src, "No"])
    return p1, p2


def build_comparativa():
    p = OUT / "comparativa-alternativas-croacia.csv"
    pesos = [20, 30, 10, 25, 15]
    rows = [
        ("Croacia · nómada digital", "3.622,50 €/mes", "Exento (empleador no croata)", "Hasta 18 meses", [4, 5, 2, 4, 3], "mup.gov.hr"),
        ("Malta · Nomad Residence Permit", "42.000 €/año", "12 meses exentos, luego 10 %", "1 año + 3 renovaciones", [4, 4, 5, 2, 5], "nomad.residencymalta.gov.mt"),
        ("España · teletrabajo internacional", "34.188 €/año (SMI 2026)", "IRPF o impatriados", "Residencia de 3 años", [5, 3, 5, 3, 4], "exteriores.gob.es"),
        ("Estonia · Digital Nomad Visa", "4.500 €/mes", "Riesgo de residencia > 183 días", "Hasta 365 días", [3, 3, 2, 3, 4], "e-resident.gov.ee"),
        ("Portugal · visado D8", "3.680 €/mes", "Régimen general: confírmalo", "Residencia renovable", [4, 2, 4, 3, 3], "vistos.mne.gov.pt"),
    ]
    with p.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Alternativa", "Umbral", "Fiscalidad del trabajo", "Duración", "Ingresos (20)", "Fiscalidad (30)", "Duración (10)", "Coste de vida (25)", "Idioma y trámites (15)", "Total 0-100", "Fuente", "Nota"])
        for k, u, fi, du, pp, src in rows:
            tot = round(sum(a * b for a, b in zip(pp, pesos)) / 5)
            w.writerow([k, u, fi, du, *pp, tot, src, "Notas = juicios del caso inventado para 18 meses, no datos de mercado"])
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

    doc.add_heading("Croacia · residencia temporal de nómada digital: guía senior", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · Global · ActiveXRemote. Fuentes oficiales comprobadas el {VERIFIED}.")
    note(doc, AVISO + " " + CASO)

    doc.add_heading("1. ¿Es tu vía?", 1)
    bullets(doc, [
        "Es para nacionales de terceros países (fuera de la UE, del EEE y de Suiza) que trabajan mediante tecnología de comunicación para un empleador o una empresa propia que NO están registrados en Croacia, y que no trabajan ni prestan servicios a empleadores en Croacia.",
        "Con pasaporte de la UE, del EEE o suizo no puedes pedirlo: libre circulación. Si te quedas más de 3 meses, registras tu residencia temporal en la comisaría como tarde 8 días después de cumplirlos (gov.hr). Sin estatus de nómada no hay exención: tributas por las reglas generales si pasas a ser residente fiscal.",
        "Dónde se pide: online en el portal del MUP; en comisaría sólo si ya estás en Croacia legalmente; en misión diplomática si tu nacionalidad necesita visado (si quien necesita visado lo presenta en comisaría, se rechaza). Quien no necesita visado también puede pedirlo en una misión.",
    ])

    doc.add_heading("2. Requisitos y cómo se prueban", 1)
    table(doc, ["Requisito", "Fuente oficial (MUP)", "Prueba"], [
        ("Medios", "2,5 salarios netos medios del año anterior: 3.622,50 €/mes. +10 % del salario neto medio por familiar o pareja (144,90 €)", "Extracto con ingreso regular o nóminas de 6 meses; o 43.470 € (12 meses) / 65.205 € (18 meses) en cuenta. PDF ≤ 2 MB"),
        ("Propósito", "Empleo o trabajo para empresa no registrada en Croacia", "Declaración del empleador + contrato; o registro de tu empresa y prueba de trabajo"),
        ("Seguro", "De viaje o salud privado, cubre Croacia todo el periodo", "Certificado"),
        ("Antecedentes", "Del país de nacionalidad o de residencia de más de 1 año, legalizado. No en la prórroga", "Certificado + apostilla + traducción autorizada"),
        ("Pasaporte", "Válido 3 meses más que la estancia pedida", "Copia"),
        ("Dirección", "Dirección en Croacia; hotel u hostal vale como temporal", "Contrato o reserva"),
        ("Idioma", "Copias en croata o inglés; seguro, medios, propósito y antecedentes con traductor autorizado e indicando la moneda", "Traducciones"),
    ], [3, 7, 7])

    doc.add_heading("3. Pasos en orden, con plazos (caso)", 1)
    table(doc, ["Fecha (caso)", "Paso", "Plazo oficial"], [
        (f(ANTEC), "Antecedentes, apostilla y traducción", "Lo que más tarda"),
        (f(SOLICITUD), "Solicitud online", "—"),
        (f(SOLICITUD + dt.timedelta(days=42)), "Resolución (margen del caso)", "Sin plazo publicado"),
        (f(ENTRADA), "Entrada", "—"),
        (f(ENTRADA + dt.timedelta(days=2)), "Registro de domicilio en comisaría (formulario 16a)", "3 días desde la entrada o el cambio de casa"),
        (f(ENTRADA + dt.timedelta(days=5)), "OIB en la Porezna uprava", "En persona o con apoderado"),
        (f(ENTRADA + dt.timedelta(days=11)), "Reagrupación de la familia", "Sólo tras la concesión al nómada"),
        (f(PRORROGA), "Prórroga (si te concedieron menos)", "Como tarde 60 días antes; máximo 6 meses"),
        (f(FIN), "Fin de la estancia", "Hasta 18 meses"),
        (f(NUEVA), "Nueva solicitud como nómada", "6 meses después de caducar"),
    ], [3.2, 7, 6.8])
    doc.add_paragraph("El MUP también indica que el registro debe hacerse en los 30 días desde el inicio de la estancia (o 6 meses si se exige visado D), o se revoca: confirma en tu comisaría qué plazo se te aplica y regístrate en cuanto llegues.")

    doc.add_heading("4. Tasas", 1)
    table(doc, ["Vía", "Concepto", "Importe"], [
        ("Comisaría / online", "Estancia temporal", "46,45 €"),
        ("Comisaría / online", "Tasa administrativa", "9,29 €"),
        ("Comisaría / online", "Tarjeta biométrica (urgente: 59,73 €)", "31,85 €"),
        ("Misión diplomática", "Estancia temporal", "55,74 €"),
        ("Misión diplomática", "Visado D (más VFS si aplica) o tarjeta biométrica", "93,00 € / 41,14 €"),
    ], [5, 8, 4])
    doc.add_paragraph("Sin OIB, pagas con el número de referencia que indica el MUP.")

    doc.add_heading("5. Impuestos en Croacia y sus límites", 1)
    bullets(doc, [
        "La Porezna uprava incluye en su lista de rentas sobre las que no se paga impuesto sobre la renta (punto 26) las obtenidas por el trabajo o la actividad para un empleador no registrado en Croacia, con estatus de nómada digital. La exención se introdujo con la reforma de la ley del impuesto sobre la renta publicada en el Narodne novine 138/20.",
        "Límites: sólo esas rentas y sólo mientras tienes el estatus. Otras rentas sujetas en Croacia (por ejemplo, de bienes en Croacia) siguen las reglas generales. Trabajar para empleadores croatas está prohibido con este estatus.",
        "Si trabajas por cuenta propia a través de tu empresa extranjera, o tienes varias fuentes, confirma con la Porezna uprava o una asesoría cómo se aplica a tu caso y si tienes que presentar algo aunque esté exento.",
        "La familia reagrupada no tiene el estatus de nómada: sus rentas siguen las reglas generales.",
    ])

    doc.add_heading("6. Residencia fiscal y convenios", 1)
    bullets(doc, [
        "Que Croacia no grave tu sueldo no significa que no lo grave nadie. Tu país de origen puede seguir considerándote residente por días, vivienda, familia, intereses económicos o nacionalidad. Antes de irte, pregunta en tu país qué hace falta para dejar de ser residente y qué debes comunicar (en Argentina, a ARCA con tu contador).",
        "Si dos países te consideran residente, decide el convenio de doble imposición si existe (modelo OCDE: vivienda permanente, centro de intereses vitales, estancia habitual, nacionalidad, acuerdo mutuo).",
        "Desde España: residente fiscal si pasas más de 183 días del año en España o aquí está el núcleo de tus intereses económicos; se presume si tu cónyuge no separado y tus hijos menores viven aquí (art. 9 LIRPF). España y Croacia tienen convenio. Revisa la lista española de jurisdicciones no cooperativas antes de cualquier mudanza (art. 8.2 LIRPF).",
        "Intercambio de información: tus cuentas en Croacia se comunican a tu país de residencia fiscal por CRS.",
    ])

    doc.add_heading("7. Familia", 1)
    bullets(doc, [
        "Pueden venir los familiares cercanos, incluida la pareja de hecho: más de 3 años de relación sin hijos en común, o menos si tenéis un hijo o os casáis.",
        "La solicitud del familiar presentada antes de que se conceda la estancia al nómada se rechaza.",
        "El umbral sube un 10 % del salario neto medio por cada familiar.",
        "Si tu pareja trabaja en remoto para fuera y cumple los requisitos por sí misma, que pregunte si le conviene su propio estatus de nómada.",
    ])

    doc.add_heading("8. Banca y día a día", 1)
    bullets(doc, [
        "Sin OIB no hay contrato de alquiler, banco ni suministros. Pídelo la primera semana o, con poder, antes de llegar.",
        "La prueba de medios debe indicar la moneda; si cobras en dólares, deja margen sobre el umbral en euros.",
    ])

    doc.add_heading("9. Pros y contras", 1)
    table(doc, ["Pros", "Contras"], [
        ("Sueldo de empleador no croata exento en Croacia", "Máximo 18 meses, sin renovación; 6 meses de espera para volver a pedirlo"),
        ("Umbral moderado y solicitud online", "Antecedentes con apostilla y traducciones autorizadas"),
        ("Seguro de viaje aceptado si cubre Croacia todo el periodo", "Registro de domicilio en 3 días y en cada mudanza"),
        ("Familia incluida", "Prohibido trabajar para empleadores croatas"),
        ("Coste de vida más bajo que otros destinos de la UE (juicio del caso)", "La exención no cambia tu residencia fiscal en tu país"),
    ], [8.5, 8.5])

    doc.add_heading("10. Cuándo NO te conviene", 1)
    bullets(doc, [
        "Si tienes pasaporte europeo: no puedes pedirlo.",
        "Si quieres quedarte años: el máximo son 18 meses.",
        "Si tu cliente o tu empresa están en Croacia.",
        "Si tu país de origen te seguirá gravando todo igualmente: el ahorro puede ser nulo.",
        "Si tus ingresos dependen de rentas que no cubre la exención.",
    ])

    doc.add_heading("11. Errores que retrasan semanas", 1)
    bullets(doc, [
        "Antecedentes sin apostilla, sin traducción o sólo del país de nacionalidad cuando viviste más de un año en otro.",
        "Seguro que termina antes que la estancia pedida.",
        "PDF de medios de más de 2 MB o sin moneda.",
        "Pareja que solicita a la vez que el nómada.",
        "Pedir en comisaría una nacionalidad que necesita visado.",
        "No registrar el domicilio a tiempo o al mudarse.",
    ])

    doc.add_heading("12. Preguntas para el MUP o tu comisaría", 1)
    bullets(doc, [
        "¿Aceptáis este certificado de seguro (adjunto) para todo el periodo?",
        "¿La traducción puede ser al inglés o debe ser al croata?",
        "Con familia, ¿qué importe en cuenta se exige como alternativa?",
        "¿Qué plazo de registro de domicilio se me aplica?",
    ], "List Number")
    doc.add_heading("13. Preguntas para tu asesoría (Croacia y tu país)", 1)
    bullets(doc, [
        "¿Qué rentas mías cubre exactamente el punto 26 y cuáles no?",
        "¿Tengo que presentar alguna declaración en Croacia aunque esté exento?",
        "¿Seguiré siendo residente fiscal en mi país? ¿Qué tengo que comunicar al irme?",
        "¿Hay convenio entre mi país y Croacia? ¿Qué artículo aplica?",
        "¿Tengo obligaciones de cotización social en algún país?",
        "¿Cómo tributan las rentas de mi pareja?",
        "¿Qué cambia en los 6 meses de espera si me quedo en la UE?",
    ], "List Number")

    doc.add_heading("Fuentes", 1)
    for k, u in FUENTES:
        doc.add_paragraph(f"{k}: {u}", style="List Bullet")

    path = OUT / "guia-senior-croacia-nomada.docx"
    doc.save(path)
    return path


MODELO = "> MODELO GENÉRICO. No es un documento oficial ni asesoramiento: adáptalo y haz que lo revise un profesional local. Caso de ejemplo inventado.\n\n"

DOCS_ZIP = {
    "00-checklist-documentos.md": MODELO + f"""# Checklist de documentación · nómada digital en Croacia

Fuente: MUP, estancia temporal de nómadas digitales. Comprobado el {VERIFIED}.

## Antes de solicitar
- [ ] Formulario 1a (bilingüe) o solicitud online.
- [ ] Pasaporte válido 3 meses más que la estancia pedida (copia).
- [ ] Seguro de viaje o salud privado que cubra Croacia todo el periodo (certificado).
- [ ] Prueba del propósito: declaración del empleador + contrato (01-declaracion-empleador.md), o registro de tu empresa y prueba de que trabajas para ella.
- [ ] Medios: extractos con ingreso regular o nóminas de los 6 últimos meses (umbral 3.622,50 €/mes + 144,90 € por familiar), o 43.470 € (12 meses) / 65.205 € (18 meses) en cuenta. Un PDF de 2 MB o menos.
- [ ] Antecedentes penales del país de nacionalidad y de cualquier país donde hayas vivido más de 1 año, legalizados (apostilla si el país es parte del Convenio de La Haya).
- [ ] Dirección en Croacia (contrato o reserva de hotel/hostal).

## Traducciones y copias
- Copias en croata o inglés.
- Seguro, medios, propósito y antecedentes: traductor autorizado, indicando la moneda.
- Pregunta en la comisaría si aceptan la traducción al inglés o la quieren al croata.

## Al llegar
- [ ] Registro de domicilio en comisaría en 3 días (formulario 16a). Repite en cada mudanza (03-carta-al-casero.md).
- [ ] OIB en la Porezna uprava (02-poder-oib.md si lo pide un apoderado).
- [ ] Tarjeta biométrica.

## Familia (después de la concesión al nómada)
- [ ] Solicitud de reagrupación. Pareja de hecho: 04-declaracion-pareja-de-hecho.md y pruebas.

## Antes de que caduque
- [ ] Prórroga (si te concedieron menos): como tarde 60 días antes; sin antecedentes.
- [ ] Plan para los 6 meses de espera.
""",
    "01-declaracion-empleador.md": MODELO + """# Employer statement (modelo en inglés; lo redacta y firma tu empresa)

[Company letterhead] · [Company name], registered in [country], registration no. [number]

[Date]

To whom it may concern,

We confirm that [Full name], passport no. [number], is employed by [Company name] under an employment contract dated [date], as [job title].

- The employee performs work remotely, by means of communication technology, and may do so from the Republic of Croatia.
- [Company name] is not registered in the Republic of Croatia and does not carry out work or provide services to employers in the Republic of Croatia through this employee.
- Gross monthly salary: [amount] [currency], paid to the employee's account at [bank].
- The employment is for an indefinite term / until [date].

[Name, position and signature of the authorised signatory]
""",
    "02-poder-oib.md": MODELO + """# Poder para solicitar el OIB (texto modelo)

La Porezna uprava admite la solicitud del OIB en persona o mediante apoderado. Pide a un notario o al consulado el formato que aceptan y si requiere legalización o traducción.

POWER OF ATTORNEY / PUNOMOĆ

I, [full name], born on [date], passport no. [number], issued by [country], valid until [date], hereby authorise [attorney's full name], OIB [number], residing at [address], to apply on my behalf to the Tax Administration of the Republic of Croatia for the assignment of a personal identification number (OIB) and to receive the related certificate.

[Place, date] · [Signature]
""",
    "03-carta-al-casero.md": MODELO + """# Carta al casero antes de firmar

Subject: Registration of my address for my digital nomad temporary stay

Dear [Landlord],

I am interested in renting [address] from [date] for [months] months. Under Croatian rules I must register my address at the police station within 3 days of moving in (and again if I move). Could you confirm that you will:

1. Sign a written lease in my name with the full address.
2. Provide your consent or accompany me to register the address at the police station, as required.
3. Provide the documents the police may ask for (proof of ownership or your ID copy).

I also need your OIB on the lease. Thank you,
[Name]
""",
    "04-declaracion-pareja-de-hecho.md": MODELO + """# Declaración de pareja de hecho (texto modelo)

El MUP admite a la pareja de hecho como familiar: relación de más de 3 años sin hijos en común, o menos si tenéis un hijo o os casáis. Acompaña la declaración de pruebas (contrato de alquiler conjunto, cuentas compartidas, fotos fechadas, certificados de convivencia).

We, [full name 1], passport no. [number], and [full name 2], passport no. [number], declare that we have lived in a stable relationship since [date] at [addresses]. Attached: [list of evidence].

[Place, date] · [Signatures]
""",
    "05-guion-aseguradora.md": MODELO + """# Guion para pedir el certificado del seguro

Asunto: Certificado de seguro para estancia temporal de nómada digital en Croacia

Necesito un certificado con:
- Nombre completo y número de pasaporte de cada persona asegurada.
- Fechas de cobertura desde [entrada] hasta [fin de la estancia pedida].
- Territorio: que incluya expresamente Croacia.
- Coberturas principales (urgencias, hospitalización, repatriación).
- En inglés.

¿Me confirmáis que la póliza cubre todo el periodo, aunque se renueve por periodos?
""",
    "06-calendario-obligaciones.md": MODELO + "# Calendario de obligaciones del caso\n\n" + "\n".join(f"- {f(d)} · {k} ({who})" for d, k, who, _ in EVENTOS) + "\n\nImporta calendario-croacia-nomada.ics para tener avisos.\n",
}


def build_zip():
    p = OUT / "documentos-modelo-croacia.zip"
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in DOCS_ZIP.items():
            z.writestr(f"documentos-modelo-croacia/{name}", text)
    p.write_bytes(buf.getvalue())
    return p


def build_prompts():
    md = f"""# Prompts · Croacia nómada digital

45 MIN CHALLENGE · Global · ActiveXRemote. Comprobado el {VERIFIED}. Caso de ejemplo inventado.
Los prompts te ayudan a revisar y a preparar preguntas. No sustituyen al MUP ni a una asesoría colegiada. Quita números de pasaporte y de cuenta antes de pegar nada.

## 1. Revisión de documentos contra los requisitos del MUP

```
Revisa estos documentos de mi solicitud de estancia temporal de nómada digital en Croacia como lo haría un responsable de cumplimiento, sin sustituir al MUP ni a un profesional.

Requisitos oficiales (MUP, comprobados el 04/12/2026): formulario 1a o solicitud online; pasaporte válido 3 meses más que la estancia pedida; seguro de viaje o salud privado que cubra Croacia todo el periodo; prueba del propósito (declaración del empleador + contrato, o registro de la empresa propia y prueba de trabajo); medios: 3.622,50 €/mes (+10 % del salario neto medio por familiar) con extractos o nóminas de 6 meses, o 43.470 € (12 meses) / 65.205 € (18 meses) en cuenta, en PDF de 2 MB o menos; antecedentes penales legalizados de tu país y de donde hayas vivido más de 1 año; dirección en Croacia. Seguro, medios, propósito y antecedentes, con traducción autorizada y moneda indicada.

Para cada documento que pego abajo dime:
1. ¿Cumple? (sí / no / dudoso) y por qué.
2. Qué falta o qué dato no cuadra entre documentos (nombres, fechas, importes, moneda, periodo del seguro).
3. Cualquier mención a trabajo o servicios para empleadores en Croacia (motivo de exclusión).
No inventes requisitos. Responde en español de España.

[pega aquí el texto de cada documento]
```

## 2. Preparar las consultas con tus asesorías (Croacia y tu país)

```
Actúa como mi preparador para una consulta con una persona asesora fiscal en Croacia y otra en mi país. No me des asesoramiento: ayúdame a preparar las preguntas.

MI SITUACIÓN
- Nacionalidad: [ ] · residente fiscal hoy en: [ ]
- Trabajo: [empleo / empresa propia] para [empresa y país de registro]
- Ingresos: [ ] €/mes
- Estatus de nómada del [fecha] al [fecha]
- Familia: [ ]
- Otras rentas: [ ]

PIDO
1. Las 10 preguntas que debo llevar, por riesgo: alcance de la exención (Porezna uprava, punto 26), rentas que no cubre, si debo presentar algo en Croacia, residencia fiscal en Croacia y en mi país, convenio, cotizaciones sociales, rentas de mi familia, los 6 meses de espera y cómo acreditar mi residencia fiscal.
2. Qué documentos llevar.
3. Qué datos me faltan y en qué fuente oficial los busco.
Sin inventar cifras ni artículos. Español de España.
```

## 3. Comparar seguros contra el requisito

```
Compara estas pólizas para mi estancia de nómada en Croacia del [fecha] al [fecha]. Requisito del MUP: seguro de viaje o salud privado que cubra el territorio de Croacia durante todo el periodo. Haz una tabla: requisito | póliza A | póliza B | qué pedir por escrito. Señala si alguna termina antes del fin de la estancia. No supongas coberturas que no estén en el texto.
[pega las condiciones]
```

## 4. Revisar el contrato de alquiler

```
Revisa este contrato de alquiler en Croacia. Comprueba: mi nombre y el del casero con su OIB, dirección completa, duración frente a mi estancia, fianza, preaviso, y si el casero se compromete a colaborar con el registro de domicilio en comisaría (3 días). Señala lo que falta y redacta 5 preguntas. No es asesoramiento legal.
[pega el contrato]
```

## 5. Plan de salida

```
Mi estancia de nómada en Croacia termina el [fecha]. Calcula: último día para pedir prórroga (60 días antes) si me concedieron menos de 18 meses, la fecha desde la que puedo volver a solicitar (6 meses después de caducar) y un plan para esos 6 meses con la regla de 90 días en 180 de Schengen según mi nacionalidad [ ]. Dame 3 opciones con pros y contras. Español de España.
```
"""
    p = OUT / "prompts-croacia-nomada.md"
    p.write_text(md, encoding="utf-8")
    return p


if __name__ == "__main__":
    outs = [build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_comparativa(), build_prompts()]
    for p in outs:
        print(f"✓ {p.relative_to(ROOT)}  ({max(1, p.stat().st_size // 1024)} KB)")
    print("Fechas del caso:", f(ANTEC), f(SOLICITUD), f(ENTRADA), f(PRORROGA), f(FIN), f(NUEVA), f(PASAPORTE))
