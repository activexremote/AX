#!/usr/bin/env python3
"""
Challenge 65 · Hong Kong: Limited, territorialidad y offshore claim (línea GLOBAL).

Genera en private/challenges/hong-kong-ltd/:

  hong-kong-ltd-costes-plazos.xlsx        Perfil, Costes, Impuesto, Test de fuente, Cronograma, Calendario,
                                          Proveedores, Banca, Comparativa, Checklist y Fuentes (con fórmulas)
  guia-senior-hong-kong-ltd.docx          Guía senior
  documentos-modelo-hong-kong.zip         Modelos, expediente de offshore claim y checklist
  calendario-obligaciones-hong-kong.ics   Obligaciones del primer año, para importar
  calendario-obligaciones-hong-kong.csv   Lo mismo con organismo y fuente
  prompts-hong-kong-ltd.md                Prompts de fuente del beneficio, revisión y asesores

Ejecuta:  python3 scripts/challenges/hong-kong-ltd/build.py

Caso INVENTADO (Valeria Ortiz, Ortiz Product Studio Limited). Cifras comprobadas en
fuentes oficiales y webs de proveedores el 4 dic. 2026. No es asesoramiento legal ni fiscal.
Reutiliza el constructor genérico de scripts/challenges/singapur-pte/build.py.
"""
from __future__ import annotations

import importlib.util
from datetime import date
from pathlib import Path

_SG = Path(__file__).resolve().parents[1] / "singapur-pte" / "build.py"
_spec = importlib.util.spec_from_file_location("sg_build", _SG)
sg = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(sg)  # type: ignore[union-attr]

head, put, widths = sg.head, sg.put, sg.widths
F_B, F_N, F_S, FILL_IN, FILL_CALC, FILL_TOT, FILL_WARN, NUM = sg.F_B, sg.F_N, sg.F_S, sg.FILL_IN, sg.FILL_CALC, sg.FILL_TOT, sg.FILL_WARN, sg.NUM

VERIFIED = "4 dic. 2026"
AVISO = (
    "Información general comprobada en fuentes oficiales (Companies Registry, IRD, BOE) y en las webs de los proveedores el "
    + VERIFIED
    + ". Caso inventado. No es asesoramiento legal ni fiscal: confírmalo con un asesor fiscal colegiado en España y un CPA en Hong Kong."
)

SOURCE_TEST = [
    ("¿Dónde se prestan físicamente los servicios?", 30, 0, 1),
    ("¿Dónde se negocian y cierran los contratos?", 15, 0, 1),
    ("¿Dónde están las personas que hacen el trabajo?", 15, 0, 1),
    ("¿Hay oficina y medios en Hong Kong?", 10, 0, 1),
    ("¿Desde dónde se dirige la sociedad y se toman las decisiones?", 15, 0, 1),
    ("¿Dónde se hace la venta y el seguimiento con clientes?", 10, 0, 1),
    ("¿Dónde se factura y cobra? (pesa poco por sí solo)", 5, 1, 1),
]


