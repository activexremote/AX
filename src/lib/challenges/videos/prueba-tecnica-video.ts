import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 34 · Gana la prueba de trabajo y la entrevista asíncrona en vídeo
//  Remote Professional · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Dani Ferrán, analista
//  de datos de producto en Valencia, recibe de «Lumo Analytics» (empresa
//  ficticia) una prueba para llevar a casa de unas 4 horas y, después, una
//  entrevista asíncrona en vídeo de tres preguntas. Los mismos datos están en
//  los descargables (scripts/challenges/prueba-tecnica-video/build.py).
//
//  Herramientas, por orden: Notion (plan, supuestos y decisiones), Loom (el
//  vídeo de presentación de la entrega), Claude con un Proyecto (preguntas,
//  README, respuestas y revisión de la transcripción) y Yoodli (ensayo con
//  IA). Las prácticas oficiales de HireVue y el Boot Camp de Spark Hire se
//  enseñan como lo que son: gratis y dentro de su propio flujo.
// ══════════════════════════════════════════════════════════

/** El enunciado de ejemplo (inventado) que recibe Dani. */
export const BRIEF_EXAMPLE = `Lumo Analytics · Prueba para Product Data Analyst (remoto, UE)
Te adjuntamos suscripciones.csv (12.000 filas, enero–junio).
1. ¿Qué explica la caída de retención del mes 2?
2. Propón tres acciones priorizadas.
Tiempo recomendado: unas 4 horas. Entrega en 5 días naturales:
un repositorio o carpeta con tu análisis y un vídeo de 5 minutos como máximo.
Valoramos: claridad, criterio y comunicación.`;

/** Los bloques del time-box de 4 horas (minutos). Mismos que la hoja. */
export const PLAN_BLOCKS = [
  { b: "Leer el enunciado y listar dudas", m: 15, k: "Arranque" },
  { b: "Email de preguntas (y seguir sin esperar)", m: 10, k: "Arranque" },
  { b: "Supuestos y plan en una página", m: 15, k: "Arranque" },
  { b: "Explorar y limpiar los datos", m: 40, k: "Núcleo" },
  { b: "Análisis principal (lo imprescindible)", m: 65, k: "Núcleo" },
  { b: "Tres recomendaciones priorizadas", m: 25, k: "Núcleo" },
  { b: "README y entregable", m: 25, k: "Entrega" },
  { b: "Grabar el Loom (≤ 5 min, 2 tomas)", m: 20, k: "Entrega" },
  { b: "Colchón y revisión final", m: 25, k: "Colchón" },
] as const;

export const CLARIFY_EMAIL = `Asunto: Prueba de [puesto] · 3 preguntas rápidas antes de empezar

Hola, [nombre]:

Gracias por la prueba. Empiezo hoy y la entrego antes del [fecha].
Tres preguntas rápidas; si no puedes responder, sigo con los supuestos entre paréntesis:

1. [Pregunta de alcance] (Supongo: [supuesto 1].)
2. [Pregunta sobre los datos o el entorno] (Supongo: [supuesto 2].)
3. [Pregunta sobre el formato de entrega] (Supongo: [supuesto 3].)

Mantendré el tiempo en unas [4] horas y te indicaré en el README lo que haría con más tiempo.

Un saludo,
[Tu nombre]`;

export const CLARIFY_EXAMPLE = `Asunto: Prueba de Product Data Analyst · 3 preguntas rápidas antes de empezar

Hola, Irene:

Gracias por la prueba. Empiezo hoy y la entrego antes del martes 8.
Tres preguntas rápidas; si no puedes responder, sigo con los supuestos entre paréntesis:

1. ¿«Retención del mes 2» es seguir activo a los 60 días del alta? (Supongo que sí.)
2. ¿Las cancelaciones por impago cuentan como bajas? (Supongo que no: las separo.)
3. ¿Preferís un notebook o un informe en PDF? (Supongo notebook + README.)

Mantendré el tiempo en unas 4 horas y te indicaré en el README lo que haría con más tiempo.

Un saludo,
Dani`;

export const ASSUMPTIONS_TEMPLATE = `# Supuestos y decisiones · [prueba]

## Supuestos (si alguno es falso, cambia esto)
| # | Supuesto | Por qué | Si es falso… |
|---|---|---|---|
| S1 | | | |

## Registro de decisiones
| Hora | Decisión | Alternativa descartada | Motivo |
|---|---|---|---|

## Fuera de alcance (lo dejo para «con más tiempo»)
- `;

export const README_TEMPLATE = `# [Título del entregable en una frase con el resultado]

**TL;DR** · [El hallazgo principal en una línea, con su número.]
[Las tres recomendaciones, en orden, una línea cada una.]

Vídeo de 5 minutos: [enlace de Loom]
Tiempo invertido: [3 h 50 min] (recomendado: [4 h]).

## Cómo ejecutarlo
1. Requisitos: [versión, librerías].
2. \`[un solo comando]\`
3. Resultado: [dónde aparecen los gráficos o el informe].

## Qué he hecho
- [Pasos, en 3–5 viñetas.]

## Resultados
[Gráfico o tabla clave + una frase de lectura.]

## Decisiones y supuestos
- [S1…, D1…: enlaza al documento de supuestos.]

## Limitaciones
- [Qué no cubre y por qué.]

## Con más tiempo haría
1. [Lo siguiente más valioso.]
2. [Otra mejora concreta.]`;

