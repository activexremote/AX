import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 12 · Automatiza tu empresa con Make y ChatGPT
//
//  El caso que se construye en pantalla: «Rumbo», un servicio de coaching
//  para quien quiere pasar a trabajar en remoto. Es inventado a propósito
//  —no es un cliente ni una marca real— y se ha elegido porque es el negocio
//  típico de quien hace este challenge: un servicio que recibe solicitudes
//  por un formulario y las contesta a mano, una a una.
//
//  El flujo: formulario de Airtable → Make → OpenAI (el modelo de ChatGPT)
//  clasifica y escribe un borrador → la fila de Airtable se completa →
//  Gmail deja un BORRADOR para que una persona lo revise antes de enviarlo.
//
//  Herramientas: Make, Airtable y Gmail tienen plan gratuito (Make, con un
//  tope de operaciones al mes). La API de OpenAI no es gratis: se paga por
//  uso, aparte de la suscripción a ChatGPT. Las pruebas de este challenge
//  cuestan céntimos, y el vídeo lo dice claro y pide poner un límite de gasto.
// ══════════════════════════════════════════════════════════

export const MAPA_TEMPLATE = `Disparador (qué lo pone en marcha):
Datos que llegan:
Qué decide o escribe la IA:
Dónde se guarda:
Qué email sale y quién lo revisa:`;

export const MAPA_EXAMPLE = `Disparador: alguien envía el formulario de la web
Datos que llegan: nombre, email y mensaje
Qué decide la IA: el tipo de solicitud y un borrador de respuesta
Dónde se guarda: Airtable, tabla Solicitudes
Qué email sale: un borrador en Gmail que revisamos antes de enviar`;

export const AIRTABLE_FIELDS = `Base: Rumbo · Solicitudes   (tabla: Solicitudes)

Campos que rellena la persona (van en el formulario):
- Nombre      · Texto de una línea
- Email       · Email
- Mensaje     · Texto largo

Campos que rellena el flujo (NO van en el formulario):
- Creado      · Fecha de creación (Make lo usa para saber qué es nuevo)
- Categoría   · Selección única: sesion, programa, empresa, otro
- Borrador    · Texto largo
- Estado      · Selección única: Nuevo, Pendiente de revisar, Enviado`;

export const PROMPT_CLASIFICA = `Eres la persona que atiende las solicitudes de [tu negocio], que [qué haces y para quién].
Lee la solicitud de abajo y devuelve SOLO un JSON con dos campos:
"categoria": una de estas cuatro: "sesion", "programa", "empresa", "otro".
"borrador": un email de respuesta de 80 a 120 palabras, en español, tono cercano y tratando de tú,
que agradezca el mensaje, responda a lo que pregunta y proponga este siguiente paso: [tu siguiente paso].
No inventes precios, fechas ni promesas. Si falta información, pregúntala en el borrador.
Firma como «El equipo de [tu negocio]».

SOLICITUD
Nombre: {{1.Nombre}}
Mensaje: {{1.Mensaje}}`;

export const GMAIL_TEMPLATE = `Módulo: Gmail › Crear un borrador
Para:     {{1.Email}}            (el email del formulario)
Asunto:   Gracias por escribir a [tu negocio]
Cuerpo:   {{2.borrador}}         (el borrador de OpenAI)

Nunca «Enviar» directamente: el borrador lo lee y lo envía una persona.`;

export const TEST_SOLICITUD = `Nombre: Prueba Uno
Email: [tu propio email]
Mensaje: Trabajo en una agencia y quiero pasar a remoto este año. ¿Cómo funciona vuestro programa?`;

