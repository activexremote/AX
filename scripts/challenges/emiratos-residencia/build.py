#!/usr/bin/env python3
"""
Genera los descargables del challenge 78 «Emiratos: visado de trabajo remoto
de Dubái, golden visa y certificado de residencia fiscal» (versión PRO, línea
Global) en private/challenges/emiratos-residencia/.

    python3 scripts/challenges/emiratos-residencia/build.py

Caso de EJEMPLO, inventado: Carla Méndez (diseñadora UX, pasaporte español),
empleada en remoto por la empresa ficticia «Nordbeam B.V.» (Ámsterdam). Llega
a Dubái el 01/02/2027. Las notas de la matriz son juicios del caso.

Tasas: las publicadas por GDRFA Dubái (visado y permiso de residencia de
trabajo virtual) y la tabla de tasas de la FTA (certificado de residencia
fiscal). Normativa: Cabinet Decision 85/2022, Ministerial Decision 27/2023,
convenio España–EAU (BOE-A-2007-1343), Ley 35/2006 (art. 8 y 9), Orden
HFP/115/2023 modificada por la Orden HAC/649/2026. Comprobado el 4–5 dic. 2026.
Información general, no asesoramiento.

Archivos:
  1. costes-plazos-residencia-eau.xlsx       8 pestañas con fórmulas.
  2. guia-senior-residencia-eau.docx         Guía senior con fuentes.
  3. documentos-modelo-residencia-eau.zip    8 modelos + checklists (md y docx).
  4. calendario-residencia-eau.ics           El año del caso.
  5. calendario-residencia-eau.csv           El mismo, con fuente.
  6. prompts-residencia-eau.md               Prompts.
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
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "emiratos-residencia"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
LLEGADA = dt.date(2027, 2, 1)

RUTAS = ["Visado de trabajo remoto", "Visado de inversor (tu free zone)", "Golden visa · inmueble", "Golden visa · talento"]
CRITERIA = [
    ("Coste del año 1", 20),
    ("Requisitos que cumples hoy", 25),
    ("Duración y estabilidad", 15),
    ("Libertad para facturar en los EAU", 15),
    ("Sirve para el certificado fiscal", 15),
    ("Trámite y plazos", 10),
]
SCORES = [
    [5, 3, 1, 4],
    [5, 4, 1, 2],
    [2, 3, 5, 5],
    [2, 5, 4, 3],
    [4, 5, 5, 5],
    [5, 3, 3, 2],
]
ESC_FREELANCE = [15, 20, 15, 25, 15, 10]
ESC_ESTABILIDAD = [10, 25, 30, 10, 15, 10]

PERFIL = [
    ("Persona y pasaporte", "Carla Méndez (ficticia) · española"),
    ("Trabajo", "Empleada · diseñadora UX en Nordbeam B.V. (ficticia)"),
    ("País de la empresa", "Países Bajos (fuera de los EAU)"),
    ("Ingresos brutos al mes (texto)", "5.500 €"),
    ("Llegada", "01/02/2027 · Dubái"),
    ("Vivienda", "Alquiler de 12 meses con Ejari"),
    ("Familia", "Viene sola · nadie a su cargo en España"),
    ("Qué deja en España", "Una cuenta y un fondo · sin vivienda"),
    ("Facturar en los EAU", "No, por ahora"),
    ("Horizonte", "3 años"),
]

GDRFA = [
    ("Visado de trabajo virtual (entrada)", 200, "GDRFA · Visa Issuance (Virtual Work)"),
    ("IVA 5 % sobre el visado", 10, "GDRFA"),
    ("Permiso de residencia", 200, "GDRFA · Issuance of the virtual work residence permit"),
    ("Tasa de conocimiento", 10, "GDRFA"),
    ("Tasa de innovación", 10, "GDRFA"),
    ("Emisión dentro del país", 500, "GDRFA"),
    ("Envío", 20, "GDRFA"),
]
OTROS = [
    ("Emirates ID", None, "Tasa de ICP: el portal la muestra al pagar"),
    ("Prueba médica", None, "Tarifa del centro autorizado"),
    ("Seguro médico válido en Dubái (año)", None, "Presupuesto de tu aseguradora"),
    ("Registro del alquiler (Ejari)", None, "Tasa del servicio de la DLD"),
    ("Certificado de residencia fiscal: solicitud", 50, "Tabla de tasas de la FTA"),
    ("Certificado de residencia fiscal: certificado (persona física sin TRN)", 1000, "Tabla de tasas de la FTA"),
]

# país, entrada, salida
ESTANCIAS = [
    ("España", dt.date(2027, 1, 1), dt.date(2027, 1, 31)),
    ("EAU", dt.date(2027, 2, 1), dt.date(2027, 4, 9)),
    ("España", dt.date(2027, 4, 10), dt.date(2027, 4, 24)),
    ("EAU", dt.date(2027, 4, 25), dt.date(2027, 7, 31)),
    ("España", dt.date(2027, 8, 1), dt.date(2027, 8, 21)),
    ("EAU", dt.date(2027, 8, 22), dt.date(2027, 10, 9)),
    ("Portugal", dt.date(2027, 10, 10), dt.date(2027, 10, 13)),
    ("EAU", dt.date(2027, 10, 14), dt.date(2027, 12, 19)),
    ("España", dt.date(2027, 12, 20), dt.date(2027, 12, 31)),
]

# día relativo a la llegada, paso, quién, documento, plazo
CRONO = [
    (-60, "Perfil y matriz de vías; decisión del año 1", "Tú", "Hoja", "—"),
    (-50, "Carta del empleador pedida a RR. HH.", "Empresa", "Modelo 02", "Orientativo: 1 semana"),
    (-45, "Apostillas en España si hacen falta (títulos, certificados de matrimonio o nacimiento para familia)", "Tú", "Checklist 01", "Antes de viajar"),
    (-35, "Seguro médico válido en Dubái contratado con inicio el día de llegada", "Aseguradora", "Póliza", "—"),
    (-27, "Solicitud del visado de trabajo virtual en GDRFA (web, app o centro Amer)", "Tú", "Foto, pasaporte, carta, nóminas, seguro", "48 h previstas (GDRFA)"),
    (-7, "Modelo 030 con domicilio en el extranjero", "Tú", "Sede AEAT", "Antes de salir"),
    (0, "Llegada a Dubái con el visado", "Tú", "Visado", "—"),
    (2, "Contrato de alquiler de 12 meses y registro en Ejari", "Tú / casero", "Contrato", "Orientativo"),
    (4, "Prueba médica en centro autorizado", "Autoridad sanitaria", "Pasaporte, visado", "Orientativo"),
    (5, "Biometría del Emirates ID", "ICP", "Cita", "Orientativo"),
    (7, "Solicitud del permiso de residencia de trabajo virtual", "Tú", "Foto, pasaporte, seguro, prueba médica, certificado de salario", "48 h previstas (GDRFA)"),
    (14, "Emirates ID emitido; UAE Pass verificado", "ICP", "—", "Orientativo"),
    (30, "Registro de matrícula consular y baja en el padrón", "Consulado de España", "Pasaporte, Emirates ID", "Orientativo"),
    (30, "Aviso a tus bancos españoles del cambio de residencia", "Tú", "Modelo 08", "—"),
    (104, "90 días en los EAU (caso): certificado de residencia fiscal de 12 meses si lo necesitas", "FTA", "Checklist 05", "Según la FTA"),
    (218, "183 días en los EAU (caso)", "—", "—", "—"),
    (338, "Certificado de residencia fiscal del año natural 2027", "FTA", "Checklist 05", "En cuanto cierre el año"),
    (350, "Renovación del permiso y del seguro", "GDRFA / aseguradora", "Póliza nueva", "Antes de caducar"),
]

FUENTES = [
    ("GDRFA · Visa Issuance (Virtual Work): requisitos, tasas, 48 h", "https://www.gdrfad.gov.ae/en/node/13898"),
    ("GDRFA · Issuance of the virtual work residence permit: tasas, 1 año renovable", "https://gdrfad.gov.ae/en/node/13964"),
    ("GDRFA · renovación del permiso de trabajo virtual", "https://gdrfad.gov.ae/en/node/13934"),
    ("u.ae · Dubai's virtual working programme", "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-working-outside-the-uae/dubai-virtual-working-programme"),
    ("u.ae · Golden visa", "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa"),
    ("DLD · golden visa para inversor inmobiliario (≥ 2.000.000 AED)", "https://dubailand.gov.ae/en/eservices/request-for-golden-visa-investor/"),
    ("DLD · registro y renovación del contrato de alquiler (Ejari)", "https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract"),
    ("ICP · servicios inteligentes", "https://smartservices.icp.gov.ae/"),
    ("Cabinet Decision 85 de 2022 (residencia fiscal)", "https://uaelegislation.gov.ae/en/legislations/1574"),
    ("Ministry of Finance · Ministerial Decision 27 de 2023", "https://mof.gov.ae/en/news/following-cabinet-decision-85-of-2022"),
    ("Tabla de tasas de la FTA (certificados)", "https://uaelegislation.gov.ae/en/legislations/2278"),
    ("FTA · EmaraTax", "https://eservices.tax.gov.ae/"),
    ("UAE Pass", "https://uaepass.ae/"),
    ("Convenio España–EAU (BOE-A-2007-1343)", "https://www.boe.es/buscar/act.php?id=BOE-A-2007-1343"),
    ("Ley 35/2006 del IRPF (arts. 8 y 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("AEAT · jurisdicciones no cooperativas", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/anexos/jurisdicciones-no-cooperativas.html"),
    ("Orden HAC/649/2026 (BOE 27/06/2026)", "https://www.boe.es/boe/dias/2026/06/27/pdfs/BOE-A-2026-13946.pdf"),
    ("AEAT · sede electrónica (modelo 030)", "https://sede.agenciatributaria.gob.es/"),
]

OBLIGACIONES = [
    (dt.date(2027, 1, 5), "Solicitud del visado de trabajo virtual", "GDRFA", "Web, app o centro Amer", "https://www.gdrfad.gov.ae/en/node/13898"),
    (dt.date(2027, 1, 25), "Modelo 030: domicilio en el extranjero · seguro médico en vigor desde el 01/02", "AEAT / aseguradora", "Sede AEAT", "https://sede.agenciatributaria.gob.es/"),
    (dt.date(2027, 2, 1), "Llegada a Dubái · empieza el contador de días", "—", "Pestaña Días", "https://www.gdrfad.gov.ae/en/node/13898"),
    (dt.date(2027, 2, 3), "Alquiler de 12 meses registrado en Ejari", "DLD", "Web o app Dubai REST", "https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract"),
    (dt.date(2027, 2, 8), "Permiso de residencia de trabajo virtual: prueba médica, biometría y solicitud", "GDRFA / ICP", "Web, app o centro Amer", "https://gdrfad.gov.ae/en/node/13964"),
    (dt.date(2027, 3, 3), "Registro de matrícula consular y baja en el padrón", "Consulado de España", "Cita", "https://www.exteriores.gob.es/"),
    (dt.date(2027, 5, 16), "90 días en los EAU (caso): certificado de 12 meses si lo necesitas", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2027, 6, 30), "Revisar la lista española de jurisdicciones no cooperativas", "AEAT", "Manual de no residentes", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/anexos/jurisdicciones-no-cooperativas.html"),
    (dt.date(2027, 9, 7), "183 días en los EAU (caso)", "—", "Pestaña Días", "https://mof.gov.ae/en/news/following-cabinet-decision-85-of-2022"),
    (dt.date(2028, 1, 5), "Certificado de residencia fiscal del año natural 2027", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2028, 1, 15), "Renovación del seguro y del permiso de residencia (caduca en febrero)", "GDRFA / aseguradora", "Web, app o centro Amer", "https://gdrfad.gov.ae/en/node/13934"),
    (dt.date(2028, 2, 3), "Renovación del alquiler y del Ejari", "DLD", "Web o app Dubai REST", "https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract"),
]

# ── Estilos ───────────────────────────────────────────────
TEALC = "0B6E64"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=TEALC)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=TEALC)
NOTE = Font(italic=True, size=9, color="6C6880")
LINK = Font(color="1A73E8", underline="single")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
AED = '#,##0 "AED"'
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


def widths(ws, d):
    for k, w in d.items():
        ws.column_dimensions[k].width = w


def cell(ws, ref, v, fill=None, fmt=None, bold=False):
    c = ws[ref]
    c.value = v
    c.border = BOX
    if fill is not None:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    return c


def col(i):
    return "ABCDEFGHIJKLMNOP"[i]


def build_xlsx():
    wb = Workbook()
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Residencia en los Emiratos y certificado de residencia fiscal", f"45 MIN CHALLENGE · PRO · ActiveXRemote · fuentes comprobadas el {VERIFIED}")
    lines = [
        "CASO DE EJEMPLO INVENTADO: Carla Méndez (diseñadora UX, pasaporte español) y la empresa ficticia Nordbeam B.V. (Ámsterdam). Cambia cada dato por los tuyos.",
        "Información general con fuentes oficiales, no asesoramiento. Confírmalo con GDRFA o ICP, con la FTA y con un asesor fiscal colegiado en España.",
        "",
        "LO QUE NO HACE UN VISADO",
        "No te hace no residente en España: decide el art. 9 LIRPF (más de 183 días, centro de intereses, presunción por familia). Las ausencias esporádicas cuentan como días en España salvo que acredites residencia fiscal en otro país: para eso, el certificado (TRC) de los EAU.",
        "Convenio España–EAU, art. 4.1.b: para los EAU, residente es la persona domiciliada allí y nacional de los EAU. Con pasaporte español no hay desempate del convenio.",
        "",
        "CÓMO SE USA",
        "1. Supuestos: tu perfil (C4:C13), ingreso mensual numérico (C14) y cambio a USD del día (C16). C17 te dice si llegas a 3.500 USD.",
        "2. Rutas: pesos (C4:C9, suman 100) y notas de 1 a 5 (D4:G9). Nota, puesto, ganadora y 3 escenarios.",
        "3. Costes: tasas publicadas de GDRFA y de la FTA; lo que no está publicado, lo pones cuando lo tengas.",
        "4. Días: una fila por estancia. Cuenta días en los EAU y en España del año (C2) y te dice cuándo llegas a 90 y a 183.",
        "5. Cronograma: fecha de llegada en C3 y se recalcula.",
        "",
        "COLORES: amarillo, lo rellenas tú · gris, se calcula · verde/rojo, alertas.",
        "",
        "PANEL DEL CASO",
    ]
    for i, l in enumerate(lines, start=4):
        c = ins.cell(row=i, column=2, value=l)
        c.alignment = WRAP
        if l.isupper() or l.startswith("CASO") or l.startswith("PANEL") or l.startswith("LO QUE"):
            c.font = BOLD
    r0 = 4 + len(lines)
    panel = [
        ("Vía ganadora (escenario base)", "=Rutas!C14", None),
        ("Nota", "=MAX(Rutas!D12:G12)", "0.00"),
        ("Escenarios que gana (de 3)", "=COUNTIF(Rutas!J14:L14,Rutas!C14)", None),
        ("¿Llegas a 3.500 USD/mes?", "=Supuestos!C17", None),
        ("Tasas publicadas del año 1 (visado remoto + certificado)", "=Costes!C20", AED),
        ("Días en los EAU en el año", "='Días'!C3", None),
        ("Días en España en el año", "='Días'!C4", None),
    ]
    for i, (k, f, fm) in enumerate(panel):
        ins.cell(row=r0 + i, column=2, value=k).font = BOLD
        cell(ins, f"C{r0 + i}", f, CALC, fm)
    widths(ins, {"A": 3, "B": 120, "C": 28})

    # Supuestos
    sup = wb.create_sheet("Supuestos")
    title(sup, "Supuestos", "Lo amarillo es tuyo.")
    header(sup, 3, ["Pregunta", "Tu respuesta", "Nota"])
    for i, (k, v) in enumerate(PERFIL):
        r = 4 + i
        sup.cell(row=r, column=2, value=k).border = BOX
        cell(sup, f"C{r}", v, INPUT)
    extra = [
        (14, "Ingreso bruto mensual (número, en tu moneda)", 5500, "EUR en el caso", "#,##0"),
        (15, "Umbral del visado de trabajo remoto (USD/mes)", 3500, "gdrfad.gov.ae", "#,##0"),
        (16, "USD por 1 unidad de tu moneda (pon el del día)", None, "Confírmalo el día que lo uses", "0.0000"),
        (17, "¿Llegas al umbral?", '=IF(C16="","Pon el cambio en C16",IF(C14*C16>=C15,"Sí","No"))', "Compara ingreso × cambio con 3.500 USD", None),
        (18, "AED por 1 USD (paridad fija)", 3.6725, "Banco central de los EAU", "0.0000"),
        (19, "Umbral en AED", "=C15*C18", "Referencia", AED),
    ]
    for r, k, v, n, fm in extra:
        sup.cell(row=r, column=2, value=k).border = BOX
        cell(sup, f"C{r}", v, CALC if isinstance(v, str) and v.startswith("=") else INPUT, fm)
        sup.cell(row=r, column=4, value=n).font = NOTE
    sup.conditional_formatting.add("C17", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    sup.conditional_formatting.add("C17", CellIsRule(operator="equal", formula=['"No"'], fill=BADF))
    widths(sup, {"A": 3, "B": 48, "C": 46, "D": 44})

    # Rutas
    ru = wb.create_sheet("Rutas")
    title(ru, "Matriz ponderada de vías de residencia", "Notas de 1 a 5: juicios del caso, no datos de mercado.")
    header(ru, 3, ["Criterio", "Peso"] + RUTAS)
    header(ru, 3, ["Base", "Paso a freelance", "Estabilidad"], col=10)
    for i, (k, w) in enumerate(CRITERIA):
        r = 4 + i
        cell(ru, f"B{r}", k)
        cell(ru, f"C{r}", w, INPUT)
        for j in range(4):
            cell(ru, f"{col(3 + j)}{r}", SCORES[i][j], INPUT)
        cell(ru, f"J{r}", f"=C{r}", CALC)
        cell(ru, f"K{r}", ESC_FREELANCE[i], INPUT)
        cell(ru, f"L{r}", ESC_ESTABILIDAD[i], INPUT)
    dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ru.add_data_validation(dv)
    dv.add("D4:G9")
    ru["B10"] = "Suma de pesos (100)"
    cell(ru, "C10", "=SUM(C4:C9)", CALC, None, True)
    for L in "JKL":
        cell(ru, f"{L}10", f"=SUM({L}4:{L}9)", CALC, None, True)
    ru.conditional_formatting.add("C10", CellIsRule(operator="notEqual", formula=["100"], fill=BADF))
    ru.conditional_formatting.add("C10", CellIsRule(operator="equal", formula=["100"], fill=OKF))
    ru["B12"] = "Nota ponderada (sobre 5)"
    ru["B13"] = "Puesto"
    ru["B14"] = "Ganadora"
    for j in range(4):
        L = col(3 + j)
        cell(ru, f"{L}12", f"=SUMPRODUCT($C$4:$C$9,{L}4:{L}9)/100", CALC, "0.00", True)
        cell(ru, f"{L}13", f"=RANK({L}12,$D$12:$G$12)", CALC, None, True)
    ru.conditional_formatting.add("D13:G13", CellIsRule(operator="equal", formula=["1"], fill=OKF))
    cell(ru, "C14", "=INDEX($D$3:$G$3,MATCH(MAX(D12:G12),D12:G12,0))", CALC, None, True)
    ru["I14"] = "Gana"
    ru["I15"] = "Nota por escenario"
    ru["I15"].font = BOLD
    for j in range(4):
        r = 16 + j
        ru.cell(row=r, column=9, value=RUTAS[j]).border = BOX
        for L in "JKL":
            cell(ru, f"{L}{r}", f"=SUMPRODUCT({L}$4:{L}$9,INDEX($D$4:$G$9,0,{j + 1}))/100", CALC, "0.00")
    for L in "JKL":
        cell(ru, f"{L}14", f"=INDEX($I$16:$I$19,MATCH(MAX({L}16:{L}19),{L}16:{L}19,0))", CALC, None, True)
    ru["B16"] = "Ventaja sobre la segunda"
    cell(ru, "C16", "=LARGE(D12:G12,1)-LARGE(D12:G12,2)", CALC, "0.00")
    ru["B17"] = "Lectura"
    cell(ru, "C17", '=IF(C16<0.2,"Ajustada: revísala cada año","Ventaja clara")', CALC)
    notas = [
        "Visado de trabajo remoto: empleo o clientes fuera de los EAU, ≥ 3.500 USD/mes, seguro; 1 año renovable (gdrfad.gov.ae). No permite trabajar para empresas de los EAU.",
        "Visado de inversor: tu sociedad de free zone te patrocina (challenge 63). Ejemplo publicado: RAKEZ 14.000 AED/año con 1 visado.",
        "Golden visa por inmueble: valor de compra ≥ 2.000.000 AED; 10 años renovable (dubailand.gov.ae).",
        "Golden visa por talento: categorías y requisitos en u.ae; comprueba tu elegibilidad en ICP.",
    ]
    for i, n in enumerate(notas):
        c = ru.cell(row=21 + i, column=2, value=n)
        c.font = NOTE
        c.alignment = WRAP
    widths(ru, {"A": 3, "B": 40, "C": 10, "D": 16, "E": 18, "F": 16, "G": 16, "H": 3, "I": 30, "J": 10, "K": 16, "L": 12})

    # Costes
    co = wb.create_sheet("Costes")
    title(co, "Costes del año 1 (AED)", "Tasas publicadas por GDRFA y la FTA el 04/12/2026. Vacío = no publicado: ponlo cuando lo tengas.")
    header(co, 4, ["Concepto · visado de trabajo remoto", "AED", "Fuente"])
    for i, (k, v, n) in enumerate(GDRFA):
        r = 5 + i
        cell(co, f"B{r}", k)
        cell(co, f"C{r}", v, INPUT, AED)
        co.cell(row=r, column=4, value=n).font = NOTE
    co["B12"] = "Tasas GDRFA (visado + permiso)"
    cell(co, "C12", "=SUM(C5:C11)", CALC, AED, True)
    co["B13"] = "Si solicitas el visado estando ya en los EAU, añade 10 + 10 + 500 AED (GDRFA)."
    co["B13"].font = NOTE
    for i, (k, v, n) in enumerate(OTROS):
        r = 14 + i
        cell(co, f"B{r}", k)
        cell(co, f"C{r}", v, INPUT, AED)
        co.cell(row=r, column=4, value=n).font = NOTE
    co["B20"] = "Total conocido del año 1"
    cell(co, "C20", "=C12+SUM(C14:C19)", CALC, AED, True)
    co["B21"] = "Partidas sin importe todavía"
    cell(co, "C21", "=COUNTBLANK(C14:C19)", CALC, None, True)
    co.conditional_formatting.add("C21", CellIsRule(operator="greaterThan", formula=["0"], fill=BADF))
    header(co, 23, ["Otras vías (año 1, referencia)", "AED", "Fuente"])
    otras = [
        ("Visado de inversor · paquete RAKEZ con 1 visado", 14000, "rakez.com"),
        ("Golden visa · inmueble: valor de compra mínimo", 2000000, "dubailand.gov.ae"),
        ("Golden visa · talento", None, "Según categoría (u.ae)"),
    ]
    for i, (k, v, n) in enumerate(otras):
        r = 24 + i
        cell(co, f"B{r}", k)
        cell(co, f"C{r}", v, INPUT, AED)
        co.cell(row=r, column=4, value=n).font = NOTE
    widths(co, {"A": 3, "B": 62, "C": 16, "D": 52})

    # Días
    di = wb.create_sheet("Dias")
    di.title = "Días"
    ws = di
    ws["B1"] = "Contador de días: EAU y España"
    ws["B1"].font = TITLE
    ws["B2"] = "Año"
    cell(ws, "C2", 2027, INPUT)
    cell(ws, "E2", "=DATE(C2,1,1)", CALC, DATE)
    cell(ws, "F2", "=DATE(C2,12,31)", CALC, DATE)
    ws["D2"] = "Del / al"
    ws["B3"] = "Días en los EAU en el año"
    cell(ws, "C3", '=SUMIF(C6:C40,"EAU",F6:F40)', CALC, None, True)
    ws["B4"] = "Días en España en el año"
    cell(ws, "C4", '=SUMIF(C6:C40,"España",F6:F40)', CALC, None, True)
    ws.conditional_formatting.add("C4", CellIsRule(operator="greaterThan", formula=["183"], fill=BADF))
    ws["D3"] = "Cuenta cualquier parte de un día en los EAU (Ministerial Decision 27/2023). En los días de viaje, pregunta a tu asesor cómo los computa España."
    ws["D3"].font = NOTE
    header(ws, 5, ["País", "Entrada", "Salida", "Días en el año", "Nota", "Acumulado EAU", "Llega a 90", "Llega a 183"], col=3)
    ws["B5"] = "#"
    for i in range(35):
        r = 6 + i
        ws.cell(row=r, column=2, value=i + 1).font = NOTE
        if i < len(ESTANCIAS):
            p, a, b = ESTANCIAS[i]
            cell(ws, f"C{r}", p, INPUT)
            cell(ws, f"D{r}", a, INPUT, DATE)
            cell(ws, f"E{r}", b, INPUT, DATE)
        else:
            for L in "CDE":
                cell(ws, f"{L}{r}", None, INPUT, DATE if L != "C" else None)
        cell(ws, f"F{r}", f'=IF(OR(D{r}="",E{r}=""),0,MAX(0,MIN(E{r},$F$2)-MAX(D{r},$E$2)+1))', CALC)
        cell(ws, f"G{r}", None, INPUT)
        cell(ws, f"H{r}", f'=SUMIFS($F$6:F{r},$C$6:C{r},"EAU")', CALC)
        cell(ws, f"I{r}", f'=IF(AND(C{r}="EAU",H{r}>=90,H{r}-F{r}<90),MAX(D{r},$E$2)+(90-(H{r}-F{r}))-1,"")', CALC, DATE)
        cell(ws, f"J{r}", f'=IF(AND(C{r}="EAU",H{r}>=183,H{r}-F{r}<183),MAX(D{r},$E$2)+(183-(H{r}-F{r}))-1,"")', CALC, DATE)
    dvp = DataValidation(type="list", formula1='"EAU,España,Portugal,Otro"', allow_blank=True)
    ws.add_data_validation(dvp)
    dvp.add("C6:C40")
    widths(ws, {"A": 3, "B": 30, "C": 12, "D": 13, "E": 13, "F": 14, "G": 24, "H": 15, "I": 13, "J": 13})

    # Cronograma
    cr = wb.create_sheet("Cronograma")
    title(cr, "Cronograma día a día (plazos orientativos)", "Fecha de llegada en C3. GDRFA publica 48 h para visado y permiso; el resto, confírmalo.")
    cr["B3"] = "Llegada"
    cell(cr, "C3", LLEGADA, INPUT, DATE)
    header(cr, 5, ["Día", "Fecha", "Paso", "Quién", "Documento", "Plazo", "Estado"])
    for i, (d, paso, quien, doc, plazo) in enumerate(CRONO):
        r = 6 + i
        cell(cr, f"B{r}", d)
        cell(cr, f"C{r}", f"=$C$3+B{r}", CALC, DATE)
        for L, v in zip("DEFG", (paso, quien, doc, plazo)):
            cell(cr, f"{L}{r}", v).alignment = WRAP
        cell(cr, f"H{r}", "Pendiente", INPUT)
    last = 5 + len(CRONO)
    dv3 = DataValidation(type="list", formula1='"Pendiente,En curso,Hecho"')
    cr.add_data_validation(dv3)
    dv3.add(f"H6:H{last}")
    cr.conditional_formatting.add(f"H6:H{last}", CellIsRule(operator="equal", formula=['"Hecho"'], fill=OKF))
    widths(cr, {"A": 3, "B": 7, "C": 13, "D": 62, "E": 20, "F": 34, "G": 26, "H": 13})

    # Alternativas
    al = wb.create_sheet("Alternativas")
    title(al, "Los Emiratos frente a otros destinos (matriz ponderada)", "Juicios del caso de Carla. Para los requisitos de cada país, mira sus challenges (Portugal D8, Malta, Croacia, Grecia, Tailandia DTV, España).")
    opts = ["EAU · visado remoto", "Portugal · D8", "Malta · nómada", "Tailandia · DTV", "Quedarse en España"]
    crit = [("Encaje con su empleo en remoto", 25), ("Impuesto personal resultante (con asesor)", 25), ("Coste de vida", 15), ("Huso horario con su empresa", 20), ("Calidad de vida para ella", 15)]
    notes_alt = [[5, 5, 5, 4, 5], [4, 3, 3, 3, 2], [2, 4, 3, 5, 4], [3, 5, 5, 2, 5], [4, 4, 4, 4, 4]]
    header(al, 3, ["Criterio", "Peso"] + opts)
    for i, (k, w) in enumerate(crit):
        r = 4 + i
        cell(al, f"B{r}", k)
        cell(al, f"C{r}", w, INPUT)
        for j in range(5):
            cell(al, f"{col(3 + j)}{r}", notes_alt[i][j], INPUT)
    al["B9"] = "Suma de pesos"
    cell(al, "C9", "=SUM(C4:C8)", CALC, None, True)
    al["B10"] = "Nota ponderada"
    for j in range(5):
        L = col(3 + j)
        cell(al, f"{L}10", f"=SUMPRODUCT($C$4:$C$8,{L}4:{L}8)/100", CALC, "0.00", True)
    al["B11"] = "Ganadora"
    cell(al, "C11", "=INDEX($D$3:$H$3,MATCH(MAX(D10:H10),D10:H10,0))", CALC, None, True)
    al["B13"] = "El impuesto personal depende de tu residencia fiscal real y de los convenios: no pongas cifras sin tu asesor."
    al["B13"].font = NOTE
    widths(al, {"A": 3, "B": 46, "C": 9, "D": 18, "E": 15, "F": 15, "G": 15, "H": 18})

    # Fuentes
    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales", f"Comprobadas el {VERIFIED}. Ábrelas antes de pagar nada.")
    header(fu, 4, ["Fuente", "URL", "Comprobado", "Estado"])
    for i, (k, u) in enumerate(FUENTES):
        r = 5 + i
        cell(fu, f"B{r}", k)
        c = cell(fu, f"C{r}", u)
        c.hyperlink = u
        c.font = LINK
        cell(fu, f"D{r}", VERIFIED)
        cell(fu, f"E{r}", "Verificado", INPUT)
    widths(fu, {"A": 3, "B": 72, "C": 90, "D": 13, "E": 22})

    path = OUT / "costes-plazos-residencia-eau.xlsx"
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
        shade(c, TEALC)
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


def new_doc():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2)
        s.top_margin = s.bottom_margin = Cm(2)
    return doc


def build_docx():
    doc = new_doc()
    doc.add_heading("Guía senior: residencia en los Emiratos y certificado de residencia fiscal", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · PRO · Global · ActiveXRemote. Fuentes comprobadas el {VERIFIED}.")
    note(doc, "Información general con fuentes oficiales, no asesoramiento legal ni fiscal. Caso inventado: Carla Méndez y Nordbeam B.V. Confírmalo con GDRFA o ICP, con la FTA y con un asesor fiscal colegiado en España.")

    doc.add_heading("1. Lo que no hace un visado (y cuándo no te conviene irte así)", 1)
    bullets(doc, [
        "Un visado de los EAU no te hace no residente en España. Eres residente si pasas más de 183 días del año natural en España o si aquí radica el núcleo principal de tus actividades o intereses económicos (art. 9.1 Ley 35/2006).",
        "Ausencias esporádicas: cuentan como días en España salvo que acredites tu residencia fiscal en otro país (art. 9.1.a). El certificado de residencia fiscal (TRC) de los EAU es esa prueba.",
        "Presunción por familia: si tu cónyuge no separado legalmente y tus hijos menores que dependan de ti residen en España, se presume que tú también, salvo prueba en contrario.",
        "Convenio España–EAU (BOE-A-2007-1343, en vigor desde el 02/04/2007), art. 4.1.b: para los EAU, residente es la persona física domiciliada allí Y nacional de los EAU. Con pasaporte español no se aplican las reglas de desempate del convenio: si España te considera residente, lo eres.",
        "Lista española de jurisdicciones no cooperativas: los EAU estaban en la de 1991 y salieron por el convenio; no están en la vigente (Orden HFP/115/2023, modificada por la Orden HAC/649/2026, en vigor el 28/06/2026). Si volvieran a estar, quien se traslada con nacionalidad española seguiría siendo contribuyente en España el año del cambio y los 4 siguientes (art. 8.2 LIRPF).",
        "No te conviene si tu familia, tu negocio o tus ingresos principales se quedan en España, o si vas a pasar aquí más de 183 días.",
    ])

    doc.add_heading("2. Las cuatro vías", 1)
    table(doc, ["Vía", "Requisito clave", "Duración", "Tasas publicadas", "Fuente"], [
        ("Visado de trabajo remoto (Dubái)", "Empleo o clientes fuera de los EAU; ≥ 3.500 USD/mes; seguro médico", "1 año, renovable; patrocina a la familia", "Visado 200 AED + 5 % IVA; permiso 200 + 10 + 10 + 500 (dentro) + 20", "gdrfad.gov.ae"),
        ("Visado de inversor (tu free zone)", "Licencia con cupo de visado", "Según la free zone", "Ej.: RAKEZ 14.000 AED/año con 1 visado", "rakez.com"),
        ("Golden visa · inmueble", "Valor de compra ≥ 2.000.000 AED", "10 años, renovable", "En el portal", "dubailand.gov.ae"),
        ("Golden visa · talento", "Categoría y requisitos propios", "Hasta 10 años", "Según categoría", "u.ae"),
    ], [3.2, 4.2, 3, 4, 2.6])
    bullets(doc, [
        "El visado de trabajo remoto no da derecho a trabajar para empresas de los EAU. Si facturas a clientes, la vía es tu sociedad (challenge 63).",
        "Requisitos publicados por GDRFA para el visado: foto en color con fondo blanco, pasaporte con 6 meses de validez, prueba de trabajo remoto para una entidad de fuera de los EAU, ingreso mensual ≥ 3.500 USD o equivalente y seguro médico. Plazo previsto: 48 horas. Canales: web o app (UAE Pass) o centro Amer.",
        "Permiso de residencia: además, prueba médica y certificado de salario. Un año, renovable.",
    ])

    doc.add_heading("3. Seguro médico y Emirates ID", 1)
    bullets(doc, [
        "Seguro médico válido en Dubái: requisito del visado y del permiso. Contrátalo con inicio el día de llegada y renuévalo antes de que caduque: sin él no renuevas.",
        "Emirates ID: con la biometría durante el permiso de residencia. Con él verificas tu UAE Pass, que usarás en GDRFA, ICP y EmaraTax.",
    ])

    doc.add_heading("4. Residencia fiscal en los EAU", 1)
    bullets(doc, [
        "Cabinet Decision 85 de 2022 (en vigor el 01/03/2023): eres residente fiscal si (a) tu residencia habitual y tu centro de intereses financieros y personales están en los EAU; o (b) estás 183 días o más en un periodo de 12 meses consecutivos; o (c) estás 90 días o más en 12 meses, eres nacional de los EAU o del CCG o tienes permiso de residencia válido, y tienes vivienda permanente o empleo o negocio en los EAU.",
        "Ministerial Decision 27 de 2023: cualquier parte de un día cuenta como día en los EAU; los días no tienen que ser consecutivos; la vivienda permanente se prueba con escritura, contrato registrado en Ejari u otro contrato de larga duración.",
        "Caso Carla: permiso de residencia + Ejari de 12 meses → llega a 90 días el 16/05/2027 y a 183 el 07/09/2027.",
    ])

    doc.add_heading("5. El certificado de residencia fiscal (TRC), paso a paso", 1)
    for s in [
        "Cumple el test (90 o 183 días) y reúne los documentos.",
        "Entra en EmaraTax con UAE Pass y elige el servicio de certificado de residencia fiscal para persona física.",
        "Indica el periodo: del 1 de enero al 31 de diciembre para España; uno de 12 meses ya cumplidos si lo necesitas antes.",
        "Sube: pasaporte, Emirates ID, permiso de residencia, Ejari, informe de entradas y salidas de ICP, certificado de salario o fuente de ingresos y extractos bancarios.",
        "Paga: 50 AED de solicitud + 1.000 AED de certificado para persona física sin TRN (tabla de tasas de la FTA; confírmalo en el portal).",
        "Guarda el PDF con los demás justificantes y entrégaselo a tu asesor en España.",
    ]:
        doc.add_paragraph(s, style="List Number")

    doc.add_heading("6. Salida de España", 1)
    bullets(doc, [
        "Modelo 030 en la sede de la AEAT con tu domicilio en el extranjero.",
        "Registro de matrícula consular como residente en la oficina consular de España que te corresponda y baja en el padrón.",
        "Empresa: comunícalo a RR. HH. para que su asesoría revise nómina, retenciones y cotizaciones (modelo 07).",
        "Bancos españoles: comunica tu nueva residencia fiscal; reportarán tus cuentas al país de residencia (CRS).",
        "Guarda pruebas: Ejari, Emirates ID, contador de días, billetes, informe de entradas y salidas, TRC.",
        "El año de salida y el siguiente, pregunta a tu asesor si debes presentar alguna declaración en España como residente o como no residente.",
    ])

    doc.add_heading("7. Costes y plazos (caso)", 1)
    table(doc, ["Concepto", "AED", "Plazo"], [
        ("Visado de trabajo virtual + IVA", "210", "48 h previstas"),
        ("Permiso de residencia (200 + 10 + 10 + 500 + 20)", "740", "48 h previstas"),
        ("Emirates ID, prueba médica, seguro, Ejari", "Según tarifa o presupuesto", "—"),
        ("Certificado de residencia fiscal (50 + 1.000)", "1.050", "Según la FTA"),
        ("Total publicado conocido", "2.000", ""),
    ], [9, 4, 4])

    doc.add_heading("8. Pros y contras", 1)
    table(doc, ["Pros", "Contras"], [
        ("Visado remoto barato y rápido (48 h previstas)", "No permite trabajar para empresas de los EAU"),
        ("Sin impuesto sobre la renta personal en los EAU", "España decide tu residencia con sus reglas"),
        ("Test de 90 días con permiso y Ejari", "Hay que renovar cada año y mantener el seguro"),
        ("Patrocina a tu familia", "Coste de vivienda en Dubái"),
    ], [8.5, 8.5])

    doc.add_heading("9. Preguntas para GDRFA o ICP", 1)
    for q in [
        "¿Qué tasas aplican hoy a mi caso (fuera o dentro del país)?",
        "¿Qué seguro médico aceptan para el visado de trabajo virtual?",
        "¿Cuántos meses de nóminas o extractos piden como prueba de ingresos?",
        "¿Cómo se renueva el permiso y con cuánta antelación?",
    ]:
        doc.add_paragraph(q, style="List Number")
    doc.add_heading("10. Preguntas para tu asesor fiscal en España", 1)
    for q in [
        "Con mis días y mis vínculos, ¿dejo de ser residente en España el año de salida? ¿Y el siguiente?",
        "¿Qué pruebas guardo además del TRC?",
        "Con el art. 4 del convenio, ¿qué pasa si la AEAT me considera residente?",
        "¿Qué rentas seguirán tributando en España como no residente (cuentas, fondo, alquileres)?",
        "¿Qué debe hacer mi empresa con la nómina y las retenciones?",
        "¿Qué cambia si paso a freelance con una sociedad de free zone?",
    ]:
        doc.add_paragraph(q, style="List Number")

    doc.add_heading("Fuentes", 1)
    for k, u in FUENTES:
        doc.add_paragraph(f"{k}: {u}", style="List Bullet")
    path = OUT / "guia-senior-residencia-eau.docx"
    doc.save(path)
    return path


AVISO = "> MODELO GENÉRICO Y EDITABLE · no es un documento oficial. Debe revisarlo un profesional antes de usarlo. Caso de ejemplo inventado (Carla Méndez, Nordbeam B.V.).\n\n"

MODELOS = {
    "01-checklist-documentos.md": """# Checklist de documentos, apostillas y traducciones

