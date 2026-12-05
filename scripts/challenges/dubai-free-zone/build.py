#!/usr/bin/env python3
"""
Genera los descargables del challenge 63 «Dubái: tu empresa en una free zone
con licencia, visado de inversor y Emirates ID» (versión PRO, línea Global) en
private/challenges/dubai-free-zone/.

    python3 scripts/challenges/dubai-free-zone/build.py

Caso de EJEMPLO, inventado: Andrés Lozano (consultor de producto digital,
pasaporte español) y su sociedad ficticia «Alto Norte Digital FZ-LLC». Las
notas de la matriz son juicios del caso, no datos de mercado.

Precios: los que publica hoy cada free zone (rakez.com, meydanfz.ae, spcfz.ae,
dmcc.ae); IFZA no publica precios («presupuesto»). Fiscalidad y fuentes
oficiales comprobadas el 4–5 de diciembre de 2026. Información general, no
asesoramiento.

Archivos:
  1. costes-plazos-free-zone.xlsx           8 pestañas con fórmulas.
  2. guia-senior-free-zone.docx             Guía senior con fuentes.
  3. documentos-modelo-free-zone.zip        8 modelos + checklist (md y docx).
  4. calendario-obligaciones-free-zone.ics  Obligaciones del caso.
  5. calendario-obligaciones-free-zone.csv  Las mismas, con fuente.
  6. prompts-free-zone.md                   Prompts para revisar y preparar asesores.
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
OUT = ROOT / "private" / "challenges" / "dubai-free-zone"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
INICIO = dt.date(2027, 1, 4)
CONSTITUCION = dt.date(2027, 1, 15)

# ── Datos ─────────────────────────────────────────────────
FZ = ["Meydan", "RAKEZ", "SPC", "DMCC", "IFZA"]
EMIRATO = ["Dubái", "Ras al Jaima", "Sharjah", "Dubái", "Dubái"]
P = "presupuesto"

# concepto, [Meydan, RAKEZ, SPC, DMCC, IFZA], nota
COSTES = [
    ("Licencia o paquete", [12500, 14000, 6875, 43780, P], "Meydan: licencia con flexi desk. RAKEZ: paquete con 1 visado. SPC: licencia Standard. DMCC: Jump Start flexi desk con 1 visado. IFZA: no publica precios."),
    ("Cupo de visado", [P, 0, 1600, 0, None], "0 = incluido en el paquete según la página. Confírmalo por escrito."),
    ("Establishment card", [P, 0, 640, 0, None], "SPC: 640 AED por 2 años."),
    ("E-channel / immigration card", [P, 0, 2280, 0, None], "SPC: 2.280 AED (tasa de gobierno publicada)."),
    ("Visado de inversor + Emirates ID", [P, 0, 2530, 0, None], "SPC: 2.530 AED con Emirates ID."),
    ("Prueba médica", [P, 0, 365, 0, None], "SPC: 365 AED por persona. RAKEZ y DMCC: pregunta si va dentro."),
    ("Cambio de estatus (si ya estás en EAU)", [P, 0, 700, 0, None], "SPC: 700 AED."),
]
COMUNES = [
    ("Seguro médico (referencia)", 5400, "SPC publica «desde 450 AED/mes» como referencia: pide tu presupuesto."),
    ("Banco: Wio Business Essential", 1188, "99 AED/mes × 12 (wio.io)."),
    ("Contabilidad y declaraciones", P, "Presupuesto de un agente registrado ante la FTA."),
]
RENOV = [P, 14000, P, P, P]

FUENTES_FZ = [
    "https://www.meydanfz.ae/blog/meydan-free-zone-licence-package",
    "https://rakez.com/en/promotions/sme-business-setup",
    "https://www.spcfz.ae/blogs/why-spc-free-zone/",
    "https://www.dmcc.ae/business-setup-package",
    "https://ifza.com/en/set-up-your-business/",
]

CRITERIA = [
    ("Coste del año 1", 20),
    ("Coste de renovación", 15),
    ("Tu actividad en la lista", 15),
    ("Dirección y percepción (banco, clientes)", 15),
    ("Visados y cuota", 10),
    ("Rapidez y trámite online", 10),
    ("Espacio incluido", 15),
]
SCORES = [
    [3, 4, 5, 1, 3],
    [3, 5, 4, 1, 3],
    [5, 5, 4, 5, 5],
    [5, 3, 3, 5, 4],
    [4, 4, 5, 4, 4],
    [5, 4, 4, 3, 4],
    [4, 5, 3, 4, 3],
]
ESC_DUBAI = [10, 10, 15, 30, 10, 10, 15]
ESC_COSTE = [30, 25, 10, 10, 5, 10, 10]

PERFIL = [
    ("Persona y pasaporte", "Andrés Lozano (ficticio) · español"),
    ("Dónde vivirás de verdad", "Dubái, desde el 10/01/2027"),
    ("Actividad (como al banco)", "Consultoría de producto digital y desarrollo web"),
    ("Clientes y moneda", "60 % UE (EUR) · 40 % EE. UU. (USD)"),
    ("Ingresos año 1 (AED)", 650000),
    ("Gastos año 1 (AED)", 150000),
    ("Socios", "Ninguno · persona física única"),
    ("Visados", 1),
    ("Espacio", "Flexi desk o coworking"),
    ("Presupuesto año 1 (AED)", 25000),
]

# día, paso, quién, documento, plazo (texto)
CRONO = [
    (0, "Perfil, actividades y matriz hechos; correo de presupuesto a 2 free zones", "Tú", "Prompt de presupuesto", "—"),
    (1, "Apostillas en España si hacen falta (sociedad accionista, títulos)", "Tú / notaría", "Checklist de documentos", "Antes de viajar"),
    (2, "Presupuestos recibidos y comparados en la pestaña Costes", "Free zones", "Presupuesto por escrito", "Orientativo"),
    (3, "Baja en el padrón, modelo 030 a la AEAT y cita consular de inscripción", "Tú", "Modelo 030", "Antes de salir"),
    (6, "Llegada a los Emiratos con visado de visita (si aplica a tu pasaporte)", "Tú", "Pasaporte", "—"),
    (7, "Alta en el portal: nombre (3 opciones), actividades, accionista y manager", "Tú", "Pasaporte, foto, domicilio", "Orientativo: 1 día"),
    (8, "Firma electrónica y pago; licencia, certificado y estatutos en PDF", "Free zone", "Contrato del paquete", "Orientativo: 1–3 días"),
    (11, "Establishment card / inmigración", "Free zone", "Licencia", "Orientativo"),
    (13, "Entry permit o cambio de estatus", "Inmigración", "Pasaporte, foto", "Orientativo"),
    (15, "Seguro médico en vigor", "Aseguradora", "Póliza", "Antes de la prueba médica"),
    (16, "Prueba médica en centro autorizado", "Autoridad sanitaria", "Formulario de la free zone", "Orientativo"),
    (18, "Biometría para el Emirates ID", "ICP", "Cita", "Orientativo"),
    (21, "Visado de residencia electrónico emitido", "ICP / GDRFA", "—", "Orientativo"),
    (24, "Emirates ID emitido; UAE Pass verificado", "ICP", "—", "Orientativo"),
    (25, "Solicitudes de banco en paralelo (Wio + segundo banco)", "Tú", "Carta de perfil, contratos, extractos", "Orientativo: 3 días hábiles en Wio según su web"),
    (26, "Registro del impuesto de sociedades en EmaraTax", "Tú / agente fiscal", "Licencia, MoA, Emirates ID", "Máx. 3 meses desde la constitución"),
    (27, "Registro de titulares reales (UBO) en la free zone", "Tú", "Modelo 03 del zip", "Según la free zone"),
    (30, "Contador de IVA en marcha; registro si superas 375.000 AED", "Tú", "Pestaña Impuestos", "30 días tras superar el umbral"),
]

FUENTES = [
    ("RAKEZ · paquete de constitución para pymes (14.000 AED con 1 visado)", "https://rakez.com/en/promotions/sme-business-setup"),
    ("Meydan Free Zone · licencia (desde 12.500 AED con flexi desk)", "https://www.meydanfz.ae/blog/meydan-free-zone-licence-package"),
    ("SPC Free Zone · paquetes y tasas de gobierno", "https://www.spcfz.ae/blogs/why-spc-free-zone/"),
    ("DMCC · paquetes de constitución", "https://www.dmcc.ae/business-setup-package"),
    ("IFZA · constituir (sin precios publicados)", "https://ifza.com/en/set-up-your-business/"),
    ("Wio Business · planes", "https://www.wio.io/business/"),
    ("Mashreq NEO BIZ · abrir cuenta", "https://www.mashreq.com/en/uae/neobiz/open-account/"),
    ("Ministry of Finance · Small Business Relief hasta 31/12/2029 (Ministerial Decision 131)", "https://mof.gov.ae/en/news/ministry-of-finance-announces-extension-of-small-business-relief-for-corporate-tax-purposes-until-31-december-2029/"),
    ("Ministry of Finance · multa de 10.000 AED por registro tardío", "https://mof.gov.ae/en/news/aed10000-penalty-for-late-corporate-tax-registration/"),
    ("Ministry of Finance · condonación de la multa de registro tardío", "https://mof.gov.ae/en/news/ministry-of-finance-and-federal-tax-authority-launch-initiative-to-waive-late-registration-penalties-under-the-corporate-tax-law/"),
    ("Ministry of Finance · decisiones de sociedades para free zones", "https://mof.gov.ae/en/news/ministry-of-finance-announces-new-decisions-relating-to-corporate-tax-for-free-zones/"),
    ("Ministry of Finance · IVA (umbrales de registro)", "https://mof.gov.ae/en/public-finance/tax/vat/"),
    ("Ministry of Finance · ESR (Cabinet Decision 98 de 2024)", "https://mof.gov.ae/en/news/ministry-of-finance-announces-amendment-to-cabinet-decision-on-economic-substance-requirements/"),
    ("FTA · EmaraTax", "https://eservices.tax.gov.ae/"),
    ("FTA · registro de agentes fiscales", "https://tax.gov.ae/en/tax.agents.aspx"),
    ("UAE Pass", "https://uaepass.ae/"),
    ("Convenio España–EAU (BOE-A-2007-1343)", "https://www.boe.es/buscar/act.php?id=BOE-A-2007-1343"),
    ("AEAT · jurisdicciones no cooperativas (lista vigente)", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/anexos/jurisdicciones-no-cooperativas.html"),
    ("Orden HAC/649/2026 (BOE 27/06/2026)", "https://www.boe.es/boe/dias/2026/06/27/pdfs/BOE-A-2026-13946.pdf"),
    ("Ley 35/2006 del IRPF (arts. 8, 9 y 100)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("Ley 27/2014 del Impuesto sobre Sociedades (art. 8)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("OCDE · Common Reporting Standard", "https://www.oecd.org/en/topics/sub-issues/crs-implementation-and-assistance.html"),
]

# fecha, obligación, organismo, cómo, fuente
OBLIGACIONES = [
    (dt.date(2027, 1, 8), "Baja en el padrón y modelo 030 (cambio de domicilio) antes de salir", "AEAT / ayuntamiento", "Sede AEAT, modelo 030", "https://sede.agenciatributaria.gob.es/"),
    (dt.date(2027, 1, 15), "Constitución: licencia, certificado y estatutos", "Free zone", "Portal de la free zone", "https://rakez.com/Join-Us/Getting-Started"),
    (dt.date(2027, 2, 1), "Seguro médico en vigor (antes de la prueba médica)", "Aseguradora", "Póliza válida en el emirato donde vives", "https://www.dha.gov.ae/"),
    (dt.date(2027, 2, 15), "Registro de titulares reales (UBO) presentado", "Free zone", "Modelo 03 del zip", "https://mof.gov.ae/"),
    (dt.date(2027, 4, 15), "Límite para registrar el impuesto de sociedades (3 meses desde la constitución)", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2027, 4, 30), "Revisión del contador de IVA (12 meses móviles); registro en 30 días si superas 375.000 AED", "FTA", "EmaraTax", "https://mof.gov.ae/en/public-finance/tax/vat/"),
    (dt.date(2027, 7, 28), "Declaración de IVA del trimestre (si la FTA te asigna trimestres naturales)", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2027, 10, 28), "Declaración de IVA del trimestre", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2028, 1, 14), "Renovación de la licencia (RAKEZ: precio de renovación garantizado)", "Free zone", "Portal de la free zone", "https://rakez.com/en/promotions/sme-business-setup"),
    (dt.date(2028, 1, 28), "Declaración de IVA del trimestre", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2028, 1, 31), "Renovación del seguro médico", "Aseguradora", "—", "https://www.dha.gov.ae/"),
    (dt.date(2028, 9, 30), "Declaración y pago del impuesto de sociedades 2027 (9 meses tras el cierre) · elegir Small Business Relief", "FTA", "EmaraTax", "https://eservices.tax.gov.ae/"),
    (dt.date(2028, 6, 30), "Revisar la lista española de jurisdicciones no cooperativas", "AEAT", "Manual de no residentes", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/anexos/jurisdicciones-no-cooperativas.html"),
    (dt.date(2029, 1, 31), "Renovación del visado de residencia: confirma su caducidad en tu Emirates ID", "ICP / GDRFA", "Free zone", "https://smartservices.icp.gov.ae/"),
]

# ── Estilos ───────────────────────────────────────────────
GOLD = "8A5A00"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=GOLD)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=GOLD)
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
    for col, w in d.items():
        ws.column_dimensions[col].width = w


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

    # ── Instrucciones ─────────────────────────────────────
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Tu empresa en una free zone de los Emiratos: costes, matriz, impuestos y plazos", f"45 MIN CHALLENGE · PRO · ActiveXRemote · fuentes comprobadas el {VERIFIED}")
    lines = [
        "CASO DE EJEMPLO INVENTADO: Andrés Lozano (consultor de producto digital, pasaporte español) y la sociedad ficticia Alto Norte Digital FZ-LLC. Cambia cada dato por los tuyos.",
        "Información general con fuentes oficiales, no asesoramiento. Confírmalo con la free zone, con un agente fiscal registrado ante la FTA y con un asesor fiscal colegiado en España.",
        "",
        "CUÁNDO NO TE SIRVE",
        "Si sigues viviendo en España (más de 183 días o tu centro de intereses aquí) tributas en España por todo (art. 9 LIRPF).",
        "Si diriges la sociedad desde España, puede ser residente en España por su sede de dirección efectiva (art. 8 Ley 27/2014). Además: transparencia fiscal internacional (art. 100 LIRPF) y establecimiento permanente.",
        "Convenio España–EAU, art. 4: para los EAU es residente la persona domiciliada allí y nacional de los EAU. Con pasaporte español decide la ley española.",
        "",
        "CÓMO SE USA",
        "1. Supuestos: tu perfil (C4:C13) y los parámetros fiscales (C14:C20).",
        "2. Costes: precios publicados por cada free zone; «presupuesto» donde no publican. El total sale «incompleto» hasta que pongas cifras.",
        "3. Matriz: pesos (suman 100) y notas de 1 a 5; nota ponderada, puesto, ganadora y dos escenarios.",
        "4. Impuestos: sociedades con y sin Small Business Relief, y estado del registro de IVA.",
        "5. Cronograma: pon la fecha de inicio en C3 y las fechas se recalculan.",
        "6. Alternativas: la free zone frente a otras vías (mainland, SL en España, OÜ, LLC).",
        "",
        "COLORES: amarillo, lo rellenas tú · gris, se calcula · verde/rojo, alertas.",
        "",
        "PANEL DEL CASO",
    ]
    for i, l in enumerate(lines, start=4):
        c = ins.cell(row=i, column=2, value=l)
        c.alignment = WRAP
        if l.isupper() or l.startswith("CASO") or l.startswith("PANEL") or l.startswith("CUÁNDO"):
            c.font = BOLD
    r0 = 4 + len(lines)
    panel = [
        ("Free zone ganadora (escenario base)", "=Matriz!C15"),
        ("Nota de la ganadora", "=MAX(Matriz!C12:G12)"),
        ("Escenarios que gana la ganadora (de 3)", "=COUNTIF(Matriz!J15:L15,Matriz!C15)"),
        ("Coste del año 1 de la ganadora (paquete)", "=INDEX(Costes!C12:G12,MATCH(Matriz!C15,Costes!C4:G4,0))"),
        ("Impuesto de sociedades año 1", "=Impuestos!C10"),
        ("IVA", "=Impuestos!C14"),
    ]
    for i, (k, f) in enumerate(panel):
        ins.cell(row=r0 + i, column=2, value=k).font = BOLD
        c = ins.cell(row=r0 + i, column=3, value=f)
        c.fill = CALC
        c.border = BOX
    ins.cell(row=r0 + 3, column=3).number_format = AED
    ins.cell(row=r0 + 4, column=3).number_format = AED
    widths(ins, {"A": 3, "B": 120, "C": 30})

    # ── Supuestos ─────────────────────────────────────────
    sup = wb.create_sheet("Supuestos")
    title(sup, "Supuestos", "Lo amarillo es tuyo. Las demás pestañas leen de aquí.")
    header(sup, 3, ["Pregunta", "Tu respuesta", "Nota"])
    for i, (k, v) in enumerate(PERFIL):
        r = 4 + i
        sup.cell(row=r, column=2, value=k).border = BOX
        cell(sup, f"C{r}", v, INPUT, AED if isinstance(v, int) and v > 100 else None)
    params = [
        (14, "Base exenta del impuesto de sociedades (AED)", 375000, "Federal Decree-Law 47/2022", AED),
        (15, "Tipo por encima", 0.09, "9 %", "0%"),
        (16, "Small Business Relief: ingresos máximos (AED)", 3000000, "Ministerial Decision 73/2023 y 131/2026 (hasta periodos que terminan el 31/12/2029)", AED),
        (17, "IVA: umbral de registro obligatorio (AED)", 375000, "mof.gov.ae", AED),
        (18, "IVA: umbral de registro voluntario (AED)", 187500, "mof.gov.ae", AED),
        (19, "AED por 1 USD (tipo fijo del banco central)", 3.6725, "Paridad fija AED/USD", "0.0000"),
        (20, "AED por 1 EUR (pon el del día)", None, "Confírmalo el día que lo uses", "0.0000"),
    ]
    for r, k, v, n, fmt in params:
        sup.cell(row=r, column=2, value=k).border = BOX
        cell(sup, f"C{r}", v, INPUT, fmt)
        sup.cell(row=r, column=4, value=n).font = NOTE
    widths(sup, {"A": 3, "B": 48, "C": 48, "D": 70})

    # ── Costes ────────────────────────────────────────────
    co = wb.create_sheet("Costes")
    title(co, "Costes por free zone (AED) · año 1 con un visado", "Precios publicados el 04/12/2026. «presupuesto» = no lo publican: pídelo por escrito. 0 = incluido en el paquete según su página.")
    header(co, 4, ["Concepto"] + FZ + ["Nota y fuente"])
    for j, e in enumerate(EMIRATO):
        co.cell(row=3, column=3 + j, value=e).font = NOTE
    for i, (k, vals, n) in enumerate(COSTES):
        r = 5 + i
        co.cell(row=r, column=2, value=k).border = BOX
        for j, v in enumerate(vals):
            cell(co, f"{col(2 + j)}{r}", v, INPUT, AED)
        c = co.cell(row=r, column=8, value=n)
        c.alignment = WRAP
        c.font = NOTE
    co["B12"] = "Total año 1 (licencia + visado)"
    co["B12"].font = BOLD
    for j in range(5):
        L = col(2 + j)
        cell(co, f"{L}12", f'=IF(COUNTIF({L}5:{L}11,"presupuesto")+COUNTBLANK({L}5:{L}11)>0,"incompleto",SUM({L}5:{L}11))', CALC, AED, True)
    co.conditional_formatting.add("C12:G12", CellIsRule(operator="equal", formula=['"incompleto"'], fill=BADF))
    co["B14"] = "Costes comunes (todas las free zones)"
    co["B14"].font = BOLD
    for i, (k, v, n) in enumerate(COMUNES):
        r = 15 + i
        co.cell(row=r, column=2, value=k).border = BOX
        cell(co, f"C{r}", v, INPUT, AED)
        co.cell(row=r, column=8, value=n).font = NOTE
    co["B18"] = "Total comunes (si están todos)"
    cell(co, "C18", '=IF(COUNTIF(C15:C17,"presupuesto")>0,"incompleto",SUM(C15:C17))', CALC, AED, True)
    co["B19"] = "Comunes con lo que ya tienes"
    cell(co, "C19", "=SUM(C15:C17)", CALC, AED, True)

    co["B21"] = "Renovación (paquete, AED/año)"
    co["B21"].font = BOLD
    header(co, 22, ["Año"] + FZ)
    for y in range(2):
        r = 23 + y
        co.cell(row=r, column=2, value=f"Año {y + 2}").border = BOX
        for j, v in enumerate(RENOV):
            cell(co, f"{col(2 + j)}{r}", v, INPUT, AED)
    co["B25"] = "Total 3 años (paquete)"
    co["B25"].font = BOLD
    for j in range(5):
        L = col(2 + j)
        cell(co, f"{L}25", f'=IF(OR(ISTEXT({L}12),ISTEXT({L}23),ISTEXT({L}24)),"incompleto",{L}12+{L}23+{L}24)', CALC, AED, True)
    co["B26"] = "RAKEZ publica que la renovación se mantiene al mismo precio. El resto: pide la renovación por escrito."
    co["B26"].font = NOTE
    co["B28"] = "Fuentes"
    co["B28"].font = BOLD
    for j, u in enumerate(FUENTES_FZ):
        c = co.cell(row=29 + j, column=2, value=f"{FZ[j]}: {u}")
        c.hyperlink = u
        c.font = LINK
    widths(co, {"A": 3, "B": 40, "C": 15, "D": 15, "E": 15, "F": 15, "G": 15, "H": 70})

    # ── Matriz ────────────────────────────────────────────
    ma = wb.create_sheet("Matriz")
    title(ma, "Matriz ponderada de free zones", "Pesos que suman 100 y notas de 1 a 5. Las notas del ejemplo son juicios del caso, no datos de mercado.")
    header(ma, 3, ["Criterio", "Peso"] + FZ)
    header(ma, 3, ["Base", "Dirección en Dubái", "Coste mínimo"], col=10)
    for i, (k, w) in enumerate(CRITERIA):
        r = 4 + i
        ma.cell(row=r, column=2, value=k).border = BOX
        cell(ma, f"B{r}", k)
        cell(ma, f"C{r}", w, INPUT)
        # notas en D:H (columnas 4..8)
    # Reordenar: B criterio, C peso, D..H notas
    for i, (k, w) in enumerate(CRITERIA):
        r = 4 + i
        ma[f"B{r}"].value = k
        ma[f"C{r}"].value = w
        for j in range(5):
            cell(ma, f"{col(3 + j)}{r}", SCORES[i][j], INPUT)
        cell(ma, f"J{r}", f"=C{r}", CALC)
        cell(ma, f"K{r}", ESC_DUBAI[i], INPUT)
        cell(ma, f"L{r}", ESC_COSTE[i], INPUT)
    # Cabecera correcta
    for j, lab in enumerate(["Criterio", "Peso"] + FZ):
        ma.cell(row=3, column=2 + j, value=lab)
    dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ma.add_data_validation(dv)
    dv.add("D4:H10")
    ma["B11"] = "Suma de pesos (100)"
    cell(ma, "C11", "=SUM(C4:C10)", CALC, None, True)
    for L in "JKL":
        cell(ma, f"{L}11", f"=SUM({L}4:{L}10)", CALC, None, True)
    ma.conditional_formatting.add("C11", CellIsRule(operator="notEqual", formula=["100"], fill=BADF))
    ma.conditional_formatting.add("C11", CellIsRule(operator="equal", formula=["100"], fill=OKF))
    ma["B12"] = "Nota ponderada (sobre 5)"
    ma["B13"] = "Puesto"
    ma["B15"] = "Ganadora"
    for j in range(5):
        L = col(3 + j)
        cell(ma, f"{L}12", f"=SUMPRODUCT($C$4:$C$10,{L}4:{L}10)/100", CALC, "0.00", True)
        cell(ma, f"{L}13", f"=RANK({L}12,$D$12:$H$12)", CALC, None, True)
    ma.conditional_formatting.add("D13:H13", CellIsRule(operator="equal", formula=["1"], fill=OKF))
    cell(ma, "C15", "=INDEX($D$3:$H$3,MATCH(MAX(D12:H12),D12:H12,0))", CALC, None, True)
    # escenarios: notas por free zone en J17:L21
    ma["I16"] = "Nota por escenario"
    ma["I16"].font = BOLD
    for j in range(5):
        r = 17 + j
        ma.cell(row=r, column=9, value=FZ[j]).border = BOX
        for k, L in enumerate("JKL"):
            cell(ma, f"{L}{r}", f"=SUMPRODUCT({L}$4:{L}$10,INDEX($D$4:$H$10,0,{j + 1}))/100", CALC, "0.00")
    ma["I15"] = "Gana"
    for L in "JKL":
        cell(ma, f"{L}15", f"=INDEX($I$17:$I$21,MATCH(MAX({L}17:{L}21),{L}17:{L}21,0))", CALC, None, True)
    ma["B17"] = "Ventaja sobre la segunda"
    cell(ma, "C17", "=LARGE(D12:H12,1)-LARGE(D12:H12,2)", CALC, "0.00")
    ma["B18"] = "Lectura"
    cell(ma, "C18", '=IF(C17<0.2,"Ajustada: revisa escenarios y pide presupuestos","Ventaja clara")', CALC)
    widths(ma, {"A": 3, "B": 42, "C": 12, "D": 11, "E": 11, "F": 11, "G": 11, "H": 11, "I": 12, "J": 12, "K": 18, "L": 14})
    # Nota: la referencia de Instrucciones usa Matriz!C15 y C12:G12 → corrige a D12:H12
    ins = wb["Instrucciones"]
    for row in ins.iter_rows():
        for c in row:
            if isinstance(c.value, str) and c.value.startswith("="):
                c.value = c.value.replace("Matriz!C12:G12", "Matriz!D12:H12").replace("Matriz!J15:L15,Matriz!C15", "Matriz!J15:L15,Matriz!C15")

    # ── Impuestos ─────────────────────────────────────────
    im = wb.create_sheet("Impuestos")
    title(im, "Impuesto de sociedades e IVA de los Emiratos", "Información general. Confírmalo con un agente fiscal registrado ante la FTA.")
    rows = [
        (4, "Ingresos del ejercicio (AED)", "=Supuestos!C8", AED, CALC),
        (5, "Gastos deducibles (AED)", "=Supuestos!C9", AED, CALC),
        (6, "Beneficio (AED)", "=C4-C5", AED, CALC),
        (7, "¿Eres Qualifying Free Zone Person? (ingresos cualificados, sustancia, cuentas auditadas, de minimis)", "No", None, INPUT),
        (8, "Impuesto sin Small Business Relief (AED)", "=MAX(0,C6-Supuestos!C14)*Supuestos!C15", AED, CALC),
        (9, "¿Eliges Small Business Relief? (Sí/No)", "Sí", None, INPUT),
        (10, "Impuesto a pagar (AED)", '=IF(AND(C4<=Supuestos!C16,C9="Sí",C7="No"),0,C8)', AED, CALC),
        (11, "Aviso", '=IF(AND(C7="Sí",C9="Sí"),"Una QFZP no puede elegir Small Business Relief",IF(C4>Supuestos!C16,"Ingresos por encima de 3 M AED: sin SBR","OK"))', None, CALC),
        (12, "Suministros gravados de los últimos 12 meses, incluidos los de tipo cero (AED)", "=C4", AED, CALC),
        (13, "De ellos, a clientes en los Emiratos (AED)", 0, AED, INPUT),
        (14, "Registro de IVA", '=IF(C12>Supuestos!C17,"Registro obligatorio",IF(C12>Supuestos!C18,"Registro voluntario posible","No"))', None, CALC),
        (15, "IVA a repercutir a clientes en los Emiratos (5 %)", "=C13*0.05", AED, CALC),
    ]
    for r, k, v, fmt, fill in rows:
        c = im.cell(row=r, column=2, value=k)
        c.alignment = WRAP
        c.border = BOX
        cell(im, f"C{r}", v, fill, fmt, r in (10, 14))
    dv2 = DataValidation(type="list", formula1='"Sí,No"')
    im.add_data_validation(dv2)
    dv2.add("C7")
    dv2.add("C9")
    im.conditional_formatting.add("C14", CellIsRule(operator="equal", formula=['"Registro obligatorio"'], fill=BADF))
    notes = [
        "0 % hasta 375.000 AED de base imponible y 9 % por encima (Federal Decree-Law 47/2022).",
        "Small Business Relief: ingresos de hasta 3.000.000 AED; periodos que terminan como tarde el 31/12/2029 (Ministerial Decision 131 de 2026). Se elige en la declaración, que hay que presentar igual.",
        "Qualifying Free Zone Person: 0 % sólo sobre ingresos cualificados de una lista cerrada; la consultoría a clientes de fuera no suele estar. Exige sustancia, cuentas auditadas y un de minimis (lo menor del 5 % de ingresos o 5 M AED).",
        "IVA: registro obligatorio si superas 375.000 AED en 12 meses o esperas superarlos en los 30 días siguientes; voluntario desde 187.500. Los servicios exportados a tipo cero cuentan.",
        "ESR (sustancia económica): Cabinet Decision 98 de 2024 eliminó las notificaciones e informes para ejercicios que terminan después del 31/12/2022.",
    ]
    for i, n in enumerate(notes):
        c = im.cell(row=17 + i, column=2, value=n)
        c.alignment = WRAP
        c.font = NOTE
    widths(im, {"A": 3, "B": 80, "C": 30})

    # ── Cronograma ────────────────────────────────────────
    cr = wb.create_sheet("Cronograma")
    title(cr, "Cronograma día a día (plazos orientativos)", "Pon tu fecha de inicio en C3. Confirma cada plazo con tu free zone por escrito: cambian por temporada y festivos.")
    cr["B3"] = "Fecha de inicio"
    cell(cr, "C3", INICIO, INPUT, DATE)
    header(cr, 5, ["Día", "Fecha", "Paso", "Quién", "Documento", "Plazo", "Estado"])
    for i, (d, paso, quien, doc, plazo) in enumerate(CRONO):
        r = 6 + i
        cell(cr, f"B{r}", d)
        cell(cr, f"C{r}", f"=$C$3+B{r}", CALC, DATE)
        for L, v in zip("DEFG", (paso, quien, doc, plazo)):
            c = cell(cr, f"{L}{r}", v)
            c.alignment = WRAP
        cell(cr, f"H{r}", "Pendiente", INPUT)
    dv3 = DataValidation(type="list", formula1='"Pendiente,En curso,Hecho"')
    cr.add_data_validation(dv3)
    dv3.add(f"H6:H{5 + len(CRONO)}")
    last = 5 + len(CRONO)
    cr.conditional_formatting.add(f"H6:H{last}", CellIsRule(operator="equal", formula=['"Hecho"'], fill=OKF))
    cr[f"B{last + 2}"] = "Hechos"
    cell(cr, f"C{last + 2}", f'=COUNTIF(H6:H{last},"Hecho")&" de "&COUNTA(H6:H{last})', CALC)
    widths(cr, {"A": 3, "B": 7, "C": 13, "D": 60, "E": 20, "F": 30, "G": 30, "H": 13})

    # ── Alternativas ──────────────────────────────────────
    al = wb.create_sheet("Alternativas")
    title(al, "La free zone frente a otras vías (matriz ponderada)", "Juicios del caso de Andrés, que SE MUDA a los Emiratos. Si sigues en España, la SL suele ser la vía coherente: consúltalo.")
    opts = ["Free zone EAU", "Mainland EAU (DET)", "SL en España", "OÜ Estonia", "LLC EE. UU."]
    crit = [("Encaje con dónde vives", 30), ("Coste anual", 20), ("Banca y cobros", 20), ("Credibilidad con clientes", 15), ("Gestión 100 % remota", 15)]
    notes_alt = [
        [5, 5, 1, 2, 2],
        [4, 2, 3, 4, 4],
        [3, 3, 5, 4, 4],
        [4, 4, 5, 4, 4],
        [4, 3, 3, 5, 5],
    ]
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
    obs = [
        "Mainland (Dubai Department of Economy and Tourism): permite operar con clientes en los Emiratos sin intermediario; normalmente más caro y con oficina física (Ejari). Presupuesto.",
        "SL en España: la vía coherente si vives en España. Ver el challenge «Abre tu empresa internacional».",
        "OÜ y LLC: si vives en los Emiratos, la sociedad extranjera puede tener su sede de dirección efectiva allí; compleja de justificar ante bancos. Consúltalo.",
    ]
    for i, o in enumerate(obs):
        c = al.cell(row=13 + i, column=2, value=o)
        c.alignment = WRAP
        c.font = NOTE
    widths(al, {"A": 3, "B": 60, "C": 9, "D": 16, "E": 18, "F": 14, "G": 14, "H": 14})

    # ── Fuentes ───────────────────────────────────────────
    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales y de proveedor", f"Comprobadas el {VERIFIED}. Ábrelas antes de pagar nada.")
    header(fu, 4, ["Fuente", "URL", "Comprobado", "Estado"])
    for i, (k, u) in enumerate(FUENTES):
        r = 5 + i
        cell(fu, f"B{r}", k)
        c = cell(fu, f"C{r}", u)
        c.hyperlink = u
        c.font = LINK
        cell(fu, f"D{r}", VERIFIED)
        cell(fu, f"E{r}", "Verificado", INPUT)
    widths(fu, {"A": 3, "B": 70, "C": 90, "D": 13, "E": 22})

    path = OUT / "costes-plazos-free-zone.xlsx"
    wb.save(path)
    return path


# ── DOCX helpers ──────────────────────────────────────────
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
        shade(c, GOLD)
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


def fmt(v):
    if v is None:
        return "—"
    if isinstance(v, str):
        return v
    return f"{v:,.0f}".replace(",", ".")


def build_docx():
    doc = new_doc()
    doc.add_heading("Guía senior: tu empresa en una free zone de los Emiratos", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · PRO · Global · ActiveXRemote. Fuentes comprobadas el {VERIFIED}.")
    note(doc, "Información general con fuentes oficiales, no asesoramiento legal ni fiscal. Caso de ejemplo inventado: Andrés Lozano y Alto Norte Digital FZ-LLC. Antes de firmar o pagar, confírmalo con la free zone, con un agente fiscal registrado ante la FTA y con un asesor fiscal colegiado en España.")

    doc.add_heading("1. Cuándo NO te conviene", 1)
    bullets(doc, [
        "Sigues viviendo en España: si pasas más de 183 días del año en España o aquí está tu centro de intereses económicos, eres residente fiscal en España y tributas por tu renta mundial (art. 9 Ley 35/2006). Se presume si tu cónyuge no separado y tus hijos menores viven en España.",
        "Diriges la sociedad desde España: la sociedad puede ser residente fiscal en España por su sede de dirección efectiva (art. 8 Ley 27/2014), aunque esté registrada en los Emiratos.",
        "Transparencia fiscal internacional (art. 100 LIRPF): si eres residente en España y controlas una sociedad de baja tributación con rentas pasivas o de servicios a entidades vinculadas, esas rentas se te pueden imputar.",
        "Establecimiento permanente: clientes, equipo, oficina o una persona que firma contratos en España pueden hacer que la sociedad tribute en España por lo que hace aquí.",
        "CRS: los Emiratos intercambian información de cuentas financieras con el país de residencia del titular. Esta guía va de cumplir, nunca de esconder.",
        "Convenio España–EAU (BOE-A-2007-1343, art. 4.1.b): para los Emiratos, es residente la persona física domiciliada allí Y nacional de los EAU; una sociedad, si se constituye allí y tiene allí su sede de dirección efectiva. Con pasaporte español no tienes el desempate del convenio: decide la ley española. Confírmalo con tu asesor.",
        "Lista española de jurisdicciones no cooperativas: los Emiratos no están en la lista vigente (Orden HFP/115/2023, modificada por la Orden HAC/649/2026, en vigor el 28/06/2026). Estaban en la lista de 1991 y salieron por el convenio. Revísala cada año: si entraran, se aplicaría, entre otras cosas, el art. 8.2 LIRPF a quien se traslada.",
    ])

    doc.add_heading("2. Elegir free zone: lo que publican hoy", 1)
    rows = []
    for i, f in enumerate(FZ):
        tot = {0: "presupuesto (visados aparte)", 1: "14.000", 2: "14.990", 3: "43.780", 4: "presupuesto"}[i]
        rows.append((f, EMIRATO[i], fmt(COSTES[0][1][i]), tot, FUENTES_FZ[i]))
    table(doc, ["Free zone", "Emirato", "Licencia o paquete (AED)", "Año 1 con 1 visado (AED)", "Fuente"], rows, [2.2, 2.2, 3, 3.2, 6.4])
    bullets(doc, [
        "SPC publica cada tasa de gobierno: cupo de visado 1.600, establishment card 640 (2 años), e-channel 2.280, visado de inversor con Emirates ID 2.530, cambio de estatus 700, prueba médica 365; seguro médico «desde 450 AED/mes».",
        "RAKEZ: paquete de 14.000 AED con licencia, 1 visado de residencia, hasta 10 actividades, hasta 50 accionistas y coworking; visados adicionales a 4.000 AED (hasta 3); publica que el precio de renovación se mantiene.",
        "Meydan: desde 12.500 AED con flexi desk (Fawri, 15.000 AED); los visados, la prueba médica y el Emirates ID van aparte por mResidency: pide presupuesto.",
        "DMCC: Jump Start con flexi desk estándar y 1 visado, 43.780 AED en pago anticipado de 1 año. Prestigio y comunidad, a otro precio.",
        "IFZA: no publica precios. Pide desglose por escrito y no compares con cifras de intermediarios.",
        "Tu visado de residencia es de los Emiratos: con licencia de Ras al Jaima o Sharjah puedes vivir en Dubái. Comprueba sólo si tu banco o tus clientes piden dirección en un emirato concreto.",
    ])

    doc.add_heading("3. Actividades", 1)
    bullets(doc, [
        "Elige 3–5 actividades que describan lo que facturas. Una lista amplia encarece y levanta preguntas del banco.",
        "Evita actividades que piden aprobación externa (cripto, servicios financieros, pagos) salvo que sean tu negocio.",
        "Confirma por escrito el nombre y el código exactos en la lista oficial de la free zone.",
    ])

    doc.add_heading("4. Pasos y plazos", 1)
    table(doc, ["Día", "Paso", "Quién", "Plazo"], [(c[0], c[1], c[2], c[4]) for c in CRONO], [1.2, 9.5, 3, 3.3])
    note(doc, "Plazos orientativos del caso: confírmalos con tu free zone. Cambian por temporada, festivos y carga de trabajo.")

    doc.add_heading("5. Documentos, apostillas y traducciones", 1)
    table(doc, ["Documento", "Persona física", "Sociedad accionista"], [
        ("Pasaporte (más de 6 meses de validez)", "Copia", "Del firmante"),
        ("Foto en fondo blanco", "Digital", "—"),
        ("Justificante de domicilio", "Copia", "—"),
        ("Certificado de la sociedad", "—", "Apostilla de La Haya"),
        ("Estatutos de la sociedad", "—", "Apostilla + traducción si la piden"),
        ("Acuerdo que aprueba la filial y nombra manager", "—", "Apostilla"),
        ("Poder a quien firma", "Si firma otra persona: notario + apostilla", "Notario + apostilla"),
    ], [6, 5, 6])

    doc.add_heading("6. Visado de inversor y Emirates ID", 1)
    bullets(doc, [
        "Orden habitual: establishment card → entry permit (o cambio de estatus si ya estás en el país) → prueba médica → biometría → visado de residencia electrónico → Emirates ID.",
        "Seguro médico: en Dubái es obligatorio para residir. Contrátalo antes de la prueba médica y súmalo al coste aunque no lo incluya el paquete.",
        "UAE Pass: con el Emirates ID, verifica tu cuenta; la usarás en EmaraTax, en el banco y en los portales del Gobierno.",
    ])

    doc.add_heading("7. Banca: qué abre de verdad una cuenta", 1)
    bullets(doc, [
        "Visado de residencia y Emirates ID del accionista y firmante.",
        "Carta de perfil sobria: qué haces, para quién, cuánto y cómo cobras, de dónde viene el capital.",
        "Contratos o propuestas firmadas con clientes, web con tu actividad y CV.",
        "Extractos de 6 meses que expliquen el origen de los fondos.",
        "Dos solicitudes en paralelo: Wio Business (Essential 99 AED/mes) y un segundo banco (Mashreq NEO BIZ Lite: sin saldo mínimo y 200 AED/mes; o Emirates NBD).",
    ])

    doc.add_heading("8. Impuesto de sociedades, IVA, ESR y titulares reales", 1)
    bullets(doc, [
        "Impuesto de sociedades: 0 % hasta 375.000 AED y 9 % por encima. Registro en EmaraTax: la multa por registro tardío es de 10.000 AED (mof.gov.ae). Para sociedades constituidas desde el 1/3/2024, el plazo habitual es de 3 meses desde la constitución: confírmalo en EmaraTax.",
        "Small Business Relief: ingresos de hasta 3.000.000 AED; periodos que terminan como tarde el 31/12/2029 (Ministerial Decision 131 de 2026). Hay que presentar la declaración igualmente. No pueden elegirla las Qualifying Free Zone Persons.",
        "Qualifying Free Zone Person: 0 % sólo sobre ingresos cualificados; sustancia adecuada, cuentas auditadas y de minimis (lo menor de 5 % de ingresos o 5 M AED). Si lo incumples, pierdes el régimen ese año y los 4 siguientes.",
        "Declaración anual: dentro de los 9 meses siguientes al cierre del ejercicio.",
        "IVA (5 %): registro obligatorio por encima de 375.000 AED de suministros gravados en 12 meses (o si esperas superarlos en 30 días); voluntario desde 187.500. Los servicios exportados a tipo cero cuentan para el umbral.",
        "ESR: la Cabinet Decision 98 de 2024 eliminó las notificaciones e informes de sustancia económica para ejercicios que terminan después del 31/12/2022.",
        "Titulares reales (UBO): la sociedad mantiene su registro y lo presenta a la free zone; actualízalo cuando cambie algo (plazo según la free zone: confírmalo).",
    ])
    table(doc, ["Caso Andrés", "AED"], [
        ("Ingresos", "650.000"), ("Gastos", "150.000"), ("Beneficio", "500.000"),
        ("Impuesto sin SBR: (500.000 − 375.000) × 9 %", "11.250"), ("Impuesto con SBR", "0"), ("IVA", "Registro obligatorio"),
    ], [12, 5])

    doc.add_heading("9. Coste del primer año y siguientes (caso)", 1)
    table(doc, ["Concepto", "Año 1", "Año 2", "Año 3"], [
        ("Paquete RAKEZ con 1 visado", "14.000", "14.000", "14.000"),
        ("Seguro médico (referencia)", "5.400", "5.400", "5.400"),
        ("Wio Business Essential", "1.188", "1.188", "1.188"),
        ("Contabilidad y declaraciones", "presupuesto", "presupuesto", "presupuesto"),
        ("Total conocido", "20.588", "20.588", "20.588"),
    ], [8, 3, 3, 3])

    doc.add_heading("10. Pros y contras", 1)
    table(doc, ["Pros", "Contras"], [
        ("Constitución rápida y en línea", "No cambia tu residencia fiscal en España si sigues viviendo aquí"),
        ("Visado de residencia y Emirates ID para ti", "Banca: depende del expediente, no de la licencia"),
        ("0 % de sociedades hasta 375.000 AED y SBR hasta 2029", "Hay que registrarse y declarar aunque pagues 0"),
        ("Sin impuesto sobre la renta personal en los EAU", "Coste anual fijo aunque factures poco"),
        ("Precios publicados en varias free zones", "Con clientes en los EAU, una free zone puede necesitar intermediario"),
    ], [8.5, 8.5])

    doc.add_heading("11. Preguntas para la free zone", 1)
    for q in [
        "¿Me envía el presupuesto cerrado por escrito, año 1 y renovación, línea a línea, con lo que NO incluye?",
        "¿El precio de renovación está garantizado? ¿Por cuántos años?",
        "¿Mis actividades están en su lista con este nombre y código? ¿Alguna pide aprobación externa?",
        "¿El paquete incluye prueba médica, Emirates ID, entry permit y cambio de estatus?",
        "¿Cuántos visados permite el espacio contratado?",
        "¿Exigen cuentas auditadas para renovar la licencia?",
        "¿Cómo y cuándo se presenta el registro de titulares reales?",
        "¿Qué plazos reales tiene cada paso esta temporada?",
    ]:
        doc.add_paragraph(q, style="List Number")
    doc.add_heading("12. Preguntas para tus asesores", 1)
    for q in [
        "¿Dejo de ser residente fiscal en España el año de salida? ¿Qué pruebas guardo (contrato de alquiler, días, certificado de residencia fiscal de los EAU)?",
        "Con el art. 4 del convenio, ¿qué pasa si España me sigue considerando residente?",
        "¿Desde dónde se dirige mi sociedad? ¿Qué decisiones, firmas y reuniones deben ocurrir en los Emiratos?",
        "¿Hay riesgo de establecimiento permanente por mis clientes o colaboradores en España?",
        "¿Me conviene Small Business Relief o el régimen de Qualifying Free Zone Person? ¿Qué documento de la decisión guardo?",
        "¿Cuándo debo registrarme en el IVA y cómo facturo a clientes de la UE y EE. UU.?",
        "¿Qué contabilidad y qué cuentas necesito y quién las prepara?",
    ]:
        doc.add_paragraph(q, style="List Number")

    doc.add_heading("Fuentes", 1)
    for k, u in FUENTES:
        doc.add_paragraph(f"{k}: {u}", style="List Bullet")

    path = OUT / "guia-senior-free-zone.docx"
    doc.save(path)
    return path


# ── Documentos modelo ─────────────────────────────────────
AVISO = "> MODELO GENÉRICO Y EDITABLE · no es un documento oficial. Debe revisarlo un profesional local antes de usarlo. Caso de ejemplo inventado (Andrés Lozano, Alto Norte Digital FZ-LLC).\n\n"

MODELOS = {
    "01-checklist-documentos.md": """# Checklist de documentación, apostillas y traducciones

