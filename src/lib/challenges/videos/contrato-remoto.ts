import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 37 · Lee tu contrato remoto con IA: EOR, contractor y las 9
//  cláusulas que debes revisar. Línea Professional · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Irene Sanz, diseñadora
//  de producto en Valencia, recibe dos ofertas de «Lumora Health Inc.», una
//  empresa ficticia de Delaware: 52.000 € brutos al año contratada en España
//  a través de un EOR, o 4.900 USD al mes como contractor. El contrato de
//  contractor que se revisa es el del kit (contrato-ejemplo-lumora.docx,
//  generado por scripts/challenges/contrato-remoto/build.py), con las
//  mismas cláusulas y los mismos problemas que salen en el vídeo.
//
//  Herramientas: Deel (dónde ves tu contrato y tu modalidad si tu empresa lo
//  usa), Claude con un Proyecto (revisión cláusula a cláusula, sin
//  asesoramiento legal) y Draftable (comparar la versión que firmas con la
//  revisada). Todo es informativo: el challenge insiste en consultar a una
//  persona profesional (abogacía laboralista o gestoría) antes de firmar.
// ══════════════════════════════════════════════════════════

export type Light = "rojo" | "ambar" | "verde";

export type Clause = {
  n: number;
  key: string;
  name: string;
  /** Lo que dice el contrato de ejemplo (en inglés, como suelen llegar). */
  quote: string;
  light: Light;
  /** Por qué importa, en una frase. */
  why: string;
  /** Lo habitual o lo que conviene pedir. */
  ask: string;
  /** La pregunta para RR. HH., en inglés. */
  q: string;
};

// Las 9 cláusulas del contrato de ejemplo, en el orden del kit.
export const CLAUSES: Clause[] = [
  {
    n: 1,
    key: "ip",
    name: "Propiedad intelectual",
    quote: "All Work Product and any inventions conceived during the Term, whether or not during working hours or using Company resources, shall be the sole property of Company.",
    light: "rojo",
    why: "Se queda también con lo que hagas fuera de horario y con tus medios: proyectos personales incluidos.",
    ask: "Limitarla a lo creado para Lumora y adjuntar una lista de trabajos previos excluidos (anexo «Prior Inventions»).",
    q: "Could we limit the IP assignment to work created for Lumora and attach a list of my prior work that stays mine?",
  },
  {
    n: 2,
    key: "nocompete",
    name: "No competencia y no captación",
    quote: "For 24 months after termination, Contractor shall not provide services to any company in the healthcare technology sector, worldwide.",
    light: "rojo",
    why: "Dos años sin trabajar en todo un sector y en todo el mundo, sin compensación. La no captación de 12 meses sí es habitual.",
    ask: "Quitarla o reducirla a competidores concretos y 6 meses, con compensación. La no captación puede quedarse.",
    q: "The 24-month worldwide non-compete would block my career. Can we remove it and keep only the 12-month non-solicitation?",
  },
  {
    n: 3,
    key: "termination",
    name: "Terminación y preaviso",
    quote: "Company may terminate this Agreement at any time without notice. Contractor shall provide sixty (60) days' written notice.",
    light: "rojo",
    why: "Asimetría total: ellos terminan hoy, tú avisas con dos meses.",
    ask: "Preaviso igual para las dos partes: 30 días, o el pago de esos 30 días.",
    q: "Could the notice period be mutual, 30 days for both parties, or 30 days' fees in lieu of notice?",
  },
  {
    n: 4,
    key: "payment",
    name: "Pago, moneda y comisiones",
    quote: "Fees of USD 4,900 per month, payable Net 45 by international wire. All bank and transfer fees shall be borne by Contractor.",
    light: "ambar",
    why: "45 días de espera y las comisiones SWIFT te tocan a ti. El riesgo de cambio también.",
    ask: "Net 15, pago a tus datos de cuenta en USD (ACH) o por Deel, y comisiones de envío a cargo de la empresa.",
    q: "Could invoices be paid Net 15, via ACH to my USD account details, with sending fees covered by Lumora?",
  },
  {
    n: 5,
    key: "hours",
    name: "Horario y zona horaria",
    quote: "Contractor shall be available Monday to Friday, 9:00 a.m. to 5:00 p.m. Eastern Time.",
    light: "ambar",
    why: "De 9 a 17 en Nueva York son de 15:00 a 23:00 en Valencia. Y un horario fijo es indicio de relación laboral.",
    ask: "Un solapamiento de 3 horas (15:00–18:00 en España) y el resto, asíncrono.",
    q: "Would a 3-hour overlap with Eastern Time (9:00–12:00 ET) work, with the rest of my hours asynchronous?",
  },
  {
    n: 6,
    key: "equipment",
    name: "Equipo y gastos",
    quote: "Contractor shall provide all equipment at its own cost and install Company's activity monitoring software.",
    light: "ambar",
    why: "El portátil, la conexión y el software corren de tu cuenta, y aceptas un programa de monitorización.",
    ask: "Equipo o un importe anual para equipo, y saber qué datos recoge el software y quién los ve.",
    q: "Is there an equipment budget? And which data does the monitoring software collect, and who can see it?",
  },
  {
    n: 7,
    key: "confidentiality",
    name: "Confidencialidad",
    quote: "Contractor shall keep Confidential Information secret during the Term and for five (5) years thereafter. Publicly available information is excluded.",
    light: "verde",
    why: "Duración concreta y excluye lo público: es una cláusula estándar.",
    ask: "Nada que pedir. Confirma que puedes enseñar trabajo anonimizado en tu portfolio.",
    q: "Can I show anonymised work samples in my portfolio, without any confidential data?",
  },
  {
    n: 8,
    key: "law",
    name: "Ley aplicable y jurisdicción",
    quote: "This Agreement is governed by the laws of the State of Delaware. Exclusive jurisdiction: courts of Delaware.",
    light: "ambar",
    why: "Reclamar algo supondría litigar en EE. UU. Habitual en contractors, pero caro para ti.",
    ask: "Arbitraje en línea o tribunales de tu país de residencia. Pídelo; si no cambia, súmalo al precio.",
    q: "Would Lumora accept online arbitration, or jurisdiction in Spain, for any dispute?",
  },
  {
    n: 9,
    key: "probation",
    name: "Periodo de prueba",
    quote: "The first ninety (90) days are a trial period during which Company may terminate immediately and no fees shall accrue for the final partial month.",
    light: "rojo",
    why: "Si terminan el día 20, ese mes no se paga. Trabajo sin cobrar.",
    ask: "Que se pague todo lo trabajado, siempre, hasta el último día.",
    q: "If the agreement ends during the trial period, could all days worked be paid, including the final partial month?",
  },
];

