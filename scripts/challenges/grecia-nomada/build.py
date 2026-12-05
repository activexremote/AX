#!/usr/bin/env python3
"""
Genera los descargables del challenge «Grecia: visado de nómada digital y la
rebaja del 50 % del impuesto durante 7 años» (línea GLOBAL) en
private/challenges/grecia-nomada/.

    python3 scripts/challenges/grecia-nomada/build.py

Caso de EJEMPLO, inventado: Valeria Ríos (investigación UX freelance,
nacionalidad mexicana, Madrid → Atenas desde el 01/03/2027) y sus clientes
ficticios Cobalto Labs Inc. (EE. UU.) y Norte Studio GmbH (Alemania).

Datos comprobados el 4 de diciembre de 2026 en fuentes oficiales (pestaña
Fuentes). La escala del IRPF griego de 2026 es una estimación a confirmar.
Es información general, no asesoramiento.

Archivos:
  1. costes-plazos-grecia.xlsx            10 pestañas con fórmulas.
  2. guia-senior-grecia-nomada.docx       Guía senior con fuentes.
  3. documentos-modelo-grecia.zip         Checklist y modelos editables.
  4. calendario-obligaciones-grecia.ics   Calendario con avisos.
  5. calendario-obligaciones-grecia.csv   El mismo calendario en tabla.
  6. prompts-asesores-grecia.md           Cinco prompts.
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
OUT = ROOT / "private" / "challenges" / "grecia-nomada"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
LLEGADA = dt.date(2027, 3, 1)

FUENTES = [
    ("Ley 5038/2023, Código de Migración (ΦΕΚ Α' 81/2023): art. 68 (nómadas digitales) y art. 171 (tasas)", "https://ypergasias.gov.gr/wp-content/uploads/2024/05/FEK_2023-04-01_A-81_N-5038.pdf"),
    ("Decisión ministerial 225679/2024 · medios de vida suficientes (ΦΕΚ Β' 5223, 17-9-2024)", "https://migration.gov.gr/wp-content/uploads/2024/10/3_%CE%9A%CE%A5%CE%91-%CE%95%CF%80%CE%B1%CF%81%CE%BA%CF%8E%CE%BD-%CF%80%CF%8C%CF%81%CF%89%CE%BD.pdf"),
    ("Ministerio de Exteriores · trabajar en Grecia como nómada digital", "https://www.mfa.gr/services/working-in-greece-as-a-digital-nomad/"),
    ("Ministerio de Migración y Asilo", "https://migration.gov.gr/"),
    ("AADE · incentivos para nuevos residentes fiscales (5A, 5B, 5C)", "https://www.aade.gr/omogeneis-katoikoi-exoterikoy/eisodima/forologika-kinitra-proselkysis-neon-forologikon-katoikon"),
    ("AADE · preguntas frecuentes del 5C (2025)", "https://aade.gr/sites/default/files/2025-10/FAQS_5G_KFE.pdf"),
    ("AADE · incentivos fiscales (noviembre de 2025, inglés)", "https://www.aade.gr/sites/default/files/2025-11/forologika_kinitra_ENG.pdf"),
    ("AADE · FAQ para no residentes (2025)", "https://www.aade.gr/sites/default/files/2025-11/FAQs_omogeneis_en_0.pdf"),
    ("myAADE", "https://www.aade.gr/myaade"),
    ("AMKA (servicio oficial)", "https://www.amka.gr/"),
    ("Ley 5246/2025 (escala del IRPF desde 2026) · resumen KPMG Grecia", "https://kpmg.com/gr/en/insights/2025/11/tax-updates-20112025.html"),
    ("Hacienda · convenios de doble imposición (Grecia incluida)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx"),
    ("Ley 35/2006 del IRPF (art. 8 y 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("AEAT · modelo 030", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G322.shtml"),
    ("Portugal · visado D8 (MNE)", "https://vistos.mne.gov.pt/"),
    ("Croacia · estancia temporal de nómadas digitales (MUP)", "https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-digital-nomads/286833"),
    ("España · visado de teletrabajo de carácter internacional", "https://exteriores.gob.es/Consulados/nuevayork/en/ServiciosConsulares/Paginas/Consular/Visado-de-teletrabajo.aspx"),
    ("Genki Traveler (precio publicado)", "https://genki.world/products/explorer"),
    ("SafetyWing Nomad Insurance (precio publicado)", "https://safetywing.com/nomad-insurance"),
]

ESCALA = [(0, 10000, 9), (10000, 20000, 20), (20000, 30000, 26), (30000, 40000, 34), (40000, 60000, 39), (60000, None, 44)]

CRONO = [
    (-90, "Decide", "Supuestos, umbral neto y árbol del 5C en la hoja.", "ES", "Tú", "Art. 68"),
    (-80, "Consulado", "Escribe al consulado: lista de documentos generales, traducciones y forma de presentación.", "ES", "Tú", "Art. 68.2"),
    (-75, "Papeles", "Contratos con clientes de fuera, facturas y 12 meses de extractos.", "ES", "Tú / clientes", "Decisión 225679/2024"),
    (-70, "Papeles", "Declaración responsable firmada (no trabajar para empleadores con sede en Grecia).", "ES", "Tú", "Art. 68.2.a"),
    (-65, "Papeles", "Seguro médico que cubra Grecia; traducciones si las piden.", "ES", "Tú", "Consulado"),
    (-50, "Solicitud", "Presenta la solicitud (en persona, correo electrónico o certificado) y paga 75 €.", "ES", "Tú", "Art. 68.2.στ"),
    (-40, "Solicitud", "El consulado debe responder en 10 días: si no, escribe citando el art. 68.2.", "ES", "Consulado", "Art. 68.2"),
    (-30, "España", "Asesoría en España: residencia fiscal, modelo 030 y tu autorización de residencia española.", "ES", "Asesoría ES", "LIRPF art. 9"),
    (-20, "Grecia", "Asesoría en Grecia: 5C, alta de actividad, EFKA (pregunta escrita en el zip).", "GR", "Despacho GR", "AADE"),
    (0, "Llegada", "Entrada en Grecia con el visado nacional.", "GR", "Tú", "Art. 68.1"),
    (3, "AFM", "Número fiscal en la AADE (DOY o myAADE) o con contable con poder.", "GR", "Tú / contable", "AADE"),
    (10, "AMKA", "Número de seguridad social (AMKA).", "GR", "Tú", "amka.gr"),
    (14, "Vivienda", "Contrato de alquiler a tu nombre, registrado.", "GR", "Tú / casero", "AADE"),
    (21, "Banco", "Cuenta en un banco griego (pide la lista de documentos antes).", "GR", "Tú", "Banco"),
    (30, "5C", "Si encajas: solicitud del 5C en myAADE (plazo: confírmalo).", "GR", "Tú / contable", "AADE"),
    (45, "Permiso", "Solicitud del permiso I.8 (2 años) en la Administración Descentralizada.", "GR", "Tú", "Art. 68.4"),
]

OBLIGACIONES = [
    (dt.date(2026, 12, 14), "Correo al consulado: lista de documentos y traducciones", "ES", "Art. 68"),
    (dt.date(2027, 1, 11), "Solicitud del visado de nómada en el consulado (tasa 75 €)", "ES", "Art. 68.2"),
    (dt.date(2027, 1, 21), "Fin del plazo legal de respuesta del consulado (10 días)", "ES", "Art. 68.2"),
    (dt.date(2027, 2, 1), "Asesoría en España: residencia fiscal, 030 y autorización de residencia", "ES", "LIRPF · AEAT"),
    (dt.date(2027, 3, 1), "Llegada a Grecia con visado nacional", "GR", "Art. 68.1"),
    (dt.date(2027, 3, 4), "AFM (número fiscal)", "GR", "AADE"),
    (dt.date(2027, 3, 11), "AMKA", "GR", "amka.gr"),
    (dt.date(2027, 3, 31), "Si encajas: solicitud del 5C (plazo exacto: confírmalo en AADE)", "GR", "AADE"),
    (dt.date(2027, 4, 15), "Solicitud del permiso I.8 (no esperes a que caduque el visado)", "GR", "Art. 68.4"),
    (dt.date(2027, 12, 31), "Cierre de 2027: días en Grecia (> 183 → residente fiscal)", "GR", "AADE"),
    (dt.date(2028, 2, 28), "Caducidad del visado si se emitió por 12 meses desde el 01/03/2027: el I.8 debe estar pedido", "GR", "Art. 68"),
    (dt.date(2028, 6, 30), "Declaración griega de 2027 (plazo habitual: confírmalo cada año)", "GR", "AADE"),
]

# país, ingresos mínimos, duración, fuente, puntuaciones (legal, fiscal, coste, trámite, vida)
COMPARA = [
    ("Grecia (nómada + I.8)", "3.500 €/mes netos (+20 % cónyuge, +15 % hijo)", "Visado 12 meses + permiso 2 años", "Ley 5038/2023", (5, 3, 4, 4, 5)),
    ("Portugal (D8)", "4 × SMN: 3.680 €/mes", "Estancia temporal 1 año o residencia", "vistos.mne.gov.pt", (5, 3, 3, 3, 4)),
    ("Croacia (nómada digital)", "3.622,50 €/mes", "Hasta 18 meses", "mup.gov.hr", (4, 5, 4, 4, 3)),
    ("España (teletrabajo)", "200 % del SMI: 34.188 €/año", "Visado 1 año · residencia 3 años", "exteriores.gob.es", (5, 3, 3, 3, 4)),
]
PESOS = [("Legal", 25), ("Fiscal", 20), ("Coste", 20), ("Trámite", 15), ("Vida", 20)]

TEAL = "0F5F58"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=TEAL)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WARNF = PatternFill("solid", fgColor="FFF4DC")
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
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Grecia · visado de nómada digital, permiso I.8 y régimen 5C", f"45 MIN CHALLENGE · GLOBAL · ActiveXRemote · datos comprobados el {VERIFIED}")
    lines = [
        "CASO DE EJEMPLO INVENTADO: Valeria Ríos (investigación UX freelance, nacionalidad mexicana, Madrid → Atenas desde el 01/03/2027). Clientes ficticios: Cobalto Labs Inc. (EE. UU.) y Norte Studio GmbH (Alemania).",
        "Información general, no asesoramiento. Comprueba cada cifra en su fuente (pestaña Fuentes) y consulta con una asesoría colegiada en España y un despacho en Grecia.",
        "La escala del impuesto griego de 2026 es una ESTIMACIÓN (ley 5246/2025): confírmala en la AADE antes de usar el cálculo del 5C.",
        "",
        "CÓMO SE USA",
        "1. Supuestos: nacionalidad, forma de trabajo, ingresos NETOS al mes, familia, años de residencia griega, llegada y beneficio previsto.",
        "2. Costes: año 1 y años siguientes. Vacío amarillo = presupuesto: la hoja no inventa precios.",
        "3. Cronograma: plan día a día desde D-90 hasta el permiso I.8, fechado desde tu llegada.",
        "4. Días: días en Grecia y en España del año; residencia fiscal (> 183 días en Grecia).",
        "5. 5C: árbol de decisión (encaja / no encaja / zona gris) y cálculo del impuesto con y sin la rebaja del 50 %.",
        "6. Comparativa: matriz ponderada con Portugal, Croacia y España. Obligaciones, Preguntas y Fuentes.",
        "",
        "COLORES: amarillo = lo rellenas tú · gris = fórmula · verde/rojo = semáforo.",
    ]
    for i, line in enumerate(lines, start=4):
        ins.cell(row=i, column=2, value=line).alignment = WRAP
    widths(ins, {"A": 2, "B": 130})

    # ── Supuestos ─────────────────────────────────────────
    sp = wb.create_sheet("Supuestos")
    title(sp, "Supuestos (lo amarillo es tuyo)", "Caso de ejemplo inventado")
    rows = [
        (4, "Tú", None, None, None),
        (5, "Nacionalidad", "Mexicana", INPUT, None),
        (6, "¿Pasaporte de la UE? (Sí/No)", "No", INPUT, None),
        (7, "Residencia actual", "España (autorización temporal)", INPUT, None),
        (8, "Forma de trabajo", "Freelance con clientes de fuera", INPUT, None),
        (9, "Ingresos NETOS al mes (€)", 4100, INPUT, EUR),
        (10, "Cónyuge o pareja que te acompaña (0/1)", 0, INPUT, None),
        (11, "Hijos que te acompañan", 0, INPUT, None),
        (12, "Tu umbral (€ netos/mes)", "=3500*(1+0.2*C10+0.15*C11)", CALC, EUR),
        (13, "Margen sobre el umbral", "=C9/C12-1", CALC, "0%"),
        (14, "¿Llegas?", '=IF(C9>=C12,"Sí","No")', CALC, None),
        (15, "Plan", None, None, None),
        (16, "Años como residente fiscal en Grecia (de los últimos 6)", 0, INPUT, None),
        (17, "País desde el que trasladas la residencia", "España (UE)", INPUT, None),
        (18, "Fecha de llegada", LLEGADA, INPUT, DATE),
        (19, "Beneficio o salario anual previsto en Grecia (€)", 52000, INPUT, EUR),
        (20, "Seguro de salud (€/mes, tu cotización)", None, INPUT, EUR),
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
    sp["D9"] = "NETOS después de impuestos en el país donde trabajas (art. 68.2.ε)."
    sp["D12"] = "3.500 € + 20 % cónyuge + 15 % por hijo (art. 68 · decisión 225679/2024)."
    sp["D6"] = "Con pasaporte UE no necesitas este visado (libre circulación)."
    for r in (6, 9, 12):
        sp.cell(row=r, column=4).font = NOTE
    sp.conditional_formatting.add("C14", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    sp.conditional_formatting.add("C14", CellIsRule(operator="equal", formula=['"No"'], fill=BADF))
    dv = DataValidation(type="list", formula1='"Sí,No"')
    sp.add_data_validation(dv)
    dv.add("C6")
    widths(sp, {"A": 2, "B": 52, "C": 34, "D": 66})

    # ── 5C (antes que Costes, que la cita) ────────────────
    fc = wb.create_sheet("5C")
    title(fc, "Régimen 5C: árbol de decisión y cálculo", "50 % de exención del impuesto sobre la renta durante 7 años (AADE). Escala 2026: estimación a confirmar.")
    header(fc, 4, ["Pregunta del árbol", "Tu respuesta"])
    arbol = [
        ("¿Fuiste residente fiscal en Grecia 5 o más de los últimos 6 años?", '=IF(Supuestos!C16>=5,"Sí","No")', CALC),
        ("¿Vienes de la UE/EEE o de un país con acuerdo de cooperación administrativa?", "Sí", INPUT),
        ("¿Cómo trabajarás? (Empleo fuera / Empleo entidad griega o EOR / Actividad individual en Grecia)", "Actividad individual en Grecia", INPUT),
        ("¿Tienes pasaporte UE?", "=Supuestos!C6", CALC),
    ]
    for i, (q, a, fill) in enumerate(arbol):
        r = 5 + i
        cell(fc, f"B{r}", q, wrap=True)
        cell(fc, f"C{r}", a, fill)
    dv2 = DataValidation(type="list", formula1='"Empleo fuera,Empleo entidad griega o EOR,Actividad individual en Grecia"')
    fc.add_data_validation(dv2)
    dv2.add("C7")
    cell(fc, "B9", "Veredicto", bold=True)
    cell(fc, "C9", '=IF(OR(C5="Sí",C6="No"),"No encaja",IF(C7="Empleo fuera","No encaja (letra de la norma)",IF(C7="Empleo entidad griega o EOR",IF(C8="Sí","Encaja","Encaja en el 5C pero choca con el visado de nómada"),IF(C8="Sí","Encaja (confírmalo)","Zona gris: pide criterio por escrito"))))', CALC)
    fc.conditional_formatting.add("C9", FormulaRule(formula=['LEFT(C9,7)="Encaja "'], fill=WARNF))
    fc.conditional_formatting.add("C9", FormulaRule(formula=['LEFT(C9,2)="No"'], fill=BADF))
    fc.conditional_formatting.add("C9", FormulaRule(formula=['LEFT(C9,4)="Zona"'], fill=WARNF))
    header(fc, 11, ["Escala (estimación 2026)", "Desde (€)", "Hasta (€)", "Tipo %", "Dif. de tipo"])
    prev = 0
    for i, (a, b, rate) in enumerate(ESCALA):
        r = 12 + i
        cell(fc, f"B{r}", f"Tramo {i + 1}")
        cell(fc, f"C{r}", a, INPUT, EUR)
        cell(fc, f"D{r}", b if b is not None else "…", INPUT, EUR if b is not None else None)
        cell(fc, f"E{r}", rate, INPUT)
        cell(fc, f"F{r}", f"=E{r}-{'0' if i == 0 else f'E{r - 1}'}", CALC)
        prev = rate
    cell(fc, "B19", "Base sin 5C (€)", bold=True)
    cell(fc, "C19", "=Supuestos!C19", CALC, EUR)
    cell(fc, "B20", "Base con 5C (50 %) (€)", bold=True)
    cell(fc, "C20", "=C19*0.5", CALC, EUR)
    cell(fc, "B21", "Impuesto sin 5C (€, antes de deducciones)", bold=True)
    cell(fc, "C21", "=SUMPRODUCT((C19>C12:C17)*(C19-C12:C17)*F12:F17)/100", CALC, EUR)
    cell(fc, "B22", "Impuesto con 5C (€)", bold=True)
    cell(fc, "C22", "=SUMPRODUCT((C20>C12:C17)*(C20-C12:C17)*F12:F17)/100", CALC, EUR)
    cell(fc, "B23", "Ahorro al año si encajas (€)", bold=True)
    cell(fc, "C23", "=C21-C22", CALC, EUR)
    cell(fc, "B24", "Ahorro en 7 años con la misma base (€)", bold=True)
    cell(fc, "C24", "=C23*7", CALC, EUR)
    cell(fc, "B25", "Impuesto para planificar (sin 5C salvo que «Encaja»)", bold=True)
    cell(fc, "C25", '=IF(OR(C9="Encaja",C9="Encaja (confírmalo)"),C22,C21)', CALC, EUR)
    fc["B27"] = "Fuente del 5C: AADE (trabajo prestado en Grecia a entidad griega o establecimiento permanente, o actividad empresarial individual en Grecia; 7 años; no residente 5 de los 6 años anteriores)."
    fc["B28"] = "El visado de nómada exige no trabajar para empleadores con sede en Grecia (art. 68.2.a). Cotizaciones a EFKA y deducciones: aparte, confírmalas."
    fc["B27"].font = NOTE
    fc["B28"].font = NOTE
    widths(fc, {"A": 2, "B": 70, "C": 46, "D": 14, "E": 10, "F": 12})

    # ── Costes ────────────────────────────────────────────
    co = wb.create_sheet("Costes", 2)
    title(co, "Costes: año 1 y años siguientes", "€ · vacío amarillo = presupuesto (la hoja no inventa precios)")
    header(co, 4, ["Concepto", "Año 1 (€)", "Años siguientes (€/año)", "Fuente / nota"])
    costes = [
        ("Visado nacional de nómada", 75, 0, "Ley 5038/2023, art. 68.2.στ"),
        ("Permiso I.8 (2 años)", 1000, 0, "Art. 171 (versión de 2023): confírmalo. Renovación: cada 2 años"),
        ("Tarjeta de residencia y fotos", None, None, "Confírmalo al pedir el permiso"),
        ("Traducciones y legalizaciones", None, None, "Solo si el consulado las pide"),
        ("Seguro de salud (12 meses)", "=N(Supuestos!C20)*12", "=N(Supuestos!C20)*12", "Tu cotización (Supuestos C20)"),
        ("Contable griego (AFM, alta, declaración)", None, None, "Presupuesto cerrado por escrito"),
        ("Asesoría en España", None, None, "Presupuesto"),
        ("Impuesto griego para planificar", "='5C'!C25", "='5C'!C25", "Pestaña 5C (sin 5C salvo que encajes)"),
        ("Cotizaciones EFKA (si te das de alta)", None, None, "Confírmalas con tu contable"),
    ]
    for i, (k, y1, y2, src) in enumerate(costes):
        r = 5 + i
        cell(co, f"B{r}", k, wrap=True)
        cell(co, f"C{r}", y1, INPUT if y1 is None else (CALC if isinstance(y1, str) else INPUT), EUR)
        cell(co, f"D{r}", y2, INPUT if y2 is None else (CALC if isinstance(y2, str) else INPUT), EUR)
        cell(co, f"E{r}", src, wrap=True)
    tr = 5 + len(costes)
    cell(co, f"B{tr}", "TOTAL", bold=True)
    cell(co, f"C{tr}", f"=SUM(C5:C{tr - 1})", CALC, EUR, bold=True)
    cell(co, f"D{tr}", f"=SUM(D5:D{tr - 1})", CALC, EUR, bold=True)
    widths(co, {"A": 2, "B": 46, "C": 16, "D": 22, "E": 60})

    # ── Cronograma ────────────────────────────────────────
    cr = wb.create_sheet("Cronograma", 3)
    title(cr, "Cronograma día a día", "Fechas calculadas desde tu llegada (Supuestos C18).")
    header(cr, 4, ["Día", "Fecha", "Fase", "Tarea", "País", "Responsable", "Fuente", "Hecho"])
    for i, (dd, fase, tarea, pais, resp, src) in enumerate(CRONO):
        r = 5 + i
        cell(cr, f"B{r}", f"D{dd:+d}" if dd else "D0")
        cell(cr, f"C{r}", f"=Supuestos!$C$18+({dd})", CALC, DATE)
        cell(cr, f"D{r}", fase)
        cell(cr, f"E{r}", tarea, wrap=True)
        cell(cr, f"F{r}", pais)
        cell(cr, f"G{r}", resp)
        cell(cr, f"H{r}", src)
        cell(cr, f"I{r}", "", INPUT)
    cr.conditional_formatting.add(f"B5:I{4 + len(CRONO)}", FormulaRule(formula=['$I5="x"'], fill=OKF))
    cell(cr, f"B{6 + len(CRONO)}", "Caducidad de tu visado", bold=True)
    cell(cr, f"C{6 + len(CRONO)}", None, INPUT, DATE)
    cell(cr, f"B{7 + len(CRONO)}", "Días que te quedan para pedir el I.8", bold=True)
    cell(cr, f"C{7 + len(CRONO)}", f'=IF(C{6 + len(CRONO)}="","pon la fecha",C{6 + len(CRONO)}-TODAY())', CALC)
    widths(cr, {"A": 2, "B": 30, "C": 13, "D": 11, "E": 74, "F": 6, "G": 16, "H": 22, "I": 8})

    # ── Días ──────────────────────────────────────────────
    di = wb.create_sheet("Días", 4)
    title(di, "Días por país y residencia fiscal", "Grecia: residente con más de 183 días en el año. España: más de 183 días o núcleo de intereses (art. 9 LIRPF).")
    cell(di, "B4", "Año que analizas", bold=True)
    cell(di, "C4", 2027, INPUT)
    header(di, 6, ["País", "Desde", "Hasta", "Días en el año"])
    tramos = [("España", dt.date(2027, 1, 1), dt.date(2027, 2, 28)), ("Grecia", dt.date(2027, 3, 1), dt.date(2027, 12, 31))]
    for i in range(10):
        r = 7 + i
        p, a, b = tramos[i] if i < len(tramos) else (None, None, None)
        cell(di, f"B{r}", p, INPUT)
        cell(di, f"C{r}", a, INPUT, DATE)
        cell(di, f"D{r}", b, INPUT, DATE)
        cell(di, f"E{r}", f'=IF(OR(C{r}="",D{r}=""),0,MAX(0,MIN(D{r},DATE($C$4,12,31))-MAX(C{r},DATE($C$4,1,1))+1))', CALC)
    cell(di, "B18", "Días en Grecia", bold=True)
    cell(di, "E18", '=SUMIF(B7:B16,"Grecia",E7:E16)', CALC)
    cell(di, "B19", "Días en España", bold=True)
    cell(di, "E19", '=SUMIF(B7:B16,"España",E7:E16)', CALC)
    cell(di, "B20", "Grecia: ¿residente fiscal (> 183)?", bold=True)
    cell(di, "E20", '=IF(E18>183,"Sí","No")', CALC)
    cell(di, "B21", "España: ¿más de 183 días? (mira también tu núcleo de intereses)", bold=True)
    cell(di, "E21", '=IF(E19>183,"Sí","No")', CALC)
    di.conditional_formatting.add("E20:E21", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    widths(di, {"A": 2, "B": 60, "C": 14, "D": 14, "E": 16})

    # ── Comparativa ───────────────────────────────────────
    cp = wb.create_sheet("Comparativa")
    title(cp, "Comparativa ponderada", "Puntuaciones 1–5 = juicio del caso. Umbrales comprobados el 04/12/2026 (fuentes en la columna).")
    header(cp, 4, ["Criterio"] + [p for p, _ in PESOS] + ["Suma"])
    cell(cp, "B5", "Peso (suman 100)", bold=True)
    for j, (_, w) in enumerate(PESOS):
        cell(cp, f"{chr(67 + j)}5", w, INPUT)
    cell(cp, "H5", "=SUM(C5:G5)", CALC)
    header(cp, 7, ["País"] + [p for p, _ in PESOS] + ["Total (0–100)", "Ingresos mínimos", "Duración", "Fuente"])
    for i, (pais, ing, dur, src, sc) in enumerate(COMPARA):
        r = 8 + i
        cell(cp, f"B{r}", pais, bold=True)
        for j, s in enumerate(sc):
            cell(cp, f"{chr(67 + j)}{r}", s, INPUT)
        cell(cp, f"H{r}", f"=SUMPRODUCT(C{r}:G{r},$C$5:$G$5)/5", CALC, "0")
        cell(cp, f"I{r}", ing, wrap=True)
        cell(cp, f"J{r}", dur, wrap=True)
        cell(cp, f"K{r}", src)
    cp.conditional_formatting.add("H8:H11", FormulaRule(formula=["H8=MAX($H$8:$H$11)"], fill=OKF))
    widths(cp, {"A": 2, "B": 26, "C": 9, "D": 9, "E": 9, "F": 10, "G": 9, "H": 14, "I": 40, "J": 34, "K": 22})

    # ── Obligaciones ──────────────────────────────────────
    ob = wb.create_sheet("Obligaciones")
    title(ob, "Calendario de obligaciones (caso de ejemplo)", "También en calendario-obligaciones-grecia.ics y .csv")
    header(ob, 4, ["Fecha", "Obligación", "País", "Fuente", "Días que faltan"])
    for i, (f, k, p, s) in enumerate(OBLIGACIONES):
        r = 5 + i
        cell(ob, f"B{r}", f, None, DATE)
        cell(ob, f"C{r}", k, wrap=True)
        cell(ob, f"D{r}", p)
        cell(ob, f"E{r}", s)
        cell(ob, f"F{r}", f"=B{r}-TODAY()", CALC)
    ob.conditional_formatting.add(f"F5:F{4 + len(OBLIGACIONES)}", CellIsRule(operator="between", formula=["0", "30"], fill=INPUT))
    widths(ob, {"A": 2, "B": 13, "C": 84, "D": 7, "E": 20, "F": 15})

    # ── Preguntas ─────────────────────────────────────────
    pq = wb.create_sheet("Preguntas")
    title(pq, "Preguntas para el consulado y tus asesorías", "No sustituyen a un profesional.")
    header(pq, 4, ["Para", "Pregunta", "Respuesta"])
    preguntas = [
        ("Consulado", "¿Qué documentos generales piden además de los del art. 68? ¿Traducción a griego o inglés? ¿Apostilla?"),
        ("Consulado", "¿Aceptan mi solicitud por correo electrónico? ¿A qué dirección y en qué formato?"),
        ("Consulado", "¿Qué cobertura mínima de seguro médico aceptan?"),
        ("Despacho GR", "Con visado de nómada, ¿puedo darme de alta como autónoma en Grecia para facturar a clientes de fuera y pedir el 5C?"),
        ("Despacho GR", "¿Plazo y documentos de la solicitud del 5C? ¿Compromiso de permanencia?"),
        ("Despacho GR", "¿Cuánto cotizaría a EFKA? ¿Hay mínimos de renta presunta para autónomos?"),
        ("Despacho GR", "¿Cuánto tarda el I.8 en Atenas y qué resguardo me da mientras tanto?"),
        ("Asesoría ES", "¿Cuándo dejo de ser residente fiscal en España? ¿Presento el modelo 030?"),
        ("Asesoría ES", "¿Qué dice el convenio España–Grecia si los dos países me consideran residente?"),
        ("Asesoría ES / extranjería", "¿Pierdo o comprometo mi autorización de residencia española si vivo en Grecia?"),
    ]
    for i, (p, q) in enumerate(preguntas):
        r = 5 + i
        cell(pq, f"B{r}", p)
        cell(pq, f"C{r}", q, wrap=True)
        cell(pq, f"D{r}", "", INPUT, wrap=True)
    widths(pq, {"A": 2, "B": 24, "C": 90, "D": 50})

    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales", f"Comprobadas el {VERIFIED}. Si una cifra cambia, manda la fuente.")
    header(fu, 4, ["Fuente", "Enlace"])
    for i, (k, u) in enumerate(FUENTES):
        r = 5 + i
        cell(fu, f"B{r}", k, wrap=True)
        c = cell(fu, f"C{r}", u)
        c.hyperlink = u
        c.font = LINK
    widths(fu, {"A": 2, "B": 80, "C": 100})

    wb.move_sheet("5C", offset=wb.sheetnames.index("Días") - wb.sheetnames.index("5C") + 1)
    for ws in wb.worksheets:
        ws.sheet_view.showGridLines = False
        if ws.title != "Instrucciones":
            ws.freeze_panes = "B4"
    path = OUT / "costes-plazos-grecia.xlsx"
    wb.save(path)
    return path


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
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(10.5)
    doc.add_heading("Guía senior · Grecia: visado de nómada digital, permiso I.8 y régimen 5C", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · GLOBAL · ActiveXRemote · comprobado el {VERIFIED}")
    note(doc, "Información general, no asesoramiento. Caso de ejemplo INVENTADO (Valeria Ríos y sus clientes son ficticios). Confirma cada dato en la fuente oficial y consulta con una asesoría colegiada en España y un despacho fiscal o de extranjería en Grecia.")

    doc.add_heading("1. Quién lo necesita", 1)
    bullets(doc, [
        "Pasaporte de la UE: no necesitas este visado. Libre circulación y, a partir de 3 meses, registro como ciudadano/a de la UE. El 5C te queda abierto por empleo en entidad griega (también vía EOR) o actividad individual en Grecia.",
        "Sin pasaporte de la UE: visado nacional de nómada digital (ley 5038/2023, art. 68), para quien trabaja en remoto por cuenta ajena, como freelance o con su propia empresa, para empleadores o clientes de FUERA de Grecia.",
    ])

    doc.add_heading("2. Requisitos (art. 68 y decisión 225679/2024)", 1)
    table(doc, ["Requisito", "Detalle"], [
        ("Ingresos", "3.500 €/mes; si vienen de trabajo o servicios, NETOS después de impuestos en el país donde trabajas. Se pueden valorar en base mensual o anual."),
        ("Familia", "+20 % por cónyuge o pareja y +15 % por cada hijo (3.500 → 4.200 → 4.725 €)."),
        ("Declaración responsable", "Intención de residir y trabajar en remoto y compromiso de no trabajar de ningún modo para empleadores con sede en Grecia."),
        ("Trabajo", "Contrato con empleador de fuera (indefinido o que cubra el visado), contratos con varios clientes de fuera, o datos de tu empresa de fuera."),
        ("Tasa", "75 €."),
        ("Plazo", "El consulado debe responder en 10 días y tramitar en una sola visita. Presentación en persona, por correo electrónico o certificado."),
        ("Duración", "Visado de hasta 12 meses. Después, permiso I.8 de 2 años pedido antes de que caduque el visado (tasa: 1.000 € según art. 171 en su versión de 2023, confírmala)."),
        ("Familia en Grecia", "Visado individual que caduca con el del titular; no pueden trabajar ni ejercer actividad económica en Grecia."),
    ], [3.5, 13])

    doc.add_heading("3. Pasos con plazos", 1)
    table(doc, ["Cuándo", "Paso"], [(f"D{d:+d}" if d else "D0", t) for d, _, t, *_ in CRONO], [2.5, 14])

    doc.add_heading("4. Checklist de documentos, apostillas y traducciones", 1)
    bullets(doc, [
        "Formulario de visado nacional, pasaporte en vigor, fotos.",
        "Declaración responsable firmada (modelo en el zip; el consulado puede pedir su formato o firma legalizada).",
        "Contratos con clientes o empleador de fuera; datos de la empresa (nombre, sede, actividad).",
        "Prueba de ingresos: contratos, facturas, 12 meses de extractos, declaración de la renta del último año.",
        "Seguro médico que cubra Grecia.",
        "Documentos generales del visado nacional: pide la lista al consulado por escrito (antecedentes penales, certificado médico u otros si los piden).",
        "Traducciones y apostillas: pregúntalo antes. No pagues traducciones juradas que nadie te ha pedido.",
    ])

    doc.add_heading("5. Llegada: AFM, AMKA, vivienda y banco", 1)
    bullets(doc, [
        "AFM (número fiscal): en la AADE (oficina DOY o myAADE) o con un contable con poder. Es la llave de todo lo demás.",
        "AMKA (seguridad social): para sanidad y trámites (amka.gr).",
        "Alquiler con contrato a tu nombre y cuenta en banco griego.",
        "Permiso I.8: pídelo en la Administración Descentralizada en cuanto tengas AFM y alquiler; nunca después de que caduque el visado.",
    ])

    doc.add_heading("6. Residencia fiscal y convenio", 1)
    bullets(doc, [
        "Grecia: residente fiscal con más de 183 días en el año.",
        "España: más de 183 días o núcleo de intereses económicos aquí; presunción por familia (art. 9 LIRPF). Al irte: modelo 030.",
        "Doble residencia: convenio España–Grecia (texto en la lista de convenios de Hacienda).",
        "Si vives en España con autorización de residencia temporal, pasar meses fuera puede afectar a su renovación: confírmalo con extranjería antes de irte.",
    ])

    doc.add_heading("7. El régimen 5C con lupa", 1)
    table(doc, ["Condición", "Qué significa en la práctica"], [
        ("50 % de exención, 7 años", "Sobre rentas del trabajo prestado en Grecia o de actividad empresarial individual en Grecia (AADE)."),
        ("No residente 5 de los 6 años anteriores", "Si ya viviste en Grecia, cuenta los años."),
        ("Traslado desde UE/EEE o país con acuerdo de cooperación", "Desde España, sí."),
        ("Empleo en entidad griega o establecimiento permanente", "Empleo remoto para empresa de fuera sin presencia en Grecia: NO encaja por la letra."),
        ("Empleo vía EOR con entidad griega", "Encaja, pero el visado de nómada prohíbe empleadores con sede en Grecia: solo con pasaporte UE u otro permiso."),
        ("Actividad individual en Grecia", "Para freelance con visado de nómada: zona gris. Pide criterio por escrito (modelo en el zip)."),
        ("Plazo de solicitud y compromiso de permanencia", "Confírmalos en la AADE el año que llegues: la ley 5222/2025 modificó el artículo."),
    ], [5.5, 11])
    doc.add_paragraph(f"Cálculo del caso (escala 2026 estimada: 9 / 20 / 26 / 34 / 39 / 44 %): 52.000 € → 13.580 € sin 5C y 4.460 € con 5C. Ahorro: 9.120 €/año. Sin cotizaciones ni deducciones.")

    doc.add_heading("8. Alternativas fiscales: 5A y 5B", 1)
    bullets(doc, [
        "Art. 5A: impuesto fijo de 100.000 € al año por toda la renta de fuente extranjera, 15 años, +20.000 € por familiar, con inversión exigida (confírmala). Para patrimonios grandes.",
        "Art. 5B: 7 % sobre la renta extranjera para pensionistas, 15 años.",
    ])

    doc.add_heading("9. Pros, contras y cuándo NO te conviene", 1)
    table(doc, ["Pros", "Contras"], [
        ("Umbral claro y plazo legal de 10 días", "Umbral NETO: exige más bruto del que parece"),
        ("Permiso de 2 años después del visado", "Tasa del permiso alta (1.000 € según la ley)"),
        ("Familia incluida con umbral proporcional", "Familia sin derecho a trabajar en Grecia"),
        ("5C muy potente si encajas", "Para la mayoría de nómadas, el 5C no encaja o es zona gris"),
    ], [8.2, 8.2])
    bullets(doc, [
        "No te conviene si tienes o vas a tener clientes en Grecia: el visado lo prohíbe.",
        "No te conviene si tu plan depende del 5C y eres empleada de una empresa de fuera sin presencia en Grecia.",
        "Piénsatelo si tu autorización de residencia española es tu plan B y puede caer al irte.",
    ])

    doc.add_heading("10. Preguntas para el consulado y tus asesorías", 1)
    bullets(doc, [
        "Consulado: documentos generales, traducciones, apostillas, presentación por correo, seguro aceptado.",
        "Despacho en Grecia: 5C con tu forma de trabajo, alta de actividad con visado de nómada, EFKA, plazos del I.8.",
        "Asesoría en España: fin de la residencia fiscal, modelo 030, convenio, tu autorización de residencia.",
    ])

    doc.add_heading("Fuentes", 1)
    for k, u in FUENTES:
        doc.add_paragraph(f"{k}: {u}", style="List Bullet")
    path = OUT / "guia-senior-grecia-nomada.docx"
    doc.save(path)
    return path


AVISO = "> MODELO GENÉRICO, no es un documento oficial. Caso de ejemplo inventado. Revísalo con un profesional antes de usarlo."

MODELOS = {
    "01-checklist-documentos.md": f"""# Checklist de documentación · visado de nómada digital de Grecia

