import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 71 · LLC en EE. UU. para no residentes (línea GLOBAL, PRO)
//
//  Caso INVENTADO: Álex Navarro, profesional de diseño de producto y
//  desarrollo web, vive en Valencia (residente fiscal en España) y factura un
//  70 % a startups de EE. UU. (también ficticias). Abre «Norte Pixel LLC»
//  (ficticia), unipersonal, en Wyoming, con Firstbase, EIN por el IRS, cuenta
//  en Mercury y su calendario de 5472 + 1120 pro forma.
//
//  Mensaje central, sin rodeos: para quien vive en España la LLC es
//  transparente y su renta tributa en el IRPF español. La LLC sirve para
//  cobrar y contratar como empresa de EE. UU., no para pagar menos.
//
//  Cifras comprobadas el 4 dic. 2026 en fuentes oficiales (sos.wyo.gov,
//  corp.delaware.gov, irs.gov, fincen.gov, boe.es) y en las páginas de precios
//  de cada proveedor. Lo que no se pudo comprobar se dice «confírmalo».
//  Información general: no es asesoramiento legal ni fiscal.
//
//  Descargables: scripts/challenges/llc-eeuu/build.py →
//  private/challenges/llc-eeuu/. Las cifras de aquí (COSTS, SCORES) son las
//  que calcula esa hoja: si cambias una, cambia la otra.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "4 dic. 2026";

export const STATES = [
  { k: "Wyoming", alta: "100 USD", anual: "Informe anual: 60 USD o 0,0002 × activos en WY (el mayor)", plazo: "Mes de aniversario de la constitución", fuente: "sos.wyo.gov" },
  { k: "Delaware", alta: "110 USD", anual: "Impuesto anual de LLC: 400 USD", plazo: "1 de junio · recargo 200 USD + 1,5 %/mes", fuente: "corp.delaware.gov" },
  { k: "New Mexico", alta: "Tasa baja · confírmala", anual: "Sin informe anual hasta ahora · confírmalo", plazo: "Hay propuestas de cambio: confírmalo", fuente: "sos.nm.gov" },
] as const;

export const OPTIONS = ["LLC Wyoming", "LLC New Mexico", "LLC Delaware", "Autónomo + Wise"] as const;

export const CRITERIA = [
  { k: "Coste total", w: 20 },
  { k: "Carga de cumplimiento (EE. UU. + España)", w: 20 },
  { k: "Cobro en USD y pasarelas de EE. UU.", w: 15 },
  { k: "Credibilidad con clientes de EE. UU.", w: 15 },
  { k: "Privacidad del titular", w: 10 },
  { k: "Protección y ley de LLC del estado", w: 20 },
] as const;

/** Notas 1–5 del caso inventado, [criterio][opción]. */
export const SCORES: readonly (readonly number[])[] = [
  [3, 4, 2, 5],
  [3, 4, 3, 5],
  [5, 5, 5, 3],
  [4, 3, 5, 2],
  [4, 5, 4, 2],
  [5, 3, 4, 3],
];

export const SCENARIOS = {
  base: [20, 20, 15, 15, 10, 20],
  coste: [35, 25, 15, 10, 5, 10],
  clientes: [10, 10, 25, 25, 10, 20],
} as const;

/** Coste del camino elegido (Firstbase + Wyoming), en USD. */
export const COSTS = [
  { k: "Firstbase Start (constitución + EIN)", y1: 99, y2: 0, src: "firstbase.io/pricing" },
  { k: "Tasa de constitución de Wyoming", y1: 100, y2: 0, src: "sos.wyo.gov (tasas desde 1 jul. 2026)" },
  { k: "Agente registrado (Firstbase)", y1: 299, y2: 299, src: "firstbase.io/pricing" },
  { k: "Form 5472 + 1120 pro forma (Firstbase)", y1: 899, y2: 899, src: "firstbase.io/pricing" },
  { k: "Informe anual de Wyoming (mínimo)", y1: 0, y2: 60, src: "sos.wyo.gov" },
  { k: "Mercury (plan base)", y1: 0, y2: 0, src: "mercury.com/pricing" },
] as const;
export const COST_Y1 = COSTS.reduce((a, c) => a + c.y1, 0);
export const COST_Y2 = COSTS.reduce((a, c) => a + c.y2, 0);

export const DIAG_TEMPLATE = `Dónde vivo y dónde soy residente fiscal:
Dónde hago el trabajo (país desde el que presto los servicios):
Clientes por país y moneda (%):
Facturación prevista del año 1 (USD):
Por qué quiero una LLC (cobrar en USD, Stripe US, contratos, credibilidad, otra):
¿Alguna razón es «pagar menos impuestos»? (sí/no):
¿Vendo productos digitales o solo servicios?:
¿Tendré algo físico en EE. UU. (oficina, empleados, inventario, viajes de trabajo)?:
Presupuesto anual máximo para mantener la LLC (USD):`;

export const DIAG_EXAMPLE = `Residencia fiscal: España (Valencia) · caso ficticio
Trabajo: desde Valencia, en remoto
Clientes: 70 % startups de EE. UU. (USD) · 30 % UE (EUR)
Facturación año 1: 84.000 USD
Motivo: cobrar en USD por ACH y Stripe US, contratos con entidad de EE. UU.
¿Pagar menos?: no (y sé que la renta tributa en España)
Producto: solo servicios
Presencia física en EE. UU.: ninguna
Presupuesto: máximo 1.500 USD/año + asesoría en España`;

