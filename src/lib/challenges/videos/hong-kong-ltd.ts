import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 65 · Hong Kong: Limited, territorialidad y offshore claim.
//  Línea GLOBAL.
//
//  El caso que se construye en pantalla: Valeria Ortiz, diseñadora y
//  desarrolladora de producto digital INVENTADA, vive en Bilbao y tiene
//  clientes en EE. UU., Europa y Hong Kong. Le han contado que una Limited de
//  Hong Kong «paga 0 % con el offshore claim». El challenge lo comprueba con
//  el test de fuente: mientras viva y trabaje en España, la sociedad se
//  dirigiría desde España (art. 8 Ley 27/2014) y el 0 % en Hong Kong no le
//  ahorra nada. Decide trasladarse a Hong Kong el 1 de marzo de 2027: allí
//  sus beneficios son de fuente local y tributan al 8,25 % del primer tramo.
//  El expediente de offshore claim queda preparado para la parte de un
//  proyecto que ejecute de verdad fuera, y se ve qué pide la IRD.
//
//  Herramientas: Companies Registry e-Registry (vía proveedor), Statrys
//  (constitución con secretaría y domicilio, y cuenta), Airwallex y la IRD.
//
//  ⚠︎ Cifras comprobadas en fuentes oficiales y en las webs de los proveedores
//  el 4–5 dic. 2026. Información general: no es asesoramiento legal ni fiscal.
//  Los descargables salen de scripts/challenges/hong-kong-ltd/build.py.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "4 dic. 2026";

export const CASE = {
  person: "Valeria Ortiz",
  company: "Ortiz Product Studio Limited",
  city: "Bilbao",
  move: "1 mar. 2027",
  incorporation: "1 feb. 2027",
  fye: "31 mar.",
};

/** Impuesto del caso en HKD (beneficio fiscal de un año tipo). */
export const TAX = {
  profit: 1200000,
  twoTier: 99000, // 8,25 % de 1,2 M (primer tramo hasta 2 M)
  spainRate: 0.25,
  spainIfStays: 300000, // si la sociedad fuera residente en España (sede de dirección efectiva)
};

/** Costes del caso en HKD: año 1 y cada año siguiente. */
export const COSTS = {
  year1: [
    { k: "Statrys · constitución (incluye tasas oficiales 3.895)", v: 7875, src: "statrys.com/pricing · oferta hasta el 31 dic." },
    { k: "Contabilidad (desde 891,67 HKD/mes)", v: 10700, src: "statrys.com/pricing" },
    { k: "Auditoría del primer ejercicio (supuesto)", v: 12000, src: "presupuesto de un CPA de Hong Kong" },
    { k: "Cuenta Statrys", v: 0, src: "statrys.com/pricing" },
    { k: "Asesoría en España, año de salida (supuesto)", v: 16000, src: "presupuesto del caso" },
  ],
  next: [
    { k: "Renovación Statrys (domicilio, secretaría, renovación de BR)", v: 6966, src: "statrys.com/pricing" },
    { k: "Annual return (dentro de plazo)", v: 105, src: "cr.gov.hk · tasas" },
    { k: "Contabilidad", v: 10700, src: "statrys.com/pricing" },
    { k: "Auditoría (supuesto)", v: 12000, src: "presupuesto de un CPA" },
  ],
};
export const YEAR1 = COSTS.year1.reduce((a, b) => a + b.v, 0); // 46.575
export const NEXT = COSTS.next.reduce((a, b) => a + b.v, 0); // 29.771

/** Test de fuente del caso: [pregunta, peso, respuesta si vive en España, respuesta si vive en HK]. 1 = apunta a Hong Kong. */
export const SOURCE_TEST = [
  { q: "¿Dónde se prestan físicamente los servicios?", w: 30, spain: 0, hk: 1 },
  { q: "¿Dónde se negocian y cierran los contratos?", w: 15, spain: 0, hk: 1 },
  { q: "¿Dónde están las personas que hacen el trabajo?", w: 15, spain: 0, hk: 1 },
  { q: "¿Hay oficina y medios en Hong Kong?", w: 10, spain: 0, hk: 1 },
  { q: "¿Desde dónde se dirige la sociedad y se toman las decisiones?", w: 15, spain: 0, hk: 1 },
  { q: "¿Dónde se hace la venta y el seguimiento con clientes?", w: 10, spain: 0, hk: 1 },
  { q: "¿Dónde se factura y cobra? (pesa poco por sí solo)", w: 5, spain: 1, hk: 1 },
] as const;

export const PERFIL_TEMPLATE = `Actividad y clientes (país y moneda):
Dónde vives hoy y dónde vivirás (fecha):
Dónde se prestarán físicamente los servicios (y por quién):
Quién decidirá, firmará y gestionará la cuenta, y desde dónde:
Facturación y beneficio previstos (HKD):
Visado o permiso si te trasladas (organismo):
Presupuesto anual máximo para mantener la sociedad:
Alternativas que comparas (2–3):`;

