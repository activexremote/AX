import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 79 · Malta: Nomad Residence Permit con tributación del 10 % y
//  renovación. Línea GLOBAL (visados y residencia).
//
//  Caso de EJEMPLO, inventado: Camila Herrera, 31 años, colombiana (fuera de
//  la UE), desarrollo front-end freelance para dos clientes ficticios de fuera
//  de Malta: «Brightloop Inc.» (EE. UU.) y «Kranich Digital GmbH» (Alemania).
//  Factura 54.000 € brutos al año. Vive en Medellín y quiere vivir en Gżira
//  desde marzo de 2027. Alquiler, seguro, traducción y asesoría del caso son
//  supuestos inventados, no precios de mercado. Las mismas cifras están en los
//  descargables (scripts/challenges/malta-nomada/build.py).
//
//  Fuentes oficiales comprobadas el 4-5 de diciembre de 2026: Residency Malta
//  (elegibilidad, checklist versión 11 de marzo de 2026, FAQ versión 14.1 de
//  abril de 2026), S.L. 123.210 Nomad Residence Permits (Income Tax) Rules
//  (Legal Notice 277 of 2023) en legislation.mt, Identità (ciudadanía UE).
//  Información general, no asesoramiento: confírmalo con Residency Malta y con
//  asesoría fiscal colegiada de los dos países.
// ══════════════════════════════════════════════════════════

export const URLS = {
  elegibilidad: "https://nomad.residencymalta.gov.mt/nomad-eligibility/",
  checklist: "https://nomad.residencymalta.gov.mt/checklist/",
  faq: "https://nomad.residencymalta.gov.mt/new-faqs/",
  portal: "https://portal.residencymalta.gov.mt/",
  ley: "https://legislation.mt/eli/sl/123.210/eng",
  mtca: "https://mtca.gov.mt/",
  identitaUE: "https://identita.gov.mt/expatriates-unit-main-page/eu-nationals/eresidence-document-application/",
  cvu: "https://identita.gov.mt/central-visa-unit/",
  rentReg: "https://housingauthority.gov.mt/mt/services/rent-registration/",
  servizzLease: "https://www.servizz.gov.mt/en/services/web-05163",
  cdiEs: "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx",
  irpf: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
  schengen: "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en",
} as const;

/** El caso, inventado. */
export const CASO = {
  nombre: "Camila Herrera",
  edad: 31,
  pais: "Colombia",
  rol: "Desarrollo front-end freelance",
  clientes: "Brightloop Inc. (EE. UU.) · Kranich Digital GmbH (Alemania)",
  bruto: 54000,
  mes: 4500,
  barrio: "Gżira",
  envio: "11/01/2027",
  llegada: "01/03/2027",
  tarjeta: "12/04/2027",
};

/** Requisitos tal como los publica Residency Malta (FAQ 14.1 y checklist v11). */
export const REQUISITOS = [
  { k: "Nacionalidad", v: "Fuera de la UE, del EEE y de Suiza; 18 años o más", ok: "Colombiana, 31" },
  { k: "Trabajo", v: "En remoto para empleador, empresa propia o clientes con sede fuera de Malta", ok: "2 clientes fuera" },
  { k: "Ingresos", v: "42.000 € brutos al año (32.400 € si pediste antes del 1/4/2024)", ok: "54.000 €" },
  { k: "Ingreso garantizado", v: "Mínimo 5 meses desde el día de la solicitud", ok: "Hasta 12/2027" },
  { k: "Extractos", v: "3 últimos meses, PDF oficial del banco, sin tachar, ingresos abonados directamente", ok: "PDF del banco" },
  { k: "Antecedentes", v: "Original de menos de 6 meses, en inglés o traducido", ok: "02/01/2027" },
  { k: "Seguro", v: "Anual, prepagado, ≥ 100.000 € en UE (Malta incl.) y Reino Unido. No de viaje", ok: "Tras aprobar" },
  { k: "Vivienda", v: "Contrato de 12 meses (antes, temporal de 15 días a 1 mes)", ok: "Tras aprobar" },
] as const;

/** Tasas oficiales (FAQ de Residency Malta). */
export const TASAS = [
  { k: "Tasa de solicitud (no reembolsable)", v: 300, nota: "Por persona · transferencia desde la cuenta de quien solicita" },
  { k: "Tarjeta de residencia (Identità)", v: 100, nota: "Por persona · con tarjeta en la oficina de Residency Malta" },
  { k: "Cambio de domicilio o tarjeta robada", v: 50, nota: "Por trámite" },
] as const;

/** Cronograma del caso: las fechas salen de los plazos oficiales (días hábiles). */
export const CRONO = [
  { d: "02/01/2027", k: "Antecedentes", t: "Pide el certificado de antecedentes y la traducción al inglés." },
  { d: "11/01/2027", k: "Solicitud", t: "Envía la solicitud en el portal (formulario N4 + documentos)." },
  { d: "12/01/2027", k: "Tasa", t: "Recibo y transferencia de 300 € desde tu cuenta." },
  { d: "23/02/2027", k: "Aprobación", t: "Letter of Approval in Principle: 30 días hábiles desde el pago." },
  { d: "01/03/2027", k: "Llegada", t: "Vuelas con alojamiento temporal (15 días a 1 mes) y seguro anual." },
  { d: "08/03/2027", k: "Contrato", t: "Firmas el alquiler de 12 meses; el propietario lo registra." },
  { d: "15/03/2027", k: "Biometría", t: "Email para la cita, huellas y foto. Pagas 100 € de tarjeta." },
  { d: "12/04/2027", k: "Tarjeta", t: "Recoges la tarjeta (3-4 semanas). Desde aquí cuentan el año y la exención." },
  { d: "11/01/2028", k: "Renovación", t: "Presentas la renovación: entre 2 y 3 meses antes de caducar." },
  { d: "12/04/2028", k: "10 %", t: "Termina la exención de 12 meses: tu trabajo tributa al 10 %." },
] as const;

