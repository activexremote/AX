#!/usr/bin/env python3
"""
Genera los descargables del challenge «Nómada digital legal: visado, seguro y
fiscalidad para trabajar desde otro país» (versión PRO) en
private/challenges/nomada-digital/.

    python3 scripts/challenges/nomada-digital/build.py

Caso de EJEMPLO, inventado: Noa Ibarra (diseño de producto, pasaporte español)
y su empresa ficticia «Lumbre Studio» (Valencia). Las puntuaciones de cada
ciudad son juicios del caso, no datos de mercado.

Datos de visados, salarios mínimos y seguros: fuentes oficiales o la propia
herramienta, comprobadas el 4 de diciembre de 2026. Es información general:
cambia cada año y no es asesoramiento.

Archivos:
  1. comparador-destinos-nomada.xlsx     8 pestañas con fórmulas.
  2. guia-visados-fiscalidad-nomada.docx Guía con fuentes.
  3. checklist-90-dias-mudanza.csv       Tareas D-90 … D+30 (Notion / Sheets).
  4. comparativa-seguros-nomada.csv      Seguros con precio publicado.
  5. propuesta-empresa-y-prompts.md      Propuesta, adenda, objeciones y prompts.
  6. solape-horario-destinos.png         Solape con la empresa, invierno y verano.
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
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "nomada-digital"
OUT.mkdir(parents=True, exist_ok=True)

VERIFIED = "04/12/2026"
SALIDA = dt.date(2027, 2, 1)
VUELTA = dt.date(2027, 6, 30)

# ── Datos ─────────────────────────────────────────────────
# país, visado, ingresos (texto), umbral €/mes (número o None), duración, ojo, ¿UE?, fuente
VISADOS = [
    ("España", "Visado de teletrabajo de carácter internacional", "200 % del SMI: 34.188 €/año (SMI 2026: 17.094 €/año)", 2849, "Visado hasta 1 año desde el consulado · residencia de 3 años desde España (UGE, resolución en 20 días)", "Seguro sin copago ni carencia de una aseguradora autorizada en España; relación ≥ 3 meses; empresa con ≥ 1 año de actividad; título o ≥ 3 años de experiencia", "Sí", "https://exteriores.gob.es/Consulados/nuevayork/en/ServiciosConsulares/Paginas/Consular/Visado-de-teletrabajo.aspx"),
    ("Portugal", "Visado D8 (trabajo remoto)", "4 × salario mínimo (920 € en 2026): 3.680 €/mes", 3680, "Estancia temporal hasta 1 año o visado de residencia", "Ingresos medios de los 3 últimos meses, de empleador o clientes de fuera de Portugal", "Sí", "https://vistos.mne.gov.pt/"),
    ("Croacia", "Estancia temporal de nómada digital", "3.622,50 €/mes (o 43.470 € en cuenta para 12 meses; 65.205 € para 18)", 3622.5, "Hasta 18 meses", "Seguro que cubra Croacia; tasas desde 46,45 €", "Sí", "https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-digital-nomads/286833"),
    ("Estonia", "Digital Nomad Visa", "4.500 € brutos/mes en los 6 meses previos", 4500, "Visado D hasta 365 días · tasa 120 €", "Empleador registrado fuera de Estonia, o clientes mayoritariamente de fuera", "Sí", "https://e-resident.gov.ee/blog/posts/faqs-about-estonias-digital-nomad-visa"),
    ("Malta", "Nomad Residence Permit", "42.000 € brutos/año", 3500, "1 año, renovable", "Sólo para nacionales de fuera de la UE/EEE", "Sí", "https://nomad.residencymalta.gov.mt/nomad-eligibility/"),
    ("Colombia", "Visa V nómada digital", "3 salarios mínimos (1.750.905 COP en 2026): 5.252.715 COP/mes", None, "Hasta 2 años", "Ingresos de empleador o clientes de fuera de Colombia; seguro médico válido en Colombia (Resolución 5477 de 2022)", "No", "https://www.cancilleria.gov.co/tramites_servicios/visa"),
    ("Tailandia", "Destination Thailand Visa (DTV)", "500.000 THB en fondos demostrables", None, "5 años, entradas múltiples, hasta 180 días por entrada · tasa base 10.000 THB", "Se solicita en thaievisa.go.th; prueba de trabajo remoto para empresa o clientes de fuera", "No", "https://www.thaievisa.go.th/"),
]

PESOS = [("Legal", 25, "Visado o libre circulación"), ("Fiscal", 15, "Riesgo de doble residencia"), ("Horario", 20, "Horas de solape con tu empresa"), ("Coste", 15, "Tu presupuesto mensual"), ("Sanidad", 10, "TSE, seguro, hospitales"), ("Internet", 5, "Fibra y coworkings"), ("Vida", 10, "Idioma, clima, comunidad")]

# ciudad, país, UE, UTC invierno, UTC verano, fiscal, coste, sanidad, internet, vida, legal si necesitas visado
DESTINOS = [
    ("Lisboa", "Portugal", "Sí", 0, 1, 5, 3, 5, 4, 5, 3),
    ("Split", "Croacia", "Sí", 1, 2, 5, 4, 5, 3, 3, 3),
    ("Tallin", "Estonia", "Sí", 2, 3, 5, 3, 5, 5, 3, 2),
    ("La Valeta", "Malta", "Sí", 1, 2, 5, 2, 5, 4, 4, 3),
    ("Chiang Mai", "Tailandia", "No", 7, 7, 4, 5, 3, 4, 4, 3),
    ("Medellín", "Colombia", "No", -5, -5, 4, 5, 3, 4, 4, 2),
]

SEGUROS = [
    # nombre, precio, moneda, periodo días, duración, límite, tu país, ¿visado ES?, nota, fuente
    ("Genki Traveler", 52.50, "EUR", 30, "Hasta 12 meses (no se renueva)", "Según plan", "Urgencias las primeras 6 semanas de cada estancia", "No", "Desde 52,50 €/mes según edad y franquicia. Aseguradora Squarelife Insurance AG. Edad 0–69.", "https://genki.world/products/explorer"),
    ("Genki Native Basic", 189.00, "EUR", 30, "Sin límite", "Según plan", "Completa 182 días tras cada llegada (tras 91+ días fuera)", "No", "Ejemplo publicado para 24 años sin franquicia. Para irte a largo plazo. Alta hasta 55 años.", "https://genki.world/products/native"),
    ("SafetyWing Nomad Insurance Essential", 62.72, "USD", 28, "Suscripción cada 4 semanas", "250.000 $", "Hasta 30 días", "No", "Precio publicado para 18–39 años.", "https://safetywing.com/nomad-insurance"),
    ("SafetyWing Nomad Insurance Complete", 177.50, "USD", 30, "Suscripción mensual", "1.500.000 $", "Todo el año", "No", "Precio publicado para 18–39 años. Salud y viaje.", "https://safetywing.com/nomad-insurance"),
    ("Seguro privado español sin copagos", None, "EUR", 30, "Anual", "Sin límite", "—", "Sí", "El que pide el visado de teletrabajo: sin copagos ni carencias, aseguradora inscrita en la DGSFP. Pide presupuesto.", "https://dgsfp.mineco.gob.es/es/Paginas/Iniciocarrousel.aspx"),
    ("Tarjeta Sanitaria Europea (TSE)", 0, "EUR", 30, "Estancias temporales en la UE", "Sanidad pública del país", "—", "No", "Atención necesaria en la sanidad pública. No cubre privada ni repatriación.", "https://www.seg-social.es/"),
]

CHECKLIST = [
    # días, fase, tarea, responsable
    (-90, "Decide", "Rellena Supuestos y pesos del comparador.", "Tú"),
    (-90, "Decide", "Puntúa hasta 6 destinos y elige uno con su porqué.", "Tú"),
    (-88, "Decide", "Apunta el viaje en la pestaña Días: más de 183 días en tu país de residencia.", "Tú"),
    (-85, "Decide", "Comprueba en la web oficial si necesitas visado (pasaporte UE: libre circulación).", "Tú"),
    (-80, "Empresa", "Lee tu acuerdo de trabajo a distancia y la política de trabajo desde el extranjero.", "Tú"),
    (-75, "Empresa", "Envía la propuesta por escrito a tu responsable.", "Tú"),
    (-70, "Empresa", "Pide la adenda con lugar y fechas al acuerdo de trabajo a distancia.", "RR. HH."),
    (-70, "Empresa", "Pide que soliciten el certificado A1 a la TGSS (si te quedas en la UE).", "RR. HH."),
    (-65, "Empresa", "Si te mudas a largo plazo: pide que valoren un EOR o una entidad local.", "RR. HH."),
    (-60, "Asesoría", "Consulta de 30 minutos con asesoría fiscal y laboral (prompt del kit).", "Asesoría"),
    (-55, "Asesoría", "Pregunta por el convenio de doble imposición y el certificado de residencia fiscal.", "Asesoría"),
    (-50, "Papeles", "Pasaporte y DNI con más de 6 meses de validez tras la vuelta.", "Tú"),
    (-45, "Papeles", "Tarjeta Sanitaria Europea en vigor (sede de la Seguridad Social).", "Tú"),
    (-45, "Papeles", "Visado: cita en el consulado y lista de documentos (si lo necesitas).", "Tú"),
    (-40, "Papeles", "Copias de pasaporte, contrato, A1 y póliza en la nube y en el móvil.", "Tú"),
    (-35, "Vivienda", "Alquiler de temporada con contrato; evita que parezca vivienda habitual si no quieres residencia allí.", "Tú"),
    (-30, "Seguro", "Contrata el seguro con inicio el día de salida.", "Tú"),
    (-30, "Seguro", "Guarda la póliza en PDF y el teléfono de asistencia en el móvil.", "Tú"),
    (-25, "Dinero", "Tarjeta sin comisiones por cambio de divisa y una de respaldo.", "Tú"),
    (-20, "Dinero", "Fondo de emergencia de 3 meses de gastos accesible desde fuera.", "Tú"),
    (-15, "Dinero", "Avisa a tu banco de las fechas y activa las alertas de la app.", "Tú"),
    (-14, "Trabajo", "Comprueba que la VPN de la empresa funciona desde fuera.", "IT"),
    (-10, "Trabajo", "Calendario con tu huso nuevo y franja de solape bloqueada.", "Tú"),
    (-7, "Trabajo", "Horario y ubicación en tu perfil de Slack; avisa al equipo.", "Tú"),
    (-7, "Trabajo", "Plan B de conexión: datos móviles con eSIM o tarjeta local.", "Tú"),
    (-3, "Trabajo", "Disco cifrado, copia de seguridad y contraseñas en un gestor.", "Tú"),
    (0, "Salida", "Viajas. Apunta la fecha real de entrada en la pestaña Días.", "Tú"),
    (7, "Asienta", "Coworking o espacio de trabajo con buena conexión probado.", "Tú"),
    (14, "Asienta", "Primer 1:1 desde fuera: revisa con tu responsable que todo funciona.", "Tú"),
    (30, "Asienta", "Revisa el contador de días y el gasto real frente al presupuesto.", "Tú"),
    (85, "Asienta", "Pasados 3 meses: registro de ciudadano UE en el país (si sigues allí).", "Tú"),
    (120, "Vuelta", "Antes de volver: guarda pruebas de tus fechas (billetes, contrato de alquiler).", "Tú"),
]

FUENTES = [
    ("Visado de teletrabajo de carácter internacional (requisitos)", "https://exteriores.gob.es/Consulados/nuevayork/en/ServiciosConsulares/Paginas/Consular/Visado-de-teletrabajo.aspx"),
    ("SMI 2026 · Real Decreto 126/2026 (BOE)", "https://boe.es/buscar/act.php?id=BOE-A-2026-3815"),
    ("Ley 35/2006 del IRPF (art. 8, 9 y 93)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"),
    ("AEAT · residencia habitual en territorio español", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2024/c02-irpf-cuestiones-generales/sujecion-irpf-aspectos-personales/residencia-habitual-territorio-espanol.html"),
    ("Convenios de doble imposición firmados por España", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx"),
    ("Ley 10/2021 de trabajo a distancia", "https://www.boe.es/buscar/act.php?id=BOE-A-2021-11472"),
    ("Portugal · vistos (MNE)", "https://vistos.mne.gov.pt/"),
    ("Portugal · salario mínimo 2026 (DGERT)", "https://www.dgert.gov.pt/retribuicao-minima-mensal-garantida-para-2026"),
    ("Croacia · estancia temporal de nómadas digitales (MUP)", "https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-digital-nomads/286833"),
    ("Estonia · Digital Nomad Visa (FAQ oficial)", "https://e-resident.gov.ee/blog/posts/faqs-about-estonias-digital-nomad-visa"),
    ("Malta · Nomad Residence Permit", "https://nomad.residencymalta.gov.mt/nomad-eligibility/"),
    ("Colombia · visas (Cancillería)", "https://www.cancilleria.gov.co/tramites_servicios/visa"),
    ("Tailandia · e-Visa (DTV)", "https://www.thaievisa.go.th/"),
    ("UE · derecho de residencia (Tu Europa)", "https://europa.eu/youreurope/citizens/residence/residence-rights/index_es.htm"),
    ("UE · calculadora de estancias cortas 90/180", "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en"),
    ("DGSFP · registro de aseguradoras", "https://dgsfp.mineco.gob.es/es/Paginas/Iniciocarrousel.aspx"),
    ("Seguridad Social (TSE, A1)", "https://www.seg-social.es/"),
    ("Genki Traveler", "https://genki.world/products/explorer"),
    ("SafetyWing Nomad Insurance", "https://safetywing.com/nomad-insurance"),
    ("Nomads.com", "https://nomads.com/"),
    ("Deel · Employer of Record", "https://www.deel.com/employer-of-record/?utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion"),
]

# ── Estilos ───────────────────────────────────────────────
TEAL = "0E5F75"
INPUT = PatternFill("solid", fgColor="FFF4DC")
HEAD = PatternFill("solid", fgColor=TEAL)
CALC = PatternFill("solid", fgColor="F3F2F8")
OKF = PatternFill("solid", fgColor="E7F6F3")
BADF = PatternFill("solid", fgColor="FDECEA")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
TITLE = Font(bold=True, size=16, color=TEAL)
NOTE = Font(italic=True, size=9, color="6C6880")
LINK = Font(color="1A73E8", underline="single")
THIN = Side(style="thin", color="D9D9E3")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)
EUR = '#,##0.00 "€"'
EUR0 = '#,##0 "€"'
DATE = "DD/MM/YYYY"


def header(ws, row, labels, col=2):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col + i, value=lab)
        c.fill = HEAD
        c.font = WHITE_B
        c.alignment = CENTER
        c.border = BOX


def title(ws, text, sub):
    ws["B1"] = text
    ws["B1"].font = TITLE
    ws["B2"] = sub
    ws["B2"].font = NOTE


def widths(ws, ws_widths):
    for col, w in ws_widths.items():
        ws.column_dimensions[col].width = w


def build_xlsx():
    wb = Workbook()

    # ── Instrucciones ─────────────────────────────────────
    ins = wb.active
    ins.title = "Instrucciones"
    title(ins, "Comparador de destinos para trabajar en remoto desde otro país", f"45 MIN CHALLENGE · PRO · ActiveXRemote · datos comprobados el {VERIFIED}")
    lines = [
        "CASO DE EJEMPLO INVENTADO: Noa Ibarra (diseño de producto, pasaporte español) y la empresa ficticia Lumbre Studio (Valencia). Cambia cada dato por los tuyos.",
        "Es información general, no asesoramiento. Visados, salarios mínimos e impuestos cambian cada año: comprueba cada cifra en su fuente oficial (pestaña Fuentes) y consulta con una asesoría.",
        "",
        "CÓMO SE USA",
        "1. Supuestos: rellena lo amarillo (pasaporte, ingresos, horario de tu empresa, tu jornada, fechas y pesos que suman 100).",
        "2. Visados: con pasaporte UE, los países de la UE salen «No (libre circulación)». Sin él, mira «¿Llegas al umbral?».",
        "3. Destinos: escribe hasta 6 ciudades, su desfase UTC y tus notas de 1 a 5. Legal y Horario se calculan solos. Ordena por Total.",
        "4. Días: una fila por viaje (también las escapadas). El contador avisa si bajas de 184 días en tu país de residencia fiscal. Si un viaje cruza el 31/12, pártelo en dos filas.",
        "5. Seguros: precios publicados. Pon el tipo de cambio USD→EUR del día en Supuestos para verlos todos en €/mes.",
        "6. Checklist: tus 90 días hasta la salida, fechados a partir de la fecha de salida de Supuestos.",
        "",
        "COLORES",
        "Amarillo: lo rellenas tú · Gris: se calcula solo · Verde/rojo: alertas.",
        "",
        "LAS FÓRMULAS CLAVE",
        "Solape (h) = MAX(0; MIN(fin empresa UTC; fin local UTC) − MAX(inicio empresa UTC; inicio local UTC)).",
        "Total = SUMAPRODUCTO(notas; pesos) / 5 → de 0 a 100.",
        "Días en tu país = días del año − días fuera de ese año. Residente fiscal en España: más de 183 (art. 9 LIRPF).",
        "Ventana Schengen (sin pasaporte UE): días dentro de los 180 anteriores a la fecha de control; máximo 90.",
    ]
    for i, l in enumerate(lines, start=4):
        c = ins.cell(row=i, column=2, value=l)
        c.alignment = WRAP
        if l.isupper() or l.startswith("CASO"):
            c.font = BOLD
    widths(ins, {"A": 3, "B": 130})

    # ── Supuestos ─────────────────────────────────────────
    sup = wb.create_sheet("Supuestos")
    title(sup, "Supuestos", "Lo amarillo es tuyo. El resto de pestañas lee de aquí.")
    rows = [
        (4, "Tú", None, None),
        (5, "Pasaporte (UE / No UE)", "UE", None),
        (6, "Ingresos brutos al año (€)", 46000, None),
        (7, "Ingresos al mes (12 pagas)", "=C6/12", None),
        (8, "Tu empresa y tu jornada", None, None),
        (9, "Empresa: hora de inicio y de fin (en su huso)", 9, 18),
        (10, "Huso de la empresa (UTC, en invierno)", 1, None),
        (11, "Tu jornada en destino: inicio y fin (hora local)", 9, 18),
        (12, "Salida · vuelta", SALIDA, VUELTA),
        (13, "Pesos (suman 100)", None, None),
    ]
    for r, k, v, v2 in rows:
        sup.cell(row=r, column=2, value=k)
        if v is None and v2 is None:
            sup.cell(row=r, column=2).font = Font(bold=True, color=TEAL)
            continue
        c = sup.cell(row=r, column=3, value=v)
        c.fill = CALC if isinstance(v, str) and v.startswith("=") else INPUT
        c.border = BOX
        if v2 is not None:
            c2 = sup.cell(row=r, column=4, value=v2)
            c2.fill = INPUT
            c2.border = BOX
    sup["C7"].number_format = EUR0
    sup["C6"].number_format = EUR0
    sup["C12"].number_format = DATE
    sup["D12"].number_format = DATE
    for i, (k, w, nota) in enumerate(PESOS):
        r = 14 + i
        sup.cell(row=r, column=2, value=f"{k} · {nota}")
        c = sup.cell(row=r, column=3, value=w)
        c.fill = INPUT
        c.border = BOX
    sup["B21"] = "Suma de pesos (debe ser 100)"
    sup["C21"] = "=SUM(C14:C20)"
    sup["C21"].fill = CALC
    sup["C21"].font = BOLD
    sup.conditional_formatting.add("C21", CellIsRule(operator="notEqual", formula=["100"], fill=BADF))
    sup.conditional_formatting.add("C21", CellIsRule(operator="equal", formula=["100"], fill=OKF))
    sup["B23"] = "Tipo de cambio USD → EUR (pon el del día)"
    sup["C23"].fill = INPUT
    sup["C23"].border = BOX
    sup["D23"] = "Vacío: los seguros en dólares no se pasan a €."
    sup["D23"].font = NOTE
    sup["B24"] = "Año del contador de días"
    sup["C24"] = "=YEAR(C12)"
    sup["C24"].fill = CALC
    sup["B25"] = "Tu país de residencia fiscal"
    sup["C25"] = "España"
    sup["C25"].fill = INPUT
    sup["B26"] = "Días del viaje"
    sup["C26"] = "=D12-C12+1"
    sup["C26"].fill = CALC
    dv = DataValidation(type="list", formula1='"UE,No UE"', allow_blank=False)
    sup.add_data_validation(dv)
    dv.add("C5")
    widths(sup, {"A": 3, "B": 52, "C": 16, "D": 44})

    # ── Visados ───────────────────────────────────────────
    vis = wb.create_sheet("Visados")
    title(vis, "Visados de nómada digital y teletrabajo", f"Comprobado el {VERIFIED} en cada fuente oficial. Cambian cada año: ábrela antes de pedir nada.")
    header(vis, 4, ["País", "Visado", "Ingresos mínimos", "Umbral €/mes", "Duración", "Ojo", "¿País UE?", "¿Necesitas visado?", "¿Llegas al umbral?", "Fuente oficial"])
    for i, v in enumerate(VISADOS):
        r = 5 + i
        pais, nom, ing, umb, dura, ojo, ue, url = v
        vals = [pais, nom, ing, umb, dura, ojo, ue]
        for j, x in enumerate(vals):
            c = vis.cell(row=r, column=2 + j, value=x)
            c.alignment = WRAP
            c.border = BOX
        vis.cell(row=r, column=5).number_format = EUR
        vis.cell(row=r, column=9, value=f'=IF(AND(Supuestos!$C$5="UE",H{r}="Sí"),"No (libre circulación)","Sí")').fill = CALC
        vis.cell(row=r, column=10, value=f'=IF(I{r}="No (libre circulación)","—",IF(E{r}="","Compruébalo en moneda local",IF(Supuestos!$C$7>=E{r},"Sí","No")))').fill = CALC
        l = vis.cell(row=r, column=11, value=url)
        l.hyperlink = url
        l.font = LINK
        l.alignment = WRAP
        vis.row_dimensions[r].height = 62
    vis.conditional_formatting.add("J5:J11", CellIsRule(operator="equal", formula=['"No"'], fill=BADF))
    vis.conditional_formatting.add("J5:J11", CellIsRule(operator="equal", formula=['"Sí"'], fill=OKF))
    vis["B13"] = "Con pasaporte de la UE, a otro país de la UE vas por libre circulación: hasta 3 meses sin trámites; después, registro de ciudadano/a UE en el país."
    vis["B14"] = "Fuera de la UE, comprueba si la estancia de turista permite trabajar en remoto. Si la norma no lo dice, pregúntalo al consulado."
    vis["B15"] = "España: para el primer familiar se suma el 75 % del SMI y el 25 % por cada uno más. En 2027 rige el SMI del RD 1013/2026: recalcula."
    for r in (13, 14, 15):
        vis.cell(row=r, column=2).font = NOTE
    widths(vis, {"A": 3, "B": 12, "C": 30, "D": 34, "E": 13, "F": 30, "G": 40, "H": 10, "I": 20, "J": 20, "K": 46})

    # ── Destinos ──────────────────────────────────────────
    de = wb.create_sheet("Destinos")
    title(de, "Destinos · puntuación ponderada (0–100)", "Notas de 1 a 5. Legal y Horario (gris) se calculan solos. Las notas del ejemplo son juicios del caso, no datos de mercado.")
    de["E3"] = "Pesos →"
    de["E3"].font = BOLD
    for i in range(7):
        col = 6 + i
        c = de.cell(row=3, column=col, value=f"=Supuestos!C{14 + i}")
        c.fill = CALC
        c.font = BOLD
        c.alignment = CENTER
    header(de, 4, ["Ciudad", "País", "¿UE?", "UTC (fechas del viaje)", "Legal", "Fiscal", "Horario", "Coste", "Sanidad", "Internet", "Vida", "Total", "Legal si necesitas visado (1–5)", "Solape (h)", "Puesto", "UTC en verano", "Solape en verano (h)"])
    for i, d in enumerate(DESTINOS):
        r = 5 + i
        ciudad, pais, ue, utc, utcv, fis, cos, san, inet, vida, legal_v = d
        for j, x in enumerate([ciudad, pais, ue, utc]):
            c = de.cell(row=r, column=2 + j, value=x)
            c.fill = INPUT
            c.border = BOX
        de.cell(row=r, column=6, value=f'=IF(AND(Supuestos!$C$5="UE",D{r}="Sí"),5,N{r})').fill = CALC
        de.cell(row=r, column=7, value=fis).fill = INPUT
        de.cell(row=r, column=8, value=f"=IF(O{r}>=8,5,IF(O{r}>=6,4,IF(O{r}>=4,3,IF(O{r}>=2,2,1))))").fill = CALC
        for j, x in enumerate([cos, san, inet, vida]):
            de.cell(row=r, column=9 + j, value=x).fill = INPUT
        tot = de.cell(row=r, column=13, value=f"=ROUND(SUMPRODUCT(F{r}:L{r},$F$3:$L$3)/5,0)")
        tot.fill = CALC
        tot.font = Font(bold=True, size=12)
        de.cell(row=r, column=14, value=legal_v).fill = INPUT
        de.cell(row=r, column=15, value=f"=MAX(0,MIN(Supuestos!$D$9-Supuestos!$C$10,Supuestos!$D$11-E{r})-MAX(Supuestos!$C$9-Supuestos!$C$10,Supuestos!$C$11-E{r}))").fill = CALC
        de.cell(row=r, column=16, value=f"=RANK(M{r},$M$5:$M$10)").fill = CALC
        de.cell(row=r, column=17, value=utcv).fill = INPUT
        # En verano la empresa (Madrid) pasa a UTC+2.
        de.cell(row=r, column=18, value=f"=MAX(0,MIN(Supuestos!$D$9-(Supuestos!$C$10+1),Supuestos!$D$11-Q{r})-MAX(Supuestos!$C$9-(Supuestos!$C$10+1),Supuestos!$C$11-Q{r}))").fill = CALC
        for col in range(2, 19):
            de.cell(row=r, column=col).border = BOX
            de.cell(row=r, column=col).alignment = CENTER
    de.conditional_formatting.add("M5:M10", CellIsRule(operator="greaterThanOrEqual", formula=["85"], fill=OKF))
    de.conditional_formatting.add("M5:M10", CellIsRule(operator="lessThan", formula=["65"], fill=BADF))
    de.conditional_formatting.add("O5:O10", CellIsRule(operator="lessThan", formula=["4"], fill=BADF))
    de.conditional_formatting.add("R5:R10", CellIsRule(operator="lessThan", formula=["4"], fill=BADF))
    de["B12"] = "Mejor puntuado"
    de["B12"].font = BOLD
    de["C12"] = "=INDEX(B5:B10,MATCH(MAX(M5:M10),M5:M10,0))"
    de["C12"].fill = CALC
    de["B13"] = "Destino elegido y por qué"
    de["B13"].font = BOLD
    de["C13"] = "Lisboa · 93: UE, 8 h de solape y sanidad con TSE"
    de["C13"].fill = INPUT
    de.merge_cells("C13:L13")
    de["B15"] = "Horario: ≥ 8 h de solape = 5 · ≥ 6 = 4 · ≥ 4 = 3 · ≥ 2 = 2 · menos = 1. Por debajo de 4 h, tu visibilidad en el equipo cae."
    de["B16"] = "El cambio de hora: la UE adelanta el último domingo de marzo; Colombia y Tailandia no cambian. Mira la columna «Solape en verano»."
    for r in (15, 16):
        de.cell(row=r, column=2).font = NOTE
    widths(de, {"A": 3, "B": 14, "C": 12, "D": 7, "E": 11, "F": 8, "G": 8, "H": 9, "I": 8, "J": 9, "K": 9, "L": 8, "M": 9, "N": 16, "O": 10, "P": 8, "Q": 10, "R": 12})
    de.freeze_panes = "C5"

    # ── Días ──────────────────────────────────────────────
    di = wb.create_sheet("Días")
    title(di, "Contador de días · residencia fiscal y regla 90/180", "Una fila por viaje fuera de tu país de residencia (también escapadas). Si un viaje cruza el 31/12, pártelo en dos filas.")
    header(di, 4, ["País", "Entrada", "Salida", "¿Schengen?", "Días", "Días en la ventana de 180"])
    trips = [("Portugal", SALIDA, VUELTA, "Sí")]
    for i in range(26):
        r = 5 + i
        if i < len(trips):
            p, a, b, sch = trips[i]
            di.cell(row=r, column=2, value=p)
            di.cell(row=r, column=3, value=a)
            di.cell(row=r, column=4, value=b)
            di.cell(row=r, column=5, value=sch)
        for col in (2, 3, 4, 5):
            di.cell(row=r, column=col).fill = INPUT
            di.cell(row=r, column=col).border = BOX
        di.cell(row=r, column=3).number_format = DATE
        di.cell(row=r, column=4).number_format = DATE
        di.cell(row=r, column=6, value=f'=IF(OR(C{r}="",D{r}=""),0,D{r}-C{r}+1)').fill = CALC
        di.cell(row=r, column=7, value=f'=IF(OR(C{r}="",D{r}="",E{r}<>"Sí"),0,MAX(0,MIN(D{r},$C$36)-MAX(C{r},$C$36-179)+1))').fill = CALC
    dvs = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    di.add_data_validation(dvs)
    dvs.add("E5:E30")
    di["B33"] = "Días fuera de tu país en el año"
    di["C33"] = '=SUMPRODUCT((YEAR(C5:C30)=Supuestos!$C$24)*(B5:B30<>Supuestos!$C$25)*F5:F30)'
    di["B34"] = "Días en tu país de residencia fiscal"
    di["C34"] = "=DATE(Supuestos!$C$24,12,31)-DATE(Supuestos!$C$24,1,1)+1-C33"
    di["D34"] = '=IF(C34>=184,"✓ Sigues siendo residente (≥ 184 días)","⚠ Menos de 184: revísalo con tu asesoría")'
    di["B36"] = "Sin pasaporte UE · fecha de control"
    di["C36"] = VUELTA
    di["C36"].number_format = DATE
    di["C36"].fill = INPUT
    di["B37"] = "Días en Schengen en los 180 días hasta la fecha de control"
    di["C37"] = "=SUM(G5:G30)"
    di["D37"] = '=IF(Supuestos!$C$5="UE","No aplica con pasaporte UE",IF(C37>90,"⚠ Más de 90: necesitas visado o permiso","✓ Dentro de 90"))'
    for c in ("C33", "C34", "C37", "D34", "D37"):
        di[c].fill = CALC
        di[c].font = BOLD
    di.conditional_formatting.add("C34", CellIsRule(operator="lessThan", formula=["184"], fill=BADF))
    di.conditional_formatting.add("C34", CellIsRule(operator="greaterThanOrEqual", formula=["184"], fill=OKF))
    di.conditional_formatting.add("D34", FormulaRule(formula=["$C$34<184"], fill=BADF))
    di["B39"] = "Días por país en el año del contador"
    di["B39"].font = BOLD
    paises = sorted({d[1] for d in DESTINOS} | {"España"})
    for i, p in enumerate(paises):
        r = 40 + i
        di.cell(row=r, column=2, value=p)
        di.cell(row=r, column=3, value=f"=SUMPRODUCT((YEAR($C$5:$C$30)=Supuestos!$C$24)*($B$5:$B$30=B{r})*$F$5:$F$30)").fill = CALC
    di["B49"] = "Recuerda: en España las ausencias esporádicas cuentan como días aquí salvo que acredites residencia fiscal en otro país; y basta con tener aquí el centro de tus intereses económicos. Este contador es una ayuda, no una prueba."
    di["B49"].font = NOTE
    widths(di, {"A": 3, "B": 40, "C": 14, "D": 44, "E": 12, "F": 8, "G": 22})

    # ── Seguros ───────────────────────────────────────────
    se = wb.create_sheet("Seguros")
    title(se, "Seguros de salud para trabajar fuera", f"Precios publicados por cada aseguradora, comprobados el {VERIFIED}. Dependen de tu edad, franquicia y fechas: pide tu precio.")
    header(se, 4, ["Seguro", "Precio publicado", "Moneda", "Periodo (días)", "€ al mes", "€ para tu viaje", "Duración", "Límite", "Cobertura en tu país", "¿Vale para el visado español?", "Notas", "Fuente"])
    for i, s in enumerate(SEGUROS):
        r = 5 + i
        nom, precio, mon, per, dura, lim, casa, visa, nota, url = s
        vals = [nom, precio, mon, per]
        for j, x in enumerate(vals):
            c = se.cell(row=r, column=2 + j, value=x)
            c.fill = INPUT
            c.border = BOX
        se.cell(row=r, column=6, value=f'=IF(C{r}="","Pide presupuesto",IF(D{r}="EUR",C{r}/E{r}*30.4,IF(Supuestos!$C$23="","Pon el tipo de cambio",C{r}*Supuestos!$C$23/E{r}*30.4)))').fill = CALC
        se.cell(row=r, column=7, value=f'=IF(ISNUMBER(F{r}),F{r}/30.4*Supuestos!$C$26,"—")').fill = CALC
        se.cell(row=r, column=6).number_format = EUR
        se.cell(row=r, column=7).number_format = EUR0
        for j, x in enumerate([dura, lim, casa, visa, nota]):
            c = se.cell(row=r, column=8 + j, value=x)
            c.alignment = WRAP
            c.border = BOX
        l = se.cell(row=r, column=13, value=url)
        l.hyperlink = url
        l.font = LINK
        se.row_dimensions[r].height = 48
    se["B12"] = "Seguro elegido"
    se["B12"].font = BOLD
    se["C12"] = "Genki Traveler · inicio 01/02/2027 · fin 30/06/2027"
    se["C12"].fill = INPUT
    se.merge_cells("C12:H12")
    se["B14"] = "Compara las 4 cosas que importan: límite de cobertura, franquicia, días de cobertura en tu país y precio en € al mes. La TSE cubre lo necesario en la sanidad pública de la UE; el seguro privado, el resto."
    se["B14"].font = NOTE
    widths(se, {"A": 3, "B": 34, "C": 12, "D": 8, "E": 9, "F": 14, "G": 14, "H": 22, "I": 14, "J": 30, "K": 14, "L": 50, "M": 40})

    # ── Checklist ─────────────────────────────────────────
    ch = wb.create_sheet("Checklist")
    title(ch, "Checklist de 90 días hasta la salida", "Las fechas salen de la fecha de salida de Supuestos (C12).")
    header(ch, 4, ["Hito", "Días respecto a la salida", "Fecha", "Fase", "Tarea", "Responsable", "¿Hecho?"])
    for i, (dd, fase, tarea, resp) in enumerate(CHECKLIST):
        r = 5 + i
        ch.cell(row=r, column=2, value=f"D{dd:+d}" if dd else "D0")
        ch.cell(row=r, column=3, value=dd).fill = INPUT
        f = ch.cell(row=r, column=4, value=f"=Supuestos!$C$12+C{r}")
        f.number_format = DATE
        f.fill = CALC
        ch.cell(row=r, column=5, value=fase)
        ch.cell(row=r, column=6, value=tarea).alignment = WRAP
        ch.cell(row=r, column=7, value=resp)
        ch.cell(row=r, column=8, value="No").fill = INPUT
        for col in range(2, 9):
            ch.cell(row=r, column=col).border = BOX
    last = 4 + len(CHECKLIST)
    dvh = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    ch.add_data_validation(dvh)
    dvh.add(f"H5:H{last}")
    ch.conditional_formatting.add(f"B5:H{last}", FormulaRule(formula=["$H5=\"Sí\""], fill=OKF))
    ch.conditional_formatting.add(f"D5:D{last}", FormulaRule(formula=[f'AND($H5="No",$D5<TODAY())'], fill=BADF))
    ch.cell(row=last + 2, column=2, value="Hechas")
    ch.cell(row=last + 2, column=3, value=f'=COUNTIF(H5:H{last},"Sí")&" de "&COUNTA(H5:H{last})').fill = CALC
    widths(ch, {"A": 3, "B": 8, "C": 12, "D": 12, "E": 11, "F": 80, "G": 12, "H": 9})
    ch.freeze_panes = "B5"

    # ── Fuentes ───────────────────────────────────────────
    fu = wb.create_sheet("Fuentes")
    title(fu, "Fuentes oficiales y de las herramientas", f"Comprobadas el {VERIFIED}.")
    header(fu, 4, ["Qué", "Enlace"])
    for i, (k, url) in enumerate(FUENTES):
        r = 5 + i
        fu.cell(row=r, column=2, value=k).border = BOX
        l = fu.cell(row=r, column=3, value=url)
        l.hyperlink = url
        l.font = LINK
        l.border = BOX
    widths(fu, {"A": 3, "B": 58, "C": 110})

    path = OUT / "comparador-destinos-nomada.xlsx"
    wb.save(path)
    return path


# ── CSV ───────────────────────────────────────────────────
def build_csvs():
    p1 = OUT / "checklist-90-dias-mudanza.csv"
    with p1.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Tarea", "Fase", "Hito", "Días respecto a la salida", "Fecha (salida 01/02/2027)", "Responsable", "Hecho"])
        for dd, fase, tarea, resp in CHECKLIST:
            w.writerow([tarea, fase, f"D{dd:+d}" if dd else "D0", dd, (SALIDA + dt.timedelta(days=dd)).strftime("%d/%m/%Y"), resp, "No"])
    p2 = OUT / "comparativa-seguros-nomada.csv"
    with p2.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["Seguro", "Precio publicado", "Moneda", "Periodo", "Duración", "Límite", "Cobertura en tu país", "¿Vale para el visado español?", "Notas", "Fuente", "Comprobado"])
        for nom, precio, mon, per, dura, lim, casa, visa, nota, url in SEGUROS:
            pr = "Pide presupuesto" if precio is None else f"{precio:.2f}".replace(".", ",")
            w.writerow([nom, pr, mon, "4 semanas" if per == 28 else "mes", dura, lim, casa, visa, nota, url, VERIFIED])
    return p1, p2


# ── DOCX ──────────────────────────────────────────────────
def shade(cell, hex_):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_)
    tcpr.append(shd)


def table(doc, head, rows, widths_cm=None):
    t = doc.add_table(rows=1, cols=len(head))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(head):
        c = t.rows[0].cells[i]
        c.text = ""
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(9)
        shade(c, TEAL)
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = ""
            run = cells[i].paragraphs[0].add_run(str(v))
            run.font.size = Pt(9)
    if widths_cm:
        for row in t.rows:
            for i, w in enumerate(widths_cm):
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


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def build_docx():
    doc = Document()
    st = doc.styles["Normal"]
    st.font.name = "Calibri"
    st.font.size = Pt(10.5)
    for s in doc.sections:
        s.left_margin = s.right_margin = Cm(2)
        s.top_margin = s.bottom_margin = Cm(2)

    doc.add_heading("Guía: visado, fiscalidad, Seguridad Social y seguro para trabajar desde otro país", 0)
    doc.add_paragraph(f"45 MIN CHALLENGE · PRO · ActiveXRemote. Datos comprobados el {VERIFIED}.")
    note(doc, "Información general, no asesoramiento. Visados, salarios mínimos, impuestos y cotizaciones cambian cada año y dependen de tu caso. Usa esta guía para preparar la consulta con el consulado y con una asesoría fiscal y laboral. Caso de ejemplo inventado: Noa Ibarra y la empresa ficticia Lumbre Studio.")

    doc.add_heading("1. La primera pregunta: ¿tienes pasaporte de la UE?", 1)
    bullets(doc, [
        "Sí, y vas a otro país de la UE: libre circulación. No necesitas visado de nómada (esos visados son para nacionales de fuera de la UE). Hasta 3 meses sin trámites; a partir de ahí, registro de ciudadano/a de la UE en el país (en Portugal, en la Câmara Municipal).",
        "No, o vas fuera de la UE: necesitas el visado que encaje con tu caso. Trabajar en remoto con una estancia de turista es, en muchos países, una zona gris: si la norma no lo permite expresamente, pregúntalo al consulado.",
        "Sin pasaporte UE en el espacio Schengen: con estancia corta, máximo 90 días en cualquier ventana de 180. Con visado nacional o permiso de residencia, la regla no aplica en ese país.",
    ])

    doc.add_heading("2. Visados de nómada digital y teletrabajo", 1)
    table(doc, ["País", "Visado", "Ingresos mínimos", "Duración", "Ojo"], [(v[0], v[1], v[2], v[4], v[5]) for v in VISADOS], [2.2, 3.4, 4, 3.6, 4.4])
    doc.add_heading("El visado español en detalle (para quien viene de fuera de la UE)", 2)
    bullets(doc, [
        "Para trabajar a distancia para empresas radicadas fuera de España, con medios telemáticos.",
        "Perfil: titulación universitaria, de FP o de escuelas de negocios de prestigio, o al menos 3 años de experiencia en funciones similares.",
        "Relación laboral o profesional de al menos 3 meses con la empresa, que debe tener actividad real y continuada desde hace al menos 1 año.",
        "Ingresos: 200 % del SMI para la persona solicitante (34.188 €/año con el SMI de 2026, RD 126/2026), 75 % del SMI por el primer familiar y 25 % por cada uno más.",
        "Seguro: póliza privada sin copagos, sin carencias y sin límite de cobertura, de una aseguradora autorizada para operar en España (inscrita en la DGSFP). Los seguros de viaje no sirven.",
        "Antecedentes penales de los países de residencia de los 2 últimos años, apostillados.",
        "Desde el consulado: visado de hasta 1 año. Desde España, con estancia regular: autorización de residencia de hasta 3 años ante la Unidad de Grandes Empresas y Colectivos Estratégicos (UGE), que resuelve en 20 días.",
        "Régimen especial de impatriados (art. 93 LIRPF): si no has sido residente en España en los 5 años anteriores, puedes optar a tributar al 24 % hasta 600.000 € de rendimientos del trabajo el año del cambio y los 5 siguientes. Hay un plazo para optar: pídelo calcular antes.",
    ])

    doc.add_heading("3. La regla de los 183 días y la residencia fiscal (España)", 1)
    bullets(doc, [
        "Eres residente fiscal en España si permaneces más de 183 días del año natural en territorio español, o si aquí radica el núcleo principal o la base de tus actividades o intereses económicos (art. 9 LIRPF).",
        "Se presume (salvo prueba en contrario) si tu cónyuge no separado legalmente y tus hijos menores que dependen de ti residen en España.",
        "Las ausencias esporádicas se computan como días en España, salvo que acredites tu residencia fiscal en otro país (con un certificado de residencia fiscal de ese país).",
        "Si tienes nacionalidad española y te trasladas a un país o territorio de la lista de jurisdicciones no cooperativas, sigues siendo contribuyente en España el año del cambio y los 4 siguientes (art. 8.2 LIRPF).",
        "El otro país aplica sus propias reglas. Ejemplo: en Portugal también puede bastar con disponer allí de una vivienda en condiciones que hagan suponer que es tu residencia habitual.",
        "Caso Noa: 150 días en Portugal y 215 en España en 2027, con su vivienda y su empleo en España → sigue siendo residente fiscal en España (confírmalo con tu asesoría).",
    ])
    doc.add_heading("Si dos países te consideran residente: el convenio", 2)
    doc.add_paragraph("Los convenios de doble imposición siguen el orden del modelo de la OCDE para desempatar:")
    table(doc, ["Orden", "Criterio", "Qué se mira"], [
        ("1", "Vivienda permanente", "Dónde tienes una vivienda a tu disposición de forma permanente."),
        ("2", "Centro de intereses vitales", "Dónde están tus relaciones personales y económicas más estrechas."),
        ("3", "Estancia habitual", "Dónde vives más tiempo."),
        ("4", "Nacionalidad", "Y si no, acuerdo entre las autoridades de los dos Estados."),
    ], [1.5, 5, 10])
    doc.add_paragraph("España tiene convenio con Portugal, Croacia, Estonia, Malta, Colombia y Tailandia (lista oficial en hacienda.gob.es). Pide a tu asesoría qué artículo aplica a tus rentas del trabajo.")

    doc.add_heading("4. Seguridad Social y salud", 1)
    bullets(doc, [
        "Si tu empleo es en España y trabajas temporalmente desde otro país de la UE, lo habitual es seguir cotizando en España. Tu empresa solicita el certificado A1 a la Tesorería General de la Seguridad Social, que lo acredita en el otro país. Confírmalo con la TGSS: depende de si el trabajo fuera es temporal y de tu tipo de contrato.",
        "Teletrabajo transfronterizo habitual (vives en un país y teletrabajas para una empresa de otro): existe un acuerdo marco europeo, publicado en España en el BOE de 4 de agosto de 2023, para quien teletrabaja menos del 50 % en su país de residencia. Pregúntalo si es tu caso.",
        "Tarjeta Sanitaria Europea: atención sanitaria necesaria en la sanidad pública del país durante una estancia temporal en la UE, en las mismas condiciones que sus asegurados. No cubre la sanidad privada ni la repatriación.",
        "Seguro privado: para lo que no cubre la TSE y, fuera de la UE, imprescindible.",
    ])
    table(doc, ["Seguro", "Precio publicado", "Duración", "Cobertura en tu país", "¿Visado ES?"], [(s[0], "Pide presupuesto" if s[1] is None else f"{s[1]:.2f} {s[2]}".replace(".", ","), s[4], s[6], s[7]) for s in SEGUROS], [4.2, 3, 3.6, 4.4, 2])

    doc.add_heading("5. Tu empresa", 1)
    doc.add_paragraph("Lo que le preocupa a tu empresa y cómo responderlo antes de que pregunte:")
    table(doc, ["Riesgo para la empresa", "Tu respuesta"], [
        ("Establecimiento permanente: que alguien que cierra contratos de forma habitual desde otro país haga que la empresa tribute allí.", "No firmaré ni negociaré contratos en nombre de la empresa desde allí."),
        ("Nómina y cotizaciones en otro país.", "Sigo siendo residente fiscal en España (más de 183 días) y cotizando aquí con el A1."),
        ("Seguridad de datos.", "VPN de la empresa, disco cifrado, nada de wifis abiertas, pantalla con filtro en coworkings."),
        ("Prevención de riesgos y seguro.", "Puesto de trabajo revisado, seguro de salud privado y TSE."),
        ("Horario y coordinación.", "Horas de solape calculadas; mantengo todas las reuniones."),
    ], [8.5, 8.5])
    bullets(doc, [
        "Pide una adenda al acuerdo de trabajo a distancia (Ley 10/2021) con el lugar y las fechas.",
        "Si te mudas a largo plazo, tu empresa puede contratarte en el país nuevo mediante un Employer of Record (EOR) como Deel, Remote u Oyster, sin abrir sociedad allí. Pasarte a contractor tiene riesgos (falso autónomo, pérdida de derechos): valóralo con asesoría.",
    ])

    doc.add_heading("6. Preguntas para tu consulta con la asesoría", 1)
    for q in [
        "Con mis días en España y mi vivienda, ¿sigo siendo residente fiscal aquí? ¿Qué pruebas guardo?",
        "¿El otro país puede considerarme residente? ¿Qué dice el convenio y qué certificado necesito?",
        "¿Cómo tributan mis rentas del trabajo durante los meses fuera?",
        "¿Qué tiene que pedir mi empresa para el A1 y en qué plazo?",
        "¿Mi trabajo desde allí puede crear un establecimiento permanente para mi empresa?",
        "¿Tengo que registrarme en el país? ¿Cuándo y con qué papeles?",
        "¿Qué cambia si alargo la estancia más de 183 días, o si me mudo del todo?",
        "Si vengo a España de fuera: ¿me conviene el régimen de impatriados y cuál es el plazo para optar?",
    ]:
        doc.add_paragraph(q, style="List Number")

    doc.add_heading("Fuentes", 1)
    for k, url in FUENTES:
        doc.add_paragraph(f"{k}: {url}", style="List Bullet")

    path = OUT / "guia-visados-fiscalidad-nomada.docx"
    doc.save(path)
    return path


# ── Markdown: propuesta y prompts ─────────────────────────
PROPUESTA = """Asunto: Propuesta: trabajar desde Lisboa del 1 de febrero al 30 de junio de 2027

