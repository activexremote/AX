#!/usr/bin/env python3
"""Descargables del challenge «Consigue tus primeros 100 leads con IA» (versión PRO).

Genera en private/challenges/primeros-100-leads/:
  - cifra-base-100-leads.xlsx          Base comercial con puntuación, tiers, supresión, créditos y dashboard.
  - hubspot-importar-100-leads.csv     Los 100 leads cualificados con las cabeceras de HubSpot.
  - prompts-clay-y-reglas.md           ICP, prompts de sistema para Clay (Use AI) y reglas de QA.
  - rgpd-interes-legitimo-b2b.docx     Evaluación de interés legítimo + texto informativo (art. 14 RGPD).
  - playbook-primeros-100-leads.pdf    SOP paso a paso con filtros, presupuesto de créditos y QA.

Caso inventado: «Cifra», dirección financiera a tiempo parcial (CFO fraccional)
para startups de software de 10 a 50 personas en España y Portugal. Todas las
personas, empresas y dominios son ficticios (dominio .example, reservado por la
RFC 2606: nunca llega a nadie real).

Uso:  python3 scripts/challenges/primeros-100-leads/build.py
"""
from __future__ import annotations

import csv
import random
from datetime import date, timedelta
from pathlib import Path

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "primeros-100-leads"
OUT.mkdir(parents=True, exist_ok=True)

TODAY = date(2026, 12, 2)

# ── Paleta ────────────────────────────────────────────────
INK = "161326"
INDIGO = "5B4BF5"
CORAL = "E4462F"
INPUT = "FFF4C2"  # celdas que rellena el alumno
HEAD = "EFEDFB"
OKF = "E7F6F3"
BADF = "FDECEA"
WARNF = "FFF4DC"

# ══════════════════════════════════════════════════════════
#  1. Los datos del ejemplo
# ══════════════════════════════════════════════════════════
rnd = random.Random(2026)

FIRST_ES = ["Marta", "Lucía", "Daniel", "Pablo", "Ana", "Iñaki", "Sara", "Hugo", "Carmen", "Javier", "Laura", "Álvaro",
            "Nuria", "Sergio", "Elena", "Marc", "Irene", "Rubén", "Paula", "Óscar", "Clara", "Adrián", "Noelia", "Jordi",
            "Raquel", "Víctor", "Alba", "Gonzalo", "Ainhoa", "Íker"]
FIRST_PT = ["Rui", "Joana", "Tiago", "Inês", "João", "Beatriz", "Miguel", "Mariana", "Pedro", "Catarina", "Diogo",
            "Rita", "André", "Sofia", "Nuno", "Leonor", "Bruno", "Marta", "Ricardo", "Teresa"]
LAST_ES = ["Gil", "Prat", "Vera", "Mena", "Ruiz", "Sola", "Lobo", "Sanz", "Ortega", "Navarro", "Molina", "Delgado",
           "Castro", "Ibáñez", "Rovira", "Serrano", "Campos", "Vidal", "Herrera", "Pastor", "Font", "Aguirre", "Lozano",
           "Esteve", "Marín", "Rey", "Soler", "Cano", "Llorente", "Bravo"]
LAST_PT = ["Costa", "Reis", "Silva", "Santos", "Ferreira", "Pereira", "Oliveira", "Martins", "Sousa", "Lopes",
           "Carvalho", "Gomes", "Ribeiro", "Pinto", "Moreira", "Teixeira", "Correia", "Mendes", "Nunes", "Faria"]
PRE = ["Tallo", "Nimbo", "Ondas", "Brisa", "Lumo", "Pinar", "Sarga", "Faro", "Quanta", "Dunas", "Alba", "Rumbo",
       "Trazo", "Nodo", "Vela", "Cobre", "Marea", "Prisma", "Senda", "Arce", "Lince", "Ámbar", "Kora", "Nube", "Tela",
       "Hilo", "Zafiro", "Mirto", "Coral", "Atlas", "Bruma", "Cima", "Delta", "Eco", "Fénix", "Gaia", "Halo", "Iris",
       "Júcar", "Lira", "Mosto", "Nácar", "Oasis", "Pétalo", "Quilla", "Roble", "Sauce", "Tilo", "Umbra", "Vado",
       "Xisto", "Yuca", "Zenit", "Aurora", "Boreal", "Cardo", "Duna", "Estela", "Flora", "Grana", "Hiedra", "Índigo",
       "Jara", "Kiwi", "Laurel", "Magma", "Nogal", "Olmo", "Pampa", "Quimera", "Ría", "Salvia", "Tundra", "Uva",
       "Vértice", "Yeso", "Zarza", "Ancla", "Bahía", "Cuarzo", "Dalia", "Ébano", "Fresno", "Grafito", "Helio",
       "Ítaca", "Jade", "Koala", "Lava", "Mimbre", "Neón", "Ópalo", "Pino", "Quark", "Rubí", "Sílex", "Topacio",
       "Urano", "Vidrio", "Yunque", "Zinc", "Acacia", "Bambú", "Ceiba", "Drago", "Encina", "Fuego", "Glaciar"]
SUF = ["Software", "Labs", "Data", "CRM", "Pay", "Analytics", "Cloud", "HR", "Legal", "Health", "Logistics",
       "Learning", "Retail", "Ops", "AI", "Tech"]
VERTICAL = {
    "Software": "software de gestión para pymes", "Labs": "herramientas internas para equipos de producto",
    "Data": "analítica para comercios", "CRM": "un CRM para inmobiliarias", "Pay": "pagos recurrentes para gimnasios",
    "Analytics": "cuadros de mando para hoteles", "Cloud": "copias de seguridad para despachos",
    "HR": "nóminas y fichajes para startups", "Legal": "firma electrónica para despachos",
    "Health": "agendas para clínicas dentales", "Logistics": "rutas de reparto para distribuidoras",
    "Learning": "formación online para empresas", "Retail": "inventario para tiendas físicas",
    "Ops": "automatización de operaciones para agencias", "AI": "asistentes de IA para atención al cliente",
    "Tech": "software de reservas para restaurantes",
}
CITIES = {"ES": ["Madrid", "Barcelona", "Valencia", "Bilbao", "Sevilla", "Málaga", "Zaragoza"],
          "PT": ["Lisboa", "Oporto", "Braga", "Coímbra"]}

