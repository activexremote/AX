import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 63 · Dubái: tu empresa en una free zone con licencia, visado de
//  inversor y Emirates ID. Línea GLOBAL, versión PRO.
//
//  Caso de EJEMPLO, inventado: Andrés Lozano, consultor de producto digital
//  con pasaporte español, que se muda DE VERDAD a Dubái en enero de 2027 y
//  constituye «Alto Norte Digital FZ-LLC» (ficticia). Clientes en la UE y en
//  EE. UU.; prevé 650.000 AED de ingresos y 150.000 AED de gastos el año 1.
//  Compara cinco free zones con una matriz ponderada y elige RAKEZ (vive en
//  Dubái igualmente: el visado es de los Emiratos, no de un emirato).
//
//  Precios: los PUBLICADOS hoy por cada free zone (rakez.com, meydanfz.ae,
//  spcfz.ae, dmcc.ae). IFZA no publica precios: «presupuesto». Fiscalidad:
//  Federal Decree-Law 47/2022 (9 % sobre 375.000 AED), Ministerial Decision
//  131 de 2026 (Small Business Relief hasta periodos que terminan el
//  31/12/2029), IVA (umbral 375.000 AED, mof.gov.ae), Cabinet Decision 98 de
//  2024 (ESR), BOE-A-2007-1343 (convenio España–EAU), Orden HFP/115/2023
//  modificada por la Orden HAC/649/2026. Comprobado el 4–5 dic. 2026.
//
//  Información general, no asesoramiento. Las cifras salen de la hoja de
//  scripts/challenges/dubai-free-zone/build.py: si cambias una, cambia la otra.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "2026-12-04";

export const CASO = {
  nombre: "Andrés Lozano",
  empresa: "Alto Norte Digital FZ-LLC",
  actividad: "Consultoría de producto digital y desarrollo web",
  ingresos: 650000,
  gastos: 150000,
  beneficio: 500000,
  constitucion: "15/01/2027",
};

/** Las cinco free zones, en el orden de la hoja. */
export const FZ = ["Meydan", "RAKEZ", "SPC", "DMCC", "IFZA"] as const;
export const FZ_LUGAR = ["Dubái", "Ras al Jaima", "Sharjah", "Dubái", "Dubái"] as const;

export const CRITERIA = [
  { k: "Coste del año 1", w: 20 },
  { k: "Coste de renovación", w: 15 },
  { k: "Tu actividad en la lista", w: 15 },
  { k: "Dirección y percepción (banco, clientes)", w: 15 },
  { k: "Visados y cuota", w: 10 },
  { k: "Rapidez y trámite online", w: 10 },
  { k: "Espacio incluido", w: 15 },
] as const;

/** Notas 1–5 del caso inventado, [criterio][free zone]. Juicios del caso, no datos de mercado. */
export const SCORES: readonly (readonly number[])[] = [
  [3, 4, 5, 1, 3],
  [3, 5, 4, 1, 3],
  [5, 5, 4, 5, 5],
  [5, 3, 3, 5, 4],
  [4, 4, 5, 4, 4],
  [5, 4, 4, 3, 4],
  [4, 5, 3, 4, 3],
];

export const SCENARIOS = {
  base: CRITERIA.map((c) => c.w as number),
  dubai: [10, 10, 15, 30, 10, 10, 15],
  coste: [30, 25, 10, 10, 5, 10, 10],
} as const;

export function nota(fi: number, w: readonly number[] = SCENARIOS.base): number {
  return SCORES.reduce((a, row, ri) => a + row[fi] * w[ri], 0) / 100;
}

/** Coste del año 1 con un visado, en AED, con lo que publica cada free zone. null = presupuesto. */
export const COSTE1: readonly { fz: string; lineas: readonly (readonly [string, number | null])[]; total: number | null; nota: string }[] = [
  { fz: "Meydan", lineas: [["Licencia con flexi desk", 12500], ["Visado, Emirates ID y medical", null]], total: null, nota: "Visados aparte, vía mResidency: pide presupuesto" },
  { fz: "RAKEZ", lineas: [["Paquete con licencia y 1 visado de residencia", 14000]], total: 14000, nota: "Renovación al mismo precio (garantía publicada)" },
  {
    fz: "SPC",
    lineas: [
      ["Licencia Standard", 6875],
      ["Cupo de visado", 1600],
      ["Establishment card (2 años)", 640],
      ["E-channel", 2280],
      ["Visado de inversor + Emirates ID", 2530],
      ["Prueba médica", 365],
      ["Cambio de estatus (dentro de EAU)", 700],
    ],
    total: 14990,
    nota: "Tasas de gobierno publicadas, aparte del paquete",
  },
  { fz: "DMCC", lineas: [["Jump Start · flexi desk estándar con 1 visado", 43780]], total: 43780, nota: "Pago anticipado, 1 año" },
  { fz: "IFZA", lineas: [["Paquete", null]], total: null, nota: "No publica precios: presupuesto por escrito" },
];

export const IMPUESTO = {
  umbral: 375000,
  tipo: 0.09,
  sinRelief: Math.round((500000 - 375000) * 0.09),
  sbrUmbral: 3000000,
  ivaUmbral: 375000,
  ivaVoluntario: 187500,
};

