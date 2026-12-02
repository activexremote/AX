#!/usr/bin/env python3
"""Descargables del challenge 20 · Sistema operativo de una empresa remota (PRO).

Genera en private/challenges/gestion-empresa-remota/:
  - ruta-norte-os-notion.zip          espacio de Notion importable (Markdown + CSV)
  - coste-reuniones-y-solape.xlsx     solape horario y coste de rituales
  - okr-tracker-trimestre.xlsx        OKR con progreso, ritmo y estado
  - manual-como-trabajamos.docx       manual del equipo
  - sop-rituales-y-automatizaciones.pdf
  - canales-slack-y-prompts.md

Caso de EJEMPLO inventado: Ruta Norte. Uso: python3 build.py
"""

from __future__ import annotations

import csv
import io
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "gestion-empresa-remota"
OUT.mkdir(parents=True, exist_ok=True)

EJEMPLO = "EJEMPLO ficticio: Ruta Norte es una agencia inventada. Personas, cifras y objetivos son ilustrativos."

# ── El caso ──────────────────────────────────────────────
# (nombre, rol, ciudad, UTC invierno, cambia en verano, inicio, fin, coste empresa €/h ilustrativo)
TEAM = [
    ("Lucía Marín", "Dirección", "Madrid", 1, "Sí", 9, 18, 45),
    ("Íñigo Larra", "Marketing", "Madrid", 1, "Sí", 9, 18, 30),
    ("Duarte Silva", "Operaciones", "Lisboa", 0, "Sí", 9, 18, 28),
    ("Camila Rojas", "Diseño de viajes", "Bogotá", -5, "No", 9, 18, 22),
    ("Andrés Pineda", "Diseño de viajes", "Bogotá", -5, "No", 9, 18, 20),
    ("Mariana Gómez", "Ventas y atención", "Ciudad de México", -6, "No", 9, 18, 22),
]
NAMES = [p[0] for p in TEAM]
FIRST = [n.split()[0] for n in NAMES]

# (ritual, minutos, asistentes (índices), veces/mes, propuesta, min async por persona, veces/mes async, nota)
RITUALS = [
    ("Stand-up diario", 15, [0, 1, 2, 3, 4, 5], 21.65, "Asíncrona", 10, 4.33, "Pasa a check-in semanal en hilo de Slack (lunes)"),
    ("Semanal Ruta Norte", 30, [0, 1, 2, 3, 4, 5], 4.33, "Síncrona", 0, 0, "Martes 16:15 Madrid; se cancela sin agenda"),
    ("Planificación de viajes", 45, [0, 2, 3, 4], 4.33, "Asíncrona", 15, 4.33, "Loom de 5 min + comentarios en Notion"),
    ("Revisión de OKR", 45, [0, 2, 5], 2.17, "Síncrona", 0, 0, "Quincenal, con la hoja de KR abierta"),
    ("Retro mensual", 60, [0, 1, 2, 3, 4, 5], 1, "Síncrona", 0, 0, "Último jueves del mes"),
    ("Café virtual", 20, [0, 1, 2, 3, 4, 5], 2.17, "Síncrona", 0, 0, "Opcional; no se cancela nunca"),
]

OBJECTIVES = [
    ("O1", "Vender más viajes a medida sin crecer el equipo", "Lucía Marín"),
    ("O2", "Operar en remoto sin cuellos de botella", "Duarte Silva"),
    ("O3", "Que los clientes repitan", "Mariana Gómez"),
]
# (id, objetivo, KR, peso, inicial, meta, actual, responsable, formato, fuente)
KRS = [
    ("KR1.1", "O1", "Propuestas enviadas en menos de 48 h", 2, 0.55, 0.90, 0.72, "Camila Rojas", "pct", "Notion · Tareas (Origen = Cliente)"),
    ("KR1.2", "O1", "Tasa de cierre de propuestas", 3, 0.18, 0.25, 0.19, "Mariana Gómez", "pct", "CRM · propuestas ganadas / enviadas"),
    ("KR1.3", "O1", "Ingresos del trimestre (€)", 3, 0, 180000, 74000, "Lucía Marín", "eur", "Contabilidad · facturado"),
    ("KR2.1", "O2", "Tareas con responsable y fecha", 1, 0.40, 1.00, 0.85, "Duarte Silva", "pct", "Notion · vista Tareas sin dueño"),
    ("KR2.2", "O2", "Horas de reunión por persona y semana", 2, 6.5, 3.5, 5.0, "Duarte Silva", "num", "Calendario compartido · todas las reuniones internas"),
    ("KR2.3", "O2", "Preguntas repetidas en #ayuda por semana", 1, 12, 3, 10, "Íñigo Larra", "num", "Slack · recuento manual del viernes"),
    ("KR3.1", "O3", "NPS después del viaje", 2, 41, 60, 46, "Mariana Gómez", "num", "Encuesta post-viaje"),
    ("KR3.2", "O3", "Clientes que reservan un 2.º viaje", 2, 0.08, 0.15, 0.09, "Mariana Gómez", "pct", "CRM · clientes recurrentes"),
]

# ── Estilos comunes de las hojas ─────────────────────────
INK = "161326"
VIOLET = "5B4BF5"
F_TITLE = Font(name="Calibri", size=16, bold=True, color=INK)
F_H = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
F_B = Font(name="Calibri", size=11, bold=True, color=INK)
F_NOTE = Font(name="Calibri", size=10, italic=True, color="6C6880")
FILL_H = PatternFill("solid", fgColor=VIOLET)
FILL_IN = PatternFill("solid", fgColor="FFF4C2")  # entrada
FILL_CALC = PatternFill("solid", fgColor="F1F0F6")  # fórmula
FILL_TOT = PatternFill("solid", fgColor="E4E1FF")
FILL_OK = PatternFill("solid", fgColor="CDEFE6")
FILL_WARN = PatternFill("solid", fgColor="FFE3B3")
FILL_BAD = PatternFill("solid", fgColor="FFD0C9")
THIN = Side(style="thin", color="D9D6E6")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0 "€";-#,##0 "€"'
EUR2 = '#,##0.00 "€"'
PCT = "0%"
PCT1 = "0.0%"


def header(ws, row, labels, col=1):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.font, c.fill, c.border = F_H, FILL_H, BOX
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)


def box(ws, rng, fill=None, fmt=None, bold=False):
    for row in ws[rng]:
        for c in row:
            c.border = BOX
            if fill:
                c.fill = fill
            if fmt:
                c.number_format = fmt
            if bold:
                c.font = F_B


