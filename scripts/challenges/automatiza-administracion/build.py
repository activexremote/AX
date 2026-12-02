#!/usr/bin/env python3
"""Descargables del challenge «Automatiza tu administración» (versión PRO).

Genera en private/challenges/automatiza-administracion/:
  - registro-facturas-lumen-2026.xlsx   Registro + control + resumen trimestral + ahorro
  - facturas-de-prueba.zip              5 PDF de prueba (ficticios) + LEEME.txt
  - prompt-extraccion-facturas.md       Prompt, esquema JSON y cuerpo de la llamada a Gemini
  - sop-administracion-automatica.pdf   Procedimiento: escenarios de Make módulo a módulo
  - kit-gestoria.docx                   Emails, calendario orientativo y requisitos de factura

Todo el caso (Lumen Consultoría Remota, S.L., sus proveedores, NIF e importes)
es FICTICIO. Ejecuta:  python3 scripts/challenges/automatiza-administracion/build.py
"""
from __future__ import annotations

import io
import json
import zipfile
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor, Cm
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
from reportlab.pdfgen import canvas as rl_canvas
from reportlab.platypus import (
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "private" / "challenges" / "automatiza-administracion"
OUT.mkdir(parents=True, exist_ok=True)

# ══════════════════════════════════════════════════════════
#  El caso (ficticio)
# ══════════════════════════════════════════════════════════
EMPRESA = "Lumen Consultoría Remota, S.L."
EMPRESA_NIF = "B00000000"
EMPRESA_DIR = "C/ de l'Exemple, 12, 3.º · 46001 València"
GESTORIA = "Gestoría Albera (ficticia)"
GESTORIA_EMAIL = "facturas@albera.example"
ADMIN_EMAIL = "admin@lumen.example"
TOLERANCIA = 0.02
UMBRAL_CONFIANZA = 0.85

CATEGORIAS = [
    ("Alquiler y coworking", "621 Arrendamientos y cánones"),
    ("Software y SaaS", "629 Otros servicios"),
    ("Hosting y dominios", "629 Otros servicios"),
    ("Telefonía e internet", "628 Suministros"),
    ("Servicios profesionales", "623 Servicios de profesionales independientes"),
    ("Diseño y freelance", "623 Servicios de profesionales independientes"),
    ("Material de oficina", "629 Otros servicios"),
    ("Viajes y desplazamientos", "629 Otros servicios"),
    ("Formación", "629 Otros servicios"),
    ("Otros", "629 Otros servicios"),
]
CAT_NAMES = [c[0] for c in CATEGORIAS]

# nombre, NIF, alias, categoría, IVA habitual, retención habitual, ISP, email remitente
PROVEEDORES = [
    ("Coral Coworking, S.L.", "B00000025", "coral-coworking", "Alquiler y coworking", 21, 0, "No", "facturacion@coral.example"),
    ("Nubaria Hosting, S.L.", "B00000017", "nubaria-hosting", "Hosting y dominios", 21, 0, "No", "billing@nubaria.example"),
    ("Tilo Software Ltd", "IE0000000AA", "tilo-software", "Software y SaaS", 0, 0, "Sí", "invoices@tilo.example"),
    ("Teleco Brisa, S.A.", "A00000049", "teleco-brisa", "Telefonía e internet", 21, 0, "No", "facturas@brisa.example"),
    ("Marina Costa Ruiz", "00000000T", "marina-costa", "Diseño y freelance", 21, 15, "No", "hola@marinacosta.example"),
    ("Asesoría Albera, S.L.", "B00000041", "asesoria-albera", "Servicios profesionales", 21, 0, "No", "facturas@albera.example"),
    ("Papelería Ondas, S.L.", "B00000033", "papeleria-ondas", "Material de oficina", 21, 0, "No", "tienda@ondas.example"),
    ("Vía Rápida Viajes, S.L.", "B00000058", "via-rapida-viajes", "Viajes y desplazamientos", 10, 0, "No", "reservas@viarapida.example"),
]
PROV = {p[2]: p for p in PROVEEDORES}

# (alias, fecha, número, concepto, base, tipo IVA, retención %, confianza, estado, revisado, nota)
FACTURAS_RAW = [
    # T3
    ("coral-coworking", "2026-07-01", "CC-0912", "Puesto fijo coworking · julio (2 puestos)", 380.00, 21, 0, 0.97, "Sí", ""),
    ("nubaria-hosting", "2026-07-03", "NB-2026-1874", "Hosting gestionado + dominio · julio", 49.00, 21, 0, 0.98, "Sí", ""),
    ("tilo-software", "2026-07-05", "INV-4105", "Licencia Tilo Teams · 6 usuarios · julio", 120.00, 0, 0, 0.95, "Sí", "Reverse charge: IVA lo autoliquida Lumen."),
    ("teleco-brisa", "2026-07-12", "TB-0098230", "Fibra 1 Gb + 2 líneas móviles · julio", 45.45, 21, 0, 0.96, "Sí", ""),
    ("coral-coworking", "2026-08-01", "CC-0957", "Puesto fijo coworking · agosto (2 puestos)", 380.00, 21, 0, 0.97, "Sí", ""),
    ("nubaria-hosting", "2026-08-03", "NB-2026-1990", "Hosting gestionado + dominio · agosto", 49.00, 21, 0, 0.98, "Sí", ""),
    ("tilo-software", "2026-08-05", "INV-4238", "Licencia Tilo Teams · 6 usuarios · agosto", 120.00, 0, 0, 0.95, "Sí", "Reverse charge."),
    ("asesoria-albera", "2026-08-10", "A-2026-208", "Asesoría contable y fiscal · T2", 150.00, 21, 0, 0.97, "Sí", ""),
    ("teleco-brisa", "2026-08-12", "TB-0098771", "Fibra 1 Gb + 2 líneas móviles · agosto", 45.45, 21, 0, 0.96, "Sí", ""),
    ("coral-coworking", "2026-09-01", "CC-1003", "Puesto fijo coworking · septiembre (2 puestos)", 380.00, 21, 0, 0.97, "Sí", ""),
    ("nubaria-hosting", "2026-09-03", "NB-2026-2102", "Hosting gestionado + dominio · septiembre", 49.00, 21, 0, 0.98, "Sí", ""),
    ("tilo-software", "2026-09-05", "INV-4350", "Licencia Tilo Teams · 6 usuarios · septiembre", 120.00, 0, 0, 0.95, "Sí", "Reverse charge."),
    ("teleco-brisa", "2026-09-12", "TB-0099044", "Fibra 1 Gb + 2 líneas móviles · septiembre", 45.45, 21, 0, 0.96, "Sí", ""),
    ("marina-costa", "2026-09-18", "2026-024", "Diseño de propuesta comercial y plantillas", 750.00, 21, 15, 0.93, "Sí", "Retención 15 % → modelo 111."),
    # T4
    ("coral-coworking", "2026-10-01", "CC-1088", "Puesto fijo coworking · octubre (2 puestos)", 380.00, 21, 0, 0.97, "Sí", ""),
    ("nubaria-hosting", "2026-10-03", "NB-2026-2291", "Hosting gestionado + dominio · octubre", 49.00, 21, 0, 0.98, "Sí", ""),
    ("tilo-software", "2026-10-05", "INV-4471", "Licencia Tilo Teams · 6 usuarios · octubre", 120.00, 0, 0, 0.95, "Sí", "Reverse charge."),
    ("teleco-brisa", "2026-10-12", "TB-0099311", "Fibra 1 Gb + 2 líneas móviles · octubre", 45.45, 21, 0, 0.96, "Sí", ""),
    ("marina-costa", "2026-10-14", "2026-031", "Identidad visual de la newsletter", 900.00, 21, 15, 0.94, "Sí", "Retención 15 % → modelo 111."),
    ("papeleria-ondas", "2026-10-20", "PO-5521", "Material de oficina (ticket escaneado)", 36.20, 21, 0, 0.78, "Sí", "Confianza baja: ticket escaneado. Datos comprobados a mano."),
    ("via-rapida-viajes", "2026-10-22", "VR-77812", "Tren València–Madrid · visita a cliente", 86.36, 10, 0, 0.92, "Sí", ""),
    ("coral-coworking", "2026-11-01", "CC-1131", "Puesto fijo coworking · noviembre (2 puestos)", 380.00, 21, 0, 0.97, "Sí", ""),
    ("nubaria-hosting", "2026-11-03", "NB-2026-2398", "Hosting gestionado + dominio · noviembre", 49.00, 21, 0, 0.98, "Sí", ""),
    ("tilo-software", "2026-11-05", "INV-4602", "Licencia Tilo Teams · 6 usuarios · noviembre", 120.00, 0, 0, 0.95, "Sí", "Reverse charge."),
    ("asesoria-albera", "2026-11-10", "A-2026-311", "Asesoría contable y fiscal · T3", 150.00, 21, 0, 0.97, "Sí", ""),
    ("teleco-brisa", "2026-11-12", "TB-0099812", "Fibra 1 Gb + 2 líneas móviles · noviembre", 45.45, 21, 0, 0.96, "Sí", ""),
    ("marina-costa", "2026-11-25", "2026-036", "Maquetación de informe para cliente", 600.00, 21, 15, 0.94, "Sí", "Retención 15 % → modelo 111."),
    ("coral-coworking", "2026-12-01", "CC-1176", "Puesto fijo coworking · diciembre (2 puestos)", 380.00, 21, 0, 0.97, "No", ""),
    ("nubaria-hosting", "2026-12-02", "NB-2026-2511", "Hosting gestionado + dominio · diciembre", 49.00, 21, 0, 0.98, "No", ""),
    ("tilo-software", "2026-12-02", "INV-4729", "Licencia Tilo Teams · 6 usuarios · diciembre", 120.00, 0, 0, 0.95, "No", "Reverse charge."),
]


def r2(x: float) -> float:
    return round(x + 1e-9, 2)


def fila(raw):
    alias, fecha, num, concepto, base, tipo, ret, conf, revisado, nota = raw
    p = PROV[alias]
    cuota = r2(base * tipo / 100)
    reti = r2(base * ret / 100)
    total = r2(base + cuota - reti)
    q = (int(fecha[5:7]) - 1) // 3 + 1
    estado = "Lista" if conf >= UMBRAL_CONFIANZA else "REVISAR"
    archivo = f"{fecha}_{alias}_{num}_{total:.2f}EUR.pdf"
    return {
        "fecha": fecha, "proveedor": p[0], "nif": p[1], "numero": num, "concepto": concepto,
        "categoria": p[3], "base": base, "tipo": tipo, "cuota": cuota, "ret_pct": ret, "ret": reti,
        "total": total, "isp": p[6], "trimestre": f"{fecha[:4]}-T{q}", "descuadre": 0.0,
        "confianza": conf, "estado": estado, "archivo": archivo,
        "enlace": f"https://drive.google.com/file/d/EJEMPLO-{num}/view",
        "recibida": fecha, "id_email": f"18c{abs(hash(num)) % 10**10:010d}"[:13],
        "revisado": revisado, "notas": nota,
    }


FACTURAS = [fila(r) for r in FACTURAS_RAW]
# ID de email estable (hash() cambia entre ejecuciones): uno determinista.
for i, f in enumerate(FACTURAS):
    f["id_email"] = f"19a{(i * 7919 + 104729) % 10**10:010d}"

# ══════════════════════════════════════════════════════════
#  1 · Hoja de cálculo
# ══════════════════════════════════════════════════════════
INK = "161326"
VIOLET = "6A3DF0"
TEAL = "0F9D8A"
F_INPUT = PatternFill("solid", fgColor="FFF4CC")   # lo escribe una persona
F_MAKE = PatternFill("solid", fgColor="E8F0FE")    # lo escribe Make
F_CALC = PatternFill("solid", fgColor="F1F3F4")    # fórmula: no tocar
F_HEAD = PatternFill("solid", fgColor=INK)
F_TOTAL = PatternFill("solid", fgColor="E7F6F3")
WHITE_B = Font(bold=True, color="FFFFFF")
BOLD = Font(bold=True)
H1 = Font(bold=True, size=16, color=INK)
H2 = Font(bold=True, size=12, color=VIOLET)
THIN = Side(style="thin", color="D8D5E6")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
EUR = '#,##0.00 "€"'
PCT_PTS = '0" %"'
PCT = "0%"

REG_COLS = [
    # (cabecera, clave, ancho, quién lo rellena, formato)
    ("Fecha factura", "fecha", 13, "make", "yyyy-mm-dd"),
    ("Proveedor", "proveedor", 24, "make", None),
    ("NIF proveedor", "nif", 14, "make", None),
    ("Nº factura", "numero", 14, "make", None),
    ("Concepto", "concepto", 38, "make", None),
    ("Categoría", "categoria", 22, "make", None),
    ("Base imponible", "base", 14, "make", EUR),
    ("Tipo IVA", "tipo", 9, "make", PCT_PTS),
    ("Cuota IVA", "cuota", 12, "make", EUR),
    ("Retención %", "ret_pct", 11, "make", PCT_PTS),
    ("Retención importe", "ret", 13, "make", EUR),
    ("Total", "total", 12, "make", EUR),
    ("ISP", "isp", 6, "make", None),
    ("Trimestre", "trimestre", 10, "make", None),
    ("Descuadre", "descuadre", 10, "make", EUR),
    ("Confianza IA", "confianza", 11, "make", PCT),
    ("Estado", "estado", 10, "make", None),
    ("Archivo", "archivo", 46, "make", None),
    ("Enlace", "enlace", 30, "make", None),
    ("Recibida", "recibida", 12, "make", "yyyy-mm-dd"),
    ("ID email", "id_email", 15, "make", None),
    ("Revisado", "revisado", 10, "human", None),
    ("Notas", "notas", 44, "human", None),
]
COL = {c[1]: get_column_letter(i + 1) for i, c in enumerate(REG_COLS)}
LAST = 1000  # filas cubiertas por fórmulas y validaciones


def rng(key: str) -> str:
    return f"Registro!${COL[key]}$2:${COL[key]}${LAST}"


def head_row(ws, row, labels, widths=None):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=i + 1, value=lab)
        c.fill = F_HEAD
        c.font = WHITE_B
        c.alignment = Alignment(vertical="center", wrap_text=True)
        c.border = BOX
        if widths:
            ws.column_dimensions[get_column_letter(i + 1)].width = widths[i]
    ws.row_dimensions[row].height = 30


