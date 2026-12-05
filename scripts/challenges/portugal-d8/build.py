#!/usr/bin/env python3
"""
Genera los descargables del challenge «Portugal: visado D8 de nómada digital y
el IFICI, sucesor del NHR» (línea GLOBAL) en private/challenges/portugal-d8/.

    python3 scripts/challenges/portugal-d8/build.py

Caso de EJEMPLO, inventado: Tomás Ríos (31 años, Argentina), desarrollo
backend freelance, vive en Valencia con residencia española y es autónomo;
clientes ficticios Kestrel Data B.V. (Países Bajos) y Odin Apps LLC (EE. UU.).
Media de 4.600 €/mes en 3 meses. Se muda a Lisboa el 01/03/2027. Mismas cifras
que el vídeo (src/lib/challenges/videos/portugal-d8.ts).

Fuentes comprobadas el 4 y 5 de diciembre de 2026: vistos.mne.gov.pt (tipos de
visado; emolumentos 110 €), checklist oficial del visado de residencia para
nómadas digitales (VFS, 09-07-2025), DL 139/2025 (RMMG 2026: 920 €), folleto
IFICI de la AT (art. 58-A EBF, Portaria 352/2024/1), Convenio España–Portugal
(BOE-A-1995-24001), Bordr (NIF: 150 $ con 12 meses de representación). La RMMG
de 2027 (970 €) está anunciada pero sin decreto-ley publicado: confírmalo.

Archivos:
  1. costes-plazos-portugal-d8.xlsx         9 pestañas con fórmulas.
  2. guia-senior-portugal-d8.docx           Guía senior con fuentes.
  3. documentos-modelo-portugal-d8.zip      Modelos .docx + LEEME.md.
  4. checklist-documentacion-portugal.csv   Documentos, apostilla, traducción.
  5. calendario-obligaciones-portugal.ics   Hitos con avisos.
  6. calendario-obligaciones-portugal.csv   Lo mismo en tabla.
  7. prompts-portugal-d8.md                 4 prompts.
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
OUT = ROOT / "private" / "challenges" / "portugal-d8"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
AVISO = "Caso de EJEMPLO inventado (Tomás Ríos; clientes ficticios Kestrel Data B.V. y Odin Apps LLC). Información general comprobada el 04/12/2026 en fuentes oficiales. No es asesoramiento: confírmalo con el consulado, la AIMA, la AT y profesionales en los dos países."
MODELO = "MODELO GENÉRICO Y EDITABLE. No es un documento oficial. Revísalo con un profesional antes de usarlo."

SOLICITUD = dt.date(2027, 1, 12)
VISADO = dt.date(2027, 2, 15)
ENTRADA = dt.date(2027, 3, 1)

FUENTES = [
    ("Vistos MNE · tipos de visado nacional", "https://vistos.mne.gov.pt/pt/vistos-nacionais/informacao-geral/tipo-de-visto"),
    ("Vistos MNE · emolumentos (110 €)", "https://vistos.mne.gov.pt/pt/vistos-nacionais/informacao-geral/emolumentos"),
    ("Checklist oficial · visado de residencia para nómadas digitales (VFS, 09-07-2025)", "https://www.vfsglobal.com/portugal/Brazil/pdf/8-Residence-visa-for-carrying-out-professional-activities-remotely-digital-nomads.pdf"),
    ("RMMG 2026 · DL 139/2025 (DGERT)", "https://www.dgert.gov.pt/retribuicao-minima-mensal-garantida-para-2026"),
    ("AT · folleto IFICI (art. 58-A EBF, Portaria 352/2024/1)", "https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Folhetos_informativos/Documents/incentivos_investigacao.pdf"),
    ("AIMA", "https://aima.gov.pt/pt"),
    ("Lei 23/2007 consolidada", "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2007-34509075"),
    ("Portal das Finanças", "https://www.portaldasfinancas.gov.pt/"),
    ("Segurança Social · NISS", "https://www.seg-social.pt/niss"),
    ("Convenio España–Portugal (BOE-A-1995-24001)", "https://www.boe.es/buscar/act.php?id=BOE-A-1995-24001"),
    ("AEAT · modelo 030", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G321.shtml"),
    ("Ley del IRPF (art. 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("Bordr · NIF (precio publicado)", "https://bordr.com/nif"),
]

# nº, documento, quién lo emite, apostilla, traducción, nota, estado
DOCS = [
    ("01", "Formulario de visado nacional firmado (firma igual a la del pasaporte)", "Tú", "No", "No", "", "Tengo"),
    ("02", "2 fotografías 3×4 recientes", "Tú", "No", "No", "", "Tengo"),
    ("03", "Pasaporte (validez 3 meses más que la estancia) + copia de la hoja de datos", "Tú", "No", "No", "", "Tengo"),
    ("04", "Prueba de situación regular donde lo pides (TIE española en vigor)", "Policía (España)", "No", "No", "Válida más allá del fin del visado", "Tengo"),
    ("05", "Seguro con asistencia médica urgente y repatriación", "Aseguradora", "No", "No", "Cubriendo el periodo del visado", "Pedido"),
    ("06", "Antecedentes penales (país de nacionalidad o de residencia de más de 1 año)", "Argentina / España", "Sí", "Según idioma", "Mayores de 16 años; con fecha reciente", "Falta"),
    ("07", "Contratos de prestación de servicios o documentos de servicios prestados", "Clientes", "Según consulado", "Según idioma", "Freelance", "Tengo"),
    ("08", "Ingresos medios de los 3 últimos meses ≥ 4 × RMMG (facturas + extractos)", "Tú / banco", "No", "No", "Que cuadren entre sí", "Tengo"),
    ("09", "Documento que acredite tu residencia fiscal (certificado de la AEAT)", "AEAT", "Según consulado", "Según idioma", "", "Falta"),
    ("10", "Alojamiento en Portugal y medios de subsistencia (según consulado)", "Tú", "No", "No", "Contrato o reserva", "Pedido"),
    ("11", "NIF portugués", "AT / Bordr", "No", "No", "Antes del visado", "Pedido"),
    ("12", "Declaración de servicios de cada cliente (modelo del zip)", "Clientes", "No", "Según idioma", "Refuerza la 07", "Pedido"),
]


def hitos():
    return [
        (dt.date(2026, 12, 10), "Pedir NIF portugués", "e-balcão con representante, oficina de Finanças o un servicio (Bordr: 150 $ con 12 meses de representación).", 3),
        (dt.date(2026, 12, 15), "Pedir antecedentes y certificado de residencia fiscal (AEAT)", "Antecedentes apostillados; con fecha reciente para la cita.", 3),
        (SOLICITUD, "Cita en el consulado de Portugal: visado de residencia (D8)", "110 € de emolumentos. Carpeta en el orden del checklist.", 2),
        (dt.date(2027, 1, 20), "Últimas declaraciones trimestrales en España como autónomo (4T 2026)", "Modelos 130/303 si te aplican. Confírmalo con tu gestoría.", 5),
        (VISADO, "Visado de residencia emitido (caso): 4 meses y 2 entradas", "Cuenta los 4 meses desde la fecha que figure en tu visado.", 1),
        (dt.date(2027, 2, 28), "Baja de actividad en España (036/037) y en el RETA", "Fecha de efectos el día anterior a tu salida.", 3),
        (ENTRADA, "Entrada en Portugal · pedir cita a la AIMA el mismo día", "Por los canales oficiales de la AIMA, como titular de visado consular. Guarda justificantes.", 1),
        (dt.date(2027, 3, 3), "Pedir el NISS", "En línea en la web de la Segurança Social con pasaporte y NIF.", 2),
        (dt.date(2027, 3, 10), "Finanças: domicilio en Portugal e início de atividade", "Pregunta por la exención de cotización del primer año (confírmalo).", 2),
        (dt.date(2027, 3, 15), "España: modelo 030 de cambio de domicilio al extranjero", "Y guarda pruebas de tu salida (contrato de alquiler en Lisboa, fin del de Valencia).", 3),
        (dt.date(2027, 4, 1), "España: campaña de renta 2026 (eras residente en 2026)", "Fechas exactas en la AEAT.", 10),
        (VISADO + dt.timedelta(days=120), "Fin aproximado del visado (4 meses): AIMA ya pedida", "Si la cita llega tarde, guarda la prueba de haberla pedido en plazo.", 30),
        (dt.date(2028, 1, 15), "IFICI: último día de inscripción (si encajas)", "Portal das Finanças › Benefícios Fiscais › Inscrição no IFICI.", 30),
        (dt.date(2028, 4, 1), "Portugal: declaración de IRS de 2027", "Plazo de entrega en primavera: confírmalo en el Portal das Finanças.", 15),
    ]


INK = "161326"
HEAD = PatternFill("solid", fgColor="064E3B")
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


def widths(ws, w):
    for col, v in w.items():
        ws.column_dimensions[col].width = v


ALT_CRIT = [
    ("Duración y camino a residencia larga", 10, 4, 5, 3),
    ("Umbral frente a los ingresos del caso", 10, 4, 5, 4),
    ("Fiscalidad para un freelance con clientes extranjeros", 20, 4, 3, 3),
    ("Plazo y previsibilidad del trámite", 15, 2, 5, 3),
    ("Coste de vida", 10, 4, 4, 2),
    ("Vida: motivo personal del caso (quiere vivir en Lisboa) y comunidad", 25, 5, 2, 3),
    ("Cercanía a familia y clientes (horario)", 10, 5, 5, 4),
]


def alt_totals():
    tot = []
    for k in range(3):
        s = sum(c[1] * c[2 + k] for c in ALT_CRIT)
        tot.append(round(s / 5))
    return tot


def build_xlsx():
    wb = Workbook()
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Costes, plazos e IFICI · visado D8 de Portugal")
    for i, r in enumerate([
        "1. Supuestos: rellena lo amarillo (ingresos de los 3 últimos meses y RMMG del año en que presentas).",
        "2. Umbral: media de 3 meses frente a 4 × RMMG (920 € en 2026, DL 139/2025; 970 € anunciados para 2027, sin decreto a 05/12/2026).",
        "3. Documentos: estado de cada papel según el checklist oficial del visado de residencia para nómadas digitales.",
        "4. Costes: lo que no tiene precio publicado está en amarillo para tu presupuesto (incluida la tasa vigente de la AIMA).",
        "5. Cronograma: hitos desde tu fecha de solicitud y de entrada, y días en España del año de la mudanza.",
        "6. IFICI: test orientativo con las condiciones del folleto oficial de la AT.",
        "7. Alternativas: matriz ponderada con tus pesos (puntuaciones del caso, no un ranking).",
        "Amarillo = dato tuyo · gris = calculado.",
    ], start=4):
        ws.cell(row=i, column=1, value=r).alignment = Alignment(wrap_text=True)
        ws.row_dimensions[i].height = 28
    widths(ws, {"A": 120})

    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos (caso de ejemplo)", width=3)
    data = [
        (4, "Nacionalidad (no UE)", "Argentina", INPUT, None),
        (5, "País donde pides y tu situación", "España · TIE en vigor", INPUT, None),
        (6, "Trabajo (Empleo / Freelance)", "Freelance", INPUT, None),
        (7, "Clientes y países", "Kestrel Data B.V. (NL) · Odin Apps LLC (EE. UU.)", INPUT, None),
        (8, "Ingresos mes 1 (€)", 4400, INPUT, EUR),
        (9, "Ingresos mes 2 (€)", 4700, INPUT, EUR),
        (10, "Ingresos mes 3 (€)", 4700, INPUT, EUR),
        (11, "Media de 3 meses", "=AVERAGE(C8:C10)", CALC, EUR),
        (12, "RMMG del año de solicitud (€)", 920, INPUT, EUR),
        (13, "Umbral (4 × RMMG)", "=C12*4", CALC, EUR),
        (14, "¿Cumples?", "=IF(C11>=C13,\"✓ Cumple\",\"✕ No llegas\")", CALC, None),
        (15, "Fecha de solicitud en el consulado", SOLICITUD, INPUT, DATE),
        (16, "Fecha de emisión del visado (cuando la tengas)", VISADO, INPUT, DATE),
        (17, "Fecha de entrada en Portugal", ENTRADA, INPUT, DATE),
        (18, "Fin aproximado del visado de residencia (4 meses)", "=EDATE(C16,4)", CALC, DATE),
        (19, "Días en España el año de la mudanza (aprox.)", "=C17-DATE(YEAR(C17),1,1)", CALC, "0"),
        (20, "¿Más de 183 días en España ese año?", "=IF(C19>183,\"✕ Sí: residente en España todo el año\",\"✓ No\")", CALC, None),
        (21, "Inscripción IFICI (si encajas): hasta", "=DATE(YEAR(C17)+1,1,15)", CALC, DATE),
    ]
    for r, k, v, fill, fmt in data:
        cell(s, f"B{r}", k)
        cell(s, f"C{r}", v, fill, fmt, bold=fill is CALC)
    for ref in ("C14", "C20"):
        s.conditional_formatting.add(ref, FormulaRule(formula=[f'LEFT({ref},1)="✕"'], font=Font(bold=True, color="B3261E")))
        s.conditional_formatting.add(ref, FormulaRule(formula=[f'LEFT({ref},1)="✓"'], font=Font(bold=True, color="0B7A6B")))
    widths(s, {"A": 3, "B": 52, "C": 44})

    u = wb.create_sheet("Umbral")
    title(u, "Umbral · ingresos medios de los 3 últimos meses ≥ 4 × RMMG", width=4)
    header(u, 4, ["Año", "RMMG (€)", "Umbral 4 × RMMG (€)", "Tu media (€)", "Resultado", "Fuente"])
    for i, (y, v, src) in enumerate([(2026, 920, "DL 139/2025"), (2027, 970, "Anunciado; sin decreto-ley a 05/12/2026: confírmalo")], start=5):
        cell(u, f"A{i}", y)
        cell(u, f"B{i}", v, INPUT, EUR)
        cell(u, f"C{i}", f"=B{i}*4", CALC, EUR)
        cell(u, f"D{i}", "=Supuestos!C11", CALC, EUR)
        cell(u, f"E{i}", f"=IF(D{i}>=C{i},\"✓ Cumple\",\"✕ No\")", CALC)
        cell(u, f"F{i}", src)
    u["A8"] = "Prueba: facturas y extractos de los mismos 3 meses que cuadren. Si cobras en otra divisa, añade el tipo de cambio de cada cobro."
    u.merge_cells("A8:F8")
    widths(u, {"A": 8, "B": 12, "C": 20, "D": 14, "E": 12, "F": 50})

    d = wb.create_sheet("Documentos")
    title(d, "Documentos · checklist (visado de residencia, nómadas digitales)", width=7)
    header(d, 4, ["Nº", "Documento", "Quién lo emite", "Apostilla", "Traducción", "Nota", "Estado"])
    for i, row in enumerate(DOCS, start=5):
        for j, v in enumerate(row, start=1):
            c = d.cell(row=i, column=j, value=v)
            c.border = BOX
            c.alignment = Alignment(wrap_text=True, vertical="top")
        d.cell(row=i, column=7).fill = INPUT
    last = 4 + len(DOCS)
    dv = DataValidation(type="list", formula1='"Tengo,Pedido,Falta,No aplica"')
    d.add_data_validation(dv)
    dv.add(f"G5:G{last}")
    d.conditional_formatting.add(f"G5:G{last}", FormulaRule(formula=['G5="Falta"'], fill=PatternFill("solid", fgColor="FDECEA")))
    d.conditional_formatting.add(f"G5:G{last}", FormulaRule(formula=['G5="Tengo"'], fill=PatternFill("solid", fgColor="E7F6F3")))
    cell(d, f"B{last + 2}", "Documentos que faltan", bold=True)
    cell(d, f"G{last + 2}", f'=COUNTIF(G5:G{last},"Falta")', CALC, "0", bold=True)
    widths(d, {"A": 5, "B": 60, "C": 20, "D": 14, "E": 14, "F": 30, "G": 12})

    c = wb.create_sheet("Costes")
    title(c, "Costes · año 1 y años siguientes (pon tus presupuestos en amarillo)", width=6)
    cell(c, "A3", "Tipo de cambio USD → EUR (pon el del día)")
    cell(c, "B3", 0.0, INPUT, "0.0000")
    header(c, 4, ["Concepto", "Año 1 (€)", "Cada año siguiente (€)", "Tipo", "Fuente", "Nota"])
    costes = [
        ("Visado nacional (emolumentos)", 110, 0, "Oficial", "vistos.mne.gov.pt", "No se devuelve si se deniega"),
        ("NIF con Bordr (150 $, incluye 12 meses de representación)", "=150*B3", 0, "Proveedor", "bordr.com/nif", "Pon el tipo de cambio en B3; gratis si lo haces tú"),
        ("Representación fiscal (150 $/año si la mantienes)", 0, "=150*B3", "Proveedor", "bordr.com/nif", "Al ser residente en Portugal suele dejar de hacer falta: confírmalo"),
        ("Apostilla de antecedentes", 0, 0, "Presupuesto", "Autoridad del país", ""),
        ("Traducciones (si el consulado las pide)", 0, 0, "Presupuesto", "Traductor", ""),
        ("Seguro (asistencia urgente y repatriación)", 0, 0, "Presupuesto", "Aseguradora", ""),
        ("Tasa de la AIMA (análisis + título)", 0, 0, "Oficial", "Tabla de tasas de la AIMA", "Confírmalo el día que pidas cita"),
        ("Contabilista certificado en Portugal", 0, 0, "Presupuesto", "OCC", "Independientes: IRS y Segurança Social"),
        ("Gestoría en España (baja y última renta)", 0, 0, "Presupuesto", "", ""),
        ("Segurança Social (independiente)", 0, 0, "Oficial", "Segurança Social", "Pregunta por la exención del primer año: confírmalo"),
    ]
    for i, (k, y1, y2, tipo, f, n) in enumerate(costes, start=5):
        c.cell(row=i, column=1, value=k).border = BOX
        for col, v in ((2, y1), (3, y2)):
            x = c.cell(row=i, column=col, value=v)
            x.number_format = EUR
            x.border = BOX
            if v == 0:
                x.fill = INPUT
            elif isinstance(v, str):
                x.fill = CALC
        for col, v in ((4, tipo), (5, f), (6, n)):
            c.cell(row=i, column=col, value=v).border = BOX
    end = 4 + len(costes)
    cell(c, f"A{end + 2}", "TOTAL", bold=True)
    cell(c, f"B{end + 2}", f"=SUM(B5:B{end})", CALC, EUR, bold=True)
    cell(c, f"C{end + 2}", f"=SUM(C5:C{end})", CALC, EUR, bold=True)
    cell(c, f"A{end + 3}", "Coste de 5 años (año 1 + 4 siguientes)")
    cell(c, f"B{end + 3}", f"=B{end + 2}+4*C{end + 2}", CALC, EUR, bold=True)
    widths(c, {"A": 56, "B": 14, "C": 20, "D": 12, "E": 24, "F": 50})

    k = wb.create_sheet("Cronograma")
    title(k, "Cronograma (se recalcula con tus fechas de Supuestos)", width=5)
    header(k, 4, ["Fecha", "Días respecto a la entrada", "Hito", "Dónde", "Detalle"])
    crono = [
        ("=Supuestos!C15-35", "NIF portugués", "Finanças / Bordr", "Antes del visado: alquiler y banco lo piden."),
        ("=Supuestos!C15-28", "Antecedentes apostillados y certificado de residencia fiscal", "Argentina / AEAT", "Con fecha reciente para la cita."),
        ("=Supuestos!C15-7", "Declaraciones de servicios de tus clientes", "Clientes", "Modelo en el zip."),
        ("=Supuestos!C15", "Cita en el consulado (110 €)", "Consulado de Portugal", "Carpeta en el orden del checklist."),
        ("=Supuestos!C16", "Visado emitido: 4 meses y 2 entradas", "Consulado", ""),
        ("=Supuestos!C17-1", "Baja de actividad en España (censo y RETA)", "AEAT / TGSS", "Últimas declaraciones trimestrales."),
        ("=Supuestos!C17", "Entrada en Portugal + pedir cita a la AIMA", "AIMA", "El mismo día. Guarda justificantes."),
        ("=Supuestos!C17+2", "NISS", "Segurança Social", "En línea."),
        ("=Supuestos!C17+9", "Domicilio en Finanças e início de atividade", "Finanças", ""),
        ("=Supuestos!C17+14", "Modelo 030 (cambio de domicilio al extranjero)", "AEAT", ""),
        ("=EDATE(Supuestos!C16,4)", "LÍMITE: fin del visado (AIMA pedida antes)", "AIMA", ""),
        ("=DATE(YEAR(Supuestos!C17)+1,1,15)", "LÍMITE: inscripción IFICI (si encajas)", "Portal das Finanças", ""),
    ]
    for i, (f, h, q, det) in enumerate(crono, start=5):
        x = k.cell(row=i, column=1, value=f)
        x.number_format = DATE
        x.fill = CALC
        x.border = BOX
        y = k.cell(row=i, column=2, value=f"=A{i}-Supuestos!$C$17")
        y.number_format = '+0;-0;0'
        y.border = BOX
        for col, v in ((3, h), (4, q), (5, det)):
            z = k.cell(row=i, column=col, value=v)
            z.border = BOX
            z.alignment = Alignment(wrap_text=True, vertical="top")
    k.conditional_formatting.add("A5:E16", FormulaRule(formula=['ISNUMBER(SEARCH("LÍMITE",$C5))'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(bold=True, color="B3261E")))
    widths(k, {"A": 13, "B": 14, "C": 50, "D": 22, "E": 44})

    q = wb.create_sheet("IFICI")
    title(q, "Test IFICI orientativo · art. 58-A EBF (folleto de la AT)", width=4)
    preguntas = [
        (4, "¿Te haces residente fiscal en Portugal este año? (Sí/No)", "Sí"),
        (5, "¿Residente en Portugal en alguno de los 5 años anteriores? (Sí/No)", "No"),
        (6, "¿Has tenido NHR, Programa Regressar o IFICI antes? (Sí/No)", "No"),
        (7, "Titulación (Doctorado / Licenciatura o máster / Otra)", "Licenciatura o máster"),
        (8, "Años de experiencia profesional comprobada", 6),
        (9, "¿Profesión del anexo I (p. ej. CPP 25 especialistas TIC)? (Sí/No)", "Sí"),
        (10, "¿Te paga una entidad elegible en Portugal? (Ninguna / Empresa CAE anexo II que exporta ≥ 50 % / Startup certificada / Universidad o centro de I+D / Empresa con SIFIDE)", "Ninguna"),
    ]
    for r, kx, v in preguntas:
        cell(q, f"B{r}", kx)
        q[f"B{r}"].alignment = Alignment(wrap_text=True)
        cell(q, f"C{r}", v, INPUT)
    cell(q, "B12", "Condiciones generales", bold=True)
    cell(q, "C12", '=IF(AND(C4="Sí",C5="No",C6="No"),"✓ Cumples","✕ No cumples")', CALC, bold=True)
    cell(q, "B13", "Cualificación (doctorado, o licenciatura/máster + 3 años)", bold=True)
    cell(q, "C13", '=IF(OR(C7="Doctorado",AND(C7="Licenciatura o máster",C8>=3)),"✓ Cumples","✕ No cumples")', CALC, bold=True)
    cell(q, "B14", "Entidad elegible", bold=True)
    cell(q, "C14", '=IF(C10="Ninguna","✕ Falta entidad elegible","✓ Hay entidad: la verifica su organismo")', CALC, bold=True)
    cell(q, "B15", "RESULTADO ORIENTATIVO", bold=True)
    cell(q, "C15", '=IF(AND(LEFT(C12,1)="✓",LEFT(C13,1)="✓",LEFT(C14,1)="✓"),"Podrías encajar: confírmalo con un profesional","No encajas hoy")', CALC, bold=True)
    cell(q, "B16", "Fecha límite de inscripción", bold=True)
    cell(q, "C16", "=Supuestos!C21", CALC, DATE)
    q["B18"] = "IFICI: 20 % sobre rendimientos netos de categorías A y B obtenidos en Portugal en actividades elegibles, 10 años; rentas extranjeras de categorías A, B, E, F y G en general exentas; 35 % si las paga una entidad de un territorio con régimen claramente más favorable. Inscripción en el Portal das Finanças hasta el 15 de enero del año siguiente; tarde, sólo desde el año de la inscripción. Profesiones del anexo I: la empresa confirma en su Portal hasta el 15 de marzo. No es asesoramiento."
    q["B18"].alignment = Alignment(wrap_text=True)
    q.merge_cells("B18:C18")
    q.row_dimensions[18].height = 90
    for r in range(4, 11):
        q.row_dimensions[r].height = 30
    q.row_dimensions[10].height = 58
    widths(q, {"A": 3, "B": 66, "C": 46})

    a = wb.create_sheet("Alternativas")
    title(a, "Alternativas · matriz ponderada (pesos tuyos; puntuaciones 1–5 del caso, no un ranking)", width=5)
    header(a, 4, ["Criterio", "Peso", "Portugal · D8", "Quedarse en España", "Malta · Nomad Residence Permit"])
    for i, (kx, w, *sc) in enumerate(ALT_CRIT, start=5):
        for j, v in enumerate([kx, w, *sc], start=1):
            x = a.cell(row=i, column=j, value=v)
            x.border = BOX
            if j > 1:
                x.fill = INPUT
    endc = 4 + len(ALT_CRIT)
    cell(a, f"A{endc + 1}", "Suma de pesos", bold=True)
    cell(a, f"B{endc + 1}", f"=SUM(B5:B{endc})", CALC, "0", bold=True)
    cell(a, f"A{endc + 2}", "TOTAL (0–100)", bold=True)
    for col in "CDE":
        cell(a, f"{col}{endc + 2}", f"=ROUND(SUMPRODUCT($B$5:$B${endc},{col}5:{col}{endc})/5,0)", CALC, "0", bold=True)
    widths(a, {"A": 52, "B": 8, "C": 16, "D": 20, "E": 30})

    f = wb.create_sheet("Fuentes")
    title(f, f"Fuentes (comprobadas el {VERIFIED})", width=3)
    header(f, 4, ["Fuente", "URL", "Comprobada"])
    for i, (n, url) in enumerate(FUENTES, start=5):
        f.cell(row=i, column=1, value=n).border = BOX
        x = f.cell(row=i, column=2, value=url)
        x.hyperlink = url
        x.font = Font(color="0B4F8A", underline="single")
        f.cell(row=i, column=3, value=VERIFIED).border = BOX
    widths(f, {"A": 62, "B": 100, "C": 13})
    wb.save(OUT / "costes-plazos-portugal-d8.xlsx")


def doc_base(t):
    doc = Document()
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(10.5)
    h = doc.add_heading(t, level=0)
    for r in h.runs:
        r.font.color.rgb = RGBColor(0x06, 0x4E, 0x3B)
    p = doc.add_paragraph(AVISO)
    p.runs[0].italic = True
    return doc


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def table(doc, head, rows):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Light Grid Accent 6"
    for i, h in enumerate(head):
        t.rows[0].cells[i].text = h
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = str(v)
    doc.add_paragraph()


def build_guide():
    doc = doc_base("Guía senior · Visado D8 de Portugal e IFICI")
    doc.add_heading("1. En una página", level=1)
    bullets(doc, [
        "Con pasaporte de la UE/EEE o Suiza no necesitas el D8: libre circulación y, a partir de 3 meses, certificado de registro de ciudadano de la UE en la Câmara Municipal.",
        "Sin él: visado de estada temporal para trabajo remoto (menos de 1 año, entradas múltiples) o visado de residencia (4 meses, 2 entradas; en ese plazo pides la residencia a la AIMA).",
        "Umbral: ingresos medios de los 3 últimos meses ≥ 4 × RMMG. 2026: 920 € → 3.680 €/mes. 2027: 970 € anunciados (3.880 €), sin decreto-ley publicado a 05/12/2026.",
        "Emolumentos del visado nacional: 110 € (vistos.mne.gov.pt).",
        "IFICI: 20 % durante 10 años para actividades y entidades elegibles. Un freelance con clientes extranjeros normalmente no encaja.",
    ])
    doc.add_heading("2. Documentos (checklist oficial)", level=1)
    table(doc, ["Documento", "Quién", "Apostilla", "Nota"], [(r[1], r[2], r[3], r[5]) for r in DOCS])
    bullets(doc, [
        "El consulado puede pedir otros documentos y suspende el análisis hasta que los entregues (declaración del checklist).",
        "Si lo pides fuera de tu país de nacionalidad, prueba de tu situación regular allí con validez posterior al fin del visado.",
    ])
    doc.add_heading("3. NIF y NISS", level=1)
    bullets(doc, [
        "NIF: oficina de Finanças, e-balcão del Portal das Finanças a través de un representante, o un servicio. Bordr publica 150 $ con 12 meses de representación fiscal y después 150 $/año.",
        "La AT indica que al atribuir el NIF a un extranjero no residente no es obligatorio designar representante fiscal; puede ser obligatorio si estableces una relación tributaria (o adherirte a las notificaciones electrónicas). Compara antes de pagar.",
        "NISS: en línea en la web de la Segurança Social. Necesario para el alta como trabajador independiente.",
    ])
    doc.add_heading("4. AIMA y la realidad de los plazos", level=1)
    bullets(doc, [
        "Pide la cita por los canales oficiales de la AIMA el mismo día que entras, como titular de visado consular.",
        "La AIMA ha acumulado retrasos en citas y tarjetas; los plazos varían. La ley prevé un plazo de decisión, pero la práctica no siempre lo cumple.",
        "Guarda capturas, correos y justificantes de haber pedido la cita dentro de la validez del visado.",
        "Tasas: la AIMA actualizó su tabla en 2026. Consulta la vigente el día de tu cita.",
        "Duración y renovación de la autorización: confírmalas en tu resolución y en la Lei 23/2007 consolidada.",
    ])
    doc.add_heading("5. Residencia fiscal y convenio España–Portugal", level=1)
    bullets(doc, [
        "Portugal (art. 16 CIRS): más de 183 días en cualquier periodo de 12 meses que empiece o acabe en el año, o vivienda que haga suponer residencia habitual. Residente desde el primer día de estancia.",
        "España (art. 9 LIRPF): más de 183 días en el año natural o centro de intereses económicos aquí. España no parte el año.",
        "Convenio de 26-10-1993 (BOE-A-1995-24001): si los dos países te consideran residente, vivienda permanente → centro de intereses vitales → estancia habitual → nacionalidad → acuerdo entre Estados.",
        "Caso: sale el 01/03/2027 (59 días en España ese año) y mueve vivienda, actividad y cuentas. Pide el certificado de residencia fiscal portugués.",
        "Si te mudas después del 2 de julio, probablemente serás residente en los dos países ese año: planifícalo con asesoría.",
    ])
    doc.add_heading("6. Salir de España", level=1)
    bullets(doc, [
        "Baja de actividad en el censo (modelo 036/037) y en el RETA.",
        "Modelo 030: cambio de domicilio al extranjero.",
        "Renta del año anterior (en el que eras residente) en la campaña habitual.",
        "Pruebas de salida: fin del alquiler en España, contrato en Portugal, certificado de residencia fiscal.",
    ])
    doc.add_heading("7. IFICI (art. 58-A EBF)", level=1)
    bullets(doc, [
        "20 % sobre rendimientos netos de las categorías A y B obtenidos en Portugal en actividades elegibles, durante 10 años consecutivos.",
        "Rentas obtenidas en el extranjero (A, B, E, F y G): en general exentas; 35 % si las paga una entidad de un territorio con régimen claramente más favorable.",
        "Condiciones: hacerte residente ese año, no haberlo sido en los 5 anteriores, no haber tenido NHR ni Programa Regressar ni IFICI antes.",
        "Vías y entidades (Portaria 352/2024/1): docencia e investigación (FCT); centros tecnológicos y beneficios contractuales (AICEP); profesiones altamente cualificadas del anexo I en empresas con beneficios del RFAI o con CAE del anexo II que exporten ≥ 50 % (AT); actividades relevantes reconocidas por AICEP/IAPMEI; I+D con SIFIDE (ANI); startups certificadas (Startup Portugal).",
        "Anexo I incluye, entre otros: 112, 12, 13 (salvo 1349), 21 (salvo 216), 2163.1, 221, 231 y 25 (TIC). Requiere doctorado, o licenciatura/máster + 3 años de experiencia.",
        "Inscripción: Portal das Finanças › Benefícios Fiscais › Inscrição no IFICI, hasta el 15 de enero del año siguiente al de residencia. Tarde: sólo desde el año de inscripción.",
        "Quien tenga IFICI desde 2025 no puede tener IRS Jovem (nota del folleto de la AT).",
        "Caso: freelance con clientes extranjeros → no encaja hoy. Encajaría con contrato como especialista TIC en una empresa portuguesa elegible o en una startup certificada.",
    ])
    doc.add_heading("8. Pros, contras y cuándo no conviene", level=1)
    table(doc, ["Pros", "Contras"], [
        ("Umbral asumible (4 × RMMG)", "Plazos de la AIMA largos e imprevisibles"),
        ("Vía clara para freelance y empleados de fuera", "IFICI no cubre al freelance típico"),
        ("Horario y cercanía con España", "La RMMG sube cada año: el umbral también"),
        ("Residencia que lleva a larga duración", "Burocracia doble el año del cambio (ES + PT)"),
    ])
    bullets(doc, [
        "No conviene si tienes pasaporte UE: usa la libre circulación.",
        "No conviene elegir Portugal sólo por un régimen fiscal que no te aplica.",
        "Cuidado si tus ingresos están justo en el umbral: un mes flojo te deja fuera.",
    ])
    doc.add_heading("9. Preguntas para tu abogado en Portugal", level=1)
    bullets(doc, [
        "¿Qué consulado me corresponde y qué documentos añade a su checklist?",
        "¿Mis contratos y declaraciones de clientes bastan como prueba de trabajo remoto?",
        "¿Qué hago si la cita de la AIMA llega después de que caduque el visado?",
        "¿Cuánto dura mi autorización y cuándo y cómo renuevo?",
        "Precio cerrado: ¿incluye visado, AIMA, requerimientos y renovación?",
    ])
    doc.add_heading("10. Preguntas para tu asesoría (Portugal y España)", level=1)
    bullets(doc, [
        "¿Encajo en alguna vía del IFICI? ¿Y en IRS Jovem si tengo edad para ello?",
        "Régimen simplificado de independiente: coeficientes, IVA y retenciones con clientes extranjeros.",
        "Exención de cotización del primer año en la Segurança Social: ¿me aplica?",
        "España: baja, modelo 030 y última renta. ¿Algún riesgo de seguir siendo residente aquí?",
        "Convenio: ¿qué documento pido para probar mi residencia en Portugal ante la AEAT?",
    ])
    doc.add_heading("Fuentes", level=1)
    for n, url in FUENTES:
        doc.add_paragraph(f"{n}: {url}", style="List Bullet")
    doc.add_paragraph(f"Comprobadas el {VERIFIED}.")
    doc.save(OUT / "guia-senior-portugal-d8.docx")


DECL_CLIENTE = """[Papel con membrete del cliente]