{AVISO}

Comprobado el {VERIFIED} en la ley 5038/2023 (art. 68). Pide al consulado su lista de documentos generales por escrito.

| ✓ | Documento | Copia / traducción / apostilla |
|---|---|---|
| [ ] | Formulario de visado nacional (tipo D) | Original firmado |
| [ ] | Pasaporte en vigor + copias | Copia simple |
| [ ] | Fotos | Según el consulado |
| [ ] | Declaración responsable (modelo 02) | Firmada; pregunta si exigen firma legalizada |
| [ ] | Contratos con clientes o empleador de fuera | Pregunta si piden traducción |
| [ ] | Datos de la empresa (nombre, sede, actividad) | Copia |
| [ ] | 12 meses de extractos con los cobros marcados | Copia |
| [ ] | Facturas emitidas / nóminas | Copia |
| [ ] | Declaración de la renta del último año (neto) | Copia |
| [ ] | Seguro médico que cubra Grecia | Póliza en PDF |
| [ ] | Documentos generales que pida el consulado | Según su lista |
| [ ] | Justificante de la tasa de 75 € | — |
""",
    "02-declaracion-responsable.md": f"""# Declaración responsable (art. 68.2.a ley 5038/2023)

{AVISO}

Yo, [nombre y apellidos], nacionalidad [ ], pasaporte [ ], declaro que:
1. Tengo intención de residir en Grecia con visado nacional de nómada digital para trabajar en remoto mediante tecnologías de la información.
2. No prestaré trabajo, servicios ni obras de ningún modo a empleadores con sede en Grecia.
3. Mis clientes / mi empleador están establecidos fuera de Grecia: [ ].
4. Mis ingresos netos son de [ ] € al mes.

