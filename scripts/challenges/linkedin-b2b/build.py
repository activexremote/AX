#!/usr/bin/env python3
"""
Genera los descargables del challenge «LinkedIn B2B: tus primeros 20 clientes
potenciales» (versión PRO) en private/challenges/linkedin-b2b/.

    python3 scripts/challenges/linkedin-b2b/build.py

Caso de EJEMPLO, inventado: «Puente», consultoría de onboarding remoto para
empresas tecnológicas, y su fundador ficticio Alex Ferrer. Las 20 personas y
empresas de la lista también son inventadas; cualquier parecido es casual.

Archivos:
  1. prospeccion-linkedin-b2b.xlsx       Tracker con puntuación, secuencia, embudo y escenarios.
  2. hubspot-import-prospectos.csv       Los 20, listos para importar en HubSpot CRM.
  3. playbook-prospeccion-linkedin.docx  Playbook: ICP, búsquedas, señales, secuencias, normas.
  4. prompts-proyecto-chatgpt.md          Instrucciones del proyecto + prompts.
  5. calendario-contenido-20-dias.csv     20 publicaciones para el Día 0 (interactuar y que te vean).
  6. portada-linkedin-1584x396.png        Imagen de portada de ejemplo, al tamaño de LinkedIn.
"""

from __future__ import annotations

import csv
import datetime as dt
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule, DataBarRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "linkedin-b2b"
OUT.mkdir(parents=True, exist_ok=True)

TODAY = dt.date(2026, 12, 2)
YESTERDAY = dt.date(2026, 12, 1)

# ── Los 20 prospectos (inventados) ────────────────────────
# nombre, apellido, cargo, empresa, sector, empleados, ciudad, país,
# rol decisor, publicó 30 d, cambio de empleo 90 d, ofertas remotas abiertas,
# contacto en común, motivo (la señal que justifica escribirle)
PEOPLE = [
    ("Nuria", "Campos", "Head of People", "Rumbo Tech", "SaaS", 120, "Madrid", "España", "Sí", "Sí", "No", 4, "Sí", "Publicó sobre su primera contratación en Lisboa"),
    ("Marc", "Vidal", "COO", "Lince Software", "SaaS", 85, "Barcelona", "España", "Sí", "No", "No", 6, "No", "Tiene 6 ofertas en remoto abiertas"),
    ("Elena", "Ortiz", "Talent & People Lead", "Ola Payments", "Fintech", 160, "Valencia", "España", "Sí", "Sí", "Sí", 3, "No", "Se incorporó hace 2 meses y lo contó en un post"),
    ("Javier", "Roca", "VP People", "Kubo Data", "SaaS", 140, "Madrid", "España", "Sí", "Sí", "No", 2, "Sí", "Comentó un artículo sobre rotación en el primer año"),
    ("Paula", "Ibáñez", "Head of Operations", "Atlas Learning", "Edtech", 70, "Barcelona", "España", "Sí", "Sí", "No", 3, "No", "Anunció que abren equipo en México"),
    ("Sergio", "Lara", "People Partner", "Nébula Apps", "SaaS", 190, "Málaga", "España", "No", "No", "No", 5, "No", "Busca un «onboarding buddy» en una oferta"),
    ("Lucía", "Méndez", "Chief People Officer", "Cobalto Fintech", "Fintech", 180, "Madrid", "España", "Sí", "No", "Sí", 7, "No", "Nueva CPO: llegó hace 6 semanas"),
    ("Tomás", "Herrero", "CTO", "Tarsio AI", "SaaS", 55, "Bilbao", "España", "Sí", "Sí", "No", 4, "No", "Escribió que contratar ingenieros en remoto «es fácil; integrarlos, no»"),
    ("Inês", "Carvalho", "Head of People", "Faro Health", "Healthtech", 110, "Lisboa", "Portugal", "Sí", "No", "No", 3, "Sí", "Contacto en común: una clienta de Puente"),
    ("Raúl", "Navarro", "Director de Personas", "Brisa Logistics", "Logística", 240, "Sevilla", "España", "Sí", "Sí", "No", 2, "No", "Publicó la memoria de su programa de bienvenida"),
    ("Carla", "Soler", "People & Culture Manager", "Vela Mobility", "Movilidad", 95, "Barcelona", "España", "Sí", "No", "No", 1, "No", "Su empresa ha cerrado una ronda (nota de prensa)"),
    ("Diego", "Fuentes", "COO", "Granito Security", "Ciberseguridad", 130, "Madrid", "España", "Sí", "No", "No", 5, "No", "5 ofertas en remoto para España y Portugal"),
    ("Ana", "Belmonte", "HR Business Partner", "Pixelia Games", "Videojuegos", 75, "Valencia", "España", "No", "Sí", "No", 2, "No", "Publicó sobre el primer día de su equipo nuevo"),
    ("Pedro", "Almeida", "VP Operations", "Sendero Travel Tech", "SaaS", 150, "Porto", "Portugal", "Sí", "No", "Sí", 4, "No", "Cambió de empresa hace 5 semanas"),
    ("Marta", "Gil", "Head of Talent", "Lumen Proptech", "Proptech", 65, "Madrid", "España", "Sí", "Sí", "No", 3, "No", "Pidió recomendaciones de herramientas de onboarding"),
    ("Óscar", "Prieto", "CEO", "Quercus Legal Tech", "SaaS", 40, "Zaragoza", "España", "Sí", "No", "No", 2, "No", "Fundador: contrata su primera persona en remoto"),
    ("Laura", "Esteve", "People Lead", "Trébol Edtech", "Edtech", 88, "Barcelona", "España", "Sí", "No", "No", 3, "No", "Tiene 3 ofertas abiertas en remoto"),
    ("Hugo", "Martín", "Director de RR. HH.", "Albor Energy Tech", "Energía", 210, "Madrid", "España", "Sí", "No", "No", 1, "No", "Comentó un post sobre trabajo asíncrono"),
    ("Sara", "Domínguez", "Head of People Ops", "Ancla Insurtech", "Fintech", 125, "Madrid", "España", "Sí", "Sí", "No", 4, "Sí", "Publicó que duplican plantilla en 2027"),
    ("Iván", "Castro", "Operations Manager", "Mosaico Retail Tech", "SaaS", 60, "Málaga", "España", "No", "No", "No", 1, "No", "Su empresa abre oficina remota en Lisboa"),
]

SECTORS = ["SaaS", "Fintech", "Healthtech", "Edtech", "Ciberseguridad", "Proptech", "Logística", "Movilidad"]
COUNTRIES = ["España", "Portugal"]
STATES = [
    "Por contactar",
    "Interactuado",
    "Invitado",
    "Conectado",
    "M1 enviado",
    "M2 enviado",
    "M3 enviado",
    "Respondió",
    "Llamada agendada",
    "Cliente",
    "Cerrado - no",
]

W = dict(size=15, sector=10, role=15, country=10, posted=15, changed=15, jobs=15, mutual=5)
JOBS_MIN, SIZE_MIN, SIZE_MAX, PRIO_A, PRIO_B = 3, 51, 200, 70, 50


