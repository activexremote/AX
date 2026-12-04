import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 30 · Consigue una referencia interna: el mensaje a empleados
//  que abre la entrevista. Versión PRO (Remote Professional).
//
//  Caso de EJEMPLO, inventado de principio a fin: «Dani Ortega», Senior
//  Product Designer en Valencia con 7 años de experiencia, quiere entrar en
//  «Lumora», una fintech SaaS ficticia de unas 300 personas, remote-first en
//  Europa, que usa Greenhouse como ATS. La vacante (ID 4821337), las ocho
//  personas del mapa y sus datos son inventados y coinciden con los
//  descargables (scripts/challenges/referencias-internas/build.py).
//
//  Herramientas: LinkedIn gratis (encontrar a la persona, a mano), Hunter
//  (patrón de email profesional y verificación, poco volumen y con RGPD) y
//  Claude con un Proyecto (mensajes y kit de referencia). Nada de extensiones
//  que automaticen LinkedIn ni de extracción masiva de datos.
// ══════════════════════════════════════════════════════════

export const JOB = {
  company: "Lumora",
  title: "Senior Product Designer · Payments",
  id: "4821337",
  url: "boards.greenhouse.io/lumora/jobs/4821337",
  domain: "lumora.io",
} as const;

/** Invitación a Marta Llobet (166 caracteres, por debajo de los 200 de una cuenta gratuita). */
export const INVITE =
  "Hola, Marta: leí tu caso sobre el rediseño del checkout de Lumora. Soy Product Designer en pagos, en Valencia, y me encantó cómo medisteis los abandonos. ¿Conectamos?";

export const M2 =
  "Gracias por conectar, Marta. Estoy mirando la vacante de Senior Product Designer en Payments (ID 4821337). Antes de postularme, ¿te puedo hacer dos preguntas sobre cómo trabaja el equipo? Por escrito, cuando te venga bien: 1) ¿qué pesa más en el día a día, discovery o entrega? 2) ¿con qué equipos os coordináis más?";

export const M3 =
  "Gracias, Marta, me ha servido mucho. Creo que encajo: 7 años en producto, 3 en pagos, y un rediseño de checkout que bajó los abandonos un 18 %. ¿Te encajaría referirme? Te lo pongo fácil: abajo van el ID, el enlace, tres líneas para el formulario y mi CV. Y si no lo ves claro, lo entiendo perfectamente.";

export const FOLLOW =
  "Hola, Marta: te escribo sólo por si se perdió mi mensaje entre tantos. Si ahora no es buen momento, ningún problema. ¡Gracias igualmente!";

export const BLURB = `Dani Ortega · Senior Product Designer · 7 años en producto digital, 3 en pagos B2B.
Rediseñó un checkout con test A/B y bajó los abandonos un 18 %; trabaja en remoto con equipos de 4 países.
Figma, investigación con usuarios y design systems. Encaja con Payments por el foco en conversión y riesgo.`;

export const BLURB_EN = `Dani Ortega · Senior Product Designer · 7 years in digital product, 3 in B2B payments.
Redesigned a checkout with A/B tests and cut drop-off by 18%; works remotely with teams across 4 countries.
Figma, user research and design systems. Strong fit for Payments: conversion and risk focus.`;

export const KIT_TEXT = `Puesto: ${JOB.title} (Lumora)
ID de la vacante: ${JOB.id}
Enlace: https://${JOB.url}
CV (PDF): Dani-Ortega-Senior-Product-Designer-CV.pdf

Tres líneas para el formulario de referencia:
${BLURB}

Cómo nos conocemos: conectamos en LinkedIn por tu caso del checkout; hablamos por escrito del equipo de Payments.`;

export const BOOLEAN = `("product designer" OR "UX designer" OR "design manager") AND payments`;

export const PROJECT_INSTRUCTIONS = `Eres mi asistente para pedir referencias internas. Escribes en español de España (o en inglés si te lo pido), tuteando, con frases cortas, sin emojis y sin adular.

QUIÉN SOY
- Nombre: [Dani Ortega]
- Puesto que busco: [Senior Product Designer, remoto en Europa]
- Experiencia: [7 años en producto, 3 en pagos B2B]
- Logros reales (no inventes otros): [rediseño de checkout con test A/B: −18 % de abandonos] [trabajo remoto con equipos de 4 países]
- Herramientas: [Figma, investigación con usuarios, design systems]

REGLAS
1. Nunca inventes datos sobre mí ni sobre la otra persona. Si falta algo, escribe [CORCHETES].
2. Invitación de LinkedIn: máximo 200 caracteres con espacios, con un motivo concreto y verdadero, sin pedir nada y sin enlaces.
3. Ningún mensaje supera 600 caracteres y cada uno pide una sola cosa.
4. La petición de referencia siempre lleva una salida fácil («si no lo ves claro, lo entiendo»).
5. Prohibido: «espero que estés bien», «perdona que te moleste», «¿me puedes conseguir el trabajo?», «apasionado».
6. Cuenta los caracteres de cada texto y escribe la cifra entre paréntesis al final.
7. Usa sólo información profesional y pública que yo te dé. Si te paso un email, incluye siempre una línea para que la persona pueda pedir que no le escriba más.`;

