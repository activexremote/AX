#!/usr/bin/env python3
"""
Genera los descargables del challenge «Tu sueldo objetivo y lo que te queda
neto: empleado, EOR o contractor» (Remote Professional, challenge 22) en
private/challenges/sueldo-neto-remoto/.

    python3 scripts/challenges/sueldo-neto-remoto/build.py

Caso de EJEMPLO, inventado: Noa Ribas, Senior Product Designer en Valencia,
recibe dos propuestas de «Brightloop» (empresa INVENTADA de EE. UU.):
52.000 € brutos al año como empleada vía EOR (Deel) o 72.000 $ al año como
contractor.

Datos públicos reales (comprobados el 4 dic. 2026, cambian):
  - Levels.fyi · Product Designer · España: p25 35.680 € · p50 49.517 € ·
    p75 67.651 € · p90 83.654 € (47 salarios).
  - Seguridad Social 2026 (Orden PJC/297/2026): trabajador 4,70 % CC +
    1,55 % desempleo + 0,10 % FP + 0,15 % MEI; base máxima 5.101,20 €/mes.
  - RETA 2026: cuotas de 2025 prorrogadas, tipo 31,5 %, 15 tramos;
    tarifa plana 80 €/mes; 7 % de gastos genéricos para calcular el tramo.
  - IRPF: escala estatal (art. 63 LIRPF) + autonómica (la hoja usa la
    estatal duplicada como referencia: cámbiala por la de tu comunidad);
    mínimo personal 5.550 €; otros gastos del trabajo 2.000 €;
    gastos de difícil justificación 2026 en estimación directa simplificada:
    10 % con límite de 3.000 € (AEAT, Novedades normativa 2026).
  - Deel: EOR desde 599 $/mes; calculadora de coste de Deel para 52.000 €
    en España (4 dic. 2026): coste total 6.745,40 €/mes.
  - BCE: EUR/USD 1,0827 (3 dic. 2026) y 1,1652 (9 sep. 2026).
Todo es informativo: no es asesoramiento fiscal. Consulta a un profesional.

Archivos:
  1. sueldo-neto-remoto.xlsx             Rango, nómina, coste EOR, autónomo, comparativa, divisa y otro país.
  2. tablas-fiscales-2026-fuentes.md     Cada cifra con su fuente y fecha.
  3. guion-cifra-salarial.docx           Cómo decir tu número (ES/EN), preguntas sobre EOR y contractor.
  4. checklist-contractor-espana.md      Alta, facturas sin IVA a clientes extranjeros, 130, 303, 349, ROI.
  5. registro-datos-salariales.csv       Plantilla para apuntar cada dato de sueldo con fuente y fecha.
  6. comparativa-neto.png                Gráfico de los tres escenarios del ejemplo.
"""

from __future__ import annotations

import csv
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "sueldo-neto-remoto"
OUT.mkdir(parents=True, exist_ok=True)
VERIFIED = "4 dic. 2026"

# ── Datos (ver cabecera) ──
LEVELS_PD = dict(p25=35680, p50=49517, p75=67651, p90=83654, n=47)
LEVELS_US = dict(p25=113000, p50=170000, p75=237000, p90=338000, n=1460)
SS_EMP = [("Contingencias comunes", 0.047), ("Desempleo (indefinido)", 0.0155), ("Formación profesional", 0.001), ("MEI 2026", 0.0015)]
BASE_MAX = 5101.20
OTROS_GASTOS = 2000
MIN_PERSONAL = 5550
SCALE = [(0, 0.095), (12450, 0.12), (20200, 0.15), (35200, 0.185), (60000, 0.225), (300000, 0.245)]
RETA = 0.315
GEN_GASTOS = 0.07
DJ_PCT, DJ_MAX = 0.10, 3000
TARIFA_PLANA = 80
TRAMOS = [
    (0, 670, 653.59), (670, 900, 718.95), (900, 1166.70, 849.67), (1166.70, 1300, 950.98), (1300, 1500, 960.78),
    (1500, 1700, 960.78), (1700, 1850, 1143.79), (1850, 2030, 1209.15), (2030, 2330, 1274.51), (2330, 2760, 1356.21),
    (2760, 3190, 1437.91), (3190, 3620, 1519.61), (3620, 4050, 1601.31), (4050, 6000, 1732.03), (6000, None, 1928.10),
]
DEEL = dict(salary=4333.33, employer=1460.17, fee=554.68, severance=397.22, total=6745.40, net=2873.16, take_home=35125.66)
EURUSD, EURUSD_SEP = 1.0827, 1.1652
GROSS = 52000
USD_CONTRACT = 72000
GASTOS = 3000
BUFFER = 0.05


# ── El cálculo, en Python (para comprobar la hoja y para el vídeo) ──
def tax(b):
    t = 0.0
    for i, (d, r) in enumerate(SCALE):
        top = SCALE[i + 1][0] if i + 1 < len(SCALE) else 1e12
        if b > d:
            t += (min(b, top) - d) * r * 2  # estatal + autonómica de referencia
    return t


def irpf(base):
    return max(0.0, tax(base) - tax(min(MIN_PERSONAL, base)))


def employee(g):
    ss = min(g, BASE_MAX * 12) * sum(r for _, r in SS_EMP)
    rn = g - ss - OTROS_GASTOS
    red = 7302 if rn <= 14852 else (7302 - 1.75 * (rn - 14852) if rn <= 17673.52 else (2364.34 - 1.5 * (rn - 17673.52) if rn <= 19747.5 else 0))
    base = max(0.0, rn - red)
    t = irpf(base)
    return dict(ss=ss, base=base, irpf=t, net=g - ss - t)


def autonomo(eur, gastos=GASTOS, plana=False):
    rc = (eur - gastos) * (1 - GEN_GASTOS) / 12
    base = [b for d, _, b in TRAMOS if rc >= d][-1]
    cuota = (TARIFA_PLANA if plana else base * RETA) * 12
    rp = eur - gastos - cuota
    dj = min(DJ_MAX, DJ_PCT * rp)
    bi = rp - dj
    t = irpf(bi)
    return dict(rc=rc, base=base, cuota=cuota, rp=rp, dj=dj, bi=bi, irpf=t, net=eur - gastos - cuota - t)


EMP = employee(GROSS)
EUR_CONTRACT = USD_CONTRACT / EURUSD
AUT = autonomo(EUR_CONTRACT)


def breakeven():
    lo, hi = 20000.0, 150000.0
    for _ in range(60):
        m = (lo + hi) / 2
        if autonomo(m)["net"] < EMP["net"]:
            lo = m
        else:
            hi = m
    return m


def breakeven_sheet():
    """Lo mismo que la hoja: interpola entre las filas de 5.000 € de la Comparativa."""
    rows = [(b, autonomo(b)["net"]) for b in range(40000, 110001, 5000)]
    for (b0, n0), (b1, n1) in zip(rows, rows[1:]):
        if n1 >= EMP["net"]:
            return b0 + (EMP["net"] - n0) * (b1 - b0) / (n1 - n0)
    return rows[-1][0]