DECLARACIÓN DE SERVICIOS PRESTADOS / SERVICE DECLARATION

[Empresa cliente], con domicilio en [país], declara que [nombre del profesional], pasaporte [número], presta servicios de [descripción] como profesional independiente desde el [fecha], de forma íntegramente remota, por un importe medio mensual de [importe] € en los últimos 3 meses, y que la relación continúa vigente.

[Empresa] does not have an establishment in Portugal and has no objection to these services being provided remotely from Portugal.

[Lugar, fecha, nombre, cargo y firma]"""

CARTA_CONSULADO = """Ao Consulado de Portugal em [cidade]

Assunto: Pedido de visto de residência para o exercício de atividade profissional prestada de forma remota

[Nome], nacional de [país], passaporte [número], residente em [cidade, país] com [título de residência], vem requerer o visto de residência para atividade profissional remota.

Índice de documentos:
01 Formulário · 02 Fotografias · 03 Passaporte · 04 Título de residência · 05 Seguro · 06 Registo criminal apostilado · 07 Contratos de prestação de serviços · 08 Rendimentos dos últimos 3 meses (média [importe] €, ≥ 4 × RMMG) · 09 Residência fiscal · 10 Alojamento

[Local, data e assinatura]"""

MEDIOS = """DECLARACIÓN DE MEDIOS Y ALOJAMIENTO

