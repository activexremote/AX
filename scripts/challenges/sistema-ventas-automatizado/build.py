#!/usr/bin/env python3
"""Descargables del challenge «Crea tu primer sistema de ventas automatizado».

Genera en private/challenges/sistema-ventas-automatizado/:
  - nexo-sistema-ventas.xlsx          modelo del embudo, scoring, créditos de Make y escenarios
  - hubspot-import-nexo.csv           contactos + negocios de ejemplo para importar en HubSpot
  - nexo-sop-sistema-ventas.docx      SOP: configuración módulo a módulo, DNS, RGPD y mantenimiento
  - nexo-emails-y-formulas-make.md    los 5 emails, las fórmulas de Make y el JSON de Cal.com
  - nexo-landing-diagnostico.zip      landing + página de gracias (HubSpot form + Cal.com embed)

Caso de ejemplo ficticio: «Nexo Operaciones» (operaciones en remoto para agencias
pequeñas). Ni la empresa ni los contactos existen; los emails usan example.com.

Uso:  python3 scripts/challenges/sistema-ventas-automatizado/build.py
"""

from __future__ import annotations

import csv
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "sistema-ventas-automatizado"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "2 de diciembre de 2026"

# ── Estilos de la hoja ────────────────────────────────────
INK = "161326"
VIOLET = "5B4BF5"
INPUT_FILL = PatternFill("solid", fgColor="FFF4DC")  # celdas que cambia el alumno
HEAD_FILL = PatternFill("solid", fgColor="2A2350")
TOTAL_FILL = PatternFill("solid", fgColor="E7F6F3")
THIN = Side(style="thin", color="D9D6E8")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0 "€";-#,##0 "€"'
EUR2 = '#,##0.00 "€"'
PCT = "0%"
INT = "#,##0"


def head(ws, row: int, values: list[str], col: int = 1) -> None:
    for i, v in enumerate(values):
        c = ws.cell(row=row, column=col + i, value=v)
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = HEAD_FILL
        c.alignment = Alignment(vertical="center", wrap_text=True)
        c.border = BOX


def title(ws, text: str, sub: str) -> None:
    ws["A1"] = text
    ws["A1"].font = Font(bold=True, size=16, color=INK)
    ws["A2"] = sub
    ws["A2"].font = Font(italic=True, size=10, color="6C6880")


def inp(cell, value, fmt: str | None = None) -> None:
    cell.value = value
    cell.fill = INPUT_FILL
    cell.border = BOX
    cell.font = Font(bold=True, color="8A5A00")
    if fmt:
        cell.number_format = fmt


def calc(cell, formula: str, fmt: str | None = None, bold: bool = False) -> None:
    cell.value = formula
    cell.border = BOX
    if bold:
        cell.font = Font(bold=True)
    if fmt:
        cell.number_format = fmt


def widths(ws, w: dict[str, int]) -> None:
    for k, v in w.items():
        ws.column_dimensions[k].width = v