def score(p):
    _, _, _, _, sector, emp, _, country, role, posted, changed, jobs, mutual, _ = p
    icp = (W["size"] if SIZE_MIN <= emp <= SIZE_MAX else 0) + (W["sector"] if sector in SECTORS else 0) + (W["role"] if role == "Sí" else 0) + (W["country"] if country in COUNTRIES else 0)
    sig = (W["posted"] if posted == "Sí" else 0) + (W["changed"] if changed == "Sí" else 0) + (W["jobs"] if jobs >= JOBS_MIN else 0) + (W["mutual"] if mutual == "Sí" else 0)
    tot = icp + sig
    return icp, sig, tot, "A" if tot >= PRIO_A else "B" if tot >= PRIO_B else "C"


# Estado del ejemplo: hoy se envían las 5 primeras invitaciones (las de más
# puntuación), ayer se interactuó con ellas y con 3 más.
ranked = sorted(range(len(PEOPLE)), key=lambda i: -score(PEOPLE[i])[2])
INVITED = set(ranked[:5])
INTERACTED = set(ranked[5:8])


def state_of(i):
    if i in INVITED:
        return "Invitado"
    if i in INTERACTED:
        return "Interactuado"
    return "Por contactar"


# ── Estilos de la hoja ────────────────────────────────────
BLUE = "1F4E79"
LI = "0A66C2"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=BLUE)
SOFT = PatternFill("solid", fgColor="EEF4FA")
CALC = PatternFill("solid", fgColor="F3F2F8")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=BLUE)
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center")
EUR = '#,##0 "€"'
PCT = "0%"
DATE = "DD/MM/YYYY"