Hola, [nombre de tu responsable]:

Te escribo para proponerte trabajar en remoto desde Lisboa (Portugal) entre el 1 de febrero y el 30 de junio de 2027, con el mismo horario y los mismos objetivos que ahora.

Lo he preparado para que no suponga riesgos ni trabajo extra para Lumbre Studio:
1. Horario: Portugal va una hora por detrás. Trabajaría de 9:00 a 18:00 hora de Lisboa, que son 8 horas de solape con el equipo. Mantengo todas las reuniones.
2. Residencia fiscal: pasaré 215 días del año en España, así que sigo siendo residente fiscal aquí (más de 183 días). La nómina no cambia.
3. Seguridad Social: sigo cotizando en España. Os pediría solicitar el certificado A1 a la Tesorería General de la Seguridad Social para esos meses.
4. Funciones: no firmaré contratos ni negociaré en nombre de la empresa desde allí, para no crear un establecimiento permanente.
5. Seguridad: VPN de la empresa, disco cifrado y nada de wifis abiertas. Tengo seguro de salud privado y la Tarjeta Sanitaria Europea.
6. Acuerdo de trabajo a distancia: podemos añadir una adenda con el lugar y las fechas.

Si te parece, lo revisamos en nuestro próximo 1:1 y lo consultamos con RR. HH. Si en algún momento no funciona, vuelvo antes.

