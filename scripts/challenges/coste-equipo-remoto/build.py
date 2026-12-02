#!/usr/bin/env python3
"""Genera los descargables del challenge «Cuánto cuesta realmente contratar un equipo remoto».

Escribe en private/challenges/coste-equipo-remoto/:
  - calculadora-coste-equipo-remoto.xlsx  (modelo con fórmulas, 6 pestañas)
  - roles-brisa-labs.csv
  - matriz-contractor-o-empleo.pdf
  - solicitud-presupuesto-eor.docx
  - prompt-auditoria-presupuesto.md

Caso inventado (Brisa Labs). Todas las cifras son ILUSTRATIVAS.
Uso: python3 scripts/challenges/coste-equipo-remoto/build.py
"""
from __future__ import annotations

import csv
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "coste-equipo-remoto"
OUT.mkdir(parents=True, exist_ok=True)

DATE = "2 dic. 2026"
AVISO = (
    "Caso de ejemplo inventado (Brisa Labs). Cifras ILUSTRATIVAS: los tipos de cotización cambian cada año y "
    "según la situación. Saca los tuyos de la calculadora de costes de empleo y de la fuente oficial de cada país, "
    "y confírmalos con el proveedor o una asesoría del país antes de hacer una oferta. No es asesoramiento legal, "
    "laboral ni fiscal."
)