export const PROMPT_REVIEW = `Actúa como revisor de documentos societarios de EE. UU. No das asesoramiento legal ni fiscal:
señalas riesgos y preparas preguntas para un profesional.

Te pego el Operating Agreement de una LLC unipersonal de Wyoming propiedad de una persona
residente fiscal en España (caso: [nombre], servicios digitales, sin presencia en EE. UU.).

1. Comprueba que figuran: nombre exacto de la LLC, estado, fecha de constitución, miembro único,
   gestión por miembro (member-managed), aportación inicial, reparto, disolución y firma.
2. Marca cualquier cláusula que contradiga los Articles of Organization o el SS-4
   (nombre, responsable, fecha de cierre del ejercicio = diciembre).
3. Señala lo que el banco suele pedir que conste (miembro y porcentaje, quién firma).
4. Devuélveme una tabla: Cláusula | Estado (OK / Falta / Revisar) | Por qué | Pregunta para el profesional.
No inventes artículos de ley: si citas uno, dime dónde comprobarlo.`;

export const PROMPT_ADVISER = `Prepara 15 preguntas para un asesor fiscal colegiado en España sobre mi LLC unipersonal
de EE. UU. (Wyoming), siendo residente fiscal en España. Agrúpalas en:
1) calificación de la LLC como entidad en atribución de rentas (Resolución DGT de 6 feb. 2020) y cómo
   declarar la renta en el IRPF;
2) alta como autónomo y cotización mientras facture a través de la LLC;
3) IVA de los servicios a clientes de EE. UU. y de la UE;
4) cuentas en el extranjero (modelo 720) y documentación que debo conservar;
5) convenio España–EE. UU. y certificado de residencia fiscal para clientes;
6) qué cambiaría si dejo de ser residente en España.
Ordénalas de más a menos riesgo y añade qué documento debo llevar para cada una.`;

export const PROMPT_5472 = `Ayúdame a preparar la información (no a presentar) del Form 5472 + 1120 pro forma de mi LLC
unipersonal de propiedad extranjera para el ejercicio [año]. Datos:
- LLC: [nombre], EIN [XX-XXXXXXX], estado [WY], fecha de constitución [fecha]
- Propietario: [nombre], país de residencia fiscal [España], NIF español [opcional]
- Movimientos con el propietario en el año: aportaciones [USD], retiradas/distribuciones [USD],
  gastos pagados por el propietario por la LLC (constitución, agente, software) [USD]
Devuélveme: 1) lista de «reportable transactions» de la Parte IV/V con importe, 2) qué casillas del
1120 pro forma se rellenan (cabecera y «Foreign-owned U.S. DE» arriba), 3) plazo (15 de abril o
prórroga con Form 7004) y cómo se envía (fax o correo, no e-file), 4) dudas para el preparador.
Avisa si algo no cuadra. No calcules impuestos.`;

export const TEMPLATE = `# LLC en EE. UU. para no residentes · 45 MIN CHALLENGE PRO (línea GLOBAL)

> Información general comprobada el ${VERIFIED} en fuentes oficiales y en las páginas de precios de
> cada proveedor. **No es asesoramiento legal ni fiscal.** El caso (Álex Navarro, Norte Pixel LLC) es
> inventado. Confirma tu caso con un asesor fiscal colegiado en España y un preparador en EE. UU.

Descargables: costes-plazos-llc.xlsx · guia-senior-llc.docx · documentos-modelo-llc.zip ·
calendario-llc-2027.ics · calendario-llc-2027.csv · prompts-llc.md

## 0. La advertencia que va primero

Si vives en España, la LLC unipersonal es **fiscalmente transparente**: EE. UU. no la grava como
sociedad y España trata su renta como tuya (entidad en atribución de rentas: Resolución de la DGT de
6 de febrero de 2020, BOE-A-2020-2108). Tributa en tu IRPF. La LLC sirve para **cobrar, contratar y
operar como empresa de EE. UU.**, no para pagar menos. Si tu motivo es pagar menos, no la abras.

## 1. Diagnóstico

${DIAG_TEMPLATE}

Ejemplo (ficticio):
${DIAG_EXAMPLE}

## 2. Estado

| Estado | Alta | Mantenimiento anual | Plazo | Fuente |
|---|---|---|---|---|
${STATES.map((s) => `| ${s.k} | ${s.alta} | ${s.anual} | ${s.plazo} | ${s.fuente} |`).join("\n")}

Stripe Atlas (500 USD) solo constituye en Delaware (LLC o C corp): úsalo si vas a levantar capital.

## 3. Coste del camino del caso (Firstbase + Wyoming, USD)

| Partida | Año 1 | Años siguientes | Fuente |
|---|---|---|---|
${COSTS.map((c) => `| ${c.k} | ${c.y1} | ${c.y2} | ${c.src} |`).join("\n")}
| **Total** | **${COST_Y1}** | **${COST_Y2}** | |

Más tu asesoría en España (pon tu presupuesto). El 5472 del primer año se presenta en abril del año siguiente.

## 4. Trámites en orden

1. Diagnóstico y llamada con tu asesor en España (día 0).
2. Pedido en Firstbase: nombre, estado, agente registrado, datos del miembro (día 1).
3. Articles of Organization presentados y aprobados por Wyoming (días hábiles: según la cola del estado).
4. Operating Agreement firmado (mismo día de la aprobación).
5. EIN: SS-4 con «Foreign» en la línea 7b. Por fax desde fuera de EE. UU. (304-707-9471) el IRS indica
   en general 4 días hábiles; por teléfono (267-941-1099) en la llamada; por correo, unas 4 semanas.
6. Cuenta en Mercury con EIN, Articles, Operating Agreement y pasaporte.
7. W-9 de la LLC a tus clientes y primera factura con los datos ACH.
8. Calendario: 5472 + 1120 pro forma el 15 de abril (prórroga con Form 7004 hasta el 15 de octubre),
   informe anual de Wyoming en tu mes de aniversario, IRPF en España.

## 5. Form 5472 + 1120 pro forma

- Obligatorio para la LLC unipersonal de propiedad extranjera aunque no tenga ingresos en EE. UU.
- Se envía por fax (855-887-7737) o correo a Ogden; **no se puede presentar electrónicamente**.
- Multa por no presentarlo o hacerlo incompleto: **25.000 USD**, y otros 25.000 si sigue sin
  presentarse 90 días después del aviso del IRS (irs.gov/instructions/i5472).

## 6. BOI

FinCEN publicó la regla final el 11 ago. 2026 (en vigor el 14 ago.): las sociedades constituidas en
EE. UU. están exentas de informar del BOI (fincen.gov/boi). Vuelve a mirarlo cada año.

## 7. Prompts

\`\`\`
${PROMPT_REVIEW}
\`\`\`

\`\`\`
${PROMPT_5472}
\`\`\`

\`\`\`
${PROMPT_ADVISER}
\`\`\`
`;