# Tipo de cargo → puntos (se editan en «Supuestos»)
ROLES = [
    ("CEO / Fundador", ["CEO & Co-founder", "Founder & CEO", "CEO", "Co-founder"]),
    ("Finanzas", ["Head of Finance", "Finance Manager", "CFO (interino)"]),
    ("Operaciones", ["COO", "Head of Operations", "Co-founder & COO"]),
    ("Otro", ["Head of Growth", "Product Lead", "CTO"]),
]
# Señal → puntos y una frase de ejemplo (lo que devuelve la columna de IA)
SIGNALS = {
    "Ronda ≤ 12 meses": "anunció una ronda semilla este año",
    "Contratando finanzas": "busca un perfil de finanzas o administración",
    "Contratando (otros)": "tiene ofertas abiertas de ventas o producto",
    "Expansión internacional": "abre mercado fuera de su país",
    "Sin señal": "",
}
SIG_KEYS = list(SIGNALS)
ZB = ["valid", "catch-all", "invalid", "unknown"]


def slug(s: str) -> str:
    rep = str.maketrans("áéíóúüñçãõâêôàÁÉÍÓÚÜÑÇÃÕÂÊÔÀ", "aeiouuncaoaeoaAEIOUUNCAOAEOA")
    return "".join(ch for ch in s.translate(rep).lower() if ch.isalnum() or ch in "-.")


def make_people(n: int):
    rows = []
    used_co: set[str] = set()
    for i in range(n):
        country = "PT" if rnd.random() < 0.3 else "ES"
        fn = rnd.choice(FIRST_PT if country == "PT" else FIRST_ES)
        ln = rnd.choice(LAST_PT if country == "PT" else LAST_ES)
        while True:
            co_pre, co_suf = rnd.choice(PRE), rnd.choice(SUF)
            co = f"{co_pre} {co_suf}"
            if co not in used_co:
                used_co.add(co)
                break
        dom = f"{slug(co_pre)}{slug(co_suf)}.example"
        r = rnd.random()
        role_type = ROLES[0] if r < 0.55 else ROLES[1] if r < 0.75 else ROLES[2] if r < 0.9 else ROLES[3]
        title = rnd.choice(role_type[1])
        sig = rnd.choices(SIG_KEYS, weights=[22, 14, 26, 14, 24])[0]
        emp = rnd.randint(11, 50)
        city = rnd.choice(CITIES[country])
        what = VERTICAL[co_suf]
        detail = "Sin datos" if sig == "Sin señal" else f"Hace {what}; {SIGNALS[sig]}."
        fit = rnd.choices([5, 4, 3], weights=[30, 45, 25])[0]
        rows.append({
            "fn": fn, "ln": ln, "title": title, "role": role_type[0], "co": co, "web": dom, "country": country,
            "city": city, "emp": emp, "email": f"{slug(fn)}.{slug(ln)}@{dom}", "zb": "valid", "sig": sig,
            "detail": detail, "fit": fit, "why": "", "date": TODAY - timedelta(days=rnd.randint(0, 6)),
        })
    return rows


good = make_people(100)
# Los 24 que se quedan fuera, cada uno por un motivo visible en la hoja.
bad = make_people(22)
for j, p in enumerate(bad):
    if j < 8:
        p["zb"] = "invalid"
    elif j < 14:
        p["zb"] = "catch-all"
    elif j < 18:
        p["zb"] = "unknown" if j < 15 else "valid"
        if p["zb"] == "valid":
            p["fit"] = rnd.choice([1, 2])
            p["detail"] = "Agencia de marketing, no software." if j % 2 else "Ya tiene un CFO en plantilla."
            p["sig"] = "Sin señal"
    else:
        p["fit"] = rnd.choice([1, 2])
        p["detail"] = "Consultora de software a medida, no producto."
        p["sig"] = "Sin señal"
# Una agencia con nombre fijo: es la que sale en el vídeo con encaje 1.
_v = bad[15]
_v.update(co="Vértice Digital", web="verticedigital.example", fit=1, role="CEO / Fundador", title="Managing Partner",
          email=f"{slug(_v['fn'])}.{slug(_v['ln'])}@verticedigital.example", detail="Agencia de marketing para marcas de moda.")
dups = [dict(good[3]), dict(good[60])]  # misma persona importada dos veces (de Apollo y de Clay)
# Dos personas que ya pidieron no recibir mensajes: están en Leads y en Supresión.
suppressed_rows = [make_people(1)[0] for _ in range(2)]
ALL = good[:50] + bad[:11] + [dups[0]] + good[50:] + bad[11:] + [dups[1]] + suppressed_rows
# 100 + 22 + 2 + 2 = 126 filas importadas → 100 cualificadas
SUPPRESSION = [(r["email"], "Pidió la baja respondiendo a un mensaje", TODAY - timedelta(days=40)) for r in suppressed_rows]

for p in ALL:
    if not p["why"]:
        p["why"] = {5: "SaaS 10–50, señal clara y decisor", 4: "Encaja; señal débil o cargo no financiero",
                    3: "Encaja en tamaño; poca información", 2: "Tiene CFO o no es producto",
                    1: "Agencia o consultora: excluida"}[p["fit"]]


# Mismo cálculo que la fórmula de la hoja, para el CSV de HubSpot y para comprobar.
W = {"fit": 10, "valid": 10, "catch": 3, "min_fit": 3, "tierA": 90, "tierB": 70}
ROLE_PTS = {"CEO / Fundador": 15, "Finanzas": 15, "Operaciones": 10, "Otro": 5}
SIG_PTS = {"Ronda ≤ 12 meses": 25, "Contratando finanzas": 25, "Contratando (otros)": 15,
           "Expansión internacional": 15, "Sin señal": 0}
supp_emails = {e for e, _, _ in SUPPRESSION}


def score(p, seen):
    dup = p["email"] in seen
    seen.add(p["email"])
    blocked = dup or p["email"] in supp_emails or p["zb"] == "invalid"
    pts = 0 if blocked else (p["fit"] * W["fit"] + SIG_PTS[p["sig"]] + ROLE_PTS[p["role"]]
                             + (W["valid"] if p["zb"] == "valid" else W["catch"] if p["zb"] == "catch-all" else 0))
    q = (p["zb"] == "valid" and p["fit"] >= W["min_fit"] and not dup and p["email"] not in supp_emails)
    tier = "—" if not q else "A" if pts >= W["tierA"] else "B" if pts >= W["tierB"] else "C"
    return pts, q, tier


seen: set[str] = set()
for p in ALL:
    p["score"], p["q"], p["tier"] = score(p, seen)
QUAL = [p for p in ALL if p["q"]]
assert len(QUAL) == 100, len(QUAL)
N = len(ALL)

# ══════════════════════════════════════════════════════════
#  2. La hoja de cálculo
# ══════════════════════════════════════════════════════════
thin = Side(style="thin", color="D9D6EA")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)


def head(ws, row, cols, fill=HEAD, start=1):
    for c in range(start, cols + 1):
        cell = ws.cell(row=row, column=c)
        cell.font = Font(bold=True, color=INK)
        cell.fill = PatternFill("solid", fgColor=fill)
        cell.border = BOX
        cell.alignment = Alignment(vertical="center", wrap_text=True)