| Documento | Para | Apostilla | Traducción | Hecho |
|---|---|---|---|---|
| Pasaporte (más de 6 meses de validez) | Visado, permiso, TRC | No | No | [ ] |
| Foto en color, fondo blanco | Visado, permiso | No | No | [ ] |
| Carta del empleador (modelo 02) | Visado, permiso | No | No (en inglés) | [ ] |
| Nóminas o certificado de salario | Visado, permiso, TRC | No | Si no están en inglés, pregunta | [ ] |
| Póliza de seguro médico válida en Dubái | Visado, permiso | No | No | [ ] |
| Certificado de matrimonio (si patrocinas a tu pareja) | Visado de familia | Sí, en España | Jurada si la piden | [ ] |
| Certificados de nacimiento (si patrocinas a hijos) | Visado de familia | Sí, en España | Jurada si la piden | [ ] |
| Título universitario (sólo golden visa por talento) | Golden visa | Sí | Según categoría | [ ] |
| Contrato de alquiler + Ejari | TRC | No | No | [ ] |

Apostilla en España antes de viajar: desde los EAU cada documento español se convierte en semanas.
""",
    "02-carta-empleador.md": """# Employer letter · remote work (template)

[Company letterhead]

Date: [ ]
To whom it may concern,

We confirm that [FULL NAME], passport no. [ ], has been employed by [COMPANY NAME], registered in [COUNTRY] under no. [ ], since [DATE], as [POSITION], under a [permanent / fixed-term until DATE] contract.

