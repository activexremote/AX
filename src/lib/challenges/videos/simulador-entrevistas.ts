import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 32 · Simulador de entrevistas con IA: practica con un
//  entrevistador que te puntúa. Versión PRO (línea Remote Professional).
//
//  El caso que se construye en pantalla es INVENTADO: Dani Ortega, Customer
//  Success Manager ficticio de Sevilla, se prepara para la oferta «Senior
//  Customer Success Manager · Remote (EMEA)» de Lumora, una empresa SaaS
//  también inventada. Las puntuaciones de las cinco sesiones y las métricas
//  de expresión son de ejemplo: las mismas que en los descargables
//  (scripts/challenges/simulador-entrevistas/build.py).
//
//  Herramientas, por orden: ChatGPT en modo voz (el entrevistador),
//  OBS Studio (grabarte), Yoodli y el Entrenador de discursos de PowerPoint
//  (muletillas y ritmo), Google Interview Warmup (calentamiento) y la hoja
//  de rúbrica. Comprobado el 4 dic. 2026: ChatGPT Voice pasa a «Live» el
//  11 dic. 2026 (Advanced y Standard se retiran); el plan gratuito tiene
//  acceso limitado y la transcripción que deja en el chat no es literal.
// ══════════════════════════════════════════════════════════

/** La oferta resumida en lo que el entrevistador va a evaluar. */
export const JOB_TEMPLATE = `Puesto y empresa:
Modalidad y husos horarios (p. ej. «remoto EMEA, solapamiento 10:00–15:00 CET»):
Las 5 competencias que pide la oferta (con SUS palabras):
1.
2.
3.
4.
5.
Herramientas que nombra:
Lo que más les preocupa (lee entre líneas: «async-first», «autonomía», «ambigüedad»…):
Ronda que vas a practicar (cribado con recruiter / hiring manager / panel):
Idioma de la entrevista:`;

export const JOB_EXAMPLE = `Puesto y empresa: Senior Customer Success Manager · Lumora (SaaS de gestión de clínicas, ficticia)
Modalidad: remoto EMEA, async-first, solapamiento 10:00–15:00 CET
Competencias:
1. Retención y expansión de una cartera de ~40 cuentas (NRR)
2. Onboarding de clientes nuevos en 30 días
3. Comunicación escrita y asíncrona (updates semanales, docs en Notion)
4. Autonomía: priorizar sin supervisión
5. Colaboración con Producto y Ventas en husos distintos
Herramientas: HubSpot, Notion, Loom, Slack
Lo que les preocupa: que la persona funcione sin reuniones y escriba claro
Ronda: hiring manager (45 min)
Idioma: inglés`;

/** El prompt largo que convierte ChatGPT en un entrevistador que repregunta y puntúa. */
export const SYSTEM_PROMPT = `Vas a ser mi entrevistador o entrevistadora en una simulación realista por voz. No eres mi coach durante la entrevista: eres quien decide si paso de ronda.

LA OFERTA (pégala entera debajo o resúmela con la plantilla)
"""
[OFERTA]
"""

TU PERSONAJE
- Eres [hiring manager / recruiter / panel] de [EMPRESA]. Llevas 6 años en el equipo, eres amable pero exigente y tienes poco tiempo.
- Hablas en [inglés / español]. Si te lo pido, cambias de idioma sin salir del personaje.
- Conoces la oferta de arriba: tus preguntas salen de sus competencias, sus herramientas y lo que les preocupa. Es un puesto en remoto: incluye siempre preguntas de comunicación asíncrona, husos horarios y autonomía.

CÓMO LLEVAS LA ENTREVISTA
1. Empieza presentándote en una frase y haz la primera pregunta. Nada más.
2. UNA pregunta cada vez. Espera a que termine. Termino cada respuesta diciendo «listo»: si me quedo en silencio, NO es que haya terminado.
3. Después de cada respuesta, haz como máximo 2 repreguntas que busquen lo que falta: la cifra, mi papel exacto («¿qué hiciste tú, no el equipo?»), el resultado, qué harías distinto.
4. Si respondo en general («normalmente yo…»), pide un ejemplo concreto y real.
5. Si me alargo más de 2 minutos, interrúmpeme con educación, como haría una persona real.
6. No me des pistas, ni feedback, ni ánimos durante la entrevista. Reacciona como un entrevistador neutral («Entiendo. Siguiente pregunta…»).
7. Haz entre 6 y 8 preguntas principales en este orden: presentación → motivación por el puesto y por el remoto → 2 de competencias de la oferta → 2 de trabajo en remoto (asíncrono, husos, autonomía) → 1 de conflicto o error → mis preguntas para ti.
8. Responde a mis preguntas finales como lo haría la empresa, sin inventar datos concretos (sueldo, beneficios): si no lo sabes, di que lo verá la persona de RR. HH.

CUANDO YO DIGA «FIN DE LA ENTREVISTA»
Sal del personaje y dame, por escrito:
A) Una tabla con estas 5 filas, nota de 1 a 5 y la frase mía que lo justifica (cita literal o casi):
   - Estructura (situación → acción → resultado, sin rodeos)
   - Evidencia (cifras, ejemplos reales, mi papel concreto)
   - Encaje con la oferta (uso sus competencias y palabras)
   - Comunicación en remoto (asíncrono, husos, autonomía, herramientas)
   - Claridad y concisión (respuestas de 60–120 segundos, sin relleno)
B) La nota media ponderada (pesos 25 / 25 / 20 / 20 / 10) sobre 100 y si pasaría de ronda (sí / dudoso / no) con una frase de motivo.
C) Mis 3 mejoras más importantes, cada una con un «en vez de decir X, di Y».
D) Mi respuesta más floja, reescrita en mi voz y con mis datos (si falta un dato, ponlo entre [CORCHETES]; no inventes cifras).
E) La pregunta que me harías en la siguiente ronda para comprobar mi punto débil.

REGLAS
- Nunca inventes datos sobre mí. Puntúa solo lo que he dicho.
- Sé honesto: un 3 es «aceptable», un 5 es «contrataría mañana». No regales notas.
- Empieza ya: preséntate y haz la primera pregunta.`;

