#!/usr/bin/env python3
"""Genera los descargables del challenge «Meta Ads» (versión PRO).

Caso de ejemplo inventado: «Kora», preparación de entrevistas en inglés para
quien busca trabajo en empresas remotas. Las cifras son ilustrativas.

Uso:  python3 scripts/challenges/meta-ads/build.py
Escribe en private/challenges/meta-ads/:
  - kora-plan-medios-meta-ads.xlsx   (supuestos, presupuesto, nombres/UTM,
                                      seguimiento diario, anuncios, dashboard)
  - kora-landing-pixel-consentimiento.zip  (index.html + styles.css + script.js)
  - kora-brief-creativo-matriz.docx  (brief, specs, matriz de pruebas, políticas)
  - playbook-meta-ads.pdf            (SOP de lanzamiento, lectura y escalado)
  - prompts-meta-ads.md              (prompts de sistema)
"""

from __future__ import annotations

import io
import zipfile
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "meta-ads"
OUT.mkdir(parents=True, exist_ok=True)

# ── Estilo común ──────────────────────────────────────────
VIOLET = "5B4BF5"
INK = "161326"
INPUT_FILL = PatternFill("solid", fgColor="FFF4C2")  # celdas que rellenas tú
HEAD_FILL = PatternFill("solid", fgColor="2C2370")
CALC_FILL = PatternFill("solid", fgColor="EEF0FF")
TOTAL_FILL = PatternFill("solid", fgColor="E7F6F3")
THIN = Side(style="thin", color="D6D3E6")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
H1 = Font(bold=True, size=16, color=INK)
HW = Font(bold=True, color="FFFFFF")
B = Font(bold=True)
MUTED = Font(italic=True, color="6C6880", size=9)
EUR = '#,##0.00 "€"'
PCT = "0.00%"
INT = "#,##0"


def head(ws, row: int, labels: list[str], widths: list[int] | None = None) -> None:
    for i, lab in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=lab)
        c.font = HW
        c.fill = HEAD_FILL
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX
        if widths:
            ws.column_dimensions[get_column_letter(i)].width = widths[i - 1]
    ws.row_dimensions[row].height = 30


def title(ws, text: str, sub: str) -> None:
    ws["A1"] = text
    ws["A1"].font = H1
    ws["A2"] = sub
    ws["A2"].font = MUTED