[NAME] works remotely for our company from outside [COUNTRY]. Their gross monthly salary is [AMOUNT] [CURRENCY]. [NAME] does not provide services to companies based in the United Arab Emirates.

We have no objection to [NAME] living in the United Arab Emirates while working remotely for us.

[Name, title, HR] · [email, phone] · [signature and company stamp]
""",
    "03-declaracion-ingresos.md": """# Resumen de ingresos (para adjuntar a la solicitud)

| Mes | Bruto | Moneda | Equivalente en USD (cambio y fecha) | Justificante |
|---|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] | nómina-[mes].pdf |
| [ ] | [ ] | [ ] | [ ] | nómina-[mes].pdf |
| [ ] | [ ] | [ ] | [ ] | nómina-[mes].pdf |

Umbral publicado por GDRFA: 3.500 USD al mes o su equivalente.
""",
    "04-registro-estancias.md": """# Registro de estancias (copia en papel de la pestaña Días)

| # | País | Entrada | Salida | Días | Prueba (billete, sello, informe ICP) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

Cuenta cualquier parte de un día en los EAU (Ministerial Decision 27/2023). Compara con el informe de entradas y salidas de ICP cada trimestre.
""",
    "05-checklist-trc.md": """# Checklist del certificado de residencia fiscal (persona física)