Gracias,
[tu nombre]"""


def build_md():
    md = f"""# Propuesta a tu empresa y prompts · Nómada digital legal

45 MIN CHALLENGE · PRO · ActiveXRemote. Caso de EJEMPLO inventado: Noa Ibarra y la empresa ficticia Lumbre Studio.
Información general, no asesoramiento. Comprobado el {VERIFIED}.

## 1. La propuesta (6 puntos)

Cambia lugar, fechas, solape y días por los de tu comparador.

```
{PROPUESTA}
```

## 2. La adenda al acuerdo de trabajo a distancia

La Ley 10/2021 pide un acuerdo por escrito que incluye el lugar de trabajo a distancia elegido por la persona trabajadora. Propón este texto a RR. HH.:

```
ADENDA AL ACUERDO DE TRABAJO A DISTANCIA

Entre [empresa] y [nombre], se acuerda que, entre el [01/02/2027] y el [30/06/2027], el lugar de trabajo a distancia será [ciudad, país].
- Horario: [9:00–18:00] hora local, con disponibilidad en la franja de solape [10:00–18:00 hora de Madrid].
- Medios: los facilitados por la empresa (portátil, VPN, licencias).
- Seguridad de la información: conforme a la política de la empresa; sin redes públicas sin VPN.
- Funciones: la persona trabajadora no firmará ni negociará contratos en nombre de la empresa desde ese país.
- Seguridad Social: la empresa solicitará el certificado A1 a la TGSS para el periodo indicado.
- Cualquiera de las partes podrá dar por terminada esta modalidad con [15] días de preaviso, con vuelta al lugar habitual.

Fecha y firma de ambas partes.
```