export const LOOM_OUTLINE = [
  { t: "0:00", k: "Contexto", d: 20, txt: "Quién eres, qué te pidieron y en qué vas a centrar el vídeo." },
  { t: "0:20", k: "Resultado", d: 70, txt: "El hallazgo y las tres acciones. Lo primero, no lo último." },
  { t: "1:30", k: "Cómo", d: 90, txt: "El recorrido por el análisis: solo las dos o tres pantallas clave." },
  { t: "3:00", k: "Decisiones", d: 60, txt: "Supuestos, lo que descartaste y por qué. Aquí se ve el criterio." },
  { t: "4:00", k: "Siguiente paso", d: 40, txt: "Qué harías con más tiempo y una invitación a comentarlo juntos." },
] as const;

/** La estructura de 3 partes para una respuesta cronometrada (2:00). */
export const ANSWER_PARTS = [
  { k: "Titular", pct: 0.125, txt: "La respuesta en una frase. Sin preámbulo." },
  { k: "Prueba", pct: 0.625, txt: "Un ejemplo real: situación, qué hiciste y el resultado con número." },
  { k: "Puente", pct: 0.25, txt: "Por qué eso importa para este puesto y este equipo." },
] as const;

/** Las tres preguntas de la entrevista asíncrona del ejemplo y la tarjeta de Dani. */
export const VIDEO_QUESTIONS = [
  { q: "Cuéntanos un análisis tuyo que cambiara una decisión de producto.", card: ["Onboarding: 3 pasos → 1", "Activación +9 pts", "Lumo: retención mes 2"] },
  { q: "¿Cómo trabajas con un equipo repartido en varias zonas horarias?", card: ["Doc antes de reunión", "Loom de 3 min", "Solape: 2 h fijas"] },
  { q: "¿Por qué Lumo Analytics y por qué ahora?", card: ["Producto que uso", "Datos de suscripción", "Lo que aporto en 90 días"] },
] as const;

export const PROJECT_INSTRUCTIONS = `Eres mi preparador para pruebas de trabajo y entrevistas asíncronas en vídeo. Escribes en español de España (o en el idioma que te pida), tuteando, con frases cortas y sin emojis.

QUIÉN SOY
- Puesto al que opto: [puesto] en [empresa], remoto.
- Mi experiencia relevante (solo hechos reales): [3–5 viñetas con números verdaderos].
- La prueba: [pega el enunciado].

REGLAS
1. Nunca inventes cifras, logros ni experiencia. Si falta un dato, escribe [CORCHETES].
2. Respeta el tiempo recomendado de la prueba: si algo no cabe, propón dejarlo en «Con más tiempo haría».
3. Las respuestas en vídeo siguen tres partes: Titular, Prueba y Puente. Indica los segundos de cada parte.
4. Nada de frases de relleno: «es una gran pregunta», «soy una persona apasionada», «trabajo duro».
5. Cuando revises una transcripción, cuenta muletillas, frases de más de 25 palabras y si el titular llega en los primeros 15 segundos.
6. Para las tarjetas de ensayo da 3–5 palabras clave por pregunta, nunca frases para leer.`;

export const PROMPT_QUESTIONS = `Este es el enunciado de la prueba: [pega].
1. Lista las ambigüedades que cambiarían el resultado (máximo 5), de más a menos importantes.
2. Elige las 3 que merecen una pregunta y, para cada una, escribe un supuesto razonable.
3. Redacta el email de preguntas con la plantilla: tres preguntas numeradas, cada una con «(Supongo: …)», y la frase de que sigo trabajando con esos supuestos.
4. Propón cómo repartir [4] horas en bloques, con un colchón de al menos el 10 %.`;

export const PROMPT_ANSWER = `Pregunta de la entrevista en vídeo: «[pregunta]».
Tiempo de respuesta: [120] segundos. Tiempo para pensar: [30] segundos.
Mi material real: [la historia o los datos que quiero usar].
Escribe:
A) La respuesta en tres partes (Titular [15 s], Prueba [75 s], Puente [30 s]), a unas 140 palabras por minuto, marcando los segundos.
B) La tarjeta de ensayo: 3 palabras clave, una por parte.
C) Las dos preguntas de repregunta más probables si fuera una entrevista en directo.`;

export const PROMPT_REVIEW = `Te pego la transcripción de mi ensayo de la pregunta «[pregunta]» ([duración] s).
Evalúa de 1 a 5, con una frase de motivo: estructura en tres partes, prueba con dato, cierre ligado al puesto, ajuste al tiempo y claridad.
Señala: muletillas (cuántas y cuáles), frases de más de 25 palabras y el segundo en que llega el titular.
Termina con UNA sola mejora para la próxima toma.`;

