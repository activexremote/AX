#!/usr/bin/env python3
"""
Challenge 74 · Bulgaria: EOOD al 10 % y dividendo al 5 % (PRO · línea Global)

Genera los descargables en private/challenges/bulgaria-eood/:

  costes-plazos-valdes-growth-eood.xlsx   Triaje, costes año 1 y siguientes, reparto 10 % + 5 %,
                                          cotización y nómina frente a dividendo, cronograma,
                                          comparativa ponderada y fuentes
  guia-senior-bulgaria-eood.docx          Guía de asesor senior
  modelos-documentos-bulgaria-eood.zip    7 modelos editables (docx) + LEEME
  calendario-obligaciones-bulgaria.ics    Días 14 y 25, retenciones trimestrales y fechas anuales
  calendario-obligaciones-bulgaria.csv    Las mismas fechas con responsable y fuente
  prompts-revision-bulgaria-eood.md       Prompts de triaje, documentos, contable y asesores

Ejecuta:  python3 scripts/challenges/bulgaria-eood/build.py

El caso (Sergio Valdés, Valdés Growth EOOD, Ribera Digital SL) es INVENTADO.
Datos comprobados el 4 dic. 2026. No es asesoramiento legal ni fiscal.
"""
from __future__ import annotations

import csv
import io
import re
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
OUT = ROOT / "private" / "challenges" / "bulgaria-eood"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
AVISO = (
    "Caso ficticio (Sergio Valdés, Valdés Growth EOOD). Información general comprobada el "
    + VERIFIED
    + ". No es asesoramiento legal ni fiscal: confirma tu caso con un asesor fiscal colegiado en España y con un "
    "abogado y un contable en Bulgaria."
)

