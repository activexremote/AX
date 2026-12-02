#!/usr/bin/env python3
"""Genera los descargables del challenge «Crea una newsletter profesional desde cero».

Caso de ejemplo (inventado): «Huso», newsletter semanal para quien trabaja en
remoto. Todas las cifras son ilustrativas: sirven para que el modelo funcione
al abrirlo, no son datos reales de ningún negocio ni de ActiveXRemote.

Uso:  python3 scripts/challenges/newsletter/build.py
Escribe en private/challenges/newsletter/.
"""

from __future__ import annotations

import csv
import datetime as dt
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "newsletter"
OUT.mkdir(parents=True, exist_ok=True)

NAVY = "12324A"
ACC = "FF8A5C"
INPUT_FILL = PatternFill("solid", fgColor="FFF4CC")
HEAD_FILL = PatternFill("solid", fgColor=NAVY)
SOFT_FILL = PatternFill("solid", fgColor="EEF4F9")
TOTAL_FILL = PatternFill("solid", fgColor="DCE8F2")
WHITE_BOLD = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
THIN = Side(style="thin", color="C9D3DD")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
INT = "#,##0"
PCT = "0.0%"

FILES = {
    "xlsx": "huso-modelo-crecimiento-y-metricas.xlsx",
    "docx": "huso-playbook-newsletter.docx",
    "csv": "huso-calendario-editorial-12-semanas.csv",
    "md": "prompt-editor-newsletter.md",
    "zip": "huso-pagina-suscripcion.zip",
}


# ══════════════════════════════════════════════════════════
#  1 · Hoja de cálculo: modelo de crecimiento + métricas por número
# ══════════════════════════════════════════════════════════
def head_row(ws, row: int, labels: list[str], widths: list[int] | None = None) -> None:
    for i, label in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=label)
        c.font = WHITE_BOLD
        c.fill = HEAD_FILL
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = BOX
    ws.row_dimensions[row].height = 34
    if widths:
        for i, w in enumerate(widths, start=1):
            ws.column_dimensions[get_column_letter(i)].width = w


