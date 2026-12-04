import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 39 · Nómada digital legal: visado, seguro y fiscalidad para
//  trabajar desde otro país. Versión PRO (Remote Professional).
//
//  Caso de EJEMPLO, inventado: Noa Ibarra, diseño de producto, pasaporte
//  español, contrato indefinido con «Lumbre Studio» (empresa ficticia de
//  Valencia). Quiere trabajar desde fuera de España del 1 de febrero al 30 de
//  junio de 2027 (150 días) sin dejar de ser residente fiscal en España. Las
//  mismas cifras están en los descargables (scripts/challenges/nomada-digital/
//  build.py). Las puntuaciones de cada ciudad son juicios del caso, no datos
//  de mercado.
//
//  Datos de visados, salarios mínimos y precios: fuentes oficiales o de la
//  propia herramienta, comprobadas el 4 de diciembre de 2026 (ver FUENTES). Es
//  información general: cambia cada año y no es asesoramiento. Antes de
//  mudarte, confírmalo con el consulado y con una persona asesora fiscal.
//
//  Deel es partner de ActiveXRemote: enlaces con UTM y nunca precios de Deel.
// ══════════════════════════════════════════════════════════

const UTM = "utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion";
export const DEEL_EOR_URL = `https://www.deel.com/employer-of-record/?${UTM}`;
export const DEEL_PT_URL = `https://www.deel.com/es/hiring/employees/portugal/?${UTM}`;

/** El caso, inventado. */
export const CASO = {
  nombre: "Noa Ibarra",
  rol: "Diseño de producto",
  empresa: "Lumbre Studio",
  base: "Valencia",
  pasaporte: "UE",
  brutoAnual: 46000,
  salida: "01/02/2027",
  vuelta: "30/06/2027",
  diasFuera: 150,
  diasEspana: 215,
};

/** Un destino de la hoja «Destinos». `utc` es el desfase en invierno (febrero). */
export type Destino = {
  ciudad: string;
  pais: string;
  ue: boolean;
  utc: number;
  /** Puntuaciones 1–5 del caso: legal, fiscal, horario, coste, sanidad, internet, vida. */
  p: [number, number, number, number, number, number, number];
  total: number;
  via: string;
};

export const PESOS = [
  { k: "Legal", w: 25, nota: "Visado o libre circulación" },
  { k: "Fiscal", w: 15, nota: "Riesgo de doble residencia" },
  { k: "Horario", w: 20, nota: "Horas de solape con tu empresa" },
  { k: "Coste", w: 15, nota: "Tu presupuesto mensual" },
  { k: "Sanidad", w: 10, nota: "TSE, seguro, hospitales" },
  { k: "Internet", w: 5, nota: "Fibra y coworkings" },
  { k: "Vida", w: 10, nota: "Idioma, clima, comunidad" },
] as const;

// Total = SUMAPRODUCTO(puntuaciones; pesos) / 5. Mismo orden que la hoja.
export const DESTINOS: Destino[] = [
  { ciudad: "Lisboa", pais: "Portugal", ue: true, utc: 0, p: [5, 5, 5, 3, 5, 4, 5], total: 93, via: "Libre circulación UE · registro a los 3 meses" },
  { ciudad: "Split", pais: "Croacia", ue: true, utc: 1, p: [5, 5, 5, 4, 5, 3, 3], total: 91, via: "Libre circulación UE" },
  { ciudad: "Tallin", pais: "Estonia", ue: true, utc: 2, p: [5, 5, 5, 3, 5, 5, 3], total: 90, via: "Libre circulación UE" },
  { ciudad: "La Valeta", pais: "Malta", ue: true, utc: 1, p: [5, 5, 5, 2, 5, 4, 4], total: 88, via: "Libre circulación UE" },
  { ciudad: "Chiang Mai", pais: "Tailandia", ue: false, utc: 7, p: [3, 4, 2, 5, 3, 4, 4], total: 68, via: "DTV (visado de 5 años, 180 días por entrada)" },
  { ciudad: "Medellín", pais: "Colombia", ue: false, utc: -5, p: [2, 4, 2, 5, 3, 4, 4], total: 63, via: "Visa V nómada digital" },
];

/** Solape (h) entre tu jornada de 9 a 18 en local y la empresa de 9 a 18 en CET (UTC+1). */
export function solape(utc: number): number {
  const ini = 9 - utc;
  const fin = 18 - utc;
  return Math.max(0, Math.min(17, fin) - Math.max(8, ini));
}

/** Los visados de nómada digital: para quien NO tiene pasaporte de la UE (Colombia y Tailandia, para cualquier extranjero). */
export const VISADOS = [
  { pais: "España", nombre: "Visado de teletrabajo de carácter internacional", umbral: "200 % del SMI: 34.188 €/año (2.849 €/mes)", dura: "Visado 1 año · residencia 3 años (UGE)", ojo: "Seguro sin copago ni carencia, de aseguradora autorizada en España", fuente: "exteriores.gob.es · RD 126/2026" },
  { pais: "Portugal", nombre: "Visado D8 (trabajo remoto)", umbral: "4 × salario mínimo: 3.680 €/mes", dura: "Estancia temporal 1 año o residencia", ojo: "Ingresos de los 3 últimos meses", fuente: "vistos.mne.gov.pt · DL 139/2025" },
  { pais: "Croacia", nombre: "Estancia temporal de nómada digital", umbral: "3.622,50 €/mes (o 43.470 € para 12 meses)", dura: "Hasta 18 meses", ojo: "Seguro que cubra Croacia", fuente: "mup.gov.hr" },
  { pais: "Estonia", nombre: "Digital Nomad Visa", umbral: "4.500 € brutos/mes (6 meses previos)", dura: "Visado D hasta 365 días · tasa 120 €", ojo: "Empleador registrado fuera de Estonia", fuente: "e-resident.gov.ee" },
  { pais: "Malta", nombre: "Nomad Residence Permit", umbral: "42.000 € brutos/año", dura: "1 año, renovable", ojo: "Sólo para no UE", fuente: "nomad.residencymalta.gov.mt" },
  { pais: "Colombia", nombre: "Visa V nómada digital", umbral: "3 salarios mínimos: 5.252.715 COP/mes", dura: "Hasta 2 años", ojo: "Ingresos de fuera de Colombia", fuente: "cancilleria.gov.co · Res. 5477/2022" },
  { pais: "Tailandia", nombre: "Destination Thailand Visa (DTV)", umbral: "500.000 THB en fondos", dura: "5 años, 180 días por entrada", ojo: "Solicitud en thaievisa.go.th", fuente: "thaievisa.go.th" },
] as const;

