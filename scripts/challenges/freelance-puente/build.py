#!/usr/bin/env python3
"""
Genera los descargables del challenge «Freelance puente: tu primer cliente
internacional en Upwork o Contra» (versión PRO) en
private/challenges/freelance-puente/.

    python3 scripts/challenges/freelance-puente/build.py

Caso de EJEMPLO, inventado: Noa Prats, analista de datos ficticia de Valencia,
que vende dashboards de Looker Studio para tiendas Shopify. Los clientes
(«Brightloop Home», «Orchard & Oak»…) y las ofertas también son inventados;
cualquier parecido es casual. Los mismos datos que el vídeo
(src/components/challenges/videos/freelance-puente.tsx).

Datos de plataforma comprobados el 4 dic. 2026 (cambian):
  Upwork: comisión variable 0–15 % por contrato; Connects 0,15 $; Freelancer
  Plus 19,99 $/mes con 100 Connects; retirada a banco local 0,99 $; ACH con
  domicilio fiscal fuera de EE. UU. 2,99 $ desde el 1 sep. 2026.
  Contra: 0 % de comisión; cliente 15 $ por pago (29 $ si > 500 $) en Free;
  Pro 29 $/mes o 199 $/año. Malt: 10 % que baja al 5 % tras 6 meses en
  ciertos proyectos de España, Francia y Bélgica.

Archivos:
  1. freelance-puente.xlsx              Nicho, Precios, Ofertas, Connects y Cobro.
  2. perfil-y-servicio-freelance.docx   Perfil, Project Catalog, Contra y Malt.
  3. propuestas-y-prompts.md            Fórmula, 5 propuestas, cribado y prompts.
  4. busquedas-guardadas-upwork.csv     8 búsquedas con operadores y filtros.
  5. plan-30-dias-primer-cliente.csv    15 minutos al día.
  6. portada-servicio-4x3.png           Portada de ejemplo para el servicio.
"""

from __future__ import annotations

import csv
import datetime as dt
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from openpyxl import Workbook, load_workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.formula import Tokenizer
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "freelance-puente"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "4 dic. 2026"
START = dt.date(2026, 12, 7)  # lunes

# ── El caso (inventado) ───────────────────────────────────
TITLE = "Looker Studio Dashboards for Shopify Stores | GA4 + Ads Reporting"
OVERVIEW_FIRST = "Your Shopify, GA4 and ad numbers live in five tabs and never match.\nI turn them into one Looker Studio dashboard you'll actually open every Monday."
CATALOG_TITLE = "You will get a Shopify sales dashboard in Looker Studio"
TIERS = [
    ("Starter", 8, 5, 1, "Shopify · 1 página · ventas, pedidos y ticket medio · Loom de traspaso"),
    ("Standard", 15, 7, 2, "Shopify + GA4 + Meta Ads · 3 páginas · margen y ROAS por campaña · Loom"),
    ("Advanced", 25, 10, 3, "Standard + Google Ads, cohortes de recompra, email semanal automático y llamada de 30 min"),
]
REQUIREMENTS = [
    "Which Shopify plan and which ad platforms do you use?",
    "What are the 5 numbers you look at every week?",
    "Who will use the dashboard (you, your team, an agency)?",
    "Can you give me read access to Shopify and GA4? (I'll send the steps)",
]
UPWORK_QUERY = '("looker studio" OR "data studio") AND (shopify OR ecommerce OR "e-commerce") NOT (tutor OR "full time")'

NICHES = [
    ("Analista de datos (genérico)", 5, 3, 3, 1, 3),
    ("Dashboards Looker Studio para tiendas Shopify", 4, 4, 5, 3, 4),
    ("Automatizar informes de GA4", 3, 2, 4, 3, 3),
]
WEIGHTS = [30, 20, 25, 15, 10]

# cliente, país, oferta, tipo, pago verificado, gasto $, tasa contratación, propuestas, <10, vista hoy, Connects, encaje
JOBS = [
    ("Brightloop Home", "EE. UU.", "Shopify + Meta Ads dashboard in Looker Studio", "Fijo · 600 $", "Sí", 12000, 0.64, "5 to 10", "Sí", "Sí", 12, 4),
    ("Kettle & Pine", "Reino Unido", "Weekly ecommerce report automation (GA4)", "Hora · 35–55 $", "Sí", 3400, 0.50, "10 to 15", "No", "Sí", 10, 4),
    ("Northfield Pets", "EE. UU.", "Looker Studio expert needed ASAP - long term", "Hora · 30–45 $", "Sí", 48000, 0.81, "20 to 50", "No", "No", 16, 3),
    ("Saltmarsh Studio", "Australia", "Fix broken Data Studio report", "Fijo · 150 $", "No", 0, 0.0, "Less than 5", "Sí", "Sí", 6, 3),
    ("Orchard & Oak", "Canadá", "Shopify sales + COGS dashboard", "Fijo · 900 $", "Sí", 7900, 0.72, "Less than 5", "Sí", "Sí", 14, 5),
    ("Juniper Supply", "EE. UU.", "Data analyst (full time)", "Hora · 25–35 $", "Sí", 120000, 0.90, "50+", "No", "No", 16, 1),
    ("Pebble Kids", "Reino Unido", "Amazon + Shopify KPI dashboard", "Fijo · 700 $", "Sí", 1200, 0.40, "5 to 10", "Sí", "No", 12, 4),
    ("Driftwood Coffee", "EE. UU.", "Need someone to build GA4 dashboard", "Fijo · 250 $", "Sí", 600, 1.00, "10 to 15", "No", "Sí", 8, 3),
    ("Lumen Candles", "Irlanda", "Looker Studio template for my store", "Fijo · 80 $", "No", 0, 0.0, "20 to 50", "No", "No", 4, 2),
    ("Harbor Outfitters", "EE. UU.", "Marketing dashboard (Meta, Google, Klaviyo)", "Hora · 40–60 $", "Sí", 22000, 0.58, "5 to 10", "Sí", "Sí", 14, 4),
]
JW = dict(ver=20, hire=15, spent=15, props=15, seen=10, fit=5)


def job_score(j):
    _, _, _, _, ver, spent, hire, _, lt10, seen, _, fit = j
    return (JW["ver"] if ver == "Sí" else 0) + (JW["hire"] if hire >= 0.5 else 0) + (JW["spent"] if spent >= 1000 else 0) + (JW["props"] if lt10 == "Sí" else 0) + (JW["seen"] if seen == "Sí" else 0) + fit * JW["fit"]


