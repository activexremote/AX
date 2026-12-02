import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 01 · De una idea a un negocio: valida tu idea en 45 minutos
//  Versión PRO.
//
//  El caso que se valida en pantalla: «Delega», asistencia administrativa
//  compartida (facturas, emails y agenda, 10 h al mes por 190 €) para quien
//  diseña en freelance con 3 a 8 clientes en remoto. Es inventado a propósito
//  —no es un cliente ni una marca real— y todas sus cifras (búsquedas,
//  respuestas, entrevistas, reservas) son las del propio ejemplo, no datos de
//  mercado ni de ActiveXRemote. Coinciden con las del cuadro de mando que se
//  descarga (scripts/challenges/valida-tu-idea/build.py): si cambian allí,
//  cambian aquí y en las escenas.
//
//  Herramientas, por trabajo: ChatGPT (estresar la idea e investigar con
//  fuentes), Planificador de palabras clave de Google Ads (demanda y CPC),
//  Fathom (grabar y resumir entrevistas) y Tally (encuesta y preventa con
//  pago).
//
//  En 45 minutos no da tiempo a recibir 30 respuestas: el resultado es el
//  sistema de validación montado y en marcha, con los criterios escritos.
//  La escena del dashboard enseña cómo se ve el ejemplo siete días después,
//  y lo dice.
// ══════════════════════════════════════════════════════════

export const IDEA_TEMPLATE = `Problema:
Cliente:
Hoy lo resuelve así:
Mi solución:
Precio que imagino:`;

export const IDEA_EXAMPLE = `Problema: pierde unas 6 horas a la semana en facturas, emails y agenda
Cliente: quien diseña en freelance con 3 a 8 clientes en remoto, en España
Hoy lo resuelve así: hoja de cálculo, app de facturación y domingos por la noche
Mi solución: «Delega», asistencia administrativa compartida, 10 h al mes
Precio que imagino: 190 € al mes`;

export const PROMPT_PROYECTO = `Eres un inversor de fase pre-semilla y experto en validación de clientes (Customer Development, The Mom Test).
Tu trabajo es encontrar por qué esta idea NO funcionaría, no animarme.

Mi idea:
- Problema: [tu problema]
- Cliente: [tu cliente]
- Hoy lo resuelve así: [cómo lo resuelve hoy]
- Mi solución: [tu solución]
- Precio: [tu precio]

Reglas para todas tus respuestas:
1. Responde en español de España, directo, sin relleno.
2. Distingue siempre HECHO (con fuente enlazada), SUPUESTO y OPINIÓN.
3. Si no sabes un dato, dilo. Nunca inventes cifras ni fuentes.
4. Cuando propongas un experimento, dame métrica, umbral numérico, coste y plazo.
5. Nada de ideas nuevas salvo que te lo pida.`;

export const PROMPT_SUPUESTOS = `Lista 8 suposiciones de las que depende mi idea, repartidas entre deseabilidad (¿lo quieren?), viabilidad (¿salen los números?) y factibilidad (¿puedo entregarlo?).
Devuélvelas en una tabla con estas columnas, en este orden, para pegarla en mi hoja:
Suposición | Tipo | Impacto si es falsa (1-5) | Incertidumbre (1-5) | Experimento | Señal de éxito | Umbral
Ordénalas de mayor a menor impacto × incertidumbre. La primera fila debe ser la que, si es falsa, hace que todo lo demás dé igual.`;

export const PROMPT_RESEARCH = `Investiga el mercado de [tu categoría] en [tu país] y dame un informe con fuentes enlazadas:
1. Competidores directos y sustitutos: nombre, web, precio publicado, qué incluye, a quién se dirige. En tabla.
2. Rango de precios por hora y por paquete mensual que se publican hoy.
3. Quejas frecuentes de los clientes de esos competidores (reseñas públicas, foros): cita la frase y enlaza.
4. Huecos: qué no cubre nadie para [tu cliente].
5. Tamaño del segmento: qué fuente oficial (Seguridad Social, INE, Eurostat) da el número y la cifra más reciente.
No inventes datos: si algo no tiene fuente, márcalo como «sin fuente».`;

export const PROMPT_KEYWORDS = `Dame 30 búsquedas que haría en Google [tu cliente] en [tu país], en español, separadas en tres grupos:
- PROBLEMA (describe el dolor sin conocer la solución),
- SOLUCIÓN (ya busca algo como lo mío),
- COMPETIDOR (busca alternativas o sustitutos).
Una por línea, sin numerar, en minúsculas, sin comillas, para pegarlas directamente en «Descubrir nuevas palabras clave».`;

export const PROMPT_ENCUESTA = `Escribe una encuesta de 7 preguntas para validar este problema: [tu problema] en este cliente: [tu cliente].
Reglas:
- Pregunta por lo que la persona ya hace o ya ha hecho, nunca por lo que haría.
- Ninguna pregunta puede sugerir la respuesta.
- 1: filtro de perfil. 2: tamaño (clientes activos). 3: coste hoy en horas, con tramos. 4: cómo lo resuelve hoy (casillas). 5: la última vez que intentó resolverlo (texto largo). 6: precio con tramos concretos en euros. 7: email opcional para probarlo antes que nadie.
Para cada pregunta dame el bloque de Tally (Opción múltiple, Casillas, Respuesta corta, Texto largo, Email), sus opciones y si es obligatoria.
Añade la lógica condicional: si en la 1 contesta «No», saltar al final con un agradecimiento.`;