export const PERFIL_TEMPLATE = `Persona y pasaporte:
Dónde vivirás de verdad (ciudad, desde qué fecha):
Actividad exacta (cómo la describirías a un banco):
Clientes por país y moneda (%):
Ingresos previstos año 1 (AED):
Gastos previstos año 1 (AED):
¿Socios? ¿Personas físicas o sociedades?:
Visados que necesitas (tú, familia, equipo):
¿Necesitas oficina física o basta flexi desk?:
Presupuesto máximo año 1 y años siguientes (AED):`;

export const PERFIL_EXAMPLE = `Persona: Andrés Lozano (ficticio), pasaporte español
Dónde vivirás: Dubái, desde el 10/01/2027; baja en España antes de salir
Actividad: consultoría de producto digital y desarrollo web para empresas
Clientes: 60 % UE (EUR) · 40 % EE. UU. (USD)
Ingresos año 1: 650.000 AED · Gastos año 1: 150.000 AED
Socios: ninguno (persona física única)
Visados: 1 (inversor)
Espacio: flexi desk o coworking
Presupuesto: 25.000 AED el año 1 sin seguro ni contabilidad`;

export const PROMPT_ACTIVIDADES = `Actúa como especialista en licencias de free zones de los Emiratos. No das asesoramiento legal.
Mi negocio: [describe lo que vendes, a quién y cómo cobras].
Free zones candidatas: [RAKEZ, Meydan, SPC, DMCC, IFZA].
1. Propón 3–5 actividades de licencia que describan mi negocio con precisión (no más amplias de lo necesario).
2. Para cada una, qué grupo o categoría suele tener y si puede pedir aprobación externa.
3. Señala cualquier actividad que un banco pueda ver como de mayor riesgo (cripto, trading, pagos, consultoría «general»).
4. Dime qué debo preguntar a cada free zone para confirmar el nombre y el código exactos de su lista oficial.
Responde en una tabla. Marca con (confírmalo) todo lo que no esté en una fuente oficial.`;

export const PROMPT_PROVEEDOR = `Prepara un correo en inglés para pedir un presupuesto CERRADO por escrito a [free zone].
Datos: 1 accionista persona física (pasaporte español), 1 visado de inversor, actividades [lista], flexi desk.
Pide el desglose línea a línea, año 1 y renovación año 2 y 3:
licencia, registro, establishment card, e-channel o immigration card, cupo de visado, entry permit,
cambio de estatus, prueba médica, Emirates ID, sello o visado electrónico, seguro médico si lo exigen,
espacio, cuentas auditadas si las exigen para renovar, y qué NO incluye.
Pregunta también plazos reales de cada paso y si el precio de renovación está garantizado.`;

export const PROMPT_BANCO = `Redacta la «business profile letter» para abrir la cuenta de empresa en un banco de los Emiratos.
Empresa: [nombre, free zone, número de licencia]. Accionista y manager: [nombre, Emirates ID en trámite/emitido].
Actividad real: [qué haces, para quién, cómo entregas]. Clientes previstos: [países, % y moneda].
Facturación prevista 12 meses: [AED]. Pagos entrantes previstos al mes: [número e importe medio].
Proveedores y salidas previstas: [quién y dónde]. Origen del capital inicial: [ahorros, con extractos].
Tono sobrio, una página, sin adjetivos. Lista al final los documentos que adjunto.`;

export const PROMPT_ASESOR = `Prepara 20 preguntas para un asesor fiscal colegiado en España y otro registrado ante la FTA de los Emiratos.
Caso: me mudo a [ciudad] el [fecha], constituyo [empresa] en [free zone], clientes en [países].
Agrúpalas en: mi residencia fiscal en España el año de salida, la sede de dirección efectiva de la sociedad,
convenio España–EAU (art. 4 y personas físicas no nacionales), transparencia fiscal internacional,
establecimiento permanente si tengo clientes o equipo en España, impuesto de sociedades de los EAU
(Small Business Relief frente a Qualifying Free Zone Person), IVA de los EAU, CRS e intercambio de información,
y qué documentos guardar cada año. Ordénalas de más a menos riesgo.`;

export const CALCULO = `Impuestos!C8   =MAX(0,C6-Supuestos!C14)*Supuestos!C15              → impuesto sin Small Business Relief
Impuestos!C10  =IF(AND(C4<=Supuestos!C16,C9="Sí",C7="No"),0,C8)  → con SBR elegida (y sin régimen QFZP): 0
Impuestos!C14  =IF(C12>Supuestos!C17,"Registro obligatorio",IF(C12>Supuestos!C18,"Registro voluntario posible","No"))
Costes!D12     =IF(COUNTIF(D5:D11,"presupuesto")+COUNTBLANK(D5:D11)>0,"incompleto",SUM(D5:D11))
Matriz!D12     =SUMPRODUCT($C$4:$C$10,D4:D10)/100                 → nota ponderada
Matriz!D13     =RANK(D12,$D$12:$H$12)                             → puesto
Matriz!C15     =INDEX($D$3:$H$3,MATCH(MAX(D12:H12),D12:H12,0))    → ganadora
(En una hoja en español: SUMAPRODUCTO, JERARQUIA, INDICE, COINCIDIR, CONTAR.SI, CONTAR.BLANCO.)`;