def title(ws, text, sub):
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, color="6C6880")


wb = Workbook()

# ── Instrucciones ─────────────────────────────────────────
ws = wb.active
ws.title = "Instrucciones"
title(ws, "Cifra · Base comercial de 100 leads", "45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo inventado: personas, empresas y dominios ficticios (.example)")
steps = [
    ("1", "Supuestos", "Ajusta los pesos de la puntuación y los umbrales de tier. Sólo se editan las celdas amarillas."),
    ("2", "Leads", "Pega debajo de la fila 1 lo que exportas de Clay (columnas A–S, en el mismo orden). Las columnas T–X se calculan solas: arrastra las fórmulas si añades filas."),
    ("3", "Leads · K", "Estado de ZeroBounce tal cual: valid, catch-all, invalid o unknown. Sólo cualifica «valid»."),
    ("4", "Supresión", "Quien pide no recibir mensajes va aquí para siempre. La columna U de Leads lo detecta y bloquea la fila."),
    ("5", "Créditos", "Antes de enriquecer, mira cuántos créditos gratis te quedan este mes y cuántos vas a gastar."),
    ("6", "Dashboard", "Comprueba el embudo: importados → email válido → encaje ≥ mínimo → cualificados. Objetivo: 100."),
    ("7", "HubSpot", "Filtra Leads por Cualifica = Sí, exporta a CSV y usa hubspot-importar-100-leads.csv como modelo de cabeceras."),
]
ws.append([])
ws.append(["Paso", "Pestaña", "Qué hacer"])
head(ws, 4, 3)
for s in steps:
    ws.append(list(s))
ws.append([])
ws.append(["", "Leyenda", "Amarillo = dato de entrada · Blanco = fórmula (no lo sobrescribas) · Verde = tier A"])
ws.cell(row=ws.max_row, column=3).fill = PatternFill("solid", fgColor=INPUT)
ws.append(["", "Aviso", "Guía práctica, no asesoría legal. La base legal y el canal de contacto dependen de tu caso y del país: confírmalo con un profesional."])
ws.column_dimensions["A"].width = 7
ws.column_dimensions["B"].width = 16
ws.column_dimensions["C"].width = 120
for r in ws.iter_rows(min_row=5, max_row=ws.max_row):
    for c in r:
        c.alignment = Alignment(wrap_text=True, vertical="top")

# ── Supuestos ─────────────────────────────────────────────
sp = wb.create_sheet("Supuestos")
title(sp, "Supuestos de la puntuación (0–100)", "Cambia los valores amarillos: toda la hoja Leads se recalcula.")
sp["B4"], sp["C4"], sp["D4"] = "Parámetro", "Valor", "Para qué sirve"
head(sp, 4, 4, start=2)
params = [
    ("Puntos por punto de encaje (1–5)", W["fit"], "Encaje IA × este valor. Con 10, el encaje pesa hasta 50 puntos."),
    ("Puntos si email = valid", W["valid"], "ZeroBounce dice que existe y acepta correo."),
    ("Puntos si email = catch-all", W["catch"], "El dominio acepta todo: no se puede confirmar. No cualifica, pero puntúa para revisarlo a mano."),
    ("Encaje mínimo para cualificar", W["min_fit"], "Por debajo, la fila no entra en los 100."),
    ("Umbral tier A", W["tierA"], "Puntuación desde la que un lead es prioridad de esta semana."),
    ("Umbral tier B", W["tierB"], "Puntuación desde la que un lead es de la segunda tanda."),
]
for i, (k, v, d) in enumerate(params):
    r = 5 + i
    sp.cell(row=r, column=2, value=k)
    c = sp.cell(row=r, column=3, value=v)
    c.fill = PatternFill("solid", fgColor=INPUT)
    sp.cell(row=r, column=4, value=d)
# C5 fit · C6 valid · C7 catch · C8 min_fit · C9 tierA · C10 tierB
sp["B12"], sp["C12"] = "Tipo de cargo", "Puntos"
head(sp, 12, 3, start=2)
for i, (k, v) in enumerate(ROLE_PTS.items()):
    sp.cell(row=13 + i, column=2, value=k)
    sp.cell(row=13 + i, column=3, value=v).fill = PatternFill("solid", fgColor=INPUT)
# B13:C16
sp["B18"], sp["C18"] = "Señal de compra (columna de IA)", "Puntos"
head(sp, 18, 3, start=2)
for i, (k, v) in enumerate(SIG_PTS.items()):
    sp.cell(row=19 + i, column=2, value=k)
    sp.cell(row=19 + i, column=3, value=v).fill = PatternFill("solid", fgColor=INPUT)
# B19:C23
sp["B25"] = "Máximo posible"
sp["C25"] = "=5*C5+MAX(C19:C23)+MAX(C13:C16)+C6"
sp["C25"].font = Font(bold=True)
sp["D25"] = "Debería dar 100. Si cambias pesos, mantén el total cerca de 100 para leerlo como porcentaje."
for col, w in zip("ABCD", (3, 38, 10, 90)):
    sp.column_dimensions[col].width = w

# ── Supresión ─────────────────────────────────────────────
su = wb.create_sheet("Supresión")
title(su, "Lista de supresión (no contactar)", "Quien se opone (art. 21 RGPD) o pide la baja se queda aquí. No se borra nunca de esta pestaña.")
su.append([])
su.append(["#", "Email", "Motivo", "Fecha"])
head(su, 4, 4)
for i, (e, m, d) in enumerate(SUPPRESSION):
    su.append([i + 1, e, m, d])
    su.cell(row=su.max_row, column=4).number_format = "DD/MM/YYYY"
for col, w in zip("ABCD", (5, 42, 46, 14)):
    su.column_dimensions[col].width = w
SUPP_RANGE = "'Supresión'!$B$5:$B$500"

# ── Leads ─────────────────────────────────────────────────
ld = wb.create_sheet("Leads", 2)
cols = [
    ("ID", 6), ("Nombre", 11), ("Apellidos", 12), ("Cargo", 20), ("Tipo de cargo", 15), ("Empresa", 18),
    ("Web", 22), ("País", 6), ("Ciudad", 10), ("Empleados", 9), ("Email", 32), ("Estado ZeroBounce", 12),
    ("Señal (categoría)", 20), ("Señal (frase IA)", 46), ("Encaje IA (1–5)", 9), ("Motivo encaje", 34),
    ("Fuente del dato", 20), ("Fecha obtención", 12), ("Base legal", 18), ("¿Duplicado?", 10), ("¿En supresión?", 10),
    ("Puntuación", 10), ("Cualifica", 9), ("Tier", 6), ("Estado comercial", 14), ("Próximo paso", 34),
]
# A..Z : A ID, B Nombre, C Apellidos, D Cargo, E Tipo, F Empresa, G Web, H País, I Ciudad, J Empleados,
#        K Email, L ZB, M Señal, N Frase, O Encaje, P Motivo, Q Fuente, R Fecha, S Base legal,
#        T Duplicado, U Supresión, V Puntuación, W Cualifica, X Tier, Y Estado, Z Próximo paso
for i, (h, w) in enumerate(cols, start=1):
    ld.cell(row=1, column=i, value=h)
    ld.column_dimensions[get_column_letter(i)].width = w