export const PREP_TEMPLATE = `# Plan de prueba de trabajo + entrevista en vídeo (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ferrán (analista de datos de producto) y Lumo Analytics (empresa ficticia). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: planificador-take-home.xlsx, playbook-prueba-y-video.docx,
plantillas-take-home.md, prompts-claude-prueba-video.md, tarjeta-respuestas-video.png y checklist-camara-luz-audio.md.

## 1. El enunciado, subrayado
- Qué entrego exactamente:
- Cómo me evalúan (criterios explícitos):
- Tiempo recomendado y plazo:
- Formato y límite del vídeo:

## 2. Time-box de [4] horas
${PLAN_BLOCKS.map((p, i) => `${i + 1}. ${p.b} · ${p.m} min`).join("\n")}
Total: ${PLAN_BLOCKS.reduce((a, p) => a + p.m, 0)} min. Colchón ≥ 10 %. La entrega se cierra al empezar el colchón, no al final.

## 3. Email de preguntas (en los primeros 30 minutos)
${CLARIFY_EMAIL}

## 4. Supuestos y decisiones
${ASSUMPTIONS_TEMPLATE}

## 5. README del entregable
${README_TEMPLATE}

## 6. Guion del Loom (≤ 5 min)
${LOOM_OUTLINE.map((l) => `- ${l.t} · ${l.k} (${l.d} s): ${l.txt}`).join("\n")}

## 7. Respuesta cronometrada en 3 partes
${ANSWER_PARTS.map((a) => `- ${a.k} (${a.pct * 100} % del tiempo · ${a.pct * 120} s de 2:00): ${a.txt}`).join("\n")}
Usa el tiempo para pensar para escribir 3 palabras en tu tarjeta. Termina 5–10 s antes del límite.

## 8. Tarjeta de ensayo (3–5 palabras por pregunta, nunca frases)
| Pregunta | Titular | Prueba | Puente |
|---|---|---|---|
| | | | |

## 9. Cámara, luz y audio
- Lente a la altura de los ojos; mira a la lente, no a tu cara.
- Luz delante (ventana frente a ti), nunca detrás.
- Encuadre: cabeza y hombros, ojos en el tercio superior.
- Micro cerca de la boca (auriculares con micro valen) y una sala con textiles.
- Haz la pregunta de práctica y escúchate antes de la primera real.

## Prompts
### Instrucciones del proyecto de Claude
${PROJECT_INSTRUCTIONS}

### Preguntas y plan
${PROMPT_QUESTIONS}

### Respuesta en 3 partes
${PROMPT_ANSWER}

### Revisión de la transcripción
${PROMPT_REVIEW}
`;