BE_EXACT = breakeven()
BE = breakeven_sheet()
ASK_EUR = round((BE + DEEL["total"] * 12) / 2, -3)
EOR_YEAR = DEEL["total"] * 12

# ── Estilos ──
BLUE = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
SOFT = PatternFill("solid", fgColor="EEF4FA")
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
NOTE = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
EUR = '#,##0 "€"'
EUR2 = '#,##0.00 "€"'
USD = '#,##0 "$"'
PCT = "0.00%"
PCT0 = "0%"
AVISO = "Informativo, no es asesoramiento fiscal ni legal. Las cifras cambian cada año y dependen de tu comunidad autónoma y tu situación familiar: consulta a un profesional antes de decidir."


def put(ws, ref, v, fmt=None, fill=None, bold=False, note=None):
    c = ws[ref]
    c.value = v
    c.border = BOX
    if fmt:
        c.number_format = fmt
    if fill:
        c.fill = fill
    if bold:
        c.font = BOLD
    return c


def label(ws, row, text, col="B", note=None, ncol="E"):
    ws[f"{col}{row}"] = text
    if note:
        ws[f"{ncol}{row}"] = note
        ws[f"{ncol}{row}"].font = NOTE


def header(ws, row, labels, col0=2):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def widths(ws, spec):
    for col, w in spec.items():
        ws.column_dimensions[col].width = w


TAX_F = "SUMPRODUCT(({b}>Supuestos!$B$22:$B$27)*({b}-Supuestos!$B$22:$B$27)*Supuestos!$F$22:$F$27)"


