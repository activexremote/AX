#!/usr/bin/env python3
"""
Genera los descargables del challenge «Salir de España bien: residencia
fiscal, exit tax, paraísos y transparencia fiscal internacional» (línea
Global) en private/challenges/salir-espana/.

    python3 scripts/challenges/salir-espana/build.py

Caso de EJEMPLO, inventado: Sara Ibáñez, desarrolladora autónoma en
Barcelona que se muda a Lisboa el 1 de febrero de 2027, con un piso que
alquila y 180.000 € en fondos. Las notas de la matriz de destinos son
juicios del caso; los importes «supuesto» no son datos de mercado.

Normas comprobadas el 4 de diciembre de 2026 en el BOE y la AEAT. Es
información general, no asesoramiento: confírmalo con un asesor fiscal
colegiado.

Archivos:
  1. plan-salida-espana.xlsx            10 pestañas con fórmulas.
  2. guia-senior-salir-espana.docx      Guía senior con fuentes.
  3. documentos-modelo-salida.zip       Cartas y guiones (docx y md).
  4. checklist-pruebas-vida-fuera.csv   Pruebas, fuerza y dónde guardarlas.
  5. calendario-salida-espana.ics       12 eventos.
  6. calendario-salida-espana.csv       Las mismas fechas con fuente.
  7. prompts-salir-espana.md            Test, dossier y asesor.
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
OUT = ROOT / "private" / "challenges" / "salir-espana"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
DISCLAIMER = (
    "Información general comprobada el 04/12/2026 en el BOE y la AEAT. No es asesoramiento fiscal. "
    "Caso inventado (Sara Ibáñez, Barcelona → Lisboa). Confírmalo con un asesor fiscal colegiado."
)

FUENTES = [
    ("IRPF", "Ley 35/2006 del IRPF: art. 8.2 (5 años en jurisdicción no cooperativa), art. 9 (residencia), art. 91 (TFI), art. 93 (desplazados), art. 95 bis (cambio de residencia). Consolidada a 25-11-2026", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("Sociedades", "Ley 27/2014 del Impuesto sobre Sociedades: art. 8 (residencia y sede de dirección efectiva)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("Lista", "Orden HFP/115/2023, jurisdicciones no cooperativas (versión consolidada)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("Lista", "Orden HAC/649/2026, de 21 de junio (BOE 27-6-2026): salen Barbados, Dominica, Gibraltar, Samoa (offshore), Seychelles y Trinidad y Tobago; entra Rusia (holdings) a los 6 meses; transitoria para periodos no concluidos", "https://www.boe.es/boe/dias/2026/06/27/pdfs/BOE-A-2026-13946.pdf"),
    ("Control", "Directrices del Plan Anual de Control Tributario y Aduanero 2026 (BOE 12-3-2026): simulación de residencia y uso improcedente de convenios", "https://www.boe.es/buscar/act.php?id=BOE-A-2026-5843"),
    ("AEAT", "Modelo 030: cambio de domicilio y residencia; plazo de 3 meses para quien no está en el censo de empresarios", "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G321.shtml"),
    ("AEAT", "No residentes (IRNR, modelo 210)", "https://sede.agenciatributaria.gob.es/Sede/no-residentes.html"),
    ("AEAT", "Alta, modificación y baja en el censo de empresarios (036)", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G303.shtml"),
    ("Convenios", "Convenios de doble imposición firmados por España", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx"),
    ("Identidad", "Cl@ve · registro", "https://clave.gob.es/clave_Home/registro.html"),
    ("Identidad", "Certificado de persona física (FNMT)", "https://www.sede.fnmt.gob.es/certificados/persona-fisica"),
]

LISTA = [
    ("Anguila", "En la lista"),
    ("Bahréin", "En la lista"),
    ("Bermudas", "En la lista"),
    ("Fiji", "En la lista"),
    ("Guam", "En la lista"),
    ("Guernsey", "En la lista"),
    ("Isla de Man", "En la lista"),
    ("Islas Caimán", "En la lista"),
    ("Islas Malvinas", "En la lista"),
    ("Islas Marianas", "En la lista"),
    ("Islas Salomón", "En la lista"),
    ("Islas Turcas y Caicos", "En la lista"),
    ("Islas Vírgenes Británicas", "En la lista"),
    ("Islas Vírgenes de EE. UU.", "En la lista"),
    ("Jersey", "En la lista"),
    ("Palaos", "En la lista"),
    ("Samoa Americana", "En la lista"),
    ("Vanuatu", "En la lista"),
    ("Rusia (régimen de international holding companies)", "Entra: vigor a los 6 meses de la publicación (28-12-2026)"),
    ("Barbados", "Sale (Orden HAC/649/2026); lista anterior para periodos no concluidos"),
    ("Dominica", "Sale; lista anterior para periodos no concluidos"),
    ("Gibraltar", "Sale; lista anterior para periodos no concluidos"),
    ("Samoa (offshore business)", "Sale; lista anterior para periodos no concluidos"),
    ("Seychelles", "Sale; lista anterior para periodos no concluidos"),
    ("Trinidad y Tobago", "Sale; lista anterior para periodos no concluidos"),
]

DARK = "115E59"
F_TITLE = Font(bold=True, size=16, color=DARK)
F_SUB = Font(italic=True, size=10, color="6C6880")
F_HEAD = Font(bold=True, color="FFFFFF")
F_BOLD = Font(bold=True)
FILL_HEAD = PatternFill("solid", fgColor=DARK)
FILL_IN = PatternFill("solid", fgColor="FFF4DC")
FILL_CALC = PatternFill("solid", fgColor="F3F2F8")
FILL_OK = PatternFill("solid", fgColor="E7F6F3")
FILL_BAD = PatternFill("solid", fgColor="FDECEA")
THIN = Side(style="thin", color="E3E1EC")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0 "€"'
WRAP = Alignment(wrap_text=True, vertical="top")


def title(ws, text, sub):
    ws["A1"] = text
    ws["A1"].font = F_TITLE
    ws["A2"] = sub
    ws["A2"].font = F_SUB


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font = F_HEAD
        c.fill = FILL_HEAD
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BORDER


def widths(ws, d):
    for col, w in d.items():
        ws.column_dimensions[col].width = w


def box(c, fill=None, fmt=None, bold=False):
    c.border = BORDER
    if fill:
        c.fill = fill
    if fmt:
        c.number_format = fmt
    if bold:
        c.font = F_BOLD
    c.alignment = Alignment(wrap_text=True, vertical="center")


def yesno(ws):
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ws.add_data_validation(dv)
    return dv


def build_xlsx():
    wb = Workbook()

    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Plan de salida de España", DISCLAIMER)
    for i, l in enumerate([
        "Cómo se usa (amarillo = tus datos · gris = cálculo):",
        "1. Días: año en C3 y cada estancia en España (entrada y salida). Total en F20 y aviso en F21.",
        "2. Test: responde Sí/No. El semáforo de C14 resume los criterios del art. 9.1 LIRPF y la regla del art. 8.2.",
        "3. ExitTax: art. 95 bis LIRPF con tus participaciones.",
        "4. TFI: art. 91 LIRPF y sede de dirección efectiva (art. 8 Ley 27/2014), si tienes una sociedad fuera.",
        "5. Lista: jurisdicciones no cooperativas tras la Orden HAC/649/2026 (y la transitoria).",
        "6. Destinos: matriz ponderada para comparar a dónde irte. Notas = juicios del caso.",
        "7. Costes: año de salida y siguientes. Lo «supuesto» no es dato de mercado: pide presupuesto.",
        "8. Calendario: plazos de tu salida. Fuentes: cada dato con su URL, comprobado el " + VERIFIED + ".",
        "",
        "En Sheets o Excel en español las fórmulas se traducen solas (DATE → FECHA, SUMPRODUCT → SUMAPRODUCTO).",
    ], start=4):
        ws.cell(row=i, column=1, value=l).alignment = WRAP
    ws.column_dimensions["A"].width = 120

    # Test
    ws = wb.create_sheet("Test")
    title(ws, "Test de residencia fiscal (art. 9.1 y 8.2 LIRPF)", "Una herramienta para ordenar hechos, no un dictamen.")
    header(ws, 3, ["Pregunta", "", "Respuesta", "Por qué"])
    dv = yesno(ws)
    rows = [
        ("Días en España en el año (de la pestaña Días)", "=Días!F20", None, "Art. 9.1.a: más de 183 días"),
        ("¿Más de 183 días?", '=IF(C4>183,"Sí","No")', None, "Cuentan las ausencias esporádicas salvo certificado de otro país"),
        ("¿Tu núcleo principal de actividades o intereses económicos está en España?", "No", "in", "Art. 9.1.b: ingresos, clientes, bienes, empresa"),
        ("¿Viven en España tu cónyuge no separado legalmente y tus hijos menores?", "No", "in", "Presunción del art. 9.1 (admite prueba en contrario)"),
        ("¿Tienes certificado de residencia fiscal del nuevo país?", "Sí", "in", "Sin él, las ausencias esporádicas cuentan como días en España"),
        ("Destino (escríbelo como en la pestaña Lista)", "Portugal", "in", "Comprueba la lista vigente en el BOE"),
        ("¿El destino está en la lista de no cooperativas?", '=IF(COUNTIFS(Lista!A:A,C9,Lista!B:B,"En la lista")>0,"Sí","No")', None, "Orden HFP/115/2023 modificada"),
        ("¿Tienes nacionalidad española?", "Sí", "in", "Art. 8.2 sólo afecta a nacionales"),
        ("¿Aplica la regla de los 5 años (art. 8.2)?", '=IF(AND(C10="Sí",C11="Sí"),"Sí","No")', None, "Año del cambio + 4 siguientes"),
    ]
    for i, (k, v, kind, why) in enumerate(rows, start=4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=3, value=v)
        box(c, FILL_IN if kind else FILL_CALC)
        if kind and v in ("Sí", "No"):
            dv.add(c)
        ws.cell(row=i, column=4, value=why)
        box(ws.cell(row=i, column=1))
        box(ws.cell(row=i, column=4))
    ws["A14"] = "Semáforo"
    ws["A14"].font = F_BOLD
    box(
        ws.cell(
            row=14,
            column=3,
            value='=IF(C12="Sí","Sigues siendo contribuyente (art. 8.2)",IF(OR(C5="Sí",C6="Sí"),"Residente en España",IF(C7="Sí","Revisa: presunción familiar",IF(C8="No","Revisa: sin certificado, las ausencias cuentan","No residente (con pruebas)"))))',
        ),
        FILL_CALC,
        bold=True,
    )
    ws.conditional_formatting.add("C14", FormulaRule(formula=['LEFT(C14,2)="No"'], fill=FILL_OK))
    ws.conditional_formatting.add("C14", FormulaRule(formula=['LEFT(C14,2)<>"No"'], fill=FILL_BAD))
    ws["A16"] = "España no parte el año: si eres residente, lo eres todo el año natural. Y la residencia es un hecho: el modelo 030 la comunica, no la decide."
    ws["A16"].alignment = WRAP
    ws.merge_cells("A16:D16")
    ws.row_dimensions[16].height = 32
    widths(ws, {"A": 62, "B": 2, "C": 34, "D": 52})

    # Días
    ws = wb.create_sheet("Días")
    title(ws, "Contador de días en España", "Una fila por estancia en España (entrada y salida, ambas incluidas). Caso: Sara 2027.")
    ws["A3"] = "Año"
    ws["A3"].font = F_BOLD
    box(ws.cell(row=3, column=3, value=2027), FILL_IN)
    header(ws, 5, ["", "Entrada", "Salida", "Días en el año", "Motivo"])
    stays = [
        (dt.date(2027, 1, 1), dt.date(2027, 1, 31), "Antes de salir"),
        (dt.date(2027, 3, 22), dt.date(2027, 3, 28), "Semana Santa"),
        (dt.date(2027, 8, 9), dt.date(2027, 8, 18), "Agosto"),
        (dt.date(2027, 12, 20), dt.date(2027, 12, 31), "Navidad"),
    ]
    for r in range(6, 20):
        ws.cell(row=r, column=1, value=r - 5)
        s = stays[r - 6] if r - 6 < len(stays) else None
        b = ws.cell(row=r, column=2, value=s[0] if s else None)
        c = ws.cell(row=r, column=3, value=s[1] if s else None)
        box(b, FILL_IN, "DD/MM/YYYY")
        box(c, FILL_IN, "DD/MM/YYYY")
        box(ws.cell(row=r, column=4, value=f'=IF(OR(B{r}="",C{r}=""),0,MAX(0,MIN(C{r},DATE($C$3,12,31))-MAX(B{r},DATE($C$3,1,1))+1))'), FILL_CALC)
        box(ws.cell(row=r, column=5, value=s[2] if s else None), FILL_IN)
    ws["E20"] = "Total en España"
    ws["E20"].font = F_BOLD
    box(ws.cell(row=20, column=6, value="=SUM(D6:D19)"), FILL_CALC, bold=True)
    ws["E21"] = "Aviso"
    box(ws.cell(row=21, column=6, value='=IF(F20>183,"Residente por días",IF(F20>=150,"Cerca del límite","Por debajo de 183"))'), FILL_CALC, bold=True)
    ws["E22"] = "Margen hasta 183"
    box(ws.cell(row=22, column=6, value="=183-F20"), FILL_CALC)
    ws.conditional_formatting.add("F20:F21", FormulaRule(formula=["$F$20>=150"], fill=FILL_BAD))
    ws.conditional_formatting.add("F20:F21", FormulaRule(formula=["$F$20<150"], fill=FILL_OK))
    ws["A24"] = "Ojo: las ausencias esporádicas se suman a los días en España salvo que acredites tu residencia fiscal en otro país (art. 9.1.a LIRPF). Guarda billetes y tarjetas de embarque de cada estancia."
    ws["A24"].alignment = WRAP
    ws.merge_cells("A24:F24")
    ws.row_dimensions[24].height = 32
    widths(ws, {"A": 5, "B": 14, "C": 14, "D": 14, "E": 22, "F": 22})

    # ExitTax
    ws = wb.create_sheet("ExitTax")
    title(ws, "Ganancias por cambio de residencia (art. 95 bis LIRPF)", "Calcula si aplica. La valoración exacta (cotización, patrimonio neto, capitalización al 20 %) la hace tu asesor.")
    header(ws, 3, ["Dato", "", "Valor", "Nota"])
    dv = yesno(ws)
    ex = [
        ("Periodos como contribuyente en los 15 anteriores al último", 12, "0", "Hace falta 10 o más"),
        ("Valor de mercado de todas tus acciones y participaciones", 180000, EUR, "Fondos incluidos (IIC: valor liquidativo)"),
        ("Valor de adquisición de esas acciones y participaciones", 150000, EUR, "Supuesto del caso"),
        ("Mayor porcentaje en una sola entidad", 0, "0%", "Más del 25 % activa el umbral de 1.000.000 €"),
        ("Valor de mercado de esa participación", 0, EUR, ""),
        ("¿Te vas a la UE o al EEE con intercambio de información?", "Sí", None, "Opción del apartado 6"),
    ]
    for i, (k, v, fmt, nt) in enumerate(ex, start=4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=3, value=v)
        box(c, FILL_IN, fmt if fmt != "0" else None)
        if v in ("Sí", "No"):
            dv.add(c)
        ws.cell(row=i, column=4, value=nt)
        box(ws.cell(row=i, column=1))
        box(ws.cell(row=i, column=4))
    ws["A11"] = "¿Aplica?"
    ws["A11"].font = F_BOLD
    box(ws.cell(row=11, column=3, value='=IF(C4<10,"No aplica (menos de 10 años)",IF(C5>4000000,"Aplica (total > 4.000.000 €)",IF(AND(C7>0.25,C8>1000000),"Aplica (> 25 % y > 1.000.000 €)","No aplica")))'), FILL_CALC, bold=True)
    ws["A12"] = "Ganancia aproximada (si aplica por el total)"
    box(ws.cell(row=12, column=3, value='=IF(LEFT(C11,6)="Aplica",MAX(0,C5-C6),0)'), FILL_CALC, EUR)
    ws["A13"] = "Opción UE/EEE"
    box(ws.cell(row=13, column=3, value='=IF(AND(LEFT(C11,6)="Aplica",C9="Sí"),"Puedes optar: sólo se autoliquida si vendes o sales de la UE/EEE en 10 años (comunicarlo)","—")'), FILL_CALC)
    ws.conditional_formatting.add("C11", FormulaRule(formula=['LEFT(C11,2)="No"'], fill=FILL_OK))
    ws.conditional_formatting.add("C11", FormulaRule(formula=['LEFT(C11,6)="Aplica"'], fill=FILL_BAD))
    ws["A15"] = "Si aplica por la letra b) (más del 25 %), sólo se computa esa participación. La ganancia es renta del ahorro del último periodo como residente. Si vuelves en 5 años sin vender y aplazaste, la deuda se extingue."
    ws["A15"].alignment = WRAP
    ws.merge_cells("A15:D15")
    ws.row_dimensions[15].height = 44
    widths(ws, {"A": 60, "B": 2, "C": 40, "D": 44})

    # TFI
    ws = wb.create_sheet("TFI")
    title(ws, "Transparencia fiscal internacional (art. 91 LIRPF) y sede de dirección efectiva", "EJEMPLO HIPOTÉTICO (no es Sara, que no tiene sociedades): sociedad extranjera que no paga impuesto sobre beneficios retenidos.")
    header(ws, 3, ["Dato", "", "Valor", "Nota"])
    dv = yesno(ws)
    tf = [
        ("¿Sigues siendo residente fiscal en España?", "Sí", None, "La TFI se aplica a contribuyentes del IRPF"),
        ("Participación (sola o con familia hasta 2.º grado)", 1.0, "0%", "50 % o más"),
        ("Impuesto pagado por la entidad sobre esas rentas", 0, EUR, ""),
        ("Impuesto que correspondería según el Impuesto sobre Sociedades español", 5000, EUR, "Calcúlalo con tu asesor"),
        ("¿Tiene organización de medios materiales y personales?", "No", None, "Si no, se imputa la renta total"),
        ("¿Obtiene rentas pasivas (alquileres, dividendos, intereses…)?", "No", None, "Art. 91.3"),
        ("¿Se dirige desde España (decisiones, firma, cuenta)?", "Sí", None, "Art. 8 Ley 27/2014"),
    ]
    for i, (k, v, fmt, nt) in enumerate(tf, start=4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=3, value=v)
        box(c, FILL_IN, fmt)
        if v in ("Sí", "No"):
            dv.add(c)
        ws.cell(row=i, column=4, value=nt)
        box(ws.cell(row=i, column=1))
        box(ws.cell(row=i, column=4))
    ws["A12"] = "Impuesto pagado / impuesto español"
    box(ws.cell(row=12, column=3, value='=IF(C7=0,"—",C6/C7)'), FILL_CALC, "0%")
    ws["A13"] = "TFI"
    ws["A13"].font = F_BOLD
    box(ws.cell(row=13, column=3, value='=IF(C4="No","No aplica (no residente)",IF(C5<0.5,"No aplica (control < 50 %)",IF(AND(C7>0,C6>=0.75*C7),"No aplica (tributa 75 % o más)",IF(C8="No","Riesgo: imputa la renta total",IF(C9="Sí","Riesgo: imputa rentas pasivas","Revisa con tu asesor")))))'), FILL_CALC, bold=True)
    ws["A14"] = "Sede de dirección efectiva"
    ws["A14"].font = F_BOLD
    box(ws.cell(row=14, column=3, value='=IF(C10="Sí","Riesgo: puede ser residente en España","Sin indicio")'), FILL_CALC, bold=True)
    for cell in ("C13", "C14"):
        ws.conditional_formatting.add(cell, FormulaRule(formula=[f'LEFT({cell},6)="Riesgo"'], fill=FILL_BAD))
        ws.conditional_formatting.add(cell, FormulaRule(formula=[f'LEFT({cell},6)<>"Riesgo"'], fill=FILL_OK))
    widths(ws, {"A": 64, "B": 2, "C": 40, "D": 40})

    # Lista
    ws = wb.create_sheet("Lista")
    title(ws, "Jurisdicciones no cooperativas", "Orden HFP/115/2023 modificada por la Orden HAC/649/2026 (BOE 27-6-2026). Consulta el BOE el día que decidas.")
    header(ws, 3, ["Jurisdicción", "Estado"])
    for i, (k, st) in enumerate(LISTA, start=4):
        ws.cell(row=i, column=1, value=k)
        ws.cell(row=i, column=2, value=st)
        box(ws.cell(row=i, column=1), FILL_BAD if st == "En la lista" else None)
        box(ws.cell(row=i, column=2))
    n = 4 + len(LISTA) + 1
    ws.cell(row=n, column=1, value="Transitoria: para los tributos cuyo periodo no hubiera concluido al entrar en vigor (28-6-2026), se aplica la lista anterior. Para el IRPF 2026, Gibraltar y los demás que salen siguen contando.").alignment = WRAP
    ws.merge_cells(start_row=n, start_column=1, end_row=n, end_column=2)
    ws.row_dimensions[n].height = 44
    ws.cell(row=n + 1, column=1, value="El Test sólo cuenta las filas con estado «En la lista». Para el IRPF 2026, cambia a «En la lista» el estado de las que salen (transitoria).").alignment = WRAP
    ws.merge_cells(start_row=n + 1, start_column=1, end_row=n + 1, end_column=2)
    ws.row_dimensions[n + 1].height = 32
    widths(ws, {"A": 46, "B": 70})

    # Destinos
    ws = wb.create_sheet("Destinos")
    title(ws, "Matriz ponderada de destinos", "Notas 1–5 = juicios del caso, no datos de mercado.")
    destinos = ["Portugal", "Andorra", "Emiratos", "Bahréin"]
    header(ws, 3, ["Criterio", "Peso"] + destinos + ["Por qué (caso)"])
    crit = [
        ("Convenio con España y fuera de la lista", 30, [5, 5, 5, 1], "Bahréin está en la lista: art. 8.2 si tienes nacionalidad española"),
        ("Carga fiscal total", 20, [3, 4, 5, 5], "Depende del régimen local: confírmalo allí"),
        ("Residencia legal sencilla", 15, [5, 2, 3, 3], "UE: libre circulación; Andorra: cupo y AFA"),
        ("Coste de vida", 10, [4, 2, 2, 3], "Juicio del caso"),
        ("Horario con clientes y vida", 15, [5, 4, 3, 2], "Clientes en Alemania y EE. UU."),
        ("Riesgo de inspección", 10, [4, 3, 2, 1], "Destinos de baja tributación reciben más preguntas"),
    ]
    dvw = DataValidation(type="whole", operator="between", formula1="0", formula2="100")
    dvn = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
    ws.add_data_validation(dvw)
    ws.add_data_validation(dvn)
    for i, (k, w, notas, why) in enumerate(crit, start=4):
        ws.cell(row=i, column=1, value=k)
        c = ws.cell(row=i, column=2, value=w)
        box(c, FILL_IN)
        dvw.add(c)
        for j, nv in enumerate(notas):
            cc = ws.cell(row=i, column=3 + j, value=nv)
            box(cc, FILL_IN)
            dvn.add(cc)
        ws.cell(row=i, column=7, value=why)
        box(ws.cell(row=i, column=1))
        box(ws.cell(row=i, column=7))
    ws["A10"] = "Suma de pesos"
    box(ws.cell(row=10, column=2, value="=SUM(B4:B9)"), FILL_CALC, bold=True)
    ws.conditional_formatting.add("B10", CellIsRule(operator="notEqual", formula=["100"], fill=FILL_BAD))
    ws["A12"] = "Nota ponderada"
    ws["A12"].font = F_BOLD
    for j in range(4):
        col = "CDEF"[j]
        box(ws.cell(row=12, column=3 + j, value=f"=SUMPRODUCT($B$4:$B$9,{col}4:{col}9)/100"), FILL_CALC, "0.00", bold=True)
    ws["A13"] = "Ganador"
    box(ws.cell(row=13, column=3, value="=INDEX($C$3:$F$3,MATCH(MAX(C12:F12),C12:F12,0))"), FILL_OK, bold=True)
    ws["A14"] = "Ventaja sobre el segundo"
    box(ws.cell(row=14, column=3, value="=LARGE(C12:F12,1)-LARGE(C12:F12,2)"), FILL_CALC, "0.00")
    widths(ws, {"A": 40, "B": 8, "C": 14, "D": 14, "E": 14, "F": 14, "G": 60})

    # Costes
    ws = wb.create_sheet("Costes")
    title(ws, "Costes y rentas en España: año de salida y siguientes", "Lo «supuesto» no es dato de mercado. Tipos de IRNR: confírmalos con tu asesor.")
    header(ws, 3, ["Concepto", "", "Año de salida", "Años siguientes", "Origen"])
    ws["A4"] = "Alquiler mensual del piso"
    box(ws.cell(row=4, column=3, value=1300), FILL_IN, EUR)
    ws["E4"] = "Caso"
    ws["A5"] = "Meses alquilados"
    box(ws.cell(row=5, column=3, value=11), FILL_IN)
    box(ws.cell(row=5, column=4, value=12), FILL_IN)
    ws["E5"] = "Caso: alquila desde febrero"
    ws["A6"] = "Gastos deducibles del alquiler al año (IBI, comunidad, seguro, amortización…)"
    box(ws.cell(row=6, column=3, value=4000), FILL_IN, EUR)
    box(ws.cell(row=6, column=4, value=4000), FILL_IN, EUR)
    ws["E6"] = "SUPUESTO del caso"
    ws["A7"] = "Tipo del IRNR (residente UE/EEE)"
    box(ws.cell(row=7, column=3, value=0.19), FILL_IN, "0%")
    box(ws.cell(row=7, column=4, value=0.19), FILL_IN, "0%")
    ws["E7"] = "TRLIRNR · confírmalo"
    ws["A8"] = "IRNR estimado del alquiler"
    box(ws.cell(row=8, column=3, value="=MAX(0,C4*C5-C6)*C7"), FILL_CALC, EUR, bold=True)
    box(ws.cell(row=8, column=4, value="=MAX(0,C4*D5-D6)*D7"), FILL_CALC, EUR, bold=True)
    gastos = [
        ("Asesor fiscal colegiado: planificación de la salida", 600, 0, "SUPUESTO: pide presupuesto"),
        ("Última renta como residente (preparación)", 200, 0, "SUPUESTO"),
        ("Modelo 210 del alquiler (preparación)", 150, 150, "SUPUESTO"),
        ("Revisión anual con tu asesor", 0, 300, "SUPUESTO"),
        ("Traducciones juradas (si te las piden)", 60, 0, "SUPUESTO"),
        ("Modelo 030", 0, 0, "Gratis (AEAT)"),
        ("Certificado de residencia fiscal del nuevo país", 0, 0, "Confírmalo allí"),
    ]
    for i, (k, a, b, o) in enumerate(gastos, start=10):
        ws.cell(row=i, column=1, value=k)
        box(ws.cell(row=i, column=3, value=a), FILL_IN, EUR)
        box(ws.cell(row=i, column=4, value=b), FILL_IN, EUR)
        ws.cell(row=i, column=5, value=o)
        box(ws.cell(row=i, column=1))
    last = 9 + len(gastos)
    ws.cell(row=last + 2, column=1, value="Total costes de gestión").font = F_BOLD
    box(ws.cell(row=last + 2, column=3, value=f"=SUM(C10:C{last})"), FILL_CALC, EUR, bold=True)
    box(ws.cell(row=last + 2, column=4, value=f"=SUM(D10:D{last})"), FILL_CALC, EUR, bold=True)
    ws.cell(row=last + 3, column=1, value="Total con IRNR del alquiler").font = F_BOLD
    box(ws.cell(row=last + 3, column=3, value=f"=C{last+2}+C8"), FILL_CALC, EUR, bold=True)
    box(ws.cell(row=last + 3, column=4, value=f"=D{last+2}+D8"), FILL_CALC, EUR, bold=True)
    widths(ws, {"A": 62, "B": 2, "C": 16, "D": 16, "E": 30})

    # Calendario
    ws = wb.create_sheet("Calendario")
    title(ws, "Calendario de la salida (caso)", "Las fechas de la campaña de la renta las publica la AEAT cada año: confírmalas.")
    header(ws, 3, ["Fecha", "Qué", "Detalle y fuente"])
    for i, (d, s, desc) in enumerate(sorted(EVENTS), start=4):
        box(ws.cell(row=i, column=1, value=d), None, "DD/MM/YYYY")
        box(ws.cell(row=i, column=2, value=s))
        box(ws.cell(row=i, column=3, value=desc))
    widths(ws, {"A": 14, "B": 50, "C": 90})

    # Fuentes
    ws = wb.create_sheet("Fuentes")
    title(ws, "Fuentes oficiales", "Comprobadas el " + VERIFIED + ".")
    header(ws, 3, ["Tema", "Dato", "URL", "Comprobado"])
    for i, (tema, dato, url) in enumerate(FUENTES, start=4):
        ws.cell(row=i, column=1, value=tema)
        ws.cell(row=i, column=2, value=dato).alignment = WRAP
        c = ws.cell(row=i, column=3, value=url)
        c.hyperlink = url
        c.font = Font(color="0B57D0", underline="single")
        ws.cell(row=i, column=4, value=VERIFIED)
        for col in range(1, 5):
            ws.cell(row=i, column=col).border = BORDER
        ws.row_dimensions[i].height = 44
    widths(ws, {"A": 12, "B": 80, "C": 70, "D": 12})

    for s in wb.worksheets:
        if s.title != "Instrucciones":
            s.freeze_panes = "A4"
    path = OUT / "plan-salida-espana.xlsx"
    wb.save(path)
    return path


EVENTS: list[tuple[dt.date, str, str]] = [
    (dt.date(2027, 1, 29), "Baja de actividad (036/037) y en autónomos, si procede", "Antes de salir. Confírmalo con tu asesor. Fuente: AEAT (036)."),
    (dt.date(2027, 1, 29), "Avisar a los bancos: no residente y dirección nueva", "Pide el certificado de no residente que te indique cada banco."),
    (dt.date(2027, 2, 1), "Salida de España (caso)", "Apunta la fecha en la pestaña Días y guarda el billete."),
    (dt.date(2027, 3, 31), "Contador de días · revisión T1", "Pestaña Días: ¿cuántos llevas?"),
    (dt.date(2027, 4, 1), "Campaña de la Renta 2026 (último IRPF como residente)", "Fechas exactas: las publica la AEAT. Confírmalas."),
    (dt.date(2027, 4, 30), "Límite para el modelo 030", "3 meses desde el cambio (personas fuera del censo de empresarios). Fuente: AEAT, procedimiento G321."),
    (dt.date(2027, 6, 30), "Contador de días · revisión T2 y cierre habitual de la Renta", "Confirma con la AEAT la fecha final de la campaña."),
    (dt.date(2027, 9, 30), "Contador de días · revisión T3", "Si te acercas a 150, replanifica los viajes."),
    (dt.date(2027, 12, 15), "Contador de días · revisión anual", "Antes de las fiestas: ¿cuántos días te quedan?"),
    (dt.date(2027, 12, 31), "Cerrar el dossier 2027", "Carpeta del año completa: certificado (cuando llegue), alquiler, registro, sanidad, extractos, billetes."),
    (dt.date(2028, 1, 15), "Pedir el certificado de residencia fiscal de 2027", "A la administración fiscal del nuevo país. Confirma allí el procedimiento."),
    (dt.date(2028, 1, 20), "Revisar con tu asesor el IRNR del alquiler de 2027 (modelo 210)", "Plazos según la AEAT. Fuente: AEAT, no residentes."),
]


# ── DOCX ──────────────────────────────────────────────────
def shade(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcPr.append(shd)


def new_doc():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2)
        s.top_margin = s.bottom_margin = Cm(1.8)
    return doc


def table(doc, head, rows, widths_cm=None):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        r = c.paragraphs[0].add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(c, DARK)
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = str(v)
    if widths_cm:
        for row in t.rows:
            for i, w in enumerate(widths_cm):
                row.cells[i].width = Cm(w)
    for row in t.rows:
        for c in row.cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(9)
    doc.add_paragraph()


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]
    c.text = text
    shade(c, fill)
    for p in c.paragraphs:
        for r in p.runs:
            r.font.size = Pt(9.5)
    doc.add_paragraph()


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def numbered(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Number")


def build_docx():
    doc = new_doc()
    doc.add_heading("Salir de España bien", 0)
    doc.add_paragraph("Residencia fiscal, exit tax, paraísos y transparencia fiscal internacional · Guía senior · 45 MIN CHALLENGE · línea Global")
    note(doc, DISCLAIMER)

    doc.add_heading("1. La idea que lo ordena todo", 1)
    bullets(doc, [
        "La residencia fiscal es un hecho: dónde vives, dónde están tus intereses y tu familia. El modelo 030 comunica el cambio, no lo decide.",
        "España no parte el año: si en un año natural eres residente, lo eres todo el año y tributas por tu renta mundial.",
        "La carga de la prueba es práctica: si Hacienda pregunta, contestas con documentos. Por eso el centro del plan es el dossier.",
    ])

    doc.add_heading("2. Los criterios del art. 9.1 LIRPF", 1)
    table(doc, ["Criterio", "Texto (resumen)", "Cómo se prueba lo contrario"], [
        ("a) Permanencia", "Más de 183 días en el año natural en España. Se computan las ausencias esporádicas salvo que acredites tu residencia fiscal en otro país. Si es una jurisdicción no cooperativa, Hacienda puede exigir que pruebes 183 días allí.", "Contador de días, billetes, certificado de residencia fiscal del nuevo país"),
        ("b) Intereses económicos", "Que radique en España el núcleo principal o la base de tus actividades o intereses económicos, directa o indirectamente.", "Clientes y trabajo desde fuera, cuentas y bienes principales fuera, sociedades dirigidas desde fuera"),
        ("Presunción", "Se presume residencia si residen habitualmente en España tu cónyuge no separado legalmente y tus hijos menores que dependan de ti.", "Admite prueba en contrario; mejor si la familia se muda contigo"),
    ], [3, 8.5, 5.5])

    doc.add_heading("3. El año de la salida y el caso de Sara (inventado)", 1)
    bullets(doc, [
        "Sara sale el 1 de febrero de 2027. 2026: residente todo el año (último IRPF como residente, en la campaña de 2027).",
        "2027: 60 días en España (enero 31, Semana Santa 7, agosto 10, Navidad 12). Sin cónyuge ni hijos. Clientes en Alemania y EE. UU., trabajo desde Lisboa. Piso de Barcelona alquilado a un tercero.",
        "Si hubiera salido en septiembre, 2027 habría sido un año de residente en España por todo.",
    ])

    doc.add_heading("4. Trámites", 1)
    numbered(doc, [
        "Identidad digital antes de irte: Cl@ve o certificado de la FNMT.",
        "Modelo 030 (sede AEAT, procedimiento G321): domicilio en el extranjero, condición de no residente y fecha de efectos. Plazo: 3 meses desde el cambio para quien no está en el censo de empresarios (si lo estás, el cambio va por el 036/037).",
        "Baja de la actividad (036/037) y en la Seguridad Social si eras autónomo o autónoma.",
        "Bancos: dirección nueva y certificado de no residente.",
        "Padrón: baja en tu ayuntamiento al inscribirte en el registro de matrícula consular del nuevo país (confírmalo con el consulado).",
        "Certificado de residencia fiscal del nuevo país, cada año.",
    ])

    doc.add_heading("5. Convenios: si los dos países te reclaman", 1)
    bullets(doc, [
        "Los convenios de doble imposición (lista en hacienda.gob.es) resuelven la doble residencia con el art. 4: vivienda permanente, centro de intereses vitales, estancia habitual y nacionalidad, por ese orden.",
        "Plan de control 2026: la AEAT cita el «acogimiento improcedente a convenios de doble imposición». El certificado de residencia sólo vale si los hechos lo sostienen.",
    ])

    doc.add_heading("6. La regla de los 5 años (art. 8.2 LIRPF)", 1)
    bullets(doc, [
        "Las personas de nacionalidad española que acrediten su nueva residencia en un país o territorio considerado paraíso fiscal (hoy, jurisdicción no cooperativa) siguen siendo contribuyentes del IRPF el año del cambio y los cuatro siguientes.",
        "Lista vigente: Orden HFP/115/2023 modificada por la Orden HAC/649/2026 (BOE 27-6-2026). Salen Barbados, Dominica, Gibraltar, Samoa (régimen offshore), Seychelles y Trinidad y Tobago. Entra Rusia por su régimen de international holding companies, en vigor a los 6 meses.",
        "Transitoria: para los tributos cuyo periodo impositivo no hubiera concluido a la entrada en vigor, se aplica la lista anterior. Para el IRPF 2026, los que salen siguen contando.",
        "En la lista hoy: Anguila, Bahréin, Bermudas, Fiji, Guam, Guernsey, Isla de Man, Islas Caimán, Islas Malvinas, Islas Marianas, Islas Salomón, Islas Turcas y Caicos, Islas Vírgenes Británicas, Islas Vírgenes de EE. UU., Jersey, Palaos, Samoa Americana y Vanuatu (más Rusia en el régimen citado).",
    ])

    doc.add_heading("7. Exit tax (art. 95 bis LIRPF)", 1)
    bullets(doc, [
        "Aplica si fuiste contribuyente al menos 10 de los 15 periodos anteriores al último que declares y tus acciones o participaciones valen más de 4.000.000 €, o, sin llegar, tienes más del 25 % de una entidad cuya participación vale más de 1.000.000 € (en ese caso sólo por esa participación).",
        "La ganancia (valor de mercado − valor de adquisición) es renta del ahorro del último periodo como residente.",
        "Aplazamiento por desplazamiento laboral temporal a un país que no sea paraíso fiscal, o por otro motivo a un país con convenio con intercambio de información: si vuelves en 5 ejercicios sin vender, la deuda se extingue.",
        "Si te vas a la UE/EEE con intercambio efectivo de información puedes optar por autoliquidar sólo si, en los 10 ejercicios siguientes, vendes, dejas de residir en la UE/EEE o incumples la comunicación.",
        "Si te vas a una jurisdicción no cooperativa y sigues siendo contribuyente por el art. 8.2, también se aplica (apartado 7).",
    ])

    doc.add_heading("8. Transparencia fiscal internacional y sede de dirección efectiva", 1)
    bullets(doc, [
        "Art. 91 LIRPF: mientras seas residente, si tú (con entidades vinculadas o familia hasta 2.º grado) controlas el 50 % o más de una entidad no residente que paga menos del 75 % de lo que pagaría con el Impuesto sobre Sociedades español, imputas sus rentas: toda la renta si no tiene medios materiales y personales; si los tiene, las rentas pasivas del apartado 3.",
        "Art. 8 de la Ley 27/2014: una sociedad es residente en España si tiene aquí su sede de dirección efectiva. Tu SL española no se muda contigo; una sociedad extranjera dirigida desde España puede ser española a efectos fiscales.",
        "Plan de control 2026: atención a sociedades instrumentales para eludir IRPF y Patrimonio.",
    ])

    doc.add_heading("9. Lo que sigue en España como no residente", 1)
    bullets(doc, [
        "Rentas de fuente española (alquiler, intereses, ganancias por inmuebles): Impuesto sobre la Renta de no Residentes, modelo 210. Para residentes en la UE/EEE con intercambio de información, tipo del 19 % y gastos deducibles en el alquiler (confírmalo con tu asesor).",
        "Patrimonio por obligación real por los bienes situados en España, si superas los umbrales.",
        "Clientes españoles: pueden tener que retenerte; tu certificado de residencia fiscal y el convenio pueden reducir o eliminar la retención según la renta.",
    ])

    doc.add_heading("10. Si vuelves (art. 93 LIRPF)", 1)
    bullets(doc, [
        "Régimen de desplazados: si no has sido residente en los 5 periodos anteriores y te desplazas por contrato de trabajo (incluido teletrabajo), por ser administrador, por actividad emprendedora o como profesional altamente cualificado de empresas emergentes.",
        "Tributas por el IRNR con escala especial (24 % hasta 600.000 €; 47 % por encima) el año del cambio y los 5 siguientes. Requisitos y opción: con tu asesor.",
    ])

    doc.add_heading("11. Señales que llevan a preguntas de Hacienda", 1)
    table(doc, ["Señal", "Prueba que la contesta"], [
        ("Vivienda en España disponible para ti", "Contrato de alquiler a un tercero o venta"),
        ("Padrón en España", "Baja e inscripción consular"),
        ("Médico de cabecera y uso de la sanidad pública aquí", "Sanidad o seguro en el nuevo país"),
        ("Coche matriculado y asegurado aquí", "Venta o uso documentado"),
        ("Cuentas con domicilio español", "Dirección nueva y certificado de no residente"),
        ("Gastos con tarjeta en España muchos meses", "Extractos del nuevo país, contador de días"),
        ("Sociedad española o extranjera dirigida desde España", "Actas, firmas y decisiones fuera; asesor"),
        ("Cónyuge e hijos menores en España", "Mudanza familiar o prueba en contrario sólida"),
    ], [8, 9])

    doc.add_heading("12. Checklist de pruebas de vida fuera", 1)
    bullets(doc, [
        "Certificado de residencia fiscal del nuevo país (uno por año).",
        "Contrato de alquiler o escritura y suministros a tu nombre.",
        "Registro como residente allí y, si es UE, el certificado de registro de ciudadano de la UE.",
        "Seguridad social o seguro de salud del nuevo país.",
        "Declaración de impuestos presentada allí.",
        "Cuenta bancaria local, extractos y recibos de gastos cotidianos.",
        "Billetes, tarjetas de embarque y contador de días.",
    ])

    doc.add_heading("13. Pros y contras honestos", 1)
    table(doc, ["Pros", "Contras"], [
        ("Si te vas de verdad, dejas de tributar en España por tu renta mundial", "Sigues tributando aquí por tus rentas españolas (IRNR)"),
        ("Destinos con convenio y fuera de la lista: reglas claras", "Destinos de la lista: 5 años más en el IRPF si tienes nacionalidad española"),
        ("Régimen de desplazados si vuelves tras 5 años", "Exit tax si tienes participaciones grandes"),
        ("Un dossier ordenado cierra una inspección rápido", "Mantenerlo exige constancia cada año"),
    ], [8.5, 8.5])

    doc.add_heading("14. Cuándo NO te conviene irte «fiscalmente»", 1)
    bullets(doc, [
        "Si tu familia, tu casa y tus clientes siguen aquí y sólo vas a «cambiar la dirección».",
        "Si vas a pasar en España más de 183 días entre visitas, trabajo y fiestas.",
        "Si tu destino está en la lista y tienes nacionalidad española: 5 años más en el IRPF.",
        "Si tienes participaciones por encima de los umbrales del art. 95 bis y no has planificado el exit tax.",
        "Si vas a seguir dirigiendo tu sociedad desde España.",
    ])

    doc.add_heading("15. Preguntas para tu asesor fiscal colegiado", 1)
    numbered(doc, [
        "¿Cuál es mi último año como residente y qué declaro en él?",
        "¿Qué fecha de efectos pongo en el 030 y qué más debo comunicar (036/037, bancos, padrón)?",
        "¿Qué convenio me aplica y cómo pruebo el art. 4 si los dos países me reclaman?",
        "¿Dónde está mi centro de intereses económicos con mis bienes actuales?",
        "¿Me afecta el art. 95 bis? ¿Me conviene la opción UE/EEE o el aplazamiento?",
        "¿Mi destino está en la lista vigente? ¿Me afecta la transitoria?",
        "¿Mis sociedades (españolas o extranjeras) cambian de residencia o generan TFI?",
        "¿Cómo tributan mis rentas españolas como no residente y qué modelos presento?",
        "¿Retendrán mis clientes españoles? ¿Qué les envío?",
        "Si vuelvo, ¿podría aplicar el art. 93?",
    ])

    doc.add_heading("Fuentes", 1)
    for tema, dato, url in FUENTES:
        doc.add_paragraph(f"{tema} · {dato}: {url}", style="List Bullet")
    path = OUT / "guia-senior-salir-espana.docx"
    doc.save(path)
    return path


MODELO = "MODELO GENÉRICO: no es un documento oficial ni asesoramiento. Revísalo con tu asesor fiscal colegiado antes de usarlo."


def docx_bytes(title_text, paragraphs):
    doc = new_doc()
    doc.add_heading(title_text, 1)
    note(doc, MODELO)
    for p in paragraphs:
        doc.add_paragraph(p)
    bio = io.BytesIO()
    doc.save(bio)
    return bio.getvalue()


def build_zip():
    files = {
        "01-carta-bancos-no-residencia.docx": docx_bytes("Comunicación al banco: cambio de residencia", [
            "A [banco], oficina [ ]. Titular: [nombre], NIF [ ].",
            "Les comunico que desde el [fecha] resido en [país], en [dirección completa]. Les ruego que actualicen mi domicilio y mi condición de no residente en todos mis contratos (cuentas [IBAN], tarjetas, inversiones).",
            "Adjunto [certificado de residencia fiscal / documento que el banco indique]. Les ruego que me indiquen si necesitan algún certificado o formulario adicional para la condición de no residente.",
            "Fecha y firma: ____________",
        ]),
        "02-carta-clientes-certificado.docx": docx_bytes("Carta a clientes: residencia fiscal y facturación", [
            "Estimado cliente:",
            "Desde el [fecha] mi residencia fiscal está en [país]. Adjunto el certificado de residencia fiscal de [año] emitido por [autoridad], a efectos del convenio para evitar la doble imposición entre España y [país].",
            "A partir de la factura [número], mis facturas incluirán mis datos fiscales de [país]. Si su departamento financiero necesita algún formulario adicional para aplicar el convenio, indíquenmelo.",
            "Atentamente, [nombre]",
        ]),
        "03-peticion-certificado-residencia.md": (
            "# Petición del certificado de residencia fiscal (guion)\n\n> " + MODELO + "\n\n"
            "Pídelo a la administración fiscal del nuevo país. Indica siempre:\n\n"
            "- Nombre, número fiscal local y dirección.\n- Año o periodo que debe cubrir.\n"
            "- Que es «a efectos del convenio para evitar la doble imposición con España».\n"
            "- Idioma (si sólo lo emiten en el idioma local, pregunta a tu asesor si necesitas traducción jurada).\n\n"
            "Pídelo cada año, en cuanto el periodo esté cerrado.\n"
        ).encode("utf-8"),
        "04-indice-dossier-anual.md": (
            "# Índice del dossier de residencia · [año]\n\n> " + MODELO + "\n\n"
            "| Carpeta | Contenido | Fuerza | ¿Hecho? |\n|---|---|---|---|\n"
            "| 01 Certificado de residencia fiscal | PDF del año | Fuerte | |\n"
            "| 02 Vivienda | Contrato, suministros, recibos | Fuerte | |\n"
            "| 03 Registro y sanidad | Registro de residente, tarjeta sanitaria o seguro | Fuerte | |\n"
            "| 04 Seguridad social | Alta y cotizaciones | Fuerte | |\n"
            "| 05 Impuestos allí | Declaración y justificante | Fuerte | |\n"
            "| 06 Dinero | Extractos de la cuenta local, recibos | Apoyo | |\n"
            "| 07 Viajes | Billetes, tarjetas de embarque, contador de días | Apoyo | |\n"
            "| 08 España | 030, cartas a bancos y clientes, modelos 210 | Apoyo | |\n"
        ).encode("utf-8"),
        "05-guion-opcion-art-95-bis.md": (
            "# Opción del art. 95 bis.6 LIRPF (traslado a la UE/EEE): qué comunicar\n\n> " + MODELO + "\n\n"
            "Según el art. 95 bis.6.c, quien opta debe comunicar a la AEAT, en los términos del Reglamento:\n\n"
            "1. La opción por el régimen especial.\n2. La ganancia patrimonial puesta de manifiesto.\n"
            "3. El Estado al que traslada la residencia y el domicilio, y sus variaciones.\n"
            "4. El mantenimiento de la titularidad de las acciones o participaciones.\n\n"
            "Pregunta a tu asesor por el procedimiento y el plazo vigentes en la sede de la AEAT.\n"
        ).encode("utf-8"),
        "06-guion-modelo-030.md": (
            "# Modelo 030: lo que tienes que tener a mano\n\n> " + MODELO + "\n\n"
            "Trámite: sede.agenciatributaria.gob.es → procedimiento G321.\n\n"
            "- Identificación: Cl@ve, certificado electrónico o número de referencia.\n"
            "- Domicilio completo en el extranjero (calle, número, código postal, ciudad, país).\n"
            "- Condición de no residente fiscal en España y fecha desde la que tiene efectos.\n"
            "- Plazo: 3 meses desde el cambio (personas físicas fuera del censo de empresarios; si estás en él, va por el 036/037).\n"
            "- Guarda el justificante en la carpeta 08 del dossier.\n"
        ).encode("utf-8"),
        "07-checklist-antes-de-irte.md": (
            "# Antes de irte\n\n> " + MODELO + "\n\n"
            "- [ ] Cl@ve o certificado FNMT activos\n- [ ] Contador de días creado\n- [ ] Reunión con tu asesor fiscal colegiado\n"
            "- [ ] Baja de actividad (036/037) y Seguridad Social, si procede\n- [ ] Bancos avisados\n"
            "- [ ] Contrato de alquiler de tu vivienda en España a un tercero (si la mantienes)\n"
            "- [ ] Inscripción consular y baja en el padrón (confírmalo con el consulado)\n"
            "- [ ] Sociedades: dónde se dirigen a partir de ahora\n"
            "- [ ] Exit tax: valor de tus participaciones calculado\n"
        ).encode("utf-8"),
    }
    path = OUT / "documentos-modelo-salida.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("LEEME.txt", "Documentos modelo del challenge «Salir de España bien».\n" + MODELO + "\nCaso de ejemplo inventado. Comprobado el " + VERIFIED + ".\n")
        for name, data in files.items():
            z.writestr(name, data)
    return path


def build_csvs():
    p = OUT / "checklist-pruebas-vida-fuera.csv"
    with p.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Prueba", "Fuerza", "Quién la emite", "Cada cuánto", "Carpeta del dossier", "¿La tengo?", "Fecha", "Nota"])
        rows = [
            ("Certificado de residencia fiscal del nuevo país", "Fuerte", "Administración fiscal del nuevo país", "Anual", "01"),
            ("Contrato de alquiler o escritura", "Fuerte", "Propietario / notaría", "Al mudarte", "02"),
            ("Suministros a tu nombre (luz, internet)", "Fuerte", "Compañías", "Mensual", "02"),
            ("Registro como residente (en la UE, certificado de registro)", "Fuerte", "Autoridad local", "Al mudarte", "03"),
            ("Tarjeta sanitaria o seguro de salud local", "Fuerte", "Sanidad local / aseguradora", "Al mudarte", "03"),
            ("Alta y cotizaciones a la seguridad social del nuevo país", "Fuerte", "Seguridad social local", "Mensual", "04"),
            ("Declaración de impuestos allí", "Fuerte", "Administración fiscal local", "Anual", "05"),
            ("Cuenta bancaria local y extractos", "Apoyo", "Banco local", "Mensual", "06"),
            ("Recibos de gastos cotidianos allí (gimnasio, coworking)", "Apoyo", "Proveedores", "Mensual", "06"),
            ("Billetes y tarjetas de embarque", "Apoyo", "Aerolíneas", "Cada viaje", "07"),
            ("Contador de días actualizado", "Apoyo", "Tú", "Cada viaje", "07"),
            ("Justificante del modelo 030", "Apoyo", "AEAT", "Una vez", "08"),
            ("Cartas a bancos y clientes", "Apoyo", "Tú", "Al mudarte y cada año", "08"),
            ("Contrato de alquiler de tu vivienda en España a un tercero", "Fuerte", "Tú / inquilino", "Al alquilar", "08"),
            ("Inscripción consular", "Apoyo", "Consulado", "Al mudarte", "08"),
        ]
        for r in rows:
            w.writerow(list(r) + ["", "", ""])
    return p


def build_calendar():
    assert len(EVENTS) == 12
    ev = sorted(EVENTS)
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ActiveXRemote//45 MIN CHALLENGE salir-espana//ES", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Salida de España · 2027"]
    for i, (d, s, desc) in enumerate(ev):
        lines += [
            "BEGIN:VEVENT",
            f"UID:salir-espana-{i}-{d.isoformat()}@activexremote",
            "DTSTAMP:20261204T120000Z",
            f"DTSTART;VALUE=DATE:{d.strftime('%Y%m%d')}",
            f"DTEND;VALUE=DATE:{(d + dt.timedelta(days=1)).strftime('%Y%m%d')}",
            f"SUMMARY:{s}",
            "DESCRIPTION:" + (desc + " Caso de ejemplo; información general, no asesoramiento.").replace(",", "\\,").replace(";", "\\;"),
            "BEGIN:VALARM",
            "TRIGGER:-P7D",
            "ACTION:DISPLAY",
            f"DESCRIPTION:{s}",
            "END:VALARM",
            "END:VEVENT",
        ]
    lines.append("END:VCALENDAR")
    p1 = OUT / "calendario-salida-espana.ics"
    p1.write_text("\r\n".join(lines) + "\r\n", encoding="utf-8")
    p2 = OUT / "calendario-salida-espana.csv"
    with p2.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Qué", "Detalle y fuente"])
        for d, s, desc in ev:
            w.writerow([d.strftime("%d/%m/%Y"), s, desc])
    return p1, p2


def build_md():
    ts = (ROOT / "src/lib/challenges/videos/salir-espana.ts").read_text(encoding="utf-8")

    def grab(name):
        a = ts.index(f"export const {name} = `") + len(f"export const {name} = `")
        b = ts.index("`;", a)
        return ts[a:b]

    md = f"""# Prompts · Salir de España bien