def build_xlsx() -> Path:
    from datetime import date

    wb = Workbook()

    # ── Instrucciones ────────────────────────────────────
    ws = wb.active
    ws.title = "Instrucciones"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 110
    lines = [
        ("Registro de facturas recibidas · Lumen Consultoría Remota, S.L. (EJEMPLO FICTICIO)", H1),
        ("45 MIN CHALLENGE · Automatiza tu administración · ActiveXRemote", Font(italic=True, color="6C6880")),
        ("", None),
        ("Cómo se usa", H2),
        ("1. Sube este archivo a Google Drive › carpeta «Administración» y ábrelo con Hojas de cálculo de Google (Archivo › Guardar como Hojas de cálculo de Google).", None),
        ("2. Borra las filas de ejemplo de la pestaña «Registro» (deja la fila 1 de cabeceras) cuando hayas terminado la prueba. No cambies el nombre de las pestañas ni el orden de las columnas: Make escribe por posición.", None),
        ("3. Rellena «Supuestos»: tu empresa, tu NIF, el email de tu gestoría, tus proveedores habituales y los umbrales del robot.", None),
        ("4. Make añade una fila por factura en «Registro» (columnas A–U). Tú solo rellenas «Revisado» y «Notas».", None),
        ("5. Cada lunes: abre «Control». Todo lo que no esté a cero se revisa antes de enviar nada a la gestoría.", None),
        ("6. Al cerrar el trimestre: «Resumen trimestral» y «Por categoría» te dan las cifras para preparar la reunión con la gestoría.", None),
        ("", None),
        ("Código de colores", H2),
        ("Amarillo: lo escribe una persona (supuestos, Revisado, Notas).", None),
        ("Azul: lo escribe Make desde la factura (no lo edites salvo para corregir un error de lectura, y déjalo anotado).", None),
        ("Gris: fórmula. No la toques: si la rompes, cópiala de la fila de arriba.", None),
        ("", None),
        ("Configuración regional", H2),
        ("En Google Sheets: Archivo › Configuración › Configuración regional = España. Así «59,29» se entiende como número. Haz una prueba: los importes que llegan de Make deben quedar alineados a la derecha. Si quedan a la izquierda, han llegado como texto (ver SOP, sección Errores).", None),
        ("", None),
        ("Aviso", H2),
        ("Las cifras del resumen son orientativas para preparar el trabajo con tu gestoría: no son la liquidación de ningún modelo (303, 111, 349…). Tipos de IVA, retenciones, inversión del sujeto pasivo y cuentas contables deben confirmarse con un profesional. Todos los nombres, NIF e importes de este archivo son ficticios.", Font(color="B3261E")),
    ]
    for i, (txt, font) in enumerate(lines, start=2):
        c = ws.cell(row=i, column=2, value=txt)
        c.alignment = Alignment(wrap_text=True, vertical="top")
        if font:
            c.font = font
        if txt.startswith("Amarillo"):
            c.fill = F_INPUT
        elif txt.startswith("Azul"):
            c.fill = F_MAKE
        elif txt.startswith("Gris"):
            c.fill = F_CALC

    # ── Supuestos ────────────────────────────────────────
    sp = wb.create_sheet("Supuestos")
    sp.sheet_view.showGridLines = False
    for col, w in zip("ABCDEFGH", [30, 16, 22, 26, 12, 12, 8, 30]):
        sp.column_dimensions[col].width = w
    sp["A1"] = "Supuestos y datos maestros"
    sp["A1"].font = H1
    datos = [
        ("Empresa", EMPRESA),
        ("NIF de la empresa", EMPRESA_NIF),
        ("Email de la gestoría", GESTORIA_EMAIL),
        ("Año del registro", 2026),
        ("Tolerancia de descuadre (€)", TOLERANCIA),
        ("Umbral de confianza IA", UMBRAL_CONFIANZA),
        ("Tipo IVA general (para ISP)", 21),
    ]
    for i, (k, v) in enumerate(datos, start=3):
        sp.cell(row=i, column=1, value=k).font = BOLD
        c = sp.cell(row=i, column=2, value=v)
        c.fill = F_INPUT
        c.border = BOX
    sp["B7"].number_format = EUR
    sp["B8"].number_format = PCT
    sp["B9"].number_format = PCT_PTS
    # B3..B9 → nombres usados en otras pestañas
    sp["A11"] = "Categorías de gasto"
    sp["A11"].font = H2
    head_row(sp, 12, ["Categoría", "Cuenta PGC orientativa"], None)
    for i, (cat, cta) in enumerate(CATEGORIAS, start=13):
        sp.cell(row=i, column=1, value=cat).fill = F_INPUT
        sp.cell(row=i, column=2, value=cta).fill = F_INPUT
    CAT_FIRST, CAT_LAST = 13, 13 + len(CATEGORIAS) - 1
    sp.cell(row=CAT_LAST + 1, column=1, value="Cuentas del Plan General Contable: orientativas, confírmalas con tu gestoría.").font = Font(italic=True, size=9, color="6C6880")

    pr0 = CAT_LAST + 3
    sp.cell(row=pr0, column=1, value="Proveedores habituales").font = H2
    head_row(sp, pr0 + 1, ["Proveedor", "NIF", "Alias de archivo", "Categoría", "IVA habitual", "Retención", "ISP", "Email remitente"], None)
    for i, p in enumerate(PROVEEDORES, start=pr0 + 2):
        for j, v in enumerate(p, start=1):
            c = sp.cell(row=i, column=j, value=v)
            c.fill = F_INPUT
            c.border = BOX
            if j in (5, 6):
                c.number_format = PCT_PTS
    PRV_FIRST = pr0 + 2
    PRV_LAST = PRV_FIRST + 40  # hueco para añadir proveedores
    for i in range(PRV_FIRST + len(PROVEEDORES), PRV_LAST + 1):
        for j in range(1, 9):
            sp.cell(row=i, column=j).fill = F_INPUT
            sp.cell(row=i, column=j).border = BOX
    dv_cat_sp = DataValidation(type="list", formula1=f"=$A${CAT_FIRST}:$A${CAT_LAST}", allow_blank=True)
    dv_isp_sp = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    sp.add_data_validation(dv_cat_sp)
    sp.add_data_validation(dv_isp_sp)
    dv_cat_sp.add(f"D{PRV_FIRST}:D{PRV_LAST}")
    dv_isp_sp.add(f"G{PRV_FIRST}:G{PRV_LAST}")

    TOL = "Supuestos!$B$7"
    UMB = "Supuestos!$B$8"
    IVA_GEN = "Supuestos!$B$9"
    ANIO = "Supuestos!$B$6"
    CATS = f"Supuestos!$A${CAT_FIRST}:$A${CAT_LAST}"
    NIFS = f"Supuestos!$B${PRV_FIRST}:$B${PRV_LAST}"

    # ── Registro ─────────────────────────────────────────
    rg = wb.create_sheet("Registro")
    head_row(rg, 1, [c[0] for c in REG_COLS], [c[2] for c in REG_COLS])
    rg.freeze_panes = "C2"
    for r, f in enumerate(FACTURAS, start=2):
        for j, (_, key, _, who, fmt) in enumerate(REG_COLS, start=1):
            v = f[key]
            if key in ("fecha", "recibida"):
                v = date.fromisoformat(v)
            c = rg.cell(row=r, column=j, value=v)
            c.fill = F_MAKE if who == "make" else F_INPUT
            c.border = BOX
            if fmt:
                c.number_format = fmt
            if key == "enlace":
                c.hyperlink = f["enlace"]
                c.font = Font(color="1A73E8", underline="single")
    rg.auto_filter.ref = f"A1:{get_column_letter(len(REG_COLS))}{LAST}"
    dv_rev = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    dv_isp = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    dv_est = DataValidation(type="list", formula1='"Lista,REVISAR"', allow_blank=True)
    dv_cat = DataValidation(type="list", formula1=f"={CATS}", allow_blank=True)
    dv_iva = DataValidation(type="list", formula1='"0,4,10,21"', allow_blank=True)
    for dv in (dv_rev, dv_isp, dv_est, dv_cat, dv_iva):
        rg.add_data_validation(dv)
    dv_rev.add(f"{COL['revisado']}2:{COL['revisado']}{LAST}")
    dv_isp.add(f"{COL['isp']}2:{COL['isp']}{LAST}")
    dv_est.add(f"{COL['estado']}2:{COL['estado']}{LAST}")
    dv_cat.add(f"{COL['categoria']}2:{COL['categoria']}{LAST}")
    dv_iva.add(f"{COL['tipo']}2:{COL['tipo']}{LAST}")
    red = PatternFill("solid", fgColor="FDECEA")
    rg.conditional_formatting.add(
        f"{COL['estado']}2:{COL['estado']}{LAST}",
        CellIsRule(operator="equal", formula=['"REVISAR"'], fill=red, font=Font(bold=True, color="B3261E")),
    )
    rg.conditional_formatting.add(
        f"{COL['revisado']}2:{COL['revisado']}{LAST}",
        FormulaRule(formula=[f'AND($A2<>"",${COL["revisado"]}2<>"Sí")'], fill=PatternFill("solid", fgColor="FFE3B3")),
    )

    # ── Control ──────────────────────────────────────────
    ct = wb.create_sheet("Control")
    ct.sheet_view.showGridLines = False
    ct.column_dimensions["A"].width = 52
    ct.column_dimensions["B"].width = 14
    ct.column_dimensions["C"].width = 70
    ct["A1"] = "Control semanal · todo a cero antes de enviar a la gestoría"
    ct["A1"].font = H1
    head_row(ct, 3, ["Comprobación", "Resultado", "Qué hacer si no es 0"], None)
    D = rng("fecha")
    checks = [
        ("Facturas en el registro", f"=COUNT({D})", "Es solo el contador: no tiene que ser 0."),
        ("Pendientes de visto bueno (Revisado ≠ Sí)", f'=COUNTIFS({D},"<>",{rng("revisado")},"<>Sí")', "Abre el PDF desde «Enlace», comprueba los importes y marca Sí."),
        ("En estado REVISAR (la IA no estaba segura)", f'=COUNTIF({rng("estado")},"REVISAR")', "Corrige los datos a mano mirando el PDF y anota qué cambiaste en «Notas»."),
        ("Con descuadre mayor que la tolerancia", f"=SUMPRODUCT(--(ABS({rng('descuadre')})>{TOL}))", "Base + IVA − retención no da el total: revisa la lectura o pide factura corregida."),
        ("Confianza de la IA por debajo del umbral", f'=COUNTIFS({D},"<>",{rng("confianza")},"<"&{UMB})', "Suelen ser escaneos o tickets: revísalos uno a uno."),
        ("Posibles duplicados (mismo NIF y nº de factura)", f'=SUMPRODUCT(({rng("numero")}<>"")*(COUNTIFS({rng("nif")},{rng("nif")},{rng("numero")},{rng("numero")})>1))', "Filtra por nº de factura y borra la fila repetida (y el PDF repetido en Drive)."),
        ("Proveedores que no están en Supuestos", f'=SUMPRODUCT(({rng("nif")}<>"")*(COUNTIF({NIFS},{rng("nif")})=0))', "Proveedor nuevo: añádelo a «Supuestos» con su categoría y su IVA habitual."),
        ("Facturas sin NIF del proveedor", f'=COUNTIFS({D},"<>",{rng("nif")},"")', "Una factura completa debe llevar NIF: pídesela corregida al proveedor."),
        ("Categorías fuera de la lista", f'=SUMPRODUCT(({rng("categoria")}<>"")*(COUNTIF({CATS},{rng("categoria")})=0))', "Cambia la categoría por una de «Supuestos»."),
    ]
    for i, (lab, fml, fix) in enumerate(checks, start=4):
        ct.cell(row=i, column=1, value=lab).border = BOX
        c = ct.cell(row=i, column=2, value=fml)
        c.fill = F_CALC
        c.border = BOX
        c.font = BOLD
        c.alignment = Alignment(horizontal="center")
        ct.cell(row=i, column=3, value=fix).border = BOX
        ct.cell(row=i, column=3).alignment = Alignment(wrap_text=True)
    for i in range(5, 4 + len(checks)):
        ct.conditional_formatting.add(f"B{i}", CellIsRule(operator="greaterThan", formula=["0"], fill=red, font=Font(bold=True, color="B3261E")))
        ct.conditional_formatting.add(f"B{i}", CellIsRule(operator="equal", formula=["0"], fill=F_TOTAL, font=Font(bold=True, color="0B7A6B")))
    ct.cell(row=15, column=1, value="Semáforo general").font = BOLD
    ct["B15"] = f'=IF(SUM(B5:B{3 + len(checks)})=0,"LISTO","REVISAR")'
    ct["B15"].fill = F_CALC
    ct["B15"].font = Font(bold=True, size=13)
    ct["B15"].alignment = Alignment(horizontal="center")
    ct.conditional_formatting.add("B15", CellIsRule(operator="equal", formula=['"LISTO"'], fill=F_TOTAL))
    ct.conditional_formatting.add("B15", CellIsRule(operator="equal", formula=['"REVISAR"'], fill=red))

    # ── Resumen trimestral ───────────────────────────────
    rs = wb.create_sheet("Resumen trimestral")
    rs.sheet_view.showGridLines = False
    rs["A1"] = "Resumen trimestral de facturas recibidas (orientativo)"
    rs["A1"].font = H1
    rs["A2"] = "Para preparar la reunión con la gestoría. No es la liquidación de ningún modelo: confírmalo con un profesional."
    rs["A2"].font = Font(italic=True, color="B3261E")
    hdr = ["Trimestre", "Nº facturas", "Base total", "Base con IVA soportado", "Cuota IVA soportado", "Base ISP (sin IVA en factura)", "IVA ISP a autoliquidar (orient.)", "Retenciones practicadas (111)", "Total pagado"]
    head_row(rs, 4, hdr, [14, 12, 15, 18, 17, 18, 18, 18, 15])
    N, G, I, K, L, M = rng("trimestre"), rng("base"), rng("cuota"), rng("ret"), rng("total"), rng("isp")
    for qi in range(4):
        r = 5 + qi
        rs.cell(row=r, column=1, value=f'={ANIO}&"-T{qi + 1}"')
        a = f"$A{r}"
        rs.cell(row=r, column=2, value=f"=COUNTIF({N},{a})")
        rs.cell(row=r, column=3, value=f"=SUMIFS({G},{N},{a})")
        rs.cell(row=r, column=4, value=f'=SUMIFS({G},{N},{a},{M},"No")')
        rs.cell(row=r, column=5, value=f"=SUMIFS({I},{N},{a})")
        rs.cell(row=r, column=6, value=f'=SUMIFS({G},{N},{a},{M},"Sí")')
        rs.cell(row=r, column=7, value=f"=ROUND(F{r}*{IVA_GEN}/100,2)")
        rs.cell(row=r, column=8, value=f"=SUMIFS({K},{N},{a})")
        rs.cell(row=r, column=9, value=f"=SUMIFS({L},{N},{a})")
        for j in range(1, 10):
            c = rs.cell(row=r, column=j)
            c.fill = F_CALC
            c.border = BOX
            if j >= 3:
                c.number_format = EUR
    rs.cell(row=9, column=1, value="Total año")
    rs.cell(row=9, column=2, value="=SUM(B5:B8)")
    for j in range(3, 10):
        col = get_column_letter(j)
        rs.cell(row=9, column=j, value=f"=SUM({col}5:{col}8)").number_format = EUR
    for j in range(1, 10):
        c = rs.cell(row=9, column=j)
        c.fill = F_TOTAL
        c.font = BOLD
        c.border = BOX
    rs["A11"] = "Cómo se lee"
    rs["A11"].font = H2
    notas = [
        "Base con IVA soportado + Cuota IVA soportado: lo que tu gestoría revisará como IVA deducible (si los gastos están afectos a la actividad).",
        "Base ISP: facturas de proveedores de la UE sin IVA (inversión del sujeto pasivo). Se autoliquida y, normalmente, también se deduce; además suele declararse en el modelo 349.",
        "Retenciones practicadas: lo que retuviste a profesionales (p. ej. 15 %) y se ingresa en el modelo 111.",
        "Plazos y modelos: consulta el calendario del contribuyente de la Agencia Tributaria (sede.agenciatributaria.gob.es).",
    ]
    for i, t in enumerate(notas, start=12):
        rs.cell(row=i, column=1, value="· " + t).alignment = Alignment(wrap_text=False)

    # ── Por categoría ────────────────────────────────────
    pc = wb.create_sheet("Por categoría")
    pc.sheet_view.showGridLines = False
    pc["A1"] = "Base imponible por categoría y trimestre"
    pc["A1"].font = H1
    head_row(pc, 3, ["Categoría", "T1", "T2", "T3", "T4", "Total año", "% del gasto"], [26, 13, 13, 13, 13, 14, 12])
    F = rng("categoria")
    for i in range(len(CATEGORIAS)):
        r = 4 + i
        pc.cell(row=r, column=1, value=f"=Supuestos!A{CAT_FIRST + i}")
        for qi in range(4):
            pc.cell(row=r, column=2 + qi, value=f'=SUMIFS({G},{F},$A{r},{N},{ANIO}&"-T{qi + 1}")').number_format = EUR
        pc.cell(row=r, column=6, value=f"=SUM(B{r}:E{r})").number_format = EUR
        pc.cell(row=r, column=7, value=f"=IF($F${4 + len(CATEGORIAS)}=0,0,F{r}/$F${4 + len(CATEGORIAS)})").number_format = "0.0%"
        for j in range(1, 8):
            pc.cell(row=r, column=j).fill = F_CALC
            pc.cell(row=r, column=j).border = BOX
    tr = 4 + len(CATEGORIAS)
    pc.cell(row=tr, column=1, value="Total")
    for j in range(2, 7):
        col = get_column_letter(j)
        pc.cell(row=tr, column=j, value=f"=SUM({col}4:{col}{tr - 1})").number_format = EUR
    pc.cell(row=tr, column=7, value=f"=SUM(G4:G{tr - 1})").number_format = "0.0%"
    for j in range(1, 8):
        c = pc.cell(row=tr, column=j)
        c.fill = F_TOTAL
        c.font = BOLD
        c.border = BOX

    # ── Ahorro y escenarios ──────────────────────────────
    es = wb.create_sheet("Ahorro y escenarios")
    es.sheet_view.showGridLines = False
    es["A1"] = "¿Compensa? Tiempo ahorrado y plan de Make necesario"
    es["A1"].font = H1
    es["A2"] = "Celdas amarillas: cámbialas por tus cifras. Precios de herramientas: compruébalos en sus páginas de precios (comprobados el 2026-12-02)."
    es["A2"].font = Font(italic=True, color="6C6880")
    head_row(es, 4, ["Supuesto", "Hoy", "Crece", "Escala"], [46, 14, 14, 14])
    filas = [
        ("Facturas recibidas al mes", [45, 120, 300], None, True),
        ("Minutos por factura a mano (abrir, renombrar, archivar, apuntar)", [6, 6, 6], None, True),
        ("Minutos por factura con el sistema (visto bueno)", [1, 1, 1], None, True),
        ("Coste de tu hora (€)", [35, 35, 35], EUR, True),
        ("Créditos de Make por factura (módulos del escenario A)", [8, 8, 8], None, True),
        ("Ejecuciones programadas al mes (disparador)", [22, 66, 180], None, True),
        ("Coste de IA por factura (€, estimado)", [0.005, 0.005, 0.005], '0.000 "€"', True),
        ("Cuota de Make al mes (€; 0 si plan Free)", [0, 9, 9], EUR, True),
    ]
    for i, (lab, vals, fmt, inp) in enumerate(filas, start=5):
        es.cell(row=i, column=1, value=lab).border = BOX
        for j, v in enumerate(vals, start=2):
            c = es.cell(row=i, column=j, value=v)
            c.fill = F_INPUT
            c.border = BOX
            if fmt:
                c.number_format = fmt
    calc = [
        ("Horas ahorradas al mes", "=ROUND({c}5*({c}6-{c}7)/60,1)", '0.0" h"'),
        ("Valor del tiempo ahorrado al mes", "={c}13*{c}8", EUR),
        ("Créditos de Make al mes", "={c}5*{c}9+{c}10", "#,##0"),
        ("Plan de Make que necesitas", '=IF({c}15<=1000,"Free (1.000)",IF({c}15<=10000,"Core (10.000)","Pro o más créditos"))', None),
        ("Coste de IA al mes", "={c}5*{c}11", EUR),
        ("Coste total de herramientas al mes", "={c}12+{c}17", EUR),
        ("Ahorro neto al mes", "={c}14-{c}18", EUR),
        ("Ahorro neto al año", "={c}19*12", EUR),
    ]
    for i, (lab, fml, fmt) in enumerate(calc, start=13):
        es.cell(row=i, column=1, value=lab).font = BOLD
        es.cell(row=i, column=1).border = BOX
        for j in range(2, 5):
            col = get_column_letter(j)
            c = es.cell(row=i, column=j, value=fml.format(c=col))
            c.fill = F_TOTAL if i >= 19 else F_CALC
            c.border = BOX
            c.font = BOLD if i >= 19 else Font()
            if fmt:
                c.number_format = fmt
    es["A22"] = "Estimación de créditos: cada módulo que procesa un paquete gasta 1 crédito (ver help.make.com/credits). Mide el consumo real en Make › Organización › Uso tras la primera semana."
    es["A22"].font = Font(italic=True, size=9, color="6C6880")

    # ── Dashboard ────────────────────────────────────────
    db = wb.create_sheet("Dashboard")
    db.sheet_view.showGridLines = False
    db["A1"] = "Dashboard · facturas recibidas"
    db["A1"].font = H1
    kpis = [
        ("Gasto total del año (total pagado)", "='Resumen trimestral'!I9", EUR),
        ("IVA soportado del año", "='Resumen trimestral'!E9", EUR),
        ("Retenciones a ingresar (111) del año", "='Resumen trimestral'!H9", EUR),
        ("Facturas pendientes de visto bueno", "=Control!B5", "0"),
        ("% de facturas leídas sin intervención", f'=IF(Control!B4=0,0,COUNTIF({rng("estado")},"Lista")/Control!B4)', PCT),
        ("Semáforo", "=Control!B15", None),
    ]
    db.column_dimensions["A"].width = 40
    db.column_dimensions["B"].width = 18
    for i, (lab, fml, fmt) in enumerate(kpis, start=3):
        db.cell(row=i, column=1, value=lab).font = BOLD
        c = db.cell(row=i, column=2, value=fml)
        c.fill = F_CALC
        c.font = Font(bold=True, size=13)
        c.border = BOX
        if fmt:
            c.number_format = fmt
    ch = BarChart()
    ch.type = "col"
    ch.title = "Base imponible por trimestre"
    ch.y_axis.title = "€"
    ch.add_data(Reference(rs, min_col=3, min_row=4, max_row=8), titles_from_data=True)
    ch.add_data(Reference(rs, min_col=5, min_row=4, max_row=8), titles_from_data=True)
    ch.set_categories(Reference(rs, min_col=1, min_row=5, max_row=8))
    ch.height, ch.width = 8, 16
    db.add_chart(ch, "D3")
    ch2 = BarChart()
    ch2.type = "bar"
    ch2.title = "Gasto del año por categoría (base)"
    ch2.add_data(Reference(pc, min_col=6, min_row=3, max_row=3 + len(CATEGORIAS)), titles_from_data=True)
    ch2.set_categories(Reference(pc, min_col=1, min_row=4, max_row=3 + len(CATEGORIAS)))
    ch2.legend = None
    ch2.height, ch2.width = 9, 16
    db.add_chart(ch2, "D20")

    wb.move_sheet("Dashboard", offset=-(len(wb.sheetnames) - 2))
    path = OUT / "registro-facturas-lumen-2026.xlsx"
    wb.save(path)
    return path