# Propuestas enviadas en la semana del ejemplo
SENT = [
    (START, "Brightloop Home", 12, "Sí", "Sí", "No"),
    (START, "Orchard & Oak", 14, "Sí", "Sí", "No"),
    (START + dt.timedelta(days=1), "Kettle & Pine", 10, "No", "No", "No"),
    (START + dt.timedelta(days=2), "Harbor Outfitters", 14, "Sí", "No", "No"),
    (START + dt.timedelta(days=3), "Pebble Kids", 12, "No", "No", "No"),
]

# ── Estilos ───────────────────────────────────────────────
GREEN = "14A800"
DARK = "1F4E79"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=DARK)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE_F = Font(bold=True, size=16, color=DARK)
NOTE_F = Font(italic=True, color="6C6880")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
USD = '#,##0.00 "$"'
USD0 = '#,##0 "$"'
EUR = '#,##0.00 "€"'
PCT = "0%"
PCT1 = "0.0%"
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col0=1):
    for c, lab in enumerate(labels, start=col0):
        cell = ws.cell(row=row, column=c, value=lab)
        cell.fill = HEAD
        cell.font = WHITE_B
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = BOX


def kv(ws, row, label, value, fmt=None, inp=False, note=None):
    ws.cell(row=row, column=2, value=label).border = BOX
    c = ws.cell(row=row, column=3, value=value)
    c.border = BOX
    c.fill = INPUT if inp else CALC
    c.font = BOLD
    if fmt:
        c.number_format = fmt
    if note:
        n = ws.cell(row=row, column=4, value=note)
        n.font = NOTE_F
        n.alignment = Alignment(wrap_text=True, vertical="center")
    return c


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ──
    ws = wb.active
    ws.title = "Instrucciones"
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 26
    ws.column_dimensions["C"].width = 100
    ws["B2"] = "Freelance puente · tu primer cliente internacional"
    ws["B2"].font = TITLE_F
    ws["B3"] = "45 MIN CHALLENGE · ActiveXRemote · Caso de EJEMPLO inventado: Noa Prats y clientes ficticios. Sustituye los datos por los tuyos."
    ws["B3"].font = NOTE_F
    rows = [
        ("Cómo se usa", ""),
        ("1 · Nicho", "Escribe 2–3 nichos (B6:B8) y puntúalos del 1 al 5. Pesos en la fila 4 (suman 100). Gana el de más puntos."),
        ("2 · Precios", "Tu neto mensual en euros y tus horas facturables → €/h neto → $/h bruto con el tipo de cambio y la comisión. Pon las horas de cada paquete: precio en USD redondeado a 50 $ y lo que te llega en euros. Fila 19: tarifa diaria para Malt."),
        ("3 · Ofertas", "Copia de cada oferta de Upwork: pago verificado, gasto, tasa de contratación, propuestas, si el cliente la vio hoy, Connects y encaje (1–5). La hoja puntúa y te dice si enviar."),
        ("4 · Connects", "Apunta cada propuesta enviada y si hubo respuesta o entrevista: coste por entrevista y gasto mensual estimado frente a Freelancer Plus."),
        ("5 · Cobro", "Compara la retirada a tu banco local con la retirada por ACH a Wise, con los tipos de cambio del día."),
        ("", ""),
        ("Leyenda", ""),
        ("Amarillo", "Celda de entrada: la rellenas tú."),
        ("Gris", "Fórmula: no la toques."),
        ("", ""),
        ("Datos de plataforma", f"Comprobados el {VERIFIED}. Upwork: comisión variable 0–15 % por contrato (la ves antes de enviar la propuesta y queda fijada), Connects 0,15 $, Freelancer Plus 19,99 $/mes con 100 Connects, retirada a banco local 0,99 $, ACH 2,99 $ con domicilio fiscal fuera de EE. UU. desde el 1 sep. 2026. Contra: 0 % para quien trabaja; en el plan Free el cliente paga 15 $ por pago (29 $ si > 500 $); Pro 29 $/mes o 199 $/año. Malt: 10 % que baja al 5 % tras 6 meses en ciertos proyectos de España, Francia y Bélgica. Cambian: compruébalos en cada plataforma."),
        ("Tipos de cambio", "Los de la hoja son de EJEMPLO. Pon los del día (Wise o tu banco) antes de decidir precios o retiradas."),
        ("Normas", "Todo dentro de la plataforma: nada de pedir email, teléfono o pago fuera antes de contratar. Nunca ofrezcas descuentos a cambio de una valoración ni pidas valoraciones a conocidos."),
        ("Fiscalidad", "Informativo, no es asesoramiento: si facturas de forma habitual desde España, lo normal es darte de alta como autónomo y declarar esos ingresos (IRPF, y el IVA según el tipo de cliente). Confírmalo con una gestoría."),
    ]
    r = 5
    for k, v in rows:
        a = ws.cell(row=r, column=2, value=k)
        a.font = Font(bold=True, size=12, color=DARK) if (k and not v) else BOLD
        c = ws.cell(row=r, column=3, value=v)
        c.alignment = WRAP
        if k == "Amarillo":
            a.fill = INPUT
        if k == "Gris":
            a.fill = CALC
        ws.row_dimensions[r].height = 18 if len(v) < 100 else 15 * (len(v) // 95 + 1)
        r += 1

    # ── Nicho ──
    sh = wb.create_sheet("Nicho")
    for col, w in zip("ABCDEFGHI", [3, 46, 12, 12, 12, 14, 12, 12, 14]):
        sh.column_dimensions[col].width = w
    sh["B2"] = "Elige tu nicho con números (1 = poco · 5 = mucho; en Competencia, 5 = poca competencia)"
    sh["B2"].font = TITLE_F
    header(sh, 3, ["", "Criterio", "Demanda", "Ticket", "Tu prueba", "Competencia", "Ganas", "Puntos", "Decisión"])
    sh["B4"] = "Pesos (suman 100)"
    for i, w in enumerate(WEIGHTS):
        c = sh.cell(row=4, column=3 + i, value=w)
        c.fill = INPUT
        c.border = BOX
    sh["H4"] = "=SUM(C4:G4)"
    sh["H4"].fill = CALC
    header(sh, 5, ["", "Nicho", "Demanda", "Ticket", "Tu prueba", "Competencia", "Ganas", "Puntos (0–100)", "Decisión"])
    for i, n in enumerate(NICHES):
        row = 6 + i
        c = sh.cell(row=row, column=2, value=n[0])
        c.fill = INPUT
        c.border = BOX
        for j, v in enumerate(n[1:]):
            cc = sh.cell(row=row, column=3 + j, value=v)
            cc.fill = INPUT
            cc.border = BOX
            cc.alignment = Alignment(horizontal="center")
        p = sh.cell(row=row, column=8, value=f"=ROUND(SUMPRODUCT($C$4:$G$4,C{row}:G{row})/5,0)")
        p.fill = CALC
        p.font = BOLD
        d = sh.cell(row=row, column=9, value=f'=IF(B{row}="","",IF(H{row}=MAX($H$6:$H$8),"Gana",""))')
        d.fill = CALC
    dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5", showErrorMessage=True, error="Del 1 al 5")
    sh.add_data_validation(dv)
    dv.add("C6:G8")
    sh.conditional_formatting.add("I6:I8", CellIsRule(operator="equal", formula=['"Gana"'], fill=OKF, font=Font(bold=True, color="0B7A6B")))
    notes = [
        "Demanda: ofertas de la última semana con tu búsqueda en Upwork (pestaña de búsqueda con filtros). 5 = muchas.",
        "Ticket: presupuesto típico de esas ofertas. 5 = más de 500 $ por proyecto.",
        "Tu prueba: lo que puedes enseñar HOY (empleo, proyecto, portfolio). Sin inventar.",
        "Competencia: cuántos perfiles salen con esas palabras. 5 = pocos.",
        "Ganas: si lo harías 50 veces sin aburrirte.",
    ]
    for i, t in enumerate(notes):
        sh.cell(row=11 + i, column=2, value=t).font = NOTE_F

    # ── Precios ──
    pr = wb.create_sheet("Precios")
    for col, w in zip("ABCDEF", [3, 50, 16, 18, 18, 46]):
        pr.column_dimensions[col].width = w
    pr["B2"] = "Tu precio en USD, desde lo que quieres ganar"
    pr["B2"].font = TITLE_F
    kv(pr, 4, "Neto que quieres al mes con el freelance (€)", 2000, EUR, True)
    kv(pr, 5, "Horas facturables al mes", 50, "0", True, "Solo horas de cliente: deja fuera búsqueda, propuestas y administración.")
    kv(pr, 7, "€/h neto", "=C4/C5", EUR)
    kv(pr, 8, "Tipo de cambio: 1 € = x $ (EJEMPLO: pon el del día)", 1.08, "0.000", True)
    kv(pr, 9, "Comisión de la plataforma (la que te enseña Upwork)", 0.10, PCT1, True, "Upwork: variable 0–15 % por contrato. Contra: 0 %. Malt: fila 20.")
    kv(pr, 10, "$/h bruto (tarifa por hora del perfil)", "=C7*C8/(1-C9)", USD)
    kv(pr, 11, "Colchón de alcance", 0.15, PCT, True, "Cubre preguntas, revisiones y lo que no estaba en el brief.")
    header(pr, 14, ["", "Paquete", "Horas", "Precio (USD)", "Te llega (€)", "Qué incluye"])
    for i, (k, h, days, rev, what) in enumerate(TIERS):
        row = 15 + i
        pr.cell(row=row, column=2, value=f"{k} · {days} días · {rev} revisión(es)").border = BOX
        c = pr.cell(row=row, column=3, value=h)
        c.fill = INPUT
        c.border = BOX
        d = pr.cell(row=row, column=4, value=f"=CEILING(C{row}*$C$10*(1+$C$11),50)")
        d.fill = CALC
        d.font = BOLD
        d.number_format = USD0
        e = pr.cell(row=row, column=5, value=f"=(D{row}*(1-$C$9)-Cobro!$C$5)/$C$8")
        e.fill = CALC
        e.number_format = EUR
        w = pr.cell(row=row, column=6, value=what)
        w.alignment = WRAP
        pr.row_dimensions[row].height = 30
    kv(pr, 19, "Malt · tarifa diaria orientativa (€/día, 8 h)", "=ROUND(C7/(1-C20)*8,-1)", '#,##0 "€"')
    kv(pr, 20, "Malt · comisión (primeros 6 meses en ciertos proyectos)", 0.10, PCT, True, "Baja al 5 % tras 6 meses de misión en ciertos proyectos de ES, FR y BE (centro de ayuda de Malt).")
    kv(pr, 22, "Si Upwork te pide un 15 %: lo que pierdes en el Starter ($)", "=D15*(0.15-C9)", USD, False, "Ejemplo de por qué conviene leer la comisión en cada oferta.")
    pr["B24"] = "Redondeo: CEILING(…, 50) sube al múltiplo de 50 $ (en Excel en español: MULTIPLO.SUPERIOR)."
    pr["B24"].font = NOTE_F

    # ── Ofertas ──
    of = wb.create_sheet("Ofertas")
    widths = [4, 20, 13, 44, 16, 11, 12, 12, 13, 11, 11, 10, 10, 10, 20]
    for i, w in enumerate(widths):
        of.column_dimensions[chr(65 + i)].width = w
    of.column_dimensions["Q"].width = 34
    of.column_dimensions["R"].width = 10
    of["B1"] = "Qué ofertas merecen tus Connects (ofertas y clientes INVENTADOS)"
    of["B1"].font = TITLE_F
    header(of, 3, ["#", "Cliente", "País", "Oferta", "Tipo", "Pago verif.", "Gasto total ($)", "Tasa contrat.", "Propuestas", "< 10 prop.", "Vista hoy", "Connects", "Encaje 1–5", "Puntos", "Decisión"])
    for i, j in enumerate(JOBS):
        row = 4 + i
        vals = [i + 1, *j]
        for c, v in enumerate(vals, start=1):
            cell = of.cell(row=row, column=c, value=v)
            cell.border = BOX
            if c >= 2:
                cell.fill = INPUT
        of.cell(row=row, column=7).number_format = USD0
        of.cell(row=row, column=8).number_format = PCT
        n = of.cell(row=row, column=14, value=f'=IF(B{row}="","",IF(F{row}="Sí",$R$4,0)+IF(H{row}>=$R$10,$R$5,0)+IF(G{row}>=$R$11,$R$6,0)+IF(J{row}="Sí",$R$7,0)+IF(K{row}="Sí",$R$8,0)+M{row}*$R$9)')
        n.fill = CALC
        n.font = BOLD
        o = of.cell(row=row, column=15, value=f'=IF(N{row}="","",IF(N{row}>=$R$12,"Enviar",IF(N{row}>=$R$13,"Si sobran Connects","Pasar")))')
        o.fill = CALC
    last = 3 + len(JOBS) + 10
    for row in range(4 + len(JOBS), last + 1):
        for c in range(2, 14):
            of.cell(row=row, column=c).fill = INPUT
            of.cell(row=row, column=c).border = BOX
        of.cell(row=row, column=14, value=f'=IF(B{row}="","",IF(F{row}="Sí",$R$4,0)+IF(H{row}>=$R$10,$R$5,0)+IF(G{row}>=$R$11,$R$6,0)+IF(J{row}="Sí",$R$7,0)+IF(K{row}="Sí",$R$8,0)+M{row}*$R$9)').fill = CALC
        of.cell(row=row, column=15, value=f'=IF(N{row}="","",IF(N{row}>=$R$12,"Enviar",IF(N{row}>=$R$13,"Si sobran Connects","Pasar")))').fill = CALC
    yn = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    of.add_data_validation(yn)
    yn.add(f"F4:F{last}")
    yn.add(f"J4:K{last}")
    fit = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True)
    of.add_data_validation(fit)
    fit.add(f"M4:M{last}")
    of.conditional_formatting.add(f"O4:O{last}", CellIsRule(operator="equal", formula=['"Enviar"'], fill=OKF, font=Font(bold=True, color="0B7A6B")))
    of.conditional_formatting.add(f"O4:O{last}", CellIsRule(operator="equal", formula=['"Pasar"'], fill=PatternFill("solid", fgColor="FDECEA"), font=Font(color="B3261E")))
    of["Q3"] = "Pesos y umbrales"
    of["Q3"].font = BOLD
    rules = [
        ("Pago verificado", 20), ("Tasa de contratación ≥ umbral", 15), ("Gasto total ≥ umbral", 15), ("Menos de 10 propuestas", 15),
        ("Vista por el cliente hoy", 10), ("Encaje: puntos por cada punto (1–5)", 5), ("Umbral tasa de contratación", 0.5),
        ("Umbral gasto total ($)", 1000), ("Enviar si puntos ≥", 70), ("Si sobran Connects si ≥", 50),
    ]
    for i, (k, v) in enumerate(rules):
        of.cell(row=4 + i, column=17, value=k).border = BOX
        c = of.cell(row=4 + i, column=18, value=v)
        c.fill = INPUT
        c.border = BOX
    of["R10"].number_format = PCT
    of["Q15"] = "Mira también en la oferta: «Last viewed by client», «Interviewing» e «Invites sent» (Activity on this job)."
    of["Q15"].font = NOTE_F
    of["Q15"].alignment = WRAP
    of.row_dimensions[15].height = 45
    of.freeze_panes = "C4"

    # ── Connects ──
    cn = wb.create_sheet("Connects")
    for col, w in zip("ABCDEFG", [3, 34, 16, 12, 14, 14, 14]):
        cn.column_dimensions[col].width = w
    cn["B1"] = "Connects: cuánto te cuesta cada entrevista"
    cn["B1"].font = TITLE_F
    kv(cn, 3, "Precio por Connect ($)", 0.15, USD, True, f"Upwork, {VERIFIED}.")
    header(cn, 5, ["", "Fecha", "Oferta", "Connects", "Respondió", "Entrevista", "Contrato"])
    for i, (d, o, c, resp, ent, con) in enumerate(SENT):
        row = 6 + i
        for col, v in enumerate([d, o, c, resp, ent, con], start=2):
            cell = cn.cell(row=row, column=col, value=v)
            cell.fill = INPUT
            cell.border = BOX
        cn.cell(row=row, column=2).number_format = DATE
    for row in range(6 + len(SENT), 31):
        for col in range(2, 8):
            cn.cell(row=row, column=col).fill = INPUT
            cn.cell(row=row, column=col).border = BOX
        cn.cell(row=row, column=2).number_format = DATE
    yn2 = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    cn.add_data_validation(yn2)
    yn2.add("E6:G30")
    # Resumen a la derecha
    cn.column_dimensions["I"].width = 40
    cn.column_dimensions["J"].width = 16
    summary = [
        ("Propuestas enviadas", '=COUNTA(C6:C30)', "0"),
        ("Connects usados", "=SUM(D6:D30)", "0"),
        ("Gasto en Connects ($)", "=J4*$C$3", USD),
        ("Respuestas", '=COUNTIF(E6:E30,"Sí")', "0"),
        ("Entrevistas", '=COUNTIF(F6:F30,"Sí")', "0"),
        ("Coste por entrevista ($)", '=IF(J7>0,J5/J7,"—")', USD),
        ("Tasa de respuesta", '=IF(J3>0,J6/J3,"—")', PCT),
        ("Días con propuestas", "=IF(COUNT(B6:B30)>0,MAX(B6:B30)-MIN(B6:B30)+1,0)", "0"),
        ("Gasto mensual estimado ($)", "=IF(J10>0,J5/J10*30,0)", USD),
        ("Freelancer Plus ($/mes, 100 Connects)", 19.99, USD),
        ("Valor de 100 Connects sueltos ($)", "=100*$C$3", USD),
    ]
    cn["I2"] = "Resumen"
    cn["I2"].font = BOLD
    for i, (k, f, fmt) in enumerate(summary):
        row = 3 + i
        cn.cell(row=row, column=9, value=k).border = BOX
        c = cn.cell(row=row, column=10, value=f)
        c.fill = INPUT if isinstance(f, float) else CALC
        c.font = BOLD
        c.border = BOX
        c.number_format = fmt
    cn["I15"] = "Plus no se paga solo por los Connects (100 sueltos cuestan 15 $): mira sus otras ventajas, como los contratos directos al 0 %."
    cn["I15"].font = NOTE_F
    cn["I15"].alignment = WRAP
    cn.row_dimensions[15].height = 45

    # ── Cobro ──
    co = wb.create_sheet("Cobro")
    for col, w in zip("ABCD", [3, 54, 16, 50]):
        co.column_dimensions[col].width = w
    co["B2"] = "Retirar a tu banco local o por ACH a Wise"
    co["B2"].font = TITLE_F
    kv(co, 4, "Saldo a retirar (USD)", 1170, USD, True, "Ejemplo: Starter + Standard (1.300 $) menos un 10 % de comisión.")
    kv(co, 5, "Opción A · banco local: comisión de Upwork ($)", 0.99, USD, True, f"Upwork, {VERIFIED}. Tu banco puede cobrar la entrada.")
    kv(co, 6, "Opción B · ACH a Wise: comisión de Upwork ($)", 2.99, USD, True, "Con domicilio fiscal fuera de EE. UU., desde el 1 sep. 2026.")
    kv(co, 7, "Cambio que aplica Upwork (€ por $) · EJEMPLO", 0.905, "0.0000", True, "Míralo en la pantalla de retirada antes de confirmar.")
    kv(co, 8, "Cambio medio en Wise (€ por $) · EJEMPLO", 0.926, "0.0000", True, "wise.com enseña el tipo medio del día.")
    kv(co, 9, "Comisión de cambio de Wise · EJEMPLO", 0.006, "0.00%", True, "Wise la enseña antes de convertir.")
    kv(co, 11, "Te llega · opción A (€)", "=(C4-C5)*C7", EUR)
    kv(co, 12, "Te llega · opción B (€)", "=(C4-C6)*C8*(1-C9)", EUR)
    kv(co, 13, "Diferencia B − A (€)", "=C12-C11", EUR)
    kv(co, 14, "Te conviene", '=IF(C12>C11,"Wise (ACH)","Banco local")', None)
    co["B16"] = "Agrupa retiradas: cada una paga su comisión fija. Informativo, no es asesoramiento fiscal: consulta con una gestoría."
    co["B16"].font = NOTE_F

    path = OUT / "freelance-puente.xlsx"
    wb.save(path)
    return path