D./D.ª [nombre], pasaporte [número], declara que:
1. Dispone de ingresos medios de [importe] €/mes en los últimos 3 meses (se adjuntan facturas y extractos).
2. Dispone de ahorros por importe de [importe] € (se adjunta certificado bancario).
3. Su alojamiento en Portugal será [dirección / reserva / contrato] desde el [fecha].

[Lugar, fecha y firma]"""

BANCO = """A [banco]

Solicito un certificado sellado con los movimientos de [mes 1], [mes 2] y [mes 3] de la cuenta [últimos 4 dígitos], a nombre de [titular], identificando los cobros de [clientes]. Es para un visado de Portugal.

[Nombre, fecha y firma]"""

PODER_NIF = """PROCURAÇÃO / PODER (para pedir el NIF)

[Nome], passaporte [número], residente em [morada], constitui seu procurador [nome do representante], NIF [número], a quem confere poderes para, junto da Autoridade Tributária e Aduaneira, requerer a atribuição de número de identificação fiscal, receber a respetiva senha e praticar os atos necessários.

[Local, data e assinatura]
Nota: comprueba con el representante si necesita firma reconocida o apostilla."""

LLEGADA = """CHECKLIST DE LLEGADA (primeras 3 semanas)

[ ] Día 1: pedir cita a la AIMA por los canales oficiales (captura del justificante).
[ ] Día 2–3: NISS en línea.
[ ] Semana 1: domicilio en Finanças e início de atividade (independiente).
[ ] Semana 1: cuenta bancaria en Portugal con NIF y contrato de alquiler.
[ ] Semana 2: España, modelo 030 y baja si no lo hiciste antes.
[ ] Semana 3: pide el certificado de residencia fiscal cuando conste tu residencia.
[ ] Calendario: fin del visado, IRS, 15 de enero (IFICI, si encajas)."""

LEEME = f"""# Documentos modelo · visado D8 de Portugal