def irpf_f(b):
    """Cuota íntegra: impuesto de la base menos el del mínimo personal."""
    m = f"MIN(Supuestos!$C$15,{b})"
    return f"MAX(0,{TAX_F.format(b=b)}-{TAX_F.format(b=m)})"


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    widths(ws, {"A": 4, "B": 28, "C": 100})
    ws["B2"] = "Tu sueldo objetivo y lo que te queda neto · empleado, EOR o contractor"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Caso de EJEMPLO inventado: Noa Ribas y la empresa «Brightloop». Datos públicos comprobados el " + VERIFIED + "."
    ws["B3"].font = NOTE
    steps = [
        ("1 · Rango", "Pon los percentiles de tu rol (Levels.fyi, Glassdoor, Indeed). La hoja calcula tu ancla, tu objetivo y tu mínimo."),
        ("2 · Empleado (EOR)", "Escribe el bruto anual. Calcula Seguridad Social, IRPF y neto con las tablas de Supuestos."),
        ("3 · Coste EOR", "Copia el desglose de la calculadora de Deel (deel.com/es/employee-cost-calculator/): verás lo que paga la empresa por ti."),
        ("4 · Autónomo", "Escribe lo que facturas (en dólares o euros) y tus gastos. Calcula tramo, cuota, IRPF y neto."),
        ("5 · Comparativa", "Los tres números lado a lado, la facturación mínima para igualar el neto de empleado y el techo (lo que le cuesta el EOR a la empresa)."),
        ("6 · Divisa", "Cuánto cambia tu sueldo en dólares con el tipo de cambio y qué cifra decir con colchón."),
        ("7 · Otro país", "Una columna adaptable: pon las tablas públicas de otro país o el resultado de la calculadora de Deel para ese país."),
        ("", ""),
        ("Amarillo", "Entrada: la cambias tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", ""),
        ("Aviso", AVISO),
        ("Simplificaciones", "Escala autonómica = estatal (cámbiala en Supuestos por la de tu comunidad). Sin deducciones autonómicas, sin hijos ni ascendientes, sin cuota de solidaridad (solo afecta por encima de la base máxima). Las calculadoras serias difieren entre sí en 1.000–2.000 € por estas diferencias: la de Deel da 35.125,66 € netos para 52.000 €."),
    ]
    for i, (k, v) in enumerate(steps):
        r = 5 + i
        ws.cell(row=r, column=2, value=k).font = BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        ws.row_dimensions[r].height = 34 if len(v) > 95 else 18
        if k == "Amarillo":
            ws.cell(row=r, column=2).fill = INPUT
        if k == "Gris":
            ws.cell(row=r, column=2).fill = CALC

    # ── Supuestos ──
    sp = wb.create_sheet("Supuestos")
    widths(sp, {"A": 4, "B": 40, "C": 14, "D": 14, "E": 14, "F": 14, "G": 60})
    sp["B2"] = "Supuestos 2026 · España (amarillo = entrada, con fuente)"
    sp["B2"].font = TITLE
    sp["B3"] = AVISO
    sp["B3"].font = NOTE
    sp["B5"] = "Seguridad Social del trabajador (régimen general)"
    sp["B5"].font = Font(bold=True, color=BLUE)
    for i, (k, r) in enumerate(SS_EMP):
        sp.cell(row=6 + i, column=2, value=k)
        put(sp, f"C{6 + i}", r, PCT, INPUT)
    sp["G6"] = "Orden PJC/297/2026 (BOE). MEI 2026: 0,90 % total, 0,15 % trabajador."
    sp["G6"].font = NOTE
    sp["B10"] = "Total trabajador"
    put(sp, "C10", "=SUM(C6:C9)", PCT, CALC, True)
    sp["B11"] = "Base máxima de cotización (€/mes)"
    put(sp, "C11", BASE_MAX, EUR2, INPUT)
    sp["G11"] = "5.101,20 €/mes en 2026. Por encima, la cotización deja de subir (salvo cuota de solidaridad)."
    sp["G11"].font = NOTE
    sp["B13"] = "IRPF"
    sp["B13"].font = Font(bold=True, color=BLUE)
    sp["B14"] = "Otros gastos del trabajo (€)"
    put(sp, "C14", OTROS_GASTOS, EUR, INPUT)
    sp["G14"] = "Art. 19.2.f LIRPF: 2.000 € con carácter general."
    sp["G14"].font = NOTE
    sp["B15"] = "Mínimo personal (€)"
    put(sp, "C15", MIN_PERSONAL, EUR, INPUT)
    sp["G15"] = "Art. 57 LIRPF. Súmale los mínimos por descendientes, ascendientes o discapacidad si te corresponden."
    sp["G15"].font = NOTE
    sp["B17"] = "Escala de gravamen (base liquidable general)"
    sp["B17"].font = Font(bold=True, color=BLUE)
    sp["B18"] = "Estatal: art. 63 LIRPF. Autonómica: la de tu comunidad (la hoja trae la estatal duplicada como referencia)."
    sp["B18"].font = NOTE
    header(sp, 21, ["Desde (€)", "Tipo estatal", "Tipo autonómico", "Tipo total", "Diferencial"], col0=2)
    for i, (d, r) in enumerate(SCALE):
        row = 22 + i
        put(sp, f"B{row}", d, EUR, INPUT)
        put(sp, f"C{row}", r, PCT, INPUT)
        put(sp, f"D{row}", r, PCT, INPUT)
        put(sp, f"E{row}", f"=C{row}+D{row}", PCT, CALC)
        put(sp, f"F{row}", f"=E{row}" if i == 0 else f"=E{row}-E{row - 1}", PCT, CALC)
    sp["B29"] = "Autónomo (RETA) y estimación directa simplificada"
    sp["B29"].font = Font(bold=True, color=BLUE)
    rows = [
        (30, "Tipo de cotización RETA 2026", RETA, PCT, "31,5 % sobre la base elegida dentro de tu tramo (incluye MEI 0,9 %)."),
        (31, "Gastos genéricos para calcular el tramo", GEN_GASTOS, PCT0, "7 % para autónomos persona física (3 % societarios)."),
        (32, "Gastos de difícil justificación (IRPF)", DJ_PCT, PCT0, "AEAT, Novedades normativa 2026: 10 % (antes 5 %)."),
        (33, "Límite de difícil justificación (€)", DJ_MAX, EUR, "3.000 € en 2026 (antes 2.000 €)."),
        (34, "Tarifa plana (€/mes, 12 primeros meses)", TARIFA_PLANA, EUR, "Si te das de alta por primera vez (o tras 2 años sin alta)."),
    ]
    for r, k, v, f, n in rows:
        sp.cell(row=r, column=2, value=k)
        put(sp, f"C{r}", v, f, INPUT)
        sp[f"G{r}"] = n
        sp[f"G{r}"].font = NOTE
    sp["B36"] = "Tramos de rendimientos netos 2026 (cuotas de 2025 prorrogadas)"
    sp["B36"].font = Font(bold=True, color=BLUE)
    header(sp, 37, ["Tramo", "Desde (€/mes)", "Hasta (€/mes)", "Base mínima (€/mes)", "Cuota mínima (€/mes)"], col0=2)
    for i, (d, h, b) in enumerate(TRAMOS):
        row = 38 + i
        put(sp, f"B{row}", i + 1)
        put(sp, f"C{row}", d, EUR2, INPUT)
        put(sp, f"D{row}", h if h else "y más", EUR2 if h else None, INPUT)
        put(sp, f"E{row}", b, EUR2, INPUT)
        put(sp, f"F{row}", f"=E{row}*$C$30", EUR2, CALC)
    sp["G38"] = "Fuente: Seguridad Social (simulador RETA) e InfoAutónomos, tabla 2026."
    sp["G38"].font = NOTE
    sp["B54"] = "Tipo de cambio"
    sp["B54"].font = Font(bold=True, color=BLUE)
    sp["B55"] = "1 EUR = … USD (hoy)"
    put(sp, "C55", EURUSD, "0.0000", INPUT)
    sp["G55"] = "BCE, tipo de referencia del 3 dic. 2026. Actualízalo."
    sp["G55"].font = NOTE
    sp["B56"] = "1 EUR = … USD (hace 3 meses)"
    put(sp, "C56", EURUSD_SEP, "0.0000", INPUT)
    sp["G56"] = "BCE, 9 sep. 2026."
    sp["G56"].font = NOTE
    sp["B57"] = "Colchón de divisa para tu cifra"
    put(sp, "C57", BUFFER, PCT0, INPUT)
    sp["G57"] = "Decisión tuya: cuánto movimiento del dólar quieres absorber."
    sp["G57"].font = NOTE

    # ── Rango ──
    rg = wb.create_sheet("Rango")
    widths(rg, {"A": 4, "B": 40, "C": 16, "D": 16, "E": 60})
    rg["B2"] = "Tu rango de mercado → tu ancla, tu objetivo y tu mínimo"
    rg["B2"].font = TITLE
    header(rg, 4, ["Percentil", "España (€)", "EE. UU. ($)", "Fuente"], col0=2)
    for i, k in enumerate(["p25", "p50", "p75", "p90"]):
        r = 5 + i
        rg.cell(row=r, column=2, value=k).border = BOX
        put(rg, f"C{r}", LEVELS_PD[k], EUR, INPUT)
        put(rg, f"D{r}", LEVELS_US[k], USD, INPUT)
        rg[f"E{r}"] = "Levels.fyi · Product Designer · " + VERIFIED
        rg[f"E{r}"].font = NOTE
    rg["B9"] = "Salarios detrás del dato"
    put(rg, "C9", LEVELS_PD["n"], None, INPUT)
    put(rg, "D9", LEVELS_US["n"], None, INPUT)
    rg["E9"] = "Con menos de 30, contrasta con Glassdoor e Indeed antes de fiarte."
    rg["E9"].font = NOTE
    rg["B11"] = "Tu cifra"
    rg["B11"].font = Font(bold=True, color=BLUE)
    label(rg, 12, "Ancla: lo primero que dices (p75 redondeado al alza)")
    put(rg, "C12", "=ROUNDUP(C7,-3)", EUR, CALC, True)
    label(rg, 13, "Objetivo: donde quieres cerrar (entre p50 y p75)")
    put(rg, "C13", "=ROUND((C6+C7)/2,-3)", EUR, CALC, True)
    label(rg, 14, "Mínimo: por debajo, no (p50 redondeado)")
    put(rg, "C14", "=ROUND(C6,-3)", EUR, CALC, True)
    label(rg, 15, "Ajuste por seniority o especialidad (+/− %)")
    put(rg, "C15", 0, PCT0, INPUT)
    label(rg, 16, "Rango que dices: ancla ajustada")
    put(rg, "C16", '=TEXT(C13*(1+C15),"#.##0")&" – "&TEXT(C12*(1+C15),"#.##0")&" € brutos anuales"', None, CALC, True)
    rg["E13"] = "El ancla cerca de p75 deja margen: casi nadie te sube por encima de lo que pides."
    rg["E13"].font = NOTE
    rg["E14"] = "Decídelo antes de la llamada, no durante."
    rg["E14"].font = NOTE

    # ── Empleado ──
    em = wb.create_sheet("Empleado")
    widths(em, {"A": 4, "B": 46, "C": 16, "D": 4, "E": 60})
    em["B2"] = "Empleado/a en España (con entidad propia o vía EOR)"
    em["B2"].font = TITLE
    em["B3"] = "Mismo cálculo para entidad propia o EOR: para Hacienda y la Seguridad Social eres un empleado español."
    em["B3"].font = NOTE
    rows = [
        (5, "Bruto anual (€)", GROSS, EUR, INPUT, "Ejemplo: propuesta de Brightloop (inventada)."),
        (6, "Pagas al año", 14, None, INPUT, "12 o 14. No cambia el anual: solo cómo se reparte."),
        (7, "Base de cotización anual (con tope)", "=MIN(C5,Supuestos!C11*12)", EUR, CALC, ""),
        (8, "Seguridad Social del trabajador", "=C7*Supuestos!C10", EUR2, CALC, "6,50 % hasta la base máxima."),
        (9, "Otros gastos deducibles", "=Supuestos!C14", EUR, CALC, ""),
        (10, "Rendimiento neto del trabajo", "=C5-C8-C9", EUR2, CALC, ""),
        (11, "Reducción por rendimientos del trabajo (art. 20)", '=IF(C10<=14852,7302,IF(C10<=17673.52,7302-1.75*(C10-14852),IF(C10<=19747.5,2364.34-1.5*(C10-17673.52),0)))', EUR2, CALC, "Solo para rendimientos bajos."),
        (12, "Base liquidable", "=MAX(0,C10-C11)", EUR2, CALC, ""),
        (13, "Cuota de IRPF (estatal + autonómica)", "=" + irpf_f("C12"), EUR2, CALC, "Escala de Supuestos menos el mínimo personal."),
        (14, "Tipo medio de IRPF sobre el bruto", "=C13/C5", PCT, CALC, ""),
        (15, "NETO ANUAL", "=C5-C8-C13", EUR2, OKF, ""),
        (16, "Neto al mes en 12 pagas", "=C15/12", EUR2, CALC, ""),
        (17, "Neto por paga (según pagas al año)", "=C15/C6", EUR2, CALC, "En 14 pagas: dos pagas extra en junio y diciembre."),
        (19, "Contraste: neto según la calculadora de Deel", DEEL["take_home"], EUR2, INPUT, "Deel Hiring Insights · 52.000 € · España · " + VERIFIED + "."),
        (20, "Diferencia con esta hoja", "=C15-C19", EUR2, CALC, "Normal: 1.000–2.000 € por supuestos distintos (comunidad, gastos, mínimos)."),
    ]
    for r, k, v, f, fill, n in rows:
        em.cell(row=r, column=2, value=k).border = BOX
        put(em, f"C{r}", v, f, fill, r == 15)
        em[f"E{r}"] = n
        em[f"E{r}"].font = NOTE
    em["B15"].font = BOLD

    # ── EOR coste ──
    eo = wb.create_sheet("Coste EOR")
    widths(eo, {"A": 4, "B": 46, "C": 16, "D": 16, "E": 60})
    eo["B2"] = "Lo que le cuestas a la empresa vía EOR (Deel)"
    eo["B2"].font = TITLE
    eo["B3"] = "Copia aquí el desglose mensual de deel.com/es/employee-cost-calculator/ (o del EOR que te propongan)."
    eo["B3"].font = NOTE
    header(eo, 5, ["Concepto", "€/mes", "€/año", "Nota"], col0=2)
    lines = [
        (6, "Salario bruto (prorrateado en 12)", DEEL["salary"], "52.000 € / 12."),
        (7, "Cotizaciones y costes del empleador", DEEL["employer"], "Contingencias comunes, desempleo, FP, FOGASA, MEI, accidentes…"),
        (8, "Cuota de gestión de Deel", DEEL["fee"], "Deel EOR desde 599 $/mes (deel.com/pricing)."),
        (9, "Provisión de indemnización", DEEL["severance"], "Deel la presupuesta aparte (severance accrual)."),
    ]
    for r, k, v, n in lines:
        eo.cell(row=r, column=2, value=k).border = BOX
        put(eo, f"C{r}", v, EUR2, INPUT)
        put(eo, f"D{r}", f"=C{r}*12", EUR, CALC)
        eo[f"E{r}"] = n
        eo[f"E{r}"].font = NOTE
    eo.cell(row=10, column=2, value="COSTE TOTAL PARA LA EMPRESA").font = BOLD
    put(eo, "C10", "=SUM(C6:C9)", EUR2, OKF, True)
    put(eo, "D10", "=SUM(D6:D9)", EUR, OKF, True)
    eo["B12"] = "Coste del empleador sobre el salario"
    put(eo, "C12", "=C7/C6", PCT, CALC)
    eo["E12"] = "Baja en sueldos altos: la base máxima (5.101,20 €/mes) pone techo a la cotización."
    eo["E12"].font = NOTE
    eo["B13"] = "Por cada 100 € de coste, te llegan netos"
    put(eo, "C13", "=Empleado!C15/D10*100", '0.0 "€"', CALC)
    eo["B14"] = "Coste total / bruto"
    put(eo, "C14", "=D10/Empleado!C5", "0.00", CALC)

    # ── Autónomo ──
    au = wb.create_sheet("Autónomo")
    widths(au, {"A": 4, "B": 52, "C": 16, "D": 4, "E": 62})
    au["B2"] = "Autónomo/a o contractor desde España (estimación directa simplificada)"
    au["B2"].font = TITLE
    au["B3"] = "Facturas a una empresa extranjera. Sin IVA en la factura (ver checklist) y sin retención: pagas IRPF a cuenta con el modelo 130."
    au["B3"].font = NOTE
    rows = [
        (5, "Facturación anual en la moneda del contrato", USD_CONTRACT, '#,##0', INPUT, "Ejemplo: 72.000 $ de Brightloop (inventado)."),
        (6, "Moneda", "USD", None, INPUT, "USD o EUR."),
        (7, "Coste de cambio de divisa (%)", 0, PCT, INPUT, "Pon el de tu proveedor (Wise enseña su comisión antes de enviar)."),
        (8, "Facturación anual en €", '=C5*IF(C6="USD",1/Supuestos!C55,1)*(1-C7)', EUR2, CALC, "Al tipo del BCE de Supuestos."),
        (9, "Gastos de la actividad (€/año)", GASTOS, EUR, INPUT, "Equipo, software, coworking, gestoría… (ejemplo)."),
        (10, "¿Tarifa plana?", "No", None, INPUT, "Sí = 80 €/mes los 12 primeros meses."),
        (11, "Rendimiento neto mensual para el tramo", "=(C8-C9)*(1-Supuestos!C31)/12", EUR2, CALC, "(ingresos − gastos) × 93 % / 12."),
        (12, "Tramo", "=MATCH(C11,Supuestos!C38:C52,1)", None, CALC, ""),
        (13, "Base mínima del tramo (€/mes)", "=INDEX(Supuestos!E38:E52,C12)", EUR2, CALC, "Puedes elegir una base más alta dentro del tramo."),
        (14, "Cuota de autónomo (€/mes)", '=IF(C10="Sí",Supuestos!C34,C13*Supuestos!C30)', EUR2, CALC, ""),
        (15, "Cuota de autónomo (€/año)", "=C14*12", EUR2, CALC, "Deducible en el IRPF."),
        (16, "Rendimiento neto previo", "=C8-C9-C15", EUR2, CALC, ""),
        (17, "Gastos de difícil justificación", "=MIN(Supuestos!C33,Supuestos!C32*C16)", EUR2, CALC, "10 % con tope de 3.000 € (2026)."),
        (18, "Base liquidable", "=MAX(0,C16-C17)", EUR2, CALC, ""),
        (19, "Cuota de IRPF (estatal + autonómica)", "=" + irpf_f("C18"), EUR2, CALC, ""),
        (20, "NETO ANUAL (después de gastos, cuota e IRPF)", "=C8-C9-C15-C19", EUR2, OKF, ""),
        (21, "Neto al mes", "=C20/12", EUR2, CALC, ""),
        (23, "Pago fraccionado trimestral (modelo 130, aprox.)", "=MAX(0,0.2*(C8-C9-C15)/4)", EUR2, CALC, "20 % del rendimiento neto del trimestre. Apártalo cada mes."),
        (24, "Aparta cada mes para Hacienda y Seguridad Social", "=(C15+C19)/12", EUR2, CALC, "Lo que NO es tuyo aunque llegue a tu cuenta."),
    ]
    for r, k, v, f, fill, n in rows:
        au.cell(row=r, column=2, value=k).border = BOX
        put(au, f"C{r}", v, f, fill, r == 20)
        au[f"E{r}"] = n
        au[f"E{r}"].font = NOTE
    au["B20"].font = BOLD
    dv = DataValidation(type="list", formula1='"Sí,No"')
    au.add_data_validation(dv)
    dv.add("C10")
    dv2 = DataValidation(type="list", formula1='"USD,EUR"')
    au.add_data_validation(dv2)
    dv2.add("C6")

    # ── Comparativa ──
    cp = wb.create_sheet("Comparativa")
    widths(cp, {"A": 4, "B": 46, "C": 18, "D": 18, "E": 18, "F": 50})
    cp["B2"] = "Comparativa · lo que te queda de verdad"
    cp["B2"].font = TITLE
    header(cp, 4, ["", "Empleado/a vía EOR", "Contractor (autónomo/a)", "Diferencia"], col0=2)
    comp = [
        (5, "Lo que pone la propuesta", "=Empleado!C5", "='Autónomo'!C8"),
        (6, "Seguridad Social que pagas tú", "=Empleado!C8", "='Autónomo'!C15"),
        (7, "IRPF", "=Empleado!C13", "='Autónomo'!C19"),
        (8, "Gastos de la actividad", 0, "='Autónomo'!C9"),
        (9, "NETO ANUAL", "=Empleado!C15", "='Autónomo'!C20"),
        (10, "Neto al mes (12)", "=C9/12", "=D9/12"),
        (11, "Base por la que cotizas (€/mes)", "=Empleado!C7/12", "='Autónomo'!C13"),
    ]
    for r, k, a, b in comp:
        cp.cell(row=r, column=2, value=k).border = BOX
        put(cp, f"C{r}", a, EUR, CALC, r == 9)
        put(cp, f"D{r}", b, EUR, CALC, r == 9)
        put(cp, f"E{r}", f"=D{r}-C{r}", EUR, CALC, r == 9)
    for c in ("C9", "D9", "E9"):
        cp[c].fill = OKF
    cp["F11"] = "Tu baja, tu paro y tu pensión se calculan sobre esta base."
    cp["F11"].font = NOTE
    cp["B13"] = "Lo que no sale en el neto"
    cp["B13"].font = Font(bold=True, color=BLUE)
    header(cp, 14, ["", "Empleado/a vía EOR", "Contractor", ""], col0=2)
    qual = [
        ("Vacaciones pagadas", "30 días naturales", "Las que te pagues tú"),
        ("Paro", "Sí (prestación por desempleo)", "Cese de actividad, más limitado"),
        ("Indemnización por despido", "Sí, según el Estatuto", "No: lo que diga tu contrato"),
        ("Baja por enfermedad", "Desde el día 4, con complemento según convenio", "Desde el día 4, 60 % de tu base"),
        ("Papeleo", "Ninguno", "Facturas, 130 y 303 trimestrales, 349 si UE"),
    ]
    for i, (k, a, b) in enumerate(qual):
        r = 15 + i
        cp.cell(row=r, column=2, value=k).border = BOX
        put(cp, f"C{r}", a)
        put(cp, f"D{r}", b)
        cp[f"C{r}"].alignment = WRAP
        cp[f"D{r}"].alignment = WRAP
        cp.row_dimensions[r].height = 30
    cp["B21"] = "Tu ventana de negociación como contractor"
    cp["B21"].font = Font(bold=True, color=BLUE)
    cp["B22"] = "Suelo: facturación (€) con la que igualas el neto de empleado"
    m = "MATCH(TRUE,INDEX(H27:H41>=Empleado!C15,0),0)"
    put(cp, "C22", f"=IFERROR(INDEX(B27:B41,{m}-1)+(Empleado!C15-INDEX(H27:H41,{m}-1))*(INDEX(B27:B41,{m})-INDEX(B27:B41,{m}-1))/(INDEX(H27:H41,{m})-INDEX(H27:H41,{m}-1)),INDEX(B27:B41,{m}))", EUR, CALC, True)
    cp["F22"] = "Interpolado entre las dos filas de la tabla de abajo que rodean tu neto de empleado."
    cp["F22"].font = NOTE
    cp["B23"] = "Techo: lo que le cuesta tu EOR a la empresa (€/año)"
    put(cp, "C23", "='Coste EOR'!D10", EUR, CALC, True)
    cp["B24"] = "Propuesta actual (€)"
    put(cp, "C24", "='Autónomo'!C8", EUR, CALC, True)
    cp["F24"] = "Si está cerca del suelo, pide más: la empresa se ahorra hasta el techo."
    cp["F24"].font = NOTE
    header(cp, 26, ["Facturación €", "Tramo", "Cuota/año", "Rend. previo", "Dif. justificación", "IRPF", "Neto"], col0=2)
    for i in range(15):
        r = 27 + i
        put(cp, f"B{r}", 40000 + i * 5000, EUR, INPUT)
        put(cp, f"C{r}", f"=MATCH((B{r}-'Autónomo'!$C$9)*(1-Supuestos!$C$31)/12,Supuestos!$C$38:$C$52,1)", None, CALC)
        put(cp, f"D{r}", f"=INDEX(Supuestos!$E$38:$E$52,C{r})*Supuestos!$C$30*12", EUR, CALC)
        put(cp, f"E{r}", f"=B{r}-'Autónomo'!$C$9-D{r}", EUR, CALC)
        put(cp, f"F{r}", f"=MIN(Supuestos!$C$33,Supuestos!$C$32*E{r})", EUR, CALC)
        put(cp, f"G{r}", "=" + irpf_f(f"(E{r}-F{r})"), EUR, CALC)
        put(cp, f"H{r}", f"=E{r}-G{r}", EUR, CALC)
    widths(cp, {"G": 14, "H": 14})

    # ── Divisa ──
    dv_ = wb.create_sheet("Divisa")
    widths(dv_, {"A": 4, "B": 50, "C": 16, "D": 16, "E": 56})
    dv_["B2"] = "Si te pagan en dólares: el tipo de cambio también negocia"
    dv_["B2"].font = TITLE
    rows = [
        (4, "Sueldo en USD", "=IF('Autónomo'!C6=\"USD\",'Autónomo'!C5,0)", USD, CALC, ""),
        (5, "En € al tipo de hoy", "=C4/Supuestos!C55", EUR, CALC, "BCE 3 dic. 2026: 1,0827."),
        (6, "En € al tipo de hace 3 meses", "=C4/Supuestos!C56", EUR, CALC, "BCE 9 sep. 2026: 1,1652."),
        (7, "Diferencia", "=C5-C6", EUR, CALC, "Lo que movió el dólar en tres meses, sin que cambie tu contrato."),
        (8, "Variación", "=C5/C6-1", PCT, CALC, ""),
        (10, "Tu objetivo como contractor en € (mitad entre suelo y techo)", "=ROUND((Comparativa!C22+Comparativa!C23)/2,-3)", EUR, INPUT, "Cámbialo por tu cifra si quieres."),
        (11, "Cifra en USD sin colchón", "=C10*Supuestos!C55", USD, CALC, ""),
        (12, "Cifra en USD con colchón", "=ROUNDUP(C11*(1+Supuestos!C57),-3)", USD, OKF, "La que dices si cobras en dólares."),
        (13, "Alternativa: pedir el contrato en euros", "=ROUNDUP(C10,-3)", EUR, OKF, "Elimina el riesgo de cambio para ti."),
    ]
    for r, k, v, f, fill, n in rows:
        dv_.cell(row=r, column=2, value=k).border = BOX
        put(dv_, f"C{r}", v, f, fill, fill is OKF)
        dv_[f"E{r}"] = n
        dv_[f"E{r}"].font = NOTE

    # ── Otro país ──
    op = wb.create_sheet("Otro país")
    widths(op, {"A": 4, "B": 46, "C": 16, "D": 16, "E": 16, "F": 56})
    op["B2"] = "Otro país · columna adaptable"
    op["B2"].font = TITLE
    op["B3"] = "Rellena con las tablas públicas oficiales de ese país (o con el resultado de la calculadora de Deel para ese país) y cita la fuente."
    op["B3"].font = NOTE
    rows = [
        (5, "País", "[país]", None),
        (6, "Bruto anual (moneda local)", None, "#,##0"),
        (7, "Cotización del trabajador (%)", None, PCT),
        (8, "Tope anual de cotización (0 = sin tope)", 0, "#,##0"),
        (9, "Gastos o deducción fija (moneda local)", 0, "#,##0"),
        (10, "Mínimo exento (moneda local)", 0, "#,##0"),
        (11, "Fuente y fecha", "[enlace oficial · fecha]", None),
    ]
    for r, k, v, f in rows:
        op.cell(row=r, column=2, value=k).border = BOX
        put(op, f"C{r}", v, f, INPUT)
    header(op, 13, ["Tramo desde", "Tipo", "Diferencial"], col0=2)
    for i in range(6):
        r = 14 + i
        put(op, f"B{r}", None, "#,##0", INPUT)
        put(op, f"C{r}", None, PCT, INPUT)
        put(op, f"D{r}", f'=IF(C{r}="",0,C{r}-N(C{r - 1}))' if i else '=IF(C14="",0,C14)', PCT, CALC)
    calc = [
        (22, "Cotización", '=IF(C6="","",IF(C8>0,MIN(C6,C8),C6)*C7)'),
        (23, "Base imponible", '=IF(C6="","",MAX(0,C6-C22-C9))'),
        (24, "Impuesto", '=IF(C6="","",MAX(0,SUMPRODUCT((C23>B14:B19)*(C23-B14:B19)*D14:D19)-SUMPRODUCT((MIN(C10,C23)>B14:B19)*(MIN(C10,C23)-B14:B19)*D14:D19)))'),
        (25, "NETO ANUAL", '=IF(C6="","",C6-C22-C24)'),
        (26, "Neto en € (tipo de cambio)", '=IF(OR(C6="",C27=""),"",C25/C27)'),
        (27, "1 EUR = … moneda local", None),
    ]
    for r, k, f in calc:
        op.cell(row=r, column=2, value=k).border = BOX
        put(op, f"C{r}", f, "#,##0", INPUT if r == 27 else CALC, r == 25)
    op["F24"] = "Si el país tiene impuestos regionales o deducciones, usa la calculadora de Deel para contrastar."
    op["F24"].font = NOTE

    wb.save(OUT / "sueldo-neto-remoto.xlsx")