[Lugar, fecha, firma]
""",
    "03-carta-cliente.md": f"""# Carta de cliente (prueba de relación e ingresos)

{AVISO}

[Membrete del cliente]

To the Consulate of Greece in [city]

We confirm that [full name], passport [number], has provided [UX research] services to [client], established in [city, country], since [month/year], remotely and on an ongoing basis. Average monthly fees: [amount] EUR. The engagement is [indefinite / until date]. [Client] has no establishment in Greece.

[Signature, name, title, email, date]
""",
    "04-correo-consulado.md": f"""# Correo al consulado (consulta previa)

{AVISO}

Asunto: Visado nacional de nómada digital (art. 68 ley 5038/2023) · consulta previa · [nombre]

Buenos días:

Voy a solicitar el visado nacional de nómada digital. ¿Podrían confirmarme?
1. La lista de documentos generales que exigen además de los del art. 68.
2. Si los documentos deben ir traducidos (a griego o inglés) o apostillados.
3. Si aceptan la presentación por correo electrónico y a qué dirección.
4. La cobertura mínima de seguro médico que aceptan.

Gracias,
[nombre, teléfono]
""",
    "05-poder-contable.md": f"""# Poder para contable en Grecia (AFM y alta)

{AVISO}

Yo, [nombre], pasaporte [ ], autorizo a [nombre del contable], [número de colegiado/AFM], para que en mi nombre solicite mi número de identificación fiscal (AFM) ante la AADE, presente las solicitudes de registro que procedan y reciba las notificaciones relacionadas.