head(ld, 1, len(cols))
ld.freeze_panes = "C2"
LAST = N + 1
for i, p in enumerate(ALL):
    r = i + 2
    vals = [f"L{i + 1:03d}", p["fn"], p["ln"], p["title"].strip(), p["role"], p["co"], f"https://{p['web']}",
            p["country"], p["city"], p["emp"], p["email"], p["zb"], p["sig"], p["detail"], p["fit"], p["why"],
            "Apollo + Clay (ejemplo)", p["date"], "Interés legítimo B2B"]
    for c, v in enumerate(vals, start=1):
        ld.cell(row=r, column=c, value=v)
    ld.cell(row=r, column=18).number_format = "DD/MM/YYYY"
    ld.cell(row=r, column=20, value=f'=IF(COUNTIF($K$2:K{r},K{r})>1,"Sí","No")')
    ld.cell(row=r, column=21, value=f'=IF(COUNTIF({SUPP_RANGE},K{r})>0,"Sí","No")')
    ld.cell(row=r, column=22, value=(
        f'=IF(OR(T{r}="Sí",U{r}="Sí",L{r}="invalid"),0,'
        f"O{r}*Supuestos!$C$5"
        f"+IFERROR(VLOOKUP(M{r},Supuestos!$B$19:$C$23,2,FALSE),0)"
        f"+IFERROR(VLOOKUP(E{r},Supuestos!$B$13:$C$16,2,FALSE),0)"
        f'+IF(L{r}="valid",Supuestos!$C$6,IF(L{r}="catch-all",Supuestos!$C$7,0)))'))
    ld.cell(row=r, column=23, value=f'=IF(AND(L{r}="valid",O{r}>=Supuestos!$C$8,T{r}="No",U{r}="No"),"Sí","No")')
    ld.cell(row=r, column=24, value=f'=IF(W{r}="No","—",IF(V{r}>=Supuestos!$C$9,"A",IF(V{r}>=Supuestos!$C$10,"B","C")))')
    ld.cell(row=r, column=25, value="No contactar" if p["email"] in supp_emails else "Nuevo")
    nxt = ""
    if p["tier"] == "A":
        nxt = "Invitación en LinkedIn con nota (sin pitch) · semana 1"
    elif p["tier"] == "B":
        nxt = "Seguir en LinkedIn y comentar · semana 2"
    ld.cell(row=r, column=26, value=nxt)
    for c in range(1, len(cols) + 1):
        cell = ld.cell(row=r, column=c)
        cell.border = BOX
        if c in (5, 12, 13, 15, 25, 26):
            cell.fill = PatternFill("solid", fgColor=INPUT)
# Fila de totales
tr = LAST + 2
ld.cell(row=tr, column=11, value="TOTALES").font = Font(bold=True)
ld.cell(row=tr, column=12, value=f'=COUNTIF(L2:L{LAST},"valid")&" valid"')
ld.cell(row=tr, column=15, value=f"=AVERAGE(O2:O{LAST})").number_format = "0.0"
ld.cell(row=tr, column=20, value=f'=COUNTIF(T2:T{LAST},"Sí")')
ld.cell(row=tr, column=21, value=f'=COUNTIF(U2:U{LAST},"Sí")')
ld.cell(row=tr, column=22, value=f'=AVERAGEIF(W2:W{LAST},"Sí",V2:V{LAST})').number_format = "0.0"
ld.cell(row=tr, column=23, value=f'=COUNTIF(W2:W{LAST},"Sí")')
for c in range(11, 24):
    ld.cell(row=tr, column=c).font = Font(bold=True)
    ld.cell(row=tr, column=c).fill = PatternFill("solid", fgColor=HEAD)

# Validaciones (desplegables)
dv_role = DataValidation(type="list", formula1="=Supuestos!$B$13:$B$16", allow_blank=True)
dv_sig = DataValidation(type="list", formula1="=Supuestos!$B$19:$B$23", allow_blank=True)
dv_zb = DataValidation(type="list", formula1='"valid,catch-all,invalid,unknown"', allow_blank=True)
dv_fit = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True,
                        showErrorMessage=True, errorTitle="Encaje", error="Un número entero del 1 al 5.")
dv_est = DataValidation(type="list", formula1='"Nuevo,Contactado,Respondió,Reunión,Descartado,No contactar"', allow_blank=True)
dv_legal = DataValidation(type="list", formula1='"Interés legítimo B2B,Consentimiento,Relación contractual previa"', allow_blank=True)
for dv, col in ((dv_role, "E"), (dv_sig, "M"), (dv_zb, "L"), (dv_fit, "O"), (dv_est, "Y"), (dv_legal, "S")):
    ld.add_data_validation(dv)
    dv.add(f"{col}2:{col}1000")
# Formato condicional
green = PatternFill("solid", fgColor="CDEFD8")
ld.conditional_formatting.add(f"A2:Z{LAST}", FormulaRule(formula=[f'$X2="A"'], fill=green))
ld.conditional_formatting.add(f"A2:Z{LAST}", FormulaRule(formula=[f'$W2="No"'], font=Font(color="9A96AD")))
ld.conditional_formatting.add(f"L2:L{LAST}", CellIsRule(operator="equal", formula=['"invalid"'], fill=PatternFill("solid", fgColor=BADF)))
ld.conditional_formatting.add(f"L2:L{LAST}", CellIsRule(operator="equal", formula=['"catch-all"'], fill=PatternFill("solid", fgColor=WARNF)))
ld.auto_filter.ref = f"A1:Z{LAST}"

