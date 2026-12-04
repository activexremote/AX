import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 36 · Negocia tu oferta remota: contraoferta con datos y guion
//  palabra por palabra. Versión PRO (línea Remote Professional).
//
//  El caso que se construye en pantalla es INVENTADO: Dani Ortega, product
//  manager en Valencia (la misma persona ficticia del challenge 35), recibe
//  la oferta de Quillfern (fintech ficticia de Dublín, contrato vía EOR en
//  España) y otra de Brightmoss (SaaS ficticia de Berlín, como contractor).
//  Cobalto Pagos, su empresa actual, también es inventada. Los números son
//  los mismos que en el comparador del kit (scripts/challenges/negocia-oferta/
//  build.py), que los calcula con fórmulas.
//
//  Datos de mercado reales, con fecha y fuente (cambian cada semana):
//  Levels.fyi, Product Manager en España, mediana de compensación total
//  82.396 € (p25 62.853 €, p75 106.291 €, p90 136.205 €; 87 sueldos;
//  actualizado el 3 dic. 2026). Indeed, Product Manager en España, media
//  48.970 € (404 sueldos; actualizado el 29 nov. 2026).
//
//  Nada de esto es asesoramiento legal ni fiscal.
// ══════════════════════════════════════════════════════════

export const MARKET = {
  levels: { p25: 62853, p50: 82396, p75: 106291, p90: 136205, n: 87, date: "3 dic. 2026" },
  indeed: { avg: 48970, n: 404, date: "29 nov. 2026" },
} as const;

/** Los tres números de Dani (pestaña Contraoferta del comparador). */
export const NUMBERS = { walk: 74000, target: 80000, margin: 0.055, anchor: 84500 } as const;

export const SCRIPT_EXPECTATIONS = `1 · Primera vez (llamada con selección):
"I'd like to understand the full scope and the full package first. Could you share the range you've budgeted for this role?"

2 · Si insisten:
"I'm sure we can find a number that works if this is the right fit. What's the range for the role?"

3 · Si no hay forma de evitarlo (da un rango cuyo mínimo es tu ancla, no tu objetivo):
"Based on market data for senior product roles at remote-first companies in Europe, I'm looking at eighty-four to ninety-two thousand euros in base, depending on the full package."

4 · Si preguntan tu sueldo actual:
"I'd prefer to keep my current salary private and focus on the value of this role. My expectations are based on market data for this position."

5 · Formulario con campo obligatorio: escribe tu ancla (84.500), nunca tu sueldo actual.`;

export const EMAIL_COUNTER = `Subject: Senior Product Manager offer – next steps

Hi Maya,

Thank you again for the offer. I'm really excited about joining Quillfern and about the async culture you described.

Before I sign, I'd like to discuss the compensation. Based on the scope of the role (owning payments for the EU market) and market data for senior product managers at remote-first fintechs in Europe, I was expecting a base salary of €84,500.

I'd also like to confirm a few details of the package:
- Equity: number of options, strike price, vesting schedule and what percentage of fully diluted shares they represent.
- A salary review at six months, in writing, with clear criteria.
- The learning budget and the home-office stipend.

If we can get closer to that number, I'm ready to move forward quickly. Would you have 20 minutes on Thursday or Friday to talk it through?

Best,
Dani`;

export const CALL_SCRIPT = `1 · ABRE (entusiasmo, no disculpas)
"Thank you for making time. I'm really excited about the role and I want to make this work."

2 · PIDE (una cifra precisa y una razón)
"Based on the scope of the role and market data for senior product managers in Europe, I was expecting a base of eighty-four thousand five hundred euros."

3 · CALLA (cuenta hasta siete; no rellenes el silencio)

4 · SI DICEN «ESTÁ POR ENCIMA DE NUESTRA BANDA»
"I understand. How much flexibility do you have on the base? And if the base is fixed, could we look at a sign-on bonus, more equity or a salary review at six months, in writing?"

5 · CIERRA CON CONDICIÓN (sólo si es verdad)
"If we can get to eighty thousand base with a three-thousand-euro sign-on bonus, I'm ready to sign this week."

6 · POR ESCRITO
"That's great. Could you send me the updated offer in writing, so I can review it today?"`;

export const OBJECTIONS = [
  ["That's above our band.", "I understand. What's the top of the band? And beyond base, where do you have flexibility: sign-on, equity or an early review?"],
  ["We don't negotiate.", "I appreciate the transparency. Then could we look at the non-salary parts: start date, learning budget, equipment or a six-month review?"],
  ["This is our best offer.", "Thank you. Could you give me until Friday to think it through? I want to give you a considered yes."],
  ["What's your current salary?", "I'd prefer to keep it private and focus on the value of this role. My expectations are based on market data."],
  ["Other candidates accepted this range.", "That makes sense. My number reflects the scope we discussed and my experience launching payments in two new markets."],
  ["We need an answer by tomorrow.", "I'm very excited. I'm finishing another process; could I have until Friday? Is there a specific reason for the deadline?"],
] as const;