def hk_tax_sheet(ws):
    head(ws, 3, ["Concepto (HKD, año tipo)", "Importe", "Fórmula / regla"])
    rows = [
        ("Beneficio fiscal (assessable profits)", 1200000, "Tu dato", True),
        ("Impuesto a dos tramos (sociedad)", "=MIN(B4,2000000)*0.0825+MAX(0,B4-2000000)*0.165", "8,25 % de los primeros 2 M HKD + 16,5 % del resto (sólo una entidad por grupo vinculado)", False),
        ("Tipo efectivo en Hong Kong", "=IF(B4>0,B5/B4,0)", "", False),
        ("Escenario: vives y trabajas en España", None, "", False),
        ("Impuesto en Hong Kong si la IRD acepta el offshore claim", 0, "No es automático: hay que probarlo", True),
        ("Tipo general del Impuesto sobre Sociedades en España", 0.25, "AEAT: 25 % general (hay tipos reducidos para algunas entidades: confírmalo)", True),
        ("Impuesto en España si la sociedad es residente aquí (art. 8 LIS)", "=B4*B9", "Sede de dirección efectiva en España", False),
        ("Diferencia: España menos Hong Kong onshore", "=B10-B5", "Lo que «cuesta» seguir en España con la Limited", False),
    ]
    for i, (k, v, note, inp) in enumerate(rows, start=4):
        put(ws, i, 1, k, F_B if i in (5, 10) else F_N, wrap=True)
        if v is not None:
            fmt = "0.0%" if i in (6, 9) else NUM
            put(ws, i, 2, v, fill=FILL_IN if inp else FILL_CALC, fmt=fmt)
        put(ws, i, 3, note, F_S, wrap=True)
    ws.cell(row=14, column=1, value="Reducción puntual del Budget 2026-27: 100 % del impuesto final del año 2025/26 con tope de 3.000 HKD. Sólo ese año: no se aplica al caso.").font = F_S
    ws.cell(row=15, column=1, value="Fuentes: ird.gov.hk/eng/tax/bus_pft.htm · ird.gov.hk/eng/tax/budget.htm · sede.agenciatributaria.gob.es (tipo impositivo IS).").font = F_S

    # Test de fuente en su propia pestaña
    wb = ws.parent
    ts = wb.create_sheet("Test de fuente", index=wb.sheetnames.index("Impuesto") + 1)
    sg.title(ts, "Test de fuente del beneficio (orientativo, regla de la IRD: qué se hizo y dónde)", AVISO)
    head(ts, 3, ["Pregunta (1 = Hong Kong, 0 = fuera)", "Peso", "Vive en Bilbao", "Vive en HK", "Tu caso"])
    for i, (q, w, s, h) in enumerate(SOURCE_TEST, start=4):
        put(ts, i, 1, q, wrap=True)
        put(ts, i, 2, w, fill=FILL_IN)
        put(ts, i, 3, s, fill=FILL_IN)
        put(ts, i, 4, h, fill=FILL_IN)
        put(ts, i, 5, None, fill=FILL_IN)
    put(ts, 11, 1, "% que apunta a Hong Kong", F_B, FILL_TOT)
    put(ts, 11, 2, "=SUM(B4:B10)", F_B, FILL_TOT)
    for col in "CDE":
        put(ts, 11, " CDE".index(col) + 2, f"=SUMPRODUCT($B$4:$B$10,{col}4:{col}10)", F_B, FILL_TOT)
        put(ts, 12, " CDE".index(col) + 2, f'=IF(COUNT({col}4:{col}10)<7,"Completa las 7",IF({col}11>=70,"Onshore: tributa en HK",IF({col}11<=30,"Probablemente fuera de HK: mira tu país","Mixto: valora reparto con un CPA")))', F_B, FILL_CALC)
    put(ts, 12, 1, "Lectura", F_B)
    put(ts, 13, 1, "Y en tu país de residencia", F_B, FILL_WARN)
    put(ts, 13, 3, "España: la sociedad se dirige desde aquí (art. 8 LIS) → residente en España", F_S, FILL_WARN, wrap=True)
    put(ts, 13, 4, "—", F_S)
    put(ts, 13, 5, None, fill=FILL_IN)
    ts.cell(row=15, column=1, value="Orientativo: los pesos son del challenge, no de la IRD. Para servicios, la IRD mira dónde se prestan (ird.gov.hk/eng/paf/bus_pft_tsp.htm; DIPN 21).").font = F_S
    widths(ts, [60, 8, 30, 22, 14])
    ts.freeze_panes = "A4"
    widths(ws, [62, 14, 70])


