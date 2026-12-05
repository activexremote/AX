#!/usr/bin/env python3
"""
Challenge 66 · Estonia: OÜ 100 % online con e-Residency (PRO · línea Global)

Genera los descargables en private/challenges/estonia-ou/:

  costes-plazos-ferraz-labs-ou.xlsx     Triaje, costes año 1 y siguientes, impuesto 22/78,
                                        cronograma día a día, comparativa ponderada y fuentes
  guia-senior-estonia-ou.docx           Guía de asesor senior (requisitos, pasos, riesgos, España…)
  modelos-documentos-estonia-ou.zip     6 modelos editables (docx) + checklist de documentación
  calendario-obligaciones-estonia.ics   Días 10 y 20 de cada mes de 2027 y 30 de junio de 2028
  calendario-obligaciones-estonia.csv   Las mismas fechas con obligación, responsable y fuente
  prompts-revision-estonia-ou.md        Prompts de triaje, proveedor, documentos y asesor

Ejecuta:  python3 scripts/challenges/estonia-ou/build.py

El caso (Daniel Ferraz, Ferraz Labs OÜ, Nordwerk GmbH, Kanaal BV) es INVENTADO.
Datos comprobados en fuentes oficiales y en las páginas de precios de los
proveedores el 4 dic. 2026. No es asesoramiento legal ni fiscal.
"""
from __future__ import annotations

import csv
import io
import zipfile
from datetime import date
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, ColorScaleRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "estonia-ou"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
AVISO = (
    "Caso ficticio (Daniel Ferraz, Ferraz Labs OÜ). Información general comprobada en fuentes oficiales el "
    + VERIFIED
    + ". No es asesoramiento legal ni fiscal: confirma tu caso con un asesor fiscal colegiado de tu país de "
    "residencia y con un profesional en Estonia."
)

SOURCES = [
    ("e-Residency: solicitud 150 €, verificación ~30 días, entrega 2–5 semanas", "https://www.e-resident.gov.ee/become-an-e-resident/"),
    ("e-Residency: puntos de recogida (Madrid, Barcelona, Buenos Aires, Ciudad de México, São Paulo…)", "https://www.e-resident.gov.ee/pick-up-locations/"),
    ("Registro de la empresa: tasa 265 €, persona de contacto 200–400 €/año, plazos", "https://www.e-resident.gov.ee/start-a-company/"),
    ("Portal del registro mercantil (e-Business Register / Company Registration Portal)", "https://ariregister.rik.ee/eng"),
    ("Capital mínimo de la OÜ 0,01 € desde el 1 feb. 2023 y responsabilidad hasta 2.500 €", "https://learn.e-resident.gov.ee/hc/en-us/articles/360000798017"),
    ("EMTA: impuesto sobre beneficios distribuidos 22/78 desde el 1 ene. 2025; fin del 14/86", "https://www.emta.ee/en/node/488"),
    ("EMTA: IVA general 24 % desde el 1 jul. 2025", "https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax"),
    ("EMTA: alta obligatoria en IVA al superar 40.000 € (3 días hábiles)", "https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/registration-vat-payer/obligation-register-taxable-person"),
    ("Ley 27/2014 del Impuesto sobre Sociedades (España): art. 8 residencia y art. 100 transparencia fiscal internacional", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("Convenios de doble imposición firmados por España (Estonia incluida)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI_Alfa.aspx"),
    ("Xolo Leap: planes, incluidos, extras y promoción hasta el 31 ene. 2027", "https://www.xolo.io/zz-en/pricing"),
    ("1Office Start: 315 € y 195 €/año + IVA", "https://1office.co/estonia/product/start-a-company-in-estonia-online-eresident/"),
    ("LHV: tarifas de empresa con socios no residentes", "https://www.lhv.ee/en/price-list"),
    ("Wise Business: comisión única de 60 €", "https://wise.com/es/pricing/business"),
]

# ── Estilos ───────────────────────────────────────────────
INK = "161326"
VIOLET = "5B4BF5"
F_TITLE = Font(name="Calibri", size=16, bold=True, color=INK)
F_H = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_B = Font(name="Calibri", size=11, bold=True, color=INK)
F_N = Font(name="Calibri", size=11, color=INK)
F_S = Font(name="Calibri", size=9, italic=True, color="6C6880")
FILL_H = PatternFill("solid", fgColor=VIOLET)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_CALC = PatternFill("solid", fgColor="EEF0FF")
FILL_TOT = PatternFill("solid", fgColor="DCEFD9")
THIN = Side(style="thin", color="DADCE0")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
WRAP = Alignment(wrap_text=True, vertical="top")


def head(ws, row, labels):
    for i, l in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=l)
        c.font, c.fill, c.border = F_H, FILL_H, BOX
        c.alignment = Alignment(vertical="center", wrap_text=True)