def header(ws, row, labels, fill=HEAD):
    for c, lab in enumerate(labels, start=1):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = fill
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def build_xlsx():
    wb = Workbook()

    # ── 1. Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 34
    ws.column_dimensions["C"].width = 90
    ws["B2"] = "Prospección LinkedIn B2B · Tracker de los primeros 20"
    ws["B2"].font = TITLE
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado: «Puente» (onboarding remoto). Sustituye los datos por los tuyos."
    ws["B3"].font = Font(italic=True, color="6C6880")
    rows = [
        ("Cómo se usa", ""),
        ("1 · Supuestos", "Ajusta los pesos de tu ICP, tus sectores y países, y las tasas del embudo. Las celdas amarillas son las que se cambian."),
        ("2 · Prospectos", "Una fila por decisor. Rellena las columnas amarillas (cargo, empresa, plantilla, señales). La puntuación y la prioridad se calculan solas."),
        ("3 · Fechas", "Escribe la fecha del Día 0 (interactúas) y la hoja propone el día de invitación. Cuando acepte, escribe la fecha en «Aceptó»: M1, M2 y M3 se calculan en días laborables, saltando los festivos de Supuestos (columna K)."),
        ("4 · Estado", "Cambia el estado con el desplegable. «Próxima acción» te dice qué toca y cuándo. Ordena por «Próxima acción» cada mañana."),
        ("5 · Embudo", "Se actualiza solo: invitaciones, aceptadas, respuestas y llamadas, contra tus objetivos."),
        ("6 · Escenarios", "Cuántas invitaciones por semana necesitas para llegar a X llamadas y clientes. Las tasas son ilustrativas: cámbialas por las tuyas al cabo de 4 semanas."),
        ("", ""),
        ("Leyenda de colores", ""),
        ("Amarillo", "Celda de entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", ""),
        ("Rutina diaria (25 min)", ""),
        ("09:00 · 10 min", "Día 0: comenta con criterio en 5 publicaciones de tus prospectos A (aporta un dato o una pregunta; nada de «¡Gran post!»)."),
        ("09:10 · 10 min", "Envía las invitaciones de hoy (máx. 5 al principio). Personaliza la primera línea con el motivo de la columna N."),
        ("09:20 · 5 min", "Mira «Próxima acción»: envía M1/M2/M3 que vencen hoy y actualiza el estado."),
        ("Viernes · 10 min", "Retira las invitaciones pendientes de más de 3 semanas y revisa el embudo."),
        ("", ""),
        ("Normas", "Todo a mano: nada de extensiones que automaticen invitaciones, mensajes, visitas o extracción de datos (lo prohíben las Condiciones de uso de LinkedIn). Guarda sólo datos profesionales necesarios, informa del tratamiento si la persona pasa a tu CRM y atiende cualquier oposición (RGPD). Este archivo no es asesoramiento legal: confírmalo con un profesional."),
    ]
    r = 5
    for k, v in rows:
        ws.cell(row=r, column=2, value=k).font = BOLD if v == "" or k else BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        if k == "Amarillo":
            ws.cell(row=r, column=2).fill = INPUT
        if k == "Gris":
            ws.cell(row=r, column=2).fill = CALC
        if v == "" and k:
            ws.cell(row=r, column=2).font = Font(bold=True, size=12, color=BLUE)
        r += 1
    for rr in range(5, r):
        ws.row_dimensions[rr].height = 32 if ws.cell(row=rr, column=3).value and len(str(ws.cell(row=rr, column=3).value)) > 90 else 18
    ws.row_dimensions[r - 1].height = 62

    # ── 2. Supuestos ──
    sp = wb.create_sheet("Supuestos")
    for col, w in zip("ABCDEFGHI", [4, 38, 12, 4, 20, 4, 14, 4, 20]):
        sp.column_dimensions[col].width = w
    sp["B2"] = "Supuestos (celdas amarillas = entrada)"
    sp["B2"].font = TITLE
    sp["B4"] = "Pesos del ICP (máx. 50)"
    sp["B4"].font = Font(bold=True, color=BLUE)
    sup = [
        (5, "Plantilla dentro del rango", W["size"], None),
        (6, "Sector objetivo", W["sector"], None),
        (7, "Rol decisor (decide o influye en la compra)", W["role"], None),
        (8, "País objetivo", W["country"], None),
        (10, "Ha publicado en los últimos 30 días", W["posted"], None),
        (11, "Ha cambiado de empleo en los últimos 90 días", W["changed"], None),
        (12, "Ofertas en remoto abiertas ≥ umbral", W["jobs"], None),
        (13, "Contacto en común", W["mutual"], None),
        (14, "Umbral de ofertas en remoto", JOBS_MIN, None),
        (15, "Plantilla mínima", SIZE_MIN, None),
        (16, "Plantilla máxima", SIZE_MAX, None),
        (17, "Prioridad A si puntuación ≥", PRIO_A, None),
        (18, "Prioridad B si puntuación ≥", PRIO_B, None),
        (21, "Tasa de aceptación de invitaciones", 0.35, PCT),
        (22, "Tasa de respuesta (sobre aceptadas)", 0.25, PCT),
        (23, "Llamadas (sobre respuestas)", 0.40, PCT),
        (24, "Clientes (sobre llamadas)", 0.20, PCT),
        (25, "Ticket medio del primer proyecto", 4900, EUR),
        (26, "Invitaciones por día laborable", 5, None),
        (27, "Días de prospección por semana", 4, None),
    ]
    sp["B9"] = "Pesos de la señal (máx. 50)"
    sp["B9"].font = Font(bold=True, color=BLUE)
    sp["B20"] = "Embudo objetivo (ilustrativo: sustitúyelo por tus datos reales)"
    sp["B20"].font = Font(bold=True, color=BLUE)
    for row, lab, val, fmt in sup:
        sp.cell(row=row, column=2, value=lab)
        c = sp.cell(row=row, column=3, value=val)
        c.fill = INPUT
        c.border = BOX
        if fmt:
            c.number_format = fmt
    sp["E4"] = "Sectores objetivo"
    sp["G4"] = "Países objetivo"
    sp["I4"] = "Estados"
    for c in ("E4", "G4", "I4"):
        sp[c].font = Font(bold=True, color=BLUE)
    for i in range(8):
        c = sp.cell(row=5 + i, column=5, value=SECTORS[i] if i < len(SECTORS) else None)
        c.fill = INPUT
        c.border = BOX
    for i in range(4):
        c = sp.cell(row=5 + i, column=7, value=COUNTRIES[i] if i < len(COUNTRIES) else None)
        c.fill = INPUT
        c.border = BOX
    for i, s in enumerate(STATES):
        c = sp.cell(row=5 + i, column=9, value=s)
        c.border = BOX
    sp.column_dimensions["J"].width = 4
    sp.column_dimensions["K"].width = 14
    sp.column_dimensions["L"].width = 26
    sp["K4"] = "Festivos (no cuentan)"
    sp["K4"].font = Font(bold=True, color=BLUE)
    hol = [(dt.date(2026, 12, 8), "Inmaculada Concepción"), (dt.date(2026, 12, 25), "Navidad"), (dt.date(2027, 1, 1), "Año Nuevo"), (dt.date(2027, 1, 6), "Epifanía"), (dt.date(2027, 4, 2), "Viernes Santo")]
    for i in range(16):
        c = sp.cell(row=5 + i, column=11, value=hol[i][0] if i < len(hol) else None)
        c.fill = INPUT
        c.border = BOX
        c.number_format = DATE
        if i < len(hol):
            sp.cell(row=5 + i, column=12, value=hol[i][1])
    sp["K22"] = "Añade los festivos de tu comunidad y tu ciudad."
    sp["K22"].font = Font(italic=True, color="6C6880")
    sp["B29"] = "Las tasas del embudo son supuestos de ejemplo, no datos de mercado ni de ActiveXRemote. Al cabo de 4 semanas, cámbialas por las reales de la pestaña Embudo."
    sp["B29"].font = Font(italic=True, color="6C6880")

    # ── 3. Prospectos ──
    ps = wb.create_sheet("Prospectos")
    cols = [
        ("#", 4), ("Nombre", 11), ("Apellido", 12), ("Cargo", 22), ("Empresa", 18), ("Sector", 13), ("Empleados", 10), ("País", 10),
        ("Rol decisor", 9), ("Publicó 30 d", 9), ("Cambio empleo 90 d", 10), ("Ofertas remotas", 9), ("Contacto común", 9),
        ("Motivo (señal)", 42), ("Pts ICP", 8), ("Pts señal", 8), ("Score", 8), ("Prioridad", 9),
        ("Día 0 (interactuar)", 12), ("Invitar el", 12), ("Invitación enviada", 12), ("Aceptó", 12),
        ("M1 (+3 lab.)", 12), ("M2 (+5 lab.)", 12), ("M3 (+7 lab.)", 12), ("Estado", 16), ("Próxima acción", 26), ("Notas", 30),
    ]
    ps["A1"] = "Prospectos · Primeros 20 (EJEMPLO inventado)"
    ps["A1"].font = TITLE
    ps["A2"] = "Amarillo = entrada · Gris = fórmula · Fechas en días laborables (WORKDAY). Ordena por Score o por Próxima acción con el filtro."
    ps["A2"].font = Font(italic=True, color="6C6880")
    header(ps, 3, [c[0] for c in cols])
    ps.row_dimensions[3].height = 34
    for i, (_, w) in enumerate(cols, start=1):
        ps.column_dimensions[get_column_letter(i)].width = w
    first, last = 4, 4 + len(PEOPLE) - 1
    S = "Supuestos!"
    for i, p in enumerate(PEOPLE):
        r = first + i
        nombre, apellido, cargo, empresa, sector, emp, _city, pais, rol, pub, cam, ofe, com, motivo = p
        vals = [i + 1, nombre, apellido, cargo, empresa, sector, emp, pais, rol, pub, cam, ofe, com, motivo]
        for c, v in enumerate(vals, start=1):
            cell = ps.cell(row=r, column=c, value=v)
            cell.border = BOX
            if c >= 2:
                cell.fill = INPUT
        ps.cell(row=r, column=15, value=f'=IF(AND(G{r}>={S}$C$15,G{r}<={S}$C$16),{S}$C$5,0)+IF(COUNTIF({S}$E$5:$E$12,F{r})>0,{S}$C$6,0)+IF(I{r}="Sí",{S}$C$7,0)+IF(COUNTIF({S}$G$5:$G$8,H{r})>0,{S}$C$8,0)')
        ps.cell(row=r, column=16, value=f'=IF(J{r}="Sí",{S}$C$10,0)+IF(K{r}="Sí",{S}$C$11,0)+IF(L{r}>={S}$C$14,{S}$C$12,0)+IF(M{r}="Sí",{S}$C$13,0)')
        ps.cell(row=r, column=17, value=f"=O{r}+P{r}")
        ps.cell(row=r, column=18, value=f'=IF(Q{r}>={S}$C$17,"A",IF(Q{r}>={S}$C$18,"B","C"))')
        st = state_of(i)
        d0 = YESTERDAY if st in ("Invitado", "Interactuado") else None
        ps.cell(row=r, column=19, value=d0)
        ps.cell(row=r, column=20, value=f'=IF(S{r}="","",WORKDAY(S{r},1,Supuestos!$K$5:$K$20))')
        ps.cell(row=r, column=21, value=TODAY if st == "Invitado" else None)
        ps.cell(row=r, column=22, value=None)
        ps.cell(row=r, column=23, value=f'=IF(V{r}="","",WORKDAY(V{r},3,Supuestos!$K$5:$K$20))')
        ps.cell(row=r, column=24, value=f'=IF(W{r}="","",WORKDAY(W{r},5,Supuestos!$K$5:$K$20))')
        ps.cell(row=r, column=25, value=f'=IF(X{r}="","",WORKDAY(X{r},7,Supuestos!$K$5:$K$20))')
        ps.cell(row=r, column=26, value=st)
        ps.cell(row=r, column=27, value=(
            f'=IF(Z{r}="Por contactar","Interactuar (Día 0)",IF(Z{r}="Interactuado",IF(T{r}="","Poner fecha Día 0","Invitar el "&TEXT(T{r},"dd/mm")),'
            f'IF(Z{r}="Invitado","Esperar aceptación",IF(Z{r}="Conectado",IF(W{r}="","Poner fecha de aceptación","M1 el "&TEXT(W{r},"dd/mm")),'
            f'IF(Z{r}="M1 enviado","M2 el "&TEXT(X{r},"dd/mm"),IF(Z{r}="M2 enviado","M3 el "&TEXT(Y{r},"dd/mm"),'
            f'IF(Z{r}="M3 enviado","Cerrar si no responde",IF(Z{r}="Respondió","Proponer llamada de 20 min",IF(Z{r}="Llamada agendada","Preparar diagnóstico","—")))))))))'
        ))
        ps.cell(row=r, column=28, value="Comentado su post de ayer" if d0 else None)
        for c in range(15, 29):
            cell = ps.cell(row=r, column=c)
            cell.border = BOX
            if c in (15, 16, 17, 18, 20, 23, 24, 25, 27):
                cell.fill = CALC
            else:
                cell.fill = INPUT
            if 19 <= c <= 25:
                cell.number_format = DATE
        ps.cell(row=r, column=18).alignment = CENTER
    tr = last + 1
    ps.cell(row=tr, column=2, value="TOTAL").font = BOLD
    ps.cell(row=tr, column=4, value=f'=COUNTA(B{first}:B{last})&" prospectos"')
    ps.cell(row=tr, column=14, value=f'="A: "&COUNTIF(R{first}:R{last},"A")&" · B: "&COUNTIF(R{first}:R{last},"B")&" · C: "&COUNTIF(R{first}:R{last},"C")')
    ps.cell(row=tr, column=17, value=f"=ROUND(AVERAGE(Q{first}:Q{last}),0)")
    ps.cell(row=tr, column=19, value=f"=COUNT(S{first}:S{last})")
    ps.cell(row=tr, column=21, value=f"=COUNT(U{first}:U{last})")
    ps.cell(row=tr, column=22, value=f"=COUNT(V{first}:V{last})")
    for c in range(1, 29):
        ps.cell(row=tr, column=c).font = BOLD
        ps.cell(row=tr, column=c).fill = SOFT
        ps.cell(row=tr, column=c).border = BOX
    ps.freeze_panes = "D4"
    ps.auto_filter.ref = f"A3:AB{last}"
    yes_no = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    ps.add_data_validation(yes_no)
    for col in "IJKM":
        yes_no.add(f"{col}{first}:{col}{last}")
    dv_state = DataValidation(type="list", formula1=f"=Supuestos!$I$5:$I${4 + len(STATES)}", allow_blank=False)
    ps.add_data_validation(dv_state)
    dv_state.add(f"Z{first}:Z{last}")
    dv_sector = DataValidation(type="list", formula1="=Supuestos!$E$5:$E$12", allow_blank=True, showErrorMessage=False)
    ps.add_data_validation(dv_sector)
    dv_sector.add(f"F{first}:F{last}")
    dv_num = DataValidation(type="whole", operator="between", formula1="0", formula2="100000")
    ps.add_data_validation(dv_num)
    dv_num.add(f"G{first}:G{last}")
    dv_num.add(f"L{first}:L{last}")
    dv_date = DataValidation(type="date", operator="greaterThan", formula1="44927")
    ps.add_data_validation(dv_date)
    for col in "SUV":
        dv_date.add(f"{col}{first}:{col}{last}")
    ps.conditional_formatting.add(f"R{first}:R{last}", CellIsRule(operator="equal", formula=['"A"'], fill=PatternFill("solid", fgColor="C8EBDD"), font=Font(bold=True, color="0B7A6B")))
    ps.conditional_formatting.add(f"R{first}:R{last}", CellIsRule(operator="equal", formula=['"B"'], fill=PatternFill("solid", fgColor="FFE9B3"), font=Font(bold=True, color="8A5A00")))
    ps.conditional_formatting.add(f"R{first}:R{last}", CellIsRule(operator="equal", formula=['"C"'], fill=PatternFill("solid", fgColor="E6E4EE"), font=Font(color="6C6880")))
    ps.conditional_formatting.add(f"Q{first}:Q{last}", DataBarRule(start_type="num", start_value=0, end_type="num", end_value=100, color="5B9BD5"))

    # ── 4. Embudo (dashboard) ──
    em = wb.create_sheet("Embudo")
    for col, w in zip("ABCDEF", [4, 34, 14, 14, 14, 40]):
        em.column_dimensions[col].width = w
    em["B2"] = "Embudo · se actualiza solo"
    em["B2"].font = TITLE
    header(em, 4, ["", "Etapa", "Real", "Tasa real", "Objetivo", "Qué hacer si va por debajo"])
    P = "Prospectos!"
    R1, R2 = f"$B${first}", f"$B${last}"
    rng = lambda col: f"{P}${col}${first}:${col}${last}"  # noqa: E731
    stages = [
        ("Prospectos en la lista", f"=COUNTA({rng('B')})", None, None, "Amplía la búsqueda guardada o baja el umbral de prioridad."),
        ("Prioridad A", f'=COUNTIF({rng("R")},"A")', "=C6/C5", None, "Si hay menos de 8 A, añade una señal (ofertas, cambio de empleo)."),
        ("Interactuados (Día 0)", f"=COUNT({rng('S')})", None, None, "Comenta antes de invitar: sube la aceptación."),
        ("Invitaciones enviadas", f"=COUNT({rng('U')})", None, None, "Constancia: 5 al día laborable."),
        ("Aceptadas", f"=COUNT({rng('V')})", "=IF(C8=0,0,C9/C8)", "=Supuestos!C21", "< 30 %: revisa titular, foto y la primera línea de la nota."),
        ("Respuestas", f'=COUNTIF({rng("Z")},"Respondió")+COUNTIF({rng("Z")},"Llamada agendada")+COUNTIF({rng("Z")},"Cliente")', "=IF(C9=0,0,C10/C9)", "=Supuestos!C22", "< 20 %: el M2 necesita una pregunta más concreta."),
        ("Llamadas agendadas", f'=COUNTIF({rng("Z")},"Llamada agendada")+COUNTIF({rng("Z")},"Cliente")', "=IF(C10=0,0,C11/C10)", "=Supuestos!C23", "Ofrece dos horas concretas o tu enlace de reuniones."),
        ("Clientes", f'=COUNTIF({rng("Z")},"Cliente")', "=IF(C11=0,0,C12/C11)", "=Supuestos!C24", "Revisa la oferta de entrada y el diagnóstico."),
    ]
    for i, (lab, real, rate, goal, fix) in enumerate(stages):
        r = 5 + i
        em.cell(row=r, column=2, value=lab).border = BOX
        c = em.cell(row=r, column=3, value=real)
        c.fill = CALC
        c.border = BOX
        c.font = BOLD
        d = em.cell(row=r, column=4, value=rate)
        d.number_format = PCT
        d.fill = CALC
        d.border = BOX
        e = em.cell(row=r, column=5, value=goal)
        e.number_format = PCT
        e.border = BOX
        f = em.cell(row=r, column=6, value=fix)
        f.alignment = WRAP
        f.border = BOX
        em.row_dimensions[r].height = 30
    em["B14"] = "Ingresos potenciales (clientes × ticket)"
    em["C14"] = "=C12*Supuestos!C25"
    em["C14"].number_format = EUR
    em["C14"].font = BOLD
    em["B16"] = "Estado"
    em["C16"] = "Personas"
    em["B16"].font = BOLD
    em["C16"].font = BOLD
    for i, s in enumerate(STATES):
        em.cell(row=17 + i, column=2, value=f"=Supuestos!I{5 + i}")
        em.cell(row=17 + i, column=3, value=f"=COUNTIF({rng('Z')},B{17 + i})")
    ch = BarChart()
    ch.type = "bar"
    ch.style = 10
    ch.title = "Embudo de prospección"
    ch.y_axis.title = "Personas"
    data = Reference(em, min_col=3, min_row=4, max_row=12)
    cats = Reference(em, min_col=2, min_row=5, max_row=12)
    ch.add_data(data, titles_from_data=True)
    ch.set_categories(cats)
    ch.legend = None
    ch.height, ch.width = 8, 16
    ch.x_axis.scaling.orientation = "maxMin"
    em.add_chart(ch, "H4")
    ch2 = BarChart()
    ch2.title = "Personas por estado"
    ch2.add_data(Reference(em, min_col=3, min_row=16, max_row=16 + len(STATES)), titles_from_data=True)
    ch2.set_categories(Reference(em, min_col=2, min_row=17, max_row=16 + len(STATES)))
    ch2.legend = None
    ch2.height, ch2.width = 8, 16
    em.add_chart(ch2, "H21")
    _ = (R1, R2)

    # ── 5. Escenarios ──
    es = wb.create_sheet("Escenarios")
    for col, w in zip("ABCDE", [4, 44, 16, 16, 16]):
        es.column_dimensions[col].width = w
    es["B2"] = "Escenarios · cuánta prospección necesitas"
    es["B2"].font = TITLE
    header(es, 4, ["", "Concepto", "Prudente", "Base", "Ambicioso"])
    base = [
        ("Invitaciones por semana", [10, "=Supuestos!C26*Supuestos!C27", 40], None, True),
        ("Tasa de aceptación", ["=Supuestos!C21-0.1", "=Supuestos!C21", "=Supuestos!C21+0.05"], PCT, True),
        ("Tasa de respuesta (sobre aceptadas)", ["=Supuestos!C22-0.05", "=Supuestos!C22", "=Supuestos!C22+0.05"], PCT, True),
        ("Llamadas (sobre respuestas)", ["=Supuestos!C23", "=Supuestos!C23", "=Supuestos!C23"], PCT, True),
        ("Clientes (sobre llamadas)", ["=Supuestos!C24", "=Supuestos!C24", "=Supuestos!C24"], PCT, True),
        ("Ticket medio", ["=Supuestos!C25", "=Supuestos!C25", "=Supuestos!C25"], EUR, True),
    ]
    for i, (lab, vals, fmt, inp) in enumerate(base):
        r = 5 + i
        es.cell(row=r, column=2, value=lab).border = BOX
        for j, v in enumerate(vals):
            c = es.cell(row=r, column=3 + j, value=v)
            c.fill = INPUT if inp else CALC
            c.border = BOX
            if fmt:
                c.number_format = fmt
    calc = [
        ("Invitaciones al mes (× 4,33)", "={c}5*4.33", "0"),
        ("Conexiones nuevas al mes", "={c}11*{c}6", "0"),
        ("Conversaciones al mes", "={c}12*{c}7", "0.0"),
        ("Llamadas al mes", "={c}13*{c}8", "0.0"),
        ("Clientes al mes", "={c}14*{c}9", "0.00"),
        ("Ingresos potenciales al mes", "={c}15*{c}10", EUR),
        ("Invitaciones necesarias por cliente", "=IF({c}6*{c}7*{c}8*{c}9=0,0,1/({c}6*{c}7*{c}8*{c}9))", "0"),
        ("Semanas para la primera llamada", "=IF({c}5*{c}6*{c}7*{c}8=0,0,1/({c}5*{c}6*{c}7*{c}8))", "0.0"),
    ]
    for i, (lab, f, fmt) in enumerate(calc):
        r = 11 + i
        es.cell(row=r, column=2, value=lab).border = BOX
        for j, col in enumerate("CDE"):
            c = es.cell(row=r, column=3 + j, value=f.format(c=col))
            c.fill = CALC
            c.border = BOX
            c.number_format = fmt
    es["B20"] = "Cifras ilustrativas para planificar, no una previsión. Sustituye las tasas por las tuyas tras 4 semanas."
    es["B20"].font = Font(italic=True, color="6C6880")
    ch3 = BarChart()
    ch3.title = "Llamadas al mes por escenario"
    ch3.add_data(Reference(es, min_col=3, max_col=5, min_row=14, max_row=14), from_rows=True, titles_from_data=False)
    ch3.set_categories(Reference(es, min_col=3, max_col=5, min_row=4, max_row=4))
    ch3.legend = None
    ch3.height, ch3.width = 7, 12
    es.add_chart(ch3, "G4")

    path = OUT / "prospeccion-linkedin-b2b.xlsx"
    wb.save(path)
    return path