export const SEGUROS = [
  { n: "Genki Traveler", precio: "desde 52,50 €/mes", meses: "Hasta 12 meses", nota: "Squarelife (Liechtenstein) · edad 0–69", pick: true },
  { n: "SafetyWing Essential", precio: "62,72 $ / 4 semanas", meses: "Suscripción", nota: "18–39 años · límite 250.000 $ · 30 días en tu país", pick: false },
  { n: "SafetyWing Complete", precio: "177,50 $/mes", meses: "Suscripción", nota: "18–39 años · límite 1,5 M$ · tu país todo el año", pick: false },
  { n: "Genki Native Basic", precio: "189 €/mes", meses: "Sin límite", nota: "Ejemplo de 24 años · para irte a largo plazo", pick: false },
] as const;

export const EMAIL_EMPRESA = `Asunto: Propuesta: trabajar desde Lisboa del 1 de febrero al 30 de junio de 2027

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
[tu nombre]`;

export const PROMPT_ASESOR = `Actúa como mi preparador para una consulta de 30 minutos con una persona asesora fiscal y laboral. No me des asesoramiento: ayúdame a preparar las preguntas.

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
Responde en español de España, sin inventar cifras. Si algo depende del país, dilo.`;

export const CHECKLIST_90 = [
  { d: "D-90", k: "Decide", t: "Comparador con pesos hecho y destino elegido. Calendario de días: más de 183 en España." },
  { d: "D-75", k: "Empresa", t: "Propuesta por escrito a tu responsable. Adenda al acuerdo de trabajo a distancia y A1." },
  { d: "D-60", k: "Asesoría", t: "Consulta de 30 minutos con asesoría fiscal y laboral, con tus preguntas preparadas." },
  { d: "D-45", k: "Papeles", t: "Pasaporte y DNI en vigor, TSE renovada, visado si lo necesitas. Copias en la nube." },
  { d: "D-30", k: "Seguro", t: "Seguro contratado con fecha de inicio el día de salida. Póliza en PDF en el móvil." },
  { d: "D-15", k: "Dinero", t: "Tarjeta sin comisiones de cambio, fondo de emergencia y bancos avisados." },
  { d: "D-7", k: "Trabajo", t: "VPN, horario en Slack y calendario con tu huso nuevo. Prueba de conexión." },
  { d: "D+30", k: "Asienta", t: "Registro de ciudadano UE si superas 3 meses. Revisa el contador de días." },
] as const;