export const PROMPT_PROVIDER = `Write a short email in English to [provider] asking for a fixed written quote for:
incorporation of a Hong Kong private company limited by shares, company secretary, registered office,
Significant Controllers Register and designated representative, bookkeeping, audit of the first financial statements
(by a Hong Kong CPA), first Profits Tax Return, and help opening a business account.
Ask them to separate: Companies Registry and Business Registration fees, their fees, what is NOT included,
year-2 renewal price, and the price and scope of any offshore claim service. Ask for their TCSP licence number.`;

export const PROMPT_SOURCE = `Eres un analista que prepara (no decide) la cuestión de la fuente del beneficio en Hong Kong.
Te doy mi caso: [actividad, dónde estoy yo y mi equipo, dónde se negocian los contratos, dónde se presta el servicio,
oficina y personal en Hong Kong, quién dirige la sociedad y desde dónde].
1. Aplica la regla de la IRD (DIPN 21): qué ha hecho la sociedad para obtener el beneficio y dónde lo ha hecho;
   para comisiones por servicios, dónde se prestan los servicios.
2. Clasifica cada fuente de ingresos como onshore, offshore o mixta, con una línea de por qué.
3. Lista las pruebas que tendría que poder enseñar si la IRD pregunta, y las que me faltan.
4. Añade lo que pasa en mi país de residencia (residencia fiscal de la sociedad por su sede de dirección,
   transparencia fiscal internacional) y marca (preguntar al asesor) todo lo dudoso.
No inventes porcentajes ni sentencias. Cita la fuente de cada regla con URL.`;

export const PROMPT_REVIEW = `Eres un revisor de documentos. No das asesoramiento: señalas dudas para un profesional de Hong Kong.
Te pego [los artículos de asociación modelo / la carta de encargo del proveedor / el contrato de domicilio].
1. Resume qué obliga a cada parte, plazos y precio, en 10 líneas.
2. Marca (preguntar) todo lo relativo a: renovación automática y precio del año 2, auditoría (quién la hace y si está incluida),
   offshore claim (qué incluye exactamente), custodia de los libros y del registro de controladores, salida del servicio.
3. Devuélvelo en una tabla: Cláusula | Qué dice | Riesgo (bajo/medio/alto) | Pregunta.`;

export const PROMPT_ADVISER = `Prepara 15 preguntas para un asesor fiscal colegiado en España y un CPA en Hong Kong.
Caso: vivo en [ciudad] y me trasladaré a Hong Kong el [fecha]. Mi Limited se constituye el [fecha] y no factura hasta el traslado.
Clientes en [países]; equipo en [países].
Bloques: residencia fiscal del año de salida, sede de dirección efectiva de la sociedad (art. 8 Ley 27/2014),
transparencia fiscal internacional (art. 100 Ley 27/2014), convenio España–Hong Kong, fuente del beneficio (DIPN 21)
y offshore claim, impuesto a dos tramos, auditoría y calendario, sueldo y dividendos, qué pasa si vuelvo a España.
Ordénalas por importancia y cita la norma de cada una.`;