# ══════════════════════════════════════════════════════════
#  1 · Hoja de cálculo: plan de medios y seguimiento
# ══════════════════════════════════════════════════════════
def build_xlsx() -> Path:
    wb = Workbook()

    # ── Instrucciones ───────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Plan de medios Meta Ads · Kora (caso de ejemplo)", "45 MIN CHALLENGE · ActiveXRemote · Cifras ilustrativas, no son datos reales.")
    lines = [
        ("Cómo se usa", ""),
        ("1", "Supuestos: cambia SOLO las celdas amarillas por las de tu negocio (precio, margen, tasas, presupuesto)."),
        ("2", "Presupuesto: te dice tu CPL máximo rentable, tu CPL objetivo y si tu presupuesto sale de la fase de aprendizaje."),
        ("3", "Nombres_UTM: genera los nombres de campaña, conjunto y anuncio y los parámetros de URL que pegas en Meta."),
        ("4", "Seguimiento: cada mañana copia de Ads Manager (columnas personalizadas) gasto, impresiones, alcance, clics en el enlace, visitas a la página de destino y clientes potenciales."),
        ("5", "Anuncios: el día 3 y el día 7 pega los datos por anuncio; la columna Diagnóstico te dice qué tocar."),
        ("6", "Dashboard: KPI y gráficos se actualizan solos."),
        ("", ""),
        ("Reglas", ""),
        ("·", "No edites la campaña a diario: los cambios importantes (presupuesto > 20 %, público, evento) reinician el aprendizaje."),
        ("·", "Decide con al menos 2× tu CPL objetivo gastado por anuncio. Antes es ruido."),
        ("·", "Meta no garantiza resultados. El presupuesto de prueba compra datos para decidir."),
        ("·", "IVA y fiscalidad de las facturas de Meta: confírmalo con tu asesoría."),
        ("", ""),
        ("Leyenda", ""),
        ("Amarillo", "Dato que rellenas tú."),
        ("Lila", "Cálculo: no lo toques."),
        ("Verde", "Totales."),
    ]
    for i, (a, b) in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=a).font = B if b == "" or a in ("Amarillo", "Lila", "Verde") else Font()
        ws.cell(row=i, column=2, value=b).alignment = Alignment(wrap_text=True)
    ws["A19"].fill = INPUT_FILL
    ws["A20"].fill = CALC_FILL
    ws["A21"].fill = TOTAL_FILL
    ws.column_dimensions["A"].width = 14
    ws.column_dimensions["B"].width = 120

    # ── Supuestos ───────────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos del negocio", "Celdas amarillas = tus datos. El resto de hojas lee de aquí.")
    head(s, 3, ["Supuesto", "Valor", "De dónde sale / nota"], [46, 22, 80])
    sup = [
        ("Precio del pack «Entrevista lista» (4 sesiones)", 149, EUR, "Tu precio de venta (IVA incluido si vendes a particulares)."),
        ("Margen bruto", 0.70, PCT, "Precio menos coste directo (profesorado, plataforma, pasarela)."),
        ("Asistencia a la clase de prueba", 0.60, PCT, "De cada 10 leads, cuántos se presentan. Mídelo en tu calendario."),
        ("Cierre tras la clase de prueba", 0.30, PCT, "De cada 10 que asisten, cuántos compran."),
        ("Colchón de seguridad sobre el CPL máximo", 0.30, PCT, "Para no trabajar al límite: 30 % es prudente al empezar."),
        ("Presupuesto diario de prueba", 15, EUR, "Lo que puedes perder aprendiendo cada día."),
        ("Días de prueba", 14, INT, "Mínimo 7; mejor 14 para tener dos semanas comparables."),
        ("Conversiones/semana para salir de aprendizaje", 50, INT, "Referencia que publica Meta para la fase de aprendizaje (≈50 eventos en 7 días)."),
        ("Umbral mínimo de CTR del enlace", 0.01, PCT, "Por debajo: la creatividad no engancha."),
        ("Umbral mínimo de conversión de la landing", 0.05, PCT, "Leads / visitas a la página de destino. Por debajo: revisa la landing."),
        ("Frecuencia máxima antes de refrescar", 2.5, "0.0", "Si la frecuencia de 7 días la supera, prepara creatividades nuevas."),
        ("Negocio (para los nombres)", "KORA", None, "En mayúsculas, sin espacios."),
        ("Mes de la campaña", "2026-12", None, "AAAA-MM: ordena bien en Ads Manager."),
        ("URL de la landing", "https://kora-ejemplo.netlify.app/", None, "Sin parámetros: se añaden en Nombres_UTM."),
    ]
    for i, (k, v, fmt, note) in enumerate(sup, start=4):
        s.cell(row=i, column=1, value=k).border = BOX
        c = s.cell(row=i, column=2, value=v)
        c.fill = INPUT_FILL
        c.border = BOX
        if fmt:
            c.number_format = fmt
        s.cell(row=i, column=3, value=note).font = MUTED
    dv_pct = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", showErrorMessage=True, error="Escribe un porcentaje entre 0 % y 100 %.")
    s.add_data_validation(dv_pct)
    for r in (5, 6, 7, 8, 12, 13):
        dv_pct.add(f"B{r}")
    dv_pos = DataValidation(type="decimal", operator="greaterThan", formula1="0", showErrorMessage=True, error="Tiene que ser mayor que 0.")
    s.add_data_validation(dv_pos)
    for r in (4, 9, 10, 11, 14):
        dv_pos.add(f"B{r}")
    # Referencias con nombre corto para las fórmulas.
    P = "Supuestos!$B$4"
    MARG = "Supuestos!$B$5"
    ASIS = "Supuestos!$B$6"
    CIER = "Supuestos!$B$7"
    COLCH = "Supuestos!$B$8"
    DIA = "Supuestos!$B$9"
    DIAS = "Supuestos!$B$10"
    APR = "Supuestos!$B$11"
    CTRMIN = "Supuestos!$B$12"
    CONVMIN = "Supuestos!$B$13"
    FREQ = "Supuestos!$B$14"
    NEG = "Supuestos!$B$15"
    MES = "Supuestos!$B$16"
    URL = "Supuestos!$B$17"

    # ── Presupuesto ─────────────────────────────────────────
    p = wb.create_sheet("Presupuesto")
    title(p, "Cuánto puedes pagar por un lead", "Todo calculado a partir de Supuestos.")
    head(p, 3, ["Cálculo", "Resultado", "Fórmula en palabras"], [46, 30, 80])
    calc = [
        ("Valor de un cliente (margen)", f"={P}*{MARG}", EUR, "Precio × margen bruto."),
        ("De lead a cliente", f"={ASIS}*{CIER}", PCT, "Asistencia × cierre."),
        ("CPL máximo rentable", "=B4*B5", EUR, "Lo máximo que puedes pagar por un lead sin perder dinero."),
        ("CPL objetivo", f"=B6*(1-{COLCH})", EUR, "CPL máximo menos el colchón. Es el número que vigilas."),
        ("Tope de gasto de la prueba", f"={DIA}*{DIAS}", EUR, "Presupuesto diario × días. Ponlo también como fecha de fin en Meta."),
        ("Leads esperados al CPL objetivo", "=IFERROR(B8/B7,0)", "0.0", "Tope ÷ CPL objetivo."),
        ("Clientes esperados", "=B9*B5", "0.0", "Leads × de lead a cliente."),
        ("Ingresos esperados", f"=B10*{P}", EUR, "Clientes × precio."),
        ("ROAS esperado", "=IFERROR(B11/B8,0)", '0.00"x"', "Ingresos ÷ gasto."),
        ("Presupuesto diario para salir de aprendizaje", f"={APR}*B7/7", EUR, "50 conversiones/semana × CPL objetivo ÷ 7."),
        ("¿Tu presupuesto sale de aprendizaje?", f'=IF({DIA}>=B13,"Sí","No: «Aprendizaje limitado». Normal con poco presupuesto; no lo fragmentes.")', None, "Si no llega, usa 1 campaña, 1 conjunto y 3 anuncios."),
        ("Anuncios recomendados en el conjunto", f'=IF({DIA}<30,3,IF({DIA}<80,4,6))', "0", "Con poco presupuesto, pocos anuncios: cada uno necesita datos."),
        ("Gasto mínimo por anuncio antes de juzgarlo", "=2*B7", EUR, "2× CPL objetivo. Antes, no pauses."),
    ]
    for i, (k, f, fmt, note) in enumerate(calc, start=4):
        p.cell(row=i, column=1, value=k).border = BOX
        c = p.cell(row=i, column=2, value=f)
        c.fill = CALC_FILL
        c.border = BOX
        c.font = B
        if fmt:
            c.number_format = fmt
        p.cell(row=i, column=3, value=note).font = MUTED
    p["B14"].alignment = Alignment(wrap_text=True)
    p.row_dimensions[14].height = 32

    # ── Nombres y UTM ───────────────────────────────────────
    n = wb.create_sheet("Nombres_UTM")
    title(n, "Nomenclatura y parámetros de URL", "Un nombre que entiendas dentro de tres meses. Los parámetros {{…}} los rellena Meta solo.")
    head(n, 3, ["Nivel", "Objetivo / ubicación", "Público o ángulo", "Formato", "Versión", "Nombre (copiar a Meta)"], [12, 22, 26, 12, 10, 60])
    rows = [
        ("Campaña", "LEADS", "WEB", "", "v1"),
        ("Conjunto", "ES-25-45", "ADV+", "", "v1"),
        ("Anuncio", "MIEDO-BLOQUEO", "", "IMG", "v1"),
        ("Anuncio", "SIMULACRO-REAL", "", "VID", "v1"),
        ("Anuncio", "OFERTA-DIRECTA", "", "IMG", "v1"),
    ]
    for i, (lvl, a, b, f, v) in enumerate(rows, start=4):
        n.cell(row=i, column=1, value=lvl).border = BOX
        for col, val in ((2, a), (3, b), (4, f), (5, v)):
            c = n.cell(row=i, column=col, value=val)
            c.fill = INPUT_FILL
            c.border = BOX
        formula = (
            f'={NEG}&"_"&B{i}&IF(C{i}="","","_"&C{i})&IF(D{i}="","","_"&D{i})&"_"&{MES}&"_"&E{i}'
        )
        c = n.cell(row=i, column=6, value=formula)
        c.fill = CALC_FILL
        c.border = BOX
    dv_fmt = DataValidation(type="list", formula1='"IMG,VID,CAR,COL"', allow_blank=True)
    n.add_data_validation(dv_fmt)
    dv_fmt.add("D4:D12")
    n["A11"] = "Parámetros de URL (Anuncio › Destino › Parámetros de URL)"
    n["A11"].font = B
    n["A12"] = "utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}&utm_id={{campaign.id}}"
    n["A12"].fill = CALC_FILL
    n["A14"] = "URL final de ejemplo (así la verá tu analítica)"
    n["A14"].font = B
    n["A15"] = f'={URL}&"?utm_source=meta&utm_medium=paid_social&utm_campaign="&F4&"&utm_term="&F5&"&utm_content="&F6'
    n["A15"].fill = CALC_FILL
    n["A17"] = "Nota: escribe la URL limpia en el campo «URL del sitio web» y los parámetros en «Parámetros de URL». No los mezcles."
    n["A17"].font = MUTED

    # ── Seguimiento diario ──────────────────────────────────
    t = wb.create_sheet("Seguimiento")
    title(t, "Seguimiento diario", "Copia los datos de Ads Manager cada mañana (columnas personalizadas). Días 1–7 = ejemplo.")
    cols = [
        "Día", "Fecha", "Gasto", "Impresiones", "Alcance", "Clics en el enlace", "Visitas landing", "Leads",
        "CPM", "CTR enlace", "CPC enlace", "Conv. landing", "CPL", "Frecuencia", "Gasto acum.", "Leads acum.", "CPL acum.", "Estado",
    ]
    head(t, 4, cols, [6, 12, 11, 12, 11, 11, 11, 8, 10, 10, 10, 11, 10, 10, 11, 10, 10, 30])
    sample = [
        (15.00, 1980, 1710, 27, 22, 0),
        (15.00, 2110, 1650, 31, 26, 1),
        (14.80, 2050, 1580, 33, 28, 1),
        (15.10, 2090, 1490, 36, 30, 2),
        (15.00, 2040, 1420, 35, 30, 2),
        (14.90, 1980, 1380, 37, 31, 1),
        (15.20, 1950, 1350, 37, 31, 2),
    ]
    first, last = 5, 18
    from datetime import date, timedelta

    start = date(2026, 12, 7)
    for d in range(14):
        r = first + d
        t.cell(row=r, column=1, value=d + 1)
        c = t.cell(row=r, column=2, value=start + timedelta(days=d))
        c.number_format = "dd/mm"
        for j in range(6):
            c = t.cell(row=r, column=3 + j, value=sample[d][j] if d < len(sample) else None)
            c.fill = INPUT_FILL
            c.number_format = EUR if j == 0 else INT
        f = {
            9: (f'=IF(D{r}>0,C{r}/D{r}*1000,"")', EUR),
            10: (f'=IF(D{r}>0,F{r}/D{r},"")', PCT),
            11: (f'=IF(F{r}>0,C{r}/F{r},"")', EUR),
            12: (f'=IF(G{r}>0,H{r}/G{r},"")', PCT),
            13: (f'=IF(H{r}>0,C{r}/H{r},"")', EUR),
            14: (f'=IF(E{r}>0,D{r}/E{r},"")', "0.00"),
            15: (f'=IF(C{r}="","",SUM(C${first}:C{r}))', EUR),
            16: (f'=IF(C{r}="","",SUM(H${first}:H{r}))', INT),
            17: (f'=IF(OR(C{r}="",P{r}=0),"",O{r}/P{r})', EUR),
            18: (
                f'=IF(C{r}="","",IF(P{r}=0,IF(O{r}>=2*Presupuesto!$B$7,"Sin leads con 2× CPL: revisa","Esperando datos"),'
                f'IF(Q{r}<=Presupuesto!$B$7,"En objetivo","Por encima del objetivo")))',
                None,
            ),
        }
        for col, (formula, fmt) in f.items():
            c = t.cell(row=r, column=col, value=formula)
            c.fill = CALC_FILL
            if fmt:
                c.number_format = fmt
    tot = last + 1
    t.cell(row=tot, column=1, value="Total").font = B
    for col in range(3, 9):
        L = get_column_letter(col)
        c = t.cell(row=tot, column=col, value=f"=SUM({L}{first}:{L}{last})")
        c.number_format = EUR if col == 3 else INT
    t.cell(row=tot, column=5, value="no se suma")
    totals = {
        9: (f'=IF(D{tot}>0,C{tot}/D{tot}*1000,"")', EUR),
        10: (f'=IF(D{tot}>0,F{tot}/D{tot},"")', PCT),
        11: (f'=IF(F{tot}>0,C{tot}/F{tot},"")', EUR),
        12: (f'=IF(G{tot}>0,H{tot}/G{tot},"")', PCT),
        13: (f'=IF(H{tot}>0,C{tot}/H{tot},"")', EUR),
    }
    for col, (formula, fmt) in totals.items():
        c = t.cell(row=tot, column=col, value=formula)
        c.number_format = fmt
    t.cell(row=tot, column=14, value="Mírala en Meta (7 días)")
    for col in range(1, 19):
        t.cell(row=tot, column=col).fill = TOTAL_FILL
        t.cell(row=tot, column=col).font = B
    dv_num = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True, showErrorMessage=True, error="Solo números ≥ 0.")
    t.add_data_validation(dv_num)
    dv_num.add(f"C{first}:H{last}")
    t.conditional_formatting.add(f"J{first}:J{last}", CellIsRule(operator="lessThan", formula=[CTRMIN], fill=PatternFill("solid", fgColor="FDECEA")))
    t.conditional_formatting.add(f"N{first}:N{last}", CellIsRule(operator="greaterThan", formula=[FREQ], fill=PatternFill("solid", fgColor="FDECEA")))
    t.freeze_panes = "C5"

    # ── Anuncios ────────────────────────────────────────────
    a = wb.create_sheet("Anuncios")
    title(a, "Rendimiento por anuncio (día 7 del ejemplo)", "Pega los datos por anuncio el día 3 y el día 7. El diagnóstico sale solo.")
    acols = ["Anuncio", "Gasto", "Impresiones", "Clics en el enlace", "Visitas landing", "Leads", "CTR enlace", "Conv. landing", "CPL", "Diagnóstico"]
    head(a, 4, acols, [44, 11, 12, 12, 12, 8, 11, 12, 10, 46])
    ads = [
        ("=Nombres_UTM!F6", 48.00, 6900, 138, 117, 7),
        ("=Nombres_UTM!F7", 30.00, 4300, 71, 59, 2),
        ("=Nombres_UTM!F8", 27.00, 3000, 27, 22, 0),
    ]
    for i, row in enumerate(ads, start=5):
        a.cell(row=i, column=1, value=row[0]).fill = CALC_FILL
        for j, v in enumerate(row[1:], start=2):
            c = a.cell(row=i, column=j, value=v)
            c.fill = INPUT_FILL
            c.number_format = EUR if j == 2 else INT
        a.cell(row=i, column=7, value=f'=IF(C{i}>0,D{i}/C{i},0)').number_format = PCT
        a.cell(row=i, column=8, value=f'=IF(E{i}>0,F{i}/E{i},0)').number_format = PCT
        a.cell(row=i, column=9, value=f'=IF(F{i}>0,B{i}/F{i},"")').number_format = EUR
        a.cell(
            row=i,
            column=10,
            value=(
                f'=IF(B{i}<Presupuesto!$B$16,"Esperar: aún no ha gastado 2× CPL",'
                f'IF(G{i}<{CTRMIN},"Cambia la creatividad: el gancho no engancha",'
                f'IF(F{i}=0,"Pausar: gasta sin leads",'
                f'IF(H{i}<{CONVMIN},"Revisa la landing: el mensaje no casa con el anuncio",'
                f'IF(I{i}<=Presupuesto!$B$7,"Ganador: mantener y escalar +20 %","Vigilar 3 días más")))))'
            ),
        )
        for col in (7, 8, 9, 10):
            a.cell(row=i, column=col).fill = CALC_FILL
    tr = 8
    a.cell(row=tr, column=1, value="Total").font = B
    for col in range(2, 7):
        L = get_column_letter(col)
        a.cell(row=tr, column=col, value=f"=SUM({L}5:{L}7)").number_format = EUR if col == 2 else INT
    a.cell(row=tr, column=7, value=f"=IF(C{tr}>0,D{tr}/C{tr},0)").number_format = PCT
    a.cell(row=tr, column=8, value=f"=IF(E{tr}>0,F{tr}/E{tr},0)").number_format = PCT
    a.cell(row=tr, column=9, value=f'=IF(F{tr}>0,B{tr}/F{tr},"")').number_format = EUR
    for col in range(1, 11):
        a.cell(row=tr, column=col).fill = TOTAL_FILL
        a.cell(row=tr, column=col).font = B
    a["A10"] = "Orden del diagnóstico: gasto suficiente → CTR → leads → conversión de la landing → CPL frente al objetivo."
    a["A10"].font = MUTED

    # ── Dashboard ───────────────────────────────────────────
    dsh = wb.create_sheet("Dashboard")
    title(dsh, "Dashboard de la prueba", "Se actualiza solo con Seguimiento y Anuncios.")
    kpis = [
        ("Gasto acumulado", f"=Seguimiento!C{tot}", EUR),
        ("Leads acumulados", f"=Seguimiento!H{tot}", INT),
        ("CPL real", f"=Seguimiento!M{tot}", EUR),
        ("CPL objetivo", "=Presupuesto!B7", EUR),
        ("CTR del enlace", f"=Seguimiento!J{tot}", PCT),
        ("Conversión de la landing", f"=Seguimiento!L{tot}", PCT),
        ("Tope de la prueba", "=Presupuesto!B8", EUR),
        ("% del tope gastado", f"=IFERROR(Seguimiento!C{tot}/Presupuesto!B8,0)", PCT),
        ("Veredicto", f'=IF(Seguimiento!H{tot}=0,"Sin datos aún",IF(Seguimiento!M{tot}<=Presupuesto!B7,"Rentable al CPL objetivo: sigue","Por encima del objetivo: revisa anuncios"))', None),
    ]
    head(dsh, 3, ["KPI", "Valor"], [30, 40])
    for i, (k, f, fmt) in enumerate(kpis, start=4):
        dsh.cell(row=i, column=1, value=k).border = BOX
        c = dsh.cell(row=i, column=2, value=f)
        c.font = Font(bold=True, size=13)
        c.border = BOX
        c.fill = CALC_FILL
        if fmt:
            c.number_format = fmt

    ch = LineChart()
    ch.title = "CPL acumulado por día"
    ch.y_axis.title = "€"
    ch.x_axis.title = "Día"
    ch.height, ch.width = 7.5, 16
    ch.add_data(Reference(t, min_col=17, min_row=4, max_row=last), titles_from_data=True)
    ch.set_categories(Reference(t, min_col=1, min_row=first, max_row=last))
    dsh.add_chart(ch, "D3")

    bc = BarChart()
    bc.title = "Leads por día"
    bc.height, bc.width = 7.5, 16
    bc.add_data(Reference(t, min_col=8, min_row=4, max_row=last), titles_from_data=True)
    bc.set_categories(Reference(t, min_col=1, min_row=first, max_row=last))
    dsh.add_chart(bc, "D19")

    bc2 = BarChart()
    bc2.type = "bar"
    bc2.title = "Leads por anuncio"
    bc2.height, bc2.width = 7.5, 16
    bc2.add_data(Reference(a, min_col=6, min_row=4, max_row=7), titles_from_data=True)
    bc2.set_categories(Reference(a, min_col=1, min_row=5, max_row=7))
    dsh.add_chart(bc2, "N3")

    path = OUT / "kora-plan-medios-meta-ads.xlsx"
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  2 · Landing con píxel, consentimiento y evento Lead
# ══════════════════════════════════════════════════════════
INDEX_HTML = """<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- CAMBIA: título y descripción de tu oferta -->
  <title>Kora · Clase de prueba gratis de 20 minutos</title>
  <meta name="description" content="Prepara tu entrevista en inglés con una persona, no con una app. Primera clase gratis, 20 minutos." />
  <!-- CAMBIA: verificación de dominio de Meta (Configuración del negocio › Seguridad de la marca › Dominios) -->
  <meta name="facebook-domain-verification" content="PEGA_AQUI_TU_CODIGO" />
  <link rel="stylesheet" href="styles.css" />
  <!-- El píxel NO se carga aquí: script.js lo carga solo si la persona acepta las cookies de marketing. -->
  <script src="script.js" defer></script>
</head>
<body>
  <a class="skip" href="#form">Saltar al formulario</a>
  <header class="nav">
    <b class="logo">KORA</b>
    <a class="btn btn--small" href="#form">Clase gratis</a>
  </header>

  <main>
    <!-- CAMBIA: el titular tiene que repetir la promesa del anuncio (coherencia de mensaje) -->
    <section class="hero">
      <p class="kicker">Para quien entrevista con empresas remotas</p>
      <h1>Tu entrevista en inglés, sin quedarte en blanco</h1>
      <p class="lead">Practica con una persona que hace entrevistas de verdad. Primera clase gratis, 20 minutos, por videollamada.</p>
      <a class="btn" href="#form">Reservar mi clase gratis</a>
      <ul class="proof">
        <li><b>20 min</b> por videollamada</li>
        <li><b>3 preguntas</b> reales de tu puesto</li>
        <li><b>0 €</b> sin tarjeta</li>
      </ul>
    </section>

    <section class="steps" aria-labelledby="como">
      <h2 id="como">Cómo funciona</h2>
      <ol>
        <li><b>Reservas</b> la clase en 30 segundos.</li>
        <li><b>Simulamos</b> tu entrevista con preguntas de tu sector.</li>
        <li><b>Te llevas</b> tus 3 respuestas mejoradas por escrito.</li>
      </ol>
    </section>

    <section class="form-wrap" id="form" aria-labelledby="f-title">
      <h2 id="f-title">Reserva tu clase de prueba</h2>
      <!-- CAMBIA: action por el endpoint de tu formulario (Formspree, Tally, tu CRM o tu webhook de Make). -->
      <form id="lead-form" action="https://formspree.io/f/TU_ID" method="POST" novalidate>
        <label>Nombre <input name="nombre" autocomplete="given-name" required /></label>
        <label>Email <input name="email" type="email" autocomplete="email" required /></label>
        <label>Puesto al que aspiras <input name="puesto" placeholder="Ej.: Product Designer" /></label>
        <!-- event_id: el mismo identificador que envía el píxel. Si mandas el lead también por la API de
             conversiones (Stape, Make, tu CRM), usa este valor para que Meta deduplique. -->
        <input type="hidden" name="event_id" id="event_id" />
        <label class="check">
          <input type="checkbox" name="privacidad" required />
          <span>He leído la <a href="/privacidad">política de privacidad</a> y acepto que Kora me escriba sobre mi clase.</span>
        </label>
        <button class="btn" type="submit">Reservar mi clase gratis</button>
        <p class="msg" role="status" aria-live="polite"></p>
      </form>
    </section>
  </main>

  <footer class="foot">
    <p>Kora es un caso de ejemplo del 45 MIN CHALLENGE de ActiveXRemote. · <a href="/privacidad">Privacidad</a> · <a href="#" id="cookie-settings">Cookies</a></p>
  </footer>

  <!-- Banner de cookies: Aceptar y Rechazar con el mismo peso visual (criterio de la AEPD). -->
  <div class="cookie" id="cookie" role="dialog" aria-live="polite" aria-label="Preferencias de cookies" hidden>
    <p>Usamos cookies de marketing (píxel de Meta) para medir qué anuncios funcionan. Solo se activan si aceptas.</p>
    <div class="cookie__btns">
      <button type="button" class="btn btn--ghost" data-consent="no">Rechazar</button>
      <button type="button" class="btn btn--ghost" data-consent="yes">Aceptar</button>
    </div>
  </div>
</body>
</html>
"""

