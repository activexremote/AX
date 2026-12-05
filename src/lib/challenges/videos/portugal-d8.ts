import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 76 · Portugal: visado D8 de nómada digital y el IFICI,
//  sucesor del NHR. Línea GLOBAL (residencia).
//
//  Caso de EJEMPLO, inventado: Tomás Ríos, 31 años, argentino, desarrollador
//  backend freelance. Vive en Valencia con residencia española y es autónomo
//  en España. Factura a dos clientes ficticios de fuera de Portugal
//  («Kestrel Data B.V.», Países Bajos, y «Odin Apps LLC», EE. UU.): media de
//  4.600 €/mes en los últimos 3 meses. Pide el visado de residencia D8 en el
//  consulado de Portugal de su demarcación en España en enero de 2027 y se
//  muda a Lisboa el 01/03/2027. Las mismas cifras están en los descargables
//  (scripts/challenges/portugal-d8/build.py).
//
//  Fuentes comprobadas el 4 y 5 de diciembre de 2026 (ver FUENTES):
//  vistos.mne.gov.pt (tipos de visado y emolumentos: 110 €), checklist
//  oficial del visado de residencia para «nómadas digitais» (VFS, 09-07-2025),
//  DL 139/2025 (RMMG 2026: 920 €), folleto IFICI de la AT (art. 58-A EBF,
//  Portaria 352/2024/1), Convenio España–Portugal (BOE-A-1995-24001),
//  Bordr (precio publicado del NIF). El salario mínimo de 2027 (970 €) está
//  anunciado pero sin decreto-ley publicado: confírmalo. Información general,
//  no asesoramiento.
// ══════════════════════════════════════════════════════════

export const VISTOS_URL = "https://vistos.mne.gov.pt/pt/vistos-nacionais/informacao-geral/tipo-de-visto";
export const IFICI_PDF = "https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Folhetos_informativos/Documents/incentivos_investigacao.pdf";

/** El caso, inventado. */
export const CASO = {
  nombre: "Tomás Ríos",
  edad: 31,
  pais: "Argentina",
  rol: "Desarrollo backend (freelance)",
  base: "Valencia",
  clientes: ["Kestrel Data B.V. (Países Bajos)", "Odin Apps LLC (EE. UU.)"],
  media3m: 4600,
  meses: [4400, 4700, 4700],
  solicitud: "12/01/2027",
  entrada: "01/03/2027",
  aimaLimite: "visado + 4 meses",
};

/** RMMG: 920 € en 2026 (DL 139/2025). 2027: 970 € anunciados, sin decreto publicado a 05-12-2026. */
export const RMMG = { y2026: 920, y2027: 970 };
export const UMBRAL = { y2026: 3680, y2027: 3880 };

export const VISADOS = [
  { k: "Estada temporal", dura: "Menos de 1 año, entradas múltiples", para: "Probar Portugal unos meses sin residencia", despues: "No da residencia; al terminar, sales" },
  { k: "Residencia (D8)", dura: "4 meses, 2 entradas", para: "Mudarte y vivir en Portugal", despues: "Dentro de esos 4 meses pides la autorización de residencia a la AIMA" },
] as const;

export const DOCUMENTOS = [
  { d: "Formulario de visado nacional firmado (firma igual a la del pasaporte)", q: "Tú", ap: "No" },
  { d: "2 fotografías 3×4 recientes", q: "Tú", ap: "No" },
  { d: "Pasaporte con validez de 3 meses más que la estancia + copia de la hoja de datos", q: "Tú", ap: "No" },
  { d: "Prueba de situación regular en el país donde lo pides (TIE española)", q: "Policía (España)", ap: "No" },
  { d: "Seguro que cubra asistencia médica urgente y repatriación", q: "Aseguradora", ap: "No" },
  { d: "Antecedentes penales del país de nacionalidad o de residencia de más de 1 año, apostillados", q: "Argentina / España", ap: "Sí" },
  { d: "Contratos de prestación de servicios o documentos de servicios prestados a clientes", q: "Clientes", ap: "Según consulado" },
  { d: "Ingresos medios de los 3 últimos meses ≥ 4 RMMG (facturas + extractos)", q: "Tú / banco", ap: "No" },
  { d: "Documento que acredite tu residencia fiscal (certificado de la AEAT)", q: "AEAT", ap: "Según consulado" },
  { d: "Alojamiento en Portugal y medios de subsistencia (los pide el consulado según caso)", q: "Tú", ap: "No" },
] as const;

export const CRONO = [
  { d: "D-45", k: "NIF", t: "NIF portugués (por e-balcão con representante o con un servicio como Bordr)." },
  { d: "D-30", k: "Papeles", t: "Antecedentes apostillados, certificado de residencia fiscal de la AEAT, contratos y facturas." },
  { d: "D 0", k: "Consulado", t: "Solicitud del visado de residencia con 110 € de emolumentos." },
  { d: "D+30", k: "Visado", t: "Visado de residencia: 4 meses y 2 entradas. Entra y pide cita a la AIMA." },
  { d: "Entrada", k: "AIMA", t: "Solicitud de autorización de residencia dentro de los 4 meses del visado." },
  { d: "+ días", k: "NISS y Finanças", t: "NISS, cambio de domicilio a Portugal y alta de actividad (início de atividade)." },
  { d: "15/01/2028", k: "IFICI", t: "Último día para inscribirte si encajas (año siguiente al de residencia)." },
] as const;