def put(ws, ref, value, font=F_N, fill=None, fmt=None, wrap=False):
    c = ws[ref]
    c.value = value
    c.font = font
    c.border = BOX
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if wrap:
        c.alignment = WRAP
    return c


def title(ws, text, sub=AVISO):
    ws["A1"].value = text
    ws["A1"].font = F_TITLE
    ws["A2"].value = sub
    ws["A2"].font = F_S


def widths(ws, ws_w):
    for col, w in ws_w.items():
        ws.column_dimensions[col].width = w


def build_xlsx() -> Path:
    wb = Workbook()

    # Instrucciones
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Estonia OÜ · costes, plazos y triaje (45 MIN CHALLENGE PRO)")
    lines = [
        "Celdas amarillas = tus datos. Celdas lila = fórmulas: no las borres.",
        "1. Triaje: responde las 8 preguntas. Si el semáforo (B14) sale ROJO, para y habla con tu asesor antes de pagar nada.",
        "2. Costes: pon tus presupuestos. E10 = total del año 1, F10 = cada año siguiente (sin IVA).",
        "3. Impuesto: escribe en B4 el dividendo neto. B5 = impuesto de la OÜ (22/78).",
        "4. Cronograma: escribe en B4 la fecha en que solicitas la e-Residency; el resto de fechas se calcula.",
        "5. Comparativa: ajusta pesos (suman 100) y notas 1–5 de cada alternativa.",
        "6. Fuentes: abre cada enlace y vuelve a comprobar las cifras antes de decidir.",
        "",
        "Lo que NO hace esta hoja: decidir dónde tributas. Eso depende de tu residencia, de desde dónde diriges la OÜ y del convenio.",
    ]
    for i, l in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=l).font = F_B if i == 4 else F_N
    widths(ws, {"A": 120})

    # Triaje
    ws = wb.create_sheet("Triaje")
    title(ws, "Triaje: ¿te sirve una OÜ? (caso de Daniel, ficticio)")
    head(ws, 3, ["Pregunta", "Tu respuesta", "Por qué importa"])
    q = [
        ("País de residencia fiscal", "Argentina (Buenos Aires)", "Tu país grava tu renta mundial y puede tener normas CFC"),
        ("Días al año en ese país", 330, "Más de 183 días suele implicar residencia (según cada ley)"),
        ("Centro de intereses (casa, familia, cuentas)", "Argentina", "Criterio de residencia y de desempate en los convenios"),
        ("¿Vives en España? (Sí/No)", "No", "Si es Sí: la OÜ puede ser residente en España (art. 8 Ley 27/2014)"),
        ("Desde dónde se dirige la OÜ (quién decide, firma y maneja la cuenta)", "Buenos Aires", "Sede de dirección efectiva"),
        ("Clientes", "B2B · Alemania y Países Bajos", "IVA: inversión del sujeto pasivo en servicios B2B UE"),
        ("¿Tu asesor de tu país lo ha revisado por escrito? (Sí/No)", "Sí", "Sin esto, no hay ámbar: es rojo"),
        ("¿Vives en Estonia? (Sí/No)", "No", "Si es Sí: es el caso para el que está pensada"),
    ]
    for r, (a, b, c) in enumerate(q, start=4):
        put(ws, f"A{r}", a, wrap=True)
        put(ws, f"B{r}", b, fill=FILL_IN)
        put(ws, f"C{r}", c, font=F_S, wrap=True)
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    ws.add_data_validation(dv)
    for ref in ("B7", "B10", "B11"):
        dv.add(ref)
    put(ws, "A14", "Semáforo", font=F_B)
    put(ws, "B14", '=IF(B11="Sí","VERDE",IF(B7="Sí","ROJO",IF(B10="Sí","ÁMBAR","ROJO")))', font=F_B, fill=FILL_CALC)
    put(ws, "C14", '=IF(B14="ROJO","Para: habla con tu asesor antes de pagar nada",IF(B14="ÁMBAR","Sigue con el informe escrito de tu asesor","Sigue"))', fill=FILL_CALC, wrap=True)
    ws.conditional_formatting.add("B14", CellIsRule(operator="equal", formula=['"ROJO"'], fill=PatternFill("solid", fgColor="F8D7D3")))
    ws.conditional_formatting.add("B14", CellIsRule(operator="equal", formula=['"ÁMBAR"'], fill=PatternFill("solid", fgColor="FDF3C4")))
    ws.conditional_formatting.add("B14", CellIsRule(operator="equal", formula=['"VERDE"'], fill=PatternFill("solid", fgColor="BFE5C6")))
    widths(ws, {"A": 58, "B": 34, "C": 66})

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Costes del año 1 y de cada año siguiente (EUR, sin IVA)")
    head(ws, 3, ["Concepto", "Tipo", "Importe", "Unidades año 1", "Total año 1", "Año siguiente", "Fuente / nota"])
    rows = [
        ("e-Residency (tasa estatal, por persona)", "Única", 150, 1, "e-resident.gov.ee"),
        ("Tasa estatal de registro de la OÜ", "Única", 265, 0, "265 € · la cubre Xolo (promoción hasta el 31 ene. 2027). Si eliges otro proveedor, pon 1"),
        ("Xolo Leap Standard (domicilio, contacto, contabilidad, informe anual)", "Mensual", 99, 10, "xolo.io/zz-en/pricing · 12 meses − 2 gratis de la promoción; + IVA 24 %"),
        ("Wise Business · apertura", "Única", 60, 1, "wise.com/es/pricing/business"),
        ("Asesoría fiscal en tu país de residencia", "Anual", 1200, 1, "ILUSTRATIVO: pide tu presupuesto"),
        ("Lector de tarjetas", "Única", 0, 1, "Pon el precio del lector que compres"),
    ]
    for r, (k, tipo, imp, u, src) in enumerate(rows, start=4):
        put(ws, f"A{r}", k, wrap=True)
        put(ws, f"B{r}", tipo, fill=FILL_IN)
        put(ws, f"C{r}", imp, fill=FILL_IN, fmt=EUR0)
        put(ws, f"D{r}", u, fill=FILL_IN)
        put(ws, f"E{r}", f"=C{r}*D{r}", fill=FILL_CALC, fmt=EUR0)
        put(ws, f"F{r}", f'=IF(B{r}="Mensual",C{r}*12,IF(B{r}="Anual",C{r},0))', fill=FILL_CALC, fmt=EUR0)
        put(ws, f"G{r}", src, font=F_S, wrap=True)
    tdv = DataValidation(type="list", formula1='"Única,Mensual,Anual"')
    ws.add_data_validation(tdv)
    tdv.add("B4:B9")
    put(ws, "A10", "TOTAL", font=F_B, fill=FILL_TOT)
    put(ws, "E10", "=SUM(E4:E9)", font=F_B, fill=FILL_TOT, fmt=EUR0)
    put(ws, "F10", "=SUM(F4:F9)", font=F_B, fill=FILL_TOT, fmt=EUR0)
    put(ws, "A12", "IVA estonio de Xolo (24 %), deducible si la OÜ está registrada en IVA", font=F_S)
    put(ws, "E12", "=E6*0.24", fill=FILL_CALC, fmt=EUR)
    put(ws, "F12", "=F6*0.24", fill=FILL_CALC, fmt=EUR)
    put(ws, "A13", "Capital social aportado (no es un gasto: es dinero de la OÜ)", font=F_S)
    put(ws, "E13", 2500, fill=FILL_IN, fmt=EUR0)
    put(ws, "A15", "Extras publicados por Xolo si los necesitas: informe anual urgente o con retraso 200 € · corrección de informe 200 € · corrección de TSD/IVA 100 € · ayuda en auditoría 60 €/h · liquidación 499 €.", font=F_S)
    widths(ws, {"A": 62, "B": 12, "C": 12, "D": 15, "E": 14, "F": 15, "G": 70})

    # Impuesto
    ws = wb.create_sheet("Impuesto")
    title(ws, "Impuesto de sociedades estonio: 0 % si retienes, 22/78 si repartes")
    head(ws, 3, ["Concepto", "Importe", "Nota"])
    data = [
        ("Dividendo neto que quieres repartir", 30000, "Celda de entrada", FILL_IN, EUR),
        ("Impuesto de la OÜ (22/78 del neto)", "=ROUND(B4*22/78,2)", "emta.ee · desde el 1 ene. 2025", FILL_CALC, EUR),
        ("Bruto que sale de la OÜ", "=B4+B5", "", FILL_CALC, EUR),
        ("Tipo efectivo sobre el bruto", "=B5/B6", "Debe dar 22 %", FILL_CALC, "0.00%"),
        ("", None, "", None, None),
        ("Ingresos del año 1", 96000, "Caso ficticio", FILL_IN, EUR0),
        ("Gastos del año 1", 18000, "Incluye el coste de la hoja Costes", FILL_IN, EUR0),
        ("Beneficio del año 1", "=B9-B10", "", FILL_CALC, EUR0),
        ("Impuesto de la OÜ si no reparte nada", 0, "Beneficio retenido y reinvertido: 0 %", FILL_CALC, EUR0),
        ("Beneficio que queda tras repartir el dividendo", "=B11-B6", "Si sale negativo, no puedes repartir tanto", FILL_CALC, EUR0),
    ]
    for r, (k, v, n, fill, fmt) in enumerate(data, start=4):
        if not k:
            continue
        put(ws, f"A{r}", k)
        put(ws, f"B{r}", v, fill=fill, fmt=fmt)
        put(ws, f"C{r}", n, font=F_S)
    put(ws, "A16", "Repartos encubiertos (gastos personales pagados por la OÜ, préstamos al socio, regalos) tributan igual que un dividendo. Cómo tributa el dividendo en tu país: tu asesor.", font=F_S)
    widths(ws, {"A": 52, "B": 18, "C": 50})

    # Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día (plazos de e-resident.gov.ee y emta.ee; los del proveedor, confírmalos)")
    put(ws, "A4", "Fecha de solicitud de la e-Residency", font=F_B)
    put(ws, "B4", date(2027, 1, 11), fill=FILL_IN, fmt="DD/MM/YYYY")
    head(ws, 6, ["Paso", "Desde día", "Hasta día", "Fecha inicio", "Fecha fin", "Quién", "Notas"])
    steps = [
        ("Solicitar e-Residency y pagar 150 €", 0, 0, "Tú", "Unos 30 minutos"),
        ("Contratar el proveedor (domicilio y persona de contacto)", 1, 7, "Tú + Xolo", "1 día – 1 semana (e-resident.gov.ee)"),
        ("Verificación de la solicitud", 1, 30, "Policía y Guardia de Fronteras", "~30 días"),
        ("Envío de la tarjeta al punto de recogida", 31, 65, "e-Residency", "2–5 semanas"),
        ("Recoger la tarjeta (huellas + mismo pasaporte)", 66, 66, "Tú", "Pide cita si el punto la exige"),
        ("Lector, DigiDoc4 y firma de prueba", 66, 66, "Tú", "PIN1 entrar · PIN2 firmar"),
        ("Solicitud de registro en el portal + 265 €", 67, 67, "Tú o Xolo", "15 min – 1 h"),
        ("Inscripción en el registro mercantil", 67, 72, "Registro", "Confirma el plazo con tu proveedor"),
        ("Cuenta de empresa (Wise Business)", 72, 79, "Tú", "1 h – 1 semana"),
        ("Alta voluntaria en IVA (si la quieres)", 72, 79, "Xolo", "La EMTA decide en 5 días hábiles"),
        ("Primera factura", 80, 80, "Tú", "Con número de registro, IVA y mención de inversión del sujeto pasivo"),
    ]
    for r, (k, a, b, who, n) in enumerate(steps, start=7):
        put(ws, f"A{r}", k, wrap=True)
        put(ws, f"B{r}", a, fill=FILL_IN)
        put(ws, f"C{r}", b, fill=FILL_IN)
        put(ws, f"D{r}", f"=$B$4+B{r}", fill=FILL_CALC, fmt="DD/MM/YYYY")
        put(ws, f"E{r}", f"=$B$4+C{r}", fill=FILL_CALC, fmt="DD/MM/YYYY")
        put(ws, f"F{r}", who)
        put(ws, f"G{r}", n, font=F_S, wrap=True)
    last = 6 + len(steps)
    put(ws, f"A{last + 2}", "Semanas hasta la primera factura", font=F_B)
    put(ws, f"B{last + 2}", f"=ROUND(C{last}/7,1)", font=F_B, fill=FILL_TOT)
    widths(ws, {"A": 52, "B": 11, "C": 11, "D": 14, "E": 14, "F": 26, "G": 60})

    # Comparativa
    ws = wb.create_sheet("Comparativa")
    title(ws, "Comparativa ponderada para el caso de Daniel (notas 1–5 ilustrativas: pon las tuyas)")
    opts = ["Estonia OÜ", "Bulgaria EOOD", "Irlanda Ltd", "EE. UU. LLC"]
    head(ws, 3, ["Criterio", "Peso"] + opts + ["Por qué (caso ficticio)"])
    crit = [
        ("Encaje con tu residencia (no vives allí)", 25, [4, 2, 2, 4], "La EOOD tiene sentido si vives en Bulgaria; la Ltd pide director del EEE o fianza"),
        ("Coste anual", 15, [4, 3, 2, 4], "Paquete de Xolo vs. contable local o agente"),
        ("Gestión 100 % remota", 20, [5, 2, 3, 5], "e-Residency con firma digital"),
        ("Impuesto si retienes beneficio", 15, [5, 3, 4, 3], "OÜ: 0 % hasta repartir; EOOD 10 %; Ltd 12,5 % comercial"),
        ("Banca y cobros en EUR", 10, [4, 3, 4, 4], "IBAN en euros con Wise en las cuatro"),
        ("Credibilidad con clientes UE (IVA UE)", 15, [4, 3, 5, 2], "Número de IVA de la UE e inversión del sujeto pasivo"),
    ]
    for r, (k, w, sc, why) in enumerate(crit, start=4):
        put(ws, f"A{r}", k, wrap=True)
        put(ws, f"B{r}", w, fill=FILL_IN)
        for j, s in enumerate(sc):
            put(ws, f"{'CDEF'[j]}{r}", s, fill=FILL_IN)
        put(ws, f"G{r}", why, font=F_S, wrap=True)
    put(ws, "A10", "Suma de pesos (100)", font=F_B)
    put(ws, "B10", "=SUM(B4:B9)", font=F_B, fill=FILL_CALC)
    put(ws, "A11", "Nota ponderada (sobre 5)", font=F_B)
    put(ws, "A12", "Puesto", font=F_B)
    for col in "CDEF":
        put(ws, f"{col}11", f"=SUMPRODUCT($B$4:$B$9,{col}4:{col}9)/100", font=F_B, fill=FILL_TOT, fmt="0.00")
        put(ws, f"{col}12", f"=RANK({col}11,$C$11:$F$11)", fill=FILL_CALC)
    put(ws, "A13", "Gana", font=F_B)
    put(ws, "C13", "=INDEX($C$3:$F$3,MATCH(MAX($C$11:$F$11),$C$11:$F$11,0))", font=F_B, fill=FILL_TOT)
    ws.conditional_formatting.add("C4:F9", ColorScaleRule(start_type="num", start_value=1, start_color="F8D7D3", mid_type="num", mid_value=3, mid_color="FDF3C4", end_type="num", end_value=5, end_color="BFE5C6"))
    put(ws, "A15", "Si vives en España, añade «España SL» como columna: casi siempre gana por encaje con tu residencia.", font=F_S)
    widths(ws, {"A": 44, "B": 8, "C": 13, "D": 15, "E": 13, "F": 13, "G": 70})

    # Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales y de proveedores (comprobadas el " + VERIFIED + ")")
    head(ws, 3, ["Dato", "URL", "Comprobado", "Estado"])
    for r, (k, u) in enumerate(SOURCES, start=4):
        put(ws, f"A{r}", k, wrap=True)
        put(ws, f"B{r}", u)
        ws[f"B{r}"].hyperlink = u
        put(ws, f"C{r}", VERIFIED)
        put(ws, f"D{r}", "Verificado", fill=FILL_IN)
    widths(ws, {"A": 70, "B": 80, "C": 14, "D": 22})

    p = OUT / "costes-plazos-ferraz-labs-ou.xlsx"
    wb.save(p)
    return p