export const TEMPLATE = `# Tu empresa en una free zone de los Emiratos · 45 MIN CHALLENGE PRO

> Información general con fuentes oficiales comprobadas el 4 de diciembre de 2026. **No es
> asesoramiento legal ni fiscal.** El caso (Andrés Lozano y Alto Norte Digital FZ-LLC) es inventado.
> Confírmalo todo con la free zone, con un asesor registrado ante la FTA y con un asesor fiscal
> colegiado en España.

Descargables: costes-plazos-free-zone.xlsx · guia-senior-free-zone.docx · documentos-modelo-free-zone.zip ·
calendario-obligaciones-free-zone.ics · calendario-obligaciones-free-zone.csv · prompts-free-zone.md

## 0. Cuándo NO te sirve

- **Si sigues viviendo en España.** Eres residente fiscal en España (art. 9 de la Ley 35/2006 del IRPF) y
  tributas aquí por todo. Si diriges la sociedad desde España, la sociedad también puede ser residente
  en España por su sede de dirección efectiva (art. 8 de la Ley 27/2014) y, además, cabe la transparencia
  fiscal internacional (art. 100 LIRPF).
- **Si tienes clientes, equipo o un lugar fijo en España**: riesgo de establecimiento permanente.
- **Si esperas «0 %» por ser free zone**: la consultoría a clientes extranjeros no suele ser actividad
  cualificada. Tu escudo, si cumples, es Small Business Relief.
- **CRS**: los Emiratos intercambian información financiera. Tu cuenta se comunica al país de tu residencia.
- **Ojo con el convenio España–EAU** (BOE-A-2007-1343, art. 4): para los Emiratos, una persona física es
  residente si está domiciliada allí **y es nacional de los EAU**. Con pasaporte español, el desempate del
  convenio no te ampara: decide la ley española. Confírmalo con tu asesor.

## 1. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 2. Lo que publica cada free zone hoy (AED, año 1, 1 visado)

| Free zone | Qué publica | Total año 1 | Ojo |
|---|---|---|---|
| Meydan | Licencia con flexi desk 12.500 | presupuesto | Visados aparte (mResidency) |
| RAKEZ | Paquete con licencia y 1 visado 14.000 | 14.000 | Renovación al mismo precio garantizada |
| SPC | Licencia 6.875 + tasas de gobierno publicadas | 14.990 | E-channel 2.280, visado de inversor + Emirates ID 2.530 |
| DMCC | Jump Start flexi desk con 1 visado 43.780 | 43.780 | Pago anticipado de 1 año |
| IFZA | No publica precios | presupuesto | Pide desglose por escrito |

Suma aparte: seguro médico (SPC publica «desde 450 AED/mes» como referencia), banco (Wio Business
Essential 99 AED/mes), contabilidad y, si la free zone las pide, cuentas auditadas.

## 3. Matriz ponderada (caso)

| Criterio | Peso | Meydan | RAKEZ | SPC | DMCC | IFZA |
|---|---|---|---|---|---|---|
${CRITERIA.map((c, i) => `| ${c.k} | ${c.w} | ${SCORES[i].join(" | ")} |`).join("\n")}
| **Nota** | 100 | ${FZ.map((_, i) => nota(i).toFixed(2).replace(".", ",")).join(" | ")} |

Escenario «dirección en Dubái» (dirección y percepción 30): gana Meydan. Escenario «coste mínimo»: gana RAKEZ.

## 4. Impuesto de sociedades (Federal Decree-Law 47/2022)

- 0 % hasta 375.000 AED de base imponible y 9 % por encima.
- **Small Business Relief**: ingresos ≤ 3.000.000 AED; se elige en la declaración. Ministerial Decision
  131 de 2026: vale para periodos que terminan como tarde el 31/12/2029. No la puede elegir una
  Qualifying Free Zone Person.
- **Qualifying Free Zone Person**: 0 % sobre ingresos cualificados (actividades de una lista cerrada),
  sustancia adecuada, cuentas auditadas y no superar el de minimis (lo menor de 5 % de ingresos o 5 M AED).
- Registro: en EmaraTax. Multa por registro tardío: 10.000 AED (mof.gov.ae).
- Caso: beneficio 500.000 AED → sin SBR, (500.000 − 375.000) × 9 % = 11.250 AED; con SBR, 0.

## 5. IVA

Registro obligatorio si los suministros gravados superan 375.000 AED en 12 meses (o se espera superarlos
en los 30 días siguientes); voluntario desde 187.500 AED. Los servicios exportados a tipo cero también
cuentan para el umbral. Caso: 650.000 AED → registro obligatorio.

## 6. Fórmulas de la hoja

\`\`\`
${CALCULO}
\`\`\`

## 7. Prompts

\`\`\`
${PROMPT_ACTIVIDADES}
\`\`\`

\`\`\`
${PROMPT_PROVEEDOR}
\`\`\`

\`\`\`
${PROMPT_BANCO}
\`\`\`

\`\`\`
${PROMPT_ASESOR}
\`\`\`
`;

export const CHECKLIST = [
  { key: "espana", label: "Te vas de verdad", detail: "Fecha de salida, baja en el padrón y modelo 030, y plan para pasar menos de 183 días en España y sacar de allí tu centro de intereses." },
  { key: "actividad", label: "Actividades exactas", detail: "3–5 actividades que describen lo que facturas, confirmadas por escrito con la lista oficial de la free zone." },
  { key: "presupuestos", label: "Presupuestos cerrados", detail: "Desglose por escrito de año 1 y renovación en al menos dos free zones; lo que no publican, pedido como presupuesto." },
  { key: "matriz", label: "Matriz y escenarios", detail: "Pesos que suman 100, nota ponderada y los dos escenarios: sabes si tu ganadora gana 2 de 3." },
  { key: "alta", label: "Alta presentada", detail: "Nombre, actividades, pasaporte, foto y dirección de residencia subidos; licencia y certificado de constitución descargados." },
  { key: "visado", label: "Visado y Emirates ID", detail: "Entry permit o cambio de estatus, prueba médica, biometría y Emirates ID; seguro médico en vigor desde el primer día." },
  { key: "banco", label: "Banco con expediente", detail: "Carta de perfil, contratos o propuestas firmadas, web y origen de fondos; solicitud en Wio y una segunda en paralelo." },
  { key: "ct", label: "Impuesto de sociedades", detail: "Registro en EmaraTax dentro de plazo y decisión documentada entre Small Business Relief y régimen de free zone." },
  { key: "iva", label: "IVA vigilado", detail: "Contador de 12 meses de suministros gravados con alerta en 187.500 y 375.000 AED." },
  { key: "calendario", label: "Calendario importado", detail: "El .ics en tu calendario: renovaciones, declaraciones, UBO, seguro y fechas de España." },
] as const;