def check():
    wb = load_workbook(OUT / "sueldo-neto-remoto.xlsx")
    assert wb["Empleado"]["C13"].value.startswith("=MAX(0,SUMPRODUCT")
    assert wb["Autónomo"]["C19"].value.startswith("=MAX(0,SUMPRODUCT")
    print(f"  Empleado 52.000 €: SS {EMP['ss']:.2f} · base {EMP['base']:.2f} · IRPF {EMP['irpf']:.2f} · neto {EMP['net']:.2f}")
    print(f"  Contractor 72.000 $ = {EUR_CONTRACT:.2f} € · tramo base {AUT['base']} · cuota {AUT['cuota']:.2f} · DJ {AUT['dj']:.2f} · IRPF {AUT['irpf']:.2f} · neto {AUT['net']:.2f}")
    print(f"  Suelo hoja {BE:.0f} € (exacto {BE_EXACT:.0f}) · pedir {ASK_EUR:.0f} € = {ASK_EUR*EURUSD:.0f} $ · con colchón {-(-ASK_EUR*EURUSD*1.05//1000)*1000:.0f} $ · techo EOR {EOR_YEAR:.2f} € · 72.000 $ en sep. {USD_CONTRACT / EURUSD_SEP:.2f} €")
    for b in range(40000, 110001, 5000):
        print(f"    {b} → {autonomo(b)['net']:.0f}")