# ══════════════════════════════════════════════════════════
#  2 · Prompt, esquema y llamada a la API
# ══════════════════════════════════════════════════════════
SYSTEM_PROMPT = f"""Eres el asistente de administración de {EMPRESA} (NIF {EMPRESA_NIF}).
Recibes UN documento PDF que ha llegado por email como posible factura de un proveedor.
Tu único trabajo es leerlo y devolver un JSON que cumpla el esquema. No escribas nada más.

Reglas:
1. Copia los datos tal como aparecen en el documento. Nunca inventes ni completes un dato que no esté: usa null.
2. Importes en euros, con punto decimal y dos decimales (1234.50), sin símbolo de moneda ni separador de miles.
3. Fechas en formato AAAA-MM-DD. Si el documento usa DD/MM/AAAA, conviértela.
4. es_factura = true solo si es una factura completa o simplificada (o una rectificativa). Proformas, presupuestos, albaranes, confirmaciones de pedido, recibos sin datos fiscales, newsletters y contratos: false.
5. NIF del proveedor sin espacios ni guiones, en mayúsculas. Si es de otro país de la UE, con el prefijo del NIF-IVA (IE…, DE…). Nunca devuelvas el NIF {EMPRESA_NIF}: ése es el cliente, no el proveedor.
6. Si hay varios tipos de IVA, una entrada por tipo en lineas_iva; base_imponible y cuota_iva son la suma de todas las líneas y tipo_iva es null.
7. Retención de IRPF: si la factura la aplica, retencion_porcentaje (p. ej. 15) y retencion_importe; si no, 0 y 0.
8. inversion_sujeto_pasivo = true si el documento dice «inversión del sujeto pasivo», «reverse charge», «autoliquidación» o es de un proveedor de la UE sin IVA repercutido.
9. total = el importe a pagar que figura en el documento.
10. categoria: elige UNA de esta lista: {" | ".join(CAT_NAMES)}.
11. alias_archivo: nombre comercial del proveedor en minúsculas, sin tildes ni eñes, palabras unidas por guiones, máximo 30 caracteres (p. ej. «coral-coworking»).
12. confianza: de 0 a 1. Baja de 0.85 si el PDF está escaneado, borroso o cortado, o si algún dato no cuadra.
13. avisos: lista corta de problemas (falta el NIF, la suma no cuadra, varios tipos de IVA, es una proforma…). Lista vacía si no hay ninguno."""

