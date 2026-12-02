import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 09 · LinkedIn B2B: consigue tus primeros 20 clientes potenciales
//
//  El caso que se construye en pantalla: «Puente», una consultoría inventada
//  de onboarding para empresas tecnológicas que contratan en remoto, y su
//  fundador ficticio, Alex Ferrer. No son un cliente ni una marca real, ni
//  tampoco las personas que salen en la búsqueda.
//
//  Herramientas, por orden: LinkedIn (el perfil), Sales Navigator (encontrar
//  a quien decide) y ChatGPT (textos). LinkedIn y ChatGPT tienen plan
//  gratuito; Sales Navigator es de pago y suele ofrecer un periodo de prueba:
//  el guion lo dice claro y da la alternativa con la búsqueda normal.
//  Toda la prospección es manual: nada de extensiones que automaticen
//  invitaciones o mensajes, que incumplen las condiciones de LinkedIn.
// ══════════════════════════════════════════════════════════

export const POSITION_TEMPLATE = `A quién ayudo:
Qué resultado consiguen:
Cómo lo hago:
Una prueba pequeña y real:
Qué ofrezco para empezar:`;

export const POSITION_EXAMPLE = `A quién ayudo: startups tecnológicas que contratan en remoto
Qué resultado consiguen: que cada persona nueva rinda desde la semana 1
Cómo lo hago: un plan de 30 días, plantillas y acompañamiento
Una prueba pequeña y real: 12 equipos acompañados desde 2023
Qué ofrezco para empezar: una revisión gratis de su onboarding`;

export const PROMPT_HEADLINE = `Actúa como especialista en marca personal en LinkedIn.
Con estos datos, escribe 5 titulares de perfil de menos de 220 caracteres.
Fórmula: Ayudo a [quién] a [resultado] | [cómo o prueba].
Nada de «apasionado», «experto», «gurú» ni emojis. Habla del resultado del cliente.

MIS DATOS:
[pega aquí tus cinco líneas de posicionamiento]`;

export const PROMPT_ABOUT = `Escribe la sección «Acerca de» de mi perfil de LinkedIn, entre 1.200 y 1.500 caracteres, en primera persona y tuteando a quien lee.
Estructura:
1. Una frase con el problema de mi cliente, con sus palabras.
2. Qué hago y cómo, en 3 frases.
3. Una prueba pequeña y real (no inventes cifras: usa sólo las que te doy).
4. Para quién NO es.
5. Una invitación concreta: [lo que ofrezco para empezar].

MIS DATOS:
[pega aquí tus cinco líneas de posicionamiento]`;

export const PROMPT_SEQUENCE = `Escribe una secuencia de prospección en LinkedIn, manual, de 4 toques, para [cargo] de [tipo de empresa].
Mi oferta de entrada: [lo que ofrezco para empezar].
1. Invitación a conectar: menos de 200 caracteres, sin vender nada, citando [motivo concreto].
2. Mensaje 1 (3 días después de aceptar): gracias y un recurso útil, sin pedir nada.
3. Mensaje 2 (5 días después): una pregunta concreta sobre su situación.
4. Mensaje 3 (7 días después): propuesta suave de una llamada de 20 minutos y una salida amable si no le interesa.
Tono cercano, frases cortas, tuteo, sin emojis. Deja entre corchetes lo que tengo que personalizar.`;

export const SEQUENCE_EXAMPLE = [
  { d: "Día 0", k: "Interactúa", txt: "Lee su perfil y, si ha publicado algo, deja un comentario útil. Nada de «¡Gran post!»." },
  { d: "Día 1", k: "Invitación", txt: "Hola, [Nombre]: leí tu publicación sobre [tema]. Trabajo con equipos que contratan en remoto y me encantaría seguirte. Un saludo." },
  { d: "Día 4", k: "Mensaje 1", txt: "Gracias por conectar, [Nombre]. Te dejo la plantilla de 30 días que usamos para las primeras semanas en remoto, por si te sirve. Sin compromiso." },
  { d: "Día 9", k: "Mensaje 2", txt: "Una pregunta, [Nombre]: ¿cuánto tarda ahora una persona nueva en [Empresa] en estar a pleno rendimiento?" },
  { d: "Día 16", k: "Mensaje 3", txt: "Si te apetece, reviso vuestro onboarding en una llamada de 20 minutos y te digo qué cambiaría. Y si ahora no toca, lo entiendo perfectamente." },
] as const;