Ámbito: [AFM / alta de actividad / solicitud del régimen 5C].
Vigencia: hasta [fecha].

[Lugar, fecha, firma]

Nota: en Grecia el poder suele requerir firma autenticada (por ejemplo, ante notario o consulado) y traducción. Confírmalo con tu contable antes de firmar.
""",
    "06-pregunta-escrita-5c.md": f"""# Pregunta escrita sobre el régimen 5C

{AVISO}

Para: [AADE / despacho fiscal]
Asunto: Aplicación del art. 5C del Código del impuesto sobre la renta a titular de visado de nómada digital

Hechos:
- Nacionalidad [ ], titular de visado nacional de nómada digital (art. 68 ley 5038/2023) desde [fecha].
- No he sido residente fiscal en Grecia en los últimos [6] años. Traslado mi residencia desde [España].
- Trabajo como [freelance] para clientes establecidos fuera de Grecia. Prevé [darme de alta / no darme de alta] como actividad individual en Grecia.

Preguntas:
1. ¿Puedo acogerme al art. 5C por actividad empresarial individual en Grecia en estas condiciones?
2. ¿Es compatible con el compromiso del art. 68.2.a (no trabajar para empleadores con sede en Grecia)?
3. ¿Qué plazo y documentos aplican a la solicitud?