| Documento | Para | Formato | Apostilla | Traducción | Hecho |
|---|---|---|---|---|---|
| Pasaporte con más de 6 meses de validez | Alta, visado, banco | PDF a color | No | No | [ ] |
| Foto en fondo blanco | Alta, visado | JPG | No | No | [ ] |
| Justificante de domicilio | Alta, banco | PDF | No | Si lo piden | [ ] |
| CV o perfil profesional | Alta (si lo piden), banco | PDF | No | No | [ ] |
| Extractos bancarios de 6 meses | Banco (origen de fondos) | PDF | No | No | [ ] |
| Contratos o propuestas con clientes | Banco | PDF | No | No | [ ] |
| Título universitario (sólo si lo pide un trámite) | Visados de otro tipo | Original | Sí, en España | Jurada si la piden | [ ] |
| Certificado de la sociedad accionista | Si el accionista es sociedad | Original | Sí | Si la piden | [ ] |
| Estatutos de la sociedad accionista | Si el accionista es sociedad | Copia certificada | Sí | Si la piden | [ ] |
| Acuerdo que aprueba la filial | Si el accionista es sociedad | Original | Sí | Si la piden | [ ] |
| Poder notarial (si firma otra persona) | Alta | Original | Sí | Si la piden | [ ] |

Truco: apostilla en España antes de viajar. Pide a la free zone por escrito si quiere traducción jurada al árabe o al inglés y quién la acepta.
""",
    "02-resolucion-nombramiento-manager.md": """# Resolución del accionista único: nombramiento de manager