export const PROMPT_IFICI = `Actúa como preparador de una consulta con un contabilista certificado o advogado fiscal en Portugal sobre el IFICI (art. 58-A del EBF y Portaria 352/2024/1). No me des asesoramiento: ayúdame a ver si encajo y qué preguntar.

MIS DATOS
- Año en que me haré residente fiscal en Portugal: [ ]
- ¿Residente fiscal en Portugal en alguno de los 5 años anteriores?: [sí/no]
- ¿He sido residente no habitual (NHR) o he optado por el Programa Regressar?: [ ]
- Titulación (nivel EQF): [licenciatura / máster / doctorado]  Años de experiencia: [ ]
- Profesión (código CPP si lo sé): [ ]
- Quién me paga y dónde está: [empresa portuguesa con CAE ___ que exporta __ % / startup certificada / clientes extranjeros como freelance]

PIDO
1. Qué alínea del art. 58-A.1 podría aplicarme y qué entidad la verifica (AT, AICEP, IAPMEI, FCT, ANI, Startup Portugal).
2. Si mis ingresos de clientes extranjeros como freelance entran o no, y por qué.
3. La fecha límite de inscripción y qué pasa si la paso.
4. Alternativas si no encajo (por ejemplo, IRS Jovem si me aplica) y sus incompatibilidades.
5. Riesgos con España: residencia fiscal el año del cambio y el convenio España–Portugal.
Responde en español de España. No inventes tipos ni plazos: si no lo sabes, dilo.`;

export const PROMPT_EXPEDIENTE = `Revisa mi expediente de visado de residencia D8 (Portugal, trabajo remoto) antes de ir al consulado. No me des asesoramiento jurídico: señala huecos.

DATOS
- Nacionalidad: [ ]  País donde lo pido y mi situación allí: [ ]
- Trabajo: [empleado de empresa extranjera / freelance con clientes extranjeros]
- Ingresos de los 3 últimos meses: [mes 1] [mes 2] [mes 3]  Salario mínimo portugués vigente: [ ]
- Seguro: [ ]  Antecedentes: [país, fecha, apostilla]  NIF: [sí/no]

PEGO: la lista de documentos que llevo.

PIDO
1. Documento por documento, si cubre lo que pide el checklist del consulado.
2. Qué falta o puede caducar antes de la cita.
3. Qué llevar a la cita de la AIMA después.
4. 6 preguntas para un abogado de inmigración en Portugal.`;

export const SUPUESTOS_TEMPLATE = `Nacionalidad (no UE):
País donde pides el visado y tu situación allí:
Trabajo: empleo / freelance · clientes y países:
Ingresos de los 3 últimos meses (€): mes 1 / mes 2 / mes 3
Salario mínimo portugués del año de la solicitud (€):
Fecha de solicitud · fecha prevista de entrada en Portugal:
Titulación y años de experiencia (para el IFICI):`;