[Nombre, AFM, fecha]
""",
}


def build_zip():
    path = OUT / "documentos-modelo-grecia.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in MODELOS.items():
            z.writestr(f"documentos-modelo-grecia/{name}", text)
        doc = Document()
        doc.add_paragraph("MODELO GENÉRICO · no es un documento oficial · revísalo con un profesional").runs[0].italic = True
        for line in MODELOS["02-declaracion-responsable.md"].splitlines()[4:]:
            doc.add_paragraph(line)
        buf = io.BytesIO()
        doc.save(buf)
        z.writestr("documentos-modelo-grecia/02-declaracion-responsable.docx", buf.getvalue())
    return path


def build_calendar():
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE grecia-nomada//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Obligaciones Grecia nómada (caso de ejemplo)"]
    for i, (f, k, p, s) in enumerate(OBLIGACIONES):
        d = f.strftime("%Y%m%d")
        d2 = (f + dt.timedelta(days=1)).strftime("%Y%m%d")
        ics += [
            "BEGIN:VEVENT",
            f"UID:gr-{i}-{d}@activexremote",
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
    p1 = OUT / "calendario-obligaciones-grecia.ics"
    p1.write_text("\r\n".join(ics) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-obligaciones-grecia.csv"
    with p2.open("w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["Fecha", "Obligación", "País", "Fuente", "Aviso"])
        for f, k, p, s in OBLIGACIONES:
            w.writerow([f.strftime("%d/%m/%Y"), k, p, s, "7 días antes"])
    return p1, p2


PROMPTS = f"""# Prompts para revisar documentos y preparar asesorías · Grecia nómada + 5C