> {DISCLAIMER}
> Los prompts ordenan hechos y preparan preguntas. No sustituyen a un asesor fiscal colegiado.

## 1. Test de residencia con tus hechos

```
{grab("PROMPT_TEST")}
```

## 2. Revisar el dossier como un inspector

```
{grab("PROMPT_DOSSIER")}
```

## 3. Preparar la reunión con tu asesor fiscal colegiado

```
{grab("PROMPT_ASESOR")}
```

## 4. Comprobar un destino

```
Quiero mudarme a [país]. Sin opinar sobre si me conviene, dime:
1. Si [país] figura hoy en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023 y sus modificaciones; dime la última que conozcas y que debo comprobarla en el BOE).
2. Si España tiene convenio para evitar la doble imposición con [país] y dónde consultarlo (hacienda.gob.es).
3. Qué documento emite allí la administración fiscal para acreditar la residencia y cómo se llama.
Marca con (confírmalo) todo lo que pueda haber cambiado.
```

## 5. Abogado del diablo

```
Este es mi plan para dejar de ser residente fiscal en España: [resumen]. Actúa como inspector de la AEAT.
Dame las 7 preguntas que me harías, ordenadas por riesgo, y qué documento contestaría cada una. Si alguna no tiene respuesta documental, dímelo claramente.
```
"""
    p = OUT / "prompts-salir-espana.md"
    p.write_text(md, encoding="utf-8")
    return p


def check_numbers():
    days = 31 + 7 + 10 + 12
    assert days == 60
    w = [30, 20, 15, 10, 15, 10]
    notas = [[5, 5, 5, 1], [3, 4, 5, 5], [5, 2, 3, 3], [4, 2, 2, 3], [5, 4, 3, 2], [4, 3, 2, 1]]
    res = [round(sum(notas[c][o] * w[c] for c in range(6)) / 100, 2) for o in range(4)]
    assert res == [4.4, 3.7, 3.8, 2.45], res


def main():
    check_numbers()
    out = [build_xlsx(), build_docx(), build_zip(), build_csvs(), *build_calendar(), build_md()]
    for p in out:
        print(f"✓ {p.relative_to(ROOT)} ({p.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