export const CHECKLIST = [
  { key: "diagnostico", label: "Diagnóstico honesto", detail: "Residencia fiscal, desde dónde trabajas y por qué quieres la LLC escritos; «pagar menos» no es un motivo." },
  { key: "estado", label: "Estado elegido con matriz", detail: "Wyoming, New Mexico o Delaware frente a seguir de autónomo, con pesos que suman 100 y tres escenarios." },
  { key: "nombre", label: "Nombre libre y agente registrado", detail: "Nombre comprobado en el buscador del estado y agente registrado contratado para todo el año." },
  { key: "articles", label: "Articles aprobados", detail: "Certificado o Articles sellados guardados en PDF; fecha de constitución anotada en el calendario." },
  { key: "oa", label: "Operating Agreement firmado", detail: "Miembro único, member-managed, cierre de ejercicio en diciembre, coherente con Articles y SS-4." },
  { key: "ein", label: "EIN recibido", detail: "SS-4 con «Foreign» en 7b y la LLC como disregarded entity; carta del IRS guardada." },
  { key: "banco", label: "Cuenta abierta", detail: "Mercury (o alternativa) con datos ACH en la factura y W-9 de la LLC enviado a tus clientes." },
  { key: "5472", label: "5472 en el calendario", detail: "15 de abril (o Form 7004 antes) con aportaciones y retiradas anotadas cada mes." },
  { key: "anual", label: "Obligaciones del estado", detail: "Informe anual de Wyoming en el mes de aniversario; agente renovado; BOI revisado." },
  { key: "espana", label: "España en regla", detail: "Reunión con tu asesor: atribución de rentas en el IRPF, autónomo, IVA y modelo 720 si aplica." },
] as const;