export const TEMPLATE = `# Plan D8 Portugal + IFICI (45 MIN CHALLENGE · GLOBAL)

Caso de EJEMPLO inventado: Tomás Ríos (Argentina), desarrollo backend freelance, vive en Valencia; clientes ficticios Kestrel Data B.V. y Odin Apps LLC.
Información general comprobada el 4 y 5 de diciembre de 2026. No es asesoramiento: confírmalo con el consulado, la AIMA, la AT y profesionales en los dos países.

## 1. Tus supuestos
${SUPUESTOS_TEMPLATE}

## 2. ¿Necesitas el D8?
- Con pasaporte de la UE/EEE o Suiza: no. Libre circulación; a partir de 3 meses, certificado de registro de ciudadano de la UE en la Câmara Municipal.
- Sin él: visado de estada temporal (menos de 1 año) o de residencia (4 meses y 2 entradas, y después residencia de la AIMA).

## 3. Los dos visados
| Visado | Duración | Para | Después |
|---|---|---|---|
${VISADOS.map((v) => `| ${v.k} | ${v.dura} | ${v.para} | ${v.despues} |`).join("\n")}

## 4. Umbral: ingresos medios de los 3 últimos meses ≥ 4 × RMMG
- 2026: RMMG 920 € (DL 139/2025) → 3.680 €/mes.
- 2027: el Gobierno anunció 970 € → 3.880 €/mes. Confírmalo en el Diário da República antes de presentar.
- Caso Tomás: 4.400 + 4.700 + 4.700 = 13.800 € → media 4.600 €/mes. Cumple con las dos cifras.

## 5. Documentos (checklist oficial del visado de residencia para nómadas digitales)
${DOCUMENTOS.map((x) => `- [ ] ${x.d} · ${x.q} · apostilla: ${x.ap}`).join("\n")}

## 6. Cronograma
${CRONO.map((c) => `- [ ] ${c.d} · ${c.k}: ${c.t}`).join("\n")}

## 7. Residencia fiscal y convenio
- Portugal (art. 16 CIRS): más de 183 días en cualquier periodo de 12 meses que empiece o acabe en el año, o vivienda que haga suponer residencia habitual; eres residente desde el primer día de estancia.
- España (art. 9 LIRPF): más de 183 días en el año o centro de intereses económicos aquí. Sin «año partido»: si te vas en verano puedes ser residente en los dos.
- Convenio España–Portugal (1993, BOE-A-1995-24001): desempate por vivienda permanente, intereses vitales, estancia habitual y nacionalidad.
- Caso Tomás: sale de España el 01/03/2027 (59 días en España en 2027), da de baja la actividad y cambia su domicilio fiscal (modelo 030).

## 8. IFICI (art. 58-A EBF)
- 20 % sobre rendimientos netos de las categorías A y B obtenidos en Portugal en actividades elegibles, 10 años; rentas extranjeras en general exentas (35 % si vienen de un territorio con régimen claramente más favorable).
- Requisitos: hacerte residente ese año, no haberlo sido en los 5 anteriores, actividad y entidad elegibles, no haber tenido NHR ni Regressar.
- Inscripción: Portal das Finanças hasta el 15 de enero del año siguiente al de residencia. Tarde: sólo desde el año en que te inscribes.
- Caso Tomás: como freelance con clientes extranjeros no encaja. Encajaría con un contrato como especialista TIC (CPP 25, licenciatura + 3 años) en una empresa portuguesa con CAE del anexo II que exporte ≥ 50 %, o en una startup certificada.

## Prompt IFICI
${PROMPT_IFICI}

## Prompt de revisión del expediente
${PROMPT_EXPEDIENTE}
`;

export const FUENTES = [
  ["Vistos MNE · tipos de visado nacional", VISTOS_URL],
  ["Vistos MNE · emolumentos (110 €)", "https://vistos.mne.gov.pt/pt/vistos-nacionais/informacao-geral/emolumentos"],
  ["Checklist oficial · visado de residencia para nómadas digitales (VFS, 09-07-2025)", "https://www.vfsglobal.com/portugal/Brazil/pdf/8-Residence-visa-for-carrying-out-professional-activities-remotely-digital-nomads.pdf"],
  ["RMMG 2026 · DL 139/2025 (DGERT)", "https://www.dgert.gov.pt/retribuicao-minima-mensal-garantida-para-2026"],
  ["AT · folleto IFICI", IFICI_PDF],
  ["AIMA", "https://aima.gov.pt/pt"],
  ["Lei 23/2007 consolidada (estrangeiros)", "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2007-34509075"],
  ["Convenio España–Portugal (BOE-A-1995-24001)", "https://www.boe.es/buscar/act.php?id=BOE-A-1995-24001"],
  ["AEAT · modelo 030 (cambio de domicilio)", "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G321.shtml"],
] as const;