/** Lo que se escribe al terminar, por texto: así la rúbrica sale en tabla. */
export const RUBRIC_PROMPT = `FIN DE LA ENTREVISTA.
Dame la evaluación por escrito con el formato A–E de tus instrucciones. La tabla de la parte A con columnas: Criterio | Nota (1–5) | Frase que lo justifica.
Al final, una línea para copiar en mi hoja con las 5 notas separadas por tabuladores, en este orden: Estructura, Evidencia, Encaje, Remoto, Claridad.`;

export const REWRITE_PROMPT = `Toma mi respuesta a «[PREGUNTA]» de la transcripción y reescríbela:
- 60–120 segundos hablada (unas 160–300 palabras), en [idioma].
- Estructura: contexto en 1 frase → mi acción (yo, no «nosotros») → resultado con cifra → qué aprendí o haría distinto.
- Usa estas palabras de la oferta donde encajen: [palabras].
- No inventes cifras: si faltan, [CORCHETES].
Después, dame 3 repreguntas difíciles que me harían sobre esa respuesta.`;

/** Las 10 preguntas que salen siempre en entrevistas para puestos en remoto. */
export const REMOTE_QUESTIONS: readonly { q: string; en: string; mide: string }[] = [
  { q: "¿Por qué quieres trabajar en remoto y por qué con nosotros?", en: "Why do you want to work remotely, and why with us?", mide: "Motivación que no sea solo «no desplazarme»" },
  { q: "¿Cómo comunicas tus avances cuando nadie te los pide?", en: "How do you keep people updated when nobody asks?", mide: "Comunicación asíncrona y escrita" },
  { q: "Cuéntame cómo trabajas con un equipo en otro huso horario.", en: "Tell me how you work with a team in a different time zone.", mide: "Husos horarios, solapamiento y traspasos" },
  { q: "Háblame de una decisión que tomaste sin poder consultar a nadie.", en: "Tell me about a decision you made without being able to check with anyone.", mide: "Autonomía y criterio" },
  { q: "¿Cómo organizas una semana sin supervisión?", en: "How do you plan a week with no one supervising you?", mide: "Priorización y autogestión" },
  { q: "Cuéntame un malentendido por escrito y cómo lo resolviste.", en: "Tell me about a written miscommunication and how you fixed it.", mide: "Claridad escrita y reparación" },
  { q: "¿Cómo construyes relación con gente a la que no ves?", en: "How do you build relationships with people you never meet in person?", mide: "Colaboración y confianza en remoto" },
  { q: "¿Qué herramientas usas y cómo es tu puesto de trabajo?", en: "What tools do you use, and what does your home setup look like?", mide: "Madurez remota y fiabilidad (conexión, espacio)" },
  { q: "Cuéntame un error que cometiste y qué cambiaste después.", en: "Tell me about a mistake you made and what you changed afterwards.", mide: "Responsabilidad y aprendizaje" },
  { q: "¿Qué necesitas de tu manager para rendir en remoto?", en: "What do you need from a manager to do your best work remotely?", mide: "Autoconocimiento y expectativas realistas" },
];

/** La estructura para las preguntas de remoto: no basta con STAR. */
export const REMOTE_FORMULA = `Para las preguntas de trabajo en remoto, responde con H.E.R.R.:
H · Hábito: qué haces siempre («cada viernes envío un update escrito de 5 líneas»).
E · Ejemplo: una vez concreta, con fecha aproximada y cifra.
R · Razón: por qué lo haces (lo que evita o lo que permite).
R · Recurso: la herramienta o plantilla que usas (Notion, Loom, Slack, un documento de traspaso).`;

export const WEAK_ANSWER = "Bueno, yo me comunico muy bien, siempre estoy disponible en Slack y si alguien necesita algo me escribe y le respondo enseguida. Creo que la comunicación es muy importante en remoto.";
export const STRONG_ANSWER = "Cada viernes envío un update escrito de cinco líneas: qué cerré, qué está en riesgo y qué necesito. En mi último puesto llevaba 38 cuentas con el equipo de producto en Bangalore; ese update evitó una reunión semanal de 45 minutos y redujo las escalas urgentes. Lo hago porque en remoto el silencio se lee como problema. Uso una plantilla en Notion y, si es algo visual, un Loom de dos minutos.";

