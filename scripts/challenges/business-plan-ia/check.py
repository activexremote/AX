#!/usr/bin/env python3
"""Comprueba el modelo generado por build.py.

1. Cada referencia de cada fórmula apunta a una pestaña que existe y a una
   celda que tiene contenido (nada de #REF! ni celdas vacías por error).
2. Opcional (si está instalada la librería `formulas`): recalcula la hoja
   entera y compara los indicadores con model.py.

    python3 scripts/challenges/business-plan-ia/check.py
"""

import os
import re
import sys

from openpyxl import load_workbook

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from model import NAMES, kpis, run, unit  # noqa: E402

XLSX = os.path.join(HERE, "..", "..", "..", "private", "challenges", "business-plan-ia", "pista-modelo-financiero-24m.xlsx")
wb = load_workbook(XLSX)
names = set(wb.sheetnames)
REF = re.compile(r"(?:'([^']+)'|([A-Za-zÁÉÍÓÚáéíóúñÑ ]+))?!?\$?([A-Z]{1,3})\$?(\d+)")
TOKEN = re.compile(r"(?:(?:'(?P<q>[^']+)'|(?P<s>[A-Za-z][\wÁÉÍÓÚáéíóúñÑ ]*))!)?\$?(?P<c>[A-Z]{1,3})\$?(?P<r>\d+)(?![\w(])")
bad = 0
count = 0
for ws in wb.worksheets:
    for row in ws.iter_rows():
        for cell in row:
            v = cell.value
            if not (isinstance(v, str) and v.startswith("=")):
                continue
            count += 1
            body = re.sub(r'"[^"]*"', '""', v)  # sin textos entre comillas
            for m in TOKEN.finditer(body):
                sheet = m.group("q") or m.group("s") or ws.title
                if sheet not in names:
                    print(f"  ✗ {ws.title}!{cell.coordinate}: pestaña inexistente «{sheet}» en {v}")
                    bad += 1
                    continue
                target = wb[sheet][f"{m.group('c')}{m.group('r')}"]
                if target.value is None:
                    print(f"  ✗ {ws.title}!{cell.coordinate}: {sheet}!{target.coordinate} está vacía ({v})")
                    bad += 1
print(f"Fórmulas revisadas: {count} · referencias rotas: {bad}")

try:
    import formulas  # noqa: F401
except ImportError:
    print("(Sin la librería `formulas`: no se recalcula. pip install formulas)")
    sys.exit(1 if bad else 0)

import formulas  # noqa: E402

xl = formulas.ExcelModel().loads(XLSX).finish()
sol = xl.calculate()


def val(sheet, ref):
    key = f"'[{os.path.basename(XLSX)}]{sheet.upper()}'!{ref}"
    for k, v in sol.items():
        if k.upper() == key.upper():
            x = v.value[0][0]
            return x
    raise KeyError(key)


errs = 0
k = kpis(run(1))
u = unit(1)
checks = [
    ("Previsión", "C34", k["equilibrio"]),
    ("Previsión", "C35", k["caja_min"]),
    ("Previsión", "C36", k["mes_caja_min"]),
    ("Previsión", "C37", k["financiacion"]),
    ("Previsión", "C38", k["ing1"]),
    ("Previsión", "C39", k["ing2"]),
    ("Previsión", "C42", k["clientes24"]),
    ("Unit economics", "B10", u["cac"]),
    ("Unit economics", "B13", u["ratio"]),
    ("Unit economics", "B14", u["payback"]),
]
for i, nm in enumerate(NAMES):
    ki = kpis(run(i))
    col = "BCD"[i]
    checks += [
        ("Escenarios", f"{col}31", ki["equilibrio"]),
        ("Escenarios", f"{col}32", ki["caja_min"]),
        ("Escenarios", f"{col}33", ki["financiacion"]),
        ("Escenarios", f"{col}34", ki["ing1"]),
    ]
for sheet, ref, expect in checks:
    got = val(sheet, ref)
    try:
        ok = abs(float(got) - float(expect)) < 0.01
    except (TypeError, ValueError):
        ok = False
    if not ok:
        errs += 1
    print(f"  {'✓' if ok else '✗'} {sheet}!{ref} = {got!r} (modelo: {expect!r})")
for sheet, ref in (("Escenarios", "B39"), ("Dashboard", "A2"), ("Dashboard", "A5"), ("Dashboard", "C5"), ("Dashboard", "E8"), ("Mercado", "C15"), ("Mercado", "B17"), ("Unit economics", "D13")):
    print(f"  · {sheet}!{ref} = {val(sheet, ref)!r}")
if "OK" not in str(val("Escenarios", "B39")):
    errs += 1
print(f"Diferencias con model.py: {errs}")
sys.exit(1 if bad or errs else 0)
