import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 35 · Entrevista en inglés sin bloquearte: tu rutina diaria de
//  speaking con IA. Versión PRO (línea Remote Professional).
//
//  El caso que se construye en pantalla es INVENTADO: Dani Ortega, product
//  manager con seis años en pagos en Valencia, prepara la entrevista del
//  18 de diciembre para «Senior Product Manager (Remote, EU)» en Quillfern,
//  una fintech ficticia con sede en Dublín. Cobalto Pagos, su empresa
//  actual, también es inventada. Los datos son los mismos que en los
//  descargables (scripts/challenges/ingles-entrevistas/build.py).
//
//  Herramientas, por orden: ChatGPT con modo de voz (el entrevistador que
//  corrige sólo los tres errores que más pesan), ELSA Speak (pronunciación
//  sonido a sonido), Speak (fluidez diaria guiada) y YouGlish (cómo suena una
//  palabra en boca de nativos). Y la hoja de seguimiento de 14 días.
// ══════════════════════════════════════════════════════════

export const PITCH_TEMPLATE = `PRESENTE (10 s): I'm a [rol] with [n] years in [sector], and I focus on [lo que haces mejor, en una frase].
PRUEBA 1 (15 s): Right now I [qué haces hoy] at [empresa]. [Una cifra: resultado medible].
PRUEBA 2 (15 s): Before that, I [otro logro]. That taught me [habilidad que pide la oferta].
POR QUÉ AQUÍ (15 s): What I'm looking for now is [qué buscas]. That's exactly what I saw in [algo concreto de la empresa].
PUENTE (5 s): So I'd love to understand [pregunta que devuelve la conversación].`;

export const PITCH_EXAMPLE = `I'm a product manager with six years in fintech, and I focus on one thing: making payments feel effortless. Right now I lead the checkout team at Cobalto Pagos, a payments company in Spain: seven engineers across three time zones, fully remote. Last year we redesigned the checkout end to end, and conversion went up eighteen percent. Before that, I launched our product in Portugal and Mexico in under a year, which taught me how to work with local teams without slowing them down. What I'm looking for now is a remote-first company where decisions are driven by data and good writing. That's exactly what I saw in Quillfern's handbook on async work. So I'd love to understand what success looks like for this role in the first six months.`;

export const PROMPT_PITCH = `Act as an interview coach for remote jobs at international companies. I am a Spanish speaker with a B1–B2 level of English.

Here is my CV:
[PEGA TU CV]

Here is the job description:
[PEGA LA OFERTA]

Write my 60-second "Tell me about yourself" in spoken English, between 125 and 145 words, with this structure:
1. Present (10 s): role, years, sector and what I focus on.
2. Proof 1 (15 s): what I do now, with ONE number from my CV.
3. Proof 2 (15 s): an earlier achievement and the skill it proves, chosen because the job description asks for it.
4. Why here (15 s): what I want next and one specific thing about this company (leave [BRACKETS] if you don't know it).
5. Bridge (5 s): a question that hands the conversation back.

Rules: short sentences (max 18 words), contractions (I'm, I've), no idioms I wouldn't use naturally, no invented numbers. Write numbers as words (eighteen percent). At the end, give me the word count and the 3 words that a Spanish speaker is most likely to mispronounce in this text.`;

export const PROMPT_ANSWERS = `Using my CV and the job description above, prepare my answers to these 15 interview questions in spoken English (B2 level):
[PEGA LAS 15 PREGUNTAS]

For each answer:
- Behavioural questions ("Tell me about a time…"): STAR in 90 seconds max (Situation 20 %, Task 20 %, Action 40 %, Result 20 %), with one real number from my CV or [BRACKETS].
- Other questions: 3–5 sentences.
- Then 5 KEYWORDS (not sentences) that I can keep next to my camera to remember the answer.
- Then 1 follow-up question the interviewer is likely to ask.

Do not invent achievements. Use "I", not "we", for my actions. Keep sentences short and easy to say.`;

export const VOICE_PROMPT = `You are a friendly but demanding interviewer for the role of [Senior Product Manager] at [Quillfern], a remote-first company. I am a Spanish speaker practising for a job interview in English.

HOW THE SESSION WORKS
1. Ask me ONE question at a time, from this list, in this order: [PEGA 2–3 PREGUNTAS DE HOY].
2. Speak slowly and clearly, with a neutral international accent. Wait until I finish. Do not interrupt.
3. After each answer, give feedback in under 40 seconds:
   - First, one thing I did well.
   - Then ONLY my top 3 errors, the ones that most affect how competent I sound: grammar, wrong word, unclear sentence or a word that sounded unclear. For each one: what I said → what a native professional would say.
   - Ignore every other small error. Do not correct my accent unless it changed the meaning.
4. Ask me to repeat the answer once, using the 3 corrections. Then say "Better" or tell me the one thing still missing.
5. If I say "hard mode", ask a natural follow-up question about my answer, as a real interviewer would.
6. If I freeze or say "help", give me the first 5 words of a good answer and let me continue.

At the end, when I say "finish", summarise: my 3 most repeated errors today and one phrase to practise tomorrow.`;