INK = "161326"
AMBER = "D97706"
INPUT = PatternFill("solid", fgColor="FFF2CC")
HEAD = PatternFill("solid", fgColor=INK)
TOTAL = PatternFill("solid", fgColor="E8F5EC")
RED_FILL = PatternFill("solid", fgColor="F8D7DA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=INK)
THIN = Side(style="thin", color="D9D6EA")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0 "€";-#,##0 "€"'
PCT = "0.00%"
WRAP = Alignment(wrap_text=True, vertical="top")

# ── Datos del caso ──────────────────────────────────────────
# País, cargas %, obligatorios €/año, teletrabajo €/mes, envío €, fuente
COUNTRIES = [
    ("España", 0.3215, 0, 30, 0, f"seg-social.es · bases y tipos (CC 23,60 + desempleo 5,50 + FOGASA 0,20 + FP 0,60 + MEI 0,75 + AT 1,50 ej.) · {DATE}"),
    ("Polonia", 0.1948, 45, 30, 60, f"Calculadora de costes de empleo · pensión 9,76 + incapacidad 6,50 + Fondo de Trabajo 2,45 + accidentes 0,67 + FGŚP 0,10 · revisión médica 45 € · {DATE}"),
    ("Portugal", 0.2375, 2550, 0, 60, f"Calculadora · TSU 23,75 % · fijos: seguro de accidentes 937 + subsidio de comida 1.386 + SST 227 · {DATE}"),
    ("Rumanía", 0.0225, 4, 75, 60, f"Calculadora · CAM 2,25 % · teletrabajo regulado · {DATE}"),
    ("Colombia", 0.0, 0, 0, 350, f"Contractor: sin cargas de empleador · envío con aduanas (ej.) · {DATE}"),
]
# Rol, país, modalidad, moneda, salario anual, licencias €/mes, contratación €, solape, idioma, notas
ROLES = [
    ("Backend sénior", "Polonia", "EOR", "EUR", 48000, 85, 3500, "Misma hora (CET)", "Inglés", "Calculadora 2 dic. 2026"),
    ("Diseño de producto", "Portugal", "EOR", "EUR", 34000, 110, 2500, "−1 h (WET)", "Inglés y portugués", "14 pagas: 2.428,57 €/mes"),
    ("Soporte al cliente", "Colombia", "Contractor", "USD", 24000, 60, 1200, "−6 h (COT) · solape 9:00–13:00 de Colombia", "Español", "Matriz: 9 puntos → revisar con asesoría"),
]


def style_header(ws, row: int, ncols: int, start: int = 1) -> None:
    for c in range(start, start + ncols):
        cell = ws.cell(row=row, column=c)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        cell.border = BOX


def widths(ws, ws_widths: dict[str, float]) -> None:
    for k, v in ws_widths.items():
        ws.column_dimensions[k].width = v


def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ──
    ins = wb.active
    ins.title = "Instrucciones"
    widths(ins, {"A": 4, "B": 110})
    ins["B1"] = "Modelo de coste real de un equipo remoto · 45 MIN CHALLENGE PRO · ActiveXRemote"
    ins["B1"].font = TITLE
    ins["B2"] = AVISO
    ins["B2"].alignment = WRAP
    ins["B2"].font = Font(italic=True, color="8A5300")
    ins.row_dimensions[2].height = 60
    steps = [
        "Cómo usarlo (20–30 min)",
        "1. Súbelo a Google Drive (Nuevo → Subir archivo) y ábrelo con Google Sheets. Las fórmulas se traducen solas (IF → SI, VLOOKUP → BUSCARV).",
        "2. Celdas AMARILLAS = entradas que cambias tú. Celdas blancas = fórmulas: no las sobrescribas.",
        "3. Supuestos: presupuesto (B4), tipo de cambio (B5), coste de conversión (B6), contingencia (B7) y operativos por persona (B8:B11).",
        "4. Supuestos, tabla de países (A16:F20): % de cargas del empleador, costes obligatorios €/año, teletrabajo €/mes, envío del equipo y fuente con fecha.",
        "   · % de cargas = suma de los conceptos del empleador que son porcentaje ÷ salario mensual (sale del desglose de la calculadora).",
        "   · Los importes fijos (seguros, subsidio de comida, revisión médica) van en costes obligatorios, NO en el %.",
        "5. Equipo: una fila por rol (5 a 7). País y Modalidad tienen desplegable. Si añades roles, inserta filas encima de la 7 y copia las fórmulas.",
        "6. Columna M (Cuota proveedor): déjala a 0 hasta tener un presupuesto POR ESCRITO del proveedor de EOR o de gestión de contractors.",
        "7. Escenarios: compara un rol en tres países y mira el escenario pesimista (tipo de cambio +5 %, selección +50 %, operativos +20 %).",
        "8. Flujo de caja y Dashboard se calculan solos: total año 1, coste medio al mes, % del presupuesto y meses de más gasto.",
        "9. En Google Sheets cambia Supuestos!B5 por =GOOGLEFINANCE(\"CURRENCY:USDEUR\") para tener el cambio del día.",
        "",
        "Fuentes de referencia",
        "· Calculadora de costes de empleo (Deel): https://www.deel.com/es/employee-cost-calculator/?utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion",
        "· España, bases y tipos de cotización: https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/36537",
        "· Polonia, ZUS: https://www.zus.pl/ · Portugal, Segurança Social: https://www.seg-social.pt/",
        "",
        "Leyenda",
    ]
    for i, s in enumerate(steps, start=4):
        c = ins.cell(row=i, column=2, value=s)
        c.alignment = WRAP
        if s in ("Cómo usarlo (20–30 min)", "Fuentes de referencia", "Leyenda"):
            c.font = Font(bold=True, size=12, color=INK)
    r = 4 + len(steps)
    ins.cell(row=r, column=2, value="Entrada que cambias tú").fill = INPUT
    ins.cell(row=r + 1, column=2, value="Total / resultado").fill = TOTAL

    # ── Supuestos ──
    sup = wb.create_sheet("Supuestos")
    widths(sup, {"A": 36, "B": 16, "C": 18, "D": 18, "E": 14, "F": 90})
    sup["A1"] = "Supuestos del modelo"
    sup["A1"].font = TITLE
    sup["A2"] = "Celdas amarillas = entradas. Cifras de ejemplo, ilustrativas."
    sup["A2"].font = Font(italic=True, color="8A5300")
    rows = [
        (3, "Empresa", "Brisa Labs (ejemplo)", None),
        (4, "Presupuesto máximo año 1 (€)", 140000, EUR),
        (5, "Tipo de cambio USD → EUR", 0.86, "0.0000"),
        (6, "Coste de conversión de divisa (%)", 0.0045, PCT),
        (7, "Contingencia (%)", 0.05, PCT),
        (8, "Portátil y periféricos por persona (€)", 1800, EUR),
        (9, "Años de amortización del equipo", 3, "0"),
        (10, "Formación por persona y año (€)", 500, EUR),
        (11, "Viaje de equipo por persona y año (€)", 900, EUR),
        (12, "Fecha de consulta de la calculadora", DATE, None),
    ]
    for r, label, val, fmt in rows:
        sup.cell(row=r, column=1, value=label).font = BOLD
        c = sup.cell(row=r, column=2, value=val)
        c.fill = INPUT
        c.border = BOX
        if fmt:
            c.number_format = fmt
    sup["C5"] = "En Google Sheets: =GOOGLEFINANCE(\"CURRENCY:USDEUR\")"
    sup["C5"].font = Font(italic=True, color="5F6368")
    sup["C6"] = "Mira la comisión real en tu app de pagos antes de confirmar un envío."
    sup["C6"].font = Font(italic=True, color="5F6368")

    sup["A14"] = "Tabla de países (la leen Equipo y Escenarios con VLOOKUP)"
    sup["A14"].font = Font(bold=True, size=12, color=INK)
    heads = ["País", "Cargas empleador (%)", "Costes obligatorios (€/año)", "Teletrabajo (€/mes)", "Envío equipo (€)", "Fuente y fecha"]
    for i, h in enumerate(heads, start=1):
        sup.cell(row=15, column=i, value=h)
    style_header(sup, 15, 6)
    for i, row in enumerate(COUNTRIES, start=16):
        for j, v in enumerate(row, start=1):
            c = sup.cell(row=i, column=j, value=v)
            c.border = BOX
            c.fill = INPUT
            if j == 2:
                c.number_format = PCT
            elif j in (3, 4, 5):
                c.number_format = EUR
            elif j == 6:
                c.alignment = WRAP
        sup.row_dimensions[i].height = 32
    sup_dv = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", showErrorMessage=True, error="Escribe un porcentaje entre 0 % y 100 %.")
    sup.add_data_validation(sup_dv)
    sup_dv.add("B16:B20")

    # ── Equipo ──
    eq = wb.create_sheet("Equipo")
    eq["A1"] = "Equipo · coste real del año 1 por persona"
    eq["A1"].font = TITLE
    eq["A2"] = AVISO
    eq["A2"].font = Font(italic=True, color="8A5300", size=9)
    eq.merge_cells("A2:Q2")
    eq["A2"].alignment = WRAP
    eq.row_dimensions[2].height = 36
    cols = [
        ("Rol", 22), ("País", 12), ("Modalidad", 12), ("Moneda", 9), ("Salario o tarifa anual (moneda)", 14),
        ("Salario en €", 13), ("Cargas empleador %", 11), ("Coste empleador €", 14), ("Licencias €/mes", 11),
        ("Operativos €/año", 13), ("Contratación € (único)", 13), ("Coste de divisa €", 11), ("Cuota proveedor €/año", 13),
        ("Total año 1 €", 14), ("Mensual medio €", 12), ("Sobrecoste vs. salario", 11), ("Fuente y notas", 40),
    ]
    for i, (h, w) in enumerate(cols, start=1):
        eq.cell(row=4, column=i, value=h)
        eq.column_dimensions[get_column_letter(i)].width = w
    style_header(eq, 4, len(cols))
    eq.row_dimensions[4].height = 44
    T = "Supuestos!$A$16:$F$20"
    for k, role in enumerate(ROLES):
        r = 5 + k
        name, country, mod, cur, sal, lic, hire, _solape, _idioma, notes = role
        values = {
            1: name, 2: country, 3: mod, 4: cur, 5: sal,
            6: f'=IF(D{r}="USD",E{r}*Supuestos!$B$5,E{r})',
            7: f'=IF(C{r}="Contractor",0,VLOOKUP(B{r},{T},2,FALSE))',
            8: f'=F{r}*(1+G{r})+IF(C{r}="Contractor",0,VLOOKUP(B{r},{T},3,FALSE))',
            9: lic,
            10: f"=I{r}*12+Supuestos!$B$8/Supuestos!$B$9+Supuestos!$B$10+Supuestos!$B$11+VLOOKUP(B{r},{T},4,FALSE)*12+VLOOKUP(B{r},{T},5,FALSE)",
            11: hire,
            12: f'=IF(D{r}="EUR",0,F{r}*Supuestos!$B$6)',
            13: 0,
            14: f"=H{r}+J{r}+K{r}+L{r}+M{r}",
            15: f"=N{r}/12",
            16: f"=IF(F{r}=0,0,N{r}/F{r}-1)",
            17: notes,
        }
        for c, v in values.items():
            cell = eq.cell(row=r, column=c, value=v)
            cell.border = BOX
            if c in (1, 2, 3, 4, 5, 9, 11, 13, 17):
                cell.fill = INPUT
            if c == 5:
                cell.number_format = "#,##0"
            elif c in (6, 8, 9, 10, 11, 12, 13, 14, 15):
                cell.number_format = EUR
            elif c in (7, 16):
                cell.number_format = PCT
    eq["A9"] = "Total equipo"
    for col in "FHJKLMNO":
        eq[f"{col}9"] = f"=SUM({col}5:{col}7)"
        eq[f"{col}9"].number_format = EUR
    eq["A10"] = "Contingencia"
    eq["N10"] = "=N9*Supuestos!$B$7"
    eq["A11"] = "Total con contingencia"
    eq["N11"] = "=N9+N10"
    eq["O11"] = "=N11/12"
    eq["A12"] = "% del presupuesto"
    eq["N12"] = "=N11/Supuestos!$B$4"
    eq["A13"] = "Margen restante (€)"
    eq["N13"] = "=Supuestos!$B$4-N11"
    for r in range(9, 14):
        for c in range(1, 18):
            cell = eq.cell(row=r, column=c)
            cell.fill = TOTAL
            cell.font = BOLD
            cell.border = BOX
    for ref in ("N10", "N11", "O11", "N13"):
        eq[ref].number_format = EUR
    eq["N12"].number_format = "0.0%"
    eq.conditional_formatting.add("N12", CellIsRule(operator="greaterThan", formula=["1"], fill=RED_FILL, font=Font(bold=True, color="B3261E")))
    eq.conditional_formatting.add("N13", CellIsRule(operator="lessThan", formula=["0"], fill=RED_FILL, font=Font(bold=True, color="B3261E")))
    eq["Q9"] = "La cuota del proveedor (M) está a 0 hasta tener presupuesto por escrito."
    eq["Q9"].font = Font(bold=True, color=AMBER)
    eq.freeze_panes = "B5"
    dv_country = DataValidation(type="list", formula1="=Supuestos!$A$16:$A$20", allow_blank=False, showErrorMessage=True, errorTitle="País", error="Elige un país de la tabla de Supuestos (o añádelo allí).")
    dv_mod = DataValidation(type="list", formula1='"EOR,Entidad propia,Contractor"', allow_blank=False)
    dv_cur = DataValidation(type="list", formula1='"EUR,USD"', allow_blank=False)
    for dv, rng in ((dv_country, "B5:B7"), (dv_mod, "C5:C7"), (dv_cur, "D5:D7")):
        eq.add_data_validation(dv)
        dv.add(rng)

    # ── Escenarios ──
    es = wb.create_sheet("Escenarios")
    widths(es, {"A": 40, "B": 16, "C": 16, "D": 16, "E": 4, "F": 40, "G": 16, "H": 16, "I": 16})
    es["A1"] = "Escenarios"
    es["A1"].font = TITLE
    es["A3"] = "A · El mismo rol (backend) en tres países"
    es["A3"].font = Font(bold=True, size=12, color=INK)
    for i, h in enumerate(["Concepto", "España", "Polonia", "Rumanía"], start=1):
        es.cell(row=4, column=i, value=h)
    style_header(es, 4, 4)
    es["A5"] = "País (de la tabla de Supuestos)"
    es["B5"], es["C5"], es["D5"] = "España", "Polonia", "Rumanía"
    es["A6"] = "Salario bruto anual de mercado (€, ejemplo)"
    es["B6"], es["C6"], es["D6"] = 48000, 48000, 42000
    es["A7"] = "Cargas empleador %"
    es["A8"] = "Coste empleador €"
    es["A9"] = "Operativos €/año (licencias como el rol de Equipo!I5)"
    es["A10"] = "Contratación € (como Equipo!K5)"
    es["A11"] = "Total año 1 €"
    es["A12"] = "Diferencia con el plan actual (Equipo!N5)"
    es["A13"] = "Solape con Valencia"
    es["B13"], es["C13"], es["D13"] = "Total", "Total", "+1 h (EET)"
    es["A14"] = "Total del equipo con este país (con contingencia)"
    es["A15"] = "% del presupuesto"
    for col in "BCD":
        es[f"{col}5"].fill = INPUT
        es[f"{col}6"].fill = INPUT
        es[f"{col}6"].number_format = EUR
        es[f"{col}7"] = f"=VLOOKUP({col}5,{T},2,FALSE)"
        es[f"{col}7"].number_format = PCT
        es[f"{col}8"] = f"={col}6*(1+{col}7)+VLOOKUP({col}5,{T},3,FALSE)"
        es[f"{col}9"] = f"=Equipo!$I$5*12+Supuestos!$B$8/Supuestos!$B$9+Supuestos!$B$10+Supuestos!$B$11+VLOOKUP({col}5,{T},4,FALSE)*12+VLOOKUP({col}5,{T},5,FALSE)"
        es[f"{col}10"] = "=Equipo!$K$5"
        es[f"{col}11"] = f"={col}8+{col}9+{col}10"
        es[f"{col}12"] = f"={col}11-Equipo!$N$5"
        es[f"{col}13"].fill = INPUT
        es[f"{col}14"] = f"=(Equipo!$N$9-Equipo!$N$5+{col}11)*(1+Supuestos!$B$7)"
        es[f"{col}15"] = f"={col}14/Supuestos!$B$4"
        es[f"{col}15"].number_format = "0.0%"
        for r in (8, 9, 10, 11, 12, 14):
            es[f"{col}{r}"].number_format = EUR
        for r in range(5, 16):
            es[f"{col}{r}"].border = BOX
        es[f"{col}11"].fill = TOTAL
        es[f"{col}11"].font = BOLD
    for r in range(5, 16):
        es[f"A{r}"].border = BOX
    es.conditional_formatting.add("B15:D15", CellIsRule(operator="greaterThan", formula=["1"], fill=RED_FILL))

    es["F3"] = "B · Sensibilidad del equipo completo"
    es["F3"].font = Font(bold=True, size=12, color=INK)
    for i, h in enumerate(["Ajuste", "Base", "Pesimista", "Optimista"], start=6):
        es.cell(row=4, column=i, value=h)
    style_header(es, 4, 4, start=6)
    sens = [
        (5, "Factor tipo de cambio (salarios en USD)", 1, 1.05, 0.97),
        (6, "Factor contratación", 1, 1.5, 0.8),
        (7, "Factor operativos", 1, 1.2, 0.9),
    ]
    for r, label, b, p, o in sens:
        es[f"F{r}"] = label
        for col, v in zip("GHI", (b, p, o)):
            es[f"{col}{r}"] = v
            es[f"{col}{r}"].fill = INPUT
            es[f"{col}{r}"].number_format = "0.00"
            es[f"{col}{r}"].border = BOX
    es["F8"] = "Coste empleador en USD (parte que se mueve con el cambio)"
    es["G8"] = '=SUMIF(Equipo!$D$5:$D$7,"USD",Equipo!$H$5:$H$7)'
    es["H8"] = "=G8"
    es["I8"] = "=G8"
    es["F9"] = "Total equipo con contingencia"
    for col in "GHI":
        es[f"{col}9"] = (
            f"=((Equipo!$H$9-$G$8)+$G$8*{col}5+Equipo!$J$9*{col}7+Equipo!$K$9*{col}6+Equipo!$L$9*{col}5+Equipo!$M$9)*(1+Supuestos!$B$7)"
        )
        es[f"{col}10"] = f"={col}9/Supuestos!$B$4"
        es[f"{col}8"].number_format = EUR
        es[f"{col}9"].number_format = EUR
        es[f"{col}9"].fill = TOTAL
        es[f"{col}9"].font = BOLD
        es[f"{col}10"].number_format = "0.0%"
        for r in (8, 9, 10):
            es[f"{col}{r}"].border = BOX
    es["F10"] = "% del presupuesto"
    es.conditional_formatting.add("G10:I10", CellIsRule(operator="greaterThan", formula=["1"], fill=RED_FILL))
    es["F12"] = "Regla: si el pesimista pasa del 100 %, el plan no está listo."
    es["F12"].font = Font(bold=True, color=AMBER)

    # ── Flujo de caja ──
    fc = wb.create_sheet("Flujo de caja")
    fc["A1"] = "Flujo de caja de los 12 primeros meses"
    fc["A1"].font = TITLE
    fc["A2"] = "Mes de alta = recurrente / 12 + contratación (pago único). Ajusta el mes de incorporación en B5:B7 (1–12)."
    fc["A2"].font = Font(italic=True, color="5F6368")
    fc.column_dimensions["A"].width = 24
    fc.column_dimensions["B"].width = 12
    fc.cell(row=4, column=1, value="Rol")
    fc.cell(row=4, column=2, value="Mes de alta")
    for m in range(1, 13):
        fc.cell(row=4, column=2 + m, value=f"Mes {m}")
        fc.column_dimensions[get_column_letter(2 + m)].width = 11
    fc.cell(row=4, column=15, value="Total")
    style_header(fc, 4, 15)
    for k in range(3):
        r = 5 + k
        er = 5 + k
        fc[f"A{r}"] = f"=Equipo!A{er}"
        fc[f"B{r}"] = 1
        fc[f"B{r}"].fill = INPUT
        for m in range(1, 13):
            col = get_column_letter(2 + m)
            fc[f"{col}{r}"] = (
                f"=IF({m}<$B{r},0,(Equipo!$H${er}+Equipo!$J${er}+Equipo!$L${er}+Equipo!$M${er})/12+IF({m}=$B{r},Equipo!$K${er},0))"
            )
            fc[f"{col}{r}"].number_format = EUR
        fc[f"O{r}"] = f"=SUM(C{r}:N{r})"
        fc[f"O{r}"].number_format = EUR
    fc["A8"] = "Total del mes"
    fc["A9"] = "Acumulado"
    for m in range(1, 14):
        col = get_column_letter(2 + m)
        fc[f"{col}8"] = f"=SUM({col}5:{col}7)"
        fc[f"{col}8"].number_format = EUR
        if m <= 12:
            fc[f"{col}9"] = f"={col}8" if m == 1 else f"={get_column_letter(1 + m)}9+{col}8"
            fc[f"{col}9"].number_format = EUR
    for r in (8, 9):
        for c in range(1, 16):
            fc.cell(row=r, column=c).fill = TOTAL
            fc.cell(row=r, column=c).font = BOLD
    fc["A11"] = "Mes de más gasto"
    fc["B11"] = '="Mes "&MATCH(MAX(C8:N8),C8:N8,0)'
    fc["A12"] = "Importe de ese mes"
    fc["B12"] = "=MAX(C8:N8)"
    fc["B12"].number_format = EUR

    # ── Dashboard ──
    db = wb.create_sheet("Dashboard")
    widths(db, {"A": 38, "B": 22, "C": 4, "D": 22, "E": 16})
    db["A1"] = "Dashboard · Brisa Labs (ejemplo)"
    db["A1"].font = TITLE
    kpis = [
        (3, "Total año 1 (con contingencia)", "=Equipo!N11", EUR),
        (4, "Coste medio al mes", "=Equipo!O11", EUR),
        (5, "Presupuesto", "=Supuestos!B4", EUR),
        (6, "% del presupuesto", "=Equipo!N12", "0.0%"),
        (7, "Margen restante", "=Equipo!N13", EUR),
        (8, "Escenario pesimista (% del presupuesto)", "=Escenarios!H10", "0.0%"),
        (9, "Mes de más gasto", "='Flujo de caja'!B11", None),
        (10, "Cuota del proveedor incluida", '=IF(Equipo!M9=0,"NO: pide presupuesto","Sí")', None),
    ]
    for r, label, f, fmt in kpis:
        db[f"A{r}"] = label
        db[f"A{r}"].font = BOLD
        db[f"B{r}"] = f
        db[f"B{r}"].fill = TOTAL
        db[f"B{r}"].border = BOX
        if fmt:
            db[f"B{r}"].number_format = fmt
    db.conditional_formatting.add("B6", CellIsRule(operator="greaterThan", formula=["1"], fill=RED_FILL, font=Font(bold=True, color="B3261E")))
    db["D3"] = "Rol"
    db["E3"] = "Total año 1"
    style_header(db, 3, 2, start=4)
    for k in range(3):
        db[f"D{4 + k}"] = f"=Equipo!A{5 + k}"
        db[f"E{4 + k}"] = f"=Equipo!N{5 + k}"
        db[f"E{4 + k}"].number_format = EUR

    ch = BarChart()
    ch.type = "bar"
    ch.title = "Total año 1 por rol (€)"
    ch.legend = None
    ch.add_data(Reference(db, min_col=5, min_row=3, max_row=6), titles_from_data=True)
    ch.set_categories(Reference(db, min_col=4, min_row=4, max_row=6))
    ch.height, ch.width = 7, 16
    db.add_chart(ch, "A13")

    ch2 = BarChart()
    ch2.title = "Flujo de caja mensual (€)"
    ch2.legend = None
    ch2.add_data(Reference(fc, min_col=3, max_col=14, min_row=8), from_rows=True, titles_from_data=False)
    ch2.set_categories(Reference(fc, min_col=3, max_col=14, min_row=4))
    ch2.height, ch2.width = 7, 16
    db.add_chart(ch2, "A28")

    path = OUT / "calculadora-coste-equipo-remoto.xlsx"
    wb.save(path)
    return path


def build_csv() -> Path:
    path = OUT / "roles-brisa-labs.csv"
    with path.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Rol", "País", "Modalidad", "Moneda", "Salario o tarifa anual", "Licencias €/mes", "Contratación €", "Solape con Valencia", "Idioma de trabajo", "Notas"])
        for r in ROLES:
            w.writerow(r)
    return path


MATRIX_Q = [
    ("¿Tiene un horario fijo marcado por ti?", "Horas de conexión obligatorias, turnos, fichaje."),
    ("¿Trabaja sólo para ti?", "Exclusividad escrita o de hecho: no tiene otros clientes."),
    ("¿Recibe instrucciones diarias y le evalúas como a la plantilla?", "Reuniones de seguimiento, objetivos individuales, evaluaciones de desempeño."),
    ("¿Usa tu correo, tu marca y tus herramientas como si fuera de la casa?", "Email @tuempresa, firma corporativa, portátil y licencias tuyas."),
    ("¿Cobra un importe fijo al mes, sin facturar por proyecto o entregable?", "Misma factura todos los meses, independientemente del trabajo."),
    ("¿La relación es indefinida, sin entregables cerrados?", "No hay fecha de fin ni alcance definido."),
    ("¿Le apruebas tú las vacaciones y los días libres?", "Pide permiso como haría una persona empleada."),
]


def build_pdf() -> Path:
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
    from reportlab.lib.units import mm
    from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

    path = OUT / "matriz-contractor-o-empleo.pdf"
    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=16 * mm,
                            title="Matriz contractor o empleo", author="ActiveXRemote")
    ss = getSampleStyleSheet()
    ink = colors.HexColor("#161326")
    h1 = ParagraphStyle("h1", parent=ss["Title"], textColor=ink, fontSize=20, leading=24, alignment=0)
    h2 = ParagraphStyle("h2", parent=ss["Heading2"], textColor=ink, fontSize=13, spaceBefore=10)
    body = ParagraphStyle("b", parent=ss["BodyText"], fontSize=9.5, leading=13)
    small = ParagraphStyle("s", parent=body, fontSize=8, leading=10.5, textColor=colors.HexColor("#55546a"))
    warn = ParagraphStyle("w", parent=body, textColor=colors.HexColor("#8A5300"), backColor=colors.HexColor("#FFF4DC"), borderPadding=6, fontSize=8.5, leading=11.5)

    el = [
        Paragraph("Matriz contractor o empleo", h1),
        Paragraph("45 MIN CHALLENGE PRO · Cuánto cuesta realmente contratar un equipo remoto · ActiveXRemote", small),
        Spacer(1, 6),
        Paragraph(
            "Herramienta orientativa para detectar a tiempo una relación que, aunque se llame «contractor», funciona como un empleo. "
            "No sustituye el análisis de una asesoría laboral del país: cada legislación tiene sus propios criterios y presunciones.", warn),
        Spacer(1, 8),
        Paragraph("1 · Puntúa cada pregunta: 0 = no · 1 = a veces · 2 = sí", h2),
    ]
    data = [["#", "Pregunta", "Qué mirar", "Puntos"]]
    for i, (q, hint) in enumerate(MATRIX_Q, start=1):
        data.append([str(i), Paragraph(q, body), Paragraph(hint, small), "0 · 1 · 2"])
    data.append(["", Paragraph("<b>Total (0–14)</b>", body), "", "____"])
    t = Table(data, colWidths=[8 * mm, 72 * mm, 72 * mm, 22 * mm], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), ink), ("TEXTCOLOR", (0, 0), (-1, 0), colors.white), ("FONTSIZE", (0, 0), (-1, 0), 9),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6EA")), ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ROWBACKGROUNDS", (0, 1), (-1, -2), [colors.white, colors.HexColor("#F4F3FB")]),
        ("BACKGROUND", (0, -1), (-1, -1), colors.HexColor("#E8F5EC")),
    ]))
    el += [t, Spacer(1, 8), Paragraph("2 · Cómo leer el resultado", h2)]
    res = Table([
        ["0–4", Paragraph("Encaja como contractor. Contrato de servicios con entregables, facturación por proyecto y libertad de horario. Revísalo cada 6 meses.", body)],
        ["5–8", Paragraph("Zona gris. Ajusta el contrato y, sobre todo, la forma de trabajar (sin horario fijo, entregables cerrados, sus propias herramientas). Consúltalo con una asesoría.", body)],
        ["9–14", Paragraph("Se parece a un empleo. Valora un Employer of Record (EOR) o contratar con entidad propia, y confírmalo con una asesoría laboral del país antes de seguir.", body)],
    ], colWidths=[18 * mm, 156 * mm])
    res.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (0, 0), colors.HexColor("#E7F6F3")), ("BACKGROUND", (0, 1), (0, 1), colors.HexColor("#FFF4DC")),
        ("BACKGROUND", (0, 2), (0, 2), colors.HexColor("#FDECEA")), ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6EA")), ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))
    el += [res, Spacer(1, 8), Paragraph("3 · Ejemplo (caso inventado): soporte al cliente en Colombia", h2)]
    ex = Table([
        ["Pregunta", "1", "2", "3", "4", "5", "6", "7", "Total"],
        ["Puntos", "2", "2", "1", "2", "2", "0", "0", "9"],
    ], colWidths=[30 * mm] + [14 * mm] * 7 + [20 * mm])
    ex.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), ink), ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6EA")), ("ALIGN", (1, 0), (-1, -1), "CENTER"),
        ("BACKGROUND", (-1, 1), (-1, 1), colors.HexColor("#FDECEA")), ("FONTNAME", (-1, 1), (-1, 1), "Helvetica-Bold"),
    ]))
    el += [ex, Spacer(1, 4), Paragraph(
        "Horario fijo de 9:00 a 13:00 (hora de Colombia), exclusividad, correo de la empresa y 2.000 USD fijos al mes: 9 puntos. "
        "Brisa Labs lo marca para revisar con una asesoría y pide presupuesto de EOR en Colombia para comparar.", body)]

    el += [PageBreak(), Paragraph("4 · Señales de alerta por país (orientativas)", h2)]
    alerts = [
        ["España", Paragraph("Falso autónomo: la Inspección de Trabajo mira dependencia (horario, instrucciones) y ajenidad (trabaja con tus medios y para tu marca). Una relación así puede reclasificarse como laboral con cotizaciones atrasadas.", body)],
        ["Portugal", Paragraph("El Código do Trabalho presume contrato de trabajo cuando se dan varios indicios: lugar y horario marcados por la empresa, equipos de la empresa, pago fijo periódico, funciones de dirección.", body)],
        ["Polonia", Paragraph("El contrato B2B es habitual en tecnología, pero si el trabajo reúne las características de una relación laboral (bajo dirección, en lugar y horario fijados), la ley considera que es empleo, se llame como se llame.", body)],
        ["Colombia", Paragraph("Principio de «contrato realidad»: si hay subordinación, prestación personal y salario, existe contrato de trabajo aunque el documento diga prestación de servicios.", body)],
        ["Cualquier país", Paragraph("Reclasificar suele implicar cotizaciones y prestaciones atrasadas, recargos y, a veces, establecimiento permanente de tu empresa en el país. Pregunta a una asesoría local antes de firmar.", body)],
    ]
    at = Table(alerts, colWidths=[28 * mm, 146 * mm])
    at.setStyle(TableStyle([
        ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"), ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6EA")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"), ("ROWBACKGROUNDS", (0, 0), (-1, -1), [colors.white, colors.HexColor("#F4F3FB")]),
    ]))
    el += [at, Spacer(1, 10), Paragraph("5 · Cómo bajar la puntuación si de verdad es un contractor", h2)]
    for s in [
        "Contrato de servicios con alcance y entregables por escrito, y facturación por hito o por proyecto.",
        "Sin horario fijo: acuerda ventanas de disponibilidad o tiempos de respuesta, no horas de conexión.",
        "Que use su propio equipo y su propia identidad profesional (no tu correo ni tu firma).",
        "Que pueda trabajar para otros clientes y decidir cómo hace el trabajo.",
        "Si nada de esto encaja con lo que necesitas, no es un contractor: valora un EOR.",
    ]:
        el.append(Paragraph("• " + s, body))
    el += [Spacer(1, 12), Paragraph(AVISO, warn)]

    def footer(c, d):
        c.saveState()
        c.setFont("Helvetica", 7)
        c.setFillColor(colors.HexColor("#8a8597"))
        c.drawString(18 * mm, 9 * mm, "ActiveXRemote · 45 MIN CHALLENGES · Orientativo, no es asesoramiento legal")
        c.drawRightString(A4[0] - 18 * mm, 9 * mm, f"Página {d.page}")
        c.restoreState()

    doc.build(el, onFirstPage=footer, onLaterPages=footer)
    return path