def widths(ws, ws_widths):
    for i, w in enumerate(ws_widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w


def instructions(ws, title, lines):
    ws["A1"] = title
    ws["A1"].font = F_TITLE
    ws["A2"] = EJEMPLO
    ws["A2"].font = F_NOTE
    for i, l in enumerate(lines, start=4):
        ws.cell(row=i, column=1, value=l).alignment = Alignment(wrap_text=True, vertical="top")
    ws.column_dimensions["A"].width = 120
    ws.cell(row=4 + len(lines) + 1, column=1, value="Leyenda: amarillo = dato que cambias · gris = fórmula, no la toques · violeta = total.").font = F_B


# ══════════════════════════════════════════════════════════
# 1 · coste-reuniones-y-solape.xlsx
# ══════════════════════════════════════════════════════════
def build_meetings_xlsx() -> Path:
    wb = Workbook()
    ins = wb.active
    ins.title = "Instrucciones"
    instructions(
        ins,
        "Solape horario y coste de reuniones · 45 MIN CHALLENGE",
        [
            "Para qué sirve: saber en qué horas coincide todo el equipo (en invierno y en verano) y cuánto tiempo y dinero se va cada mes en rituales síncronos.",
            "1. Pestaña «Equipo»: en la fila 2 pon tu ciudad de referencia (la hora en la que hablaréis de horarios). Luego una fila por persona (hasta 8): ciudad, desfase UTC en invierno (Madrid = 1, Lisboa = 0, Bogotá = -5, Ciudad de México = -6), si su país cambia de hora en verano (Sí/No), su horario local y su coste empresa por hora.",
            "2. Pestaña «Solape»: no se toca. Cada fila es una hora de tu ciudad de referencia; verde = esa persona está en su horario. La fila resumen te da la franja común de invierno y de verano.",
            "3. Pestaña «Rituales»: una fila por reunión recurrente. Marca Sí en quien asiste, la duración, las veces al mes (semanal = 4,33; quincenal = 2,17; diaria laborable = 21,65) y la propuesta: Síncrona o Asíncrona. Si es asíncrona, los minutos por persona que cuesta (escribir y leer el hilo, ver el Loom).",
            "4. Pestañas «Escenarios» y «Dashboard»: comparan lo que gastáis hoy con la propuesta. Úsalo para decidir qué reunión quitar con datos.",
            "Ojo con el horario de verano: Europa cambia el último domingo de marzo y de octubre; Colombia no tiene horario de verano y México lo eliminó en 2022 (salvo algunas zonas fronterizas). Compruébalo en timeanddate.com/worldclock/meetingtime.html.",
            "El coste por hora del ejemplo es ilustrativo. Usa el coste empresa real de cada persona (salario + cargas, o la tarifa del contractor).",
        ],
    )

    # ── Equipo ──
    eq = wb.create_sheet("Equipo")
    eq["A1"] = "Equipo y horarios"
    eq["A1"].font = F_TITLE
    eq["A2"] = "Ciudad de referencia"
    eq["A2"].font = F_B
    eq["B2"] = "Madrid"
    eq["C2"] = "UTC invierno →"
    eq["D2"] = 1
    eq["E2"] = "Sí"
    eq["F2"] = "← cambia en verano"
    for c in ("B2", "D2", "E2"):
        eq[c].fill = FILL_IN
        eq[c].border = BOX
    header(eq, 4, ["Persona", "Rol", "Ciudad", "UTC invierno", "Cambia en verano", "Inicio (h local)", "Fin (h local)", "Coste empresa €/h"])
    for i in range(8):
        r = 5 + i
        if i < len(TEAM):
            for j, v in enumerate(TEAM[i]):
                eq.cell(row=r, column=1 + j, value=v)
        for col in range(1, 9):
            c = eq.cell(row=r, column=col)
            c.fill, c.border = FILL_IN, BOX
        eq.cell(row=r, column=8).number_format = EUR2
    eq["A13"] = "Personas"
    eq["A13"].font = F_B
    eq["B13"] = "=COUNTA(A5:A12)"
    eq["G13"] = "Media €/h"
    eq["H13"] = "=IFERROR(AVERAGE(H5:H12),0)"
    box(eq, "A13:H13", FILL_TOT)
    eq["H13"].number_format = EUR2
    eq["A15"] = "Desfase UTC: Madrid 1 · Lisboa 0 · Londres 0 · Bogotá -5 · Lima -5 · Ciudad de México -6 · Buenos Aires -3 · Nueva York -5 (cambia). Valores de invierno del hemisferio norte."
    eq["A15"].font = F_NOTE
    dv_si = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    eq.add_data_validation(dv_si)
    dv_si.add("E2")
    dv_si.add("E5:E12")
    dv_utc = DataValidation(type="decimal", operator="between", formula1="-12", formula2="14", allow_blank=True)
    eq.add_data_validation(dv_utc)
    dv_utc.add("D2")
    dv_utc.add("D5:D12")
    dv_h = DataValidation(type="whole", operator="between", formula1="0", formula2="24", allow_blank=True)
    eq.add_data_validation(dv_h)
    dv_h.add("F5:G12")
    widths(eq, [18, 20, 18, 13, 16, 15, 13, 17])
    eq.freeze_panes = "A5"

    # ── Solape ──
    so = wb.create_sheet("Solape")
    so["A1"] = "Solape horario (hora de la ciudad de referencia)"
    so["A1"].font = F_TITLE
    so["A2"] = "=\"Referencia: \"&Equipo!B2&\" · verde = en su horario · la columna «Todos» marca las horas comunes\""
    so["A2"].font = F_NOTE

    def block(top: int, summer: bool) -> tuple[int, int]:
        title = "VERANO (Europa con horario de verano)" if summer else "INVIERNO"
        so.cell(row=top, column=1, value=title).font = F_B
        hdr = top + 1
        labels = ["Hora ref."] + [f"=IF(Equipo!A{5+i}=\"\",\"—\",Equipo!A{5+i})" for i in range(8)]
        labels += [f"=IF(Equipo!A{5+i}=\"\",\"—\",\"✓ \"&LEFT(Equipo!A{5+i},FIND(\" \",Equipo!A{5+i}&\" \")-1))" for i in range(8)]
        labels += ["En horario", "Todos"]
        header(so, hdr, labels)
        so.cell(row=hdr, column=1).value = "Hora ref."
        first = hdr + 1
        for h in range(24):
            r = first + h
            so.cell(row=r, column=1, value=h).number_format = '00":00"'
            so.cell(row=r, column=1).font = F_B
            for i in range(8):
                er = 5 + i
                lc = get_column_letter(2 + i)
                if summer:
                    f = (
                        f'=IF(Equipo!$A${er}="","",MOD($A{r}-(Equipo!$D$2+IF(Equipo!$E$2="Sí",1,0))'
                        f'+(Equipo!$D${er}+IF(Equipo!$E${er}="Sí",1,0)),24))'
                    )
                else:
                    f = f'=IF(Equipo!$A${er}="","",MOD($A{r}-Equipo!$D$2+Equipo!$D${er},24))'
                c = so.cell(row=r, column=2 + i, value=f)
                c.number_format = '00":00"'
                c.fill, c.border = FILL_CALC, BOX
                a = so.cell(
                    row=r,
                    column=10 + i,
                    value=f'=IF({lc}{r}="","",IF(AND({lc}{r}>=Equipo!$F${er},{lc}{r}<Equipo!$G${er}),1,0))',
                )
                a.fill, a.border = FILL_CALC, BOX
                a.alignment = Alignment(horizontal="center")
            so.cell(row=r, column=18, value=f"=SUM(J{r}:Q{r})").border = BOX
            so.cell(row=r, column=19, value=f'=IF(AND(Equipo!$B$13>0,R{r}=Equipo!$B$13),"Todos","")').border = BOX
        last = first + 23
        # Formato condicional: verde si la persona está en horario; violeta si están todos.
        so.conditional_formatting.add(f"J{first}:Q{last}", CellIsRule(operator="equal", formula=["1"], fill=FILL_OK))
        so.conditional_formatting.add(f"B{first}:I{last}", FormulaRule(formula=[f"J{first}=1"], fill=FILL_OK))
        so.conditional_formatting.add(f"A{first}:S{last}", FormulaRule(formula=[f'$S{first}="Todos"'], fill=FILL_TOT))
        return first, last

    w_first, w_last = block(4, summer=False)
    s_first, s_last = block(w_last + 3, summer=True)
    srow = s_last + 3
    so.cell(row=srow, column=1, value="RESUMEN").font = F_B
    for k, (lab, a, b) in enumerate([("Franja común · invierno", w_first, w_last), ("Franja común · verano", s_first, s_last)]):
        r = srow + 1 + k
        so.cell(row=r, column=1, value=lab).font = F_B
        so.cell(
            row=r,
            column=2,
            value=(
                f'=IF(COUNTIF(S{a}:S{b},"Todos")=0,"Sin franja común",'
                f'TEXT(MINIFS(A{a}:A{b},S{a}:S{b},"Todos"),"00")&":00–"&TEXT(MAXIFS(A{a}:A{b},S{a}:S{b},"Todos")+1,"00")&":00")'
            ),
        )
        so.cell(row=r, column=6, value="Horas comunes").font = F_B
        so.cell(row=r, column=7, value=f'=COUNTIF(S{a}:S{b},"Todos")')
        box(so, f"A{r}:G{r}", FILL_TOT)
    so.cell(row=srow + 3, column=1, value="Si la franja no es continua (equipos muy repartidos), mira la columna «Todos» hora a hora.").font = F_NOTE
    widths(so, [10] + [9] * 8 + [8] * 8 + [10, 8])
    so.freeze_panes = "B6"
    meet_winter = f"Solape!B{srow+1}"
    meet_summer = f"Solape!B{srow+2}"
    hours_winter = f"Solape!G{srow+1}"
    hours_summer = f"Solape!G{srow+2}"

    # ── Rituales ──
    ri = wb.create_sheet("Rituales")
    ri["A1"] = "Rituales recurrentes: tiempo y coste al mes"
    ri["A1"].font = F_TITLE
    ri["A2"] = "Marca Sí en quien asiste. Semanal = 4,33 veces/mes · quincenal = 2,17 · diaria laborable = 21,65."
    ri["A2"].font = F_NOTE
    # Fila 3: coste/h de cada persona (columnas D–K) para SUMPRODUCT en horizontal.
    ri["C3"] = "€/h →"
    ri["C3"].font = F_B
    for i in range(8):
        c = ri.cell(row=3, column=4 + i, value=f"=IF(Equipo!A{5+i}=\"\",0,Equipo!H{5+i})")
        c.number_format, c.fill, c.border = EUR2, FILL_CALC, BOX
    labels = ["Ritual", "Minutos", "Veces/mes"] + [f"=IF(Equipo!A{5+i}=\"\",\"—\",LEFT(Equipo!A{5+i},FIND(\" \",Equipo!A{5+i}&\" \")-1))" for i in range(8)]
    labels += ["Asistentes", "Horas-persona/mes", "Coste/mes", "Propuesta", "Min async por persona", "Veces/mes async", "Horas-persona propuesta", "Coste propuesta", "Nota"]
    header(ri, 4, labels)
    first = 5
    n_rows = 10
    for k in range(n_rows):
        r = first + k
        if k < len(RITUALS):
            name, mins, who, freq, prop, amin, afreq, note = RITUALS[k]
            ri.cell(row=r, column=1, value=name)
            ri.cell(row=r, column=2, value=mins)
            ri.cell(row=r, column=3, value=freq)
            for i in range(8):
                ri.cell(row=r, column=4 + i, value=("Sí" if i in who else "No") if i < len(TEAM) else "No")
            ri.cell(row=r, column=15, value=prop)
            ri.cell(row=r, column=16, value=amin)
            ri.cell(row=r, column=17, value=afreq)
            ri.cell(row=r, column=20, value=note)
        for col in list(range(1, 12)) + [15, 16, 17, 20]:
            c = ri.cell(row=r, column=col)
            c.fill, c.border = FILL_IN, BOX
        ri.cell(row=r, column=12, value=f'=COUNTIF(D{r}:K{r},"Sí")')
        ri.cell(row=r, column=13, value=f"=B{r}/60*L{r}*C{r}")
        ri.cell(row=r, column=14, value=f'=B{r}/60*C{r}*SUMPRODUCT(--(D{r}:K{r}="Sí"),$D$3:$K$3)')
        ri.cell(row=r, column=18, value=f'=IF(O{r}="Asíncrona",P{r}/60*L{r}*Q{r},M{r})')
        ri.cell(row=r, column=19, value=f'=IF(O{r}="Asíncrona",P{r}/60*Q{r}*SUMPRODUCT(--(D{r}:K{r}="Sí"),$D$3:$K$3),N{r})')
        for col in (12, 13, 14, 18, 19):
            c = ri.cell(row=r, column=col)
            c.fill, c.border = FILL_CALC, BOX
        for col in (13, 18):
            ri.cell(row=r, column=col).number_format = "0.0"
        for col in (14, 19):
            ri.cell(row=r, column=col).number_format = EUR
        ri.cell(row=r, column=3).number_format = "0.00"
    last = first + n_rows - 1
    tot = last + 1
    ri.cell(row=tot, column=1, value="TOTAL")
    for col in (13, 14, 18, 19):
        L = get_column_letter(col)
        ri.cell(row=tot, column=col, value=f"=SUM({L}{first}:{L}{last})")
    box(ri, f"A{tot}:T{tot}", FILL_TOT, bold=True)
    for col in (13, 18):
        ri.cell(row=tot, column=col).number_format = "0.0"
    for col in (14, 19):
        ri.cell(row=tot, column=col).number_format = EUR
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ri.add_data_validation(dv)
    dv.add(f"D{first}:K{last}")
    dv2 = DataValidation(type="list", formula1='"Síncrona,Asíncrona"', allow_blank=True)
    ri.add_data_validation(dv2)
    dv2.add(f"O{first}:O{last}")
    ri.conditional_formatting.add(f"D{first}:K{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=FILL_OK))
    widths(ri, [24, 9, 10] + [9] * 8 + [10, 12, 12, 12, 12, 11, 13, 13, 44])
    ri.freeze_panes = "B5"

    # ── Escenarios ──
    es = wb.create_sheet("Escenarios")
    es["A1"] = "Hoy vs. propuesta"
    es["A1"].font = F_TITLE
    header(es, 3, ["Indicador", "Hoy (todo síncrono)", "Propuesta", "Diferencia", "Ahorro %"])
    rows = [
        ("Horas-persona al mes en rituales", f"Rituales!M{tot}", f"Rituales!R{tot}", "0.0"),
        ("Coste al mes en rituales", f"Rituales!N{tot}", f"Rituales!S{tot}", EUR),
        ("Horas de reunión por persona y semana", f"Rituales!M{tot}/Equipo!B13/4.33", f"Rituales!R{tot}/Equipo!B13/4.33", "0.0"),
        ("Coste al año en rituales", f"Rituales!N{tot}*12", f"Rituales!S{tot}*12", EUR),
    ]
    for k, (lab, a, b, fmt) in enumerate(rows):
        r = 4 + k
        es.cell(row=r, column=1, value=lab).font = F_B
        es.cell(row=r, column=2, value=f"={a}").number_format = fmt
        es.cell(row=r, column=3, value=f"={b}").number_format = fmt
        es.cell(row=r, column=4, value=f"=B{r}-C{r}").number_format = fmt
        es.cell(row=r, column=5, value=f"=IFERROR(D{r}/B{r},0)").number_format = PCT
        box(es, f"A{r}:E{r}", FILL_CALC)
    es["A10"] = "Lectura: si el ahorro supera el 30 %, lleva la propuesta a la semanal y pruébala 4 semanas. Mide el KR «Horas de reunión por persona y semana» en el tracker de OKR."
    es["A10"].font = F_NOTE
    widths(es, [40, 20, 16, 16, 12])

    # ── Dashboard ──
    da = wb.create_sheet("Dashboard")
    da["A1"] = "Dashboard · sistema remoto"
    da["A1"].font = F_TITLE
    da["A2"] = EJEMPLO
    da["A2"].font = F_NOTE
    kpis = [
        ("Franja común en invierno", f"={meet_winter}", None),
        ("Franja común en verano", f"={meet_summer}", None),
        ("Horas comunes invierno / verano", f'={hours_winter}&" h / "&{hours_summer}&" h"', None),
        ("Horas-persona al mes (hoy)", "=Escenarios!B4", "0.0"),
        ("Horas-persona al mes (propuesta)", "=Escenarios!C4", "0.0"),
        ("Coste al mes (hoy)", "=Escenarios!B5", EUR),
        ("Coste al mes (propuesta)", "=Escenarios!C5", EUR),
        ("Ahorro", "=Escenarios!E4", PCT),
    ]
    for k, (lab, f, fmt) in enumerate(kpis):
        r = 4 + k
        da.cell(row=r, column=1, value=lab).font = F_B
        c = da.cell(row=r, column=2, value=f)
        c.font = Font(size=13, bold=True, color=VIOLET)
        if fmt:
            c.number_format = fmt
        box(da, f"A{r}:B{r}")
    # Tabla para el gráfico
    header(da, 14, ["Ritual", "Hoy (h-persona)", "Propuesta (h-persona)"])
    for k in range(len(RITUALS)):
        r = 15 + k
        da.cell(row=r, column=1, value=f"=Rituales!A{first+k}")
        da.cell(row=r, column=2, value=f"=Rituales!M{first+k}").number_format = "0.0"
        da.cell(row=r, column=3, value=f"=Rituales!R{first+k}").number_format = "0.0"
        box(da, f"A{r}:C{r}", FILL_CALC)
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Horas-persona al mes por ritual"
    ch.y_axis.title = "h-persona/mes"
    data = Reference(da, min_col=2, min_row=14, max_col=3, max_row=14 + len(RITUALS))
    cats = Reference(da, min_col=1, min_row=15, max_row=14 + len(RITUALS))
    ch.add_data(data, titles_from_data=True)
    ch.set_categories(cats)
    ch.height, ch.width = 9, 18
    da.add_chart(ch, "E4")
    widths(da, [36, 22, 22])

    p = OUT / "coste-reuniones-y-solape.xlsx"
    wb.save(p)
    return p


# ══════════════════════════════════════════════════════════
# 2 · okr-tracker-trimestre.xlsx
# ══════════════════════════════════════════════════════════
def build_okr_xlsx() -> Path:
    wb = Workbook()
    ins = wb.active
    ins.title = "Instrucciones"
    instructions(
        ins,
        "Tracker de OKR del trimestre · 45 MIN CHALLENGE",
        [
            "Para qué sirve: medir el RESULTADO de cada objetivo (las cifras). La EJECUCIÓN (tareas hechas) la mide el rollup de la base Objetivos en Notion. Se miran juntos cada 2 semanas en la revisión de OKR.",
            "1. «Ajustes»: semanas del trimestre (13) y la semana en la que estás. Cada viernes subes la semana en 1.",
            "2. «Objetivos»: máximo 3, con una persona responsable. El progreso es la media de sus KR ponderada por el peso.",
            "3. «KR»: 2–3 por objetivo. Valor inicial (donde estabas el día 1), meta y valor actual. Peso de 1 a 3. Si el KR baja (horas de reunión, incidencias), la fórmula lo entiende: pon la meta más baja que el inicial.",
            "4. Estado automático: «En camino» si vas como mucho 10 puntos por detrás del ritmo esperado; «En riesgo» hasta 25; «Fuera de camino» a partir de ahí.",
            "Regla de un buen KR: es una cifra que puedes mirar un viernes en menos de 5 minutos y dice de dónde sale (columna Fuente).",
        ],
    )
    aj = wb.create_sheet("Ajustes")
    aj["A1"] = "Ajustes"
    aj["A1"].font = F_TITLE
    rows = [("Trimestre", "T1 2027"), ("Inicio", "11/01/2027"), ("Semanas del trimestre", 13), ("Semana actual", 6)]
    for k, (a, b) in enumerate(rows):
        r = 3 + k
        aj.cell(row=r, column=2, value=a).font = F_B
        c = aj.cell(row=r, column=3, value=b)
        c.fill, c.border = FILL_IN, BOX
    aj["B7"] = "Progreso esperado"
    aj["B7"].font = F_B
    aj["C7"] = "=IFERROR(MIN(1,C6/C5),0)"
    aj["C7"].number_format = PCT
    box(aj, "B7:C7", FILL_CALC)
    dvw = DataValidation(type="whole", operator="between", formula1="1", formula2="13", allow_blank=False)
    aj.add_data_validation(dvw)
    dvw.add("C6")
    widths(aj, [3, 26, 16])

    kr = wb.create_sheet("KR")
    kr["A1"] = "Resultados clave"
    kr["A1"].font = F_TITLE
    kr["A2"] = "Amarillo: lo actualizas cada viernes. Gris: fórmulas."
    kr["A2"].font = F_NOTE
    header(kr, 4, ["KR", "Objetivo", "Resultado clave", "Peso", "Inicial", "Meta", "Actual", "Progreso", "Esperado", "Estado", "Responsable", "Fuente del dato"])
    first, last = 5, 12
    for k, row in enumerate(KRS):
        r = first + k
        kid, oid, text, w, s, t, a, who, fmt, src = row
        vals = [kid, oid, text, w, s, t, a]
        for j, v in enumerate(vals):
            c = kr.cell(row=r, column=1 + j, value=v)
            c.fill, c.border = FILL_IN, BOX
        nf = {"pct": PCT, "eur": EUR, "num": "0.0"}[fmt]
        for col in (5, 6, 7):
            kr.cell(row=r, column=col).number_format = nf
        kr.cell(row=r, column=8, value=f"=IFERROR(MAX(0,MIN(1,(G{r}-E{r})/(F{r}-E{r}))),0)").number_format = PCT
        kr.cell(row=r, column=9, value="=Ajustes!$C$7").number_format = PCT
        kr.cell(row=r, column=10, value=f'=IF(H{r}>=I{r}-0.1,"En camino",IF(H{r}>=I{r}-0.25,"En riesgo","Fuera de camino"))')
        for col in (8, 9, 10):
            c = kr.cell(row=r, column=col)
            c.fill, c.border = FILL_CALC, BOX
        kr.cell(row=r, column=11, value=who).border = BOX
        kr.cell(row=r, column=12, value=src).border = BOX
        kr.cell(row=r, column=11).fill = FILL_IN
        kr.cell(row=r, column=12).fill = FILL_IN
    for col, cl in ((10, "J"),):
        rng = f"{cl}{first}:{cl}{last}"
        kr.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"En camino"'], fill=FILL_OK))
        kr.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"En riesgo"'], fill=FILL_WARN))
        kr.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Fuera de camino"'], fill=FILL_BAD))
    tot = last + 1
    kr.cell(row=tot, column=1, value="TOTAL")
    kr.cell(row=tot, column=4, value=f"=SUM(D{first}:D{last})")
    kr.cell(row=tot, column=8, value=f"=IFERROR(SUMPRODUCT(D{first}:D{last},H{first}:H{last})/D{tot},0)").number_format = PCT
    kr.cell(row=tot, column=9, value="=Ajustes!$C$7").number_format = PCT
    kr.cell(row=tot, column=10, value=f'=COUNTIF(J{first}:J{last},"En camino")&" de "&COUNTA(A{first}:A{last})&" en camino"')
    box(kr, f"A{tot}:L{tot}", FILL_TOT, bold=True)
    dvo = DataValidation(type="list", formula1="=Objetivos!$A$5:$A$7", allow_blank=False)
    kr.add_data_validation(dvo)
    dvo.add(f"B{first}:B{last}")
    dvp = DataValidation(type="whole", operator="between", formula1="1", formula2="3")
    kr.add_data_validation(dvp)
    dvp.add(f"D{first}:D{last}")
    widths(kr, [8, 9, 40, 7, 11, 11, 11, 10, 10, 16, 16, 36])
    kr.freeze_panes = "D5"

    ob = wb.create_sheet("Objetivos")
    ob["A1"] = "Objetivos del trimestre"
    ob["A1"].font = F_TITLE
    header(ob, 4, ["ID", "Objetivo", "Responsable", "Progreso ponderado", "Esperado", "Estado", "Nº de KR"])
    for k, (oid, text, who) in enumerate(OBJECTIVES):
        r = 5 + k
        for j, v in enumerate((oid, text, who)):
            c = ob.cell(row=r, column=1 + j, value=v)
            c.fill, c.border = FILL_IN, BOX
        ob.cell(row=r, column=4, value=f"=IFERROR(SUMPRODUCT((KR!$B${first}:$B${last}=A{r})*KR!$D${first}:$D${last}*KR!$H${first}:$H${last})/SUMIF(KR!$B${first}:$B${last},A{r},KR!$D${first}:$D${last}),0)").number_format = PCT
        ob.cell(row=r, column=5, value="=Ajustes!$C$7").number_format = PCT
        ob.cell(row=r, column=6, value=f'=IF(D{r}>=E{r}-0.1,"En camino",IF(D{r}>=E{r}-0.25,"En riesgo","Fuera de camino"))')
        ob.cell(row=r, column=7, value=f"=COUNTIF(KR!$B${first}:$B${last},A{r})")
        for col in (4, 5, 6, 7):
            c = ob.cell(row=r, column=col)
            c.fill, c.border = FILL_CALC, BOX
    rng = "F5:F7"
    ob.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"En camino"'], fill=FILL_OK))
    ob.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"En riesgo"'], fill=FILL_WARN))
    ob.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Fuera de camino"'], fill=FILL_BAD))
    widths(ob, [6, 46, 18, 18, 11, 16, 9])

    da = wb.create_sheet("Dashboard")
    da["A1"] = "Dashboard de OKR"
    da["A1"].font = F_TITLE
    da["A2"] = EJEMPLO
    da["A2"].font = F_NOTE
    da["A4"] = "Semana"
    da["B4"] = '=Ajustes!C6&" de "&Ajustes!C5'
    da["A5"] = "Progreso global ponderado"
    da["B5"] = f"=KR!H{tot}"
    da["B5"].number_format = PCT
    da["A6"] = "KR en camino"
    da["B6"] = f"=KR!J{tot}"
    for r in (4, 5, 6):
        da.cell(row=r, column=1).font = F_B
        da.cell(row=r, column=2).font = Font(size=13, bold=True, color=VIOLET)
    header(da, 8, ["KR", "Progreso", "Esperado"])
    for k in range(len(KRS)):
        r = 9 + k
        da.cell(row=r, column=1, value=f"=KR!A{first+k}")
        da.cell(row=r, column=2, value=f"=KR!H{first+k}").number_format = PCT
        da.cell(row=r, column=3, value=f"=KR!I{first+k}").number_format = PCT
        box(da, f"A{r}:C{r}", FILL_CALC)
    ch = BarChart()
    ch.title = "Progreso de cada KR vs. ritmo esperado"
    ch.y_axis.number_format = "0%"
    ch.y_axis.scaling.min = 0
    ch.y_axis.scaling.max = 1
    data = Reference(da, min_col=2, min_row=8, max_col=3, max_row=8 + len(KRS))
    cats = Reference(da, min_col=1, min_row=9, max_row=8 + len(KRS))
    ch.add_data(data, titles_from_data=True)
    ch.set_categories(cats)
    ch.height, ch.width = 9, 18
    da.add_chart(ch, "E4")
    widths(da, [28, 14, 12])

    p = OUT / "okr-tracker-trimestre.xlsx"
    wb.save(p)
    return p


# ══════════════════════════════════════════════════════════
# 3 · ruta-norte-os-notion.zip
# ══════════════════════════════════════════════════════════
TASKS = [
    ("Propuesta Islandia · familia Ortega (10 días)", "En curso", "Camila Rojas", "2027-01-14", "Islandia 2027", "Alta", OBJECTIVES[0][1], "Cliente"),
    ("Reservar 4×4 y cabañas · Islandia", "Por hacer", "Duarte Silva", "2027-01-18", "Islandia 2027", "Alta", OBJECTIVES[0][1], "Reunión"),
    ("Itinerario Japón primavera · v2", "En revisión", "Andrés Pineda", "2027-01-15", "Japón primavera", "Media", OBJECTIVES[0][1], "Planificación"),
    ("Cerrar cupo de ryokan en Kioto", "Por hacer", "Duarte Silva", "2027-01-22", "Japón primavera", "Alta", OBJECTIVES[0][1], "Planificación"),
    ("Plantilla de propuesta en 48 h", "Hecho", "Camila Rojas", "2027-01-12", "Operaciones", "Media", OBJECTIVES[0][1], "Reunión"),
    ("Seguimiento de 12 propuestas abiertas", "En curso", "Mariana Gómez", "2027-01-16", "Operaciones", "Alta", OBJECTIVES[0][1], "Slack"),
    ("Mover stand-up diario a check-in en hilo", "Hecho", "Duarte Silva", "2027-01-11", "Operaciones", "Media", OBJECTIVES[1][1], "Reunión"),
    ("Escribir sección «Ausencias» del manual", "En curso", "Lucía Marín", "2027-01-15", "Operaciones", "Media", OBJECTIVES[1][1], "Planificación"),
    ("FAQ de #ayuda → manual (10 preguntas)", "Por hacer", "Íñigo Larra", "2027-01-20", "Operaciones", "Baja", OBJECTIVES[1][1], "Slack"),
    ("Guardia rotativa de #urgente · enero", "Hecho", "Mariana Gómez", "2027-01-08", "Operaciones", "Alta", OBJECTIVES[1][1], "Reunión"),
    ("Configurar aviso de decisiones en Slack", "Por hacer", "Duarte Silva", "2027-01-13", "Operaciones", "Media", OBJECTIVES[1][1], "Planificación"),
    ("Encuesta post-viaje con NPS", "En curso", "Mariana Gómez", "2027-01-19", "Web y marca", "Media", OBJECTIVES[2][1], "Planificación"),
    ("Newsletter «Vuelve con nosotros» · enero", "Por hacer", "Íñigo Larra", "2027-01-21", "Web y marca", "Media", OBJECTIVES[2][1], "Planificación"),
    ("Llamar a 15 clientes de 2026", "Por hacer", "Mariana Gómez", "2027-01-29", "Web y marca", "Baja", OBJECTIVES[2][1], "Reunión"),
    ("Página de testimonios con permiso firmado", "Por hacer", "Íñigo Larra", "2027-02-05", "Web y marca", "Baja", OBJECTIVES[2][1], "Planificación"),
    ("Revisar anticipo de reserva (30 % → 40 %)", "Hecho", "Lucía Marín", "2027-01-13", "Operaciones", "Alta", OBJECTIVES[0][1], "Reunión"),
]

MEETINGS = [
    ("Semanal · 12 ene. 2027", "2027-01-12", "Semanal", "Todo el equipo", "Anticipo de reserva al 40 % desde febrero", "3 tareas creadas (Origen = Reunión)", "Hecha"),
    ("Revisión de OKR · 14 ene. 2027", "2027-01-14", "Revisión OKR", "Lucía, Duarte, Mariana", "KR1.2 en riesgo: plan de seguimiento", "Seguimiento de 12 propuestas abiertas", "Hecha"),
    ("Semanal · 19 ene. 2027", "2027-01-19", "Semanal", "Todo el equipo", "", "", "Agenda abierta"),
    ("Retro de enero", "2027-01-28", "Retro", "Todo el equipo", "", "", "Programada"),
]

DECISIONS = [
    ("Pasamos el anticipo de reserva del 30 % al 40 %", "Decidida", "Lucía Marín", "Duarte Silva; Mariana Gómez", "2027-01-12",
     "Tres cancelaciones en noviembre con proveedores ya pagados.", "A) 30 % con seguro · B) 40 % · C) 50 % solo en viajes > 8.000 €",
     "B: el 40 % cubre los depósitos de proveedores en el 90 % de los viajes.", "Revisar el 15 abr. 2027: tasa de cierre y cancelaciones"),
    ("El stand-up diario pasa a check-in semanal en hilo", "Decidida", "Duarte Silva", "Todo el equipo", "2027-01-11",
     "6 personas en 4 husos; el stand-up cae a las 8:15 en México.", "A) Mantener · B) 3 días/semana · C) Hilo los lunes + Loom",
     "C: ahorra unas 28 h-persona al mes según la hoja de rituales.", "Revisar el 12 feb. 2027: KR2.2 y encuesta al equipo"),
    ("Guardia rotativa para #urgente", "Propuesta", "Lucía Marín", "Mariana Gómez; Camila Rojas", "2027-01-19",
     "Clientes en viaje escriben fuera del horario de Madrid.", "A) Guardia semanal rotativa · B) Proveedor externo 24 h",
     "", ""),
]

RITUALES_CSV = [
    ("Check-in semanal", "Asíncrono · hilo de Slack", "Lunes 9:00 (hora local de cada persona)", "10 min", "#general", "Duarte Silva", "Lo hecho · lo próximo · lo que me bloquea"),
    ("Agenda de la semanal", "Asíncrono · Notion", "Lunes hasta las 18:00 Madrid", "5 min", "Reuniones", "Lucía Marín", "Máx. 3 temas con decisión pedida"),
    ("Semanal Ruta Norte", "Síncrono · videollamada", "Martes 16:15–16:45 Madrid", "30 min", "Reuniones", "Lucía Marín", "Plantilla «Semanal»"),
    ("Revisión de OKR", "Síncrono · videollamada", "Jueves alternos 16:00 Madrid", "45 min", "okr-tracker-trimestre.xlsx", "Lucía Marín", "Estado de cada KR y una acción por KR en riesgo"),
    ("Demo del viernes", "Asíncrono · Loom", "Viernes antes de las 14:00 local", "3 min", "#general", "Íñigo Larra", "Qué he terminado y cómo se usa"),
    ("Retro mensual", "Síncrono · videollamada", "Último jueves, 16:00 Madrid", "60 min", "Reuniones", "Duarte Silva", "Qué mantener · qué dejar · qué probar"),
    ("Café virtual", "Síncrono · opcional", "Miércoles alternos 17:00 Madrid", "20 min", "#cafe", "Mariana Gómez", "Sin agenda; cámara opcional"),
]

HOME_MD = f"""# Ruta Norte OS

> {EJEMPLO}
> Página de inicio del sistema. Fíjala en #general de Slack.

**Regla de oro:** en Slack se habla; en Notion queda.

## Dónde está cada cosa
- **Tareas**: base de datos «Tareas». Una persona responsable y una fecha por tarea.
- **Objetivos**: base «Objetivos» (rollup de progreso) + hoja okr-tracker-trimestre.xlsx (cifras).
- **Reuniones**: base «Reuniones», con la plantilla «Semanal».
- **Decisiones**: base «Decisiones». Al pasar a «Decidida», avisa sola en #decisiones.
- **Rituales**: base «Rituales». Qué, cuándo, quién y con qué plantilla.
- **Cómo trabajamos**: el manual del equipo.

## Franja de solape (hora de Madrid)
- Invierno: 16:00–18:00 · Verano: 17:00–18:00
- Madrid 16:00 = Lisboa 15:00 = Bogotá 10:00 = Ciudad de México 9:00 (invierno)

## Después de importar (5 minutos)
1. Tareas → «Responsable»: Editar propiedad → Tipo → Persona.
2. Tareas → «Objetivo»: Editar propiedad → Tipo → Relación → Objetivos.
3. Objetivos → añade la propiedad «Progreso»: Rollup → Tareas → Estado → Porcentaje por grupo → Hecho → Barra.
4. Decisiones → Automatizaciones → «Estado» es «Decidida» → Enviar notificación de Slack → #decisiones.
5. Crea las vistas de Tareas: Tablero (por Estado, subgrupo Responsable), Mis tareas, Esta semana, Vencidas y Urgentes.
"""

MANUAL_MD = """# Cómo trabajamos en Ruta Norte

> EJEMPLO para adaptar. Lo laboral es orientativo: confírmalo con tu asesoría.

## Principios
1. Asíncrono por defecto. Síncrono solo para decidir lo que no se decide por escrito.
2. Escribe para quien no estaba. Cada acta, decisión y tarea se entiende sin contexto.
3. Un dueño por cosa. Si son dos, no es de nadie.
4. En Slack se habla; en Notion queda.

## Husos y horarios
| Persona | Ciudad | Horario local | En hora de Madrid (invierno) |
|---|---|---|---|
| Lucía Marín | Madrid | 9:00–18:00 | 9:00–18:00 |
| Íñigo Larra | Madrid | 9:00–18:00 | 9:00–18:00 |
| Duarte Silva | Lisboa | 9:00–18:00 | 10:00–19:00 |
| Camila Rojas | Bogotá | 9:00–18:00 | 15:00–24:00 |
| Andrés Pineda | Bogotá | 9:00–18:00 | 15:00–24:00 |
| Mariana Gómez | Ciudad de México | 9:00–18:00 | 16:00–1:00 |

Franja de solape: 16:00–18:00 Madrid en invierno; 17:00–18:00 en verano.

## Carta de comunicación
| Canal | Para qué | Respuesta esperada |
|---|---|---|
| Slack · canal | Dudas y avisos del día a día | Mismo día laborable |
| Slack · mención | Necesitas a alguien concreto | 4 horas laborables |
| Slack · #urgente | Cliente en viaje con un problema real | 30 minutos (guardia) |
| Notion · comentario | Feedback sobre un documento o tarea | 48 horas |
| Loom | Algo de más de 5 líneas | Antes de la siguiente semanal |
| Email | Clientes y proveedores | 24 horas |

## Reuniones
- Una semanal de 30 min en la franja de solape, con agenda 24 h antes. Sin agenda, se cancela.
- Toda reunión deja acta en «Reuniones»: decisiones y acciones. Cada acción es una tarea.

## Decisiones
- Base «Decisiones»: quién decide (una persona), quién aporta, contexto, opciones, decisión y fecha de revisión.

## Ausencias
- Vacaciones: con 15 días de antelación en la base «Ausencias» (o el calendario compartido) y estado de Slack.
- Enfermedad: aviso en #general antes de tu hora de inicio; traspasa lo urgente a quien te cubre.

## Desconexión
- Fuera de tu horario no se espera respuesta. Usa «Programar envío» y el horario de notificaciones de Slack.

## Altas y bajas
- Alta: cuenta de Slack y Notion, manual leído, buddy asignado, primera tarea en 48 h.
- Baja: accesos retirados el último día, tareas reasignadas, propiedad de páginas transferida.
"""


def csv_text(header_row: list[str], rows: list[tuple]) -> str:
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(header_row)
    for r in rows:
        w.writerow(r)
    return buf.getvalue()


def build_notion_zip() -> Path:
    p = OUT / "ruta-norte-os-notion.zip"
    files = {
        "Ruta Norte OS.md": HOME_MD,
        "Cómo trabajamos.md": MANUAL_MD,
        "Tareas.csv": csv_text(["Nombre", "Estado", "Responsable", "Fecha límite", "Proyecto", "Prioridad", "Objetivo", "Origen"], TASKS),
        "Objetivos.csv": csv_text(
            ["Objetivo", "Trimestre", "Responsable", "KR (cifras en la hoja)"],
            [
                (o[1], "T1 2027", o[2], "; ".join(f"{k[0]} {k[2]}" for k in KRS if k[1] == o[0]))
                for o in OBJECTIVES
            ],
        ),
        "Reuniones.csv": csv_text(["Nombre", "Fecha", "Tipo", "Asistentes", "Decisiones", "Acciones", "Estado"], MEETINGS),
        "Decisiones.csv": csv_text(
            ["Título", "Estado", "Quién decide", "Quién aporta", "Fecha", "Contexto", "Opciones", "Decisión y por qué", "Revisión"], DECISIONS
        ),
        "Rituales.csv": csv_text(["Ritual", "Formato", "Cuándo", "Duración", "Dónde", "Dueño", "Plantilla"], RITUALES_CSV),
    }
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in files.items():
            # BOM en los CSV para que Excel también los abra bien con tildes.
            data = ("﻿" + text) if name.endswith(".csv") else text
            z.writestr(f"Ruta Norte OS/{name}", data.encode("utf-8"))
    return p


# ══════════════════════════════════════════════════════════
# 4 · manual-como-trabajamos.docx
# ══════════════════════════════════════════════════════════
def shade(cell, hex_fill: str) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_fill)
    tcPr.append(shd)


def table(doc, head: list[str], rows: list[list[str]]):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(c, VIOLET)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = v
    for row in t.rows:
        for c in row.cells:
            for par in c.paragraphs:
                for run in par.runs:
                    run.font.size = Pt(9.5)
    doc.add_paragraph()
    return t


def build_manual_docx() -> Path:
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    h = doc.add_heading("Cómo trabajamos en [Ruta Norte]", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    r = p.add_run(
        "Manual del equipo · versión 1.0 · [fecha] · dueña: [Lucía Marín]\n"
        + EJEMPLO
        + " Sustituye todo lo que está entre [corchetes]. Las secciones laborales son orientativas: "
        "no son asesoramiento legal; confírmalas con tu asesoría laboral en cada país."
    )
    r.italic = True
    r.font.size = Pt(9)

    doc.add_heading("1. Para qué sirve este manual", 1)
    doc.add_paragraph(
        "Responde una vez, por escrito, lo que en un equipo remoto se pregunta cada semana: cuándo coincidimos, dónde va cada cosa, "
        "en cuánto tiempo se responde, cómo se decide y qué pasa cuando alguien se va de vacaciones. Si una pregunta se repite dos veces "
        "en #ayuda, la respuesta entra aquí."
    )

    doc.add_heading("2. Principios", 1)
    for t_ in [
        "Asíncrono por defecto. Lo síncrono se reserva para decidir lo que no se decide por escrito y para cuidar al equipo.",
        "Escribe para quien no estaba: cada acta, decisión y tarea se entiende sin contexto previo.",
        "Un dueño por cosa. Si una tarea o decisión tiene dos dueños, no tiene ninguno.",
        "En Slack se habla; en Notion queda. Lo que se decide en Slack se registra en «Decisiones» ese mismo día.",
        "Respetamos el horario de cada persona: nadie espera respuesta fuera de su jornada.",
    ]:
        doc.add_paragraph(t_, style="List Number")

    doc.add_heading("3. Husos horarios y franja de solape", 1)
    table(
        doc,
        ["Persona", "Rol", "Ciudad", "UTC (inv./ver.)", "Horario local", "En hora de Madrid (invierno)"],
        [
            ["Lucía Marín", "Dirección", "Madrid", "+1 / +2", "9:00–18:00", "9:00–18:00"],
            ["Íñigo Larra", "Marketing", "Madrid", "+1 / +2", "9:00–18:00", "9:00–18:00"],
            ["Duarte Silva", "Operaciones", "Lisboa", "0 / +1", "9:00–18:00", "10:00–19:00"],
            ["Camila Rojas", "Diseño de viajes", "Bogotá", "−5", "9:00–18:00", "15:00–24:00"],
            ["Andrés Pineda", "Diseño de viajes", "Bogotá", "−5", "9:00–18:00", "15:00–24:00"],
            ["Mariana Gómez", "Ventas y atención", "Ciudad de México", "−6", "9:00–18:00", "16:00–1:00"],
        ],
    )
    doc.add_paragraph(
        "Franja común: 16:00–18:00 (Madrid) en invierno y 17:00–18:00 en verano, porque Europa adelanta la hora y Colombia y México no. "
        "La semana anterior a cada cambio de hora (último domingo de marzo y de octubre) revisamos la hora de la semanal. "
        "La hoja coste-reuniones-y-solape.xlsx lo calcula si cambia el equipo."
    )

    doc.add_heading("4. Dónde va cada cosa", 1)
    table(
        doc,
        ["Pieza", "Dónde vive", "Dueño", "Regla"],
        [
            ["Tareas", "Notion · Tareas", "Quien la tiene asignada", "Una persona, una fecha, un estado"],
            ["Objetivos y KR", "Notion · Objetivos + hoja de OKR", "Responsable de cada objetivo", "Máx. 3 objetivos; KR con fuente del dato"],
            ["Reuniones", "Notion · Reuniones", "Quien convoca", "Agenda 24 h antes; acta con decisiones y acciones"],
            ["Decisiones", "Notion · Decisiones", "Quien decide (D)", "Se registran el mismo día; fecha de revisión"],
            ["Documentación", "Notion · Cómo trabajamos y wiki", "Dirección", "Se revisa cada trimestre"],
            ["Conversación", "Slack", "Todo el equipo", "En hilos; nada importante solo en Slack"],
            ["Explicaciones largas", "Loom", "Quien explica", "Más de 5 líneas → vídeo de menos de 5 min"],
            ["Avisos automáticos", "Notion → Slack / Zapier", "Operaciones", "Se prueban con un caso real"],
        ],
    )

    doc.add_heading("5. Carta de comunicación", 1)
    table(
        doc,
        ["Canal", "Para qué", "Respuesta esperada", "Ejemplo"],
        [
            ["Slack · mensaje en canal", "Dudas y avisos del día a día", "Mismo día laborable", "«¿Alguien tiene el contacto del guía de Akureyri?»"],
            ["Slack · mención @persona", "Necesitas a alguien concreto", "4 horas laborables", "«@Duarte ¿confirmas el 4×4 antes del jueves?»"],
            ["Slack · #urgente", "Cliente en viaje con un problema real", "30 min (guardia rotativa)", "Vuelo cancelado, traslado no aparece"],
            ["Notion · comentario", "Feedback sobre un documento o tarea", "48 horas", "Revisión del itinerario de Japón"],
            ["Loom", "Explicar algo de más de 5 líneas", "Antes de la siguiente semanal", "Cómo usar la nueva plantilla de propuesta"],
            ["Email", "Clientes y proveedores externos", "24 horas", "Confirmaciones de reserva"],
            ["Videollamada", "Decidir algo bloqueado o conversación difícil", "Se agenda en la franja de solape", "Feedback de desempeño"],
        ],
    )
    doc.add_paragraph("Estados de Slack: «En una llamada», «Concentrado (respondo a las 15:00)», «De vacaciones hasta el [fecha]». Pon tu horario en Preferencias → Notificaciones.")

    doc.add_heading("6. Reuniones", 1)
    for t_ in [
        "Una semanal síncrona: martes 16:15–16:45 (Madrid) = 15:15 Lisboa = 10:15 Bogotá = 9:15 Ciudad de México.",
        "La agenda se cierra el lunes a las 18:00 (Madrid). Si está vacía, la reunión se cancela y nadie se ofende.",
        "Máximo 3 temas, cada uno con la decisión que se pide. Las actualizaciones de estado van en el check-in asíncrono, no en la reunión.",
        "Acta en Notion con la plantilla: decisiones (se copian en «Decisiones») y acciones (cada una, tarea con responsable, fecha y Origen = Reunión).",
        "Se graba solo si alguien no puede estar y lo pide; la grabación caduca a los 30 días.",
    ]:
        doc.add_paragraph(t_, style="List Bullet")

    doc.add_heading("7. Cómo decidimos", 1)
    doc.add_paragraph(
        "Usamos un formato tipo DACI simplificado: una persona decide (D), 1–3 personas aportan (A) y se informa a quien corresponda. "
        "Toda decisión que afecte a clientes, precios, proveedores o a más de una persona del equipo se registra en «Decisiones» con: "
        "contexto (3 líneas), opciones con su contra, decisión y por qué, y cómo sabremos si fue buena (señal y fecha de revisión)."
    )

    doc.add_heading("8. Documentación", 1)
    for t_ in [
        "Si respondes la misma pregunta dos veces, escríbela en el manual o en la wiki y responde con el enlace.",
        "Cada página tiene dueño y fecha de última revisión. Las páginas sin revisar en 6 meses se marcan como «Por revisar».",
        "Nombres de páginas con verbo: «Cómo emitir una propuesta», no «Propuestas».",
    ]:
        doc.add_paragraph(t_, style="List Bullet")

    doc.add_heading("9. Ausencias y vacaciones", 1)
    for t_ in [
        "Vacaciones: con [15] días de antelación en [el calendario compartido / la base Ausencias], con persona que te cubre.",
        "Enfermedad o imprevisto: aviso en #general antes de tu hora de inicio. Lo urgente se traspasa a quien te cubre.",
        "Antes de irte: estado de Slack con la fecha de vuelta y respuesta automática en el email.",
        "Festivos: cada persona libra los de su país. El calendario compartido tiene los festivos de España, Portugal, Colombia y México.",
    ]:
        doc.add_paragraph(t_, style="List Bullet")

    doc.add_heading("10. Desconexión, teletrabajo y registro de jornada (orientativo)", 1)
    doc.add_paragraph(
        "Esta sección resume obligaciones habituales para que sepas qué preguntar. No es asesoramiento legal ni laboral: depende del país "
        "y del tipo de relación (persona empleada, contractor, empleada a través de un EOR). Confírmala con tu asesoría laboral."
    )
    table(
        doc,
        ["País", "Qué mirar", "Fuente oficial"],
        [
            ["España", "Acuerdo de trabajo a distancia por escrito y compensación de gastos (Ley 10/2021); derecho a la desconexión digital con política interna (art. 88 LOPDGDD); registro diario de jornada (art. 34.9 ET, introducido por el RDL 8/2019).",
             "boe.es · BOE-A-2021-11472 · BOE-A-2018-16673 · BOE-A-2019-3481"],
            ["Portugal", "Régimen de teletrabajo del Código do Trabalho y deber del empleador de abstenerse de contactar fuera del horario (Lei n.º 83/2021).", "diariodarepublica.pt (verificar la versión vigente)"],
            ["Colombia", "Desconexión laboral (Ley 2191 de 2022) y modalidades de trabajo en casa, remoto y teletrabajo.", "funcionpublica.gov.co · gestor normativo (verificar)"],
            ["México", "Teletrabajo en la Ley Federal del Trabajo (capítulo XII Bis) y NOM-037-STPS-2023.", "dof.gob.mx (verificar)"],
        ],
    )
    doc.add_paragraph(
        "Si las personas fuera de España trabajan como contractors, estas normas no se les aplican igual: no fijes su horario ni les "
        "exijas disponibilidad como a una plantilla. Lo ves en el challenge «Contrata talento internacional sin abrir una oficina»."
    )

    doc.add_heading("11. Seguridad y accesos", 1)
    for t_ in [
        "Verificación en dos pasos obligatoria en Google, Slack, Notion y Zapier.",
        "Colaboradores externos: invitados en Notion (solo las páginas que necesitan; hasta 10 en el plan Free) y, en los planes de pago de Slack, canales compartidos o invitados de un solo canal; nunca miembros.",
        "Datos de clientes (pasaportes, pagos): nunca en Slack. Solo en [herramienta o carpeta segura], con acceso mínimo. Cumple el RGPD.",
        "Contraseñas en un gestor de contraseñas del equipo, nunca en páginas de Notion.",
    ]:
        doc.add_paragraph(t_, style="List Bullet")

    doc.add_heading("12. Altas y bajas", 1)
    table(
        doc,
        ["Momento", "Alta", "Baja"],
        [
            ["Antes del día 1 / último día", "Cuentas de Slack y Notion, email, gestor de contraseñas", "Retirar accesos el último día, a su hora de salida"],
            ["Día 1", "Lectura de este manual, buddy asignado, presentación en #general", "Reasignar tareas abiertas y transferir propiedad de páginas"],
            ["Semana 1", "Primera tarea pequeña terminada y un Loom de presentación", "Archivar sus canales de proyecto y actualizar «Equipo»"],
            ["Mes 1", "Revisión de 30 días con su responsable", "Revisar automatizaciones creadas por la persona (dejan de funcionar)"],
        ],
    )

    doc.add_heading("13. Cómo se cambia este manual", 1)
    doc.add_paragraph(
        "Cualquiera puede proponer un cambio como comentario en la página de Notion. La dueña lo aprueba o lo lleva a la semanal. "
        "Se revisa entero cada trimestre, en la retro."
    )
    pth = OUT / "manual-como-trabajamos.docx"
    doc.save(pth)
    return pth


# ══════════════════════════════════════════════════════════
# 5 · sop-rituales-y-automatizaciones.pdf
# ══════════════════════════════════════════════════════════
def pdf_fonts() -> tuple[str, str, str]:
    """Fuente con flechas y casillas (→ ≠ ☐). Si no está, Helvetica y se sustituyen."""
    from reportlab.pdfbase import pdfmetrics
    from reportlab.pdfbase.ttfonts import TTFont

    candidates = [
        ("/System/Library/Fonts/Supplemental/Arial Unicode.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"),
        ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    ]
    for reg, bold in candidates:
        if Path(reg).exists() and Path(bold).exists():
            pdfmetrics.registerFont(TTFont("AXR", reg))
            pdfmetrics.registerFont(TTFont("AXR-Bold", bold))
            pdfmetrics.registerFontFamily("AXR", normal="AXR", bold="AXR-Bold", italic="AXR", boldItalic="AXR-Bold")
            return "AXR", "AXR-Bold", "Courier"
    return "Helvetica", "Helvetica-Bold", "Courier"


def build_sop_pdf() -> Path:
    pth = OUT / "sop-rituales-y-automatizaciones.pdf"
    ss = getSampleStyleSheet()
    FN, FB, FM = pdf_fonts()
    H1 = ParagraphStyle("H1", parent=ss["Heading1"], fontName=FB, fontSize=17, textColor=colors.HexColor("#" + INK), spaceAfter=6)
    H2 = ParagraphStyle("H2", parent=ss["Heading2"], fontName=FB, fontSize=12.5, textColor=colors.HexColor("#" + VIOLET), spaceBefore=10, spaceAfter=4)
    B = ParagraphStyle("B", parent=ss["BodyText"], fontName=FN, fontSize=9.2, leading=12.5, alignment=TA_LEFT)
    S = ParagraphStyle("S", parent=B, fontSize=8, textColor=colors.HexColor("#6C6880"))
    C = ParagraphStyle("C", parent=B, fontName="Courier", fontSize=8, leading=10.5, backColor=colors.HexColor("#F1F0F6"), borderPadding=4)

    def safe(x: str) -> str:
        if FN != "Helvetica":
            return x
        return x.replace("→", "->").replace("≠", "!=").replace("☐", "[ ]").replace("✓", "OK")

    def tbl(head, rows, widths_mm):
        data = [[Paragraph(f"<b>{safe(h)}</b>", ParagraphStyle("th", parent=B, textColor=colors.white)) for h in head]]
        data += [[Paragraph(safe(str(c)), B) for c in r] for r in rows]
        t = Table(data, colWidths=[w * mm for w in widths_mm], repeatRows=1)
        t.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#" + VIOLET)),
                    ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6E6")),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#FAF9FE")]),
                ]
            )
        )
        return t

    story = [
        Paragraph("SOP · Rituales y automatizaciones de un equipo remoto", H1),
        Paragraph(EJEMPLO + " Configuración comprobada el 2 dic. 2026; los menús de las herramientas pueden cambiar de nombre.", S),
        Spacer(1, 6),
        Paragraph("1. Calendario de rituales", H2),
        tbl(
            ["Ritual", "Formato", "Cuándo (Madrid)", "Duración", "Dueño", "Salida"],
            [
                ["Check-in semanal", "Asíncrono · hilo Slack", "Lunes 9:00 local", "10 min", "Duarte", "Bloqueos visibles antes de la semanal"],
                ["Agenda de la semanal", "Asíncrono · Notion", "Lunes hasta 18:00", "5 min", "Lucía", "Máx. 3 temas o cancelación"],
                ["Semanal", "Síncrono · vídeo", "Martes 16:15–16:45", "30 min", "Lucía", "Acta, decisiones y tareas"],
                ["Revisión de OKR", "Síncrono · vídeo", "Jueves alternos 16:00", "45 min", "Lucía", "Estado de KR y una acción por KR en riesgo"],
                ["Demo del viernes", "Asíncrono · Loom", "Viernes antes de 14:00 local", "3 min", "Íñigo", "Trabajo terminado visible"],
                ["Retro mensual", "Síncrono · vídeo", "Último jueves 16:00", "60 min", "Duarte", "1 cosa a mantener, dejar y probar"],
                ["Café virtual", "Síncrono · opcional", "Miércoles alternos 17:00", "20 min", "Mariana", "Equipo que se conoce"],
            ],
            [28, 30, 30, 19, 16, 51],
        ),
        Paragraph("En verano (horario de verano europeo) la franja común se queda en 17:00–18:00 Madrid: la semanal pasa a las 17:00 y la revisión de OKR, a asíncrona con comentarios en la hoja.", S),
        Paragraph("2. Recordatorios de Slack (/remind)", H2),
        Paragraph("Funcionan en el plan gratuito. Escribe cada uno como un mensaje en el canal. Con <b>/remind list</b> ves y borras los activos.", B),
        Paragraph(
            '/remind #general "Check-in semanal: responde EN EL HILO con 1) lo hecho 2) lo próximo 3) lo que te bloquea." every Monday at 9:00<br/>'
            '/remind #general "Agenda de la semanal: añade tus temas en Notion antes de las 18:00 (Madrid)." every Monday at 15:00<br/>'
            '/remind #general "Demo del viernes: un Loom de 3 min con lo que has terminado." every Friday at 12:00<br/>'
            '/remind #general "Cambio de hora el domingo: revisad la hora de la semanal." on March 22<br/>',
            C,
        ),
        Paragraph("La hora del /remind es la de la zona horaria de quien lo crea. Créalos desde la cuenta de la persona de Madrid.", S),
        Paragraph("3. Automatización · Decisiones → #decisiones (Notion)", H2),
        tbl(
            ["Paso", "Dónde", "Qué pones"],
            [
                ["1", "Notion · base Decisiones", "Icono del rayo (Automatizaciones) → Nueva automatización"],
                ["2", "Desencadenante", "Propiedad «Estado» → es «Decidida»"],
                ["3", "Acción", "Enviar notificación de Slack a → conecta el espacio → canal #decisiones"],
                ["4", "Prueba", "Pasa una decisión a «Decidida» y comprueba el mensaje en #decisiones"],
            ],
            [14, 50, 110],
        ),
        Paragraph("Se puede crear en el plan Free de Notion (es la única acción de automatización de base de datos que lo permite). Solo la puede editar quien la creó: créala con una cuenta de equipo, no personal.", S),
        Paragraph("4. Automatización · Tarea urgente → #urgente (Zapier)", H2),
        tbl(
            ["Paso", "Dónde", "Qué pones"],
            [
                ["1", "Notion · Tareas", "Crea la vista «Urgentes»: filtro Prioridad = Alta y Estado ≠ Hecho"],
                ["2", "zapier.com → Create → Zap", "Trigger: Notion · Updated Data Source Item · base Tareas"],
                ["3", "Conexión", "Autoriza en Notion solo las páginas del sistema (no todo el espacio)"],
                ["4", "Action", "Slack · Send Channel Message · canal #urgente"],
                ["5", "Mensaje", "Urgente: {{Nombre}} · responsable {{Responsable}} · vence {{Fecha límite}} · {{URL}}"],
                ["6", "Test → Publish", "Revisa en Zap history cuántas tareas consume (Free: 100/mes, cada 15 min)"],
            ],
            [14, 50, 110],
        ),
        Paragraph("5. Fallos típicos y arreglo", H2),
        tbl(
            ["Síntoma", "Causa probable", "Arreglo"],
            [
                ["El aviso de Notion no llega", "La automatización la creó alguien que ya no está o perdió acceso al canal", "Recréala con la cuenta de equipo e invita la app de Notion al canal"],
                ["Zapier no se dispara", "La integración de Notion no tiene acceso a la base", "En Notion: … → Conexiones → añade Zapier a la página «Ruta Norte OS»"],
                ["Se agotan las 100 tareas", "El trigger mira toda la base", "Usa la vista «Urgentes» y quita pasos de prueba"],
                ["El /remind llega a deshora", "Se creó desde otra zona horaria", "Bórralo con /remind list y créalo desde la cuenta de Madrid"],
                ["Relación vacía tras importar", "El texto del CSV no coincide con el título del objetivo", "Corrige el título (espacios, tildes) y vuelve a convertir"],
                ["Nadie responde al check-in", "El mensaje cae en el canal y no en el hilo", "Responde tú primero en el hilo y fija el formato en el canal"],
            ],
            [44, 60, 70],
        ),
        Paragraph("6. Revisión mensual del sistema (15 min, en la retro)", H2),
        Paragraph(
            "☐ Tareas sin responsable o sin fecha = 0 · ☐ Decisiones de Slack registradas · ☐ Canales sin actividad en 30 días archivados · "
            "☐ Automatizaciones probadas · ☐ Consumo de Zapier por debajo del 80 % · ☐ Hoja de rituales actualizada · ☐ Manual revisado si cambió algo.",
            B,
        ),
    ]
    doc = SimpleDocTemplate(str(pth), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=14 * mm, bottomMargin=14 * mm,
                            title="SOP · Rituales y automatizaciones", author="ActiveXRemote · 45 MIN CHALLENGE")
    doc.build(story)
    return pth


