#!/usr/bin/env python3
"""
Genera los descargables del challenge «Consigue una referencia interna: el
mensaje a empleados que abre la entrevista» (versión PRO, Remote Professional)
en private/challenges/referencias-internas/.

    python3 scripts/challenges/referencias-internas/build.py

Caso de EJEMPLO, inventado: Dani Ortega (Senior Product Designer, Valencia)
quiere entrar en «Lumora», una fintech SaaS ficticia que usa Greenhouse. La
vacante, el ID 4821337 y las ocho personas del mapa son inventados; cualquier
parecido es casual. Mismos datos que el vídeo
(src/lib/challenges/videos/referencias-internas.ts).

Archivos:
  1. mapa-referencias.xlsx              Personas puntuadas, secuencia con fechas, patrones de email y embudo.
  2. guia-referencias-internas.docx     Guía completa: a quién, búsquedas, Hunter y RGPD, secuencia, programas.
  3. kit-para-tu-referente.docx         Una página para que te refieran en dos minutos.
  4. mensajes-referencia.md             Biblioteca de mensajes en español e inglés.
  5. busquedas-linkedin-referencias.md  Filtros y booleanas por perfil, alumni, cómo leer un perfil.
  6. prompts-claude-referencias.md      Proyecto de Claude y 6 prompts.
"""

from __future__ import annotations

import datetime as dt
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "referencias-internas"
OUT.mkdir(parents=True, exist_ok=True)

TODAY = dt.date(2026, 12, 4)

JOB = dict(
    company="Lumora",
    title="Senior Product Designer · Payments",
    id="4821337",
    url="https://boards.greenhouse.io/lumora/jobs/4821337",
    domain="lumora.io",
)

INVITE = "Hola, Marta: leí tu caso sobre el rediseño del checkout de Lumora. Soy Product Designer en pagos, en Valencia, y me encantó cómo medisteis los abandonos. ¿Conectamos?"
M2 = "Gracias por conectar, Marta. Estoy mirando la vacante de Senior Product Designer en Payments (ID 4821337). Antes de postularme, ¿te puedo hacer dos preguntas sobre cómo trabaja el equipo? Por escrito, cuando te venga bien: 1) ¿qué pesa más en el día a día, discovery o entrega? 2) ¿con qué equipos os coordináis más?"
M3 = "Gracias, Marta, me ha servido mucho. Creo que encajo: 7 años en producto, 3 en pagos, y un rediseño de checkout que bajó los abandonos un 18 %. ¿Te encajaría referirme? Te lo pongo fácil: abajo van el ID, el enlace, tres líneas para el formulario y mi CV. Y si no lo ves claro, lo entiendo perfectamente."
FOLLOW = "Hola, Marta: te escribo sólo por si se perdió mi mensaje entre tantos. Si ahora no es buen momento, ningún problema. ¡Gracias igualmente!"
BLURB = [
    "Dani Ortega · Senior Product Designer · 7 años en producto digital, 3 en pagos B2B.",
    "Rediseñó un checkout con test A/B y bajó los abandonos un 18 %; trabaja en remoto con equipos de 4 países.",
    "Figma, investigación con usuarios y design systems. Encaja con Payments por el foco en conversión y riesgo.",
]
BLURB_EN = [
    "Dani Ortega · Senior Product Designer · 7 years in digital product, 3 in B2B payments.",
    "Redesigned a checkout with A/B tests and cut drop-off by 18%; works remotely with teams across 4 countries.",
    "Figma, user research and design systems. Strong fit for Payments: conversion and risk focus.",
]
BOOLEAN = '("product designer" OR "UX designer" OR "design manager") AND payments'

# ── Las 8 personas del mapa (inventadas) ──────────────────
# nombre, apellido, cargo, equipo, rol, conexión, contacto en común, publicó 30 d, meses en la empresa, motivo, canal
PEOPLE = [
    ("Marta", "Llobet", "Product Designer · Payments", "Mismo equipo", "Par", "2.º con contacto", "Pau Gil", "Sí", 26, "Publicó un caso sobre el rediseño del checkout", "LinkedIn"),
    ("Sofía", "Reis", "Senior Frontend Engineer · Payments", "Mismo equipo", "Par", "Alumni", "", "No", 14, "Estudió en la UPV, como Dani", "LinkedIn"),
    ("Hugo", "Marín", "Product Manager · Payments", "Mismo equipo", "Par", "2.º", "", "Sí", 4, "Compartió la vacante en su perfil", "LinkedIn"),
    ("Irene", "Costa", "Product Designer · Growth", "Equipo cercano", "Par", "1.º", "", "No", 9, "Trabajó con Dani en Kumo (empresa ficticia)", "LinkedIn"),
    ("Nico", "Albers", "Design Manager · Payments", "Mismo equipo", "Manager", "3.º", "", "Sí", 30, "Probablemente decide la contratación: mejor tras el par", "Email"),
    ("Álex", "Duarte", "Data Analyst · Risk", "Otra área", "Par", "Alumni", "", "Sí", 3, "Alumni UPV; publicó sobre fraude en pagos", "LinkedIn"),
    ("Laura", "Pinto", "Talent Partner · Design & Product", "Otra área", "Recruiter", "2.º", "", "No", 18, "Lleva la vacante: no refiere, pero te pone en el proceso", "LinkedIn"),
    ("Tomás", "Ehrlich", "CEO y cofundador", "Otra área", "Dirección", "3.º", "", "Sí", 60, "—", "—"),
]
TEAM_W = [("Mismo equipo", 4), ("Equipo cercano", 2), ("Otra área", 1)]
ROLE_W = [("Par", 2), ("Manager", 1), ("Recruiter", 1), ("Dirección", 0)]
CONN_W = [("1.º", 3), ("2.º con contacto", 2), ("Alumni", 2), ("2.º", 1), ("3.º", 0)]
PUB_W, MONTHS_MIN, MONTHS_W, P1, P2, FOLLOW_DAYS, WITHDRAW = 1, 6, 1, 8, 6, 5, 21
STATES = ["Por contactar", "Invitación enviada", "Conectado", "M2 enviado", "Respondió", "Kit enviado", "Referencia hecha", "Entrevista", "No puede / no responde"]
PATTERNS = ["nombre.apellido", "nombre", "napellido", "nombreapellido", "nombre_apellido", "apellido.nombre", "n.apellido", "nombrea"]
HOLIDAYS = [
    (dt.date(2026, 12, 8), "Inmaculada Concepción"),
    (dt.date(2026, 12, 25), "Navidad"),
    (dt.date(2027, 1, 1), "Año Nuevo"),
    (dt.date(2027, 1, 6), "Epifanía del Señor"),
    (dt.date(2027, 3, 26), "Viernes Santo"),
    (dt.date(2027, 10, 12), "Fiesta Nacional"),
    (dt.date(2027, 11, 1), "Todos los Santos"),
    (dt.date(2027, 12, 6), "Día de la Constitución"),
    (dt.date(2027, 12, 8), "Inmaculada Concepción"),
]