USER_PROMPT = "Extrae los datos de esta factura. Nombre del adjunto: {{3.fileName}}. Remitente: {{1.from.address}}."

SCHEMA = {
    "type": "object",
    "properties": {
        "es_factura": {"type": "boolean"},
        "tipo_documento": {"type": "string", "enum": ["factura", "factura_simplificada", "rectificativa", "proforma", "presupuesto", "recibo", "otro"]},
        "proveedor_nombre": {"type": ["string", "null"]},
        "proveedor_nif": {"type": ["string", "null"]},
        "numero_factura": {"type": ["string", "null"]},
        "fecha_factura": {"type": ["string", "null"], "description": "AAAA-MM-DD"},
        "concepto": {"type": ["string", "null"], "description": "Resumen en menos de 60 caracteres"},
        "categoria": {"type": "string", "enum": CAT_NAMES},
        "base_imponible": {"type": ["number", "null"]},
        "tipo_iva": {"type": ["number", "null"], "description": "21, 10, 4 o 0; null si hay varios"},
        "cuota_iva": {"type": ["number", "null"]},
        "lineas_iva": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {"base": {"type": "number"}, "tipo": {"type": "number"}, "cuota": {"type": "number"}},
                "required": ["base", "tipo", "cuota"],
            },
        },
        "retencion_porcentaje": {"type": "number"},
        "retencion_importe": {"type": "number"},
        "total": {"type": ["number", "null"]},
        "moneda": {"type": "string"},
        "inversion_sujeto_pasivo": {"type": "boolean"},
        "alias_archivo": {"type": "string"},
        "confianza": {"type": "number"},
        "avisos": {"type": "array", "items": {"type": "string"}},
    },
    "required": [
        "es_factura", "tipo_documento", "proveedor_nombre", "proveedor_nif", "numero_factura", "fecha_factura",
        "categoria", "base_imponible", "cuota_iva", "lineas_iva", "retencion_porcentaje", "retencion_importe",
        "total", "inversion_sujeto_pasivo", "alias_archivo", "confianza", "avisos",
    ],
}