STYLES_CSS = """/* CAMBIA: los colores de tu marca */
:root {
  --brand: #3b1f8f;
  --accent: #ffcf5c;
  --ink: #161326;
  --muted: #5d5872;
  --bg: #faf8ff;
  --radius: 14px;
}
* { box-sizing: border-box; }
body { margin: 0; font: 17px/1.55 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--ink); background: var(--bg); }
a { color: var(--brand); }
.skip { position: absolute; left: -999px; }
.skip:focus { left: 16px; top: 16px; background: #fff; padding: 8px 12px; z-index: 10; }
.nav { display: flex; justify-content: space-between; align-items: center; padding: 16px clamp(16px, 5vw, 64px); }
.logo { letter-spacing: .14em; color: var(--brand); }
main { max-width: 980px; margin: 0 auto; padding: 0 clamp(16px, 5vw, 32px); }
.hero { padding: 48px 0 32px; }
.kicker { color: var(--brand); font-weight: 700; margin: 0 0 8px; }
h1 { font-size: clamp(32px, 6vw, 56px); line-height: 1.05; letter-spacing: -0.02em; margin: 0 0 16px; }
.lead { color: var(--muted); max-width: 40ch; }
.btn { display: inline-block; border: 0; border-radius: 999px; padding: 14px 24px; background: var(--brand); color: #fff; font-weight: 800; font-size: 16px; text-decoration: none; cursor: pointer; }
.btn:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.btn--small { padding: 8px 16px; font-size: 14px; }
.btn--ghost { background: #fff; color: var(--ink); border: 2px solid var(--ink); }
.proof { display: flex; flex-wrap: wrap; gap: 12px; padding: 0; list-style: none; margin: 28px 0 0; }
.proof li { background: #fff; border-radius: var(--radius); padding: 10px 14px; box-shadow: 0 6px 20px rgba(41, 29, 112, .08); }
.steps ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; padding: 0; list-style: none; counter-reset: s; }
.steps li { background: #fff; border-radius: var(--radius); padding: 16px; counter-increment: s; }
.steps li::before { content: counter(s); display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--accent); font-weight: 800; margin-bottom: 8px; }
.form-wrap { margin: 40px 0; padding: clamp(20px, 4vw, 36px); border-radius: 20px; background: #fff; box-shadow: 0 20px 60px rgba(41, 29, 112, .12); }
form { display: grid; gap: 14px; max-width: 520px; }
label { display: grid; gap: 6px; font-weight: 600; }
input:not([type="checkbox"]) { font: inherit; padding: 12px 14px; border: 1px solid #cfcbe3; border-radius: 10px; }
input:focus { outline: 3px solid var(--accent); }
.check { grid-template-columns: auto 1fr; align-items: start; font-weight: 400; font-size: 15px; }
.msg { min-height: 1.5em; margin: 0; font-weight: 700; }
.foot { text-align: center; color: var(--muted); font-size: 14px; padding: 24px 16px 120px; }
.cookie { position: fixed; left: 16px; right: 16px; bottom: 16px; max-width: 640px; margin: 0 auto; padding: 16px; border-radius: var(--radius); background: #fff; box-shadow: 0 20px 60px rgba(0, 0, 0, .2); }
.cookie p { margin: 0 0 12px; font-size: 15px; }
.cookie__btns { display: flex; gap: 10px; flex-wrap: wrap; }
.cookie__btns .btn { flex: 1; min-width: 120px; }
@media (max-width: 560px) { .nav .btn--small { display: none; } }
"""