def check_xlsx(path):
    """Comprueba que cada fórmula se tokeniza y que los números del vídeo cuadran."""
    wb = load_workbook(path)
    n = 0
    for ws in wb.worksheets:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and c.value.startswith("="):
                    Tokenizer(c.value)
                    n += 1
    # Mismo cálculo que las fórmulas, en Python, para cuadrar con el vídeo.
    rate = 2000 / 50 * 1.08 / (1 - 0.10)
    assert abs(rate - 48) < 1e-9, rate
    import math

    prices = [math.ceil(h * rate * 1.15 / 50) * 50 for _, h, *_ in TIERS]
    assert prices == [450, 850, 1400], prices
    assert round(40 / 0.9 * 8, -1) == 360
    scores = [round(sum(v * w for v, w in zip(nn[1:], WEIGHTS)) / 5) for nn in NICHES]
    assert scores == [66, 82, 61], scores
    js = [job_score(j) for j in JOBS]
    assert js[0] == 95 and js[1] == 80 and js[3] == 40 and js[4] == 100, js
    used = sum(s[2] for s in SENT)
    assert used == 62
    a = (1170 - 0.99) * 0.905
    b = (1170 - 2.99) * 0.926 * (1 - 0.006)
    assert f"{a:.2f}" == "1057.95" and f"{b:.2f}" == "1074.17", (a, b)
    return n, scores, js, prices