Sociedad: [NOMBRE] FZ-LLC · Licencia n.º [ ] · Free zone: [ ]
Fecha: [ ] · Lugar de la decisión: [ciudad de los Emiratos]

El accionista único, [NOMBRE COMPLETO], titular del pasaporte n.º [ ], ACUERDA:

1. Nombrar manager de la sociedad a [NOMBRE COMPLETO], con las facultades que prevén los estatutos.
2. Autorizar al manager a abrir y operar cuentas bancarias de la sociedad en [bancos].
3. Autorizar al manager a registrar la sociedad ante la Federal Tax Authority (impuesto de sociedades e IVA).
4. Dejar constancia de que esta decisión se adopta en los Emiratos Árabes Unidos.

Firma: ______________________
""",
    "03-registro-titulares-reales.md": """# Registro de titulares reales (UBO) · modelo interno

| Campo | Dato |
|---|---|
| Nombre completo | |
| Nacionalidad | |
| Fecha y lugar de nacimiento | |
| Pasaporte (n.º, país, caducidad) | |
| Emirates ID (si lo tiene) | |
| Domicilio | |
| Forma de control (propiedad, voto, otro) | |
| Porcentaje | |
| Fecha en que pasó a ser titular real | |
| Fecha de baja (si deja de serlo) | |