SOURCES = [
    ("NAP (agencia tributaria búlgara): impuesto de sociedades 10 %, retención 5 % sobre dividendos a personas físicas, IVA", "https://nra.bg/"),
    ("NAP · servicios electrónicos (IVA, VIES, cotizaciones)", "https://portal.nra.bg/"),
    ("NAP · personas autoaseguradas: bases y cotización", "https://nra.bg/wps/portal/nra/osiguryavane/osiguryavam-se-sam"),
    ("Agencia de Registro · portal del Registro Mercantil", "https://portal.registryagency.bg/en/"),
    ("Tarifa de tasas de la Agencia de Registro (EOOD: 110 BGN papel, 55 BGN electrónica; versión en euros 30 dic. 2025)", "https://www.registryagency.bg/bg/prestsentar/novini/drzhavni-taksi/"),
    ("Ley de Comercio, art. 117: capital mínimo de 1 € desde el 1 ene. 2026 (confirma el texto vigente)", "https://www.registryagency.bg/en/"),
    ("Umbral de IVA 51.130 € por año natural desde el 1 ene. 2026 (registro en 7 días)", "https://nra.bg/"),
    ("Base de cotización: 620,20 € a 2.300 €/mes desde el 1 ago. 2026 (DV n.º 68/2026)", "https://www.noi.bg/en/"),
    ("VIES: comprobación de números de IVA", "https://ec.europa.eu/taxation_customs/vies/"),
    ("Ley 35/2006 del IRPF (España): art. 9, residencia de personas físicas", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("Ley 27/2014 (España): art. 8, sede de dirección efectiva", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("Convenios de doble imposición de España (Bulgaria incluida)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI_Alfa.aspx"),
    ("Modelo 030: cambio de domicilio fiscal", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G321.shtml"),
    ("Wise Business: comisión única de 60 €", "https://wise.com/es/pricing/business"),
    ("UniCredit Bulbank: apertura remota y tarifas de empresa", "https://www.unicreditbulbank.bg/en/small-business/banking/accounts/remote-business-account-opening/"),
    ("GSL: paquete de registro y mantenimiento (precios de julio 2026)", "https://gsl.org/en/offers/registration-and-maintenance-of-a-company-in-bulgaria/"),
]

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

    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Bulgaria EOOD · costes, plazos, reparto y triaje (45 MIN CHALLENGE PRO)")
    lines = [
        "Celdas amarillas = tus datos. Celdas lila = fórmulas: no las borres.",
        "1. Triaje: si el semáforo (B14) sale ROJO, no constituyas: una EOOD sólo tiene sentido si vives en Bulgaria.",
        "2. Costes: sustituye las cifras ILUSTRATIVAS por presupuestos escritos. E11 = año 1, F11 = cada año siguiente.",
        "3. Reparto: ingresos y gastos → 10 % de sociedades y 5 % de retención sobre el dividendo.",
        "4. Cotización: tu base mensual (entre mínimo y máximo) y el porcentaje que te confirme tu contable.",
        "5. Cronograma: escribe en B4 el día en que empiezas (firma electrónica cualificada).",
        "6. Comparativa: pesos (suman 100) y notas 1–5. 7. Fuentes: vuelve a comprobarlas antes de decidir.",
    ]
    for i, l in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=l).font = F_B if i == 4 else F_N
    widths(ws, {"A": 120})

    # Triaje
    ws = wb.create_sheet("Triaje")
    title(ws, "Triaje: ¿vives de verdad en Bulgaria? (caso de Sergio, ficticio)")
    head(ws, 3, ["Pregunta", "Tu respuesta", "Por qué importa"])
    q = [
        ("Fecha de llegada a Bulgaria", date(2026, 3, 1), "El año de llegada es el año de salida de España", "DD/MM/YYYY"),
        ("¿Cónyuge o hijos menores viven en España? (Sí/No)", "No", "Art. 9.1 Ley 35/2006: presunción de residencia en España", None),
        ("Días en España el año que vas a facturar", 20, "183 días o más: residente en España", None),
        ("¿Certificado de residencia de ciudadano de la UE en Bulgaria? (Sí/No)", "Sí", "Prueba de residencia allí", None),
        ("¿Baja en España revisada con un asesor? (Sí/No)", "Sí", "Alta consular, modelo 030 (o 036) y año de salida", None),
        ("Desde dónde se dirige la EOOD", "Sofía", "Sede de dirección efectiva", None),
        ("¿Vives en España? (Sí/No)", "No", "Si es Sí: rojo. La EOOD sería residente en España (art. 8 Ley 27/2014)", None),
        ("Vivienda, familia y cuentas principales", "Sofía", "Centro de intereses", None),
    ]
    for r, (a, b, c, fmt) in enumerate(q, start=4):
        put(ws, f"A{r}", a, wrap=True)
        put(ws, f"B{r}", b, fill=FILL_IN, fmt=fmt)
        put(ws, f"C{r}", c, font=F_S, wrap=True)
    dv = DataValidation(type="list", formula1='"Sí,No"')
    ws.add_data_validation(dv)
    for ref in ("B5", "B7", "B8", "B10"):
        dv.add(ref)
    put(ws, "A13", "Semáforo del año de llegada", font=F_B)
    put(ws, "B13", '=IF(MONTH(B4)>1,"ÁMBAR: el asesor revisa el año de salida","VERDE")', fill=FILL_CALC, wrap=True)
    put(ws, "A14", "Semáforo de los años siguientes", font=F_B)
    put(ws, "B14", '=IF(OR(B10="Sí",B5="Sí",B6>=183),"ROJO",IF(AND(B7="Sí",B8="Sí"),"VERDE","ÁMBAR"))', font=F_B, fill=FILL_CALC)
    for word, color in (("ROJO", "F8D7D3"), ("ÁMBAR", "FDF3C4"), ("VERDE", "BFE5C6")):
        ws.conditional_formatting.add("B14", CellIsRule(operator="equal", formula=[f'"{word}"'], fill=PatternFill("solid", fgColor=color)))
    widths(ws, {"A": 60, "B": 40, "C": 66})

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Costes del año 1 y de cada año siguiente (EUR). Sin la cotización del gerente ni impuestos.")
    head(ws, 3, ["Concepto", "Tipo", "Importe", "Unidades año 1", "Total año 1", "Año siguiente", "Fuente / nota"])
    rows = [
        ("Tasa del Registro Mercantil (vía electrónica)", "Única", 28, 1, "55 BGN al cambio fijo 1,95583 = 28,12 €. Tarifa en euros publicada el 30 dic. 2025: confírmala"),
        ("Abogado/a: revisión de documentos", "Única", 600, 1, "ILUSTRATIVO: pide presupuesto cerrado por escrito"),
        ("Firma electrónica cualificada (KEP)", "Anual", 0, 1, "Pon el precio de tu proveedor de servicios de confianza"),
        ("Notaría: muestra de firma y consentimiento del gerente", "Única", 0, 1, "Pon el arancel que te dé la notaría"),
        ("Contable", "Mensual", 120, 12, "ILUSTRATIVO: pide dos presupuestos"),
        ("Wise Business · apertura", "Única", 60, 1, "wise.com/es/pricing/business"),
        ("Asesoría española del año de salida", "Única", 400, 1, "ILUSTRATIVO: pide presupuesto"),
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
    tdv.add("B4:B10")
    put(ws, "A11", "TOTAL", font=F_B, fill=FILL_TOT)
    put(ws, "E11", "=SUM(E4:E10)", font=F_B, fill=FILL_TOT, fmt=EUR0)
    put(ws, "F11", "=SUM(F4:F10)", font=F_B, fill=FILL_TOT, fmt=EUR0)
    put(ws, "A13", "Capital social (no es un gasto: es dinero de la EOOD). Mínimo legal 1 €.", font=F_S)
    put(ws, "E13", 1000, fill=FILL_IN, fmt=EUR0)
    put(ws, "A14", "Referencia de paquete con precio publicado (GSL, julio 2026): registro 4.700 € + cumplimiento 440 €; administración anual 3.500 €. Pensado para no residentes.", font=F_S)
    widths(ws, {"A": 56, "B": 12, "C": 12, "D": 15, "E": 14, "F": 15, "G": 72})

    # Reparto
    ws = wb.create_sheet("Reparto")
    title(ws, "Impuestos en dos capas: 10 % de sociedades y 5 % de retención sobre el dividendo")
    head(ws, 3, ["Concepto", "Importe", "Nota"])
    data = [
        ("Ingresos anuales", 84000, "Caso ficticio", FILL_IN, EUR0),
        ("Gastos anuales (incluye la hoja Costes)", 14000, "", FILL_IN, EUR0),
        ("Beneficio antes de impuestos", "=B4-B5", "", FILL_CALC, EUR0),
        ("Impuesto de sociedades", "=B6*B13", "Declaración anual hasta el 31 de marzo", FILL_CALC, EUR),
        ("Dividendo repartible", "=B6-B7", "Con acta del socio único", FILL_CALC, EUR),
        ("Retención sobre el dividendo", "=B8*B14", "Hasta fin del mes siguiente al trimestre del acuerdo", FILL_CALC, EUR),
        ("Neto para el socio", "=B8-B9", "= (B4-B5)*(1-0.10)*(1-0.05)", FILL_TOT, EUR),
        ("Carga total sobre el beneficio", "=(B7+B9)/B6", "Debe dar 14,5 % con los tipos de abajo", FILL_TOT, "0.0%"),
        ("", None, "", None, None),
        ("Tipo del impuesto de sociedades", 0.10, "nra.bg · confírmalo cada año", FILL_IN, "0%"),
        ("Tipo de retención sobre dividendos (persona física)", 0.05, "nra.bg · la subida al 10 % del borrador de 2026 no se aprobó", FILL_IN, "0%"),
    ]
    for r, (k, v, n, fill, fmt) in enumerate(data, start=4):
        if not k:
            continue
        put(ws, f"A{r}", k)
        put(ws, f"B{r}", v, fill=fill, fmt=fmt)
        put(ws, f"C{r}", n, font=F_S)
    widths(ws, {"A": 50, "B": 16, "C": 60})

    # Cotización
    ws = wb.create_sheet("Cotización")
    title(ws, "Cotización como gerente y nómina frente a dividendo (aproximado: el cálculo exacto lo hace tu contable)")
    head(ws, 3, ["Concepto", "Importe", "Nota"])
    put(ws, "A4", "Base mínima mensual (desde 1 ago. 2026)")
    put(ws, "B4", 620.20, fill=FILL_IN, fmt=EUR)
    put(ws, "C4", "Antes: 550,66 €", font=F_S)
    put(ws, "A5", "Base máxima mensual (desde 1 ago. 2026)")
    put(ws, "B5", 2300, fill=FILL_IN, fmt=EUR)
    put(ws, "C5", "Antes: 2.111,64 €. DV n.º 68/2026", font=F_S)
    put(ws, "A6", "Tu base elegida (mensual)")
    put(ws, "B6", 1500, fill=FILL_IN, fmt=EUR)
    put(ws, "A7", "Base aplicada")
    put(ws, "B7", "=MIN(MAX(B6,B4),B5)", fill=FILL_CALC, fmt=EUR)
    put(ws, "A8", "Porcentaje total de cotización")
    put(ws, "B8", 0.278, fill=FILL_IN, fmt="0.0%")
    put(ws, "C8", "ORIENTATIVO (publicado por despachos privados, sin baja por enfermedad). Confírmalo con tu contable en nra.bg", font=F_S)
    put(ws, "A9", "Cotización anual")
    put(ws, "B9", "=B7*B8*12", fill=FILL_TOT, fmt=EUR)
    head(ws, 11, ["Comparar bases", "Base mensual", "Cotización anual"])
    for r, (k, ref) in enumerate((("Mínima", "=B4"), ("Tu base", "=B7"), ("Máxima", "=B5")), start=12):
        put(ws, f"A{r}", k)
        put(ws, f"B{r}", ref, fill=FILL_CALC, fmt=EUR)
        put(ws, f"C{r}", f"=B{r}*$B$8*12", fill=FILL_CALC, fmt=EUR)
    head(ws, 16, ["Nómina frente a dividendo", "Todo dividendo", "Nómina + dividendo"])
    put(ws, "A17", "Nómina bruta anual del gerente")
    put(ws, "B17", 0, fill=FILL_IN, fmt=EUR0)
    put(ws, "C17", 18000, fill=FILL_IN, fmt=EUR0)
    put(ws, "A18", "Cotización (base mínima si no hay nómina; si no, nómina/12 con tope)")
    put(ws, "B18", "=$B$4*$B$8*12", fill=FILL_CALC, fmt=EUR)
    put(ws, "C18", "=MIN(MAX(C17/12,$B$4),$B$5)*$B$8*12", fill=FILL_CALC, fmt=EUR)
    put(ws, "A19", "Beneficio de la EOOD tras nómina y cotización")
    put(ws, "B19", "=Reparto!$B$6-B17-B18", fill=FILL_CALC, fmt=EUR)
    put(ws, "C19", "=Reparto!$B$6-C17-C18", fill=FILL_CALC, fmt=EUR)
    put(ws, "A20", "Neto del dividendo (10 % + 5 %)")
    put(ws, "B20", "=B19*(1-Reparto!$B$13)*(1-Reparto!$B$14)", fill=FILL_CALC, fmt=EUR)
    put(ws, "C20", "=C19*(1-Reparto!$B$13)*(1-Reparto!$B$14)", fill=FILL_CALC, fmt=EUR)
    put(ws, "A21", "Neto de la nómina (impuesto personal 10 %, aproximado)")
    put(ws, "B21", "=B17*(1-0.10)", fill=FILL_CALC, fmt=EUR)
    put(ws, "C21", "=C17*(1-0.10)", fill=FILL_CALC, fmt=EUR)
    put(ws, "A22", "Neto total para Sergio", font=F_B)
    put(ws, "B22", "=B20+B21", font=F_B, fill=FILL_TOT, fmt=EUR)
    put(ws, "C22", "=C20+C21", font=F_B, fill=FILL_TOT, fmt=EUR)
    put(ws, "A23", "Base de cotización que genera pensión (mensual)")
    put(ws, "B23", "=$B$4", fill=FILL_CALC, fmt=EUR)
    put(ws, "C23", "=MIN(MAX(C17/12,$B$4),$B$5)", fill=FILL_CALC, fmt=EUR)
    put(ws, "A25", "Simplificación: la cotización se trata como gasto de la EOOD y el impuesto personal como 10 % de la nómina bruta. El reparto real entre empresa y gerente y las deducciones las calcula tu contable.", font=F_S)
    widths(ws, {"A": 64, "B": 18, "C": 22})

    # Cronograma
    ws = wb.create_sheet("Cronograma")
    title(ws, "Cronograma día a día (los plazos de terceros, confírmalos)")
    put(ws, "A4", "Día de inicio (firma electrónica cualificada)", font=F_B)
    put(ws, "B4", date(2027, 1, 11), fill=FILL_IN, fmt="DD/MM/YYYY")
    head(ws, 6, ["Paso", "Desde día", "Hasta día", "Fecha inicio", "Fecha fin", "Quién", "Notas"])
    steps = [
        ("Obtener la firma electrónica cualificada (KEP)", 0, 2, "Tú", "Proveedor búlgaro de servicios de confianza"),
        ("Comprobar el nombre en el Registro", 1, 1, "Tú", "Cirílico + transliteración"),
        ("Contratar contable (oferta por escrito)", 2, 14, "Tú", "Pasa la oferta por el prompt del contable"),
        ("Abogado/a revisa los documentos", 2, 9, "Abogado/a", "Acto constitutivo, declaraciones, titular real, domicilio"),
        ("Notaría: consentimiento y muestra de firma del gerente", 10, 10, "Tú", "En Bulgaria: sin apostilla ni traducción"),
        ("Desembolso del capital según te indiquen", 10, 14, "Tú + banco", "Pregunta cómo se acredita"),
        ("Solicitud en el portal (A4) + tasa electrónica", 15, 15, "Tú", "Firma con KEP"),
        ("Inscripción y ЕИК", 16, 20, "Registro Mercantil", "Plazo del Registro: confírmalo"),
        ("Cuenta en banco búlgaro (en oficina)", 21, 28, "Tú", "Pasaporte, extracto, descripción del negocio"),
        ("Wise Business", 21, 24, "Tú", "60 € una vez"),
        ("Alta de IVA antes de facturar B2B a la UE", 21, 42, "Contable", "La NAP resuelve en su plazo: confírmalo"),
        ("Primera factura", 49, 49, "Tú", "ЕИК, IVA, inversión del sujeto pasivo y VIES"),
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
    put(ws, f"A{last + 3}", "ЕИК de la sociedad (cuando lo tengas)", font=F_B)
    put(ws, f"B{last + 3}", "", fill=FILL_IN)
    widths(ws, {"A": 52, "B": 11, "C": 11, "D": 14, "E": 14, "F": 20, "G": 58})

    # Comparativa
    ws = wb.create_sheet("Comparativa")
    title(ws, "Comparativa ponderada para quien vive en Bulgaria (notas 1–5 ilustrativas: pon las tuyas)")
    opts = ["Bulgaria EOOD", "Bulgaria autónomo", "Estonia OÜ", "Chipre Ltd"]
    head(ws, 3, ["Criterio", "Peso"] + opts + ["Por qué (caso ficticio)"])
    crit = [
        ("Encaje con tu residencia en Bulgaria", 25, [5, 5, 2, 2], "Una sociedad de otro país dirigida desde Sofía tiende a ser residente en Bulgaria"),
        ("Carga fiscal total", 20, [4, 3, 3, 3], "EOOD 10 % + 5 %; autónomo, impuesto personal y cotización"),
        ("Responsabilidad limitada", 15, [5, 1, 5, 5], "El autónomo responde con su patrimonio"),
        ("Coste anual", 15, [4, 5, 3, 2], "Contable local frente a paquetes de proveedor"),
        ("Gestión y trámites", 10, [3, 4, 4, 2], "Cirílico, notaría y contable"),
        ("Credibilidad con clientes UE", 15, [4, 3, 4, 4], "Número de IVA de la UE"),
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
    put(ws, "A15", "Si vives en España, ninguna de estas columnas te sirve: compara una SL o autónomo en España.", font=F_S)
    widths(ws, {"A": 42, "B": 8, "C": 15, "D": 18, "E": 13, "F": 13, "G": 66})

    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes (comprobadas el " + VERIFIED + ")")
    head(ws, 3, ["Dato", "URL", "Comprobado", "Estado"])
    for r, (k, u) in enumerate(SOURCES, start=4):
        put(ws, f"A{r}", k, wrap=True)
        put(ws, f"B{r}", u)
        ws[f"B{r}"].hyperlink = u
        put(ws, f"C{r}", VERIFIED)
        put(ws, f"D{r}", "Verificado", fill=FILL_IN)
    widths(ws, {"A": 72, "B": 80, "C": 14, "D": 22})

    p = OUT / "costes-plazos-valdes-growth-eood.xlsx"
    wb.save(p)
    return p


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


GUIA = [
    ("1. Cuándo tiene sentido (y cuándo no)", [
        "Sólo si vives de verdad en Bulgaria: vivienda, familia, cuentas y el día a día allí. La EOOD se dirige desde donde vives.",
        "Si vives en España y la diriges desde aquí, la sociedad puede ser residente en España (art. 8 Ley 27/2014) y tú tributas en España por tu renta mundial. El 10 % no viaja contigo.",
        "Sustancia y CRS: tus cuentas búlgaras se comunican a tu país de residencia. Nada de domicilios de conveniencia.",
    ]),
    ("2. El año de salida de España", [
        "España mira el año natural: más de 183 días, núcleo principal de actividades o intereses, y presunción si tu cónyuge no separado y tus hijos menores viven en España (art. 9.1 Ley 35/2006).",
        "Si te mudas a mitad de año, puedes seguir siendo residente en España ese año. El convenio España–Bulgaria desempata si los dos te consideran residente: confirma el texto vigente en hacienda.gob.es.",
        "Trámites: alta en el registro consular, cambio de domicilio fiscal (modelo 030; si eras autónomo, 036 y baja en el RETA) y una carpeta de pruebas.",
        "Si vuelves a España, todo esto se revisa de nuevo: habla con tu asesor antes de volver.",
    ]),
    ("3. Requisitos y documentos", [
        "Capital mínimo de 1 € desde el 1 ene. 2026 (Ley de Comercio, art. 117; confirma el texto vigente).",
        "Acto constitutivo del socio único; consentimiento del gerente con muestra de firma legalizada ante notario; declaraciones para el Registro; declaración de titular real; consentimiento del propietario del domicilio.",
        "Apostilla y traducción jurada al búlgaro: para documentos firmados o emitidos fuera de Bulgaria. Firmando en una notaría búlgara te las ahorras.",
        "Firma electrónica cualificada (KEP) para presentar en el portal, la NAP y la Seguridad Social.",
    ]),
    ("4. Pasos y plazos", [
        "KEP (días 0–2) · nombre (día 1) · contable (días 2–14) · revisión del abogado (días 2–9) · notaría (día 10) · capital (días 10–14) · solicitud A4 (día 15) · inscripción y ЕИК (días 16–20, plazo del Registro) · banco y Wise (días 21–28) · IVA (días 21–42) · primera factura (~día 49).",
        "Tasa del Registro: 55 BGN por vía electrónica y 110 BGN en papel según la tarifa; la versión en euros se publicó el 30 dic. 2025.",
    ]),
    ("5. Banca", [
        "Banco búlgaro en oficina: por ejemplo, UniCredit Bulbank sólo abre en remoto si el representante es ciudadano búlgaro.",
        "Wise Business: 60 € una vez, sin cuota mensual, IBAN en euros.",
        "Lleva: pasaporte o DNI, extracto del Registro con el ЕИК, descripción del negocio y clientes, certificado de residencia UE.",
    ]),
    ("6. Impuestos, IVA y cotización", [
        "Sociedades: 10 % (declaración anual hasta el 31 de marzo). Dividendo a persona física: retención del 5 % (fin del mes siguiente al trimestre del acuerdo). Total sobre beneficio repartido: 14,5 %.",
        "IVA: alta obligatoria al superar 51.130 € en el año natural (7 días). Servicios B2B a otros países de la UE: registro antes de la primera factura (art. 97a de la Ley del IVA búlgara; confírmalo). IVA y VIES antes del día 14.",
        "Cotización: base mensual entre 620,20 € y 2.300 € desde el 1 ago. 2026; declaraciones 1 y 6 hasta el día 25. El porcentaje lo confirma tu contable.",
        "Impuesto personal: 10 % sobre la nómina. Tu declaración anual: 30 de abril. Cuentas anuales al Registro: 30 de junio.",
    ]),
    ("7. Pros y contras", [
        "Pros: tipos bajos y simples; base de cotización con tope; responsabilidad limitada; euro desde 2026; IVA de la UE.",
        "Contras: sólo sirve si vives allí; cirílico y notaría; banca presencial; contable imprescindible; cotizar poco reduce tu pensión.",
    ]),
    ("8. Preguntas para el contable", [
        "¿Qué incluye tu cuota y qué cobras aparte (nómina, VIES, cuentas anuales, estadística)?",
        "¿Cuántos documentos al mes incluye y cómo te los envío?",
        "¿Cuándo debo registrarme en IVA si facturo B2B a España y Alemania?",
        "¿Cómo me aseguro como gerente y con qué porcentaje y base?",
        "¿Cómo acredito el desembolso del capital?",
    ]),
    ("9. Preguntas para tus asesores", [
        "¿Desde qué fecha soy residente fiscal en Bulgaria y qué pruebas guardo?",
        "¿Qué dice el convenio España–Bulgaria en mi caso?",
        "¿Puede considerarse que la EOOD tiene un establecimiento permanente en España si trabajo unos días desde aquí?",
        "¿Nómina, dividendo o las dos cosas, con números?",
        "¿Qué obligaciones informativas tengo en España el año de salida y si vuelvo?",
    ]),
]


def build_guide() -> Path:
    d = doc_base("Guía senior · EOOD en Bulgaria")
    for h, items in GUIA:
        d.add_heading(h, level=1)
        for i in items:
            d.add_paragraph(i, style="List Bullet")
    d.add_heading("Fuentes", level=1)
    for k, u in SOURCES:
        d.add_paragraph(f"{k}: {u}", style="List Bullet")
    p = OUT / "guia-senior-bulgaria-eood.docx"
    d.save(p)
    return p


MODELOS = {
    "01-acto-constitutivo-socio-unico.docx": ("Acto constitutivo del socio único (Учредителен акт) · MODELO", [
        "Hoy, [fecha], en Sofía, [nombre], [nacionalidad], [documento], con domicilio en [dirección], como socio único, decide constituir una sociedad unipersonal de responsabilidad limitada con los siguientes términos:",
        "1. Nombre: Валдес Гроут ЕООД (en latino: Valdes Growth EOOD) · ejemplo ficticio.",
        "2. Domicilio social y de gestión: Sofía, [dirección].",
        "3. Objeto: consultoría de marketing digital y servicios relacionados, y cualquier actividad no prohibida por la ley.",
        "4. Capital: [1.000] €, dividido en [100] participaciones de [10] € cada una, suscritas íntegramente por el socio único.",
        "5. Gerente: [nombre], que representa a la sociedad solo. Mandato: [indefinido / __ años].",
        "6. Ejercicio: año natural. Las decisiones del socio único constan por escrito.",
        "Firma del socio único: ______________________",
        "Modelo genérico en español. La versión que se presenta va en búlgaro y la revisa un abogado búlgaro.",
    ]),
    "02-consentimiento-gerente-muestra-firma.docx": ("Consentimiento del gerente y muestra de firma · MODELO", [
        "Yo, [nombre], [documento], acepto ser gerente de [nombre de la sociedad] ЕООД.",
        "Declaro que no concurren en mí causas que lo impidan según la Ley de Comercio búlgara.",
        "Muestra de firma: ______________________",
        "La firma se legaliza ante notario. En una notaría búlgara evitas apostilla y traducción jurada.",
    ]),
    "03-consentimiento-propietario-domicilio.docx": ("Consentimiento del propietario para el domicilio social · MODELO", [
        "Yo, [nombre del propietario], propietario de la vivienda en [dirección], Sofía, autorizo que [nombre de la sociedad] ЕООД fije en ella su domicilio social y de gestión.",
        "Vigencia: mientras dure el contrato de arrendamiento con [inquilino] o hasta que lo revoque por escrito.",
        "Firma: ______________________ · Fecha: [__/__/____]",
    ]),
    "04-checklist-titular-real.docx": ("Checklist de la declaración de titular real", [
        "[ ] Identificación completa del titular real (nombre, fecha de nacimiento, nacionalidad, domicilio, documento).",
        "[ ] Porcentaje de participación (100 % en una EOOD con socio persona física).",
        "[ ] Forma de control (directa).",
        "[ ] Se presenta con la solicitud de inscripción en el formulario oficial del Registro (no uses este documento como formulario).",
    ]),
    "05-contrato-gestion-gerente.docx": ("Contrato de gestión con el gerente (Договор за управление) · MODELO", [
        "Entre [nombre de la sociedad] ЕООД, representada por su socio único, y [nombre], gerente.",
        "1. Objeto: gestión y representación de la sociedad.",
        "2. Retribución: [importe] € brutos mensuales, sujeta a cotización y al impuesto personal.",
        "3. Duración: [indefinida]. 4. Obligaciones de lealtad y confidencialidad.",
        "Lo revisa tu contable: la retribución y la base de cotización deben cuadrar con las declaraciones del día 25.",
    ]),
    "06-carta-al-banco.docx": ("Carta de presentación al banco (en inglés) · MODELO", [
        "To: [Bank], Business Banking · Sofia",
        "Subject: Account opening · [company] EOOD, UIC [ЕИК]",
        "[Company] EOOD is a Bulgarian single-member limited liability company providing digital marketing consulting to business clients in Spain and Germany.",
        "Sole shareholder and manager: [name], EU citizen resident in Sofia (EU residence certificate attached).",
        "Expected monthly incoming payments: [amount] EUR by SEPA transfer. Outgoing: software, contractors, taxes and social security.",
        "Attached: Commercial Register extract, ID, residence certificate, business description, sample contract and invoice.",
    ]),
    "07-checklist-apostillas-traducciones-copias.docx": ("Checklist de apostillas, traducciones juradas y copias", [
        "[ ] Pasaporte o DNI vigente (original y copia).",
        "[ ] Certificado de residencia de ciudadano de la UE en Bulgaria.",
        "[ ] Documentos firmados FUERA de Bulgaria: apostilla (si aplica) y traducción jurada al búlgaro.",
        "[ ] Documentos firmados en notaría búlgara: sin apostilla ni traducción.",
        "[ ] Escaneos en PDF de cada documento para el portal (firmados con KEP).",
        "[ ] Extracto del Registro con el ЕИК para banco y clientes.",
        "[ ] Certificado de residencia fiscal búlgaro (NAP) para tus clientes en España.",
        "[ ] España: justificante del modelo 030/036 y del alta consular.",
    ]),
}


def build_zip() -> Path:
    p = OUT / "modelos-documentos-bulgaria-eood.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        for name, (h, lines) in MODELOS.items():
            d = doc_base(h)
            for l in lines:
                d.add_paragraph(l)
            buf = io.BytesIO()
            d.save(buf)
            z.writestr(name, buf.getvalue())
        z.writestr("LEEME.md", "# Modelos · Valdés Growth EOOD (caso ficticio)\n\n" + AVISO + "\n\nNinguno es un documento oficial ni un formulario del Registro. Sustituye los campos entre corchetes y haz que los revise un abogado búlgaro.\n")
    return p


def events():
    ev = []
    for m in range(1, 13):
        ev.append((date(2027, m, 14), "IVA y declaración VIES del mes anterior", "Contable", "https://nra.bg/"))
        ev.append((date(2027, m, 25), "Declaraciones de cotización (1 y 6) y pago del mes anterior", "Contable", "https://nra.bg/"))
        ev.append((date(2027, m, 7), "Enviar facturas y recibos del mes anterior al contable", "Tú", ""))
    for d in (date(2027, 4, 30), date(2027, 7, 31), date(2027, 10, 31), date(2028, 1, 31)):
        ev.append((d, "Retención del 5 % de dividendos acordados el trimestre anterior (si hubo)", "Contable", "https://nra.bg/"))
    ev.append((date(2027, 4, 30), "Tu declaración anual del impuesto personal", "Tú + contable", "https://nra.bg/"))
    ev.append((date(2028, 3, 31), "Impuesto de sociedades del ejercicio 2027 (declaración y pago)", "Contable", "https://nra.bg/"))
    ev.append((date(2028, 6, 30), "Cuentas anuales 2027 al Registro Mercantil", "Contable + gerente", "https://portal.registryagency.bg/en/"))
    return sorted(ev)


def build_ics() -> Path:
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE bulgaria-eood//ES", "CALSCALE:GREGORIAN"]
    for i, (d, s, who, u) in enumerate(events()):
        lines += [
            "BEGIN:VEVENT",
            f"UID:bulgaria-eood-{i}@activexremote",
            "DTSTAMP:20261204T090000Z",
            f"DTSTART;VALUE=DATE:{d:%Y%m%d}",
            f"SUMMARY:EOOD · {s}",
            f"DESCRIPTION:Responsable: {who}. {u} · Modelo del challenge: confirma fechas con tu contable.",
            "BEGIN:VALARM", "TRIGGER:-P3D", "ACTION:DISPLAY", "DESCRIPTION:Recordatorio", "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    p = OUT / "calendario-obligaciones-bulgaria.ics"
    p.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    return p


def build_csv() -> Path:
    p = OUT / "calendario-obligaciones-bulgaria.csv"
    with p.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["fecha", "obligacion", "responsable", "fuente"])
        for d, s, who, u in events():
            w.writerow([d.isoformat(), s, who, u])
    return p


def build_md() -> Path:
    ts = (ROOT / "src/lib/challenges/videos/bulgaria-eood.ts").read_text(encoding="utf-8")

    def grab(name):
        m = re.search(r"export const " + name + r" = `(.*?)`;", ts, re.S)
        return m.group(1) if m else ""

    body = f"""# Prompts · EOOD en Bulgaria (45 MIN CHALLENGE PRO)

> {AVISO}
> Estos prompts ordenan tu caso y preparan preguntas. No sustituyen a un asesor fiscal colegiado.

## 1. Triaje de residencia

```
{grab("PROMPT_TRIAJE")}
```

## 2. Revisar un documento modelo

```
{grab("PROMPT_DOCS")}
```

## 3. Comparar ofertas de contable

```
{grab("PROMPT_CONTABLE")}
```

## 4. Preguntas para tus asesores

```
{grab("PROMPT_ASESOR")}
```

## 5. Instrucciones para un proyecto de ChatGPT

```
Eres analista y preparas reuniones con asesores. No das asesoramiento legal ni fiscal.
Cada dato con su fuente oficial (nra.bg, registryagency.bg, noi.bg, boe.es, agenciatributaria.gob.es) y fecha.
Marca (verificar) lo que pueda haber cambiado. Separa siempre: dónde vivo, desde dónde se dirige la EOOD
y dónde se registra. Responde en español de España.
```
"""
    p = OUT / "prompts-revision-bulgaria-eood.md"
    p.write_text(body, encoding="utf-8")
    return p


if __name__ == "__main__":
    for fn in (build_xlsx, build_guide, build_zip, build_ics, build_csv, build_md):
        print("✓", fn().relative_to(ROOT))