# ── Documento de perfil y servicio ────────────────────────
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
        shade(c, DARK)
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


def code(doc, text):
    for line in text.split("\n"):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(line)
        r.font.name = "Consolas"
        r.font.size = Pt(9.5)
    doc.add_paragraph()


OVERVIEW = f"""{OVERVIEW_FIRST}

WHAT YOU GET
• One live dashboard: sales, margin, ROAS and repeat customers, updated daily
• Shopify + GA4 + Meta Ads + Google Ads connected (no copy-paste)
• A 10-minute Loom walkthrough so your team can use it without me

HOW I WORK
1. 20-min call or written brief: the 5 numbers you decide with
2. Draft in 72 hours, two rounds of changes
3. Handover: dashboard, data notes and the Loom

WHY ME
6 years as an e-commerce data analyst. Three public sample dashboards in my portfolio (built with demo data).
Async-friendly: daily written updates, overlap 9:00–13:00 New York time.

NOT A FIT IF you need a data warehouse or custom code. I build fast, clear dashboards on the tools you already pay for.

Start small: my fixed-price "Starter" dashboard ships in 5 days."""


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2.2)
        s.top_margin = s.bottom_margin = Cm(2)
    doc.add_heading("Perfil y servicio de freelance, listos para copiar", 0)
    note(doc, f"45 MIN CHALLENGE · ActiveXRemote. Caso de EJEMPLO inventado: Noa Prats, analista de datos ficticia. Cambia cada dato por los tuyos y no inventes clientes, cifras ni reseñas. Datos de plataforma comprobados el {VERIFIED}; cambian.")

    doc.add_heading("1. Nicho en seis líneas", 1)
    table(doc, ["Campo", "Ejemplo (inventado)"], [
        ("Servicio concreto (entregable)", "Dashboard de ventas en Looker Studio"),
        ("Para quién", "Tiendas Shopify de EE. UU. y Reino Unido que anuncian en Meta y Google"),
        ("Resultado que compra", "Ventas, margen y ROAS en una sola pantalla cada lunes"),
        ("Plazo y precio", "5 días · desde 450 $"),
        ("Prueba real", "6 años de analista e-commerce; 3 dashboards de muestra con datos de demo"),
        ("Palabras de búsqueda", "looker studio, shopify dashboard, GA4 report, ecommerce reporting"),
    ], [5, 11])

    doc.add_heading("2. Perfil de Upwork", 1)
    doc.add_heading("Título", 2)
    doc.add_paragraph(f"{TITLE}  ({len(TITLE)} caracteres)")
    note(doc, "Fórmula: [Entregable] for [Cliente/plataforma] | [Herramientas o resultado]. Unos 70 caracteres como máximo y la palabra clave en los primeros 50, que es lo que se ve aunque se corte. Sin «expert», «passionate» ni listas de 8 herramientas.")
    doc.add_heading("Overview", 2)
    code(doc, OVERVIEW)
    note(doc, "Las dos primeras líneas son lo que se lee sin desplegar: problema del cliente con sus palabras + tu resultado. El límite del campo son 5.000 caracteres; apunta a 1.200–1.800.")
    doc.add_heading("Tarifa, disponibilidad y portfolio", 2)
    for b in [
        "Tarifa por hora: el $/h bruto de la pestaña Precios (ejemplo: 48 $/h).",
        "Horas por semana y zona horaria reales; escribe tu solapamiento con EE. UU. o Reino Unido.",
        "Idiomas: nivel honesto. Si tu inglés es de trabajo, di «Conversational/Fluent» según sea.",
        "Portfolio: 3 piezas. Título = resultado; descripción = problema, qué hiciste, herramientas; captura + enlace. Si usas datos de demostración, dilo.",
        "Un Loom de 2 minutos enseñando una pieza: lo enlazarás en la segunda línea de cada propuesta.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("3. Project Catalog (Find Work › Your services › Create Project)", 1)
    doc.add_paragraph(f"Título: {CATALOG_TITLE}")
    doc.add_paragraph("Categoría orientativa: Data Science & Analytics › Data Visualization. Etiquetas: looker studio, shopify dashboard, ga4 report, ecommerce reporting, roas.")
    table(doc, ["Nivel", "Precio", "Plazo", "Revisiones", "Qué incluye"], [
        (k, f"{p} $", f"{d} días", r, w) for (k, _, d, r, w), p in zip(TIERS, [450, 850, 1400])
    ], [2.2, 2, 2, 2, 8])
    doc.add_heading("Requirements (preguntas al cliente)", 2)
    for q in REQUIREMENTS:
        doc.add_paragraph(q, style="List Number")
    doc.add_heading("Description", 2)
    code(doc, """Stop rebuilding the same spreadsheet every Monday.
I connect Shopify, GA4 and your ad accounts to one Looker Studio dashboard: sales, margin, ROAS and repeat customers, updated daily.

What happens after you order:
1. You answer 4 quick questions and give read-only access (I send the steps).
2. Day 3: you get a draft link and comment directly on it.
3. Delivery: final dashboard + data notes + a 10-minute Loom walkthrough.

Built on the tools you already pay for. No code, no warehouse.""")
    doc.add_heading("FAQ", 2)
    for q, a in [
        ("Do I need to pay for Looker Studio?", "Looker Studio has a free version; I build on it unless you already use Looker Studio Pro."),
        ("What access do you need?", "Read-only access to Shopify reports, GA4 and your ad accounts. I never ask for passwords."),
        ("Can you add Klaviyo / Amazon?", "Yes, as an extra or in a custom offer. Ask before ordering."),
        ("What if my data is messy?", "I flag it in the data notes and fix what can be fixed inside the dashboard."),
        ("Do you work in my time zone?", "I overlap 9:00–13:00 New York time and send a written update every day."),
    ]:
        p = doc.add_paragraph()
        p.add_run(q).bold = True
        doc.add_paragraph(a)
    note(doc, "Galería: usa portada-servicio-4x3.png como referencia (texto grande, legible en miniatura). Comprueba el tamaño que pide el formulario al subirla.")

    doc.add_heading("4. Contra", 1)
    for b in [
        "contra.com/sign-up › crea tu perfil (el mismo título y las mismas dos primeras líneas).",
        "Services › crea los mismos niveles con el mismo precio en USD.",
        "Comisión: 0 % para ti. En el plan Free el cliente paga 15 $ por pago (29 $ si el pago supera 500 $). Contra Pro (29 $/mes o 199 $/año) quita esa tarifa.",
        "Pon la URL de tu perfil de Contra en LinkedIn y en tu firma de email.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("5. Malt (Europa, en euros)", 1)
    for b in [
        "malt.es › crea tu perfil de freelance. Malt trabaja con tarifa diaria (sin IVA).",
        "Tarifa diaria orientativa: la fila 19 de la pestaña Precios (ejemplo: 360 €/día).",
        "Comisión: 10 % que baja al 5 % tras 6 meses de misión en ciertos proyectos de España, Francia y Bélgica, según el centro de ayuda de Malt. Revisa la que te muestre al presupuestar.",
        "Escribe el perfil en español o en el idioma del mercado al que apuntas, con las mismas palabras clave.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("6. Normas que protegen tu cuenta", 1)
    for b in [
        "Nada de pedir email, teléfono o pago fuera de la plataforma a quien conociste allí.",
        "Nunca ofrezcas descuentos ni extras a cambio de una valoración; no pidas valoraciones a conocidos ni crees contratos falsos.",
        "Si un cliente tuyo de antes quiere pagarte por Upwork, usa los contratos directos (Direct Contracts).",
        "Fiscalidad (informativo): si facturas de forma habitual desde España, lo normal es darte de alta como autónomo. Consulta con una gestoría.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    path = OUT / "perfil-y-servicio-freelance.docx"
    doc.save(path)
    return path


# ── Propuestas y prompts ──────────────────────────────────
PROMPTS_MD = f"""# Propuestas y prompts · Freelance puente (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado (Noa Prats, clientes ficticios). Cambia lo que está entre [corchetes]. Comprobado el {VERIFIED}.

## 1. La fórmula

LÍNEAS 1–2 (lo que el cliente ve en la lista, unos 200 caracteres):
1. Su problema con SUS palabras + el resultado que le darás, con plazo.
2. La prueba más parecida a su caso (enlace a un ejemplo o a un Loom de 2 minutos).

CUERPO (700–1.000 caracteres más):
3. Cómo lo harías, en 3 pasos numerados.
4. UNA pregunta concreta sobre su proyecto.
5. Salida de bajo riesgo: «Si prefieres probarme antes, empezamos por [alcance pequeño] por [precio]».

Prohibido: «Dear Sir/Madam», «I'm passionate», «I have read your job post», copiar tu perfil, pedir email, teléfono, Zoom o pago fuera.

## 2. Cinco propuestas (adáptalas; nunca las envíes tal cual)

### A · Oferta de precio fijo que encaja con tu servicio
You said your Shopify and Meta numbers never match: I'll build one Looker Studio dashboard that reconciles them, live by Friday.
Here's a 2-minute Loom of a sample dashboard with the same 3 sources (demo data): [link]

How I'd do it:
1. Connect Shopify, GA4 and Meta Ads (read-only access, I'll send the steps).
2. Day 3: draft with sales, margin and ROAS by campaign; you comment in the file.
3. Day 5: final version + a 10-minute walkthrough for your team.

One question: do you count ROAS on Shopify revenue or on Meta's attributed revenue? It changes which numbers we reconcile.

If you'd rather test me first, my Starter scope (Shopify only, 1 page) is $450 fixed.
[Nombre]

### B · Oferta por horas y de larga duración
You need someone who keeps your reporting running every week, not a one-off: I can own your Looker Studio dashboards from week one, with a written update every Friday.
Sample of a weekly report I'd send you (demo data): [link]

First two weeks:
1. Audit what you have and list what's broken (written, day 2).
2. Fix the 3 numbers you use most; document every data source.
3. Agree a weekly routine: what I check, when you hear from me.

Question: who reads the dashboard today, and what decision do they make with it?
I'm happy to start with a 10-hour block so you can judge the work.

### C · Arreglo urgente
Your report broke after the GA4 change and you need it back before Monday: I've fixed this exact issue before and can start today.
What I'd check first: [la causa más probable en una frase].
1. Duplicate the report (nothing breaks while I work).
2. Fix the data source and the broken fields.
3. Send a 2-minute Loom showing what changed.
Question: when did the numbers stop updating?
Fixed price for the fix: $[precio], delivered in [24–48] hours.

### D · Venta desde tu Project Catalog (cliente que pregunta antes de comprar)
Thanks for your message. From what you describe, the Standard tier fits: Shopify + GA4 + Meta Ads, 3 pages, delivered in 7 days.
If you only need sales and orders for now, Starter ($450) is enough and we can upgrade later.
To start: order the tier and answer the 4 questions; I'll send the access steps the same day.

### E · Malt o Contra, cliente europeo, en español
Tus datos de Shopify y de Meta no cuadran y cada lunes se va una mañana en hojas: te monto un único dashboard en Looker Studio que los concilia, listo en 5 días.
Aquí tienes un ejemplo de 2 minutos con las mismas 3 fuentes (datos de demostración): [enlace]
1. Conecto Shopify, GA4 y Meta Ads con acceso de solo lectura.
2. Día 3: borrador con ventas, margen y ROAS por campaña.
3. Día 5: versión final y vídeo de traspaso para tu equipo.
Una pregunta: ¿el ROAS lo calculáis con los ingresos de Shopify o con los que atribuye Meta?
Si prefieres empezar por algo pequeño, el dashboard básico de ventas son [precio] €.

## 3. Preguntas de cribado (screening questions)
- «Describe your recent experience with similar projects»: una frase de contexto + el resultado + el enlace. Sin repetir la carta.
- «What is your availability?»: horas reales y solapamiento horario («9:00–13:00 New York time»).
- «Have you used [herramienta]?»: sí/no honesto + desde cuándo + una pieza que lo demuestra.

## 4. Seguimiento (solo si el cliente ya te ha escrito)
Hi [nombre], quick follow-up on the dashboard: I sketched the 3 pages we'd build (screenshot attached, demo data). Happy to adjust before you decide.

## 5. Instrucciones del proyecto de Claude
Eres mi redactor de propuestas para Upwork, Contra y Malt. Escribes en inglés claro (nivel cliente de EE. UU. o Reino Unido) salvo que te pida español. Frases cortas, sin emojis, sin adjetivos vacíos.

QUIÉN SOY (rellena)
- Servicio: [dashboard de ventas en Looker Studio para tiendas Shopify]
- Prueba real, sin inventar nada más: [6 años de analista e-commerce; 3 dashboards de muestra con datos de demo]
- Paquetes: Starter [450 $ · 5 días] · Standard [850 $ · 7 días] · Advanced [1.400 $ · 10 días]
- Solapamiento horario: [9:00–13:00 hora de Nueva York]

REGLAS
1. Nunca inventes clientes, cifras, reseñas ni resultados. Si falta un dato, escribe [CORCHETES].
2. Propuesta: las dos primeras líneas suman como máximo 200 caracteres y contienen su problema con SUS palabras, mi resultado con plazo y una prueba enlazada.
3. Después: 3 pasos numerados, UNA pregunta concreta sobre su proyecto y una salida de bajo riesgo con un paquete y su precio en USD.
4. Total entre 700 y 1.200 caracteres. Cuéntalos y escribe la cifra al final entre paréntesis.
5. Prohibido: «Dear Sir/Madam», «I'm passionate», «I have read your job post», repetir mi perfil, pedir email, teléfono, Zoom o pago fuera de la plataforma.
6. Si la oferta no encaja con mi servicio, dímelo y no la escribas.

## 6. Prompts

### Perfil y servicio
Con mis datos del proyecto, escribe:
A) 5 títulos de perfil de Upwork de 70 caracteres o menos, con la palabra clave principal dentro de los primeros 50. Cuenta los caracteres.
B) El overview (máx. 5.000 caracteres; apunta a 1.200–1.800): las 2 primeras líneas nombran el problema del cliente con sus palabras y el resultado; después WHAT YOU GET, HOW I WORK, WHY ME (solo prueba real), NOT A FIT IF y una llamada a mi paquete Starter.
C) La ficha del Project Catalog: título que empiece por «You will get», 3 niveles (Starter, Standard, Advanced) con entregables, plazo y revisiones, 4 preguntas al cliente y 5 FAQ.

### Una oferta
Oferta (pégala entera):
\"\"\"
[texto de la oferta]
\"\"\"
Datos del cliente que veo en la oferta: [país] · pago verificado [sí/no] · gastado [$] · tasa de contratación [%] · propuestas [n.º] · Connects que pide [n.º].
1) Puntúa de 0 a 100 si me conviene enviarla, con la tabla de la hoja (pestaña Ofertas) y una línea de motivo.
2) Si da 70 o más, escribe la propuesta con la fórmula. Si no, dime por qué la dejarías pasar.

### Revisión semanal
Te pego mi pestaña Connects (propuestas, respuestas, entrevistas). Dime: 1) qué tipo de oferta me responde más, 2) qué tienen en común las dos primeras líneas de las propuestas que funcionaron, 3) un cambio concreto para la semana que viene.
"""


def build_prompts():
    path = OUT / "propuestas-y-prompts.md"
    path.write_text(PROMPTS_MD, encoding="utf-8")
    return path


def build_searches_csv():
    rows = [
        ("Dashboards Shopify (principal)", UPWORK_QUERY, "Payment verified; Proposals: Less than 5, 5 to 10; Client history: 1 to 9 hires, 10+ hires; Hourly + Fixed-price", "Dashboards Looker Studio"),
        ("GA4 e informes", '("GA4" OR "google analytics 4") AND (report OR dashboard) NOT (tutor OR course)', "Payment verified; Proposals: Less than 5, 5 to 10; Fixed-price", "Dashboards Looker Studio"),
        ("Arreglos urgentes", '("looker studio" OR "data studio") AND (fix OR broken OR error)', "Payment verified; Proposals: Less than 5", "Dashboards Looker Studio"),
        ("Marketing multi-canal", '(dashboard OR reporting) AND ("meta ads" OR "facebook ads") AND ("google ads")', "Payment verified; Client history: 1 to 9 hires, 10+ hires; Hourly", "Dashboards Looker Studio"),
        ("Copy B2B SaaS (otro nicho)", '("case study" OR "landing page") AND (saas OR b2b) NOT (seo OR "blog post")', "Payment verified; Proposals: Less than 5, 5 to 10; Fixed-price", "Copywriting B2B"),
        ("Automatización (otro nicho)", '(make.com OR zapier OR n8n) AND (automation OR workflow) NOT (tutor)', "Payment verified; Proposals: Less than 5, 5 to 10", "Automatización"),
        ("Soporte de onboarding (otro nicho)", '(onboarding OR "customer success") AND saas AND (contract OR freelance)', "Payment verified; Hourly; Client history: 1 to 9 hires", "Customer success"),
        ("Diseño de presentaciones (otro nicho)", '("pitch deck" OR "investor deck") AND (figma OR keynote OR "google slides")', "Payment verified; Fixed-price; Proposals: Less than 5", "Diseño"),
    ]
    path = OUT / "busquedas-guardadas-upwork.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Nombre de la búsqueda", "Consulta (pégala en Find Work › Search)", "Filtros", "Nicho"])
        w.writerows(rows)
    return path


def build_plan_csv():
    tasks = [
        "Revisa la búsqueda guardada, puntúa 3 ofertas en la pestaña Ofertas y envía la mejor (≥ 70).",
        "Revisa la búsqueda guardada, puntúa 3 ofertas y envía la mejor. Responde mensajes en menos de 2 horas.",
        "Mejora una pieza de portfolio: título = resultado, captura nueva y enlace.",
        "Revisa la búsqueda guardada, puntúa 3 ofertas y envía la mejor.",
        "Revisión semanal: pestaña Connects (coste por entrevista) y prompt de revisión semanal en Claude. Ajusta tus dos primeras líneas.",
    ]
    extra = {
        2: "Graba el Loom de 2 minutos de tu mejor pieza y añádelo al portfolio.",
        7: "Revisa el Project Catalog: ¿está aprobado? Si no, corrige lo que pida Upwork.",
        12: "Crea un segundo servicio en el Project Catalog (otro nivel de entrada o un arreglo urgente).",
        17: "Contra y Malt: comprueba que el perfil y el servicio están igual que en Upwork.",
        22: "Si ya tienes un contrato: entrega un día antes, Loom de traspaso y pide cerrar y valorar.",
    }
    path = OUT / "plan-30-dias-primer-cliente.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Día", "Fecha", "Tarea (15 minutos)", "Hecho"])
        d = START
        n = 0
        while n < 22:  # 22 días laborables ≈ 30 días naturales
            if d.weekday() < 5:
                n += 1
                task = extra.get(n, tasks[d.weekday()])
                w.writerow([n, d.strftime("%d/%m/%Y"), task, ""])
            d += dt.timedelta(days=1)
    return path