def hk_spec() -> dict:
    inc = date(2027, 2, 1)
    fye = date(2028, 3, 31)
    events = [
        {"k": "Constitución de Ortiz Product Studio Limited + Business Registration (caso)", "d": inc, "f": "=B3", "org": "Companies Registry / IRD", "src": "1.545 + 2.350 HKD", "warn": 7},
        {"k": "Registro de controladores y representante designado listos", "d": inc, "f": "=B3", "org": "Sociedad", "src": "cr.gov.hk/en/scr/faq.htm", "warn": 7},
        {"k": "Traslado a Hong Kong y comunicación de cambio de domicilio fiscal en España (consulta a tu asesor)", "d": date(2027, 3, 1), "f": "=B5", "org": "ImmD / AEAT", "src": "Residencia fiscal: art. 9 Ley 35/2006 (IRPF)", "warn": 21},
        {"k": "Primera factura de la sociedad (no antes del traslado)", "d": date(2027, 3, 1), "f": "=B5", "org": "Sociedad", "src": "Sede de dirección en Hong Kong", "warn": 3},
        {"k": "IRPF del último año completo en España (si te corresponde)", "d": date(2027, 6, 30), "f": "=DATE(YEAR(B5),6,30)", "org": "AEAT", "src": "Plazo habitual de la campaña de renta: confírmalo", "warn": 30},
        {"k": "Revisión trimestral del expediente de fuente (dónde se trabajó)", "d": date(2027, 6, 30), "f": "=EOMONTH(B5,3)", "org": "Sociedad", "src": "Registro mensual del zip", "warn": 7},
        {"k": "Revisión trimestral del expediente de fuente", "d": date(2027, 9, 30), "f": "=EOMONTH(B5,6)", "org": "Sociedad", "src": "Registro mensual del zip", "warn": 7},
        {"k": "Revisión trimestral del expediente de fuente", "d": date(2027, 12, 31), "f": "=EOMONTH(B5,9)", "org": "Sociedad", "src": "Registro mensual del zip", "warn": 7},
        {"k": "Renovar el Business Registration (antes de que caduque)", "d": date(2028, 1, 31), "f": "=EDATE(B3,12)-1", "org": "IRD", "src": "Tasa y levy del año: ird.gov.hk/eng/pdf/brfee_table.pdf", "warn": 30},
        {"k": "Annual return: 42 días tras el aniversario de la constitución", "d": date(2028, 3, 14), "f": "=EDATE(B3,12)+42", "org": "Companies Registry", "src": "105 HKD a tiempo; 870 a 3.480 si llega tarde", "warn": 21},
        {"k": "Cierre del primer ejercicio", "d": fye, "f": "=B4", "org": "Sociedad", "src": "Primer ejercicio de 14 meses", "warn": 30},
        {"k": "Encargar la auditoría a un CPA de Hong Kong", "d": date(2028, 4, 15), "f": "=B4+15", "org": "CPA", "src": "Estados financieros auditados con la declaración (ird.gov.hk/eng/tax/bus_cpt.htm)", "warn": 30},
        {"k": "Llega la primera declaración de beneficios (BIR51), unos 18 meses tras constituir", "d": date(2028, 8, 1), "f": "=EDATE(B3,18)", "org": "IRD", "src": "gov.hk · profits tax · plazo de presentación: el que indique la carta", "warn": 14},
    ]
    cronograma = [
        (-45, "Asesor fiscal en España: fecha de traslado y sede de dirección", "Valeria", "presupuesto", "No factures por la sociedad antes de vivir en Hong Kong"),
        (-30, "Visado de trabajo o de inversión (Immigration Department)", "Valeria", "tasas de ImmD", "Requisitos y plazos en immd.gov.hk: confírmalos"),
        (-10, "Contratar el paquete y KYC online (pasaporte, prueba de domicilio)", "Valeria + Statrys", "7.875 HKD", "Pide el número de licencia TCSP"),
        (-8, "Buscar el nombre en el índice del Companies Registry", "Statrys", "—", "«Limited» al final; nada casi idéntico a otro"),
        (-5, "Firmar artículos de asociación, consentimientos y formulario de constitución", "Valeria", "—", "Nombre en chino opcional"),
        (0, "Constitución online en e-Registry + BR (certificado normalmente en 1 hora)", "Statrys", "1.545 + 2.350 HKD (incluido)", "Fecha del certificado = aniversario de la annual return"),
        (0, "Secretario, domicilio, registro de controladores y representante designado", "Statrys", "incluido", "Directora única ≠ secretaria única"),
        (1, "Solicitud de cuenta Statrys", "Valeria", "0 HKD", "Misma descripción de actividad en todo"),
        (3, "Solicitud de cuenta de respaldo en Airwallex", "Valeria", "0 HKD (Explore)", ""),
        (28, "Traslado a Hong Kong (1 mar. 2027)", "Valeria", "—", "Empieza el registro mensual de dónde trabajas"),
        (28, "Primera factura", "Valeria", "—", "Número de BR en la factura"),
    ]
    guide = [
        ("1. Cuándo NO te sirve", [
            "- Si vives y trabajas en España: aunque la IRD aceptara que el beneficio no es de Hong Kong, la sociedad se dirige desde España y es residente aquí (art. 8 Ley 27/2014: «la dirección y control del conjunto de sus actividades»).",
            "- Transparencia fiscal internacional (art. 100 Ley 27/2014): rentas de una sociedad controlada que tributa poco, imputadas a quien la controla. Las condiciones, con tu asesor.",
            "- Sustancia: oficina, personas y decisiones en Hong Kong.",
            "- CRS: la cuenta se comunica a tu país de residencia fiscal.",
            "- Hong Kong no figura en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, actualizada por la Orden HAC/649/2026). Hay convenio España–Hong Kong (BOE-A-2012-5039).",
        ]),
        ("2. Requisitos (Companies Ordinance, Cap. 622)", [
            "- Al menos un director persona física; sin requisito de residencia.",
            "- Secretario obligatorio: persona física residente habitual en Hong Kong o sociedad con domicilio o establecimiento en Hong Kong. Un director único no puede ser también el secretario único.",
            "- Domicilio social en Hong Kong. Sin capital mínimo.",
            "- Registro de controladores significativos (SCR) con representante designado; sólo lo consultan las autoridades.",
            "- Quien presta secretaría o domicilio como negocio necesita licencia TCSP: pide el número y compruébalo en el registro de licencias del Companies Registry.",
        ]),
        ("3. Tasas y pasos", [
            "- Constitución online 1.545 HKD (papel 1.720); certificado normalmente en 1 hora (papel, 4 días hábiles).",
            "- Business Registration de 1 año desde 1 abr. 2026: 2.200 + 150 de levy = 2.350 HKD (3 años: 6.170). Se paga junto con la constitución.",
            "- Annual return: 105 HKD dentro de los 42 días tras el aniversario; 870, 1.740, 2.610 o 3.480 HKD si llega tarde.",
            ("table", ["Día", "Paso", "Quién", "Coste"], [(d, s, q, c) for d, s, q, c, _ in cronograma]),
        ]),
        ("4. Banca para no residentes", [
            "- Statrys: 0 HKD/mes, alta online, FX desde 0,1 %, SWIFT 60 HKD recibir / 85 enviar.",
            "- Airwallex Hong Kong: Explore gratis; Grow 499 HKD/mes; FX desde 0,2 %.",
            "- HSBC (tarifa): BusinessVantage 450 HKD/mes con saldo medio < 100.000 HKD; 200 entre 100.000 y 500.000; exento desde 500.000.",
            "- Dos cuentas desde el principio. Carpeta: certificados, artículos, registro de accionistas, pasaporte, prueba de domicilio y contratos con clientes.",
        ]),
        ("5. Impuesto: dos tramos y territorialidad", [
            "- 8,25 % de los primeros 2 M HKD y 16,5 % del resto; sólo una entidad por grupo vinculado puede elegir los dos tramos.",
            "- Principio territorial: se grava el beneficio de fuente en Hong Kong. La IRD mira qué ha hecho la sociedad para obtenerlo y dónde. Comisiones por servicios: tributan si los servicios se prestan en Hong Kong.",
            "- FSIE: el régimen de rentas pasivas de fuente extranjera (dividendos, intereses, propiedad intelectual, plusvalías) no cubre ingresos por servicios.",
            "- Caso: 1,2 M HKD → 99.000 HKD (8,25 %) viviendo en Hong Kong; si viviera en España, 300.000 HKD en España al 25 %.",
        ]),
        ("6. Offshore claim: qué es y qué pide la IRD", [
            "- Es una reclamación en la declaración: el beneficio offshore se resta, con una declaración de los motivos que puedas probar si te lo piden.",
            "- No te libra de presentar la declaración ni de la auditoría.",
            "- Lo que suelen preguntar (según guías de proveedores; no hay formulario oficial publicado): contratos, facturas, quién prestó el servicio y dónde, viajes, oficinas y personal.",
            "- Expediente: registro mensual de dónde trabajó cada persona, contratos con lugar de firma, correos de negociación, billetes y sellos, facturas por cliente.",
            "- Si tú trabajas desde Hong Kong, tu beneficio es de fuente local. Si trabajas desde España, el problema es España.",
        ]),
        ("7. Auditoría y obligaciones anuales", [
            "- La IRD pide estados financieros auditados con la declaración salvo excepciones (sociedades inactivas, entre otras).",
            "- La primera declaración llega unos 18 meses después de constituir.",
            ("table", ["Fecha (caso)", "Obligación", "Organismo"], [(e["d"].strftime("%d/%m/%Y"), e["k"], e["org"]) for e in events]),
        ]),
        ("8. Pros y contras honestos", [
            "- Pros: constitución en horas; sin director residente; impuesto bajo en el primer tramo; sin IVA; convenio con España.",
            "- Contras: secretario y domicilio obligatorios; auditoría todos los años; banca exigente con no residentes; el offshore claim no sirve si vives en España.",
        ]),
        ("9. Riesgos y errores típicos", [
            "- Facturar antes de mudarte.",
            "- Creer que el offshore claim es automático.",
            "- No presupuestar la auditoría.",
            "- Proveedor sin licencia TCSP.",
            "- Una sola cuenta bancaria.",
        ]),
        ("10. Preguntas para el proveedor", [
            "? ¿Qué incluye el paquete y qué tasas oficiales van dentro?",
            "? ¿Cuál es vuestro número de licencia TCSP?",
            "? ¿Precio del año 2? ¿Incluye la renovación del BR y la annual return?",
            "? ¿Quién hace la auditoría y cuánto cuesta?",
            "? ¿Qué incluye exactamente vuestro servicio de offshore claim y quién responde ante la IRD?",
        ]),
        ("11. Preguntas para tus asesores", [
            "? ¿Desde qué fecha la sociedad se dirige desde Hong Kong y dejo de ser residente en España?",
            "? ¿Qué parte de mis ingresos es de fuente local según DIPN 21?",
            "? ¿Me afecta la transparencia fiscal internacional en algún momento?",
            "? ¿Cómo tributan sueldo y dividendos con el convenio España–Hong Kong?",
            "? ¿Qué pasa si vuelvo a España?",
        ]),
        ("12. Fuentes oficiales", [f"- {t}: {u}" for t, _, u in HK_SOURCES]),
    ]
    models = [
        ("resolucion-primeros-directores.md", "Resolución escrita de la directora: primeros acuerdos", """
Ortiz Product Studio Limited (la «Sociedad») · Resolución escrita de la directora.

Fecha: [dd/mm/aaaa]

SE RESUELVE:
1. Confirmar el nombramiento de [proveedor] como secretario de la Sociedad.
2. Confirmar el domicilio social en [dirección en Hong Kong].
3. Designar como representante del registro de controladores a [nombre / proveedor con licencia TCSP n.º ___].
4. Abrir cuentas en [entidad 1] y [entidad 2]; firmante: [nombre].
5. Fijar el cierre del ejercicio el [31 de marzo].

Firmado: [Directora]
"""),
        ("registro-controladores-significativos.md", "Registro de controladores significativos (estructura)", """
## Sociedad
Nombre · número de la sociedad · dirección donde se guarda el registro

## Representante designado
Nombre · cargo o licencia · contacto

## Controladores
- Nombre · dirección de correspondencia · documento · fecha en que pasó a ser controlador · naturaleza del control (≥ 25 % acciones / votos / derecho a nombrar a la mayoría del consejo / control significativo)

## Notas
Lo pueden consultar sólo las autoridades. Actualízalo en cuanto cambie algo.
"""),
        ("carta-encargo-proveedor.md", "Carta de encargo al proveedor (puntos que debe contener)", """
## Objeto
Constitución, secretaría, domicilio social, registro de controladores, contabilidad, auditoría (si la coordinan) y primera declaración.

## Precio
- Tasas oficiales separadas (1.545 + 2.350 HKD; annual return 105).
- Qué NO incluye (auditoría, offshore claim, cambios).
- Precio del año 2.

## Licencia
- Número de licencia TCSP.

## Salida
- Cómo te entregan libros, registros y sellos si cambias de proveedor.
"""),
        ("pacto-socios-basico.md", "Pacto de socios básico (si hay más de una persona socia)", """
## Participación y aportaciones
## Gobierno: decisiones por unanimidad (venta, nuevos socios, deuda > [__] HKD, cambio del lugar de dirección)
## Transmisión de acciones: preferencia, arrastre y acompañamiento
## Salida y valoración
## Ley de Hong Kong y mediación previa
"""),
        ("poder-proveedor.md", "Poder para actuar ante el Companies Registry (puntos)", """
- Otorgante y apoderado.
- Facultades: presentar constitución, annual return y cambios ante el Companies Registry y el BR ante la IRD.
- Sin facultades bancarias.
- Si se otorga en España: notaría, apostilla y traducción si no está en inglés.
"""),
        ("carta-banco.md", "Carta de presentación al banco", """
Asunto: Solicitud de cuenta de empresa · Ortiz Product Studio Limited (BR n.º [___])

Somos un estudio de diseño y desarrollo de producto digital constituido en Hong Kong el [fecha]. La directora reside en Hong Kong desde [fecha].

- Actividad: [2 líneas, igual que en el BR]
- Clientes: [países y sectores]; monedas: HKD, USD, EUR.
- Volumen previsto año 1: [__] HKD.
- Web: [url]

Adjuntamos: certificado de constitución, BR, artículos, registro de accionistas y de controladores, pasaporte y prueba de domicilio de la directora, y dos contratos con clientes.
"""),
        ("expediente-offshore-claim.md", "Expediente de fuente del beneficio (offshore claim)", """
## Para qué
Tener preparado, mes a mes, lo que te pedirían si declaras que una parte del beneficio no es de fuente en Hong Kong. Si todo tu trabajo se hace en Hong Kong, no hay claim: este registro te sirve igualmente para probar dónde se dirige la sociedad.

## Registro mensual (una fila por persona y mes)
- Mes · persona · días trabajados en Hong Kong · días fuera (país) · proyectos · prueba (billetes, sellos, registro de accesos)

## Por contrato con cliente
- Cliente · país · quién negoció y desde dónde · dónde y cuándo se firmó · quién prestó el servicio y dónde · facturas · cobros

## Estructura
- Oficina y medios en Hong Kong · personas en Hong Kong · contratos con colaboradores y dónde trabajan

## Declaración de motivos (borrador para tu CPA)
- Qué hizo la sociedad para obtener el beneficio y dónde (DIPN 21), con referencia a cada prueba.
"""),
        ("checklist-documentacion.md", "Checklist de documentación", "\n".join(f"- [ ] {a} · {b} · {c} · {d}" for a, b, c, d in HK_DOC_CHECKLIST)),
    ]
    prompts = f"""# Prompts · Hong Kong Limited · 45 MIN CHALLENGE

> Úsalos para preparar, no para decidir: no sustituyen a un asesor fiscal colegiado en España ni a un CPA de Hong Kong.
> Caso de ejemplo inventado (Valeria Ortiz). Comprobado el {VERIFIED}.

## 1. Fuente del beneficio (DIPN 21)
```
{PROMPT_SOURCE}
```

## 2. Correo de presupuesto al proveedor (en inglés)
```
{PROMPT_PROVIDER}
```

## 3. Revisar artículos, carta de encargo o contrato de domicilio
```
{PROMPT_REVIEW}
```

## 4. Preguntas para tus asesores
```
{PROMPT_ADVISER}
```

## 5. Abogado del diablo
```
Mi plan: [perfil, test de fuente y cronograma]. Dame los 5 motivos más fuertes por los que una Limited de Hong Kong
podría ser una mala idea para mí (residencia, sede de dirección, fuente del beneficio, auditoría, banca), ordenados
por riesgo, con la fuente oficial de cada uno (cr.gov.hk, ird.gov.hk, boe.es). Marca (verificar) lo que pueda haber cambiado.
```
"""
    return {
        "slug": "hong-kong-ltd",
        "currency": "HKD",
        "fx_eur": 0.11,
        "verified": VERIFIED,
        "aviso": AVISO,
        "case_name": "Valeria Ortiz · Ortiz Product Studio Limited",
        "files": {
            "xlsx": "hong-kong-ltd-costes-plazos.xlsx",
            "docx": "guia-senior-hong-kong-ltd.docx",
            "zip": "documentos-modelo-hong-kong.zip",
            "ics": "calendario-obligaciones-hong-kong.ics",
            "csv": "calendario-obligaciones-hong-kong.csv",
            "md": "prompts-hong-kong-ltd.md",
        },
        "perfil": [
            ("Actividad y clientes (país y moneda)", "Diseño y desarrollo de producto digital (caso inventado) · EE. UU., Europa, Hong Kong (USD, EUR, HKD)"),
            ("Dónde vives hoy y dónde vivirás (fecha)", "Bilbao → Hong Kong, 1 mar. 2027"),
            ("Dónde se prestarán físicamente los servicios (y por quién)", "Hoy en Bilbao; desde el traslado, en Hong Kong (Valeria)"),
            ("Quién decidirá, firmará y gestionará la cuenta, y desde dónde", "Valeria, desde Hong Kong tras el traslado"),
            ("Facturación y beneficio previstos (HKD)", "Beneficio 1.200.000 (año tipo)"),
            ("Visado o permiso si te trasladas", "Permiso de trabajo o inversión (immd.gov.hk): confírmalo"),
            ("Presupuesto anual máximo", "35.000 HKD"),
            ("Alternativas que comparas", "Singapur Pte · Estonia OÜ · España"),
        ],
        "howto": [
            "Rellena el Perfil: la fila clave es dónde se prestan los servicios.",
            "Test de fuente: responde 1 o 0 en la columna «Tu caso».",
            "Costes: sustituye las filas amarillas (auditoría, asesoría) por presupuestos escritos.",
            "Impuesto: tu beneficio y el tipo de tu país si siguieras viviendo allí.",
            "Calendario: cambia las fechas amarillas; se recalcula.",
        ],
        "costs_year1": [
            ("Statrys · constitución (incluye tasas oficiales 3.895: 1.545 + BR 2.200 + levy 150; domicilio, secretario, sellos)", 7875, "statrys.com/pricing · oferta hasta el 31 dic. (normal 8.750)"),
            ("Contabilidad (desde 891,67 HKD/mes)", 10700, "statrys.com/pricing · «desde»"),
            ("Auditoría del primer ejercicio (supuesto)", 12000, "presupuesto de un CPA de Hong Kong: pide dos"),
            ("Cuenta Statrys", 0, "statrys.com/pricing"),
            ("Asesoría en España, año de salida (supuesto)", 16000, "presupuesto del caso: pide el tuyo"),
        ],
        "costs_next": [
            ("Renovación Statrys (domicilio, secretaría, renovación del BR)", 6966, "statrys.com/pricing"),
            ("Annual return (dentro de plazo)", 105, "cr.gov.hk/en/services/fees.htm"),
            ("Contabilidad", 10700, "statrys.com/pricing · «desde»"),
            ("Auditoría (supuesto)", 12000, "presupuesto de un CPA"),
        ],
        "tax_title": "Impuesto: dos tramos y escenario «sigo en España»",
        "tax_sheet": hk_tax_sheet,
        "day0": inc,
        "cronograma": cronograma,
        "cal_inputs": [("Fecha de constitución", inc), ("Cierre del ejercicio", fye), ("Fecha de traslado", date(2027, 3, 1))],
        "events": events,
        "cal_name": "Ortiz Product Studio Limited · cumplimiento (caso)",
        "providers": [
            ("Statrys · constitución", 7875, "Tasas oficiales 3.895, domicilio, secretario, sellos, ayuda con la cuenta; ~5 días hábiles", "Auditoría; renovación 6.966/año; offshore claim 2.000/año; contabilidad desde 891,67/mes", "https://statrys.com/pricing"),
            ("Osome · Essential", 4650, "Constitución (1.545) + BR 1 año (2.350), secretaría, annual return con tasa", "Domicilio (necesitas uno propio en HK); auditoría", "https://osome.com/hk/company-registration/"),
            ("Osome · Comprehensive", 7950, "Lo de Essential + domicilio 1 año y cambios ilimitados", "Auditoría; renovación no publicada en la página consultada", "https://osome.com/hk/company-registration/"),
            ("e-Registry (tú)", 3895, "Sólo tasas oficiales: constitución 1.545 + BR 2.350", "Secretario, domicilio, SCR: presupuesto", "https://www.eregistry.gov.hk/"),
        ],
        "banks": [
            ("Statrys", "0 HKD/mes; sin comisión de apertura (sujeto a aprobación)", "Alta 100 % online; FX desde 0,1 %", "SWIFT 60 recibir / 85 enviar", "https://statrys.com/pricing"),
            ("Airwallex Hong Kong", "Explore gratis; Grow 499 HKD/mes", "Multidivisa; FX desde 0,2 %", "Comisiones por operación aparte", "https://www.airwallex.com/hk/pricing"),
            ("HSBC (Business Integrated Account)", "Cuota según saldo medio (BusinessVantage 450/mes < 100.000 HKD)", "Banco local tradicional", "Apertura más lenta para no residentes: confírmalo", "https://www.business.hsbc.com.hk/en-gb/products/bia-propositions"),
        ],
        "bank_matrix": [
            ("Coste mensual", 30, [5, 5, 2]),
            ("Apertura en remoto", 30, [5, 4, 2]),
            ("Monedas (USD, EUR, HKD)", 20, [4, 5, 4]),
            ("Banco local para terceros", 20, [3, 3, 5]),
        ],
        "matrix": {
            "criteria": [("Fiscalidad real para tu caso", 25), ("Coste anual", 15), ("Requisitos de director y residencia", 15), ("Banca y cobros", 15), ("Credibilidad con tus clientes", 15), ("Traslado y permiso", 15)],
            "countries": ["Hong Kong Ltd", "Singapur Pte", "Estonia OÜ", "España"],
            "scenarios": [
                ("Valeria se muda a Hong Kong", [[5, 3, 2, 2], [3, 3, 4, 5], [4, 3, 5, 5], [3, 4, 4, 5], [4, 5, 2, 3], [5, 2, 1, 1]]),
                ("Si siguiera viviendo en España", [[1, 1, 1, 4], [2, 2, 4, 5], [4, 2, 5, 5], [3, 4, 4, 5], [4, 5, 2, 3], [1, 1, 1, 5]]),
            ],
        },
        "doc_checklist": HK_DOC_CHECKLIST,
        "sources": HK_SOURCES,
        "guide_title": "Guía senior · Limited en Hong Kong",
        "guide": guide,
        "zip_title": "Documentos modelo · Hong Kong Limited",
        "models": models,
        "prompts_md": prompts,
    }