/** Costes del caso. `of` = dato oficial; lo demás es supuesto inventado del caso. */
export const COSTES = [
  { k: "Tasa de solicitud", a1: 300, an: 300, of: true, nota: "Oficial. En la renovación, confírmala; el caso supone la misma" },
  { k: "Tarjeta de residencia", a1: 100, an: 100, of: true, nota: "Oficial. Se reemite al renovar" },
  { k: "Antecedentes + traducción al inglés", a1: 140, an: 0, of: false, nota: "Supuesto del caso" },
  { k: "Seguro anual prepagado", a1: 1450, an: 1450, of: false, nota: "Supuesto del caso: pide presupuesto" },
  { k: "Alojamiento temporal (15 noches)", a1: 950, an: 0, of: false, nota: "Supuesto del caso" },
  { k: "Alquiler 12 meses (1.150 €/mes)", a1: 13800, an: 13800, of: false, nota: "Supuesto del caso" },
  { k: "Fianza (1 mes, recuperable)", a1: 1150, an: 0, of: false, nota: "Supuesto del caso" },
  { k: "Asesoría fiscal en Malta", a1: 600, an: 600, of: false, nota: "Supuesto del caso: presupuesto" },
  { k: "Impuesto en Malta (10 %)", a1: 0, an: 5400, of: true, nota: "Año 1 exento; un año completo: 10 % de 54.000 €" },
] as const;

export const TOTAL_A1 = COSTES.reduce((a, c) => a + c.a1, 0);
export const TOTAL_AN = COSTES.reduce((a, c) => a + c.an, 0);

/** Matriz ponderada de alternativas. Notas 1–5 = juicios del caso, no datos de mercado. */
export const PESOS = [
  { k: "Requisito de ingresos", w: 25 },
  { k: "Fiscalidad del trabajo", w: 25 },
  { k: "Duración y renovación", w: 20 },
  { k: "Coste de vida (caso)", w: 15 },
  { k: "Idioma y trámites", w: 15 },
] as const;

// Total = SUMAPRODUCTO(notas; pesos) / 5. Mismo orden que la hoja.
export const ALTERNATIVAS = [
  { pais: "Malta · Nomad Residence Permit", umbral: "42.000 €/año", fiscal: "Exento 12 meses, luego 10 %", dura: "1 año + 3 renovaciones", p: [4, 5, 5, 2, 5], total: 86 },
  { pais: "España · teletrabajo internacional", umbral: "34.188 €/año (2026)", fiscal: "IRPF o impatriados (art. 93)", dura: "Residencia de 3 años", p: [5, 3, 5, 3, 4], total: 81 },
  { pais: "Croacia · nómada digital", umbral: "3.622,50 €/mes", fiscal: "Exento (empleador no croata)", dura: "Hasta 18 meses", p: [4, 5, 2, 4, 3], total: 74 },
  { pais: "Portugal · visado D8", umbral: "3.680 €/mes", fiscal: "Régimen general: confírmalo", dura: "Residencia renovable", p: [4, 2, 4, 3, 3], total: 64 },
  { pais: "Estonia · Digital Nomad Visa", umbral: "4.500 €/mes", fiscal: "Riesgo si pasas de 183 días", dura: "Hasta 365 días", p: [3, 3, 2, 3, 4], total: 59 },
] as const;

export const SUPUESTOS_TEMPLATE = `Nacionalidad (¿UE/EEE/Suiza?):
Tipo de trabajo (empleo / empresa propia / freelance):
Clientes o empleador (país de cada uno, ¿alguno en Malta?):
Ingresos brutos de los últimos 12 meses (€):
Ingresos garantizados desde hoy (meses de contrato):
Dependientes que vienen contigo:
Fecha prevista de envío de la solicitud:
¿Necesitas visado de entrada a Malta? (lista de la FAQ):
País donde eres residente fiscal hoy:`;

export const CARTA_INTENCION = `LETTER OF INTENT · Nomad Residence Permit (MODELO: adáptalo, no lo copies tal cual)

[Ciudad], [fecha]

To: Residency Malta Agency, Nomad Client Relations
From: [Nombre completo], passport no. [número], [nacionalidad]

I am writing to apply for the Nomad Residence Permit.

1. Why Malta: [2-3 frases propias: idioma de trabajo en inglés, huso horario con mis clientes, comunidad tecnológica, conexiones aéreas].
2. My work: I am a [freelance front-end developer] providing services remotely to clients whose permanent establishments are outside Malta: [Cliente 1, país] and [Cliente 2, país]. Contracts attached.
3. Income: my gross income over the last 12 months was [54,000] EUR, credited directly to my account at [banco]. My contracts guarantee income until [fecha], more than 5 months from today.
4. Malta clients: I do not and will not provide services, directly or indirectly, to companies or individuals based in Malta.
5. Housing and insurance: upon approval in principle I will submit a 12-month lease and an annual, prepaid health insurance policy covering the EU (including Malta) and the UK.

I declare that the information provided is true and complete.

[Firma] · [Fecha]`;

export const PROMPT_ASESOR = `Actúa como mi preparador para una consulta con una persona asesora fiscal colegiada en Malta y otra en mi país. No me des asesoramiento: ayúdame a preparar las preguntas.

MI SITUACIÓN
- Nacionalidad: [colombiana] · residente fiscal hoy en: [Colombia]
- Trabajo: [freelance] para [clientes en EE. UU. y Alemania], ninguno en Malta
- Ingresos brutos: [54.000 €/año]
- Permiso: Nomad Residence Permit de Malta, tarjeta prevista el [12/04/2027]
- Días previstos en Malta en [2027]: [~260] · en mi país: [~40]
- Otras rentas: [alquiler / dividendos / ninguna]

PIDO
1. Las 10 preguntas que debo llevar, ordenadas por riesgo: exención de 12 meses (S.L. 123.210, regla 3(3)), el 10 % y sobre qué base se calcula, la regla 4(3) si ya pago al menos un 10 % fuera, registro fiscal y declaración en Malta, residencia fiscal en mi país (reglas por nacionalidad, 183 días), convenio de doble imposición, cotizaciones sociales, otras rentas, y qué cambia en la segunda y tercera renovación (declaración de cumplimiento fiscal).
2. Qué documentos llevar a cada consulta.
3. Qué datos me faltan y dónde los consigo (fuente oficial).
Responde en español de España, sin inventar cifras ni artículos. Si algo depende del país, dilo.`;