# ══════════════════════════════════════════════════════════
# 6 · canales-slack-y-prompts.md
# ══════════════════════════════════════════════════════════
SLACK_MD = f"""# Canales de Slack, recordatorios y prompts · Ruta Norte

> {EJEMPLO}

## 1. Canales (nombre · descripción para pegar en «Acerca de»)

| Canal | Descripción |
|---|---|
| #anuncios | Avisos importantes de dirección. Solo publica dirección; se responde en hilo. |
| #general | El día a día del equipo. Fijado: enlace a Ruta Norte OS (Notion). |
| #urgente | Solo clientes en viaje con un problema real. Guardia rotativa: respuesta en 30 min. |
| #proy-islandia | Viaje Islandia 2027. Se archiva al cerrar el proyecto. |
| #proy-japon | Japón primavera 2027. Se archiva al cerrar el proyecto. |
| #ops-proveedores | Operación recurrente con hoteles, guías y transporte. |
| #ayuda | Preguntas para cualquiera. Si se repite, va al manual. |
| #decisiones | Avisos automáticos desde Notion. No se escribe a mano. |
| #cafe | Lo que no es trabajo. |

Regla: máximo 10 canales activos con 6 personas. Prefijos `proy-` y `ops-` para que se ordenen solos.

## 2. Recordatorios

```
/remind #general "Check-in semanal: responde EN EL HILO con 1) lo hecho 2) lo próximo 3) lo que te bloquea. Si es largo, un Loom." every Monday at 9:00
/remind #general "Agenda de la semanal: añade tus temas en Notion antes de las 18:00 (Madrid)." every Monday at 15:00
/remind #general "Demo del viernes: un Loom de 3 min con lo que has terminado." every Friday at 12:00
/remind list
```

## 3. Plantillas de mensaje

**Check-in (respuesta en el hilo)**
```
Lo hecho: propuesta Islandia enviada (Ortega) · plantilla de 48 h terminada
Lo próximo: itinerario Japón v2 · seguimiento de 3 propuestas
Me bloquea: necesito precio del ryokan de Kioto (@Duarte, antes del miércoles)
```

**Traspaso de guardia de #urgente (viernes)**
```
Traspaso de guardia → @Mariana
Clientes en viaje: Ortega (Islandia, 14–24 ene.), Sato (Tokio, 18–27 ene.)
Abierto: traslado aeropuerto Keflavík sin confirmar (proveedor avisado)
Teléfonos y reservas: Notion › Operaciones › Viajes en curso
```

**Aviso de ausencia**
```
Estaré fuera del 3 al 7 de febrero. Me cubre @Andrés en propuestas.
Lo urgente: #urgente. Vuelvo el lunes 10.
```

## 4. Prompts

**Mapa del sistema** (pega la pestaña «Equipo» de la hoja)
```
Actúa como consultor de operaciones de empresas 100 % remotas.
Con mi equipo y cómo trabajamos hoy, dame en tablas: 1) el mapa (pieza, herramienta, dueño, regla),
2) los 5 agujeros más probables y cómo los tapa cada pieza, 3) qué reunión puedo pasar a asíncrona.
Solo con Notion, Slack, Loom y Zapier.
```

**Resumen semanal del hilo de check-in** (pega las respuestas del hilo)
```
Resume este hilo de check-in en: 1) bloqueos con la persona que puede desbloquear cada uno,
2) riesgos para los objetivos del trimestre (O1, O2, O3), 3) temas que merecen la reunión del martes (máx. 3).
No inventes nada que no esté en el hilo.
```

**Acta a partir de la transcripción** (pega la transcripción de la reunión)
```
Convierte esta transcripción en un acta con: decisiones (título con verbo, quién decide, por qué),
acciones (tarea, responsable único, fecha) y temas abiertos. Formato de tabla, para pegar en Notion.
Si una acción no tiene responsable o fecha, márcala con (falta).
```

**Pregunta repetida → página del manual**
```
Estas son 5 preguntas que se repiten en #ayuda y sus respuestas. Escribe una página del manual
«Cómo trabajamos» con un título que empiece por verbo, pasos numerados y un ejemplo.
```
"""


def build_md() -> Path:
    p = OUT / "canales-slack-y-prompts.md"
    p.write_text(SLACK_MD, encoding="utf-8")
    return p


if __name__ == "__main__":
    for f in (build_meetings_xlsx, build_okr_xlsx, build_notion_zip, build_manual_docx, build_sop_pdf, build_md):
        out = f()
        print(f"ok  {out.relative_to(ROOT)}  ({out.stat().st_size:,} bytes)")