Presentación y actualización: según la free zone (pregunta el plazo y el formulario). Guarda el registro en el domicilio de la sociedad.
""",
    "04-carta-perfil-banco.md": """# Carta de perfil de empresa para el banco

[Membrete de la sociedad]

A la atención de: [banco], departamento de empresas
Asunto: Solicitud de cuenta de empresa · [NOMBRE] FZ-LLC, licencia n.º [ ]

1. Quiénes somos: sociedad de [free zone], constituida el [fecha], con un único accionista y manager, [nombre], residente en [emirato] (Emirates ID [n.º / en trámite]).
2. Qué hacemos: [actividad real en una frase: qué, para quién, cómo se entrega].
3. Clientes: [países, % y moneda]. Contratos o propuestas adjuntos.
4. Previsión 12 meses: facturación [AED]; cobros previstos al mes [n.º e importe medio].
5. Pagos previstos: [proveedores, herramientas, alquiler], en [países].
6. Capital inicial: [importe], procedente de [ahorros], según extractos adjuntos.
7. Documentos adjuntos: licencia, certificado de constitución, estatutos, registro de titulares reales, pasaporte, visado, Emirates ID, contratos, CV, extractos.

Firma y fecha
""",
    "05-contrato-servicios-cliente.md": """# Contrato de prestación de servicios (modelo)