export const ANALYSIS_PROMPT = `Here is the transcript of my voice practice session (it is above in this chat).
1. Count my filler words (eh, um, like, you know, so…) and list them with the number of times.
2. List my 5 most repeated errors in a table: what I said | correct version | type (grammar, word choice, false friend, structure).
3. Rewrite my 2 weakest answers in spoken B2 English, keeping my content and my numbers.
4. Give me 5 words or phrases to practise in ELSA Speak tomorrow.
Be concise. Do not invent content I did not say.`;

export const QUESTIONS = [
  { n: 1, g: "Tú", q: "Tell me about yourself." },
  { n: 2, g: "Tú", q: "Why are you leaving your current job?" },
  { n: 3, g: "Tú", q: "Why do you want to work at Quillfern?" },
  { n: 4, g: "Tú", q: "What makes you a good fit for this role?" },
  { n: 5, g: "Experiencia", q: "What's the achievement you're most proud of?" },
  { n: 6, g: "Experiencia", q: "Tell me about a time you failed." },
  { n: 7, g: "Experiencia", q: "Tell me about a conflict with a stakeholder." },
  { n: 8, g: "Experiencia", q: "Tell me about a decision you made with incomplete data." },
  { n: 9, g: "Experiencia", q: "How do you prioritise when everything is urgent?" },
  { n: 10, g: "Remoto", q: "How do you work with a team across time zones?" },
  { n: 11, g: "Remoto", q: "How do you stay productive and visible working remotely?" },
  { n: 12, g: "Trampa", q: "What's your greatest weakness?" },
  { n: 13, g: "Trampa", q: "Where do you see yourself in three years?" },
  { n: 14, g: "Trampa", q: "What are your salary expectations?" },
  { n: 15, g: "Cierre", q: "Do you have any questions for us?" },
] as const;

export const QUESTIONS_TEXT = QUESTIONS.map((x) => `${x.n}. ${x.q}`).join("\n");

export const PHRASES_TIME = [
  "That's a good question. Let me think about it for a second.",
  "Let me make sure I understand: you're asking about…, right?",
  "There are two parts to that. First…",
  "The best example I can think of is…",
  "Could you repeat the last part? The audio cut out for a second.",
] as const;

export const PHRASES_REPAIR = [
  "Sorry, let me rephrase that.",
  "What I mean is…",
  "Sorry, I meant fifteen, not fifty.",
  "Let me put it another way.",
  "Does that answer your question?",
] as const;

export const PHRASE_BANK = `GANAR TIEMPO
${PHRASES_TIME.map((p) => `- ${p}`).join("\n")}

REPARAR UN ERROR SIN PERDER EL HILO
${PHRASES_REPAIR.map((p) => `- ${p}`).join("\n")}

CERRAR UNA RESPUESTA
- So, in short: [una frase].
- I can go deeper into the numbers if that's useful.`;

export const FALSE_FRIENDS = [
  ["actually", "en realidad (no «actualmente» → currently)"],
  ["eventually", "al final (no «eventualmente» → occasionally)"],
  ["assist", "ayudar (no «asistir» a una reunión → attend)"],
  ["career", "trayectoria profesional (no «carrera» universitaria → degree)"],
  ["sensible", "sensato (no «sensible» → sensitive)"],
  ["realise", "darse cuenta (no «realizar» → carry out)"],
] as const;

export const ROUTINE = [
  { m: "0–3", k: "Calienta", what: "Shadowing: escucha tu pitch con «Leer en voz alta» y repítelo encima, a la vez." },
  { m: "3–5", k: "Pronuncia", what: "ELSA Speak: las 5 palabras que te dio el análisis de ayer." },
  { m: "5–12", k: "Entrevista", what: "Modo de voz de ChatGPT: 2 preguntas del día, sus 3 correcciones y repetir." },
  { m: "12–15", k: "Apunta", what: "Hoja: muletillas, errores, fluidez de 1 a 5 y segundos del pitch." },
] as const;