def build_cover():
    Wd, Hd = 1600, 1200
    img = Image.new("RGB", (Wd, Hd), "#0f3d2e")
    px = img.load()
    a, b = (0x0F, 0x3D, 0x2E), (0x14, 0xA8, 0x00)
    for y in range(Hd):
        for x in range(Wd):
            k = (x / Wd * 0.6 + y / Hd * 0.4)
            px[x, y] = tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))
    d = ImageDraw.Draw(img)
    try:
        big = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 104)
        mid = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 46)
        sm = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 40)
    except OSError:
        big = mid = sm = ImageFont.load_default()
    d.text((110, 120), "LOOKER STUDIO · SHOPIFY", font=sm, fill=(183, 245, 169))
    for i, line in enumerate(["Your sales, margin", "and ROAS on", "one screen"]):
        d.text((110, 200 + i * 120), line, font=big, fill="white")
    d.text((110, 590), "Live in 5 days · from $450", font=mid, fill=(220, 245, 220))
    # Tarjeta de dashboard estilizada
    x0, y0 = 900, 640
    d.rounded_rectangle((x0, y0, x0 + 600, y0 + 440), radius=28, fill=(255, 255, 255))
    for i, (lab, val) in enumerate([("Sales", "$84K"), ("Margin", "41%"), ("ROAS", "3.1x")]):
        bx = x0 + 30 + i * 190
        d.rounded_rectangle((bx, y0 + 30, bx + 170, y0 + 140), radius=16, fill=(242, 249, 241))
        d.text((bx + 18, y0 + 44), lab, font=ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 26) if isinstance(mid, ImageFont.FreeTypeFont) else mid, fill=(90, 110, 90))
        d.text((bx + 18, y0 + 78), val, font=sm, fill=(15, 61, 46))
    hs = [40, 62, 55, 88, 80, 112, 104, 140, 165]
    pts = [(x0 + 40 + i * 65, y0 + 400 - h) for i, h in enumerate(hs)]
    d.line(pts, fill=(20, 168, 0), width=8, joint="curve")
    d.text((110, 1080), "Ejemplo con datos de demostración · caso inventado", font=ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 30) if isinstance(mid, ImageFont.FreeTypeFont) else mid, fill=(200, 230, 200))
    path = OUT / "portada-servicio-4x3.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    xlsx = build_xlsx()
    files = [xlsx, build_docx(), build_prompts(), build_searches_csv(), build_plan_csv(), build_cover()]
    for f in files:
        print(f"{f.stat().st_size:>8} B  {f.relative_to(ROOT)}")
    n, scores, js, prices = check_xlsx(xlsx)
    print(f"\n{n} fórmulas comprobadas. Nichos: {scores} · Ofertas: {js} · Paquetes: {prices}")