- [ ] Test cumplido: 183 días, o 90 días con permiso de residencia y vivienda permanente o empleo en los EAU
- [ ] Pasaporte
- [ ] Emirates ID
- [ ] Permiso de residencia
- [ ] Contrato de alquiler registrado en Ejari (o escritura)
- [ ] Informe de entradas y salidas de ICP del periodo
- [ ] Certificado de salario o justificante de la fuente de ingresos
- [ ] Extractos bancarios de una cuenta en los EAU (pregunta cuántos meses)
- [ ] Periodo elegido: [01/01/AAAA – 31/12/AAAA] o 12 meses cumplidos
- [ ] Tasas: 50 AED de solicitud + 1.000 AED de certificado (tabla de la FTA; confírmalo)
""",
    "06-carta-presentacion-trc.md": """# Cover letter · Tax Residency Certificate (template)

To: Federal Tax Authority, United Arab Emirates
Subject: Application for a Tax Residency Certificate (natural person) · [FULL NAME], Emirates ID [ ]

I apply for a Tax Residency Certificate for the period [01/01/YYYY – 31/12/YYYY] to be submitted to the Spanish Tax Agency (Agencia Tributaria).

- I hold a valid UAE residence permit ([type], valid until [date]).
- My permanent place of residence is [address], under a tenancy contract registered with Ejari (no. [ ]) from [date] to [date].
- During the period I was physically present in the UAE for [ ] days, as shown in the attached ICP entry and exit report.
- My income comes from [employment with COMPANY, COUNTRY].