# ── 2. Fuentes ──
def es(v, dec=0):
    """Formato español: 1.234,56."""
    t = f"{v:,.{dec}f}"
    return t.replace(",", "X").replace(".", ",").replace("X", ".")


def build_md():
    tramos = "\n".join(
        f"| {i + 1} | {es(d, 2)} – {es(h, 2)} | {es(b, 2)} € | {es(b * RETA, 2)} € |" if h else f"| {i + 1} | ≥ {es(d, 2)} | {es(b, 2)} € | {es(b * RETA, 2)} € |"
        for i, (d, h, b) in enumerate(TRAMOS)
    )
    md = f"""# Tablas fiscales y datos de mercado · 2026 · con su fuente

45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Comprobado el {VERIFIED}.

> {AVISO}

## Sueldos de mercado (orden de magnitud)
| Dato | Valor | Fuente |
|---|---|---|
| Product Designer · España · p25 / p50 / p75 / p90 | 35.680 / 49.517 / 67.651 / 83.654 € (47 salarios) | https://www.levels.fyi/t/product-designer/locations/spain |
| Product Designer · EE. UU. · p25 / p50 / p75 / p90 | 113.000 / 170.000 / 237.000 / 338.000 $ (1.460 salarios) | https://www.levels.fyi/t/product-designer/locations/united-states |
| Contraste | Glassdoor (pide aportar un dato para ver más) · Indeed Salarios | https://www.glassdoor.es/Sueldos/index.htm · https://es.indeed.com/career/salaries |

Levels.fyi mide compensación total declarada (sueldo + bonus + acciones). Con pocos salarios, úsalo como pista.

## Seguridad Social 2026 · régimen general (trabajador)
| Concepto | Trabajador | Fuente |
|---|---|---|
| Contingencias comunes | 4,70 % | Orden PJC/297/2026 (BOE) |
| Desempleo (contrato indefinido) | 1,55 % | íd. |
| Formación profesional | 0,10 % | íd. |
| MEI (0,90 % total) | 0,15 % | íd. |
| **Total** | **6,50 %** | |
| Base máxima | 5.101,20 €/mes | íd. |

Por encima de la base máxima se aplica la cuota de solidaridad (1,15 % / 1,25 % / 1,46 % por tramos, la mayor parte a cargo de la empresa).

## IRPF
| Concepto | Valor | Fuente |
|---|---|---|
| Escala estatal | 9,5 % hasta 12.450 € · 12 % hasta 20.200 € · 15 % hasta 35.200 € · 18,5 % hasta 60.000 € · 22,5 % hasta 300.000 € · 24,5 % desde 300.000 € | Art. 63 de la Ley 35/2006 del IRPF |
| Escala autonómica | La de tu comunidad. La hoja usa la estatal duplicada como referencia (19 / 24 / 30 / 37 / 45 / 47 %). | Manual práctico de Renta de la AEAT |
| Mínimo personal | 5.550 € | Art. 57 LIRPF |
| Otros gastos del trabajo | 2.000 € | Art. 19.2.f LIRPF |
| Difícil justificación (estimación directa simplificada) 2026 | 10 %, con límite de 3.000 € (antes 5 % y 2.000 €) | https://sede.agenciatributaria.gob.es/Sede/irpf/novedades-impuesto/novedades-normativa-2026.html |

## Autónomos (RETA) 2026
- Cuotas de 2025 prorrogadas para 2026; tipo 31,5 % (incluye MEI 0,9 %).
- 15 tramos según rendimiento neto mensual (ingresos − gastos, menos un 7 % de gastos genéricos).
- Tarifa plana: 80 €/mes los 12 primeros meses.
- Simulador oficial: https://portal.seg-social.gob.es/wps/portal/importass/importass/tramites/simuladorRETAPublico/inicio/

| Tramo | Rend. neto €/mes | Base mínima | Cuota con la base mínima |
|---|---|---|---|
{tramos}

## EOR y calculadoras de coste
| Dato | Valor | Fuente |
|---|---|---|
| Deel EOR | desde 599 $/empleado/mes · Contractor desde 49 $/mes | https://www.deel.com/pricing/ |
| Calculadora de coste de Deel | 52.000 € en España → coste total 6.745,40 €/mes (salario 4.333,33 · empleador 1.460,17 · cuota Deel 554,68 · indemnización 397,22) | https://www.deel.com/es/employee-cost-calculator/ |
| Neto estimado por Deel | 35.125,66 € para 52.000 € | Deel Hiring Insights, {VERIFIED} |
| Remote | calculadora gratuita · EOR desde 599 $/mes con pago anual | https://remote.com/employee-cost-calculator |
| Oyster | calculadora de coste de empleo | https://www.oysterhr.com/employment-cost-calculator |

## Tipo de cambio
| Fecha | 1 EUR = … USD | Fuente |
|---|---|---|
| 9 sep. 2026 | 1,1652 | BCE, tipos de referencia |
| 3 dic. 2026 | 1,0827 | BCE, tipos de referencia |

72.000 $ eran {es(USD_CONTRACT / EURUSD_SEP)} € el 9 de septiembre y {es(EUR_CONTRACT)} € el 3 de diciembre.

## Resultado del caso de ejemplo (inventado)
| Escenario | Neto anual |
|---|---|
| Empleada vía EOR, 52.000 € brutos | {es(EMP['net'], 2)} € |
| Contractor, 72.000 $ ({es(EUR_CONTRACT)} €), 3.000 € de gastos | {es(AUT['net'], 2)} € |
| Facturación mínima para igualar el neto de empleada | ≈ {es(BE)} € |
| Techo: coste del EOR para la empresa | {es(EOR_YEAR, 2)} €/año |
"""
    (OUT / "tablas-fiscales-2026-fuentes.md").write_text(md, encoding="utf-8")