export const PROMPT_REVISION = `Revisa estos documentos de mi solicitud del Nomad Residence Permit de Malta como lo haría un responsable de cumplimiento, sin sustituir a Residency Malta ni a un profesional.

Checklist oficial (versión de marzo de 2026): formulario N4, carta de intención firmada y fechada, pasaporte completo (todas las páginas, un PDF por persona), CV, 3 últimos extractos oficiales en PDF con los ingresos abonados directamente, antecedentes originales de menos de 6 meses (en inglés o traducidos), contratos que muestren funciones, remuneración y trabajo en remoto, ingresos garantizados al menos 5 meses.

Para cada documento que pego abajo dime:
1. ¿Cumple? (sí / no / dudoso) y por qué.
2. Qué falta o qué dato no cuadra entre documentos (nombres, fechas, importes, moneda).
3. Cualquier mención a clientes o servicios en Malta (motivo de exclusión).
No inventes requisitos que no estén en la lista. Responde en español de España.

[pega aquí el texto de cada documento, sin números de pasaporte ni cuentas]`;

export const FUENTES = [
  ["Residency Malta · elegibilidad", URLS.elegibilidad],
  ["Residency Malta · checklist (v11, marzo 2026)", URLS.checklist],
  ["Residency Malta · FAQ (v14.1, abril 2026)", URLS.faq],
  ["Residency Malta · portal de solicitudes", URLS.portal],
  ["S.L. 123.210 Nomad Residence Permits (Income Tax) Rules · LN 277 of 2023", URLS.ley],
  ["Malta Tax and Customs Administration (MTCA)", URLS.mtca],
  ["Identità · eResidence para ciudadanía UE", URLS.identitaUE],
  ["Identità · Central Visa Unit", URLS.cvu],
  ["Housing Authority · registro del alquiler", URLS.rentReg],
  ["Convenios de doble imposición de España", URLS.cdiEs],
  ["Ley 35/2006 del IRPF (art. 8 y 9)", URLS.irpf],
  ["UE · calculadora 90/180", URLS.schengen],
] as const;

export const MALTA_TEMPLATE = `# Plan Malta Nomad Residence Permit (45 MIN CHALLENGE · GLOBAL)

Caso de EJEMPLO inventado: Camila Herrera (colombiana, desarrollo front-end freelance, clientes ficticios Brightloop Inc. y Kranich Digital GmbH).
Información general comprobada el 4-5 de diciembre de 2026 en fuentes oficiales. No es asesoramiento: confírmalo con Residency Malta y con asesoría fiscal colegiada.
Archivos: malta-nomada-costes-y-plazos.xlsx, guia-senior-malta-nomada.docx, documentos-modelo-malta.zip, calendario-malta-nomada.ics, calendario-malta-nomada.csv, comparativa-alternativas-malta.csv y prompts-malta-nomada.md.

## 1. Tus supuestos
${SUPUESTOS_TEMPLATE}

## 2. ¿Te aplica?
- Pasaporte de la UE, del EEE o suizo: este permiso NO es para ti. Vas por libre circulación: hasta 3 meses sin trámites y después el documento eResidence de Identità (gratis, normalmente 5 años).
- Fuera de la UE: sigue.

## 3. Requisitos (Residency Malta)
${REQUISITOS.map((r) => `- [ ] ${r.k}: ${r.v}`).join("\n")}

## 4. Tasas oficiales
${TASAS.map((t) => `- ${t.k}: ${t.v} € · ${t.nota}`).join("\n")}

## 5. Cronograma del caso
${CRONO.map((c) => `- ${c.d} · ${c.k}: ${c.t}`).join("\n")}

## 6. Impuestos (S.L. 123.210)
- 12 meses exentos desde la fecha de emisión del permiso (o el 1/1/2024, lo que sea posterior), salvo que declares a Residency Malta que tu residencia «no es meramente casual».
- Después: 10 % sobre la renta imponible de tu «trabajo autorizado», con alivio por doble imposición.
- Si acreditas haber pagado al menos un 10 % fuera por esa renta, no la declaras en Malta (regla 4(3)).
- Otras rentas y las de tu familia: régimen general maltés.
- Tu país de origen puede seguir considerándote residente: revisa sus reglas y el convenio.

## 7. Costes del caso (año 1 / años siguientes)
${COSTES.map((c) => `- ${c.k}: ${c.a1} € / ${c.an} € (${c.of ? "dato oficial" : "supuesto del caso"})`).join("\n")}
- Total: ${TOTAL_A1} € / ${TOTAL_AN} €

## 8. Renovación
- Entre 2 y 3 meses antes de caducar. Hasta 3 renovaciones: 4 años en total.
- Prueba de 5 meses en Malta en los últimos 12 con movimientos bancarios en Malta.
- Segunda y tercera renovación: declaración de cumplimiento fiscal de un profesional local.

## Carta de intención (modelo)
${CARTA_INTENCION}

## Prompt para preparar a tus asesores
${PROMPT_ASESOR}
`;

