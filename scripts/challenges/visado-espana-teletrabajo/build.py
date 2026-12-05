#!/usr/bin/env python3
"""
Genera los descargables del challenge «España: visado de teletrabajo
internacional y régimen Beckham al 24 %» (línea GLOBAL) en
private/challenges/visado-espana-teletrabajo/.

    python3 scripts/challenges/visado-espana-teletrabajo/build.py

Caso de EJEMPLO, inventado: Valeria Ortiz (México), diseño de producto,
empleada de la empresa ficticia «Northbeam Labs Inc.» (Austin, EE. UU.,
constituida en 2019); su pareja, Andrés. Mismas cifras que el vídeo
(src/lib/challenges/videos/visado-espana-teletrabajo.ts).

Fuentes oficiales comprobadas el 4 y 5 de diciembre de 2026: Ley 14/2013
consolidada (BOE), guía y preguntas frecuentes de la UGE-CE, Consulado de
España en Nueva York, RD 1013/2026 (SMI 2027), RD 126/2026 (SMI 2026), art. 93
LIRPF y AEAT (modelo 149). Información general, no asesoramiento.

Archivos:
  1. costes-plazos-teletrabajo-espana.xlsx      9 pestañas con fórmulas.
  2. guia-senior-visado-teletrabajo-espana.docx Guía senior con fuentes.
  3. documentos-modelo-teletrabajo-espana.zip   Modelos .docx + LEEME.md.
  4. checklist-documentacion-apostillas.csv     Documentos, apostilla, traducción.
  5. calendario-obligaciones-espana.ics         Hitos con avisos.
  6. calendario-obligaciones-espana.csv         Lo mismo en tabla.
  7. prompts-revision-expediente.md             4 prompts.
"""

from __future__ import annotations

import csv
import datetime as dt
import io
import zipfile
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "visado-espana-teletrabajo"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
AVISO = "Caso de EJEMPLO inventado (Valeria Ortiz, Northbeam Labs Inc.). Información general comprobada el 04/12/2026 en fuentes oficiales. No es asesoramiento: confírmalo con la UGE-CE o el consulado y con profesionales colegiados."
MODELO = "MODELO GENÉRICO Y EDITABLE. No es un documento oficial. Revísalo con un profesional de extranjería antes de usarlo."

SOLICITUD = dt.date(2027, 2, 1)
ALTA = dt.date(2027, 3, 1)
LLEGADA = dt.date(2027, 1, 11)

FUENTES = [
    ("Ley 14/2013 consolidada (arts. 62, 74 bis–quinquies, 75, 76)", "https://www.boe.es/buscar/act.php?id=BOE-A-2013-10074"),
    ("UGE-CE · solicitudes", "https://www.inclusion.gob.es/web/unidadgrandesempresas/solicitudes"),
    ("UGE-CE · documentación para titulares (teletrabajo)", "https://www.inclusion.gob.es/documents/d/unidadgrandesempresas/informacion-documentacion-titulares"),
    ("UGE-CE · preguntas frecuentes de teletrabajadores", "https://bibliovirtual.inclusion.gob.es/documents/d/unidadgrandesempresas/nomadas-digitales-faqs-espanol"),
    ("Consulado de España en Nueva York · visado de teletrabajo", "https://exteriores.gob.es/Consulados/nuevayork/en/ServiciosConsulares/Paginas/Consular/Visado-de-teletrabajo.aspx"),
    ("SMI 2027 · RD 1013/2026 (BOE 19-11-2026)", "https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf"),
    ("SMI 2026 · RD 126/2026", "https://www.boe.es/buscar/act.php?id=BOE-A-2026-3815"),
    ("Ley del IRPF (arts. 9 y 93)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("AEAT · modelo 149", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G606.shtml"),
    ("Registro de entidades aseguradoras (DGSFP)", "https://dgsfp.mineco.gob.es/es/Paginas/Iniciocarrousel.aspx"),
    ("Traductores-intérpretes jurados (Exteriores)", "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Traductores-Interpretes-Jurados.aspx"),
    ("Legalización y apostilla (Exteriores)", "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Legalizacion-y-apostilla.aspx"),
    ("Autoridades de apostilla por país (HCCH)", "https://www.hcch.net/es/instruments/conventions/authorities1/?cid=41"),
]

# nº, documento, requisito, quién lo emite, apostilla, traducción, caducidad/nota, estado
DOCS = [
    ("01", "Formulario MIT firmado", "Solicitud", "Tú", "No", "No", "Usa la versión vigente de la web de la UGE-CE", "Tengo"),
    ("02", "Pasaporte completo (todas las páginas)", "Art. 62.3 a)", "Tú", "No", "No", "En vigor", "Tengo"),
    ("03", "Justificante de la tasa 790-038", "Art. 62.3 g)", "Tú / banco", "No", "No", "El importe sale al rellenar el modelo", "Pendiente"),
    ("04", "Contrato de trabajo (≥ 3 meses)", "Art. 74 ter c)", "Empresa", "No (privado)", "Jurada si no está en castellano", "", "Tengo"),
    ("05", "3 nóminas + certificado bancario sellado con los cobros marcados", "Art. 62.3 f)", "Empresa / banco", "No", "Jurada recomendada", "Los 3 meses anteriores a la solicitud", "Pedido"),
    ("06", "Título universitario (o prueba de 3 años de experiencia)", "Art. 74 bis.2", "Universidad", "Sí", "Jurada", "", "Tengo"),
    ("07", "Currículum", "Art. 74 bis.2", "Tú", "No", "Simple", "", "Tengo"),
    ("08", "Carta de la empresa (puesto, funciones, sueldo en €, telemático, autorización)", "Art. 74 ter b) c)", "Empresa", "No", "Jurada si no está en castellano", "Fecha reciente", "Pedido"),
    ("09", "Certificado del registro mercantil de la empresa (≥ 1 año)", "Art. 74 ter a)", "Registro del país (Texas: Secretary of State)", "Sí", "Jurada", "Reciente", "Falta"),
    ("10", "Registro de la empresa en la TGSS + compromiso de alta (o certificado de legislación aplicable)", "Art. 62.5 · guía UGE-CE", "Empresa / TGSS", "Según documento", "Según documento", "No valen solicitudes en trámite", "Pedido"),
    ("11", "Antecedentes penales de los países de residencia de los 2 últimos años", "Art. 62.3 c)", "México (FGR)", "Sí", "Jurada", "Pídelo el último: caduca", "Falta"),
    ("12", "Declaración responsable de no tener antecedentes en 5 años", "Art. 62.3 c)", "Tú", "No", "No", "", "Tengo"),
    ("13", "Seguro sin copagos ni carencias (si no hay alta en la SS)", "Art. 62.3 e)", "Aseguradora DGSFP", "No", "No", "Desde la fecha de inicio", "No aplica"),
    ("14", "Escrito explicativo con índice", "Recomendación UGE-CE", "Tú", "No", "No", "", "Falta"),
    ("15", "Familiar: certificado de matrimonio o pareja registrada", "Ley 14/2013 · familiares", "Registro civil", "Sí", "Jurada", "", "Pedido"),
    ("16", "Prueba de presencia en España al presentar (tarjeta de embarque, sello)", "Puede pedirla la UGE-CE", "Tú", "No", "No", "Guárdala", "Tengo"),
]