Entre [NOMBRE] FZ-LLC (licencia n.º [ ], [free zone]), «el Prestador», y [CLIENTE], con domicilio en [país], «el Cliente».

1. Objeto: [servicio], según el anexo de alcance.
2. Lugar de prestación: los servicios se prestan desde los Emiratos Árabes Unidos.
3. Precio y pago: [importe y moneda]; factura mensual; pago a [días] por transferencia a la cuenta de la sociedad.
4. Impuestos: el IVA, si procede, se aplicará según la normativa de los Emiratos; el Cliente asume los impuestos de su país que le correspondan.
5. Propiedad intelectual: [cesión al pago / licencia].
6. Confidencialidad y datos: [cláusula; si el Cliente es de la UE, acuerdo de encargado del tratamiento].
7. Duración y resolución: [ ].
8. Ley aplicable y jurisdicción: [ ].

Firmas
""",
    "06-poder-especial.md": """# Poder especial (modelo para adaptar en notaría)

Yo, [NOMBRE], con pasaporte n.º [ ], otorgo poder especial a favor de [APODERADO], con pasaporte n.º [ ], para que en mi nombre:
- presente ante [free zone] la solicitud de constitución de [NOMBRE] FZ-LLC y firme los formularios necesarios;
- recoja la licencia, el certificado de constitución y los estatutos.