export const TRACKER_HEADER = `| Nombre | Cargo | Empresa | Motivo (señal) | Día 0 | Invitación | Aceptó | M1 | M2 | M3 | Estado | Notas |
|---|---|---|---|---|---|---|---|---|---|---|---|`;

export const LINKEDIN_TEMPLATE = `# Plantilla · Prospección B2B en LinkedIn (45 MIN CHALLENGE)

## 1. Posicionamiento en cinco líneas
${POSITION_TEMPLATE}

## 2. Perfil
- Foto: cara visible, fondo limpio.
- Titular (máx. 220 caracteres): Ayudo a [quién] a [resultado] | [cómo o prueba].
- Imagen de portada: tu promesa en una frase.
- Acerca de: problema → qué haces → prueba real → para quién no es → invitación.
- Destacado: un recurso útil (guía, plantilla, caso).
- URL personalizada: «Editar perfil público y URL».

## 3. Búsqueda de decisores (Sales Navigator)
- Filtros de lead: geografía, sector, plantilla de la empresa, función, nivel de responsabilidad, cargo actual.
- Señales: «Ha publicado en LinkedIn en los últimos 30 días» o «Ha cambiado de empleo en los últimos 90 días».
- Guarda 20 leads en una lista («Primeros 20») y apunta el motivo de cada uno.
- Sin Sales Navigator: búsqueda normal de LinkedIn → Personas → filtros de ubicación, empresa actual y sector.
  Sales Navigator es de pago; si activas la prueba, apunta cuándo termina.

## 4. Secuencia manual de 4 toques
${SEQUENCE_EXAMPLE.map((s) => `- ${s.d} · ${s.k}: ${s.txt}`).join("\n")}

## 5. Reglas
- Todo a mano: nada de extensiones que automaticen invitaciones o mensajes.
- 5–10 invitaciones al día, como mucho; LinkedIn limita las invitaciones semanales.
- En la invitación no se vende.
- Un «no» o el silencio tras el tercer mensaje cierran la conversación.
- Usa sólo información profesional y pública para personalizar.

## 6. Seguimiento
${TRACKER_HEADER}

## Prompts

### Titular
${PROMPT_HEADLINE}

### Acerca de
${PROMPT_ABOUT}

### Secuencia
${PROMPT_SEQUENCE}
`;