# fecha (date o None), título, detalle, días de aviso
def hitos():
    return [
        (SOLICITUD - dt.timedelta(days=60), "Pedir antecedentes, títulos y registro mercantil", "Empieza por lo que tarda. Antecedentes, el último dentro de su plazo.", 3),
        (SOLICITUD - dt.timedelta(days=45), "Carta de la empresa y registro en la TGSS", "Envía la carta modelo a RR. HH. y pide el registro como empresa sin establecimiento.", 3),
        (SOLICITUD - dt.timedelta(days=30), "Seguro (si no habrá alta en la SS) y traducciones juradas", "Comprueba la aseguradora en la DGSFP.", 3),
        (LLEGADA, "Llegada a España (estancia regular)", "Guarda tarjeta de embarque y sello de entrada.", 1),
        (SOLICITUD, "Presentar la solicitud en la UGE-CE", "Tasa 790-038 pagada, PDF numerados y escrito explicativo.", 2),
        (dt.date(2027, 3, 1), "Fin del plazo de resolución de la UGE-CE (20 días hábiles aprox.)", "Si no hay resolución, silencio positivo (art. 76.1). Calcula tu fecha exacta con tu calendario de festivos.", 2),
        (ALTA, "Alta en la Seguridad Social antes de empezar a trabajar", "Régimen General (empresa) o RETA (profesional).", 2),
        (ALTA + dt.timedelta(days=7), "Pedir cita para la TIE", "La autorización dura más de 6 meses.", 2),
        (ALTA + dt.timedelta(days=14), "Presentar el modelo 149 (régimen Beckham)", "Objetivo: el mes del alta. Adjunta carta, resolución y alta.", 3),
        (dt.date(2027, 9, 1), "LÍMITE modelo 149 (6 meses desde el alta)", "Fuera de plazo no hay régimen para este desplazamiento.", 30),
        (dt.date(2028, 4, 1), "Campaña de renta 2027: declaración del régimen especial (modelo 151) o IRPF", "Confirma fechas de campaña en la AEAT.", 15),
        (dt.date(2029, 12, 1), "Revisar renovación de la autorización (3 años desde la concesión)", "Renovación por 2 años, en línea, antes de que caduque.", 30),
    ]


# ── Estilos ───────────────────────────────────────────────
INK = "161326"
HEAD = PatternFill("solid", fgColor="7C2D12")
SUB = PatternFill("solid", fgColor="FFEDD5")
INPUT = PatternFill("solid", fgColor="FFF4DC")
CALC = PatternFill("solid", fgColor="F3F2F8")
THIN = Side(style="thin", color="E3E1EE")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True, color=INK)
EUR = '#,##0.00 "€"'
DATE = "DD/MM/YYYY"


def title(ws, text, sub=AVISO, width=6):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=14, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, size=9, color="6C6880")
    ws["A2"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=width)
    ws.row_dimensions[2].height = 30


def header(ws, row, labels):
    for i, h in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=h)
        c.font = WHITE_B
        c.fill = HEAD
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX


def cell(ws, ref, value, fill=None, fmt=None, bold=False):
    c = ws[ref]
    c.value = value
    if fill is not None:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = BOLD
    c.border = BOX
    return c


def widths(ws, ws_widths):
    for col, w in ws_widths.items():
        ws.column_dimensions[col].width = w