Vigencia: hasta [fecha]. No incluye facultades bancarias ni de disposición.
Debe otorgarse ante notario y apostillarse si se firma fuera de los Emiratos.
""",
    "07-pacto-socios-basico.md": """# Pacto de socios básico (si sois dos o más)

Socios: [A] ([ ] %) y [B] ([ ] %). Sociedad: [NOMBRE] FZ-LLC.

1. Aportaciones y dedicación de cada socio.
2. Decisiones que requieren unanimidad: entrada de socios, endeudamiento > [ ] AED, venta de activos, cambio de actividades o de free zone.
3. Reparto de beneficios y política de reservas.
4. Desde dónde se dirige la sociedad: las reuniones y decisiones se adoptan en los Emiratos; actas firmadas allí.
5. Salida de un socio: derecho de adquisición preferente, valoración y plazos (good leaver / bad leaver).
6. Bloqueo: mediación y, si no hay acuerdo, [mecanismo].
7. Confidencialidad y no competencia: [ ].
8. Ley aplicable y jurisdicción: [ ].
""",
    "08-acta-decisiones-en-emiratos.md": """# Acta de decisiones del manager (para documentar la dirección desde los Emiratos)

Sociedad: [NOMBRE] FZ-LLC · Fecha: [ ] · Hora: [ ] · Lugar: [dirección en los Emiratos]
Asistentes: [ ]

