#!/usr/bin/env python3
"""Calculadora de presupuestos de Tecla (caso de ejemplo del 45 MIN CHALLENGE).

Es el script que lleva dentro la skill «presupuesto-tecla»: Claude lo ejecuta
en vez de hacer las cuentas de cabeza, así el precio sale siempre igual que en
la hoja de tarifas. Lee las tarifas de ../tarifas.json.

Uso:
  python scripts/presupuesto.py --cliente espana --linea LOC:EN:3000 --linea LOC:PT:3000
  python scripts/presupuesto.py --cliente ue --urgente si --linea LOC:EN:1500
  python scripts/presupuesto.py --json ...   (salida en JSON)

  --linea SERVICIO:IDIOMA:PALABRAS   (una por idioma; SERVICIO = TRA, LOC, REV, TRC)
  --cliente espana | ue | fuera      (tratamiento de IVA ilustrativo)
  --urgente si | no                  (entrega en 48 h)
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def cargar_tarifas(path: Path | None = None) -> dict:
    p = path or (HERE.parent / "tarifas.json")
    if not p.exists():  # al ejecutarlo desde scripts/challenges/agente-ia
        p = HERE / "tarifas.json"
    return json.loads(p.read_text(encoding="utf-8"))


def calcular(lineas: list[tuple[str, str, int]], cliente: str, urgente: bool, tarifas: dict) -> dict:
    serv = tarifas["servicios"]
    idi = tarifas["idiomas"]
    r = tarifas["reglas"]
    avisos: list[str] = []
    filas = []
    for codigo, idioma, palabras in lineas:
        codigo, idioma = codigo.upper(), idioma.upper()
        if codigo not in serv:
            return {"error": f"Servicio «{codigo}» no está en las tarifas. Deriva al equipo."}
        if idioma not in idi:
            return {"error": f"No trabajamos el idioma «{idioma}». Deriva al equipo y propone una alternativa."}
        s, i = serv[codigo], idi[idioma]
        precio = round(s["precio"] * (1 + i["recargo"]), 4)
        importe = round(palabras * precio, 2)
        dias = math.ceil(palabras / s["palabras_dia"])
        filas.append({"servicio": s["nombre"], "idioma": i["nombre"], "palabras": palabras, "precio": precio, "importe": importe, "dias": dias})

    palabras_tot = sum(f["palabras"] for f in filas)
    subtotal = round(sum(f["importe"] for f in filas), 2)
    descuento = round(subtotal * r["descuento_volumen"], 2) if palabras_tot >= r["umbral_volumen"] else 0.0
    if urgente and max(f["palabras"] for f in filas) > r["max_palabras_urgencia"]:
        lim = f"{r['max_palabras_urgencia']:,}".replace(",", ".")
        return {"error": f"Urgencia no disponible: más de {lim} palabras por idioma. Deriva al equipo."}
    recargo = round((subtotal - descuento) * r["recargo_urgencia"], 2) if urgente else 0.0
    neto = round(subtotal - descuento + recargo, 2)
    ajuste = round(r["minimo"] - neto, 2) if neto < r["minimo"] else 0.0
    base = round(neto + ajuste, 2)
    iva_pct = tarifas["iva"][cliente]["pct"]
    iva = round(base * iva_pct, 2)
    total = round(base + iva, 2)
    plazo = "48 h" if urgente else f"{max(f['dias'] for f in filas) + r['dias_control_calidad']} días laborables"
    pago = r["pago_menor"] if base < r["umbral_pago"] else r["pago_mayor"]
    if descuento:
        avisos.append(f"Descuento por volumen del {int(r['descuento_volumen'] * 100)} % aplicado (≥ {r['umbral_volumen']:,} palabras).".replace(",", "."))
    if ajuste:
        avisos.append(f"Se aplica el mínimo por encargo ({r['minimo']:.0f} €).")
    avisos.append(tarifas["iva"][cliente]["nota"])
    return {
        "filas": filas,
        "palabras": palabras_tot,
        "subtotal": subtotal,
        "descuento": descuento,
        "urgencia": recargo,
        "ajuste_minimo": ajuste,
        "base": base,
        "iva_pct": iva_pct,
        "iva": iva,
        "total": total,
        "plazo": plazo,
        "pago": pago,
        "avisos": avisos,
    }


def eur(x: float) -> str:
    s = f"{x:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return f"{s} €"


def markdown(res: dict) -> str:
    if "error" in res:
        return f"**No se puede presupuestar:** {res['error']}"
    out = ["| Concepto | Palabras | €/palabra | Importe |", "|---|---:|---:|---:|"]
    for f in res["filas"]:
        pal = f"{f['palabras']:,}".replace(",", ".")
        pre = f"{f['precio']:.3f}".replace(".", ",")
        out.append(f"| {f['servicio']} · {f['idioma']} | {pal} | {pre} | {eur(f['importe'])} |")
    if res["descuento"]:
        out.append(f"| Descuento por volumen | | | −{eur(res['descuento'])} |")
    if res["urgencia"]:
        out.append(f"| Recargo de urgencia | | | +{eur(res['urgencia'])} |")
    if res["ajuste_minimo"]:
        out.append(f"| Ajuste al mínimo por encargo | | | +{eur(res['ajuste_minimo'])} |")
    out.append(f"| **Base imponible** | | | **{eur(res['base'])}** |")
    out.append(f"| IVA ({int(res['iva_pct'] * 100)} %) | | | {eur(res['iva'])} |")
    out.append(f"| **Total** | | | **{eur(res['total'])}** |")
    out.append("")
    out.append(f"Plazo: {res['plazo']} desde la confirmación. Pago: {res['pago']}.")
    for a in res["avisos"]:
        out.append(f"- {a}")
    return "\n".join(out)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--linea", action="append", required=True, help="SERVICIO:IDIOMA:PALABRAS")
    ap.add_argument("--cliente", default="espana", choices=["espana", "ue", "fuera"])
    ap.add_argument("--urgente", default="no", choices=["si", "no"])
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args(argv)
    lineas = []
    for l in a.linea:
        try:
            c, i, p = l.split(":")
            lineas.append((c, i, int(p.replace(".", ""))))
        except ValueError:
            print(f"Línea mal escrita: {l}. Formato: SERVICIO:IDIOMA:PALABRAS", file=sys.stderr)
            return 2
    res = calcular(lineas, a.cliente, a.urgente == "si", cargar_tarifas())
    print(json.dumps(res, ensure_ascii=False, indent=2) if a.json else markdown(res))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