export const FUENTES = [
  ["Visado de teletrabajo (requisitos)", "https://exteriores.gob.es/Consulados/nuevayork/en/ServiciosConsulares/Paginas/Consular/Visado-de-teletrabajo.aspx"],
  ["SMI 2026 · Real Decreto 126/2026", "https://boe.es/buscar/act.php?id=BOE-A-2026-3815"],
  ["Ley del IRPF (art. 8, 9 y 93)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"],
  ["AEAT · residencia habitual (183 días)", "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2024/c02-irpf-cuestiones-generales/sujecion-irpf-aspectos-personales/residencia-habitual-territorio-espanol.html"],
  ["Convenios de doble imposición de España", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx"],
  ["Ley 10/2021 de trabajo a distancia", "https://www.boe.es/buscar/act.php?id=BOE-A-2021-11472"],
  ["Croacia · nómadas digitales", "https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-digital-nomads/286833"],
  ["Estonia · Digital Nomad Visa (FAQ)", "https://e-resident.gov.ee/blog/posts/faqs-about-estonias-digital-nomad-visa"],
  ["Malta · Nomad Residence Permit", "https://nomad.residencymalta.gov.mt/nomad-eligibility/"],
  ["Tailandia · e-Visa (DTV)", "https://www.thaievisa.go.th/"],
  ["UE · derecho de residencia", "https://europa.eu/youreurope/citizens/residence/residence-rights/index_es.htm"],
  ["UE · calculadora de estancias cortas", "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en"],
] as const;

export const PESOS_TEMPLATE = `Pasaporte (UE / No UE):
Ingresos brutos al año (€):
Horario y huso de tu empresa (p. ej. 9–18 CET, UTC+1):
Tu horario en destino (p. ej. 9–18 hora local):
Fechas de salida y vuelta:
Pesos (suman 100): Legal __ · Fiscal __ · Horario __ · Coste __ · Sanidad __ · Internet __ · Vida __`;

export const NOMADA_TEMPLATE = `# Plan de nómada digital legal (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Noa Ibarra (diseño de producto, pasaporte español, empleo en la empresa ficticia Lumbre Studio, Valencia).
Información general comprobada el 4 de diciembre de 2026. Cambia cada año y no es asesoramiento: confírmalo con el consulado y con una persona asesora.
Archivos: comparador-destinos-nomada.xlsx, guia-visados-fiscalidad-nomada.docx, checklist-90-dias-mudanza.csv, comparativa-seguros-nomada.csv, propuesta-empresa-y-prompts.md y solape-horario-destinos.png.

## 1. Tus supuestos
${PESOS_TEMPLATE}

## 2. La primera pregunta: ¿tienes pasaporte de la UE?
- Sí, y vas a otro país de la UE: no necesitas visado de nómada. Libre circulación; si pasas de 3 meses, te registras como ciudadano/a UE en el país.
- No, o vas fuera de la UE: necesitas el visado que encaje con tu caso (tabla de abajo).

## 3. Visados de nómada digital (umbral de ingresos y duración)
| País | Visado | Ingresos mínimos | Duración | Ojo | Fuente |
|---|---|---|---|---|---|
${VISADOS.map((v) => `| ${v.pais} | ${v.nombre} | ${v.umbral} | ${v.dura} | ${v.ojo} | ${v.fuente} |`).join("\n")}

## 4. Puntuación de destinos (0–100)
Total = SUMAPRODUCTO(puntuaciones 1–5; pesos) / 5. Horario y Legal se calculan solos en la hoja.
| Ciudad | ${PESOS.map((p) => `${p.k} (${p.w})`).join(" | ")} | Total |
|---|${PESOS.map(() => "---").join("|")}|---|
${DESTINOS.map((d) => `| ${d.ciudad} | ${d.p.join(" | ")} | ${d.total} |`).join("\n")}

## 5. La regla de los 183 días (España)
- Eres residente fiscal en España si pasas más de 183 días del año natural aquí, o si aquí está tu núcleo principal de actividades o intereses económicos. Se presume si tu cónyuge no separado y tus hijos menores viven aquí (art. 9 LIRPF).
- Las ausencias esporádicas cuentan como días en España salvo que acredites residencia fiscal en otro país (certificado).
- Si otro país también te considera residente, decide el convenio de doble imposición: vivienda permanente → centro de intereses vitales → estancia habitual → nacionalidad.
- Si te vas a un país o territorio de la lista de jurisdicciones no cooperativas, con nacionalidad española sigues siendo contribuyente en España ese año y los 4 siguientes (art. 8.2 LIRPF).
- Caso Noa: 150 días fuera, 215 en España → sigue siendo residente fiscal en España.

## 6. Seguridad Social y salud
- Empleo en España y trabajo temporal desde otro país de la UE: tu empresa pide el certificado A1 y sigues cotizando en España. Confírmalo con la TGSS.
- Tarjeta Sanitaria Europea: atención necesaria en la sanidad pública durante una estancia temporal en la UE. No cubre repatriación ni privada.
- Seguro privado para lo demás. Para el visado de España: sin copago ni carencia y de una aseguradora autorizada en España (los de viaje no valen).

## 7. Tu empresa
- Pide permiso por escrito y añade una adenda al acuerdo de trabajo a distancia con el lugar y las fechas (Ley 10/2021).
- Lo que le preocupa a la empresa: establecimiento permanente, nómina y cotizaciones en otro país, seguridad de datos y prevención de riesgos.
- Si te mudas a largo plazo: Employer of Record (EOR) en el país nuevo, o renegociar como contractor (con sus riesgos).

## 8. Checklist de 90 días
${CHECKLIST_90.map((c) => `- [ ] ${c.d} · ${c.k}: ${c.t}`).join("\n")}

## Propuesta a tu empresa (plantilla)
${EMAIL_EMPRESA}

## Prompt para preparar la consulta con tu asesoría
${PROMPT_ASESOR}
`;

export const VIDEO: VideoScript = {
  slug: "nomada-digital",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy preparas tu salida para trabajar desde otro país, en regla: visado, seguro, impuestos y tu empresa."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Seis destinos comparados con pesos, y uno elegido con su porqué."],
        [5500, "Un contador de días que te dice si sigues siendo residente fiscal en tu país."],
        [11000, "El seguro elegido, con su precio real y lo que cubre."],
        [16000, "Y la propuesta a tu empresa, enviada, con un plan de noventa días hasta el día de salida."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor herramienta entre tres."],
        [4500, "Para comparar destinos: Nomads.com, frente a Numbeo y el portal oficial de la Unión Europea."],
        [10000, "Para el seguro: Genki Traveler, frente a SafetyWing Essential o un seguro español sin copagos."],
        [15500, "Para contar días: la hoja del kit en Google Sheets, con la calculadora oficial de la UE al lado."],
        [20500, "Y si tu empresa no puede tenerte fuera: un Employer of Record como Deel, Remote u Oyster."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 18000,
      captions: [
        [0, "Nuestro caso es inventado: Noa Ibarra, diseño de producto en Lumbre Studio, en Valencia."],
        [5000, "Pasaporte español. Quiere trabajar fuera del uno de febrero al treinta de junio de 2027."],
        [10500, "Ciento cincuenta días fuera. Sin dejar su empleo ni su residencia fiscal en España."],
        [14500, "Todo lo que verás es información general. Para tu caso, consulta con un profesional."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre cuatro pestañas antes de empezar."],
        [3500, "Nomads.com, con tu cuenta gratuita: filtra por visado y por internet."],
        [8000, "El cotizador de Genki y el de SafetyWing. Sólo para ver precios; no contrates todavía."],
        [13000, "La calculadora oficial de estancias cortas de la UE, si no tienes pasaporte europeo."],
        [16500, "Y Google Sheets, donde abrirás la hoja del kit."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "El kit tiene seis archivos."],
        [3500, "El comparador: pesos, destinos, visados, contador de días, seguros y checklist."],
        [9000, "La guía de visados y fiscalidad, con cada fuente oficial enlazada."],
        [13500, "El checklist de noventa días, la comparativa de seguros, la propuesta a tu empresa y el mapa de husos."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "supuestos",
      captions: [
        [0, "Abrimos el comparador, pestaña Supuestos. Lo amarillo es tuyo."],
        [5000, "Pasaporte: UE. Ingresos: cuarenta y seis mil brutos al año. La hoja los pasa a mes."],
        [10500, "El horario de tu empresa: de nueve a seis, hora de Madrid."],
        [15000, "Y los pesos. Para Noa, lo legal y el horario pesan casi la mitad."],
        [20500, "Suman cien. Te toca: pon tus datos y tus pesos."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "ue-o-no",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La primera pregunta lo cambia todo: ¿tienes pasaporte de la Unión Europea?"],
        [5000, "Si lo tienes y vas a otro país de la UE, no necesitas visado de nómada. Es libre circulación."],
        [11000, "A partir de tres meses, te registras como ciudadana o ciudadano de la UE en el país."],
        [16000, "Si no lo tienes, o vas fuera de la UE, necesitas el visado que encaje contigo."],
        [20500, "Y ojo: trabajar con un visado de turista es, en muchos países, una zona gris."],
      ],
    },
    {
      id: "visados-tabla",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Pestaña Visados. Siete programas, con el dato de su fuente oficial."],
        [5000, "Portugal pide cuatro salarios mínimos: tres mil seiscientos ochenta euros al mes."],
        [10000, "Croacia, tres mil seiscientos veintidós, y deja quedarse hasta dieciocho meses."],
        [15000, "Estonia, cuatro mil quinientos brutos en los seis meses anteriores."],
        [20000, "Fuera de Europa: Colombia, tres salarios mínimos; Tailandia, quinientos mil bat en fondos."],
        [24500, "Las cifras cambian cada año. La hoja enlaza la página oficial de cada una."],
      ],
    },
    {
      id: "visado-espana",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "visados",
      captions: [
        [0, "Si vienes a España sin pasaporte europeo, este es tu visado: el de teletrabajo de carácter internacional."],
        [6000, "Ingresos: el doscientos por ciento del salario mínimo. En 2026, treinta y cuatro mil ciento ochenta y ocho euros al año."],
        [12000, "Tres meses de relación con tu empresa, que debe tener al menos un año, y título o tres años de experiencia."],
        [17500, "La trampa: el seguro debe ser sin copagos ni carencias, de una aseguradora autorizada en España."],
        [22000, "Te toca: marca qué visados te aplican y si llegas a los ingresos."],
      ],
    },
    {
      id: "nomads",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, la vida real. En Nomads.com filtramos por lo que importa."],
        [4500, "Visado de trabajo remoto, internet rápido y coste. Y en cada ciudad, su ficha."],
        [10000, "No copiamos sus cifras: las usamos para puntuar de uno a cinco coste, internet y vida."],
        [15500, "Lisboa: coste tres, internet cuatro, vida cinco. Es el juicio de Noa, no un dato de mercado."],
        [20000, "Repetimos con seis ciudades."],
      ],
    },
    {
      id: "husos",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El criterio que más se olvida: las horas que coincides con tu equipo."],
        [4500, "Si trabajas de nueve a seis en local, Lisboa te da ocho horas de solape. Split, nueve."],
        [10000, "Medellín y Chiang Mai, sólo tres. La hoja lo calcula con el desfase horario."],
        [15500, "Truco: Colombia y Tailandia no cambian la hora. En verano, con Medellín pierdes una hora de solape; con Chiang Mai, ganas una."],
        [20000, "Menos de cuatro horas de solape, y tu visibilidad en el equipo cae."],
      ],
    },
    {
      id: "puntuacion",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "destinos",
      captions: [
        [0, "Pestaña Destinos. Legal y Horario se rellenan solos; lo demás lo puntúas tú."],
        [5000, "El total multiplica cada nota por su peso y lo lleva a cien."],
        [10000, "Lisboa, noventa y tres. Split, noventa y uno. Tallin, noventa."],
        [15000, "Chiang Mai, sesenta y ocho: barata, pero el visado y el horario pesan."],
        [20500, "Noa elige Lisboa. Te toca: puntúa tus destinos y ordena."],
      ],
    },
    {
      id: "regla-183",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, Hacienda. En España eres residente fiscal si pasas más de ciento ochenta y tres días del año aquí."],
        [6000, "O si aquí está el centro de tus intereses económicos. Y se presume si tu familia vive aquí."],
        [12000, "Ojo con esto: las ausencias esporádicas cuentan como días en España, salvo que acredites residencia en otro país."],
        [18500, "Noa pasa ciento cincuenta días fuera y doscientos quince en España. Sigue siendo residente aquí."],
        [23500, "Y Portugal también mira si tienes allí una vivienda habitual, aunque estés menos días."],
      ],
    },
    {
      id: "convenios",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Si dos países te consideran residente, decide el convenio de doble imposición."],
        [4500, "Por orden: dónde tienes vivienda permanente, dónde tu centro de intereses, dónde vives más y tu nacionalidad."],
        [11000, "España tiene convenio con los seis destinos de Noa. La hoja enlaza la lista oficial."],
        [16000, "Y una trampa: si te vas a una jurisdicción no cooperativa, sigues tributando en España ese año y cuatro más."],
      ],
    },
    {
      id: "dias",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "dias",
      captions: [
        [0, "Pestaña Días. Apunta cada viaje: país, entrada y salida."],
        [4500, "La hoja cuenta los días por país y año, y los que te quedan en España."],
        [9500, "Si bajas de ciento ochenta y cuatro, se pone en rojo."],
        [14000, "Sin pasaporte europeo, otra columna cuenta tus días en Schengen en los últimos ciento ochenta."],
        [19000, "Te toca: apunta tus fechas y comprueba los dos contadores."],
      ],
    },
    {
      id: "seguridad-social",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Seguridad Social. Si tu empleo es en España y trabajas un tiempo desde otro país de la UE, sigues cotizando aquí."],
        [6000, "Para demostrarlo, tu empresa pide a la Tesorería el certificado A1."],
        [11000, "La Tarjeta Sanitaria Europea te cubre lo necesario en la sanidad pública. No la privada ni la repatriación."],
        [17000, "Por eso, además, un seguro privado. Vamos a elegirlo."],
      ],
    },
    {
      id: "seguro",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "seguro",
      captions: [
        [0, "Pestaña Seguros. Cuatro opciones, con su precio publicado."],
        [4500, "Genki Traveler, desde cincuenta y dos con cincuenta euros al mes, hasta doce meses."],
        [10000, "SafetyWing Essential, sesenta y dos dólares cada cuatro semanas entre dieciocho y treinta y nueve años."],
        [15500, "Compara el límite, la franquicia y los días en tu país. No sólo el precio."],
        [20500, "Noa elige Genki Traveler: precio en euros y cubre sus cinco meses. Te toca: elige el tuyo."],
      ],
    },
    {
      id: "empresa",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Lo que más tumba planes: no pedir permiso a la empresa."],
        [4500, "A tu empresa le preocupan cuatro cosas: el establecimiento permanente, la nómina en otro país, los datos y la prevención."],
        [11500, "Respóndelas antes de que pregunten. Y pide una adenda al acuerdo de trabajo a distancia, con lugar y fechas."],
        [17500, "Si te mudas para siempre, la salida es un Employer of Record en tu país nuevo."],
        [22000, "Con Deel, por ejemplo, tu empresa te contrata en Portugal sin abrir sociedad allí."],
      ],
    },
    {
      id: "email",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "empresa",
      captions: [
        [0, "Escribimos la propuesta. Asunto: el lugar y las fechas."],
        [4500, "Seis puntos: horario, residencia fiscal, Seguridad Social, funciones, seguridad y adenda."],
        [11000, "Con cifras: ocho horas de solape, doscientos quince días en España."],
        [16000, "Y una salida: si no funciona, vuelvo antes. Te toca: adapta y envía la tuya."],
      ],
    },
    {
      id: "checklist",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "checklist",
      captions: [
        [0, "Último paso del taller: el plan de noventa días hasta la salida."],
        [4500, "Día menos noventa, decides. Menos setenta y cinco, propuesta a tu empresa. Menos sesenta, asesoría."],
        [11000, "Menos cuarenta y cinco, papeles. Menos treinta, seguro. Menos quince, dinero."],
        [16500, "Y treinta días después de llegar, el registro y el contador de días."],
        [20000, "Te toca: pon tu fecha de salida y el checklist se fecha solo."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Una consulta de treinta minutos con una asesoría rinde el doble si llegas con las preguntas."],
        [5000, "El prompt del kit las prepara: residencia, convenio, A1, establecimiento permanente, registro y seguro."],
        [11000, "Lleva tu contador de días, tu contrato y la propuesta a tu empresa."],
        [16000, "Y si vienes a España de fuera, pregunta por el régimen especial de impatriados."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Irse sin decírselo a la empresa. Arreglo: propuesta por escrito y adenda."],
        [8500, "Contar los días a ojo. Arreglo: el contador, con cada viaje apuntado."],
        [13500, "Un seguro de viaje para el visado español. Arreglo: sin copagos y de aseguradora autorizada en España."],
        [19500, "Y elegir sólo por precio. Arreglo: pesos, y el horario dentro."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. El comparador, con tu destino elegido y su puntuación."],
        [5000, "El contador: más de ciento ochenta y tres días en tu país de residencia."],
        [9500, "El seguro, con fecha de inicio el día de salida."],
        [14000, "Y la propuesta enviada, con la consulta a la asesoría en tu calendario."],
        [19000, "Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: destino elegido con datos, días bajo control, seguro y empresa de tu lado."],
        [5500, "Te llevas el comparador, la guía, el checklist, la comparativa de seguros, la propuesta y el mapa de husos."],
        [11000, "Siguiente challenge: tus primeros noventa días en remoto."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "supuestos",
      title: "Pon tus supuestos y tus pesos",
      minutes: 3,
      steps: [
        "Abre comparador-destinos-nomada.xlsx en Google Sheets (Archivo › Importar › Subir) o en Excel › pestaña Supuestos.",
        "Rellena lo amarillo: pasaporte (UE / No UE), ingresos brutos anuales, horario y huso de tu empresa, y tu horario en destino.",
        "Reparte los 100 puntos entre los siete criterios. Si un criterio te descarta un país, súbele el peso.",
        "Escribe tus fechas de salida y vuelta: el resto de pestañas las usa.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: PESOS_TEMPLATE },
    },
    {
      id: "visados",
      title: "Marca los visados que te aplican",
      minutes: 4,
      steps: [
        "Pestaña Visados: con pasaporte UE, los países de la UE salen «No necesitas visado». Sin él, mira la columna «¿Llegas?».",
        "Abre la fuente oficial de cada país que te interese (columna Fuente) y comprueba la cifra del año en curso.",
        "Si vienes a España: visado de teletrabajo de carácter internacional (200 % del SMI) y seguro sin copagos de una aseguradora autorizada en España.",
        "Fuera de la UE, comprueba si tu estancia de turista permite trabajar en remoto. Si no lo dice, pregúntalo al consulado.",
      ],
      files: ["guia-visados-fiscalidad-nomada.docx"],
    },
    {
      id: "destinos",
      title: "Puntúa tus destinos y elige",
      minutes: 6,
      steps: [
        "nomads.com › filtros «Remote work visa», «Fast internet» y tu presupuesto. Abre la ficha de cada ciudad candidata.",
        "Pestaña Destinos: escribe hasta 6 ciudades con su país, si es UE y su desfase UTC en las fechas del viaje.",
        "Puntúa de 1 a 5 Fiscal, Coste, Sanidad, Internet y Vida. Legal y Horario se calculan solos.",
        "Mira solape-horario-destinos.png: por debajo de 4 horas de solape, piénsatelo.",
        "Ordena por Total y escribe en la celda «Destino elegido» el ganador y una frase con el porqué.",
      ],
    },
    {
      id: "dias",
      title: "Apunta tus viajes y mira los contadores",
      minutes: 4,
      steps: [
        "Pestaña Días: una fila por viaje con país, entrada y salida (también las escapadas de fin de semana).",
        "Comprueba «Días en tu país de residencia» del año: tiene que ser 184 o más para seguir siendo residente en España.",
        "Sin pasaporte UE: pon la fecha que quieras comprobar en «Fecha de control» y mira los días Schengen de los 180 anteriores (máximo 90).",
        "Contrasta con la calculadora oficial de la UE si tienes dudas.",
      ],
      links: [{ label: "Calculadora de estancias cortas de la UE", url: "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en" }],
    },
    {
      id: "seguro",
      title: "Elige tu seguro de salud",
      minutes: 4,
      steps: [
        "Abre comparativa-seguros-nomada.csv o la pestaña Seguros.",
        "Pide precio en Genki (consultation.genki.world) y en SafetyWing con tu edad y fechas. Apunta precio, franquicia, límite y días en tu país.",
        "Pasa cada precio a euros al mes con el tipo de cambio del día (celda de Supuestos).",
        "Si vas a pedir el visado español: necesitas un seguro sin copagos ni carencias de una aseguradora inscrita en la DGSFP. Pide presupuesto a una de ellas.",
        "Pide la Tarjeta Sanitaria Europea en la sede de la Seguridad Social si aún no la tienes.",
      ],
    },
    {
      id: "empresa",
      title: "Envía la propuesta a tu empresa",
      minutes: 5,
      steps: [
        "Copia la propuesta de abajo y cambia lugar, fechas, solape y días con los de tu hoja.",
        "Envíala a tu responsable y pide hablarlo en el próximo 1:1. Con copia a RR. HH. si tu empresa lo pide así.",
        "Pide por escrito una adenda al acuerdo de trabajo a distancia con el lugar y las fechas, y el certificado A1 si te quedas en la UE.",
        "Si la respuesta es «no podemos tenerte fuera tanto tiempo», pregunta si valorarían un EOR (enlace de Deel en Herramientas).",
      ],
      copy: { label: "Copiar propuesta a la empresa", text: EMAIL_EMPRESA },
      files: ["propuesta-empresa-y-prompts.md"],
    },
    {
      id: "checklist",
      title: "Fecha tu checklist de 90 días",
      minutes: 3,
      steps: [
        "Pestaña Checklist: la fecha de salida de Supuestos calcula cada hito (D-90 … D+30).",
        "Importa checklist-90-dias-mudanza.csv en Notion o en tu gestor de tareas si prefieres avisos.",
        "Reserva ya la consulta con tu asesoría para D-60. Prepárala con el prompt de abajo.",
      ],
      copy: { label: "Copiar prompt para la asesoría", text: PROMPT_ASESOR },
    },
    {
      id: "lanza",
      title: "Revisa tu plan",
      minutes: 2,
      steps: [
        "Destino elegido con su total y el porqué, en la pestaña Destinos.",
        "Contador de días en verde y fechas del seguro iguales a las del viaje.",
        "Propuesta enviada y consulta con la asesoría en tu calendario.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan de nómada digital legal + propuesta a tu empresa",
  template: NOMADA_TEMPLATE,
  filename: "plan-nomada-digital-legal.md",
  checklist: [
    { key: "pasaporte", label: "Pasaporte y vía legal", detail: "Sabes si vas por libre circulación UE (registro a los 3 meses) o necesitas visado, y cuál." },
    { key: "visado", label: "Visado comprobado", detail: "Umbral de ingresos y duración confirmados en la web oficial del país, del año en curso." },
    { key: "destinos", label: "Destinos puntuados", detail: "Hasta 6 ciudades con 7 criterios y pesos que suman 100; destino elegido con su porqué." },
    { key: "horario", label: "Solape horario", detail: "Horas de solape con tu empresa calculadas, también con el cambio de hora de verano." },
    { key: "dias", label: "Contador de días", detail: "Cada viaje apuntado; más de 183 días en tu país de residencia fiscal (y ≤ 90/180 en Schengen sin pasaporte UE)." },
    { key: "fiscal", label: "Residencia y convenio", detail: "Sabes qué país te considera residente y qué dice el convenio si hay conflicto." },
    { key: "ss", label: "Seguridad Social y TSE", detail: "A1 solicitado por tu empresa si te quedas en la UE y Tarjeta Sanitaria Europea en vigor." },
    { key: "seguro", label: "Seguro contratado", detail: "Límite, franquicia y días en tu país comparados; inicio el día de salida. Para el visado español, sin copagos." },
    { key: "empresa", label: "Empresa de tu lado", detail: "Propuesta por escrito enviada y adenda al acuerdo de trabajo a distancia con lugar y fechas." },
    { key: "checklist", label: "Checklist y asesoría", detail: "Hitos D-90 a D+30 con fecha y consulta con una asesoría reservada antes de D-60." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Destino elegido con pesos, días de residencia bajo control, seguro decidido y la propuesta a tu empresa enviada.",
  template: "Comparador .xlsx de 8 pestañas, guía de visados y fiscalidad con fuentes, checklist de 90 días, comparativa de seguros, propuesta y prompts.",
  checklist: "Vía legal, visado, destinos, solape horario, contador de días, convenio, A1 y TSE, seguro, empresa y asesoría.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Comparar destinos: visado, coste, internet y vida",
      pick: {
        name: "Nomads.com",
        signup: "https://nomads.com/?join=nomads",
        why: "Fichas de más de 1.500 ciudades con coste de vida, velocidad de internet y filtros «Remote work visa» y «Visa free for» según tu pasaporte.",
        plan: "Registro gratis con acceso limitado; la membresía es de pago único (precio en su web).",
      },
      reason: "Junta en una ficha lo que necesitas para puntuar coste, internet y vida, y filtra por visado de trabajo remoto y por tu pasaporte. Numbeo es gratis y muy completo en precios, pero no filtra por visado; el portal de la UE es la fuente oficial de tus derechos de residencia, pero no compara ciudades.",
      alternatives: [
        {
          name: "Numbeo",
          signup: "https://www.numbeo.com/cost-of-living/",
          why: "Coste de vida por ciudad con precios desglosados (alquiler, comida, transporte) y comparador entre dos ciudades.",
          plan: "Gratis.",
        },
        {
          name: "Tu Europa (portal oficial de la UE)",
          signup: "https://europa.eu/youreurope/citizens/residence/residence-rights/index_es.htm",
          why: "Tus derechos de residencia en otro país de la UE: los 3 meses, el registro y qué papeles te pueden pedir.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Asegurar tu salud fuera",
      pick: {
        name: "Genki Traveler",
        signup: "https://consultation.genki.world/",
        why: "Seguro de salud por meses para estancias de hasta 12 meses, con precio en euros, franquicia a elegir y alta online.",
        plan: "Desde 52,50 €/mes según edad y franquicia (precio publicado). Aseguradora: Squarelife Insurance AG.",
      },
      reason: "Para una estancia de meses desde España, Genki Traveler cotiza en euros, se contrata por meses y deja elegir franquicia: cubre justo el hueco que deja la Tarjeta Sanitaria Europea. SafetyWing Essential es más flexible como suscripción, pero se paga en dólares cada 4 semanas y con un límite de 250.000 $. Para el visado español no vale ninguno de los dos: hace falta un seguro sin copagos de una aseguradora autorizada en España.",
      alternatives: [
        {
          name: "SafetyWing Nomad Insurance Essential",
          signup: "https://safetywing.com/signup?product=nomad-insurance&callbackUrl=%2Fdashboard%2Fnomad-insurance%2Fpurchase",
          why: "Suscripción que se renueva cada 4 semanas, con hasta 30 días de cobertura en tu país. Complete añade salud todo el año.",
          plan: "Essential: 62,72 $ / 4 semanas (18–39 años). Complete: 177,50 $/mes (precios publicados).",
        },
        {
          name: "Seguro privado español sin copagos (para el visado de España)",
          signup: "https://dgsfp.mineco.gob.es/es/Paginas/Iniciocarrousel.aspx",
          why: "El que pide el visado de teletrabajo: sin copagos ni carencias, de una aseguradora inscrita en la DGSFP. Comprueba aquí que la tuya lo está.",
          plan: "Precio según aseguradora, edad y cobertura: pide presupuesto.",
        },
      ],
    },
    {
      job: "Contar tus días y vigilar los 183 (y los 90/180)",
      pick: {
        name: "Google Sheets (comparador del kit)",
        signup: "https://docs.google.com/spreadsheets/u/0/",
        why: "Abre el comparador con sus fórmulas: días por país y año, alerta de residencia y ventana Schengen de 180 días.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason: "Lo que hay que vigilar es la suma de todos tus viajes del año, incluidas las escapadas, y eso sólo lo da una hoja propia que actualizas cada vez que viajas. La calculadora oficial de la UE es perfecta para la regla 90/180, pero no cuenta los 183 días de Hacienda; Excel para la web abre el mismo archivo si prefieres Microsoft.",
      alternatives: [
        {
          name: "Calculadora de estancias cortas de la UE",
          signup: "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en",
          why: "La herramienta oficial para la regla de 90 días en 180 si no tienes pasaporte de la UE.",
          plan: "Gratis.",
        },
        {
          name: "Excel para la web",
          signup: "https://www.office.com/launch/excel",
          why: "Abre el .xlsx del kit sin instalar nada y con las fórmulas en español.",
          plan: "Gratis con una cuenta Microsoft.",
        },
      ],
    },
    {
      job: "Encajarlo con tu empresa si te mudas a largo plazo",
      pick: {
        name: "Deel (Employer of Record)",
        signup: DEEL_EOR_URL,
        why: "Tu empresa te contrata legalmente en el país nuevo a través de Deel, sin abrir sociedad allí: contrato local, nómina y cotizaciones.",
        plan: "Lo contrata la empresa: presupuesto a medida de su equipo comercial.",
      },
      reason: "Cuando el viaje se convierte en mudanza, la pregunta de tu empresa deja de ser «¿puedes trabajar desde allí?» y pasa a ser «¿cómo te contratamos allí?». Deel tiene guías por país, como la de Portugal, que puedes enviar a RR. HH. con tu propuesta. Remote y Oyster hacen lo mismo; pide a tu empresa que compare al menos dos presupuestos.",
      alternatives: [
        {
          name: "Remote",
          signup: "https://remote.com/employer-of-record",
          why: "EOR con entidades propias en muchos países y guías de empleo por país.",
          plan: "Lo contrata la empresa: precio según país en su web.",
        },
        {
          name: "Oyster",
          signup: "https://www.oysterhr.com/employer-of-record",
          why: "EOR y contratación de contractors, con fichas de coste y normativa por país.",
          plan: "Lo contrata la empresa: precio según país en su web.",
        },
      ],
    },
  ],
  files: [
    { file: "comparador-destinos-nomada.xlsx", label: "Comparador de destinos (Excel / Google Sheets)", description: "Ocho pestañas: Instrucciones, Supuestos, Visados (7 programas con su fuente), Destinos con puntuación ponderada y solape horario calculado, Días (183 y ventana Schengen 90/180), Seguros, Checklist de 90 días con fechas y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-visados-fiscalidad-nomada.docx", label: "Guía de visados, fiscalidad y Seguridad Social", description: "Libre circulación UE frente a visado, los 7 visados con requisitos, la regla de los 183 días, convenios y desempate, jurisdicciones no cooperativas, A1, TSE, seguro, tu empresa y EOR, y las preguntas para tu asesoría. Con cada fuente oficial enlazada." },
    { file: "checklist-90-dias-mudanza.csv", label: "Checklist de 90 días (Notion / Sheets)", description: "Tareas de D-90 a D+30 con fase, responsable y días respecto a tu salida. Impórtalo en Notion como base de datos o en cualquier hoja." },
    { file: "comparativa-seguros-nomada.csv", label: "Comparativa de seguros", description: "Genki Traveler, Genki Native, SafetyWing Essential y Complete, seguro español sin copagos y TSE: precio publicado, duración, límite, cobertura en tu país y si vale para el visado español." },
    { file: "propuesta-empresa-y-prompts.md", label: "Propuesta a tu empresa y prompts", description: "La propuesta en 6 puntos, la adenda al acuerdo de trabajo a distancia, respuestas a las 5 objeciones de RR. HH. y 4 prompts: consulta con la asesoría, propuesta, comparación de pólizas y plan de llegada." },
    { file: "solape-horario-destinos.png", label: "Mapa de solape horario", description: "Las horas que coincides con una empresa de 9 a 18 CET trabajando de 9 a 18 en cada destino, en invierno y en verano." },
  ],
  tricks: [
    { title: "Con pasaporte de la UE no buscas visado de nómada en la UE", body: "Los visados de nómada de Portugal, Croacia, Estonia o Malta son para quien no es ciudadano de la UE. Con pasaporte europeo vas por libre circulación: hasta 3 meses sin trámites y, a partir de ahí, el registro de ciudadano UE en el país. Lo que sí te afecta son los impuestos, la Seguridad Social y tu empresa." },
    { title: "Las ausencias esporádicas cuentan como días en España", body: "Para los 183 días, Hacienda suma tus ausencias esporádicas salvo que acredites residencia fiscal en otro país con un certificado. Cinco meses fuera con la casa y la vida en España no te hacen no residente. Y al revés: más de 183 días fuera tampoco basta si el centro de tus intereses económicos sigue aquí." },
    { title: "El seguro del visado español no es un seguro de viaje", body: "Para el visado de teletrabajo de carácter internacional, el consulado pide un seguro sin copagos, sin carencias y sin límite de cobertura, de una aseguradora autorizada en España (comprueba que está en el registro de la DGSFP). SafetyWing o Genki te sirven para viajar, pero no para ese visado." },
    { title: "El cambio de hora te roba solape", body: "Colombia y Tailandia no cambian la hora en verano; Europa sí. A partir del último domingo de marzo, con una empresa en Madrid pierdes una hora de solape con Medellín y ganas una con Chiang Mai. Calcula el solape para las fechas reales de tu viaje, no para hoy." },
    { title: "No negocies ni firmes desde fuera", body: "Una de las razones por las que las empresas dicen que no es el riesgo de establecimiento permanente: que alguien que cierra contratos de forma habitual desde otro país haga que la empresa tribute allí. Escríbelo en tu propuesta: «no firmaré ni negociaré contratos en nombre de la empresa desde allí»." },
    { title: "La adenda del lugar de trabajo", body: "La Ley 10/2021 de trabajo a distancia pide un acuerdo por escrito que incluye el lugar elegido para trabajar. Pide una adenda con la ciudad y las fechas: te protege a ti y le da a RR. HH. un papel que archivar." },
    { title: "La trampa de las jurisdicciones no cooperativas", body: "Si tienes nacionalidad española y te vas a un país o territorio de la lista de jurisdicciones no cooperativas, sigues siendo contribuyente en España el año del cambio y los cuatro siguientes (art. 8.2 de la Ley del IRPF). Mira la lista vigente antes de elegir un «paraíso» para vivir." },
    { title: "Si vienes a España: el régimen de impatriados", body: "Quien se traslada a España y no ha sido residente aquí en los 5 años anteriores puede optar al régimen especial del artículo 93 de la Ley del IRPF (24 % hasta 600.000 € de rendimientos del trabajo durante el año del cambio y los 5 siguientes), también con el visado de teletrabajo. Pide que te lo calculen antes de pedir el visado: hay plazo para optar." },
  ],
};