export const LIGHT_LABEL: Record<Light, string> = { rojo: "Rojo · negociar", ambar: "Ámbar · preguntar", verde: "Verde · correcto" };

/**
 * El caso inventado del comparador (pestaña Comparador del Excel). Los
 * resultados son los mismos que calcula la hoja: build.py los recalcula y
 * falla si no coinciden.
 */
export const CASE = {
  person: "Irene Sanz",
  role: "Diseñadora de producto",
  city: "Valencia",
  company: "Lumora Health Inc.",
  eorGross: 52000,
  workerSS: 0.065,
  usdMonth: 4900,
  rate: 0.9262,
  fx: 0.0031,
  cuota: 400,
  daysOff: 30,
  workDays: 250,
  costs: 1920,
  eorNet: 48620,
  contractorNet: 41057,
  breakEvenUsd: 5676,
} as const;

export const PROJECT_INSTRUCTIONS = `Eres mi asistente para LEER contratos de trabajo en remoto. No eres abogado ni das asesoramiento legal: me ayudas a entender, a detectar puntos que revisar y a preparar preguntas. Escribes en español de España, claro y sin jerga; citas el texto original en inglés entre comillas.

MI SITUACIÓN
- País de residencia y desde donde trabajo: [España, Valencia]
- Modalidad que me ofrecen: [contractor / empleo a través de EOR / empleo directo]
- Empresa y país: [Lumora Health Inc., Delaware, EE. UU. — ejemplo inventado]
- Lo que más me importa: [poder hacer proyectos propios, cobrar sin comisiones, horario compatible]

CÓMO REVISAS
1. Clasifica el contrato: ¿parece EOR, contractor o empleo directo? Señala indicios de relación laboral encubierta (horario fijo, exclusividad, dependencia de un jefe, herramientas de la empresa).
2. Revisa SIEMPRE estas 9 cláusulas, en este orden: propiedad intelectual, no competencia y no captación, terminación y preaviso, pago (importe, moneda, plazo, comisiones), horario y zona horaria, equipo y gastos, confidencialidad, ley aplicable y jurisdicción, periodo de prueba.
3. Para cada una: cita literal, semáforo (ROJO negociar / ÁMBAR preguntar / VERDE correcto), por qué importa en una frase, qué suele ser habitual y una pregunta educada en inglés para RR. HH.
4. Si una cláusula no aparece, dilo: «No encontrada», y explica qué riesgo tiene que falte.
5. Nunca inventes leyes, artículos ni cifras. Si algo depende de la ley de un país, dilo y recomiéndame consultar a una persona profesional.
6. Termina con una tabla resumen y las 3 preguntas más importantes.`;

export const PROMPT_REVIEW = `Te adjunto mi contrato (anonimizado). Haz la revisión completa según tus instrucciones.
Formato: una tabla con | Nº | Cláusula | Cita | Semáforo | Por qué importa | Pregunta para RR. HH. |
Después: 1) indicios de relación laboral encubierta, 2) cláusulas que faltan, 3) las 3 preguntas prioritarias.
Recuerda: es para entenderlo, no es asesoramiento legal.`;