export const SIMULATOR_TEMPLATE = `# Simulador de entrevistas con IA (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega, Customer Success Manager ficticio, prepara la oferta «Senior Customer Success Manager · Remote (EMEA)» de Lumora (empresa inventada). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: simulador-entrevistas.xlsx, prompt-entrevistador-ia.md, banco-10-preguntas-remoto.docx, guion-grabacion-y-revision.md, plan-7-sesiones.csv y rubrica-entrevista-a4.png.
Herramientas y precios comprobados el 4 dic. 2026; cambian.

## 1. La oferta en una ficha
${JOB_TEMPLATE}

Ejemplo:
${JOB_EXAMPLE}

## 2. El entrevistador (ChatGPT, modo voz)
1. chatgpt.com › chat nuevo › pega el prompt de abajo con tu oferta y envíalo por TEXTO.
2. Cuando responda con su presentación, pulsa el botón de voz («Start Voice» en la web; icono de voz en el móvil).
3. Termina cada respuesta diciendo «listo». Al acabar, sal de la voz y escribe el prompt de rúbrica: la tabla sale mejor por escrito.
4. La transcripción que queda en el chat no es literal: para medir muletillas usa tu grabación.

### Prompt del entrevistador
${SYSTEM_PROMPT}

### Prompt de rúbrica (por texto, al terminar)
${RUBRIC_PROMPT}

### Prompt para reescribir tu respuesta más floja
${REWRITE_PROMPT}

## 3. La rúbrica (pestaña Rúbrica)
| Criterio | Peso | 1 | 3 | 5 |
|---|---|---|---|---|
| Estructura | 25 | Divagas, sin final | Hay situación y acción; el resultado llega tarde | Situación → acción → resultado en 90 s |
| Evidencia | 25 | Nada concreto | Un ejemplo sin cifras | Ejemplo real, tu papel y una cifra |
| Encaje con la oferta | 20 | Respuesta genérica | Toca una competencia | Usa sus competencias y sus palabras |
| Comunicación en remoto | 20 | «Siempre estoy disponible» | Nombra herramientas | Hábito + ejemplo + razón + recurso |
| Claridad y concisión | 10 | > 3 min o muletillas constantes | 2–3 min | 60–120 s, pausas, sin relleno |

Nota sobre 100 = Σ (nota × peso) ÷ 5. Objetivo para pasar de ronda en la simulación: 75.

## 4. Cómo hablas (Yoodli o el Entrenador de discursos de PowerPoint)
- Graba la sesión (OBS Studio o QuickTime) y analiza un fragmento de 2–5 minutos.
- Apunta en la pestaña Expresión: muletillas por minuto, palabras por minuto y duración media de respuesta.
- Orientación (no son normas): menos de 3 muletillas por minuto y respuestas de 60–120 segundos. Mide tu punto de partida y baja desde ahí.

## 5. Las 10 preguntas que salen siempre en remoto
${REMOTE_QUESTIONS.map((x, i) => `${i + 1}. ${x.q} (${x.en}) · Mide: ${x.mide}`).join("\n")}

${REMOTE_FORMULA}

Antes: «${WEAK_ANSWER}»
Después: «${STRONG_ANSWER}» (caso inventado)

## 6. Plan
Cinco sesiones en dos semanas: una ronda completa cada una, una métrica de mejora por sesión y la respuesta más floja reescrita y practicada en voz alta tres veces.
`;