export const VIDEO: VideoScript = {
  slug: "malta-nomada",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy preparas tu Nomad Residence Permit de Malta: requisitos, plazos, costes y cómo tributas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Tu solicitud lista para enviar en el portal de Residency Malta."],
        [5500, "Un cronograma con cada fecha, del certificado de antecedentes a la tarjeta en la mano."],
        [11000, "Los costes del primer año y de cada renovación, con lo oficial separado de tus supuestos."],
        [16500, "Y tu impuesto calculado: doce meses exentos y después el diez por ciento."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor opción entre tres."],
        [4500, "Para solicitar: el portal oficial de Residency Malta. Sin intermediarios obligatorios."],
        [10000, "Para el seguro: una póliza internacional anual y prepagada, como Cigna Global. Las mensuales no valen."],
        [16000, "Para la vivienda: un contrato de doce meses que el propietario registra en la Housing Authority."],
        [21000, "Y para los impuestos: la norma S.L. 123.210 y la agencia tributaria, la MTCA."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Nuestro caso es inventado: Camila Herrera, colombiana, desarrolladora front-end freelance."],
        [5500, "Clientes ficticios en Estados Unidos y Alemania. Factura cincuenta y cuatro mil euros al año."],
        [11000, "Quiere vivir en Gżira desde marzo de 2027."],
        [15000, "Todo es información general, comprobada en fuentes oficiales. Para tu caso, consulta con profesionales."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "ue-o-no",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Primera pregunta: ¿tienes pasaporte de la Unión Europea, del Espacio Económico Europeo o suizo?"],
        [5500, "Si lo tienes, este permiso no es para ti. Vas por libre circulación."],
        [10500, "Hasta tres meses sin trámites. Después, el documento eResidence de Identità: gratis y normalmente para cinco años."],
        [17500, "Y ojo: con pasaporte europeo no tienes el régimen del diez por ciento. Tributas por las reglas generales."],
      ],
    },
    {
      id: "requisitos",
      chapter: "preparacion",
      ms: 28000,
      captions: [
        [0, "Si eres de fuera de la UE, estos son los requisitos de Residency Malta."],
        [4500, "Trabajar en remoto para un empleador, tu empresa o clientes con sede fuera de Malta."],
        [10000, "Cuarenta y dos mil euros brutos al año. Y ingresos garantizados al menos cinco meses desde que solicitas."],
        [16500, "Antecedentes penales, seguro anual y vivienda. Los dos últimos, después de la aprobación."],
        [22500, "El que excluye sin avisar: dar servicio, directa o indirectamente, a empresas o personas en Malta."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit tiene siete archivos."],
        [3000, "La hoja de costes y plazos: requisitos, cronograma, impuestos, costes y comparativa."],
        [8000, "La guía senior, la carpeta de documentos modelo y el calendario de obligaciones."],
        [13000, "La comparativa de alternativas y los prompts para revisar y preparar a tus asesores."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "supuestos",
      captions: [
        [0, "Abrimos la hoja, pestaña Supuestos. Lo amarillo es tuyo."],
        [4500, "Nacionalidad: Colombia. Tipo de trabajo: freelance. Ingresos: cincuenta y cuatro mil."],
        [10500, "Fecha de envío: once de enero de 2027. Todo lo demás se calcula desde aquí."],
        [16000, "Y el semáforo de elegibilidad se pone en verde, criterio a criterio."],
        [20000, "Te toca: rellena tus supuestos."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "ingresos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "ingresos",
      captions: [
        [0, "Los ingresos. No basta con ganar cuarenta y dos mil: hay que demostrarlo como pide la agencia."],
        [5500, "Tres meses de extractos oficiales, en PDF descargado del banco, sin tachar nada."],
        [11000, "Y los ingresos tienen que entrar directamente en esa cuenta, a tu nombre."],
        [16000, "Truco: si cobras por una plataforma y luego transfieres, el ingreso no llega directo. Cambia la cuenta de cobro tres meses antes."],
        [21500, "Te toca: descarga tus extractos y marca cada ingreso."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "documentos",
      captions: [
        [0, "La carpeta de documentos. Todo en PDF y en inglés, o con traducción."],
        [4500, "Formulario N4, carta de intención firmada, pasaporte entero con las páginas en blanco, y tu CV."],
        [10500, "Contratos que digan funciones, tarifa y que el trabajo es en remoto."],
        [15500, "El antecedente penal: original, de menos de seis meses al enviar. Pídelo el primero, pero no demasiado pronto."],
        [21000, "Te toca: completa la checklist de la carpeta modelo."],
      ],
    },
    {
      id: "portal",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Entramos en el portal de Residency Malta: Submit or Renew Application."],
        [5000, "Creamos la solicitud, datos de Camila y categoría: freelance."],
        [10000, "Subimos cada PDF en su casilla. Un PDF por documento y por persona."],
        [15500, "La agencia revisa y emite el recibo con las instrucciones de pago: trescientos euros por persona."],
        [21000, "Se pagan desde tu propia cuenta. Y desde el pago cuentan treinta días hábiles."],
      ],
    },
    {
      id: "cronograma",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "cronograma",
      captions: [
        [0, "Pestaña Cronograma. Cada fecha sale de un plazo oficial."],
        [4500, "Pago el doce de enero: aprobación en principio hacia el veintitrés de febrero."],
        [10000, "Desde ahí, treinta días hábiles para entregar el seguro y la vivienda."],
        [15000, "Llegada, biometría y tres o cuatro semanas de tarjeta: Camila la recoge el doce de abril."],
        [20000, "Te toca: pon tu fecha de envío y revisa tu cronograma."],
      ],
    },
    {
      id: "seguro",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "seguro",
      captions: [
        [0, "El seguro es donde más solicitudes se atascan."],
        [4000, "Póliza de salud completa, mínimo cien mil euros en la Unión Europea, Malta incluida, y Reino Unido."],
        [10000, "Pagada por adelantado para un año entero. Las de pago mensual y los seguros de viaje no se aceptan."],
        [16000, "Y tiene que cubrir la validez de la tarjeta, que empieza al emitirse. Pide que acabe después."],
        [20500, "Te toca: pide dos presupuestos con la tabla oficial de coberturas."],
      ],
    },
    {
      id: "vivienda",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La vivienda. Puedes empezar con un alojamiento temporal de quince días a un mes."],
        [5500, "Pero la tarjeta sólo se emite con un contrato de doce meses en una vivienda residencial."],
        [11000, "Ni hostales, ni barcos, ni caravanas."],
        [14500, "Pide al propietario la aprobación del registro en la Housing Authority, la factura de agua y luz y las fotos de la fachada."],
        [20500, "Y si hay personas no autorizadas registradas en ese piso, necesitas su baja antes."],
      ],
    },
    {
      id: "llegada",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Al llegar, escribes a la agencia para la cita de biometría."],
        [4500, "Pagas cien euros de tarjeta, sólo con tarjeta bancaria."],
        [9000, "Ojo: el recibo de la solicitud no alarga tu estancia en Schengen."],
        [13500, "Camila puede estar noventa días de cada ciento ochenta. Por eso solicita desde Colombia, con margen."],
      ],
    },
    {
      id: "impuestos",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, los impuestos. La norma es la S.L. 123.210, el Legal Notice 277 de 2023."],
        [5500, "Doce meses exentos desde que se emite el permiso."],
        [10500, "La exención se pierde si declaras a la agencia que tu residencia en Malta no es meramente casual."],
        [16500, "Después, tu trabajo autorizado tributa al diez por ciento, con alivio por doble imposición."],
        [22000, "Tus otras rentas y las de tu familia, por el régimen general maltés."],
      ],
    },
    {
      id: "calculo",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "impuestos",
      captions: [
        [0, "Pestaña Impuestos. Camila: exenta hasta el once de abril de 2028."],
        [5000, "De abril a diciembre de 2028, el diez por ciento de esa parte de sus ingresos: unos tres mil novecientos euros."],
        [11000, "Un año completo: cinco mil cuatrocientos. Si la base admite gastos, confírmalo con tu asesoría."],
        [16000, "Y la joya: si ya pagas al menos un diez por ciento fuera por esa renta y lo acreditas, no la declaras en Malta."],
        [20500, "Te toca: calcula tu impuesto año a año."],
      ],
    },
    {
      id: "residencia-fiscal",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La pregunta que el permiso no responde: ¿dónde eres residente fiscal?"],
        [5000, "Malta te grava por el permiso. Pero tu país de origen puede seguir considerándote residente."],
        [10500, "Por días, por familia o por intereses económicos. Algunos países, también por nacionalidad."],
        [15500, "Si los dos te consideran residente, decide el convenio de doble imposición, si existe."],
        [20500, "Si vienes desde España: más de ciento ochenta y tres días o el centro de tus intereses aquí, y sigues tributando aquí."],
      ],
    },
    {
      id: "costes",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "costes",
      captions: [
        [0, "Pestaña Costes. Lo oficial, en gris. Tus supuestos, en amarillo."],
        [4500, "Tasa de trescientos, tarjeta de cien. Lo demás depende de ti: seguro, alquiler, asesoría."],
        [10000, "Camila: dieciocho mil cuatrocientos noventa euros el primer año, casi todo vivienda."],
        [15000, "Un año siguiente completo suma el impuesto: veintiún mil seiscientos cincuenta."],
        [19500, "Te toca: cambia los supuestos por tus presupuestos."],
      ],
    },
    {
      id: "renovacion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La renovación se pide entre dos y tres meses antes de que caduque."],
        [5000, "Necesitas haber vivido en Malta al menos cinco meses de los últimos doce. Se prueba con movimientos bancarios en Malta."],
        [11500, "En la segunda y la tercera, una declaración de un profesional local de que cumples con tus impuestos."],
        [17000, "Máximo tres renovaciones: cuatro años. Y no lleva a residencia permanente ni a la ciudadanía."],
      ],
    },
    {
      id: "comparativa",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿Es Malta tu mejor opción? Pestaña Comparativa, con pesos."],
        [4500, "Malta gana en fiscalidad y en duración. Pierde en coste de vida."],
        [10000, "España da tres años con el visado de teletrabajo. Croacia exime tu sueldo, pero sólo dieciocho meses."],
        [15500, "Las notas son juicios del caso. Cambia los pesos y mira si el ganador se mueve."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Dos prompts del kit. El primero revisa tus documentos contra la checklist oficial."],
        [5500, "Busca nombres, fechas e importes que no cuadran, y cualquier cliente en Malta."],
        [11000, "El segundo prepara tus preguntas para dos asesorías: la de Malta y la de tu país."],
        [16000, "No sustituyen a nadie. Hacen que la consulta dure la mitad."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que retrasan o tumban la solicitud."],
        [3500, "Un seguro mensual o de viaje. Arreglo: póliza anual prepagada con la tabla de coberturas."],
        [9000, "Cobrar por una plataforma. Arreglo: ingresos directos en tu cuenta, tres meses antes."],
        [14500, "Un antecedente de hace siete meses. Arreglo: pídelo para que tenga menos de seis al enviar."],
        [20000, "Y pagar todo en efectivo en Malta. Arreglo: tarjeta, para probar los cinco meses al renovar."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revision",
      captions: [
        [0, "Comprobación final. Elegibilidad en verde en los ocho criterios."],
        [4500, "La carpeta completa, revisada con el prompt."],
        [9000, "El cronograma en tu calendario, con la renovación y el fin de la exención."],
        [13500, "Y tus costes e impuestos de cada año, listos para la asesoría."],
        [17500, "Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu permiso de Malta preparado, con fechas, costes e impuestos claros."],
        [5500, "Te llevas la hoja, la guía, los modelos, el calendario, la comparativa y los prompts."],
        [11000, "Siguiente challenge: Croacia, la residencia de nómada digital."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "supuestos",
      title: "Rellena tus supuestos y mira el semáforo",
      minutes: 3,
      steps: [
        "Abre malta-nomada-costes-y-plazos.xlsx en Excel o en Google Sheets (Archivo › Importar › Subir) › pestaña Supuestos.",
        "Rellena lo amarillo: nacionalidad, tipo de trabajo, país de cada cliente o empleador, ingresos brutos de 12 meses, meses de ingreso garantizado y fecha de envío.",
        "Pestaña Requisitos: cada criterio sale en verde o en rojo. Si «Nacionalidad» sale en rojo (UE, EEE o Suiza), tu vía es el eResidence de Identità, no este permiso.",
        "Si tienes un cliente o empleador en Malta, para aquí: no eres elegible.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: SUPUESTOS_TEMPLATE },
      links: [{ label: "Residency Malta · elegibilidad", url: URLS.elegibilidad }],
    },
    {
      id: "ingresos",
      title: "Prepara la prueba de ingresos",
      minutes: 4,
      steps: [
        "Descarga desde la web o la app de tu banco los extractos oficiales en PDF de los 3 últimos meses, con todos los movimientos y sin tachar nada.",
        "Marca en cada extracto los ingresos de tu trabajo y apúntalos en la pestaña Requisitos (bloque Ingresos). Deben entrar directamente en esa cuenta, a tu nombre.",
        "Comprueba que tus contratos garantizan ingresos al menos 5 meses desde la fecha de envío.",
        "Si cobras por una plataforma intermedia, cambia ya la cuenta de cobro y deja pasar 3 meses de extractos limpios.",
      ],
      files: ["malta-nomada-costes-y-plazos.xlsx"],
    },
    {
      id: "documentos",
      title: "Completa la carpeta de documentos",
      minutes: 5,
      steps: [
        "Descomprime documentos-modelo-malta.zip y abre 00-checklist-documentos.md.",
        "Adapta la carta de intención (01-carta-de-intencion.md) con tus datos y fírmala con fecha.",
        "Pasaporte: un único PDF con todas las páginas, también las que están en blanco. Uno por persona.",
        "Antecedentes penales: calcula en la checklist la fecha para pedirlo y que tenga menos de 6 meses al enviar; si no está en inglés, tradúcelo.",
        "Contratos: que digan funciones, tarifa, que el trabajo es en remoto y que el cliente tiene su sede fuera de Malta.",
      ],
      copy: { label: "Copiar carta de intención (modelo)", text: CARTA_INTENCION },
      files: ["documentos-modelo-malta.zip"],
    },
    {
      id: "cronograma",
      title: "Fecha tu cronograma",
      minutes: 4,
      steps: [
        "Pestaña Cronograma: cambia la fecha de envío en Supuestos y mira cómo se recalculan la aprobación (30 días hábiles), la entrega de pruebas, la tarjeta y la renovación.",
        "Si necesitas visado de entrada (lista en la FAQ de Residency Malta), suma el plazo de la Central Visa Unit de Identità.",
        "Importa calendario-malta-nomada.ics en tu calendario (Google Calendar › Configuración › Importar y exportar).",
        "Si estás ya en Schengen, comprueba con la calculadora 90/180 que tu estancia no caduca antes de la aprobación.",
      ],
      files: ["calendario-malta-nomada.ics", "calendario-malta-nomada.csv"],
      links: [
        { label: "Calculadora 90/180 de la UE", url: URLS.schengen },
        { label: "Identità · Central Visa Unit", url: URLS.cvu },
      ],
    },
    {
      id: "seguro",
      title: "Pide presupuesto del seguro anual",
      minutes: 3,
      steps: [
        "Pide presupuesto a dos aseguradoras internacionales (Herramientas): póliza de salud completa, anual y pagada por adelantado.",
        "Exige por escrito: mínimo 100.000 € en la UE (incluida Malta) y el Reino Unido, y que cumple la tabla de coberturas mínimas de Residency Malta.",
        "Que la póliza termine después de que caduque la tarjeta prevista (pestaña Cronograma). Nada de pago mensual ni seguro de viaje.",
        "Apunta el precio en la pestaña Costes.",
      ],
      links: [{ label: "Residency Malta · FAQ (seguro)", url: URLS.faq }],
    },
    {
      id: "impuestos",
      title: "Calcula tu impuesto año a año",
      minutes: 4,
      steps: [
        "Pestaña Impuestos: comprueba la fecha de fin de la exención (12 meses desde la tarjeta prevista).",
        "Mira el 10 % por año natural. Es orientativo: la base exacta y si admite gastos, confírmalo con la asesoría.",
        "Si ya pagas al menos un 10 % fuera por esa renta, pon «Sí» en «Impuesto pagado fuera ≥ 10 %» y guarda el justificante oficial (regla 4(3)).",
        "Apunta los días que pasarás en tu país de origen: tu residencia fiscal allí no la decide Malta.",
      ],
      links: [{ label: "S.L. 123.210 (legislation.mt)", url: URLS.ley }],
    },
    {
      id: "costes",
      title: "Cierra tus costes",
      minutes: 4,
      steps: [
        "Pestaña Costes: sustituye cada supuesto amarillo por tu presupuesto real (seguro, alquiler, fianza, traducción, asesoría).",
        "Mira el total del año 1 y de cada año siguiente, y el coste por mes.",
        "Pestaña Comparativa: ajusta pesos y notas. Si otro país te gana por más de 10 puntos, revísalo con calma antes de pagar la tasa.",
      ],
      files: ["comparativa-alternativas-malta.csv"],
    },
    {
      id: "revision",
      title: "Revisa y prepara a tus asesores",
      minutes: 3,
      steps: [
        "Pasa el prompt de revisión con el texto de tus documentos (sin números de pasaporte ni cuentas).",
        "Prepara la consulta con la asesoría con el prompt de preguntas (prompts-malta-nomada.md).",
        "Lee la sección «Cuándo no te conviene» de guia-senior-malta-nomada.docx antes de enviar.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVISION },
      files: ["prompts-malta-nomada.md", "guia-senior-malta-nomada.docx"],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan del Nomad Residence Permit de Malta",
  template: MALTA_TEMPLATE,
  filename: "plan-malta-nomad-residence-permit.md",
  checklist: [
    { key: "via", label: "Vía correcta", detail: "Fuera de la UE/EEE/Suiza: Nomad Residence Permit. Con pasaporte europeo: eResidence de Identità." },
    { key: "trabajo", label: "Trabajo elegible", detail: "Empleador, empresa propia o clientes con sede fuera de Malta. Ningún servicio a Malta, ni indirecto." },
    { key: "ingresos", label: "Ingresos demostrables", detail: "42.000 € brutos/año, 3 extractos oficiales en PDF con ingresos directos y 5 meses garantizados." },
    { key: "carpeta", label: "Carpeta completa", detail: "N4, carta de intención, pasaporte entero, CV, contratos y antecedentes de menos de 6 meses traducidos." },
    { key: "cronograma", label: "Cronograma fechado", detail: "Pago, aprobación (30 días hábiles), pruebas, llegada, biometría, tarjeta, renovación y fin de la exención." },
    { key: "seguro", label: "Seguro válido", detail: "Anual, prepagado, ≥ 100.000 € en UE (Malta incluida) y Reino Unido, que cubra toda la tarjeta." },
    { key: "vivienda", label: "Vivienda válida", detail: "Contrato de 12 meses registrado en la Housing Authority, factura ARMS y fotos. Nada de hostales." },
    { key: "impuestos", label: "Impuestos calculados", detail: "12 meses exentos, 10 % después, regla 4(3) y residencia fiscal en tu país revisada." },
    { key: "costes", label: "Costes del año 1 y siguientes", detail: "Oficial y supuestos separados; presupuestos reales en lugar de los del caso." },
    { key: "renovacion", label: "Renovación prevista", detail: "Entre 2 y 3 meses antes, 5 meses en Malta probados con banco y declaración fiscal en la 2.ª y 3.ª." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu solicitud del Nomad Residence Permit lista, con cronograma fechado, costes de cada año e impuesto del 10 % calculado.",
  template: "Hoja .xlsx de 8 pestañas, guía senior, carpeta de documentos modelo, calendario .ics, comparativa ponderada y prompts.",
  checklist: "Vía, trabajo elegible, ingresos, carpeta, cronograma, seguro, vivienda, impuestos, costes y renovación.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Presentar la solicitud y seguir el expediente",
      pick: {
        name: "Residency Malta · portal Nomad",
        signup: URLS.portal,
        why: "El único canal oficial para enviar la solicitud, las pruebas tras la aprobación y la renovación.",
        plan: "Tasa oficial: 300 € por persona (no reembolsable) + 100 € por tarjeta de residencia.",
      },
      reason: "La solicitud sólo se presenta online y puedes hacerla tú: un representante es opcional y se declara con un formulario firmado ante testigo. La FAQ oficial (versión 14.1) resuelve casi todo; la Central Visa Unit sólo entra si tu nacionalidad necesita visado de entrada.",
      alternatives: [
        {
          name: "FAQ y checklist de Residency Malta",
          signup: URLS.faq,
          why: "Requisitos, tasas, plazos, seguro, vivienda y renovación, con la versión y la fecha de cada actualización.",
          plan: "Gratis.",
        },
        {
          name: "Identità · Central Visa Unit",
          signup: URLS.cvu,
          why: "Visado de entrada para las nacionalidades de la lista, una vez aprobada la solicitud.",
          plan: "Tasas de visado según Identità.",
        },
      ],
    },
    {
      job: "Contratar el seguro anual prepagado",
      pick: {
        name: "Cigna Global",
        signup: "https://www.cignaglobal.com/quote/",
        why: "Seguro de salud internacional para residentes en el extranjero, con presupuesto online por país y edad.",
        plan: "Presupuesto según edad, cobertura y franquicia. Pide pago anual por adelantado.",
      },
      reason: "Malta exige una póliza completa, anual y pagada por adelantado, con al menos 100.000 € en la UE y el Reino Unido. Un seguro internacional de residente encaja; pide por escrito que cumple la tabla oficial de coberturas antes de pagar. Genki Native cubre bien a largo plazo, pero se paga al mes: sólo te vale si te dejan prepagar el año. SafetyWing es de viaje y no se acepta.",
      alternatives: [
        {
          name: "Genki Native",
          signup: "https://genki.world/products/native",
          why: "Salud a largo plazo sin fecha de fin y certificado en inglés para trámites. Aseguradora: Squarelife.",
          plan: "Ejemplo publicado: 189 €/mes (Basic, 20-24 años, sin franquicia). Pago mensual: pregunta si admiten pago anual.",
        },
        {
          name: "SafetyWing Nomad Insurance",
          signup: "https://safetywing.com/nomad-insurance",
          why: "Útil para viajar antes de la aprobación; no sirve para este permiso (seguro de viaje).",
          plan: "Essential: 62,72 $ / 4 semanas (10-39 años). Complete: 177,50 $/mes (18-39).",
        },
      ],
    },
    {
      job: "Conseguir una vivienda que sirva para la tarjeta",
      pick: {
        name: "Housing Authority · registro del alquiler",
        signup: URLS.rentReg,
        why: "El propietario registra aquí el contrato; la agencia te pide la aprobación de ese registro.",
        plan: "Lo tramita el propietario (plazo y recargos: confírmalos en su web).",
      },
      reason: "La tarjeta sólo se emite con un contrato de 12 meses en una vivienda residencial registrada. Buscar piso es fácil; lo que retrasa semanas es un propietario sin registro, sin factura ARMS a su nombre o con inquilinos antiguos registrados. Usa los portales para buscar y la Housing Authority para comprobar antes de pagar fianza.",
      alternatives: [
        {
          name: "MaltaPark (anuncios de alquiler)",
          signup: "https://www.maltapark.com/listings/category/253",
          why: "Anuncios de particulares y agencias en Malta.",
          plan: "Gratis para buscar.",
        },
        {
          name: "Servizz · registro de contrato privado",
          signup: URLS.servizzLease,
          why: "Ficha oficial del trámite de registro del contrato de alquiler residencial.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Cumplir con los impuestos en Malta",
      pick: {
        name: "S.L. 123.210 (legislation.mt)",
        signup: URLS.ley,
        why: "El texto oficial del régimen: exención de 12 meses, 10 %, registro, declaración y regla del 10 % pagado fuera.",
        plan: "Gratis.",
      },
      reason: "Todo lo que necesitas del 10 % está en cuatro páginas de la norma, no en blogs. La MTCA gestiona tu registro fiscal y publica las guías; para la declaración de la segunda y tercera renovación necesitas un profesional local, que puedes buscar a través del Malta Institute of Accountants.",
      alternatives: [
        {
          name: "MTCA (Malta Tax and Customs Administration)",
          signup: URLS.mtca,
          why: "Registro fiscal, declaraciones y guías oficiales del régimen de nómadas.",
          plan: "Gratis.",
        },
        {
          name: "Malta Institute of Accountants",
          signup: "https://miamalta.org/",
          why: "Para encontrar profesionales que firmen la declaración de cumplimiento fiscal.",
          plan: "Honorarios del profesional: presupuesto.",
        },
      ],
    },
  ],
  files: [
    { file: "malta-nomada-costes-y-plazos.xlsx", label: "Hoja de costes y plazos (Excel / Google Sheets)", description: "Ocho pestañas: Instrucciones, Supuestos, Requisitos con semáforo, Cronograma con días hábiles, Impuestos (exención de 12 meses y 10 % por año), Costes año 1 y siguientes, Comparativa ponderada y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-senior-malta-nomada.docx", label: "Guía senior del Nomad Residence Permit", description: "Requisitos, pasos, documentos, vivienda, seguro, impuestos, residencia fiscal y convenios, renovación, riesgos, pros y contras, cuándo no te conviene y preguntas para la agencia y tu asesoría. Con fuentes oficiales." },
    { file: "documentos-modelo-malta.zip", label: "Carpeta de documentos modelo", description: "Checklist de documentación (traducciones, copias, plazos), carta de intención, CV de una página, carta al banco para extractos, carta al propietario, guion para la aseguradora y declaración de gastos médicos. Modelos a revisar por un profesional." },
    { file: "calendario-malta-nomada.ics", label: "Calendario de obligaciones (.ics)", description: "Antecedentes, envío, pago, entrega de pruebas, biometría, tarjeta, renovación, fin de la exención y revisiones fiscales. Impórtalo en tu calendario." },
    { file: "calendario-malta-nomada.csv", label: "Calendario de obligaciones (.csv)", description: "Las mismas fechas en tabla para Notion o Sheets, con fuente y responsable." },
    { file: "comparativa-alternativas-malta.csv", label: "Comparativa de alternativas", description: "Malta, España teletrabajo, Croacia, Portugal D8 y Estonia: umbral, fiscalidad, duración y matriz ponderada." },
    { file: "prompts-malta-nomada.md", label: "Prompts de revisión y asesoría", description: "Revisión de documentos contra la checklist oficial, preparación de consultas fiscales en Malta y en tu país, comparación de pólizas y revisión del contrato de alquiler." },
  ],
  tricks: [
    { title: "La regla 4(3): si ya pagas un 10 % fuera, no declaras en Malta", body: "La S.L. 123.210 dice que si acreditas con documentación oficial que has pagado al menos un 10 % de impuesto en otro país sobre la renta de tu trabajo autorizado, no tienes que declararla en Malta: se considera saldada por el alivio de doble imposición. Guarda el justificante oficial del otro país desde el primer año." },
    { title: "La exención cuenta desde el permiso, y se puede perder", body: "Los 12 meses exentos empiezan cuando se emite el permiso, no cuando llegas. Y desaparecen si firmas ante Residency Malta una declaración de que tu residencia «no es meramente casual». Si dejas el permiso y vuelves a obtenerlo en menos de 2 años, no hay nueva exención (regla 3(7))." },
    { title: "Ni un cliente en Malta, ni indirecto", body: "Quedan fuera quienes dan servicio, directa o indirectamente, a empresas o personas con base en Malta, incluida la filial maltesa de tu propio cliente. Revisa a quién factura de verdad tu cliente antes de firmar un proyecto nuevo." },
    { title: "Extractos que sí acepta la agencia", body: "Tres meses en PDF oficial descargado de la banca online o la app, con todos los movimientos, sin tachar, y con tus ingresos abonados directamente en esa cuenta a tu nombre. Si cobras a través de una plataforma y luego transfieres, cambia la cuenta de cobro tres meses antes de solicitar." },
    { title: "El seguro mensual se rechaza", body: "La póliza tiene que ser completa, anual y pagada por adelantado, con al menos 100.000 € en la UE (Malta incluida) y el Reino Unido, y cubrir toda la validez de la tarjeta, que empieza al emitirse. Pide que termine un mes después de la caducidad prevista: si no, te pedirán ampliarla." },
    { title: "Antes de pagar la fianza, pide tres papeles al propietario", body: "La aprobación del registro del contrato en la Housing Authority, la última factura ARMS de agua y luz a su nombre como uso residencial, y la confirmación de que no hay nadie más registrado en esa dirección. Sin ellos, la tarjeta se retrasa." },
    { title: "Paga con tarjeta en Malta: es tu prueba para renovar", body: "Para renovar hay que demostrar al menos 5 meses en Malta de los últimos 12 con movimientos bancarios hechos allí. Quien paga en efectivo o desde cuentas que no lo reflejan se queda sin prueba." },
    { title: "El recibo no te da más días en Schengen", body: "Mientras se tramita, sigues con tu estancia de 90 días en 180. La agencia recomienda solicitar entre 2 y 3 meses antes de que caduque tu estancia permitida; si vas justo, solicita desde fuera y entra con la aprobación." },
    { title: "Sin recurso y 12 meses de espera", body: "La decisión es discrecional y no se puede recurrir; si te la deniegan, puedes volver a solicitar 12 meses después. Entre los motivos citados: antecedentes, noticias adversas y visados Schengen denegados. Revisa la carpeta con el prompt antes de pagar." },
  ],
};
