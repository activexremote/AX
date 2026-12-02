import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 01 · De una idea a un negocio: valida tu idea en 45 minutos
//
//  El caso que se valida en pantalla: «Delega», asistencia administrativa
//  compartida (facturas, emails y agenda) para quien trabaja en freelance con
//  clientes en remoto. Es inventado a propósito —no es un cliente ni una marca
//  real— y todas sus cifras (respuestas, porcentajes, precios) son las del
//  propio ejemplo, no datos de mercado.
//
//  Herramientas, por orden: ChatGPT (pensar la idea y escribir las
//  preguntas), Reddit (escuchar cómo habla el cliente) y Google Forms (la
//  encuesta y sus respuestas, que se mandan a Hojas de cálculo). Las tres
//  tienen plan gratuito.
//
//  En 45 minutos no da tiempo a recibir respuestas: el resultado es el
//  sistema de validación en marcha y con los criterios escritos. La escena
//  del veredicto enseña cómo se ve el ejemplo unos días después, y lo dice.
// ══════════════════════════════════════════════════════════

export const IDEA_TEMPLATE = `Problema:
Cliente:
Hoy lo resuelve así:
Mi solución:
Precio que imagino:`;

export const IDEA_EXAMPLE = `Problema: pierde unas 6 horas a la semana en facturas, emails y agenda
Cliente: quien diseña en freelance con 3 a 8 clientes en remoto
Hoy lo resuelve así: una hoja de cálculo, recordatorios y domingos por la noche
Mi solución: «Delega», asistencia administrativa compartida, 10 h al mes
Precio que imagino: 190 € al mes`;

export const PROMPT_SUPUESTOS = `Actúa como inversor escéptico y experto en validar ideas de negocio.
Abajo tienes mi idea en cinco líneas.
1. Dime las 3 suposiciones que, si son falsas, hacen que la idea no funcione. Ordénalas de más a menos arriesgada.
2. Para cada una, dime qué señal concreta me diría que es verdad.
3. No me animes ni me propongas ideas nuevas: busca dónde puede fallar.

MI IDEA:
[pega aquí tus cinco líneas]`;

export const PROMPT_CLIENTE = `Mi cliente es demasiado amplio: «[tu cliente]».
Propón 3 versiones más concretas: oficio, situación y el momento en que el problema le duele más.
Para cada una, dime dónde se reúne en internet (comunidades, foros, grupos) y qué palabras usaría para quejarse del problema.`;

export const PROMPT_ENCUESTA = `Escribe una encuesta de 7 preguntas para validar este problema: [tu problema]
en este cliente: [tu cliente].
Reglas:
- Pregunta por lo que la persona ya hace o ya ha hecho, nunca por lo que haría.
- Ninguna pregunta puede sugerir la respuesta.
- La primera, de filtro: saber si encaja en el perfil.
- Una sobre cuánto tiempo o dinero le cuesta hoy el problema.
- Una sobre cómo lo resuelve hoy y otra sobre la última vez que intentó resolverlo.
- Casi al final, una de precio con cantidades concretas.
- La última, opcional: dejar el email si quiere probarlo antes que nadie.
Para cada pregunta dame el tipo de respuesta de Google Forms (respuesta corta, párrafo, varias opciones, casillas o escala lineal) y sus opciones.`;

export const FRASES_TEMPLATE = `| Frase (tal cual) | Tema | Fuente (enlace) |
|---|---|---|
|  |  |  |`;

export const CRITERIOS_TEMPLATE = `Mínimo de respuestas: 30
Señal de dolor: al menos el 50 % dedica más de [umbral] al problema
Señal de compromiso: al menos el 20 % deja su email
Fecha de revisión: [dentro de 5–7 días]
Decisión: se cumplen las 3 → sigo · 2 → ajusto · 0–1 → descarto o cambio de cliente`;

export const MENSAJE_TEMPLATE = `Hola, [nombre]. Estoy investigando cómo [tu cliente] gestiona [tu problema].
No vendo nada: es una encuesta de 2 minutos y comparto los resultados con quien la responda.
[enlace]
¡Gracias!`;

/** Las preguntas del ejemplo, tal y como salen en Google Forms. */
export const ENCUESTA_EJEMPLO = [
  { q: "¿Trabajas en freelance para clientes en remoto?", type: "Varias opciones", opts: ["Sí, a tiempo completo", "Sí, a tiempo parcial", "No"] },
  { q: "¿Cuántos clientes activos tienes ahora?", type: "Varias opciones", opts: ["1–2", "3–8", "Más de 8"] },
  { q: "En una semana normal, ¿cuántas horas dedicas a facturas, emails y agenda?", type: "Varias opciones", opts: ["Menos de 2", "2–4", "4–8", "Más de 8"] },
  { q: "¿Cómo lo resuelves hoy?", type: "Casillas", opts: ["Hoja de cálculo", "App de facturación", "Gestoría", "A ratos, cuando puedo"] },
  { q: "La última vez que intentaste quitártelo de encima, ¿qué hiciste?", type: "Párrafo", opts: [] },
  { q: "Si alguien se encargara de esto 10 h al mes, ¿cuánto te parecería razonable pagar?", type: "Varias opciones", opts: ["Nada", "Hasta 90 €", "90–150 €", "150–250 €", "Más de 250 €"] },
  { q: "¿Quieres probarlo antes que nadie? Déjanos tu email", type: "Respuesta corta", opts: [] },
] as const;