export const PROMPT_MAP = `Te paso la lista de personas de [Lumora] que he encontrado en LinkedIn (cargo, equipo, grado de conexión, contacto en común, si ha publicado hace poco y meses en la empresa).
Puesto: [Senior Product Designer · Payments, ID 4821337].
1) Ordénalas de mejor a peor para pedir una referencia, explicando en una línea por qué. Prioriza a pares del mismo equipo sobre dirección.
2) Para las 3 primeras, dime el motivo concreto y verdadero que usaría en la invitación (sólo con lo que yo te he dado).
3) Dime a quién NO escribiría todavía y por qué.`;

export const PROMPT_SEQUENCE = `Persona: [Marta Llobet], [Product Designer en el equipo de Payments de Lumora], [2.º grado; contacto en común: Pau Gil].
Motivo real: [publicó un caso sobre el rediseño del checkout de Lumora].
Escribe la secuencia de 3 mensajes:
M1) Invitación de LinkedIn (≤ 200 caracteres): el motivo y nada más.
M2) Tras aceptar: gracias + la vacante con su ID + dos preguntas concretas sobre el equipo, por escrito.
M3) Tras su respuesta: por qué encajo en 2 frases (con mis logros reales) + la petición de referencia + la salida fácil + «abajo va todo lo que necesitas».
Y un recordatorio único para enviar a los 5 días laborables si no responde.`;

export const PROMPT_BLURB = `Aquí tienes la oferta completa y mi CV.
[PEGA LA OFERTA]
[PEGA TU CV]
Escribe el texto de 3 líneas que la persona que me refiere pegará en el campo «¿Por qué recomiendas a esta persona?» del ATS:
- Línea 1: quién soy y años de experiencia relevantes para ESTA oferta.
- Línea 2: un logro medible que conecte con el requisito principal de la oferta.
- Línea 3: herramientas o contexto que encajan y por qué con este equipo.
Dámelo en español y en inglés, cada línea de menos de 140 caracteres. No inventes nada que no esté en mi CV.`;

export const PROMPT_REPLY = `La persona me ha respondido esto: [PEGA SU RESPUESTA].
Clasifícalo: (a) sí, me refiere; (b) prefiere conocerme más; (c) no hay programa o no puede; (d) me deriva a otra persona; (e) no ha entendido lo que pido.
Escribe la mejor respuesta (≤ 400 caracteres) para ese caso: si es (a), agradece y confirma qué le envío; si es (b), propone 15 minutos con dos franjas; si es (c), agradece y pide sólo un consejo sobre el proceso; si es (d), pide permiso para mencionarla; si es (e), aclara en una frase con el ID de la vacante.`;

export const PROMPT_EMAIL = `No hay respuesta en LinkedIn tras el recordatorio. Tengo su email profesional verificado con Hunter: [email].
Escribe un email corto (asunto ≤ 60 caracteres con el ID de la vacante; cuerpo ≤ 120 palabras) que:
- diga en la primera línea quién soy y cómo he dado con su email (Hunter, su dominio profesional);
- repita el motivo real y pida una sola cosa;
- termine con: «Si prefieres que no te escriba más, dímelo y no volveré a hacerlo».`;