# ── Créditos ──────────────────────────────────────────────
cr = wb.create_sheet("Créditos")
title(cr, "Presupuesto de créditos del mes", f"Planes gratuitos publicados el {TODAY.strftime('%d/%m/%Y')}. Compruébalos en la web de cada herramienta: cambian a menudo.")
cr.append([])
cr.append(["Herramienta", "Qué gasta", "Gratis al mes", "Coste por uso (créditos)", "Usos previstos", "Créditos usados", "Te sobran", "Precio extra (€ / crédito)", "Coste extra (€)"])
head(cr, 4, 9)
credit_rows = [
    ("Apollo · Free", "Ver un email (1) · ver un móvil (8)", 75, 1, 75, 0),
    ("Clay · Free", "Data credits: buscar email en cascada (≈1 por búsqueda)", 100, 1, 55, 0.05),
    ("Clay · Free", "Actions: 2 columnas de IA × 130 filas (con tu clave)", 500, 1, 260, 0.004),
    ("ZeroBounce · Freemium", "Validar un email", 100, 1, 100, 0.0195),
    ("MillionVerifier · bienvenida", "Validar un email (100 una sola vez, no caducan)", 100, 1, 26, 0.0018),
    ("HubSpot · Free CRM", "Contactos (límite de la cuenta, no mensual)", 1000, 1, 100, 0),
]
for i, row in enumerate(credit_rows):
    r = 5 + i
    for c, v in enumerate(row[:5], start=1):
        cr.cell(row=r, column=c, value=v)
    cr.cell(row=r, column=8, value=row[5])
    for c in (3, 4, 5, 8):
        cr.cell(row=r, column=c).fill = PatternFill("solid", fgColor=INPUT)
    cr.cell(row=r, column=6, value=f"=D{r}*E{r}")
    cr.cell(row=r, column=7, value=f"=C{r}-F{r}")
    cr.cell(row=r, column=9, value=f"=MAX(0,-G{r})*H{r}")
    cr.cell(row=r, column=8).number_format = '#,##0.0000 "€"'
    cr.cell(row=r, column=9).number_format = '#,##0.00 "€"'
tot = 5 + len(credit_rows)
cr.cell(row=tot, column=1, value="TOTAL coste extra este mes").font = Font(bold=True)
cr.cell(row=tot, column=9, value=f"=SUM(I5:I{tot - 1})").number_format = '#,##0.00 "€"'
cr.cell(row=tot, column=9).font = Font(bold=True)
cr.conditional_formatting.add(f"G5:G{tot - 1}", CellIsRule(operator="lessThan", formula=["0"], fill=PatternFill("solid", fgColor=BADF)))
cr.cell(row=tot + 2, column=1, value="Cómo leerlo: si «Te sobran» sale en rojo, o reduces filas (filtra antes) o pagas el extra. En el ejemplo, ZeroBounce valida 100 y MillionVerifier las 26 restantes con sus créditos de bienvenida: 0 €.")
cr.cell(row=tot + 3, column=1, value="Precio extra: estimación por crédito a partir de los packs publicados (ZeroBounce: 39 US$ por 2.000, compra mínima; MillionVerifier: 89 US$ por 50.000). Clay y Apollo no venden créditos sueltos en Free: cámbialo por el precio de tu plan si subes.")
for col, w in zip("ABCDEFGHI", (24, 44, 13, 14, 13, 13, 11, 16, 14)):
    cr.column_dimensions[col].width = w

# ── Dashboard ─────────────────────────────────────────────
db = wb.create_sheet("Dashboard", 1)
title(db, "Dashboard · ¿Tienes tus 100?", "Todo se calcula desde la pestaña Leads.")
L = f"Leads!$A$2:$Z${LAST}"
rng = lambda col: f"Leads!${col}$2:${col}${LAST}"  # noqa: E731
db["B4"], db["C4"], db["D4"] = "Embudo", "Filas", "% sobre importados"
head(db, 4, 4, start=2)
funnel = [
    ("Importados de Clay", f'=COUNTA({rng("A")})'),
    ("Email valid (ZeroBounce)", f'=COUNTIF({rng("L")},"valid")'),
    ("…y encaje ≥ mínimo", f'=COUNTIFS({rng("L")},"valid",{rng("O")},">="&Supuestos!$C$8)'),
    ("…sin duplicados ni supresión = CUALIFICAN", f'=COUNTIF({rng("W")},"Sí")'),
]
for i, (k, f) in enumerate(funnel):
    r = 5 + i
    db.cell(row=r, column=2, value=k)
    db.cell(row=r, column=3, value=f)
    db.cell(row=r, column=4, value=f"=IF($C$5=0,0,C{r}/$C$5)").number_format = "0%"
db["B8"].font = Font(bold=True)
db["C8"].font = Font(bold=True, color=INDIGO, size=14)
db["B10"] = "Objetivo"
db["C10"] = 100
db["C10"].fill = PatternFill("solid", fgColor=INPUT)
db["D10"] = '=IF(C8>=C10,"✓ Objetivo cumplido","Faltan "&(C10-C8)&" leads: amplía la búsqueda en Apollo")'

db["B12"], db["C12"], db["D12"] = "Tier", "Leads", "Puntuación media"
head(db, 12, 4, start=2)
for i, tname in enumerate(["A", "B", "C"]):
    r = 13 + i
    db.cell(row=r, column=2, value=tname)
    db.cell(row=r, column=3, value=f'=COUNTIF({rng("X")},B{r})')
    db.cell(row=r, column=4, value=f'=IFERROR(AVERAGEIF({rng("X")},B{r},{rng("V")}),0)').number_format = "0.0"
db["B16"], db["C16"] = "Total", "=SUM(C13:C15)"
db["B16"].font = db["C16"].font = Font(bold=True)

db["B18"], db["C18"], db["D18"] = "Señal de compra", "Cualificados", "% de los cualificados"
head(db, 18, 4, start=2)
for i, sname in enumerate(SIG_KEYS):
    r = 19 + i
    db.cell(row=r, column=2, value=sname)
    db.cell(row=r, column=3, value=f'=COUNTIFS({rng("M")},B{r},{rng("W")},"Sí")')
    db.cell(row=r, column=4, value=f"=IF($C$8=0,0,C{r}/$C$8)").number_format = "0%"

db["F4"], db["G4"], db["H4"] = "País", "Cualificados", "Tier A"
head(db, 4, 8, start=6)
for i, cc in enumerate(["ES", "PT"]):
    r = 5 + i
    db.cell(row=r, column=6, value=cc)
    db.cell(row=r, column=7, value=f'=COUNTIFS({rng("H")},F{r},{rng("W")},"Sí")')
    db.cell(row=r, column=8, value=f'=COUNTIFS({rng("H")},F{r},{rng("X")},"A")')
db["F8"], db["G8"] = "Motivos de descarte", "Filas"
head(db, 8, 7, start=6)
discard = [
    ("Email invalid", f'=COUNTIF({rng("L")},"invalid")'),
    ("Email catch-all / unknown", f'=COUNTIF({rng("L")},"catch-all")+COUNTIF({rng("L")},"unknown")'),
    ("Encaje bajo (email valid)", f'=COUNTIFS({rng("L")},"valid",{rng("O")},"<"&Supuestos!$C$8)'),
    ("Duplicados", f'=COUNTIF({rng("T")},"Sí")'),
    ("En supresión", f'=COUNTIF({rng("U")},"Sí")'),
]
for i, (k, f) in enumerate(discard):
    db.cell(row=9 + i, column=6, value=k)
    db.cell(row=9 + i, column=7, value=f)