def build_checklist():
    md = f"""# Checklist · cobrar como contractor desde España de una empresa extranjera

45 MIN CHALLENGE · ActiveXRemote · Remote Professional · {VERIFIED}.

> {AVISO}

## Antes de firmar
- [ ] Contrato B2B en el que quede claro: tarifa anual o mensual, moneda, plazo de pago, quién paga las comisiones de transferencia y preaviso.
- [ ] Moneda: si es en dólares, tu cifra lleva colchón (pestaña Divisa) o pides euros.
- [ ] Pregunta si pueden contratarte vía EOR. Compara los dos netos en la hoja, no los dos brutos.
- [ ] Tu facturación está por encima del suelo (la que iguala tu neto de empleado) y por debajo del techo (lo que le costaría el EOR).

## Alta
- [ ] Alta censal en Hacienda (modelo 036 o 037) con tu epígrafe de actividad. Pregunta a tu gestoría cuál te corresponde.
- [ ] Si tu cliente está en la UE: alta en el ROI (Registro de Operadores Intracomunitarios) en el mismo 036.
- [ ] Alta en el RETA antes de empezar. Si es tu primera alta (o hace más de 2 años de la última): tarifa plana de 80 €/mes los 12 primeros meses.
- [ ] Elige tu tramo con tu previsión de rendimiento neto: se regulariza al año siguiente.

## Facturas
- [ ] Cliente fuera de la UE (p. ej. EE. UU.): servicio no sujeto a IVA español. Indícalo en la factura con la referencia legal que te indique tu gestoría (art. 69 de la Ley del IVA).
- [ ] Cliente empresa en la UE con número de IVA válido (compruébalo en VIES): sin IVA, «inversión del sujeto pasivo». Declara la operación en el modelo 349.
- [ ] Sin retención de IRPF (el cliente extranjero no retiene).
- [ ] Factura en inglés y en español si quieres, con tus datos fiscales, los del cliente, número correlativo y fecha.

## Cada trimestre
- [ ] Modelo 130: pago fraccionado del 20 % de tu rendimiento neto acumulado.
- [ ] Modelo 303 (IVA), aunque tus facturas vayan sin IVA.
- [ ] Modelo 349 si facturas a empresas de la UE.
- [ ] Aparta cada mes lo de la pestaña Autónomo, fila «Aparta cada mes»: no es tuyo aunque llegue a tu cuenta.

## Cada año
- [ ] Renta (modelo 100): aplica los gastos de difícil justificación (10 %, máx. 3.000 € en 2026, estimación directa simplificada).
- [ ] Revisa tu tramo del RETA con tu rendimiento real.
- [ ] Revisa tu tarifa: inflación, tipo de cambio y tu rango de mercado.
"""
    (OUT / "checklist-contractor-espana.md").write_text(md, encoding="utf-8")