def build_xlsx() -> None:
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 110
    lines = [
        ("Huso · Modelo de crecimiento y métricas de la newsletter", Font(bold=True, size=16, color=NAVY)),
        ("Caso de ejemplo inventado. Las cifras son ilustrativas: cámbialas por las tuyas.", Font(italic=True, color="666666")),
        ("", None),
        ("Cómo se usa (10 minutos)", Font(bold=True, size=13)),
        ("1. Pestaña «Supuestos»: cambia SOLO las celdas amarillas (tus visitas, tu conversión, tus bajas, tu CPM).", None),
        ("2. Pestaña «Escenarios»: elige Pesimista, Base u Optimista en la celda amarilla C3. Todo el modelo se recalcula.", None),
        ("3. Pestaña «Cálculo»: 26 semanas, semana a semana. No hay que tocar nada: son fórmulas.", None),
        ("4. Pestaña «Dashboard»: los números que te importan y dos gráficos (suscriptores y altas por canal).", None),
        ("5. Pestaña «Métricas por número»: cada martes, después del envío, copia de Beehiiv (Posts > el número > Analytics)", None),
        ("   enviados, aperturas únicas, clics únicos, bajas y quejas de spam. La columna Semáforo te dice si hay que parar.", None),
        ("", None),
        ("Cómo leer las métricas", Font(bold=True, size=13)),
        ("· La tasa de apertura está inflada por la Protección de privacidad de Mail de Apple: úsala para comparar tus números entre sí, no como verdad absoluta.", None),
        ("· La métrica fiable es el clic (CTR) y, sobre todo, las respuestas y las altas por referidos.", None),
        ("· Quejas de spam: Gmail pide estar por debajo del 0,1 % y nunca llegar al 0,3 %. Si el semáforo marca ROJO, no envíes el siguiente número sin revisar la captación.", None),
        ("· Bajas por envío por encima del 0,5 % de forma sostenida: tu promesa y lo que envías no coinciden.", None),
        ("", None),
        ("Fórmulas", Font(bold=True, size=13)),
        ("Están escritas en inglés (SUM, IF, INDEX…). Excel y Google Sheets las muestran traducidas a tu idioma automáticamente.", None),
        ("Para Google Sheets: Archivo > Importar > Subir > «Reemplazar hoja de cálculo».", None),
        ("", None),
        ("Precios del plan (comprobados el 2 dic. 2026 en beehiiv.com/pricing): Free hasta 2.500 suscriptores; Lite desde 49 USD/mes en anual (59 USD en mensual).", None),
        ("El tipo de cambio de «Supuestos» es una entrada: actualízalo el día que lo uses.", None),
    ]
    for i, (text, font) in enumerate(lines, start=1):
        c = ws.cell(row=i, column=2, value=text)
        if font:
            c.font = font
        c.alignment = Alignment(wrap_text=True, vertical="top")

    # ── Supuestos ──
    sp = wb.create_sheet("Supuestos")
    sp.column_dimensions["A"].width = 58
    sp.column_dimensions["B"].width = 16
    sp.column_dimensions["C"].width = 70
    sp["A1"] = "Supuestos del modelo · celdas amarillas = entradas"
    sp["A1"].font = Font(bold=True, size=14, color=NAVY)
    sp["A2"] = "Caso de ejemplo «Huso». Cambia los valores por los de tu newsletter."
    sp["A2"].font = Font(italic=True, color="666666")
    head_row(sp, 3, ["Supuesto", "Valor", "De dónde sale / cómo medirlo"])
    sp.column_dimensions["A"].width = 58
    sp.column_dimensions["B"].width = 16
    sp.column_dimensions["C"].width = 70
    rows = [
        # fila 4..
        ("Suscriptores iniciales (personas que te han dado permiso)", 120, INT, "Contactos que han aceptado recibirla. Nunca importes una lista sin consentimiento."),
        ("Visitas semanales a la página de suscripción", 350, INT, "Google Analytics o el panel de Beehiiv (Website > Analytics)."),
        ("Conversión de la página de suscripción", 0.18, PCT, "Altas / visitas. Una buena página de una sola acción convierte entre el 15 % y el 35 %."),
        ("Altas semanales por Recomendaciones de Beehiiv", 15, INT, "Grow > Recommendations. Empieza en 0 y crece cuando otras newsletters te recomiendan."),
        ("Referidos semanales (% de la lista que trae a 1 persona)", 0.004, "0.00%", "Grow > Referral Program (planes de pago o prueba de 14 días)."),
        ("Bajas por envío", 0.004, "0.00%", "Bajas / enviados de cada número. Por encima del 0,5 % sostenido, revisa la promesa."),
        ("Tasa de apertura estimada", 0.45, PCT, "Inflada por Apple MPP: úsala solo para estimar aperturas del patrocinio."),
        ("Clics únicos sobre enviados (CTR)", 0.05, PCT, "La métrica fiable. Media sana en newsletters de nicho: 3–8 %."),
        ("Envíos por semana", 1, INT, "Huso: 1 (martes 8:00). Si envías 2, se duplican aperturas, clics y bajas."),
        ("CPM de patrocinio (€ por 1.000 aperturas)", 35, EUR, "Precio orientativo para nichos profesionales. Compáralo con tu media de aperturas real."),
        ("Precio del plan Lite (USD/mes, pago anual)", 49, '#,##0.00 "USD"', "beehiiv.com/pricing, tramo de hasta 1.000 suscriptores. Sube con la lista."),
        ("Tipo de cambio (EUR por 1 USD)", 0.95, "0.0000", "Entrada: pon el del día (Banco Central Europeo)."),
        ("Límite de suscriptores del plan Free", 2500, INT, "beehiiv.com/pricing (2 dic. 2026)."),
        ("Semana del primer patrocinio", 9, INT, "Antes de ~500 suscriptores cuesta venderlo: Huso empieza en la semana 9."),
        ("Objetivo de suscriptores a 26 semanas", 2000, INT, "Tu meta: el Dashboard te dice si la alcanzas."),
    ]
    for i, (label, val, fmt, note) in enumerate(rows, start=4):
        sp.cell(row=i, column=1, value=label).border = BOX
        c = sp.cell(row=i, column=2, value=val)
        c.fill = INPUT_FILL
        c.number_format = fmt
        c.border = BOX
        c.font = Font(bold=True, color="1F3B57")
        n = sp.cell(row=i, column=3, value=note)
        n.alignment = Alignment(wrap_text=True)
        n.border = BOX
        sp.row_dimensions[i].height = 30
    # Validaciones de las entradas
    dv_pct = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", showErrorMessage=True, errorTitle="Porcentaje", error="Escribe un porcentaje entre 0 % y 100 %.")
    dv_int = DataValidation(type="whole", operator="greaterThanOrEqual", formula1="0", showErrorMessage=True, errorTitle="Número", error="Escribe un número entero mayor o igual que 0.")
    dv_week = DataValidation(type="whole", operator="between", formula1="1", formula2="26", showErrorMessage=True, error="Entre la semana 1 y la 26.")
    for dv in (dv_pct, dv_int, dv_week):
        sp.add_data_validation(dv)
    for r in (6, 8, 9, 10, 11):
        dv_pct.add(f"B{r}")
    for r in (4, 5, 7, 12, 16, 18):
        dv_int.add(f"B{r}")
    dv_week.add("B17")

    # ── Escenarios ──
    es = wb.create_sheet("Escenarios")
    es["A1"] = "Escenarios · elige uno en C3"
    es["A1"].font = Font(bold=True, size=14, color=NAVY)
    es["B3"] = "Escenario activo:"
    es["B3"].font = BOLD
    es["C3"] = "Base"
    es["C3"].fill = INPUT_FILL
    es["C3"].font = Font(bold=True, size=12)
    es["C3"].border = BOX
    dv_sc = DataValidation(type="list", formula1='"Pesimista,Base,Optimista"', showErrorMessage=True, error="Elige Pesimista, Base u Optimista.")
    es.add_data_validation(dv_sc)
    dv_sc.add("C3")
    for col, w in zip("ABCDEF", (44, 16, 16, 16, 22, 50)):
        es.column_dimensions[col].width = w
    head_row(es, 5, ["Variable", "Pesimista", "Base", "Optimista", "Valor activo", "Nota"])
    es.column_dimensions["A"].width = 44
    for col, w in zip("BCDEF", (16, 16, 16, 22, 50)):
        es.column_dimensions[col].width = w
    sc_rows = [
        ("Visitas semanales a la página", "=ROUND(Supuestos!B5*0.6,0)", "=Supuestos!B5", "=ROUND(Supuestos!B5*1.5,0)", INT, "Pesimista −40 %, optimista +50 % sobre tu supuesto."),
        ("Conversión de la página", "=Supuestos!B6*0.66", "=Supuestos!B6", "=MIN(0.6,Supuestos!B6*1.4)", PCT, "La página de una sola acción es la palanca más barata."),
        ("Bajas por envío", "=Supuestos!B9*2", "=Supuestos!B9", "=Supuestos!B9*0.75", "0.00%", "Las bajas suben cuando la promesa no se cumple."),
        ("Altas semanales por Recomendaciones", "=ROUND(Supuestos!B7*0.4,0)", "=Supuestos!B7", "=ROUND(Supuestos!B7*2,0)", INT, "Depende de cuántas newsletters te recomienden."),
    ]
    for i, (label, p, b, o, fmt, note) in enumerate(sc_rows, start=6):
        es.cell(row=i, column=1, value=label).border = BOX
        for j, v in enumerate((p, b, o), start=2):
            c = es.cell(row=i, column=j, value=v)
            c.number_format = fmt
            c.border = BOX
        act = es.cell(row=i, column=5, value=f"=INDEX(B{i}:D{i},MATCH($C$3,$B$5:$D$5,0))")
        act.number_format = fmt
        act.font = Font(bold=True, color=NAVY)
        act.fill = SOFT_FILL
        act.border = BOX
        es.cell(row=i, column=6, value=note).alignment = Alignment(wrap_text=True)
    # E6 visitas, E7 conversión, E8 bajas, E9 recomendaciones

    # ── Cálculo (26 semanas) ──
    ca = wb.create_sheet("Cálculo")
    ca["A1"] = "Cálculo semana a semana (fórmulas: no hace falta tocar nada)"
    ca["A1"].font = Font(bold=True, size=14, color=NAVY)
    ca["A2"] = '="Escenario: "&Escenarios!C3'
    ca["A2"].font = Font(italic=True, color=ACC, bold=True)
    labels = [
        "Semana", "Suscriptores al inicio", "Altas página", "Altas Recomendaciones", "Altas referidos",
        "Bajas", "Suscriptores al final", "Aperturas", "Clics", "Ingreso patrocinio (€)", "Plan necesario",
        "Coste del plan (€)", "Margen semanal (€)",
    ]
    head_row(ca, 4, labels, [9, 14, 12, 15, 12, 10, 15, 12, 10, 16, 13, 14, 15])
    first, last = 5, 30
    for r in range(first, last + 1):
        wk = r - first + 1
        ca.cell(row=r, column=1, value=wk)
        ca.cell(row=r, column=2, value="=Supuestos!B4" if r == first else f"=G{r-1}")
        ca.cell(row=r, column=3, value="=ROUND(Escenarios!$E$6*Escenarios!$E$7,0)")
        ca.cell(row=r, column=4, value="=Escenarios!$E$9")
        ca.cell(row=r, column=5, value=f"=ROUND(B{r}*Supuestos!$B$8,0)")
        ca.cell(row=r, column=6, value=f"=ROUND(B{r}*Escenarios!$E$8*Supuestos!$B$12,0)")
        ca.cell(row=r, column=7, value=f"=B{r}+C{r}+D{r}+E{r}-F{r}")
        ca.cell(row=r, column=8, value=f"=ROUND(G{r}*Supuestos!$B$10*Supuestos!$B$12,0)")
        ca.cell(row=r, column=9, value=f"=ROUND(G{r}*Supuestos!$B$11*Supuestos!$B$12,0)")
        ca.cell(row=r, column=10, value=f"=IF(A{r}>=Supuestos!$B$17,H{r}/1000*Supuestos!$B$13,0)")
        ca.cell(row=r, column=11, value=f'=IF(G{r}>Supuestos!$B$16,"Lite","Free")')
        ca.cell(row=r, column=12, value=f'=IF(K{r}="Lite",Supuestos!$B$14*Supuestos!$B$15*12/52,0)')
        ca.cell(row=r, column=13, value=f"=J{r}-L{r}")
        for c in range(1, 14):
            cell = ca.cell(row=r, column=c)
            cell.border = BOX
            cell.number_format = EUR if c in (10, 12, 13) else INT
            if r % 2 == 0:
                cell.fill = SOFT_FILL
        ca.cell(row=r, column=11).alignment = Alignment(horizontal="center")
    tr = last + 1
    ca.cell(row=tr, column=1, value="Total")
    for c, col in ((3, "C"), (4, "D"), (5, "E"), (6, "F"), (8, "H"), (9, "I"), (10, "J"), (12, "L"), (13, "M")):
        ca.cell(row=tr, column=c, value=f"=SUM({col}{first}:{col}{last})")
    ca.cell(row=tr, column=7, value=f"=G{last}")
    for c in range(1, 14):
        cell = ca.cell(row=tr, column=c)
        cell.font = BOLD
        cell.fill = TOTAL_FILL
        cell.border = BOX
        cell.number_format = EUR if c in (10, 12, 13) else INT
    ca.freeze_panes = "B5"
    ca.conditional_formatting.add(f"K{first}:K{last}", CellIsRule(operator="equal", formula=['"Lite"'], fill=PatternFill("solid", fgColor="FFE3D6")))
    ca.conditional_formatting.add(f"M{first}:M{last}", CellIsRule(operator="lessThan", formula=["0"], font=Font(color="B3261E", bold=True)))

    # ── Dashboard ──
    db = wb.create_sheet("Dashboard")
    db.column_dimensions["A"].width = 46
    db.column_dimensions["B"].width = 20
    db["A1"] = "Dashboard · Huso (ejemplo)"
    db["A1"].font = Font(bold=True, size=16, color=NAVY)
    db["A2"] = '="Escenario activo: "&Escenarios!C3'
    db["A2"].font = Font(bold=True, color=ACC)
    kpis = [
        ("Suscriptores en la semana 13", f"=INDEX('Cálculo'!G{first}:G{last},13)", INT),
        ("Suscriptores en la semana 26", f"=INDEX('Cálculo'!G{first}:G{last},26)", INT),
        ("Objetivo a 26 semanas", "=Supuestos!B18", INT),
        ("¿Se alcanza el objetivo?", f'=IF(B5>=B6,"Sí","No: faltan "&TEXT(B6-B5,"#,##0"))', None),
        ("Semana en la que pasas de 1.000", f'=IF(MAX(\'Cálculo\'!G{first}:G{last})<1000,"No se alcanza",COUNTIF(\'Cálculo\'!G{first}:G{last},"<1000")+1)', None),
        ("Semana en la que necesitas el plan Lite", f'=IF(COUNTIF(\'Cálculo\'!K{first}:K{last},"Lite")=0,"No hace falta en 26 semanas",COUNTIF(\'Cálculo\'!K{first}:K{last},"Free")+1)', None),
        ("Ingresos por patrocinio en 26 semanas", f"='Cálculo'!J{tr}", EUR),
        ("Coste del plan en 26 semanas", f"='Cálculo'!L{tr}", EUR),
        ("Margen en 26 semanas", f"='Cálculo'!M{tr}", EUR),
        ("Clics totales enviados a tus enlaces", f"='Cálculo'!I{tr}", INT),
    ]
    head_row(db, 3, ["Indicador", "Valor"])
    db.column_dimensions["A"].width = 46
    db.column_dimensions["B"].width = 26
    for i, (label, f, fmt) in enumerate(kpis, start=4):
        db.cell(row=i, column=1, value=label).border = BOX
        c = db.cell(row=i, column=2, value=f)
        c.font = Font(bold=True, size=12, color=NAVY)
        c.border = BOX
        c.alignment = Alignment(horizontal="right")
        if fmt:
            c.number_format = fmt
    # Tabla de altas por canal (para el gráfico de barras)
    db["A16"] = "Altas por canal en 26 semanas"
    db["A16"].font = Font(bold=True, size=12)
    head_row(db, 17, ["Canal", "Altas"])
    db.column_dimensions["A"].width = 46
    db.column_dimensions["B"].width = 26
    for i, (label, col) in enumerate((("Página de suscripción", "C"), ("Recomendaciones", "D"), ("Referidos", "E")), start=18):
        db.cell(row=i, column=1, value=label).border = BOX
        c = db.cell(row=i, column=2, value=f"='Cálculo'!{col}{tr}")
        c.number_format = INT
        c.border = BOX
    line = LineChart()
    line.title = "Suscriptores al final de cada semana"
    line.y_axis.title = "Suscriptores"
    line.x_axis.title = "Semana"
    line.height, line.width = 8, 17
    line.add_data(Reference(ca, min_col=7, min_row=4, max_row=last), titles_from_data=True)
    line.set_categories(Reference(ca, min_col=1, min_row=first, max_row=last))
    db.add_chart(line, "D3")
    bar = BarChart()
    bar.title = "Altas por canal"
    bar.height, bar.width = 7, 17
    bar.add_data(Reference(db, min_col=2, min_row=17, max_row=20), titles_from_data=True)
    bar.set_categories(Reference(db, min_col=1, min_row=18, max_row=20))
    bar.legend = None
    db.add_chart(bar, "D20")

    # ── Métricas por número ──
    mt = wb.create_sheet("Métricas por número")
    mt["A1"] = "Métricas de cada número · rellena las columnas amarillas tras cada envío"
    mt["A1"].font = Font(bold=True, size=14, color=NAVY)
    mt["A2"] = "Datos de ejemplo (inventados). Fuente real: Beehiiv > Posts > el número > Analytics."
    mt["A2"].font = Font(italic=True, color="666666")
    cols = ["Nº", "Fecha", "Asunto", "Enviados", "Aperturas únicas", "Clics únicos", "Bajas", "Quejas spam",
            "Apertura", "CTR", "CTOR", "Bajas %", "Quejas %", "Semáforo"]
    head_row(mt, 4, cols, [6, 12, 46, 11, 13, 11, 9, 11, 10, 9, 9, 10, 10, 30])
    sample = [
        (1, "2026-12-15", "3 ofertas en remoto y un truco para tus husos", 312, 171, 26, 1, 0),
        (2, "2026-12-22", "Cómo pedir horario flexible sin que suene a favor", 368, 196, 31, 1, 0),
        (3, "2026-12-29", "La plantilla de solape horario que uso con 4 países", 421, 214, 29, 1, 0),
        (4, "2027-01-05", "Enero: 5 empresas que contratan en remoto desde España", 497, 251, 44, 2, 0),
        (5, "2027-01-12", "Facturar a un cliente de otro país: lo que nadie te cuenta", 566, 268, 35, 2, 0),
        (6, "2027-01-19", "Newsletter número 6", 630, 233, 12, 9, 2),
    ]
    first_m = 5
    for i, row in enumerate(sample):
        r = first_m + i
        for j, v in enumerate(row, start=1):
            c = mt.cell(row=r, column=j, value=v)
            c.border = BOX
            if j >= 4:
                c.fill = INPUT_FILL
                c.number_format = INT
            if j == 2:
                c.value = dt.date.fromisoformat(v)
                c.number_format = "dd/mm/yyyy"
                c.fill = INPUT_FILL
            if j == 3:
                c.fill = INPUT_FILL
    for r in range(first_m, first_m + 30):
        f = {
            9: f'=IF(D{r}>0,E{r}/D{r},"")',
            10: f'=IF(D{r}>0,F{r}/D{r},"")',
            11: f'=IF(E{r}>0,F{r}/E{r},"")',
            12: f'=IF(D{r}>0,G{r}/D{r},"")',
            13: f'=IF(D{r}>0,H{r}/D{r},"")',
            14: f'=IF(D{r}="","",IF(M{r}>=0.003,"ROJO · para y revisa la captación",IF(OR(M{r}>=0.001,L{r}>0.005),"ÁMBAR · revisa asunto y promesa","OK")))',
        }
        for c, formula in f.items():
            cell = mt.cell(row=r, column=c, value=formula)
            cell.number_format = "0.00%" if c in (12, 13) else (PCT if c < 14 else "General")
            cell.border = BOX
        if r >= first_m + len(sample):
            for c in range(1, 9):
                cell = mt.cell(row=r, column=c)
                cell.fill = INPUT_FILL
                cell.border = BOX
                if c == 2:
                    cell.number_format = "dd/mm/yyyy"
    mt_last = first_m + 29
    mt.conditional_formatting.add(f"N{first_m}:N{mt_last}", FormulaRule(formula=[f'LEFT(N{first_m},4)="ROJO"'], fill=PatternFill("solid", fgColor="FDDCD8"), font=Font(bold=True, color="B3261E")))
    mt.conditional_formatting.add(f"N{first_m}:N{mt_last}", FormulaRule(formula=[f'LEFT(N{first_m},5)="ÁMBAR"'], fill=PatternFill("solid", fgColor="FFF0C2"), font=Font(bold=True, color="8A5A00")))
    mt.conditional_formatting.add(f"N{first_m}:N{mt_last}", FormulaRule(formula=[f'N{first_m}="OK"'], fill=PatternFill("solid", fgColor="DDF3EE"), font=Font(bold=True, color="0B7A6B")))
    sr = mt_last + 1
    mt.cell(row=sr, column=3, value="Media de los números con datos").font = BOLD
    for c, col in ((9, "I"), (10, "J"), (11, "K"), (12, "L"), (13, "M")):
        cell = mt.cell(row=sr, column=c, value=f'=IFERROR(AVERAGE({col}{first_m}:{col}{mt_last}),"")')
        cell.number_format = "0.00%"
        cell.font = BOLD
        cell.fill = TOTAL_FILL
        cell.border = BOX
    mt.freeze_panes = "D5"
    dv_m = DataValidation(type="whole", operator="greaterThanOrEqual", formula1="0", showErrorMessage=True, error="Número entero ≥ 0")
    mt.add_data_validation(dv_m)
    dv_m.add(f"D{first_m}:H{mt_last}")

    wb.save(OUT / FILES["xlsx"])