## 3. Las 5 objeciones de RR. HH. y qué responder

| Objeción | Respuesta |
|---|---|
| «No tenemos política para esto.» | «Propongo hacerlo como piloto de 5 meses con una adenda y revisión al mes.» |
| «¿Y los impuestos?» | «Sigo siendo residente fiscal en España: 215 días aquí. La nómina no cambia.» |
| «¿Y la Seguridad Social?» | «Seguimos cotizando en España con el certificado A1 que se pide a la TGSS.» |
| «¿Y si firmas algo desde allí?» | «No firmaré ni negociaré contratos desde allí. Lo ponemos por escrito.» |
| «¿Y si quieres quedarte?» | «Entonces lo hacemos bien: EOR en Portugal (Deel, Remote u Oyster) o lo replanteamos.» |

Guía de contratación en Portugal de Deel, para enviar a RR. HH. si te mudas a largo plazo:
https://www.deel.com/es/hiring/employees/portugal/?utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion

## 4. Prompts

### 4.1 Preparar la consulta con tu asesoría
```
Actúa como mi preparador para una consulta de 30 minutos con una persona asesora fiscal y laboral. No me des asesoramiento: ayúdame a preparar las preguntas.

MI SITUACIÓN
- Nacionalidad y pasaporte: [española]
- Empleo: [contrato indefinido con empresa española, nómina en España]
- Plan: trabajar desde [Lisboa, Portugal] del [01/02/2027] al [30/06/2027] ([150] días)
- Días previstos en España en [2027]: [215]
- Vivienda en España durante el viaje: [la mantengo / la alquilo / la dejo]
- Familia que se queda en España: [sí/no]
- En destino: [alquiler de temporada / vivienda habitual]

PIDO
1. Las 8 preguntas que debo llevar, ordenadas por riesgo (residencia fiscal, convenio de doble imposición, Seguridad Social y certificado A1, establecimiento permanente de mi empresa, registro en el país, seguro).
2. Qué documentos llevar a la consulta.
3. Qué cambiaría si me quedo más de 183 días fuera.
Responde en español de España, sin inventar cifras. Si algo depende del país, dilo.
```