export const REFERRAL_TEMPLATE = `# Referencia interna · plantilla del challenge (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega quiere entrar en «Lumora» (fintech ficticia). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: mapa-referencias.xlsx, guia-referencias-internas.docx, kit-para-tu-referente.docx,
prompts-claude-referencias.md, mensajes-referencia.md y busquedas-linkedin-referencias.md.

## 1. La vacante
- Empresa: ${JOB.company}
- Puesto: ${JOB.title}
- ID: ${JOB.id} (en Greenhouse es el número final del enlace)
- Enlace: https://${JOB.url} (ejemplo)

## 2. A quién pedirla (de mejor a peor)
1. Par del mismo equipo (diseño, producto o ingeniería de Payments).
2. Persona de 1.er grado de otro equipo, o alumni de tu universidad.
3. Manager del equipo (mejor como segundo paso, tras el par).
4. Recruiter de la vacante (no te refiere: te pone en el proceso).
5. Dirección o CEO: no. Reenvían sin contexto.

## 3. Búsqueda en LinkedIn (a mano)
- Barra de búsqueda › Personas › Empresa actual: ${JOB.company} › Conexiones: 2.º
- Palabras clave: ${BOOLEAN}
- Alumni: linkedin.com/school/<tu-universidad>/people › Dónde trabajan: ${JOB.company}

## 4. Email profesional (sólo si no responde en LinkedIn)
- Hunter › Domain Search: ${JOB.domain} → patrón más común.
- Hunter › Email Verifier: sólo si sale «Valid» lo usas.
- Uno a uno, con motivo, y con la línea de baja.

## 5. La secuencia
- M1 · Invitación (${INVITE.length} caracteres): ${INVITE}
- M2 · Tras aceptar (+1 día laborable): ${M2}
- M3 · Tras su respuesta: ${M3}
- Recordatorio único (+5 días laborables sin respuesta): ${FOLLOW}

## 6. El kit que envías con el M3
${KIT_TEXT}

## 7. Reglas
- Nada de extensiones ni bots en LinkedIn: búsquedas, invitaciones y mensajes, a mano.
- Pregunta antes de postularte si prefiere referirte desde el ATS o que te postules tú y te mencione.
- Un recordatorio y paras. Un «no» cierra la conversación con un gracias.
- Cuenta a quien te refiere cómo va el proceso y dale las gracias pase lo que pase.

## Prompts para Claude

### Instrucciones del proyecto
${PROJECT_INSTRUCTIONS}

### Ordenar el mapa
${PROMPT_MAP}

### La secuencia
${PROMPT_SEQUENCE}

### Las tres líneas
${PROMPT_BLURB}

### Responder
${PROMPT_REPLY}

### Email (último recurso)
${PROMPT_EMAIL}
`;