API_BODY = {
    "systemInstruction": {"parts": [{"text": "«pega aquí el prompt de sistema»"}]},
    "contents": [
        {
            "role": "user",
            "parts": [
                {"inlineData": {"mimeType": "application/pdf", "data": "{{base64(3.data)}}"}},
                {"text": USER_PROMPT},
            ],
        }
    ],
    "generationConfig": {"temperature": 0, "responseMimeType": "application/json", "responseJsonSchema": "«pega aquí el esquema»"},
}

# Lo que debe devolver la IA con cada PDF de prueba (ver facturas-de-prueba.zip).
TESTS = [
    {
        "file": "prueba-01-factura-normal.pdf",
        "expect": {"es_factura": True, "proveedor_nif": "B00000033", "numero_factura": "PO-5602", "fecha_factura": "2026-12-02", "base_imponible": 52.00, "tipo_iva": 21, "cuota_iva": 10.92, "retencion_importe": 0, "total": 62.92, "inversion_sujeto_pasivo": False, "alias_archivo": "papeleria-ondas"},
        "route": "Lista → T4",
    },
    {
        "file": "prueba-02-factura-con-retencion.pdf",
        "expect": {"es_factura": True, "proveedor_nif": "00000000T", "numero_factura": "2026-041", "base_imponible": 400.00, "tipo_iva": 21, "cuota_iva": 84.00, "retencion_porcentaje": 15, "retencion_importe": 60.00, "total": 424.00},
        "route": "Lista → T4 (retención → modelo 111)",
    },
    {
        "file": "prueba-03-factura-intracomunitaria.pdf",
        "expect": {"es_factura": True, "proveedor_nif": "IE0000000AA", "numero_factura": "INV-4730", "base_imponible": 120.00, "tipo_iva": 0, "cuota_iva": 0, "total": 120.00, "inversion_sujeto_pasivo": True, "categoria": "Software y SaaS"},
        "route": "Lista → T4 (ISP)",
    },
    {
        "file": "prueba-04-dos-tipos-iva.pdf",
        "expect": {"es_factura": True, "numero_factura": "VR-78040", "tipo_iva": None, "lineas_iva": [{"base": 80.00, "tipo": 10, "cuota": 8.00}, {"base": 20.00, "tipo": 21, "cuota": 4.20}], "base_imponible": 100.00, "cuota_iva": 12.20, "total": 112.20},
        "route": "REVISAR (varios tipos de IVA: se registra en dos filas a mano)",
    },
    {
        "file": "prueba-05-proforma.pdf",
        "expect": {"es_factura": False, "tipo_documento": "proforma"},
        "route": "REVISAR (no es una factura: no se contabiliza)",
    },
]


def build_prompt_md() -> Path:
    body = json.dumps(API_BODY, ensure_ascii=False, indent=2)
    schema = json.dumps(SCHEMA, ensure_ascii=False, indent=2)
    tests = "\n".join(
        f"### {t['file']}\nRuta esperada: **{t['route']}**\n\n```json\n{json.dumps(t['expect'], ensure_ascii=False, indent=2)}\n```\n" for t in TESTS
    )
    md = f"""# Prompt de extracción de facturas · Gemini + Make

45 MIN CHALLENGE · Automatiza tu administración · ActiveXRemote
Caso de ejemplo ficticio: {EMPRESA} Cambia el nombre y el NIF por los tuyos.

Este archivo tiene todo lo que necesita el módulo de IA del escenario:

1. El prompt de sistema (las reglas).
2. El esquema JSON que obliga a la IA a responder siempre con la misma forma.
3. El cuerpo de la llamada para el módulo **Google Gemini AI › Make an API call** de Make.
4. Las respuestas esperadas con los 5 PDF de prueba.

> Datos fiscales y personales: usa una clave de la API de Gemini con **facturación activada** (nivel de pago).
> En el nivel gratuito, Google indica que el contenido puede usarse para mejorar sus productos.
> Consulta los términos vigentes en https://aistudio.google.com/docs/pricing antes de enviar facturas reales.

---

## 1 · Prompt de sistema

```text
{SYSTEM_PROMPT}
```

## 2 · Esquema JSON (responseJsonSchema)

```json
{schema}
```

## 3 · Llamada en Make (Google Gemini AI › Make an API call)

- **URL:** `/v1beta/models/gemini-4-hydrogen:generateContent`
  (si en AI Studio usas otro modelo, cambia solo el nombre entre `models/` y `:generateContent`)
- **Method:** POST
- **Headers:** `Content-Type: application/json` (la clave la añade la conexión de Make)
- **Body:** el JSON de abajo, sustituyendo los dos textos «pega aquí…» por el prompt de sistema
  (como cadena JSON, con los saltos de línea escapados) y por el esquema del apartado 2.

```json
{body}
```

Mapeo de pastillas (los números dependen del orden de tus módulos):
- `1.` Gmail › Watch emails · `2.` Gmail › List email attachments and media · `3.` Iterator (un adjunto)
- `3.data` es el binario del PDF: «Return media or attachment file data» tiene que estar en **Yes** en el módulo 2.

Después, **JSON › Parse JSON** con:

```text
{{{{4.body.candidates[1].content.parts[1].text}}}}
```

Ojo: en Make los arrays empiezan en **1**, no en 0.
Pulsa «Generate» en «Data structure» y pega una de las respuestas esperadas de abajo para que Make cree la estructura.

## 4 · Condiciones del router

Ruta **Lista** (todas deben cumplirse):
- `es_factura` = true
- `confianza` ≥ {UMBRAL_CONFIANZA}
- `length(lineas_iva)` ≤ 1
- `abs(base_imponible + cuota_iva - retencion_importe - total)` ≤ {TOLERANCIA}
- `proveedor_nif` existe y no es {EMPRESA_NIF}

Ruta **REVISAR**: marcada como *fallback* (se ejecuta si la otra no se cumple).

## 5 · Respuestas esperadas con los PDF de prueba

Solo se muestran los campos que importan. Si tu prueba no coincide, ajusta el prompt (regla por regla) y vuelve a probar en AI Studio antes de tocar Make.

{tests}

## 6 · Cómo probar el prompt sin Make (5 minutos)

1. Abre https://aistudio.google.com y crea un chat nuevo.
2. Pega el prompt de sistema en «System instructions».
3. En la configuración de la derecha activa «Structured output» y pega el esquema.
4. Temperatura: 0.
5. Arrastra `prueba-01-factura-normal.pdf` y escribe: «Extrae los datos de esta factura.»
6. Compara la respuesta con el apartado 5. Repite con las cinco.

## 7 · Versión para otras IA

El mismo prompt y el mismo esquema funcionan con la API de OpenAI (Structured Outputs) o con la de Claude
(herramienta con `input_schema`). Cambia solo el módulo de Make y la ruta de la respuesta en Parse JSON.

---
Ejemplo ficticio con fines formativos. Los tipos de IVA, retenciones e inversión del sujeto pasivo deben confirmarse con tu gestoría.
"""
    path = OUT / "prompt-extraccion-facturas.md"
    path.write_text(md, encoding="utf-8")
    return path


# ══════════════════════════════════════════════════════════
#  3 · Facturas de prueba (PDF ficticios)
# ══════════════════════════════════════════════════════════
def eur(x: float) -> str:
    s = f"{x:,.2f}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".") + " €"


def invoice_pdf(*, title, prov_name, prov_nif, prov_dir, number, date_es, lines, vat_lines, ret_pct=0,
                isp=False, proforma=False, foreign=False, accent=(0.16, 0.12, 0.44)) -> bytes:
    buf = io.BytesIO()
    c = rl_canvas.Canvas(buf, pagesize=A4)
    W, H = A4
    c.setTitle(f"{title} {number}")
    c.setFillColorRGB(*accent)
    c.rect(0, H - 34 * mm, W, 34 * mm, fill=1, stroke=0)
    c.setFillColorRGB(1, 1, 1)
    c.setFont("Helvetica-Bold", 20)
    c.drawString(18 * mm, H - 20 * mm, prov_name)
    c.setFont("Helvetica", 9)
    c.drawString(18 * mm, H - 27 * mm, f"{'VAT No.' if foreign else 'NIF'} {prov_nif} · {prov_dir}")
    c.setFont("Helvetica-Bold", 16)
    c.drawRightString(W - 18 * mm, H - 20 * mm, title.upper())
    c.setFillColorRGB(0.1, 0.1, 0.12)
    y = H - 48 * mm
    c.setFont("Helvetica-Bold", 10)
    c.drawString(18 * mm, y, "Cliente" if not foreign else "Bill to")
    c.drawString(120 * mm, y, ("Nº de factura" if not foreign else "Invoice No.") if not proforma else "Nº de proforma")
    c.setFont("Helvetica", 10)
    c.drawString(18 * mm, y - 5 * mm, EMPRESA)
    c.drawString(18 * mm, y - 10 * mm, f"NIF {EMPRESA_NIF}" if not foreign else f"VAT No. ES{EMPRESA_NIF}")
    c.drawString(18 * mm, y - 15 * mm, EMPRESA_DIR)
    c.drawString(120 * mm, y - 5 * mm, number)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(120 * mm, y - 12 * mm, "Fecha" if not foreign else "Date")
    c.setFont("Helvetica", 10)
    c.drawString(120 * mm, y - 17 * mm, date_es)
    # Tabla de conceptos
    y -= 32 * mm
    c.setFillColorRGB(0.95, 0.94, 0.98)
    c.rect(18 * mm, y - 2 * mm, W - 36 * mm, 8 * mm, fill=1, stroke=0)
    c.setFillColorRGB(0.1, 0.1, 0.12)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(21 * mm, y + 1 * mm, "Concepto" if not foreign else "Description")
    c.drawRightString(140 * mm, y + 1 * mm, "IVA" if not foreign else "VAT")
    c.drawRightString(W - 21 * mm, y + 1 * mm, "Importe" if not foreign else "Amount")
    c.setFont("Helvetica", 9.5)
    for desc, amount, rate in lines:
        y -= 9 * mm
        c.drawString(21 * mm, y + 1 * mm, desc)
        c.drawRightString(140 * mm, y + 1 * mm, f"{rate} %")
        c.drawRightString(W - 21 * mm, y + 1 * mm, eur(amount))
        c.setStrokeColorRGB(0.88, 0.87, 0.92)
        c.line(18 * mm, y - 2 * mm, W - 18 * mm, y - 2 * mm)
    # Totales
    base = r2(sum(b for b, _ in vat_lines))
    cuota = r2(sum(r2(b * t / 100) for b, t in vat_lines))
    ret = r2(base * ret_pct / 100)
    total = r2(base + cuota - ret)
    y -= 16 * mm
    x1, x2 = 112 * mm, W - 21 * mm
    rows = []
    for b, t in vat_lines:
        rows.append((f"Base imponible al {t} %" if not foreign else "Taxable amount", eur(b)))
        rows.append((f"Cuota IVA {t} %" if not foreign else f"VAT {t} %", eur(r2(b * t / 100))))
    if ret_pct:
        rows.append((f"Retención IRPF {ret_pct} %", "−" + eur(ret)))
    for lab, val in rows:
        c.setFont("Helvetica", 9.5)
        c.drawString(x1, y, lab)
        c.drawRightString(x2, y, val)
        y -= 6 * mm
    y -= 4 * mm
    c.setFillColorRGB(*accent)
    c.rect(x1 - 3 * mm, y - 4 * mm, x2 - x1 + 6 * mm, 10 * mm, fill=1, stroke=0)
    c.setFillColorRGB(1, 1, 1)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(x1, y - 0.5 * mm, "TOTAL" if not foreign else "TOTAL DUE")
    c.drawRightString(x2, y - 0.5 * mm, eur(total))
    c.setFillColorRGB(0.1, 0.1, 0.12)
    y -= 18 * mm
    c.setFont("Helvetica", 8.5)
    notes = []
    if isp:
        notes.append("Reverse charge – VAT to be accounted for by the recipient (Art. 196 Directive 2006/112/EC).")
    if ret_pct:
        notes.append("Factura sujeta a retención de IRPF por actividad profesional.")
    if proforma:
        notes.append("DOCUMENTO PROFORMA SIN VALIDEZ FISCAL. La factura definitiva se emitirá al confirmar la reserva.")
    notes.append("Forma de pago: transferencia a ES00 0000 0000 0000 0000 0000 (cuenta ficticia).")
    notes.append("Documento de PRUEBA generado para el 45 MIN CHALLENGE de ActiveXRemote. Empresa y datos ficticios.")
    for n in notes:
        c.drawString(18 * mm, y, n)
        y -= 5 * mm
    if proforma:
        c.saveState()
        c.setFillColorRGB(0.9, 0.3, 0.2)
        c.setFont("Helvetica-Bold", 60)
        c.translate(W / 2, H / 2)
        c.rotate(30)
        c.setFillAlpha(0.15)
        c.drawCentredString(0, 0, "PROFORMA")
        c.restoreState()
    c.showPage()
    c.save()
    return buf.getvalue()