export const TEMPLATE = `# Hong Kong: Limited, territorialidad y offshore claim · 45 MIN CHALLENGE · línea GLOBAL

> Información general comprobada en fuentes oficiales (Companies Registry, IRD, BOE) y en las webs de los proveedores
> el ${VERIFIED}. **No es asesoramiento legal ni fiscal.** El caso (Valeria Ortiz, Ortiz Product Studio Limited) es
> inventado. Confirma tu caso con un asesor fiscal colegiado en España y un CPA en Hong Kong.

Descargables: hong-kong-ltd-costes-plazos.xlsx · guia-senior-hong-kong-ltd.docx · documentos-modelo-hong-kong.zip ·
calendario-obligaciones-hong-kong.ics · calendario-obligaciones-hong-kong.csv · prompts-hong-kong-ltd.md

## 1. Cuándo NO te sirve
- **Si vives en España y trabajas desde aquí.** La sociedad tendría su sede de dirección efectiva en España
  (art. 8 Ley 27/2014): tributaría aquí aunque Hong Kong aceptara que el beneficio es de fuera.
- **Transparencia fiscal internacional** (art. 100 Ley 27/2014): rentas de una sociedad controlada que tributa poco,
  imputadas a quien la controla. Confírmalo con tu asesor.
- **El offshore claim no quita obligaciones**: presentas la declaración con estados financieros auditados y la IRD puede
  pedirte pruebas de cada afirmación.
- **CRS**: la cuenta se comunica a tu país de residencia fiscal.
- Hong Kong **no** está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, actualizada por la
  Orden HAC/649/2026). Hay convenio España–Hong Kong (BOE-A-2012-5039).

## 2. Requisitos (Companies Ordinance, Cap. 622)
- Al menos un director persona física; sin requisito de residencia.
- Secretario obligatorio: persona física residente en Hong Kong o sociedad con domicilio en Hong Kong. Un director único no puede ser también el secretario único.
- Domicilio social en Hong Kong. Sin capital mínimo.
- Registro de controladores significativos (SCR) y un representante designado (accionista, director o empleado residente,
  o un profesional contable, legal o un proveedor TCSP con licencia).

## 3. Tasas oficiales
- Constitución online: 1.545 HKD (en papel, 1.720 HKD). Certificado normalmente en 1 hora.
- Business Registration de 1 año (desde 1 abr. 2026): 2.200 + 150 de levy = 2.350 HKD. Total al constituir: 3.895 HKD.
- Annual return: 105 HKD dentro de los 42 días tras el aniversario; 870 / 1.740 / 2.610 / 3.480 HKD si llega tarde.

## 4. Impuesto (IRD)
- Dos tramos para sociedades: 8,25 % de los primeros 2 M HKD y 16,5 % del resto; sólo una entidad de cada grupo vinculado puede elegirlos.
- Principio territorial: se grava el beneficio de fuente en Hong Kong. Regla de la IRD: qué ha hecho la sociedad para
  obtener el beneficio y dónde. Comisiones por servicios: tributan si los servicios se prestan en Hong Kong.
- Offshore claim: una declaración con los motivos, que puedas probar si te lo piden; el beneficio se resta en la declaración.
- Estados financieros auditados con la declaración, salvo excepciones (p. ej., sociedades inactivas).
- Primera declaración de sociedades: unos 18 meses después de la constitución.

## 5. Caso
- Beneficio año tipo: 1,2 M HKD. Si Valeria viviera en España: 0 HKD en Hong Kong (si aceptan el offshore claim) pero la
  sociedad sería residente en España → 300.000 HKD al tipo general del 25 %. Si vive en Hong Kong: 99.000 HKD (8,25 %).

## 6. Costes (HKD)
| Concepto | Año 1 | Años siguientes |
|---|---|---|
${COSTS.year1.map((c) => `| ${c.k} | ${c.v.toLocaleString("es-ES")} | |`).join("\n")}
${COSTS.next.map((c) => `| ${c.k} | | ${c.v.toLocaleString("es-ES")} |`).join("\n")}
| **Total** | **${YEAR1.toLocaleString("es-ES")}** | **${NEXT.toLocaleString("es-ES")}** |

## 7. Prompts
\`\`\`
${PROMPT_SOURCE}
\`\`\`
\`\`\`
${PROMPT_PROVIDER}
\`\`\`
\`\`\`
${PROMPT_ADVISER}
\`\`\`
`;

export const CHECKLIST = [
  { key: "capas", label: "Dónde vives, trabajas y diriges", detail: "Ciudad de cada cosa escrita. Si es España, el offshore claim no te ahorra nada: habla con tu asesor." },
  { key: "fuente", label: "Test de fuente hecho", detail: "Pestaña Test de fuente con tu caso: onshore, offshore o mixto, con la razón." },
  { key: "presupuesto", label: "Presupuesto cerrado y licencia TCSP", detail: "Tasas oficiales separadas, auditoría, año 2 y número de licencia del proveedor." },
  { key: "docs", label: "Documentos listos", detail: "Pasaporte, prueba de domicilio, artículos de asociación y, si te lo piden, copias apostilladas." },
  { key: "secretario", label: "Secretario y SCR desde el día 1", detail: "Secretario residente o sociedad de HK; registro de controladores y representante designado." },
  { key: "banco", label: "Cuenta abierta", detail: "Statrys, Airwallex u otra; carpeta de documentos y descripción de actividad coherente." },
  { key: "impuesto", label: "Impuesto calculado", detail: "Pestaña Impuesto con tu beneficio: dos tramos y escenario de residencia en España." },
  { key: "expediente", label: "Expediente de pruebas al día", detail: "Contratos, facturas, registro de viajes y de dónde se trabajó, mes a mes." },
  { key: "calendario", label: "Calendario importado", detail: "BR, annual return, cierre, auditoría y primera declaración." },
  { key: "asesor", label: "Preguntas enviadas a los dos asesores", detail: "España y Hong Kong, con 48 h." },
] as const;