def build_csv():
    with open(OUT / "registro-datos-salariales.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Fuente", "URL", "Rol", "País", "Seniority", "Tipo (percentil / oferta / persona)", "Valor", "Moneda", "Bruto o total", "Nº de datos detrás", "Nota"])
        rows = [
            ("2026-12-04", "Levels.fyi", "https://www.levels.fyi/t/product-designer/locations/spain", "Product Designer", "España", "Todos", "p25", 35680, "EUR", "Compensación total", 47, ""),
            ("2026-12-04", "Levels.fyi", "https://www.levels.fyi/t/product-designer/locations/spain", "Product Designer", "España", "Todos", "p50", 49517, "EUR", "Compensación total", 47, ""),
            ("2026-12-04", "Levels.fyi", "https://www.levels.fyi/t/product-designer/locations/spain", "Product Designer", "España", "Todos", "p75", 67651, "EUR", "Compensación total", 47, ""),
            ("2026-12-04", "Levels.fyi", "https://www.levels.fyi/t/product-designer/locations/spain", "Product Designer", "España", "Todos", "p90", 83654, "EUR", "Compensación total", 47, ""),
            ("", "Glassdoor", "https://www.glassdoor.es/Sueldos/index.htm", "", "", "", "", "", "", "", "", "Rellena tú"),
            ("", "Indeed Salarios", "https://es.indeed.com/career/salaries", "", "", "", "", "", "", "", "", "Rellena tú"),
            ("", "Oferta con rango publicado", "", "", "", "", "oferta", "", "", "", 1, "Rellena tú"),
        ]
        w.writerows(rows)