{AVISO}

{MODELO}

- 01-declaracion-servicios-cliente.docx (ES/EN)
- 02-carta-consulado.docx (PT)
- 03-declaracion-medios-alojamiento.docx
- 04-carta-banco.docx
- 05-poder-nif.docx (PT)
- 06-checklist-llegada.docx
- checklist-apostillas.md
"""


def docx_bytes(t, body):
    doc = Document()
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(11)
    p = doc.add_paragraph(MODELO)
    p.runs[0].italic = True
    p.runs[0].font.color.rgb = RGBColor(0xB3, 0x26, 0x1E)
    doc.add_heading(t, level=1)
    for para in body.split("\n\n"):
        doc.add_paragraph(para)
    bio = io.BytesIO()
    doc.save(bio)
    return bio.getvalue()


def build_zip():
    items = [
        ("01-declaracion-servicios-cliente.docx", "Declaración de servicios del cliente", DECL_CLIENTE),
        ("02-carta-consulado.docx", "Carta de presentación al consulado", CARTA_CONSULADO),
        ("03-declaracion-medios-alojamiento.docx", "Declaración de medios y alojamiento", MEDIOS),
        ("04-carta-banco.docx", "Carta al banco", BANCO),
        ("05-poder-nif.docx", "Poder para pedir el NIF", PODER_NIF),
        ("06-checklist-llegada.docx", "Checklist de llegada", LLEGADA),
    ]
    md = "# Checklist de apostillas\n\n" + AVISO + "\n\n| Nº | Documento | Apostilla | Traducción | Nota |\n|---|---|---|---|---|\n" + "\n".join(f"| {r[0]} | {r[1]} | {r[3]} | {r[4]} | {r[5]} |" for r in DOCS) + "\n"
    with zipfile.ZipFile(OUT / "documentos-modelo-portugal-d8.zip", "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.md", LEEME)
        z.writestr("checklist-apostillas.md", md)
        for name, t, body in items:
            z.writestr(name, docx_bytes(t, body))


def build_csv():
    with open(OUT / "checklist-documentacion-portugal.csv", "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.writer(fh)
        w.writerow(["Nº", "Documento", "Quién lo emite", "Apostilla", "Traducción", "Nota", "Estado (caso)"])
        w.writerows(DOCS)


def esc(s):
    return s.replace("\\", "\\\\").replace(",", "\\,").replace(";", "\\;").replace("\n", "\\n")


def build_calendar():
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE portugal-d8//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Portugal D8 · obligaciones (caso de ejemplo)"]
    rows = []
    for i, (d, t, det, av) in enumerate(hitos()):
        lines += [
            "BEGIN:VEVENT",
            f"UID:axr-pt-d8-{i}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"DTEND;VALUE=DATE:{d + dt.timedelta(days=1):%Y%m%d}",
            f"SUMMARY:{esc(t)}",
            f"DESCRIPTION:{esc(det + ' · Caso de ejemplo: cambia las fechas por las tuyas. Información general.')}",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{esc(t)}",
            f"TRIGGER:-P{av}D",
            "END:VALARM",
            "END:VEVENT",
        ]
        rows.append((d.strftime("%d/%m/%Y"), t, det, f"{av} día{'s' if av != 1 else ''} antes"))
    lines.append("END:VCALENDAR")
    (OUT / "calendario-obligaciones-portugal.ics").write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    with open(OUT / "calendario-obligaciones-portugal.csv", "w", newline="", encoding="utf-8-sig") as fh:
        w = csv.writer(fh)
        w.writerow(["Fecha (caso)", "Obligación", "Detalle", "Aviso"])
        w.writerows(rows)


PROMPTS = f"""# Prompts · visado D8 de Portugal e IFICI