export const PROMPT_SINTESIS = `Abajo tienes la transcripción de una entrevista de descubrimiento.
Devuélveme UNA fila con estas columnas, separadas por tabuladores, para pegarla en la pestaña Entrevistas:
Fecha | Perfil | Clientes activos | Horas admin/semana | Dolor (1-5) | ¿Ya paga por resolverlo? (Sí/No) | Gasto actual €/mes | Cómo lo resuelve hoy | Frase literal | Señal de compromiso (Ninguna/Email/Llamada/Reserva)
Reglas: usa solo lo que se dice en la transcripción; si un dato no aparece, escribe «?». El dolor se puntúa con hechos (horas, dinero, intentos previos), no con el tono. La frase literal, copiada tal cual.
Después, en 3 viñetas: objeciones, sorpresas y qué pregunta me faltó hacer.

TRANSCRIPCIÓN:
[pega aquí]`;

export const PROMPT_VEREDICTO = `Estos son los resultados de mi validación (pegados del Dashboard):
[pega la tabla Criterio | Umbral | Resultado | ¿Cumple?]
1. ¿Qué sesgos pueden estar inflando estos números (muestra, canal, preguntas)?
2. ¿Qué criterio es el más débil y qué experimento de 7 días lo reforzaría?
3. Si el precio más marcado es menor que el mío, propón dos planes (entrada y completo) con lo que incluiría cada uno.
No me des la razón: busca el agujero.`;

export const MENSAJE_TEMPLATE = `Hola, [nombre]. Vi tu comentario en [comunidad] sobre [tema].
Estoy investigando cómo [tu cliente] gestiona [tu problema]. No vendo nada:
¿te vendrían bien 20 minutos esta semana? Te comparto las conclusiones.
Elige hora aquí: [enlace de reserva]`;

export const CRITERIOS_TEMPLATE = `Respuestas a la encuesta: 30 o más
Dolor (encuesta): 50 % o más con más de [umbral] a la semana
Compromiso (encuesta): 20 % o más deja su email
Entrevistas: 60 % o más con dolor 4–5
Landing de preventa: 5 % o más de las visitas deja su email
Reservas pagadas: 3 o más
LTV / CAC (escenario base): 3 o más
Fecha de revisión: [dentro de 7 días]
Decisión: 6–7 → sigo · 4–5 → ajusto · 0–3 → descarto o cambio de cliente`;

/** Las preguntas de la encuesta del ejemplo, tal y como se montan en Tally. */
export const ENCUESTA_EJEMPLO = [
  { q: "¿Trabajas en freelance para clientes en remoto?", type: "Opción múltiple", opts: ["Sí, a tiempo completo", "Sí, a tiempo parcial", "No"] },
  { q: "¿Cuántos clientes activos tienes ahora?", type: "Opción múltiple", opts: ["1–2", "3–8", "Más de 8"] },
  { q: "En una semana normal, ¿cuántas horas dedicas a facturas, emails y agenda?", type: "Opción múltiple", opts: ["Menos de 2 h", "2–4 h", "4–8 h", "Más de 8 h"] },
  { q: "¿Cómo lo resuelves hoy?", type: "Casillas", opts: ["Hoja de cálculo", "App de facturación", "Gestoría", "A ratos, cuando puedo"] },
  { q: "La última vez que intentaste quitártelo de encima, ¿qué hiciste?", type: "Texto largo", opts: [] },
  { q: "Si alguien se encargara de esto 10 h al mes, ¿qué precio te parecería razonable?", type: "Opción múltiple", opts: ["Nada", "Hasta 90 €", "90–150 €", "150–250 €", "Más de 250 €"] },
  { q: "¿Quieres probarlo antes que nadie? Déjanos tu email", type: "Email", opts: [] },
] as const;