for col, w in zip("ABCDEFGH", (3, 40, 12, 20, 3, 28, 12, 10)):
    db.column_dimensions[col].width = w
ch = BarChart()
ch.type = "col"
ch.title = "Leads cualificados por tier"
ch.y_axis.title = "Leads"
ch.add_data(Reference(db, min_col=3, min_row=12, max_row=15), titles_from_data=True)
ch.set_categories(Reference(db, min_col=2, min_row=13, max_row=15))
ch.height, ch.width = 7, 12
ch.legend = None
db.add_chart(ch, "F16")

xlsx_path = OUT / "cifra-base-100-leads.xlsx"
wb.save(xlsx_path)

# ══════════════════════════════════════════════════════════
#  3. CSV para importar en HubSpot
# ══════════════════════════════════════════════════════════
COUNTRY = {"ES": "Spain", "PT": "Portugal"}
with open(OUT / "hubspot-importar-100-leads.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["First Name", "Last Name", "Email", "Job Title", "Company Name", "Website URL", "Country/Region",
                "City", "Lifecycle Stage", "Lead Status", "Legal basis for processing contact's data",
                "Puntuacion ICP", "Tier ICP", "Senal de compra", "Fuente del dato", "Fecha de obtencion"])
    for p in sorted(QUAL, key=lambda x: -x["score"]):
        w.writerow([p["fn"], p["ln"], p["email"], p["title"].strip(), p["co"], f"https://{p['web']}",
                    COUNTRY[p["country"]], p["city"], "Lead", "New", "Legitimate interest – prospect/lead",
                    p["score"], p["tier"], p["detail"], "Apollo + Clay (ejemplo)", p["date"].isoformat()])

# ══════════════════════════════════════════════════════════
#  4. Prompts y reglas (Markdown)
# ══════════════════════════════════════════════════════════
PROMPTS = (ROOT / "scripts" / "challenges" / "primeros-100-leads" / "prompts.md").read_text(encoding="utf-8")
(OUT / "prompts-clay-y-reglas.md").write_text(PROMPTS, encoding="utf-8")

# ══════════════════════════════════════════════════════════
#  5. Evaluación de interés legítimo (Word)
# ══════════════════════════════════════════════════════════
from docx import Document  # noqa: E402
from docx.enum.text import WD_ALIGN_PARAGRAPH  # noqa: E402
from docx.oxml import OxmlElement  # noqa: E402
from docx.oxml.ns import qn  # noqa: E402
from docx.shared import Pt, RGBColor  # noqa: E402

doc = Document()
st = doc.styles["Normal"]
st.font.name = "Calibri"
st.font.size = Pt(10.5)


def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hexcolor)
    tcPr.append(shd)


def table(rows, widths=None, header=True):
    t = doc.add_table(rows=len(rows), cols=len(rows[0]))
    t.style = "Table Grid"
    for i, row in enumerate(rows):
        for j, v in enumerate(row):
            c = t.cell(i, j)
            c.text = v
            if header and i == 0:
                shade(c, HEAD)
                for r in c.paragraphs[0].runs:
                    r.bold = True
    doc.add_paragraph()
    return t


h = doc.add_heading("Evaluación de interés legítimo · prospección B2B", 0)
p = doc.add_paragraph()
r = p.add_run("Plantilla orientativa del 45 MIN CHALLENGE «Consigue tus primeros 100 leads con IA». Rellena los campos entre corchetes. "
              "No es asesoría legal: revísala con un profesional de protección de datos antes de usarla, sobre todo si contactas en varios países.")
r.italic = True
r.font.color.rgb = RGBColor(0x6C, 0x68, 0x80)

doc.add_heading("0. Datos del tratamiento", 1)
table([
    ["Campo", "Ejemplo (Cifra, inventado)", "Tu caso"],
    ["Responsable", "Cifra Finanzas S.L. (ejemplo) · NIF B-00000000 · privacidad@cifra.example", "[ ]"],
    ["Finalidad", "Identificar y contactar a personas con cargo de decisión en startups de software de 10–50 personas para ofrecer dirección financiera a tiempo parcial.", "[ ]"],
    ["Categorías de datos", "Nombre, apellidos, cargo, empresa, web, email profesional, ciudad, país, señal pública de la empresa (ronda, ofertas de empleo).", "[ ]"],
    ["Categorías que NO se tratan", "Teléfono móvil personal, email personal (gmail, hotmail…), datos de categorías especiales, datos de menores.", "[ ]"],
    ["Origen de los datos", "Apollo.io (base de datos B2B), enriquecimiento con Clay (cascada de proveedores) y web corporativa de la empresa.", "[ ]"],
    ["Encargados", "Apollo, Clay, ZeroBounce, HubSpot (comprueba que cada uno tiene contrato de encargado / DPA y garantías para transferencias fuera del EEE).", "[ ]"],
    ["Conservación", "12 meses desde la obtención si no hay respuesta; después, se borra. La lista de supresión se conserva mientras exista el tratamiento.", "[ ]"],
])

doc.add_heading("1. Test de finalidad: ¿el interés es legítimo?", 1)
table([
    ["Pregunta", "Respuesta del ejemplo", "Tu respuesta"],
    ["¿Qué interés persigues?", "Captar clientes empresa para un servicio B2B. El considerando 47 del RGPD menciona la mercadotecnia directa como posible interés legítimo.", "[ ]"],
    ["¿Es lícito, concreto y real?", "Sí: servicio legal, dirigido a un perfil concreto (ICP documentado).", "[ ]"],
    ["¿Qué pasa si no lo haces?", "Sin prospección activa, el negocio depende sólo de recomendaciones.", "[ ]"],
])
doc.add_heading("2. Test de necesidad: ¿hace falta este dato?", 1)
table([
    ["Pregunta", "Respuesta del ejemplo", "Tu respuesta"],
    ["¿Hay una forma menos intrusiva?", "Se limita a cargos de decisión, a empresas del ICP y a 100 personas, no a listas masivas.", "[ ]"],
    ["¿Tratas sólo lo imprescindible?", "Sí: sólo datos profesionales. No se guardan móviles ni datos personales.", "[ ]"],
])
doc.add_heading("3. Test de ponderación: ¿pesan más sus derechos?", 1)
table([
    ["Factor", "Respuesta del ejemplo", "Tu respuesta"],
    ["Relación con la persona", "Ninguna previa. Es su rol profesional y su empresa lo que encaja.", "[ ]"],
    ["Expectativa razonable", "Un CEO o responsable de finanzas de una startup puede esperar propuestas de servicios relacionados con su cargo.", "[ ]"],
    ["Impacto", "Bajo: un mensaje profesional, fácil de ignorar, con baja inmediata.", "[ ]"],
    ["Garantías", "Información del art. 14 en el primer mensaje, lista de supresión, conservación limitada, sin perfiles sensibles.", "[ ]"],
    ["Conclusión", "El interés legítimo prevalece con estas garantías. Revisión: cada 6 meses.", "[ ]"],
])