RFQ_QUESTIONS = [
    ("Cuota", "¿Cuál es la cuota por persona y mes en cada país? ¿Cambia con el volumen o con contrato anual?"),
    ("Cuota", "¿Qué incluye exactamente la cuota (nómina, contrato local, altas y bajas, soporte, seguros)?"),
    ("Depósito", "¿Pedís depósito o garantía inicial? ¿De cuánto, cuándo se devuelve y en qué condiciones?"),
    ("Fin de contrato", "¿Cobráis una provisión mensual para indemnizaciones o fin de contrato? ¿Se devuelve si no se usa?"),
    ("Costes del país", "¿Qué costes obligatorios del país están incluidos en vuestro coste empleador y cuáles van aparte (seguros, revisión médica, subsidio de comida, pagas extra)?"),
    ("Beneficios", "¿Qué beneficios son obligatorios y cuáles recomendáis para ser competitivos? Precio de cada uno."),
    ("Divisa", "¿En qué moneda facturáis? ¿Qué margen aplicáis sobre el tipo de cambio de mercado?"),
    ("Pagos", "¿Cuándo hay que pagar la factura de cada mes respecto a la nómina? ¿Medios de pago aceptados?"),
    ("Plazos", "¿Cuántos días hábiles necesitáis para dar de alta a la persona y pagar la primera nómina?"),
    ("Equipo", "¿Gestionáis el envío del portátil y el equipo? ¿Coste y plazo por país (incluidas aduanas)?"),
    ("Contractors", "Para contractors: ¿cuota, contrato tipo por país y revisión de clasificación incluidos?"),
    ("Salida", "¿Coste y plazo de dar de baja a una persona? ¿Y de pasarla a nuestra propia entidad más adelante?"),
    ("Cumplimiento", "¿Quién firma el contrato laboral local y quién responde ante la autoridad laboral del país?"),
    ("Por escrito", "¿Podéis enviar un presupuesto por escrito con todos los conceptos desglosados por país?"),
]