Caso de ejemplo inventado. Comprobado el {VERIFIED}. Te preparan; no sustituyen al consulado ni a una asesoría.

## 1. Preguntas para tus dos asesorías
Actúa como mi preparador para dos consultas: una con una asesoría fiscal colegiada en España y otra con un despacho fiscal o de extranjería en Grecia. No me des asesoramiento: prepara preguntas y documentos.
MI SITUACIÓN: nacionalidad [mexicana]; residencia actual [Madrid, autorización temporal]; trabajo [freelance] para clientes de fuera de Grecia; ingresos netos [4.100 €/mes]; beneficio anual previsto [52.000 €]; visado de nómada digital (art. 68 ley 5038/2023); Atenas desde [01/03/2027]; no residente fiscal en Grecia en los últimos [6] años.
PIDO: 10 preguntas para Grecia (5C con mi forma de trabajo, alta de actividad y visado, plazo y documentos del 5C, EFKA, AFM, AMKA, I.8) y 10 para España (art. 9 LIRPF, 030, convenio España–Grecia, mi autorización de residencia). Sin inventar cifras ni plazos.

## 2. Revisión de la carpeta del visado
Compara esta lista de documentos con el art. 68 de la ley 5038/2023 (te lo pego) y con la lista del consulado (te la pego). Dime qué falta, qué es débil (sobre todo la prueba de ingresos NETOS) y qué preguntaría al consulado. No supongas requisitos: márcalos como «preguntar».

## 3. Pregunta escrita sobre el 5C
Redacta en inglés una consulta formal y breve a la AADE o a un despacho sobre si puedo aplicar el art. 5C con [mi forma de trabajo] siendo titular de visado de nómada digital, citando el compromiso del art. 68.2.a. Hechos numerados y tres preguntas concretas.

## 4. Prueba de ingresos netos
Con estos cobros de 12 meses [pega importes, moneda y país] y estos impuestos pagados [pega], calcula mi ingreso neto mensual medio y dime si llego a [3.500 €] con [cónyuge/hijos]. Señala los meses por debajo y cómo documentarlos.

## 5. Correo al consulado
Escribe un correo breve, en español y en inglés, al consulado de Grecia preguntando: documentos generales, traducciones y apostillas, presentación por correo electrónico y seguro aceptado. Una pregunta por línea.
"""


def build_md():
    p = OUT / "prompts-asesores-grecia.md"
    p.write_text(PROMPTS, encoding="utf-8")
    return p


if __name__ == "__main__":
    for p in [build_xlsx(), build_docx(), build_zip(), *build_calendar(), build_md()]:
        print("✓", p.relative_to(ROOT))