export const VIDEO: VideoScript = {
  slug: "portugal-d8",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy preparas tu visado D8 para vivir en Portugal, y ves si encajas en el IFICI, el sucesor del NHR."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. El visado elegido, temporal o de residencia, con el umbral comprobado mes a mes."],
        [6000, "El expediente para el consulado, con NIF y antecedentes en orden."],
        [11000, "El plan de llegada: la AIMA dentro de plazo, el NISS y el alta en Finanças."],
        [16000, "Y un veredicto honesto sobre el IFICI, con la fecha de inscripción en tu calendario."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Cuatro trabajos y la mejor opción para cada uno."],
        [3500, "Para el visado: el portal de visados del Ministerio de Negocios Extranjeros y tu consulado."],
        [9000, "Para el NIF: Bordr, ciento cincuenta dólares con doce meses de representación fiscal, frente a hacerlo tú en el e-balcão."],
        [15000, "Para la residencia: la AIMA. Para Hacienda: el Portal das Finanças."],
        [19500, "Y para cerrar España: el modelo 030 de la Agencia Tributaria."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Nuestro caso es inventado: Tomás Ríos, argentino, treinta y un años, desarrollador backend freelance."],
        [5500, "Vive en Valencia con residencia española. Factura a un cliente de Países Bajos y a otro de Estados Unidos."],
        [11000, "Media de cuatro mil seiscientos euros al mes. Quiere vivir en Lisboa desde el uno de marzo de 2027."],
        [16000, "Información general con fuentes oficiales. Para tu caso, profesionales de los dos países."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre cinco pestañas."],
        [3000, "El portal de visados, en tipos de visado y emolumentos."],
        [7500, "La web de la AIMA y el Portal das Finanças."],
        [12000, "El folleto oficial del IFICI de la Autoridade Tributária."],
        [15500, "Y la sede de la Agencia Tributaria española, para tu certificado de residencia fiscal."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit tiene siete archivos."],
        [3000, "La hoja de costes y plazos con el umbral, los documentos, el cronograma, el test del IFICI y la comparativa."],
        [9000, "La guía senior, los documentos modelo y el checklist de apostillas."],
        [13500, "El calendario de obligaciones en ics y csv, y los prompts."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "supuestos",
      captions: [
        [0, "Pestaña Supuestos. Lo amarillo es tuyo."],
        [4500, "Nacionalidad: Argentina. Lo pide desde España, con su tarjeta de residencia."],
        [9500, "Freelance, con dos clientes de fuera de Portugal. Ingresos de los tres últimos meses, uno a uno."],
        [15000, "Y el salario mínimo portugués del año en que presentas. De él sale el umbral."],
        [20500, "Te toca: rellena tus supuestos."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "ue-o-no",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Primero: ¿lo necesitas?"],
        [3500, "Con pasaporte de la Unión Europea, no. Te mudas por libre circulación."],
        [8500, "A partir de tres meses, pides el certificado de registro de ciudadano de la Unión en la Câmara Municipal."],
        [14000, "El D8 es para quien no tiene pasaporte europeo. Aunque viva en España, como Tomás."],
      ],
    },
    {
      id: "dos-visados",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Hay dos visados para trabajo remoto."],
        [3500, "El de estada temporal: menos de un año, entradas múltiples. Para probar, sin residencia."],
        [9500, "El de residencia: cuatro meses y dos entradas. Dentro de esos cuatro meses pides la residencia a la AIMA."],
        [16000, "Los dos cuestan lo mismo en el consulado: ciento diez euros."],
        [19500, "Tomás quiere vivir allí: pide el de residencia."],
      ],
    },
    {
      id: "umbral",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "umbral",
      captions: [
        [0, "El umbral: ingresos medios de los tres últimos meses, al menos cuatro salarios mínimos."],
        [5500, "En 2026 el salario mínimo es de novecientos veinte euros. Cuatro veces: tres mil seiscientos ochenta."],
        [11000, "Para 2027 el Gobierno ha anunciado novecientos setenta. Serían tres mil ochocientos ochenta. Confírmalo antes de presentar."],
        [17500, "Tomás: cuatro mil cuatrocientos, cuatro mil setecientos y cuatro mil setecientos. Media, cuatro mil seiscientos."],
        [22000, "Cumple con las dos cifras. Te toca: pon tus tres meses."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "documentos",
      captions: [
        [0, "Los documentos, del checklist oficial del visado de residencia para nómadas digitales."],
        [5000, "Formulario, dos fotos, pasaporte y la prueba de tu situación regular donde lo pides."],
        [10500, "Seguro con asistencia urgente y repatriación. Antecedentes penales apostillados."],
        [15500, "Como freelance: contratos de prestación de servicios o documentos de los servicios prestados."],
        [20000, "Y un documento que acredite tu residencia fiscal. Te toca: marca los tuyos."],
      ],
    },
    {
      id: "nif",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El NIF, el número fiscal portugués. Sin él no alquilas, no abres cuenta y no firmas nada."],
        [5500, "Puedes pedirlo en el e-balcão del Portal das Finanças a través de un representante, o en una oficina de Finanças."],
        [11500, "O con un servicio como Bordr: ciento cincuenta dólares, con doce meses de representación fiscal incluidos."],
        [16500, "Truco: pídelo antes del visado. Con NIF, el contrato de alquiler y la cuenta llegan antes."],
      ],
    },
    {
      id: "niss",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "El NISS, tu número de la Segurança Social."],
        [4000, "Se pide en línea en la web de la Segurança Social con tu pasaporte y tu NIF."],
        [9000, "Lo necesitas para el alta como trabajador independiente y, más tarde, para el centro de salud."],
        [14000, "Y pregunta por la exención de cotización del primer año para quien empieza actividad. Confírmala con la Segurança Social."],
      ],
    },
    {
      id: "consulado",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "presentar",
      captions: [
        [0, "La solicitud. En el consulado de Portugal de tu demarcación: Tomás, con su tarjeta de residencia española."],
        [5500, "Formulario de visado nacional, firmado igual que el pasaporte."],
        [10000, "Ciento diez euros de emolumentos, que no se devuelven si lo deniegan."],
        [14500, "Y una declaración: si falta un documento, el consulado suspende el análisis hasta que lo entregues."],
        [19500, "Te toca: prepara tu cita."],
      ],
    },
    {
      id: "aima",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Con el visado, entras en Portugal. El reloj: cuatro meses para pedir la residencia a la AIMA."],
        [6000, "La AIMA es la agencia de migraciones. La cita se pide por sus canales oficiales, como titular de visado consular."],
        [12000, "La realidad: los plazos de cita han sido largos y varían. La ley prevé noventa días para decidir."],
        [18000, "Por eso: pide la cita el primer día, guarda cada justificante y no dejes caducar el visado sin haberla pedido."],
      ],
    },
    {
      id: "permiso",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "En la cita: pasaporte, visado, NIF, NISS, alojamiento, seguro y tus ingresos actualizados."],
        [5500, "Recibes la autorización de residencia temporal y después la tarjeta. Confirma su duración y renovación en la AIMA."],
        [11500, "La tasa de la AIMA cambia: mírala en su tabla de tasas el día que pidas la cita."],
        [15500, "Y con la tarjeta, ya circulas por Schengen como residente."],
      ],
    },
    {
      id: "residencia-fiscal",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, Hacienda. En Portugal eres residente si pasas más de ciento ochenta y tres días en doce meses, o si tienes allí tu vivienda habitual."],
        [7500, "Y lo eres desde el primer día de estancia: Portugal parte el año."],
        [11500, "España no lo parte. Si pasas más de ciento ochenta y tres días aquí, eres residente todo el año."],
        [17000, "Tomás sale el uno de marzo: cincuenta y nueve días en España en 2027. Residente en Portugal desde su llegada."],
      ],
    },
    {
      id: "convenio",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Si los dos países te consideran residente, decide el convenio entre España y Portugal de 1993."],
        [5500, "Por orden: vivienda permanente, centro de intereses vitales, estancia habitual y nacionalidad."],
        [11000, "Por eso importa cerrar bien: piso, cuentas, actividad. Tu centro de intereses tiene que moverse contigo."],
        [16000, "Y pide en Portugal el certificado de residencia fiscal: es tu prueba ante la Agencia Tributaria."],
      ],
    },
    {
      id: "salida-espana",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "salida",
      captions: [
        [0, "Cerrar España, en orden. Baja de la actividad en el censo y en el régimen de autónomos."],
        [5500, "Cambio de domicilio fiscal al extranjero con el modelo 030."],
        [10000, "Y la renta de 2027: si no eres residente aquí ese año, la de España no la presentas como residente. Confírmalo con tu asesoría."],
        [16500, "En Portugal: cambio de domicilio en Finanças e inicio de actividad como trabajador independiente."],
        [20500, "Te toca: fecha tu salida en el calendario."],
      ],
    },
    {
      id: "ifici",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "El IFICI. Sustituye al régimen de residente no habitual, que ya no admite altas nuevas."],
        [5000, "Un veinte por ciento sobre los rendimientos del trabajo y de actividades obtenidos en Portugal en actividades elegibles, durante diez años."],
        [12000, "Las rentas de fuera, en general, exentas. Si vienen de un paraíso fiscal de la lista, al treinta y cinco por ciento."],
        [18500, "Requisitos: hacerte residente ese año y no haberlo sido en los cinco anteriores."],
        [23000, "Y lo que más se olvida: una actividad elegible, en una entidad elegible."],
      ],
    },
    {
      id: "ifici-encaje",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "ifici",
      captions: [
        [0, "Las vías: docencia e investigación, startups certificadas, I+D, empresas con beneficios contractuales."],
        [6000, "Y profesiones altamente cualificadas, como especialista TIC, con licenciatura y tres años de experiencia, en una empresa que exporte al menos la mitad."],
        [13500, "Veredicto honesto para Tomás: como freelance con clientes extranjeros, no encaja hoy."],
        [18500, "Encajaría si le contrata una empresa portuguesa elegible o una startup certificada."],
        [22500, "Si encajas: inscripción en el Portal das Finanças hasta el quince de enero del año siguiente. Te toca: haz el test."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Calcular el umbral con el salario mínimo del año pasado."],
        [8500, "Dar por hecho que el IFICI es el nuevo NHR para cualquier nómada."],
        [13500, "Dejar caducar el visado sin haber pedido cita a la AIMA."],
        [18000, "Y mudarse en agosto sin mirar los ciento ochenta y tres días en España."],
      ],
    },
    {
      id: "costes",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Pestaña Costes. Año uno: ciento diez del visado, el NIF, apostillas, traducciones, seguro y la tasa de la AIMA."],
        [7000, "Lo que no tiene precio publicado se queda en amarillo para que pongas tu presupuesto."],
        [12000, "Años siguientes: representación fiscal si la mantienes, seguro, contabilidad y la renovación."],
        [17000, "Y la comparativa: el D8 frente a quedarse en España o Malta, con pesos que decides tú."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. Visado elegido y umbral cumplido con tus tres meses."],
        [4500, "Expediente completo: NIF, antecedentes apostillados, contratos, residencia fiscal."],
        [9500, "Plan de llegada: AIMA dentro de los cuatro meses, NISS y Finanças."],
        [14000, "Salida de España fechada, y el IFICI decidido con su fecha."],
        [18500, "Te toca: repasa la lista."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: visado D8 preparado, llegada planificada y el IFICI claro."],
        [5500, "Te llevas la hoja, la guía, los documentos modelo, el checklist, el calendario y los prompts."],
        [11000, "Siguiente challenge: Tailandia y el DTV."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "supuestos",
      title: "Rellena tus supuestos",
      minutes: 4,
      steps: [
        "Abre costes-plazos-portugal-d8.xlsx en Excel o en Google Sheets › pestaña Supuestos.",
        "Rellena lo amarillo: nacionalidad, país donde pides y tu situación allí, tipo de trabajo, clientes y sus países.",
        "Pon tus ingresos de los 3 últimos meses, uno por celda, y el salario mínimo portugués del año en que presentas.",
        "Pon la fecha de solicitud y la de entrada en Portugal: el cronograma y el calendario se calculan con ellas.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: SUPUESTOS_TEMPLATE },
    },
    {
      id: "umbral",
      title: "Comprueba el umbral",
      minutes: 4,
      steps: [
        "Pestaña Umbral: la media de tus 3 meses frente a 4 × RMMG, con 920 € (2026) y 970 € (2027, anunciado).",
        "Si presentas en 2027, comprueba en el Diário da República que el decreto-ley del salario mínimo ya está publicado y su cifra.",
        "Junta facturas y extractos de esos 3 meses que cuadren entre sí.",
      ],
      links: [{ label: "RMMG 2026 (DGERT)", url: "https://www.dgert.gov.pt/retribuicao-minima-mensal-garantida-para-2026" }],
    },
    {
      id: "documentos",
      title: "Marca tus documentos",
      minutes: 5,
      steps: [
        "Abre checklist-documentacion-portugal.csv: cada documento con quién lo emite, apostilla, traducción y caducidad.",
        "Marca Tengo / Pedido / Falta. Empieza por los antecedentes penales apostillados y el certificado de residencia fiscal de la AEAT.",
        "Pide tu NIF portugués (e-balcão con representante o un servicio como Bordr).",
        "Usa las cartas modelo de documentos-modelo-portugal-d8.zip para pedir a tus clientes una declaración de servicios.",
      ],
      links: [{ label: "Bordr · NIF", url: "https://bordr.com/nif" }],
    },
    {
      id: "presentar",
      title: "Prepara tu cita en el consulado",
      minutes: 4,
      steps: [
        "Busca en vistos.mne.gov.pt el consulado de tu demarcación y cómo pide cita.",
        "Imprime el checklist oficial del visado de residencia para nómadas digitales y ordena tu carpeta en ese orden.",
        "Ten 110 € para los emolumentos (no se devuelven si lo deniegan).",
        "Revisa la carpeta con el prompt de abajo antes de ir.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_EXPEDIENTE },
      links: [{ label: "Vistos MNE · tipos de visado", url: VISTOS_URL }],
    },
    {
      id: "salida",
      title: "Fecha tu salida de España y tu llegada",
      minutes: 4,
      steps: [
        "Pestaña Cronograma: comprueba tus días en España el año de la mudanza (si superas 183, eres residente aquí todo el año).",
        "Importa calendario-obligaciones-portugal.ics: AIMA (4 meses), NISS, Finanças, modelo 030, IFICI y declaraciones.",
        "Apunta la baja de actividad en España y el cambio de domicilio fiscal con el modelo 030.",
      ],
      links: [{ label: "AEAT · modelo 030", url: "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G321.shtml" }],
    },
    {
      id: "ifici",
      title: "Haz el test del IFICI",
      minutes: 5,
      steps: [
        "Pestaña IFICI: responde las 8 preguntas (residencia, 5 años, NHR o Regressar, titulación, experiencia, profesión, entidad, exportación).",
        "Lee en el folleto oficial de la AT la tabla de vías y entidades que verifican cada una.",
        "Si encajas, pon en el calendario el 15 de enero del año siguiente al de tu residencia.",
        "Prepara la consulta con el prompt de abajo.",
      ],
      copy: { label: "Copiar prompt IFICI", text: PROMPT_IFICI },
      links: [{ label: "AT · folleto IFICI (PDF)", url: IFICI_PDF }],
    },
    {
      id: "revisa",
      title: "Repasa tu plan",
      minutes: 4,
      steps: [
        "Visado elegido y media de 3 meses por encima de 4 × RMMG del año de solicitud.",
        "Checklist sin «Falta» y NIF pedido.",
        "Calendario con AIMA, NISS, Finanças, modelo 030 e IFICI.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan D8 Portugal + test IFICI",
  template: TEMPLATE,
  filename: "plan-portugal-d8-ifici.md",
  checklist: [
    { key: "necesidad", label: "¿Necesitas el D8?", detail: "Con pasaporte UE/EEE, no: registro de ciudadano UE a los 3 meses. Sin él, D8." },
    { key: "tipo", label: "Visado elegido", detail: "Estada temporal (menos de 1 año) o residencia (4 meses + AIMA)." },
    { key: "umbral", label: "Umbral", detail: "Media de 3 meses ≥ 4 × RMMG del año de solicitud (3.680 € en 2026; 2027 por confirmar)." },
    { key: "documentos", label: "Documentos", detail: "Checklist oficial completo: seguro, antecedentes apostillados, contratos, residencia fiscal." },
    { key: "nif", label: "NIF", detail: "Pedido antes del visado; representación fiscal si la necesitas." },
    { key: "aima", label: "AIMA", detail: "Cita pedida dentro de los 4 meses del visado, con justificantes guardados." },
    { key: "niss", label: "NISS y Finanças", detail: "NISS, domicilio en Portugal e inicio de actividad." },
    { key: "fiscal", label: "Residencia fiscal", detail: "Días en España del año de salida, convenio España–Portugal y certificado de residencia portugués." },
    { key: "espana", label: "Salida de España", detail: "Baja de actividad y modelo 030 de cambio de domicilio." },
    { key: "ifici", label: "IFICI", detail: "Test hecho; si encajas, inscripción antes del 15 de enero del año siguiente." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Visado D8 elegido con el umbral comprobado, expediente para el consulado, llegada a la AIMA planificada y veredicto sobre el IFICI.",
  template: "Hoja de costes y plazos con umbral, cronograma y test IFICI, guía senior, documentos modelo, checklist de apostillas, calendario .ics y prompts.",
  checklist: "Necesidad, tipo de visado, umbral, documentos, NIF, AIMA, NISS y Finanças, residencia fiscal, salida de España e IFICI.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Pedir el visado D8",
      pick: {
        name: "Vistos MNE (portal oficial de visados de Portugal)",
        signup: VISTOS_URL,
        why: "Tipos de visado nacional, emolumentos y el consulado que te corresponde. El de residencia para trabajo remoto: 4 meses y 2 entradas.",
        plan: "Emolumentos de visado nacional: 110 € (residencia o estada temporal).",
      },
      reason: "Es la fuente oficial de qué visado pedir y cuánto cuesta. El checklist exacto lo publica cada consulado o su centro de solicitudes (VFS en algunos países): descárgalo de tu consulado y sigue su orden. Un abogado de inmigración en Portugal sólo compensa si tu caso tiene aristas.",
      alternatives: [
        {
          name: "Checklist oficial de residencia para nómadas digitales (VFS)",
          signup: "https://www.vfsglobal.com/portugal/Brazil/pdf/8-Residence-visa-for-carrying-out-professional-activities-remotely-digital-nomads.pdf",
          why: "La lista de documentos de un centro oficial de solicitudes (versión 09-07-2025). Compárala con la de tu consulado.",
          plan: "Gratis.",
        },
        {
          name: "Ordem dos Advogados (Portugal)",
          signup: "https://portal.oa.pt/",
          why: "Comprueba que tu abogado de inmigración está inscrito en el colegio portugués.",
          plan: "Presupuesto: pide precio cerrado con visado, AIMA y renovación.",
        },
      ],
    },
    {
      job: "Sacar el NIF",
      pick: {
        name: "Bordr · NIF",
        signup: "https://bordr.com/nif",
        why: "NIF en línea sin viajar, con 12 meses de representación fiscal y la contraseña del Portal das Finanças pedida por ti.",
        plan: "150 $ con 12 meses de representación fiscal; después 150 $/año si la mantienes (precio publicado).",
      },
      reason: "El NIF es lo primero que te piden para alquilar y abrir cuenta. Hacerlo tú es gratis en una oficina de Finanças o por e-balcão a través de un representante, pero desde fuera suele ser más lento. Si vives en la UE, la AT indica que al pedir el NIF como no residente no es obligatorio nombrar representante fiscal: compáralo antes de pagar el año de representación.",
      alternatives: [
        {
          name: "Portal das Finanças (e-balcão)",
          signup: "https://www.portaldasfinancas.gov.pt/",
          why: "Petición gratuita a través de un representante legal, o en persona en una oficina de Finanças.",
          plan: "Gratis.",
        },
        {
          name: "Segurança Social · NISS",
          signup: "https://www.seg-social.pt/niss",
          why: "Pide tu número de Segurança Social en línea con pasaporte y NIF.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Pedir la residencia",
      pick: {
        name: "AIMA (Agência para a Integração, Migrações e Asilo)",
        signup: "https://aima.gov.pt/pt",
        why: "Donde pides la autorización de residencia dentro de los 4 meses del visado, por sus canales oficiales de cita.",
        plan: "Tasa según su tabla de tasas vigente (consúltala el día que pidas cita).",
      },
      reason: "No hay alternativa a la AIMA para la residencia: lo que puedes elegir es cómo pides la cita y cómo preparas la carpeta. Pide la cita el primer día y guarda cada justificante. Un abogado inscrito en la Ordem puede seguir el expediente si se alarga.",
      alternatives: [
        {
          name: "Lei 23/2007 consolidada (Diário da República)",
          signup: "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2007-34509075",
          why: "El texto vigente de la ley de extranjería: plazos, prórrogas y renovaciones.",
          plan: "Gratis.",
        },
        {
          name: "Segurança Social Direta",
          signup: "https://app.seg-social.pt/",
          why: "Tu área de la Segurança Social una vez tengas NISS: inicio de actividad y declaraciones trimestrales.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Hacienda en los dos países",
      pick: {
        name: "Portal das Finanças · IFICI",
        signup: IFICI_PDF,
        why: "El folleto oficial de la AT con requisitos, vías, entidades que verifican y la ruta de inscripción en el Portal das Finanças.",
        plan: "Gratis. Inscripción hasta el 15 de enero del año siguiente al de residencia.",
      },
      reason: "El IFICI depende de la actividad y de la entidad, no sólo de mudarse: el folleto de la AT trae la tabla completa. Para España, el modelo 030 de cambio de domicilio y la baja de actividad cierran tu residencia; el convenio de 1993 decide si hay conflicto.",
      alternatives: [
        {
          name: "AEAT · modelo 030",
          signup: "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G321.shtml",
          why: "Comunicas a la Agencia Tributaria tu cambio de domicilio al extranjero.",
          plan: "Gratis.",
        },
        {
          name: "Convenio España–Portugal (BOE)",
          signup: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-24001",
          why: "El texto oficial del convenio de doble imposición: desempate de residencia y reparto de rentas.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    { file: "costes-plazos-portugal-d8.xlsx", label: "Hoja de costes, plazos e IFICI", description: "Supuestos, Umbral (RMMG 2026 y 2027), Documentos, Costes año 1 y siguientes, Cronograma con días en España y en Portugal, test IFICI, Alternativas con matriz ponderada y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-senior-portugal-d8.docx", label: "Guía senior", description: "Temporal frente a residencia, umbral, documentos, NIF y NISS, consulado, AIMA y su realidad, residencia fiscal, convenio España–Portugal, salida de España, IFICI, riesgos, pros y contras, cuándo no conviene y preguntas para profesionales." },
    { file: "documentos-modelo-portugal-d8.zip", label: "Documentos modelo (docx y md)", description: "Declaración de servicios de cliente, carta de presentación al consulado, declaración de medios y alojamiento, carta al banco, poder para el NIF y checklist de llegada. Modelos genéricos que debe revisar un profesional." },
    { file: "checklist-documentacion-portugal.csv", label: "Checklist de documentos y apostillas", description: "Cada documento con quién lo emite, apostilla, traducción, caducidad y estado." },
    { file: "calendario-obligaciones-portugal.ics", label: "Calendario de obligaciones (.ics)", description: "Consulado, entrada, AIMA (límite de 4 meses), NISS, Finanças, modelo 030, IFICI (15 de enero) y declaraciones." },
    { file: "calendario-obligaciones-portugal.csv", label: "Calendario de obligaciones (.csv)", description: "Lo mismo en tabla, para Notion o tu gestor de tareas." },
    { file: "prompts-portugal-d8.md", label: "Prompts", description: "Revisión del expediente, test IFICI para tu asesor, plan de salida de España y respuesta a un requerimiento." },
  ],
  tricks: [
    { title: "Con pasaporte europeo no pidas el D8", body: "El D8 es para nacionales de fuera de la UE. Con pasaporte de la UE/EEE o Suiza te mudas por libre circulación y, a partir de 3 meses, pides el certificado de registro de ciudadano de la UE en la Câmara Municipal. Te ahorras el consulado y la AIMA." },
    { title: "El salario mínimo del año en que presentas", body: "El umbral es 4 × RMMG: 3.680 €/mes con los 920 € de 2026 (DL 139/2025). Para 2027 se han anunciado 970 € (3.880 €), pero a 5 de diciembre de 2026 no hay decreto-ley publicado. Si presentas en enero, comprueba la cifra en el Diário da República y calcula con margen." },
    { title: "El NIF, antes del visado", body: "Sin NIF no hay contrato de alquiler ni cuenta bancaria, y el consulado puede pedirte alojamiento. Pídelo antes. Si vives en la UE, la AT indica que al pedir el NIF como no residente no es obligatorio nombrar representante fiscal: no pagues un año de representación si no la necesitas." },
    { title: "Pide la cita de la AIMA el primer día", body: "El visado de residencia dura 4 meses y en ese tiempo tienes que pedir la residencia. Pide la cita por el canal oficial el mismo día que entras y guarda capturas y justificantes: es tu prueba si la cita llega tarde." },
    { title: "Portugal parte el año, España no", body: "Portugal te considera residente desde el primer día de estancia. España no tiene año partido: si pasas más de 183 días aquí, eres residente todo el año. Mudarte en marzo te deja claramente fuera; mudarte en agosto te deja con doble residencia y el convenio decide." },
    { title: "El IFICI no es el NHR", body: "El IFICI (art. 58-A EBF) da el 20 % a rentas de actividades elegibles obtenidas en Portugal, en entidades concretas (startups certificadas, empresas que exportan ≥ 50 % con CAE del anexo II, I+D, universidades…). Un freelance con clientes extranjeros normalmente no encaja. Pregúntalo antes de decidir el país por el impuesto." },
    { title: "Inscríbete a tiempo o pierdes años", body: "La inscripción en el IFICI es hasta el 15 de enero del año siguiente a hacerte residente. Si te inscribes tarde, el régimen empieza el año de la inscripción y termina igual: pierdes los años de en medio. Ponlo en el calendario el día que llegues." },
  ],
};