Attached: passport, Emirates ID, residence permit, Ejari, ICP entry and exit report, salary certificate, bank statements.

[Name, signature, date]
""",
    "07-aviso-empresa.md": """# Aviso a tu empresa del cambio de residencia

Asunto: Cambio de residencia a los Emiratos Árabes Unidos desde el [fecha]

Hola, [RR. HH.]:

Os informo de que desde el [fecha] resido en Dubái (Emiratos Árabes Unidos), con permiso de residencia de trabajo virtual, y seguiré trabajando en remoto con el mismo horario y funciones.

Os pido que vuestra asesoría revise:
1. Nómina y retenciones con mi nueva residencia (adjunto el certificado de residencia fiscal en cuanto lo tenga).
2. Cotizaciones a la seguridad social.
3. Cualquier efecto para la empresa de que trabaje desde los EAU.

No firmaré contratos ni negociaré en nombre de la empresa desde allí.

Gracias,
[nombre]
""",
    "08-escrito-aportar-trc-aeat.md": """# Escrito para aportar el certificado de residencia fiscal a la AEAT (modelo)

A la Agencia Tributaria · [Delegación / unidad que tramita]
Asunto: Aportación de certificado de residencia fiscal en los Emiratos Árabes Unidos · [NOMBRE], NIF [ ]