def build_xlsx() -> Path:
    wb = Workbook()

    # ── 1 · Instrucciones ──────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    title(ws, "Nexo · Modelo del sistema de ventas automatizado", "ActiveXRemote · 45 MIN CHALLENGE · Caso de ejemplo ficticio: cámbialo por tus datos")
    rows = [
        ("Qué es", "El modelo que acompaña al vídeo: cuánto vale cada lead, qué puntuación lleva cada uno, cuántos créditos de Make gastas y qué pasa en tres escenarios."),
        ("Celdas amarillas", "Son las entradas. Cambia sólo esas: todo lo demás se calcula."),
        ("1 · Supuestos", "Tus tasas de conversión, el ticket y el coste de las herramientas. Si no tienes datos, empieza con los del ejemplo y corrígelos al mes."),
        ("2 · Embudo", "De leads a clientes e ingresos, etapa a etapa. Es la base del pipeline que montas en HubSpot."),
        ("3 · Scoring", "Los puntos de cada respuesta del formulario. Los mismos números van en la fórmula del módulo «Set multiple variables» de Make."),
        ("4 · Créditos Make", "Cuántos créditos consume tu sistema al mes y si te cabe en el plan Free (1.000) o necesitas Core (10.000)."),
        ("5 · Escenarios", "Pesimista, base y optimista: para decidir cuánto invertir en captar leads."),
        ("6 · Dashboard", "Los números clave y el gráfico del embudo, para revisar cada lunes."),
        ("Comprobado", f"Precios y límites de las herramientas comprobados el {VERIFIED}. Cambian: revísalos en la página de precios de cada una."),
        ("Aviso", "Cifras ilustrativas de un caso inventado. No son datos reales de ActiveXRemote ni de ningún cliente."),
    ]
    for i, (k, v) in enumerate(rows, start=4):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True, color=VIOLET)
        c = ws.cell(row=i, column=2, value=v)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[i].height = 32
    widths(ws, {"A": 20, "B": 110})

    # ── 2 · Supuestos ──────────────────────────────────────
    s = wb.create_sheet("Supuestos")
    title(s, "Supuestos del embudo", "Amarillo = entrada. Las tasas son por etapa (de la anterior a la siguiente).")
    head(s, 3, ["Supuesto", "Valor", "Nota"])
    sup = [
        ("Formularios recibidos al mes", 60, INT, "Todo lo que entra por el formulario de HubSpot."),
        ("% cualificados (score ≥ templado)", 0.65, PCT, "Sale de la hoja Scoring: los fríos reciben un recurso, no la llamada."),
        ("% que reserva tras el email", 0.45, PCT, "Con respuesta en < 30 min. Si tardas un día, espera la mitad."),
        ("% que se presenta (show rate)", 0.8, PCT, "Sube con el recordatorio de Cal.com 24 h y 1 h antes."),
        ("% que recibe propuesta", 0.6, PCT, "Tras la llamada de diagnóstico."),
        ("% que cierra", 0.35, PCT, "Propuestas ganadas."),
        ("Ticket del primer proyecto (Sprint Ops 30 días)", 1900, EUR, "Precio de ejemplo."),
        ("Retainer mensual", 1200, EUR, "Si el cliente sigue después del sprint."),
        ("% que pasa a retainer", 0.5, PCT, ""),
        ("Meses medios de retainer", 6, INT, ""),
        ("Horas por oportunidad (llamada + propuesta)", 2.5, "0.0", "Para calcular tu coste de venta en tiempo."),
        ("Valor de tu hora", 60, EUR, "Lo que te pagarían por esa hora."),
    ]
    for i, (k, v, f, n) in enumerate(sup, start=4):
        s.cell(row=i, column=1, value=k).border = BOX
        inp(s.cell(row=i, column=2), v, f)
        s.cell(row=i, column=3, value=n).font = Font(size=9, color="6C6880")
    pct_dv = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", showErrorMessage=True, errorTitle="Porcentaje", error="Escribe un valor entre 0 % y 100 %.")
    s.add_data_validation(pct_dv)
    for r in (5, 6, 7, 8, 9, 12):
        pct_dv.add(f"B{r}")
    pos_dv = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", showErrorMessage=True, error="Tiene que ser un número positivo.")
    s.add_data_validation(pos_dv)
    for r in (4, 10, 11, 13, 14, 15):
        pos_dv.add(f"B{r}")

    s["A18"] = "Coste de las herramientas (al mes)"
    s["A18"].font = Font(bold=True, size=12)
    head(s, 19, ["Herramienta", "Plan", "€/mes", "Nota"])
    tools = [
        ("HubSpot Smart CRM", "Free (hasta 2 usuarios)", 0, "Starter: 7 $/usuario/mes en pago anual (oferta para nuevos clientes)."),
        ("Cal.com", "Free (individual)", 0, "Webhooks incluidos en el plan gratuito."),
        ("Make", "Core (10.000 créditos)", 9, "≈ 9 $/mes en pago anual; Free = 1.000 créditos y 2 escenarios activos."),
        ("Google Workspace", "Business Starter", 6.8, "6,80 €/usuario/mes sin IVA; 14 días de prueba."),
        ("Dominio", ".es / .com", 1.5, "≈ 18 €/año, prorrateado."),
    ]
    for i, (a, b, c, d) in enumerate(tools, start=20):
        s.cell(row=i, column=1, value=a).border = BOX
        s.cell(row=i, column=2, value=b).border = BOX
        inp(s.cell(row=i, column=3), c, EUR2)
        s.cell(row=i, column=4, value=d).font = Font(size=9, color="6C6880")
    s.cell(row=25, column=1, value="Total herramientas").font = Font(bold=True)
    calc(s.cell(row=25, column=3), "=SUM(C20:C24)", EUR2, bold=True)
    s.cell(row=25, column=3).fill = TOTAL_FILL
    widths(s, {"A": 46, "B": 26, "C": 14, "D": 70})

    # ── 3 · Embudo ─────────────────────────────────────────
    e = wb.create_sheet("Embudo")
    title(e, "Embudo del mes", "Cada etapa coincide con una etapa del pipeline de HubSpot.")
    head(e, 3, ["Etapa", "Etapa en HubSpot (ID interno)", "Nº", "% sobre formularios", "Probabilidad en HubSpot"])
    etapas = [
        ("Formularios recibidos", "—", "=Supuestos!B4", None),
        ("Leads cualificados", "Nuevo lead (appointmentscheduled)", "=C4*Supuestos!B5", 0.1),
        ("Reservas", "Reunión agendada (presentationscheduled)", "=C5*Supuestos!B6", 0.4),
        ("Reuniones realizadas", "Reunión agendada → hecha", "=C6*Supuestos!B7", 0.4),
        ("Propuestas", "Propuesta enviada (decisionmakerboughtin)", "=C7*Supuestos!B8", 0.6),
        ("Clientes", "Ganado (closedwon)", "=C8*Supuestos!B9", 1),
    ]
    for i, (a, b, f, p) in enumerate(etapas, start=4):
        e.cell(row=i, column=1, value=a).border = BOX
        e.cell(row=i, column=2, value=b).border = BOX
        calc(e.cell(row=i, column=3), f, "0.0")
        calc(e.cell(row=i, column=4), f"=IF($C$4=0,0,C{i}/$C$4)", PCT)
        if p is None:
            e.cell(row=i, column=5, value="—").border = BOX
        else:
            inp(e.cell(row=i, column=5), p, PCT)

    e["A12"] = "Dinero"
    e["A12"].font = Font(bold=True, size=12)
    head(e, 13, ["Concepto", "Fórmula", "Valor"])
    money = [
        ("Ingresos primer proyecto", "Clientes × ticket", "=C9*Supuestos!B10", EUR),
        ("Ingresos de retainer (vida del cliente)", "Clientes × % retainer × cuota × meses", "=C9*Supuestos!B12*Supuestos!B11*Supuestos!B13", EUR),
        ("Ingresos totales de la cohorte del mes", "Suma", "=C14+C15", EUR),
        ("Valor de cada formulario", "Ingresos / formularios", "=IF(C4=0,0,C16/C4)", EUR2),
        ("Valor de cada reserva", "Ingresos / reservas", "=IF(C6=0,0,C16/C6)", EUR2),
        ("Pipeline ponderado (HubSpot)", "Σ nº × probabilidad × ticket", "=SUMPRODUCT(C5:C9,E5:E9)*Supuestos!B10", EUR),
        ("Coste herramientas", "Hoja Supuestos", "=Supuestos!C25", EUR2),
        ("Coste de tu tiempo de venta", "Reuniones × horas × €/h", "=C7*Supuestos!B14*Supuestos!B15", EUR),
        ("Margen comercial de la cohorte", "Ingresos − herramientas − tiempo", "=C16-C20-C21", EUR),
        ("ROI de las herramientas", "(Ingresos − herramientas) / herramientas", "=IF(C20=0,0,(C16-C20)/C20)", "0.0x"),
    ]
    for i, (a, b, f, fmt) in enumerate(money, start=14):
        e.cell(row=i, column=1, value=a).border = BOX
        e.cell(row=i, column=2, value=b).font = Font(size=9, color="6C6880")
        calc(e.cell(row=i, column=3), f, fmt, bold=i in (16, 22))
    for r in (16, 22):
        e.cell(row=r, column=3).fill = TOTAL_FILL
    widths(e, {"A": 42, "B": 44, "C": 16, "D": 20, "E": 22})

    ch = BarChart()
    ch.type = "bar"
    ch.style = 10
    ch.title = "Embudo del mes (ejemplo)"
    ch.y_axis.title = "Nº"
    ch.add_data(Reference(e, min_col=3, min_row=3, max_row=9), titles_from_data=True)
    ch.set_categories(Reference(e, min_col=1, min_row=4, max_row=9))
    ch.legend = None
    ch.x_axis.scaling.orientation = "maxMin"
    ch.height = 8
    ch.width = 16
    e.add_chart(ch, "G3")

    # ── 4 · Scoring ────────────────────────────────────────
    sc = wb.create_sheet("Scoring")
    title(sc, "Lead scoring del formulario (0–100)", "Mismos puntos que la fórmula switch() del escenario 01 de Make. Amarillo = puedes cambiarlo.")
    head(sc, 4, ["Tamaño del equipo", "Puntos"], col=1)
    head(sc, 4, ["Presupuesto mensual", "Puntos"], col=4)
    head(sc, 4, ["Urgencia", "Puntos"], col=7)
    size = [("1-2", 5), ("3-5", 25), ("6-15", 40), ("16-50", 30), ("50+", 10)]
    budget = [("<500", 0), ("500-1500", 20), ("1500-3000", 35), (">3000", 40)]
    urg = [("Este mes", 20), ("Este trimestre", 10), ("Solo explorando", 0)]
    for i, (k, v) in enumerate(size, start=5):
        sc.cell(row=i, column=1, value=k).border = BOX
        inp(sc.cell(row=i, column=2), v, INT)
    for i, (k, v) in enumerate(budget, start=5):
        sc.cell(row=i, column=4, value=k).border = BOX
        inp(sc.cell(row=i, column=5), v, INT)
    for i, (k, v) in enumerate(urg, start=5):
        sc.cell(row=i, column=7, value=k).border = BOX
        inp(sc.cell(row=i, column=8), v, INT)

    sc["J4"] = "Umbral"
    sc["J4"].font = Font(bold=True)
    sc["J5"] = "Caliente ≥"
    inp(sc["K5"], 60, INT)
    sc["J6"] = "Templado ≥"
    inp(sc["K6"], 35, INT)
    sc["J7"] = "Frío <"
    calc(sc["K7"], "=K6", INT)

    sc["A12"] = "Prueba con leads de ejemplo (elige en los desplegables)"
    sc["A12"].font = Font(bold=True, size=12)
    head(sc, 13, ["Contacto", "Empresa", "Tamaño", "Presupuesto", "Urgencia", "Pts tamaño", "Pts presupuesto", "Pts urgencia", "Score", "Temperatura", "Ruta en Make"])
    leads = [
        ("Carla Núñez", "Estudio Verde", "6-15", "1500-3000", "Este mes"),
        ("Óscar Pujol", "Marea Films", "3-5", "500-1500", "Este trimestre"),
        ("Eva Lorente", "Kiwi Social", "6-15", ">3000", "Este trimestre"),
        ("Nil Serra", "Ámbar Studio", "1-2", "<500", "Solo explorando"),
        ("Irene Gómez", "Tinta Digital", "3-5", "1500-3000", "Este mes"),
        ("Jon Arrieta", "Raíz Branding", "16-50", ">3000", "Este mes"),
        ("Leire Blanco", "Pólvora Lab", "6-15", "500-1500", "Solo explorando"),
        ("Teo Marín", "Brote Agency", "3-5", "<500", "Este trimestre"),
        ("Aitana Ruiz", "Faro Creativo", "16-50", "1500-3000", "Este trimestre"),
        ("Marc Vidal", "Onda Media", "50+", ">3000", "Solo explorando"),
    ]
    dv_size = DataValidation(type="list", formula1="=$A$5:$A$9", allow_blank=False)
    dv_budget = DataValidation(type="list", formula1="=$D$5:$D$8", allow_blank=False)
    dv_urg = DataValidation(type="list", formula1="=$G$5:$G$7", allow_blank=False)
    for dv in (dv_size, dv_budget, dv_urg):
        sc.add_data_validation(dv)
    first, last = 14, 14 + len(leads) - 1
    for i, (n, co, a, b, c) in enumerate(leads, start=first):
        sc.cell(row=i, column=1, value=n).border = BOX
        sc.cell(row=i, column=2, value=co).border = BOX
        inp(sc.cell(row=i, column=3), a)
        inp(sc.cell(row=i, column=4), b)
        inp(sc.cell(row=i, column=5), c)
        dv_size.add(f"C{i}")
        dv_budget.add(f"D{i}")
        dv_urg.add(f"E{i}")
        calc(sc.cell(row=i, column=6), f"=IFERROR(VLOOKUP(C{i},$A$5:$B$9,2,FALSE),0)", INT)
        calc(sc.cell(row=i, column=7), f"=IFERROR(VLOOKUP(D{i},$D$5:$E$8,2,FALSE),0)", INT)
        calc(sc.cell(row=i, column=8), f"=IFERROR(VLOOKUP(E{i},$G$5:$H$7,2,FALSE),0)", INT)
        calc(sc.cell(row=i, column=9), f"=F{i}+G{i}+H{i}", INT, bold=True)
        calc(sc.cell(row=i, column=10), f'=IF(I{i}>=$K$5,"Caliente",IF(I{i}>=$K$6,"Templado","Frío"))')
        calc(sc.cell(row=i, column=11), f'=IF(J{i}="Caliente","A · bienvenida + aviso a Lucía",IF(J{i}="Templado","B · bienvenida","C · recurso, sin llamada"))')
    tot = last + 1
    sc.cell(row=tot, column=1, value="Totales").font = Font(bold=True)
    sc.cell(row=tot, column=8, value="Media →").alignment = Alignment(horizontal="right")
    calc(sc.cell(row=tot, column=9), f"=AVERAGE(I{first}:I{last})", "0.0", bold=True)
    calc(sc.cell(row=tot, column=10), f'=COUNTIF(J{first}:J{last},"Caliente")&" calientes · "&COUNTIF(J{first}:J{last},"Templado")&" templados"', bold=True)
    calc(sc.cell(row=tot, column=11), f'=TEXT(COUNTIF(J{first}:J{last},"<>Frío")/COUNTA(J{first}:J{last}),"0%")&" cualificados"', bold=True)
    for col in range(1, 12):
        sc.cell(row=tot, column=col).fill = TOTAL_FILL
    sc.conditional_formatting.add(f"J{first}:J{last}", CellIsRule(operator="equal", formula=['"Caliente"'], fill=PatternFill("solid", fgColor="FDE2DA"), font=Font(bold=True, color="B3261E")))
    sc.conditional_formatting.add(f"J{first}:J{last}", CellIsRule(operator="equal", formula=['"Templado"'], fill=PatternFill("solid", fgColor="FFF4DC"), font=Font(bold=True, color="8A5A00")))
    sc.conditional_formatting.add(f"J{first}:J{last}", CellIsRule(operator="equal", formula=['"Frío"'], fill=PatternFill("solid", fgColor="E8F1FF"), font=Font(color="1E4E9A")))
    sc.cell(row=tot + 2, column=1, value="Fórmula equivalente en Make (módulo Tools › Set multiple variables, variable «score»):").font = Font(bold=True)
    sc.cell(row=tot + 3, column=1, value='{{switch(tamano; "1-2"; 5; "3-5"; 25; "6-15"; 40; "16-50"; 30; 10) + switch(presupuesto; "500-1500"; 20; "1500-3000"; 35; ">3000"; 40; 0) + switch(urgencia; "Este mes"; 20; "Este trimestre"; 10; 0)}}').font = Font(name="Courier New", size=9)
    widths(sc, {"A": 16, "B": 16, "C": 10, "D": 20, "E": 17, "F": 11, "G": 15, "H": 13, "I": 9, "J": 14, "K": 32})

    # ── 5 · Créditos Make ──────────────────────────────────
    m = wb.create_sheet("Créditos Make")
    title(m, "Consumo de créditos de Make al mes", "Cada comprobación del disparador programado gasta 1 crédito aunque no haya datos. Los webhooks sólo gastan cuando llega algo.")
    head(m, 3, ["Concepto", "Valor", "Nota"])
    mk = [
        ("Escenario 01 · intervalo de comprobación (min)", 30, INT, "Free: mínimo 15 min. Core: desde 1 min."),  # B4
        ("Horas al día que está activo", 12, INT, "Programa L–V de 8:00 a 20:00 en «Advanced scheduling»."),  # B5
        ("Días al mes que está activo", 22, INT, "Días laborables."),  # B6
        ("Comprobaciones al mes (escenario 01)", "=IF(B4=0,0,60/B4*B5*B6)", INT, "Calculado."),  # B7
        ("Formularios al mes", "=Supuestos!B4", INT, "De la hoja Supuestos."),  # B8
        ("Módulos por formulario (escenario 01)", 8, INT, "Trigger + variables + contacto + negocio + router + email + actualizar + nota/aviso."),  # B9
        ("Créditos escenario 01", "=B7+B8*B9", INT, "Calculado."),  # B10
        ("Reservas al mes", "=Embudo!C6", "0", "Del embudo."),  # B11
        ("Módulos por reserva (escenario 02)", 3, INT, "Webhook + actualizar negocio + nota."),  # B12
        ("Créditos escenario 02", "=ROUND(B11*B12,0)", INT, "Calculado (webhook: sin coste en vacío)."),  # B13
        ("Ejecuciones del seguimiento (escenario 03)", 22, INT, "Una cada mañana laborable a las 9:00."),  # B14
        ("Negocios a recordar al mes", "=ROUND(Embudo!C5-Embudo!C6,0)", INT, "Cualificados que no reservan."),  # B15
        ("Módulos por recordatorio", 4, INT, "Iterador + buscar contacto + email + actualizar."),  # B16
        ("Créditos escenario 03", "=B14+B15*B16", INT, "Calculado."),  # B17
        ("TOTAL créditos al mes", "=B10+B13+B17", INT, "Suma."),  # B18
        ("Límite plan Free", 1000, INT, "Y sólo 2 escenarios activos."),  # B19
        ("Límite plan Core", 10000, INT, "Escenarios activos ilimitados."),  # B20
        ("¿Te cabe en Free?", '=IF(B18<=B19,"Créditos sí, pero no: Free permite 2 escenarios activos y aquí hay 3","No: más de 1.000 créditos y 3 escenarios activos")', None, "El seguimiento es el 3.er escenario: en Free tendrías que apagarlo."),  # B21
        ("Uso del plan Core", "=B18/B20", PCT, "Por debajo del 70 %, vas holgado."),  # B22
        ("Créditos sólo de 01 + 02 (versión Free)", "=B10+B13", INT, "Si dejas el seguimiento como tarea manual."),  # B23
        ("¿01 + 02 caben en Free?", '=IF(B23<=B19,"Sí, "&TEXT(B19-B23,"0")&" créditos de margen","No: alarga el intervalo o sube a Core")', None, ""),  # B24
    ]
    for i, (k, v, f, n) in enumerate(mk, start=4):
        m.cell(row=i, column=1, value=k).border = BOX
        c = m.cell(row=i, column=2)
        if isinstance(v, str) and v.startswith("="):
            calc(c, v, f, bold=k.startswith("TOTAL") or k.startswith("¿"))
        else:
            inp(c, v, f)
        m.cell(row=i, column=3, value=n).font = Font(size=9, color="6C6880")
    m["B18"].fill = TOTAL_FILL
    widths(m, {"A": 46, "B": 30, "C": 70})

    # ── 6 · Escenarios ─────────────────────────────────────
    es = wb.create_sheet("Escenarios")
    title(es, "Pesimista · Base · Optimista", "Multiplicadores sobre la hoja Supuestos. Amarillo = entrada.")
    head(es, 3, ["Variable", "Pesimista", "Base", "Optimista"])
    var = [
        ("Multiplicador de formularios", 0.6, 1, 1.5, "0.00"),
        ("Multiplicador de tasas de conversión", 0.75, 1, 1.15, "0.00"),
    ]
    for i, (k, a, b, c, f) in enumerate(var, start=4):
        es.cell(row=i, column=1, value=k).border = BOX
        for j, v in enumerate((a, b, c), start=2):
            inp(es.cell(row=i, column=j), v, f)
    head(es, 7, ["Resultado", "Pesimista", "Base", "Optimista"])
    res = [
        ("Formularios", "=Supuestos!$B$4*{c}4", INT),
        ("Reservas", "={c}8*MIN(1,Supuestos!$B$5*{c}5)*MIN(1,Supuestos!$B$6*{c}5)", "0.0"),
        ("Reuniones", "={c}9*MIN(1,Supuestos!$B$7*{c}5)", "0.0"),
        ("Propuestas", "={c}10*MIN(1,Supuestos!$B$8*{c}5)", "0.0"),
        ("Clientes", "={c}11*MIN(1,Supuestos!$B$9*{c}5)", "0.0"),
        ("Ingresos cohorte (proyecto + retainer)", "={c}12*(Supuestos!$B$10+Supuestos!$B$12*Supuestos!$B$11*Supuestos!$B$13)", EUR),
        ("Coste herramientas", "=Supuestos!$C$25", EUR2),
        ("Margen", "={c}13-{c}14", EUR),
    ]
    for i, (k, f, fmt) in enumerate(res, start=8):
        es.cell(row=i, column=1, value=k).border = BOX
        for col in ("B", "C", "D"):
            calc(es[f"{col}{i}"], f.format(c=col), fmt, bold=k == "Margen")
    for col in ("A", "B", "C", "D"):
        es[f"{col}15"].fill = TOTAL_FILL
    widths(es, {"A": 40, "B": 16, "C": 16, "D": 16})
    ch2 = BarChart()
    ch2.title = "Ingresos por escenario"
    ch2.add_data(Reference(es, min_col=2, max_col=4, min_row=13, max_row=13), from_rows=True, titles_from_data=False)
    ch2.set_categories(Reference(es, min_col=2, max_col=4, min_row=7, max_row=7))
    ch2.legend = None
    ch2.height = 7
    ch2.width = 14
    es.add_chart(ch2, "F3")

    # ── 7 · Dashboard ──────────────────────────────────────
    d = wb.create_sheet("Dashboard")
    title(d, "Dashboard del lunes", "Revisa estos números cada semana con el pipeline de HubSpot abierto.")
    head(d, 4, ["KPI", "Valor", "Objetivo", "Estado"])
    kpis = [
        ("Formularios / mes", "=Embudo!C4", 60, INT),
        ("% reservas sobre cualificados", "=IF(Embudo!C5=0,0,Embudo!C6/Embudo!C5)", 0.4, PCT),
        ("Show rate", "=Supuestos!B7", 0.8, PCT),
        ("Clientes / mes", "=Embudo!C9", 2, "0.0"),
        ("Valor de cada formulario", "=Embudo!C17", 150, EUR2),
        ("Pipeline ponderado", "=Embudo!C19", 8000, EUR),
        ("Créditos Make (uso Core)", "='Créditos Make'!B22", 0.7, PCT),
    ]
    for i, (k, f, goal, fmt) in enumerate(kpis, start=5):
        d.cell(row=i, column=1, value=k).border = BOX
        calc(d.cell(row=i, column=2), f, fmt, bold=True)
        inp(d.cell(row=i, column=3), goal, fmt)
        if k.startswith("Créditos"):
            calc(d.cell(row=i, column=4), f'=IF(B{i}<=C{i},"✓ holgado","⚠ revisa")')
        else:
            calc(d.cell(row=i, column=4), f'=IF(B{i}>=C{i},"✓ en objetivo","⚠ por debajo")')
    d.conditional_formatting.add("D5:D11", CellIsRule(operator="equal", formula=['"⚠ por debajo"'], font=Font(bold=True, color="B3261E")))
    widths(d, {"A": 34, "B": 18, "C": 16, "D": 18})
    ch3 = BarChart()
    ch3.type = "bar"
    ch3.title = "Embudo"
    ch3.add_data(Reference(e, min_col=3, min_row=3, max_row=9), titles_from_data=True)
    ch3.set_categories(Reference(e, min_col=1, min_row=4, max_row=9))
    ch3.legend = None
    ch3.x_axis.scaling.orientation = "maxMin"
    ch3.height = 8
    ch3.width = 15
    d.add_chart(ch3, "F4")

    for wsx in wb.worksheets:
        wsx.sheet_view.showGridLines = False
    wb.active = 1
    p = OUT / "nexo-sistema-ventas.xlsx"
    wb.save(p)
    return p