export const MAKE_TEMPLATE = `# Plantilla · Flujo formulario → IA → base de datos → email (45 MIN CHALLENGE)

Caso de ejemplo: «Rumbo», coaching para trabajar en remoto (inventado).
Cámbialo por tu negocio en cada [corchete].

## 1. El mapa del flujo (5 líneas)
${MAPA_TEMPLATE}

Ejemplo:
${MAPA_EXAMPLE}

## 2. La base de datos (Airtable)
${AIRTABLE_FIELDS}

Vista de formulario: sólo Nombre, Email y Mensaje. Copia el enlace y ponlo en tu web.

## 3. El escenario (Make), módulo a módulo
1. Airtable › Watch Records
   - Base y tabla: Rumbo · Solicitudes / Solicitudes
   - Campo de activación: Creado
2. Filtro (entre 1 y 2): Mensaje › existe
3. OpenAI › el módulo que genera una respuesta de texto
   - Conexión: tu clave de API (sólo aquí; nunca en el prompt)
   - Modelo: uno pequeño y barato
   - Respuesta en JSON (o añade después JSON › Parse JSON)
   - Prompt: el de abajo
4. Airtable › Update a Record
   - ID del registro: {{1.ID}}
   - Categoría: {{2.categoria}} · Borrador: {{2.borrador}} · Estado: Pendiente de revisar
5. Gmail › Crear un borrador
${GMAIL_TEMPLATE}

## 4. El prompt de clasificación y respuesta
${PROMPT_CLASIFICA}

## 5. Programación y consumo
- Cada ejecución gasta operaciones, también cuando no hay nada nuevo.
- Programa «cada hora» y sólo en tu horario de trabajo (o ejecútalo a mano con Run once).
- En OpenAI, en la facturación: pon un límite de gasto mensual bajo.

## 6. Solicitud de prueba (usa la tuya, nunca la de un cliente)
${TEST_SOLICITUD}

## Seguridad
- La clave de API no se pega en prompts, chats ni documentos compartidos.
- A la IA sólo le llega lo que necesita (nombre y mensaje; el email no).
- Ningún email sale sin que una persona lo lea.
`;

export const CHECKLIST = [
  { key: "base", label: "Base en Airtable", detail: "Tabla con Nombre, Email, Mensaje, Creado, Categoría, Borrador y Estado." },
  { key: "formulario", label: "Formulario", detail: "Vista de formulario con sólo Nombre, Email y Mensaje, y su enlace puesto en tu web." },
  { key: "disparador", label: "Disparador", detail: "Airtable › Watch Records con «Creado» como campo de activación; detecta tu solicitud de prueba." },
  { key: "prompt", label: "Prompt y JSON", detail: "OpenAI devuelve categoria y borrador, y los dos se pueden mapear en los módulos siguientes." },
  { key: "borrador", label: "Borrador, no envío", detail: "Gmail crea un borrador para el email del formulario; nadie recibe nada sin revisión humana." },
  { key: "seguridad", label: "Clave y datos", detail: "La clave de API sólo está en la conexión de Make y a la IA no le llega el email ni datos sensibles." },
  { key: "consumo", label: "Consumo controlado", detail: "Escenario programado cada hora en tu horario, filtro de mensaje vacío y límite de gasto en OpenAI." },
  { key: "prueba", label: "Prueba de punta a punta", detail: "Una solicitud tuya recorre los cuatro módulos y deja la fila completa y el borrador en Gmail." },
] as const;