{AVISO}

La IA ordena y prepara preguntas; no sustituye a profesionales. Quita números de pasaporte, cuentas y direcciones antes de pegar.

## 1. Revisión del expediente D8

Revisa mi expediente de visado de residencia D8 (Portugal, trabajo remoto) antes de ir al consulado. No me des asesoramiento jurídico: señala huecos.

DATOS
- Nacionalidad: [ ]  País donde lo pido y mi situación allí: [ ]
- Trabajo: [empleado de empresa extranjera / freelance con clientes extranjeros]
- Ingresos de los 3 últimos meses: [mes 1] [mes 2] [mes 3]  RMMG vigente: [ ]
- Seguro: [ ]  Antecedentes: [país, fecha, apostilla]  NIF: [sí/no]

PEGO: la lista de documentos que llevo.

PIDO
1. Documento por documento, si cubre lo que pide el checklist del consulado.
2. Qué falta o puede caducar antes de la cita.
3. Qué llevar a la cita de la AIMA después.
4. 6 preguntas para un abogado de inmigración en Portugal.

## 2. Test IFICI para tu asesor

Actúa como preparador de una consulta con un contabilista certificado o advogado fiscal en Portugal sobre el IFICI (art. 58-A del EBF y Portaria 352/2024/1). No me des asesoramiento: ayúdame a ver si encajo y qué preguntar.