def build_docx() -> Path:
    from docx import Document
    from docx.shared import Pt, RGBColor

    d = Document()
    st = d.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)

    d.add_heading("Solicitud de presupuesto · Employer of Record (EOR) y contractors", level=1)
    p = d.add_paragraph("45 MIN CHALLENGE PRO · ActiveXRemote · Plantilla orientativa. Sustituye lo que está entre [corchetes].")
    p.runs[0].font.color.rgb = RGBColor(0x55, 0x54, 0x6A)
    p.runs[0].font.size = Pt(9)

    d.add_heading("1 · Correo para enviar", level=2)
    d.add_paragraph("Asunto: Solicitud de presupuesto EOR · [Empresa] · [n.º] personas en [países] · alta prevista [mes]")
    email = (
        "Hola, [nombre]:\n\n"
        "Soy [tu nombre], [cargo] en [Empresa] ([ciudad], [sector]). Estamos preparando la contratación de nuestro primer "
        "equipo remoto y queremos un presupuesto por escrito, desglosado por país, para estos perfiles:\n\n"
        "· [Rol 1] · [país] · salario bruto anual [importe y moneda] · alta prevista [fecha]\n"
        "· [Rol 2] · [país] · salario bruto anual [importe y moneda] · alta prevista [fecha]\n"
        "· [Rol 3] · [país] · contractor · tarifa [importe y moneda al mes]\n\n"
        "Para comparar en las mismas condiciones, os agradeceríamos que el presupuesto responda a las preguntas que adjunto "
        "(cuota, depósito, fin de contrato, costes del país, divisa y plazos).\n\n"
        "Necesitamos tomar la decisión antes del [fecha]. ¿Podríais enviarlo antes del [fecha]?\n\n"
        "Gracias,\n[nombre] · [teléfono] · [web]"
    )
    d.add_paragraph(email)

    d.add_heading("2 · Las 14 preguntas", level=2)
    tbl = d.add_table(rows=1, cols=3)
    tbl.style = "Light Grid Accent 1"
    hdr = tbl.rows[0].cells
    hdr[0].text, hdr[1].text, hdr[2].text = "#", "Tema", "Pregunta"
    for i, (k, q) in enumerate(RFQ_QUESTIONS, start=1):
        row = tbl.add_row().cells
        row[0].text, row[1].text, row[2].text = str(i), k, q

    d.add_heading("3 · Ejemplo relleno (caso inventado)", level=2)
    d.add_paragraph(
        "Brisa Labs (Valencia, software de reservas para clínicas veterinarias) · Backend sénior en Polonia, 48.000 € · "
        "Diseño de producto en Portugal, 34.000 € en 14 pagas · Soporte al cliente en Colombia, contractor, 2.000 USD/mes · "
        "Alta prevista: 1 de febrero · Decisión antes del 15 de enero."
    )

    d.add_heading("4 · Tabla para comparar presupuestos", level=2)
    cols = ["Concepto", "Proveedor A", "Proveedor B", "Proveedor C"]
    rows = [
        "Cuota por persona y mes (EOR)", "Cuota contractor por mes", "Depósito inicial", "Provisión fin de contrato (€/mes)",
        "Costes del país no incluidos", "Margen sobre el tipo de cambio", "Días hasta la primera nómina", "Coste de salida",
        "Cuota anual por persona → Equipo, columna M", "Notas",
    ]
    ct = d.add_table(rows=1, cols=4)
    ct.style = "Light Grid Accent 1"
    for i, c in enumerate(cols):
        ct.rows[0].cells[i].text = c
    for r in rows:
        cells = ct.add_row().cells
        cells[0].text = r

    d.add_heading("5 · Cómo pasarlo al modelo", level=2)
    for s in [
        "Cuota anual por persona = cuota mensual × 12 (+ provisión de fin de contrato si se cobra aparte y no se devuelve).",
        "Escríbela en calculadora-coste-equipo-remoto.xlsx → Equipo → columna M, en la fila de cada rol.",
        "El depósito no es un coste si se devuelve, pero sí afecta a la caja: anótalo en la columna Q y en el flujo de caja.",
        "El margen del cambio, súmalo a Supuestos!B6 si el proveedor factura en otra moneda.",
    ]:
        d.add_paragraph(s, style="List Bullet")

    w = d.add_paragraph(AVISO)
    for r in w.runs:
        r.font.size = Pt(8.5)
        r.font.italic = True
        r.font.color.rgb = RGBColor(0x8A, 0x53, 0x00)

    path = OUT / "solicitud-presupuesto-eor.docx"
    d.save(path)
    return path