# ── CSV de importación en HubSpot ──────────────────────────
CONTACTS = [
    ("Carla", "Núñez", "carla.nunez@example.com", "Estudio Verde", "6-15", "1500-3000", "Este mes", 95, "Reunión agendada", 5400, "2027-01-15"),
    ("Óscar", "Pujol", "oscar.pujol@example.com", "Marea Films", "3-5", "500-1500", "Este trimestre", 55, "Enlace enviado", 2400, "2027-02-10"),
    ("Eva", "Lorente", "eva.lorente@example.com", "Kiwi Social", "6-15", ">3000", "Este trimestre", 90, "Propuesta enviada", 9000, "2027-01-08"),
    ("Nil", "Serra", "nil.serra@example.com", "Ámbar Studio", "1-2", "<500", "Solo explorando", 5, "Nuevo lead", 900, "2027-03-01"),
    ("Irene", "Gómez", "irene.gomez@example.com", "Tinta Digital", "3-5", "1500-3000", "Este mes", 80, "Reunión agendada", 5400, "2027-01-20"),
    ("Jon", "Arrieta", "jon.arrieta@example.com", "Raíz Branding", "16-50", ">3000", "Este mes", 90, "Negociación", 9000, "2026-12-22"),
    ("Leire", "Blanco", "leire.blanco@example.com", "Pólvora Lab", "6-15", "500-1500", "Solo explorando", 60, "Enlace enviado", 2400, "2027-02-15"),
    ("Teo", "Marín", "teo.marin@example.com", "Brote Agency", "3-5", "<500", "Este trimestre", 35, "Perdido", 900, "2026-11-28"),
    ("Aitana", "Ruiz", "aitana.ruiz@example.com", "Faro Creativo", "16-50", "1500-3000", "Este trimestre", 75, "Ganado", 5400, "2026-11-20"),
    ("Marc", "Vidal", "marc.vidal@example.com", "Onda Media", "50+", ">3000", "Solo explorando", 50, "Enlace enviado", 9000, "2027-02-28"),
    ("Sara", "Iglesias", "sara.iglesias@example.com", "Nube Lab", "6-15", "1500-3000", "Este trimestre", 85, "Propuesta enviada", 5400, "2027-01-12"),
    ("Pau", "Ferrer", "pau.ferrer@example.com", "Cometa Studio", "3-5", "500-1500", "Este mes", 65, "Nuevo lead", 2400, "2027-02-05"),
]