# ══════════════════════════════════════════════════════════
#  2 · Calendario editorial (CSV)
# ══════════════════════════════════════════════════════════
def build_csv() -> None:
    first = dt.date(2026, 12, 15)  # martes
    topics = [
        ("Husos horarios", "Escribe tus horas de solape en la firma", "Conversor de husos en el calendario", "3 ofertas en remoto y un truco para tus husos"),
        ("Negociar flexibilidad", "Cómo pedir horario flexible con datos", "Plantilla de propuesta de flexibilidad", "Cómo pedir horario flexible sin que suene a favor"),
        ("Reuniones asíncronas", "Sustituye la reunión de estado por un vídeo de 3 min", "Grabador de pantalla con transcripción", "La reunión que puedes borrar mañana"),
        ("Empleo en remoto", "Dónde publican de verdad las empresas remotas", "Alertas de empleo filtradas por zona horaria", "Enero: 5 empresas que contratan en remoto desde España"),
        ("Facturación internacional", "Qué datos lleva una factura a otro país", "Plantilla de factura bilingüe", "Facturar a un cliente de otro país: lo que nadie te cuenta"),
        ("Foco", "Bloques de 90 minutos y el móvil en otra habitación", "Bloqueador de webs por horario", "El horario que me devolvió dos horas al día"),
        ("Seguridad", "Gestor de contraseñas y 2FA en todo", "Gestor de contraseñas para equipos", "La checklist de seguridad de 10 minutos"),
        ("Coworking y viajes", "Cómo elegir un coworking en 5 minutos", "Mapa de coworkings con valoraciones", "Trabajar un mes desde otra ciudad sin perder el ritmo"),
        ("Salario", "Cómo comparar una oferta en otra moneda", "Calculadora de salario neto por país", "¿Te pagan bien? Compara en 3 minutos"),
        ("Comunicación escrita", "El mensaje que se entiende a la primera", "Corrector de estilo con IA", "Escribe para quien te lee a las 23:00"),
        ("Equipo", "Rituales que unen a un equipo distribuido", "Herramienta de encuestas de clima", "3 rituales que no son una videollamada"),
        ("Número 12 · repaso", "Lo mejor del trimestre según tus clics", "Lector de newsletters", "Lo que más leíste en 12 semanas"),
    ]
    rows = []
    for i, (theme, idea, tool, subject) in enumerate(topics):
        date = first + dt.timedelta(weeks=i)
        rows.append({
            "numero": i + 1,
            "fecha_envio": date.isoformat(),
            "hora_envio": "08:00 Europe/Madrid",
            "tema": theme,
            "la_idea": idea,
            "la_herramienta": tool,
            "tres_ofertas_fuente": "Bolsa de empleo remoto propia + 2 portales (comprobar que siguen abiertas el lunes)",
            "el_recurso": "Enlace a guardar (comprobar licencia y que no está tras registro)",
            "asunto_borrador": subject,
            "preview_borrador": "",
            "cta_unica": "Respóndeme" if i % 3 == 0 else ("Comparte con alguien a quien le sirva" if i % 3 == 1 else "Vota el tema del próximo número"),
            "patrocinio": "" if i < 8 else "Hueco disponible",
            "estado": "Programado" if i == 0 else "Idea",
            "fecha_cierre_borrador": (date - dt.timedelta(days=2)).isoformat(),
            "responsable": "Equipo editorial (ejemplo)",
        })
    with open(OUT / FILES["csv"], "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)


# ══════════════════════════════════════════════════════════
#  3 · Prompt de sistema (Markdown)
# ══════════════════════════════════════════════════════════
PROMPT_MD = """# Prompt de sistema · Editor/a de la newsletter

Pégalo en Claude (Proyecto > Instrucciones del proyecto), en un GPT personalizado
(Configurar > Instrucciones) o en una Gem de Gemini. Cambia lo que va entre
corchetes. Caso de ejemplo: «Huso» (inventado).

---

## SISTEMA

Eres la editora jefa de [Huso], una newsletter semanal en español de España para
[personas que trabajan en remoto desde cualquier país]. Llega los [martes a las
8:00, hora de Madrid] y se lee en cinco minutos en el móvil.

PROMESA: [ideas y oportunidades que puedes usar esa misma semana].

FORMATO FIJO (no lo cambies nunca):
1 · La idea — un párrafo de 60–90 palabras, una sola idea, con un ejemplo concreto.
2 · La herramienta — nombre, para qué sirve en una frase, un enlace.
3 · Tres ofertas — puesto · empresa · zona horaria o país · enlace.
4 · El recurso — un enlace que merezca la pena guardar y por qué, en una frase.
Cierre — UNA sola llamada a la acción.

ESTILO:
- Segunda persona, frases cortas, lenguaje inclusivo neutro, sin emojis.
- Nada de «en el mundo actual», «sin duda», «descubre», «increíble».
- Cifras solo si te las doy. Si falta un dato, escribe [DATO PENDIENTE]. No inventes
  empresas, ofertas, enlaces, testimonios ni estadísticas.
- Máximo 450 palabras en total.

REGLAS DE ENVÍO (las compruebas tú antes de entregar):
- Asunto de 30 a 50 caracteres, con el beneficio concreto del número. Sin
  MAYÚSCULAS completas, sin «¡¡», sin «gratis» en el asunto, sin «RE:» falsos.
- Texto de vista previa de 40 a 90 caracteres que COMPLETA el asunto (no lo repite).
- Un enlace principal por sección. Ningún acortador de enlaces genérico.
- La llamada a la acción es la que te indico en [CTA].

ENTREGA SIEMPRE en este orden:
1. Cinco asuntos alternativos con su número de caracteres y una nota del 1 al 10
   (claridad, beneficio, curiosidad honesta). Marca el que recomiendas.
2. Tres textos de vista previa.
3. El número completo con el formato fijo.
4. Lista de comprobación: caracteres del asunto, palabras totales, enlaces,
   [DATO PENDIENTE] que queden por rellenar.

---

## PROMPT 1 · Del borrador al número

Con estas notas, escribe el número [n] de [Huso].
TEMA: [tema del calendario editorial]
LA IDEA (mis notas): [pega tus notas]
LA HERRAMIENTA: [nombre + enlace]
OFERTAS: [pega las tres con su enlace]
EL RECURSO: [enlace + por qué]
CTA: [Respóndeme / Comparte / Vota]

## PROMPT 2 · Asuntos para test A/B

Dame 10 asuntos para este número en dos familias: 5 de beneficio directo y 5 de
curiosidad honesta. Cada uno de 30–50 caracteres, con su recuento. Después elige
los dos más distintos entre sí para un test A/B (en Beehiiv, el test A/B de
asuntos está en los planes de pago).

## PROMPT 3 · Revisión antes de programar

Revisa este número como si fueras un filtro antispam y una lectora con prisa.
Señala: frases de más de 25 palabras, enlaces sin contexto, palabras que suenan a
spam, promesas que el texto no cumple y cualquier dato que parezca inventado.
Devuélveme el texto corregido y la lista de cambios.

## PROMPT 4 · Reutilizar en LinkedIn

Convierte «La idea» de este número en un post de LinkedIn de 120–180 palabras: un
gancho de una línea, tres líneas de desarrollo, y al final «Cada martes envío una
idea como esta en [Huso]: [enlace a la página de suscripción]». Sin hashtags de
relleno (máximo 3).
"""


def build_md() -> None:
    (OUT / FILES["md"]).write_text(PROMPT_MD, encoding="utf-8")


# ══════════════════════════════════════════════════════════
#  4 · Página de suscripción (ZIP para Netlify Drop)
# ══════════════════════════════════════════════════════════
INDEX_HTML = """<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- CAMBIA: título y descripción (lo que sale en Google y al compartir) -->
  <title>Huso · La newsletter de los martes para trabajar en remoto</title>
  <meta name="description" content="Cinco minutos cada martes: una idea, una herramienta, tres ofertas en remoto y un recurso. Gratis. Te das de baja con un clic.">
  <meta property="og:title" content="Huso · Cinco minutos cada martes que te ahorran horas">
  <meta property="og:description" content="Una idea, una herramienta, tres ofertas en remoto y un recurso.">
  <meta property="og:type" content="website">
  <!-- CAMBIA: sube tu cabecera de Canva (1200 × 630 para redes) y pon su URL -->
  <meta property="og:image" content="cabecera-og.png">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip" href="#suscribete">Ir al formulario</a>

  <header class="top">
    <!-- CAMBIA: nombre de tu newsletter -->
    <span class="brand" aria-label="Huso">Huso</span>
    <a class="top__cta" href="#suscribete">Suscribirme</a>
  </header>

  <main>
    <section class="hero" aria-labelledby="titulo">
      <!-- CAMBIA: para quién es (una línea) -->
      <p class="kicker">Para quien trabaja en remoto desde cualquier país</p>
      <!-- CAMBIA: tu promesa como resultado, en menos de 10 palabras -->
      <h1 id="titulo">Cinco minutos cada martes que te ahorran horas</h1>
      <p class="lead">Cada martes a las 8:00 (hora de Madrid): una idea que puedes aplicar esa semana, una herramienta, tres ofertas que aceptan tu zona horaria y un recurso para guardar.</p>

      <div id="suscribete" class="form-card">
        <!--
          OPCIÓN A (recomendada): el formulario incrustado de Beehiiv.
          Beehiiv > Grow > Subscribe Forms > crea o abre un formulario > Get embed code.
          Copia SOLO la URL del atributo src del iframe y pégala en data-embed
          (algo como https://embeds.beehiiv.com/xxxxxxxx-xxxx-...).
          Con la URL puesta, script.js sustituye el botón de abajo por el formulario.
        -->
        <div class="embed" data-embed="" data-height="320"></div>

        <!--
          OPCIÓN B (sin incrustar): un botón que lleva a tu página de suscripción de Beehiiv.
          CAMBIA la URL por la de tu publicación (Settings > Publication > URL).
          script.js le añade los parámetros UTM de la visita para que Beehiiv sepa de dónde viene cada alta.
        -->
        <a class="btn" id="subscribe-link" href="https://huso.beehiiv.com/subscribe">Quiero recibir Huso los martes</a>

        <!-- Consentimiento informado (RGPD / LSSI). Revísalo con tu asesoría legal. -->
        <p class="consent">
          Al suscribirte aceptas recibir la newsletter semanal Huso por email. Te enviaremos un correo para confirmar la suscripción (doble confirmación).
          Puedes darte de baja con un clic en cualquier envío.
          Responsable: <!-- CAMBIA --> [Nombre o razón social]. Finalidad: enviarte la newsletter. Base legal: tu consentimiento.
          Destinatario: nuestro proveedor de envío (beehiiv, Inc., EE. UU., con garantías adecuadas para la transferencia).
          Derechos: acceso, rectificación, supresión y los demás que recoge la normativa escribiendo a <!-- CAMBIA --> [privacidad@tudominio.com].
          Más información en la <a href="privacidad.html">política de privacidad</a>.
        </p>
      </div>
    </section>

    <section class="what" aria-labelledby="que-recibes">
      <h2 id="que-recibes">Qué recibes cada martes</h2>
      <!-- CAMBIA: tus secciones fijas -->
      <ol class="sections">
        <li><b>1 · La idea</b><span>Una sola, con un ejemplo. Se aplica esa semana.</span></li>
        <li><b>2 · La herramienta</b><span>Para qué sirve en una frase y su enlace.</span></li>
        <li><b>3 · Tres ofertas</b><span>Puesto, empresa y zona horaria. Comprobadas el lunes.</span></li>
        <li><b>4 · El recurso</b><span>Un enlace que merece la pena guardar.</span></li>
      </ol>
    </section>

    <section class="sample" aria-labelledby="muestra">
      <h2 id="muestra">Así es un número</h2>
      <!-- CAMBIA: pega un extracto real de tu primer número (o enlaza al archivo web de Beehiiv) -->
      <article class="issue">
        <p class="issue__subject">3 ofertas en remoto y un truco para tus husos</p>
        <p><b>La idea.</b> Escribe tus horas de solape en la firma del email. Quien te escribe desde otro huso sabe cuándo contestas, y tú dejas de mirar el móvil a medianoche.</p>
        <p class="issue__more"><a href="https://huso.beehiiv.com/">Leer números anteriores →</a></p>
      </article>
    </section>

    <section class="faq" aria-labelledby="preguntas">
      <h2 id="preguntas">Preguntas</h2>
      <details><summary>¿Cuánto cuesta?</summary><p>Nada. Huso es gratis.</p></details>
      <details><summary>¿Cada cuánto llega?</summary><p>Una vez por semana, el martes a las 8:00 (hora de Madrid). Nunca más de un email a la semana salvo la bienvenida.</p></details>
      <details><summary>¿Y si me canso?</summary><p>Cada email lleva un enlace de baja. Un clic y no vuelves a recibir nada.</p></details>
    </section>
  </main>

  <footer class="foot">
    <!-- CAMBIA: tus datos (LSSI: identificación del prestador) -->
    <p>Huso es un caso de ejemplo · [Nombre o razón social] · [NIF] · [Dirección postal] · <a href="privacidad.html">Privacidad</a> · <a href="aviso-legal.html">Aviso legal</a></p>
    <p>© <span id="year">2026</span> Huso</p>
  </footer>

  <script src="script.js" defer></script>
</body>
</html>
"""

STYLES_CSS = """/* ═══ Huso · página de suscripción ═══
   CAMBIA los colores aquí: todo el diseño sale de estas variables. */
:root {
  --ink: #12324a;      /* color principal (el de tu cabecera) */
  --accent: #ff8a5c;   /* acento: botón y detalles */
  --bg: #f4f7fa;
  --card: #ffffff;
  --text: #1d2a35;
  --muted: #5a6b7a;
  --radius: 14px;
  --font: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: var(--font); color: var(--text); background: var(--bg); line-height: 1.55; }
a { color: var(--ink); }
.skip { position: absolute; left: -999px; top: 0; padding: 8px 12px; background: var(--ink); color: #fff; }
.skip:focus { left: 8px; z-index: 10; }

.top { display: flex; justify-content: space-between; align-items: center; max-width: 960px; margin: 0 auto; padding: 18px 20px; }
.brand { font-weight: 800; font-size: 1.5rem; letter-spacing: -0.04em; color: var(--ink); }
.top__cta { padding: 8px 14px; border-radius: 999px; background: var(--ink); color: #fff; text-decoration: none; font-weight: 700; font-size: 0.9rem; }

main { max-width: 960px; margin: 0 auto; padding: 0 20px 40px; }
.hero { padding: 32px 0 24px; }
.kicker { margin: 0 0 8px; color: var(--accent); font-weight: 700; letter-spacing: 0.02em; }
h1 { margin: 0 0 14px; font-size: clamp(2rem, 6vw, 3.4rem); line-height: 1.05; letter-spacing: -0.04em; color: var(--ink); max-width: 16ch; }
.lead { max-width: 60ch; font-size: 1.1rem; color: var(--muted); }
h2 { color: var(--ink); letter-spacing: -0.02em; }

.form-card { margin-top: 24px; padding: 22px; border-radius: var(--radius); background: var(--card); box-shadow: 0 18px 50px rgba(18, 50, 74, 0.12); max-width: 620px; }
.embed iframe { width: 100%; border: 0; border-radius: 10px; }
.btn { display: inline-block; padding: 14px 20px; border-radius: 10px; background: var(--accent); color: #1b1b1f; font-weight: 800; text-decoration: none; }
.btn:focus-visible, .top__cta:focus-visible, summary:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.consent { margin: 14px 0 0; font-size: 0.8rem; color: var(--muted); }

.sections { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.sections li { padding: 16px; border-radius: var(--radius); background: var(--card); display: grid; gap: 4px; }
.sections b { color: var(--ink); }
.sections span { color: var(--muted); font-size: 0.95rem; }

.issue { padding: 20px; border-radius: var(--radius); background: var(--card); border-left: 5px solid var(--accent); max-width: 640px; }
.issue__subject { margin: 0 0 8px; font-weight: 800; color: var(--ink); }
.issue__more { margin-bottom: 0; }

.faq details { padding: 12px 16px; border-radius: 10px; background: var(--card); margin-bottom: 8px; }
.faq summary { cursor: pointer; font-weight: 700; }

.foot { max-width: 960px; margin: 0 auto; padding: 20px; font-size: 0.8rem; color: var(--muted); border-top: 1px solid #dde5ec; }

@media (max-width: 560px) {
  .form-card { padding: 16px; }
  .btn { display: block; text-align: center; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
"""

SCRIPT_JS = """// Huso · página de suscripción
// 1) Si has pegado la URL del formulario de Beehiiv en data-embed, lo incrusta.
// 2) Si no, deja el botón y le pasa los parámetros UTM de la visita, para que
//    Beehiiv atribuya cada alta a su canal (Audience > Subscribers > UTM source).
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var holder = document.querySelector(".embed");
  var link = document.getElementById("subscribe-link");
  var src = holder && holder.getAttribute("data-embed");

  if (src) {
    var iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = "Formulario de suscripción";
    iframe.height = holder.getAttribute("data-height") || "320";
    iframe.loading = "lazy";
    holder.appendChild(iframe);
    if (link) link.hidden = true;
    return;
  }

  if (!link) return;
  var params = new URLSearchParams(window.location.search);
  var keep = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  var url = new URL(link.href);
  keep.forEach(function (k) {
    if (params.get(k)) url.searchParams.set(k, params.get(k));
  });
  if (!url.searchParams.get("utm_source")) url.searchParams.set("utm_source", "web");
  link.href = url.toString();
})();
"""

PRIVACY_HTML = """<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Política de privacidad · Huso</title><link rel="stylesheet" href="styles.css"></head>
<body><main style="padding-top:24px">
<h1 style="font-size:2rem">Política de privacidad (plantilla orientativa)</h1>
<p><b>Aviso:</b> plantilla de ejemplo. Revísala con un profesional antes de publicarla y adáptala a tu caso.</p>
<h2>Responsable</h2><p>[Nombre o razón social] · [NIF] · [Dirección] · [email de contacto].</p>
<h2>Finalidad</h2><p>Enviarte la newsletter semanal Huso y, si lo pides, responder a tus mensajes.</p>
<h2>Base legal</h2><p>Tu consentimiento, que das al suscribirte y confirmar desde tu email. Puedes retirarlo cuando quieras con el enlace de baja.</p>
<h2>Datos que tratamos</h2><p>Email y, si los das, nombre; datos de interacción con los envíos (aperturas y clics) para mejorar el contenido.</p>
<h2>Destinatarios</h2><p>beehiiv, Inc. (EE. UU.), plataforma de envío, como encargado del tratamiento y con las garantías adecuadas para la transferencia internacional. No vendemos tus datos.</p>
<h2>Conservación</h2><p>Mientras sigas suscrito/a. Al darte de baja, dejamos de enviarte y suprimimos tus datos en un plazo razonable salvo obligación legal.</p>
<h2>Tus derechos</h2><p>Acceso, rectificación, supresión, oposición, limitación y portabilidad en [email]. Si no te atendemos, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
<p><a href="index.html">← Volver</a></p>
</main></body></html>
"""

LEGAL_HTML = """<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aviso legal · Huso</title><link rel="stylesheet" href="styles.css"></head>
<body><main style="padding-top:24px">
<h1 style="font-size:2rem">Aviso legal (plantilla orientativa)</h1>
<p><b>Aviso:</b> plantilla de ejemplo. Revísala con un profesional.</p>
<p>Titular: [Nombre o razón social] · NIF: [NIF] · Domicilio: [Dirección] · Email: [email]. [Datos registrales, si los hay.]</p>
<p>Este sitio informa sobre la newsletter Huso y permite suscribirse a ella.</p>
<p><a href="index.html">← Volver</a></p>
</main></body></html>
"""

README_TXT = """Huso · página de suscripción (caso de ejemplo)

1. Abre index.html en un editor y busca «CAMBIA»: cada comentario te dice qué tocar.
2. Colores: styles.css, variables --ink y --accent.
3. Formulario: Beehiiv > Grow > Subscribe Forms > Get embed code. Copia la URL del
   src del iframe y pégala en data-embed="" (index.html). Sin ella, el botón lleva a
   tu página de suscripción de Beehiiv con los UTM de la visita.
4. Rellena privacidad.html y aviso-legal.html con tus datos y revísalos con un profesional.
5. Publica: arrastra esta carpeta (descomprimida) a https://app.netlify.com/drop
   Te da una URL al instante. Para tu dominio: Site configuration > Domain management.
6. Comprueba en el móvil y haz una suscripción de prueba con otro email.
"""


def build_zip() -> None:
    with zipfile.ZipFile(OUT / FILES["zip"], "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("huso-pagina-suscripcion/index.html", INDEX_HTML)
        z.writestr("huso-pagina-suscripcion/styles.css", STYLES_CSS)
        z.writestr("huso-pagina-suscripcion/script.js", SCRIPT_JS)
        z.writestr("huso-pagina-suscripcion/privacidad.html", PRIVACY_HTML)
        z.writestr("huso-pagina-suscripcion/aviso-legal.html", LEGAL_HTML)
        z.writestr("huso-pagina-suscripcion/LEEME.txt", README_TXT)


# ══════════════════════════════════════════════════════════
#  5 · Playbook (DOCX)
# ══════════════════════════════════════════════════════════
def shade(cell, hex_color: str) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tcPr.append(shd)


def table(doc, header: list[str], rows: list[list[str]], widths: list[float] | None = None) -> None:
    t = doc.add_table(rows=1, cols=len(header))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(header):
        c = t.rows[0].cells[i]
        c.text = ""
        r = c.paragraphs[0].add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        r.font.size = Pt(9.5)
        shade(c, NAVY)
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(v)
            run.font.size = Pt(9.5)
    if widths:
        for row in t.rows:
            for i, w in enumerate(widths):
                row.cells[i].width = Cm(w)
    doc.add_paragraph()


def box(doc, title: str, text: str, fill: str = "FFF4CC") -> None:
    t = doc.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    c = t.rows[0].cells[0]
    shade(c, fill)
    c.text = ""
    p = c.paragraphs[0]
    r = p.add_run(title + "  ")
    r.bold = True
    r.font.size = Pt(10)
    r2 = p.add_run(text)
    r2.font.size = Pt(10)
    doc.add_paragraph()


def mono(doc, text: str) -> None:
    t = doc.add_table(rows=1, cols=1)
    t.style = "Table Grid"
    c = t.rows[0].cells[0]
    shade(c, "F2F5F8")
    c.text = ""
    for i, line in enumerate(text.split("\n")):
        p = c.paragraphs[0] if i == 0 else c.add_paragraph()
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(line)
        r.font.name = "Consolas"
        r.font.size = Pt(9)
    doc.add_paragraph()


def build_docx() -> None:
    doc = Document()
    sec = doc.sections[0]
    sec.left_margin = sec.right_margin = Cm(2)
    sec.top_margin = sec.bottom_margin = Cm(1.8)
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for name, size in (("Heading 1", 18), ("Heading 2", 13.5), ("Heading 3", 11.5)):
        doc.styles[name].font.color.rgb = RGBColor(0x12, 0x32, 0x4A)
        doc.styles[name].font.size = Pt(size)

    title = doc.add_paragraph()
    r = title.add_run("Playbook de newsletter profesional")
    r.bold = True
    r.font.size = Pt(26)
    r.font.color.rgb = RGBColor(0x12, 0x32, 0x4A)
    sub = doc.add_paragraph()
    sub.add_run("45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo «Huso» (inventado)").italic = True
    doc.add_paragraph("Promesa, configuración de Beehiiv, consentimiento, secuencia de bienvenida, plantilla de número, entregabilidad (SPF, DKIM, DMARC), métricas y crecimiento. Enlaces, precios y menús comprobados el 2 de diciembre de 2026: las plataformas cambian, así que revisa los nombres de los menús si no coinciden.")
    box(doc, "Aviso legal.", "Este documento es orientativo y no es asesoría jurídica. Los textos de consentimiento y privacidad son plantillas: revísalos con un profesional y con la guía oficial de la AEPD (aepd.es) antes de usarlos.", "FDECEA")

    # 1
    doc.add_heading("1 · La promesa en cinco líneas", level=1)
    table(doc, ["Campo", "Plantilla", "Ejemplo (Huso)"], [
        ["Para quién", "Una persona concreta, no «todo el mundo»", "Gente que trabaja en remoto desde cualquier país"],
        ["Qué se lleva", "Lo que puede usar después de leer", "Ideas y oportunidades que puede usar esa misma semana"],
        ["Cada cuánto", "Día y hora fijos que puedas cumplir 3 meses", "Martes, 8:00 (Europe/Madrid)"],
        ["Formato fijo", "3–5 secciones que se repiten", "1 idea · 1 herramienta · 3 ofertas · 1 recurso"],
        ["Por qué suscribirse", "Una frase, con el beneficio", "Cinco minutos de lectura que te ahorran horas"],
    ], [3.2, 6.5, 7.3])
    box(doc, "Regla.", "Elige una frecuencia que puedas sostener 12 números seguidos. Mejor quincenal y constante que semanal y a ratos: los filtros de correo premian la regularidad.")

    # 2
    doc.add_heading("2 · Configuración de Beehiiv paso a paso", level=1)
    doc.add_paragraph("Alta en https://app.beehiiv.com/signup (plan Free: hasta 2.500 suscriptores, sin tarjeta). Al crear la cuenta puedes activar 14 días de prueba del plan Pro sin tarjeta: úsalos para configurar el programa de referidos (3 hitos en la prueba).")
    table(doc, ["Dónde (menú)", "Campo", "Valor de ejemplo", "Por qué"], [
        ["Onboarding", "Publication name", "Huso", "Es lo que verá la gente en la bandeja de entrada"],
        ["Onboarding", "Subdominio web", "huso.beehiiv.com", "Tu página y el archivo web. Dominio propio: plan Lite"],
        ["Settings > Publication", "Description", "Cinco minutos cada martes que te ahorran horas si trabajas en remoto.", "Sale en la web, en las Recomendaciones y en Google"],
        ["Settings > Emails > Email Sending Details", "Sender name", "Lucía de Huso", "Nombre de persona + marca: abre más que «Newsletter»"],
        ["Settings > Emails > Email Sending Details", "Reply-to email", "hola@huso.email", "Uno que leas: las respuestas mejoran la entrega"],
        ["Settings > Emails > Email Footer Details", "Dirección postal", "Calle Ejemplo 1, 08001 Barcelona", "Las normas antispam piden una dirección física"],
        ["Settings > Emails > Preset Emails", "Double Opt-in Email", "Activado", "Consentimiento verificable y lista limpia"],
        ["Settings > Emails > Preset Emails", "Smart Nudge", "Activado", "Un único recordatorio a quien no confirma en 48 h"],
        ["Settings > Emails > Preset Emails", "Welcome Email", "Ver sección 4", "Llega al confirmar"],
        ["Grow > Subscribe Forms", "Formulario incrustado", "«Huso · web»", "Para la página del ZIP (data-embed)"],
        ["Grow > Recommendations", "Recomendar y ser recomendado", "3 newsletters afines", "Canal de altas gratuito incluido en el plan Free"],
    ], [4.2, 3.6, 4.4, 4.8])

    # 3
    doc.add_heading("3 · Consentimiento (RGPD y LSSI)", level=1)
    doc.add_paragraph("En España, enviar comunicaciones comerciales por email exige consentimiento previo y expreso (art. 21 de la LSSI) y una baja sencilla y gratuita en cada envío. El RGPD exige informar de quién trata los datos, para qué y con qué base. Una newsletter con contenido propio y patrocinadores entra de lleno en esto.")
    doc.add_heading("Texto junto al formulario (primera capa)", level=3)
    mono(doc, "Al suscribirte aceptas recibir la newsletter semanal Huso por email.\nTe enviaremos un correo para confirmar (doble confirmación).\nTe das de baja con un clic en cualquier envío.\nResponsable: [Nombre]. Finalidad: enviarte la newsletter. Base legal: tu consentimiento.\nDestinatario: beehiiv, Inc. (EE. UU.). Derechos y más información: [enlace a privacidad].")
    table(doc, ["Sí", "No"], [
        ["Suscripción propia desde tu formulario con doble confirmación", "Importar los contactos de tu agenda, LinkedIn o clientes sin permiso expreso"],
        ["Casilla o acción clara solo para la newsletter", "Casillas premarcadas o suscripción escondida en otra compra"],
        ["Enlace de baja visible en cada email (Beehiiv lo añade)", "Ocultar la baja o pedir login para darse de baja"],
        ["Guardar la prueba del consentimiento (Beehiiv registra fecha y origen)", "Comprar o alquilar listas"],
    ], [8.5, 8.5])

    # 4
    doc.add_heading("4 · Secuencia de bienvenida", level=1)
    doc.add_paragraph("En el plan Free tienes el Welcome Email. Los correos 2 y 3 son automatizaciones (plan Lite o la prueba de 14 días): si no las tienes, envía solo el 1.")
    doc.add_heading("Email 1 · Al confirmar (Welcome Email)", level=3)
    mono(doc, "Asunto: Ya estás dentro. Esto es lo que llega cada martes\nVista previa: Y una pregunta rápida para saber qué contarte.\n\nHola:\n\nGracias por suscribirte a Huso. Cada martes a las 8:00 te llega:\nuna idea, una herramienta, tres ofertas en remoto y un recurso.\n\nUna cosa: respóndeme a este email con una línea contándome a qué te\ndedicas. Así sé qué contarte, y tu correo aprende que mis emails no son spam.\n\nHasta el martes,\nLucía (ejemplo)")
    doc.add_heading("Email 2 · Día 2 · Lo mejor de Huso", level=3)
    mono(doc, "Asunto: Los 3 números que más se han leído\n\nTres enlaces al archivo web, una línea cada uno sobre qué resuelven.\nCierre: «Si solo lees uno, que sea el segundo».")
    doc.add_heading("Email 3 · Día 5 · Referidos", level=3)
    mono(doc, "Asunto: ¿Conoces a alguien a quien le sirva Huso?\n\nExplica el programa de referidos en dos frases y pega el bloque\n{{rp_personalized_text}} / enlace personal de Beehiiv.\nPremio del primer hito (3 referidos): la plantilla de solape horario.")

    # 5
    doc.add_heading("5 · Plantilla de cada número", level=1)
    mono(doc, "ASUNTO (30–50 caracteres): [el beneficio de este número]\nVISTA PREVIA (40–90): [completa el asunto, no lo repite]\n\n[CABECERA 1200 × 400, se ve a 600 px]\n\nHola:\n[Dos frases: de qué va este número y por qué importa esta semana.]\n\n1 · LA IDEA      — 60–90 palabras, una idea, un ejemplo\n2 · LA HERRAMIENTA — nombre · para qué sirve · enlace\n3 · TRES OFERTAS — puesto · empresa · zona horaria · enlace (x3)\n4 · EL RECURSO   — un enlace para guardar y por qué\n\n[UNA SOLA LLAMADA A LA ACCIÓN]\n[Pie: remitente, dirección postal, baja — Beehiiv lo añade]")
    box(doc, "Truco del editor.", "Escribe «/» en una línea vacía del editor de Beehiiv para insertar bloques (encabezado, botón, imagen, separador). Guarda el número 1 como plantilla (Templates) y crea cada número nuevo desde ella.")

    # 6
    doc.add_heading("6 · Antes de programar: checklist de envío", level=1)
    for item in [
        "Asunto de 30–50 caracteres con el beneficio; vista previa que lo completa.",
        "Send test email a tu correo y a una dirección de Gmail y de Outlook. Ábrelos en el móvil.",
        "Prueba en mail-tester.com: envía el test a la dirección que te da y apunta la nota (objetivo ≥ 9/10).",
        "Todos los enlaces abren y no hay ningún [DATO PENDIENTE].",
        "Se ven el remitente, la dirección postal y el enlace de baja en el pie.",
        "Programado para el día y la hora de la promesa (zona horaria Europe/Madrid).",
        "Apuntado en la hoja «Métricas por número» el martes siguiente al envío.",
    ]:
        doc.add_paragraph(item, style="List Number")

    # 7
    doc.add_heading("7 · Entregabilidad: SPF, DKIM y DMARC", level=1)
    doc.add_paragraph("En el plan Free envías desde la infraestructura de Beehiiv, que ya está autenticada. Cuando conectes tu propio dominio de envío (plan Lite), Beehiiv te da los registros exactos en su pantalla de dominios: cópialos tal cual en tu proveedor de DNS. Este es el aspecto que tienen (valores de ejemplo, NO los copies):")
    table(doc, ["Tipo", "Nombre (host)", "Valor (ejemplo)", "Para qué"], [
        ["TXT", "@", "v=spf1 include:[el que te dé tu plataforma] ~all", "SPF: qué servidores pueden enviar por tu dominio. Solo un registro SPF por dominio"],
        ["CNAME", "[selector]._domainkey", "[selector].dkim.[plataforma]", "DKIM: firma criptográfica de cada email"],
        ["TXT", "_dmarc", "v=DMARC1; p=none; rua=mailto:dmarc@huso.email", "DMARC: qué hacer si falla SPF/DKIM y adónde mandar informes"],
    ], [1.6, 3.6, 6.6, 5.2])
    table(doc, ["Regla de Gmail y Yahoo para remitentes masivos (≥ 5.000 emails/día)", "Cómo la cumples"], [
        ["SPF, DKIM y DMARC (al menos p=none)", "Registros de arriba con tu dominio de envío"],
        ["Baja en un clic (List-Unsubscribe, RFC 8058)", "Beehiiv la añade; no la quites ni la escondas"],
        ["Quejas de spam por debajo del 0,1 % y nunca por encima del 0,3 %", "Doble confirmación, promesa clara y la hoja de métricas"],
        ["Remitente coherente (From alineado con el dominio)", "Mismo nombre y dirección en cada envío"],
    ], [9, 8])
    box(doc, "Truco.", "Empieza DMARC en p=none con informes (rua). Tras 2–4 semanas sin fallos legítimos, sube a p=quarantine. Google Postmaster Tools (postmaster.google.com) te enseña tu tasa de spam en Gmail cuando tienes volumen suficiente.")

    # 8
    doc.add_heading("8 · Métricas y umbrales", level=1)
    table(doc, ["Métrica", "Fórmula", "Sana", "Alarma"], [
        ["Apertura", "Aperturas únicas / enviados", "Solo para comparar tus números", "Caída brusca de >10 puntos: revisa entrega"],
        ["CTR", "Clics únicos / enviados", "3–8 %", "< 2 % varios números seguidos"],
        ["CTOR", "Clics únicos / aperturas", "8–15 %", "< 5 %: el contenido no cumple el asunto"],
        ["Bajas", "Bajas / enviados", "< 0,3 %", "> 0,5 % sostenido"],
        ["Quejas spam", "Quejas / enviados", "< 0,1 %", "≥ 0,3 %: para y revisa la captación"],
    ], [2.6, 5, 4.4, 5])
    doc.add_paragraph("Las cifras de referencia son orientativas para newsletters de nicho y cambian por sector; lo importante es tu tendencia. La apertura está inflada por la Protección de privacidad de Mail de Apple.")

    # 9
    doc.add_heading("9 · Crecimiento: los tres motores", level=1)
    table(doc, ["Motor", "Dónde", "Configuración de ejemplo"], [
        ["Página de suscripción", "ZIP de este challenge en Netlify Drop o la web de Beehiiv", "Una sola acción, consentimiento, muestra de un número"],
        ["Recomendaciones", "Grow > Recommendations (plan Free)", "Recomienda 3 newsletters afines; pídeles que te recomienden"],
        ["Referidos", "Grow > Referral Program (Lite/Pro o prueba)", "Hitos: 3 referidos = plantilla · 10 = sesión de 20 min · 25 = mención en el número"],
        ["Contenido reutilizado", "LinkedIn / X con el prompt 4", "Un post por número con enlace a la página (UTM utm_source=linkedin)"],
    ], [3.4, 6, 7.6])
    box(doc, "Nunca.", "Comprar listas, hacer scraping de emails o añadir a gente «porque te dio su tarjeta». Además de ilegal, hunde tu reputación de envío y la de todo el dominio.", "FDECEA")

    doc.save(OUT / FILES["docx"])


if __name__ == "__main__":
    build_xlsx()
    build_csv()
    build_md()
    build_zip()
    build_docx()
    for name in FILES.values():
        p = OUT / name
        print(f"{p.relative_to(ROOT)}  {p.stat().st_size:,} bytes")