SCRIPT_JS = """// ══════════════════════════════════════════════════════════
//  Kora · píxel de Meta con consentimiento y evento Lead deduplicable
//  CAMBIA: PIXEL_ID por el ID de tu conjunto de datos
//  (Administrador de eventos › Orígenes de datos › tu píxel › Configuración).
// ══════════════════════════════════════════════════════════
const PIXEL_ID = "000000000000000"; // CAMBIA
const KEY = "kora-consent";          // dónde se guarda la elección

function loadPixel() {
  if (window.fbq) return;
  /* Código base oficial del píxel de Meta (sin cambios salvo el ID). */
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}

function getConsent() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function setConsent(v) {
  try { localStorage.setItem(KEY, v); } catch { /* modo privado: no pasa nada */ }
}

function showBanner(show) {
  document.getElementById("cookie").hidden = !show;
}

document.addEventListener("DOMContentLoaded", () => {
  const c = getConsent();
  if (c === "yes") loadPixel();
  if (c === null) showBanner(true);

  document.querySelectorAll("[data-consent]").forEach((b) =>
    b.addEventListener("click", () => {
      const v = b.dataset.consent;
      setConsent(v);
      showBanner(false);
      if (v === "yes") loadPixel();
    }),
  );
  document.getElementById("cookie-settings").addEventListener("click", (e) => {
    e.preventDefault();
    showBanner(true);
  });

  // ── El formulario ─────────────────────────────────────
  const form = document.getElementById("lead-form");
  const msg = form.querySelector(".msg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      msg.textContent = "Revisa los campos y acepta la política de privacidad.";
      form.reportValidity();
      return;
    }
    // Un id por envío: el píxel y la API de conversiones mandan el mismo y Meta cuenta un solo Lead.
    const eventId = (crypto.randomUUID && crypto.randomUUID()) || String(Date.now());
    document.getElementById("event_id").value = eventId;
    msg.textContent = "Enviando…";
    try {
      const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(String(r.status));
      // El evento se dispara SOLO cuando el envío ha ido bien (si no, contarías leads que no existen).
      if (window.fbq) fbq("track", "Lead", { content_name: "clase-prueba-20min" }, { eventID: eventId });
      form.reset();
      msg.textContent = "¡Hecho! Te escribimos hoy para elegir hora.";
    } catch {
      msg.textContent = "No se ha podido enviar. Prueba otra vez en un minuto.";
    }
  });
});
"""