def build_test_zip() -> Path:
    docs = {
        "prueba-01-factura-normal.pdf": invoice_pdf(
            title="Factura", prov_name="Papelería Ondas, S.L.", prov_nif="B00000033", prov_dir="Av. del Port, 40 · 46023 València",
            number="PO-5602", date_es="02/12/2026", lines=[("Pack de libretas A5 (10 u.)", 24.00, 21), ("Tóner impresora láser", 28.00, 21)],
            vat_lines=[(52.00, 21)], accent=(0.06, 0.45, 0.42)),
        "prueba-02-factura-con-retencion.pdf": invoice_pdf(
            title="Factura", prov_name="Marina Costa Ruiz", prov_nif="00000000T", prov_dir="C/ Imaginària, 7 · 46002 València",
            number="2026-041", date_es="02/12/2026", lines=[("Diseño de 6 plantillas para LinkedIn", 400.00, 21)],
            vat_lines=[(400.00, 21)], ret_pct=15, accent=(0.55, 0.2, 0.45)),
        "prueba-03-factura-intracomunitaria.pdf": invoice_pdf(
            title="Invoice", prov_name="Tilo Software Ltd", prov_nif="IE0000000AA", prov_dir="1 Example Quay · Dublin, Ireland",
            number="INV-4730", date_es="02 Dec 2026", lines=[("Tilo Teams licence · 6 seats · December", 120.00, 0)],
            vat_lines=[(120.00, 0)], isp=True, foreign=True, accent=(0.12, 0.35, 0.6)),
        "prueba-04-dos-tipos-iva.pdf": invoice_pdf(
            title="Factura", prov_name="Vía Rápida Viajes, S.L.", prov_nif="B00000058", prov_dir="C/ de l'Estació, 3 · 46007 València",
            number="VR-78040", date_es="02/12/2026", lines=[("Billete tren València–Madrid (ida y vuelta)", 80.00, 10), ("Gastos de gestión", 20.00, 21)],
            vat_lines=[(80.00, 10), (20.00, 21)], accent=(0.75, 0.38, 0.05)),
        "prueba-05-proforma.pdf": invoice_pdf(
            title="Factura proforma", prov_name="Coral Coworking, S.L.", prov_nif="B00000025", prov_dir="C/ del Mar, 21 · 46003 València",
            number="PF-2027-001", date_es="02/12/2026", lines=[("Sala de reuniones · jornada completa (reserva enero)", 150.00, 21)],
            vat_lines=[(150.00, 21)], proforma=True, accent=(0.85, 0.27, 0.18)),
    }
    leeme = f"""FACTURAS DE PRUEBA · 45 MIN CHALLENGE · Automatiza tu administración

Cinco PDF FICTICIOS para probar tu sistema sin tocar facturas reales.
El cliente de todas es {EMPRESA} ({EMPRESA_NIF}), la empresa inventada del ejemplo.

Cómo se usan:
1. Envíatelas por email a la cuenta que vigila Make (una por correo, asunto «Factura …»).
2. Comprueba que el filtro de Gmail les pone la etiqueta «facturas».
3. En Make pulsa «Run once» y mira qué ruta toma cada una.

Resultado esperado:
- prueba-01-factura-normal.pdf ............ Lista · T4 · total 62,92 €
- prueba-02-factura-con-retencion.pdf ..... Lista · retención 15 % (60,00 €) · total 424,00 €
- prueba-03-factura-intracomunitaria.pdf .. Lista · inversión del sujeto pasivo · total 120,00 €
- prueba-04-dos-tipos-iva.pdf ............. REVISAR · dos tipos de IVA (10 % y 21 %) · total 112,20 €
- prueba-05-proforma.pdf .................. REVISAR · no es una factura

Las respuestas completas están en prompt-extraccion-facturas.md, apartado 5.
"""
    path = OUT / "facturas-de-prueba.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("facturas-de-prueba/LEEME.txt", leeme)
        for name, data in docs.items():
            z.writestr(f"facturas-de-prueba/{name}", data)
    return path