# ── Word ──────────────────────────────────────────────────
def doc_base(title_text: str) -> Document:
    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(11)
    d.add_heading(title_text, level=0)
    p = d.add_paragraph(AVISO)
    p.runs[0].italic = True
    p.runs[0].font.size = Pt(9)
    p.runs[0].font.color.rgb = RGBColor(0x6C, 0x68, 0x80)
    return d


def bullets(d, items):
    for i in items:
        d.add_paragraph(i, style="List Bullet")


GUIA = [
    ("1. Para quién es (y para quién no)", [
        "Encaja si vives en Estonia, o si vives en otro país cuyo asesor confirma por escrito que la OÜ no será residente allí ni se te imputará su beneficio.",
        "NO encaja si vives en España y la diriges desde España (ver sección 2), ni si te declaras «sin residencia»: con CRS, tu banco informa de tus cuentas a tu país.",
        "Sustancia: una OÜ sin nadie que decida en Estonia se dirige desde donde vives. Eso es lo que miran las autoridades.",
    ]),
    ("2. Si vives en España", [
        "Art. 8 de la Ley 27/2014: es residente en España la entidad que tenga aquí su sede de dirección efectiva (donde se dirige y controla el conjunto de actividades). Si decides, firmas y manejas la cuenta desde España, la OÜ puede tributar en España como una SL (25 % general).",
        "Convenio España–Estonia: si los dos países la consideran residente, el desempate es la sede de dirección efectiva. Confirma el texto vigente en hacienda.gob.es.",
        "Art. 100 (transparencia fiscal internacional): si controlas la OÜ y tributa allí menos del 75 % de lo que pagaría en España, se te pueden imputar ciertas rentas. Dentro de la UE hay una excepción si hay motivos económicos válidos y actividad económica real: se acredita, no se supone.",
        "Establecimiento permanente: trabajar de forma habitual desde España para la OÜ puede crear uno.",
        "Estonia no está en la lista española de jurisdicciones no cooperativas, pero eso no cambia nada de lo anterior.",
        "Además: tú, como persona, declaras en el IRPF los dividendos y lo que cobres, y el modelo 720 si superas sus umbrales. Habla con un asesor fiscal colegiado en España y otro en Estonia.",
    ]),
    ("3. Requisitos y documentos", [
        "Pasaporte vigente (el mismo para solicitar y recoger), foto reciente con fondo claro, tarjeta de pago.",
        "Domicilio legal en Estonia y persona de contacto si el consejo no está en Estonia: 200–400 €/año (e-resident.gov.ee).",
        "Capital: mínimo 0,01 € desde el 1 feb. 2023. Con menos de 2.500 € puedes responder hasta esa cifra si la sociedad no paga (confírmalo).",
        "Ni apostillas ni traducciones para la vía e-Residency: firmas todo con la tarjeta.",
    ]),
    ("4. Pasos en orden con plazos", [
        "Día 0: solicitud de e-Residency (30 min, 150 €).",
        "Días 1–30: verificación. Días 31–65: envío al punto de recogida (2–5 semanas).",
        "Día ~66: recogida con huellas; ese día, lector + DigiDoc4 + firma de prueba.",
        "Antes del registro: proveedor de domicilio y persona de contacto.",
        "Día ~67: solicitud en el portal del registro (15 min – 1 h) y tasa de 265 €.",
        "Días ~72–79: cuenta de empresa y, si la quieres, alta voluntaria en IVA.",
    ]),
    ("5. Banca", [
        "Wise Business: 60 € una vez, sin cuota mensual, IBAN en euros.",
        "LHV: empresas estonias con socios no residentes, 300 € de solicitud (no reembolsable) y 30 €/mes; puede rechazar.",
        "Revolut Business: tarjetas y control de gastos con cuota mensual.",
        "Prepara: extracto del registro, estructura, descripción del negocio, clientes y contratos, pasaporte y prueba de domicilio personal.",
    ]),
    ("6. Impuestos y obligaciones", [
        "Beneficio retenido: 0 % en la sociedad. Al repartir: 22/78 del neto (22 % del bruto), desde 2025 (emta.ee).",
        "IVA general: 24 % desde el 1 jul. 2025. Alta obligatoria al superar 40.000 € de operaciones con lugar de entrega en Estonia (3 días hábiles). Servicios B2B a la UE: inversión del sujeto pasivo; alta voluntaria posible.",
        "Día 10: TSD si hubo retribuciones o repartos. Día 20: KMD (IVA) y VD. 30 de junio: informe anual del ejercicio anterior.",
        "Repartos encubiertos (gastos personales, préstamos al socio): tributan como dividendos.",
    ]),
    ("7. Pros y contras", [
        "Pros: todo online, 0 % mientras reinviertes, registro rápido, paquetes de precio cerrado, credibilidad UE.",
        "Contras: no cambia tu residencia; doble asesoría si no vives en Estonia; banca local difícil sin vínculo; obligaciones mensuales aunque factures poco.",
    ]),
    ("8. Preguntas para el proveedor", [
        "¿Qué incluye exactamente el plan y qué cuesta lo que no incluye?",
        "¿Permanencia mínima, penalizaciones y cómo se cancela?",
        "¿Quién presenta TSD, KMD, VD e informe anual, y con qué plazo te piden documentos?",
        "¿Cómo se confirma la aportación del capital y cuándo se ingresa?",
        "¿Qué pasa si superas el límite de transacciones del plan?",
    ]),
    ("9. Preguntas para tu asesor", [
        "¿Dónde tendría mi OÜ su sede de dirección efectiva?",
        "¿Me aplica transparencia fiscal internacional o CFC en mi país?",
        "¿Creo un establecimiento permanente trabajando desde casa?",
        "¿Cómo tributo el dividendo y la retribución de consejero? ¿Hay crédito por impuesto extranjero?",
        "¿Qué obligaciones informativas tengo por tener una sociedad y cuentas fuera?",
    ]),
]


