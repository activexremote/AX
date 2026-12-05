import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 80 · Croacia: residencia temporal de nómada digital y la
//  exención del impuesto croata sobre tu trabajo para el extranjero. Línea
//  GLOBAL (visados y residencia).
//
//  Caso de EJEMPLO, inventado: Mateo Ibáñez, 34 años, argentino (fuera de la
//  UE), ingeniero backend con contrato laboral en «Quillstack Inc.» (empresa
//  ficticia de EE. UU., sin presencia en Croacia). Sueldo bruto de 72.000 € al
//  año (6.000 €/mes). Su pareja, Lucía Ferraro (inventada, argentina), viene
//  como familiar. Quieren vivir en Split del 1 de abril de 2027 al 30 de
//  septiembre de 2028 (18 meses). Alquiler, seguro, traducciones y asesoría
//  son supuestos inventados. Las mismas cifras están en los descargables
//  (scripts/challenges/croacia-nomada/build.py).
//
//  Fuentes oficiales comprobadas el 4-5 de diciembre de 2026: MUP (estancia
//  temporal de nómadas digitales: requisitos, importes, tasas, plazos y
//  registro de domicilio), Porezna uprava (rentas no sujetas, punto 26; OIB
//  para personas extranjeras) y gov.hr (registro de ciudadanía del EEE).
//  Información general, no asesoramiento: confírmalo con el MUP, la Porezna
//  uprava y asesoría colegiada en Croacia y en tu país.
// ══════════════════════════════════════════════════════════

export const URLS = {
  mup: "https://mup.gov.hr/aliens-281621/stay-and-work/temporary-stay-of-digital-nomads/286833",
  portal: "https://digitalnomadscroatia.mup.hr/Pages/Zahtjev2",
  porezna: "https://porezna-uprava.gov.hr/hr/primici-na-koje-se-ne-placa-porez-na-dohodak/4665",
  oib: "https://porezna-uprava.gov.hr/en/foreign-person/7873",
  registro: "https://gov.hr/en/registration-of-temporary-residence-for-third-country-nationals/1210",
  eee: "https://mup.gov.hr/aliens-281621/stay-and-work/short-term-temporary-and-permanent-stay-of-eea-nationals/281689",
  eeeReg: "https://gov.hr/en/registration-of-temporary-residence-for-eea-nationals/1208",
  mvep: "https://mvep.gov.hr/consular-information-100882/granting-stay-in-croatia-179956/179956",
  reincidencia: "https://www.argentina.gob.ar/justicia/reincidencia",
  cdiEs: "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx",
  irpf: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
  schengen: "https://home-affairs.ec.europa.eu/policies/schengen/border-crossing/short-stay-calculator_en",
} as const;

/** El caso, inventado. */
export const CASO = {
  nombre: "Mateo Ibáñez",
  edad: 34,
  pais: "Argentina",
  rol: "Ingeniería backend · empleo en remoto",
  empresa: "Quillstack Inc. (EE. UU., ficticia)",
  pareja: "Lucía Ferraro",
  bruto: 72000,
  mes: 6000,
  ciudad: "Split",
  entrada: "01/04/2027",
  salida: "30/09/2028",
};

/** Importes oficiales del MUP (comprobados el 4-12-2026). */
export const MEDIA_NETA = 1449; // 3.622,50 / 2,5
export const UMBRAL_MES = 3622.5;
export const POR_FAMILIAR = 144.9; // 10 % del salario neto medio
export const UMBRAL_CASO = UMBRAL_MES + POR_FAMILIAR; // 3.767,40
export const LUMP_12 = 43470;
export const LUMP_18 = 65205;

export const REQUISITOS = [
  { k: "Nacionalidad", v: "Fuera de la UE, del EEE y de Suiza", ok: "Argentina" },
  { k: "Trabajo", v: "En remoto para empleador o empresa propia no registrados en Croacia", ok: "Quillstack Inc." },
  { k: "Sin clientes croatas", v: "No trabajar ni dar servicios a empleadores en Croacia", ok: "Ninguno" },
  { k: "Medios", v: "3.622,50 €/mes (6 meses de extractos o nóminas) o 43.470 € / 65.205 € en cuenta", ok: "6.000 €/mes" },
  { k: "Familia", v: "+10 % del salario neto medio por familiar: +144,90 €/mes", ok: "3.767,40 €" },
  { k: "Seguro", v: "Viaje o salud privado que cubra Croacia todo el periodo", ok: "18 meses" },
  { k: "Antecedentes", v: "De tu país y de donde vivieras más de 1 año, legalizado y traducido", ok: "Apostillado" },
  { k: "Pasaporte", v: "Válido 3 meses más que la estancia pedida", ok: "Hasta 2031" },
] as const;

export const TASAS = [
  { k: "Estancia temporal (en comisaría / online)", v: 46.45 },
  { k: "Tasa administrativa", v: 9.29 },
  { k: "Tarjeta biométrica de residencia", v: 31.85 },
] as const;
export const TASAS_PERSONA = 87.59;

export const CRONO = [
  { d: "15/01/2027", k: "Antecedentes", t: "Certificado argentino, apostilla y traducción autorizada." },
  { d: "08/02/2027", k: "Solicitud", t: "Online en el portal del MUP: formulario, PDF de ≤ 2 MB." },
  { d: "~03/2027", k: "Resolución", t: "Sin plazo publicado: el caso deja 6-8 semanas de margen." },
  { d: "01/04/2027", k: "Entrada", t: "Mateo entra en Croacia." },
  { d: "03/04/2027", k: "Domicilio", t: "Registro en comisaría en 3 días (formulario 16a)." },
  { d: "06/04/2027", k: "OIB", t: "OIB en la oficina local de la Porezna uprava." },
  { d: "12/04/2027", k: "Lucía", t: "Solicitud de reagrupación de la pareja: sólo tras la de Mateo." },
  { d: "01/08/2028", k: "Prórroga", t: "Si te dieron menos de 18 meses: pide prórroga 60 días antes." },
  { d: "30/09/2028", k: "Fin", t: "Fin de la estancia. Sin renovación como nómada." },
  { d: "30/03/2029", k: "Nueva", t: "Puedes volver a solicitar 6 meses después." },
] as const;