export const VIDEO: VideoScript = {
  slug: "make-chatgpt",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a montar tu primera automatización con inteligencia artificial."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: un flujo que trabaja solo cada vez que alguien te escribe."],
        [5000, "Llega una solicitud por el formulario…"],
        [9500, "…ChatGPT la clasifica y escribe un borrador de respuesta…"],
        [14500, "…se guarda en tu base de datos, y el borrador te espera en Gmail para que lo revises."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Usaremos cuatro herramientas."],
        [3500, "Make, que conecta todo y mueve los datos."],
        [7000, "ChatGPT, a través de la API de OpenAI, para leer y escribir."],
        [10500, "Airtable, como base de datos. Y Gmail, para el email."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Antes de empezar, abre estas cuentas."],
        [3000, "Make y Airtable, las dos en su plan gratuito."],
        [7000, "Y una cuenta en la plataforma de OpenAI, con una clave de API. Ojo: la API se paga por uso, aparte de ChatGPT."],
        [12500, "Las pruebas cuestan céntimos, pero pon un límite de gasto. Y ten a mano tu Gmail."],
      ],
    },
    {
      id: "mapa",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "mapa",
      captions: [
        [0, "Antes de tocar nada, dibuja tu flujo en cinco líneas."],
        [4500, "Qué lo dispara. Qué datos llegan. Qué decide la IA."],
        [10000, "Dónde se guarda. Y qué email sale, y quién lo revisa."],
        [15000, "Si no cabe en cinco líneas, todavía es demasiado grande."],
        [18500, "Te toca: escribe tu mapa."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "airtable-base",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "base",
      captions: [
        [0, "Empezamos por la base de datos. En Airtable, una base nueva: Rumbo, Solicitudes."],
        [6000, "Campos: nombre, email y mensaje. Y tres que rellenará el flujo: categoría, borrador y estado."],
        [13000, "Añade también un campo de fecha de creación: Make lo usa para saber qué es nuevo."],
        [17000, "Y una vista de formulario, sólo con nombre, email y mensaje: es lo que rellenará tu cliente."],
        [20500, "Te toca: crea tu base y tu formulario."],
      ],
    },
    {
      id: "make-disparador",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pasamos a Make. Crea un escenario nuevo."],
        [4000, "El primer módulo es el disparador: Airtable, Watch Records."],
        [9000, "Conectas tu cuenta, eliges la base y la tabla…"],
        [13500, "…y como campo de activación, la fecha de creación."],
        [17500, "Ya escucha: cada solicitud nueva entra por aquí."],
      ],
    },
    {
      id: "make-openai",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Segundo módulo: OpenAI. Elige la acción que genera una respuesta de texto."],
        [6000, "Para conectarlo, pega tu clave de API en la conexión de Make. Sólo ahí."],
        [12000, "Nunca en el prompt, ni en un chat, ni en un documento compartido."],
        [16000, "Elige un modelo pequeño y barato: para esta tarea sobra."],
        [21000, "Y ahora, lo importante: el prompt."],
      ],
    },
    {
      id: "prompt",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "ia",
      captions: [
        [0, "El prompt le dice qué hacer con cada solicitud."],
        [4500, "Clasificarla en una de cuatro categorías y escribir un borrador. Todo en un JSON de dos campos."],
        [10000, "Los datos del formulario se arrastran desde el primer módulo: nombre y mensaje."],
        [15000, "Fíjate: el email no se lo pasamos. La IA no lo necesita."],
        [20000, "Te toca: conecta OpenAI y escribe tu prompt."],
      ],
    },
    {
      id: "airtable-actualiza",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Tercer módulo: Airtable, Update a Record."],
        [4500, "El ID del registro viene del disparador: así se actualiza la misma fila."],
        [9500, "Mapeamos categoría y borrador desde el JSON de OpenAI."],
        [14000, "Y el estado: Pendiente de revisar."],
      ],
    },
    {
      id: "gmail-borrador",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "conecta",
      captions: [
        [0, "Último módulo: Gmail, crear un borrador."],
        [4500, "Para: el email del formulario. Asunto: Gracias por escribir a Rumbo."],
        [9500, "Cuerpo: el borrador de la IA. Un borrador, no un envío: lo lees tú antes."],
        [14500, "Según tu cuenta de Google, Make puede pedirte pasos extra para conectar Gmail. Sigue su guía."],
        [18500, "Te toca: actualiza la fila y crea el borrador."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "consumo",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Ahora, que gaste poco."],
        [3000, "El plan gratuito de Make tiene un tope de operaciones al mes, y cada ejecución gasta, aunque no haya nada nuevo."],
        [10000, "Así que no lo pongas cada quince minutos: cada hora y en tu horario de trabajo, de sobra."],
        [15500, "Y un filtro: si el mensaje llega vacío, el flujo se para ahí."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      checkpoint: "ajusta",
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Enviar la respuesta de la IA sin leerla. Borrador primero, siempre."],
        [8500, "Meter la clave de API o datos personales donde no toca."],
        [13000, "Y probar con solicitudes reales de clientes. Usa una tuya."],
        [17500, "Te toca: añade el filtro y ajusta la programación."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 26000,
      captions: [
        [0, "Comprobación final: rellenamos nuestro propio formulario."],
        [6000, "En Make, Run once."],
        [9000, "Los módulos se encienden uno a uno: Airtable, OpenAI, Airtable, Gmail."],
        [15000, "En la base, la fila ya tiene categoría, borrador y estado."],
        [20000, "Y en Gmail, el borrador esperando tu revisión."],
      ],
    },
    {
      id: "activar",
      chapter: "resultado",
      ms: 16000,
      checkpoint: "prueba",
      captions: [
        [0, "Si todo está bien, activa el escenario."],
        [3500, "A partir de ahora, cada solicitud llega clasificada y con su respuesta preparada."],
        [8500, "Tú sólo revisas, ajustas y envías."],
        [12000, "Te toca: prueba tu flujo y actívalo."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu primera automatización con IA, funcionando."],
        [5500, "Te llevas el mapa del flujo, la estructura de la base, el prompt y el checklist."],
        [11000, "Siguiente challenge: automatiza tu administración."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "mapa",
      title: "Escribe el mapa de tu flujo",
      minutes: 3,
      steps: [
        "Copia la plantilla y rellena las cinco líneas con tu caso.",
        "Elige UNA tarea repetitiva: la que más veces haces a mano cada semana.",
        "Si una línea tiene dos respuestas, quédate con una: el resto, en otro flujo.",
      ],
      copy: { label: "Copiar plantilla del mapa", text: MAPA_TEMPLATE },
    },
    {
      id: "base",
      title: "Crea tu base y tu formulario en Airtable",
      minutes: 5,
      steps: [
        "airtable.com → crea una base desde cero y llama a la tabla «Solicitudes».",
        "Crea los siete campos de la plantilla, con el tipo que indica cada uno.",
        "Añade una vista de formulario, oculta Creado, Categoría, Borrador y Estado, y copia su enlace.",
      ],
      copy: { label: "Copiar estructura de la base", text: AIRTABLE_FIELDS },
    },
    {
      id: "ia",
      title: "Crea el escenario y conecta OpenAI",
      minutes: 8,
      steps: [
        "make.com → Create a new scenario → módulo Airtable › Watch Records, con «Creado» como campo de activación.",
        "En platform.openai.com crea una clave de API y pon un límite de gasto mensual bajo en la facturación.",
        "Añade el módulo de OpenAI que genera texto, pega la clave SOLO en la conexión y elige un modelo pequeño.",
        "Pega el prompt, cambia los corchetes y arrastra Nombre y Mensaje desde el módulo 1. Pide la respuesta en JSON.",
      ],
      copy: { label: "Copiar prompt de clasificación", text: PROMPT_CLASIFICA },
    },
    {
      id: "conecta",
      title: "Actualiza la fila y crea el borrador en Gmail",
      minutes: 7,
      steps: [
        "Módulo Airtable › Update a Record: ID del módulo 1; Categoría y Borrador del JSON; Estado «Pendiente de revisar».",
        "Si no ves categoria y borrador para mapear, activa la opción de interpretar JSON o añade JSON › Parse JSON.",
        "Módulo Gmail › crear un borrador: Para = Email del módulo 1; Cuerpo = borrador. Sigue la guía de Make para conectar tu cuenta.",
      ],
      copy: { label: "Copiar configuración de Gmail", text: GMAIL_TEMPLATE },
    },
    {
      id: "ajusta",
      title: "Añade el filtro y ajusta la programación",
      minutes: 3,
      steps: [
        "Clic en la línea entre el módulo 1 y el 2 → filtro: Mensaje › existe.",
        "Programación del escenario: cada hora, sólo los días y horas en que trabajas.",
        "Revisa que en ningún módulo aparezca tu clave de API ni datos que la IA no necesite.",
      ],
    },
    {
      id: "prueba",
      title: "Pruébalo de punta a punta y actívalo",
      minutes: 4,
      steps: [
        "Envía tu formulario con la solicitud de prueba (tu propio email, nunca el de un cliente).",
        "En Make pulsa Run once y comprueba que los cuatro módulos terminan en verde.",
        "Mira la fila en Airtable y el borrador en Gmail; si todo cuadra, activa la programación.",
      ],
      copy: { label: "Copiar solicitud de prueba", text: TEST_SOLICITUD },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: MAKE_TEMPLATE,
  filename: "plantilla-flujo-make-chatgpt.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu flujo en Make funcionando: formulario → ChatGPT → Airtable → borrador en Gmail.",
  template: "Mapa del flujo en 5 líneas, estructura de la base y el prompt de clasificación y respuesta.",
  checklist: "Conexiones, mapeo de campos, revisión humana, clave y datos, consumo y prueba de punta a punta.",
};