Orden del día:
1. Aprobación de [contrato / presupuesto / contratación].
2. Revisión de cobros, pagos y previsión.
3. Obligaciones del periodo (IVA, impuesto de sociedades, renovaciones).

Acuerdos:
- [ ]

Firma del manager: ______________________
Guarda las actas con prueba del lugar (billetes, calendario, registro de acceso al coworking).
""",
}


def build_zip():
    path = OUT / "documentos-modelo-free-zone.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("00-LEEME.md", AVISO + "Ocho modelos genéricos. Edítalos en cualquier editor o pásalos a Word. El checklist (01) también va en .docx.\n")
        for name, body in MODELOS.items():
            z.writestr(name, AVISO + body)
        d = new_doc()
        d.add_heading("Checklist de documentación, apostillas y traducciones", 0)
        note(d, "Modelo genérico y editable, no es un documento oficial. Revísalo con tu free zone.")
        table(d, ["Documento", "Para", "Apostilla", "Traducción", "Hecho"], [
            ("Pasaporte (> 6 meses)", "Alta, visado, banco", "No", "No", "☐"),
            ("Foto en fondo blanco", "Alta, visado", "No", "No", "☐"),
            ("Justificante de domicilio", "Alta, banco", "No", "Si la piden", "☐"),
            ("Extractos de 6 meses", "Banco", "No", "No", "☐"),
            ("Contratos o propuestas", "Banco", "No", "No", "☐"),
            ("Certificado de la sociedad accionista", "Si es sociedad", "Sí", "Si la piden", "☐"),
            ("Estatutos de la sociedad accionista", "Si es sociedad", "Sí", "Si la piden", "☐"),
            ("Poder notarial", "Si firma otra persona", "Sí", "Si la piden", "☐"),
        ], [5, 4, 2, 3, 1.5])
        buf = io.BytesIO()
        d.save(buf)
        z.writestr("01-checklist-documentos.docx", buf.getvalue())
    return path


# ── Calendario ────────────────────────────────────────────
def build_calendar():
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE dubai-free-zone//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Obligaciones free zone (caso ficticio)"]
    for i, (d, k, org, how, src) in enumerate(sorted(OBLIGACIONES)):
        ics += [
            "BEGIN:VEVENT",
            f"UID:dfz-{i}-{d.isoformat()}@activexremote",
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
    p1 = OUT / "calendario-obligaciones-free-zone.ics"
    p1.write_text("\r\n".join(ics) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-obligaciones-free-zone.csv"
    with p2.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Obligación", "Organismo", "Cómo", "Fuente", "Estado"])
        for d, k, org, how, src in sorted(OBLIGACIONES):
            w.writerow([d.strftime("%d/%m/%Y"), k, org, how, src, "Pendiente"])
    return p1, p2


# ── Prompts ───────────────────────────────────────────────
def build_md():
    md = f"""# Prompts · tu empresa en una free zone de los Emiratos