README_TXT = """Kora · landing con píxel de Meta, consentimiento y evento Lead
=============================================================

1. Abre script.js y cambia PIXEL_ID por el de tu conjunto de datos.
2. Abre index.html y cambia: textos (busca «CAMBIA»), action del formulario y el código de verificación de dominio.
3. Arrastra la carpeta descomprimida a https://app.netlify.com/drop (o súbela a tu hosting).
4. Administrador de eventos › Probar eventos: abre tu URL, acepta cookies y envía el formulario.
   Tienen que llegar PageView y Lead.
5. Si envías el lead también por la API de conversiones, usa el campo event_id del formulario como event_id
   del servidor: Meta deduplica y no cuenta dos veces.

RGPD: el píxel solo se carga si la persona acepta. Revisa tu política de privacidad y de cookies con un profesional.
Kora es un caso de ejemplo inventado.
"""


def build_zip() -> Path:
    path = OUT / "kora-landing-pixel-consentimiento.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("kora-landing/index.html", INDEX_HTML)
        z.writestr("kora-landing/styles.css", STYLES_CSS)
        z.writestr("kora-landing/script.js", SCRIPT_JS)
        z.writestr("kora-landing/LEEME.txt", README_TXT)
    return path


# ══════════════════════════════════════════════════════════
#  3 · Brief creativo y matriz de pruebas (.docx)
# ══════════════════════════════════════════════════════════
ANGLES = [
    {
        "id": "MIEDO-BLOQUEO",
        "insight": "Se saben las respuestas en español, pero se bloquean cuando la entrevista cambia al inglés.",
        "hook": "¿Te quedas en blanco cuando la entrevista pasa al inglés?",
        "format": "Imagen 4:5 (1080 × 1350) + 9:16",
        "primary": "La entrevista va bien… hasta que cambia al inglés. Practica con una persona que hace entrevistas de verdad. Primera clase gratis, 20 minutos.",
        "headline": "Tu entrevista en inglés, sin nervios",
        "cta": "Registrarte",
    },
    {
        "id": "SIMULACRO-REAL",
        "insight": "Las apps corrigen gramática, pero nadie les hace la pregunta incómoda de verdad.",
        "hook": "Así suena una entrevista real con una empresa remota (y así se responde).",
        "format": "Vídeo 9:16 de 15–20 s, subtitulado",
        "primary": "Simulamos tu entrevista con preguntas reales de tu puesto y te llevas tus 3 respuestas mejoradas. Clase de prueba gratis, 20 minutos.",
        "headline": "Ensaya tu entrevista con una persona",
        "cta": "Reservar",
    },
    {
        "id": "OFERTA-DIRECTA",
        "insight": "Quien ya tiene la entrevista agendada quiere algo rápido y concreto.",
        "hook": "¿Entrevista esta semana? 20 minutos gratis para prepararla.",
        "format": "Imagen 4:5 + 9:16, texto en una línea",
        "primary": "¿Tienes entrevista en inglés en los próximos días? Reserva 20 minutos gratis y practica las 3 preguntas que más se repiten.",
        "headline": "20 minutos gratis antes de tu entrevista",
        "cta": "Más información",
    },
]