doc.add_heading("4. Canal de contacto: lo que dice la ley del país", 1)
doc.add_paragraph(
    "El RGPD regula el dato; el canal tiene su propia norma. En España, el artículo 21.1 de la LSSI prohíbe las comunicaciones "
    "publicitarias o promocionales por correo electrónico que no hayan sido solicitadas o expresamente autorizadas, salvo relación "
    "contractual previa (art. 21.2). Por eso, en el ejemplo, el primer contacto en España es una invitación en LinkedIn o una llamada "
    "a la centralita de la empresa, y sólo se envía información comercial por email a quien lo pide. Portugal y otros países tienen reglas "
    "propias para destinatarios empresa: confírmalas con un profesional antes de escribir.")
doc.add_paragraph("Fuente: Ley 34/2002 (LSSI), artículo 21 · https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758")

doc.add_heading("5. Texto informativo del art. 14 RGPD (primer contacto)", 1)
doc.add_paragraph("Debes informar en un plazo razonable y, como tarde, en la primera comunicación. Versión corta para pegar al final del mensaje:")
q = doc.add_paragraph()
q.add_run(
    "Te escribo porque tu perfil profesional como [cargo] en [empresa] encaja con lo que hacemos. Obtuve tus datos profesionales "
    "de [Apollo.io / la web de tu empresa] el [fecha]. Responsable: [empresa, email]. Base: interés legítimo en contactar con empresas. "
    "Los conservo 12 meses si no hay respuesta. Puedes pedir acceso, supresión u oponerte respondiendo «baja» a este mensaje, y "
    "reclamar ante la AEPD (aepd.es). Más info: [enlace a tu política de privacidad].").italic = True

doc.add_heading("6. Procedimiento de oposición y supresión", 1)
for s in [
    "Quien responde «baja», «no me interesa que me escribas» o similar pasa a la pestaña Supresión de la hoja el mismo día.",
    "Se marca «No contactar» en Estado comercial y se borra de Apollo (listas), Clay (tabla) y HubSpot (o se marca como no contactable).",
    "En la pestaña Supresión sólo se guarda el email, el motivo y la fecha: lo mínimo para no volver a escribirle.",
    "Antes de cada envío, la columna «¿En supresión?» tiene que dar No en todas las filas.",
]:
    doc.add_paragraph(s, style="List Number")

doc.add_heading("7. Registro (para el registro de actividades)", 1)
table([
    ["Fecha", "Fuente", "Filas importadas", "Filas cualificadas", "Responsable"],
    [TODAY.strftime("%d/%m/%Y"), "Apollo + Clay (ejemplo)", str(N), "100", "[ ]"],
    ["", "", "", "", ""],
])
foot = doc.add_paragraph("Documento orientativo. Sin valor de asesoramiento jurídico. ActiveXRemote · 45 MIN CHALLENGES.")
foot.alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.save(OUT / "rgpd-interes-legitimo-b2b.docx")

# ══════════════════════════════════════════════════════════
#  6. Playbook (PDF)
# ══════════════════════════════════════════════════════════
from reportlab.lib import colors  # noqa: E402
from reportlab.lib.pagesizes import A4  # noqa: E402
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet  # noqa: E402
from reportlab.lib.units import mm  # noqa: E402
from reportlab.pdfbase import pdfmetrics  # noqa: E402
from reportlab.pdfbase.ttfonts import TTFont  # noqa: E402
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle  # noqa: E402

FONT, FONTB = "Helvetica", "Helvetica-Bold"
_A = "/System/Library/Fonts/Supplemental/Arial.ttf"
_AB = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
if Path(_A).exists() and Path(_AB).exists():  # Arial cubre «≤», «€», «·» y las tildes
    pdfmetrics.registerFont(TTFont("Body", _A))
    pdfmetrics.registerFont(TTFont("BodyB", _AB))
    FONT, FONTB = "Body", "BodyB"

ss = getSampleStyleSheet()
S = {
    "h0": ParagraphStyle("h0", parent=ss["Title"], fontName=FONTB, fontSize=22, leading=26, textColor=colors.HexColor("#" + INK), alignment=0),
    "h1": ParagraphStyle("h1", parent=ss["Heading1"], fontName=FONTB, fontSize=14, leading=18, textColor=colors.HexColor("#" + INDIGO), spaceBefore=10),
    "p": ParagraphStyle("p", parent=ss["BodyText"], fontName=FONT, fontSize=9.5, leading=13.5),
    "small": ParagraphStyle("s", parent=ss["BodyText"], fontName=FONT, fontSize=8, leading=11, textColor=colors.HexColor("#6C6880")),
    "cell": ParagraphStyle("c", parent=ss["BodyText"], fontName=FONT, fontSize=8.3, leading=11),
    "cellb": ParagraphStyle("cb", parent=ss["BodyText"], fontName=FONTB, fontSize=8.3, leading=11),
}


def T(rows, widths):
    data = [[Paragraph(str(c), S["cellb"] if i == 0 else S["cell"]) for c in r] for i, r in enumerate(rows)]
    t = Table(data, colWidths=[w * mm for w in widths], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#" + HEAD)),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D9D6EA")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
    ]))
    return t