export const INGLES_TEMPLATE = `# Entrevista en inglés sin bloquearte · Tu kit (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega, product manager en Cobalto Pagos (empresa ficticia), prepara su entrevista con Quillfern (fintech ficticia, Dublín). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: rutina-speaking-14-dias.xlsx, respuestas-entrevista-ingles.docx, prompts-voz-chatgpt.md,
pronunciacion-50-palabras.csv, rutina-14-dias.ics y chuleta-camara.png.

## 1. Tu pitch de 60 segundos (125–145 palabras)
${PITCH_TEMPLATE}

Ejemplo (${PITCH_EXAMPLE.split(/\s+/).length} palabras):
${PITCH_EXAMPLE}

## 2. Las 15 preguntas que vas a oír
${QUESTIONS_TEXT}

Para cada una: STAR en 90 segundos si empieza por «Tell me about a time» (S 20 % · T 20 % · A 40 % · R 20 %), 3–5 frases si no.
Y 5 palabras clave por respuesta para la chuleta, nunca el texto entero.

## 3. Banco de frases
${PHRASE_BANK}

## 4. Falsos amigos y errores que te delatan
${FALSE_FRIENDS.map(([a, b]) => `- ${a}: ${b}`).join("\n")}
- «I'm working here since 2020» → I've been working here since 2020.
- «I have experience of 6 years» → I have six years of experience in…
- Números: fifTEEN / FIFty, eighTEEN / EIGHty. Si dudas, añade: «fifteen, one-five».
- Terminación -ed: worked y launched suenan con /t/; needed y started añaden una sílaba.

## 5. La rutina de 15 minutos (14 días)
${ROUTINE.map((r) => `- Min ${r.m} · ${r.k}: ${r.what}`).join("\n")}
- Días 7 y 14: simulacro completo (pitch cronometrado + 6 preguntas en «hard mode»).

## Prompts

### Pitch desde tu CV
${PROMPT_PITCH}

### Las 15 respuestas
${PROMPT_ANSWERS}

### Instrucciones del entrevistador de voz (pégalo en el proyecto o al empezar)
${VOICE_PROMPT}

### Análisis de la transcripción
${ANALYSIS_PROMPT}
`;