def build_guide() -> Path:
    d = doc_base("Guía senior · OÜ en Estonia con e-Residency")
    for h, items in GUIA:
        d.add_heading(h, level=1)
        bullets(d, items)
    d.add_heading("Fuentes", level=1)
    for k, u in SOURCES:
        d.add_paragraph(f"{k}: {u}", style="List Bullet")
    p = OUT / "guia-senior-estonia-ou.docx"
    d.save(p)
    return p


MODELOS = {
    "01-decision-socio-unico-nombramiento-consejo.docx": ("Decisión del socio único: nombramiento del consejo (MODELO)", [
        "Sociedad: Ferraz Labs OÜ (ejemplo ficticio) · Código de registro: [________] · Domicilio: [dirección del proveedor], Tallin.",
        "El socio único, [nombre], titular del 100 % del capital social, decide:",
        "1. Nombrar miembro del consejo (juhatuse liige) a [nombre], con [código personal / e-Residency], por un plazo de [__] años.",
        "2. Fijar la retribución del miembro del consejo en [importe / sin retribución], que se declarará en la TSD del día 10 del mes siguiente al pago.",
        "3. Autorizar al consejo a contratar los servicios de domicilio legal, persona de contacto y contabilidad con [proveedor].",
        "Firmado digitalmente: ______________________ · Fecha: [__/__/____]",
        "Modelo genérico. Revísalo con un profesional estonio y adáptalo a los estatutos de tu sociedad.",
    ]),
    "02-decision-reparto-dividendo.docx": ("Decisión del socio único: reparto de dividendo (MODELO)", [
        "Sociedad: Ferraz Labs OÜ (ejemplo ficticio) · Código de registro: [________].",
        "El socio único decide:",
        "1. Aprobar el informe anual del ejercicio [año] (beneficio del ejercicio: [importe]; beneficios acumulados: [importe]).",
        "2. Repartir un dividendo neto de [30.000] €, a pagar el [fecha] en la cuenta [IBAN] del socio.",
        "3. Encargar al consejo que declare el reparto en la TSD y pague el impuesto (22/78 del neto) antes del día 10 del mes siguiente.",
        "Comprobación previa: el patrimonio neto tras el reparto no puede quedar por debajo del capital ni de los mínimos legales.",
        "Firmado digitalmente: ______________________",
        "Modelo genérico. Revísalo con tu contable estonio y con tu asesor de tu país antes de pagar.",
    ]),
    "03-checklist-contrato-domicilio-persona-contacto.docx": ("Checklist del contrato de domicilio legal y persona de contacto (MODELO)", [
        "[ ] Identificación del proveedor (registro y licencia de servicios si aplica).",
        "[ ] Dirección exacta del domicilio legal y desde cuándo.",
        "[ ] Persona de contacto: nombre, funciones (recibir notificaciones) y que NO tiene poder de representación.",
        "[ ] Gestión del correo: cuántas cartas incluidas, escaneo, reenvío, precio por extra.",
        "[ ] Precio anual o mensual, IVA, renovación automática y preaviso de cancelación.",
        "[ ] Qué pasa si no pagas: plazo antes de comunicar al registro el fin del servicio.",
        "[ ] Protección de datos y confidencialidad.",
        "[ ] Ley aplicable y jurisdicción.",
    ]),
    "04-carta-al-banco.docx": ("Carta de presentación al banco (MODELO, en inglés)", [
        "To: [Bank] Business Onboarding",
        "Subject: Account application · Ferraz Labs OÜ (registry code [________])",
        "Ferraz Labs OÜ is an Estonian private limited company providing software development services to business clients in the European Union (main clients: [client names], Germany and the Netherlands).",
        "Sole shareholder and board member: [name], e-resident of Estonia, resident in [country].",
        "Expected monthly incoming payments: [amount] EUR by SEPA transfer from business clients. Expected outgoing payments: software subscriptions, contractors and service providers.",
        "Attached: registry extract, ID, description of business, sample contract and invoice, proof of personal address.",
        "Kind regards, [name] · [email]",
    ]),
    "05-datos-para-el-registro.docx": ("Ficha de datos para el registro (rellénala antes de entrar al portal)", [
        "Nombre principal: __________ OÜ · Reserva 1: __________ · Reserva 2: __________",
        "Domicilio legal (proveedor): __________________________",
        "Persona de contacto (proveedor): __________________________",
        "Capital social: ______ € · Cómo y cuándo se aporta: __________________",
        "Socio(s) y participación: __________________________",
        "Miembro(s) del consejo: __________________________",
        "Actividad principal (código EMTAK, búscalo en el portal): __________________",
        "Correo y web: __________________ · Ejercicio contable: 1 ene. – 31 dic.",
        "Tasa estatal: 265 € (o incluida por el proveedor).",
    ]),
    "06-checklist-documentacion.docx": ("Checklist de documentación", [
        "[ ] Pasaporte vigente: el mismo para solicitar y recoger la e-Residency.",
        "[ ] Foto reciente con fondo claro.",
        "[ ] Cita en el punto de recogida (si la piden) y huellas.",
        "[ ] Lector de tarjetas + DigiDoc4 + PIN1/PIN2 probados.",
        "[ ] Contrato de domicilio y persona de contacto firmado.",
        "[ ] Extracto del registro tras la inscripción (PDF).",
        "[ ] Prueba de domicilio personal para el banco (factura o certificado reciente).",
        "[ ] Apostillas y traducciones juradas: no hacen falta en la vía e-Residency; sí podrían pedírtelas bancos o terceros en otros países.",
        "[ ] Copia del informe escrito de tu asesor sobre residencia y CFC.",
    ]),
}