const TEMPLATE = `# Plantilla · Valida tu idea en 45 minutos (45 MIN CHALLENGE)

## 1. Tu idea en cinco líneas
${IDEA_TEMPLATE}

La suposición más arriesgada: [la que, si es falsa, tumba todo]

## 2. Las tres suposiciones que pueden tumbarla
| Suposición | Riesgo (alto/medio/bajo) | Señal que me diría que es verdad |
|---|---|---|
| 1. |  |  |
| 2. |  |  |
| 3. |  |  |

## 3. Tu cliente, concreto
- Oficio:
- Situación:
- Momento en que el problema más duele:
- Dónde se reúne en internet:
- Palabras que usa para quejarse:

## 4. Escucha: frases reales (mínimo 10, de al menos 2 comunidades)
${FRASES_TEMPLATE}

Búsqueda útil en Google: site:reddit.com [palabras de tu cliente]

## 5. Encuesta (7 preguntas, en Google Forms)
1. Filtro: ¿encaja en el perfil? (varias opciones)
2. Situación: tamaño, volumen o frecuencia (varias opciones)
3. Coste hoy: tiempo o dinero que le cuesta el problema (varias opciones)
4. Cómo lo resuelve hoy (casillas)
5. La última vez que intentó resolverlo, qué hizo (párrafo)
6. Precio: cantidades concretas (varias opciones). Es una pista, no una promesa.
7. Email opcional para probarlo antes que nadie (respuesta corta). Es la señal fuerte.

## 6. Criterios (escríbelos ANTES de lanzar)
${CRITERIOS_TEMPLATE}

## 7. Mensaje de difusión
${MENSAJE_TEMPLATE}

Dónde: 20 mensajes uno a uno a personas que encajan y no te conocen · comunidades cuyas normas permitan encuestas · tu red profesional.

## 8. Veredicto
- Respuestas: __ / 30
- Dolor: __ % / 50 %
- Compromiso: __ % / 20 %
- Lo que no esperaba:
- Decisión (sigo / ajusto / descarto) y siguiente paso:

## La escalera de señales (de débil a fuerte)
«Me gusta la idea» → responde la encuesta → deja su email → acepta una llamada de 15 min → paga una reserva

## Prompts
${PROMPT_SUPUESTOS}

---
${PROMPT_CLIENTE}

---
${PROMPT_ENCUESTA}
`;