export const PROMPT_EXPLAIN = `Explícame la cláusula [número o nombre] como si no supiera nada de derecho:
1) qué me obliga a hacer, en 2 frases;
2) un ejemplo concreto de cómo me afectaría dentro de un año;
3) cómo suele redactarse de forma más equilibrada (sin inventar leyes);
4) qué le preguntaría a una abogada laboralista sobre ella.`;

export const PROMPT_EMAIL = `Con las preguntas ROJAS y ÁMBAR de la revisión, escribe un email en inglés para [nombre], de RR. HH. de [empresa]:
- tono cordial y profesional; empieza agradeciendo la oferta y confirmando el interés;
- como máximo 5 preguntas, numeradas, de la más importante a la menos;
- cada pregunta propone una alternativa concreta (no solo «¿se puede cambiar?»);
- cierra pidiendo la versión actualizada del contrato y una llamada de 20 minutos;
- menos de 220 palabras. Sin disculpas ni frases de relleno.`;

export const ANONYMIZE = `Antes de subir el contrato a una IA, sustituye:
- Tu nombre, DNI/NIE/pasaporte, dirección y cuenta bancaria → [YO], [ID], [DIRECCIÓN], [IBAN]
- Nombres de personas de la empresa → [RRHH], [MANAGER]
- Datos de clientes o proyectos internos → [CLIENTE]
Deja: importes, plazos, monedas, países y el texto de cada cláusula.`;

export const EMAIL_TEMPLATE = `Subject: Contractor Agreement – a few questions before signing

Hi [Name],

Thank you again for the offer. I'm excited about joining [Company] and would like to sign soon. Before I do, I have a few questions about the agreement:

1. Non-compete (section [x]): the 24-month worldwide restriction would block my career. Could we remove it and keep the 12-month non-solicitation?
2. IP (section [x]): could we limit the assignment to work created for [Company] and attach a list of my prior work that stays mine?
3. Notice (section [x]): could the notice period be mutual, 30 days for both parties?
4. Trial period (section [x]): if the agreement ends during the trial, could all days worked be paid?
5. Payment (section [x]): could invoices be paid Net 15 via ACH to my USD account details, with sending fees covered by [Company]?

Could you send me the updated version, and would a 20-minute call this week work to go through it?

Best regards,
[Your name]`;

export const CONTRATO_TEMPLATE = `# Revisión de mi contrato remoto (45 MIN CHALLENGE · PRO)

Informativo: no es asesoramiento legal. Antes de firmar, consulta a una persona profesional (abogacía laboralista o gestoría).
Caso de EJEMPLO inventado: Irene Sanz y «Lumora Health Inc.». Cambia cada dato por los tuyos.
Archivos del kit: revision-contrato-remoto.xlsx, contrato-ejemplo-lumora.docx, guia-9-clausulas-contrato.docx,
prompts-revision-claude.md, email-preguntas-rrhh.md y chuleta-9-clausulas.png.

## 1. Mi modalidad
- [ ] EOR (empleo en España a través de una empresa que hace de empleadora legal)
- [ ] Contractor (autónomo/a que factura a la empresa)
- [ ] Empleo directo (la empresa tiene entidad en España y te contrata ella)
Indicios de relación laboral encubierta que veo (horario fijo, exclusividad, jefe directo, herramientas de la empresa):

## 2. Las 9 cláusulas
| Nº | Cláusula | Cita (sección) | Semáforo | Por qué importa | Qué pido |
|---|---|---|---|---|---|
${CLAUSES.map((c) => `| ${c.n} | ${c.name} |  |  |  |  |`).join("\n")}

## 3. Números (pestaña Comparador)
- Oferta de empleo (bruto anual):
- Oferta contractor (importe al mes) y tipo de cambio:
- Mi cuota de autónomos (simulador de la Seguridad Social):
- Días sin facturar y gastos propios:
- Resultado: ¿cuánto tendría que cobrar como contractor para quedarme igual?

## 4. Fechas (pestaña Fechas)
- Inicio:            Fin del periodo de prueba:
- Preaviso que doy:  Preaviso que me dan:

## 5. Email a RR. HH.
${EMAIL_TEMPLATE}

## 6. Antes de firmar
- [ ] Versión final comparada con la revisada (Draftable): solo cambia lo acordado.
- [ ] Revisión por una persona profesional si queda algún rojo.
- [ ] Copia firmada guardada en PDF, con la fecha en el nombre.

## Prompts

### Instrucciones del proyecto
${PROJECT_INSTRUCTIONS}

### Revisión completa
${PROMPT_REVIEW}

### Explicar una cláusula
${PROMPT_EXPLAIN}

### Email a RR. HH.
${PROMPT_EMAIL}
`;