def score(p):
    _, _, _, team, role, conn, _, pub, months, _, _ = p
    return dict(TEAM_W)[team] + dict(ROLE_W)[role] + dict(CONN_W)[conn] + (PUB_W if pub == "Sí" else 0) + (MONTHS_W if months >= MONTHS_MIN else 0)


def prio(s):
    return "1 · Escribir hoy" if s >= P1 else "2 · Esta semana" if s >= P2 else "3 · No todavía"


def workday(d, n):
    hol = {h for h, _ in HOLIDAYS}
    while n > 0:
        d += dt.timedelta(days=1)
        if d.weekday() < 5 and d not in hol:
            n -= 1
    return d


ACCENTS = [("á", "a"), ("à", "a"), ("ä", "a"), ("é", "e"), ("è", "e"), ("ë", "e"), ("í", "i"), ("ï", "i"), ("ó", "o"), ("ò", "o"), ("ö", "o"), ("ú", "u"), ("ü", "u"), ("ñ", "n"), ("ç", "c"), ("·", ""), ("'", ""), (" ", "")]


def norm_formula(ref):
    s = f"LOWER(TRIM({ref}))"
    for a, b in ACCENTS:
        s = f'SUBSTITUTE({s},"{a}","{b}")'
    return s


def norm_py(x):
    s = x.strip().lower()
    for a, b in ACCENTS:
        s = s.replace(a, b)
    return s


def pattern_py(first, last, pat):
    f, l = norm_py(first), norm_py(last)
    return {
        "nombre.apellido": f"{f}.{l}", "nombre": f, "napellido": f"{f[0]}{l}", "nombreapellido": f"{f}{l}",
        "nombre_apellido": f"{f}_{l}", "apellido.nombre": f"{l}.{f}", "n.apellido": f"{f[0]}.{l}", "nombrea": f"{f}{l[0]}",
    }[pat]