export const VIDEO: VideoScript = {
  slug: "referencias-internas",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy consigues que alguien de dentro te recomiende para una vacante concreta."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Una vacante elegida, con su ID, y un mapa de personas puntuadas."],
        [6000, "La persona adecuada: alguien de su equipo, no la dirección."],
        [11500, "Tres mensajes listos, escritos con tus datos reales, y un kit que se pega en el formulario."],
        [17000, "Y la primera invitación enviada hoy. A mano, sin robots."],
      ],
    },
    {
      id: "por-que",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "¿Por qué una referencia? Mira lo que ve quien recluta en Greenhouse."],
        [5000, "Una candidatura normal entra como una más, por la web."],
        [10000, "Una referida entra con fuente Referral y el nombre de quien te recomienda."],
        [15500, "Alguien de dentro responde por ti. Eso hace que te lean. Es nuestro caso de ejemplo, inventado."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Tres trabajos, tres candidatas por trabajo, y elegimos la mejor."],
        [4500, "Para encontrar a la persona: LinkedIn gratis, Premium Career o The Org."],
        [9000, "Gana LinkedIn gratis. Con la búsqueda bien hecha, sobra."],
        [14500, "Para el email profesional: Hunter, Snov.io o Voila Norbert. Gana Hunter: patrón y verificación, gratis."],
        [20500, "Y para escribir: Claude, ChatGPT o Gemini. Usamos Claude, con un proyecto."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas tres pestañas antes de empezar."],
        [4000, "LinkedIn, en la búsqueda de personas."],
        [8000, "Hunter, con una cuenta gratuita: cincuenta créditos al mes."],
        [13000, "Y Claude, con su plan gratuito, que incluye proyectos."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Seis archivos."],
        [4000, "El mapa de referencias: puntúa personas, calcula fechas y genera patrones de email."],
        [9500, "La guía, los mensajes, las búsquedas y los prompts para Claude."],
        [14500, "Y el kit para tu referente, que rellenas una vez por vacante."],
      ],
    },
    {
      id: "vacante",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "vacante",
      captions: [
        [0, "Una referencia se pide para una vacante concreta, no para «lo que tengáis»."],
        [5500, "Dani elige Senior Product Designer en Payments, en Lumora."],
        [10500, "El ID está en el propio enlace: el número del final. Cuatro, ocho, dos, uno, tres, tres, siete."],
        [16500, "Es lo que la otra persona tendrá que buscar. Te toca: elige tu vacante y anota su ID."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "a-quien",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿A quién se la pides? La tentación es escribir al CEO. Error."],
        [5000, "La dirección recibe cientos de mensajes y, como mucho, reenvía sin contexto."],
        [10000, "La mejor persona es un par: alguien que hace tu trabajo en ese equipo."],
        [15500, "Puede hablar de ti con quien contrata y sabe si encajas."],
        [20000, "Después, conexiones directas de otros equipos y alumni."],
      ],
    },
    {
      id: "linkedin-busqueda",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "En LinkedIn: barra de búsqueda, filtro Personas."],
        [4500, "Empresa actual: Lumora. Conexiones: segundo grado."],
        [9500, "En la barra, una búsqueda booleana: comillas, OR y AND en mayúsculas."],
        [15000, "De ciento ochenta personas bajamos a doce. Todas en diseño, producto o pagos."],
        [20500, "Abrimos perfiles uno a uno. Sin extensiones que lo hagan por ti."],
      ],
    },
    {
      id: "linkedin-alumni",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Segundo atajo: la página de alumni de tu universidad."],
        [4500, "Escuela, Alumnos, y en «Dónde trabajan», Lumora."],
        [9500, "Sofía Reis estudió en la misma universidad que Dani. Eso es un motivo real."],
        [15000, "Y el contacto en común: Pau Gil conoce a Marta. Le pides permiso para mencionarle."],
        [20000, "Un motivo verdadero es la diferencia entre una invitación aceptada y una ignorada."],
      ],
    },
    {
      id: "mapa",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "mapa",
      captions: [
        [0, "Pasamos las personas al mapa de referencias. Una fila por persona."],
        [5000, "Rellenas lo amarillo: equipo, rol, conexión, si ha publicado y cuántos meses lleva."],
        [10500, "La fórmula suma los puntos. Marta, diez. Sofía, nueve. El CEO, tres."],
        [16000, "Fíjate en Irene: primer grado de otro equipo, ocho puntos. Alguien que te conoce vale mucho."],
        [21000, "Te toca: busca tus personas y puntúalas."],
      ],
    },
    {
      id: "hunter-patron",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Si LinkedIn no funciona, el email profesional. Hunter, Domain Search."],
        [5000, "Escribimos lumora punto io. Hunter enseña el patrón más común del dominio."],
        [10500, "Nombre punto apellido arroba lumora punto io."],
        [15500, "En el mapa, la pestaña Patrones genera las variantes sin tildes ni eñes."],
        [21000, "Pero un patrón es una hipótesis. Hay que verificarlo."],
      ],
    },
    {
      id: "hunter-verificar",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "email",
      captions: [
        [0, "Email Verifier: pegamos la dirección. Medio crédito."],
        [4500, "Válida. Ahora sí se puede usar. Si sale dudosa, no la uses."],
        [9500, "Y las reglas del RGPD: datos profesionales, uno a uno, con un motivo legítimo."],
        [15000, "Siempre una línea para que pueda pedirte que no le escribas más."],
        [19500, "Te toca: encuentra y verifica el email de tus dos primeras personas."],
      ],
    },
    {
      id: "claude-proyecto",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora los mensajes. En Claude, Proyectos, crear proyecto."],
        [5000, "Lo llamamos Referencias y pegamos las instrucciones del kit."],
        [10000, "Quién eres, tus logros reales y siete reglas."],
        [15000, "La clave: no inventar nada, y que cada mensaje pida una sola cosa."],
        [19500, "Subimos tu CV y la oferta. Cada chat ya lo sabe."],
      ],
    },
    {
      id: "mensaje-1",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Mensaje uno, la invitación. Le pasamos a Marta y su motivo."],
        [5500, "Claude escribe: el caso del checkout, quién es Dani y una pregunta para conectar."],
        [11500, "Ciento sesenta y seis caracteres. En cuentas gratuitas el límite es doscientos."],
        [17000, "Fíjate en lo que no hay: ni la vacante, ni la petición. Todavía no."],
      ],
    },
    {
      id: "mensajes-2-3",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "mensajes",
      captions: [
        [0, "Mensaje dos, cuando acepta: gracias, la vacante con su ID y dos preguntas sobre el equipo."],
        [6500, "Preguntar primero hace que la petición llegue sola."],
        [11000, "Mensaje tres, cuando responde: por qué encajas, la petición y una salida fácil."],
        [17000, "Si no contesta, un único recordatorio a los cinco días laborables. Y paras."],
        [21500, "Te toca: escribe tus tres mensajes."],
      ],
    },
    {
      id: "kit",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "kit",
      captions: [
        [0, "La parte que casi nadie hace: ponérselo fácil."],
        [4500, "Con el mensaje tres va el kit: puesto, ID, enlace y tu CV en PDF con tu nombre."],
        [10500, "Y tres líneas que puede pegar tal cual en el formulario de referencia."],
        [16000, "Claude las saca de tu CV y la oferta, en español y en inglés."],
        [21000, "Te toca: rellena tu kit."],
      ],
    },
    {
      id: "programa",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Así funciona por dentro. En Greenhouse, la persona va a su panel: Add a Referral."],
        [5500, "Elige la vacante, pega tus datos y tus tres líneas, y adjunta el CV."],
        [11000, "Entras con fuente Referral y su nombre. Muchas empresas pagan un bono; las condiciones las pone cada una."],
        [17500, "Por eso pregunta antes de postularte: ¿me refieres tú o me postulo y te menciono?"],
      ],
    },
    {
      id: "enviar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "envia",
      captions: [
        [0, "Enviamos. Perfil de Marta, Conectar, Añadir una nota."],
        [5000, "Pegamos la invitación y enviamos. A mano."],
        [9500, "En el mapa, pestaña Secuencia: fecha de hoy y estado Invitación enviada."],
        [14500, "Cuando acepte, la hoja calcula el mensaje dos y el recordatorio, saltándose festivos."],
        [18500, "Te toca: envía tus dos primeras invitaciones."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "respuestas",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Lo que te pueden contestar, y qué respondes."],
        [4000, "Sí: gracias, y confirmas lo que le envías."],
        [8500, "Prefiero conocerte más: quince minutos, con dos franjas."],
        [13000, "No hay programa o no puedo: gracias, y pides sólo un consejo sobre el proceso."],
        [18500, "Habla con otra persona: pides permiso para mencionarla."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que cierran la puerta."],
        [3500, "Pedir la referencia en la invitación. Arreglo: el motivo y nada más."],
        [8500, "Escribir al CEO. Arreglo: un par del equipo."],
        [13500, "Pedir sin vacante. Arreglo: el ID y el enlace."],
        [19000, "Y emails masivos con una herramienta. Arreglo: uno a uno, verificados y con baja."],
      ],
    },
    {
      id: "ritmo",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "El ritmo que funciona: tres empresas por semana, dos personas por empresa."],
        [5000, "La pestaña Embudo cuenta invitaciones, conversaciones, referencias y entrevistas."],
        [10500, "Si te aceptan pero no responden, el problema es el mensaje dos."],
        [15500, "Y siempre: cuéntale a quien te refirió cómo va. Pase lo que pase."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. La vacante con su ID."],
        [4000, "El mapa con ocho personas puntuadas y el email verificado de las dos primeras."],
        [9000, "Tres mensajes y el kit, listos."],
        [13500, "Y dos invitaciones enviadas hoy, con su fecha."],
        [17500, "Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: la persona adecuada, el mensaje y el kit para que te refiera."],
        [5500, "Te llevas el mapa, la guía, los mensajes, las búsquedas, los prompts y el kit."],
        [11000, "Siguiente challenge: freelance puente, tu primer cliente internacional."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "vacante",
      title: "Elige la vacante y anota su ID",
      minutes: 3,
      steps: [
        "Elige UNA vacante en remoto que encaje de verdad (cumples el 70 % de los requisitos o más).",
        "Copia el enlace de la oferta en la web de la empresa, no en un agregador. En Greenhouse el ID es el número final (/jobs/4821337); en Lever es el código largo del final; en Workday suele empezar por R- o JR.",
        "Abre mapa-referencias.xlsx › pestaña Supuestos y escribe empresa, puesto, ID, enlace y dominio de email (C4:C8).",
        "En la oferta de LinkedIn, mira si aparece el bloque de personas de tu red que trabajan allí: son tus primeras candidatas.",
      ],
    },
    {
      id: "mapa",
      title: "Encuentra y puntúa a tus personas",
      minutes: 6,
      steps: [
        "LinkedIn › barra de búsqueda › Personas › Empresa actual: tu empresa › Conexiones: 1.er y 2.º grado.",
        "En la barra, pega la búsqueda booleana de abajo adaptada a tu puesto y tu equipo (más en busquedas-linkedin-referencias.md).",
        "Abre linkedin.com/school/<tu-universidad>/people › Dónde trabajan: tu empresa. Anota a quien esté en tu área.",
        "Pasa de 5 a 8 personas a la pestaña Personas (lo amarillo: equipo, rol, conexión, contacto en común, publicó, meses y motivo).",
        "Ordena por Puntos. Si dudas, pega la lista en Claude con el prompt «Ordenar el mapa» de prompts-claude-referencias.md.",
      ],
      copy: { label: "Copiar búsqueda booleana", text: BOOLEAN },
    },
    {
      id: "email",
      title: "Encuentra y verifica el email profesional",
      minutes: 4,
      steps: [
        "hunter.io/users/sign_up › cuenta gratuita (50 créditos al mes).",
        "Hunter › Domain Search › escribe el dominio de la empresa y apunta el patrón más común en la pestaña Patrones (C5).",
        "Escribe nombre y apellido de tus 2 primeras personas: la hoja genera la dirección con el patrón, sin tildes.",
        "Hunter › Email Verifier › pega cada dirección. Usa sólo las «Valid»; si sale «Accept all» o dudosa, quédate en LinkedIn.",
        "Es tu último recurso: uno a uno y con la línea de baja (está en mensajes-referencia.md).",
      ],
    },
    {
      id: "mensajes",
      title: "Monta el proyecto de Claude y escribe tus tres mensajes",
      minutes: 6,
      steps: [
        "claude.ai › Proyectos › Crear proyecto › nombre «Referencias» › Instrucciones: pega el texto de abajo con tus datos.",
        "Añade al proyecto tu CV y el texto de la oferta.",
        "En un chat del proyecto, pega el prompt «La secuencia» de prompts-claude-referencias.md con tu persona n.º 1 y su motivo.",
        "Revisa: invitación ≤ 200 caracteres sin petición; M2 con el ID y dos preguntas; M3 con salida fácil. Corrige todo lo que no sea verdad.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "kit",
      title: "Rellena el kit para tu referente",
      minutes: 5,
      steps: [
        "Pide a Claude las tres líneas con el prompt «Las tres líneas» (en español y en inglés).",
        "Abre kit-para-tu-referente.docx y rellena puesto, ID, enlace y las tres líneas.",
        "Exporta tu CV a PDF con el nombre Nombre-Apellido-Puesto-CV.pdf. Si lo compartes por Drive, con acceso «Cualquier persona con el enlace: lector».",
        "Pega el kit en un mensaje de prueba para ti y comprueba que se lee entero sin abrir nada.",
      ],
      copy: { label: "Copiar el kit de ejemplo", text: KIT_TEXT },
    },
    {
      id: "envia",
      title: "Envía tus dos primeras invitaciones",
      minutes: 4,
      steps: [
        "Perfil de tu persona n.º 1 › Conectar (o Más › Conectar) › Añadir una nota › pega tu invitación › Enviar.",
        "Repite con la n.º 2. Si LinkedIn te pide su email para conectar, no lo adivines: escribe sólo si lo has verificado, o espera.",
        "mapa-referencias.xlsx › pestaña Secuencia: escribe la fecha de hoy en «M1 enviado» y el estado «Invitación enviada».",
        "Pon un recordatorio en tu calendario dentro de 5 días laborables: si no hay respuesta, toca el recordatorio único.",
      ],
    },
    {
      id: "revisa",
      title: "Repasa la lista de comprobación",
      minutes: 2,
      steps: [
        "Vacante con ID y enlace, mapa con 5–8 personas puntuadas y un motivo en cada una.",
        "Email verificado de las 2 primeras (o «sólo LinkedIn» anotado).",
        "M1, M2, M3 y recordatorio escritos; kit listo; 2 invitaciones enviadas con fecha.",
        "Agenda 20 minutos los lunes y jueves para seguir la secuencia y abrir 3 empresas nuevas por semana.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plantilla de referencia interna + mensajes y prompts",
  template: REFERRAL_TEMPLATE,
  filename: "plantilla-referencia-interna.md",
  checklist: [
    { key: "vacante", label: "Una vacante concreta", detail: "Puesto, enlace en la web de la empresa e ID anotados (en Greenhouse, el número final del enlace)." },
    { key: "persona", label: "La persona adecuada", detail: "Un par del equipo o una conexión directa, no la dirección; con un motivo verdadero para escribirle." },
    { key: "busqueda", label: "Búsqueda a mano", detail: "Personas › Empresa actual › 2.º grado con booleana, y página de alumni de tu universidad. Sin extensiones." },
    { key: "mapa", label: "Mapa puntuado", detail: "De 5 a 8 personas en la pestaña Personas con Puntos y Prioridad calculados." },
    { key: "email", label: "Email verificado", detail: "Patrón de Hunter, dirección verificada como «Valid» y sólo para escribir uno a uno, con línea de baja." },
    { key: "proyecto", label: "Proyecto de Claude", detail: "Instrucciones con tus logros reales y las 7 reglas; CV y oferta subidos." },
    { key: "secuencia", label: "Tres mensajes", detail: "Invitación ≤ 200 sin petición, M2 con ID y dos preguntas, M3 con la petición y una salida fácil, y un único recordatorio." },
    { key: "kit", label: "Kit para tu referente", detail: "Puesto, ID, enlace, tres líneas en español e inglés y CV en PDF con tu nombre." },
    { key: "envio", label: "Dos invitaciones enviadas", detail: "Enviadas a mano hoy, con fecha y estado en la pestaña Secuencia." },
    { key: "cierre", label: "Cerrar el círculo", detail: "Agradecer siempre y contar a quien te refiere cómo avanza el proceso." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu vacante con ID, la persona adecuada de su equipo, tres mensajes y un kit de referencia, y tus dos primeras invitaciones enviadas.",
  template: "Mapa de referencias .xlsx con puntuación, fechas y patrones de email, guía, kit para tu referente, mensajes, búsquedas y prompts.",
  checklist: "Vacante e ID, persona, búsqueda manual, mapa, email verificado con RGPD, proyecto de IA, secuencia, kit, envío y seguimiento.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Encontrar a la persona adecuada dentro de la empresa",
      pick: {
        name: "LinkedIn (búsqueda de personas, gratis)",
        signup: "https://www.linkedin.com/search/results/people/",
        why: "Filtros Empresa actual y Conexiones, búsqueda booleana en la barra, páginas de alumni de tu universidad y contactos en común.",
        plan: "Gratis. Las notas de invitación tienen 200 caracteres y en cuentas gratuitas hay un número limitado al mes.",
      },
      reason: "Para pedir una referencia no necesitas ver más perfiles, sino los correctos: con Empresa actual, 2.º grado, una booleana y la página de alumni, la cuenta gratuita encuentra al par del equipo y el motivo para escribirle. Premium Career añade InMails, útil si no tienes ninguna conexión en la empresa; The Org enseña organigramas públicos para entender quién está en qué equipo, pero no sirve para escribir.",
      alternatives: [
        {
          name: "LinkedIn Premium Career",
          signup: "https://premium.linkedin.com/careers/compare-plans",
          why: "5 InMails al mes para escribir sin conectar, quién ha visto tu perfil en 365 días y navegación privada.",
          plan: "Precio según país, visible al iniciar sesión (en la zona euro, unos 29,98 €/mes según guías de terceros). Prueba gratuita para cuentas elegibles.",
          deal: { text: "Prueba gratuita de Premium (normalmente un mes) si no has cancelado otra en los últimos 12 meses.", url: "https://www.linkedin.com/help/linkedin/answer/a7472546" },
        },
        {
          name: "The Org",
          signup: "https://theorg.com/",
          why: "Organigramas públicos por empresa: ves quién está en cada equipo y a quién reporta antes de buscar en LinkedIn.",
          plan: "Gratis para consultar y crear organigramas públicos.",
        },
      ],
    },
    {
      job: "Encontrar y verificar el email profesional (último recurso)",
      pick: {
        name: "Hunter",
        signup: "https://hunter.io/users/sign_up",
        why: "Domain Search enseña el patrón de email más común de un dominio; Email Finder y Email Verifier confirman la dirección antes de escribir.",
        plan: "Free: 50 créditos/mes (1 por email encontrado, 0,5 por verificación). Starter: 49 €/mes, o 34 €/mes con pago anual.",
        deal: { text: "Plan gratuito para siempre con 50 créditos al mes; un 30 % menos pagando por año si algún día lo necesitas.", url: "https://hunter.io/pricing" },
      },
      reason: "Para escribir a una o dos personas no hace falta una base de datos, sino saber el patrón del dominio y verificarlo: Hunter hace las dos cosas gratis y deja que cualquiera retire su dirección (hunter.io/claim). Snov.io y Voila Norbert encuentran emails igual de bien, pero sus planes giran en torno a secuencias y envíos en volumen, justo lo que aquí no quieres.",
      alternatives: [
        {
          name: "Snov.io",
          signup: "https://app.snov.io/register",
          why: "Buscador y verificador de emails con extensión de navegador.",
          plan: "Trial gratuito con 50 créditos al mes. Starter: 39 $/mes, o 29,25 $/mes con pago anual.",
          deal: { text: "Un 25 % menos con pago anual.", url: "https://snov.io/pricing" },
        },
        {
          name: "Voila Norbert",
          signup: "https://app.voilanorbert.com/",
          why: "Sólo cobra los emails que encuentra; sencillo para búsquedas sueltas.",
          plan: "50 créditos gratis al crear la cuenta. Valet: 49 $/mes, o 39 $/mes con pago anual.",
        },
      ],
    },
    {
      job: "Escribir los mensajes y el kit sin sonar a plantilla",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Los Proyectos guardan tus instrucciones, tu CV y la oferta para todos los chats; redacción en español muy natural.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Lo difícil aquí es el tono: cercano, breve, sin adular y con tus logros reales en cada mensaje. Claude escribe un español muy natural y su Proyecto gratuito guarda CV, oferta y reglas. ChatGPT también tiene Proyectos gratis y funciona bien; Gemini sirve con un Gem, pero no reúne archivos y chats en un mismo espacio.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos, también en el plan gratuito.",
          plan: "Gratis, con Proyectos incluidos. Plus: 20 $/mes (se cobra en euros con IVA según país).",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Gmail y Google Docs; los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
      ],
    },
  ],
  files: [
    { file: "mapa-referencias.xlsx", label: "Mapa de referencias (Excel / Google Sheets)", description: "Seis pestañas: Instrucciones, Supuestos (vacante, pesos y festivos), Personas (8 de ejemplo con Puntos y Prioridad calculados), Secuencia (M2 y recordatorios con WORKDAY saltando festivos, y próxima acción), Patrones (8 patrones de email sin tildes) y Embudo." },
    { file: "guia-referencias-internas.docx", label: "Guía de referencias internas", description: "A quién pedirla y por qué, búsquedas exactas en LinkedIn y alumni, Hunter y RGPD, la secuencia de 3 mensajes, cómo funcionan los programas de referidos en el ATS, respuestas a cada objeción y errores que cierran la puerta." },
    { file: "kit-para-tu-referente.docx", label: "Kit para tu referente", description: "Una página con puesto, ID, enlace, las tres líneas para el formulario (español e inglés), el nombre del CV y cómo os conocéis. Lo rellenas una vez por vacante y lo pegas con el M3." },
    { file: "mensajes-referencia.md", label: "Biblioteca de mensajes", description: "Invitaciones por tipo de motivo, M2, M3, recordatorio, email con línea de baja, respuestas a «sí», «conozcámonos», «no puedo» y «habla con otra persona», y agradecimientos; en español y en inglés." },
    { file: "busquedas-linkedin-referencias.md", label: "Búsquedas de LinkedIn", description: "Filtros exactos, booleanas por perfil (diseño, ingeniería, producto, datos, marketing, ventas), alumni y cómo leer un perfil para encontrar el motivo. Todo manual." },
    { file: "prompts-claude-referencias.md", label: "Proyecto y prompts de Claude", description: "Cómo montar el proyecto, las instrucciones con 7 reglas y 6 prompts: ordenar el mapa, secuencia, tres líneas, responder, email y agradecimiento." },
  ],
  tricks: [
    { title: "Un par del equipo, no el CEO", body: "Quien hace tu mismo trabajo en ese equipo puede decirle a quien contrata, en su propio canal interno, que te ha leído y que encajas. La dirección recibe muchos mensajes y, como mucho, reenvía a recruiting sin contexto." },
    { title: "El ID está en el enlace", body: "En Greenhouse es el número final (boards.greenhouse.io/empresa/jobs/4821337); en Lever, el código largo tras el nombre de la empresa; en Workday suele empezar por R- o JR. Dárselo evita que tu referente tenga que buscar la vacante entre veinte." },
    { title: "Pregunta antes de postularte", body: "En Greenhouse, una referencia sólo aparece en el panel de quien refiere si la fuente es «Referral» y figura como referente. Si ya te has postulado, puede quedar como candidatura normal. Pregunta: «¿prefieres referirme desde el ATS o que me postule y te mencione?»." },
    { title: "La página de alumni filtra por empresa", body: "linkedin.com/school/<universidad>/people tiene un buscador y el filtro «Dónde trabajan». Haber estudiado en el mismo sitio es un motivo verdadero para escribir, y eso es lo que hace que acepten una invitación." },
    { title: "El patrón de Hunter es una hipótesis", body: "Domain Search te da el patrón más común del dominio, pero puede haber excepciones. Verifica cada dirección (medio crédito) y úsala sólo si sale «Valid». Con 50 créditos gratis al mes tienes de sobra para escribir uno a uno." },
    { title: "RGPD: uno a uno, con motivo y con baja", body: "Un email profesional a una persona concreta, por un motivo relacionado con su trabajo y con la opción de pedir que no le escribas más, es muy distinto de un envío masivo. Tú decides la finalidad y la base legal; Hunter permite a cualquiera retirar su dirección en hunter.io/claim. Es información general, no asesoramiento: si tienes dudas, consulta a un profesional." },
    { title: "Primero dos preguntas, luego la petición", body: "El M2 pregunta algo concreto sobre el equipo, por escrito. Si responde, ya hay conversación y la petición del M3 llega con contexto. Si no responde al M2, tampoco lo habría hecho a una petición directa." },
    { title: "Tres líneas que se pegan tal cual", body: "Los formularios de referencia suelen pedir «¿por qué recomiendas a esta persona?». Si le das tres líneas (quién eres, un logro medible, por qué este equipo) en el idioma del ATS, tu referente tarda dos minutos y no tiene que inventarse nada." },
    { title: "Cierra el círculo", body: "Escribe a quien te refirió tras cada fase (entrevista, prueba, decisión) y dale las gracias aunque no salga. Es la persona que te avisará de la siguiente vacante." },
  ],
};