[NOMBRE], con NIF [ ] y domicilio a efectos de notificaciones en [ ], EXPONE:

1. Que desde el [fecha] reside en [ciudad], Emiratos Árabes Unidos.
2. Que aporta certificado de residencia fiscal emitido por la Federal Tax Authority de los EAU para el periodo [ ], a efectos de lo previsto en el art. 9.1.a de la Ley 35/2006.
3. Que presentó el modelo 030 con su domicilio en el extranjero el [fecha].

Documentos: certificado de residencia fiscal, registro de estancias, contrato de alquiler, permiso de residencia.

Úsalo sólo si la AEAT te lo pide o si tu asesor lo recomienda. Lugar, fecha y firma.
""",
}


def build_zip():
    path = OUT / "documentos-modelo-residencia-eau.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("00-LEEME.md", AVISO + "Ocho modelos genéricos. Los checklists 01 y 05 también van en .docx.\n")
        for name, body in MODELOS.items():
            z.writestr(name, AVISO + body)
        for fname, ttl, rows in [
            ("01-checklist-documentos.docx", "Checklist de documentos, apostillas y traducciones", [
                ("Pasaporte (> 6 meses)", "Visado, permiso, TRC", "No", "☐"),
                ("Foto fondo blanco", "Visado, permiso", "No", "☐"),
                ("Carta del empleador", "Visado, permiso", "No", "☐"),
                ("Nóminas o certificado de salario", "Visado, permiso, TRC", "No", "☐"),
                ("Seguro médico", "Visado, permiso", "No", "☐"),
                ("Certificado de matrimonio / nacimiento", "Familia", "Sí", "☐"),
                ("Ejari", "TRC", "No", "☐"),
            ]),
            ("05-checklist-trc.docx", "Checklist del certificado de residencia fiscal", [
                ("Test de 90 o 183 días cumplido", "Pestaña Días", "—", "☐"),
                ("Pasaporte y Emirates ID", "EmaraTax", "—", "☐"),
                ("Permiso de residencia", "EmaraTax", "—", "☐"),
                ("Ejari", "EmaraTax", "—", "☐"),
                ("Informe de entradas y salidas (ICP)", "EmaraTax", "—", "☐"),
                ("Certificado de salario y extractos", "EmaraTax", "—", "☐"),
            ]),
        ]:
            d = new_doc()
            d.add_heading(ttl, 0)
            note(d, "Modelo genérico y editable, no es un documento oficial.")
            table(d, ["Documento", "Para", "Apostilla", "Hecho"], rows, [7, 5, 2.5, 1.5])
            buf = io.BytesIO()
            d.save(buf)
            z.writestr(fname, buf.getvalue())
    return path


def build_calendar():
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE emiratos-residencia//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Residencia en los EAU (caso ficticio)"]
    for i, (d, k, org, how, src) in enumerate(sorted(OBLIGACIONES)):
        ics += [
            "BEGIN:VEVENT",
            f"UID:eau-{i}-{d.isoformat()}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d.strftime('%Y%m%d')}",
            f"DTEND;VALUE=DATE:{(d + dt.timedelta(days=1)).strftime('%Y%m%d')}",
            f"SUMMARY:{k}",
            f"DESCRIPTION:{org} · {how} · Fuente: {src} · Caso ficticio: cambia la fecha por la tuya.",
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:En 7 días: {k}",
            "END:VALARM",
            "END:VEVENT",
        ]
    ics.append("END:VCALENDAR")
    p1 = OUT / "calendario-residencia-eau.ics"
    p1.write_text("\r\n".join(ics) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-residencia-eau.csv"
    with p2.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Trámite", "Organismo", "Cómo", "Fuente", "Estado"])
        for d, k, org, how, src in sorted(OBLIGACIONES):
            w.writerow([d.strftime("%d/%m/%Y"), k, org, how, src, "Pendiente"])
    return p1, p2


def build_md():
    md = f"""# Prompts · residencia en los Emiratos y certificado de residencia fiscal