/** Costes del caso para 18 meses. `of` = dato oficial; lo demás, supuesto inventado. */
export const COSTES = [
  { k: "Tasas MUP (Mateo + Lucía)", a1: 175.18, b: 0, of: true, nota: "2 × (46,45 + 9,29 + 31,85)" },
  { k: "Antecedentes, apostilla y traducción (2)", a1: 360, b: 0, of: false, nota: "Supuesto del caso" },
  { k: "Traducción de seguro, medios y contrato", a1: 240, b: 0, of: false, nota: "Supuesto del caso" },
  { k: "Seguro de salud (2 personas)", a1: 2400, b: 1200, of: false, nota: "Supuesto del caso: 100 €/mes por persona" },
  { k: "Alquiler en Split (1.300 €/mes)", a1: 15600, b: 7800, of: false, nota: "Supuesto del caso" },
  { k: "Fianza (recuperable)", a1: 1300, b: 0, of: false, nota: "Supuesto del caso" },
  { k: "Asesoría fiscal (Croacia + Argentina)", a1: 700, b: 300, of: false, nota: "Supuesto del caso" },
  { k: "Impuesto croata sobre el sueldo de Quillstack", a1: 0, b: 0, of: true, nota: "Exento con estatus de nómada (Porezna uprava, punto 26)" },
] as const;

export const TOTAL_A1 = Math.round(COSTES.reduce((a, c) => a + c.a1, 0) * 100) / 100;
export const TOTAL_B = COSTES.reduce((a, c) => a + c.b, 0);

/** Matriz ponderada. Notas 1-5 = juicios del caso para un plan de 18 meses, no datos de mercado. */
export const PESOS = [
  { k: "Requisito de ingresos", w: 20 },
  { k: "Fiscalidad del trabajo", w: 30 },
  { k: "Duración", w: 10 },
  { k: "Coste de vida (caso)", w: 25 },
  { k: "Idioma y trámites", w: 15 },
] as const;

// Total = SUMAPRODUCTO(notas; pesos) / 5. Mismo orden que la hoja.
export const ALTERNATIVAS = [
  { pais: "Croacia · nómada digital", umbral: "3.622,50 €/mes", fiscal: "Exento (empleador no croata)", dura: "Hasta 18 meses", p: [4, 5, 2, 4, 3], total: 79 },
  { pais: "Malta · Nomad Residence Permit", umbral: "42.000 €/año", fiscal: "12 meses exentos, luego 10 %", dura: "1 año + 3 renovaciones", p: [4, 4, 5, 2, 5], total: 75 },
  { pais: "España · teletrabajo internacional", umbral: "34.188 €/año (2026)", fiscal: "IRPF o impatriados", dura: "Residencia de 3 años", p: [5, 3, 5, 3, 4], total: 75 },
  { pais: "Estonia · Digital Nomad Visa", umbral: "4.500 €/mes", fiscal: "Riesgo si pasas de 183 días", dura: "Hasta 365 días", p: [3, 3, 2, 3, 4], total: 61 },
  { pais: "Portugal · visado D8", umbral: "3.680 €/mes", fiscal: "Régimen general: confírmalo", dura: "Residencia renovable", p: [4, 2, 4, 3, 3], total: 60 },
] as const;

export const SUPUESTOS_TEMPLATE = `Nacionalidad (¿UE/EEE/Suiza?):
¿Necesitas visado para entrar en Schengen?:
Empleador o empresa propia (país de registro; ¿alguno en Croacia?):
Ingresos netos o brutos al mes de los últimos 6 meses (€):
Familiares que vienen contigo:
Meses que quieres quedarte (máximo 18):
Fecha prevista de entrada:
Países donde has vivido más de 1 año (antecedentes):
País donde eres residente fiscal hoy:`;

export const CARTA_EMPLEADOR = `EMPLOYER STATEMENT (MODELO: lo redacta y firma tu empresa; revísalo con un profesional)

[Company letterhead] · [Company name], registered in [country], registration no. [number]

[Date]

To whom it may concern,

We confirm that [Full name], passport no. [number], is employed by [Company name] under an employment contract dated [date], as [job title].

- The employee performs work remotely, by means of communication technology, and may do so from the Republic of Croatia.
- [Company name] is not registered in the Republic of Croatia and does not carry out work or provide services to employers in the Republic of Croatia through this employee.
- Gross monthly salary: [amount] [currency], paid to the employee's account at [bank].
- The employment is for an indefinite term / until [date].

[Name, position and signature of the authorised signatory]`;

export const PROMPT_REVISION = `Revisa estos documentos de mi solicitud de estancia temporal de nómada digital en Croacia como lo haría un responsable de cumplimiento, sin sustituir al MUP ni a un profesional.

Requisitos oficiales (MUP, comprobados el 04/12/2026): formulario 1a o solicitud online; pasaporte válido 3 meses más que la estancia pedida; seguro de viaje o salud privado que cubra Croacia todo el periodo; prueba del propósito (declaración del empleador + contrato, o registro de la empresa propia y prueba de trabajo); medios: 3.622,50 €/mes (+10 % del salario neto medio por familiar) con extractos o nóminas de 6 meses, o 43.470 € (12 meses) / 65.205 € (18 meses) en cuenta, en PDF de 2 MB o menos; antecedentes penales legalizados de tu país y de donde hayas vivido más de 1 año; dirección en Croacia. Seguro, medios, propósito y antecedentes, con traducción autorizada y moneda indicada.

Para cada documento que pego abajo dime:
1. ¿Cumple? (sí / no / dudoso) y por qué.
2. Qué falta o qué dato no cuadra entre documentos (nombres, fechas, importes, moneda, periodo del seguro).
3. Cualquier mención a trabajo o servicios para empleadores en Croacia (motivo de exclusión).
No inventes requisitos. Responde en español de España.

[pega aquí el texto de cada documento, sin números de pasaporte ni cuentas]`;