# ── Estilos de la hoja ────────────────────────────────────
BLUE = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
CALC = PatternFill("solid", fgColor="F3F2F8")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
SUB = Font(bold=True, size=12, color=BLUE)
NOTE = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")
DATE = "DD/MM/YYYY"
PCT = "0%"
FEST = "Supuestos!$H$5:$H$20"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def build_xlsx():
    wb = Workbook()

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 30
    ws.column_dimensions["C"].width = 96
    ws["B2"] = "Mapa de referencias internas · una vacante, la persona adecuada"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Remote Professional · Caso de EJEMPLO inventado: Dani Ortega y la fintech ficticia «Lumora». Sustituye los datos por los tuyos."
    ws["B3"].font = NOTE
    rows = [
        ("Cómo se usa", None),
        ("1 · Supuestos", "Escribe la vacante (empresa, puesto, ID, enlace y dominio de email) en C4:C8. Ajusta pesos y festivos si quieres. Amarillo = lo cambias tú."),
        ("2 · Personas", "Una fila por persona de la empresa que encuentres en LinkedIn. Rellena lo amarillo: equipo, rol, conexión, contacto en común, si publicó en 30 días, meses en la empresa y el motivo verdadero para escribirle. Puntos y Prioridad se calculan solos."),
        ("3 · Secuencia", "Escribe la fecha cuando envías la invitación (M1), cuando acepta, cuando envías el M2, cuando responde y cuando envías el M3 con el kit. La hoja calcula la fecha del M2 y los recordatorios a 5 días laborables, saltando los festivos de Supuestos, y te dice la próxima acción."),
        ("4 · Patrones", "Escribe el patrón que te da Hunter (Domain Search) en C5 y el nombre y apellido de cada persona: la hoja genera la dirección sin tildes, eñes ni espacios. Verifícala siempre en Hunter › Email Verifier antes de usarla."),
        ("5 · Embudo", "Se actualiza solo: personas, invitaciones, conexiones, conversaciones, kits, referencias y entrevistas, con las tasas entre etapas."),
        ("", None),
        ("Leyenda", None),
        ("Amarillo", "Celda de entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", None),
        ("Ritmo recomendado", None),
        ("Lunes · 20 min", "Abre 3 empresas nuevas: vacante e ID, 5–8 personas en el mapa, invitaciones a las 2 primeras."),
        ("Jueves · 20 min", "Ordena la pestaña Secuencia por «Próxima acción» y haz lo que toca hoy: M2, recordatorios, M3 con el kit."),
        ("Siempre", "Agradece y cuenta a quien te refiere cómo va el proceso tras cada fase."),
        ("", None),
        ("Normas", "Todo a mano: nada de extensiones ni bots que automaticen búsquedas, visitas, invitaciones o mensajes en LinkedIn (lo prohíben sus Condiciones de uso). Emails sólo uno a uno, a direcciones profesionales verificadas, con un motivo ligado a su trabajo y una línea para darse de baja. Guarda sólo datos profesionales necesarios y bórralos cuando termine el proceso. Información general, no asesoramiento legal: si tienes dudas sobre el RGPD, consulta a un profesional."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        a.font = SUB if v is None and k else BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        ws.row_dimensions[r].height = 18 if not v or len(v) < 100 else 15 * (len(v) // 95 + 1)
        r += 1

    # ── 2. Supuestos ──
    sp = wb.create_sheet("Supuestos")
    for col, w in zip("ABCDEFGHI", [3, 44, 46, 3, 22, 8, 3, 14, 26]):
        sp.column_dimensions[col].width = w
    sp["B2"] = "Supuestos (amarillo = entrada)"
    sp["B2"].font = TITLE
    sp["B3"] = "La vacante"
    sp["B3"].font = SUB
    for i, (lab, val) in enumerate([("Empresa", JOB["company"]), ("Puesto", JOB["title"]), ("ID de la vacante", JOB["id"]), ("Enlace (web de la empresa o ATS)", JOB["url"]), ("Dominio de email profesional", JOB["domain"])]):
        sp.cell(row=4 + i, column=2, value=lab)
        c = sp.cell(row=4 + i, column=3, value=val)
        c.fill = INPUT
        c.border = BOX
    sp["B10"] = "Reglas"
    sp["B10"].font = SUB
    rules = [
        (11, "Puntos si ha publicado en los últimos 30 días", PUB_W),
        (12, "Meses mínimos en la empresa (conoce el proceso)", MONTHS_MIN),
        (13, "Puntos por antigüedad", MONTHS_W),
        (14, "Prioridad 1 (escribir hoy) si puntos ≥", P1),
        (15, "Prioridad 2 (esta semana) si puntos ≥", P2),
        (16, "Días laborables hasta el recordatorio", FOLLOW_DAYS),
        (17, "Retirar invitación pendiente a los (días naturales)", WITHDRAW),
    ]
    for row, lab, val in rules:
        sp.cell(row=row, column=2, value=lab)
        c = sp.cell(row=row, column=3, value=val)
        c.fill = INPUT
        c.border = BOX
    sp["B19"] = "Puntuación máxima: 4 (equipo) + 2 (rol) + 3 (conexión) + 1 (publicó) + 1 (antigüedad) = 11. Los pesos son un criterio de trabajo del challenge, no un dato de mercado: ajústalos."
    sp["B19"].font = NOTE
    sp["B19"].alignment = WRAP
    sp.row_dimensions[19].height = 44

    def table(r0, title, items):
        sp.cell(row=r0, column=5, value=title).font = SUB
        for i, (k, v) in enumerate(items):
            a = sp.cell(row=r0 + 1 + i, column=5, value=k)
            a.border = BOX
            b = sp.cell(row=r0 + 1 + i, column=6, value=v)
            b.fill = INPUT
            b.border = BOX

    table(4, "Equipo", TEAM_W)  # E5:F7
    table(9, "Rol", ROLE_W)  # E10:F13
    table(15, "Conexión", CONN_W)  # E16:F20
    sp.cell(row=22, column=5, value="Estados").font = SUB
    for i, s in enumerate(STATES):
        sp.cell(row=23 + i, column=5, value=s).border = BOX  # E23:E31
    sp["H4"] = "Festivos (no cuentan)"
    sp["H4"].font = SUB
    for i in range(16):
        c = sp.cell(row=5 + i, column=8, value=HOLIDAYS[i][0] if i < len(HOLIDAYS) else None)
        c.fill = INPUT
        c.border = BOX
        c.number_format = DATE
        if i < len(HOLIDAYS):
            sp.cell(row=5 + i, column=9, value=HOLIDAYS[i][1])
    sp["H22"] = "Nacionales de España. Añade los de tu comunidad y tu ciudad."
    sp["H22"].font = NOTE

    # ── 3. Personas ──
    ps = wb.create_sheet("Personas")
    cols = [("Nombre y apellido", 18), ("Cargo", 32), ("Equipo", 15), ("Rol", 11), ("Conexión", 16), ("Contacto en común", 15), ("Publicó 30 d", 9), ("Meses en la empresa", 10), ("Motivo verdadero para escribir", 46), ("Puntos", 8), ("Prioridad", 16), ("Canal", 10)]
    ps["A1"] = f"Personas de {JOB['company']} · {JOB['title']} (EJEMPLO inventado)"
    ps["A1"].font = TITLE
    ps["A2"] = "Amarillo = entrada · Gris = fórmula. Ordena por Puntos (de mayor a menor) con el filtro. Prioridad 1 = escribir hoy."
    ps["A2"].font = NOTE
    header(ps, 4, [c[0] for c in cols])
    ps.row_dimensions[4].height = 34
    for i, (_, w) in enumerate(cols, start=1):
        ps.column_dimensions[get_column_letter(i)].width = w
    S = "Supuestos!"
    for i in range(26):
        r = 5 + i
        p = PEOPLE[i] if i < len(PEOPLE) else None
        if p:
            vals = [f"{p[0]} {p[1]}", p[2], p[3], p[4], p[5], p[6] or None, p[7], p[8], p[9], None, None, p[10]]
        else:
            vals = [None] * 12
        for c, v in enumerate(vals, start=1):
            cell = ps.cell(row=r, column=c, value=v)
            cell.border = BOX
            cell.fill = CALC if c in (10, 11) else INPUT
        ps.cell(row=r, column=10, value=(
            f'=IF(A{r}="","",IFERROR(VLOOKUP(C{r},{S}$E$5:$F$7,2,0),0)+IFERROR(VLOOKUP(D{r},{S}$E$10:$F$13,2,0),0)'
            f'+IFERROR(VLOOKUP(E{r},{S}$E$16:$F$20,2,0),0)+IF(G{r}="Sí",{S}$C$11,0)+IF(N(H{r})>={S}$C$12,{S}$C$13,0))'
        )).alignment = CENTER
        ps.cell(row=r, column=11, value=f'=IF(J{r}="","",IF(J{r}>={S}$C$14,"1 · Escribir hoy",IF(J{r}>={S}$C$15,"2 · Esta semana","3 · No todavía")))')
    for rng, src in [("C5:C30", f"={S}$E$5:$E$7"), ("D5:D30", f"={S}$E$10:$E$13"), ("E5:E30", f"={S}$E$16:$E$20")]:
        dv = DataValidation(type="list", formula1=src, allow_blank=True)
        ps.add_data_validation(dv)
        dv.add(rng)
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ps.add_data_validation(dv)
    dv.add("G5:G30")
    dv = DataValidation(type="list", formula1='"LinkedIn,Email,Contacto en común,—"', allow_blank=True)
    ps.add_data_validation(dv)
    dv.add("L5:L30")
    ps.conditional_formatting.add("K5:K30", FormulaRule(formula=['LEFT($K5,1)="1"'], fill=PatternFill("solid", fgColor="D8F3EC"), font=Font(bold=True, color="0B7A6B")))
    ps.conditional_formatting.add("K5:K30", FormulaRule(formula=['LEFT($K5,1)="3"'], fill=PatternFill("solid", fgColor="F1F0F6"), font=Font(color="6C6880")))
    ps.freeze_panes = "B5"
    ps.auto_filter.ref = "A4:L30"
    ps["A32"] = "Rol «Par» = hace un trabajo parecido al tuyo o colabora a diario con él (diseño, producto o ingeniería del equipo). «Dirección» = CEO, fundadores y comité: no les pidas la referencia."
    ps["A32"].font = NOTE

    # ── 4. Secuencia ──
    sq = wb.create_sheet("Secuencia")
    cols = [("Persona", 18), ("Puntos", 8), ("M1 enviado (invitación)", 12), ("Aceptó / ya conectadas", 12), ("M2 previsto (+1 lab.)", 12), ("M2 enviado", 12), ("Recordatorio M2 (+5 lab.)", 13), ("Respondió", 12), ("M3 + kit enviado", 12), ("Recordatorio M3 (+5 lab.)", 13), ("Respuesta al M3", 12), ("Estado", 20), ("Próxima acción", 42), ("Retirar invitación el", 12)]
    sq["A1"] = "Secuencia de 3 mensajes · fechas en días laborables (WORKDAY = DIA.LAB)"
    sq["A1"].font = TITLE
    sq["A2"] = "Escribe sólo las fechas amarillas. Los recordatorios desaparecen cuando escribes la fecha de respuesta. Un recordatorio por mensaje y paras."
    sq["A2"].font = NOTE
    header(sq, 4, [c[0] for c in cols])
    sq.row_dimensions[4].height = 46
    for i, (_, w) in enumerate(cols, start=1):
        sq.column_dimensions[get_column_letter(i)].width = w
    # Estado del ejemplo (hoy, 04/12/2026): invitaciones a Marta y Sofía; Irene ya era 1.er grado y recibió el M2 ayer.
    seq = {
        0: dict(C=TODAY, L="Invitación enviada"),
        1: dict(C=TODAY, L="Invitación enviada"),
        3: dict(D=dt.date(2026, 12, 2), F=dt.date(2026, 12, 3), L="M2 enviado"),
    }
    for i in range(26):
        r = 5 + i
        pr = 5 + i
        sq.cell(row=r, column=1, value=f'=IF(Personas!A{pr}="","",Personas!A{pr})')
        sq.cell(row=r, column=2, value=f'=IF(Personas!J{pr}="","",Personas!J{pr})')
        e = seq.get(i, {})
        for col in "CDFHIK":
            sq[f"{col}{r}"] = e.get(col)
        sq[f"L{r}"] = e.get("L", "Por contactar" if i < len(PEOPLE) else None)
        sq[f"E{r}"] = f'=IF(D{r}="","",WORKDAY(D{r},1,{FEST}))'
        sq[f"G{r}"] = f'=IF(OR(F{r}="",H{r}<>""),"",WORKDAY(F{r},Supuestos!$C$16,{FEST}))'
        sq[f"J{r}"] = f'=IF(OR(I{r}="",K{r}<>""),"",WORKDAY(I{r},Supuestos!$C$16,{FEST}))'
        sq[f"N{r}"] = f'=IF(OR(C{r}="",D{r}<>""),"",C{r}+Supuestos!$C$17)'
        sq[f"M{r}"] = (
            f'=IF(A{r}="","",IF(OR(L{r}="Referencia hecha",L{r}="Entrevista"),"Agradecer y contar cómo va",IF(L{r}="No puede / no responde","Cerrar con un gracias",'
            f'IF(K{r}<>"","Responder (prompt «Responder»)",IF(I{r}<>"","Esperar · recordatorio el "&TEXT(J{r},"DD/MM"),'
            f'IF(H{r}<>"","Enviar M3 con el kit",IF(F{r}<>"","Esperar · recordatorio el "&TEXT(G{r},"DD/MM"),'
            f'IF(D{r}<>"","Enviar M2 el "&TEXT(E{r},"DD/MM"),IF(C{r}<>"","Esperar aceptación · retirar el "&TEXT(N{r},"DD/MM"),"Enviar M1 (invitación)")))))))))'
        )
        for c in range(1, 15):
            cell = sq.cell(row=r, column=c)
            cell.border = BOX
            letter = get_column_letter(c)
            cell.fill = INPUT if letter in "CDFHIKL" else CALC
            if letter in "CDEFGHIJKN":
                cell.number_format = DATE
    dv = DataValidation(type="list", formula1="=Supuestos!$E$23:$E$31", allow_blank=True)
    sq.add_data_validation(dv)
    dv.add("L5:L30")
    sq.conditional_formatting.add("G5:G30", FormulaRule(formula=['AND(G5<>"",G5<=TODAY())'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(bold=True, color="B3261E")))
    sq.conditional_formatting.add("J5:J30", FormulaRule(formula=['AND(J5<>"",J5<=TODAY())'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(bold=True, color="B3261E")))
    sq.freeze_panes = "B5"
    sq["A32"] = f"Ejemplo: Irene (ya en 1.er grado) recibió el M2 el 03/12/2026; el recordatorio cae el {workday(dt.date(2026, 12, 3), 5).strftime('%d/%m/%Y')} porque el 8 de diciembre es festivo."
    sq["A32"].font = NOTE

    # ── 5. Patrones ──
    pt = wb.create_sheet("Patrones")
    pt["B2"] = "Patrones de email profesional (verifica SIEMPRE en Hunter antes de usar)"
    pt["B2"].font = TITLE
    pt["B4"] = "Dominio"
    pt["C4"] = "=Supuestos!C8"
    pt["C4"].fill = CALC
    pt["B5"] = "Patrón de Hunter (Domain Search)"
    pt["C5"] = "nombre.apellido"
    pt["C5"].fill = INPUT
    for c in ("C4", "C5"):
        pt[c].border = BOX
    dv = DataValidation(type="list", formula1='"' + ",".join(PATTERNS) + '"', allow_blank=False)
    pt.add_data_validation(dv)
    dv.add("C5")
    pt["E4"] = "Hunter › Domain Search te dice el patrón más común; Email Verifier confirma cada dirección (0,5 créditos)."
    pt["E4"].font = NOTE
    pt.column_dimensions["A"].width = 3
    pt.column_dimensions["B"].width = 14
    pt.column_dimensions["C"].width = 16
    heads = ["Nombre", "Apellido", "Email con el patrón", "Verificado en Hunter"] + PATTERNS
    header(pt, 7, heads, col0=2)
    for i, w in enumerate([12, 14, 30, 14] + [22] * len(PATTERNS)):
        pt.column_dimensions[get_column_letter(2 + i)].width = max(w, pt.column_dimensions[get_column_letter(2 + i)].width or 0)
    for i in range(12):
        r = 8 + i
        if i < len(PEOPLE) - 1:
            pt.cell(row=r, column=2, value=PEOPLE[i][0])
            pt.cell(row=r, column=3, value=PEOPLE[i][1])
            pt.cell(row=r, column=5, value="Valid" if i < 2 else None)
        f = norm_formula(f"B{r}")
        l = norm_formula(f"C{r}")
        exprs = {
            "nombre.apellido": f'{f}&"."&{l}',
            "nombre": f,
            "napellido": f"LEFT({f},1)&{l}",
            "nombreapellido": f"{f}&{l}",
            "nombre_apellido": f'{f}&"_"&{l}',
            "apellido.nombre": f'{l}&"."&{f}',
            "n.apellido": f'LEFT({f},1)&"."&{l}',
            "nombrea": f"{f}&LEFT({l},1)",
        }
        for j, pat in enumerate(PATTERNS):
            pt.cell(row=r, column=6 + j, value=f'=IF(OR(B{r}="",C{r}=""),"",{exprs[pat]}&"@"&$C$4)').fill = CALC
        last = get_column_letter(6 + len(PATTERNS) - 1)
        pt.cell(row=r, column=4, value=f'=IF(OR(B{r}="",C{r}=""),"",INDEX($F{r}:${last}{r},MATCH($C$5,$F$7:${last}$7,0)))').fill = CALC
        for c in (2, 3, 5):
            pt.cell(row=r, column=c).fill = INPUT
        for c in range(2, 6 + len(PATTERNS)):
            pt.cell(row=r, column=c).border = BOX
    dv = DataValidation(type="list", formula1='"Valid,Accept all,Unknown,Invalid"', allow_blank=True)
    pt.add_data_validation(dv)
    dv.add("E8:E19")
    pt["B21"] = "Usa sólo las «Valid». «Accept all» significa que el servidor acepta cualquier dirección: no confirma que exista. En ese caso, quédate en LinkedIn."
    pt["B21"].font = NOTE
    pt["B22"] = "RGPD: escribe uno a uno, por un motivo ligado a su trabajo, y termina con «Si prefieres que no te escriba más, dímelo y no volveré a hacerlo». Cualquiera puede retirar su dirección de Hunter en hunter.io/claim."
    pt["B22"].font = NOTE

    # ── 6. Embudo ──
    em = wb.create_sheet("Embudo")
    em.column_dimensions["A"].width = 3
    em.column_dimensions["B"].width = 36
    em.column_dimensions["C"].width = 12
    em.column_dimensions["D"].width = 18
    em["B2"] = "Embudo de referencias (se calcula solo)"
    em["B2"].font = TITLE
    header(em, 4, ["Etapa", "Personas", "Tasa sobre la anterior"], col0=2)
    stages = [
        ("Personas en el mapa", "=COUNTA(Personas!A5:A30)"),
        ("Invitaciones enviadas (M1)", "=COUNT(Secuencia!C5:C30)"),
        ("Conectadas (o ya en 1.er grado)", "=COUNT(Secuencia!D5:D30)"),
        ("M2 enviados", "=COUNT(Secuencia!F5:F30)"),
        ("Conversaciones (respondieron)", "=COUNT(Secuencia!H5:H30)"),
        ("Kits enviados (M3)", "=COUNT(Secuencia!I5:I30)"),
        ("Referencias hechas", '=COUNTIF(Secuencia!L5:L30,"Referencia hecha")+COUNTIF(Secuencia!L5:L30,"Entrevista")'),
        ("Entrevistas", '=COUNTIF(Secuencia!L5:L30,"Entrevista")'),
    ]
    for i, (lab, f) in enumerate(stages):
        r = 5 + i
        em.cell(row=r, column=2, value=lab).border = BOX
        c = em.cell(row=r, column=3, value=f)
        c.fill = CALC
        c.border = BOX
        if i == 0:
            em.cell(row=r, column=4, value="—").border = BOX
        else:
            d = em.cell(row=r, column=4, value=f'=IF(C{r - 1}=0,"",C{r}/C{r - 1})')
            d.number_format = PCT
            d.fill = CALC
            d.border = BOX
    em["B14"] = "Diagnóstico"
    em["B14"].font = SUB
    em["B15"] = '=IF(C7<3,"Todavía pocos datos: sigue la secuencia 2 semanas.",IF(C9/MAX(C8,1)<0.3,"Te aceptan pero no responden: revisa el M2 (pregunta concreta, por escrito, sin pedir nada).",IF(C11=0,"Hay conversación pero no referencias: revisa el M3 y el kit (ID, enlace, tres líneas).","Funciona: abre 3 empresas nuevas por semana.")))'
    em["B15"].alignment = WRAP
    em.merge_cells("B15:F16")
    em.row_dimensions[15].height = 30
    em["B18"] = "El umbral del 30 % del diagnóstico es un criterio orientativo del challenge, no un dato de mercado. Cámbialo cuando tengas tus propias cifras."
    em["B18"].font = NOTE
    ch = BarChart()
    ch.type = "bar"
    ch.title = "Embudo de referencias"
    ch.style = 10
    ch.y_axis.title = "Personas"
    ch.add_data(Reference(em, min_col=3, min_row=4, max_row=12), titles_from_data=True)
    ch.set_categories(Reference(em, min_col=2, min_row=5, max_row=12))
    ch.x_axis.scaling.orientation = "maxMin"
    ch.legend = None
    ch.height, ch.width = 8, 16
    em.add_chart(ch, "F4")

    path = OUT / "mapa-referencias.xlsx"
    wb.save(path)
    return path


# ── Word ──────────────────────────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(9.5)
        shade(c, BLUE)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(9.5)
    if widths:
        for row in t.rows:
            for i, w in enumerate(widths):
                row.cells[i].width = Cm(w)
    doc.add_paragraph()
    return t


def note(doc, text, fill="FFF4DC"):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]
    c.text = ""
    r = c.paragraphs[0].add_run(text)
    r.font.size = Pt(9.5)
    shade(c, fill)
    doc.add_paragraph()


def new_doc():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)
    return doc


def bullets(doc, items):
    for x in items:
        doc.add_paragraph(x, style="List Bullet")


def build_guide():
    doc = new_doc()
    doc.add_heading("Guía de referencias internas", 0)
    p = doc.add_paragraph()
    p.add_run("45 MIN CHALLENGE · ActiveXRemote · Remote Professional").bold = True
    doc.add_paragraph("Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer en Valencia, quiere entrar en «Lumora», una fintech SaaS ficticia de unas 300 personas, remote-first en Europa, que usa Greenhouse como ATS. Vacante: Senior Product Designer · Payments, ID 4821337. Todas las personas son inventadas. Cambia cada dato por los tuyos.")

    doc.add_heading("1. Qué es una referencia y por qué abre la entrevista", 1)
    doc.add_paragraph("Una referencia es una persona de la empresa que te recomienda para una vacante concreta. En la mayoría de ATS (Greenhouse, Lever, Workday, Ashby…) la persona la registra desde su panel: elige la vacante, pega tus datos y tu CV, y escribe por qué te recomienda. Tu candidatura entra con la fuente «Referral» y su nombre, y quien recluta sabe que alguien de dentro responde por ti.")
    doc.add_paragraph("Muchas empresas tienen un programa de referidos con un bono para quien refiere si te contratan y superas el periodo de prueba. El importe, los plazos y quién puede cobrarlo los decide cada empresa: no lo des por hecho ni lo menciones en tus mensajes.")
    note(doc, "Pregunta antes de postularte. En Greenhouse, una referencia sólo aparece en el panel de quien refiere si la fuente de la candidatura es «Referral» y figura como referente; una vez dentro, la referencia no se puede editar. Si ya te has postulado por la web, puede quedarse como candidatura normal. Pregunta: «¿prefieres referirme tú desde el ATS o que me postule y te mencione?».")

    doc.add_heading("2. A quién pedírsela", 1)
    table(doc, ["Persona", "¿Pedirle la referencia?", "Por qué"], [
        ("Par del mismo equipo (diseño, producto o ingeniería)", "Sí, la mejor", "Conoce el trabajo, puede hablar de ti con quien contrata y sabe si encajas."),
        ("Conexión de 1.er grado de otro equipo", "Sí", "Te conoce: su recomendación tiene contexto aunque no sea del equipo."),
        ("Alumni de tu universidad o ex de tu empresa anterior", "Sí, con motivo", "El vínculo es un motivo verdadero para escribir."),
        ("Manager del equipo (quien contrata)", "Mejor después del par", "Puede decidir; si te escribe el par primero, llegas con contexto."),
        ("Recruiter de la vacante", "No es referencia", "No te refiere: te pone en el proceso. Útil para preguntas de plazos."),
        ("CEO, fundadores, dirección", "No", "Reciben muchos mensajes y, como mucho, reenvían sin contexto."),
    ], [5, 3.5, 8])

    doc.add_heading("3. Encontrarla en LinkedIn, a mano", 1)
    bullets(doc, [
        "Barra de búsqueda › escribe la palabra clave › Personas › Empresa actual: Lumora › Conexiones: 1.er y 2.º grado.",
        f"Palabras clave con booleana (comillas, OR, AND y NOT en mayúsculas, paréntesis): {BOOLEAN}",
        "Página de alumni: linkedin.com/school/<tu-universidad>/people › buscador y filtro «Dónde trabajan» › Lumora.",
        "En la oferta de LinkedIn, el bloque de personas de tu red que trabajan en la empresa.",
        "Lee cada perfil: actividad reciente, publicaciones, equipo, antigüedad y contactos en común. Si no encuentras un motivo verdadero, todavía no le escribas.",
        "Nada de extensiones o bots que visiten perfiles, extraigan datos o envíen invitaciones: lo prohíben las Condiciones de uso de LinkedIn.",
    ])

    doc.add_heading("4. El mapa de Lumora (ejemplo)", 1)
    rows = []
    for p in PEOPLE:
        s = score(p)
        rows.append((f"{p[0]} {p[1]}", p[2], p[3], p[4], p[5], s, prio(s)))
    table(doc, ["Persona", "Cargo", "Equipo", "Rol", "Conexión", "Puntos", "Prioridad"], rows, [2.8, 4.2, 2.3, 1.8, 2.4, 1.3, 2.4])
    doc.add_paragraph("Pesos: equipo (mismo 4, cercano 2, otra área 1) + rol (par 2, manager 1, recruiter 1, dirección 0) + conexión (1.º 3, 2.º con contacto 2, alumni 2, 2.º 1, 3.º 0) + 1 si publicó en 30 días + 1 si lleva 6 meses o más. Son un criterio de trabajo, no un dato de mercado.")

    doc.add_heading("5. El email profesional con Hunter (último recurso)", 1)
    bullets(doc, [
        "Hunter › Domain Search › lumora.io: te enseña el patrón más común (en el ejemplo, nombre.apellido@lumora.io).",
        "Pestaña Patrones del mapa: escribe nombre y apellido y la hoja genera la dirección sin tildes ni eñes.",
        "Hunter › Email Verifier: usa sólo las direcciones «Valid». «Accept all» no confirma que exista.",
        "Cuenta gratuita: 50 créditos al mes; buscar un email cuesta 1 crédito y verificarlo 0,5 (hunter.io/pricing, comprobado el 04/12/2026).",
    ])
    note(doc, "RGPD, en corto (información general, no asesoramiento): escribe uno a uno, a direcciones profesionales, por un motivo ligado a su trabajo; di en la primera línea quién eres y cómo has dado con su email; termina con una línea para darse de baja; guarda sólo lo necesario y bórralo al acabar. Tú decides la finalidad y la base legal (a menudo se invoca el interés legítimo, que exige ponderar los derechos de la otra persona). Cualquiera puede retirar su dirección de Hunter en hunter.io/claim. Ante dudas, consulta a un profesional.")

    doc.add_heading("6. La secuencia de 3 mensajes", 1)
    table(doc, ["Paso", "Cuándo", "Qué pide", "Ejemplo (Marta Llobet)"], [
        ("M1 · Invitación", "Hoy", "Nada: el motivo y conectar", f"{INVITE} ({len(INVITE)} caracteres)"),
        ("M2 · Pregunta", "+1 día laborable tras aceptar", "Dos preguntas sobre el equipo, por escrito", M2),
        ("Recordatorio", "+5 días laborables sin respuesta", "Nada", FOLLOW),
        ("M3 · Petición + kit", "Tras su respuesta", "La referencia, con salida fácil", M3),
    ], [2.6, 3, 3.2, 8])
    doc.add_paragraph("Un recordatorio por mensaje y paras. Un «no» se contesta con un gracias. Las fechas se calculan en la pestaña Secuencia con WORKDAY (DIA.LAB), saltando los festivos.")

    doc.add_heading("7. Ponérselo fácil: el kit", 1)
    bullets(doc, [
        f"Puesto y empresa: {JOB['title']} · {JOB['company']}.",
        f"ID de la vacante: {JOB['id']}. En Greenhouse es el número final del enlace; en Lever, el código largo tras el nombre de la empresa; en Workday suele empezar por R- o JR.",
        f"Enlace: {JOB['url']} (ejemplo).",
        "CV en PDF con nombre claro: Dani-Ortega-Senior-Product-Designer-CV.pdf. Si lo compartes por Drive: «Cualquier persona con el enlace: lector».",
        "Tres líneas para el campo «¿por qué recomiendas a esta persona?», en el idioma del ATS (plantilla en kit-para-tu-referente.docx).",
    ])

    doc.add_heading("8. Qué responder", 1)
    table(doc, ["Te dice", "Respondes"], [
        ("«Sí, te refiero»", "Gracias. Confirma qué le envías (kit) y pregunta si prefiere que te postules o lo hace desde el ATS."),
        ("«Prefiero conocerte más»", "Propón 15 minutos con dos franjas concretas; lleva preguntas sobre el equipo."),
        ("«No hay programa / no puedo»", "Gracias. Pide sólo un consejo: «¿qué miraría el equipo en una candidatura?»."),
        ("«Habla con X»", "Pide permiso para mencionarle: «¿te importa que le diga que me lo sugeriste?»."),
        ("Silencio tras el recordatorio", "Paras. Si tienes su email verificado, un único email con línea de baja; si no, siguiente persona."),
    ], [5, 11.5])

    doc.add_heading("9. Errores que cierran la puerta", 1)
    bullets(doc, [
        "Pedir la referencia en la invitación: el motivo y nada más.",
        "Escribir al CEO: un par del equipo.",
        "Pedir «para lo que tengáis»: siempre una vacante con su ID.",
        "Inventar cercanía («como hablamos…») o logros: todo verdadero y comprobable.",
        "Emails masivos con secuencias automáticas: uno a uno, verificados y con baja.",
        "Desaparecer después: cuenta cómo va y agradece pase lo que pase.",
    ])
    doc.add_heading("10. Ritmo", 1)
    doc.add_paragraph("Lunes, 20 minutos: 3 empresas nuevas, 5–8 personas en el mapa e invitaciones a las 2 primeras. Jueves, 20 minutos: lo que diga «Próxima acción» en la pestaña Secuencia. Mira el Embudo cada dos semanas: si te aceptan pero no responden, cambia el M2; si responden pero no te refieren, revisa el M3 y el kit.")
    path = OUT / "guia-referencias-internas.docx"
    doc.save(path)
    return path


def build_kit():
    doc = new_doc()
    doc.add_heading("Kit para tu referente", 0)
    doc.add_paragraph("Rellénalo una vez por vacante y pégalo debajo del M3. Quien te refiere debe poder hacerlo en dos minutos sin abrir nada más. EJEMPLO inventado: Dani Ortega y Lumora.")
    table(doc, ["Campo", "Ejemplo", "El tuyo"], [
        ("Puesto", JOB["title"], ""),
        ("Empresa", JOB["company"], ""),
        ("ID de la vacante", JOB["id"], ""),
        ("Enlace", JOB["url"], ""),
        ("CV (PDF)", "Dani-Ortega-Senior-Product-Designer-CV.pdf", ""),
        ("Perfil de LinkedIn", "linkedin.com/in/[tu-url]", ""),
        ("Cómo nos conocemos", "Conectamos por tu caso del checkout; hablamos por escrito del equipo de Payments.", ""),
        ("Disponibilidad", "Incorporación en 30 días · zona horaria CET", ""),
    ], [3.5, 7, 6])
    doc.add_heading("Tres líneas para el formulario (español)", 2)
    for x in BLURB:
        doc.add_paragraph(x, style="List Number")
    doc.add_heading("Three lines for the referral form (English)", 2)
    for x in BLURB_EN:
        doc.add_paragraph(x, style="List Number")
    doc.add_heading("Plantilla", 2)
    for x in [
        "Línea 1: [Nombre] · [Puesto] · [años] en [lo relevante para ESTA oferta].",
        "Línea 2: [Logro medible que conecta con el requisito principal de la oferta].",
        "Línea 3: [Herramientas o contexto] · encaja con [equipo] por [motivo].",
    ]:
        doc.add_paragraph(x, style="List Bullet")
    note(doc, "Antes de enviarlo: cada línea por debajo de 140 caracteres, nada que no esté en tu CV, el ID copiado del enlace (no de memoria) y el PDF abierto en otro dispositivo para comprobar que se ve bien.")
    path = OUT / "kit-para-tu-referente.docx"
    doc.save(path)
    return path


def build_messages():
    s1 = score(PEOPLE[0])
    txt = f"""# Biblioteca de mensajes · referencias internas

45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Caso de EJEMPLO inventado: Dani Ortega y la fintech ficticia «Lumora».
Reglas: un motivo verdadero, una sola petición por mensaje, salida fácil, un recordatorio y paras. Todo a mano.

## M1 · Invitación (≤ 200 caracteres, sin petición, sin enlaces)

Por publicación (Marta Llobet, {s1} puntos, {len(INVITE)} caracteres):
> {INVITE}

Por alumni:
> Hola, Sofía: vi que también estudiaste en la UPV y ahora estás en Payments en Lumora. Soy Product Designer en pagos en Valencia; me encantaría seguir tu trabajo. ¿Conectamos?

Por contacto en común (pide antes permiso a esa persona):
> Hola, Marta: Pau Gil me habló muy bien de cómo trabajáis en Payments en Lumora. Soy Product Designer en Valencia, también en pagos. ¿Conectamos?

Por vacante compartida:
> Hola, Hugo: vi que compartiste la vacante de Senior Product Designer en Payments. Llevo 3 años diseñando pagos B2B y me ha encajado mucho. ¿Conectamos?

English:
> Hi Marta, I read your case study on Lumora's checkout redesign. I'm a product designer working on payments in Valencia and loved how you measured drop-off. Shall we connect?

## M2 · Tras aceptar (+1 día laborable): gracias + vacante con ID + dos preguntas

> {M2}

English:
> Thanks for connecting, Marta. I'm looking at the Senior Product Designer role in Payments (ID 4821337). Before I apply, could I ask you two quick questions about how the team works? In writing, whenever suits you: 1) what weighs more day to day, discovery or delivery? 2) which teams do you work with most?

Ya en 1.er grado (Irene):
> Hola, Irene: ¡cuánto tiempo desde Kumo! Vi que estás en Growth en Lumora. Estoy mirando la vacante de Senior Product Designer en Payments (ID 4821337). ¿Me cuentas en dos líneas cómo es trabajar con ese equipo?

## Recordatorio único (+5 días laborables sin respuesta)

> {FOLLOW}

## M3 · Tras su respuesta: por qué encajas + petición + salida fácil + kit

> {M3}
>
> Puesto: {JOB['title']} · ID {JOB['id']} · {JOB['url']}
> Tres líneas para el formulario:
> {BLURB[0]}
> {BLURB[1]}
> {BLURB[2]}
> CV: Dani-Ortega-Senior-Product-Designer-CV.pdf

English:
> Thanks, Marta, that really helped. I think I'm a good fit: 7 years in product, 3 in payments, and a checkout redesign that cut drop-off by 18%. Would you be comfortable referring me? I've made it easy: below are the job ID, the link, three lines for the form and my CV. And if it doesn't feel right, no problem at all.

## Email (último recurso, dirección verificada en Hunter)

Asunto: Senior Product Designer · Payments (ID 4821337)

> Hola, Marta: soy Dani Ortega, Product Designer en Valencia. Encontré tu email profesional con Hunter, a partir del dominio de Lumora.
> Leí tu caso sobre el rediseño del checkout y estoy mirando la vacante de Senior Product Designer en Payments (ID 4821337). ¿Te puedo hacer dos preguntas sobre cómo trabaja el equipo, por escrito?
> Si prefieres que no te escriba más, dímelo y no volveré a hacerlo.
> Gracias,
> Dani

## Respuestas

- «Sí, te refiero» → ¡Mil gracias, Marta! Te dejo abajo el kit. ¿Prefieres referirme desde Greenhouse o que me postule y te mencione? Te cuento cómo va.
- «Prefiero conocerte más» → Claro, me encanta. ¿Te van bien 15 minutos el martes a las 10:00 o el jueves a las 16:00 (CET)?
- «No hay programa / no puedo» → Lo entiendo, gracias por decírmelo. Sólo una cosa: ¿qué crees que miraría el equipo en una candidatura para este puesto?
- «Habla con X» → Gracias. ¿Te importa que le diga que me lo sugeriste?

## Agradecimiento y seguimiento

- Tras la referencia: Gracias de verdad, Marta. Ya me ha escrito recruiting; te cuento cómo va la primera entrevista.
- Tras cada fase: Hola, Marta: paso a la prueba de diseño la semana que viene. Gracias otra vez por el empujón.
- Si no sale: Al final han elegido otro perfil, pero el proceso ha sido genial. Gracias por referirme; si algún día puedo devolverte el favor, aquí estoy.
"""
    path = OUT / "mensajes-referencia.md"
    path.write_text(txt, encoding="utf-8")
    return path


def build_searches():
    txt = f"""# Búsquedas de LinkedIn para encontrar a tu referente

45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Todo manual: nada de extensiones que visiten perfiles, extraigan datos o envíen invitaciones (Condiciones de uso de LinkedIn).

## 1. Búsqueda de personas en la empresa
1. Barra de búsqueda › escribe la palabra clave › Intro › filtro **Personas**.
2. **Empresa actual**: la empresa de la vacante (en el ejemplo, Lumora).
3. **Conexiones**: 1.er y 2.º grado.
4. **Todos los filtros** › Ubicaciones (si buscas a alguien de tu país o zona horaria) y Escuela (si quieres alumni).
5. Abre los perfiles uno a uno. Mira: equipo, antigüedad, actividad reciente y contactos en común.

La barra admite booleanas: comillas para frases exactas, OR, AND y NOT en mayúsculas, y paréntesis.

## 2. Booleanas por perfil (cambia «payments» por el nombre del equipo)

| Buscas trabajo de… | Pega en la barra |
|---|---|
| Diseño de producto | {BOOLEAN} |
| Ingeniería | ("software engineer" OR "frontend" OR "backend" OR "engineering manager") AND payments |
| Producto | ("product manager" OR "product owner" OR "head of product") AND payments |
| Datos | ("data analyst" OR "data scientist" OR "analytics engineer") AND (risk OR payments) |
| Marketing | ("growth marketing" OR "product marketing" OR "content") AND (B2B OR SaaS) |
| Ventas y CS | ("account executive" OR "customer success" OR "solutions engineer") NOT (intern OR becario) |
| Operaciones y RR. HH. | ("people partner" OR "operations" OR "talent") NOT recruiter |

## 3. Alumni de tu universidad
- linkedin.com/school/<tu-universidad>/people (la URL de la página de tu universidad + /people).
- Buscador «Buscar alumnos por cargo, palabra clave o empresa» › escribe la empresa.
- Filtro «Dónde trabajan» › la empresa; «Qué hacen» › tu área.
- Haber estudiado en el mismo sitio es un motivo verdadero para la invitación.

## 4. Otras pistas
- En la oferta de LinkedIn, el bloque de personas de tu red que trabajan allí.
- La página de la empresa › Personas: filtra por área y por ubicación.
- Organigramas públicos (por ejemplo, The Org) para entender quién está en cada equipo.
- Blog de ingeniería o de diseño de la empresa, charlas y podcasts: quien publica suele estar en el equipo y te da el motivo.

## 5. Cómo leer un perfil (2 minutos)
1. ¿Está en el equipo de la vacante o colabora con él a diario?
2. ¿Lleva 6 meses o más? (conoce el proceso y suele poder referir)
3. ¿Ha publicado o comentado en los últimos 30 días? (lee LinkedIn: contestará)
4. ¿Tenéis algo verdadero en común? (universidad, empresa anterior, contacto, una publicación suya)
5. Escribe el motivo en una frase en la pestaña Personas. Sin motivo, todavía no le escribas.
"""
    path = OUT / "busquedas-linkedin-referencias.md"
    path.write_text(txt, encoding="utf-8")
    return path


def build_prompts():
    src = (ROOT / "src/lib/challenges/videos/referencias-internas.ts").read_text(encoding="utf-8")

    def const(name):
        i = src.index(f"export const {name} = `") + len(f"export const {name} = `")
        return src[i: src.index("`;", i)]

    txt = f"""# Proyecto de Claude y prompts · referencias internas

45 MIN CHALLENGE · ActiveXRemote · Remote Professional. Caso de EJEMPLO inventado (Dani Ortega, Lumora). Cambia lo que va entre [corchetes].

## Montar el proyecto (2 minutos)
1. claude.ai › Proyectos › Crear proyecto › nombre «Referencias».
2. Instrucciones del proyecto: pega el bloque de abajo con tus datos reales.
3. Añade al proyecto tu CV (PDF o texto) y el texto completo de la oferta.
4. Un chat nuevo por persona: así cada conversación queda separada.

## Instrucciones del proyecto
```
{const("PROJECT_INSTRUCTIONS")}
```

## 1. Ordenar el mapa
```
{const("PROMPT_MAP")}
```

## 2. La secuencia
```
{const("PROMPT_SEQUENCE")}
```

## 3. Las tres líneas
```
{const("PROMPT_BLURB")}
```

## 4. Responder
```
{const("PROMPT_REPLY")}
```

## 5. Email (último recurso)
```
{const("PROMPT_EMAIL")}
```

## 6. Agradecimiento y seguimiento
```
Me han referido [Marta Llobet] y el proceso va por [fase]. Escribe un mensaje de menos de 300 caracteres para agradecerle y contarle cómo va, sin pedir nada más. Si la fase es «no seleccionado», agradece igual y ofrécete a devolverle el favor.
```

## Revisión antes de enviar
- ¿Es verdad cada frase? ¿Hay algo que Claude haya inventado?
- ¿La invitación tiene 200 caracteres o menos y no pide nada?
- ¿El M2 lleva el ID y dos preguntas concretas?
- ¿El M3 tiene una salida fácil y el kit debajo?
"""
    path = OUT / "prompts-claude-referencias.md"
    path.write_text(txt, encoding="utf-8")
    return path


def check(paths):
    wb = load_workbook(paths[0])
    assert wb.sheetnames == ["Instrucciones", "Supuestos", "Personas", "Secuencia", "Patrones", "Embudo"], wb.sheetnames
    ps = wb["Personas"]
    for i, p in enumerate(PEOPLE):
        r = 5 + i
        assert ps[f"A{r}"].value == f"{p[0]} {p[1]}"
        assert str(ps[f"J{r}"].value).startswith("=IF(")
    # Cifras que dice el vídeo.
    sc = {f"{p[0]} {p[1]}": score(p) for p in PEOPLE}
    assert sc["Marta Llobet"] == 10 and sc["Sofía Reis"] == 9 and sc["Irene Costa"] == 8 and sc["Tomás Ehrlich"] == 3, sc
    assert [score(p) for p in PEOPLE] == sorted([score(p) for p in PEOPLE], reverse=True)
    assert len(INVITE) <= 200
    assert workday(dt.date(2026, 12, 3), 5) == dt.date(2026, 12, 11)
    assert pattern_py("Álex", "Duarte", "nombre.apellido") == "alex.duarte"
    assert pattern_py("Sofía", "Reis", "napellido") == "sreis"
    sq = wb["Secuencia"]
    assert "WORKDAY(F5,Supuestos!$C$16,Supuestos!$H$5:$H$20)" in sq["G5"].value
    pt = wb["Patrones"]
    assert pt["C5"].value in PATTERNS and "MATCH($C$5,$F$7:$M$7,0)" in pt["D8"].value
    for p in paths:
        assert p.exists() and p.stat().st_size > 1000, p
    print("Puntos:", sc)


if __name__ == "__main__":
    out = [build_xlsx(), build_guide(), build_kit(), build_messages(), build_searches(), build_prompts()]
    check(out)
    for p in out:
        print("✓", p.relative_to(ROOT), f"{p.stat().st_size // 1024} KB")