export const VIDEO: VideoScript = {
  slug: "contrato-remoto",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO, de la línea Professional."],
        [3600, "Hoy lees tu contrato remoto con IA: qué modalidad es, qué cláusulas revisar y qué preguntar antes de firmar."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Sabes si tu oferta es EOR, contractor o empleo directo, y qué implica cada una."],
        [6000, "Tienes las nueve cláusulas revisadas, con un semáforo y la cita exacta del contrato."],
        [11500, "Sabes cuánto tendrías que cobrar como contractor para quedarte igual que con un empleo."],
        [16500, "Y un email listo para Recursos Humanos con tus cinco preguntas. Informativo: si hay rojos, lo revisa una profesional."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [3500, "Para ver tu contrato y tu modalidad: Deel, Remote u Oyster. Si tu empresa usa Deel, ahí está todo."],
        [10500, "Para leer el contrato: Claude, ChatGPT o Gemini. Gana Claude: lee contratos largos y cita el texto exacto."],
        [17000, "Y para comparar versiones antes de firmar: Draftable, gratis y sin registro."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre tres pestañas. Si tu empresa usa Deel, te habrá llegado una invitación: entra en app.deel.com."],
        [6500, "Claude, con tu cuenta gratuita. Crearemos un proyecto para tus contratos."],
        [11500, "Y Draftable, en su comparador online. Sin cuenta."],
        [15500, "Ninguna te cobra a ti: Deel y sus alternativas las paga la empresa que contrata."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos."],
        [3500, "La hoja de revisión: comparador, nueve cláusulas y fechas con fórmulas."],
        [8000, "Un contrato de ejemplo, inventado, con los problemas típicos, para practicar."],
        [12500, "La guía de las nueve cláusulas, los prompts, el email para Recursos Humanos y una chuleta de una página."],
      ],
    },
    {
      id: "tres-modelos",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "modelo",
      captions: [
        [0, "Primero, qué te están ofreciendo. Hay tres modelos."],
        [4000, "Empleo directo: la empresa tiene sociedad en España y te contrata ella, con nómina."],
        [9500, "EOR: una empresa como Deel es tu empleadora legal en España. Contrato español y nómina, aunque trabajes para otra empresa."],
        [17000, "Contractor: te das de alta como autónomo y facturas. Más libertad, menos protección."],
        [22500, "Mira la primera página: Employment Agreement o Contractor Agreement. Te toca: identifica el tuyo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "quien-paga",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La diferencia que más se nota es quién paga qué."],
        [3500, "Con EOR o empleo directo, la empresa paga su parte de Seguridad Social y a ti te descuentan la tuya en la nómina."],
        [10000, "Como contractor pagas tú la cuota de autónomos, sin vacaciones pagadas ni indemnización."],
        [16000, "Y ojo: si te tratan como empleada, con horario fijo y exclusividad, pero te contratan como contractor, puede ser un falso autónomo."],
      ],
    },
    {
      id: "comparador",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "compara",
      captions: [
        [0, "Ahora los números. Hoja de revisión, pestaña Comparador."],
        [4000, "La oferta EOR de Irene, nuestro caso inventado: cincuenta y dos mil euros brutos. Menos su cotización, cuarenta y ocho mil seiscientos veinte."],
        [10500, "La de contractor: cuatro mil novecientos dólares al mes, al tipo del día y con el coste del cambio."],
        [15500, "Menos treinta días sin facturar, la cuota y sus gastos: cuarenta y un mil cincuenta y siete. Siete mil y pico menos."],
        [21000, "Para quedar igual tendría que pedir cinco mil seiscientos setenta y seis dólares al mes. Te toca: pon tus números."],
      ],
    },
    {
      id: "privacidad",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Antes de subir nada a una IA, anonimiza el contrato."],
        [3500, "Tu nombre, tu documento, tu dirección y tu cuenta, entre corchetes. Los nombres de la empresa, también."],
        [9500, "Deja importes, plazos, monedas y el texto de cada cláusula: es lo que hay que leer."],
        [14500, "Y en Claude, Configuración, Privacidad: decide si tus chats pueden usarse para mejorar los modelos."],
      ],
    },
    {
      id: "claude-proyecto",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "En Claude: Proyectos, crear proyecto. Lo llamamos Contratos remotos."],
        [5000, "En las instrucciones pegamos las del kit: tu situación y cómo debe revisar."],
        [10500, "La primera regla: no es abogado ni da asesoramiento legal. Te ayuda a entender y a preguntar."],
        [16500, "Y siempre las mismas nueve cláusulas, en el mismo orden, con cita literal y semáforo."],
      ],
    },
    {
      id: "revision",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "revision",
      captions: [
        [0, "Subimos el contrato de ejemplo anonimizado y pegamos el prompt de revisión."],
        [5500, "Claude devuelve una tabla: cláusula, cita, semáforo, por qué importa y la pregunta."],
        [11500, "En el contrato de Lumora: cuatro rojos, cuatro ámbar y un verde."],
        [17000, "Y detecta indicios de falso autónomo: horario fijo de nueve a cinco y exclusividad."],
        [22500, "Te toca: anonimiza tu contrato, o usa el de ejemplo, y pide la revisión."],
      ],
    },
    {
      id: "clausula-ip",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Vamos a las rojas. Uno: propiedad intelectual."],
        [3500, "Dice: todo lo que inventes durante el contrato, dentro o fuera del horario, es de la empresa."],
        [9500, "Eso incluye tus proyectos personales del fin de semana."],
        [14000, "Lo razonable: solo lo creado para ellos, y un anexo con tus trabajos previos, que siguen siendo tuyos."],
      ],
    },
    {
      id: "clausula-nocompete",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Dos: no competencia. Veinticuatro meses, en todo el sector de tecnología sanitaria, en todo el mundo."],
        [7000, "Sin compensación. Es lo primero que hay que quitar."],
        [11500, "La no captación, no llevarte clientes ni equipo durante doce meses, sí es habitual."],
        [16500, "En un contrato laboral español, un pacto de no competencia exige compensación y tiene límites de duración."],
      ],
    },
    {
      id: "clausula-terminacion",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Tres y nueve van juntas: terminación y periodo de prueba."],
        [4000, "Ellos pueden terminar hoy mismo, sin preaviso. Tú tienes que avisar con sesenta días."],
        [9500, "Y si terminan durante la prueba, el último mes no se paga."],
        [14500, "Pide preaviso igual para las dos partes, treinta días, y que se pague cada día trabajado."],
      ],
    },
    {
      id: "clausula-pago",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Las ámbar. Cuatro: pago a cuarenta y cinco días, por transferencia internacional, con las comisiones a tu cargo."],
        [7000, "Pide quince días y pago a tus datos de cuenta en dólares, por ACH: llega sin comisiones SWIFT."],
        [13000, "Cinco: disponible de nueve a cinco, hora del Este. En Valencia, de tres de la tarde a once de la noche."],
        [18000, "Propón tres horas de solapamiento y el resto asíncrono."],
      ],
    },
    {
      id: "clausula-ley",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "clausulas",
      captions: [
        [0, "Seis: el equipo lo pagas tú y aceptas un software de monitorización. Pregunta qué datos recoge."],
        [6000, "Ocho: ley de Delaware y sus tribunales. Reclamar algo sería caro. Propón arbitraje en línea."],
        [11500, "Siete, confidencialidad: cinco años y excluye lo público. Esa está bien."],
        [16000, "Te toca: pide a Claude que te explique cada roja y apunta lo que quieres cambiar."],
      ],
    },
    {
      id: "fechas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pestaña Fechas. Ponemos la fecha de inicio: once de enero de dos mil veintisiete."],
        [5000, "La hoja suma los noventa días de prueba del contrato: termina el once de abril."],
        [10500, "Y el último día si avisas hoy: sesenta días después, si avisas tú; el mismo día, si avisan ellos."],
        [16000, "Verlo en fechas convence más que cualquier argumento en el email."],
      ],
    },
    {
      id: "preguntas",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "email",
      captions: [
        [0, "Ahora, el email. Pedimos a Claude que convierta los rojos y ámbar en cinco preguntas."],
        [5500, "Cada pregunta propone una alternativa concreta, no solo si se puede cambiar."],
        [11000, "Empieza agradeciendo la oferta y confirmando tu interés. Cierra pidiendo la versión nueva y una llamada."],
        [17000, "Menos de doscientas veinte palabras. Te toca: escribe y envía el tuyo."],
      ],
    },
    {
      id: "comparar-versiones",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "versiones",
      captions: [
        [0, "Llega la versión dos. No la leas entera: compárala."],
        [4000, "Draftable, comparador online. A la izquierda la versión uno, a la derecha la dos."],
        [9500, "En rojo lo que se quita, en verde lo que se añade. La no competencia, fuera. El preaviso, treinta días mutuos."],
        [15500, "Y una sorpresa: han alargado el plazo de pago. Por eso se compara siempre."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3000, "Firmar el mismo día por miedo a perder la oferta. Arreglo: pedir dos o tres días es normal."],
        [8500, "Subir el contrato con tus datos. Arreglo: anonimizar antes."],
        [13500, "Comparar solo el importe. Arreglo: el comparador, con cuota, días y cambio."],
        [18500, "Y tomar la IA como abogada. Arreglo: si hay rojos, consulta a una profesional."],
      ],
    },
    {
      id: "negociar",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "¿Qué se suele poder negociar? Más de lo que crees."],
        [4000, "Fácil: el plazo de pago, la moneda y quién paga las comisiones."],
        [9000, "Habitual: limitar la propiedad intelectual y quitar la no competencia."],
        [14000, "Más difícil: la ley aplicable. Si no cambia, súmalo al precio."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lista",
      captions: [
        [0, "Comprobación final. Tu modalidad, clara."],
        [4000, "Las nueve cláusulas con semáforo y cita, en la hoja."],
        [8500, "Tu número de equilibrio como contractor, calculado."],
        [12500, "El email enviado y la versión final comparada."],
        [16500, "Te toca: repasa la lista y decide si necesitas una revisión profesional."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: sabes qué firmas, qué cambiar y cuánto vale."],
        [5500, "Te llevas la hoja, el contrato de práctica, la guía, los prompts, el email y la chuleta."],
        [11000, "Siguiente challenge: cobra en dólares y pierde menos en el cambio."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "modelo",
      title: "Identifica tu modalidad",
      minutes: 3,
      steps: [
        "Abre tu contrato (o contrato-ejemplo-lumora.docx) y mira el título y la primera página: Employment Agreement, Contractor Agreement o el nombre de un EOR como empleador.",
        "Busca quién es «Employer» o «Client»: si te emplea una sociedad en España (propia o un EOR), es empleo; si eres «Contractor» y facturas, eres autónomo/a.",
        "Si tu empresa usa Deel: app.deel.com › abre tu contrato y mira su tipo.",
        "Marca tu modalidad en revision-contrato-remoto.xlsx › pestaña Comparador (celda C4).",
      ],
    },
    {
      id: "compara",
      title: "Calcula tu número de equilibrio",
      minutes: 5,
      steps: [
        "revision-contrato-remoto.xlsx › Comparador: rellena las celdas amarillas con tu oferta de empleo (bruto anual) y la de contractor (importe al mes).",
        "Tipo de cambio: el del día en wise.com/es/currency-converter/usd-to-eur-rate. Coste del cambio: el % que te cobre tu cuenta (lo ves en el challenge «Cobra en dólares»).",
        "Cuota de autónomos: la tuya, del simulador oficial de la Seguridad Social. Los 400 € de la hoja son un ejemplo.",
        "Mira la fila «Importe mensual de equilibrio»: lo que tendrías que cobrar como contractor para quedarte igual. Anótalo para la negociación.",
      ],
      links: [{ label: "Simulador de cuotas RETA (Seguridad Social)", url: "https://portal.seg-social.gob.es/wps/portal/importass/importass/tramites/simuladorRETAPublico/inicio/" }],
    },
    {
      id: "revision",
      title: "Monta el proyecto y pide la revisión",
      minutes: 7,
      steps: [
        "Anonimiza tu contrato con la lista de prompts-revision-claude.md (o usa contrato-ejemplo-lumora.docx tal cual).",
        "claude.ai › Proyectos › Crear proyecto › «Contratos remotos» › Instrucciones del proyecto: pega el texto de abajo con tus datos.",
        "En Configuración › Privacidad decide si permites que tus chats se usen para mejorar los modelos.",
        "Nuevo chat dentro del proyecto: adjunta el contrato y pega el prompt «Revisión completa» de prompts-revision-claude.md.",
        "Pasa el semáforo de cada cláusula a la pestaña Cláusulas de la hoja (columna E).",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "clausulas",
      title: "Entiende cada roja y decide qué pedir",
      minutes: 6,
      steps: [
        "Para cada cláusula roja o ámbar, pega en el mismo chat el prompt de abajo con su número.",
        "Contrasta con guia-9-clausulas-contrato.docx: qué es habitual y qué conviene pedir en cada una.",
        "En la pestaña Cláusulas, columna «Qué pido», escribe tu alternativa concreta (p. ej. «preaviso mutuo de 30 días»).",
        "Marca como «Imprescindible» un máximo de tres: las que no firmarías sin cambiar.",
      ],
      copy: { label: "Copiar prompt «Explica una cláusula»", text: PROMPT_EXPLAIN },
    },
    {
      id: "email",
      title: "Escribe y envía tus preguntas a RR. HH.",
      minutes: 4,
      steps: [
        "Pon tu fecha de inicio en la pestaña Fechas y comprueba el fin de la prueba y los preavisos.",
        "Pide el email con el prompt «Email a RR. HH.» de prompts-revision-claude.md, o adapta la plantilla de abajo (email-preguntas-rrhh.md).",
        "Revisa: máximo 5 preguntas, cada una con una alternativa, menos de 220 palabras.",
        "Envíalo desde tu correo y apunta la fecha en la pestaña Cláusulas (celda C17).",
      ],
      copy: { label: "Copiar plantilla del email", text: EMAIL_TEMPLATE },
    },
    {
      id: "versiones",
      title: "Compara la versión nueva antes de firmar",
      minutes: 2,
      steps: [
        "draftable.com/compare › sube la versión que revisaste a la izquierda y la nueva a la derecha › Compare.",
        "Revisa cada cambio en rojo y verde: ¿es lo que pediste? ¿Hay algo que no pediste?",
        "Sin Draftable: Google Docs › Herramientas › Comparar documentos.",
      ],
    },
    {
      id: "lista",
      title: "Repasa y decide",
      minutes: 3,
      steps: [
        "Comprueba en la hoja: modalidad marcada, 9 cláusulas con semáforo, importe de equilibrio y fechas.",
        "Si queda algún rojo, pide una revisión a una persona profesional (abogacía laboralista o gestoría) antes de firmar.",
        "Guarda la versión final firmada en PDF, con la fecha en el nombre.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Revisión de contrato remoto + email a RR. HH.",
  template: CONTRATO_TEMPLATE,
  filename: "revision-contrato-remoto.md",
  checklist: [
    { key: "modalidad", label: "Modalidad identificada", detail: "Sabes si es EOR, contractor o empleo directo, y quién paga la Seguridad Social, las vacaciones y la indemnización." },
    { key: "encubierta", label: "Indicios de falso autónomo", detail: "Si eres contractor: revisado si hay horario fijo, exclusividad o jefe directo." },
    { key: "numeros", label: "Importe de equilibrio", detail: "Comparador con tu cuota de autónomos, días sin facturar, gastos y coste del cambio." },
    { key: "anonimizado", label: "Contrato anonimizado", detail: "Sin nombre, documento, dirección ni cuenta antes de subirlo a la IA; privacidad revisada en Claude." },
    { key: "proyecto", label: "Proyecto de Claude", detail: "Instrucciones con tu situación, las 9 cláusulas en orden y la regla de no dar asesoramiento legal." },
    { key: "clausulas", label: "9 cláusulas con semáforo", detail: "Cita literal, semáforo, por qué importa y qué pides en cada una; máximo 3 imprescindibles." },
    { key: "fechas", label: "Fechas calculadas", detail: "Fin del periodo de prueba y preavisos de las dos partes." },
    { key: "email", label: "Email enviado", detail: "Máximo 5 preguntas con alternativa, en menos de 220 palabras." },
    { key: "versiones", label: "Versión final comparada", detail: "Draftable o Google Docs: solo cambia lo acordado." },
    { key: "profesional", label: "Revisión profesional", detail: "Si queda algún rojo, una abogada laboralista o tu gestoría lo revisa antes de firmar." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu contrato revisado cláusula a cláusula con semáforo, tu importe de equilibrio como contractor y tus preguntas enviadas a RR. HH.",
  template: "Hoja de revisión con comparador y fechas, contrato de práctica, guía de las 9 cláusulas, prompts para Claude, emails para RR. HH. y chuleta.",
  checklist: "Modalidad, falso autónomo, números, anonimizado, proyecto de IA, 9 cláusulas, fechas, email, versiones y revisión profesional.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Ver tu contrato y entender tu modalidad",
      pick: {
        name: "Deel",
        signup: "https://app.deel.com/login",
        why: "Si la empresa contrata con Deel, ahí ves tu contrato, su tipo (EOR o contractor), tus documentos y tus pagos.",
        plan: "Lo paga la empresa, no tú: contractors desde 49 $/persona/mes y EOR desde 599 $/persona/mes (precios publicados para empresas).",
      },
      reason: "La plataforma no la eliges tú: la elige la empresa. Si es Deel (ActiveXRemote es partner), tu contrato, su modalidad y tus pagos están en una sola cuenta desde la invitación. Remote y Oyster ofrecen lo mismo con precios de partida del mismo orden: si tu empresa usa una de ellas, el flujo del challenge es idéntico.",
      alternatives: [
        {
          name: "Remote",
          signup: "https://employ.remote.com/sign-in",
          why: "EOR y gestión de contractors; la persona contratada entra por invitación y ve su contrato y sus nóminas.",
          plan: "Lo paga la empresa: EOR desde 599 $/persona/mes (contrato anual); Contractor Management desde 29 $/persona/mes.",
        },
        {
          name: "Oyster",
          signup: "https://app.oysterhr.com/users/sign_in",
          why: "EOR y contractors con onboarding guiado; sin cargos extra por alta o terminación.",
          plan: "Lo paga la empresa: EOR 599 $/persona/mes (contrato anual); contractors 29 $/persona/mes tras 30 días gratis.",
        },
      ],
    },
    {
      job: "Leer el contrato con IA, cláusula a cláusula",
      pick: {
        name: "Claude",
        signup: "https://claude.ai/login",
        why: "Lee documentos largos y cita el texto exacto; los Proyectos guardan tus instrucciones para cada contrato que revises.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Aquí importa que la IA lea el contrato entero, cite literalmente la frase que te preocupa y no se invente leyes. Claude hace las tres cosas bien con documentos largos, y un Proyecto mantiene tus reglas (nueve cláusulas, semáforo, sin asesoramiento legal) para cada versión. ChatGPT y Gemini sirven con el mismo prompt: usa la que ya tengas si no quieres otra cuenta.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos también en el plan gratuito.",
          plan: "Gratis. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Lee PDF desde Google Drive y los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Pro: 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Comparar la versión que firmas con la que revisaste",
      pick: {
        name: "Draftable",
        signup: "https://www.draftable.com/compare",
        why: "Comparador online gratis y sin registro: Word contra PDF, cambios en rojo y verde lado a lado.",
        plan: "Online: gratis, sin registro. Draftable Desktop: prueba gratis y licencias de pago.",
      },
      reason: "La segunda versión casi nunca trae solo lo que pediste. Draftable compara Word con PDF (lo habitual: tú revisas un Word y te mandan un PDF) sin crear cuenta. Diffchecker hace lo mismo con límites mensuales en el plan gratuito; Google Docs compara dos documentos gratis, pero antes hay que convertir el PDF.",
      alternatives: [
        {
          name: "Diffchecker",
          signup: "https://www.diffchecker.com/word-pdf-compare/",
          why: "Compara PDF y Word en el navegador; plan gratuito con algunas funciones limitadas al mes.",
          plan: "Basic gratis. Pro + Desktop: 15 $/usuario/mes.",
        },
        {
          name: "Google Docs",
          signup: "https://docs.google.com/document/create",
          why: "Herramientas › Comparar documentos: marca los cambios como sugerencias.",
          plan: "Gratis con cuenta de Google.",
        },
      ],
    },
  ],
  files: [
    { file: "revision-contrato-remoto.xlsx", label: "Hoja de revisión (Excel / Google Sheets)", description: "Cinco pestañas: Instrucciones, Comparador (empleo frente a contractor con cuota, días sin facturar, gastos y cambio, y tu importe de equilibrio), Cláusulas (las 9 con semáforo y recuento), Fechas (fin de la prueba y preavisos con FECHA.MES) y Fuentes. Caso de ejemplo inventado; rellena lo amarillo." },
    { file: "contrato-ejemplo-lumora.docx", label: "Contrato de práctica (inventado)", description: "Independent Contractor Agreement ficticio, en inglés, con las 9 cláusulas y los problemas típicos: no competencia mundial, PI sin límites, preaviso asimétrico, prueba sin pagar, Net 45 por SWIFT y horario de la costa Este." },
    { file: "guia-9-clausulas-contrato.docx", label: "Guía: EOR, contractor y las 9 cláusulas", description: "Quién paga qué en cada modalidad, indicios de falso autónomo y, por cláusula, qué buscar, señales rojas, qué es habitual pedir y referencias públicas (Estatuto de los Trabajadores, Ley de trabajo a distancia, Ley de Propiedad Intelectual, Reglamento Roma I). Informativa." },
    { file: "prompts-revision-claude.md", label: "Instrucciones y prompts para Claude", description: "Cómo anonimizar, las instrucciones del proyecto y 5 prompts: revisión completa, explicar una cláusula, indicios de falso autónomo, email a RR. HH. y comparar dos versiones." },
    { file: "email-preguntas-rrhh.md", label: "Emails para RR. HH. (inglés y español)", description: "Tres plantillas: preguntas antes de firmar, respuesta a una versión nueva y aceptación con condiciones, más frases para pedir tiempo." },
    { file: "chuleta-9-clausulas.png", label: "Chuleta de una página", description: "Las 9 cláusulas con la señal roja y lo que conviene pedir en cada una, para tenerla al lado mientras lees." },
  ],
  tricks: [
    { title: "Pasa el horario a tu hora antes de nada", body: "«9 a.m. to 5 p.m. Eastern Time» son las 15:00–23:00 en España casi todo el año, y las 14:00–22:00 las semanas de marzo y de finales de octubre en que un lado ya ha cambiado de hora y el otro no. Propón un solapamiento de 3 horas: 9:00–12:00 ET son 15:00–18:00 en Valencia." },
    { title: "Rellena el anexo de trabajos previos", body: "Las cláusulas de PI de EE. UU. suelen traer un anexo «Prior Inventions». Si lo dejas vacío, lo que ya tenías puede quedar en duda. Apunta tus proyectos, plantillas y librerías propias antes de firmar." },
    { title: "Pide ACH, no SWIFT", body: "Si te pagan desde EE. UU., da datos de cuenta en USD locales (Wise los da gratis): un pago ACH llega sin comisión de recepción, frente a los 6,11 USD por pago de una transferencia wire o SWIFT en Wise y las comisiones intermediarias de un SWIFT a tu banco." },
    { title: "Los indicios de falso autónomo son también tu argumento", body: "Horario fijo, exclusividad, jefe directo, email y equipo de la empresa son indicios de relación laboral. Si te ofrecen ser contractor con todo eso, pregunta por la opción EOR: la empresa asume un riesgo y tú tienes un argumento." },
    { title: "En un contrato laboral español, la no competencia se paga", body: "El Estatuto de los Trabajadores (art. 21.2) solo admite el pacto de no competencia posterior al contrato con interés industrial o comercial efectivo y compensación adecuada, y lo limita a 2 años para técnicos y 6 meses para el resto. Si tu oferta es EOR en España y no hay compensación, pregúntalo." },
    { title: "La ley elegida no borra la tuya (si eres empleada)", body: "Con contrato laboral, el Reglamento Roma I (art. 8) impide que la ley elegida te quite la protección de las normas imperativas del país donde trabajas habitualmente. Como contractor esa protección no existe: por eso la ley aplicable pesa más." },
    { title: "Compara siempre la versión dos", body: "No releas el contrato entero: Draftable marca cada cambio. Es habitual que la versión nueva arregle lo que pediste y toque otra cosa (un plazo, una cifra, una definición)." },
    { title: "Pedir tiempo no hace perder ofertas", body: "«I'd like to review the agreement carefully; could I get back to you by Thursday?» es una frase normal en cualquier proceso. Dos o tres días laborables para revisar es razonable." },
  ],
};