MIS DATOS
- Año en que me haré residente fiscal en Portugal: [ ]
- ¿Residente en Portugal en los 5 años anteriores?: [ ]
- ¿NHR o Programa Regressar?: [ ]
- Titulación (nivel EQF) y años de experiencia: [ ]
- Profesión (código CPP si lo sé): [ ]
- Quién me paga y dónde está: [ ]

PIDO
1. Qué alínea del art. 58-A.1 podría aplicarme y qué entidad la verifica.
2. Si mis ingresos de clientes extranjeros como freelance entran o no, y por qué.
3. Fecha límite de inscripción y qué pasa si la paso.
4. Alternativas si no encajo y sus incompatibilidades.
5. Riesgos con España: residencia el año del cambio y convenio España–Portugal.

## 3. Plan de salida de España

Soy [nacionalidad], vivo en [ciudad] con [tipo de residencia] y soy [autónomo/empleado]. Me mudo a Portugal el [fecha]. Hazme una lista ordenada de trámites en España (censo, Seguridad Social, modelo 030, últimas declaraciones, renta del año anterior, banco, alquiler) con la fecha recomendada de cada uno y qué pruebas guardar de mi salida. No inventes plazos: si no estás seguro, dime que lo confirme con la AEAT o mi gestoría.

## 4. Responder a un requerimiento (consulado o AIMA)

Pego el texto del requerimiento (sin datos personales). Ayúdame a entender qué piden y el plazo, listar los documentos que lo cubren y redactar una respuesta breve y numerada en portugués con índice de anexos.
"""


def build_prompts():
    (OUT / "prompts-portugal-d8.md").write_text(PROMPTS, encoding="utf-8")


if __name__ == "__main__":
    build_xlsx()
    build_guide()
    build_zip()
    build_csv()
    build_calendar()
    build_prompts()
    print("Alternativas (PT, ES, MT):", alt_totals())
    for p in sorted(OUT.iterdir()):
        print(f"{p.stat().st_size:>8}  {p.name}")