const TEMPLATE = `# Sistema de validación de ideas · PRO (45 MIN CHALLENGE)

ActiveXRemote · Valida tu idea en 45 minutos. Caso de ejemplo ficticio: «Delega». Las cifras del ejemplo no son datos de mercado.

Descargables que acompañan a esta plantilla:
- validacion-delega.xlsx · cuadro de mando con 9 pestañas (Instrucciones, Dashboard, Supuestos, Demanda, Entrevistas, Respuestas, Encuesta, Mercado, Economía)
- guion-entrevista-descubrimiento.docx · guion de 20 minutos, consentimiento, preguntas prohibidas y hoja de notas
- lienzo-validacion-experimentos.pdf · lienzo de la idea, tarjetas de experimento y escalera de señales
- landing-preventa-delega.zip · landing de preventa con Tally insertado y UTM a campos ocultos
- prompts-validacion.md · los prompts de este documento, listos para un Proyecto de ChatGPT

## 0. El método en una línea
Valida el PROBLEMA antes que la solución, con señales que le cuesten algo a la otra persona, y con los criterios escritos antes de mirar los datos.

## 1. Tu idea en cinco líneas
${IDEA_TEMPLATE}

Ejemplo:
${IDEA_EXAMPLE}

## 2. Matriz de riesgo de suposiciones (pestaña Supuestos)
Riesgo = Impacto si es falsa (1–5) × Incertidumbre (1–5). Ataca primero la de mayor riesgo.

| # | Suposición | Tipo | Impacto | Incert. | Riesgo | Experimento | Umbral |
|---|---|---|---|---|---|---|---|
| 1 | Pagaría 190 €/mes por 10 h | Viabilidad | 5 | 5 | 25 | Preventa con reserva de 29 € | 3 reservas |
| 2 | Pierde más de 4 h/semana | Deseabilidad | 5 | 4 | 20 | Encuesta + 10 entrevistas | 50 % |
| 3 | Confía en dar acceso a su correo | Deseabilidad | 4 | 4 | 16 | Entrevistas + objeciones | 60 % |
| 4 | CAC menor de 250 € | Viabilidad | 4 | 4 | 16 | CPC del Planificador × conversión | 250 € |

Fórmula de prioridad sin empates (columna G): =RANK(F5,$F$5:$F$12)+COUNTIF($F$5:F5,F5)-1

## 3. Demanda de búsqueda (pestaña Demanda)
Google Ads > Herramientas > Planificación > Planificador de palabras clave > Descubrir nuevas palabras clave.
- Ubicación: España · Idioma: español · Red: Google · Periodo: últimos 12 meses.
- Clasifica cada término: Problema / Solución / Competidor y dale relevancia 1–3.
- CPC medio ponderado (solo relevancia 2–3): =SUMPRODUCT((H5:H14>=2)*C5:C14*G5:G14)/SUMIF(H5:H14,">=2",C5:C14)
- Lectura: más de 1.000 búsquedas de solución → prueba anuncios de búsqueda; si solo se busca el problema → contenido y comunidades.

## 4. Escucha en comunidades
- Google: site:reddit.com "facturas" freelance diseño · site:reddit.com/r/spain autónomo administración
- Reddit: buscador dentro de cada comunidad, ordenado por «Top» y «Último año».
- Alertas gratis: F5Bot (f5bot.com) te avisa por email cuando alguien menciona tus palabras en Reddit o Hacker News.
- Copia mínimo 10 frases literales de al menos 2 comunidades, con enlace. Pon tema a cada una y apunta objeciones.
- Lee las normas de cada comunidad antes de publicar. Nada de spam ni de mensajes masivos.

| Frase (tal cual) | Tema | Fuente (enlace) |
|---|---|---|
|  |  |  |

## 5. Entrevistas de descubrimiento (guion en el .docx)
- 10 entrevistas de 20 minutos con personas que encajan y no te conocen.
- Agenda: Agenda de citas de Google Calendar, franjas de 20 min.
- Graba con Fathom SOLO con consentimiento explícito al empezar. Borra en 30 días.
- Pasado, no futuro. Hechos, no opiniones. Tu solución, solo al final y si te la piden.
- Cierra pidiendo algo que cueste: llamada de seguimiento, presentación o reserva.
- Pega la transcripción en el prompt de síntesis y la fila resultante en la pestaña Entrevistas.

## 6. Encuesta en Tally (7 preguntas)
1. Filtro de perfil (opción múltiple). Lógica: si «No» → final.
2. Clientes activos (opción múltiple).
3. Horas a la semana con tramos (opción múltiple).
4. Cómo lo resuelve hoy (casillas).
5. La última vez que intentó resolverlo (texto largo).
6. Precio con tramos en euros (opción múltiple). Pista, no promesa.
7. Email opcional (bloque Email). Señal fuerte.
Campos ocultos: «origen» y «campana», rellenados desde la URL (?origen=dm).
Integraciones > Google Sheets: cada respuesta entra como fila nueva.

## 7. Preventa (smoke test)
- Landing del .zip con el formulario de Tally insertado. Súbela a Netlify Drop (app.netlify.com/drop).
- Bloque de pago de Tally conectado a Stripe: reserva fundadora de 29 € reembolsable. En el plan gratuito Tally cobra un 5 % de comisión además de la de Stripe.
- Un enlace por canal con ?utm_source=dm, ?utm_source=reddit… El script lo pasa al campo oculto «origen».
- Texto legal del pie y política de reembolso: revísalos con un profesional antes de cobrar.

## 8. Economía unitaria (pestaña Economía)
- Margen bruto = precio − horas × coste/hora − herramientas
- LTV = margen / churn mensual
- CAC estimado = CPC / (conversión visita→lead × conversión lead→cliente)
- Sano: LTV/CAC de 3 o más y CAC recuperado en 12 meses o menos.
- Tres escenarios (pesimista, base, optimista) para ver si la idea aguanta el peor caso.

## 9. Criterios de decisión (escríbelos ANTES de lanzar)
${CRITERIOS_TEMPLATE}

## 10. Mensaje para conseguir entrevistas y respuestas
${MENSAJE_TEMPLATE}

Seguimiento: uno solo, a los 4 días. Si no contesta, no vuelvas a escribir.

## 11. La escalera de señales
«Me gusta» (0) → responde la encuesta (0) → deja su email (1) → acepta una llamada (2) → te presenta a alguien (2) → paga una reserva (5)

## Prompts

### Instrucciones del Proyecto de ChatGPT
${PROMPT_PROYECTO}

### Suposiciones
${PROMPT_SUPUESTOS}

### Investigación profunda
${PROMPT_RESEARCH}

### Palabras clave
${PROMPT_KEYWORDS}

### Encuesta
${PROMPT_ENCUESTA}

### Síntesis de entrevista
${PROMPT_SINTESIS}

### Abogado del diablo
${PROMPT_VEREDICTO}

---
Aviso: las cifras de mercado, costes laborales y textos legales son orientativos. Confirma con la fuente oficial y con un profesional.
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
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "En 45 minutos vas a montar un sistema de validación como el de una aceleradora, y a ponerlo en marcha."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: un cuadro de mando que te dice si sigues, ajustas o descartas."],
        [5500, "Se alimenta de cuatro fuentes: lo que la gente busca en Google…"],
        [9500, "…lo que te cuenta en entrevistas grabadas…"],
        [13000, "…lo que responde en una encuesta, y lo que paga en una preventa."],
        [17000, "Siete criterios escritos antes de mirar los datos. Y un veredicto."],
      ],
    },
    {
      id: "stack",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Cuatro trabajos, cuatro herramientas."],
        [3500, "ChatGPT, para estresar la idea e investigar el mercado con fuentes."],
        [8000, "El Planificador de palabras clave de Google, para medir la demanda y el coste por clic."],
        [13000, "Fathom, para grabar y resumir entrevistas. Y Tally, para la encuesta y la preventa con pago."],
        [17500, "Todas con plan gratuito."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "comparativa",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "¿Por qué Tally y no otra? La comparamos con Typeform y Google Forms."],
        [5000, "Typeform es precioso, pero su plan gratuito se queda en diez respuestas al mes."],
        [10500, "Google Forms es ilimitado, pero no cobra ni tiene campos ocultos."],
        [15500, "Tally: formularios y respuestas ilimitados, lógica, campos ocultos y pagos con Stripe, gratis."],
        [21000, "Lo mismo con cada herramienta: tienes las tres opciones en la ficha del challenge."],
      ],
    },
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos ahora, en pestañas."],
        [3500, "Tu cuenta de Google te sirve para Google Ads y para Hojas de cálculo."],
        [8500, "Si Google Ads te pide crear una campaña, pulsa «Cambiar al modo experto» y crea la cuenta sin campaña."],
        [15000, "Fathom, con tu cuenta de Google. Tally, con tu email. Y ChatGPT."],
        [19500, "Descarga también la hoja de validación: la usaremos en cada paso."],
      ],
    },
    {
      id: "hipotesis",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "hipotesis",
      captions: [
        [0, "Primero, tu idea en un lienzo. Usamos un ejemplo inventado: «Delega»."],
        [5500, "Asistencia administrativa compartida para quien diseña en freelance. Diez horas al mes, 190 euros."],
        [11500, "El problema, como lo diría tu cliente. Quién lo sufre. Cómo lo resuelve hoy."],
        [16500, "Arriba, el cliente y el problema. Abajo, la solución, el precio y los criterios."],
        [20500, "Te toca: rellena tu lienzo."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "chatgpt-proyecto",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "En ChatGPT creamos un Proyecto. Barra lateral, Proyectos, Nuevo proyecto."],
        [5500, "En sus instrucciones pegamos el prompt del inversor escéptico, con nuestra idea."],
        [11500, "Así cada chat del proyecto recuerda la idea y no tienes que repetirla."],
        [16500, "Pedimos ocho suposiciones en una tabla con las columnas exactas de nuestra hoja."],
        [22000, "Y en otro chat, Investigación profunda: competidores, precios y quejas, con fuentes."],
      ],
    },
    {
      id: "hoja-supuestos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "supuestos",
      captions: [
        [0, "Pegamos la tabla en la pestaña Supuestos."],
        [4000, "El riesgo es el impacto por la incertidumbre. La hoja lo calcula y ordena la prioridad."],
        [10000, "La número uno: que alguien pague 190 euros al mes. Riesgo 25 sobre 25."],
        [15500, "Es la primera que hay que comprobar. Y no se comprueba preguntando: se comprueba cobrando."],
        [20500, "Te toca: tu matriz de riesgo."],
      ],
    },
    {
      id: "keyword-planner",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, la demanda. Google Ads, Herramientas, Planificador de palabras clave."],
        [5000, "Descubrir nuevas palabras clave. Pegamos las búsquedas que nos ha propuesto ChatGPT."],
        [10500, "Ubicación: España. Idioma: español. Últimos doce meses."],
        [15500, "Y aquí está: búsquedas al mes, competencia y la puja por aparecer arriba."],
        [21000, "Descargar ideas de palabras clave, en Hojas de cálculo de Google. Tres clics."],
      ],
    },
    {
      id: "hoja-demanda",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "demanda",
      captions: [
        [0, "En la pestaña Demanda, cada término lleva su intención: problema, solución o competidor."],
        [6000, "La hoja calcula el coste por clic medio, solo con los términos relevantes."],
        [11000, "En el ejemplo: 2.560 búsquedas de solución al mes y 1,49 euros por clic."],
        [16000, "Ese euro con cuarenta y nueve nos dirá cuánto cuesta un cliente. Te toca."],
      ],
    },
    {
      id: "escucha",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Los números dicen cuánto. Las comunidades dicen por qué."],
        [4000, "En Google: site, dos puntos, reddit punto com, y las palabras de tu cliente."],
        [9500, "Dentro de cada comunidad, ordena por lo más votado del último año."],
        [14000, "Y crea una alerta gratuita en F5Bot: te avisa cuando alguien menciona tu problema."],
        [19000, "Copia las frases tal cual. «Los domingos por la noche son para facturas.» Esa irá a la landing."],
      ],
    },
    {
      id: "entrevista-guion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La fuente más rica: diez entrevistas de veinte minutos."],
        [4500, "El guion del descargable sigue una regla: pasado, no futuro."],
        [9000, "Nunca «¿lo comprarías?». Siempre «¿qué hiciste la última vez que te pasó?»."],
        [14500, "Para agendar, una agenda de citas de Google Calendar con franjas de veinte minutos."],
        [19000, "Y un mensaje honesto, uno a uno: estás investigando, no vendiendo."],
      ],
    },
    {
      id: "fathom",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "entrevistas",
      captions: [
        [0, "En la llamada, Fathom graba y transcribe. Pero antes, pide el consentimiento en voz alta."],
        [6000, "Al colgar tienes el resumen y la transcripción con marcas de tiempo."],
        [11000, "Pegamos la transcripción en el prompt de síntesis."],
        [15000, "Y nos devuelve una fila con las columnas exactas de la pestaña Entrevistas."],
        [20500, "Te toca: conecta Fathom, crea tu agenda de citas y envía cinco invitaciones."],
      ],
    },
    {
      id: "tally-encuesta",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "La encuesta, en Tally. Se escribe como un documento: barra inclinada para insertar un bloque."],
        [6000, "Siete preguntas. La primera filtra: si no encaja, lógica condicional y salta al final."],
        [12000, "Horas con tramos, cómo lo resuelve hoy, la última vez que lo intentó, y el precio."],
        [18000, "Ahora, el truco: dos campos ocultos, origen y campana."],
        [22500, "Así sabes qué canal trae las respuestas que valen."],
      ],
    },
    {
      id: "tally-pago",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "encuesta",
      captions: [
        [0, "Al final, el email opcional. Y un bloque de pago."],
        [4500, "Conectamos Stripe y creamos una reserva fundadora: 29 euros, reembolsables."],
        [10000, "En el plan gratuito, Tally se queda un cinco por ciento, además de la comisión de Stripe."],
        [15000, "Integraciones, Google Sheets: cada respuesta entra como una fila nueva."],
        [19500, "Te toca: monta tu encuesta y respóndela tú primero."],
      ],
    },
    {
      id: "landing",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "preventa",
      captions: [
        [0, "La preventa necesita una página. Abre la landing del descargable."],
        [4500, "Cambia lo marcado con CAMBIA: titular, frases de tus clientes y precio."],
        [10000, "Pega el identificador de tu formulario de Tally en las dos líneas indicadas."],
        [14500, "Y arrastra la carpeta a Netlify Drop. En segundos tienes una dirección pública."],
        [20500, "Te toca: publica tu landing de preventa."],
      ],
    },
    {
      id: "difusion",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Ahora, a buscar personas. Un enlace distinto por canal."],
        [4000, "Al final de la dirección: utm_source igual a dm. O reddit. O linkedin."],
        [9000, "El script de la landing lo pasa al campo oculto de Tally."],
        [13000, "Veinte mensajes uno a uno, y publica solo donde las normas lo permitan."],
        [17500, "Nada de envíos masivos ni de listas compradas: además de spam, incumple el RGPD."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores típicos, y su arreglo."],
        [3500, "Preguntar «¿lo comprarías?». Arreglo: pregunta cuánto paga hoy."],
        [8500, "Contar respuestas de tu entorno. Arreglo: dales su propio enlace y sepáralas por origen."],
        [14000, "Mirar los datos sin umbrales. Arreglo: escríbelos hoy, en el Dashboard."],
        [19000, "Y leer al pie de la letra los rangos del Planificador. Arreglo: mira la tendencia y la puja."],
      ],
    },
    {
      id: "senales",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "No todas las señales valen lo mismo."],
        [3500, "Un «me encanta» no cuesta nada: cero puntos."],
        [7500, "Un email, uno. Una llamada o una presentación, dos."],
        [11500, "Y una reserva pagada, cinco. La hoja suma estos puntos en cada entrevista."],
        [16000, "Sube por la escalera. Lo que vale es lo que le cuesta a la otra persona."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "dashboard",
      chapter: "resultado",
      ms: 28000,
      checkpoint: "veredicto",
      captions: [
        [0, "Así se ve el ejemplo siete días después. Cifras inventadas, para que veas cómo se lee."],
        [5500, "Cuarenta y dos respuestas. Tres de cada cuatro pierden más de cuatro horas a la semana."],
        [11000, "Doce entrevistas, cuatro reservas pagadas y un LTV sobre CAC de 6,4."],
        [16500, "Siete de siete criterios. Veredicto: seguir."],
        [21000, "Te toca: escribe tus umbrales en el Dashboard antes de que llegue la primera respuesta."],
      ],
    },
    {
      id: "veredicto",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Pero el Dashboard también avisa."],
        [3500, "El precio más marcado va de 90 a 150 euros. Menos de una de cada cuatro personas acepta 150 o más."],
        [9500, "Seguir no es lanzar tal cual: es un piloto de pago con las cuatro reservas."],
        [14000, "Y probar un plan de entrada de 149 euros con cinco horas."],
        [18000, "El prompt del abogado del diablo te ayuda a encontrar el agujero."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu idea, con un sistema de validación en marcha."],
        [5000, "Te llevas la hoja, el guion, el lienzo, la landing de preventa y los prompts."],
        [10000, "Siguiente challenge: construye tu landing page de verdad."],
        [14500, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "hipotesis",
      title: "Rellena tu lienzo de validación",
      minutes: 4,
      steps: [
        "Abre lienzo-validacion-experimentos.pdf (página 1) o dibuja las ocho casillas en un papel.",
        "Fila de arriba: cliente concreto (oficio + situación), problema con sus palabras, cómo lo resuelve hoy y suposición más arriesgada.",
        "Fila de abajo: solución mínima en una frase, precio y modelo, canales y criterios de decisión.",
        "Copia tus cinco líneas con la plantilla de abajo: las pegarás en ChatGPT en el siguiente paso.",
      ],
      copy: { label: "Copiar plantilla de la idea", text: IDEA_TEMPLATE },
    },
    {
      id: "supuestos",
      title: "Crea el Proyecto de ChatGPT y tu matriz de riesgo",
      minutes: 6,
      steps: [
        "chatgpt.com → barra lateral → Proyectos → Nuevo proyecto → nombre «Validación [tu idea]».",
        "Menú del proyecto → Instrucciones → pega el prompt de abajo con tus cinco líneas.",
        "Nuevo chat dentro del proyecto → pega el prompt de suposiciones (prompts-validacion.md, n.º 1).",
        "Copia la tabla y pégala en validacion-delega.xlsx → pestaña Supuestos → celda B5, solo valores (⌘ ⇧ V o Ctrl ⇧ V).",
        "Revisa impacto e incertidumbre (1–5): la columna Prioridad se ordena sola. Apunta tu prioridad 1.",
        "Opcional: abre otro chat, menú «+» → Investigación profunda, y lanza el prompt n.º 2 mientras sigues.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROMPT_PROYECTO },
    },
    {
      id: "demanda",
      title: "Mide la demanda con el Planificador de palabras clave",
      minutes: 6,
      steps: [
        "En el proyecto de ChatGPT, pega el prompt de abajo y copia las 30 búsquedas.",
        "ads.google.com → Herramientas → Planificación → Planificador de palabras clave → Descubrir nuevas palabras clave.",
        "Pega las búsquedas. Ubicación: España (o tu mercado), idioma: español → Obtener resultados.",
        "Arriba a la derecha: Descargar ideas de palabras clave → Hojas de cálculo de Google.",
        "Copia las 10 más relevantes a la pestaña Demanda: palabra, búsquedas, competencia y las dos pujas por la parte superior de la página.",
        "Marca la intención (Problema / Solución / Competidor) y la relevancia (1–3). Apunta el CPC medio de la celda C17.",
      ],
      copy: { label: "Copiar prompt de palabras clave", text: PROMPT_KEYWORDS },
    },
    {
      id: "entrevistas",
      title: "Prepara tus entrevistas: Fathom, agenda e invitaciones",
      minutes: 5,
      steps: [
        "fathom.video → regístrate con Google → conecta tu calendario y elige Google Meet o Zoom.",
        "Google Calendar → Crear → Agenda de citas → duración 20 min, dos franjas al día esta semana → copia el enlace de reserva.",
        "Abre guion-entrevista-descubrimiento.docx y lee el apartado 3 (consentimiento): lo dirás al empezar cada llamada.",
        "Envía el mensaje de abajo, uno a uno, a cinco personas que encajan y no te conocen (autores de los comentarios que has leído, LinkedIn).",
        "Después de cada llamada: transcripción de Fathom → prompt de síntesis (n.º 5) → fila nueva en la pestaña Entrevistas.",
      ],
      copy: { label: "Copiar mensaje de invitación", text: MENSAJE_TEMPLATE },
    },
    {
      id: "encuesta",
      title: "Monta la encuesta en Tally, con campos ocultos y reserva",
      minutes: 8,
      steps: [
        "tally.so/signup → Create form → Start from scratch. Título: «Tu administración como freelance».",
        "Pega el prompt de abajo en ChatGPT. En Tally escribe «/» para insertar cada bloque: Multiple choice, Checkboxes, Long answer, Email.",
        "En la pregunta 1: menú ⋮ del bloque → Add conditional logic → si es «No» → Jump to → página final.",
        "Escribe «/hidden» → Hidden fields y crea dos: origen y campana (sin tildes ni espacios).",
        "Nueva página → «/payment» → Connect with Stripe → 29 € · «Reserva fundadora reembolsable».",
        "Integrations → Google Sheets → Connect. Publish. Responde tú una vez y comprueba que aparece la fila.",
      ],
      copy: { label: "Copiar prompt de la encuesta", text: PROMPT_ENCUESTA },
    },
    {
      id: "preventa",
      title: "Publica tu landing de preventa",
      minutes: 5,
      steps: [
        "Descomprime landing-preventa-delega.zip y abre index.html con un editor de código (VS Code) o de texto plano.",
        "Cambia cada comentario CAMBIA: titular, subtítulo, tres frases literales, precio y pie legal.",
        "En Tally: Share → Embed → Standard → copia el ID del formulario (lo que va tras /embed/). Sustituye TU_ID_DE_TALLY en las dos líneas.",
        "Abre app.netlify.com/drop y arrastra la carpeta. Copia la URL que te da.",
        "Prueba: abre la URL con ?utm_source=prueba al final, envía el formulario y comprueba en Tally que «origen» vale «prueba».",
      ],
    },
    {
      id: "veredicto",
      title: "Escribe tus criterios en el Dashboard",
      minutes: 3,
      steps: [
        "Pestaña Dashboard → columna Umbral (celdas amarillas B5:B11): escribe tus siete umbrales HOY.",
        "Pestaña Economía → cambia precio, horas, coste por hora y churn por los tuyos (celdas amarillas).",
        "Pon en tu calendario la fecha de revisión, dentro de 7 días.",
        "Ese día: Tally → Submissions → Download CSV → pega en Respuestas (A5); visitas y reservas en Dashboard B14:B16; lee el veredicto.",
      ],
      copy: { label: "Copiar criterios", text: CRITERIOS_TEMPLATE },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Sistema de validación de ideas · PRO",
  template: TEMPLATE,
  filename: "sistema-validacion-idea-pro.md",
  checklist: [
    { key: "lienzo", label: "Lienzo de la idea", detail: "Las ocho casillas completas, con el problema en palabras del cliente y la suposición más arriesgada señalada." },
    { key: "matriz", label: "Matriz de riesgo", detail: "Seis a ocho suposiciones en la pestaña Supuestos con impacto e incertidumbre (1–5); prioridad 1 identificada." },
    { key: "demanda", label: "Demanda medida", detail: "Diez términos del Planificador (tu país, 12 meses) clasificados por intención; CPC medio ponderado en Demanda!C17." },
    { key: "escucha", label: "Escucha", detail: "Diez frases literales de al menos dos comunidades, con enlace, y una alerta de F5Bot activa." },
    { key: "entrevistas", label: "Entrevistas agendadas", detail: "Fathom conectado, agenda de citas de 20 min y cinco invitaciones enviadas una a una." },
    { key: "encuesta", label: "Encuesta en Tally", detail: "Siete preguntas sobre el pasado, lógica de filtro, campos ocultos origen y campana, y conexión con Google Sheets probada." },
    { key: "preventa", label: "Preventa", detail: "Landing publicada en Netlify con Tally insertado y reserva de 29 € con Stripe; el campo origen llega con el UTM." },
    { key: "economia", label: "Economía unitaria", detail: "Precio, coste y churn propios en Economía; CAC con tu CPC real y LTV/CAC en los tres escenarios." },
    { key: "criterios", label: "Criterios escritos", detail: "Siete umbrales en el Dashboard y fecha de revisión en el calendario, antes de la primera respuesta." },
    { key: "rgpd", label: "RGPD y normas", detail: "Consentimiento antes de grabar, aviso de uso del email en la landing y normas de cada comunidad leídas." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu sistema de validación en marcha: demanda medida, entrevistas agendadas, encuesta y preventa con pago publicadas.",
  template: "Cuadro de mando .xlsx de 9 pestañas, guion de entrevista, lienzo y tarjetas de experimento, landing de preventa y prompts.",
  checklist: "Matriz de riesgo, demanda y CPC, escucha, entrevistas, encuesta con campos ocultos, preventa, economía unitaria, criterios y RGPD.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Estresar la idea e investigar el mercado con fuentes",
      pick: {
        name: "ChatGPT",
        signup: "https://auth.openai.com/create-account",
        why: "Proyectos con instrucciones compartidas e Investigación profunda con fuentes enlazadas.",
        plan: "Gratis (investigación profunda limitada). Plus, con investigación ampliada: unos 23 €/mes en España (precio exacto en chatgpt.com/es-ES/pricing).",
      },
      reason:
        "Es la única de las tres que trae en el plan gratuito Proyectos (la idea fija en las instrucciones de todos los chats) e Investigación profunda, aunque limitada. Con eso haces la matriz de riesgo y el informe de competidores sin pagar. Perplexity cita mejor las fuentes al buscar, pero da muy pocas búsquedas Pro gratis. Claude razona muy bien, pero su función Research solo está en el plan de pago.",
      alternatives: [
        {
          name: "Perplexity",
          signup: "https://www.perplexity.ai/pro",
          why: "Buscador con IA en el que cada frase lleva su fuente: ideal para precios de competidores.",
          plan: "Gratis (búsquedas básicas casi ilimitadas y muy pocas Pro). Pro: unos 20 $/mes.",
          deal: { text: "Education Pro a 10 $/mes para estudiantes y docentes verificados con SheerID.", url: "https://perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you" },
        },
        {
          name: "Claude",
          signup: "https://claude.ai/login",
          why: "Muy fino como abogado del diablo y para analizar transcripciones largas.",
          plan: "Gratis (sin Research). Pro: 20 $/mes, o 17 $/mes en pago anual (200 $/año), con Research.",
          deal: { text: "Pago anual: 17 $/mes en lugar de 20 $.", url: "https://claude.com/pricing" },
        },
      ],
    },
    {
      job: "Medir la demanda y el coste por clic",
      pick: {
        name: "Planificador de palabras clave de Google Ads",
        signup: "https://ads.google.com/aw/keywordplanner/home",
        why: "Datos del propio Google: búsquedas mensuales por país e idioma y la puja por aparecer arriba.",
        plan: "Gratis con una cuenta de Google Ads; no hace falta gastar ni tener anuncios activos.",
      },
      reason:
        "Es la única fuente que da a la vez volumen y puja real de Google por país, gratis. Esa puja alimenta el CAC estimado de la hoja. Sin gasto activo muestra los volúmenes en rangos (por ejemplo, 1.000–10.000), suficiente para decidir. Semrush da cifras exactas e intención, pero su plan gratuito se queda en 10 informes al día. El generador gratuito de Ahrefs no pide cuenta, pero no da pujas.",
      alternatives: [
        {
          name: "Semrush",
          signup: "https://www.semrush.com/signup/",
          why: "Volumen exacto, intención de búsqueda y dificultad, con base de datos de España.",
          plan: "Gratis: 10 informes al día. De pago desde 134 €/mes.",
          deal: { text: "Prueba gratuita de 7 días y hasta un 17 % menos en pago anual.", url: "https://www.semrush.com/prices/" },
        },
        {
          name: "Ahrefs Keyword Generator",
          signup: "https://ahrefs.com/keyword-generator",
          why: "Sin registro: hasta 10 términos semilla y volumen estimado por país.",
          plan: "Herramienta gratuita. Planes de pago desde 29 $/mes (Starter).",
        },
      ],
    },
    {
      job: "Grabar, transcribir y resumir las entrevistas",
      pick: {
        name: "Fathom",
        signup: "https://fathom.video/users/sign_up",
        why: "Grabaciones y transcripciones ilimitadas gratis en Zoom, Google Meet y Teams, con resumen al colgar.",
        plan: "Gratis para siempre (algunas funciones de IA con uso limitado). Premium: 20 $/mes, o 16 $/mes en pago anual.",
        deal: { text: "Startups de fondos y aceleradoras asociadas: hasta 2 años gratis de los planes Team y Business.", url: "https://www.fathom.ai/qualified-portfolio-partners" },
      },
      reason:
        "Graba y transcribe sin límite en el plan gratuito, que es lo que necesitas para diez entrevistas esta semana. tl;dv también es gratis y funciona bien, pero su IA avanzada está en el plan Pro (29 €/mes). Otter corta cada conversación a los 30 minutos y da 300 minutos al mes en el plan gratuito.",
      alternatives: [
        {
          name: "tl;dv",
          signup: "https://tldv.io/app/signup",
          why: "Grabador para Meet, Zoom y Teams con marcas de tiempo y clips.",
          plan: "Gratis. Pro: 29 €/mes, o 18 €/mes en pago anual.",
          deal: { text: "Pago anual: 216 €/año (18 €/mes) en lugar de 29 €/mes.", url: "https://tldv.io/app/pricing/" },
        },
        {
          name: "Otter",
          signup: "https://otter.ai/signup",
          why: "Transcripción en directo muy precisa en inglés; buena para entrevistas internacionales.",
          plan: "Basic gratis: 300 min/mes y 30 min por conversación. Pro: 16,99 $/mes, o 8,33 $/mes en pago anual.",
          deal: { text: "20 % de descuento en Pro para estudiantes y docentes con email .edu.", url: "https://otter.ai/pricing" },
        },
      ],
    },
    {
      job: "Encuesta y preventa con pago",
      pick: {
        name: "Tally",
        signup: "https://tally.so/signup",
        why: "Formularios y respuestas ilimitados gratis, con lógica, campos ocultos, Google Sheets y pagos con Stripe.",
        plan: "Gratis (en los pagos, Tally cobra un 5 % además de la comisión de Stripe). Pro desde 20 €/mes, sin esa comisión.",
      },
      reason:
        "Es la única de las tres con la que haces encuesta y preventa en el mismo formulario, gratis: campos ocultos para saber de qué canal viene cada respuesta, lógica condicional, bloque de pago con Stripe e integración directa con Google Sheets. El plan gratuito de Typeform se queda en 10 respuestas al mes. Google Forms es ilimitado, pero no cobra ni lee campos ocultos.",
      alternatives: [
        {
          name: "Typeform",
          signup: "https://admin.typeform.com/signup",
          why: "La experiencia de respuesta más cuidada: una pregunta por pantalla.",
          plan: "Gratis: 10 respuestas al mes. Basic: unos 28 $/mes en pago anual.",
        },
        {
          name: "Google Forms",
          signup: "https://docs.google.com/forms/create",
          why: "Gratis e ilimitado con tu cuenta de Google, con respuestas directas a Hojas de cálculo.",
          plan: "Gratis con cuenta de Google.",
        },
      ],
    },
  ],
  files: [
    {
      file: "validacion-delega.xlsx",
      label: "Cuadro de mando de validación (.xlsx)",
      description:
        "Nueve pestañas con fórmulas: Supuestos (matriz de riesgo con prioridad automática), Demanda (CPC medio ponderado), Entrevistas (puntos de compromiso), Respuestas (pega el CSV de Tally), Encuesta, Mercado (TAM/SAM/SOM), Economía (LTV/CAC en tres escenarios) y Dashboard con el veredicto. Las celdas amarillas son de entrada; trae el caso Delega como ejemplo.",
    },
    {
      file: "guion-entrevista-descubrimiento.docx",
      label: "Guion de entrevista de descubrimiento (.docx)",
      description:
        "Veinte minutos por bloques, texto de consentimiento para grabar, 16 preguntas sobre el pasado, tabla de preguntas prohibidas y cómo reformularlas, hoja de notas y mensajes para conseguir las entrevistas.",
    },
    {
      file: "lienzo-validacion-experimentos.pdf",
      label: "Lienzo y tarjetas de experimento (.pdf)",
      description:
        "Tres páginas para imprimir: el lienzo de ocho casillas con el ejemplo, tres tarjetas de experimento (dolor, demanda y pago) con métrica y umbral, y la escalera de señales con la regla de decisión.",
    },
    {
      file: "landing-preventa-delega.zip",
      label: "Landing de preventa (.zip)",
      description:
        "index.html, styles.css y script.js: página responsive y accesible con el formulario de Tally insertado y un script que pasa los UTM a los campos ocultos. Cambia lo marcado con CAMBIA y arrastra la carpeta a Netlify Drop.",
    },
    {
      file: "prompts-validacion.md",
      label: "Prompts de validación (.md)",
      description:
        "Siete prompts para un Proyecto de ChatGPT: instrucciones del inversor escéptico, suposiciones en tabla, investigación profunda, palabras clave, encuesta para Tally, síntesis de entrevistas y abogado del diablo.",
    },
  ],
  tricks: [
    {
      title: "Planificador sin crear campaña",
      body: "Si Google Ads te obliga a crear una campaña al registrarte, pulsa «Cambiar al modo experto» y luego «Crear una cuenta sin campaña». Entras en el Planificador sin poner tarjeta ni gastar.",
    },
    {
      title: "La puja alta es tu CPC prudente",
      body: "En el Planificador, la «Puja por la parte superior de la página (intervalo alto)» es lo que pagarías para que te vean de verdad. La hoja promedia el intervalo bajo y el alto; si quieres ser prudente, usa solo el alto.",
    },
    {
      title: "Alertas gratis en Reddit",
      body: "Crea una cuenta en f5bot.com y añade tus palabras clave («facturas freelance», «asistente virtual»): te llega un email cada vez que alguien las menciona en Reddit o Hacker News. Escucha continua sin pagar una herramienta de social listening.",
    },
    {
      title: "Campos ocultos desde la URL",
      body: "En Tally, un campo oculto llamado «origen» se rellena solo si la URL lleva ?origen=dm. La landing del descargable traduce ?utm_source=dm a ese campo. Después, filtra por origen: verás qué canal trae personas que dejan su email.",
    },
    {
      title: "El Proyecto de ChatGPT como memoria",
      body: "Sube al Proyecto la hoja exportada y las transcripciones de Fathom como archivos. Cada chat nuevo del proyecto las tiene en cuenta: pregunta «¿qué objeción se repite en las entrevistas?» sin volver a pegar nada.",
    },
    {
      title: "Página de reservas sin pagar Calendly",
      body: "Google Calendar → Crear → Agenda de citas: franjas de 20 minutos, margen entre citas y enlace de Meet automático. Si tienes el calendario conectado, Fathom se une solo a esas llamadas.",
    },
    {
      title: "Una reserva reembolsable dice el precio de verdad",
      body: "Una reserva de 20–30 € reembolsable es la señal más fuerte que puedes conseguir en una semana. Si en 7 días nadie reserva con cientos de visitas, el problema no es el diseño: es el precio, el cliente o la promesa.",
    },
    {
      title: "Saca a tu entorno de la muestra",
      body: "Manda a tus amistades y a tu familia un enlace con ?utm_source=entorno. En la pestaña Encuesta lo verás separado y podrás quitarlo del veredicto: te quieren, pero no son tu cliente.",
    },
  ],
};