HK_DOC_CHECKLIST = [
    ("Pasaporte en vigor", "KYC del proveedor y del banco", "PDF a color", "Copia certificada sólo si la piden: notaría + apostilla"),
    ("Prueba de domicilio < 3 meses", "KYC", "Factura o extracto", "Traducción jurada si no está en inglés"),
    ("Artículos de asociación y formulario de constitución firmados", "Companies Registry", "PDF firmado", "—"),
    ("Certificado de constitución y de BR", "Banco, clientes, IRD", "PDF", "—"),
    ("Registro de accionistas y de controladores", "Banco y autoridades", "PDF", "—"),
    ("Dos contratos o propuestas con clientes", "Banco (prueba de actividad)", "PDF", "—"),
    ("Poder al proveedor (si lo piden)", "Actuaciones ante el CR", "Escritura", "Notaría en España + apostilla + traducción"),
    ("Registro mensual de dónde se trabajó", "Fuente del beneficio y sede de dirección", "Hoja o expediente del zip", "—"),
]

HK_SOURCES = [
    ("Companies Registry", "Tasas: constitución 1.545 online / 1.720 papel; annual return 105 a 3.480", "https://www.cr.gov.hk/en/services/fees.htm"),
    ("Companies Registry", "FAQ de constitución: director, secretario, domicilio, capital, 1 hora", "https://www.cr.gov.hk/en/faq/local-company/incorporation.htm"),
    ("Companies Registry", "Registro de controladores significativos", "https://www.cr.gov.hk/en/scr/faq.htm"),
    ("Companies Registry", "Licencias TCSP (registro de licenciatarios)", "https://www.tcsp.cr.gov.hk/"),
    ("IRD", "Tabla de tasas del Business Registration (2.200 + 150 desde 1 abr. 2026)", "https://www.ird.gov.hk/eng/pdf/brfee_table.pdf"),
    ("IRD", "Impuesto sobre beneficios a dos tramos", "https://www.ird.gov.hk/eng/tax/bus_pft.htm"),
    ("IRD", "Fuente del beneficio: regla y servicios", "https://www.ird.gov.hk/eng/paf/bus_pft_tsp.htm"),
    ("IRD", "DIPN 21 · Locality of profits", "https://www.ird.gov.hk/eng/pdf/dipn21.pdf"),
    ("IRD", "Notas a la BIR51: reclamación offshore", "https://www.ird.gov.hk/eng/tax/bir51e_notes.htm"),
    ("IRD", "Estados financieros auditados con la declaración", "https://www.ird.gov.hk/eng/tax/bus_cpt.htm"),
    ("IRD", "FSIE: rentas pasivas de fuente extranjera", "https://www.ird.gov.hk/eng/tax/bus_fsie.htm"),
    ("IRD", "Medidas del Budget 2026-27", "https://www.ird.gov.hk/eng/tax/budget.htm"),
    ("BOE", "Ley 27/2014, art. 8 (sede de dirección efectiva) y art. 100 (TFI)", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328"),
    ("BOE", "Orden HFP/115/2023: jurisdicciones no cooperativas (actualizada 2026)", "https://www.boe.es/buscar/act.php?id=BOE-A-2023-3508"),
    ("Hacienda", "Convenio España–Hong Kong", "https://www.hacienda.gob.es/SGT/NormativaDoctrina/Tributaria/CDI/BOE_Hong-Kong.pdf"),
    ("AEAT", "Tipo del Impuesto sobre Sociedades", "https://sede.agenciatributaria.gob.es/Sede/impuesto-sobre-sociedades.html"),
    ("Statrys", "Constitución, renovación, offshore claim, contabilidad y cuenta", "https://statrys.com/pricing"),
    ("Osome", "Planes de constitución en Hong Kong", "https://osome.com/hk/company-registration/"),
    ("Airwallex", "Planes Hong Kong", "https://www.airwallex.com/hk/pricing"),
    ("HSBC", "Tarifas de cuentas de empresa", "https://www.business.hsbc.com.hk/en-gb/products/bia-propositions"),
]

PROMPT_PROVIDER = """Write a short email in English to [provider] asking for a fixed written quote for:
incorporation of a Hong Kong private company limited by shares, company secretary, registered office,
Significant Controllers Register and designated representative, bookkeeping, audit of the first financial statements
(by a Hong Kong CPA), first Profits Tax Return, and help opening a business account.
Ask them to separate: Companies Registry and Business Registration fees, their fees, what is NOT included,
year-2 renewal price, and the price and scope of any offshore claim service. Ask for their TCSP licence number."""

PROMPT_SOURCE = """Eres un analista que prepara (no decide) la cuestión de la fuente del beneficio en Hong Kong.
Te doy mi caso: [actividad, dónde estoy yo y mi equipo, dónde se negocian los contratos, dónde se presta el servicio,
oficina y personal en Hong Kong, quién dirige la sociedad y desde dónde].
1. Aplica la regla de la IRD (DIPN 21): qué ha hecho la sociedad para obtener el beneficio y dónde lo ha hecho;
   para comisiones por servicios, dónde se prestan los servicios.
2. Clasifica cada fuente de ingresos como onshore, offshore o mixta, con una línea de por qué.
3. Lista las pruebas que tendría que poder enseñar si la IRD pregunta, y las que me faltan.
4. Añade lo que pasa en mi país de residencia (residencia fiscal de la sociedad por su sede de dirección,
   transparencia fiscal internacional) y marca (preguntar al asesor) todo lo dudoso.
No inventes porcentajes ni sentencias. Cita la fuente de cada regla con URL."""

PROMPT_REVIEW = """Eres un revisor de documentos. No das asesoramiento: señalas dudas para un profesional de Hong Kong.
Te pego [los artículos de asociación modelo / la carta de encargo del proveedor / el contrato de domicilio].
1. Resume qué obliga a cada parte, plazos y precio, en 10 líneas.
2. Marca (preguntar) todo lo relativo a: renovación automática y precio del año 2, auditoría (quién la hace y si está incluida),
   offshore claim (qué incluye exactamente), custodia de los libros y del registro de controladores, salida del servicio.
3. Devuélvelo en una tabla: Cláusula | Qué dice | Riesgo (bajo/medio/alto) | Pregunta."""

PROMPT_ADVISER = """Prepara 15 preguntas para un asesor fiscal colegiado en España y un CPA en Hong Kong.
Caso: vivo en [ciudad] y me trasladaré a Hong Kong el [fecha]. Mi Limited se constituye el [fecha] y no factura hasta el traslado.
Clientes en [países]; equipo en [países].
Bloques: residencia fiscal del año de salida, sede de dirección efectiva de la sociedad (art. 8 Ley 27/2014),
transparencia fiscal internacional (art. 100 Ley 27/2014), convenio España–Hong Kong, fuente del beneficio (DIPN 21)
y offshore claim, impuesto a dos tramos, auditoría y calendario, sueldo y dividendos, qué pasa si vuelvo a España.
Ordénalas por importancia y cita la norma de cada una."""


if __name__ == "__main__":
    sg.build(hk_spec())