def build_docx() -> Path:
    from docx import Document
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.shared import Pt, RGBColor

    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)

    h = doc.add_heading("Brief creativo y matriz de pruebas · Meta Ads", level=0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph("Caso de ejemplo inventado: Kora, preparación de entrevistas en inglés para empleos remotos. Sustituye cada bloque por el tuyo.")
    p.runs[0].italic = True

    doc.add_heading("1. Objetivo de la prueba", level=1)
    for line in [
        "Evento que optimiza Meta: Lead (Cliente potencial) en el sitio web.",
        "Oferta: clase de prueba gratis de 20 minutos por videollamada.",
        "Presupuesto: 15 €/día durante 14 días (tope 210 €). CPL objetivo: el de la hoja «Presupuesto».",
        "Pregunta que responde la prueba: ¿qué ángulo consigue leads por debajo del CPL objetivo?",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("2. A quién hablamos", level=1)
    tb = doc.add_table(rows=1, cols=2)
    tb.style = "Light Grid Accent 1"
    tb.rows[0].cells[0].text = "Campo"
    tb.rows[0].cells[1].text = "Kora (ejemplo)"
    for k, v in [
        ("Quién", "Profesionales de 25–45 años en España que entrevistan con empresas remotas en inglés."),
        ("Momento", "Tienen o esperan una entrevista en las próximas 2–4 semanas."),
        ("Dolor, con sus palabras", "«Me sé las respuestas, pero en inglés me quedo en blanco»."),
        ("Objeción principal", "«Ya uso una app de idiomas». Respuesta: practicar con una persona que entrevista."),
        ("Prueba que podemos enseñar", "Formato de la clase y entregable (3 respuestas mejoradas). Sin testimonios inventados."),
    ]:
        r = tb.add_row().cells
        r[0].text, r[1].text = k, v

    doc.add_heading("3. Especificaciones técnicas", level=1)
    sp = doc.add_table(rows=1, cols=4)
    sp.style = "Light Grid Accent 1"
    for i, x in enumerate(["Ubicación", "Formato", "Tamaño", "Zona segura"]):
        sp.rows[0].cells[i].text = x
    for row in [
        ("Feed de Facebook e Instagram", "Imagen o vídeo 4:5", "1080 × 1350 px", "Texto clave en el centro; evita los bordes."),
        ("Stories", "Imagen o vídeo 9:16", "1080 × 1920 px", "Deja libre ~14 % arriba y abajo (unos 250 px)."),
        ("Reels", "Vídeo 9:16", "1080 × 1920 px", "Deja libre ~14 % arriba, ~35 % abajo y ~6 % a los lados."),
        ("Texto principal", "Copy", "≤ 125 caracteres visibles", "Lo importante, en la primera línea."),
        ("Titular", "Copy", "≈ 27–40 caracteres", "Resultado, no características."),
    ]:
        c = sp.add_row().cells
        for i, x in enumerate(row):
            c[i].text = x
    doc.add_paragraph("Comprueba la vista previa de cada ubicación en el editor del anuncio antes de publicar.").runs[0].italic = True

    doc.add_heading("4. Matriz de pruebas (3 ángulos × 2 formatos)", level=1)
    mt = doc.add_table(rows=1, cols=6)
    mt.style = "Light Grid Accent 1"
    for i, x in enumerate(["Nombre del anuncio", "Insight", "Gancho (3 primeros segundos / titular de la imagen)", "Texto principal", "Titular", "Botón"]):
        mt.rows[0].cells[i].text = x
    for a in ANGLES:
        c = mt.add_row().cells
        c[0].text = f"KORA_{a['id']}_{'VID' if 'Vídeo' in a['format'] else 'IMG'}_2026-12_v1"
        c[1].text = a["insight"]
        c[2].text = a["hook"]
        c[3].text = a["primary"]
        c[4].text = a["headline"]
        c[5].text = a["cta"]
    for row in mt.rows:
        for cell in row.cells:
            for par in cell.paragraphs:
                for run in par.runs:
                    run.font.size = Pt(8.5)

    doc.add_heading("5. Revisión de políticas antes de subir", level=1)
    for line in [
        "Sin atributos personales: no afirmes ni insinúes rasgos de la persona («Sabemos que suspendiste…»). Pregunta por la situación, no por la persona.",
        "Sin promesas garantizadas («consigue el trabajo seguro»), sin antes/después engañosos, sin cifras que no puedas demostrar.",
        "Categoría especial: si anuncias ofertas de empleo, vivienda, crédito o temas sociales/políticos, decláralo en la campaña. Kora vende formación: no aplica.",
        "La landing cumple lo que promete el anuncio (gratis, 20 minutos) y tiene política de privacidad visible.",
        "El píxel solo se activa con consentimiento (banner con Aceptar y Rechazar al mismo nivel).",
        "Beneficiario y pagador rellenos en el conjunto de anuncios (obligatorio para anuncios que llegan a la UE).",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("6. Aprobación", level=1)
    ap = doc.add_table(rows=4, cols=3)
    ap.style = "Light Grid Accent 1"
    for i, x in enumerate(["Paso", "Responsable", "Fecha"]):
        ap.rows[0].cells[i].text = x
    for i, x in enumerate(["Copys revisados", "Creatividades exportadas (4:5 y 9:16)", "Vista previa revisada en móvil"], start=1):
        ap.rows[i].cells[0].text = x

    for par in doc.paragraphs:
        for run in par.runs:
            if par.style.name.startswith("Heading") or par.style.name == "Title":
                run.font.color.rgb = RGBColor(0x2C, 0x23, 0x70)

    path = OUT / "kora-brief-creativo-matriz.docx"
    doc.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  4 · Playbook (PDF)
# ══════════════════════════════════════════════════════════
def build_pdf() -> Path:
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
    from reportlab.lib.units import mm
    from reportlab.platypus import ListFlowable, ListItem, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

    path = OUT / "playbook-meta-ads.pdf"
    ss = getSampleStyleSheet()
    h1 = ParagraphStyle("h1", parent=ss["Heading1"], textColor=colors.HexColor("#2C2370"), fontSize=18, spaceAfter=6)
    h2 = ParagraphStyle("h2", parent=ss["Heading2"], textColor=colors.HexColor("#5B4BF5"), fontSize=13, spaceBefore=10)
    body = ParagraphStyle("b", parent=ss["BodyText"], fontSize=9.5, leading=13.5)
    small = ParagraphStyle("s", parent=body, fontSize=8, textColor=colors.HexColor("#6C6880"))

    def bullets(items: list[str]) -> ListFlowable:
        return ListFlowable([ListItem(Paragraph(x, body), leftIndent=10) for x in items], bulletType="bullet", start="•", leftIndent=12)

    def table(rows: list[list[str]], widths: list[float]) -> Table:
        data = [[Paragraph(f"<font color='white'><b>{c}</b></font>", body) for c in rows[0]]]
        data += [[Paragraph(c, body) for c in r] for r in rows[1:]]
        tb = Table(data, colWidths=widths, repeatRows=1)
        tb.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2C2370")),
                    ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                    ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D6D3E6")),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F4F3FB")]),
                ]
            )
        )
        return tb

    s: list = []
    s.append(Paragraph("Playbook · Tu primera campaña de clientes potenciales en Meta Ads", h1))
    s.append(Paragraph("45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo: Kora (inventado). Cifras ilustrativas. Comprobado el 2 de diciembre de 2026: Meta cambia nombres de menús a menudo; si algo no está donde dice, busca el nombre del campo.", small))

    s.append(Paragraph("1. Estructura de cuenta recomendada para empezar", h2))
    s.append(
        table(
            [
                ["Nivel", "Configuración", "Por qué"],
                ["Campaña", "Objetivo Clientes potenciales · configuración Advantage+ activada · presupuesto de campaña", "Una sola campaña concentra los datos y sale antes del aprendizaje."],
                ["Conjunto", "Ubicación de la conversión: Sitio web · conjunto de datos: tu píxel · evento: Cliente potencial · España, 25–45 · público Advantage+ · ubicaciones Advantage+", "Con poco presupuesto, fragmentar en varios conjuntos deja a cada uno sin datos."],
                ["Anuncios", "3 anuncios = 3 ángulos distintos (no 3 colores del mismo)", "Lo que más mueve el CPL es el ángulo y el gancho."],
            ],
            [24 * mm, 80 * mm, 66 * mm],
        )
    )

    s.append(Paragraph("2. Checklist previa a publicar", h2))
    s.append(
        bullets(
            [
                "Portfolio comercial creado, página de Facebook e Instagram profesional conectados a la cuenta publicitaria.",
                "Cuenta publicitaria con moneda EUR y zona horaria Europe/Madrid (no se pueden cambiar después: tendrías que crear otra cuenta).",
                "Método de pago añadido y límite de gasto de la cuenta puesto (Facturación › Límite de gasto de la cuenta).",
                "Dominio verificado (Configuración del negocio › Seguridad de la marca › Dominios).",
                "Píxel cargando solo con consentimiento; PageView y Lead visibles en «Probar eventos».",
                "API de conversiones activa (Stape o puerta de enlace de Meta) y el Lead del servidor con el mismo event_id que el del navegador.",
                "Creatividades 4:5 y 9:16 con zonas seguras respetadas; vista previa revisada en cada ubicación.",
                "URL limpia + parámetros de URL dinámicos ({{campaign.name}}, {{adset.name}}, {{ad.name}}).",
                "Beneficiario y pagador rellenos (anuncios que llegan a la UE).",
                "Fecha de finalización puesta: tu tope de gasto está cerrado.",
                "Regla automatizada creada: pausar anuncio si gasta 2× CPL objetivo sin leads.",
            ]
        )
    )

    s.append(Paragraph("3. Calendario de lectura", h2))
    s.append(
        table(
            [
                ["Cuándo", "Qué miras", "Qué haces"],
                ["Día 0", "Estado: En revisión → Activo. Entrega: Aprendizaje.", "Nada. Comprueba que gasta y que llegan eventos."],
                ["Día 3", "CPM, CTR del enlace, CPC por anuncio.", "Si un anuncio tiene CTR < 1 % y ya gastó 2× CPL objetivo, pásalo a pausa y sube otro ángulo."],
                ["Día 7", "CPL por anuncio, conversión de la landing, frecuencia.", "Ganador (CPL ≤ objetivo): mantener. Muchos clics y pocos leads: arregla la landing, no el anuncio."],
                ["Día 14", "CPL total frente a CPL objetivo; leads que asistieron.", "Rentable: sube el presupuesto un 20 % cada 3–4 días. No rentable: cambia oferta o ángulo, no el público."],
            ],
            [20 * mm, 70 * mm, 80 * mm],
        )
    )

    s.append(Paragraph("4. Árbol de diagnóstico", h2))
    s.append(
        table(
            [
                ["Síntoma", "Causa probable", "Arreglo"],
                ["CPM muy alto (> 15 €)", "Público muy estrecho o creatividad de baja calidad.", "Abre el público (Advantage+), mejora la creatividad."],
                ["CTR del enlace < 1 %", "El gancho no para el scroll.", "Nuevo ángulo o nuevos 3 primeros segundos."],
                ["Clics, pero conversión de la landing < 5 %", "La landing no repite la promesa o el formulario pide demasiado.", "Mismo titular que el anuncio; nombre + email; botón con beneficio."],
                ["Leads, pero nadie asiste", "Lead de baja intención.", "Añade una pregunta de cualificación o confirma la cita por email/WhatsApp."],
                ["Leads duplicados en Meta", "Píxel y API mandan el Lead sin el mismo event_id.", "Usa el event_id del formulario en los dos."],
                ["Frecuencia de 7 días > 2,5", "Fatiga creativa.", "Sube 1–2 creatividades nuevas al mismo conjunto."],
            ],
            [44 * mm, 60 * mm, 66 * mm],
        )
    )

    s.append(PageBreak())
    s.append(Paragraph("5. Reglas automatizadas recomendadas", h2))
    s.append(Paragraph("Ads Manager › Reglas › Crear regla. Aplica a: anuncios activos. Frecuencia: continuamente o diariamente.", body))
    s.append(
        table(
            [
                ["Regla", "Condición", "Acción"],
                ["Freno de gasto sin leads", "Importe gastado ≥ 2× CPL objetivo Y resultados = 0 (ventana: máximo)", "Desactivar anuncio + notificación"],
                ["Aviso de CPL alto", "Coste por resultado > 1,5× CPL objetivo Y gasto ≥ 3× CPL (últimos 3 días)", "Solo notificación"],
                ["Aviso de fatiga", "Frecuencia > 2,5 (últimos 7 días)", "Solo notificación"],
            ],
            [44 * mm, 86 * mm, 40 * mm],
        )
    )
    s.append(Paragraph("6. Columnas personalizadas para Ads Manager", h2))
    s.append(Paragraph("Columnas › Personalizar columnas › guarda como preajuste «Leads · lectura diaria»:", body))
    s.append(bullets(["Entrega · Presupuesto · Importe gastado", "Impresiones · Alcance · Frecuencia · CPM", "Clics en el enlace · CTR (porcentaje de clics en el enlace) · CPC (coste por clic en el enlace)", "Visitas a la página de destino · Clientes potenciales (sitio web) · Coste por cliente potencial"]))

    s.append(Paragraph("7. RGPD y políticas, en corto", h2))
    s.append(
        bullets(
            [
                "Consentimiento antes de cargar el píxel; banner con Aceptar y Rechazar con el mismo peso (criterio de la AEPD).",
                "Política de privacidad enlazada en la landing y en el formulario; casilla no premarcada.",
                "No subas listas de clientes a públicos personalizados sin base legal para hacerlo.",
                "Nada de atributos personales, promesas garantizadas ni cifras no demostrables en los anuncios.",
                "Este playbook no es asesoría legal ni fiscal: revisa tu caso con un profesional.",
            ]
        )
    )
    s.append(Spacer(1, 8))
    s.append(Paragraph("Fuentes oficiales para comprobar: Servicio de ayuda para empresas de Meta (facebook.com/business/help), Normas de publicidad de Meta (transparency.meta.com/policies/ad-standards) y Guía sobre el uso de las cookies de la AEPD (aepd.es).", small))

    SimpleDocTemplate(str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=16 * mm, title="Playbook Meta Ads", author="ActiveXRemote").build(s)
    return path