# ══════════════════════════════════════════════════════════
#  4 · SOP en PDF
# ══════════════════════════════════════════════════════════
def build_sop() -> Path:
    path = OUT / "sop-administracion-automatica.pdf"
    ss = getSampleStyleSheet()
    ink = colors.HexColor("#161326")
    vio = colors.HexColor("#6a3df0")
    st = {
        "h0": ParagraphStyle("h0", parent=ss["Title"], fontName="Helvetica-Bold", fontSize=22, leading=26, textColor=ink, alignment=TA_LEFT),
        "h1": ParagraphStyle("h1", parent=ss["Heading1"], fontName="Helvetica-Bold", fontSize=15, leading=19, textColor=vio, spaceBefore=10, spaceAfter=6),
        "h2": ParagraphStyle("h2", parent=ss["Heading2"], fontName="Helvetica-Bold", fontSize=11.5, leading=15, textColor=ink, spaceBefore=8, spaceAfter=4),
        "p": ParagraphStyle("p", parent=ss["BodyText"], fontName="Helvetica", fontSize=9.5, leading=13.5, textColor=ink),
        "small": ParagraphStyle("small", parent=ss["BodyText"], fontName="Helvetica", fontSize=8, leading=10.5, textColor=colors.HexColor("#6c6880")),
        "code": ParagraphStyle("code", parent=ss["Code"], fontName="Courier", fontSize=8, leading=10.5, backColor=colors.HexColor("#f4f2f9"), borderPadding=4, textColor=ink),
        "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=8.2, leading=10.5, textColor=ink),
        "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=8.2, leading=10.5, textColor=colors.white),
    }

    def P(t, s="p"):
        return Paragraph(t, st[s])

    def table(rows, widths, head=True):
        data = [[P(c, "cellb" if (head and i == 0) else "cell") for c in r] for i, r in enumerate(rows)]
        t = Table(data, colWidths=widths, repeatRows=1 if head else 0)
        style = [
            ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#d8d5e6")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 4),
            ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ]
        if head:
            style.append(("BACKGROUND", (0, 0), (-1, 0), ink))
        t.setStyle(TableStyle(style))
        return t

    def on_page(canv, doc):
        canv.saveState()
        canv.setFont("Helvetica", 7.5)
        canv.setFillColor(colors.HexColor("#6c6880"))
        canv.drawString(18 * mm, 10 * mm, "SOP · Administración automática · 45 MIN CHALLENGE · ActiveXRemote · Ejemplo ficticio")
        canv.drawRightString(A4[0] - 18 * mm, 10 * mm, f"Página {doc.page}")
        canv.restoreState()

    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=18 * mm,
                            title="SOP · Administración automática", author="ActiveXRemote")
    W = A4[0] - 36 * mm
    s = []
    s += [P("SOP · Facturas recibidas en piloto automático", "h0"),
          P(f"Procedimiento operativo de {EMPRESA} (caso de ejemplo ficticio). Versión 1.0 · comprobado el 2026-12-02.", "small"),
          Spacer(1, 8),
          P("<b>Objetivo.</b> Que cada factura de proveedor que llega por email termine, sin que nadie la toque, guardada en Drive con un nombre ordenado, "
            "leída por IA, apuntada en el registro con su base, su IVA y su retención, y comprobada. Una persona solo da el visto bueno una vez por semana."),
          P("<b>Qué no hace.</b> No paga, no envía nada a la gestoría sin revisión y no presenta impuestos. No sustituye a tu gestoría ni a tu software de facturación."),
          Spacer(1, 6)]
    s += [P("1 · Arquitectura", "h1"),
          table([
              ["Pieza", "Herramienta", "Qué hace"],
              ["Bandeja", "Gmail + filtro", "Etiqueta «facturas» a todo correo con PDF que parezca una factura."],
              ["Orquestador", "Make · escenario A", "Cada día laborable: recoge los correos etiquetados, separa los PDF, los manda a la IA, decide la ruta y archiva."],
              ["Lectura", "API de Gemini", "Devuelve un JSON con proveedor, NIF, nº, fecha, base, IVA, retención, total, ISP y confianza."],
              ["Archivo", "Google Drive", "Administración / Facturas recibidas 2026 / 2026-T1…T4 y _Revisar."],
              ["Registro", "Google Sheets", "Pestaña Registro (una fila por factura) + Control + Resumen trimestral."],
              ["Resumen", "Make · escenario B", "Lunes 9:00: borrador de email para la gestoría con la semana. Lo envía una persona."],
          ], [28 * mm, 34 * mm, W - 62 * mm])]
    s += [P("2 · Estructura de Drive", "h1"),
          P("Administración (privada; compartida solo con la gestoría como <b>Lector</b>)<br/>"
            "· Facturas recibidas 2026 › 2026-T1 · 2026-T2 · 2026-T3 · 2026-T4 · _Revisar<br/>"
            "· Facturas emitidas 2026 (las genera tu software de facturación)<br/>"
            "· registro-facturas-lumen-2026 (Hoja de cálculo de Google)", "code"),
          P("Anota el ID de cada carpeta de trimestre (lo que va después de <font face='Courier'>/folders/</font> en la URL): lo usará el módulo de Drive."),
          P("Nombre de archivo: <font face='Courier'>AAAA-MM-DD_alias-proveedor_NUMERO_TOTALEUR.pdf</font> · ejemplo: "
            "<font face='Courier'>2026-12-02_papeleria-ondas_PO-5602_62.92EUR.pdf</font>")]
    s += [P("3 · Filtro de Gmail", "h1"),
          P("Configuración › Ver todos los ajustes › Filtros y direcciones bloqueadas › Crear un filtro. En «Contiene las palabras»:"),
          P("has:attachment filename:pdf (factura OR invoice OR recibo OR fra OR \"nº factura\")", "code"),
          P("Acciones: <b>Aplicar la etiqueta: facturas</b> · <b>No enviarlo nunca a Spam</b> · <b>Aplicar el filtro a las conversaciones que coinciden</b>. "
            "Crea también la etiqueta vacía <b>procesada</b>. Truco: añade al filtro los remitentes habituales de «Supuestos» con "
            "<font face='Courier'>from:(billing@nubaria.example OR invoices@tilo.example)</font> para no depender de las palabras del asunto.")]
    s.append(PageBreak())
    s += [P("4 · Escenario A · «Facturas · leer y archivar»", "h1"),
          table([
              ["#", "Módulo", "Configuración"],
              ["1", "Gmail › Watch emails", "Filter type: Gmail filter · Query: <font face='Courier'>label:facturas -label:procesada</font> · Limit: 10 · Mark as read: No."],
              ["2", "Gmail › List email attachments and media", "Message ID: <font face='Courier'>{{1.id}}</font> · Include: Attachments · Return file data: <b>Yes</b>."],
              ["3", "Flow Control › Iterator", "Array: la lista de adjuntos del módulo 2. Filtro después: <b>Solo PDF</b> · MIME type = application/pdf."],
              ["4", "Google Gemini AI › Make an API call", "URL <font face='Courier'>/v1beta/models/gemini-4-hydrogen:generateContent</font> · POST · Body del archivo prompt-extraccion-facturas.md (PDF en base64 + prompt + esquema)."],
              ["5", "JSON › Parse JSON", "JSON string: <font face='Courier'>{{4.body.candidates[1].content.parts[1].text}}</font> · Data structure: generada con una respuesta de ejemplo."],
              ["6", "Router", "Ruta <b>Lista</b> con filtro (ver 5). Ruta <b>REVISAR</b> marcada como fallback."],
              ["7a", "Google Drive › Upload a file (Lista)", "Folder ID: <font face='Courier'>{{switch(formatDate(parseDate(5.fecha_factura; \"YYYY-MM-DD\"); \"Q\"); 1; \"ID_T1\"; 2; \"ID_T2\"; 3; \"ID_T3\"; \"ID_T4\")}}</font> · File name: fórmula del apartado 6 · Data: <font face='Courier'>{{3.data}}</font>."],
              ["8a", "Google Sheets › Add a row (Lista)", "Hoja: Registro · Table contains headers: Yes · columnas A–U (apartado 7). Estado: «Lista»."],
              ["7b/8b", "Drive + Sheets (REVISAR)", "Igual, pero carpeta _Revisar, nombre con prefijo REVISAR_ y Estado «REVISAR». Avisos de la IA en Notas."],
              ["9", "Gmail › Update email labels", "Message ID: <font face='Courier'>{{1.id}}</font> · añade «procesada» (al final de cada ruta)."],
          ], [10 * mm, 48 * mm, W - 58 * mm])]
    s += [P("5 · Filtro de la ruta Lista", "h2"),
          table([
              ["Condición", "Operador", "Valor"],
              ["5. es_factura", "Boolean › Equal to", "true"],
              ["5. confianza", "Numeric › Greater than or equal to", str(UMBRAL_CONFIANZA)],
              ["length(5.lineas_iva)", "Numeric › Less than or equal to", "1"],
              ["abs(5.base_imponible + 5.cuota_iva - 5.retencion_importe - 5.total)", "Numeric › Less than or equal to", str(TOLERANCIA)],
              ["5. proveedor_nif", "Text › Not equal to", EMPRESA_NIF],
          ], [80 * mm, 52 * mm, W - 132 * mm])]
    s += [P("6 · Fórmulas de Make", "h2"),
          P("Nombre del archivo:", "p"),
          P("{{5.fecha_factura}}_{{5.alias_archivo}}_{{replace(5.numero_factura; \"/[^A-Za-z0-9-]+/g\"; \"-\")}}_{{formatNumber(5.total; 2; \".\"; \"\")}}EUR.pdf", "code"),
          P("Trimestre (columna N):", "p"),
          P("{{substring(5.fecha_factura; 0; 4)}}-T{{formatDate(parseDate(5.fecha_factura; \"YYYY-MM-DD\"); \"Q\")}}", "code"),
          P("Descuadre (columna O):", "p"),
          P("{{5.base_imponible + 5.cuota_iva - 5.retencion_importe - 5.total}}", "code"),
          P("ISP (columna M): <font face='Courier'>{{if(5.inversion_sujeto_pasivo; \"Sí\"; \"No\")}}</font>")]
    s.append(PageBreak())
    s += [P("7 · Mapeo de columnas del registro", "h1"),
          table([["Col.", "Cabecera", "Valor en Make"]] + [
              [COL[k], h, v] for (h, k, *_), v in zip(REG_COLS[:21], [
                  "5.fecha_factura", "5.proveedor_nombre", "5.proveedor_nif", "5.numero_factura", "5.concepto", "5.categoria",
                  "5.base_imponible", "5.tipo_iva", "5.cuota_iva", "5.retencion_porcentaje", "5.retencion_importe", "5.total",
                  "if(ISP; Sí; No)", "fórmula de trimestre", "fórmula de descuadre", "5.confianza", "«Lista» o «REVISAR»",
                  "nombre del archivo", "7a.webViewLink (enlace del archivo subido)", "formatDate(1.date; YYYY-MM-DD)", "1.id"])
          ] + [["V", "Revisado", "(vacío: lo rellena una persona)"], ["W", "Notas", "Ruta REVISAR: join(5.avisos; \" · \")"]],
                [12 * mm, 38 * mm, W - 50 * mm])]
    s += [P("8 · Escenario B · «Resumen para la gestoría»", "h1"),
          table([
              ["#", "Módulo", "Configuración"],
              ["1", "Google Sheets › Search rows", "Hoja Registro · Filtro: Recibida ≥ {{formatDate(addDays(now; -7); \"YYYY-MM-DD\")}}."],
              ["2", "Tools › Text aggregator", "Una línea por fila: {{fecha}} · {{proveedor}} · {{nº}} · {{total}} € · {{estado}} · {{enlace}}"],
              ["3", "Tools › Numeric aggregator", "SUM de Total (para la línea de resumen)."],
              ["4", "Gmail › Create a draft email", f"Para: {GESTORIA_EMAIL} · Asunto: «Facturas recibidas semana {{{{formatDate(now; \"WW\")}}}}» · cuerpo del kit-gestoria.docx."],
          ], [10 * mm, 48 * mm, W - 58 * mm]),
          P("Programación: Weekly · lunes · 09:00. Es un borrador: una persona lo abre, mira la pestaña Control y lo envía.")]
    s += [P("9 · Programación y consumo", "h1"),
          table([
              ["Programación del escenario A", "Ejecuciones/mes", "Créditos con 45 facturas (8 por factura)", "Plan"],
              ["At regular intervals · 15 min", "≈ 2.880", "≈ 3.240", "No cabe en Free"],
              ["At regular intervals · 60 min", "≈ 720", "≈ 1.080", "Justo por encima de Free"],
              ["Weekdays (Mon-Fri) · 13:00", "≈ 22", "≈ 382", "Free (1.000 créditos)"],
          ], [55 * mm, 30 * mm, 55 * mm, W - 140 * mm]),
          P("Supuesto: cada comprobación programada del disparador cuenta como una operación aunque no encuentre correos. Mide tu consumo real "
            "en Make (Organización › Uso) la primera semana y ajusta.", "small"),
          P("Avisos de error: Scenario settings › activa «Allow storing of incomplete executions». En el módulo 4 (IA), clic derecho › Add error handler › "
            "<b>Break</b> con 3 reintentos cada 15 minutos: si la API falla, la ejecución queda guardada y se reintenta sola, sin perder la factura.")]
    s.append(PageBreak())
    s += [P("10 · Rutinas", "h1"),
          table([
              ["Cuándo", "Quién", "Qué (tiempo)"],
              ["Lunes 9:15", "Operaciones", "Pestaña Control a cero: revisar REVISAR, descuadres y duplicados; marcar Revisado = Sí; enviar el borrador a la gestoría (10 min)."],
              ["Día 1 de cada mes", "Operaciones", "Buscar en Gmail facturas sin etiqueta: has:attachment filename:pdf -label:facturas newer_than:31d. Proveedores que facturan por portal: descargar a mano (15 min)."],
              ["Cierre de trimestre", "Dirección + gestoría", "Resumen trimestral y Por categoría; enviar enlace a la carpeta del trimestre; confirmar ISP y retenciones (30 min)."],
              ["Cada 6 meses", "Quien administra Make", "Reautorizar la conexión de Gmail si es una cuenta @gmail.com personal (Make › Connections › Reauthorize)."],
          ], [32 * mm, 32 * mm, W - 64 * mm])]
    s += [P("11 · Errores típicos y arreglo", "h1"),
          table([
              ["Síntoma", "Causa", "Arreglo"],
              ["La IA devuelve el documento «vacío»", "No llega el binario del PDF", "Módulo 2: Return file data = Yes. En el body, base64() sobre la pastilla Data del iterador."],
              ["Parse JSON falla", "Ruta de la respuesta mal mapeada", "Arrays de Make empiezan en 1: candidates[1].content.parts[1].text."],
              ["Importes como texto en la hoja", "Configuración regional distinta", "Hoja en España; si persiste: formatNumber(x; 2; \",\"; \"\")."],
              ["Facturas duplicadas", "El email no recibió «procesada»", "Módulo 9 al final de AMBAS rutas; Control › Posibles duplicados."],
              ["Se agotan los créditos", "Intervalo de 15 minutos", "Weekdays a hora fija; Limit 10; filtro de Gmail más estricto."],
              ["Firma del email (logo.png) llega a Drive", "Falta el filtro Solo PDF", "Filtro tras el iterador: MIME type = application/pdf."],
              ["Facturas de 0 € de IVA marcadas como error", "Falta la regla de ISP", "Regla 8 del prompt; Base ISP aparte en el resumen."],
          ], [44 * mm, 44 * mm, W - 88 * mm])]
    s += [P("12 · Privacidad y cumplimiento", "h1"),
          P("· Las facturas contienen datos personales (autónomos, direcciones, cuentas). Make y Google actúan como encargados del tratamiento: revisa y acepta sus "
            "acuerdos de tratamiento de datos (DPA) y anótalos en tu registro de actividades de tratamiento.<br/>"
            "· API de Gemini: usa el nivel de pago para documentos reales; en el nivel gratuito el contenido puede usarse para mejorar productos de Google.<br/>"
            "· Verificación en dos pasos en Google y en Make. Carpeta compartida solo con la gestoría, nunca «cualquiera con el enlace».<br/>"
            "· Conserva los originales: el PDF es el documento; la hoja es solo un índice.<br/>"
            "· Facturas que EMITES: el sistema no las genera. Usa un software de facturación adaptado al reglamento de sistemas informáticos de facturación (VERI*FACTU). "
            "El calendario de obligatoriedad se ha aplazado varias veces: consulta la fecha vigente en "
            "sede.agenciatributaria.gob.es › IVA › Sistemas informáticos de facturación y VERI*FACTU, y confírmalo con tu gestoría."),
          Spacer(1, 6),
          P("Este SOP es un ejemplo formativo con datos ficticios. No es asesoramiento fiscal ni legal: confirma tipos de IVA, retenciones, inversión del sujeto pasivo, "
            "modelos y plazos con un profesional.", "small")]
    doc.build(s, onFirstPage=on_page, onLaterPages=on_page)
    return path