### 4.2 Adaptar la propuesta a tu empresa
```
Te pego mi propuesta para trabajar desde [ciudad] y la política de trabajo remoto de mi empresa. Reescribe la propuesta para que responda a cada punto de la política, en menos de 250 palabras, tono profesional y cercano, sin prometer nada que no pueda cumplir. Marca con [?] lo que tengo que confirmar con RR. HH.

PROPUESTA:
[pega]

POLÍTICA:
[pega]
```

### 4.3 Comparar dos pólizas
```
Te pego las condiciones de dos seguros de salud. Haz una tabla con: límite de cobertura, franquicia, copagos, carencias, cobertura en mi país de origen, repatriación, enfermedades preexistentes, deportes de riesgo y cómo se reclama. Señala en negrita las exclusiones que me pueden afectar si viajo [5 meses a Portugal] con [edad] años. No inventes nada que no esté en el texto.

PÓLIZA A:
[pega]

PÓLIZA B:
[pega]
```

### 4.4 Plan de llegada (primeras 4 semanas)
```
Llego a [ciudad] el [fecha] para trabajar en remoto [5 meses]. Mi empresa está en [huso] y trabajo de [hora] a [hora] local. Hazme un plan de 4 semanas con: trámites (registro, si aplica), conexión (coworkings a comprobar y plan B de datos), rutina con la franja de solape protegida, y cómo comprobar en la semana 4 que todo funciona con mi equipo. Sin inventar datos de la ciudad: dime qué tengo que buscar yo.
```
"""
    path = OUT / "propuesta-empresa-y-prompts.md"
    path.write_text(md, encoding="utf-8")
    return path


# ── PNG: solape horario ───────────────────────────────────
def font(size, bold=False):
    for p in (["/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/Library/Fonts/Arial Bold.ttf"] if bold else ["/System/Library/Fonts/Supplemental/Arial.ttf", "/Library/Fonts/Arial.ttf"]):
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def overlap(emp_utc, utc):
    ini_e, fin_e = 9 - emp_utc, 18 - emp_utc
    ini, fin = 9 - utc, 18 - utc
    return max(0, min(fin_e, fin) - max(ini_e, ini)), ini, fin, ini_e, fin_e


def build_png():
    Wd, Hd = 1600, 1000
    img = Image.new("RGB", (Wd, Hd), "#ffffff")
    d = ImageDraw.Draw(img)
    d.text((60, 40), "Horas de solape con una empresa de 9 a 18 en Madrid", font=font(40, True), fill="#161326")
    d.text((60, 96), "Trabajando de 9 a 18 hora local en cada destino. Invierno (CET, UTC+1) y verano (CEST, UTC+2).", font=font(22), fill="#6c6880")
    x0, scale = 420, 42
    for col, (lab, emp) in enumerate([("Invierno", 1), ("Verano", 2)]):
        top = 170 + col * 400
        d.text((60, top), lab, font=font(28, True), fill="#0e5f75")
        for h in range(0, 25, 3):
            x = x0 + h * scale
            d.text((x - 10, top + 6), f"{h}h", font=font(16), fill="#9a96ad")
        _, _, _, ie, fe = overlap(emp, 0)
        d.rectangle([x0 + ie * scale, top + 40, x0 + fe * scale, top + 70], fill="#0891b2")
        d.text((60, top + 42), "Empresa (UTC)", font=font(20, True), fill="#161326")
        for i, dd in enumerate(DESTINOS):
            y = top + 90 + i * 48
            utc = dd[4] if col == 1 else dd[3]
            ov, ini, fin, ie, fe = overlap(emp, utc)
            d.text((60, y + 4), f"{dd[0]} (UTC{utc:+d})", font=font(20), fill="#161326")
            a, b = max(0, ini), min(24, fin)
            d.rectangle([x0 + a * scale, y, x0 + b * scale, y + 30], fill="#e6e4ee")
            if ov > 0:
                s = max(ie, ini)
                d.rectangle([x0 + s * scale, y, x0 + (s + ov) * scale, y + 30], fill="#0f9d8a" if ov >= 4 else "#e4462f")
            d.text((1440, y + 2), f"{ov} h", font=font(24, True), fill="#0f9d8a" if ov >= 4 else "#e4462f")
    d.text((60, 960), "Caso de ejemplo inventado · 45 MIN CHALLENGE · ActiveXRemote · Colombia y Tailandia no cambian la hora en verano.", font=font(18), fill="#6c6880")
    path = OUT / "solape-horario-destinos.png"
    img.save(path, optimize=True)
    return path


if __name__ == "__main__":
    outs = [build_xlsx(), *build_csvs(), build_docx(), build_md(), build_png()]
    for p in outs:
        print(f"✓ {p.relative_to(ROOT)}  ({p.stat().st_size // 1024} KB)")