# ══════════════════════════════════════════════════════════
#  5 · Prompts (Markdown)
# ══════════════════════════════════════════════════════════
PROMPTS_MD = """# Prompts de sistema · Meta Ads (45 MIN CHALLENGE)

Pega cada bloque como instrucciones de un proyecto o GPT (ChatGPT, Claude o Gemini) y luego tus datos.
Caso de ejemplo: Kora (inventado).

---

## 1 · Analista de la Biblioteca de anuncios

```
Eres analista de creatividades de Meta Ads. Te paso, en una tabla, anuncios de competidores
sacados de la Biblioteca de anuncios de Meta (país: España, estado: activos), con estas columnas:
anunciante | fecha de inicio | días activo | formato | gancho (primera frase o texto de la imagen) | oferta | botón.

1. Ordena por días activo (más de 30 días suele indicar que al anunciante le funciona).
2. Agrupa los ganchos en 3–5 ángulos (miedo, resultado, prueba social, urgencia, objeción…).
3. Para cada ángulo dime qué promete, qué formato usa y qué NO está haciendo nadie.
4. Propón 3 ángulos para mi oferta que se diferencien de lo que ya hay.
No inventes datos que no estén en la tabla. Escribe en español de España.

MI OFERTA: [p. ej.: clase de prueba gratis de 20 min para preparar entrevistas en inglés]
TABLA:
[pega aquí]
```

## 2 · Copywriter de anuncios (con políticas)

```
Eres copywriter de respuesta directa para Meta Ads. Escribe para [cliente] que vende [oferta].
Ángulo: [ángulo]. Dolor con las palabras del cliente: [frase literal].

Entrega 5 variaciones de texto principal (≤ 125 caracteres, lo importante en la primera línea),
5 titulares (≤ 40 caracteres, sobre el resultado) y el botón más adecuado
(Registrarte, Reservar, Más información).

Reglas obligatorias (normas de publicidad de Meta):
- No afirmes ni insinúes atributos personales del lector ("¿Estás en paro?", "Sabemos que…").
- Nada de resultados garantizados, superlativos sin prueba ni cifras inventadas.
- Tutea, tono cercano, sin emojis, español de España.
Devuélvelo en una tabla: variación | texto principal | caracteres.
```

## 3 · Diagnóstico de la campaña (día 3 y día 7)

```
Eres media buyer senior de Meta Ads. Te paso los datos por anuncio de una campaña de
clientes potenciales (sitio web) y mi CPL objetivo.

Para cada anuncio, en este orden: ¿ha gastado al menos 2× el CPL objetivo? Si no, "esperar".
Si sí: CTR del enlace < 1 % → creatividad; conversión de la landing < 5 % → landing;
CPL ≤ objetivo → mantener y escalar +20 %; si no, vigilar 3 días.
Después, una sola recomendación para la campaña y lo que NO debo tocar para no reiniciar el aprendizaje.

CPL OBJETIVO: [p. ej. 13,14 €]
DATOS (anuncio | gasto | impresiones | clics en el enlace | visitas a la página | leads):
[pega aquí]
```

## 4 · Brief para la imagen (Canva Magic Media, Firefly o similar)

```
Ilustración plana para un anuncio 4:5 (1080 × 1350). Escena: [persona] en una videollamada
de entrevista, expresión segura, portátil, fondo liso [color de marca]. Sin texto en la imagen.
Deja el tercio superior limpio para el titular. Estilo editorial, colores [hex], sin logotipos.
```
"""


def build_md() -> Path:
    path = OUT / "prompts-meta-ads.md"
    path.write_text(PROMPTS_MD, encoding="utf-8")
    return path


if __name__ == "__main__":
    for f in (build_xlsx, build_zip, build_docx, build_pdf, build_md):
        out = f()
        print(f"✓ {out.relative_to(ROOT)}  ({out.stat().st_size // 1024} KB)")