# ── 1. Hoja de cálculo ────────────────────────────────────
def build_xlsx():
    wb = Workbook()

    # Instrucciones
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Costes, plazos y régimen Beckham · teletrabajo internacional en España")
    rows = [
        "1. Supuestos: rellena lo amarillo. Las fechas de solicitud y de alta mueven el cronograma y el plazo del modelo 149.",
        "2. Umbral: elige el año del SMI (2026 o 2027) según cuándo presentas. Suma 75 % del SMI por el primer familiar y 25 % por cada uno más.",
        "3. Documentos: marca el estado de cada papel (Tengo / Pedido / Falta / No aplica).",
        "4. Costes: lo que no tiene precio oficial publicado está en amarillo para tu presupuesto. No inventamos cifras.",
        "5. Cronograma: fechas calculadas desde tus supuestos (días naturales y hábiles).",
        "6. Beckham: condiciones, plazo del modelo 149 y cuota orientativa al 24 %. Compárala con el régimen general con tu asesoría.",
        "7. Alternativas: matriz ponderada con tus pesos (suman 100). Las puntuaciones del caso son juicios, no un ranking.",
        "Amarillo = dato tuyo · gris = calculado. Fórmulas en inglés internamente: Excel y Google Sheets las traducen.",
    ]
    for i, r in enumerate(rows, start=4):
        ws.cell(row=i, column=1, value=r).alignment = Alignment(wrap_text=True)
        ws.row_dimensions[i].height = 30
    widths(ws, {"A": 120})

    # Supuestos
    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos (caso de ejemplo)", width=3)
    data = [
        (4, "Nacionalidad (tercer Estado)", "México", INPUT, None),
        (5, "Vía (Consulado / UGE-CE)", "UGE-CE", INPUT, None),
        (6, "Relación (Empleo / Profesional)", "Empleo", INPUT, None),
        (7, "Inicio de la relación con la empresa", dt.date(2024, 3, 1), INPUT, DATE),
        (8, "Constitución de la empresa", dt.date(2019, 6, 15), INPUT, DATE),
        (9, "País de la empresa", "EE. UU. (Texas)", INPUT, None),
        (10, "Ingresos brutos al mes (€)", 5000, INPUT, EUR),
        (11, "Familiares que vienen (nº)", 1, INPUT, "0"),
        (12, "% de tu actividad para empresas españolas (sólo profesionales)", 0, INPUT, "0%"),
        (13, "Fecha prevista de solicitud", SOLICITUD, INPUT, DATE),
        (14, "Fecha prevista de alta en la Seguridad Social", ALTA, INPUT, DATE),
        (15, "Meses de relación a la solicitud", "=DATEDIF(C7,C13,\"m\")", CALC, "0"),
        (16, "¿≥ 3 meses de relación? (art. 74 ter)", "=IF(C15>=3,\"✓ Sí\",\"✕ No\")", CALC, None),
        (17, "Años de actividad de la empresa", "=ROUND(DATEDIF(C8,C13,\"m\")/12,1)", CALC, "0.0"),
        (18, "¿≥ 1 año de empresa? (art. 74 ter a)", "=IF(C17>=1,\"✓ Sí\",\"✕ No\")", CALC, None),
        (19, "Límite del 20 % (profesionales)", "=IF(C6=\"Empleo\",IF(C12>0,\"✕ Con empleo, sólo empresas de fuera\",\"✓ No aplica\"),IF(C12<=0.2,\"✓ Dentro\",\"✕ Supera el 20 %\"))", CALC, None),
        (20, "Resolución máx. UGE-CE (20 días hábiles, sin festivos)", "=WORKDAY(C13,20)", CALC, DATE),
        (21, "Límite modelo 149 (alta + 6 meses)", "=EDATE(C14,6)", CALC, DATE),
    ]
    for r, k, v, fill, fmt in data:
        cell(s, f"B{r}", k)
        cell(s, f"C{r}", v, fill, fmt, bold=fill is CALC)
    dv = DataValidation(type="list", formula1='"Consulado,UGE-CE"', allow_blank=False)
    s.add_data_validation(dv)
    dv.add("C5")
    dv2 = DataValidation(type="list", formula1='"Empleo,Profesional"', allow_blank=False)
    s.add_data_validation(dv2)
    dv2.add("C6")
    for ref in ("C16", "C18", "C19"):
        s.conditional_formatting.add(ref, FormulaRule(formula=[f'LEFT({ref},1)="✕"'], font=Font(bold=True, color="B3261E")))
        s.conditional_formatting.add(ref, FormulaRule(formula=[f'LEFT({ref},1)="✓"'], font=Font(bold=True, color="0B7A6B")))
    widths(s, {"A": 3, "B": 58, "C": 30})

    # Umbral
    u = wb.create_sheet("Umbral")
    title(u, "Umbral de ingresos · art. 62.3 f) Ley 14/2013 y guía UGE-CE", width=4)
    cell(u, "B4", "Año del SMI aplicable (2026 / 2027)")
    cell(u, "C4", 2027, INPUT, "0")
    cell(u, "B5", "SMI mensual (14 pagas)")
    cell(u, "C5", "=VLOOKUP(C4,$B$20:$C$21,2,FALSE)", CALC, EUR)
    cell(u, "B6", "SMI anual (× 14)")
    cell(u, "C6", "=C5*14", CALC, EUR)
    cell(u, "B7", "Titular · 200 % al año")
    cell(u, "C7", "=C6*2", CALC, EUR)
    cell(u, "B8", "Titular · 200 % al mes (÷ 12)")
    cell(u, "C8", "=C7/12", CALC, EUR)
    cell(u, "B9", "Familiares (de Supuestos)")
    cell(u, "C9", "=Supuestos!C11", CALC, "0")
    cell(u, "B10", "Primer familiar · 75 % del SMI al mes")
    cell(u, "C10", "=IF(C9>=1,C6*0.75/12,0)", CALC, EUR)
    cell(u, "B11", "Familiares adicionales · 25 % del SMI al mes cada uno")
    cell(u, "C11", "=MAX(C9-1,0)*C6*0.25/12", CALC, EUR)
    cell(u, "B12", "NECESITAS AL MES (bruto)", bold=True)
    cell(u, "C12", "=C8+C10+C11", CALC, EUR, bold=True)
    cell(u, "B13", "Ingresos brutos al mes (de Supuestos)")
    cell(u, "C13", "=Supuestos!C10", CALC, EUR)
    cell(u, "B14", "Margen al mes")
    cell(u, "C14", "=C13-C12", CALC, EUR)
    cell(u, "B15", "Resultado")
    cell(u, "C15", "=IF(C14>=0,\"✓ Cumple\",\"✕ No llegas: acredita ahorros\")", CALC, None, bold=True)
    cell(u, "B16", "Ahorro que cubre la diferencia 36 meses (si no llegas)")
    cell(u, "C16", "=MAX(0,-C14)*36", CALC, EUR)
    cell(u, "B19", "Tabla SMI (fuente)", bold=True)
    cell(u, "B20", 2026)
    cell(u, "C20", 1221, None, EUR)
    cell(u, "D20", "RD 126/2026")
    cell(u, "B21", 2027)
    cell(u, "C21", 1286, None, EUR)
    cell(u, "D21", "RD 1013/2026 (BOE 19-11-2026)")
    u["B23"] = "Cantidades brutas (guía UGE-CE). Prueba: nóminas o facturas de los 3 meses anteriores + certificado bancario sellado del mismo periodo con los cobros marcados."
    u["B23"].alignment = Alignment(wrap_text=True)
    u.merge_cells("B23:D23")
    u.row_dimensions[23].height = 42
    widths(u, {"A": 3, "B": 54, "C": 22, "D": 30})

    # Documentos
    d = wb.create_sheet("Documentos")
    title(d, "Documentos · checklist", width=8)
    header(d, 4, ["Nº", "Documento", "Requisito", "Quién lo emite", "Apostilla", "Traducción", "Nota / caducidad", "Estado"])
    for i, row in enumerate(DOCS, start=5):
        for j, v in enumerate(row, start=1):
            c = d.cell(row=i, column=j, value=v)
            c.border = BOX
            c.alignment = Alignment(wrap_text=True, vertical="top")
        d.cell(row=i, column=8).fill = INPUT
    last = 4 + len(DOCS)
    dv3 = DataValidation(type="list", formula1='"Tengo,Pedido,Pendiente,Falta,No aplica"')
    d.add_data_validation(dv3)
    dv3.add(f"H5:H{last}")
    d.conditional_formatting.add(f"H5:H{last}", FormulaRule(formula=['H5="Falta"'], fill=PatternFill("solid", fgColor="FDECEA")))
    d.conditional_formatting.add(f"H5:H{last}", FormulaRule(formula=['H5="Tengo"'], fill=PatternFill("solid", fgColor="E7F6F3")))
    cell(d, f"B{last + 2}", "Documentos que faltan", bold=True)
    cell(d, f"H{last + 2}", f'=COUNTIF(H5:H{last},"Falta")', CALC, "0", bold=True)
    cell(d, f"B{last + 3}", "Pedidos o pendientes")
    cell(d, f"H{last + 3}", f'=COUNTIF(H5:H{last},"Pedido")+COUNTIF(H5:H{last},"Pendiente")', CALC, "0")
    widths(d, {"A": 5, "B": 52, "C": 20, "D": 26, "E": 14, "F": 20, "G": 30, "H": 12})

    # Costes
    c = wb.create_sheet("Costes")
    title(c, "Costes · año 1 y años siguientes (pon tus presupuestos en amarillo)", width=6)
    header(c, 4, ["Concepto", "Año 1 (€)", "Cada año siguiente (€)", "Tipo", "Fuente", "Nota"])
    costes = [
        ("Tasa modelo 790 código 038 (autorización inicial)", None, 0, "Oficial", "UGE-CE", "El importe aparece al rellenar el modelo: confírmalo"),
        ("Tasa de la TIE", None, 0, "Oficial", "Policía / 790-012", "Confírmalo al pedir cita"),
        ("Apostillas en México (antecedentes, título, matrimonio)", None, 0, "Presupuesto", "Autoridad mexicana", "Según estado y documento"),
        ("Apostilla del registro mercantil (Texas)", None, 0, "Presupuesto", "Secretary of State (Texas)", ""),
        ("Traducciones juradas", None, 0, "Presupuesto", "Lista de Exteriores", "Precio libre por traductor"),
        ("Seguro de salud (sólo si no hay alta en la SS)", 0, 0, "Presupuesto", "Aseguradora DGSFP", "0 si te dan de alta en el Régimen General"),
        ("Abogacía de extranjería (opcional)", None, None, "Presupuesto", "Censo CGAE", "Pide precio cerrado por escrito"),
        ("Asesoría fiscal (modelo 149 y declaración anual)", None, None, "Presupuesto", "Asesoría colegiada", ""),
        ("Certificado digital FNMT", 0, 0, "Oficial", "FNMT", "Gratis"),
        ("Modelo 149", 0, 0, "Oficial", "AEAT", "Gratis"),
        ("Renovación de la autorización (cada 2 años tras los 3 primeros)", 0, None, "Oficial", "UGE-CE", "Tasa vigente al renovar"),
    ]
    for i, (k, y1, y2, tipo, f, n) in enumerate(costes, start=5):
        c.cell(row=i, column=1, value=k).border = BOX
        for col, v in ((2, y1), (3, y2)):
            x = c.cell(row=i, column=col, value=v if v is not None else 0)
            x.number_format = EUR
            x.border = BOX
            if tipo == "Presupuesto" or (v is None) or "Tasa" in k or "TIE" in k:
                x.fill = INPUT
        for col, v in ((4, tipo), (5, f), (6, n)):
            c.cell(row=i, column=col, value=v).border = BOX
    end = 4 + len(costes)
    cell(c, f"A{end + 2}", "TOTAL", bold=True)
    cell(c, f"B{end + 2}", f"=SUM(B5:B{end})", CALC, EUR, bold=True)
    cell(c, f"C{end + 2}", f"=SUM(C5:C{end})", CALC, EUR, bold=True)
    cell(c, f"A{end + 3}", "Coste de 5 años (año 1 + 4 siguientes)")
    cell(c, f"B{end + 3}", f"=B{end + 2}+4*C{end + 2}", CALC, EUR, bold=True)
    c[f"A{end + 5}"] = "La cotización a la Seguridad Social la paga tu empresa (Régimen General) o tú (RETA) según tu base: no es un coste del trámite, pero cuenta en tu neto."
    c[f"A{end + 5}"].alignment = Alignment(wrap_text=True)
    c.merge_cells(f"A{end + 5}:F{end + 5}")
    c.row_dimensions[end + 5].height = 32
    widths(c, {"A": 52, "B": 16, "C": 20, "D": 13, "E": 26, "F": 40})

    # Cronograma
    k = wb.create_sheet("Cronograma")
    title(k, "Cronograma día a día (se recalcula con tus fechas de Supuestos)", width=5)
    header(k, 4, ["Fecha", "Días respecto a la solicitud", "Hito", "Quién", "Detalle"])
    crono = [
        ("=Supuestos!C13-60", "Pedir antecedentes, título, registro mercantil y certificado de matrimonio", "Tú", "Lo que más tarda primero; el antecedente, el último dentro de su vigencia."),
        ("=Supuestos!C13-50", "Enviar a la empresa la carta modelo y pedir registro en la TGSS", "Tú / empresa", "Empresa sin establecimiento en España + compromiso de alta."),
        ("=Supuestos!C13-40", "Apostillas en el país de origen", "Autoridad del país", "México y EE. UU. son del Convenio de La Haya."),
        ("=Supuestos!C13-30", "Traducciones juradas", "Traductor jurado", "Lista oficial de Exteriores."),
        ("=Supuestos!C13-21", "Nóminas y certificado bancario sellado (3 meses)", "Banco", "Cobros marcados y tipo de cambio si cobras en otra divisa."),
        ("=Supuestos!C13-14", "Seguro (si no habrá alta en la SS)", "Tú", "Sin copagos ni carencias, aseguradora DGSFP."),
        ("=Supuestos!C13-7", "Tasa 790-038 pagada y PDF numerados", "Tú", "Un archivo por requisito."),
        ("=Supuestos!C13-3", "Revisión del expediente con el prompt y con tu abogacía", "Tú", ""),
        ("=Supuestos!C13", "Presentar en la UGE-CE (o en el consulado)", "Tú", "Guarda el justificante de registro."),
        ("=WORKDAY(Supuestos!C13,20)", "Plazo máximo de resolución (20 días hábiles aprox.)", "UGE-CE", "Si no resuelve, silencio positivo (art. 76.1)."),
        ("=Supuestos!C14", "Alta en la Seguridad Social", "Empresa / tú", "Antes de empezar a trabajar desde España."),
        ("=Supuestos!C14+7", "Cita para la TIE", "Tú", "Autorización de más de 6 meses."),
        ("=Supuestos!C14+14", "Modelo 149 presentado (objetivo)", "Tú / asesoría", "Adjunta carta, resolución y alta."),
        ("=EDATE(Supuestos!C14,6)", "LÍMITE modelo 149", "Tú", "Improrrogable."),
        ("=DATE(YEAR(Supuestos!C13)+1,4,1)", "Campaña de renta del primer año", "Tú / asesoría", "Modelo 151 si optaste por el régimen especial."),
        ("=EDATE(WORKDAY(Supuestos!C13,20),36)-60", "Preparar renovación (2 años)", "Tú", "Antes de que caduque la autorización."),
    ]
    for i, (f, h, q, det) in enumerate(crono, start=5):
        x = k.cell(row=i, column=1, value=f)
        x.number_format = DATE
        x.fill = CALC
        x.border = BOX
        y = k.cell(row=i, column=2, value=f"=A{i}-Supuestos!$C$13")
        y.number_format = '+0;-0;0'
        y.border = BOX
        for col, v in ((3, h), (4, q), (5, det)):
            z = k.cell(row=i, column=col, value=v)
            z.border = BOX
            z.alignment = Alignment(wrap_text=True, vertical="top")
    k.conditional_formatting.add("A5:E20", FormulaRule(formula=['ISNUMBER(SEARCH("LÍMITE",$C5))'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(bold=True, color="B3261E")))
    widths(k, {"A": 13, "B": 14, "C": 52, "D": 18, "E": 52})

    # Beckham
    b = wb.create_sheet("Beckham")
    title(b, "Régimen especial de impatriados · art. 93 LIRPF (orientativo)", width=4)
    rowsb = [
        (4, "¿Residente fiscal en España en alguno de los 5 periodos anteriores? (Sí/No)", "No", INPUT, None),
        (5, "Fecha de inicio de actividad en el alta de la Seguridad Social", "=Supuestos!C14", CALC, DATE),
        (6, "Vía del desplazamiento", "Empleo con visado/autorización de teletrabajo (93.1.b.1º)", INPUT, None),
        (7, "¿Rentas por establecimiento permanente en España? (Sí/No)", "No", INPUT, None),
        (8, "¿Encajas? (orientativo)", "=IF(AND(C4=\"No\",C7=\"No\",LEFT(C6,6)=\"Empleo\"),\"✓ Encaja: confírmalo con tu asesoría\",IF(C4=\"Sí\",\"✕ Residente en los 5 años anteriores\",\"? Consulta: vía o rentas a revisar\"))", CALC, None),
        (9, "Límite para el modelo 149 (alta + 6 meses)", "=EDATE(C5,6)", CALC, DATE),
        (10, "Días que quedan hoy", "=C9-TODAY()", CALC, "0"),
        (11, "Rendimientos del trabajo previstos (€/año)", "=Supuestos!C10*12", CALC, EUR),
        (12, "Cuota orientativa régimen especial", "=MIN(C11,600000)*0.24+MAX(0,C11-600000)*0.47", CALC, EUR),
        (13, "Cuota en régimen general (pídela a tu asesoría o al simulador de la AEAT)", None, INPUT, EUR),
        (14, "Diferencia (general − especial)", "=IF(C13=\"\",\"Pon la cuota general\",C13-C12)", CALC, EUR),
        (15, "Años del régimen", "=YEAR(C5)&\" a \"&(YEAR(C5)+5)", CALC, None),
    ]
    for r, kx, v, fill, fmt in rowsb:
        cell(b, f"B{r}", kx)
        cell(b, f"C{r}", v, fill, fmt, bold=fill is CALC)
        b[f"B{r}"].alignment = Alignment(wrap_text=True)
    b["B17"] = "Escala del art. 93.2: 24 % hasta 600.000 € de base liquidable (rentas del trabajo) y 47 % desde 600.000,01 €. Las rentas del ahorro tienen su propia escala. Se tributa por obligación real en Patrimonio. Año del cambio y 5 siguientes. Si llegas después del 2 de julio, normalmente ese año no eres residente (art. 9 LIRPF) y el régimen empieza el año siguiente. No es asesoramiento."
    b["B17"].alignment = Alignment(wrap_text=True)
    b.merge_cells("B17:C17")
    b.row_dimensions[17].height = 75
    widths(b, {"A": 3, "B": 62, "C": 46})

    # Alternativas
    a = wb.create_sheet("Alternativas")
    title(a, "Alternativas · matriz ponderada (pesos tuyos; puntuaciones 1–5 del caso, no un ranking)", width=7)
    header(a, 4, ["Criterio", "Peso", "España · teletrabajo (UGE-CE)", "Portugal · D8", "Malta · Nomad Residence Permit", "Seguir en México", "Nota"])
    crit = [
        ("Duración del permiso", 20, 5, 4, 3, 5, "España: hasta 3 años de una vez desde dentro"),
        ("Umbral de ingresos frente a los del caso", 15, 4, 4, 4, 5, "Comprueba cada umbral en su fuente oficial"),
        ("Régimen fiscal para el caso (empleo)", 20, 5, 2, 3, 3, "Beckham para empleo; IFICI exige entidad elegible"),
        ("Plazo y previsibilidad del trámite", 15, 5, 2, 4, 5, "UGE-CE: 20 días y silencio positivo"),
        ("Familia: trabajo del cónyuge", 10, 5, 3, 3, 5, "España: autorización para trabajar sin restricciones"),
        ("Horario con el equipo (Texas)", 10, 3, 3, 3, 5, "Solape con CST"),
        ("Coste de vida y vida", 10, 4, 4, 3, 4, "Juicio del caso"),
    ]
    for i, row in enumerate(crit, start=5):
        for j, v in enumerate(row, start=1):
            x = a.cell(row=i, column=j, value=v)
            x.border = BOX
            if j in (2, 3, 4, 5, 6):
                x.fill = INPUT
    endc = 4 + len(crit)
    cell(a, f"A{endc + 1}", "Suma de pesos", bold=True)
    cell(a, f"B{endc + 1}", f"=SUM(B5:B{endc})", CALC, "0", bold=True)
    cell(a, f"A{endc + 2}", "TOTAL (0–100)", bold=True)
    for col in "CDEF":
        cell(a, f"{col}{endc + 2}", f"=ROUND(SUMPRODUCT($B$5:$B${endc},{col}5:{col}{endc})/5,0)", CALC, "0", bold=True)
    widths(a, {"A": 40, "B": 8, "C": 18, "D": 14, "E": 18, "F": 14, "G": 44})

    # Fuentes
    f = wb.create_sheet("Fuentes")
    title(f, f"Fuentes oficiales (comprobadas el {VERIFIED})", width=3)
    header(f, 4, ["Fuente", "URL", "Comprobada"])
    for i, (n, url) in enumerate(FUENTES, start=5):
        f.cell(row=i, column=1, value=n).border = BOX
        x = f.cell(row=i, column=2, value=url)
        x.hyperlink = url
        x.font = Font(color="1D4F91", underline="single")
        f.cell(row=i, column=3, value=VERIFIED).border = BOX
    widths(f, {"A": 58, "B": 100, "C": 13})

    wb.save(OUT / "costes-plazos-teletrabajo-espana.xlsx")


# ── 2. Guía senior (docx) ─────────────────────────────────
def doc_base(title_text):
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    h = doc.add_heading(title_text, level=0)
    for r in h.runs:
        r.font.color.rgb = RGBColor(0x7C, 0x2D, 0x12)
    p = doc.add_paragraph(AVISO)
    p.runs[0].italic = True
    return doc


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def table(doc, head, rows):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Light Grid Accent 2"
    for i, h in enumerate(head):
        t.rows[0].cells[i].text = h
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = str(v)
    doc.add_paragraph()


def build_guide():
    doc = doc_base("Guía senior · Teletrabajo internacional en España y régimen Beckham")

    doc.add_heading("1. En una página", level=1)
    bullets(doc, [
        "Es para nacionales de fuera de la UE que trabajan a distancia para empresas de fuera de España (Ley 14/2013, art. 74 bis).",
        "Dos vías: visado en el consulado (hasta 1 año, 10 días hábiles) o residencia en la UGE-CE desde España en estancia regular (hasta 3 años, 20 días con silencio positivo, renovable por 2).",
        "Ingresos: 200 % del SMI al mes; +75 % por el primer familiar y +25 % por cada uno más. En 2027 (SMI 1.286 € × 14): 3.000,67 €/mes para el titular.",
        "Seguridad Social: alta en España (Régimen General o RETA) o certificado de legislación aplicable que cubra expresamente el teletrabajo desde España.",
        "Beckham (art. 93 LIRPF): 24 % hasta 600.000 € durante el año del cambio y 5 más. Modelo 149 en 6 meses desde el alta.",
    ])

    doc.add_heading("2. Requisitos y cómo se prueban", level=1)
    table(doc, ["Requisito", "Artículo", "Cómo se prueba"], [
        ("Tercer Estado, mayor de edad, no irregular", "62.3 a) b) · 74 bis", "Pasaporte completo; prueba de estancia regular si presentas desde España"),
        ("Empresa de fuera de España (empleo) / ≤ 20 % para empresas españolas (profesional)", "74 bis.1", "Contrato; facturación por cliente"),
        ("Relación de ≥ 3 meses", "74 ter c) d)", "Contrato y nóminas o facturas"),
        ("Empresa con ≥ 1 año de actividad real", "74 ter a)", "Certificado del registro mercantil del país, apostillado y traducido"),
        ("Trabajo realizable en remoto y autorizado", "74 ter b)", "Carta de la empresa con funciones, sueldo en € y autorización desde España"),
        ("Título o 3 años de experiencia", "74 bis.2", "Título apostillado o vida laboral + certificados de empresa"),
        ("Recursos económicos", "62.3 f)", "3 nóminas/facturas + certificado bancario sellado; o ahorros que cubran la diferencia"),
        ("Seguro", "62.3 e)", "Alta en la SS o seguro sin copagos ni carencias de aseguradora autorizada"),
        ("Antecedentes", "62.3 c)", "Certificado de los países de los 2 últimos años + declaración de 5 años"),
        ("Tasa", "62.3 g)", "Modelo 790 código 038"),
    ])

    doc.add_heading("3. Consulado o UGE-CE", level=1)
    bullets(doc, [
        "Consulado: si necesitas visado para entrar o vives fuera. El visado vale hasta 1 año y basta para residir y trabajar a distancia (art. 74 quater). 60 días antes de que caduque, pides la residencia a la UGE-CE.",
        "UGE-CE: si estás en España de forma regular. La solicitud prorroga tu estancia hasta que resuelvan (art. 76.1). La UGE-CE puede pedir que acredites tu presencia física al presentar: guarda tarjeta de embarque y sello.",
        "Plazo de la UGE-CE: 20 días desde la presentación electrónica; si no resuelve, silencio positivo. Recurso de alzada si deniegan.",
        "Con una autorización de más de 6 meses, pides la TIE.",
        "Renovación por periodos de 2 años si se mantienen las condiciones. Presentarla prorroga la autorización; también si se presenta en los 90 días siguientes al fin, sin perjuicio de sanción.",
    ])

    doc.add_heading("4. Seguridad Social y seguro", level=1)
    bullets(doc, [
        "Empleo: la empresa extranjera se registra en la TGSS como empresa sin establecimiento en España y te da de alta en el Régimen General antes de empezar.",
        "Alternativa con convenio: certificado de legislación aplicable del país de origen que diga expresamente que cubre el teletrabajo desde España. No se aceptan solicitudes.",
        "Profesional: alta en el RETA; no cabe importar el derecho por convenio. Un Punto de Atención al Emprendimiento (PAE) puede tramitarla.",
        "Si la empresa tiene sucursal en España, ya no es teletrabajo internacional: es traslado intraempresarial (otra figura).",
        "Seguro: no valen seguros de viaje, de reembolso, con copagos ni con carencias. Comprueba la aseguradora en la DGSFP.",
    ])

    doc.add_heading("5. Familia", level=1)
    bullets(doc, [
        "Cónyuge o pareja, hijos menores o mayores dependientes, y ascendientes a cargo. A la vez o después.",
        "Su autorización les permite residir y trabajar sin restricciones (Ley 14/2013, disposición adicional 4.ª, según la UGE-CE).",
        "Umbral 2027: +1.125,25 €/mes por el primero y +375,08 €/mes por cada uno más.",
    ])

    doc.add_heading("6. Residencia fiscal y régimen Beckham", level=1)
    bullets(doc, [
        "Residente fiscal: más de 183 días en España en el año natural, o núcleo principal de actividades o intereses económicos aquí (art. 9 LIRPF).",
        "Art. 93 LIRPF: opción por tributar con las reglas del IRNR el año del cambio y los 5 siguientes si no fuiste residente en los 5 anteriores.",
        "Vía del teletrabajo: el art. 93.1.b.1º nombra a los trabajadores por cuenta ajena con visado de teletrabajo. Autónomos: depende de otras letras (actividad emprendedora, profesional altamente cualificado para empresas emergentes) y de no tener rentas por establecimiento permanente en España.",
        "Escala: 24 % hasta 600.000 € de base (rentas del trabajo); 47 % por encima. Retención del 24 %.",
        "Rentas de fuera: con el régimen, en general sólo tributas por las obtenidas en España, salvo rendimientos del trabajo, que se entienden obtenidos en España. Patrimonio: obligación real.",
        "Modelo 149: máximo 6 meses desde la fecha de inicio de actividad del alta en la Seguridad Social (o del documento que mantiene la legislación de origen). Fuera de plazo no hay régimen para ese desplazamiento.",
        "Familia: cónyuge e hijos menores de 25 pueden optar con condiciones (art. 93.3).",
    ])

    doc.add_heading("7. Pros, contras y cuándo no conviene", level=1)
    table(doc, ["Pros", "Contras"], [
        ("Residencia de hasta 3 años desde dentro y 20 días con silencio positivo", "La empresa tiene que registrarse en la TGSS o aportar certificado"),
        ("La familia puede trabajar", "Apostillas, traducciones y antecedentes con fecha"),
        ("Beckham al 24 % para empleo", "Con empleo, prohibido trabajar para empresas españolas"),
        ("Renovable y camino a larga duración", "Autónomos: Beckham no automático y RETA obligatorio"),
    ])
    bullets(doc, [
        "No conviene si tu empresa tiene sucursal en España (es otra figura) o si tu actividad necesita presencia física.",
        "No conviene si vas a facturar más del 20 % a clientes españoles como profesional.",
        "Si fuiste residente en España en los 5 años anteriores, no hay Beckham.",
        "Si no cumples el umbral ni tienes ahorros que cubran la diferencia, espera o busca otra vía.",
    ])

    doc.add_heading("8. Riesgos y cómo evitarlos", level=1)
    bullets(doc, [
        "Carta de empresa incompleta → requerimiento. Usa la carta modelo con las frases de la guía UGE-CE.",
        "Nóminas que no cuadran con el banco → marca cada cobro y explica el tipo de cambio.",
        "No darte de alta tras la autorización → extinción de la autorización (preguntas frecuentes de la UGE-CE).",
        "Modelo 149 fuera de plazo → sin régimen. Preséntalo el mes del alta.",
        "Establecimiento permanente de tu empresa en España: si negocias y firmas contratos en su nombre desde aquí, consúltalo con su asesoría.",
    ])

    doc.add_heading("9. Preguntas para tu abogacía de extranjería", level=1)
    bullets(doc, [
        "¿Mi caso va mejor por consulado o por UGE-CE, y qué prueba de presencia debo guardar?",
        "¿La carta de la empresa cubre todo lo que pide la guía? ¿Qué cambiarías?",
        "¿Mi certificado de antecedentes está dentro de plazo para la fecha de presentación?",
        "¿Cómo acredito la relación si cambié de contrato o de empresa en el último año?",
        "¿Qué pasa si cambio de empleador durante la autorización (comunicación en 30 días)?",
        "Precio cerrado: ¿incluye familiares, TIE, requerimientos y renovación?",
    ])
    doc.add_heading("10. Preguntas para tu asesoría fiscal", level=1)
    bullets(doc, [
        "¿Encajo en el art. 93 y por qué letra? ¿Qué adjunto al modelo 149?",
        "¿Cuál es mi fecha límite exacta y qué fecha de alta cuenta?",
        "Cuota orientativa en régimen general frente a especial con mis datos.",
        "¿Qué pasa con mis rentas y cuentas fuera de España (y el modelo 720 si no opto)?",
        "¿Qué debo pedir en mi país para dejar de ser residente allí?",
    ])

    doc.add_heading("Fuentes oficiales", level=1)
    for n, url in FUENTES:
        doc.add_paragraph(f"{n}: {url}", style="List Bullet")
    doc.add_paragraph(f"Comprobadas el {VERIFIED}.")
    doc.save(OUT / "guia-senior-visado-teletrabajo-espana.docx")


# ── 3. Documentos modelo (zip) ────────────────────────────
CARTA_EMPRESA = """[Papel con membrete de la empresa]

A la Unidad de Grandes Empresas y Colectivos Estratégicos (UGE-CE)
Ministerio de Inclusión, Seguridad Social y Migraciones

Asunto: Autorización de trabajo a distancia desde España de [nombre y apellidos], pasaporte [número]

[Nombre de la empresa], constituida en [país] el [fecha] e inscrita en [registro], con domicilio en [dirección], declara:

1. Que [nombre] trabaja para la empresa con contrato [indefinido] desde el [fecha].
2. Puesto: [puesto]. Funciones principales: [3–5 funciones concretas].
3. Que todas sus funciones pueden realizarse exclusivamente por medios informáticos, telemáticos y de telecomunicación, sin supervisión presencial.
4. Que la empresa le autoriza expresamente a trabajar a distancia desde España desde el [fecha].
5. Retribución bruta anual: [importe] € (equivalente en euros), pagadera en [12/14] pagas.
6. Que la empresa no tiene sucursal ni centro de trabajo en España y se compromete a dar de alta a la persona trabajadora en el Régimen General de la Seguridad Social española antes de que empiece a trabajar desde España [o: que aporta certificado de legislación aplicable del país de origen].

[Lugar y fecha]
[Nombre, cargo y firma]"""

DECL_ANTECEDENTES = """DECLARACIÓN RESPONSABLE DE AUSENCIA DE ANTECEDENTES PENALES

D./D.ª [nombre y apellidos], nacional de [país], con pasaporte [número],

DECLARA bajo su responsabilidad que carece de antecedentes penales en los países en los que ha residido durante los últimos cinco años: [lista de países y periodos].

Y para que conste a efectos de la solicitud de autorización de residencia para teletrabajo de carácter internacional (Ley 14/2013, art. 62.3 c)), firma en [lugar], a [fecha].

[Firma]"""

COMPROMISO_SS = """COMPROMISO DE ALTA EN LA SEGURIDAD SOCIAL

[Empleo] La empresa [nombre], registrada en la Tesorería General de la Seguridad Social como empresa sin establecimiento en España con código [CCC], se compromete a dar de alta a D./D.ª [nombre] en el Régimen General una vez obtenida la autorización y antes de que comience a trabajar desde España.

[Profesional] D./D.ª [nombre] se compromete a darse de alta en el Régimen Especial de Trabajadores Autónomos (RETA) una vez obtenida la autorización y antes de comenzar la actividad en España.

[Lugar, fecha y firma]"""

ESCRITO = """ESCRITO EXPLICATIVO · Solicitud inicial de autorización de residencia para teletrabajo de carácter internacional

Solicitante: [nombre], pasaporte [número], nacional de [país].
Situación en España: estancia regular desde [fecha de entrada] (se adjunta prueba de entrada).

ÍNDICE DE DOCUMENTOS Y REQUISITOS
01 · Formulario MIT firmado
02 · Pasaporte completo (art. 62.3 a))
03 · Justificante de la tasa 790-038 (art. 62.3 g))
04 · Contrato de trabajo desde [fecha]: relación de [n] meses (art. 74 ter c))
05 · Nóminas de [meses] y certificado bancario con los cobros marcados: [importe] €/mes brutos frente a [umbral] € exigidos (art. 62.3 f))
06 · Título de [titulación] apostillado y traducido (art. 74 bis.2)
07 · Currículum
08 · Carta de la empresa (art. 74 ter b) y c))
09 · Certificado del registro mercantil: actividad desde [fecha] (art. 74 ter a))
10 · Registro de la empresa en la TGSS y compromiso de alta (art. 62.5)
11 · Antecedentes penales de [país] y declaración responsable (art. 62.3 c))

ACLARACIONES
[Explica aquí lo que no se ajuste exactamente a lo pedido: tipo de cambio de las nóminas, cambios de contrato, etc.]

[Lugar, fecha y firma]"""

REPRESENTACION = """AUTORIZACIÓN DE REPRESENTACIÓN

D./D.ª [nombre del solicitante], pasaporte [número], AUTORIZA a D./D.ª [nombre del representante], [abogado/a colegiado/a n.º ___ del Colegio de ___], para presentar en su nombre la solicitud de autorización de residencia para teletrabajo de carácter internacional ante la UGE-CE, firmar los documentos necesarios, recibir notificaciones y atender requerimientos.

[Lugar, fecha y firmas de ambas partes]
Adjuntar copia de los documentos de identidad."""

CARTA_BANCO = """A [nombre del banco] · Atención al cliente

Asunto: Solicitud de certificado bancario sellado

Solicito un certificado sellado y firmado por la entidad, a nombre de [titular], de la cuenta [últimos 4 dígitos], que recoja los movimientos de [mes 1], [mes 2] y [mes 3], identificando los abonos de nómina de [empresa]. Lo necesito para un trámite de extranjería en España.

Gracias,
[nombre, fecha y firma]"""

LEEME = f"""# Documentos modelo · teletrabajo internacional en España

{AVISO}

{MODELO}

Archivos:
- 01-carta-empresa.docx · la carta que firma tu empresa (pásala a su papel con membrete).
- 02-declaracion-responsable-antecedentes.docx
- 03-compromiso-alta-seguridad-social.docx
- 04-escrito-explicativo-uge.docx · índice y aclaraciones; la guía de la UGE-CE recomienda adjuntarlo.
- 05-autorizacion-representacion.docx · si presenta una abogacía.
- 06-carta-banco-certificado.docx
- checklist-apostillas-traducciones.md

Traducciones: documentos públicos extranjeros con traducción jurada (lista de Exteriores). Apostilla en el país que emite el documento.
"""

CHECK_MD = "# Checklist de apostillas y traducciones\n\n" + AVISO + "\n\n| Nº | Documento | Apostilla | Traducción | Nota |\n|---|---|---|---|---|\n" + "\n".join(f"| {r[0]} | {r[1]} | {r[4]} | {r[5]} | {r[6]} |" for r in DOCS) + "\n"


def docx_bytes(title_text, body):
    doc = Document()
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(11)
    p = doc.add_paragraph(MODELO)
    p.runs[0].italic = True
    p.runs[0].font.color.rgb = RGBColor(0xB3, 0x26, 0x1E)
    doc.add_heading(title_text, level=1)
    for para in body.split("\n\n"):
        doc.add_paragraph(para)
    bio = io.BytesIO()
    doc.save(bio)
    return bio.getvalue()


def build_zip():
    items = [
        ("01-carta-empresa.docx", "Carta de la empresa", CARTA_EMPRESA),
        ("02-declaracion-responsable-antecedentes.docx", "Declaración responsable de antecedentes", DECL_ANTECEDENTES),
        ("03-compromiso-alta-seguridad-social.docx", "Compromiso de alta en la Seguridad Social", COMPROMISO_SS),
        ("04-escrito-explicativo-uge.docx", "Escrito explicativo para la UGE-CE", ESCRITO),
        ("05-autorizacion-representacion.docx", "Autorización de representación", REPRESENTACION),
        ("06-carta-banco-certificado.docx", "Carta al banco", CARTA_BANCO),
    ]
    with zipfile.ZipFile(OUT / "documentos-modelo-teletrabajo-espana.zip", "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.md", LEEME)
        z.writestr("checklist-apostillas-traducciones.md", CHECK_MD)
        for name, t, body in items:
            z.writestr(name, docx_bytes(t, body))


# ── 4. Checklist CSV ──────────────────────────────────────
def build_csv():
    with open(OUT / "checklist-documentacion-apostillas.csv", "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.writer(fh)
        w.writerow(["Nº", "Documento", "Requisito", "Quién lo emite", "Apostilla", "Traducción", "Nota / caducidad", "Estado (caso)"])
        for r in DOCS:
            w.writerow(r)


# ── 5. Calendario ─────────────────────────────────────────
def ics_escape(s):
    return s.replace("\\", "\\\\").replace(",", "\\,").replace(";", "\\;").replace("\n", "\\n")


def build_calendar():
    stamp = "20261204T090000Z"
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE visado-espana-teletrabajo//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Teletrabajo España · obligaciones (caso de ejemplo)"]
    rows = []
    for i, (d, t, det, aviso) in enumerate(hitos()):
        nxt = d + dt.timedelta(days=1)
        lines += [
            "BEGIN:VEVENT",
            f"UID:axr-esp-tel-{i}@activexremote",
            f"DTSTAMP:{stamp}",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"DTEND;VALUE=DATE:{nxt:%Y%m%d}",
            f"SUMMARY:{ics_escape(t)}",
            f"DESCRIPTION:{ics_escape(det + ' · Caso de ejemplo: cambia las fechas por las tuyas. Información general.')}",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{ics_escape(t)}",
            f"TRIGGER:-P{aviso}D",
            "END:VALARM",
            "END:VEVENT",
        ]
        rows.append((d.strftime("%d/%m/%Y"), t, det, f"{aviso} día{'s' if aviso != 1 else ''} antes"))
    lines.append("END:VCALENDAR")
    (OUT / "calendario-obligaciones-espana.ics").write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    with open(OUT / "calendario-obligaciones-espana.csv", "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.writer(fh)
        w.writerow(["Fecha (caso)", "Obligación", "Detalle", "Aviso"])
        w.writerows(rows)


# ── 6. Prompts ────────────────────────────────────────────
PROMPTS = f"""# Prompts · teletrabajo internacional en España + Beckham

{AVISO}

La IA ordena y prepara preguntas; no sustituye a una abogacía de extranjería ni a una asesoría fiscal colegiadas. Quita números de pasaporte, cuentas y direcciones antes de pegar nada.

## 1. Revisión del expediente

Actúa como revisor de un expediente de residencia para teletrabajo de carácter internacional en España (Ley 14/2013, arts. 62 y 74 bis a 74 quinquies). No me des asesoramiento jurídico: señala huecos y preguntas para mi abogado/a de extranjería.

MI CASO
- Nacionalidad: [ ]   Vía: [consulado / UGE-CE desde España]
- Relación: [empleo / profesional]  desde [fecha]  con [empresa, país, fecha de constitución]
- Ingresos brutos: [ ] €/mes   Familiares: [ ]
- Seguro: [aseguradora, ¿sin copagos ni carencias?]
- Seguridad Social: [alta en España / certificado de legislación aplicable / RETA]

PEGO ABAJO: la carta de la empresa, la lista de documentos y el escrito explicativo.

PIDO
1. Requisito por requisito: ¿qué documento lo prueba? Marca lo que falta o es débil.
2. Fechas: ¿algún documento caduca antes de presentar?
3. Traducciones y apostillas: qué necesita cada documento extranjero.
4. Las 8 preguntas que debo llevar a la consulta, ordenadas por riesgo de denegación.
Responde en español de España. No inventes cifras ni requisitos.

## 2. Consulta fiscal (régimen Beckham)

Ayúdame a preparar una consulta con una persona asesora fiscal colegiada sobre el régimen especial de impatriados (art. 93 LIRPF, modelo 149). No me des asesoramiento: prepárame las preguntas y los datos.

DATOS
- Residencia fiscal en España en los 5 años anteriores: [ ]
- Fecha de entrada en España: [ ]  Días previstos en España este año: [ ]
- Vía: [empleo con visado de teletrabajo / profesional / administrador]
- Fecha de alta en la Seguridad Social: [ ]
- Rendimientos del trabajo previstos: [ ] €/año. Otras rentas y su país: [ ]
- Familia que se desplaza: [ ]

PIDO
1. Si encajo en el art. 93.1 y por qué letra.
2. Mi fecha límite del modelo 149 y qué documentos adjuntar.
3. Comparación orientativa régimen general / especial con mis datos (sin inventar tipos).
4. Rentas de fuera de España e Impuesto sobre el Patrimonio.
5. Riesgos: establecimiento permanente, clientes españoles, cambio de empleador.

## 3. Carta de la empresa en inglés para RR. HH.

Write a short, friendly email to my HR team (company based in [country]) asking them to sign a letter for the Spanish authorities. Explain in plain English that the letter must state: my role and main duties, my gross salary in euros, that my work can be done exclusively by remote/telematic means, that the company expressly authorises me to work remotely from Spain from [date], and their commitment to register with the Spanish Social Security as a company without a Spanish establishment (or to provide a certificate of applicable legislation). Attach the Spanish template. Keep it under 180 words.

## 4. Responder a un requerimiento

Me ha llegado un requerimiento de la UGE-CE. Pego el texto abajo (sin datos personales). Ayúdame a:
1. Entender qué piden exactamente y el plazo para contestar.
2. Hacer una lista de documentos que lo cubren.
3. Redactar un escrito de contestación breve, numerado y con índice de anexos.
No inventes requisitos: si algo no está claro, dime qué preguntar a mi abogado/a.
"""


def build_prompts():
    (OUT / "prompts-revision-expediente.md").write_text(PROMPTS, encoding="utf-8")


if __name__ == "__main__":
    build_xlsx()
    build_guide()
    build_zip()
    build_csv()
    build_calendar()
    build_prompts()
    for p in sorted(OUT.iterdir()):
        print(f"{p.stat().st_size:>8}  {p.name}")