export const VIDEO: VideoScript = {
  slug: "llc-eeuu",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO de la línea Global."],
        [3400, "Vas a montar una LLC en Estados Unidos sin vivir allí, y sin una sola multa."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: una LLC unipersonal en Wyoming, con su EIN y su cuenta en dólares."],
        [6000, "Con el coste cerrado: 1.397 dólares el primer año y 1.258 los siguientes, más tu asesoría en España."],
        [12500, "Y un calendario que no perdona: el Form 5472 y el 1120 pro forma, cada 15 de abril."],
        [17500, "El caso es inventado; las tasas, los formularios y los plazos, no."],
      ],
    },
    {
      id: "aviso-espana",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Antes de nada, la advertencia que casi nadie te hace."],
        [4000, "Si vives en España, tu LLC unipersonal es transparente: Estados Unidos no la grava como sociedad."],
        [10500, "Y España la trata como una entidad en atribución de rentas: lo que gana es tuyo y va a tu IRPF."],
        [17000, "Lo fija una resolución de la Dirección General de Tributos de febrero de 2020."],
        [21500, "La LLC sirve para cobrar y contratar como empresa americana. No para pagar menos."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para constituir comparamos tres proveedores con precio publicado."],
        [4500, "Firstbase: 99 dólares de alta más la tasa del estado, agente registrado a 299 al año y el 5472 a 899."],
        [11500, "doola: paquetes anuales; el de impuestos y cumplimiento parte de 1.999 dólares."],
        [16500, "Stripe Atlas: 500 dólares, pero solo en Delaware. Pensado para quien va a levantar capital."],
        [21000, "Gana Firstbase: el precio más bajo con el 5472 incluido por escrito. El EIN, del IRS. El banco, Mercury."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "enlaces",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas antes de empezar."],
        [3500, "Firstbase y su página de precios. El buscador de nombres de Wyoming."],
        [8500, "Las instrucciones del SS-4 y del Form 5472 en irs.gov."],
        [13000, "FinCEN, para el BOI. Mercury. Y el BOE, con la resolución sobre entidades en atribución de rentas."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos del challenge."],
        [3500, "La hoja de costes y plazos con la matriz de estados, y la guía senior en Word."],
        [8500, "La carpeta de documentos modelo, el calendario en .ics y .csv, y los prompts."],
        [13500, "Todo con el caso de Álex: sustitúyelo por el tuyo."],
      ],
    },
    {
      id: "diagnostico",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "diagnostico",
      captions: [
        [0, "El caso: Álex Navarro, persona ficticia, diseño de producto y desarrollo web desde Valencia."],
        [5500, "El setenta por ciento de su facturación viene de startups de Estados Unidos."],
        [10000, "Quiere cobrar por ACH y con Stripe en Estados Unidos, y firmar como empresa de allí."],
        [15000, "¿Pagar menos? No. Lo escribe en la hoja, en la línea que más importa."],
        [19500, "Te toca: haz tu diagnóstico."],
      ],
    },
    {
      id: "estados",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Tres estados para una LLC de no residentes."],
        [3500, "Wyoming: 100 dólares de alta y un informe anual de 60 dólares como mínimo, en el mes de aniversario."],
        [10000, "Delaware: 110 dólares de alta y 400 de impuesto anual cada 1 de junio, con recargo si llegas tarde."],
        [16500, "New Mexico: tasa baja y, hasta ahora, sin informe anual. Hay propuestas para cambiarlo: confírmalo."],
        [22000, "En los tres necesitas un agente registrado con dirección en el estado."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "matriz",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "estado",
      captions: [
        [0, "Pestaña Matriz: cuatro opciones, y una de ellas es no abrir la LLC."],
        [4500, "Seis criterios con peso: coste, cumplimiento, cobro en dólares, credibilidad, privacidad y protección."],
        [10500, "Con los pesos de Álex gana Wyoming, 3,95 frente a 3,90 de New Mexico: ajustada."],
        [16000, "Si solo manda el coste, gana seguir de autónomo. Es la respuesta honesta."],
        [20500, "Te toca: elige tu estado con la matriz."],
      ],
    },
    {
      id: "agente",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "El agente registrado recibe las notificaciones oficiales y las demandas en nombre de tu LLC."],
        [5500, "Su dirección es la que sale en los Articles. Si deja de estar contratado, el estado puede disolverte."],
        [11500, "En Firstbase cuesta 299 dólares al año por estado."],
        [15500, "Truco: pon la renovación en tu calendario un mes antes, con tarjeta que no caduque."],
      ],
    },
    {
      id: "pedido",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Abrimos el pedido en Firstbase. Tipo de entidad: LLC. Estado: Wyoming."],
        [5500, "El nombre, con su terminación: Norte Pixel LLC. Antes lo buscamos en el registro del estado."],
        [11500, "Un solo miembro, Álex, con el cien por cien. Gestión por el miembro."],
        [16500, "Dirección personal en Valencia y pasaporte. Y el resumen: 99 más 100 de tasa estatal."],
      ],
    },
    {
      id: "articles",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "constituir",
      captions: [
        [0, "Esto es lo que se presenta en Wyoming: los Articles of Organization."],
        [4500, "Nombre, agente registrado con su dirección en el estado, dirección postal y quien firma como organizador."],
        [10500, "Cuando el estado lo aprueba, guardas el PDF sellado: lo pedirán el IRS, el banco y tu asesor."],
        [16500, "Te toca: constituye o prepara tu pedido."],
      ],
    },
    {
      id: "operating",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "El Operating Agreement no se presenta en el estado, pero el banco te lo pedirá."],
        [5000, "Miembro único, gestionada por el miembro, ejercicio que cierra en diciembre."],
        [10000, "Tienes un modelo en la carpeta. Repásalo con el prompt de revisión y fírmalo el día de la aprobación."],
        [15500, "Que el nombre sea idéntico en los tres documentos, hasta la coma."],
      ],
    },
    {
      id: "ss4",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "El EIN es el número fiscal de la LLC. Sin SSN no puedes pedirlo en línea: va con el formulario SS-4."],
        [6500, "Línea 1, el nombre exacto. Línea 7a, Álex como responsable."],
        [11000, "Línea 7b: escribe Foreign. No necesitas ITIN para pedir el EIN."],
        [16000, "Líneas 8a a 8c: LLC, un miembro, organizada en Estados Unidos."],
        [20000, "Línea 9a: Other, y Foreign-owned disregarded entity. Línea 12: diciembre."],
        [24500, "Firstbase lo tramita como tercero autorizado; firmas tú."],
      ],
    },
    {
      id: "ein",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "ein",
      captions: [
        [0, "Tres vías para enviarlo, según el IRS."],
        [3500, "Por fax desde fuera de Estados Unidos: en general, cuatro días hábiles."],
        [8000, "Por teléfono, solo para solicitantes internacionales: el EIN en la misma llamada."],
        [12500, "Por correo, unas cuatro semanas. La respuesta es una carta con tu número: guárdala."],
        [17500, "Te toca: revisa tu SS-4 línea a línea."],
      ],
    },
    {
      id: "itin",
      chapter: "workshop",
      ms: 16000,
      captions: [
        [0, "¿Y el ITIN? Es tu número fiscal personal en Estados Unidos, con el formulario W-7."],
        [5000, "Lo necesitas si tienes una obligación fiscal personal allí o quieres aplicar un beneficio del convenio."],
        [10500, "Para el EIN de la LLC no hace falta. No lo pidas por si acaso."],
      ],
    },
    {
      id: "banco",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El banco: Mercury. Plan base sin cuota mensual ni saldo mínimo."],
        [5000, "Pide los Articles, el EIN, el Operating Agreement y tu pasaporte."],
        [10000, "Describe el negocio con tus clientes reales y tu web. Las respuestas vagas son las que se rechazan."],
        [16000, "La lista de países admitidos cambia: compruébala antes de solicitar."],
        [20000, "Si no te aceptan, Wise Business: 31 dólares por los datos de cuenta."],
      ],
    },
    {
      id: "boi",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "banco",
      captions: [
        [0, "El BOI, el registro de titulares reales de FinCEN, cambió dos veces."],
        [4500, "Desde la regla final de agosto de 2026, las sociedades constituidas en Estados Unidos están exentas."],
        [10000, "Tu LLC no lo presenta hoy. Pero revísalo cada año en fincen.gov."],
        [14500, "Te toca: prepara tu solicitud de cuenta."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "f5472",
      chapter: "optimizacion",
      ms: 28000,
      captions: [
        [0, "El formulario que más multas genera: el 5472, con un 1120 pro forma como portada."],
        [5500, "Lo presenta toda LLC unipersonal de propietario extranjero, aunque no tenga ingresos en Estados Unidos."],
        [11500, "Recoge las operaciones con su dueño: aportaciones, retiradas y gastos que pagaste por ella."],
        [17000, "No se puede presentar electrónicamente: por fax o por correo a Ogden."],
        [22000, "Si no se presenta, 25.000 dólares de multa. Y otros 25.000 si sigues sin hacerlo tras el aviso."],
      ],
    },
    {
      id: "calendario",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario de Norte Pixel para 2027."],
        [3500, "31 de marzo: modelo 720 si tus cuentas fuera pasan de 50.000 euros."],
        [7500, "15 de abril: 5472 y 1120. Si no llegas, Form 7004 antes y tienes hasta el 15 de octubre."],
        [13000, "IRPF en España, en la campaña de la renta. Y en diciembre, el informe anual de Wyoming."],
        [18000, "Te toca: importa el calendario."],
      ],
    },
    {
      id: "eci",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "¿Por qué Estados Unidos no grava a Álex? Por el origen de la renta."],
        [4500, "Para el IRS, los servicios son de donde se prestan. Prestados desde Valencia, no son de fuente americana."],
        [11000, "Cambia si trabajas allí, contratas allí o tienes oficina o inventario: eso puede ser renta conectada con EE. UU."],
        [17500, "Y si vendes productos digitales, cada estado tiene su sales tax. Revísalo con tu preparador."],
      ],
    },
    {
      id: "irpf",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "En España, el beneficio de la LLC se atribuye a Álex y se declara en su IRPF."],
        [5000, "Lo que conviene preguntar: cómo encaja el alta de autónomo, el IVA de cada cliente y el modelo 720."],
        [11500, "Estados Unidos no está en la lista española de jurisdicciones no cooperativas; algunos territorios sí."],
        [17500, "Lleva tus preguntas a un asesor fiscal colegiado. El prompt te las prepara."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "asesor",
      captions: [
        [0, "Cinco errores que vemos siempre."],
        [3000, "Abrir la LLC para pagar menos viviendo en España. Olvidar el 5472 porque no hubo ingresos."],
        [9000, "Pedir el ITIN para el EIN. Dejar caducar el agente registrado."],
        [14500, "Y mezclar gastos personales en la cuenta de la LLC."],
        [19000, "Te toca: prepara la reunión con tu asesor."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "revision",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final, en la pestaña Panel."],
        [4000, "LLC aprobada, Operating Agreement firmado, EIN recibido y cuenta abierta."],
        [10000, "Coste: 1.397 dólares el primer año y 1.258 los siguientes, más tu asesoría en España."],
        [15000, "Calendario importado y reunión con tu asesor con fecha."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu LLC, en regla en los dos países."],
        [5000, "Te llevas la hoja, la guía, los documentos modelo, el calendario y los prompts."],
        [11000, "Siguiente challenge: Reino Unido, una Ltd desde fuera."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "diagnostico",
      title: "Haz tu diagnóstico (¿te sirve una LLC?)",
      minutes: 4,
      steps: [
        "Abre costes-plazos-llc.xlsx → pestaña Diagnóstico y responde las nueve preguntas en las celdas amarillas.",
        "Si en «¿Alguna razón es pagar menos?» pones «sí» y vives en España, la celda B15 te dice que no la abras por eso: léela antes de seguir.",
        "Si vas a tener presencia física en EE. UU. (oficina, empleados, viajes de trabajo), márcalo: cambia el análisis de renta conectada.",
      ],
      copy: { label: "Copiar plantilla del diagnóstico", text: DIAG_TEMPLATE },
    },
    {
      id: "estado",
      title: "Elige tu estado con la matriz",
      minutes: 4,
      steps: [
        "Pestaña Matriz → B4:B9: reparte 100 puntos entre los seis criterios (B10 tiene que dar 100).",
        "Ajusta las notas C4:F9 a tu caso; deja la columna «Autónomo + Wise» aunque no te guste: es tu referencia.",
        "Mira el ganador en C14 y la pestaña Escenarios: si la ventaja es menor de 0,2, la decisión está ajustada.",
        "Comprueba hoy las tasas en sos.wyo.gov, corp.delaware.gov o sos.nm.gov y anota la fecha en la pestaña Fuentes.",
      ],
      links: [
        { label: "Tasas de Wyoming (PDF)", url: "https://sos.wyo.gov/business/docs/businessfees.pdf" },
        { label: "Impuesto anual de LLC en Delaware", url: "https://corp.delaware.gov/alt-entitytaxinstructions/" },
      ],
    },
    {
      id: "constituir",
      title: "Constituye (o deja listo el pedido)",
      minutes: 5,
      steps: [
        "Busca tu nombre en el registro del estado (Wyoming: wyobiz.wyo.gov → Business Center → Search) con y sin «LLC».",
        "En Firstbase: Start → LLC → Wyoming → nombre → un miembro al 100 % → agente registrado → pasaporte y dirección.",
        "Revisa el resumen: 99 USD + 100 USD de tasa estatal + 299 USD/año de agente. Paga solo si el diagnóstico salió «sí».",
        "Cuando llegue la aprobación, guarda el PDF sellado en una carpeta «LLC/01-constitución» y anota la fecha en el calendario.",
      ],
      links: [
        { label: "Firstbase · alta", url: "https://onboarding.firstbase.io/start" },
        { label: "Buscador de empresas de Wyoming", url: "https://wyobiz.wyo.gov/Business/FilingSearch.aspx" },
      ],
    },
    {
      id: "ein",
      title: "Revisa tu SS-4 línea a línea",
      minutes: 5,
      steps: [
        "Abre ss4-guia-lineas.md (carpeta de documentos modelo) y rellénala con tus datos.",
        "Línea 7b: «Foreign» (sin SSN ni ITIN). Línea 9a: Other → «Foreign-owned disregarded entity». Línea 12: diciembre.",
        "Si lo envías tú: fax desde fuera de EE. UU. al 304-707-9471 con tu número de fax de respuesta, o llama al 267-941-1099 (lunes a viernes, 6:00–23:00 hora del Este).",
        "Guarda la carta del IRS con el EIN en «LLC/02-EIN».",
      ],
      copy: {
        label: "Copiar valores clave del SS-4",
        text: "Línea 1: [Nombre exacto] LLC\nLínea 7a: [Tu nombre]\nLínea 7b: Foreign\nLínea 8a: Yes (LLC) · 8b: 1 · 8c: Yes (organizada en EE. UU.)\nLínea 9a: Other → Foreign-owned disregarded entity\nLínea 10: Started new business → [actividad]\nLínea 12: December",
      },
      links: [{ label: "Instrucciones del SS-4 (IRS)", url: "https://www.irs.gov/instructions/iss4" }],
    },
    {
      id: "banco",
      title: "Prepara tu solicitud de cuenta",
      minutes: 4,
      steps: [
        "Comprueba en la web de Mercury que tu país de residencia está admitido para fundadores no residentes.",
        "Reúne en un PDF: Articles sellados, carta del EIN, Operating Agreement firmado y pasaporte.",
        "Escribe la descripción del negocio con la carta-modelo de la carpeta (clientes, servicios, web, volumen mensual previsto).",
        "Plan B: Wise Business (datos de cuenta en USD por 31 USD). Anota en la hoja cuál usas.",
      ],
      links: [{ label: "Mercury · abrir cuenta", url: "https://app.mercury.com/signup" }],
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 4,
      steps: [
        "Importa calendario-llc-2027.ics en Google Calendar (Configuración → Importar y exportar) o en Outlook.",
        "Cambia la fecha del informe anual de Wyoming a tu mes de aniversario real.",
        "En costes-plazos-llc.xlsx → pestaña Movimientos, anota cada aportación o retirada entre tu cuenta y la de la LLC: es la base del 5472.",
      ],
      copy: { label: "Copiar prompt del 5472", text: PROMPT_5472 },
    },
    {
      id: "asesor",
      title: "Prepara la reunión con tu asesor en España",
      minutes: 4,
      steps: [
        "Pega el prompt en tu asistente de IA con tu diagnóstico y revisa las 15 preguntas.",
        "Añade las de guia-senior-llc.docx (capítulo «Preguntas para tu asesor») y envíalas con 48 h.",
        "Pide presupuesto anual cerrado y súmalo en la pestaña Costes (fila «Asesoría en España»).",
      ],
      copy: { label: "Copiar prompt para el asesor", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "LLC en EE. UU. para no residentes: método, costes, calendario y prompts",
  template: TEMPLATE,
  filename: "llc-eeuu-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu LLC de EE. UU. en regla: estado elegido, constitución, EIN, cuenta en USD y el 5472 calendarizado, sabiendo cómo tributa en España.",
  template: "Hoja de costes y plazos con matriz de estados, guía senior, documentos modelo, calendario .ics/.csv y prompts.",
  checklist: "Diagnóstico, estado, agente, Articles, Operating Agreement, EIN, banco, 5472, obligaciones anuales y España.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir la LLC con agente registrado",
      pick: {
        name: "Firstbase (Start + agente registrado)",
        signup: "https://onboarding.firstbase.io/start",
        why: "Constitución en Wyoming o Delaware con el EIN acelerado y precio publicado para el 5472 de LLC unipersonal de no residentes.",
        plan: "Start 99 USD una vez + tasa del estado; agente registrado 299 USD/año por estado; declaración para LLC unipersonal de propietario extranjero 899 USD/año.",
        deal: { text: "Start a 99 USD en lugar de 399 USD («Formation is on us. Pay only your state fee»).", url: "https://www.firstbase.io/pricing" },
      },
      reason:
        "Es el paquete más barato con todas las piezas publicadas por escrito: constitución, EIN, agente y la declaración 5472 + 1120 para LLC unipersonal de no residentes. Así el coste de cada año queda cerrado. doola agrupa lo mismo en paquetes anuales más caros a precio de lista. Stripe Atlas solo constituye en Delaware y está pensado para quien va a levantar capital.",
      alternatives: [
        {
          name: "doola",
          signup: "https://app.doola.com/",
          why: "Paquetes anuales: Starter (constitución, EIN, Operating Agreement, agente y dirección) y Tax and Compliance (con declaraciones al IRS).",
          plan: "Starter 297 USD/año; Tax and Compliance 1.999 USD/año (precios de lista, más tasas del estado). Confirma por escrito que incluye el 5472.",
          deal: { text: "Promoción de Black Friday visible el 4–5 dic. 2026 en todos los planes (temporal: comprueba si sigue).", url: "https://www.doola.com/pricing/" },
        },
        {
          name: "Stripe Atlas",
          signup: "https://dashboard.stripe.com/register/atlas",
          why: "LLC o C corp en Delaware con EIN y agente el primer año; la vía estándar si vas a buscar inversión.",
          plan: "500 USD una vez (incluye tasas estatales, EIN y primer año de agente); agente 100 USD/año después.",
          deal: { text: "Más de 200.000 USD en ofertas de socios y 2.500 USD en créditos de Stripe (con condiciones).", url: "https://stripe.com/atlas" },
        },
      ],
    },
    {
      job: "Conseguir el EIN sin SSN",
      pick: {
        name: "IRS · Form SS-4",
        signup: "https://www.irs.gov/instructions/iss4",
        why: "La vía oficial y gratuita para solicitantes sin SSN ni ITIN: «Foreign» en la línea 7b, por fax o por teléfono internacional.",
        plan: "Gratis. Fax desde fuera de EE. UU. 304-707-9471 (en general 4 días hábiles); teléfono 267-941-1099; correo, unas 4 semanas.",
      },
      reason:
        "El EIN no se compra: lo emite el IRS gratis. Si constituyes con Firstbase o doola lo tramitan por ti como tercero autorizado, pero conviene saber rellenar el SS-4 para revisarlo: un error en la línea 9a o en el nombre te persigue en el banco y en cada 5472.",
      alternatives: [
        {
          name: "IRS · línea internacional (teléfono)",
          signup: "https://www.irs.gov/instructions/iss4",
          why: "El EIN en la misma llamada si tienes el SS-4 rellenado delante.",
          plan: "Gratis; 267-941-1099 (no gratuito), lunes a viernes de 6:00 a 23:00, hora del Este.",
        },
        {
          name: "Stripe Atlas (EIN incluido)",
          signup: "https://dashboard.stripe.com/register/atlas",
          why: "Si constituyes en Delaware con Atlas, la solicitud del EIN va incluida.",
          plan: "Incluido en los 500 USD de Atlas.",
        },
      ],
    },
    {
      job: "Abrir la cuenta en USD de la LLC",
      pick: {
        name: "Mercury",
        signup: "https://app.mercury.com/signup",
        why: "Cuenta de empresa de EE. UU. con transferencias domésticas sin coste y plan base sin cuota mensual ni saldo mínimo.",
        plan: "Plan base 0 USD/mes; Plus 29,90 USD/mes; Pro 299 USD/mes. Cambio de divisa 1 %.",
      },
      reason:
        "Es la opción habitual para LLC de no residentes con documentación estándar y no cobra cuota. Comprueba antes que tu país de residencia está en su lista: cambia. Wise es el plan B inmediato; Relay publica requisitos contradictorios para titulares sin SSN, así que pregúntalo antes.",
      alternatives: [
        {
          name: "Wise Business",
          signup: "https://wise.com/register/?profileType=BUSINESS",
          why: "Datos de cuenta en USD (ACH) y en otras divisas; cambio al tipo real.",
          plan: "31 USD por los datos de cuenta (EE. UU.); recibir USD sin wire, gratis; wire o Swift entrante 6,11 USD.",
        },
        {
          name: "Relay",
          signup: "https://relayfi.com/",
          why: "Banca de pequeña empresa con muchas subcuentas, útil para separar impuestos y gastos.",
          plan: "Plan gratuito disponible; confirma con Relay si admite titulares sin SSN (sus páginas de ayuda se contradicen).",
        },
      ],
    },
    {
      job: "Presentar el Form 5472 + 1120 pro forma",
      pick: {
        name: "Firstbase · declaración de LLC unipersonal de no residentes",
        signup: "https://www.firstbase.io/pricing",
        why: "Precio anual cerrado y publicado para el 5472 + 1120 de una LLC unipersonal de propietario extranjero.",
        plan: "899 USD/año por paquete; contabilidad atrasada como extra.",
      },
      reason:
        "La multa por no presentarlo es de 25.000 USD y no se puede enviar electrónicamente: pagar a quien lo hace cada año con precio cerrado es la opción sensata. Si lo haces tú, usa las instrucciones del IRS y envíalo por fax con confirmación.",
      alternatives: [
        {
          name: "Presentarlo tú (instrucciones del IRS)",
          signup: "https://www.irs.gov/instructions/i5472",
          why: "5472 + 1120 pro forma con «Foreign-owned U.S. DE» arriba, por fax al 855-887-7737 o por correo a Ogden.",
          plan: "Gratis; el riesgo de error es tuyo (multa de 25.000 USD).",
        },
        {
          name: "doola Tax and Compliance",
          signup: "https://app.doola.com/",
          why: "Paquete anual con declaraciones federales y estatales y una consulta fiscal.",
          plan: "1.999 USD/año (precio de lista) más tasas del estado; confirma por escrito que incluye el 5472.",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-llc.xlsx",
      label: "Costes, plazos y matriz de estados (Excel / Google Sheets)",
      description:
        "Pestañas: Instrucciones, Diagnóstico, Costes (año 1 y siguientes, con fuente), Proveedores, Cronograma día a día, Matriz ponderada con 4 opciones, Escenarios, Movimientos para el 5472 y Fuentes. Fórmulas SUM, SUMPRODUCT, RANK, INDEX/MATCH e IF.",
    },
    {
      file: "guia-senior-llc.docx",
      label: "Guía senior de la LLC para no residentes (Word)",
      description:
        "Requisitos, pasos y plazos, documentos, banca, obligaciones anuales en EE. UU. y España, riesgos (ECI, sales tax, establecimiento permanente), pros y contras, cuándo no conviene y preguntas para el proveedor y para tu asesor.",
    },
    {
      file: "documentos-modelo-llc.zip",
      label: "Carpeta de documentos modelo (docx y md)",
      description:
        "Operating Agreement de LLC unipersonal, acta de decisiones del miembro, guía de líneas del SS-4, carta de presentación al banco, registro de movimientos para el 5472 y checklist de documentación. Modelos para revisar con un profesional.",
    },
    {
      file: "calendario-llc-2027.ics",
      label: "Calendario de obligaciones 2027 (.ics)",
      description: "5472 + 1120, Form 7004, informe anual de Wyoming, renovación del agente, modelo 720, campaña de la renta y revisión del BOI, con aviso 7 días antes.",
    },
    {
      file: "calendario-llc-2027.csv",
      label: "Calendario de obligaciones 2027 (.csv)",
      description: "Las mismas fechas con organismo, formulario, cómo se presenta y fuente oficial, para importar en Notion, Sheets o tu gestor de tareas.",
    },
    {
      file: "prompts-llc.md",
      label: "Prompts para revisar documentos y preparar al asesor",
      description: "Revisión del Operating Agreement, preparación de la información del 5472, preguntas para el asesor en España y abogado del diablo sobre tu decisión.",
    },
  ],
  tricks: [
    {
      title: "Escribe «Foreign» en la línea 7b y no pidas el ITIN",
      body: "El IRS admite «Foreign» o N/A en la línea 7b del SS-4 cuando el responsable no tiene ni puede tener SSN o ITIN. Pedir el ITIN «para el EIN» es el retraso más común: el W-7 exige un motivo fiscal propio y no lo necesitas para la LLC.",
    },
    {
      title: "El 5472 empieza el día que pagas la constitución",
      body: "Las aportaciones del propietario y los gastos que pagas por la LLC (constitución, agente, software) son operaciones con el propietario que se informan. Aunque constituyas en diciembre y no factures, revisa con tu preparador si ese año ya hay 5472. Apunta cada movimiento en la pestaña Movimientos desde el primer día.",
    },
    {
      title: "Pide el EIN por teléfono con el SS-4 delante",
      body: "La línea internacional del IRS (267-941-1099) da el EIN en la misma llamada. Abre a las 6:00 hora del Este, que son las 12:00 en España: llama a esa hora con el SS-4 rellenado, porque te preguntan línea a línea.",
    },
    {
      title: "Nombre idéntico en Articles, Operating Agreement, SS-4 y banco",
      body: "«Norte Pixel LLC» y «Norte Pixel, LLC» son dos nombres para el banco. Copia el nombre exactamente como sale en el certificado del estado y pégalo en cada documento: es el primer motivo de revisión manual.",
    },
    {
      title: "Form 7004 antes del 15 de abril, con «Foreign-owned U.S. DE» arriba",
      body: "Si el preparador no llega, la prórroga del 1120 con el Form 7004 te da hasta el 15 de octubre para el 5472. Tiene que presentarse antes del plazo original y llevar escrito arriba «Foreign-owned U.S. DE», como indica el IRS.",
    },
    {
      title: "La matriz incluye la opción de no abrirla",
      body: "Pon «Autónomo + Wise» como cuarta columna. Si con tus pesos gana, o pierde por muy poco, la LLC no te compensa: con datos de cuenta en USD de Wise tus clientes de EE. UU. ya pueden pagarte por ACH.",
    },
    {
      title: "Delaware ya cobra 400 USD al año a las LLC",
      body: "Muchas páginas siguen diciendo 300 USD. La División de Corporaciones de Delaware publica hoy 400 USD con vencimiento el 1 de junio y un recargo de 200 USD más 1,5 % mensual. Compara siempre con la fuente del estado, no con blogs.",
    },
    {
      title: "Un mes de colchón en el agente registrado",
      body: "Si el agente registrado deja de estar contratado, el estado puede disolver la LLC administrativamente. Pon la renovación un mes antes en el calendario y paga con una tarjeta que no caduque ese año.",
    },
  ],
};