def build_hubspot_csv():
    path = OUT / "hubspot-import-prospectos.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["First Name", "Last Name", "Job Title", "Company Name", "City", "Country/Region", "Lifecycle Stage", "Lead Status", "URL de LinkedIn", "Puntuacion ICP", "Prioridad", "Motivo (senal)", "Fuente"])
        for i, p in enumerate(PEOPLE):
            nombre, apellido, cargo, empresa, _s, _e, ciudad, pais, *_rest, motivo = p
            _, _, tot, prio = score(p)
            st = state_of(i)
            lead = "ATTEMPTED_TO_CONTACT" if st == "Invitado" else "NEW"
            w.writerow([nombre, apellido, cargo, empresa, ciudad, pais, "lead", lead, "", tot, prio, motivo, "LinkedIn · prospección manual"])
    return path


def build_calendar_csv():
    posts = [
        ("Texto", "Problema", "El primer día en remoto dura 8 horas. El primer mes decide si la persona se queda.", "Las 3 cosas que fallan en la semana 1 de un equipo remoto.", "Pregunta: ¿qué recuerdas de tu primer día en remoto?"),
        ("Carrusel PDF", "Método", "Onboarding remoto en 30 días, en 8 diapositivas.", "Plan día 1, semana 1, día 15, día 30. Una plantilla por fase.", "Comenta «PLAN» y te paso la plantilla"),
        ("Texto", "Caso", "Contratamos en Lisboa. El contrato fue lo fácil.", "Caso de ejemplo: qué cambió al dar un «buddy» desde el día 1.", "Pregunta abierta"),
        ("Encuesta", "Conversación", "¿Cuánto tarda una persona nueva en rendir en tu empresa?", "Opciones: < 1 mes · 1–3 meses · 3–6 meses · No lo medimos.", "Vota y comenta"),
        ("Texto", "Opinión", "El «welcome pack» no es onboarding.", "Por qué la mochila con logo no sustituye un plan de 30 días.", "¿Estás de acuerdo?"),
        ("Documento", "Recurso", "Checklist de la semana 1 en remoto (24 puntos).", "Accesos, presentaciones, primer entregable, primera revisión.", "Descárgalo desde Destacado"),
        ("Texto", "Error", "El error que más se repite: nadie sabe quién se encarga.", "Responsable único y calendario compartido.", "Pregunta: ¿quién lo lleva en tu empresa?"),
        ("Carrusel PDF", "Datos", "Qué medir en un onboarding remoto: 5 indicadores.", "Tiempo al primer entregable, satisfacción a 30 días, rotación a 6 meses…", "Guarda el post"),
        ("Texto", "Detrás de escena", "Así preparo un diagnóstico de onboarding en 30 minutos.", "Las 6 preguntas que hago siempre.", "Si quieres el tuyo, escríbeme"),
        ("Vídeo corto", "Método", "En 60 segundos: el plan de los primeros 5 días.", "Grabado con el móvil, subtítulos incrustados.", "Pregunta: ¿qué añadirías?"),
        ("Texto", "Problema", "Contratar en 4 países no es lo difícil. Integrar en 4 zonas horarias, sí.", "Reglas de trabajo asíncrono para la semana 1.", "Comparte tu regla"),
        ("Texto", "Caso", "Caso de ejemplo: de 4 meses a 6 semanas hasta rendir.", "Qué se cambió y en qué orden (sin cifras inventadas: usa las tuyas).", "Pregunta abierta"),
        ("Encuesta", "Conversación", "¿Quién lleva el onboarding en tu empresa?", "Opciones: RR. HH. · Manager · Nadie en concreto · Un buddy.", "Vota y comenta"),
        ("Carrusel PDF", "Recurso", "La plantilla del primer 1:1 en remoto.", "Agenda de 30 minutos en 5 bloques.", "Comenta «1:1» y te la paso"),
        ("Texto", "Opinión", "Documentar es una forma de dar la bienvenida.", "El manual que nadie lee y el que sí se lee.", "¿Tenéis manual?"),
        ("Texto", "Error", "Dar accesos el día 3 cuesta una semana.", "Lista de accesos que deben estar listos antes del día 1.", "Guarda el post"),
        ("Documento", "Método", "El mapa de los primeros 30 días, en una página.", "Hitos, responsables y qué se revisa.", "Descárgalo desde Destacado"),
        ("Texto", "Detrás de escena", "Lo que aprendí revisando 12 onboardings (ejemplo).", "Tres patrones que se repiten.", "Pregunta abierta"),
        ("Vídeo corto", "Conversación", "Tu peor primer día. En una frase.", "Pregunta directa a cámara, 30 segundos.", "Comenta"),
        ("Texto", "Oferta", "Este mes reviso 5 onboardings gratis.", "Para empresas tecnológicas que contratan en remoto este trimestre. Qué incluye y qué no.", "Escríbeme «REVISIÓN»"),
    ]
    path = OUT / "calendario-contenido-20-dias.csv"
    d = dt.date(2026, 12, 7)
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Fecha", "Día", "Hora", "Formato", "Pilar", "Gancho (primera línea)", "Desarrollo", "Llamada a la acción", "Estado"])
        dias = ["lunes", "martes", "miércoles", "jueves", "viernes"]
        for post in posts:
            while d.weekday() > 4:
                d += dt.timedelta(days=1)
            w.writerow([d.isoformat(), dias[d.weekday()], "08:30", *post, "Idea"])
            d += dt.timedelta(days=1)
    return path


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


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)

    h = doc.add_heading("Playbook de prospección B2B en LinkedIn", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    p.add_run("45 MIN CHALLENGE · ActiveXRemote · Growth").bold = True
    doc.add_paragraph("Caso de EJEMPLO inventado: «Puente», consultoría de onboarding remoto para empresas tecnológicas de 51–200 personas en España y Portugal. Fundador ficticio: Alex Ferrer. Cambia cada dato por los tuyos.")

    doc.add_heading("1. Objetivo y cómo se mide", 1)
    table(doc, ["Indicador", "Objetivo semana 1", "Objetivo mes 1 (ilustrativo)", "Dónde se mira"], [
        ("Prospectos cualificados en lista", "20", "80", "Sales Navigator › Listas · pestaña Prospectos"),
        ("Invitaciones enviadas (a mano)", "20", "85", "Mi red › Gestionar › Enviadas"),
        ("Tasa de aceptación", "—", "≥ 35 %", "Pestaña Embudo"),
        ("Conversaciones (respuestas)", "1–2", "7", "Mensajes · HubSpot (estado del lead)"),
        ("Llamadas de diagnóstico", "0–1", "3", "HubSpot › Reuniones"),
        ("Social Selling Index (SSI)", "Anótalo", "+5 puntos", "linkedin.com/sales/ssi"),
    ], [4.5, 3, 3.5, 5.5])
    note(doc, "Las tasas son supuestos de planificación, no datos de mercado. Mídelo 4 semanas y sustitúyelas por las tuyas en la pestaña Supuestos.")

    doc.add_heading("2. Perfil de cliente ideal (ICP) y puntuación", 1)
    table(doc, ["Criterio", "Valor en el ejemplo", "Puntos"], [
        ("Plantilla de la empresa", "51–200 personas", "15"),
        ("Sector", "SaaS, fintech, healthtech, edtech, ciberseguridad, proptech, logística, movilidad", "10"),
        ("Rol decisor", "Head of People, CPO, Director/a de Personas, COO, CTO (equipos < 80), CEO (< 50)", "15"),
        ("País", "España, Portugal", "10"),
        ("Señal: ha publicado en 30 días", "Sí", "15"),
        ("Señal: cambio de empleo en 90 días", "Sí (quien llega nuevo revisa procesos)", "15"),
        ("Señal: ofertas en remoto abiertas", "≥ 3", "15"),
        ("Señal: contacto en común", "Sí", "5"),
    ], [4.5, 9, 2])
    doc.add_paragraph("Prioridad A ≥ 70 puntos (se contacta esta semana) · B 50–69 (la semana siguiente) · C < 50 (se nutre con contenido, no se invita todavía).")

    doc.add_heading("3. Búsquedas exactas en Sales Navigator", 1)
    doc.add_paragraph("Búsqueda de leads › Todos los filtros. Guarda cada búsqueda («Guardar búsqueda») para recibir alertas de leads nuevos.")
    table(doc, ["Filtro", "Valor", "Por qué"], [
        ("Geografía", "España; Portugal", "Mercado objetivo"),
        ("Sector", "Desarrollo de software; Servicios financieros; Tecnología, información e internet", "Empresas que contratan perfiles técnicos"),
        ("Plantilla de la empresa", "51–200", "Ya tienen RR. HH. pero no un equipo de onboarding"),
        ("Función", "Recursos humanos; Operaciones", "Quien sufre el problema"),
        ("Nivel de responsabilidad", "Director; Vicepresidente; CXO; Propietario/Socio", "Quien decide"),
        ("Cargo actual (booleana)", '("Head of People" OR "People Lead" OR "Chief People Officer" OR "Director de Personas" OR "HR Director") NOT (recruiter OR "talent acquisition")', "Quita a quien recluta, que no decide el onboarding"),
        ("Ha publicado en LinkedIn en 30 días", "Activado", "Está activa: lee y contesta"),
        ("Ha cambiado de empleo recientemente", "Activado (búsqueda aparte)", "Llega con mandato de cambiar cosas"),
    ], [4, 7.5, 4.5])
    doc.add_paragraph("Sin Sales Navigator: en la búsqueda normal, escribe la booleana en la barra, elige «Personas» y usa Ubicaciones, Empresa actual y Sector. Menos filtros, mismo método.")

    doc.add_heading("4. De la señal al mensaje", 1)
    table(doc, ["Señal", "Primera línea de la invitación (≤ 200 caracteres en total)"], [
        ("Ha publicado", "Hola, [Nombre]: leí tu post sobre [tema concreto]. Lo de [detalle] me pareció muy acertado. Trabajo con equipos que contratan en remoto; me encantaría seguirte."),
        ("Cambio de empleo", "Hola, [Nombre]: enhorabuena por tu llegada a [Empresa]. Acompaño a equipos tech que contratan en remoto en sus primeros meses. Me alegrará conectar."),
        ("Ofertas en remoto", "Hola, [Nombre]: vi que [Empresa] busca [n] personas en remoto. Trabajo justo en cómo se incorporan esas personas. ¿Conectamos?"),
        ("Contacto en común", "Hola, [Nombre]: [Contacto] me habló de cómo estáis creciendo en [Empresa]. Trabajo con equipos remotos; me alegrará conectar."),
    ], [3.5, 12.5])

    doc.add_heading("5. Secuencia de 4 toques (manual)", 1)
    table(doc, ["Cuándo", "Toque", "Texto base"], [
        ("Día 0", "Interactúa", "Comentario útil en su publicación: un dato, una experiencia o una pregunta. 2–3 frases."),
        ("Día 1 (lab.)", "Invitación", "La primera línea de la tabla anterior. Sin enlaces ni oferta."),
        ("Aceptó + 3 lab.", "Mensaje 1", "Gracias por conectar, [Nombre]. Te dejo la plantilla de 30 días que usamos para las primeras semanas en remoto, por si os sirve en [Empresa]. Sin compromiso."),
        ("M1 + 5 lab.", "Mensaje 2", "Una pregunta, [Nombre]: ¿cuánto tarda ahora una persona nueva en [Empresa] en estar a pleno rendimiento? Te pregunto porque [motivo]."),
        ("M2 + 7 lab.", "Mensaje 3", "Si te apetece, reviso vuestro onboarding en 20 minutos y te digo qué cambiaría. Aquí tienes mi agenda: [enlace de reuniones]. Y si ahora no toca, lo entiendo perfectamente."),
    ], [2.8, 2.5, 10.7])

    doc.add_heading("6. Respuestas frecuentes", 1)
    table(doc, ["Te dicen", "Respondes"], [
        ("«Ahora no es buen momento»", "Gracias por decírmelo. ¿Te parece que te escriba en [mes]? Mientras, te dejo la checklist de la semana 1."),
        ("«¿Cuánto cuesta?»", "Depende de cuántas personas incorporáis al trimestre. La revisión de 20 minutos es gratis y te digo si tiene sentido trabajar juntos."),
        ("«Ya lo hacemos internamente»", "Genial. ¿Medís el tiempo hasta el primer entregable? Si quieres, te paso los 5 indicadores que usamos para compararlo."),
        ("«No me interesa»", "Entendido, gracias por contestar. No te escribo más. (Marca «Cerrado - no» y no vuelvas a contactar.)"),
    ], [5, 11])

    doc.add_heading("7. Rutina diaria (SOP, 25 minutos)", 1)
    for s in [
        "09:00 · Abre la pestaña Prospectos, filtra Prioridad = A y Estado = Por contactar.",
        "09:00–09:10 · Día 0: comenta en 5 publicaciones de esos prospectos (Sales Navigator › Inicio › Alertas › Publicaciones de leads).",
        "09:10–09:20 · Envía las invitaciones que vencen hoy (columna «Invitar el»). Cambia el estado a «Invitado» y pon la fecha.",
        "09:20–09:25 · Ordena por «Próxima acción»: envía los M1/M2/M3 de hoy y actualiza HubSpot (estado del lead y tarea siguiente).",
        "Viernes · Retira las invitaciones pendientes de más de 3 semanas (Mi red › Gestionar › Enviadas › Retirar) y revisa el Embudo.",
    ]:
        doc.add_paragraph(s, style="List Bullet")

    doc.add_heading("8. Normas: plataforma y datos personales", 1)
    for s in [
        "Todo a mano. Las Condiciones de uso de LinkedIn prohíben el software, las extensiones y los bots que automatizan visitas, invitaciones o mensajes, y la extracción de datos (scraping). Pueden restringir la cuenta.",
        "Límites: LinkedIn limita las invitaciones semanales y no publica la cifra. Empieza con 5 al día laborable. Las cuentas gratuitas tienen un número reducido de notas personalizadas al mes y un máximo de 200 caracteres por nota.",
        "Datos personales (RGPD): guarda sólo datos profesionales necesarios (nombre, cargo, empresa, motivo). La base habitual para contactar a profesionales B2B es el interés legítimo, que exige ponderar y documentar. Si pasas a alguien a tu CRM, infórmale del tratamiento en tu primer mensaje con enlace a tu política de privacidad, y atiende de inmediato cualquier oposición.",
        "Nada de emails a direcciones obtenidas sin consentimiento para enviar comunicaciones comerciales (LSSI, art. 21).",
    ]:
        doc.add_paragraph(s, style="List Bullet")
    note(doc, "Aviso: esto es una guía orientativa, no asesoramiento legal. Confirma tu caso con un profesional de protección de datos. Fuentes: Condiciones de uso de LinkedIn (linkedin.com/legal/user-agreement) y Agencia Española de Protección de Datos (aepd.es).", "FDECEA")

    doc.add_heading("9. Diagnóstico rápido del embudo", 1)
    table(doc, ["Síntoma", "Causa probable", "Arreglo"], [
        ("Aceptación < 30 %", "Titular genérico, sin foto o nota que vende", "Titular con resultado; nota con el motivo y sin oferta"),
        ("Aceptan pero no responden", "M1 o M2 piden demasiado", "M1 sólo da; M2 hace una pregunta cerrada y concreta"),
        ("Responden pero no hay llamada", "Propuesta vaga", "Enlace de reuniones con huecos de 20 minutos y dos horas concretas"),
        ("Pocas personas A", "ICP demasiado estrecho o señales mal elegidas", "Añade la señal de ofertas en remoto o amplía a Portugal"),
    ], [4, 5.5, 6.5])

    path = OUT / "playbook-prospeccion-linkedin.docx"
    doc.save(path)
    return path


PROMPTS_MD = """# Proyecto de ChatGPT · Prospección LinkedIn (45 MIN CHALLENGE)

Caso de EJEMPLO inventado: «Puente» (onboarding remoto) y Alex Ferrer. Cambia los datos por los tuyos.

## Cómo montarlo (5 minutos)

1. chatgpt.com › barra lateral › **Proyectos › Nuevo proyecto**. Nombre: `Prospección LinkedIn`.
2. Dentro del proyecto: **⋯ › Instrucciones** (o «Añadir instrucciones»). Pega el bloque «Instrucciones del proyecto».
3. **Añadir archivos**: sube `playbook-prospeccion-linkedin.docx` y tu posicionamiento en 5 líneas.
4. Cada tarea (titular, Acerca de, mensajes de una persona) en un chat nuevo DENTRO del proyecto: hereda las instrucciones y los archivos.
5. Ajustes › Personalización › Memoria: si compartes cuenta, desactívala para que no mezcle clientes.

Funciona igual en Claude (Proyectos › Instrucciones del proyecto) o en un Gem de Gemini.

---

## Instrucciones del proyecto

```
Eres mi copywriter de prospección B2B en LinkedIn. Escribes en español de España, tuteando, con frases cortas y sin emojis.

QUIÉN SOY
- Negocio: [Puente: onboarding remoto para empresas tecnológicas]
- A quién ayudo: [startups y scale-ups tech de 51–200 personas en España y Portugal que contratan en remoto]
- Resultado: [que cada persona nueva rinda desde la semana 1]
- Cómo: [plan de 30 días, plantillas y acompañamiento]
- Prueba real (no inventes otras): [12 equipos acompañados desde 2023]
- Oferta de entrada: [revisión gratuita de 20 minutos de su onboarding]

REGLAS
1. Nunca inventes cifras, clientes, logros ni datos de la otra persona. Si te falta un dato, escribe [CORCHETES].
2. La invitación a conectar: máximo 200 caracteres con espacios, sin enlaces, sin oferta, con un motivo concreto.
3. Ningún mensaje supera 450 caracteres. Uno solo pide algo.
4. Prohibido: «espero que estés bien», «sinergias», «¿tienes 15 minutos?», «apasionado», «gurú», signos de exclamación seguidos.
5. Cuenta los caracteres de cada texto y escribe la cifra entre paréntesis al final.
6. Si la persona dice que no, propones un cierre amable y nada más.
7. Usa sólo información profesional y pública que yo te dé.
```

---

## 1. Titular del perfil

```
Escribe 5 titulares de perfil de LinkedIn de menos de 220 caracteres.
Fórmula: Ayudo a [quién] a [resultado medible] | [cómo] | [prueba real].
Variantes: 2 con la fórmula exacta, 1 que empiece por el resultado, 1 con una palabra clave que mis clientes buscarían ("onboarding remoto"), 1 corta de menos de 120 caracteres.
Ordénalos de más claro a menos claro para alguien que no me conoce.
```

## 2. Acerca de (1.200–1.500 caracteres)

```
Escribe mi sección «Acerca de» en primera persona, entre 1.200 y 1.500 caracteres.
Las 3 primeras líneas (lo que se ve antes de «ver más») tienen que nombrar el problema de mi cliente con sus palabras.
Estructura: problema → qué hago y cómo (3 frases) → prueba real → para quién NO es → invitación concreta a mi oferta de entrada.
Termina con 5 palabras clave separadas por « · » para que me encuentren en búsquedas.
```

## 3. Destacado y portada

```
Dame 3 ideas de recurso para la sección Destacado (título de menos de 50 caracteres + qué contiene en una línea) y 3 frases de portada de menos de 60 caracteres para una imagen de 1584 × 396 px.
```

## 4. Mensajes personalizados para una persona

```
Prospecto: [nombre], [cargo] en [empresa] ([plantilla] personas, [sector], [ciudad]).
Señal: [pega el motivo: qué publicó / cuándo cambió de empleo / cuántas ofertas tiene].
Escribe:
A) Un comentario de 2–3 frases para su publicación que aporte algo (un dato, una experiencia o una pregunta). Sin mencionarme.
B) La invitación (≤ 200 caracteres).
C) M1, M2 y M3 según el playbook.
Al final, dime qué dato de su perfil haría la invitación aún más concreta.
```

## 5. Responder a una respuesta

```
Me ha contestado esto: «[pega la respuesta]».
Clasifícala: interés / objeción / no ahora / no.
Escribe la mejor respuesta en menos de 350 caracteres. Si hay interés, propón dos horas concretas para una llamada de 20 minutos y añade [enlace de reuniones].
```

## 6. Revisión semanal

```
Te pego mi embudo de esta semana: invitaciones [n], aceptadas [n], respuestas [n], llamadas [n].
Compáralo con estos objetivos: aceptación 35 %, respuesta 25 %, llamada 40 %.
Dime la etapa más débil, la causa más probable y un cambio concreto para la semana que viene (sólo uno).
```
"""


def build_prompts():
    path = OUT / "prompts-proyecto-chatgpt.md"
    path.write_text(PROMPTS_MD, encoding="utf-8")
    return path


def build_banner():
    Wd, Hd = 1584, 396
    img = Image.new("RGB", (Wd, Hd), "#1f4e79")
    px = img.load()
    a, b = (0x1F, 0x4E, 0x79), (0x4F, 0x8C, 0xC9)
    for x in range(Wd):
        k = x / (Wd - 1)
        col = tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))
        for y in range(Hd):
            px[x, y] = col
    d = ImageDraw.Draw(img)
    # Puente estilizado (arco) a la derecha
    for i, w in enumerate([10, 6]):
        d.arc((1080 - i * 40, 120 - i * 20, 1560 + i * 40, 600 + i * 20), 200, 340, fill=(255, 255, 255, 80) if i else (255, 181, 71), width=w)
    for x in range(1120, 1540, 60):
        d.line((x, 330, x, 300 + abs(1330 - x) // 8), fill=(220, 235, 250), width=3)
    d.line((1080, 330, 1560, 330), fill=(255, 255, 255), width=4)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 56)
        mid = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 28)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 20)
    except OSError:
        big = mid = sm = ImageFont.load_default()
    # Zona segura: la foto de perfil tapa la esquina inferior izquierda en
    # escritorio; el texto va a partir de x = 470 y centrado verticalmente.
    x0 = 470
    d.text((x0, 92), "PUENTE · ONBOARDING REMOTO", font=sm, fill=(255, 181, 71))
    d.text((x0, 128), "Que cada persona nueva", font=big, fill="white")
    d.text((x0, 192), "rinda desde la semana 1", font=big, fill="white")
    d.text((x0, 272), "Plan de 30 días para equipos tech que contratan en remoto", font=mid, fill=(220, 235, 250))
    path = OUT / "portada-linkedin-1584x396.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    files = [build_xlsx(), build_hubspot_csv(), build_docx(), build_prompts(), build_calendar_csv(), build_banner()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    print("\nPuntuaciones del ejemplo:")
    for i, p in enumerate(PEOPLE):
        icp, sig, tot, prio = score(p)
        print(f"  {p[0]} {p[1]:<10} {p[3]:<20} ICP {icp:>2} · señal {sig:>2} · {tot:>3} {prio} · {state_of(i)}")