def build_csv() -> Path:
    p = OUT / "hubspot-import-nexo.csv"
    with p.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow([
            "First Name", "Last Name", "Email", "Company Name",
            "Tamaño del equipo", "Presupuesto mensual", "Urgencia", "Lead score Nexo",
            "Deal Name", "Pipeline", "Deal Stage", "Amount", "Close Date",
        ])
        for fn, ln, em, co, size, bud, urg, score, stage, amount, close in CONTACTS:
            w.writerow([fn, ln, em, co, size, bud, urg, score, f"{co} · Diagnóstico", "Ventas Nexo", stage, amount, close])
    return p


# ── Emails, fórmulas y JSON (Markdown) ─────────────────────
EMAILS_MD = f"""# Nexo · Emails y fórmulas de Make

ActiveXRemote · 45 MIN CHALLENGE · Crea tu primer sistema de ventas automatizado
Caso de ejemplo ficticio («Nexo Operaciones»). Cambia los textos entre corchetes y los nombres por los tuyos.
Comprobado el {VERIFIED}.

---

## 0. Variables que usan los emails

| En el email | De dónde sale en Make |
|---|---|
| `{{{{nombre}}}}` | `{{{{get(map(1.values; "value"; "name"; "firstname"); 1)}}}}` del módulo 1 (Watch Submissions for a Form) |
| `{{{{dolor}}}}` | `{{{{get(map(1.values; "value"; "name"; "dolor_principal"); 1)}}}}` |
| `{{{{enlace_reserva}}}}` | el enlace de la sección 2, montado después del módulo 5 |
| `{{{{score}}}}` · `{{{{temperatura}}}}` | variables del módulo 3 |

> Truco: el módulo «Watch Submissions for a Form» devuelve los campos como una lista `values[]` de pares nombre/valor. `map()` filtra por el nombre interno del campo y `get(…; 1)` coge el primero. Así no dependes del orden de los campos del formulario.

---

## 1. Emails

### 1A · Bienvenida · lead CALIENTE (score ≥ 60) — se envía en el siguiente ciclo de Make

Asunto: {{{{nombre}}}}, tu diagnóstico de operaciones (30 min)

Hola, {{{{nombre}}}}:

Gracias por escribirnos. Me contabas que lo que más tiempo os quita ahora mismo es: «{{{{dolor}}}}».

Es justo el tipo de cosa que vemos en un diagnóstico: en 30 minutos revisamos cómo trabajáis y te digo las dos o tres cosas que yo cambiaría primero. Sin compromiso.

Elige el hueco que mejor te vaya (tus datos ya están rellenados): {{{{enlace_reserva}}}}

Un saludo,
Lucía Ferrer · Nexo Operaciones
[web] · [teléfono]

—
Te escribo porque has pedido el diagnóstico en nuestro formulario. Si no quieres que te volvamos a escribir sobre esto, responde «baja» y no lo haremos.

### 1B · Bienvenida · lead TEMPLADO (35–59)

Asunto: Tu diagnóstico de operaciones, aquí

Hola, {{{{nombre}}}}:

Gracias por contarnos lo de «{{{{dolor}}}}». Antes de vernos, te dejo una guía corta con los cinco cuellos de botella que más vemos en agencias de vuestro tamaño: [enlace a la guía].

Si después de leerla te apetece verlo con tu caso, aquí tienes 30 minutos conmigo: {{{{enlace_reserva}}}}

Un saludo,
Lucía · Nexo Operaciones

—
Te escribo porque has pedido el diagnóstico en nuestro formulario. Responde «baja» y no te volveremos a escribir sobre esto.

### 1C · Lead FRÍO (< 35): recurso, sin llamada

Asunto: La guía que pediste

Hola, {{{{nombre}}}}:

Gracias por escribirnos. Por lo que nos cuentas, ahora mismo te será más útil esto que una llamada: [enlace a la guía / plantilla gratuita].

Si dentro de unos meses el equipo crece y quieres que lo miremos juntos, responde a este correo y te paso un hueco.

Lucía · Nexo Operaciones

### 1D · Recordatorio día 3 (escenario 03, una sola vez)

Asunto: ¿Lo dejamos para otra semana?

Hola, {{{{nombre}}}}:

Te escribí hace unos días con el enlace para el diagnóstico. Por si se perdió entre correos, aquí lo tienes otra vez: {{{{enlace_reserva}}}}

Si ahora no es buen momento, no pasa nada: respóndeme «más adelante» y te escribo dentro de un mes. Y si ya no te interesa, responde «no», y lo cierro.

Lucía

### 1E · Aviso interno a Lucía (sólo leads calientes)

Asunto: [CALIENTE] {{{{empresa}}}} · {{{{score}}}} pts

{{{{nombre}}}} · {{{{email}}}} · {{{{empresa}}}}
Tamaño: {{{{tamano}}}} · Presupuesto: {{{{presupuesto}}}} · Urgencia: {{{{urgencia}}}}
Dolor: «{{{{dolor}}}}»
Negocio en HubSpot: https://app.hubspot.com/contacts/[ID-de-tu-cuenta]/record/0-3/{{{{5.id}}}}

> Pon un filtro en Gmail para la etiqueta «[CALIENTE]» con notificación en el móvil: te enteras en minutos.

---

## 2. Escenario 01 · Entrada de leads — módulos «Tools › Set multiple variables»

| Variable | Valor (pégalo tal cual en Make) |
|---|---|
| `tamano` | `{{{{get(map(1.values; "value"; "name"; "tamano_equipo"); 1)}}}}` |
| `presupuesto` | `{{{{get(map(1.values; "value"; "name"; "presupuesto_mensual"); 1)}}}}` |
| `urgencia` | `{{{{get(map(1.values; "value"; "name"; "urgencia"); 1)}}}}` |
| `score` | `{{{{switch(tamano; "1-2"; 5; "3-5"; 25; "6-15"; 40; "16-50"; 30; 10) + switch(presupuesto; "500-1500"; 20; "1500-3000"; 35; ">3000"; 40; 0) + switch(urgencia; "Este mes"; 20; "Este trimestre"; 10; 0)}}}}` |
| `temperatura` | `{{{{if(score >= 60; "Caliente"; if(score >= 35; "Templado"; "Frío"))}}}}` |
| `importe` | `{{{{switch(presupuesto; "<500"; 900; "500-1500"; 2400; "1500-3000"; 5400; ">3000"; 9000; 900)}}}}` |

> En Make, las variables del mismo módulo no se ven entre sí. Pon `tamano`, `presupuesto` y `urgencia` en un primer «Set multiple variables» (módulo 2) y `score`, `temperatura` e `importe` en un segundo (módulo 3), mapeando las del primero desde el panel.

### Enlace de reserva con datos rellenados (después del módulo «Create a Deal», el nº 5)

```
https://cal.com/nexoops/diagnostico?name={{{{encodeURL(nombre)}}}}&email={{{{encodeURL(email)}}}}&deal_id={{{{5.id}}}}
```

- `name` y `email` rellenan el formulario de reserva de Cal.com.
- `deal_id` rellena una pregunta de reserva con ese identificador (Cal.com › tipo de evento › Avanzado › Preguntas de reserva › Añadir: texto corto, identificador `deal_id`, oculta). Es lo que permite al escenario 02 saber qué negocio mover.
- `encodeURL()` es obligatorio: un `@` o un espacio sin codificar rompen el enlace.

### Filtros del router

| Ruta | Condición (Make › filtro) |
|---|---|
| A · Caliente | `temperatura` · Text operators: Equal to · `Caliente` |
| B · Templado | `temperatura` · Equal to · `Templado` |
| C · Frío | fallback route (marca «Yes» en «Fallback route») |

### Etapas de HubSpot (usa el ID interno, no el nombre)

| Etiqueta que ves | ID interno (pipeline por defecto) |
|---|---|
| Nuevo lead | `appointmentscheduled` |
| Enlace enviado | `qualifiedtobuy` |
| Reunión agendada | `presentationscheduled` |
| Propuesta enviada | `decisionmakerboughtin` |
| Negociación | `contractsent` |
| Ganado | `closedwon` |
| Perdido | `closedlost` |

> Al renombrar una etapa, HubSpot conserva su ID interno. Si creas un pipeline nuevo, los IDs serán números: cópialos en Ajustes › Objetos › Negocios › Pipelines › (etapa) › «Copiar ID interno».

---

## 3. Escenario 02 · Reservas — Cal.com → Make (webhook)

Cal.com › Ajustes › Desarrollador › Webhooks › Nuevo:
- URL del suscriptor: la del módulo «Webhooks › Custom webhook» de Make.
- Eventos: `Booking Created` y `Booking Cancelled`.
- Secreto: una cadena larga aleatoria. Cal.com la usa para firmar cada envío (cabecera `x-cal-signature-256`).

Ejemplo del cuerpo que llega (reducido; caso ficticio) — úsalo con «Redetermine data structure»:

```json
{{
  "triggerEvent": "BOOKING_CREATED",
  "createdAt": "2026-12-02T09:14:05.000Z",
  "payload": {{
    "title": "Diagnóstico de 30 min entre Lucía Ferrer y Carla Núñez",
    "startTime": "2026-12-04T09:30:00Z",
    "endTime": "2026-12-04T10:00:00Z",
    "attendees": [{{ "name": "Carla Núñez", "email": "carla.nunez@example.com", "timeZone": "Europe/Madrid" }}],
    "responses": {{
      "name": {{ "label": "Tu nombre", "value": "Carla Núñez" }},
      "email": {{ "label": "Email", "value": "carla.nunez@example.com" }},
      "deal_id": {{ "label": "deal_id", "value": "18273645012" }},
      "objetivo": {{ "label": "¿Qué te gustaría resolver en esta llamada?", "value": "Ordenar el onboarding de clientes" }}
    }},
    "uid": "bk_9x2mQe"
  }}
}}
```

> Este JSON es ilustrativo. Cal.com puede añadir campos o cambiar su orden: la estructura buena es la que Make aprende con tu reserva de prueba.

Router:
- Ruta 1 · `triggerEvent` = `BOOKING_CREATED` y `payload.responses.deal_id.value` existe → HubSpot «Update a Deal» (Deal ID = ese valor; Deal stage = `presentationscheduled`) → HubSpot «Create a Note» con fecha y respuesta.
- Ruta 2 · `triggerEvent` = `BOOKING_CANCELLED` → «Update a Deal» a `qualifiedtobuy` + nota «Canceló».
- Ruta 3 · sin `deal_id` (reservó desde la web) → email de aviso a Lucía para que mueva la tarjeta.

Fecha legible en la nota: `{{{{formatDate(1.payload.startTime; "dddd D [de] MMMM, HH:mm"; "Europe/Madrid")}}}}` (configura el idioma de Make en español para los nombres de días y meses).

---

## 4. Escenario 03 · Seguimiento día 3 (programado L–V 9:00)

HubSpot «Search for Deals» con tres filtros (AND):
1. `dealstage` · Equal to · `qualifiedtobuy`
2. Fecha de entrada en «Enlace enviado» (nombre interno habitual `hs_v2_date_entered_qualifiedtobuy`; compruébalo en Ajustes › Propiedades) · Less than · `{{{{addDays(now; -3)}}}}`
3. `seguimiento_d3` · Not equal to · `true`

Después: Iterator (si el módulo no itera solo) → contacto asociado («Get a Contact») → email 1D → «Update a Deal» con `seguimiento_d3 = true` → «Create a Note» «Recordatorio enviado {{{{formatDate(now; "DD/MM/YYYY")}}}}».

> `seguimiento_d3` es una propiedad de negocio tipo «Casilla de verificación única» que creas tú. Sin ella, el recordatorio saldría cada mañana.

> Con Make Free (2 escenarios activos), deja este escenario en pausa y añade al 01 un módulo HubSpot «Create an Engagement» (tarea) con vencimiento a 3 días: el recordatorio lo envías tú.

---

## 5. RGPD y LSSI en una tabla (orientativo; confírmalo con un profesional)

| Email | Base que se suele usar | Qué tiene que llevar |
|---|---|---|
| Bienvenida y recordatorio | Respuesta a una solicitud de la persona (medidas precontractuales) | Quién escribe, por qué y cómo pedir que paremos |
| Newsletter / promociones | Consentimiento expreso: casilla SIN marcar | Baja en un clic en cada envío |
| Aviso interno | Interés legítimo / gestión interna | — |

Formulario: enlace a la política de privacidad, casilla de comunicaciones comerciales sin marcar y sólo los campos que usas. Fuente: guías de la Agencia Española de Protección de Datos (https://www.aepd.es).
"""