export const EXPLODING = `CUANDO TE DAN 24–48 HORAS
"Thank you, I'm very excited about this. I'm in the final stage with another company and I want to give you a considered yes. Could I have until Friday the eleventh to reply? Is there a specific reason for the deadline?"

PARA ACELERAR A LA OTRA EMPRESA
"I've received an offer with a deadline of Friday the eleventh. You're my first choice, so I wanted to let you know. Is there any way to speed up the next steps?"

SI NO HAY PRÓRROGA
Decide con el comparador, no con la prisa. Si la respuesta es sí, pide antes el contrato por escrito.`;

export const CLAUDE_PROJECT = `Eres mi coach de negociación salarial para empleo remoto internacional. Me hablas en español de España y escribes en inglés los textos que voy a enviar o decir.

MIS DATOS (no los cambies ni inventes otros)
- Puesto y empresa: [Senior Product Manager · Quillfern]
- Oferta actual: [base 72.000 €, bonus objetivo 8 %, 3.000 opciones, 100 €/mes de teletrabajo, 1.000 €/año de formación, 25 días de vacaciones]
- Mi mínimo (walk-away): [74.000 €] · Mi objetivo: [80.000 €] · Mi ancla: [84.500 €]
- Datos de mercado con fuente: [Levels.fyi · PM España · mediana 82.396 € (3 dic. 2026)]
- Otras ofertas o procesos: [Brightmoss, contractor, 85.000 €/año]

REGLAS
1. Nunca inventes datos de mercado, cifras ni políticas de la empresa. Si falta algo, escribe [CORCHETES] y dime dónde buscarlo.
2. Nunca propongas una cifra por debajo de mi mínimo.
3. Tono: cálido, seguro y breve. Nada de disculpas ni de «I know it's a lot».
4. Cada vez que me propongas pedir algo, dime qué ofrezco a cambio (compromiso de firma, fecha de incorporación…).
5. Si te pido un email, máximo 180 palabras, una sola cifra y una pregunta para cerrar.
6. Recuérdame pedirlo todo por escrito.
7. No es asesoramiento legal ni fiscal: si sale un tema de contrato o impuestos, dime que lo consulte con un profesional.`;

export const PROMPT_OFFER = `Te pego la carta de oferta (o el email con la oferta):
[PEGA LA OFERTA]

1. Haz una tabla con cada componente: base, bonus (objetivo y de qué depende), equity (número, tipo, precio de ejercicio, vesting, cliff, ventana de ejercicio al salir), beneficios, teletrabajo, equipo, formación, vacaciones, horario y zona horaria, entidad que me contrata (¿EOR, empresa propia, contractor?), moneda, periodo de prueba y preaviso.
2. Marca en rojo lo que FALTA o es ambiguo.
3. Escribe en inglés las 8 preguntas que tengo que hacer a RR. HH. antes de firmar, ordenadas por impacto en dinero.
4. Dime qué 3 palancas, además del sueldo, tienen más probabilidad de mejorar según el tipo de empresa.`;

export const PROMPT_ROLEPLAY = `Ahora haz de recruiter de [Quillfern] en una llamada para negociar mi oferta. Hablas en inglés.
- Empieza tú: "Hi Dani, thanks for your email. Let's talk about the offer."
- Resiste de verdad. Usa, en este orden y según lo que yo diga: "That's above our band", "We don't usually negotiate base", "What's your current salary?" y "We'd need an answer by tomorrow".
- Después de cada respuesta mía, para y dame en español: nota de 1 a 5, qué ha funcionado y una frase mejor, palabra por palabra.
- Si cedo por debajo de mi mínimo, para la simulación y avísame.
Cuando diga «fin», resume las 3 frases que mejor me han funcionado.`;

export const TOTAL_COMP = [
  ["Base", "Bruto anual, moneda y día de pago. ¿Revisión anual? ¿Cuándo es la próxima?"],
  ["Bonus", "Objetivo en %, de qué depende y cuánto se pagó de media el año pasado."],
  ["Equity", "Número de opciones o RSU, precio de ejercicio, vesting (4 años y cliff de 1 es lo habitual), % totalmente diluido y ventana de ejercicio si te vas."],
  ["Bono de firma", "Importe y si hay que devolverlo si te vas antes de X meses."],
  ["Equipo y teletrabajo", "Portátil y monitor, presupuesto inicial y mensual para el puesto en casa, coworking."],
  ["Formación", "Presupuesto anual, conferencias y si caduca."],
  ["Vacaciones", "Días al año (laborables o naturales), festivos de qué país y si hay cierre de empresa."],
  ["Horario y zona horaria", "Horas de solape obligatorias, reuniones fuera de tu franja y guardias."],
  ["Entidad y contrato", "¿Te contrata la empresa, un EOR o eres contractor? Periodo de prueba, preaviso y legislación aplicable."],
] as const;