export const VIDEO: VideoScript = {
  slug: "dubai-free-zone",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO de la línea Global."],
        [3400, "En 45 minutos vas a montar tu empresa en una free zone de los Emiratos con precio cerrado y sin sorpresas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El resultado: una hoja que compara cinco free zones con los precios que publican hoy."],
        [5500, "El coste del año uno y de cada renovación, una matriz ponderada y el cronograma día a día."],
        [11500, "Además: el impuesto de sociedades calculado, el IVA vigilado y el calendario de obligaciones en tu agenda."],
        [17000, "Nuestro caso es inventado: Andrés, consultor de producto digital, que se muda a Dubái de verdad."],
      ],
    },
    {
      id: "cuando-no",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Antes de nada: cuándo una free zone NO te sirve."],
        [4000, "Si sigues viviendo en España, tributas en España por todo. La licencia no cambia dónde vives."],
        [9500, "Si diriges la sociedad desde España, puede ser residente aquí por su sede de dirección efectiva."],
        [15000, "Y si tienes clientes o equipo en España, cuidado con el establecimiento permanente y la transparencia fiscal internacional."],
        [21000, "Los Emiratos intercambian información con CRS. Esto va de cumplir, no de esconder."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Cuatro trabajos y la herramienta para cada uno."],
        [3500, "Para constituir comparamos RAKEZ, Meydan y SPC: las tres publican sus precios."],
        [9500, "El banco, Wio Business: alta desde el móvil y plan Essential a 99 dírhams al mes."],
        [15000, "Los impuestos, en EmaraTax, el portal de la autoridad fiscal. Gratis."],
        [19500, "Y la hoja del challenge, en Google Sheets o Excel."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas antes de empezar."],
        [3500, "Las tres free zones: rakez.com, meydanfz.ae y spcfz.ae."],
        [9000, "EmaraTax en tax.gov.ae y UAE Pass, que será tu identidad digital cuando tengas el Emirates ID."],
        [15000, "Y Wio Business, de momento sólo para mirar."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 16000,
      captions: [
        [0, "Descarga los seis archivos del challenge."],
        [3500, "La hoja de costes y plazos, la guía senior y la carpeta de documentos modelo."],
        [9000, "El calendario de obligaciones en .ics y csv, y los prompts para preparar a tus asesores."],
      ],
    },
    {
      id: "perfil",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "perfil",
      captions: [
        [0, "Pestaña Supuestos. Andrés escribe su perfil en diez líneas."],
        [5000, "Dónde vivirá de verdad y desde cuándo: Dubái, el 10 de enero de 2027."],
        [10000, "Su actividad, tal como se la explicaría a un banco. Clientes: 60 % en Europa y 40 % en Estados Unidos."],
        [16000, "Ingresos previstos: 650.000 dírhams. Gastos: 150.000. Un solo visado."],
        [20500, "Te toca: escribe tu perfil."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "actividades",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Primera decisión de verdad: las actividades de la licencia."],
        [4000, "Buscamos en la lista de la free zone: consultoría de gestión, diseño de sistemas y software, desarrollo web."],
        [10500, "Truco de quien lo ha hecho muchas veces: elige actividades estrechas que coincidan con tus facturas."],
        [16500, "Una actividad amplia o rara, como trading o cripto, es la que hace dudar al banco y pide aprobaciones externas."],
      ],
    },
    {
      id: "costes",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pestaña Costes: lo que cada free zone publica hoy, línea a línea."],
        [4500, "SPC: licencia de 6.875 dírhams, pero suma las tasas de gobierno que publica aparte. Total: 14.990."],
        [11000, "RAKEZ: un paquete de 14.000 con licencia y un visado de residencia."],
        [15500, "Meydan: 12.500 con flexi desk; los visados, aparte. DMCC: 43.780 con un visado."],
        [21000, "IFZA no publica precios. Celda vacía y una palabra: presupuesto."],
      ],
    },
    {
      id: "renovacion",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "costes",
      captions: [
        [0, "El año uno engaña. Lo que pesa es la renovación."],
        [4000, "RAKEZ publica que la renovación se queda al mismo precio. Eso vale dinero en el año dos y en el tres."],
        [10000, "Suma lo que nadie pone en el paquete: seguro médico, banco y contabilidad."],
        [15500, "Y pide presupuesto cerrado por escrito, con lo que no incluye. Te toca."],
      ],
    },
    {
      id: "matriz",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pestaña Matriz: siete criterios y cien puntos de peso."],
        [4500, "Andrés da 20 al coste del año uno y 15 a la renovación, a sus actividades, a la percepción y al espacio."],
        [11000, "SUMAPRODUCTO hace el resto: RAKEZ, 4,30. Meydan, 4,05. SPC, 4,00."],
        [17000, "DMCC es la de más prestigio, pero en su caso cuesta tres veces más."],
      ],
    },
    {
      id: "escenarios",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "matriz",
      captions: [
        [0, "¿Y si cambian las prioridades?"],
        [3500, "Si un banco o un cliente te exige dirección en Dubái, gana Meydan."],
        [8500, "Si manda el coste, RAKEZ gana con más margen. Gana dos de tres."],
        [13500, "Y una joya: tu visado es de los Emiratos. Con licencia de Ras al Jaima puedes vivir en Dubái."],
        [18500, "Te toca: tu matriz y tus escenarios."],
      ],
    },
    {
      id: "alta",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El alta, en el portal de la free zone. Todo en línea."],
        [4000, "Nombre de la empresa: tres opciones, por si la primera está cogida o es de las que no se aceptan."],
        [9500, "Actividades, accionista y manager: Andrés es las dos cosas."],
        [14500, "Sube el pasaporte, la foto en fondo blanco y un justificante de domicilio."],
        [19500, "Firma electrónica, pago, y la licencia y el certificado de constitución llegan en PDF."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "alta",
      captions: [
        [0, "La carpeta de documentos: lo que se apostilla y lo que no."],
        [4500, "Como persona física, basta el pasaporte en vigor con más de seis meses. Sin apostilla."],
        [9500, "Si el accionista fuera una sociedad: certificado, estatutos y acuerdo, apostillados y con traducción si la piden."],
        [15500, "Truco: apostilla antes de viajar. Desde Dubái, cada papel español tarda semanas."],
        [20500, "Te toca: presenta tu alta."],
      ],
    },
    {
      id: "visado",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Con la licencia, el visado de inversor y el Emirates ID."],
        [4000, "Establishment card e inmigración, entry permit y, si ya estás dentro del país, cambio de estatus."],
        [10000, "Prueba médica en un centro autorizado y biometría para el Emirates ID."],
        [15000, "Seguro médico en vigor antes de empezar: en Dubái es obligatorio para residir."],
        [20000, "Plazos orientativos en el cronograma. Confírmalos con tu free zone: cambian por temporada."],
      ],
    },
    {
      id: "banco",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "banco",
      captions: [
        [0, "El banco. Lo que de verdad abre la cuenta no es la licencia."],
        [4500, "Es el expediente: visado de residencia y Emirates ID, contratos o propuestas de clientes, una web y el origen de tus fondos."],
        [11500, "En Wio Business, el alta va desde la app con UAE Pass y escanea la licencia."],
        [16500, "Truco: pide en paralelo una segunda cuenta en otro banco. Si la primera tarda, no te quedas sin cobrar."],
        [21500, "Te toca: prepara tu expediente."],
      ],
    },
    {
      id: "impuestos",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Impuesto de sociedades: 0 % hasta 375.000 dírhams de beneficio y 9 % por encima."],
        [5000, "El mito: «en free zone pagas 0 %». Sólo con ingresos cualificados, y la consultoría a clientes extranjeros no suele serlo."],
        [12000, "La vía de Andrés es Small Business Relief: ingresos de hasta 3 millones, prorrogada hasta 2029."],
        [17500, "Sin ella pagaría 11.250 dírhams sobre 500.000 de beneficio. Con ella, cero. Pero declara igual."],
      ],
    },
    {
      id: "iva",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "impuestos",
      captions: [
        [0, "El IVA de los Emiratos es del 5 % y el registro es obligatorio por encima de 375.000 dírhams."],
        [5500, "Joya: lo que facturas a clientes de fuera, a tipo cero, también cuenta para el umbral."],
        [11000, "Andrés factura 650.000: tiene que registrarse en EmaraTax, aunque no repercuta IVA."],
        [16500, "Te toca: registro en EmaraTax y tu cálculo."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "espana",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "El lado español, que es donde suelen llegar los problemas."],
        [4000, "El convenio con los Emiratos dice que, para ellos, una persona es residente si está domiciliada allí y es nacional."],
        [10500, "Con pasaporte español, el desempate del convenio no te ampara: decide la ley española, con sus 183 días y su centro de intereses."],
        [17500, "Los Emiratos no están hoy en la lista española de jurisdicciones no cooperativas. Revísala cada año."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cinco errores que vemos siempre."],
        [3500, "Elegir por el precio del año uno. Arreglo: renovación a tres años."],
        [8000, "Una actividad amplia «por si acaso». Arreglo: la que coincide con tus facturas."],
        [12500, "No registrarse en el impuesto de sociedades: son 10.000 dírhams de multa."],
        [17000, "Y seguir dirigiendo desde España. Arreglo: vivir, decidir y firmar desde los Emiratos."],
      ],
    },
    {
      id: "calendario",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "calendario",
      captions: [
        [0, "Último paso: el calendario de obligaciones."],
        [3500, "Registro del impuesto de sociedades, declaraciones de IVA, la declaración anual nueve meses después del cierre."],
        [10000, "Renovación de la licencia, del seguro y del visado, y el registro de titulares reales al día."],
        [15500, "Importa el .ics y no perderás un plazo. Te toca."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "decision",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final: el panel de la hoja."],
        [4000, "Free zone elegida, coste del año uno y del año dos, escenarios que gana."],
        [9500, "Impuesto calculado, IVA vigilado y el cronograma con fechas."],
        [14500, "Y una lista de preguntas abiertas para tus dos asesores."],
      ],
    },
    {
      id: "asesor",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Lleva el caso a dos asesores: uno colegiado en España y otro registrado ante la FTA."],
        [5500, "El prompt de la carpeta te prepara veinte preguntas ordenadas por riesgo."],
        [11000, "La primera, siempre: ¿desde dónde se dirige de verdad mi sociedad?"],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 16000,
      captions: [
        [0, "Ya tienes tu free zone elegida, con números, plazos y fuentes."],
        [5000, "Siguiente challenge: tu residencia en los Emiratos y el certificado de residencia fiscal."],
        [11000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "perfil",
      title: "Escribe tu perfil",
      minutes: 4,
      steps: [
        "Abre costes-plazos-free-zone.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Supuestos: sustituye lo amarillo por tus datos (C4:C13) y pon el cambio AED/EUR del día en C20.",
        "Escribe tu actividad como se la explicarías a un banco, en una frase, sin adjetivos.",
        "Si no vas a vivir en los Emiratos, para aquí y lee «Cuándo NO te sirve» en guia-senior-free-zone.docx.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "costes",
      title: "Pon los precios publicados y pide presupuestos",
      minutes: 6,
      steps: [
        "Pestaña Costes: revisa cada línea de las cinco free zones y abre su fuente (columna de la derecha).",
        "Rellena lo que esté vacío con los presupuestos que recibas; no inventes: deja «presupuesto» si aún no lo tienes.",
        "Añade seguro médico, banco y contabilidad en las filas comunes.",
        "Envía el correo del prompt a dos free zones como mínimo pidiendo desglose de año 1 y renovación.",
      ],
      copy: { label: "Copiar prompt de presupuesto", text: PROMPT_PROVEEDOR },
      links: [
        { label: "RAKEZ · paquete para pymes", url: "https://rakez.com/en/promotions/sme-business-setup" },
        { label: "SPC · precios y tasas", url: "https://www.spcfz.ae/blogs/why-spc-free-zone/" },
        { label: "Meydan · licencia", url: "https://www.meydanfz.ae/blog/meydan-free-zone-licence-package" },
      ],
    },
    {
      id: "matriz",
      title: "Matriz ponderada y escenarios",
      minutes: 4,
      steps: [
        "Pestaña Matriz: reparte tus pesos en C4:C10 (deben sumar 100: mira C11).",
        "Pon tus notas de 1 a 5 en D4:H10. La fila de coste, con lo que te dé la pestaña Costes.",
        "Mira D12:H13 (nota y puesto), C15 (ganadora) y J15:L15 (ganadora de cada escenario): ¿cuántos gana la tuya?",
      ],
      copy: { label: "Copiar prompt de actividades", text: PROMPT_ACTIVIDADES },
    },
    {
      id: "alta",
      title: "Prepara y presenta el alta",
      minutes: 5,
      steps: [
        "Abre documentos-modelo-free-zone.zip → 01-checklist-documentos.md y marca lo que ya tienes.",
        "Pasaporte con más de 6 meses de validez, foto en fondo blanco y justificante de domicilio, en PDF.",
        "Tres nombres de empresa por orden de preferencia, sin palabras reservadas (Dubai, Emirates, bank…).",
        "En el portal de tu free zone: crea la cuenta y deja el alta en borrador hasta tener el presupuesto firmado.",
      ],
      links: [{ label: "RAKEZ · empezar", url: "https://rakez.com/Join-Us/Getting-Started" }],
    },
    {
      id: "banco",
      title: "Prepara el expediente del banco",
      minutes: 4,
      steps: [
        "Con el prompt de abajo, redacta tu carta de perfil (plantilla 04-carta-perfil-banco.md del zip).",
        "Reúne 2–3 contratos o propuestas firmadas, tu CV, la web y 6 meses de extractos que expliquen tus fondos.",
        "Descarga la app Wio Business y revisa el plan Essential; prepara una segunda solicitud en Mashreq NEO BIZ.",
      ],
      copy: { label: "Copiar prompt de la carta al banco", text: PROMPT_BANCO },
      links: [{ label: "Wio Business", url: "https://wio.io/easy-onboarding" }],
    },
    {
      id: "impuestos",
      title: "Calcula sociedades e IVA",
      minutes: 4,
      steps: [
        "Pestaña Impuestos: C4 y C5 leen tus ingresos y gastos de Supuestos; mira el impuesto en C8 (sin SBR) y en C10 (a pagar).",
        "Contesta en C7 si eres Qualifying Free Zone Person y en C9 si eliges Small Business Relief; mira el aviso de C11.",
        "Mira C14: si sale «Registro obligatorio», apunta en el calendario el registro de IVA.",
        "Crea tu cuenta en EmaraTax (tax.gov.ae) para registrar la sociedad en cuanto tengas la licencia.",
      ],
      links: [{ label: "EmaraTax (FTA)", url: "https://eservices.tax.gov.ae/" }],
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 3,
      steps: [
        "Google Calendar → Configuración → Importar y exportar → sube calendario-obligaciones-free-zone.ics.",
        "Cambia las fechas del caso por las tuyas (constitución, cierre del ejercicio, caducidad del visado).",
        "Añade a cada evento el enlace a su fuente desde calendario-obligaciones-free-zone.csv.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Free zone en los Emiratos: costes, matriz, impuestos y prompts",
  template: TEMPLATE,
  filename: "free-zone-emiratos-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu free zone elegida con precio publicado o presupuesto cerrado, coste a 3 años, alta, visado, banco e impuestos planificados.",
  template: "Hoja con fórmulas (costes, matriz, impuestos, cronograma), guía senior, 8 documentos modelo, calendario .ics y prompts.",
  checklist: "Residencia real, actividades, presupuestos, matriz, alta, visado y Emirates ID, banco, sociedades, IVA y calendario.",
};

export const PRO: Pro = {
  verifiedAt: VERIFIED,
  tools: [
    {
      job: "Constituir la sociedad con precio publicado",
      pick: {
        name: "RAKEZ (Ras Al Khaimah Economic Zone)",
        signup: "https://rakez.com/en/promotions/sme-business-setup",
        why: "Paquete con licencia y un visado de residencia, hasta 10 actividades, coworking y renovación al mismo precio garantizada.",
        plan: "Paquete todo incluido 14.000 AED al año con 1 visado; visados adicionales 4.000 AED cada uno (hasta 3).",
      },
      reason:
        "En el caso gana por la renovación: publica que el precio se mantiene, y eso pesa más que ahorrar mil dírhams el año uno. Incluye el visado y espacio de coworking, y el alta es digital. Si un banco o un cliente te exige dirección en Dubái, la alternativa es Meydan; si buscas el año uno más barato con tasas publicadas una a una, SPC.",
      alternatives: [
        {
          name: "Meydan Free Zone",
          signup: "https://www.meydanfz.ae/blog/meydan-free-zone-licence-package",
          why: "Dirección en Dubái y licencia con flexi desk; versión exprés Fawri publicada aparte.",
          plan: "Desde 12.500 AED con flexi desk; Fawri 15.000 AED. Visados, prueba médica y Emirates ID aparte (presupuesto).",
        },
        {
          name: "SPC Free Zone (Sharjah Publishing City)",
          signup: "https://www.spcfz.ae/blogs/why-spc-free-zone/",
          why: "Publica cada tasa de gobierno por separado: el presupuesto más transparente.",
          plan: "Licencia E-Publishing 4.999, E-commerce 5.750 o Standard 6.875 AED; visado de inversor con Emirates ID 2.530 AED aparte.",
        },
      ],
    },
    {
      job: "Abrir la cuenta de empresa",
      pick: {
        name: "Wio Business",
        signup: "https://wio.io/easy-onboarding",
        why: "Alta 100 % digital desde la app y cuenta multidivisa gratuita incluida.",
        plan: "Essential 99 AED/mes (2 usuarios, 10 transferencias locales gratis); Grow 249 AED/mes.",
      },
      reason:
        "Para una sociedad de una persona con clientes fuera, el alta desde el móvil y la cuenta multidivisa ahorran semanas. Ningún banco garantiza la apertura: lo que la consigue es el expediente (residencia, contratos, web, origen de fondos). Por eso se pide una segunda cuenta en paralelo.",
      alternatives: [
        {
          name: "Mashreq NEO BIZ",
          signup: "https://www.mashreq.com/en/uae/neobiz/open-account/",
          why: "Banco tradicional con cuenta digital para pymes y opción sin saldo mínimo.",
          plan: "NEO BIZ Lite: sin saldo mínimo y 200 AED/mes; Prime con saldo medio de 50.000 AED.",
        },
        {
          name: "Emirates NBD Business Banking",
          signup: "https://www.emiratesnbd.com/en/business-banking",
          why: "El mayor banco de Dubái, útil si tus clientes o proveedores ya trabajan con él.",
          plan: "Tarifas según cuenta: pide la tabla de tarifas (KFS) antes de solicitarla.",
        },
      ],
    },
    {
      job: "Registrar el impuesto de sociedades y el IVA",
      pick: {
        name: "EmaraTax (Federal Tax Authority)",
        signup: "https://eservices.tax.gov.ae/",
        why: "El portal oficial: registro, declaraciones y certificados con UAE Pass.",
        plan: "Gratis. Multa por registro tardío en sociedades: 10.000 AED.",
      },
      reason:
        "No hay alternativa al portal oficial para registrarte y declarar. Lo que sí eliges es quién lo lleva: tú, con la guía, o un agente fiscal registrado ante la FTA. Con Small Business Relief la declaración es más sencilla, pero hay que presentarla.",
      alternatives: [
        {
          name: "UAE Pass",
          signup: "https://uaepass.ae/",
          why: "La identidad digital con la que entras en EmaraTax y en los portales del Gobierno.",
          plan: "Gratis; la cuenta verificada necesita el Emirates ID.",
        },
        {
          name: "Registro de agentes fiscales de la FTA",
          signup: "https://tax.gov.ae/en/tax.agents.aspx",
          why: "Para que una persona registrada ante la FTA presente por ti y responda a sus requerimientos.",
          plan: "Presupuesto de cada agente.",
        },
      ],
    },
    {
      job: "Comparar free zones, costes e impuestos",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Abre la hoja del challenge con fórmulas, validaciones y formato condicional; compártela con tus asesores.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason:
        "La decisión se revisa con dos asesores en dos países: un enlace compartido con historial de versiones evita mandar diez adjuntos. El .xlsx se abre igual en Excel si tu asesor trabaja ahí.",
      alternatives: [
        {
          name: "Microsoft Excel para la web",
          signup: "https://excel.cloud.microsoft/",
          why: "Si tu asesoría trabaja en Excel: mismo archivo, sin conversión.",
          plan: "Gratis con cuenta Microsoft; Microsoft 365 de pago para la app de escritorio.",
        },
        {
          name: "Airtable",
          signup: "https://airtable.com/pricing",
          why: "Si quieres convertir el cronograma y las obligaciones en una base con estados y recordatorios.",
          plan: "Gratis; planes de pago por usuario (precio en su página).",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-free-zone.xlsx",
      label: "Hoja de costes, matriz, impuestos y cronograma (Excel / Google Sheets)",
      description:
        "Ocho pestañas: Instrucciones, Supuestos, Costes (5 free zones, año 1, 2 y 3, con fuente por línea), Matriz (pesos, notas, ranking y dos escenarios), Impuestos (sociedades con y sin Small Business Relief, IVA), Cronograma día a día, Alternativas y Fuentes. Celdas amarillas para ti, fórmulas en gris.",
    },
    {
      file: "guia-senior-free-zone.docx",
      label: "Guía senior: requisitos, pasos, banca, impuestos y riesgos (Word)",
      description:
        "Cuándo no conviene, elección de free zone y actividades, alta, visado y Emirates ID, qué abre de verdad una cuenta, impuesto de sociedades, IVA, ESR y titulares reales, lado español (convenio, sede de dirección, TFI, lista), pros y contras, y preguntas para la free zone y para tus asesores.",
    },
    {
      file: "documentos-modelo-free-zone.zip",
      label: "Carpeta de 8 documentos modelo (Markdown y Word)",
      description:
        "Checklist de documentación con apostillas y traducciones, resolución de nombramiento de manager, registro de titulares reales, carta de perfil para el banco, contrato de servicios con cliente, poder especial, pacto de socios básico y acta de decisiones en los Emiratos. Modelos genéricos que debe revisar un profesional local.",
    },
    {
      file: "calendario-obligaciones-free-zone.ics",
      label: "Calendario de obligaciones del año (para Google Calendar, Outlook o Apple)",
      description: "Fechas del caso: registro del impuesto de sociedades, IVA, declaración anual, renovaciones, seguro, titulares reales y fechas españolas. Cámbialas por las tuyas.",
    },
    {
      file: "calendario-obligaciones-free-zone.csv",
      label: "Las mismas obligaciones en CSV, con su fuente",
      description: "Para Sheets, Notion o tu gestor de tareas: fecha, obligación, organismo, cómo se hace y URL oficial.",
    },
    {
      file: "prompts-free-zone.md",
      label: "Prompts para revisar documentos y preparar a tus asesores",
      description: "Actividades de licencia, presupuesto cerrado a la free zone, carta de perfil al banco, revisión del contrato con la free zone y 20 preguntas para un asesor en España y otro ante la FTA. No sustituyen a ninguno.",
    },
  ],
  tricks: [
    {
      title: "Tu visado es de los Emiratos, no de un emirato",
      body: "La free zone decide la licencia, no tu ciudad. Con licencia de Ras al Jaima o Sharjah puedes vivir en Dubái con tu visado de residencia. Elige la free zone por renovación, actividades y banco, no por el nombre.",
    },
    {
      title: "La free zone no es «0 %» por sí misma",
      body: "El 0 % de la Qualifying Free Zone Person es para ingresos cualificados de una lista cerrada y con sustancia y cuentas auditadas. La consultoría a clientes extranjeros no suele estar. Con ingresos de hasta 3 M AED, tu vía es Small Business Relief (hasta periodos que terminan el 31/12/2029, Ministerial Decision 131 de 2026), y las dos no se combinan.",
    },
    {
      title: "Los servicios exportados cuentan para el umbral de IVA",
      body: "Facturar a clientes de fuera a tipo cero no te saca del IVA: esos suministros cuentan para los 375.000 AED del registro obligatorio. Pon la alerta en 187.500 (voluntario) y regístrate a tiempo: así además recuperas el IVA de tus gastos.",
    },
    {
      title: "El convenio España–EAU y tu pasaporte",
      body: "Artículo 4 del convenio (BOE-A-2007-1343): para los Emiratos, residente es la persona domiciliada allí y nacional de los EAU. Con pasaporte español no tienes desempate del convenio: España decide con sus reglas (183 días, centro de intereses, familia). Vete de verdad y guarda pruebas.",
    },
    {
      title: "Lo que abre la cuenta es el expediente",
      body: "Visado de residencia y Emirates ID, carta de perfil sobria, contratos o propuestas firmadas, una web con tu actividad, CV y extractos que expliquen el origen del dinero. Pide dos cuentas en paralelo: si una se atasca en cumplimiento normativo, cobras por la otra.",
    },
    {
      title: "Actividades estrechas, iguales a tus facturas",
      body: "Una lista larga «por si acaso» encarece la licencia y levanta preguntas del banco. Pon las 3–5 que describen lo que facturas y amplía cuando lo necesites. Evita trading, cripto o pagos si no son tu negocio: piden aprobaciones externas.",
    },
    {
      title: "Apostilla antes de irte",
      body: "Si el accionista es una sociedad, o necesitas títulos o certificados españoles, apostíllalos en España antes de salir. Desde Dubái cada documento español se convierte en semanas de mensajería y citas.",
    },
    {
      title: "Registra el impuesto de sociedades aunque pagues cero",
      body: "La multa por registro tardío es de 10.000 AED (mof.gov.ae) y no depende de lo que pagues. La FTA ha condonado esa multa a quien presenta la primera declaración en los 7 meses siguientes al cierre: no cuentes con ello, registra en cuanto tengas la licencia.",
    },
  ],
};