45 MIN CHALLENGE · PRO · Global · ActiveXRemote. Comprobado el {VERIFIED}.
Caso de ejemplo inventado: Carla Méndez y Nordbeam B.V.
Estos prompts preparan borradores y preguntas: **no sustituyen** a GDRFA, ICP, la FTA ni a un asesor fiscal
colegiado en España. Verifica cada dato en su fuente oficial.

## 1. Comparar vías con fuentes oficiales

```
Actúa como especialista en residencia en los Emiratos. No das asesoramiento legal ni fiscal.
Mi perfil: [pega tu perfil].
Compara para mí: visado de trabajo remoto (GDRFA o ICP), visado de inversor a través de mi propia sociedad de free zone,
golden visa por inmueble y golden visa por talento o profesión.
Para cada una: requisitos oficiales, documentos, tasas publicadas, duración, qué me permite (trabajar, facturar, patrocinar familia)
y si me sirve para pedir el certificado de residencia fiscal de los EAU.
Cita la página oficial (gdrfad.gov.ae, icp.gov.ae, u.ae, dubailand.gov.ae) de cada dato y marca (confírmalo) lo que no encuentres.
```

## 2. Carta del empleador

```
Redacta en inglés una carta de mi empleador para el visado de trabajo remoto de Dubái.
Empresa: [nombre, país, número de registro]. Empleada: [nombre, puesto, fecha de alta, tipo de contrato].
Debe decir: que trabajo en remoto para la empresa desde fuera de su país, que no presto servicios a empresas de los EAU,
mi salario bruto mensual y su moneda, y la duración prevista del contrato.
Firma: [nombre y cargo en RR. HH.], con sello y datos de contacto. Tono formal, una página.
```