def build_zip() -> Path:
    p = OUT / "modelos-documentos-estonia-ou.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        for name, (h, lines) in MODELOS.items():
            d = doc_base(h)
            for l in lines:
                d.add_paragraph(l)
            buf = io.BytesIO()
            d.save(buf)
            z.writestr(name, buf.getvalue())
        z.writestr("LEEME.md", "# Modelos · Ferraz Labs OÜ (caso ficticio)\n\n" + AVISO + "\n\nNinguno es un documento oficial. Sustituye los campos entre corchetes y haz que los revise un profesional estonio.\n")
    return p


# ── Calendario ────────────────────────────────────────────
def events():
    ev = []
    for m in range(1, 13):
        ev.append((date(2027, m, 10), "TSD y pago del impuesto (si hubo retribuciones o repartos el mes anterior)", "Contable (Xolo)", "https://www.emta.ee/en"))
        ev.append((date(2027, m, 20), "KMD (IVA) y VD (servicios B2B a la UE) del mes anterior", "Contable (Xolo)", "https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax"))
        ev.append((date(2027, m, 5), "Enviar facturas y recibos del mes anterior al contable", "Tú", ""))
    ev.append((date(2028, 6, 30), "Informe anual del ejercicio 2027 en el registro mercantil", "Contable + firma del consejo", "https://ariregister.rik.ee/eng"))
    return sorted(ev)