export const VIDEO: VideoScript = {
  slug: "prueba-tecnica-video",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy aprendes a ganar las dos pruebas que más filtran en remoto: el take-home y la entrevista en vídeo sin entrevistador."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un plan de cuatro horas con colchón, y un email de preguntas enviado en la primera media hora."],
        [6000, "Un entregable que se entiende en dos minutos: el README con el resultado arriba."],
        [11500, "Un vídeo de presentación de menos de cinco minutos, con un guion de cinco partes."],
        [16500, "Y tus respuestas en vídeo, ensayadas con tarjeta, cámara a la altura de los ojos y tiempo medido."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas y elegido una."],
        [4000, "Para grabar la presentación: Loom. Gratis, cinco minutos por vídeo: justo el límite que te piden."],
        [10000, "Para el plan y los supuestos: Notion, frente a Google Docs o un README en GitHub."],
        [15500, "Para preparar y revisar: Claude, con un Proyecto que conoce la prueba y tus datos reales."],
        [20500, "Y para ensayar el vídeo: Yoodli, junto a las prácticas gratuitas de HireVue y Spark Hire."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar. Ninguna pide tarjeta."],
        [4500, "Notion, plan gratuito. Si tienes email de universidad, el plan de educación también es gratis."],
        [10000, "Loom, plan Starter: veinticinco vídeos de hasta cinco minutos."],
        [14500, "Claude, con tu cuenta gratuita: hasta cinco Proyectos."],
        [18000, "Y Yoodli: el plan gratuito trae cinco sesiones. Guárdalas para los ensayos de verdad."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos."],
        [3500, "El planificador: time-box de cuatro horas, cronómetro de respuestas y rúbrica con nota."],
        [9000, "El playbook, las plantillas de email, supuestos y README, y los prompts para Claude."],
        [14500, "La tarjeta de respuestas para imprimir y el checklist de cámara, luz y audio."],
      ],
    },
    {
      id: "enunciado",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Nuestro caso de ejemplo es inventado: Dani Ferrán, analista de datos de producto."],
        [5000, "Lumo Analytics, también ficticia, le manda una prueba: retención de una app de suscripción."],
        [10500, "Antes de abrir el CSV, subraya cuatro cosas: qué entregas, cómo te evalúan, el tiempo y el formato."],
        [17000, "Unas cuatro horas y un vídeo de cinco minutos como máximo. Eso es un contrato: respétalo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "timebox",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "plan",
      captions: [
        [0, "Abrimos el planificador, pestaña Plan. Escribes la hora de inicio y los minutos de cada bloque."],
        [6000, "Tres bloques de arranque: leer, preguntar y escribir los supuestos. Cuarenta minutos."],
        [11500, "El núcleo se lleva dos horas y diez. La entrega, cuarenta y cinco minutos."],
        [17000, "Y el colchón: veinticinco minutos, más del diez por ciento. La hoja te avisa si baja."],
        [22500, "La entrega se cierra cuando empieza el colchón. Te toca: monta tu plan."],
      ],
    },
    {
      id: "email",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "email",
      captions: [
        [0, "En los primeros treinta minutos, el email de preguntas. Es la jugada que casi nadie hace."],
        [5500, "Tres preguntas numeradas. Cada una con su supuesto entre paréntesis."],
        [11000, "Así, si no te contestan, ya has dicho cómo vas a seguir. Y no esperas la respuesta."],
        [16500, "Cierra prometiendo el tiempo: unas cuatro horas, y lo que harías con más."],
        [21500, "Quien evalúa ya ha visto criterio antes de ver tu análisis. Te toca: escribe el tuyo."],
      ],
    },
    {
      id: "supuestos",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "En Notion, una página: Supuestos y decisiones. Dos tablas."],
        [4500, "Supuestos: qué das por hecho, por qué y qué cambia si es falso."],
        [10000, "Y el registro de decisiones, con la hora: qué decidiste y qué descartaste."],
        [15500, "Dani separa las bajas por impago a las diez y cuarto. Queda escrito."],
        [20000, "Este documento es oro para el vídeo: la parte de decisiones sale de aquí."],
      ],
    },
    {
      id: "recorte",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "A mitad de prueba siempre falta tiempo. Decide qué recortas antes de que pase."],
        [4500, "Imprescindible: responder a las dos preguntas del enunciado."],
        [9000, "Deseable: un panel interactivo. Fuera de alcance: un modelo predictivo."],
        [14000, "Lo que recortas no desaparece: pasa a «Con más tiempo haría», en el README."],
        [18500, "Entregar doce horas de trabajo para una prueba de cuatro no suma: resta."],
      ],
    },
    {
      id: "readme",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "entrega",
      captions: [
        [0, "El README es lo primero que se lee, y a veces lo único. Lo pedimos a Claude con la plantilla."],
        [5500, "Arriba, el TL;DR: el hallazgo con su número y las tres acciones."],
        [11000, "Después, cómo ejecutarlo con un solo comando. Y el tiempo invertido, con honestidad."],
        [16500, "Decisiones, limitaciones y «Con más tiempo haría». Así se ve tu criterio, no solo tu código."],
        [21500, "Te toca: prepara tu documento de supuestos y el esqueleto del README."],
      ],
    },
    {
      id: "loom-guion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El vídeo de presentación. Cinco minutos como máximo y cinco partes."],
        [4500, "Veinte segundos de contexto. Y enseguida, el resultado: lo primero, no lo último."],
        [10000, "Después el cómo, solo las pantallas clave. Luego decisiones y supuestos."],
        [15500, "Cierra con el siguiente paso y una invitación a comentarlo."],
        [19500, "Cuatro minutos y cuarenta. Te sobran veinte segundos para respirar."],
      ],
    },
    {
      id: "loom-graba",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "loom",
      captions: [
        [0, "En Loom: pantalla y cámara, con tu cara en la burbuja de la esquina."],
        [5000, "Abre antes las pestañas en el orden del guion. Nada de buscar ventanas grabando."],
        [10500, "En el plan gratuito el contador corta a los cinco minutos. Úsalo como alarma."],
        [16000, "Recorta el principio y el final, ponle un título con tu nombre y la prueba."],
        [20500, "Copia el enlace y pégalo arriba del README. Te toca: graba una toma de prueba."],
      ],
    },
    {
      id: "plataformas",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Segunda prueba: la entrevista asíncrona. Ves la pregunta, piensas y grabas. Sin nadie al otro lado."],
        [6000, "HireVue o Spark Hire son plataformas muy usadas. Las reglas cambian en cada invitación."],
        [11500, "Mira tres cosas: el tiempo para pensar, el tiempo de respuesta y si hay repeticiones."],
        [17000, "En HireVue, las preguntas de práctica no las ve la empresa. Haz todas las que quieras."],
        [21500, "Y vuelve a verlas: es tu única ocasión de comprobar luz y sonido."],
      ],
    },
    {
      id: "setup",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "setup",
      captions: [
        [0, "Tu plató en cinco minutos. La cámara, a la altura de los ojos: el portátil, sobre dos libros."],
        [5500, "La luz, delante. La ventana frente a ti, nunca detrás."],
        [10500, "Encuadre: cabeza y hombros, los ojos en el tercio superior de la imagen."],
        [15500, "El audio pesa más que la imagen: micro cerca de la boca y una sala con cortinas o una alfombra."],
        [21000, "Y un pósit con una flecha junto a la lente. Te toca: monta el tuyo."],
      ],
    },
    {
      id: "tres-partes",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, cómo se responde con un cronómetro delante. Tres partes."],
        [4500, "Titular: la respuesta en una frase. Quince segundos de dos minutos."],
        [9500, "Prueba: un ejemplo real con su número. Setenta y cinco segundos."],
        [15000, "Puente: por qué eso importa para este puesto. Treinta segundos."],
        [20000, "La hoja reparte los segundos para sesenta, noventa o ciento veinte. Y terminas antes del corte."],
      ],
    },
    {
      id: "tarjeta",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Nada de teleprompter: leer se nota en los ojos. Usamos una tarjeta."],
        [4500, "Pedimos a Claude la respuesta en tres partes y, de ella, solo tres palabras clave."],
        [10500, "Una por parte. Dani escribe: Onboarding, tres pasos a uno. Activación, más nueve puntos. Lumo."],
        [16500, "La tarjeta va pegada justo debajo de la cámara. Si te bloqueas, miras una palabra y sigues."],
      ],
    },
    {
      id: "ensayo",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "ensayo",
      captions: [
        [0, "A ensayar. En Yoodli, una práctica de entrevista: grabas tu respuesta de dos minutos."],
        [5500, "Te devuelve la transcripción, el ritmo y las muletillas."],
        [10500, "La toma uno de Dani: el titular llega en el segundo treinta y cuatro. Tarde."],
        [16000, "Pegamos la transcripción en Claude con el prompt de revisión: una sola mejora."],
        [21000, "Toma dos: titular en el segundo seis. Te toca: ensaya tus tres preguntas."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "repeticiones",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "El tiempo para pensar no es para pensarlo todo: es para escribir tus tres palabras."],
        [5000, "Si hay repeticiones, decide la regla antes de empezar."],
        [9500, "Repites solo si te quedas en blanco o te corta el tiempo. Por un tropiezo, no."],
        [15000, "Y termina cinco o diez segundos antes del límite. Un corte a media frase es lo que más se nota."],
      ],
    },
    {
      id: "rubrica",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Antes de enviar, puntúate con la rúbrica de la hoja. Dos bloques."],
        [4500, "El take-home: resuelve lo pedido, claridad, decisiones explícitas, calidad técnica y vídeo."],
        [10500, "Las respuestas: estructura, prueba con dato, tiempo, mirada y sonido."],
        [15500, "Cada criterio de uno a cinco, con su peso. La toma uno de Dani saca un sesenta y ocho por ciento; la dos, un ochenta y nueve."],
        [20500, "Por debajo del ochenta, vuelve a la mejora con más peso."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que descartan candidaturas, y su arreglo."],
        [3500, "Entregar de más. Arreglo: el tiempo pedido y una lista de «con más tiempo»."],
        [8500, "Callar las dudas. Arreglo: preguntas con supuestos en la primera media hora."],
        [13500, "Un README sin resultado. Arreglo: TL;DR con el número arriba."],
        [19000, "Y leer en el vídeo mirando la pantalla. Arreglo: tarjeta de tres palabras y mirada a la lente."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. El plan, con colchón y el email enviado."],
        [5000, "El README, con TL;DR, comando, decisiones y el enlace del Loom."],
        [10000, "El vídeo, en cuatro minutos cuarenta."],
        [14000, "Y tus tres respuestas ensayadas, con tarjeta y una nota de rúbrica por encima del ochenta por ciento."],
        [19500, "Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: sabes planificar una prueba, entregarla como un profesional y defenderla en vídeo."],
        [5500, "Te llevas el planificador, el playbook, las plantillas, los prompts, la tarjeta y el checklist."],
        [11000, "Siguiente challenge: entrevista en inglés sin bloquearte."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "plan",
      title: "Monta tu time-box de 4 horas",
      minutes: 4,
      steps: [
        "Abre planificador-take-home.xlsx › pestaña Plan.",
        "Escribe en C4 la hora de inicio y en C5 las horas recomendadas de tu prueba (si no tienes una real, usa el enunciado de ejemplo).",
        "Ajusta los minutos de cada bloque (columna D, en amarillo). La fila Total debe dar exactamente las horas recomendadas.",
        "Comprueba que el colchón es del 10 % o más (aviso en verde) y apunta en tu calendario la hora de «Entrega cerrada».",
        "Subraya en tu enunciado las cuatro cosas: qué entregas, criterios, tiempo y formato.",
      ],
    },
    {
      id: "email",
      title: "Escribe tu email de preguntas con supuestos",
      minutes: 3,
      steps: [
        "claude.ai › Proyectos › Crear proyecto «Prueba y vídeo» › Instrucciones: pega las del archivo prompts-claude-prueba-video.md con tus datos reales.",
        "En un chat del proyecto, pega el enunciado y el prompt 1 (preguntas y plan).",
        "Elige 3 preguntas. Cada una lleva su «(Supongo: …)». Adapta la plantilla de abajo.",
        "Si la prueba es real, envíalo dentro de los primeros 30 minutos y sigue trabajando sin esperar respuesta.",
      ],
      copy: { label: "Copiar plantilla del email", text: CLARIFY_EMAIL },
    },
    {
      id: "entrega",
      title: "Prepara supuestos, decisiones y el README",
      minutes: 6,
      steps: [
        "notion.com › Nueva página «Supuestos y decisiones» › pega la sección «Supuestos y decisiones» de plantillas-take-home.md (si una tabla no se convierte, créala con /tabla y copia las cabeceras).",
        "Rellena 3 supuestos (S1–S3) y una primera decisión con su hora.",
        "Haz tu lista de recorte: Imprescindible, Deseable y Fuera de alcance. Lo de fuera va a «Con más tiempo haría».",
        "Crea el README con la plantilla de abajo: TL;DR con número, un comando para ejecutarlo, tiempo invertido, decisiones, limitaciones y «Con más tiempo haría».",
      ],
      copy: { label: "Copiar plantilla del README", text: README_TEMPLATE },
    },
    {
      id: "loom",
      title: "Graba una toma de prueba del walkthrough",
      minutes: 5,
      steps: [
        "loom.com/signup › instala la extensión de Chrome o la app de escritorio.",
        "Abre las pestañas en el orden del guion: README, análisis, gráfico clave, documento de supuestos.",
        "Nuevo vídeo › Pantalla y cámara › graba una toma de 60–90 s solo con Contexto y Resultado (las dos primeras partes del guion).",
        "Míralo: ¿se te ve la cara, se oye bien y el resultado llega antes del segundo 30? Recorta inicio y final, ponle título y copia el enlace.",
      ],
      copy: {
        label: "Copiar guion de 5 partes",
        text: LOOM_OUTLINE.map((l) => `${l.t} · ${l.k} (${l.d} s): ${l.txt}`).join("\n"),
      },
    },
    {
      id: "setup",
      title: "Monta tu plató: cámara, luz y audio",
      minutes: 3,
      steps: [
        "Abre checklist-camara-luz-audio.md y repásalo de arriba abajo.",
        "Sube el portátil hasta que la lente quede a la altura de tus ojos. Ponte de cara a la ventana o con una lámpara detrás de la pantalla.",
        "Abre la cámara (Photo Booth, la app Cámara o la vista previa de Loom): cabeza y hombros, ojos en el tercio superior.",
        "Graba 10 segundos con tus auriculares con micro y escúchalos. Pega un pósit con una flecha junto a la lente.",
      ],
    },
    {
      id: "ensayo",
      title: "Ensaya tus 3 respuestas con tarjeta",
      minutes: 6,
      steps: [
        "Escribe tus 3 preguntas probables en la pestaña Respuestas del planificador y elige el tiempo de cada una (60, 90 o 120 s): la hoja reparte los segundos.",
        "En el proyecto de Claude, usa el prompt 2 para cada pregunta. Quédate solo con 3 palabras por respuesta y cópialas a la tarjeta (tarjeta-respuestas-video.png es el modelo).",
        "app.yoodli.ai › práctica de entrevista › graba una respuesta. Sin Yoodli, graba con Loom o la cámara del móvil.",
        "Pega la transcripción en Claude con el prompt 3. Aplica una sola mejora y graba la toma 2.",
        "Puntúa cada toma en la pestaña Rúbrica.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVIEW },
    },
    {
      id: "lanza",
      title: "Revisa la lista y prepara la entrega",
      minutes: 3,
      steps: [
        "Repasa la lista de comprobación de esta página.",
        "Rúbrica: si un bloque está por debajo del 80 %, apunta la mejora con más peso y repítela una vez.",
        "Si tienes una invitación de HireVue, haz las preguntas de práctica antes de la primera real y vuelve a verlas.",
        "Guarda tu plantilla de plan y el proyecto de Claude: la próxima prueba empieza en el minuto 1.",
      ],
      links: [
        { label: "Spark Hire · Candidate Boot Camp", url: "https://www.sparkhire.com/candidates/" },
        { label: "HireVue · consejos para candidatos", url: "https://www.hirevue.com/candidates/interview-tips" },
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan de take-home y entrevista en vídeo + prompts",
  template: PREP_TEMPLATE,
  filename: "plan-take-home-y-video.md",
  checklist: [
    { key: "enunciado", label: "Enunciado subrayado", detail: "Qué entregas, criterios de evaluación, tiempo recomendado y formato del vídeo, escritos antes de abrir los datos." },
    { key: "plan", label: "Time-box con colchón", detail: "Bloques que suman exactamente el tiempo recomendado, con un colchón del 10 % o más y la hora de «Entrega cerrada» en tu calendario." },
    { key: "email", label: "Email de preguntas", detail: "Tres preguntas numeradas, cada una con su «(Supongo: …)», enviado en los primeros 30 minutos." },
    { key: "supuestos", label: "Supuestos y decisiones", detail: "Tabla de supuestos con «si es falso…» y registro de decisiones con la hora y la alternativa descartada." },
    { key: "readme", label: "README", detail: "TL;DR con el número arriba, un comando para ejecutar, tiempo invertido, decisiones, limitaciones y «Con más tiempo haría»." },
    { key: "loom", label: "Walkthrough en Loom", detail: "Menos de 5 minutos, cara visible, guion de 5 partes con el resultado antes del segundo 30 y el enlace arriba del README." },
    { key: "setup", label: "Plató", detail: "Lente a la altura de los ojos, luz delante, cabeza y hombros, micro cerca y prueba de 10 segundos escuchada." },
    { key: "respuestas", label: "Respuestas en 3 partes", detail: "Titular, Prueba y Puente con los segundos repartidos, terminando 5–10 s antes del límite." },
    { key: "tarjeta", label: "Tarjeta de ensayo", detail: "3 palabras clave por pregunta, pegada bajo la cámara. Ninguna frase para leer." },
    { key: "rubrica", label: "Rúbrica ≥ 80 %", detail: "Take-home y respuestas puntuados de 1 a 5 con pesos; dos tomas ensayadas y una mejora aplicada." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Un take-home planificado en 4 horas con README y walkthrough en Loom, y tus respuestas en vídeo ensayadas en tres partes.",
  template: "Planificador con time-box, cronómetro de respuestas y rúbrica, playbook, plantillas de email, supuestos y README, prompts, tarjeta y checklist de plató.",
  checklist: "Enunciado, time-box, email de preguntas, supuestos, README, Loom, plató, respuestas en 3 partes, tarjeta y rúbrica.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Grabar el walkthrough de la entrega",
      pick: {
        name: "Loom",
        signup: "https://www.loom.com/signup",
        why: "Pantalla y cámara a la vez, enlace para compartir al terminar y recorte básico; el límite de 5 minutos del plan gratuito coincide con lo que piden las pruebas.",
        plan: "Starter gratis: 25 vídeos por persona, hasta 5 minutos cada uno. Business: 18 $/usuario/mes; Business + AI: 24 $ (prueba de 14 días).",
      },
      reason: "Quien evalúa abre un enlace y te ve: no descarga ni instala nada. Loom es un formato que muchos equipos remotos ya usan, y su plan gratuito corta a los 5 minutos, que es justo la disciplina que necesitas. Screenity es gratis y de código abierto, pero para compartir con enlace hace falta su plan de pago; Tella da un acabado más cuidado, pero no tiene plan gratuito.",
      alternatives: [
        {
          name: "Screenity",
          signup: "https://chromewebstore.google.com/detail/screenity-screen-recorder/kbbdabhdfibnancpjfhlkhafgdilcnji",
          why: "Extensión de Chrome gratuita y de código abierto (GPLv3) para grabar pantalla y cámara y descargar el archivo.",
          plan: "Extensión gratis. Pro: 10 $/mes o 120 $/año (prueba de 7 días); compartir con enlace requiere cuenta de pago.",
        },
        {
          name: "Tella",
          signup: "https://www.tella.com/pricing",
          why: "Grabaciones por escenas con fondos y diseños cuidados, para un portafolio en vídeo.",
          plan: "Sin plan gratuito; prueba de 7 días. Pro: 16 $/mes o 13 $/mes con pago anual.",
        },
      ],
    },
    {
      job: "Planificar y documentar supuestos y decisiones",
      pick: {
        name: "Notion",
        signup: "https://www.notion.com/signup",
        why: "Una página con tablas de supuestos y decisiones, la lista de recorte y el borrador del README, que puedes compartir con un enlace de solo lectura.",
        plan: "Free: 0 €. Plus: 9,50 €/miembro/mes con pago mensual (hasta un 20 % menos con pago anual).",
        deal: { text: "Plan de educación (Plus) gratis para estudiantes y docentes con email de una universidad acreditada: Configuración › Mejorar plan › Obtener plan de educación gratis.", url: "https://www.notion.com/product/notion-for-education" },
      },
      reason: "El documento de supuestos es una herramienta de trabajo durante las 4 horas, no un adorno: necesitas tablas, casillas y bloques que reutilizas en la próxima prueba. Notion lo hace gratis y se comparte con un enlace. Google Docs vale si la empresa vive en Google Workspace; el README en GitHub es obligatorio si la prueba es de código, pero no sirve para pensar mientras trabajas.",
      alternatives: [
        {
          name: "Google Docs",
          signup: "https://docs.new",
          why: "Documento nuevo en un clic, comentarios y compartir con enlace; lo que muchos equipos ya tienen abierto.",
          plan: "Gratis con una cuenta de Google.",
        },
        {
          name: "GitHub",
          signup: "https://github.com/signup",
          why: "Repositorio con README.md que se lee nada más abrirlo: el formato esperado en pruebas de datos o desarrollo.",
          plan: "Gratis para repositorios públicos y privados.",
        },
      ],
    },
    {
      job: "Preparar preguntas, README y respuestas, y revisar la transcripción",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Un Proyecto guarda las instrucciones, el enunciado y tu experiencia real; cada chat (email, README, respuesta, revisión) parte de ahí.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Aquí lo decisivo es que la IA no invente y respete tu tiempo: con un Proyecto, las reglas (sin cifras inventadas, tres partes, tarjeta de 3 palabras) y el enunciado están siempre presentes, también en el plan gratuito. ChatGPT tiene Proyectos y modo de voz para ensayar; Gemini se integra con Google Docs. Las dos sirven con los mismos prompts.",
      alternatives: [
        {
          name: "ChatGPT",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos, y modo de voz para ensayar respuestas en voz alta.",
          plan: "Gratis. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs y Gmail; los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Plus: 4,99 €/mes; Google AI Pro: 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Ensayar la entrevista asíncrona en vídeo",
      pick: {
        name: "Yoodli",
        signup: "https://app.yoodli.ai/",
        why: "Prácticas de entrevista con IA: grabas tu respuesta y te devuelve transcripción, ritmo y muletillas.",
        plan: "Starter gratis: 5 sesiones en total. Pro: 8 $/mes con pago anual (10 prácticas por semana y análisis de grabaciones subidas).",
      },
      reason: "Ensayar sin medir es repetir los mismos fallos. Yoodli te da la transcripción y las muletillas en cada toma, que es lo que luego pegas en Claude para elegir una mejora. Las prácticas de HireVue son gratis y las únicas en la plataforma real, pero solo existen dentro de una invitación; el Boot Camp de Spark Hire enseña el formato, pero no te graba.",
      alternatives: [
        {
          name: "HireVue · práctica para candidatos",
          signup: "https://www.hirevue.com/candidates/interview-tips",
          why: "En las entrevistas On-Demand hay preguntas de práctica dentro de la invitación: genéricas, ilimitadas, la empresa no las ve y puedes volver a verlas.",
          plan: "Gratis para candidatos, dentro de cada invitación de una empresa.",
        },
        {
          name: "Spark Hire · Candidate Boot Camp",
          signup: "https://www.sparkhire.com/candidates/",
          why: "Formación gratuita para candidatos: entrevistas de una vía y en directo, preguntas habituales, consejos y qué hacer (y no) con IA.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    { file: "planificador-take-home.xlsx", label: "Planificador (Excel / Google Sheets)", description: "Cuatro pestañas: Instrucciones; Plan (time-box con horas de inicio y fin calculadas, porcentaje por bloque, aviso de colchón y hora de «Entrega cerrada»); Respuestas (reparte los segundos de Titular, Prueba y Puente para 60, 90 o 120 s y calcula cuántas palabras caben); Rúbrica (take-home y vídeo, de 1 a 5 con pesos y nota en %). Rellena lo amarillo." },
    { file: "playbook-prueba-y-video.docx", label: "Playbook de take-home y entrevista en vídeo", description: "Cómo leer el enunciado, time-box, email de preguntas, supuestos y decisiones, recorte, README, guion del Loom, plataformas asíncronas, plató, respuesta en 3 partes, tarjeta, repeticiones, errores que descartan y el caso de ejemplo completo." },
    { file: "plantillas-take-home.md", label: "Plantillas listas para pegar", description: "Email de preguntas con supuestos (plantilla y ejemplo), documento de supuestos y registro de decisiones, lista de recorte, README y guion del walkthrough de 5 partes. Pégalas en Notion, Google Docs o tu repositorio." },
    { file: "prompts-claude-prueba-video.md", label: "Instrucciones y prompts del proyecto", description: "Instrucciones del Proyecto con 6 reglas y 5 prompts: preguntas y plan, respuesta en 3 partes con tarjeta, revisión de transcripción, README desde tus notas y guion del Loom." },
    { file: "tarjeta-respuestas-video.png", label: "Tarjeta de ensayo (para imprimir)", description: "Tarjeta de 3 palabras por pregunta con el ejemplo de Dani y una versión en blanco. Imprímela, recórtala y pégala bajo la cámara." },
    { file: "checklist-camara-luz-audio.md", label: "Checklist de plató y del día de la entrevista", description: "Cámara, luz, encuadre, audio, conexión y fondo; qué revisar en la invitación (tiempo para pensar, respuesta, repeticiones, plazo) y la rutina de los 10 minutos antes." },
  ],
  tricks: [
    { title: "Pregunta con el supuesto ya escrito", body: "En el email de preguntas, cada duda lleva «(Supongo: …)». Si no te contestan, ya has dicho cómo seguirás y no pierdes ni un minuto esperando. Quien evalúa ve criterio antes de abrir tu entrega." },
    { title: "Cierra la entrega al empezar el colchón", body: "Reserva al menos el 10 % del tiempo (25 minutos de 4 horas) y trata esa hora como la de entrega. Lo que falte en ese momento pasa a «Con más tiempo haría». La hoja te avisa si el colchón baja del 10 %." },
    { title: "Declara el tiempo invertido", body: "Una línea en el README: «Tiempo invertido: 3 h 50 min (recomendado: 4 h)». Entregar el triple de lo pedido no se lee como esfuerzo, sino como falta de criterio para priorizar." },
    { title: "El resultado antes del segundo 30", body: "En el README (TL;DR) y en el Loom, el hallazgo y las acciones van primero. Muchas revisiones se hacen en pocos minutos entre otras tareas: si el resultado está al final, puede no llegar a verse." },
    { title: "El límite de Loom como alarma", body: "El plan gratuito de Loom corta a los 5 minutos. En vez de pagar, úsalo como cronómetro: si te corta, al guion le sobra algo. El guion de 5 partes suma 20 + 70 + 90 + 60 + 40 segundos: 4:40." },
    { title: "Las prácticas de HireVue no las ve nadie", body: "En las entrevistas On-Demand de HireVue, las preguntas de práctica son genéricas, ilimitadas y la empresa no las ve. Haz varias y vuelve a verlas: es tu única ocasión de comprobar luz y sonido en la plataforma real." },
    { title: "12,5 % · 62,5 % · 25 %", body: "Reparte el tiempo de respuesta así: Titular, Prueba y Puente. En 2 minutos son 15, 75 y 30 segundos; en 1 minuto, unos 8, 38 y 14. La pestaña Respuestas lo calcula y te dice cuántas palabras caben a tu ritmo." },
    { title: "Tres palabras, no un guion", body: "Lo que se lee se nota en los ojos. Usa el tiempo para pensar para escribir solo tres palabras (una por parte) en una tarjeta pegada bajo la lente: miras abajo un instante y vuelves a la cámara." },
    { title: "Decide la regla de repetición antes de empezar", body: "Si la invitación permite repetir, repite solo si te quedas en blanco o te corta el tiempo. Por un tropiezo, no: cada toma nueva gasta energía y quizá la última repetición. Las reglas (tiempo para pensar, respuesta, repeticiones) cambian en cada invitación: léelas antes." },
  ],
};