def build_docx():
    doc = Document()
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(11)

    def h(t):
        p = doc.add_heading(t, level=1)
        for r in p.runs:
            r.font.color.rgb = RGBColor(0x1F, 0x4E, 0x79)

    def say(t, it=False):
        p = doc.add_paragraph(t)
        for r in p.runs:
            r.italic = it

    def bl(items):
        for i in items:
            doc.add_paragraph(i, style="List Bullet")

    doc.add_heading("Guion · Cómo decir tu cifra (y elegir entre EOR y contractor)", 0)
    say(f"45 MIN CHALLENGE · ActiveXRemote · Remote Professional · {VERIFIED}. Caso de ejemplo inventado: Noa Ribas y Brightloop. {AVISO}", True)
    h("1. Las reglas de tu número")
    bl([
        "Di siempre brutos ANUALES y la moneda: «59.000 – 68.000 € brutos al año». Nunca mensuales: en España hay 12 o 14 pagas y en EE. UU. se habla en anual.",
        "Un rango, no una cifra: el extremo bajo es tu objetivo, no tu mínimo. Tu mínimo no se dice.",
        "Ancla cerca del p75 de tu rol en tu país. Si la empresa paga con banda de EE. UU., ancla con la de EE. UU. ajustada a lo que te digan.",
        "Si cobras en dólares, añade el colchón de divisa o pide euros.",
        "Si te ofrecen contractor, compara netos: pide al menos tu «suelo» (la facturación que iguala tu neto de empleado) y recuerda el «techo» (lo que les costaría tu EOR).",
    ])
    h("2. «What are your salary expectations?» (inglés)")
    say("Opción A · primero quieres su rango:", True)
    say("Happy to share. To make sure we're aligned, could you tell me the budgeted range for this role for someone based in Spain?")
    say("Opción B · das tu rango:", True)
    say("Based on the scope we've discussed and market data for senior product designers in Europe, I'm targeting 59,000 to 68,000 euros gross per year, depending on the full package.")
    say("Si es contractor:", True)
    say("As a contractor I cover my own social security, taxes and time off, so my annual rate for this scope is 79,000 dollars. If you'd rather hire me through an Employer of Record, my range is 59,000 to 68,000 euros gross per year.")
    h("3. La misma respuesta en español")
    say("Con el alcance que hemos hablado y los datos de mercado para Senior Product Designer en España, mi rango es de 59.000 a 68.000 € brutos anuales, según el paquete completo.")
    h("4. Preguntas que tienes que hacer")
    bl([
        "¿Me contratáis con entidad propia en España, vía EOR (¿cuál?) o como contractor?",
        "¿La cifra es bruta anual? ¿En 12 o 14 pagas? ¿Incluye bonus o acciones?",
        "¿En qué moneda se paga? ¿Quién asume las comisiones de cambio?",
        "¿Revisión salarial anual? ¿Ajuste por inflación o tipo de cambio?",
        "Si es contractor: ¿plazo de pago de las facturas? ¿preaviso para terminar el contrato?",
        "¿Material (portátil) y presupuesto de coworking o formación?",
    ])
    h("5. Errores que te cuestan dinero")
    bl([
        "Decir un neto mensual: la empresa entiende bruto y te paga un 30 % menos de lo que creías.",
        "Aceptar la misma cifra como contractor que como empleado: pierdes la cuota, el paro y la indemnización.",
        "Olvidar el tipo de cambio: 72.000 $ eran 61.792 € en septiembre y 66.500 € en diciembre de 2026.",
        "Dar tu mínimo como extremo bajo del rango.",
        "Comparar tu oferta con la mediana de EE. UU. sin preguntar si ajustan el sueldo por país.",
    ])
    doc.save(OUT / "guion-cifra-salarial.docx")


def build_png():
    W_, H_ = 1600, 900
    im = Image.new("RGB", (W_, H_), "#ffffff")
    d = ImageDraw.Draw(im)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 42)
        mid = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 24)
        bold = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 26)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 20)
    except OSError:
        big = mid = bold = sm = ImageFont.load_default()
    fmt = lambda v: f"{v:,.0f} €".replace(",", ".")  # noqa: E731
    d.text((80, 50), "Lo que le cuesta a la empresa y lo que te queda (EJEMPLO inventado)", font=big, fill="#1f4e79")
    d.text((80, 108), "Noa Ribas · Valencia · tablas 2026 · informativo, consulta a un profesional", font=mid, fill="#6c6880")
    scen = [
        ("Empleada vía EOR · 52.000 € brutos", EOR_YEAR, [("Neto", EMP["net"], "#0f9d8a"), ("IRPF", EMP["irpf"], "#e08a00"), ("SS trabajadora", EMP["ss"], "#f2b45a"), ("Empresa + Deel", EOR_YEAR - GROSS, "#c9c4dc")]),
        ("Contractor · 72.000 $ (66.500 €)", EUR_CONTRACT, [("Neto", AUT["net"], "#0f9d8a"), ("IRPF", AUT["irpf"], "#e08a00"), ("Cuota autónomo", AUT["cuota"], "#f2b45a"), ("Gastos", GASTOS, "#c9c4dc")]),
    ]
    x0, x1 = 80, 1520
    sx = (x1 - x0) / 85000
    for i, (name, total, parts) in enumerate(scen):
        y = 200 + i * 260
        d.text((x0, y), name, font=bold, fill="#161326")
        x = x0
        for lab, v, col in parts:
            w = v * sx
            d.rectangle([x, y + 50, x + w, y + 130], fill=col)
            if w > 120:
                d.text((x + 12, y + 62), lab, font=sm, fill="#161326")
                d.text((x + 12, y + 92), fmt(v), font=bold, fill="#161326")
            x += w
        d.text((x + 14, y + 76), "total " + fmt(total), font=sm, fill="#6c6880")
    d.text((80, 760), f"Suelo como contractor ≈ {fmt(BE)} · techo (coste EOR) {fmt(EOR_YEAR)}", font=bold, fill="#1f4e79")
    d.text((80, 820), "Fuentes: Levels.fyi, Orden PJC/297/2026, AEAT, Seguridad Social, calculadora de Deel, BCE (" + VERIFIED + "). ActiveXRemote · 45 MIN CHALLENGES", font=sm, fill="#6c6880")
    im.save(OUT / "comparativa-neto.png")


if __name__ == "__main__":
    build_xlsx()
    check()
    build_md()
    build_checklist()
    build_csv()
    build_docx()
    build_png()
    print("OK →", OUT)
    for p in sorted(OUT.iterdir()):
        print("  ", p.name, p.stat().st_size, "bytes")