## 3. Revisar el contrato de alquiler antes de firmar

```
Te pego un contrato de alquiler de Dubái. No me des asesoramiento legal: dime
(1) duración y si sirve como vivienda permanente (12 meses, uso residencial, a mi nombre),
(2) quién registra el Ejari y quién paga su tasa, (3) depósito, renovación y salida anticipada,
(4) cláusulas ambiguas que debo preguntar. Cita la frase exacta de cada punto. [pega el texto]
```

## 4. Expediente y carta del certificado de residencia fiscal

```
Prepara la lista de documentos y una carta de presentación en inglés para pedir el Tax Residency Certificate
de los EAU como persona física en EmaraTax.
Datos: llegada el [fecha], días en los EAU en los últimos 12 meses [n.º], permiso de residencia [tipo y caducidad],
vivienda [contrato y Ejari], empleo [empresa y país].
Indica qué prueba (183 días, o 90 días con permiso de residencia y vivienda permanente o empleo) acredito y con qué documento.
Pide el certificado para el periodo [01/01/AAAA–31/12/AAAA] y explica que es para presentarlo ante la Agencia Tributaria española.
```

## 5. Veinte preguntas para tu asesor fiscal en España

```
Prepara 20 preguntas para un asesor fiscal colegiado en España sobre mi salida a los Emiratos.
Caso: me voy el [fecha]; en España mantengo [bienes, cuentas, ingresos]; mi familia [dónde vive];
trabajo para [empresa y país]; tendré TRC de los EAU desde [fecha].
Agrúpalas en: residencia fiscal el año de salida y el siguiente (art. 9 LIRPF, ausencias esporádicas),
convenio España–EAU (art. 4: personas físicas no nacionales de los EAU), presunción por familia,
centro de intereses económicos, rentas que seguirán tributando en España como no residente,
qué hace mi empresa con la nómina y las retenciones, comunicaciones a la AEAT (modelo 030) y pruebas que guardar.
Ordénalas de más a menos riesgo.
```
"""
    path = OUT / "prompts-residencia-eau.md"
    path.write_text(md, encoding="utf-8")
    return path


def main():
    out = [build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_md()]
    for p in out:
        print(f"✓ {p.relative_to(ROOT)} ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