PROMPT_MD = """# Prompt · Auditoría del presupuesto de un equipo remoto

> 45 MIN CHALLENGE PRO · ActiveXRemote. Úsalo en Claude o ChatGPT. No pegues datos personales de candidatos
> (nombres, DNI, direcciones): basta con el rol, el país y las cifras.

## Cómo usarlo

1. En Google Sheets, pestaña **Equipo**, selecciona **A4:Q13** y copia (⌘C / Ctrl+C).
2. Abre una conversación nueva, pega el prompt de abajo y, al final, el contenido copiado.
3. Revisa la tabla que te devuelve. Corrige la hoja y vuelve a mirar **Equipo!N12** (% del presupuesto).
4. Lo que la IA marque como dudoso, compruébalo en la calculadora de costes de empleo o con una asesoría: no lo des por bueno.

## Prompt

```
Actúa como controller financiero de una startup que contrata en remoto en varios países.
Te pego mi presupuesto de equipo (exportado de una hoja de cálculo, separado por tabuladores).
1. Señala, fila por fila, los costes que faltan o parecen bajos: cargas del empleador, pagas extra, costes obligatorios del país (seguros, revisiones médicas, compensación del teletrabajo), equipo y su envío, licencias, selección, divisa, cuota del proveedor y provisión para el fin de contrato.
2. Marca con «RIESGO DE CLASIFICACIÓN» los contractors cuya descripción se parezca a un empleo (horario fijo, exclusividad, dirección diaria, herramientas y marca de la empresa).
3. Dame tres preguntas concretas para el proveedor de EOR y tres para una asesoría laboral del país.
No inventes tipos de cotización ni importes: si no sabes una cifra, dilo y dime en qué fuente oficial mirarla.
Responde en una tabla: Fila · Problema · Por qué importa · Qué hacer.

PRESUPUESTO:
[pega aquí la hoja Equipo]
```

## Seguimiento útil

```
Ahora reescribe la tabla de países de mi pestaña Supuestos con una columna nueva «Qué comprobar», una línea por país, con la fuente oficial donde mirarlo (organismo de Seguridad Social o equivalente).
```

```
Con mi presupuesto actual, propón tres formas de bajar el total por debajo del 95 % del presupuesto sin bajar salarios: país, fecha de incorporación, modalidad u operativos. Para cada una, di el riesgo que tiene.
```

## Ejemplo de respuesta esperada (caso inventado)

| Fila | Problema | Por qué importa | Qué hacer |
|---|---|---|---|
| 5 · Backend Polonia | Cuota del proveedor a 0 | El total está infravalorado | Pide presupuesto por escrito y rellena la columna M |
| 6 · Diseño Portugal | Revisar si el bruto anual incluye las 14 pagas | Si no, el coste sale un 14 % bajo | Confirma que 34.000 € es la suma de las 14 pagas |
| 7 · Soporte Colombia | RIESGO DE CLASIFICACIÓN: horario fijo, exclusividad, fijo mensual | Puede tratarse como relación laboral | Consulta con una asesoría laboral en Colombia; compara con un presupuesto de EOR |

---
Caso de ejemplo inventado. Cifras ilustrativas. No es asesoramiento legal, laboral ni fiscal.
"""


def build_md() -> Path:
    path = OUT / "prompt-auditoria-presupuesto.md"
    path.write_text(PROMPT_MD, encoding="utf-8")
    return path


if __name__ == "__main__":
    for p in (build_xlsx(), build_csv(), build_pdf(), build_docx(), build_md()):
        print("✓", p.relative_to(ROOT), p.stat().st_size, "bytes")