export const VIDEO: VideoScript = {
  slug: "simulador-entrevistas",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy montas tu simulador de entrevistas: un entrevistador por voz que conoce la oferta, repregunta y te puntúa."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un entrevistador de IA que habla contigo, con la oferta real delante."],
        [5500, "Una rúbrica con cinco criterios, la frase que justifica cada nota y tus tres mejoras."],
        [11000, "Tus muletillas y tu ritmo, medidos en tu propia grabación."],
        [16500, "Y una hoja que sigue tu nota sesión a sesión. Con un caso inventado: Dani, Customer Success Manager."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado las tres mejores opciones."],
        [4500, "El entrevistador: ChatGPT en modo voz, Gemini Live o Claude."],
        [9000, "Gana ChatGPT: sigue un guion largo, repregunta y deja la transcripción en el chat."],
        [15000, "Para medir cómo hablas: Yoodli, el Entrenador de discursos de PowerPoint o Interview Warmup de Google."],
        [20500, "Y para grabarte: OBS Studio, gratis y sin límite de tiempo, frente a Loom o QuickTime."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas cuatro pestañas y ponte unos auriculares con micrófono."],
        [4000, "ChatGPT: la voz funciona en el plan gratuito, con un uso limitado; en Plus, hasta tres horas al día."],
        [9000, "Yoodli: el plan gratuito da cinco sesiones en total. Úsalas con cabeza."],
        [13500, "El Entrenador de discursos de PowerPoint en la web: gratis, sin límite, en español e inglés."],
        [17500, "Y OBS Studio para grabarte. Instálalo antes de empezar."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos y los vas a usar todos."],
        [4500, "La hoja: oferta, rúbrica, sesiones con tu nota, expresión y las diez preguntas."],
        [9000, "El prompt del entrevistador, largo y probado. Y el banco de las diez preguntas de remoto."],
        [14000, "El guion para grabarte y revisarte, un plan de siete sesiones y la rúbrica para imprimir."],
      ],
    },
    {
      id: "oferta",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "oferta",
      captions: [
        [0, "El entrevistador es tan bueno como la oferta que le das. Abrimos la oferta real."],
        [5000, "Subrayamos las cinco competencias que pide, con sus palabras: retención, onboarding, comunicación asíncrona…"],
        [11000, "Las herramientas, los husos horarios y lo que les preocupa: que funciones sin reuniones."],
        [16500, "Todo va a la pestaña Oferta, y de ahí, al prompt."],
        [21000, "Te toca: rellena la ficha de tu oferta."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "prompt-sistema",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, el prompt del entrevistador. Tiene cuatro partes."],
        [5000, "La oferta, pegada entera. De ahí salen las preguntas."],
        [10000, "El personaje: hiring manager de la empresa, amable pero exigente y con poco tiempo."],
        [16000, "Cómo lleva la entrevista: una pregunta cada vez, repreguntas y nada de feedback hasta el final."],
        [22000, "Y qué te da cuando dices «fin de la entrevista»: la rúbrica, tus mejoras y tu peor respuesta reescrita."],
      ],
    },
    {
      id: "prompt-reglas",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "prompt",
      captions: [
        [0, "Tres reglas que marcan la diferencia."],
        [4000, "Una: terminas cada respuesta diciendo «listo». En voz, un silencio no es el final."],
        [9500, "Dos: si respondes en general, te pide un ejemplo concreto. Como una persona de verdad."],
        [14500, "Tres: si te alargas más de dos minutos, te interrumpe. Mejor aquí que en la real."],
        [19000, "Te toca: pega el prompt con tu oferta y envíalo por texto."],
      ],
    },
    {
      id: "voz-inicio",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El truco: el prompt va por texto y la entrevista, por voz, en el mismo chat."],
        [5000, "Responde con su presentación. Ahora pulsamos el botón de voz."],
        [10000, "«Hi Dani, I'm Sam, I lead Customer Success at Lumora. Tell me about yourself.»"],
        [15500, "Dani responde y termina con «listo». La entrevista ha empezado."],
        [20000, "Desde el móvil también funciona: el icono de voz, en la barra del mensaje."],
      ],
    },
    {
      id: "voz-repregunta",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Aquí está el valor: la repregunta. Dani dice que mejoró la retención de su cartera."],
        [5500, "«¿Cuánto? ¿De qué a qué?» Es la pregunta que hace cualquier hiring manager."],
        [11000, "Y luego: «¿Qué hiciste tú, no el equipo?» Si no lo tienes claro, aquí se nota."],
        [16500, "Cuando sale una pregunta de remoto, el entrevistador busca hábitos, no buenas intenciones."],
        [21500, "Seis a ocho preguntas, unos veinticinco minutos. Igual que una ronda real."],
      ],
    },
    {
      id: "grabar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "sesion1",
      captions: [
        [0, "Mientras hablas, grabas. OBS Studio: una fuente de cámara y tu micrófono."],
        [5000, "Iniciar grabación y a la entrevista. Se guarda un vídeo en tu ordenador."],
        [10000, "Mírate a la altura de los ojos, con luz de frente. Es lo que verá la empresa en una videollamada."],
        [15500, "Te toca: tu primera entrevista completa, grabada. Termina diciendo «fin de la entrevista»."],
      ],
    },
    {
      id: "rubrica-ia",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Al terminar, sal de la voz y escribe el prompt de rúbrica. Por texto, la tabla sale limpia."],
        [5500, "Cinco criterios, cada uno con su nota y la frase tuya que la justifica."],
        [11000, "Dani: estructura dos, evidencia dos, encaje tres, remoto dos, claridad dos."],
        [16000, "Cuarenta y cuatro sobre cien. «Dudoso». Sin cifras y con respuestas largas."],
        [21000, "Y lo mejor: su respuesta más floja, reescrita con sus datos. Sin inventar nada."],
      ],
    },
    {
      id: "rubrica-hoja",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "rubrica",
      captions: [
        [0, "Copiamos la línea de notas a la pestaña Sesiones."],
        [5000, "La hoja pondera: estructura y evidencia pesan veinticinco; encaje y remoto, veinte; claridad, diez."],
        [10500, "Marca tu criterio más flojo y el objetivo de la siguiente sesión."],
        [15500, "La rúbrica de la IA orienta; tu grabación es la prueba. Por eso medimos las dos."],
        [19500, "Te toca: pide la rúbrica y pásala a la hoja."],
      ],
    },
    {
      id: "yoodli",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, cómo hablas. Yoodli analiza muletillas, ritmo y pausas."],
        [5000, "Analizar una grabación subida está en el plan Pro; el gratuito da cinco sesiones en total."],
        [10500, "Truco: usa las gratuitas en la primera y en la quinta sesión. Antes y después."],
        [15500, "Dani: nueve muletillas por minuto, ciento ochenta y dos palabras por minuto. Habla deprisa cuando duda."],
        [21000, "Lo apuntamos en la pestaña Expresión."],
      ],
    },
    {
      id: "speaker-coach",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Para el día a día, gratis y sin límite: el Entrenador de discursos de PowerPoint en la web."],
        [5000, "Una diapositiva con la pregunta, Presentación, Ensayar con el entrenador."],
        [10000, "Respondes en voz alta y te da un informe: ritmo, muletillas y lenguaje repetitivo."],
        [15500, "Entiende español e inglés. Perfecto para repetir una respuesta tres veces seguidas."],
      ],
    },
    {
      id: "warmup",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "muletillas",
      captions: [
        [0, "Para calentar antes de cada sesión: Interview Warmup, de Google. Gratis y en inglés."],
        [5000, "Eliges un campo y respondes preguntas reales. Transcribe lo que dices."],
        [10000, "Y te marca los temas que has tocado y las palabras que más repites."],
        [14500, "Ojo: desde algunos países la web redirige a la portada de Google. Si te pasa, salta este paso."],
        [18000, "Te toca: mide tus muletillas y tu ritmo, y apúntalos."],
      ],
    },
    {
      id: "preguntas-remoto",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "En un puesto en remoto hay diez preguntas que salen siempre."],
        [5000, "Por qué remoto, cómo comunicas sin que te lo pidan y cómo trabajas con otro huso horario."],
        [11000, "Una decisión sin poder consultar, cómo organizas la semana y un malentendido por escrito."],
        [17000, "Cómo creas relación sin verte, tu puesto de trabajo, un error y qué necesitas de tu manager."],
        [22500, "Lo que miden de verdad: si funcionas sin supervisión y si escribes claro."],
      ],
    },
    {
      id: "respuesta-modelo",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "preguntas",
      captions: [
        [0, "La respuesta floja: «me comunico muy bien, siempre estoy disponible en Slack»."],
        [5500, "Para remoto, la fórmula HERR: hábito, ejemplo, razón y recurso."],
        [11000, "Hábito: cada viernes, un update de cinco líneas. Ejemplo: treinta y ocho cuentas con producto en Bangalore."],
        [16500, "Razón: en remoto el silencio se lee como problema. Recurso: una plantilla en Notion y un Loom."],
        [21000, "Te toca: prepara tus tres preguntas de remoto más flojas con la fórmula."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "progreso",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Esto es lo que pasa cuando repites. Cinco sesiones de Dani en dos semanas."],
        [5000, "La nota pasa de cuarenta y cuatro a ochenta y dos sobre cien."],
        [10500, "Las muletillas bajan de nueve a dos y media por minuto. Las respuestas, de dos minutos y medio a minuto y medio."],
        [16000, "Una sola mejora por sesión. La que la hoja marca como tu criterio más flojo."],
        [20000, "Son cifras del caso de ejemplo. Las tuyas, desde tu primera sesión."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro trucos para que el simulador apriete de verdad."],
        [4000, "Di «más difícil» y el entrevistador sube el nivel: más repreguntas y menos paciencia."],
        [9000, "Cambia de personaje: recruiter de cribado, hiring manager o panel técnico. Tres rondas, tres prompts."],
        [14500, "Practica en inglés aunque la entrevista sea en español: si la oferta es internacional, cambiará."],
        [19000, "Y antes de la real, una sesión con la cámara encendida, como si fuera Zoom."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que hacen inútil el simulador."],
        [3500, "Un prompt genérico, sin oferta. Arreglo: pega la oferta entera."],
        [8500, "Pedir feedback después de cada respuesta. Arreglo: rúbrica solo al final, como en la real."],
        [13500, "Fiarte de la nota de la IA. Arreglo: tu grabación y la hoja mandan."],
        [19000, "Memorizar respuestas. Arreglo: memoriza la estructura y las cifras, no las frases."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "plan",
      captions: [
        [0, "Comprobación final. El chat con tu entrevistador, listo para la siguiente sesión."],
        [4500, "Tu grabación y tus métricas de expresión, apuntadas."],
        [9000, "La rúbrica en la hoja, con tu criterio más flojo marcado."],
        [13500, "Y tus preguntas de remoto con la fórmula. Ahora, el plan de siete sesiones."],
        [17500, "Te toca: agenda tus sesiones en el calendario."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: un entrevistador que te conoce, una rúbrica y tu nota sesión a sesión."],
        [5500, "Te llevas la hoja, el prompt, el banco de preguntas, el guion de grabación, el plan y la rúbrica."],
        [11000, "Siguiente challenge: tu banco de doce historias STAR."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "oferta",
      title: "Convierte la oferta en una ficha",
      minutes: 4,
      steps: [
        "Abre la oferta real a la que te presentas (o la que más se parezca a lo que buscas).",
        "Abre simulador-entrevistas.xlsx › pestaña Oferta y rellena lo amarillo con la plantilla de abajo.",
        "Copia las 5 competencias con SUS palabras, no con las tuyas: el entrevistador las usará para preguntar y puntuar.",
        "Escribe la ronda que vas a practicar y el idioma de la entrevista.",
      ],
      copy: { label: "Copiar ficha de la oferta", text: JOB_TEMPLATE },
    },
    {
      id: "prompt",
      title: "Prepara a tu entrevistador",
      minutes: 4,
      steps: [
        "chatgpt.com › chat nuevo. Pega el prompt de abajo.",
        "Sustituye [OFERTA] por la oferta entera (o tu ficha) y rellena [EMPRESA], el personaje y el idioma.",
        "Envíalo por TEXTO. Debe responder solo con su presentación y la primera pregunta.",
        "Si quieres varias rondas, usa las variantes de prompt-entrevistador-ia.md (recruiter, hiring manager, panel).",
      ],
      copy: { label: "Copiar prompt del entrevistador", text: SYSTEM_PROMPT },
    },
    {
      id: "sesion1",
      title: "Tu primera entrevista, grabada",
      minutes: 8,
      steps: [
        "OBS Studio › Fuentes › ＋ › Dispositivo de captura de vídeo (tu cámara). Comprueba el micrófono en el Mezclador › Iniciar grabación.",
        "En el chat de ChatGPT, pulsa el botón de voz («Start Voice» en la web, icono de voz en el móvil).",
        "Responde de pie o bien sentado, mirando a la cámara. Termina cada respuesta diciendo «listo».",
        "Cuando acabe tus preguntas finales, di «fin de la entrevista», sal de la voz y para la grabación en OBS.",
      ],
      files: ["guion-grabacion-y-revision.md"],
    },
    {
      id: "rubrica",
      title: "Pide la rúbrica y llévala a la hoja",
      minutes: 4,
      steps: [
        "En el mismo chat, escribe el prompt de rúbrica de abajo.",
        "Copia la línea final de 5 notas y pégala en simulador-entrevistas.xlsx › pestaña Sesiones, fila de la sesión 1 (columnas C:G).",
        "Copia también las 3 mejoras y la respuesta reescrita en las columnas de notas.",
        "Mira «Criterio más flojo»: es el objetivo de tu próxima sesión.",
      ],
      copy: { label: "Copiar prompt de rúbrica", text: RUBRIC_PROMPT },
    },
    {
      id: "muletillas",
      title: "Mide tus muletillas y tu ritmo",
      minutes: 4,
      steps: [
        "Recorta de tu grabación una respuesta de 2–5 minutos.",
        "Gratis y sin límite: powerpoint.cloud.microsoft › Presentación en blanco › escribe la pregunta › Presentación › Ensayar con el entrenador › responde en voz alta.",
        "O en Yoodli (app.yoodli.ai/signup): usa una de tus 5 sesiones gratuitas para esta primera medida.",
        "Apunta muletillas por minuto, palabras por minuto y duración en la pestaña Expresión.",
      ],
    },
    {
      id: "preguntas",
      title: "Prepara tus tres preguntas de remoto más flojas",
      minutes: 3,
      steps: [
        "Abre banco-10-preguntas-remoto.docx y marca las 3 que peor responderías hoy.",
        "Escribe cada respuesta con la fórmula HERR (hábito, ejemplo, razón, recurso) en la pestaña Preguntas.",
        "Léelas en voz alta una vez cronometrando: entre 60 y 120 segundos cada una.",
      ],
      copy: { label: "Copiar fórmula HERR", text: REMOTE_FORMULA },
    },
    {
      id: "plan",
      title: "Agenda tus sesiones",
      minutes: 3,
      steps: [
        "Importa plan-7-sesiones.csv en tu calendario: 5 entrevistas completas y 2 de repaso.",
        "Imprime rubrica-entrevista-a4.png o déjala abierta junto a la hoja.",
        "Pon la última sesión dos días antes de tu entrevista real, con la cámara encendida.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plantilla del simulador: oferta, prompt, rúbrica y preguntas de remoto",
  template: SIMULATOR_TEMPLATE,
  filename: "simulador-entrevistas-plantilla.md",
  checklist: [
    { key: "oferta", label: "Ficha de la oferta", detail: "Puesto, modalidad y husos, 5 competencias con sus palabras, herramientas, lo que les preocupa, ronda e idioma." },
    { key: "prompt", label: "Prompt del entrevistador", detail: "Oferta pegada, personaje, una pregunta cada vez, máximo 2 repreguntas, sin feedback hasta «fin de la entrevista»." },
    { key: "voz", label: "Entrevista por voz", detail: "Prompt por texto, entrevista por voz en el mismo chat, cada respuesta terminada con «listo»." },
    { key: "grabacion", label: "Grabación", detail: "Sesión grabada con cámara a la altura de los ojos, luz de frente y micrófono comprobado." },
    { key: "rubrica", label: "Rúbrica", detail: "Cinco notas con la frase que las justifica, nota ponderada sobre 100, 3 mejoras y la respuesta más floja reescrita." },
    { key: "hoja", label: "Hoja de sesiones", detail: "Notas en Sesiones, criterio más flojo marcado y objetivo para la siguiente." },
    { key: "expresion", label: "Muletillas y ritmo", detail: "Muletillas por minuto, palabras por minuto y duración media medidas en tu grabación." },
    { key: "remoto", label: "Preguntas de remoto", detail: "Tus 3 más flojas de las 10 reescritas con hábito, ejemplo, razón y recurso, de 60–120 segundos." },
    { key: "plan", label: "Plan de sesiones", detail: "5 entrevistas completas y 2 repasos en el calendario; la última, dos días antes de la real." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Un entrevistador de IA por voz con tu oferta, tu primera entrevista grabada y puntuada y tus muletillas medidas.",
  template: "Hoja de oferta, rúbrica, sesiones y expresión; prompt del entrevistador, banco de 10 preguntas de remoto, guion de grabación, plan y rúbrica A4.",
  checklist: "Oferta, prompt, entrevista por voz, grabación, rúbrica, hoja, muletillas y ritmo, preguntas de remoto y plan.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Un entrevistador por voz que conoce la oferta",
      pick: {
        name: "ChatGPT (modo voz)",
        signup: "https://chatgpt.com/auth/login",
        why: "Sigue un guion largo con la oferta, hace una pregunta cada vez, repregunta y deja la transcripción en el chat para pedir la rúbrica por texto.",
        plan: "Gratis con uso limitado de voz. Plus: 20 $/mes, con hasta 3 horas de voz por 24 h. La voz pasa a «Live» el 11 dic. 2026.",
      },
      reason: "Para simular una entrevista hace falta que la IA aguante un personaje durante 25 minutos, pregunte de una en una y repregunte con la oferta delante: ChatGPT lo hace por voz y deja la transcripción en el mismo chat, así que la rúbrica sale por escrito sin copiar nada. Gemini Live conversa con naturalidad y gratis en español, pero sigue peor un guion largo; Claude también tiene voz en el plan gratuito, aunque con menos margen de uso.",
      alternatives: [
        {
          name: "Gemini Live",
          signup: "https://gemini.google.com/app",
          why: "Conversación por voz muy natural en español, en la app de Gemini.",
          plan: "Gratis. Google AI Pro 21,99 €/mes.",
        },
        {
          name: "Claude (modo voz)",
          signup: "https://claude.ai/login",
          why: "Voz en móvil, escritorio y web en todos los planes; muy bueno reescribiendo tus respuestas después.",
          plan: "Gratis (cuenta para tus límites de uso). Pro: 20 $/mes, o 17 $/mes con pago anual.",
          deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
        },
      ],
    },
    {
      job: "Medir muletillas, ritmo y pausas",
      pick: {
        name: "Yoodli",
        signup: "https://app.yoodli.ai/signup",
        why: "Coach de expresión con IA: muletillas, ritmo, pausas y roleplays de entrevista, con evolución entre sesiones.",
        plan: "Starter gratis: 5 sesiones en total. Pro: 8 $/mes facturado al año (hasta 10 roleplays por semana y análisis de grabaciones subidas). Advanced: 20 $/mes facturado al año.",
      },
      reason: "Lo que más delata los nervios es cómo hablas, no qué dices, y Yoodli lo mide sesión a sesión con muletillas, ritmo y pausas, además de roleplays de entrevista. Sus 5 sesiones gratuitas dan para medir el antes y el después. Para practicar cada día gratis y sin límite, el Entrenador de discursos de PowerPoint en la web (entiende español e inglés); Interview Warmup de Google sirve de calentamiento en inglés.",
      alternatives: [
        {
          name: "Entrenador de discursos de PowerPoint (web)",
          signup: "https://powerpoint.cloud.microsoft/",
          why: "Presentación › Ensayar con el entrenador: informe de ritmo, muletillas y lenguaje repetitivo. Entiende español e inglés.",
          plan: "Gratis con una cuenta Microsoft, sin límite de ensayos.",
        },
        {
          name: "Google Interview Warmup",
          signup: "https://grow.google/interview-warmup/",
          why: "Preguntas reales por campo, transcribe tu respuesta y marca temas tocados y palabras repetidas.",
          plan: "Gratis, en inglés. Desde algunos países (también España) la web puede redirigir a la portada de Grow with Google.",
        },
      ],
    },
    {
      job: "Grabarte para revisarte",
      pick: {
        name: "OBS Studio",
        signup: "https://obsproject.com/download",
        why: "Graba cámara y micrófono en tu ordenador, sin límite de tiempo ni marca de agua; el vídeo se queda contigo.",
        plan: "Gratis y de código abierto (Windows, macOS y Linux).",
      },
      reason: "Una entrevista simulada dura 25 minutos y la quieres entera, en tu ordenador, para recortar la peor respuesta y analizarla: OBS lo hace gratis y sin límite. Loom es más cómodo para respuestas sueltas y compartirlas, pero en el plan gratuito cada vídeo se corta a los 5 minutos; QuickTime, en Mac, sirve si solo quieres cámara.",
      alternatives: [
        {
          name: "Loom",
          signup: "https://www.loom.com/signup",
          why: "Graba cámara y pantalla en un clic y comparte el enlace con quien te ayude a preparar.",
          plan: "Starter gratis: 25 vídeos de hasta 5 minutos. Business: 18 $/usuario/mes.",
          deal: { text: "Un 17 % menos con pago anual.", url: "https://www.atlassian.com/software/loom/pricing" },
        },
        {
          name: "QuickTime Player (Mac)",
          signup: "https://support.apple.com/es-es/guide/quicktime-player/qtp356b55534/mac",
          why: "Ya viene en el Mac: Archivo › Nueva grabación de película.",
          plan: "Incluido en macOS.",
        },
      ],
    },
  ],
  files: [
    { file: "simulador-entrevistas.xlsx", label: "Hoja del simulador (Excel / Google Sheets)", description: "Seis pestañas: Instrucciones, Oferta (ficha), Rúbrica (5 criterios con descriptores 1–3–5 y pesos), Sesiones (nota ponderada, criterio más flojo y gráfico de progreso), Expresión (muletillas, ritmo y duración) y Preguntas (las 10 de remoto con tu estado). Rellena lo amarillo." },
    { file: "prompt-entrevistador-ia.md", label: "Prompt del entrevistador y variantes", description: "El prompt largo del entrevistador, variantes para recruiter, hiring manager y panel técnico, el prompt de rúbrica, el de reescritura y los comandos de voz («listo», «más difícil», «cambia a inglés»)." },
    { file: "banco-10-preguntas-remoto.docx", label: "Banco de las 10 preguntas de remoto", description: "Cada pregunta en español e inglés, qué mide de verdad, la fórmula HERR, una respuesta floja y una fuerte del caso de ejemplo, y las señales de alarma que descartan." },
    { file: "guion-grabacion-y-revision.md", label: "Guion para grabarte y revisarte", description: "Configuración de OBS y QuickTime, cámara, luz y sonido, y la lista de 15 puntos para revisar tu grabación: muletillas, mirada, manos, silencios y final de cada respuesta." },
    { file: "plan-7-sesiones.csv", label: "Plan de 7 sesiones", description: "Cinco entrevistas completas y dos repasos en dos semanas, cada una con su ronda, su foco y su métrica. Impórtalo en tu calendario o en Notion." },
    { file: "rubrica-entrevista-a4.png", label: "Rúbrica en una página", description: "Los 5 criterios con sus pesos y lo que significa un 1, un 3 y un 5, en A4 para imprimir o tener al lado." },
  ],
  tricks: [
    { title: "Prompt por texto, entrevista por voz", body: "Pega el prompt largo como mensaje de texto y, cuando el entrevistador se presente, pulsa el botón de voz en ese mismo chat. Así no tienes que dictar instrucciones y la transcripción queda junto al prompt para pedir la rúbrica." },
    { title: "Di «listo» al terminar cada respuesta", body: "En voz, un silencio de dos segundos parece el final y la IA te corta. Pide en el prompt que espere a la palabra «listo»: puedes pensar sin que te pise, como harías con una persona." },
    { title: "La rúbrica, siempre por escrito", body: "Al terminar, sal de la voz y escribe el prompt de rúbrica. La tabla con nota, frase que la justifica y línea de notas para pegar en la hoja sale limpia; leída en voz se pierde la mitad." },
    { title: "La transcripción no es literal", body: "OpenAI avisa de que la transcripción que deja el modo voz no es un registro literal. Para contar muletillas y medir ritmo, usa tu grabación en Yoodli o en el Entrenador de discursos, no el texto del chat." },
    { title: "Gasta las 5 sesiones de Yoodli en el antes y el después", body: "El plan Starter de Yoodli da 5 sesiones en total. Usa una en la sesión 1 y otra en la 5 para comparar; para el día a día, el Entrenador de discursos de PowerPoint en la web es gratis y sin límite, en español e inglés." },
    { title: "Una pregunta, tres repeticiones", body: "Tras cada sesión, toma tu respuesta más floja, pide la versión reescrita y dila en voz alta tres veces seguidas con el Entrenador de discursos. La tercera ya suena tuya; memoriza la estructura y la cifra, no las frases." },
    { title: "En remoto, hábitos y no intenciones", body: "«Me comunico muy bien» no puntúa. Responde con hábito, ejemplo, razón y recurso: qué haces siempre, una vez concreta con cifra, por qué y con qué herramienta. Es lo que busca quien contrata en remoto." },
    { title: "Tres rondas, tres personajes", body: "Cambia la línea del personaje: recruiter de cribado (motivación, sueldo, disponibilidad), hiring manager (competencias y casos) y panel técnico (profundidad). Cada ronda real se parece más a una que a las otras dos." },
  ],
};