export const NEGOCIA_TEMPLATE = `# Negocia tu oferta remota · Tu guion (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega (product manager, Valencia) negocia con Quillfern (fintech ficticia, Dublín) y compara con Brightmoss (SaaS ficticia, Berlín). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: comparador-ofertas.xlsx, guion-negociacion.docx, email-contraoferta.md,
prompts-claude-negociacion.md, checklist-compensacion-total.csv y tarjeta-llamada.png.
Aviso: no es asesoramiento legal ni fiscal. Las cifras de mercado son públicas, con su fecha, y cambian.

## 1. Tus tres números
- Mínimo (walk-away): por debajo, dices que no. Ejemplo: 74.000 €.
- Objetivo: lo que de verdad quieres. Ejemplo: 80.000 €.
- Ancla: objetivo + 5–6 %, al menos la mediana del mercado, redondeado a 500 € (cifra precisa). Ejemplo: 84.500 €.
Fórmula de la hoja: =MULTIPLO.SUPERIOR(MAX(Objetivo*(1+Margen);Mediana);500)

## 2. Datos de mercado (con fuente y fecha)
- Levels.fyi · Product Manager · España: mediana ${MARKET.levels.p50.toLocaleString("es-ES")} € de compensación total (p75 ${MARKET.levels.p75.toLocaleString("es-ES")} €; ${MARKET.levels.n} sueldos; ${MARKET.levels.date}). Sobre todo empresas tecnológicas.
- Indeed · Product Manager · España: media ${MARKET.indeed.avg.toLocaleString("es-ES")} € (${MARKET.indeed.n} sueldos; ${MARKET.indeed.date}). Mercado local general.
- Dos fuentes, dos poblaciones: compárate con la que se parece a la empresa que te contrata.

## 3. «What are your salary expectations?»
${SCRIPT_EXPECTATIONS}

## 4. Compensación total: qué preguntar
${TOTAL_COMP.map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## 5. Email de contraoferta
${EMAIL_COUNTER}

## 6. La llamada, palabra por palabra
${CALL_SCRIPT}

## 7. Objeciones
${OBJECTIONS.map(([a, b]) => `- «${a}» → ${b}`).join("\n")}

## 8. Ofertas que caducan
${EXPLODING}

## Prompts para Claude

### Instrucciones del proyecto
${CLAUDE_PROJECT}

### Revisar la oferta
${PROMPT_OFFER}

### Ensayar la llamada
${PROMPT_ROLEPLAY}
`;