export const VIDEO: VideoScript = {
  slug: "ingles-entrevistas",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy preparas tu entrevista en inglés y montas una rutina de quince minutos al día para no bloquearte."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un pitch de sesenta segundos, construido desde tu CV y cronometrado."],
        [5500, "Tus quince respuestas clave, con cinco palabras de apoyo para cada una."],
        [11000, "Un entrevistador de voz que te corrige sólo los tres errores que más pesan."],
        [16500, "Y una rutina de catorce días en tu calendario, con una hoja que mide cómo mejoras."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4000, "Para ensayar en voz alta: el modo de voz de ChatGPT, Gemini Live o Claude."],
        [9000, "Gana ChatGPT: al colgar, la transcripción queda en el chat y la puedes analizar."],
        [14500, "Para la pronunciación: ELSA Speak, frente a BoldVoice o YouGlish. Puntúa cada sonido."],
        [20000, "Y para la fluidez de cada día, Speak. Lecciones cortas en las que hablas casi todo el rato."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar."],
        [3500, "ChatGPT, con tu cuenta. El modo de voz funciona también en el plan gratuito, con límite diario."],
        [8500, "ELSA Speak en el móvil, con siete días de prueba. Speak, también con siete días."],
        [13500, "Y YouGlish, gratis en la web, para oír una palabra en vídeos reales."],
        [17000, "Pon un recordatorio antes de que acaben las pruebas."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos."],
        [3500, "La hoja de catorce días y el documento con el pitch, las quince respuestas y el banco de frases."],
        [9000, "Los prompts para ChatGPT y cincuenta palabras que se suelen pronunciar mal."],
        [14000, "El calendario para importar y una chuleta para tener al lado de la cámara."],
      ],
    },
    {
      id: "diagnostico",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "diagnostico",
      captions: [
        [0, "Antes de preparar nada, mide de dónde partes. Graba tu respuesta a «Tell me about yourself»."],
        [5500, "Sin preparar, un minuto, con la grabadora del móvil."],
        [10000, "Nuestro ejemplo es Dani, product manager. Ochenta y ocho palabras y nueve «eh» en un minuto."],
        [16000, "Apúntalo en la hoja, día cero. Así sabrás cuánto has mejorado."],
        [20000, "Te toca: graba tu minuto y anota tu punto de partida."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "pitch-estructura",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El pitch no es tu vida entera. Son cinco bloques en sesenta segundos."],
        [5000, "Presente, diez segundos: qué haces y en qué te centras."],
        [9500, "Dos pruebas de quince segundos, cada una con una cifra de tu CV."],
        [14500, "Por qué esta empresa, con algo concreto que has leído de ella."],
        [19000, "Y un puente: una pregunta que devuelve la conversación. Así no se hace el silencio."],
      ],
    },
    {
      id: "pitch-gpt",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "pitch",
      captions: [
        [0, "En ChatGPT pegamos el prompt del kit, el CV y la oferta."],
        [5500, "Pide entre ciento veinticinco y ciento cuarenta y cinco palabras: es un minuto a ritmo tranquilo."],
        [11000, "Frases cortas, contracciones y los números escritos con letras, para leerlos sin dudar."],
        [16500, "Ciento treinta palabras. Y al final, las tres que te costará pronunciar."],
        [21500, "Te toca: genera tu pitch, léelo en voz alta y cronométralo."],
      ],
    },
    {
      id: "preguntas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Estas son las quince preguntas que vas a oír en casi cualquier entrevista remota."],
        [5000, "Cuatro sobre ti. Cinco de experiencia, que empiezan por «Tell me about a time»."],
        [11000, "Dos sobre trabajar en remoto, que en una empresa distribuida pesan mucho."],
        [16000, "Y las trampas: tu debilidad, tus planes y tu expectativa salarial."],
        [20500, "La última siempre llega: «¿Tienes preguntas?». Ten dos preparadas."],
      ],
    },
    {
      id: "respuestas-gpt",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "respuestas",
      captions: [
        [0, "Pedimos las quince respuestas en el mismo chat, que ya conoce tu CV."],
        [5000, "Las de experiencia, con el método STAR en noventa segundos: el cuarenta por ciento es lo que hiciste tú."],
        [11500, "Y lo importante: cinco palabras clave por respuesta, no el texto."],
        [16500, "Si memorizas el texto y te olvidas de una palabra, te bloqueas. Con cinco palabras, sigues."],
        [21500, "Te toca: genera tus respuestas y pasa las palabras clave a tu documento."],
      ],
    },
    {
      id: "frases-tiempo",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Bloquearse no es no saber inglés. Es quedarse sin una frase para ganar tres segundos."],
        [5500, "Para pensar: «That's a good question. Let me think about it for a second»."],
        [11000, "Para asegurarte: «Let me make sure I understand: you're asking about…, right?»."],
        [16500, "Y en remoto, la mejor: «The audio cut out for a second». Nadie lo pone en duda."],
      ],
    },
    {
      id: "frases-reparar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "frases",
      captions: [
        [0, "Y si te equivocas, no vuelvas a empezar. Repara y sigue."],
        [4500, "«Sorry, let me rephrase that». «What I mean is…»."],
        [9500, "El error típico en español: fifty por fifteen. Se arregla con «one-five»."],
        [14500, "Cierra cada respuesta con «Does that answer your question?». Les cede el turno."],
        [18500, "Te toca: elige tus seis frases y practícalas en voz alta."],
      ],
    },
    {
      id: "voz-config",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, el entrevistador. En ChatGPT, crea un proyecto: Entrevista Quillfern."],
        [5000, "En las instrucciones, pega el prompt del entrevistador del kit."],
        [10000, "La regla clave: después de cada respuesta, sólo tus tres errores más importantes."],
        [15500, "Si te corrige todo, dejas de hablar. Con tres, mejoras sin perder fluidez."],
        [20000, "Y pulsa el botón de voz del cuadro de mensaje."],
      ],
    },
    {
      id: "voz-sesion",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Empieza la entrevista. Te hace una pregunta y espera a que termines."],
        [6000, "Dani responde: «I am working in Cobalto since 2020»…"],
        [11000, "El entrevistador primero dice lo que ha ido bien. Luego, las tres correcciones."],
        [16500, "«I've been working at Cobalto since 2020». Presente perfecto y at, no in."],
        [22000, "Y te pide repetirla. La segunda vez, la frase ya sale sola."],
      ],
    },
    {
      id: "voz-transcripcion",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "voz",
      captions: [
        [0, "Al terminar, la transcripción queda en el chat. Ahí está el truco."],
        [5000, "Pegamos el prompt de análisis: muletillas, errores repetidos y dos respuestas reescritas."],
        [11000, "Siete «eh», cuatro «like». Y un error que se repite tres veces."],
        [16000, "Te toca: haz tu primera sesión de voz con dos preguntas y analiza la transcripción."],
      ],
    },
    {
      id: "elsa",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La pronunciación, con ELSA Speak. ChatGPT te entiende aunque digas mal un sonido; tu entrevistador, quizá no."],
        [6000, "Busca las palabras de tu pitch. Eighteen: ELSA marca en rojo el sonido que falla."],
        [12000, "Y el acento de la palabra: eighTEEN, no EIGHty. Cambia la cifra entera."],
        [17000, "El analizador de discurso puntúa un minuto de habla libre. Úsalo con tu pitch."],
      ],
    },
    {
      id: "falsos-amigos",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "pronunciacion",
      captions: [
        [0, "Hay errores que no son de pronunciación y que suenan peor: los falsos amigos."],
        [4500, "Actually no es actualmente. Eventually no es eventualmente. Assist no es asistir."],
        [10000, "Y la terminación -ed: worked suena con t, needed con una sílaba más."],
        [14500, "¿Dudas de cómo se dice stakeholder? YouGlish te enseña vídeos reales donde alguien lo dice."],
        [18500, "Te toca: practica tus cinco palabras en ELSA y revisa la lista del kit."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "rutina",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Esto funciona si lo haces cada día. Quince minutos, catorce días."],
        [4500, "Tres minutos de shadowing: escucha tu pitch y repítelo encima, a la vez."],
        [9500, "Dos de ELSA. Siete de entrevista de voz. Y tres para apuntar."],
        [15000, "Importa el archivo de calendario del kit: catorce citas a las ocho y media."],
        [19500, "Los días siete y catorce, simulacro completo en modo difícil."],
      ],
    },
    {
      id: "tracker",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "La hoja te dice si mejoras, no tu sensación."],
        [4500, "Cada día, muletillas, errores repetidos y fluidez de uno a cinco."],
        [10000, "En el ejemplo, Dani baja de nueve muletillas a dos y su pitch se queda en cincuenta y ocho segundos."],
        [16000, "Si un error aparece tres días, la hoja lo marca: ese es tu trabajo de mañana."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3000, "Memorizar el texto palabra por palabra. Arreglo: cinco palabras clave."],
        [8000, "Pedir que te corrijan todo. Arreglo: tres errores por respuesta."],
        [13000, "Traducir del español en la cabeza. Arreglo: frases cortas, sujeto y verbo."],
        [18000, "Y hablar rápido para parecer fluido. Arreglo: un poco más despacio de lo normal."],
      ],
    },
    {
      id: "dia-entrevista",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "El día de la entrevista. La chuleta, pegada junto a la cámara: cinco palabras por pregunta."],
        [5500, "Auriculares con micrófono, y la ventana de la videollamada justo debajo de la cámara."],
        [10500, "Calienta diez minutos antes con tu pitch. Nunca entres en frío."],
        [15000, "Y respira antes de cada respuesta. Dos segundos de silencio suenan a seguridad."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Tu pitch, por debajo de sesenta segundos."],
        [4500, "Las quince respuestas con sus palabras clave, y la chuleta impresa."],
        [9000, "El proyecto del entrevistador listo y tu primera sesión analizada."],
        [13500, "Y las catorce citas en tu calendario."],
        [17000, "Te toca: repasa la lista y agenda tus catorce días desde hoy."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: pitch, quince respuestas, entrevistador de voz y una rutina para catorce días."],
        [5500, "Te llevas la hoja, el documento, los prompts, la lista de pronunciación, el calendario y la chuleta."],
        [11000, "Siguiente challenge: negocia tu oferta remota con datos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "diagnostico",
      title: "Mide tu punto de partida",
      minutes: 3,
      steps: [
        "Abre la grabadora del móvil (Notas de voz en iPhone, Grabadora en Android).",
        "Responde sin preparar a «Tell me about yourself» durante 60 segundos.",
        "Escúchala y cuenta: palabras (aprox.), «eh/um/like» y veces que te quedas en blanco.",
        "Abre rutina-speaking-14-dias.xlsx › pestaña Rutina y rellena la fila Día 0 (celdas amarillas).",
      ],
    },
    {
      id: "pitch",
      title: "Genera y cronometra tu pitch de 60 segundos",
      minutes: 5,
      steps: [
        "chatgpt.com › Nuevo chat. Pega el prompt de abajo y sustituye [PEGA TU CV] y [PEGA LA OFERTA].",
        "Revisa que no haya cifras inventadas: cada número tiene que estar en tu CV.",
        "Léelo en voz alta con el cronómetro del móvil. Si pasa de 60 s, quita la frase más larga, no aceleres.",
        "Copia la versión final en respuestas-entrevista-ingles.docx › apartado 1 y apunta los segundos en la hoja.",
      ],
      copy: { label: "Copiar prompt del pitch", text: PROMPT_PITCH },
    },
    {
      id: "respuestas",
      title: "Prepara tus 15 respuestas y sus palabras clave",
      minutes: 6,
      steps: [
        "En el mismo chat, pega el prompt de respuestas de prompts-voz-chatgpt.md con las 15 preguntas de abajo.",
        "Cambia «Quillfern» en la pregunta 3 por tu empresa. Revisa que cada logro sea tuyo y use «I».",
        "Pasa a respuestas-entrevista-ingles.docx las 5 palabras clave de cada respuesta, no el texto entero.",
        "Para la 14 (salario), usa la respuesta de desvío del documento: la trabajamos en el challenge de negociación.",
      ],
      copy: { label: "Copiar las 15 preguntas", text: QUESTIONS_TEXT },
    },
    {
      id: "frases",
      title: "Elige tus 6 frases de rescate",
      minutes: 3,
      steps: [
        "De respuestas-entrevista-ingles.docx › Banco de frases, marca 3 para ganar tiempo y 3 para reparar.",
        "Dilas en voz alta tres veces cada una, como si estuvieras en la llamada.",
        "Escríbelas en tu chuleta (chuleta-camara.png es la referencia) para tenerlas a la vista.",
      ],
      copy: { label: "Copiar banco de frases", text: PHRASE_BANK },
    },
    {
      id: "voz",
      title: "Tu primera sesión con el entrevistador de voz",
      minutes: 6,
      steps: [
        "chatgpt.com › Proyectos › Nuevo proyecto «Entrevista [empresa]» › Instrucciones: pega el texto de abajo con tu puesto, la empresa y 2 preguntas.",
        "Abre un chat en el proyecto y pulsa el botón de voz del cuadro de mensaje (en el móvil, el icono de voz).",
        "Di «Let's start». Responde, escucha las 3 correcciones y repite la respuesta.",
        "Di «finish» y cierra la voz. En el chat, con la transcripción, pega el prompt de análisis de prompts-voz-chatgpt.md.",
        "Apunta en la hoja las muletillas, los errores repetidos y tu fluidez de 1 a 5.",
      ],
      copy: { label: "Copiar instrucciones del entrevistador", text: VOICE_PROMPT },
    },
    {
      id: "pronunciacion",
      title: "Pule tus 5 palabras difíciles",
      minutes: 4,
      steps: [
        "Abre ELSA Speak y empieza la prueba de 7 días (pon un recordatorio el día 5).",
        "Busca las 5 palabras que te dio el análisis y repítelas hasta que salgan en verde.",
        "Abre pronunciacion-50-palabras.csv: marca las que también uses en tus respuestas.",
        "Si dudas de una, ábrela en youglish.com/pronounce/[palabra]/english y escucha tres vídeos.",
      ],
      links: [{ label: "YouGlish · stakeholder", url: "https://youglish.com/pronounce/stakeholder/english" }],
    },
    {
      id: "lanza",
      title: "Agenda tus 14 días",
      minutes: 3,
      steps: [
        "Importa rutina-14-dias.ics en tu calendario (Google Calendar › Configuración › Importar y exportar).",
        "Cambia la hora si las 8:30 no te encajan: 15 minutos a la misma hora cada día.",
        "En la pestaña Rutina de rutina-speaking-14-dias.xlsx, escribe tu fecha de inicio y la de tu entrevista (celdas amarillas).",
        "Imprime tu chuleta o pégala en un pósit junto a la cámara.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Kit de entrevista en inglés: pitch, 15 respuestas, frases y prompts",
  template: INGLES_TEMPLATE,
  filename: "kit-entrevista-ingles.md",
  checklist: [
    { key: "diagnostico", label: "Punto de partida", detail: "Un minuto grabado sin preparar, con palabras, muletillas y bloqueos apuntados en el Día 0." },
    { key: "pitch", label: "Pitch de 60 segundos", detail: "125–145 palabras, cinco bloques, dos cifras reales de tu CV y una pregunta puente al final." },
    { key: "respuestas", label: "15 respuestas", detail: "STAR en 90 segundos para las de experiencia y 5 palabras clave por respuesta, sin texto memorizado." },
    { key: "frases", label: "6 frases de rescate", detail: "Tres para ganar tiempo y tres para reparar un error, dichas en voz alta." },
    { key: "proyecto", label: "Entrevistador de voz", detail: "Proyecto de ChatGPT con las instrucciones: una pregunta cada vez, sólo 3 errores y repetir." },
    { key: "sesion", label: "Primera sesión analizada", detail: "Transcripción con muletillas contadas, 5 errores repetidos y 2 respuestas reescritas." },
    { key: "pronunciacion", label: "Pronunciación", detail: "Tus 5 palabras difíciles en verde en ELSA, números en -teen/-ty y falsos amigos revisados." },
    { key: "rutina", label: "Rutina de 14 días", detail: "14 citas de 15 minutos en tu calendario y simulacros completos los días 7 y 14." },
    { key: "chuleta", label: "Chuleta junto a la cámara", detail: "Palabras clave por pregunta y tus frases de rescate, en un pósit o impresa." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu pitch de 60 segundos, 15 respuestas listas y un entrevistador de voz con IA en una rutina de 14 días.",
  template: "Hoja de seguimiento de 14 días, documento de respuestas y frases, prompts de voz, 50 palabras, calendario .ics y chuleta.",
  checklist: "Punto de partida, pitch, 15 respuestas, frases de rescate, entrevistador de voz, pronunciación, rutina y chuleta.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Ensayar la entrevista en voz alta con quien te corrija",
      pick: {
        name: "ChatGPT (modo de voz)",
        signup: "https://chatgpt.com/auth/login",
        why: "Conversación por voz en la web y en el móvil; al terminar, la transcripción queda en el chat para analizarla por escrito. Con un Proyecto, las instrucciones del entrevistador se quedan guardadas.",
        plan: "Gratis con voz limitada. En Go y Plus, 3 horas de voz cada 24 horas (Plus: 20 $/mes, se cobra en euros con IVA).",
      },
      reason: "Lo decisivo es poder repasar después lo que dijiste: ChatGPT guarda la transcripción de la sesión de voz en el chat, así que el mismo chat cuenta tus muletillas y tus errores repetidos. Gemini Live conversa muy bien y Claude también tiene voz en sus apps, pero aquí manda el Proyecto con instrucciones fijas más la transcripción para analizar, y el plan gratuito basta para empezar.",
      alternatives: [
        {
          name: "Gemini Live",
          signup: "https://gemini.google.com/app",
          why: "Conversación por voz fluida en la app de Gemini; útil para practicar respuestas libres sin preparar.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
        {
          name: "Claude (voz en la app)",
          signup: "https://claude.ai/login",
          why: "Modo de voz en las apps móviles y Proyectos con instrucciones, con un inglés muy natural al reescribir respuestas.",
          plan: "Gratis. Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
          deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
        },
      ],
    },
    {
      job: "Corregir la pronunciación sonido a sonido",
      pick: {
        name: "ELSA Speak",
        signup: "https://elsaspeak.com/en/elsa-subscription",
        why: "Puntúa cada sonido y el acento de la palabra, con analizador de discurso libre y role-plays de situaciones reales.",
        plan: "Versión gratuita limitada. App Store España (4 dic. 2026): ELSA Pro 3 meses 24,00 €; ELSA Premium 1 año 109,99 €. El precio cambia por tienda y promoción.",
        deal: { text: "Prueba gratuita de 7 días.", url: "https://elsaspeak.com/en/elsa-subscription" },
      },
      reason: "Para quien habla español, lo que más confunde al entrevistador son sonidos y acentos concretos (fifteen y fifty, worked con t): ELSA los señala en rojo uno a uno y deja repetir hasta que salen bien. BoldVoice trabaja el acento americano con vídeos de coaches y cuesta más; YouGlish es gratis y perfecto para oír una palabra en contexto, pero no te corrige.",
      alternatives: [
        {
          name: "BoldVoice",
          signup: "https://start.boldvoice.com/join",
          why: "Entrenamiento de acento americano con vídeos de coaches y corrección por sonido.",
          plan: "App Store España (4 dic. 2026): Premium 12 meses 139,99 €.",
          deal: { text: "Los primeros 7 días gratis.", url: "https://www.boldvoice.com/" },
        },
        {
          name: "YouGlish",
          signup: "https://youglish.com/",
          why: "Busca una palabra y te enseña vídeos reales donde alguien la dice, con filtro de acento (EE. UU., Reino Unido, Australia…).",
          plan: "Gratis en la web.",
        },
      ],
    },
    {
      job: "Ganar fluidez con práctica diaria guiada",
      pick: {
        name: "Speak",
        signup: "https://app.speak.com/us-en/try?showOnboarding",
        why: "Lecciones cortas en las que hablas casi todo el tiempo, con un tutor de IA que responde y corrige.",
        plan: "App Store España (4 dic. 2026): Premium 14,99 €/mes o 79,99 €/año; Premium Plus 29,99 €/mes o 159,99 €/año.",
        deal: { text: "Prueba gratuita de 7 días.", url: "https://www.speak.com/" },
      },
      reason: "Es el complemento para los días en que no toca entrevista: te hace hablar desde el primer minuto y sube la fluidez general, no sólo las 15 respuestas. Praktika es más barata y conversa con avatares; el diccionario de Cambridge sirve para resolver una duda concreta. Si sólo vas a pagar una app, elige ELSA y deja Speak para después de la entrevista.",
      alternatives: [
        {
          name: "Praktika",
          signup: "https://praktika.ai/",
          why: "Tutores de IA con avatar para conversar sobre temas y situaciones, también de trabajo.",
          plan: "App Store España (4 dic. 2026): Premium 1 mes 9,99 €; 1 año 79,99 €.",
        },
        {
          name: "Cambridge Dictionary",
          signup: "https://dictionary.cambridge.org/dictionary/english/stakeholder",
          why: "Audio británico y americano de cada palabra y ejemplos de uso; para comprobar una duda en segundos.",
          plan: "Gratis en la web.",
        },
      ],
    },
  ],
  files: [
    { file: "rutina-speaking-14-dias.xlsx", label: "Hoja de seguimiento de 14 días (Excel / Google Sheets)", description: "Instrucciones, Rutina (fechas y preguntas del día calculadas desde tu fecha de inicio), Preguntas (las 15 con su estado), Errores (detecta los que se repiten) y Panel con la evolución de muletillas y fluidez. Datos de ejemplo de Dani; rellena lo amarillo." },
    { file: "respuestas-entrevista-ingles.docx", label: "Pitch, 15 respuestas y banco de frases", description: "Plantilla del pitch en 5 bloques con el ejemplo, las 15 preguntas con hueco para tus palabras clave, respuestas de ejemplo STAR, banco de frases para ganar tiempo y reparar, falsos amigos y la respuesta de desvío para el salario." },
    { file: "prompts-voz-chatgpt.md", label: "Prompts del entrevistador de voz", description: "Pitch desde el CV, las 15 respuestas, instrucciones del entrevistador (sólo los 3 errores principales), modo difícil, análisis de la transcripción y simulacro final." },
    { file: "pronunciacion-50-palabras.csv", label: "50 palabras que se suelen pronunciar mal", description: "Palabras de entrevista y de trabajo remoto con la sílaba fuerte en mayúsculas, el error típico de quien habla español, una frase de ejemplo y el enlace de YouGlish." },
    { file: "rutina-14-dias.ics", label: "Calendario de 14 días", description: "14 citas de 15 minutos a las 8:30 con la tarea de cada día y los simulacros de los días 7 y 14. Impórtalo en Google Calendar, Outlook o Calendario de Apple." },
    { file: "chuleta-camara.png", label: "Chuleta para tener junto a la cámara", description: "Imagen de ejemplo con las palabras clave del pitch, las frases de rescate y tres recordatorios. Úsala como modelo de la tuya." },
  ],
  tricks: [
    { title: "La regla de los 3 errores", body: "Si la IA te corrige todo, piensas en la gramática y dejas de hablar. En el prompt, limita la corrección a los 3 errores que más afectan a cómo de competente suenas y pide repetir la respuesta. Lo demás se corrige solo con la práctica." },
    { title: "La transcripción es el oro", body: "Al terminar una sesión de voz, ChatGPT deja la transcripción en el chat. Pide ahí, por escrito, el recuento de muletillas y tus 5 errores más repetidos: es el diagnóstico que un profesor tardaría una clase en hacer." },
    { title: "125–145 palabras son un minuto", body: "A ritmo de entrevista se habla más despacio que en una charla. Pide el pitch con ese rango y escribe los números con letras («eighteen percent»): así no dudas al leerlos ni lo estiras sin darte cuenta." },
    { title: "-teen o -ty: dilo dos veces", body: "Fifteen y fifty se confunden por el acento de la palabra (fifTEEN, FIFty). En una cifra importante, añade «one-five»: «fifteen, one-five, percent» suena natural y no deja lugar a dudas." },
    { title: "«The audio cut out»", body: "En una entrevista en remoto, pedir que repitan por la conexión es normal y nadie lo pone en duda. «Sorry, the audio cut out for a second. Could you repeat the last part?» te da tiempo sin admitir que no lo has entendido." },
    { title: "Shadowing con tu propio pitch", body: "Pulsa «Leer en voz alta» en el mensaje con tu pitch y habla a la vez que la voz, sin pausa. Tres minutos al día fijan ritmo y entonación mejor que leerlo diez veces en silencio." },
    { title: "Cinco palabras, nunca el texto", body: "Lo que bloquea es buscar la palabra exacta del texto memorizado. Ten junto a la cámara cinco palabras clave por respuesta: te guían sin atarte y no se nota que miras." },
    { title: "Presente perfecto para tu trayectoria", body: "«I'm working here since 2020» es el error que más delata a quien habla español. Lo correcto: «I've been working at Cobalto since 2020» o «for six years». Pide al entrevistador que lo vigile en cada sesión." },
  ],
};