# ══════════════════════════════════════════════════════════
#  5 · Kit para la gestoría (DOCX)
# ══════════════════════════════════════════════════════════
def build_docx() -> Path:
    d = Document()
    stl = d.styles["Normal"]
    stl.font.name = "Calibri"
    stl.font.size = Pt(10.5)
    for sec in d.sections:
        sec.left_margin = sec.right_margin = Cm(2)
        sec.top_margin = sec.bottom_margin = Cm(1.8)

    def h(text, level=1):
        p = d.add_heading(text, level=level)
        for r in p.runs:
            r.font.color.rgb = RGBColor(0x6A, 0x3D, 0xF0) if level > 0 else RGBColor(0x16, 0x13, 0x26)
        return p

    def para(text, italic=False, size=None, color=None):
        p = d.add_paragraph()
        r = p.add_run(text)
        r.italic = italic
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = RGBColor.from_string(color)
        return p

    def bullet(text):
        d.add_paragraph(text, style="List Bullet")

    def box(text):
        t = d.add_table(rows=1, cols=1)
        t.style = "Table Grid"
        cell = t.rows[0].cells[0]
        cell.text = ""
        for i, line in enumerate(text.split("\n")):
            p = cell.paragraphs[0] if i == 0 else cell.add_paragraph()
            run = p.add_run(line)
            run.font.name = "Consolas"
            run.font.size = Pt(9.5)
        d.add_paragraph()

    h("Kit para trabajar con tu gestoría", 0)
    para(f"45 MIN CHALLENGE · Automatiza tu administración · ActiveXRemote. Caso de ejemplo ficticio: {EMPRESA} y {GESTORIA}.", italic=True, size=9, color="6C6880")
    para("Plantillas listas para copiar en Gmail (o en el módulo «Create a draft email» de Make), lo que tienes que acordar con tu gestoría "
         "y la lista de datos que debe tener una factura para que la aceptes.")

    h("1. Lo que acuerdas con tu gestoría (una sola vez)")
    for t in [
        "Acceso: carpeta «Administración / Facturas recibidas 2026» compartida con su email como Lector. Nunca con enlace público.",
        "Formato: PDF original del proveedor, nombre AAAA-MM-DD_proveedor_número_total.pdf y la hoja de registro como índice.",
        "Ritmo: resumen cada lunes y cierre en los primeros días tras el fin de cada trimestre.",
        "Qué revisa ella y qué tú: tú, que la factura está y sus datos son legibles; ella, el tratamiento fiscal (IVA deducible, ISP, retenciones, modelos).",
        "Contacto para incidencias: un único email (p. ej. facturas@…) para no mezclar con otras conversaciones.",
    ]:
        bullet(t)

    h("2. Email semanal (borrador que prepara Make)")
    box(f"""Para: {GESTORIA_EMAIL}
Asunto: Facturas recibidas · semana {{{{número de semana}}}} · Lumen

Hola,

Estas son las facturas de proveedor recibidas esta semana. Están en la carpeta
compartida «Facturas recibidas 2026», en la subcarpeta del trimestre.

{{{{lista: fecha · proveedor · nº · total · estado · enlace}}}}

Total de la semana: {{{{suma}}}} €
Pendientes de revisar por nuestra parte: {{{{nº}}}} (te avisamos cuando estén).

Cualquier cosa que no cuadre, dínoslo y lo miramos.

Gracias,
Nerea · Lumen Consultoría Remota""")

    h("3. Email de cierre de trimestre")
    box(f"""Para: {GESTORIA_EMAIL}
Asunto: Cierre {{{{2026-T4}}}} · facturas recibidas · Lumen

Hola,

Ya tenemos cerrado el trimestre por nuestra parte:
- Carpeta del trimestre: {{{{enlace a 2026-T4}}}}
- Registro (pestañas «Resumen trimestral» y «Por categoría»): {{{{enlace}}}}
- Facturas: {{{{nº}}}} · Base: {{{{€}}}} · IVA soportado: {{{{€}}}}
- Facturas intracomunitarias sin IVA (ISP): {{{{nº}}}} por {{{{€}}}}
- Retenciones practicadas a profesionales: {{{{€}}}}

Las cifras son nuestro resumen orientativo; el tratamiento fiscal lo confirmas tú.
¿Necesitas algo más para preparar los modelos del trimestre?

Gracias,
Nerea""")

    h("4. Email al proveedor: factura incompleta o con errores")
    box("""Asunto: Factura {{nº}} · necesitamos una corrección

Hola,

Hemos recibido vuestra factura {{nº}} del {{fecha}}. Para poder contabilizarla
necesitamos que nos enviéis una factura rectificativa (o la factura completa) con:

- {{lo que falta: NIF de Lumen (B00000000) / vuestro NIF / desglose de IVA / nº de factura}}

Datos de facturación:
Lumen Consultoría Remota, S.L. · NIF B00000000
C/ de l'Exemple, 12, 3.º · 46001 València

Podéis enviarla a esta misma dirección. ¡Gracias!""")

    h("5. Email al proveedor: envíanos las facturas a una sola dirección")
    box("""Asunto: Nueva dirección para vuestras facturas

Hola,

A partir de ahora, ¿podéis enviar las facturas solo a facturas@lumen.example,
en PDF y una factura por archivo? Así nos llegan directamente a administración.

Gracias,
Lumen""")

    h("6. Lo que debe tener una factura completa")
    para("Según el Reglamento de facturación (Real Decreto 1619/2012, art. 6; texto en boe.es). Resumen orientativo:", italic=True)
    t = d.add_table(rows=1, cols=2)
    t.style = "Light Grid Accent 1"
    t.rows[0].cells[0].text = "Dato"
    t.rows[0].cells[1].text = "Ejemplo / qué comprobar"
    for a, b in [
        ("Número y, en su caso, serie", "Correlativo: PO-5602"),
        ("Fecha de expedición", "02/12/2026 (y fecha de la operación si es distinta)"),
        ("Nombre o razón social de ambas partes", "Proveedor y Lumen Consultoría Remota, S.L."),
        ("NIF del proveedor y del destinatario", "B00000033 · B00000000"),
        ("Domicilio de ambas partes", "Dirección completa"),
        ("Descripción de las operaciones", "Concepto claro, no solo «servicios»"),
        ("Tipo impositivo y cuota de IVA", "Desglosado por tipo (10 %, 21 %…)"),
        ("Base imponible", "Por tipo de IVA si hay varios"),
        ("Mención especial si aplica", "«Inversión del sujeto pasivo», exenciones, etc."),
    ]:
        row = t.add_row().cells
        row[0].text = a
        row[1].text = b
    d.add_paragraph()
    para("Las facturas simplificadas (tickets) tienen requisitos menores y, para deducir el IVA, suelen necesitar que figuren tu NIF y la cuota. Pregunta a tu gestoría.", size=9)

    h("7. Calendario orientativo de cierres")
    para("Plazos generales de las autoliquidaciones trimestrales de IVA (modelo 303) y retenciones (modelo 111). Pueden cambiar, y si domicilias el pago "
         "el plazo suele acabar antes: consulta siempre el calendario del contribuyente en sede.agenciatributaria.gob.es.", size=9.5)
    t2 = d.add_table(rows=1, cols=3)
    t2.style = "Light Grid Accent 1"
    for i, txt in enumerate(["Trimestre", "Plazo general orientativo", "Tu cierre interno (recomendado)"]):
        t2.rows[0].cells[i].text = txt
    for row in [("T1 (ene–mar)", "1 al 20 de abril", "5 de abril"), ("T2 (abr–jun)", "1 al 20 de julio", "5 de julio"),
                ("T3 (jul–sep)", "1 al 20 de octubre", "5 de octubre"), ("T4 (oct–dic)", "1 al 30 de enero", "10 de enero")]:
        cells = t2.add_row().cells
        for i, txt in enumerate(row):
            cells[i].text = txt
    d.add_paragraph()

    h("8. Facturas que emites y VERI*FACTU")
    para("Este sistema organiza las facturas que RECIBES. Las que EMITES deben salir de un software de facturación que cumpla el reglamento de "
         "sistemas informáticos de facturación (VERI*FACTU). Su entrada en vigor se ha aplazado varias veces: comprueba la fecha vigente en la sede de la "
         "Agencia Tributaria (IVA › Sistemas informáticos de facturación y VERI*FACTU) y elige el software con tu gestoría.")

    p = d.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r = p.add_run("Aviso: documento formativo con datos ficticios. No es asesoramiento fiscal ni legal. Confirma modelos, plazos, tipos de IVA, "
                  "retenciones e inversión del sujeto pasivo con un profesional.")
    r.italic = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = RGBColor(0xB3, 0x26, 0x1E)
    path = OUT / "kit-gestoria.docx"
    d.save(path)
    return path


if __name__ == "__main__":
    for fn in (build_xlsx, build_prompt_md, build_test_zip, build_sop, build_docx):
        p = fn()
        print(f"✓ {p.relative_to(ROOT)} ({p.stat().st_size // 1024} KB)")