def build_md() -> Path:
    p = OUT / "nexo-emails-y-formulas-make.md"
    p.write_text(EMAILS_MD, encoding="utf-8")
    return p


# ── SOP en Word ────────────────────────────────────────────
def shade(cell, hex_fill: str) -> None:
    tc = cell._tc.get_or_add_tcPr()
    sh = OxmlElement("w:shd")
    sh.set(qn("w:val"), "clear")
    sh.set(qn("w:color"), "auto")
    sh.set(qn("w:fill"), hex_fill)
    tc.append(sh)


def table(doc, header: list[str], rows: list[list[str]]) -> None:
    t = doc.add_table(rows=1, cols=len(header))
    t.style = "Table Grid"
    for i, h in enumerate(header):
        c = t.rows[0].cells[i]
        c.text = ""
        r = c.paragraphs[0].add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        r.font.size = Pt(9.5)
        shade(c, "2A2350")
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(v)
            run.font.size = Pt(9.5)
            if v.startswith("{{") or v.startswith("https://") or ("_" in v and " " not in v):
                run.font.name = "Courier New"
    doc.add_paragraph()


def build_docx() -> Path:
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)

    h = doc.add_heading("Nexo · SOP del sistema de ventas automatizado", 0)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p = doc.add_paragraph()
    p.add_run("ActiveXRemote · 45 MIN CHALLENGE · ").bold = True
    p.add_run(f"Caso de ejemplo ficticio. Herramientas y precios comprobados el {VERIFIED}.")
    doc.add_paragraph(
        "Procedimiento para montar, probar y mantener el sistema: formulario de HubSpot → contacto y negocio con puntuación → "
        "email con enlace de reserva rellenado → reserva en Cal.com que mueve el negocio sola → recordatorio único al día 3."
    )

    doc.add_heading("1. Arquitectura", 1)
    table(doc, ["Pieza", "Herramienta y plan", "Qué hace"], [
        ["Formulario + CRM", "HubSpot Smart CRM · Free", "Recoge el lead con consentimiento, guarda contacto y negocio, pipeline de 7 etapas."],
        ["Agenda", "Cal.com · Free", "Tipo de evento de 30 min con pregunta oculta deal_id; webhook en cada reserva y cancelación."],
        ["Automatización", "Make · Free para construir, Core para producción", "Escenarios 01 (entrada), 02 (reservas) y 03 (seguimiento)."],
        ["Correo", "Google Workspace · Business Starter", "Envía desde lucia@tudominio con SPF, DKIM y DMARC."],
    ])

    doc.add_heading("2. Cuentas y enlaces", 1)
    table(doc, ["Abre", "Enlace", "Ojo"], [
        ["HubSpot CRM gratis", "https://app.hubspot.com/signup-hubspot/crm", "Elige la región de datos UE al crear la cuenta si te la ofrece."],
        ["Cal.com", "https://app.cal.com/signup", "Conecta Google Calendar en el onboarding para evitar dobles reservas."],
        ["Make", "https://www.make.com/en/register", "Elige región EU en el formulario de alta: no se puede cambiar después."],
        ["Google Workspace", "https://workspace.google.com/business/signup/welcome", "Necesitas un dominio propio; 14 días de prueba."],
        ["Webhooks de Cal.com", "https://app.cal.com/settings/developer/webhooks", "Aquí pegas la URL del webhook de Make."],
    ])

    doc.add_heading("3. HubSpot", 1)
    doc.add_heading("3.1 Propiedades (Ajustes › Propiedades › Crear propiedad)", 2)
    table(doc, ["Objeto", "Etiqueta", "Nombre interno", "Tipo", "Opciones"], [
        ["Contacto", "Tamaño del equipo", "tamano_equipo", "Selección desplegable", "1-2 · 3-5 · 6-15 · 16-50 · 50+"],
        ["Contacto", "Presupuesto mensual", "presupuesto_mensual", "Selección desplegable", "<500 · 500-1500 · 1500-3000 · >3000"],
        ["Contacto", "Urgencia", "urgencia", "Botones de opción", "Este mes · Este trimestre · Solo explorando"],
        ["Contacto", "¿Qué es lo que más tiempo os quita?", "dolor_principal", "Texto de varias líneas", "—"],
        ["Contacto", "Lead score Nexo", "lead_score_nexo", "Número", "0–100 (lo escribe Make)"],
        ["Contacto", "Temperatura", "temperatura_lead", "Selección desplegable", "Caliente · Templado · Frío"],
        ["Negocio", "Seguimiento día 3 enviado", "seguimiento_d3", "Casilla de verificación única", "Sí/No"],
    ])
    doc.add_heading("3.2 Pipeline (Ajustes › Objetos › Negocios › Pipelines)", 2)
    table(doc, ["Etapa", "ID interno", "Probabilidad"], [
        ["Nuevo lead", "appointmentscheduled", "10 %"],
        ["Enlace enviado", "qualifiedtobuy", "20 %"],
        ["Reunión agendada", "presentationscheduled", "40 %"],
        ["Propuesta enviada", "decisionmakerboughtin", "60 %"],
        ["Negociación", "contractsent", "80 %"],
        ["Ganado", "closedwon", "100 %"],
        ["Perdido", "closedlost", "0 %"],
    ])
    doc.add_paragraph("Renombra las etapas del pipeline por defecto: el ID interno no cambia y es el que usa Make. Renombra el pipeline a «Ventas Nexo».")
    doc.add_heading("3.3 Formulario «Diagnóstico Nexo» (Marketing › Formularios › Crear formulario)", 2)
    for b in [
        "Campos: Nombre, Email, Empresa, Tamaño del equipo, Presupuesto mensual, Urgencia, ¿Qué es lo que más tiempo os quita? Todos obligatorios menos Presupuesto.",
        "Opciones › Protección de datos: activa el texto de consentimiento con enlace a tu política de privacidad y una casilla de comunicaciones comerciales SIN marcar.",
        "Opciones › Tras el envío: redirigir a tu página de gracias (incluida en nexo-landing-diagnostico.zip).",
        "Publica y copia el código de inserción (Compartir › Insertar) para pegarlo en index.html.",
        "Importa hubspot-import-nexo.csv (Contactos › Importar › Archivo › Varios objetos: contactos y negocios) para tener el tablero con datos de ejemplo. Bórralos antes de ir a producción.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("4. Cal.com", 1)
    for b in [
        "Tipos de evento › Nuevo: «Diagnóstico de 30 min», slug diagnostico, videollamada (Cal Video o Google Meet).",
        "Disponibilidad: L–V 9:30–13:00 y 16:00–18:00, zona Europe/Madrid.",
        "Límites: margen de 10 min después, aviso mínimo de 4 horas, máximo 4 reservas al día.",
        "Avanzado › Preguntas de reserva: añade «¿Qué te gustaría resolver en esta llamada?» (identificador objetivo) y una pregunta de texto corto con identificador deal_id, oculta.",
        "Flujos de trabajo: recordatorio por email 24 h y 1 h antes (sube el show rate).",
        "Ajustes › Desarrollador › Webhooks: URL de Make, eventos Booking Created y Booking Cancelled, secreto aleatorio.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("5. Make: los tres escenarios", 1)
    doc.add_heading("Escenario 01 · Entrada de leads (cada 30 min, L–V 8:00–20:00)", 2)
    table(doc, ["#", "Módulo", "Configuración"], [
        ["1", "HubSpot CRM › Watch Submissions for a Form", "Form: Diagnóstico Nexo · Limit: 10"],
        ["2", "Tools › Set multiple variables", "tamano, presupuesto, urgencia con get(map(1.values; …))"],
        ["3", "Tools › Set multiple variables", "score, temperatura, importe (fórmulas en el .md)"],
        ["4", "HubSpot CRM › Create or Update a Contact", "Email; lead_score_nexo = score; temperatura_lead = temperatura"],
        ["5", "HubSpot CRM › Create a Deal", "Nombre «{{empresa}} · Diagnóstico»; pipeline default; etapa appointmentscheduled; importe; asociar contacto 4.id"],
        ["6", "Router", "A Caliente · B Templado · C Frío (fallback)"],
        ["7–9", "Gmail › Send an email", "Email 1A, 1B o 1C con enlace de reserva rellenado"],
        ["10 y 12", "HubSpot CRM › Update a Deal", "Deal ID 5.id · etapa qualifiedtobuy (rutas A y B)"],
        ["11", "Gmail › Send an email", "Aviso interno 1E a Lucía (ruta A)"],
        ["13", "HubSpot CRM › Create a Note", "Nota «Frío: recurso enviado» (ruta C)"],
    ])
    doc.add_heading("Escenario 02 · Reservas (instantáneo)", 2)
    table(doc, ["#", "Módulo", "Configuración"], [
        ["1", "Webhooks › Custom webhook", "Nombre «Cal.com reservas» · Redetermine data structure con una reserva de prueba"],
        ["2", "Router", "Creada con deal_id · Cancelada · Sin deal_id"],
        ["3", "HubSpot CRM › Update a Deal", "Deal ID = payload.responses.deal_id.value · etapa presentationscheduled"],
        ["4", "HubSpot CRM › Create a Note", "«Reunión el {{formatDate(…)}} · Quiere: {{objetivo}}»"],
        ["5", "HubSpot CRM › Update a Deal", "Cancelada → etapa qualifiedtobuy"],
        ["6", "Gmail › Send an email", "Sin deal_id → aviso a Lucía para mover la tarjeta"],
    ])
    doc.add_heading("Escenario 03 · Seguimiento día 3 (L–V 9:00)", 2)
    table(doc, ["#", "Módulo", "Configuración"], [
        ["1", "HubSpot CRM › Search for Deals", "dealstage = qualifiedtobuy · fecha de entrada < addDays(now; -3) · seguimiento_d3 ≠ true · Limit 20"],
        ["2", "HubSpot CRM › Get a Contact", "Contacto asociado al negocio"],
        ["3", "Gmail › Send an email", "Email 1D"],
        ["4", "HubSpot CRM › Update a Deal", "seguimiento_d3 = true"],
    ])
    doc.add_paragraph(
        "Plan Free de Make: 2 escenarios activos y 1.000 créditos al mes. El 03 es el tercero: actívalo con Core o, mientras tanto, "
        "añade al escenario 01 un módulo HubSpot «Create an Engagement» (tarea) con vencimiento a 3 días y haz el recordatorio a mano."
    )

    doc.add_heading("6. Entregabilidad (DNS de tu dominio)", 1)
    table(doc, ["Registro", "Tipo", "Valor de ejemplo", "Dónde"], [
        ["SPF", "TXT @", "v=spf1 include:_spf.google.com ~all", "Tu proveedor de dominio"],
        ["DKIM", "TXT google._domainkey", "La clave que genera Admin › Apps › Gmail › Autenticar correo", "Admin de Google Workspace"],
        ["DMARC", "TXT _dmarc", "v=DMARC1; p=none; rua=mailto:dmarc@tudominio.es", "Empieza en p=none; sube a quarantine al mes"],
    ])
    doc.add_paragraph("Comprueba con https://www.mail-tester.com (objetivo ≥ 9/10) y registra el dominio en https://postmaster.google.com.")

    doc.add_heading("7. Prueba de principio a fin", 1)
    for i, b in enumerate([
        "Rellena el formulario con un email tuyo distinto del de la cuenta (p. ej. tunombre+prueba1@tudominio).",
        "En Make, «Run once» en el escenario 01: comprueba contacto, puntuación, negocio en Nuevo lead → Enlace enviado.",
        "Abre el email: el nombre y el dolor están bien y el enlace abre Cal.com con tus datos rellenados.",
        "Reserva: en segundos el negocio pasa a Reunión agendada y aparece la nota.",
        "Cancela la reserva: vuelve a Enlace enviado.",
        "Borra el contacto y el negocio de prueba.",
    ], start=1):
        doc.add_paragraph(f"{i}. {b}")

    doc.add_heading("8. Mantenimiento (15 minutos cada lunes)", 1)
    for b in [
        "Make › Historial de cada escenario: ninguna ejecución en rojo. Si hay errores, «Incomplete executions» guarda los datos para reintentar.",
        "HubSpot › Negocios: nada más de 7 días en la misma etapa sin nota.",
        "Hoja nexo-sistema-ventas.xlsx › Dashboard: actualiza las tasas reales del mes.",
        "Make › Organización › Uso: créditos consumidos frente a la previsión.",
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("9. Aviso legal", 1)
    doc.add_paragraph(
        "Este documento es orientativo y no es asesoramiento jurídico. Para emails comerciales y tratamiento de datos (RGPD y LSSI) "
        "revisa las guías de la Agencia Española de Protección de Datos (https://www.aepd.es) y confirma tu caso con un profesional."
    )
    p = OUT / "nexo-sop-sistema-ventas.docx"
    doc.save(p)
    return p


# ── Landing + página de gracias (zip) ──────────────────────
INDEX_HTML = """<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!-- CAMBIA: título y descripción con tu oferta -->
  <title>Diagnóstico de operaciones gratis · Nexo Operaciones</title>
  <meta name="description" content="30 minutos para ver qué frena a tu agencia y qué cambiar primero. Sin compromiso." />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <a class="skip" href="#form">Ir al formulario</a>
  <header class="nav">
    <!-- CAMBIA: tu marca -->
    <b class="logo"><span aria-hidden="true">◆</span> Nexo Operaciones</b>
    <a class="btn btn--small" href="#form">Diagnóstico gratis</a>
  </header>

  <main>
    <section class="hero">
      <p class="kicker">Para agencias de 3 a 15 personas que trabajan en remoto</p>
      <!-- CAMBIA: el resultado que consigue tu cliente, en menos de 10 palabras -->
      <h1>Recupera 10 horas a la semana de tu equipo</h1>
      <p class="lead">En 30 minutos vemos cómo trabajáis y te decimos las tres cosas que cambiaríamos primero. Sin compromiso y sin venderte software.</p>
      <ul class="proof">
        <li><b>30 min</b> por videollamada</li>
        <li><b>3</b> acciones concretas</li>
        <li><b>0 €</b> el diagnóstico</li>
      </ul>
    </section>

    <section class="steps" aria-labelledby="como">
      <h2 id="como">Cómo funciona</h2>
      <ol>
        <li><b>Rellenas el formulario</b> (1 minuto).</li>
        <li><b>Te escribimos en menos de 30 minutos</b> con el enlace para elegir hueco.</li>
        <li><b>Hablamos 30 minutos</b> y te llevas el plan por escrito.</li>
      </ol>
    </section>

    <section id="form" class="form" aria-labelledby="pide">
      <h2 id="pide">Pide tu diagnóstico</h2>
      <!--
        PEGA AQUÍ el código de inserción de tu formulario de HubSpot
        (Marketing › Formularios › tu formulario › Compartir › Insertar código).
        Tiene esta forma; sustituye las dos líneas siguientes por las tuyas:
      -->
      <script src="https://js-eu1.hsforms.net/forms/embed/TU_PORTAL_ID.js" defer></script>
      <div class="hs-form-frame" data-region="eu1" data-form-id="TU_FORM_ID" data-portal-id="TU_PORTAL_ID"></div>

      <!-- Se ve sólo mientras no hayas pegado tu código (lo controla script.js). -->
      <div class="placeholder" id="placeholder" role="note">
        <p><b>Aquí aparecerá tu formulario de HubSpot.</b></p>
        <p>Campos del ejemplo: nombre, email, empresa, tamaño del equipo, presupuesto, urgencia y «¿Qué es lo que más tiempo os quita?», con la casilla de comunicaciones sin marcar.</p>
      </div>
      <p class="legal">Usamos tus datos para responder a tu solicitud. Más información en nuestra <a href="#">política de privacidad</a>.<!-- CAMBIA: enlace real --></p>
    </section>
  </main>

  <footer class="foot">© Nexo Operaciones · Ejemplo ficticio de ActiveXRemote</footer>
  <script src="script.js"></script>
</body>
</html>
"""

GRACIAS_HTML = """<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>¡Recibido! · Nexo Operaciones</title>
  <meta name="robots" content="noindex" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="nav">
    <b class="logo"><span aria-hidden="true">◆</span> Nexo Operaciones</b>
  </header>
  <main>
    <section class="hero hero--thanks">
      <p class="kicker">Paso 1 de 2 hecho</p>
      <h1>¡Recibido! Revisa tu correo en unos minutos</h1>
      <p class="lead">Te escribimos con el enlace para elegir hueco. Si prefieres no esperar, resérvalo ya aquí abajo.</p>
    </section>
    <section class="form" aria-label="Reserva tu diagnóstico">
      <!--
        Cal.com: Tipos de evento › Diagnóstico › Insertar › En línea. Pega aquí el código que te da.
        Lo de abajo es el mismo formato; cambia CAL_LINK por tu usuario/evento (p. ej. nexoops/diagnostico).
        Las reservas hechas desde aquí NO llevan deal_id: el escenario 02 te avisa para mover la tarjeta.
      -->
      <div id="cal-inline" class="cal"></div>
      <p class="fallback"><a class="btn" id="cal-link" href="https://cal.com/nexoops/diagnostico">Abrir el calendario</a></p>
    </section>
  </main>
  <footer class="foot">© Nexo Operaciones · Ejemplo ficticio de ActiveXRemote</footer>
  <script>
    // CAMBIA: tu enlace de Cal.com (usuario/evento)
    window.CAL_LINK = "nexoops/diagnostico";
  </script>
  <script>
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    Cal("init", "diagnostico", { origin: "https://cal.com" });
    Cal.ns.diagnostico("inline", { elementOrSelector: "#cal-inline", calLink: window.CAL_LINK, config: { layout: "month_view" } });
  </script>
  <script src="script.js"></script>
</body>
</html>
"""

STYLES_CSS = """/* Nexo · landing de diagnóstico. CAMBIA los colores aquí: */
:root {
  --brand: #5b4bf5;      /* color principal: botones y detalles */
  --brand-ink: #ffffff;  /* texto sobre el color principal */
  --ink: #161326;
  --muted: #5d5970;
  --bg: #ffffff;
  --soft: #f4f2fd;
  --radius: 14px;
}
@media (prefers-color-scheme: dark) {
  :root { --ink: #f3f1ff; --muted: #b9b4d6; --bg: #121022; --soft: #1d1a33; }
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 17px/1.55 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--ink); background: var(--bg); }
.skip { position: absolute; left: -999px; }
.skip:focus { left: 16px; top: 16px; background: var(--brand); color: var(--brand-ink); padding: 8px 12px; border-radius: 8px; }
.nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; max-width: 1040px; margin: 0 auto; padding: 18px 16px; }
.logo { font-size: 18px; } .logo span { color: var(--brand); }
main { max-width: 1040px; margin: 0 auto; padding: 0 16px; }
.hero { padding: 48px 0 32px; max-width: 760px; }
.kicker { color: var(--brand); font-weight: 700; margin: 0 0 8px; }
h1 { font-size: clamp(32px, 6vw, 54px); line-height: 1.08; letter-spacing: -0.02em; margin: 0 0 16px; }
h2 { font-size: clamp(24px, 4vw, 32px); margin: 0 0 16px; }
.lead { font-size: 19px; color: var(--muted); margin: 0 0 24px; }
.proof { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 12px; }
.proof li { background: var(--soft); border-radius: 999px; padding: 8px 16px; }
.steps { padding: 32px 0; }
.steps ol { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); padding: 0; margin: 0; list-style: none; counter-reset: s; }
.steps li { counter-increment: s; background: var(--soft); border-radius: var(--radius); padding: 20px; }
.steps li::before { content: counter(s); display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--brand); color: var(--brand-ink); font-weight: 800; margin-bottom: 10px; }
.form { padding: 32px 0 56px; }
.placeholder { border: 2px dashed var(--brand); border-radius: var(--radius); padding: 20px; background: var(--soft); }
.legal { font-size: 13px; color: var(--muted); }
.legal a { color: inherit; }
.btn { display: inline-block; background: var(--brand); color: var(--brand-ink); text-decoration: none; font-weight: 700; padding: 14px 22px; border-radius: 999px; }
.btn--small { padding: 9px 16px; font-size: 15px; }
.btn:focus-visible, a:focus-visible { outline: 3px solid var(--brand); outline-offset: 3px; }
.cal { width: 100%; min-height: 640px; border-radius: var(--radius); overflow: auto; }
.fallback { text-align: center; }
.foot { text-align: center; color: var(--muted); font-size: 13px; padding: 24px 16px 40px; }
@media (max-width: 560px) { body { font-size: 16px; } .hero { padding-top: 24px; } .cal { min-height: 560px; } }
"""

SCRIPT_JS = """// Nexo · comportamiento mínimo de la landing (sin dependencias).

// 1) Oculta el recuadro de ejemplo en cuanto HubSpot pinta el formulario de verdad.
(function () {
  var ph = document.getElementById("placeholder");
  var frame = document.querySelector(".hs-form-frame");
  if (!ph || !frame) return;
  var configured = frame.getAttribute("data-form-id") !== "TU_FORM_ID";
  if (!configured) return; // aún no has pegado tu código: se queda el recuadro
  var obs = new MutationObserver(function () {
    if (frame.children.length > 0) { ph.hidden = true; obs.disconnect(); }
  });
  obs.observe(frame, { childList: true, subtree: true });
})();

// 2) Página de gracias: el botón de respaldo usa el mismo enlace de Cal.com que el embed.
(function () {
  var a = document.getElementById("cal-link");
  if (a && window.CAL_LINK) a.href = "https://cal.com/" + window.CAL_LINK;
})();
"""


def build_zip() -> Path:
    p = OUT / "nexo-landing-diagnostico.zip"
    with zipfile.ZipFile(p, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("nexo-landing/index.html", INDEX_HTML)
        z.writestr("nexo-landing/gracias.html", GRACIAS_HTML)
        z.writestr("nexo-landing/styles.css", STYLES_CSS)
        z.writestr("nexo-landing/script.js", SCRIPT_JS)
    return p


if __name__ == "__main__":
    for f in (build_xlsx(), build_csv(), build_md(), build_docx(), build_zip()):
        print(f"✓ {f.relative_to(ROOT)}  ({f.stat().st_size:,} bytes)")