export const VIDEO: VideoScript = {
  slug: "valida-tu-idea",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a poner tu idea a prueba con personas reales, antes de gastar un euro en ella."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Este es el resultado: tu idea contrastada con datos, no con tu intuición."],
        [5500, "Lo que dicen tus posibles clientes cuando nadie les vende nada…"],
        [10000, "…lo que responden en una encuesta bien hecha…"],
        [13500, "…y lo que hacen: dejar su email para probarlo."],
        [16500, "Con eso decides: seguir, ajustar o descartar."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Tres herramientas, todas con plan gratuito."],
        [3500, "ChatGPT, para pensar la idea y escribir las preguntas."],
        [7500, "Reddit, para escuchar cómo habla tu cliente de su problema."],
        [11000, "Y Google Forms, para la encuesta y sus respuestas."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Prepara tres cuentas."],
        [3000, "Una de Google, para Forms y Hojas de cálculo."],
        [7000, "Una gratuita en ChatGPT."],
        [10000, "Y una en Reddit: para leer no hace falta; para preguntar, sí."],
      ],
    },
    {
      id: "hipotesis",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "hipotesis",
      captions: [
        [0, "Antes de abrir nada, escribe tu idea en cinco líneas."],
        [4000, "Usaremos un ejemplo inventado: «Delega», asistencia administrativa para freelance."],
        [9000, "El problema, quién lo sufre y cómo lo resuelve hoy."],
        [14000, "Tu solución, en una frase. Y el precio que imaginas."],
        [20000, "Te toca: escribe tus cinco líneas."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "chatgpt-supuestos",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Abrimos ChatGPT. No le pedimos que nos anime: le pedimos que busque dónde falla."],
        [6500, "Le pegamos las cinco líneas con este prompt."],
        [13500, "Y nos devuelve las tres suposiciones que pueden tumbar la idea."],
        [19000, "Cada una, con la señal que nos diría que es verdad."],
        [24000, "Eso es lo que vamos a comprobar hoy."],
      ],
    },
    {
      id: "chatgpt-cliente",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "supuestos",
      captions: [
        [0, "Segundo paso: afinar el cliente."],
        [3500, "«Freelance» es demasiado amplio. Le pedimos tres versiones concretas."],
        [9000, "Con oficio, situación y el momento en que más le duele."],
        [13000, "Nos quedamos con una, y con las palabras que usa para quejarse."],
        [18000, "Te toca: encuentra tus suposiciones y tu cliente."],
      ],
    },
    {
      id: "reddit-buscar",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, a escuchar. Vamos a Reddit."],
        [3500, "Entramos en la comunidad donde está tu cliente y buscamos el problema con sus palabras."],
        [10000, "Truco: en Google, «site:reddit.com» más tus palabras busca en todo Reddit."],
        [15500, "Abrimos los hilos con más comentarios."],
        [19500, "Y leemos sin prisa: así habla tu cliente cuando nadie le vende nada."],
      ],
    },
    {
      id: "reddit-frases",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "escucha",
      captions: [
        [0, "Copiamos las frases tal cual, sin arreglarlas."],
        [4500, "Y a cada una le ponemos un tema."],
        [9000, "Con diez o quince frases ya aparecen patrones."],
        [13000, "Fíjate también en las objeciones: valen oro."],
        [18000, "Te toca: reúne tus diez primeras frases."],
      ],
    },
    {
      id: "forms-crear",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Con lo que hemos escuchado, escribimos la encuesta."],
        [4000, "ChatGPT nos propone siete preguntas con una regla: preguntar por lo que la persona ya hace."],
        [11000, "En Google Forms: formulario en blanco, un título y una frase que explica para qué es."],
        [17000, "Y añadimos las preguntas, cada una con su tipo de respuesta."],
        [23000, "Una de filtro, una sobre el tiempo que pierde, otra sobre cómo lo resuelve hoy…"],
      ],
    },
    {
      id: "forms-precio",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "encuesta",
      captions: [
        [0, "Al final, las dos preguntas que más nos importan."],
        [4000, "El precio, con cantidades concretas. Es una pista, no una promesa."],
        [9500, "Y el email, opcional, para quien quiera probarlo antes que nadie."],
        [14000, "Enviar, pestaña del enlace, acortar URL y copiar."],
        [19500, "Te toca: monta tu encuesta y respóndela tú primero."],
      ],
    },
    {
      id: "criterios",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Antes de enviarla a nadie, decide qué resultado te haría seguir."],
        [5500, "Cuántas respuestas necesitas. Qué parte tiene que sufrir el problema."],
        [11000, "Y cuántas personas tienen que dejar su email."],
        [15000, "Escríbelo ahora. Con los datos delante, todo parece una buena señal."],
      ],
    },
    {
      id: "difundir",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Ahora, a buscar respuestas."],
        [3500, "Un mensaje corto y honesto: estás investigando, no vendiendo."],
        [9000, "En Reddit, lee antes las normas de cada comunidad: muchas no permiten encuestas."],
        [14000, "Y escribe, uno a uno, a veinte personas que encajen y no te conozcan."],
        [18500, "Te toca: fija tus criterios y lanza la encuesta."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Tres errores que tumban una validación."],
        [3500, "Preguntar «¿lo comprarías?». Casi todo el mundo dice que sí."],
        [9000, "Preguntar a tu familia y a tus amistades. Te quieren, pero no son tu cliente."],
        [14000, "Y defender tu solución. Lo que validas es el problema."],
        [18500, "Si el problema es real, la solución se puede cambiar."],
      ],
    },
    {
      id: "senales",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "No todas las señales valen lo mismo."],
        [3500, "Un «me encanta» no cuesta nada. Por eso vale poco."],
        [8000, "Dejar el email o aceptar una llamada de quince minutos ya cuesta algo."],
        [13000, "Y la señal definitiva es que alguien pague, aunque sea una reserva."],
        [17000, "Sube por esta escalera paso a paso."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "veredicto",
      chapter: "resultado",
      ms: 26000,
      captions: [
        [0, "Así se ve nuestro ejemplo unos días después."],
        [4500, "En la pestaña Respuestas, Forms te resume cada pregunta."],
        [9500, "Y con un clic las llevas a una hoja de cálculo."],
        [13500, "Lo comparamos con los criterios que escribimos antes: se cumplen los tres."],
        [19000, "Pero el precio que más marcan es más bajo que el nuestro. Eso también es aprender."],
        [23000, "Veredicto: seguir, y probar el precio con una preventa."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu idea, puesta a prueba con personas reales."],
        [5000, "Te llevas la plantilla, los prompts y el checklist."],
        [10000, "Siguiente challenge: construye tu landing page y prueba tu preventa."],
        [14500, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "hipotesis",
      title: "Escribe tu idea en cinco líneas",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las cinco líneas, una frase en cada una.",
        "Escribe el problema como lo diría tu cliente, no como lo dirías tú.",
        "Debajo, marca la suposición que más miedo te da: si es falsa, ¿se cae todo?",
      ],
      copy: { label: "Copiar plantilla de la idea", text: IDEA_TEMPLATE },
    },
    {
      id: "supuestos",
      title: "Encuentra tus suposiciones y tu cliente",
      minutes: 6,
      steps: [
        "Abre chatgpt.com con tu cuenta gratuita y pega el primer prompt con tus cinco líneas al final.",
        "Apunta las tres suposiciones y la señal que confirmaría cada una.",
        "Pega el segundo prompt con tu cliente y elige la versión más concreta.",
        "Apunta dónde se reúne y qué palabras usa para quejarse: las usarás para buscar.",
      ],
      copy: { label: "Copiar los dos prompts", text: `${PROMPT_SUPUESTOS}\n\n---\n\n${PROMPT_CLIENTE}` },
    },
    {
      id: "escucha",
      title: "Reúne tus diez primeras frases",
      minutes: 7,
      steps: [
        "Entra en dos comunidades de Reddit donde esté tu cliente y usa su buscador con sus palabras.",
        "En Google, prueba también: site:reddit.com seguido de esas palabras.",
        "Abre los hilos con más comentarios y copia al menos diez frases tal cual, con su enlace.",
        "Pon un tema a cada frase y cuenta cuántas hay por tema. Apunta también las objeciones.",
      ],
      copy: { label: "Copiar la tabla de frases", text: FRASES_TEMPLATE },
    },
    {
      id: "encuesta",
      title: "Monta tu encuesta en Google Forms",
      minutes: 8,
      steps: [
        "Pide a ChatGPT las siete preguntas con este prompt y revisa que ninguna pregunte «¿lo comprarías?».",
        "forms.google.com → formulario en blanco → título y una frase que explique para qué es.",
        "Añade las preguntas con su tipo de respuesta. El email, al final y opcional.",
        "Enviar → pestaña del enlace → marca «Acortar URL» y cópialo.",
        "Respóndela tú una vez y, en la pestaña Respuestas, vincúlala a una hoja de cálculo.",
      ],
      copy: { label: "Copiar prompt de la encuesta", text: PROMPT_ENCUESTA },
    },
    {
      id: "lanza",
      title: "Fija tus criterios y lanza la encuesta",
      minutes: 5,
      steps: [
        "Escribe tus tres criterios y la fecha de revisión antes de enviar nada.",
        "Adapta el mensaje y envíalo, uno a uno, a veinte personas que encajen y no te conozcan.",
        "En Reddit, lee las normas de cada comunidad antes de publicar; si no permiten encuestas, pregunta por experiencias sin enlace.",
      ],
      copy: { label: "Copiar criterios y mensaje", text: `${CRITERIOS_TEMPLATE}\n\n---\n\n${MENSAJE_TEMPLATE}` },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: TEMPLATE,
  filename: "plantilla-validar-idea.md",
  checklist: [
    { key: "idea", label: "Idea en cinco líneas", detail: "Problema, cliente, cómo lo resuelve hoy, tu solución y precio, más la suposición más arriesgada señalada." },
    { key: "supuestos", label: "Suposiciones", detail: "Las tres que pueden tumbar la idea, cada una con la señal que la confirmaría." },
    { key: "cliente", label: "Cliente concreto", detail: "Oficio, situación y momento de dolor; sabes dónde se reúne y qué palabras usa." },
    { key: "frases", label: "Frases reales", detail: "Al menos diez frases copiadas tal cual de dos comunidades, con tema y enlace." },
    { key: "encuesta", label: "Encuesta publicada", detail: "Siete preguntas sobre lo que ya hacen, email opcional, enlace corto y probada por ti." },
    { key: "hoja", label: "Respuestas en una hoja", detail: "La encuesta está vinculada a Hojas de cálculo y tu respuesta de prueba aparece en ella." },
    { key: "criterios", label: "Criterios por escrito", detail: "Mínimo de respuestas, señal de dolor, señal de compromiso y fecha de revisión, escritos antes de lanzar." },
    { key: "difusion", label: "Difusión", detail: "Mensaje enviado a veinte personas que encajan y no te conocen, respetando las normas de cada comunidad." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu idea puesta a prueba: cliente definido, encuesta en marcha y criterios para decidir.",
  template: "Idea en cinco líneas, tabla de frases reales y encuesta de 7 preguntas + los prompts.",
  checklist: "Suposiciones, cliente, escucha en Reddit, encuesta, hoja de respuestas, criterios y difusión.",
};
