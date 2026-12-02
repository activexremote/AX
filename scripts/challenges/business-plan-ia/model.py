"""El modelo financiero de «Pista» (ejemplo ficticio) en Python.

Es la MISMA cuenta que hacen las fórmulas de la hoja (build.py) y que repite
`forecast()` en src/lib/challenges/videos/business-plan-ia.ts. Sirve para:
- escribir en el plan (docx) y en el one-pager (pdf) las cifras que dará la hoja;
- comprobar, en check.py, que la hoja recalculada da exactamente esto.
Si cambias un supuesto aquí, cámbialo también en el .ts.
"""

A = dict(
    precio=79, plazas=6, ini=2,
    prof=20, plat=3, com_pct=0.015, com_fijo=0.25,
    ads=1500,
    fund=2400, herr=250, gest=150, otros=200,
    hire_mes=10, hire_coste=2800, hire_extra=1,
    caja=20000, prestamo=0, prest_mes=6, colchon=5000,
)

# Supuestos que cambian con el escenario: (pesimista, base, optimista)
S = dict(
    cpl=(110, 85, 65),
    ld=(0.22, 0.28, 0.33),
    dc=(0.18, 0.22, 0.27),
    ref=(0.5, 1, 1.5),
    churn=(0.05, 0.03, 0.02),
)
NAMES = ("Pesimista", "Base", "Optimista")
MONTHS = 24


def scen(i):
    return {k: v[i] for k, v in S.items()}


def run(i, a=A):
    s = scen(i)
    caja = a["caja"]
    fin = None
    rows = []
    for m in range(1, MONTHS + 1):
        leads = a["ads"] / s["cpl"]
        demos = leads * s["ld"]
        nuevos = demos * s["dc"] + s["ref"] + (a["hire_extra"] if m >= a["hire_mes"] else 0)
        inicio = a["ini"] if fin is None else fin
        bajas = inicio * s["churn"]
        fin = inicio + nuevos - bajas
        plazas = fin * a["plazas"]
        ingresos = plazas * a["precio"]
        prof = plazas * a["prof"]
        plat = plazas * a["plat"]
        com = ingresos * a["com_pct"] + fin * a["com_fijo"]
        margen = ingresos - prof - plat - com
        equipo = a["hire_coste"] if m >= a["hire_mes"] else 0
        opex = a["ads"] + a["fund"] + (a["herr"] + a["gest"] + a["otros"]) + equipo
        res = margen - opex
        entra = a["prestamo"] if m == a["prest_mes"] else 0
        caja = caja + res + entra
        rows.append(dict(mes=m, leads=leads, demos=demos, nuevos=nuevos, inicio=inicio, bajas=bajas, fin=fin,
                         plazas=plazas, ingresos=ingresos, margen=margen, opex=opex, res=res, caja=caja))
    return rows


def kpis(rows, a=A):
    be = next((r["mes"] for r in rows if r["res"] >= 0), None)
    cmin = min(r["caja"] for r in rows)
    mmin = next(r["mes"] for r in rows if r["caja"] == cmin)
    return dict(
        equilibrio=be,
        caja_min=cmin,
        mes_caja_min=mmin,
        financiacion=max(0, a["colchon"] - cmin),
        ing1=sum(r["ingresos"] for r in rows[:12]),
        ing2=sum(r["ingresos"] for r in rows[12:]),
        mrr12=rows[11]["ingresos"],
        mrr24=rows[23]["ingresos"],
        clientes24=rows[23]["fin"],
    )


def unit(i, a=A):
    s = scen(i)
    arpa = a["plazas"] * a["precio"]
    cv = a["plazas"] * (a["prof"] + a["plat"]) + arpa * a["com_pct"] + a["com_fijo"]
    mb = arpa - cv
    pagos = a["ads"] / s["cpl"] * s["ld"] * s["dc"]
    cac = a["ads"] / pagos
    vida = 1 / s["churn"]
    ltv = mb * vida
    return dict(arpa=arpa, cv=cv, mb=mb, mbp=mb / arpa, pagos=pagos, cac=cac, vida=vida, ltv=ltv,
                ratio=ltv / cac, payback=cac / mb,
                be_empresas=(a["ads"] + a["fund"] + a["herr"] + a["gest"] + a["otros"]) / mb,
                be_empresas_equipo=(a["ads"] + a["fund"] + a["herr"] + a["gest"] + a["otros"] + a["hire_coste"]) / mb)


# Mercado (Mercado!B5:B7). La cifra de empresas es un EJEMPLO a sustituir por el INE.
MERCADO = dict(empresas=30000, remoto=0.35, ingles=0.30)


def eur(x):
    s = f"{round(x):,}".replace(",", ".")
    return f"{s} €"


if __name__ == "__main__":
    for i, n in enumerate(NAMES):
        k = kpis(run(i))
        u = unit(i)
        print(n, {kk: round(v, 2) if isinstance(v, float) else v for kk, v in k.items()})
        print("   ", {kk: round(v, 2) for kk, v in u.items()})