story = [
    Paragraph("Playbook · Tus primeros 100 leads", S["h0"]),
    Paragraph("SOP del 45 MIN CHALLENGE · ActiveXRemote · Caso de ejemplo inventado: «Cifra», CFO a tiempo parcial para startups de software (ES · PT). "
              f"Precios y límites comprobados el {TODAY.strftime('%d/%m/%Y')}.", S["small"]),
    Spacer(1, 6),
    Paragraph("El sistema en una línea", S["h1"]),
    Paragraph("ICP en 6 líneas → búsqueda en Apollo (0 créditos) → lista de ~130 → Clay: email en cascada + 2 columnas de IA → "
              "ZeroBounce: sólo «valid» → hoja de puntuación (0–100, tiers A/B/C) → HubSpot con base legal → 20 primeros contactos.", S["p"]),
    Paragraph("1 · ICP traducido a filtros de Apollo", S["h1"]),
    T([
        ["Línea del ICP", "Filtro en Apollo (Search › People)", "Valor del ejemplo"],
        ["Quién decide", "Job Titles (+ «Include similar titles» desactivado)", "CEO, Founder, Co-founder, Head of Finance, COO"],
        ["Zona", "Location › Contact location", "Spain, Portugal"],
        ["Tamaño", "# Employees", "11–20, 21–50"],
        ["Sector", "Industry & Keywords", "Computer Software, SaaS (keywords)"],
        ["Señal: ronda", "Funding › Last funding round date", "Últimos 12 meses"],
        ["Señal: contrata", "Job Postings › Job titles", "finance, controller, administración"],
        ["A quién NO", "Exclude keywords / Exclude company lists", "agency, consulting, outsourcing · clientes actuales"],
        ["Calidad del email", "Email Status", "Verified (o Likely to engage)"],
    ], [38, 70, 66]),
    Paragraph("2 · Presupuesto de créditos (planes gratuitos)", S["h1"]),
    T([
        ["Herramienta", "Gratis", "Lo que gasta", "Truco para no pasarte"],
        ["Apollo Free", "75 créditos/mes", "Email 1 · móvil 8. Buscar y filtrar: 0.", "Revela email sólo de los que vas a contactar; nada de móviles."],
        ["Clay Free", "100 data credits + 500 actions/mes · 200 filas por tabla", "Cascada de email: data credits. IA con tu clave: actions.", "«Run 10 rows» antes de «Run all». Pon condición «solo si Email está vacío»."],
        ["ZeroBounce Freemium", "100 validaciones/mes (con dominio de empresa)", "1 por email", "Lo que pase de 100: MillionVerifier da 100 de bienvenida."],
        ["HubSpot Free CRM", "1.000 contactos · 2 usuarios", "Cada contacto ocupa cupo", "Importa sólo los que cualifican."],
    ], [30, 42, 48, 54]),
    Paragraph("3 · Clay paso a paso", S["h1"]),
    T([
        ["Paso", "Dónde", "Configuración"],
        ["Importar", "New › Table › Import CSV", "El CSV de Apollo. Revisa que «Web» sea un dominio, no una URL con rutas."],
        ["Email", "+ Add column › Add enrichment › Find work email (waterfall)", "Entrada: First Name, Last Name, Domain. Condición: Run only if Email is empty."],
        ["Validación", "+ Add enrichment › Validate email", "Sólo como primer filtro; la verificación final se hace en ZeroBounce."],
        ["Señal", "+ Add column › Use AI (web research)", "Prompt «Señal» del archivo de prompts. Salida JSON: categoría + frase."],
        ["Encaje", "+ Add column › Use AI", "Prompt «Encaje» con tu ICP. Salida JSON: número 1–5 + motivo."],
        ["Exportar", "Filtro: Email is not empty · Export › CSV", "Columnas en el orden de la pestaña Leads (A–S). El encaje lo filtra la hoja."],
    ], [22, 62, 90]),
    PageBreak(),
    Paragraph("4 · Verificar en ZeroBounce", S["h1"]),
    T([
        ["Estado", "Qué significa", "Qué haces"],
        ["valid", "El buzón existe y acepta correo", "Cualifica"],
        ["catch-all", "El servidor acepta cualquier dirección: no se puede confirmar", "No cualifica. Contacto por LinkedIn, o revisión manual"],
        ["invalid", "No existe", "Fuera. Escribirle sería un rebote"],
        ["unknown", "El servidor no respondió", "Revalida en 24–48 h"],
        ["spamtrap / abuse / do_not_mail", "Riesgo para tu dominio", "Fuera y a la lista de supresión"],
    ], [34, 76, 64]),
    Paragraph("5 · Puntuación (pestaña Leads, columna V)", S["h1"]),
    Paragraph("=IF(OR(T2=\"Sí\",U2=\"Sí\",L2=\"invalid\"),0, O2*Supuestos!$C$5 + VLOOKUP(M2,Supuestos!$B$19:$C$23,2,FALSE) + "
              "VLOOKUP(E2,Supuestos!$B$13:$C$16,2,FALSE) + IF(L2=\"valid\",Supuestos!$C$6,IF(L2=\"catch-all\",Supuestos!$C$7,0)))", S["small"]),
    Paragraph("Encaje (hasta 50) + señal (hasta 25) + cargo (hasta 15) + email (10) = 100. Tier A ≥ 90 · B ≥ 70 · C el resto.", S["p"]),
    Paragraph("6 · HubSpot", S["h1"]),
    T([
        ["Paso", "Ruta"],
        ["Activar RGPD", "Configuración › Privacidad y consentimiento › Activar las funciones del RGPD"],
        ["Propiedades", "Configuración › Propiedades › Crear propiedad: Puntuación ICP (número), Tier ICP (desplegable), Señal de compra, Fuente del dato"],
        ["Importar", "Contactos › Importar › Iniciar una importación › Archivo de tu equipo › Un archivo › Un objeto › Contactos"],
        ["Mapear", "Las cabeceras del CSV coinciden con las propiedades: revisa que ninguna quede en «No importar»"],
        ["Base legal", "En el último paso, marca la base legal: interés legítimo – cliente potencial/lead"],
        ["Vista", "Contactos › + Añadir vista › Tier ICP = A · ordenar por Puntuación ICP"],
    ], [32, 142]),
    Paragraph("7 · QA antes de escribir a nadie", S["h1"]),
    T([
        ["Control", "Cómo", "OK si…"],
        ["Volumen", "Dashboard › CUALIFICAN", "≥ 100"],
        ["Rebotes", "Estado ZeroBounce", "100 % «valid» entre los cualificados"],
        ["Alucinaciones", "5 filas al azar: abre la web y compara con la frase de la IA", "5 de 5 correctas"],
        ["Supresión", "Columna «¿En supresión?»", "«No» en todos los cualificados"],
        ["Trazabilidad", "Fuente + fecha + base legal", "Ninguna vacía"],
    ], [28, 92, 54]),
    Spacer(1, 8),
    Paragraph("Guía práctica, no asesoría legal. Ver rgpd-interes-legitimo-b2b.docx y confirmar con un profesional.", S["small"]),
]
SimpleDocTemplate(str(OUT / "playbook-primeros-100-leads.pdf"), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm,
                  topMargin=16 * mm, bottomMargin=16 * mm, title="Playbook · Tus primeros 100 leads",
                  author="ActiveXRemote").build(story)

tiers = {k: sum(1 for p in QUAL if p["tier"] == k) for k in "ABC"}
print(f"OK · {N} filas importadas · {len(QUAL)} cualificadas · tiers {tiers}")
for f in sorted(OUT.iterdir()):
    print(f"  {f.name}  {f.stat().st_size:,} B")