export const PROMPT_ASESOR = `Actúa como mi preparador para una consulta con una persona asesora fiscal en Croacia y otra en mi país. No me des asesoramiento: ayúdame a preparar las preguntas.

MI SITUACIÓN
- Nacionalidad: [argentina] · residente fiscal hoy en: [Argentina]
- Trabajo: [empleo] para [empresa de EE. UU. sin registro en Croacia]
- Sueldo: [6.000 €/mes brutos]
- Estatus: estancia temporal de nómada digital en Croacia del [01/04/2027] al [30/09/2028]
- Familia: [pareja como familiar reagrupado]
- Otras rentas: [alquiler en mi país / inversiones / ninguna]

PIDO
1. Las 10 preguntas que debo llevar, por riesgo: alcance de la exención de los nómadas (Porezna uprava, punto 26 de rentas no sujetas), qué rentas mías no cubre, si debo presentar algo en Croacia, residencia fiscal en Croacia y en mi país, convenio de doble imposición si existe, cotizaciones sociales, rentas de mi pareja, qué pasa en los 6 meses de espera si vuelvo a solicitar, y cómo acreditar mi residencia fiscal ante mi país.
2. Qué documentos llevar.
3. Qué datos me faltan y en qué fuente oficial los busco.
Sin inventar cifras ni artículos. Español de España.`;

export const FUENTES = [
  ["MUP · estancia temporal de nómadas digitales", URLS.mup],
  ["MUP · solicitud online de nómada digital", URLS.portal],
  ["Porezna uprava · rentas no sujetas al impuesto sobre la renta (punto 26)", URLS.porezna],
  ["Porezna uprava · OIB para personas extranjeras", URLS.oib],
  ["gov.hr · registro de domicilio de nacionales de terceros países", URLS.registro],
  ["MUP · estancia de nacionales del EEE", URLS.eee],
  ["gov.hr · registro de residencia temporal del EEE (8 días tras 3 meses)", URLS.eeeReg],
  ["Ministerio de Exteriores de Croacia · estancias", URLS.mvep],
  ["Argentina · Registro Nacional de Reincidencia", URLS.reincidencia],
  ["Convenios de doble imposición de España", URLS.cdiEs],
  ["Ley 35/2006 del IRPF (art. 8 y 9)", URLS.irpf],
  ["UE · calculadora 90/180", URLS.schengen],
] as const;

export const CROACIA_TEMPLATE = `# Plan Croacia: residencia temporal de nómada digital (45 MIN CHALLENGE · GLOBAL)

Caso de EJEMPLO inventado: Mateo Ibáñez (argentino, empleo en la empresa ficticia Quillstack Inc.) y su pareja Lucía Ferraro.
Información general comprobada el 4-5 de diciembre de 2026 en fuentes oficiales. No es asesoramiento: confírmalo con el MUP, la Porezna uprava y asesoría colegiada.
Archivos: croacia-nomada-costes-y-plazos.xlsx, guia-senior-croacia-nomada.docx, documentos-modelo-croacia.zip, calendario-croacia-nomada.ics, calendario-croacia-nomada.csv, comparativa-alternativas-croacia.csv y prompts-croacia-nomada.md.

## 1. Tus supuestos
${SUPUESTOS_TEMPLATE}

## 2. ¿Te aplica?
- Pasaporte de la UE, del EEE o suizo: no. Libre circulación: si te quedas más de 3 meses, registras tu residencia temporal en la comisaría como tarde 8 días después de cumplirlos.
- Fuera de la UE: sigue.

## 3. Requisitos (MUP)
${REQUISITOS.map((r) => `- [ ] ${r.k}: ${r.v}`).join("\n")}

## 4. Importes y tasas
- Umbral: 2,5 salarios netos medios del año anterior = 3.622,50 €/mes. Por familiar, +10 % del salario neto medio (+144,90 €).
- En cuenta: 43.470 € para 12 meses o 65.205 € para 18.
- Tasas por persona (comisaría/online): ${TASAS.map((t) => `${t.k} ${t.v.toFixed(2).replace(".", ",")} €`).join(" · ")} = ${TASAS_PERSONA.toFixed(2).replace(".", ",")} €. En misión diplomática: 55,74 € + visado D 93 € o tarjeta 41,14 €.

## 5. Cronograma del caso
${CRONO.map((c) => `- ${c.d} · ${c.k}: ${c.t}`).join("\n")}

## 6. Impuestos
- No tributan en Croacia las rentas del trabajo o la actividad para un empleador no registrado en Croacia, con estatus de nómada digital (Porezna uprava, rentas no sujetas, punto 26).
- Fuera de la exención: cualquier otra renta sujeta en Croacia; y el trabajo para empleadores croatas está prohibido con este estatus.
- Tu país puede seguir considerándote residente: revisa sus reglas y el convenio.

## 7. Costes del caso (12 primeros meses / meses 13-18)
${COSTES.map((c) => `- ${c.k}: ${c.a1} € / ${c.b} € (${c.of ? "dato oficial" : "supuesto del caso"})`).join("\n")}
- Total: ${TOTAL_A1} € / ${TOTAL_B} €

## 8. Duración
- Hasta 18 meses. Prórroga (si te dieron menos): como tarde 60 días antes de caducar, máximo 6 meses.
- Nueva solicitud de nómada: 6 meses después de que caduque la anterior.

## Declaración del empleador (modelo)
${CARTA_EMPLEADOR}
`;