export const VIDEO: VideoScript = {
  slug: "negocia-oferta",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy conviertes una oferta remota en una contraoferta con datos, y la negocias con un guion palabra por palabra."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Tres números claros: tu mínimo, tu objetivo y tu ancla, con datos públicos."],
        [5500, "Un comparador que suma todo: sueldo, bonus, equity, vacaciones y hasta las horas fuera de tu franja."],
        [11000, "Un email de contraoferta listo para enviar y el guion de la llamada."],
        [16500, "En el ejemplo, la oferta pasa de setenta y dos mil a ochenta mil de base, más bono de firma y una revisión a los seis meses."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4000, "Para tu ancla: Levels.fyi, Indeed Salarios u ofertas con rango publicado."],
        [9000, "Gana Levels.fyi: compensación total, por puesto y país, con percentiles y fecha."],
        [14000, "Para ver la empresa concreta: Glassdoor, frente a Blind o Welcome to the Jungle."],
        [19500, "Y para preparar el email y ensayar la llamada, Claude con un proyecto que conoce tus números."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas cuatro pestañas."],
        [3000, "Levels.fyi, en la página de tu puesto y tu país. Se consulta gratis."],
        [7500, "Glassdoor, con tu cuenta: puede pedirte que aportes un dato para verlo todo."],
        [12000, "Indeed Salarios, para el mercado local. Y Claude, gratis, para el proyecto."],
        [16500, "Ten a mano la oferta por escrito. Sin papel, no hay negociación."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Seis archivos."],
        [3500, "El comparador de ofertas, con fórmulas, y el guion completo de la negociación."],
        [9000, "El email de contraoferta y los prompts para Claude."],
        [13500, "La lista de compensación total, para no olvidar nada, y una tarjeta para tener delante en la llamada."],
      ],
    },
    {
      id: "tres-numeros",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "numeros",
      captions: [
        [0, "Antes de mirar el mercado, fija tus tres números. Pestaña Contraoferta."],
        [4500, "Tu mínimo: por debajo, dices que no. Sale de tus gastos y de tu sueldo actual. Dani: setenta y cuatro mil."],
        [10500, "Tu objetivo: lo que de verdad quieres. Ochenta mil."],
        [15000, "Y tu ancla, la cifra que dirás en voz alta. La calcula la hoja cuando tengas el mercado."],
        [20000, "Te toca: escribe tu mínimo y tu objetivo, y no los compartas con nadie."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "levels",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Levels.fyi. Buscamos el puesto, Product Manager, y la ubicación, España."],
        [5500, "Mediana de compensación total: ochenta y dos mil trescientos noventa y seis euros."],
        [11000, "Percentil setenta y cinco: ciento seis mil. Son ochenta y siete sueldos, actualizados ayer."],
        [16500, "Ojo: es compensación total. Incluye bonus y acciones, no sólo la base."],
        [21000, "Apunta el número, la fuente y la fecha. Sin fecha, un dato no sirve."],
      ],
    },
    {
      id: "fuentes",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora Indeed, mismo puesto y país: cuarenta y ocho mil novecientos setenta de media."],
        [5000, "¿Quién miente? Nadie. Son dos poblaciones: empresas tecnológicas frente a todo el mercado local."],
        [11000, "Compárate con la que se parece a quien te contrata. Quillfern es una tecnológica internacional."],
        [16000, "Y el truco: busca ofertas de la misma empresa publicadas en estados de EE. UU. que obligan a poner el rango."],
        [20500, "Colorado, California, Nueva York o Washington. Es la banda real de la empresa."],
      ],
    },
    {
      id: "ancla",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "mercado",
      captions: [
        [0, "Con el mercado, la hoja calcula tu ancla: tu objetivo más un cinco y medio por ciento, y nunca por debajo de la mediana."],
        [7000, "Redondea a quinientos. Ochenta y cuatro mil quinientos, no ochenta y cinco mil."],
        [12000, "Una cifra precisa suena a cálculo, no a deseo. Se discute menos."],
        [17000, "Entre el ancla y tu objetivo queda tu margen para ceder."],
        [20000, "Te toca: busca tu puesto en dos fuentes, apunta la fecha y deja que la hoja calcule tu ancla."],
      ],
    },
    {
      id: "primer-numero",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La pregunta llega pronto: «What are your salary expectations?». Quien dice el primer número, pierde margen."],
        [6000, "Primera vez: pide el rango. «Could you share the range you've budgeted for this role?»."],
        [12000, "Si insisten: «I'm sure we can find a number that works if this is the right fit»."],
        [17500, "Si no hay salida, da un rango cuyo mínimo es tu ancla, no tu objetivo."],
        [22000, "Ochenta y cuatro a noventa y dos mil. Si te dicen que sí al mínimo, ya estás por encima de tu objetivo."],
      ],
    },
    {
      id: "historial",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "guion-expectativas",
      captions: [
        [0, "Y si preguntan tu sueldo actual, no lo des. Tu sueldo actual no es el valor de este puesto."],
        [5500, "«I'd prefer to keep my current salary private and focus on the value of this role»."],
        [10500, "La directiva europea de transparencia retributiva prohíbe que pregunten por tu historial salarial."],
        [15000, "Comprueba cómo se aplica en tu país: el plazo para incorporarla acabó en junio de dos mil veintiséis."],
        [18500, "Te toca: copia tus guiones y dilos en voz alta."],
      ],
    },
    {
      id: "total-comp",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Llega la oferta. No mires sólo la base: es una parte del paquete."],
        [4500, "Bonus del ocho por ciento. Tres mil opciones sobre acciones."],
        [9500, "Cien euros al mes para el teletrabajo, mil de formación y veinticinco días de vacaciones."],
        [14500, "Y lo que no sale en el email: horario, zona horaria y quién te contrata."],
        [19000, "Quillfern contrata en España con un EOR. Es un contrato laboral español, no eres contractor."],
      ],
    },
    {
      id: "equity",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Las opciones sobre acciones valen lo que preguntas. Cinco preguntas."],
        [4500, "Cuántas, a qué precio de ejercicio y qué porcentaje del total diluido representan."],
        [10000, "El vesting: cuatro años con un año de cliff es lo habitual. Si te vas antes del año, cero."],
        [15000, "Y cuánto tiempo tienes para ejercerlas si te vas. A veces, sólo noventa días."],
        [19000, "En la hoja, las valoramos con un descuento por riesgo del cincuenta por ciento. Es una startup."],
      ],
    },
    {
      id: "comparador",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "comparador",
      captions: [
        [0, "Pestaña Ofertas. Una columna por oferta, y lo amarillo se rellena."],
        [5000, "Quillfern: setenta y dos mil de base, pero ochenta y dos mil quinientos cuarenta de valor total."],
        [11000, "Brightmoss paga ochenta y cinco mil como contractor. Parece mejor."],
        [15500, "Pero sin vacaciones pagadas, con tres horas a la semana fuera de tu franja y tus costes de autónomo, se queda en sesenta y cinco mil."],
        [21500, "La cifra más alta era la peor oferta. Te toca: rellena tu comparador."],
      ],
    },
    {
      id: "claude-carta",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, Claude. Un proyecto: Negociación Quillfern, con tus tres números en las instrucciones."],
        [5500, "La regla más importante: nunca inventar datos ni proponer nada por debajo de tu mínimo."],
        [10500, "Pegamos la oferta y pedimos la tabla de componentes y lo que falta."],
        [15500, "Faltan el vesting, la ventana de ejercicio y la fecha de revisión salarial."],
        [19500, "Y ocho preguntas para RR. HH., ordenadas por dinero."],
      ],
    },
    {
      id: "email",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "email",
      captions: [
        [0, "El email de contraoferta. Primero, gracias y entusiasmo. De verdad."],
        [5000, "Después, una sola cifra, con su razón: el alcance del puesto y los datos de mercado."],
        [11000, "Las dudas del paquete, en una lista. Y una revisión a los seis meses, por escrito."],
        [16000, "Cierra con una propuesta de llamada de veinte minutos. Negociar es mejor hablando."],
        [21000, "Te toca: escribe tu email con Claude, revísalo y déjalo en borrador."],
      ],
    },
    {
      id: "llamada",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "La llamada tiene seis pasos. Abre con entusiasmo, no con disculpas."],
        [5000, "Pide: una cifra precisa y una razón. Ochenta y cuatro mil quinientos."],
        [10000, "Y calla. Cuenta hasta siete. Quien rellena el silencio, cede."],
        [16000, "Si no llega la base, pide otras palancas: bono de firma, más equity o la revisión a seis meses."],
        [21500, "Cierra con una condición: si llegamos a esto, firmo esta semana. Y pídelo por escrito."],
      ],
    },
    {
      id: "objeciones",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "llamada",
      captions: [
        [0, "Ensaya con Claude haciendo de recruiter. Que resista de verdad."],
        [5000, "«That's above our band». Tu respuesta: ¿cuál es el máximo de la banda, y dónde hay flexibilidad?"],
        [11000, "«We don't negotiate». Entonces, lo que no es sueldo: fecha, formación, equipo o revisión."],
        [16000, "Después de cada respuesta, una nota y una frase mejor."],
        [19500, "Te toca: haz la simulación dos veces y quédate con tus tres mejores frases."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "exploding",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Una oferta que caduca en veinticuatro horas es presión, no una regla."],
        [4500, "Pide hasta el viernes y pregunta por qué hay plazo. Casi siempre hay margen."],
        [10000, "Y usa la oferta para acelerar a la otra empresa: eres su primera opción, pero tienes fecha."],
        [15500, "Si no hay prórroga, decide con el comparador, no con la prisa."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3000, "Dar el primer número. Arreglo: pide el rango."],
        [8000, "Mirar sólo la base. Arreglo: compensación total en el comparador."],
        [13000, "Aceptar en la misma llamada. Arreglo: gracias, y lo pides por escrito."],
        [18000, "Y negociar por chat. Arreglo: el email abre, la llamada cierra."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "cierre",
      captions: [
        [0, "El resultado del ejemplo, por escrito."],
        [4000, "Base de ochenta mil: más ocho mil. Bono de firma de tres mil. Cuatro mil opciones."],
        [9500, "Mil quinientos de formación y la revisión a los seis meses, con criterios."],
        [14000, "Valor total del primer año: noventa y cinco mil cuatrocientos once euros."],
        [17500, "Te toca: repasa la lista y prepara tu llamada."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tres números, un comparador, el email y el guion de la llamada."],
        [5500, "Te llevas el comparador, el guion, el email, los prompts, la lista y la tarjeta."],
        [11000, "Siguiente challenge: lee tu contrato remoto con IA."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "numeros",
      title: "Fija tu mínimo y tu objetivo",
      minutes: 4,
      steps: [
        "Abre comparador-ofertas.xlsx › pestaña Contraoferta.",
        "Mínimo (C5): la cifra por debajo de la cual dices que no. Piensa en tus gastos, tu sueldo actual y lo que te cuesta cambiar.",
        "Objetivo (C6): lo que de verdad quieres. Margen para el ancla (C7): deja 5,5 % si no sabes cuál poner.",
        "No compartas el mínimo ni el objetivo con nadie de la empresa. Sólo dirás el ancla.",
      ],
    },
    {
      id: "mercado",
      title: "Busca tu mercado y calcula tu ancla",
      minutes: 5,
      steps: [
        "levels.fyi › busca tu puesto › Locations › tu país. Apunta mediana, p25, p75, número de sueldos y fecha en la pestaña Mercado.",
        "es.indeed.com/career/salaries › tu puesto: apunta la media y la fecha. Si existe, mira también Glassdoor para tu empresa.",
        "Busca en LinkedIn Empleos ofertas de la misma empresa en Colorado, California, Nueva York o Washington: suelen llevar el rango publicado.",
        "Elige en Mercado › C12 qué mediana usar (la población que se parece a tu empresa). La pestaña Contraoferta calcula el ancla.",
      ],
      links: [
        { label: "Levels.fyi · Product Manager · España", url: "https://www.levels.fyi/t/product-manager/locations/spain" },
        { label: "Indeed · Product Manager · España", url: "https://es.indeed.com/career/product-manager/salaries" },
      ],
    },
    {
      id: "guion-expectativas",
      title: "Prepara tus respuestas a «salary expectations»",
      minutes: 3,
      steps: [
        "Copia los guiones de abajo en guion-negociacion.docx › apartado 3 y cambia el rango por el tuyo (mínimo = tu ancla).",
        "Dilos en voz alta dos veces cada uno. Si puedes, grábate.",
        "Si un formulario te obliga a poner una cifra, escribe tu ancla, nunca tu sueldo actual.",
      ],
      copy: { label: "Copiar guiones de expectativas", text: SCRIPT_EXPECTATIONS },
    },
    {
      id: "comparador",
      title: "Compara tus ofertas con el valor total",
      minutes: 6,
      steps: [
        "comparador-ofertas.xlsx › pestaña Ofertas: una columna por oferta (y tu empleo actual). Rellena el bloque amarillo de las filas 21–35.",
        "Equity: número de opciones, precio de ejercicio, valor de referencia por acción, años de vesting y descuento por riesgo (50 % en una startup si no sabes más).",
        "Horario: horas a la semana fuera de tu franja. Contractor: tus costes anuales (cuota, gestoría, seguro). Confírmalos con tu gestoría.",
        "Mira la fila «Valor total año 1» y el ranking. Usa checklist-compensacion-total.csv para lo que la oferta no dice.",
      ],
    },
    {
      id: "email",
      title: "Escribe tu email de contraoferta",
      minutes: 5,
      steps: [
        "claude.ai › Proyectos › Crear proyecto «Negociación [empresa]» › Instrucciones: pega las de prompts-claude-negociacion.md con tus números.",
        "Nuevo chat en el proyecto: pega tu oferta con el prompt «Revisar la oferta» y apunta las preguntas que faltan.",
        "Pide el email con la plantilla de abajo: una sola cifra (tu ancla), una razón y una propuesta de llamada.",
        "Revísalo, cámbialo a tus palabras y déjalo en borrador. Envíalo cuando hayas ensayado la llamada.",
      ],
      copy: { label: "Copiar plantilla del email", text: EMAIL_COUNTER },
    },
    {
      id: "llamada",
      title: "Ensaya la llamada con Claude",
      minutes: 4,
      steps: [
        "En el mismo proyecto, pega el prompt de abajo. Claude hace de recruiter y resiste.",
        "Responde con guion-negociacion.docx delante. Tras cada respuesta, lee la nota y la frase mejor.",
        "Repítelo dos veces. Apunta tus 3 mejores frases en tarjeta-llamada.png (o en un pósit).",
      ],
      copy: { label: "Copiar prompt de ensayo", text: PROMPT_ROLEPLAY },
    },
    {
      id: "cierre",
      title: "Revisa y agenda la llamada",
      minutes: 3,
      steps: [
        "Comprueba en la pestaña Contraoferta: ancla por encima del objetivo y del mínimo, y escalera de concesiones con algo a cambio en cada paso.",
        "Envía el email (o déjalo programado) proponiendo dos huecos de 20 minutos.",
        "Ten delante la tarjeta de la llamada: tu ancla, «calla hasta 7», tus palancas y tu cierre con condición.",
        "Después de la llamada: pide la oferta actualizada por escrito antes de decir que sí.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Guion de negociación: números, email, llamada y objeciones",
  template: NEGOCIA_TEMPLATE,
  filename: "guion-negociacion-oferta.md",
  checklist: [
    { key: "numeros", label: "Tres números", detail: "Mínimo y objetivo privados; ancla calculada (objetivo + margen, nunca por debajo de la mediana, redondeada a 500 €)." },
    { key: "mercado", label: "Mercado con fuente y fecha", detail: "Dos fuentes (p. ej. Levels.fyi e Indeed), la población que se parece a tu empresa y rangos publicados si los hay." },
    { key: "expectativas", label: "«Salary expectations»", detail: "Pides el rango primero; si te obligan, rango cuyo mínimo es tu ancla; tu sueldo actual no se comparte." },
    { key: "total", label: "Compensación total", detail: "Base, bonus, equity con vesting y ventana de ejercicio, teletrabajo, formación, vacaciones, horario y entidad." },
    { key: "comparador", label: "Comparador con fórmulas", detail: "Todas tus ofertas en valor total año 1, incluido el coste de horas fuera de franja y de ser contractor." },
    { key: "proyecto", label: "Proyecto de Claude", detail: "Instrucciones con tus números, la regla de no inventar y no bajar del mínimo; oferta revisada y preguntas para RR. HH." },
    { key: "email", label: "Email de contraoferta", detail: "Gracias, una cifra con razón, dudas del paquete, revisión a 6 meses y propuesta de llamada; máx. 180 palabras." },
    { key: "llamada", label: "Llamada ensayada", detail: "Seis pasos, silencio de 7 segundos, palancas alternativas y cierre con condición; dos simulaciones con Claude." },
    { key: "caducidad", label: "Plan para ofertas que caducan", detail: "Frase para pedir prórroga y frase para acelerar al otro proceso." },
    { key: "escrito", label: "Todo por escrito", detail: "No aceptas en la llamada: pides la oferta actualizada por escrito y la revisas antes de firmar." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu ancla calculada con datos públicos, tus ofertas comparadas en valor total y una contraoferta lista para enviar.",
  template: "Comparador de ofertas con fórmulas, guion de negociación, email de contraoferta, prompts para Claude, lista de compensación y tarjeta.",
  checklist: "Tres números, mercado con fuente, expectativas, compensación total, comparador, email, llamada, caducidad y todo por escrito.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Fijar tu ancla con datos públicos",
      pick: {
        name: "Levels.fyi",
        signup: "https://www.levels.fyi/t/product-manager/locations/spain",
        why: "Compensación total (base, bonus y acciones) por puesto, nivel, empresa y país, con percentiles, número de sueldos y fecha de actualización.",
        plan: "Consulta gratis. Coaching de negociación opcional desde 1.500 $ con un aumento mínimo garantizado de 10.000 $ o te devuelven el pago (condiciones en su web).",
      },
      reason: "Para una empresa tecnológica internacional, la referencia tiene que ser compensación total en empresas parecidas, no la media del mercado local: Levels.fyi la da por país con percentiles y fecha, que es lo que hace creíble tu ancla. Indeed Salarios sirve para ver el mercado general (suele salir mucho más bajo) y las ofertas con rango publicado dan la banda real de una empresa, pero sólo si la publica.",
      alternatives: [
        {
          name: "Indeed Salarios",
          signup: "https://es.indeed.com/career/salaries",
          why: "Media de sueldos publicados por puesto y país, con el número de datos y la fecha: el mercado local general.",
          plan: "Gratis.",
        },
        {
          name: "LinkedIn Empleos (rangos publicados)",
          signup: "https://www.linkedin.com/jobs/",
          why: "Las ofertas de estados de EE. UU. con ley de transparencia (Colorado, California, Nueva York, Washington…) muestran el rango de la empresa.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Ver lo que paga y cómo trata la empresa concreta",
      pick: {
        name: "Glassdoor",
        signup: "https://www.glassdoor.es/Sueldos/index.htm",
        why: "Sueldos y opiniones por empresa, incluidas preguntas de entrevista y comentarios sobre ofertas y negociación.",
        plan: "Gratis con cuenta. Puede pedirte que aportes un sueldo o una opinión para ver todo el contenido.",
      },
      reason: "Lo que más mueve una negociación es saber cómo se comporta esa empresa en concreto: Glassdoor reúne sueldos, entrevistas y opiniones por empresa en un mismo sitio. Blind tiene conversaciones muy francas sobre ofertas, pero sobre todo de grandes tecnológicas; Welcome to the Jungle cuenta la cultura y la política de remoto, pero casi no da cifras.",
      alternatives: [
        {
          name: "Blind",
          signup: "https://www.teamblind.com/sign-up",
          why: "Red anónima de profesionales verificados con el email de su empresa; hilos de ofertas y negociación.",
          plan: "Gratis.",
        },
        {
          name: "Welcome to the Jungle",
          signup: "https://www.welcometothejungle.com/es",
          why: "Fichas de empresa con equipo, cultura y política de teletrabajo, y ofertas en remoto.",
          plan: "Gratis para candidatos.",
        },
      ],
    },
    {
      job: "Preparar la contraoferta y ensayar la llamada",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Proyectos con instrucciones fijas (tus números y tus reglas) y la oferta como archivo; redacta en un inglés natural y hace de recruiter que resiste.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Aquí importa que el asistente no se salga de tus números ni invente datos, y que escriba como alguien seguro y amable: con un Proyecto, Claude mantiene tu mínimo, tu ancla y tus reglas en cada chat. ChatGPT tiene modo de voz para ensayar hablando, muy útil la víspera; Gemini sirve si trabajas en Gmail y Docs.",
      alternatives: [
        {
          name: "ChatGPT (modo de voz)",
          signup: "https://chatgpt.com/auth/login",
          why: "Ensayar la llamada hablando, con la transcripción en el chat para revisarla.",
          plan: "Gratis con voz limitada. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Gmail y Docs para redactar el email donde lo vas a enviar.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
      ],
    },
  ],
  files: [
    { file: "comparador-ofertas.xlsx", label: "Comparador de ofertas (Excel / Google Sheets)", description: "Instrucciones, Mercado (fuentes con fecha y la mediana que eliges), Contraoferta (mínimo, objetivo, ancla con MULTIPLO.SUPERIOR y escalera de concesiones), Ofertas (valor total año 1 con bonus, equity, teletrabajo, vacaciones, horas fuera de franja y costes de contractor) y Equity. Datos de ejemplo de Dani; rellena lo amarillo." },
    { file: "guion-negociacion.docx", label: "Guion de negociación", description: "Tres números, cómo leer las fuentes, respuestas a «salary expectations» y al sueldo actual, compensación total, la llamada en 6 pasos, 12 objeciones con respuesta, ofertas que caducan, escalera de concesiones y qué pedir por escrito." },
    { file: "email-contraoferta.md", label: "Emails listos (en inglés)", description: "Contraoferta, respuesta a una oferta que caduca, pedir la oferta por escrito, aceptar y rechazar con elegancia; con la versión de ejemplo y la plantilla." },
    { file: "prompts-claude-negociacion.md", label: "Prompts para Claude", description: "Instrucciones del proyecto con tus números y 7 reglas, revisar la carta de oferta, escribir el email, ensayar con un recruiter que resiste y preparar la víspera." },
    { file: "checklist-compensacion-total.csv", label: "Lista de compensación total", description: "30 puntos para revisar en cualquier oferta remota: qué preguntar (en inglés), por qué importa y dónde suele estar en el contrato." },
    { file: "tarjeta-llamada.png", label: "Tarjeta para la llamada", description: "Tu ancla, los 6 pasos, «calla hasta 7», tus palancas y tu cierre con condición, para tenerla delante. Ejemplo de Dani." },
  ],
  tricks: [
    { title: "Un rango cuyo mínimo es tu ancla", body: "Si te obligan a decir una cifra, da un rango que empieza en tu ancla, no en tu objetivo: «eighty-four to ninety-two». La empresa casi siempre se queda con el extremo bajo; así, el extremo bajo ya está por encima de lo que querías." },
    { title: "Cifras precisas, no redondas", body: "84.500 € suena a cálculo; 85.000 €, a deseo. Hay investigación en negociación (Mason y otros, 2013) que muestra que las primeras ofertas precisas provocan contraofertas más cercanas a ellas. Redondea a 500, no a 5.000." },
    { title: "Dos fuentes, dos poblaciones", body: "Levels.fyi da 82.396 € de mediana para Product Manager en España e Indeed, 48.970 € de media (datos de diciembre de 2026). No se contradicen: una mide empresas tecnológicas y compensación total; la otra, el mercado local. Usa la que se parece a quien te contrata y cita la fecha." },
    { title: "Los rangos que la ley obliga a publicar", body: "Varios estados de EE. UU. (Colorado, California, Nueva York, Washington, entre otros) obligan a publicar el rango salarial en la oferta. Busca en LinkedIn Empleos el mismo puesto de tu empresa en esas ubicaciones: es su banda real. No es el sueldo europeo, pero te dice dónde está el techo." },
    { title: "Tu sueldo actual no se dice", body: "La Directiva (UE) 2023/970 de transparencia retributiva reconoce el derecho a conocer el salario inicial o su banda antes de la entrevista y prohíbe preguntar por el historial salarial. El plazo para incorporarla acabó el 7 de junio de 2026: comprueba cómo está en tu país (en España, en el BOE). Es información, no asesoramiento legal." },
    { title: "Calla hasta siete", body: "Después de decir tu cifra, cuenta mentalmente hasta siete. El silencio incomoda y la mayoría lo rellena cediendo («…pero si no, también me vale»). Deja que hable la otra parte." },
    { title: "La cifra más alta puede ser la peor", body: "Un contrato de contractor a 85.000 € sin vacaciones pagadas, con horas fuera de tu franja y tus costes de autónomo puede valer menos que un contrato laboral de 72.000 € vía EOR. Compara siempre el valor total del año 1 en el comparador, y confirma los costes con tu gestoría." },
    { title: "Cada concesión, a cambio de algo", body: "No bajes de 84.500 a 80.000 de golpe. Baja por escalones y pide algo en cada uno: «I can be flexible on base if we add a six-month review in writing». La escalera ya está en la pestaña Contraoferta." },
    { title: "El email abre, la llamada cierra", body: "Por escrito se dice «no» con más facilidad. Envía la contraoferta por email para que conste tu cifra y tu razón, pero propón 20 minutos de llamada para cerrarla. Y después, pide la oferta final otra vez por escrito." },
  ],
};