45 MIN CHALLENGE · PRO · Global · ActiveXRemote. Comprobado el {VERIFIED}.
Caso de ejemplo inventado: Andrés Lozano y Alto Norte Digital FZ-LLC.
Estos prompts preparan preguntas y borradores: **no sustituyen** a la free zone, a un agente fiscal
registrado ante la FTA ni a un asesor fiscal colegiado en España. Verifica cada dato en su fuente oficial.

## 1. Actividades de licencia

```
Actúa como especialista en licencias de free zones de los Emiratos. No das asesoramiento legal.
Mi negocio: [describe lo que vendes, a quién y cómo cobras].
Free zones candidatas: [RAKEZ, Meydan, SPC, DMCC, IFZA].
1. Propón 3–5 actividades de licencia que describan mi negocio con precisión (no más amplias de lo necesario).
2. Para cada una, qué grupo o categoría suele tener y si puede pedir aprobación externa.
3. Señala cualquier actividad que un banco pueda ver como de mayor riesgo (cripto, trading, pagos, consultoría «general»).
4. Dime qué debo preguntar a cada free zone para confirmar el nombre y el código exactos de su lista oficial.
Responde en una tabla. Marca con (confírmalo) todo lo que no esté en una fuente oficial.
```

## 2. Presupuesto cerrado a la free zone

```
Prepara un correo en inglés para pedir un presupuesto CERRADO por escrito a [free zone].
Datos: 1 accionista persona física (pasaporte español), 1 visado de inversor, actividades [lista], flexi desk.
Pide el desglose línea a línea, año 1 y renovación año 2 y 3:
licencia, registro, establishment card, e-channel o immigration card, cupo de visado, entry permit,
cambio de estatus, prueba médica, Emirates ID, sello o visado electrónico, seguro médico si lo exigen,
espacio, cuentas auditadas si las exigen para renovar, y qué NO incluye.
Pregunta también plazos reales de cada paso y si el precio de renovación está garantizado.
```

## 3. Revisar el contrato o los términos de la free zone

```
Te pego los términos del paquete de [free zone]. No me des asesoramiento legal: haz una lista de
(1) lo que incluye y lo que no, (2) penalizaciones, plazos de renovación y cancelación,
(3) obligaciones anuales (cuentas auditadas, UBO, seguro), (4) cláusulas ambiguas que debo preguntar.
Cita la frase exacta de cada punto. [pega el texto]
```

## 4. Carta de perfil para el banco

```
Redacta la «business profile letter» para abrir la cuenta de empresa en un banco de los Emiratos.
Empresa: [nombre, free zone, número de licencia]. Accionista y manager: [nombre, Emirates ID en trámite/emitido].
Actividad real: [qué haces, para quién, cómo entregas]. Clientes previstos: [países, % y moneda].
Facturación prevista 12 meses: [AED]. Pagos entrantes previstos al mes: [número e importe medio].
Proveedores y salidas previstas: [quién y dónde]. Origen del capital inicial: [ahorros, con extractos].
Tono sobrio, una página, sin adjetivos. Lista al final los documentos que adjunto.
```

## 5. Sociedades e IVA: preparar la reunión con el agente fiscal

```
Mis datos: ingresos previstos [AED], gastos [AED], clientes en [países], free zone [ ], actividades [ ].
Explícame en una tabla, con la fuente oficial (mof.gov.ae, tax.gov.ae) de cada punto:
1. Si podría ser Qualifying Free Zone Person y qué condiciones me faltan.
2. Si puedo elegir Small Business Relief y hasta qué periodo.
3. Cuándo tengo que registrarme en el impuesto de sociedades y en el IVA.
4. Qué facturo con IVA y qué a tipo cero.
Termina con 10 preguntas para un agente fiscal registrado ante la FTA. Marca (confírmalo) lo dudoso.
```

## 6. Veinte preguntas para tus dos asesores

```
Prepara 20 preguntas para un asesor fiscal colegiado en España y otro registrado ante la FTA de los Emiratos.
Caso: me mudo a [ciudad] el [fecha], constituyo [empresa] en [free zone], clientes en [países].
Agrúpalas en: mi residencia fiscal en España el año de salida, la sede de dirección efectiva de la sociedad,
convenio España–EAU (art. 4 y personas físicas no nacionales), transparencia fiscal internacional,
establecimiento permanente si tengo clientes o equipo en España, impuesto de sociedades de los EAU
(Small Business Relief frente a Qualifying Free Zone Person), IVA de los EAU, CRS e intercambio de información,
y qué documentos guardar cada año. Ordénalas de más a menos riesgo.
```
"""
    path = OUT / "prompts-free-zone.md"
    path.write_text(md, encoding="utf-8")
    return path


def main():
    out = [build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_md()]
    for p in out:
        print(f"✓ {p.relative_to(ROOT)} ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