def build_ics() -> Path:
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE estonia-ou//ES", "CALSCALE:GREGORIAN"]
    for i, (d, s, who, u) in enumerate(events()):
        lines += [
            "BEGIN:VEVENT",
            f"UID:estonia-ou-{i}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"SUMMARY:OÜ · {s}",
            f"DESCRIPTION:Responsable: {who}. {u} · Modelo del challenge: confirma fechas con tu contable.",
            "BEGIN:VALARM", "TRIGGER:-P3D", "ACTION:DISPLAY", "DESCRIPTION:Recordatorio", "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    p = OUT / "calendario-obligaciones-estonia.ics"
    p.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    return p


def build_csv() -> Path:
    p = OUT / "calendario-obligaciones-estonia.csv"
    with p.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["fecha", "obligacion", "responsable", "fuente"])
        for d, s, who, u in events():
            w.writerow([d.isoformat(), s, who, u])
    return p


def build_md() -> Path:
    import re

    ts = (ROOT / "src/lib/challenges/videos/estonia-ou.ts").read_text(encoding="utf-8")

    def grab(name):
        m = re.search(r"export const " + name + r" = `(.*?)`;", ts, re.S)
        return m.group(1) if m else ""

    body = f"""# Prompts · OÜ en Estonia (45 MIN CHALLENGE PRO)

> {AVISO}
> Estos prompts ordenan tu caso y preparan preguntas. No sustituyen a un asesor fiscal colegiado.

## 1. Triaje de residencia

```
{grab("PROMPT_TRIAJE")}
```

## 2. Comparar proveedores

```
{grab("PROMPT_PROVEEDOR")}
```

## 3. Revisar un documento modelo

```
{grab("PROMPT_DOCS")}
```

## 4. Preguntas para tu asesor

```
{grab("PROMPT_ASESOR")}
```

## 5. Instrucciones para un proyecto de ChatGPT

```
Eres analista y preparas reuniones con asesores. No das asesoramiento legal ni fiscal.
Cada dato con su fuente oficial (e-resident.gov.ee, ariregister.rik.ee, emta.ee, boe.es) y fecha.
Marca (verificar) lo que pueda haber cambiado. Separa siempre: dónde se registra la sociedad,
desde dónde se dirige y dónde vivo yo. Responde en español de España.
```
"""
    p = OUT / "prompts-revision-estonia-ou.md"
    p.write_text(body, encoding="utf-8")
    return p


if __name__ == "__main__":
    for fn in (build_xlsx, build_guide, build_zip, build_ics, build_csv, build_md):
        print("✓", fn().relative_to(ROOT))