export const VIDEO: VideoScript = {
  slug: "hong-kong-ltd",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Vas a abrir una Limited en Hong Kong y a saber, de verdad, cuándo un beneficio es de fuera."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El resultado: tu plan para constituir en el Companies Registry, con costes y plazos."],
        [5000, "Un test de fuente que te dice si tu beneficio es de Hong Kong o de fuera, y por qué."],
        [10500, "El expediente que pide la IRD en un offshore claim, el calendario y documentos modelo."],
        [16500, "El caso es inventado: Valeria Ortiz, que diseña y desarrolla producto digital."],
      ],
    },
    {
      id: "cuando-no",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Primero, el mito: «Hong Kong, cero por ciento con el offshore claim»."],
        [4500, "Hong Kong grava el beneficio de fuente local. Si trabajas desde España, quizá Hong Kong no lo grave."],
        [11000, "Pero la sociedad se dirige desde España: es residente aquí por el artículo 8 de la Ley del Impuesto sobre Sociedades."],
        [17500, "Y además tienes la transparencia fiscal internacional y el intercambio de información."],
        [21500, "Conclusión honesta: si vives en España, no te sirve. Valeria decide mudarse."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Las herramientas, comparadas."],
        [3500, "Para constituir con secretario y domicilio: Statrys, Osome o hacerlo tú en e-Registry."],
        [9500, "Gana Statrys: 7.875 dólares de Hong Kong con las tasas oficiales, domicilio y secretario, y renovación publicada."],
        [16500, "La cuenta, también en Statrys, sin cuota mensual. Airwallex de respaldo. Y la IRD para impuestos."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre las fuentes oficiales."],
        [4000, "Companies Registry y sus tasas. La IRD: impuesto, fuente del beneficio y la nota DIPN 21."],
        [10500, "Los proveedores: Statrys y Osome. La cuenta: Statrys, Airwallex o HSBC."],
        [16000, "Y el BOE: la Ley del Impuesto sobre Sociedades y la lista de jurisdicciones no cooperativas."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3500, "La hoja de costes y plazos con el test de fuente. La guía senior."],
        [8500, "Los documentos modelo con el expediente de offshore claim, el calendario y los prompts."],
        [13500, "Todo con el caso de Valeria, listo para cambiarlo por el tuyo."],
      ],
    },
    {
      id: "caso",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "caso",
      captions: [
        [0, "El caso: Valeria Ortiz, de Bilbao. Persona inventada."],
        [4000, "Diseña y desarrolla producto digital para clientes de Estados Unidos, Europa y Hong Kong."],
        [9000, "Beneficio previsto: un millón doscientos mil dólares de Hong Kong al año."],
        [13500, "La fila clave: dónde se prestan físicamente los servicios y quién los presta."],
        [19500, "Te toca: escribe tu perfil."],
      ],
    },
    {
      id: "requisitos",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Los requisitos del Companies Ordinance."],
        [4000, "Un director persona física, sin requisito de residencia. Puede ser Valeria desde el primer día."],
        [10000, "Un secretario: persona residente en Hong Kong o sociedad con domicilio allí. Y un domicilio social en Hong Kong."],
        [16500, "Sin capital mínimo. Y el registro de controladores significativos con su representante designado."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "paquete",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "proveedor",
      captions: [
        [0, "El paquete. Comparamos lo que publica cada proveedor."],
        [4000, "Statrys: 7.875 en oferta hasta el 31 de diciembre. Incluye las tasas oficiales de 3.895, domicilio, secretario y sellos."],
        [12000, "Renovación publicada: 6.966 al año. El offshore claim, si un día lo necesitas, 2.000 al año."],
        [17500, "Osome: 7.950 con domicilio. La auditoría no va en ninguno: pídela aparte."],
        [21500, "Te toca: pide presupuesto y el número de licencia TCSP del proveedor."],
      ],
    },
    {
      id: "nombre",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El nombre: se busca en el índice de nombres del Companies Registry."],
        [4500, "Ortiz Product Studio Limited: libre."],
        [8500, "Puedes registrar también un nombre en chino. No es obligatorio, pero ayuda con clientes locales."],
        [14000, "Truco: la palabra Limited va al final y los nombres casi idénticos a otro existente se rechazan."],
      ],
    },
    {
      id: "eregistry",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La constitución en e-Registry: el proveedor la presenta por ti."],
        [4500, "Tasa de constitución online: 1.545. Y en el mismo trámite, el Business Registration de un año: 2.200 más 150 de levy."],
        [12500, "Total oficial: 3.895. El certificado sale normalmente en una hora."],
        [17500, "Recibes el certificado de constitución y el de registro mercantil: guárdalos juntos."],
      ],
    },
    {
      id: "secretario",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "documentos",
      captions: [
        [0, "El secretario y el registro de controladores, desde el primer día."],
        [4500, "Si Valeria es directora única, no puede ser también la secretaria única: lo pone el proveedor."],
        [10000, "El registro de controladores lo pueden ver sólo las autoridades. Y necesita un representante designado."],
        [16500, "Te toca: prepara tus documentos con la checklist."],
      ],
    },
    {
      id: "banco",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "banco",
      captions: [
        [0, "La cuenta: el punto donde más tropiezan los no residentes."],
        [4000, "Statrys: sin cuota mensual, alta online y cambio desde un 0,1 %."],
        [9500, "Airwallex Hong Kong: Explore gratis; Grow, 499 dólares al mes."],
        [14500, "HSBC: cuenta de banco tradicional con cuota según el saldo medio. Con poco saldo, pagas."],
        [19500, "Truco: abre dos. Una principal y otra de respaldo, por si una revisión de cumplimiento congela la primera."],
      ],
    },
    {
      id: "dos-tramos",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El impuesto sobre beneficios a dos tramos."],
        [4000, "Un 8,25 % sobre los primeros dos millones y un 16,5 % sobre el resto."],
        [10000, "Con 1,2 millones, Valeria pagaría 99.000. Un 8,25 %."],
        [15000, "Ojo: si tienes varias sociedades vinculadas, sólo una puede elegir los dos tramos."],
      ],
    },
    {
      id: "fuente",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La territorialidad: Hong Kong sólo grava el beneficio de fuente local."],
        [4500, "La regla de la IRD: qué ha hecho la sociedad para ganar ese beneficio, y dónde lo ha hecho."],
        [11000, "Para comisiones por servicios: tributan si los servicios se prestan en Hong Kong."],
        [16500, "Dónde está el cliente, dónde se factura o dónde está el banco pesan poco por sí solos."],
        [21500, "Lo que pesa es dónde se trabaja."],
      ],
    },
    {
      id: "test",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "offshore",
      captions: [
        [0, "El test de fuente, en la hoja. Siete preguntas con peso."],
        [4500, "Valeria en Bilbao: casi todo apunta fuera de Hong Kong. Hong Kong quizá no grave el beneficio."],
        [11000, "Pero mira la otra columna: España sí. La sociedad se dirige desde Bilbao."],
        [16000, "Valeria en Hong Kong: todo apunta a Hong Kong. Es onshore y paga el 8,25 %."],
        [21000, "Te toca: haz tu test con tus respuestas."],
      ],
    },
    {
      id: "expediente",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Si un día una parte sí es de fuera, el offshore claim se prepara antes, no cuando llega la carta."],
        [5000, "La IRD pide que los motivos se puedan probar. Las preguntas suelen ir a contratos, facturas, quién trabajó y dónde."],
        [12000, "El expediente: contratos con lugar de firma, correos de negociación, registro de viajes y de dónde se trabajó cada día."],
        [19000, "Y la declaración sigue siendo obligatoria, con cuentas auditadas."],
      ],
    },
    {
      id: "auditoria",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "La auditoría: en Hong Kong, siempre."],
        [4000, "La IRD pide estados financieros auditados con la declaración en todos los casos salvo excepciones, como sociedades inactivas."],
        [11000, "La primera declaración llega unos 18 meses después de constituir. Ten la contabilidad al día desde el primer mes."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "calendario",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "El calendario del primer año."],
        [4000, "Renovar el Business Registration antes de que caduque: 31 de enero de 2028."],
        [9000, "La annual return: 42 días tras el aniversario. 14 de marzo. 105 dólares a tiempo; tarde, desde 870."],
        [15500, "Cierre el 31 de marzo, auditoría y la primera declaración, hacia agosto de 2028."],
      ],
    },
    {
      id: "costes",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "costes",
      captions: [
        [0, "Los costes. Año uno: 46.575 dólares de Hong Kong."],
        [4000, "La constitución, la contabilidad, la primera auditoría y la asesoría en España del año de salida."],
        [10500, "Años siguientes: 29.771, con la renovación publicada y la auditoría como supuesto."],
        [16000, "La auditoría es la partida que más sorprende: pide dos presupuestos."],
        [19500, "Te toca: pon tus cifras."],
      ],
    },
    {
      id: "alternativas",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "La comparativa: Hong Kong frente a Singapur, Estonia y seguir en España."],
        [4500, "Si Valeria se muda a Hong Kong, gana Hong Kong."],
        [9500, "Si se quedara en España, gana España: sin doble contabilidad, sin auditoría extranjera y sin riesgo de residencia."],
        [15500, "Cambia los pesos en la hoja y comprueba que el ganador aguanta."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Pensar que el offshore claim es automático. Es una declaración que tienes que poder probar."],
        [8500, "Olvidar la auditoría en el presupuesto."],
        [12500, "Contratar secretaría o domicilio a quien no tiene licencia TCSP. Compruébalo en el registro."],
        [17500, "Y tener una sola cuenta. Si te la revisan, te quedas sin cobrar."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso: un asesor en España y un CPA en Hong Kong."],
        [4000, "Quince preguntas: residencia del año de salida, sede de dirección, convenio, fuente y auditoría."],
        [11000, "La primera: ¿desde qué fecha la sociedad se dirige desde Hong Kong y yo dejo de ser residente en España?"],
        [17000, "Te toca: envíalas con 48 horas."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "checklist",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Comprobación final: diez puntos."],
        [4000, "Residencia, test de fuente, presupuesto, documentos, secretario, banco, impuesto, expediente, calendario y asesores."],
        [12000, "Con los diez en verde, puedes constituir."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya sabes cuándo una Limited de Hong Kong te sirve y cuándo no."],
        [5000, "Te llevas la hoja con el test de fuente, la guía, los documentos, el calendario y los prompts."],
        [11000, "Siguiente challenge: Estonia y la OÜ cien por cien online."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "caso",
      title: "Escribe tu perfil: dónde trabajas y quién lo hace",
      minutes: 3,
      steps: [
        "Abre hong-kong-ltd-costes-plazos.xlsx → pestaña Perfil y sustituye las respuestas amarillas.",
        "Escribe con precisión dónde se prestan físicamente los servicios y desde dónde se dirige la sociedad.",
        "Si la respuesta es «España», lee «Cuándo no te sirve» en guia-senior-hong-kong-ltd.docx antes de seguir.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "proveedor",
      title: "Pide presupuesto cerrado y la licencia TCSP",
      minutes: 5,
      steps: [
        "Compara los paquetes en la pestaña Proveedores de hong-kong-ltd-costes-plazos.xlsx (Statrys, Osome, hacerlo tú).",
        "Envía el correo de abajo a dos proveedores: tasas separadas, auditoría, año 2 y número de licencia TCSP.",
        "Apunta las respuestas en la pestaña Proveedores.",
      ],
      copy: { label: "Copiar correo al proveedor (inglés)", text: PROMPT_PROVIDER },
      links: [
        { label: "Statrys · precios", url: "https://statrys.com/pricing" },
        { label: "Osome Hong Kong · constitución", url: "https://osome.com/hk/company-registration/" },
        { label: "Companies Registry · tasas", url: "https://www.cr.gov.hk/en/services/fees.htm" },
      ],
    },
    {
      id: "documentos",
      title: "Prepara los documentos",
      minutes: 4,
      steps: [
        "Abre documentos-modelo-hong-kong.zip → checklist-documentacion.md y marca lo que ya tienes.",
        "Escanea pasaporte y prueba de domicilio de menos de 3 meses.",
        "Revisa los artículos de asociación y la carta de encargo con el prompt de revisión (prompts-hong-kong-ltd.md).",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVIEW },
    },
    {
      id: "banco",
      title: "Elige dos cuentas",
      minutes: 4,
      steps: [
        "Pestaña Banca de hong-kong-ltd-costes-plazos.xlsx: puntúa Statrys, Airwallex y HSBC para tu caso.",
        "Elige una principal y una de respaldo.",
        "Adapta la carta al banco de documentos-modelo-hong-kong.zip (carta-banco.md) con tu actividad, clientes y volumen.",
      ],
      links: [
        { label: "Statrys · precios", url: "https://statrys.com/pricing" },
        { label: "Airwallex Hong Kong · precios", url: "https://www.airwallex.com/hk/pricing" },
      ],
    },
    {
      id: "offshore",
      title: "Haz tu test de fuente",
      minutes: 6,
      steps: [
        "Pestaña Test de fuente de hong-kong-ltd-costes-plazos.xlsx: responde 1 (Hong Kong) o 0 (fuera) a las siete preguntas.",
        "Mira el resultado y la columna «Y en tu país de residencia».",
        "Pega el prompt de abajo en tu asistente de IA con tu caso y guarda la lista de pruebas que te falta.",
        "Si alguna parte es de fuera, abre expediente-offshore-claim.md del zip y empieza el registro mensual.",
      ],
      copy: { label: "Copiar prompt de fuente", text: PROMPT_SOURCE },
      links: [
        { label: "IRD · fuente del beneficio", url: "https://www.ird.gov.hk/eng/paf/bus_pft_tsp.htm" },
        { label: "IRD · DIPN 21 (PDF)", url: "https://www.ird.gov.hk/eng/pdf/dipn21.pdf" },
      ],
    },
    {
      id: "costes",
      title: "Pon tus cifras y tus fechas",
      minutes: 4,
      steps: [
        "Pestaña Costes de hong-kong-ltd-costes-plazos.xlsx: sustituye las filas «supuesto» (auditoría, asesoría) por presupuestos.",
        "Pestaña Calendario: cambia la fecha de constitución y el cierre; importa calendario-obligaciones-hong-kong.ics.",
        "Pestaña Impuesto: tu beneficio y el tipo de tu país si siguieras viviendo allí.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las preguntas para tus asesores",
      minutes: 4,
      steps: [
        "Pega el prompt de abajo en tu asistente de IA con tus datos.",
        "Completa la lista con «Preguntas para tus asesores» de guia-senior-hong-kong-ltd.docx.",
        "Envíalas a un asesor fiscal colegiado en España y a un CPA de Hong Kong 48 h antes.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Hong Kong Limited: requisitos, fuente del beneficio, offshore claim, costes y prompts",
  template: TEMPLATE,
  filename: "hong-kong-ltd-guia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu Limited planificada: proveedor con precio cerrado, test de fuente del beneficio, cuenta elegida y calendario de CR e IRD.",
  template: "Hoja de costes, impuesto y test de fuente con fórmulas, guía senior, expediente de offshore claim, calendario .ics y prompts.",
  checklist: "Residencia, test de fuente, presupuesto y TCSP, documentos, secretario y SCR, banco, impuesto, expediente, calendario y asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir con secretario, domicilio y registro de controladores",
      pick: {
        name: "Statrys (constitución de empresa en Hong Kong)",
        signup: "https://statrys.com/pricing",
        why: "Precio publicado con tasas oficiales (3.895 HKD), domicilio, secretario, sellos y ayuda con la cuenta; renovación también publicada.",
        plan: "7.875 HKD en oferta (precio normal 8.750); renovación 6.966 HKD/año con la renovación del BR; offshore claim opcional 2.000 HKD/año. Auditoría no incluida.",
        deal: { text: "Precio de oferta de 7.875 HKD (normal 8.750) hasta el 31 de diciembre.", url: "https://statrys.com/pricing" },
      },
      reason:
        "Es el único de los comparados que publica a la vez el precio del año 1, la renovación y el servicio de offshore claim, y junta constitución y cuenta en el mismo proveedor. Osome es igual de completo en el año 1 (7.950 HKD con domicilio), pero su renovación no estaba publicada en la página consultada.",
      alternatives: [
        {
          name: "Osome Hong Kong",
          signup: "https://osome.com/hk/company-registration/",
          why: "Planes con tasas de constitución (1.545) y BR (2.350), secretaría y annual return con su tasa incluidos.",
          plan: "Essential 4.650 HKD (si ya tienes dirección); Comprehensive 7.950 HKD con domicilio 1 año.",
        },
        {
          name: "Companies Registry · e-Registry (hazlo tú)",
          signup: "https://www.eregistry.gov.hk/",
          why: "La vía oficial: constitución online con certificado normalmente en 1 hora.",
          plan: "1.545 HKD + BR 2.350 HKD (2.200 + 150 de levy). Necesitas además secretario y domicilio en Hong Kong (presupuesto).",
        },
      ],
    },
    {
      job: "Abrir la cuenta de empresa siendo no residente",
      pick: {
        name: "Statrys (cuenta de empresa)",
        signup: "https://statrys.com/pricing",
        why: "Alta 100 % online, sin cuota mensual ni comisión de apertura (sujeto a aprobación) y cambio desde un 0,1 %.",
        plan: "0 HKD/mes; enviar HKD 5 HKD; SWIFT 60 HKD recibir y 85 HKD enviar.",
      },
      reason:
        "Para una sociedad de una persona recién constituida, lo que cuenta es que te abran sin ir a una sucursal y sin saldo mínimo. Statrys cumple las dos cosas. Abre Airwallex como cuenta de respaldo; HSBC tiene sentido cuando tengas saldo medio alto o clientes que lo exijan.",
      alternatives: [
        {
          name: "Airwallex Hong Kong",
          signup: "https://www.airwallex.com/hk/pricing",
          why: "Multidivisa con cambio desde un 0,2 % y plan gratuito; buena cuenta de respaldo.",
          plan: "Explore gratis; Grow 499 HKD/mes; Accelerate desde 2.499 HKD/mes.",
        },
        {
          name: "HSBC Hong Kong (Business Integrated Account)",
          signup: "https://www.business.hsbc.com.hk/en-gb/products/bia-propositions",
          why: "Banco tradicional local; la cuota mensual se ahorra con saldo medio suficiente.",
          plan: "Según su tarifa: BusinessVantage 450 HKD/mes con saldo medio inferior a 100.000 HKD; exento desde 500.000 HKD.",
        },
      ],
    },
    {
      job: "Comprobar la fuente del beneficio y preparar el offshore claim",
      pick: {
        name: "IRD · fuente del beneficio y DIPN 21",
        signup: "https://www.ird.gov.hk/eng/paf/bus_pft_tsp.htm",
        why: "La regla oficial: qué ha hecho la sociedad para ganar el beneficio y dónde; servicios gravados si se prestan en Hong Kong.",
        plan: "Gratis.",
      },
      reason:
        "Antes de pagar a nadie por un offshore claim, lee la regla en la fuente y aplica el test de la hoja. Si tu trabajo se hace en Hong Kong, no hay claim que valga; si se hace en España, el problema pasa a ser España.",
      alternatives: [
        {
          name: "Statrys · offshore tax claim",
          signup: "https://statrys.com/pricing",
          why: "Servicio opcional para preparar la reclamación con tu contabilidad.",
          plan: "2.000 HKD/año.",
        },
        {
          name: "CPA de Hong Kong de tu elección",
          signup: "https://www.hkicpa.org.hk/en",
          why: "La auditoría la firma un CPA; pide que valore también la fuente y el expediente.",
          plan: "Presupuesto.",
        },
      ],
    },
    {
      job: "Presentar impuestos y vigilar plazos",
      pick: {
        name: "IRD · eTAX y Business Registration",
        signup: "https://www.ird.gov.hk/eng/tax/bus_pft.htm",
        why: "Tipos a dos tramos, declaración de beneficios (BIR51) y renovación del Business Registration.",
        plan: "Gratis; BR de 1 año 2.200 + 150 HKD (desde 1 abr. 2026).",
      },
      reason:
        "La declaración y la renovación del BR llegan a nombre de la sociedad. Aunque las presente tu contable, conoce las fechas: la primera declaración llega unos 18 meses después de constituir y pide estados financieros auditados.",
      alternatives: [
        {
          name: "Statrys (contabilidad)",
          signup: "https://statrys.com/pricing",
          why: "Contabilidad mensual en el mismo proveedor que la secretaría.",
          plan: "Desde 891,67 HKD/mes; auditoría aparte.",
        },
        {
          name: "Osome Hong Kong (contabilidad)",
          signup: "https://osome.com/hk/company-registration/",
          why: "Contabilidad y annual return en la misma app que la secretaría.",
          plan: "Precio de contabilidad en su página de precios (presupuesto).",
        },
      ],
    },
  ],
  files: [
    {
      file: "hong-kong-ltd-costes-plazos.xlsx",
      label: "Costes, impuesto, test de fuente y calendario (Excel / Google Sheets)",
      description:
        "Pestañas Perfil, Costes (año 1 y siguientes con fuente), Impuesto (dos tramos y escenario de residencia en España), Test de fuente, Cronograma, Calendario con fechas que se recalculan, Proveedores, Banca, Comparativa ponderada, Checklist y Fuentes.",
    },
    {
      file: "guia-senior-hong-kong-ltd.docx",
      label: "Guía senior de la Limited (Word)",
      description:
        "Cuándo no te sirve, requisitos, pasos y tasas, banca para no residentes, territorialidad, offshore claim y qué pide la IRD, auditoría, obligaciones anuales, pros y contras, riesgos y preguntas para el proveedor y tus asesores.",
    },
    {
      file: "documentos-modelo-hong-kong.zip",
      label: "Documentos modelo, expediente de offshore claim y checklist (zip)",
      description:
        "Resoluciones de directores, nombramiento de secretario y representante designado, registro de controladores, carta de encargo, pacto de socios básico, poder, carta al banco, expediente de offshore claim con registro mensual y checklist de apostillas. Modelos que revisa un profesional.",
    },
    {
      file: "calendario-obligaciones-hong-kong.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Constitución, renovación del BR, annual return, cierre, auditoría y primera declaración, con aviso previo.",
    },
    {
      file: "calendario-obligaciones-hong-kong.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con organismo y fuente.",
    },
    {
      file: "prompts-hong-kong-ltd.md",
      label: "Prompts para la fuente del beneficio, documentos y asesores",
      description: "Análisis de fuente con la regla de la IRD, correo de presupuesto en inglés, revisión de documentos y 15 preguntas para tus asesores.",
    },
  ],
  tricks: [
    {
      title: "Lo que pesa es dónde se trabaja, no dónde se cobra",
      body: "Para servicios, la IRD mira dónde se prestan. Facturar desde Hong Kong o cobrar en un banco de allí pesa poco si el trabajo se hace en otro sitio. Por eso un claim de una persona que vive en Hong Kong y trabaja allí no tiene recorrido.",
    },
    {
      title: "Si trabajas desde España, el problema no es Hong Kong",
      body: "Aunque la IRD acepte que el beneficio es de fuera, la sociedad se dirige desde España (art. 8 Ley 27/2014) y tributa aquí al tipo general. El «0 %» sólo existe en el folleto.",
    },
    {
      title: "Prepara el expediente antes de la carta",
      body: "Un registro mensual de dónde trabajó cada persona, contratos con lugar de firma, correos de negociación y viajes. Reconstruirlo dos años después es caro y poco creíble.",
    },
    {
      title: "Pide el número de licencia TCSP",
      body: "Quien te presta secretaría o domicilio como negocio necesita licencia de Trust or Company Service Provider. Pídele el número y búscalo en el registro de licencias del Companies Registry antes de pagar.",
    },
    {
      title: "Dos cuentas desde el principio",
      body: "Las revisiones de cumplimiento pueden bloquear una cuenta semanas. Abre una principal (Statrys) y otra de respaldo (Airwallex) con la misma descripción de actividad y la misma carpeta de documentos.",
    },
    {
      title: "Presupuesta la auditoría desde el día 1",
      body: "En Hong Kong la declaración va con estados financieros auditados salvo excepciones (como las sociedades inactivas). Ningún paquete de constitución comparado la incluye: pide dos presupuestos a CPA antes de constituir.",
    },
    {
      title: "Annual return en 42 días o pagas ocho veces más",
      body: "Dentro de los 42 días tras el aniversario cuesta 105 HKD; de 42 días a 3 meses tarde, 870 HKD; y sube hasta 3.480 HKD. Pon el aviso en el calendario.",
    },
    {
      title: "Un nombre en chino ayuda con clientes locales",
      body: "Puedes registrar la sociedad con nombre en inglés, en chino o en ambos. No es obligatorio, pero si vas a vender en Hong Kong facilita contratos y facturas locales.",
    },
  ],
};