export const VIDEO: VideoScript = {
  slug: "croacia-nomada",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy preparas tu residencia de nómada digital en Croacia, sin perder la exención de tu sueldo extranjero."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Tu solicitud online en el portal del Ministerio del Interior, lista."],
        [5500, "El umbral de ingresos calculado, también con tu familia."],
        [11000, "Un cronograma de dieciocho meses: entrada, domicilio, OIB, prórroga y salida."],
        [16500, "Y tus costes, con el impuesto croata sobre tu sueldo extranjero a cero, y por qué."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor opción entre tres."],
        [4500, "Para solicitar: el portal online del MUP. Ni consulado ni comisaría, si no necesitas visado."],
        [10000, "Para el seguro: SafetyWing Essential, por suscripción. Aquí vale un seguro de viaje si cubre Croacia todo el periodo."],
        [16000, "Para el OIB y los impuestos: la Porezna uprava, la agencia tributaria croata."],
        [21000, "Y para el domicilio: Njuškalo para buscar piso, y la comisaría para registrarlo en tres días."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Nuestro caso es inventado: Mateo Ibáñez, argentino, ingeniero backend."],
        [5000, "Contrato laboral con Quillstack, una empresa ficticia de Estados Unidos. Seis mil euros brutos al mes."],
        [11000, "Su pareja, Lucía, viene como familiar. Quieren vivir en Split dieciocho meses."],
        [15500, "Todo es información general de fuentes oficiales. Para tu caso, consulta con profesionales."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "ue-o-no",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Primera pregunta: ¿tienes pasaporte de la Unión Europea, del Espacio Económico Europeo o suizo?"],
        [5500, "Si lo tienes, este estatus no es para ti. Vas por libre circulación."],
        [10000, "Si te quedas más de tres meses, registras tu residencia temporal en la comisaría, como tarde ocho días después."],
        [16500, "Y sin estatus de nómada, no hay exención: tributas por las reglas generales si pasas a ser residente."],
      ],
    },
    {
      id: "requisitos",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Si eres de fuera de la UE, estos son los requisitos del MUP."],
        [4500, "Trabajar en remoto para un empleador o una empresa tuya que no esté registrada en Croacia."],
        [9500, "Y no trabajar ni dar servicios a empleadores en Croacia. Ni uno."],
        [14000, "Medios económicos, seguro que cubra Croacia, antecedentes legalizados y una dirección."],
        [19500, "Y el pasaporte, válido tres meses más que la estancia que pides."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit tiene siete archivos."],
        [3000, "La hoja de costes y plazos: requisitos, umbral con familia, cronograma, impuestos, costes y comparativa."],
        [8500, "La guía senior, la carpeta de documentos modelo y el calendario de obligaciones."],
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
        [4500, "Nacionalidad: Argentina. No necesita visado para Schengen. Empleador: Estados Unidos."],
        [10000, "Sueldo: seis mil al mes. Un familiar. Dieciocho meses desde el uno de abril de 2027."],
        [15500, "El semáforo se pone en verde y la hoja calcula su umbral y sus fechas."],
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
        [0, "El umbral no es una cifra fija: son dos veces y media el salario neto medio croata del año anterior."],
        [5500, "Hoy, tres mil seiscientos veintidós con cincuenta euros al mes."],
        [10000, "Por cada familiar, un diez por ciento del salario neto medio: ciento cuarenta y cuatro con noventa más."],
        [15500, "Mateo con Lucía necesita tres mil setecientos sesenta y siete con cuarenta. Gana seis mil: le sobra."],
        [20500, "O, sin nómina, dinero en cuenta: cuarenta y tres mil cuatrocientos setenta para doce meses, sesenta y cinco mil doscientos cinco para dieciocho."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "documentos",
      captions: [
        [0, "La carpeta. El documento que más tarda es el certificado de antecedentes."],
        [4500, "Del país de tu nacionalidad, y de cualquier país donde hayas vivido más de un año. Legalizado: con apostilla."],
        [10500, "Seguro, medios, propósito y antecedentes, con traducción autorizada. Y la moneda, escrita."],
        [16000, "Del empleador: una declaración y el contrato. Que diga que es remoto y que no da servicios en Croacia."],
        [21000, "Te toca: completa la checklist y pide hoy los antecedentes."],
      ],
    },
    {
      id: "portal",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Entramos en el portal de nómadas digitales del MUP."],
        [4500, "Datos de Mateo, dirección prevista en Split y periodo: dieciocho meses."],
        [10000, "Subimos cada documento en PDF. Los medios económicos, en un archivo de dos megas como máximo."],
        [15500, "La solicitud va a la comisaría de la dirección que pones. Por eso, pon ya una dirección real."],
        [20000, "Un hotel o un hostal vale como dirección temporal para solicitar."],
      ],
    },
    {
      id: "tasas",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Las tasas, por persona. Tramitando por comisaría u online: cuarenta y seis con cuarenta y cinco la estancia."],
        [6000, "Nueve con veintinueve de tasa administrativa y treinta y uno con ochenta y cinco la tarjeta biométrica."],
        [11500, "Ochenta y siete con cincuenta y nueve euros. En un consulado cambian: cincuenta y cinco con setenta y cuatro más el visado o la tarjeta."],
        [16500, "Si no tienes OIB todavía, pagas con un número de referencia que da el MUP."],
      ],
    },
    {
      id: "cronograma",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "cronograma",
      captions: [
        [0, "Pestaña Cronograma. El MUP no publica plazo de resolución: deja margen."],
        [4500, "Antecedentes a mediados de enero, solicitud el ocho de febrero, entrada el uno de abril."],
        [10000, "Domicilio en tres días. OIB esa semana. Y después, la solicitud de Lucía."],
        [15000, "Si te dan menos de dieciocho meses, la prórroga se pide como tarde sesenta días antes."],
        [19500, "Te toca: pon tus fechas y mira el calendario."],
      ],
    },
    {
      id: "seguro",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "seguro",
      captions: [
        [0, "El seguro. Aquí vale un seguro de viaje o uno de salud privado."],
        [4500, "Dos condiciones: que cubra Croacia y que dure todo el periodo que pides."],
        [9500, "Genki Traveler acaba a los doce meses: para dieciocho no llega. SafetyWing Essential se renueva cada cuatro semanas."],
        [15000, "Pide el certificado con fechas, nombre y cobertura. Y si no está en croata o inglés, tradúcelo."],
        [18500, "Te toca: elige el tuyo y guarda el certificado."],
      ],
    },
    {
      id: "domicilio",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Al llegar, el paso que más se olvida: registrar tu domicilio."],
        [4500, "En la comisaría de tu zona, en los tres días siguientes a entrar. Formulario dieciséis a."],
        [10000, "Y cada vez que cambies de casa, otra vez. Si no, te pueden revocar la estancia."],
        [15500, "Busca piso en Njuškalo, con contrato a tu nombre. El casero tiene que firmar o acompañarte para el registro."],
        [20000, "Truco: pídeselo por escrito antes de pagar la fianza."],
      ],
    },
    {
      id: "oib",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "El OIB es tu número de identificación personal en Croacia."],
        [4000, "Lo necesitas para el contrato, el banco, la luz y los impuestos."],
        [8500, "Se pide en la oficina local de la Porezna uprava, en persona o con un apoderado, con tu pasaporte."],
        [14000, "Truco: un apoderado en Croacia lo puede pedir antes de que llegues, con un poder firmado."],
      ],
    },
    {
      id: "impuestos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "impuestos",
      captions: [
        [0, "Ahora, los impuestos. La Porezna uprava lo dice en su lista de rentas no sujetas, punto veintiséis."],
        [6000, "No tributa el trabajo para un empleador no registrado en Croacia, con estatus de nómada digital."],
        [12000, "Lo que no cubre: cualquier otra renta sujeta en Croacia. Y trabajar para empresas croatas está prohibido."],
        [17500, "La exención va con el estatus. Si caduca y te quedas con otro permiso, se acaba."],
        [21500, "Te toca: separa en la hoja tus rentas exentas de las demás."],
      ],
    },
    {
      id: "residencia-fiscal",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Que Croacia no grave tu sueldo no significa que no lo grave nadie."],
        [4500, "Tu país de origen puede seguir considerándote residente: por días, familia, intereses o nacionalidad."],
        [10500, "Argentina tiene sus propias reglas para dejar de ser residente. Confírmalo con tu contador antes de irte."],
        [15500, "Si los dos países te consideran residente, decide el convenio, si existe."],
        [19500, "Desde España: más de ciento ochenta y tres días o tus intereses aquí, y sigues siendo residente aquí."],
      ],
    },
    {
      id: "familia",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La familia. Cónyuge, pareja de hecho e hijos pueden venir por reagrupación."],
        [4500, "Pareja de hecho: más de tres años juntos sin hijos, o menos si tenéis un hijo o os casáis."],
        [10000, "El orden importa: si Lucía solicita antes de que concedan a Mateo, se rechaza."],
        [15000, "Y la exención es para el nómada. Si Lucía trabaja en remoto y cumple, que pregunte si le conviene su propio estatus."],
      ],
    },
    {
      id: "costes",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "costes",
      captions: [
        [0, "Pestaña Costes, para los dieciocho meses. Lo oficial, en gris; tus supuestos, en amarillo."],
        [4500, "Tasas para los dos: ciento setenta y cinco euros. Lo demás es vivienda, seguro y traducciones."],
        [10000, "Primeros doce meses del caso: unos veinte mil ochocientos. Los seis siguientes: nueve mil trescientos."],
        [15000, "Y el impuesto croata sobre el sueldo de Quillstack: cero, mientras tenga el estatus."],
        [19500, "Te toca: cambia los supuestos por tus presupuestos."],
      ],
    },
    {
      id: "duracion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Lo que nadie te cuenta: este estatus no se renueva."],
        [4500, "Hasta dieciocho meses. Si te conceden menos, prórroga como tarde sesenta días antes, de hasta seis meses."],
        [11000, "Al terminar, puedes volver a solicitar como nómada seis meses después."],
        [16000, "En esos seis meses, sin estatus, eres un turista más: noventa días de cada ciento ochenta en Schengen."],
        [20500, "Planifica la salida desde el primer día."],
      ],
    },
    {
      id: "comparativa",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "¿Es Croacia tu mejor opción? Pestaña Comparativa."],
        [4500, "Para dieciocho meses con sueldo extranjero, gana en fiscalidad y coste."],
        [9500, "Si quieres quedarte años, Malta o España te dan más tiempo."],
        [14000, "Las notas son juicios del caso. Cambia los pesos y mira si el ganador se mueve."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Dos prompts del kit. El primero revisa tus documentos contra los requisitos del MUP."],
        [5500, "Busca fechas que no cuadran, el periodo del seguro, la moneda y cualquier cliente croata."],
        [11000, "El segundo prepara tus preguntas para dos asesorías: la croata y la de tu país."],
        [16000, "No sustituyen a nadie. Hacen que la consulta dure la mitad."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que retrasan o tumban la solicitud."],
        [3500, "Antecedentes sin apostilla o sin traducir. Arreglo: pídelos primero, con apostilla y traducción autorizada."],
        [9000, "Un seguro más corto que la estancia. Arreglo: que cubra Croacia todo el periodo."],
        [14500, "La pareja solicita a la vez. Arreglo: primero el nómada; después, la reagrupación."],
        [20000, "Y no registrar el domicilio. Arreglo: comisaría en tres días, y en cada mudanza."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revision",
      captions: [
        [0, "Comprobación final. Requisitos en verde y umbral con familia calculado."],
        [4500, "La carpeta con antecedentes apostillados y traducciones."],
        [9000, "El calendario: domicilio, OIB, reagrupación, prórroga y fin de los dieciocho meses."],
        [13500, "Y tus costes y tus rentas exentas separadas, listas para la asesoría."],
        [17500, "Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu residencia de nómada en Croacia preparada, con fechas, costes e impuestos claros."],
        [5500, "Te llevas la hoja, la guía, los modelos, el calendario, la comparativa y los prompts."],
        [11000, "Siguiente challenge: Grecia, el visado de nómada digital."],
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
        "Abre croacia-nomada-costes-y-plazos.xlsx en Excel o en Google Sheets (Archivo › Importar › Subir) › pestaña Supuestos.",
        "Rellena lo amarillo: nacionalidad, si necesitas visado, país de registro de tu empleador o empresa, ingresos mensuales, familiares, meses y fecha de entrada.",
        "Pestaña Requisitos: cada criterio en verde o rojo. Si «Nacionalidad» sale en rojo (UE, EEE o Suiza), tu vía es el registro de residencia del EEE, no este estatus.",
        "Si tu empleador o tu empresa está registrada en Croacia, o das servicios a empleadores croatas, para aquí: no eres elegible.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: SUPUESTOS_TEMPLATE },
      links: [{ label: "MUP · nómadas digitales", url: URLS.mup }],
    },
    {
      id: "ingresos",
      title: "Calcula tu umbral y prepara los medios",
      minutes: 4,
      steps: [
        "Pestaña Requisitos › bloque Umbral: la hoja suma 3.622,50 € y 144,90 € por familiar. Compruébalo en la web del MUP: cambia cada año con el salario neto medio.",
        "Elige cómo lo pruebas: extractos o nóminas de los 6 últimos meses, o el importe total en cuenta (43.470 € para 12 meses, 65.205 € para 18).",
        "Junta la prueba en un único PDF de 2 MB o menos, con la moneda visible.",
        "Si cobras en otra moneda, apunta el cambio del día en Supuestos y deja margen: el umbral es en euros.",
      ],
      files: ["croacia-nomada-costes-y-plazos.xlsx"],
    },
    {
      id: "documentos",
      title: "Completa la carpeta y pide los antecedentes",
      minutes: 5,
      steps: [
        "Descomprime documentos-modelo-croacia.zip y abre 00-checklist-documentos.md.",
        "Pide hoy el certificado de antecedentes de tu país (en Argentina, el Registro Nacional de Reincidencia) y de cualquier país donde hayas vivido más de 1 año. Con apostilla.",
        "Pasa la declaración del empleador (01-declaracion-empleador.md) a tu empresa: remoto, empresa no registrada en Croacia, sueldo y moneda.",
        "Encarga la traducción autorizada de seguro, medios, propósito y antecedentes si no están en croata o inglés.",
        "Comprueba que tu pasaporte vale 3 meses más que la estancia que vas a pedir.",
      ],
      copy: { label: "Copiar declaración del empleador (modelo)", text: CARTA_EMPLEADOR },
      files: ["documentos-modelo-croacia.zip"],
      links: [{ label: "Argentina · Registro Nacional de Reincidencia", url: URLS.reincidencia }],
    },
    {
      id: "cronograma",
      title: "Fecha tu cronograma",
      minutes: 4,
      steps: [
        "Pestaña Cronograma: cambia la entrada y los meses en Supuestos y mira el registro de domicilio (3 días), la prórroga (60 días antes), el fin y la fecha para volver a solicitar (6 meses después).",
        "Importa calendario-croacia-nomada.ics en tu calendario (Google Calendar › Configuración › Importar y exportar).",
        "Si necesitas visado para Schengen, tu vía es la misión diplomática: suma su plazo y el del visado D.",
        "Planifica los 6 meses posteriores con la calculadora 90/180.",
      ],
      files: ["calendario-croacia-nomada.ics", "calendario-croacia-nomada.csv"],
      links: [
        { label: "Portal de solicitud del MUP", url: URLS.portal },
        { label: "Calculadora 90/180 de la UE", url: URLS.schengen },
      ],
    },
    {
      id: "seguro",
      title: "Elige el seguro",
      minutes: 3,
      steps: [
        "Pide precio con tus fechas exactas a dos aseguradoras (Herramientas). Requisito: cubrir Croacia todo el periodo de estancia.",
        "Descarga el certificado con nombre, fechas, territorio y coberturas. Si no está en croata o inglés, tradúcelo.",
        "Si pides 18 meses, comprueba que la póliza no termina a los 12 (Genki Traveler acaba a los 12).",
        "Apunta el precio mensual en la pestaña Costes.",
      ],
    },
    {
      id: "impuestos",
      title: "Separa tus rentas exentas",
      minutes: 4,
      steps: [
        "Pestaña Impuestos: una fila por fuente de renta. Marca si la paga un empleador no registrado en Croacia y si la cubre tu estatus.",
        "Todo lo que no sea ese trabajo (alquileres, inversiones, otros clientes) queda fuera de la exención: anótalo para la asesoría.",
        "Apunta los días previstos en tu país de origen: tu residencia fiscal allí no la decide Croacia.",
        "Guarda el enlace a la lista oficial de la Porezna uprava (punto 26) en tu carpeta.",
      ],
      links: [{ label: "Porezna uprava · rentas no sujetas", url: URLS.porezna }],
    },
    {
      id: "costes",
      title: "Cierra tus costes",
      minutes: 4,
      steps: [
        "Pestaña Costes: sustituye cada supuesto amarillo por tu presupuesto real (alquiler, seguro, traducciones, asesoría).",
        "Mira el total de los 12 primeros meses y de los meses 13-18, y el coste por mes.",
        "Pestaña Comparativa: ajusta pesos y notas. Si quieres quedarte más de 18 meses, sube el peso de Duración y mira qué pasa.",
      ],
      files: ["comparativa-alternativas-croacia.csv"],
    },
    {
      id: "revision",
      title: "Revisa y prepara a tus asesores",
      minutes: 3,
      steps: [
        "Pasa el prompt de revisión con el texto de tus documentos (sin números de pasaporte ni cuentas).",
        "Prepara la consulta con la asesoría con el prompt de preguntas (prompts-croacia-nomada.md).",
        "Lee «Cuándo no te conviene» en guia-senior-croacia-nomada.docx antes de enviar.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVISION },
      files: ["prompts-croacia-nomada.md", "guia-senior-croacia-nomada.docx"],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan de residencia de nómada digital en Croacia",
  template: CROACIA_TEMPLATE,
  filename: "plan-croacia-nomada-digital.md",
  checklist: [
    { key: "via", label: "Vía correcta", detail: "Fuera de la UE/EEE/Suiza: estancia de nómada. Con pasaporte europeo: registro de residencia del EEE." },
    { key: "trabajo", label: "Trabajo elegible", detail: "Empleador o empresa propia no registrados en Croacia; ningún servicio a empleadores croatas." },
    { key: "medios", label: "Umbral calculado", detail: "3.622,50 €/mes + 144,90 € por familiar, o 43.470 € / 65.205 € en cuenta, en un PDF ≤ 2 MB." },
    { key: "carpeta", label: "Carpeta completa", detail: "Antecedentes apostillados de cada país (+1 año), traducciones autorizadas, declaración del empleador y pasaporte con margen." },
    { key: "solicitud", label: "Solicitud online", detail: "Portal del MUP con dirección real (o temporal de hotel) y periodo pedido." },
    { key: "seguro", label: "Seguro válido", detail: "Viaje o salud privado que cubre Croacia durante todo el periodo." },
    { key: "domicilio", label: "Domicilio y OIB", detail: "Registro en comisaría en 3 días (y en cada mudanza) y OIB en la Porezna uprava." },
    { key: "familia", label: "Familia en orden", detail: "Reagrupación sólo tras la concesión al nómada; pareja de hecho con sus pruebas." },
    { key: "impuestos", label: "Rentas separadas", detail: "Sueldo del empleador no croata exento; el resto, y tu país de origen, revisados con asesoría." },
    { key: "duracion", label: "Salida planificada", detail: "Prórroga 60 días antes si te dieron menos de 18 meses; nueva solicitud 6 meses después." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu solicitud de nómada digital en Croacia lista, con umbral familiar, cronograma de 18 meses, costes y rentas exentas separadas.",
  template: "Hoja .xlsx de 8 pestañas, guía senior, carpeta de documentos modelo, calendario .ics, comparativa ponderada y prompts.",
  checklist: "Vía, trabajo elegible, umbral, carpeta, solicitud, seguro, domicilio y OIB, familia, impuestos y salida.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Presentar la solicitud",
      pick: {
        name: "MUP · solicitud online de nómada digital",
        signup: URLS.portal,
        why: "Solicitud online que el MUP envía a la comisaría de la dirección que indicas, sin pisar un consulado si no necesitas visado.",
        plan: "Tasas por persona: 46,45 € estancia + 9,29 € administrativa + 31,85 € tarjeta biométrica.",
      },
      reason: "Si tu nacionalidad no necesita visado para Schengen, el portal es lo más rápido y puedes hacerlo antes de viajar. La comisaría sólo admite la solicitud si ya estás en Croacia legalmente; quien necesita visado tiene que ir a una misión diplomática (si lo presenta en comisaría, se rechaza).",
      alternatives: [
        {
          name: "Comisaría (policijska uprava) en Croacia",
          signup: URLS.mup,
          why: "En persona, si ya estás en Croacia de forma legal. También para registrar tu domicilio.",
          plan: "Mismas tasas: 46,45 € + 9,29 € + 31,85 € (59,73 € la tarjeta por vía urgente).",
        },
        {
          name: "Misión diplomática de Croacia",
          signup: URLS.mvep,
          why: "Obligatoria si tu nacionalidad necesita visado. Emite el visado D de larga duración.",
          plan: "55,74 € estancia + 93 € visado D (más el servicio de VFS si aplica) o 41,14 € tarjeta.",
        },
      ],
    },
    {
      job: "Contratar el seguro para todo el periodo",
      pick: {
        name: "SafetyWing Nomad Insurance Essential",
        signup: "https://safetywing.com/nomad-insurance",
        why: "Se renueva cada 4 semanas, así que cubre 18 meses seguidos; certificado descargable con fechas.",
        plan: "62,72 $ / 4 semanas (10-39 años). Complete: 177,50 $/mes (18-39) (precios publicados).",
      },
      reason: "Croacia acepta un seguro de viaje o uno de salud privado si cubre Croacia todo el periodo. Para 18 meses, una suscripción que se renueva gana a un seguro con fecha de fin: Genki Traveler termina a los 12 meses. Genki Native no tiene fecha de fin y es salud completa, pero cuesta más. Confirma con la comisaría que el certificado que te da tu aseguradora les vale.",
      alternatives: [
        {
          name: "Genki Native",
          signup: "https://genki.world/products/native",
          why: "Salud completa sin fecha de fin y certificado en inglés para trámites. Aseguradora: Squarelife.",
          plan: "Ejemplo publicado: 189 €/mes (Basic, 20-24 años, sin franquicia).",
        },
        {
          name: "Genki Traveler",
          signup: "https://genki.world/products/explorer",
          why: "Seguro de salud por meses en euros. Termina a los 12 meses: sólo si pides 12.",
          plan: "Desde 52,50 €/mes según edad (precio publicado).",
        },
      ],
    },
    {
      job: "OIB e impuestos",
      pick: {
        name: "Porezna uprava · OIB para personas extranjeras",
        signup: URLS.oib,
        why: "Dónde y cómo se pide el OIB: oficina local, en persona o con apoderado, con pasaporte.",
        plan: "Gratis.",
      },
      reason: "Sin OIB no firmas un contrato de alquiler ni abres cuenta, y es tu referencia ante Hacienda. La misma Porezna uprava publica la lista de rentas no sujetas donde está la exención de los nómadas (punto 26). Para dudas de tu caso, la Cámara de Asesores Fiscales de Croacia (HKPS) te ayuda a encontrar profesional.",
      alternatives: [
        {
          name: "Porezna uprava · rentas no sujetas (punto 26)",
          signup: URLS.porezna,
          why: "El texto oficial de la exención del trabajo para empleador no registrado en Croacia con estatus de nómada.",
          plan: "Gratis.",
        },
        {
          name: "Hrvatska komora poreznih savjetnika (HKPS)",
          signup: "https://hkps.hr/",
          why: "Cámara de asesores fiscales: para encontrar profesional colegiado en Croacia.",
          plan: "Honorarios del profesional: presupuesto.",
        },
      ],
    },
    {
      job: "Encontrar casa y registrar el domicilio",
      pick: {
        name: "Njuškalo · alquiler de pisos",
        signup: "https://www.njuskalo.hr/iznajmljivanje-stanova",
        why: "El mayor portal de anuncios de Croacia, con alquileres de larga temporada por ciudad.",
        plan: "Gratis para buscar.",
      },
      reason: "Para solicitar vale un hotel como dirección temporal, pero para vivir 18 meses necesitas un contrato y un casero que colabore con el registro de domicilio en comisaría. Njuškalo tiene la oferta de larga temporada; Airbnb sirve para las primeras semanas; y la ficha de gov.hr te dice qué llevar a la comisaría.",
      alternatives: [
        {
          name: "Airbnb",
          signup: "https://www.airbnb.es/",
          why: "Para las primeras semanas mientras buscas piso. Pide factura con la dirección.",
          plan: "Precio por estancia.",
        },
        {
          name: "gov.hr · registro de domicilio (terceros países)",
          signup: URLS.registro,
          why: "Ficha oficial del registro de domicilio en comisaría: qué llevar y plazos.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    { file: "croacia-nomada-costes-y-plazos.xlsx", label: "Hoja de costes y plazos (Excel / Google Sheets)", description: "Ocho pestañas: Instrucciones, Supuestos, Requisitos con semáforo y umbral con familia, Cronograma de 18 meses, Impuestos (rentas exentas y no exentas), Costes de los meses 1-12 y 13-18, Comparativa ponderada y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-senior-croacia-nomada.docx", label: "Guía senior de la residencia de nómada en Croacia", description: "Requisitos, pasos, documentos, apostillas y traducciones, seguro, domicilio, OIB, impuestos y sus límites, residencia fiscal y convenios, familia, duración, riesgos, pros y contras, cuándo no te conviene y preguntas para el MUP y tu asesoría." },
    { file: "documentos-modelo-croacia.zip", label: "Carpeta de documentos modelo", description: "Checklist de documentación (apostillas, traducciones, copias), declaración del empleador, poder para pedir el OIB, carta al casero, declaración de pareja de hecho y guion para la aseguradora. Modelos a revisar por un profesional." },
    { file: "calendario-croacia-nomada.ics", label: "Calendario de obligaciones (.ics)", description: "Antecedentes, solicitud, entrada, domicilio, OIB, reagrupación, prórroga, fin y fecha para volver a solicitar." },
    { file: "calendario-croacia-nomada.csv", label: "Calendario de obligaciones (.csv)", description: "Las mismas fechas en tabla para Notion o Sheets, con fuente y responsable." },
    { file: "comparativa-alternativas-croacia.csv", label: "Comparativa de alternativas", description: "Croacia, Malta, España teletrabajo, Estonia y Portugal D8: umbral, fiscalidad, duración y matriz ponderada para 18 meses." },
    { file: "prompts-croacia-nomada.md", label: "Prompts de revisión y asesoría", description: "Revisión de documentos contra los requisitos del MUP, preparación de consultas fiscales en Croacia y en tu país, comparación de seguros y revisión del contrato de alquiler." },
  ],
  tricks: [
    { title: "El umbral se mueve cada año y sube con la familia", body: "Son 2,5 salarios netos medios croatas del año anterior (hoy 3.622,50 €/mes) y un 10 % del salario neto medio más por cada familiar (144,90 €). Calcúlalo con la cifra del MUP del año en que solicitas, no con la de un blog." },
    { title: "La pareja, después", body: "La solicitud de reagrupación del familiar presentada antes de que te concedan la estancia como nómada se rechaza. Primero la tuya; con la resolución, la de tu familia." },
    { title: "Antecedentes de cada país donde viviste más de un año", body: "No sólo el de tu nacionalidad: también el de cualquier país donde hayas vivido más de un año. Legalizado (con apostilla si el país está en el Convenio de La Haya) y con traducción autorizada. Es lo que más tarda: pídelo el primer día." },
    { title: "Un hotel vale como dirección para solicitar", body: "La solicitud online va a la comisaría de la dirección que indicas, y una reserva de hotel u hostal sirve como dirección temporal. Elige la ciudad donde vas a vivir: así no cambias de comisaría." },
    { title: "Domicilio en 3 días, y en cada mudanza", body: "Al entrar en Croacia y cada vez que cambies de casa, registras el domicilio en la comisaría en 3 días. Si no lo haces, te pueden revocar la estancia." },
    { title: "Pide 18 meses y planifica la salida", body: "El estatus no se renueva: como máximo 18 meses. Si te conceden menos, la prórroga se pide como tarde 60 días antes y es de hasta 6 meses. Después, nueva solicitud 6 meses tras caducar: en ese hueco eres turista (90/180 en Schengen)." },
    { title: "La exención es del estatus, no tuya", body: "No tributa en Croacia el trabajo para un empleador no registrado en Croacia mientras tienes estatus de nómada. Otras rentas no entran, y trabajar para empleadores croatas está prohibido. Si cambias a otro permiso, se acaba." },
    { title: "Los medios, en un PDF de 2 MB con la moneda visible", body: "El portal pide la prueba de medios en un único PDF de 2 MB o menos, y los documentos traducidos tienen que indicar la moneda. Comprime antes de subir y marca los ingresos." },
    { title: "El OIB, antes de llegar", body: "El OIB se pide en la Porezna uprava en persona o mediante apoderado. Con un poder firmado, alguien en Croacia puede pedirlo por ti y llegas con contrato de alquiler y banco listos." },
  ],
};