export const VIDEO: VideoScript = {
  slug: "linkedin-b2b",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy preparas LinkedIn para vender: tu perfil, veinte decisores y lo que vas a decirles."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado. Un perfil que explica en una línea a quién ayudas."],
        [5500, "Una lista de veinte personas que deciden, cada una con un motivo para escribirle…"],
        [11000, "…y una secuencia de cuatro mensajes, escrita y personalizada."],
        [16000, "Todo a mano. Sin robots y sin spam."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Tres herramientas."],
        [3000, "LinkedIn, gratis: tu perfil es tu escaparate."],
        [6800, "Sales Navigator, para encontrar a quien decide. Es de pago, con periodo de prueba."],
        [11500, "Y ChatGPT, gratis, para escribir más rápido sin sonar a plantilla."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 17000,
      captions: [
        [0, "Antes de empezar, ten esto listo."],
        [3000, "Tu cuenta de LinkedIn, con la foto y el puesto actual."],
        [6500, "Sales Navigator: si activas la prueba, apunta cuándo termina."],
        [10500, "Si no quieres activarla, la búsqueda normal de LinkedIn también sirve, con menos filtros."],
        [14000, "Y una cuenta de ChatGPT."],
      ],
    },
    {
      id: "oferta",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "posicionamiento",
      captions: [
        [0, "Lo primero no es LinkedIn: es saber qué dices."],
        [4000, "Nuestro ejemplo es Puente: onboarding para empresas tecnológicas que contratan en remoto."],
        [9500, "A quién ayudas, qué resultado consiguen y cómo lo haces."],
        [14000, "Una prueba pequeña y real. Y qué ofreces para empezar."],
        [19500, "Te toca: escribe tu posicionamiento en cinco líneas."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "perfil-titular",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Abrimos ChatGPT y le damos las cinco líneas con este prompt."],
        [5500, "Le pedimos cinco titulares con una fórmula: ayudo a quién, a qué resultado, y cómo."],
        [12000, "Elegimos el más concreto. El que entendería alguien que no te conoce."],
        [17500, "Y lo pegamos en LinkedIn: editar perfil, titular."],
        [22000, "Es lo primero que se lee junto a tu nombre, en cada comentario y en cada invitación."],
      ],
    },
    {
      id: "perfil-acerca",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "perfil",
      captions: [
        [0, "Ahora, el «Acerca de». Mismo método: le pasamos el prompt a ChatGPT."],
        [5500, "El problema del cliente, qué haces, una prueba real y para quién no es."],
        [11500, "Fíjate: le prohibimos inventar cifras. Sólo usa las que le damos."],
        [16000, "En Destacado, un recurso útil. Y una URL personalizada, limpia."],
        [21500, "Te toca: actualiza tu perfil."],
      ],
    },
    {
      id: "navigator-filtros",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pasamos a Sales Navigator, a la búsqueda de leads."],
        [4500, "Geografía: España. Sector: software y tecnología."],
        [9500, "Plantilla de la empresa: de cincuenta y uno a doscientas personas."],
        [14000, "Función: recursos humanos y operaciones. Nivel: dirección."],
        [19000, "Y una señal: que haya publicado en los últimos treinta días. Ahí hay alguien escuchando."],
      ],
    },
    {
      id: "navigator-lista",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "lista",
      captions: [
        [0, "No guardamos a todos. Abrimos perfiles y elegimos veinte."],
        [5000, "Para cada uno apuntamos el motivo: qué ha publicado, qué ha cambiado, por qué ahora."],
        [11000, "Y los guardamos en una lista: «Primeros 20»."],
        [15000, "Si no tienes un motivo para escribirle, todavía no es el momento."],
        [19500, "Te toca: encuentra tus veinte."],
      ],
    },
    {
      id: "secuencia",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, qué les decimos. Volvemos a ChatGPT con el prompt de la secuencia."],
        [6000, "Cuatro toques en dos semanas. El primero, interactuar: un comentario útil."],
        [11500, "Después, la invitación, sin vender nada."],
        [15500, "Un mensaje con algo útil, una pregunta concreta…"],
        [20000, "…y al final, una propuesta suave, con una salida amable."],
      ],
    },
    {
      id: "personaliza",
      chapter: "workshop",
      ms: 25000,
      checkpoint: "secuencia",
      captions: [
        [0, "La plantilla es el punto de partida. Lo que convierte es la primera línea."],
        [5000, "Con lo que vimos en su perfil, cambiamos el tema de la invitación."],
        [10500, "Menos de doscientos caracteres. Y en cuentas gratuitas, las notas personalizadas son limitadas: úsalas bien."],
        [17000, "Enviamos. A mano, una a una."],
        [20500, "Te toca: escribe tu secuencia y personaliza las primeras cinco."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "limites",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Cuatro reglas para que LinkedIn siga siendo un buen sitio."],
        [3500, "Todo a mano. Las extensiones que automatizan invitaciones incumplen sus condiciones y te pueden restringir la cuenta."],
        [10000, "De cinco a diez invitaciones al día, como mucho."],
        [13500, "En la invitación no se vende."],
        [17000, "Y un «no», o tres mensajes sin respuesta, cierran la conversación."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Un titular con tu cargo en vez de lo que consigues."],
        [8000, "Vender en la invitación."],
        [12500, "Y escribir a cien personas sin motivo, en lugar de a veinte con uno."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 23000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Abrimos el perfil como lo vería otra persona."],
        [5000, "Se entiende en un segundo a quién ayudas."],
        [8500, "La lista tiene veinte nombres, cada uno con su motivo."],
        [13000, "Y en la tabla de seguimiento, las cinco primeras invitaciones, enviadas hoy."],
        [18500, "Te toca: revisa y lanza tus primeras cinco."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: perfil listo, veinte decisores y una secuencia en marcha."],
        [5500, "Te llevas la plantilla de prospección, los prompts y el checklist."],
        [11000, "Siguiente challenge: crea una newsletter profesional desde cero."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "posicionamiento",
      title: "Escribe tu posicionamiento",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las cinco líneas.",
        "«A quién» tiene que ser un grupo que puedas buscar: sector, tamaño y cargo.",
        "La prueba tiene que ser real. Si aún no tienes, pon cómo trabajas o tu experiencia previa.",
      ],
      copy: { label: "Copiar plantilla de posicionamiento", text: POSITION_TEMPLATE },
    },
    {
      id: "perfil",
      title: "Actualiza tu perfil",
      minutes: 9,
      steps: [
        "En ChatGPT, pega el prompt del titular con tus cinco líneas y elige el más concreto.",
        "LinkedIn › Tu perfil › Editar (lápiz) › Titular. Guarda.",
        "Pide el «Acerca de» con su prompt, revísalo y pégalo en la sección Acerca de.",
        "Añade un recurso en Destacado y personaliza tu URL en «Editar perfil público y URL».",
      ],
      copy: { label: "Copiar prompt del titular", text: PROMPT_HEADLINE },
    },
    {
      id: "lista",
      title: "Encuentra tus 20 decisores",
      minutes: 9,
      steps: [
        "Sales Navigator › Búsqueda de leads: geografía, sector, plantilla, función y nivel de responsabilidad.",
        "Añade una señal: ha publicado en los últimos 30 días o ha cambiado de empleo hace poco.",
        "Abre perfiles y guarda 20 en una lista nueva. Apunta el motivo de cada uno.",
        "Sin Sales Navigator: búsqueda de LinkedIn › Personas, con los filtros de ubicación, empresa y sector.",
      ],
    },
    {
      id: "secuencia",
      title: "Escribe tu secuencia y personaliza cinco",
      minutes: 9,
      steps: [
        "Pega el prompt de la secuencia en ChatGPT con tu cargo objetivo y tu oferta de entrada.",
        "Revisa que la invitación tiene menos de 200 caracteres y no vende nada.",
        "Personaliza la primera línea de las cinco primeras personas con su motivo.",
        "Envía las cinco invitaciones a mano, una a una.",
      ],
      copy: { label: "Copiar prompt de la secuencia", text: PROMPT_SEQUENCE },
    },
    {
      id: "lanza",
      title: "Revisa y monta tu seguimiento",
      minutes: 4,
      steps: [
        "Abre tu perfil en modo «ver como público» y comprueba titular, Acerca de y Destacado.",
        "Copia la tabla de seguimiento y añade a tus 20, con su motivo.",
        "Marca las cinco invitaciones enviadas hoy y apunta en tu calendario las siguientes cinco.",
      ],
      copy: { label: "Copiar tabla de seguimiento", text: TRACKER_HEADER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: LINKEDIN_TEMPLATE,
  filename: "plantilla-prospeccion-linkedin-b2b.md",
  checklist: [
    { key: "titular", label: "Titular", detail: "Dice a quién ayudas y qué resultado consiguen, en menos de 220 caracteres." },
    { key: "acerca", label: "Acerca de y Destacado", detail: "Problema, qué haces, prueba real e invitación; un recurso útil en Destacado." },
    { key: "url", label: "URL personalizada", detail: "linkedin.com/in/tu-nombre, sin números al final." },
    { key: "lista", label: "Lista de 20", detail: "Veinte decisores guardados en una lista, cada uno con su motivo para escribirle." },
    { key: "secuencia", label: "Secuencia de 4 toques", detail: "Interacción, invitación sin venta, mensaje útil, pregunta y propuesta suave." },
    { key: "invitaciones", label: "Primeras 5 enviadas", detail: "Cinco invitaciones personalizadas, enviadas a mano." },
    { key: "seguimiento", label: "Tabla de seguimiento", detail: "Los 20 en la tabla con fechas, estado y las siguientes cinco en el calendario." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu perfil optimizado, 20 decisores con su motivo y tus primeras invitaciones enviadas.",
  template: "Posicionamiento, perfil, búsqueda, secuencia de 4 toques y tabla de seguimiento + los prompts.",
  checklist: "Titular, Acerca de, URL, lista de 20, secuencia, primeras 5 y seguimiento.",
};
