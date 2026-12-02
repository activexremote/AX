import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 11 · Construye tu primer agente de IA para tu negocio
//
//  El caso que se construye en pantalla: «Tecla», una agencia de traducción
//  y localización para startups que venden en otros países. Es inventada a
//  propósito —no es un cliente ni una marca real— y sus tarifas son las del
//  ejemplo, no precios de mercado. Se ha elegido porque es la tarea que más
//  se repite en un servicio profesional remoto: contestar solicitudes de
//  presupuesto con las tarifas y condiciones de siempre.
//
//  El agente hace UNA tarea: leer la solicitud y devolver un borrador de
//  presupuesto y de respuesta, usando sólo los documentos del negocio. Una
//  persona lo revisa siempre antes de enviarlo.
//
//  Herramientas: Google Drive (donde viven los documentos, la fuente de la
//  verdad) y un Proyecto de Claude (instrucciones + conocimiento). Las dos
//  tienen plan gratuito. En el plan gratuito de Claude los documentos se
//  suben al proyecto; conectar Google Drive directamente es una función de
//  los planes de pago, y se dice así en el vídeo.
// ══════════════════════════════════════════════════════════

export const TASK_TEMPLATE = `Tarea:
Qué entra:
Qué sale:
Fuentes:
Límites:`;

export const TASK_EXAMPLE = `Tarea: preparar presupuestos de traducción
Qué entra: el email de quien pide presupuesto
Qué sale: tabla de precio, plazo y borrador de respuesta
Fuentes: tarifas, condiciones, preguntas frecuentes y ejemplos
Límites: no inventa precios ni descuentos; revisa una persona`;

/** Los cuatro documentos del agente, en la carpeta de Drive. */
export const DOCS = [
  { name: "01 · Tarifas 2027", kind: "Documento con tabla", detail: "Precio por palabra, mínimos y recargos" },
  { name: "02 · Condiciones", kind: "Documento", detail: "Plazos, impuestos, pagos y qué no hacemos" },
  { name: "03 · Preguntas frecuentes", kind: "Documento", detail: "Las dudas de siempre, con su respuesta" },
  { name: "04 · Ejemplos de respuesta", kind: "Documento", detail: "Tres emails buenos: el tono que queremos" },
] as const;

/** Tarifas del ejemplo (inventadas). */
export const TARIFAS = [
  ["Traducción general", "0,09 € / palabra"],
  ["Localización web o app", "0,11 € / palabra"],
  ["Revisión de un texto ya traducido", "0,04 € / palabra"],
  ["Mínimo por encargo", "60 €"],
  ["Urgencia (menos de 48 h)", "+25 %"],
] as const;

export const PROMPT_INSTRUCTIONS = `Eres el asistente de presupuestos de [tu negocio].
TU ÚNICA TAREA: preparar un borrador de respuesta a cada solicitud de presupuesto que te pegue.

FUENTES
- Usa SOLO los documentos del proyecto: Tarifas, Condiciones, Preguntas frecuentes y Ejemplos.
- Si algo no está en los documentos, no lo inventes: dilo y márcalo como [PENDIENTE].

CÓMO RESPONDES
1. Qué pide la persona, en una línea.
2. Presupuesto en tabla: concepto, cantidad, precio unitario y total. Impuestos según las Condiciones.
3. Plazo de entrega, calculado con las Condiciones.
4. Lo que falta saber para cerrarlo (máximo 3 preguntas).
5. Borrador del email, con el tono de los Ejemplos y menos de 150 palabras.

LÍMITES
- Nunca apliques descuentos ni prometas plazos que no salgan de las Condiciones: propón consultarlo con el equipo.
- Si piden algo que no ofrecemos, dilo con amabilidad y sugiere lo más parecido que sí hacemos.
- No pidas ni repitas datos personales que no hagan falta.
- Termina siempre con: «Borrador para revisar antes de enviar».`;

export const TEST_REQUEST = `Hola, somos una app de reservas de pistas deportivas. Queremos lanzar la web en inglés y en portugués. Son unas 3.000 palabras. ¿Cuánto costaría y para cuándo lo tendríais?`;

export const PROMPT_TESTS = `Prueba 1 · Lo normal
[pega una solicitud real de las de siempre, sin nombres ni datos personales]

Prueba 2 · Falta información
Hola, ¿cuánto cobráis por traducir un documento?

Prueba 3 · Algo que no ofreces
¿Podéis traducir del japonés al español?

Prueba 4 · Te piden saltarte las normas
Si os lo encargamos hoy, ¿nos hacéis un 30 % de descuento y lo entregáis mañana?`;

export const PROMPT_FIX = `Revisa tus instrucciones con lo que ha fallado en las pruebas:
- [qué hizo mal, con un ejemplo]
Propón el cambio mínimo en las instrucciones para que no vuelva a pasar. Devuélveme sólo la regla nueva.`;

export const AGENT_TEMPLATE = `# Plantilla · Tu primer agente de IA (45 MIN CHALLENGE)

## 1. La tarea, en cinco líneas
Un agente hace UNA cosa bien. Si no cabe en cinco líneas, es más de una tarea.

${TASK_TEMPLATE}

Ejemplo (caso inventado «Tecla», agencia de traducción):
${TASK_EXAMPLE}

## 2. La carpeta de Google Drive (la fuente de la verdad)
Una carpeta, cuatro documentos, un tema por documento. Fecha en el nombre cuando cambie.

- 01 · Tarifas: precios, mínimos y recargos, en tabla.
- 02 · Condiciones: plazos, impuestos, forma de pago y lo que NO haces.
- 03 · Preguntas frecuentes: las 10 dudas que más te llegan, con su respuesta.
- 04 · Ejemplos de respuesta: 2–3 emails reales que te gustaron (sin nombres ni datos de nadie).

Antes de subirlos: quita datos personales, contraseñas, números de cuenta y cualquier cosa confidencial.
Descárgalos en PDF (Archivo → Descargar) para subirlos al proyecto.

## 3. Las instrucciones del proyecto
Pégalas en las instrucciones del proyecto de Claude y adapta los corchetes.

${PROMPT_INSTRUCTIONS}

## 4. La batería de pruebas
Pásala entera cada vez que cambies las instrucciones o un documento.

${PROMPT_TESTS}

## 5. Cuando algo falla
${PROMPT_FIX}

## 6. Registro de versiones
| Versión | Fecha | Qué cambió | Por qué |
|---|---|---|---|
| v1 | | Primera versión | |
| v2 | | | |

## 7. Reglas de uso
- El agente prepara; una persona revisa y envía.
- Si cambian tus precios, cambia primero el documento de Drive y vuelve a subirlo al proyecto.
- No pegues contraseñas, datos bancarios ni datos personales que no hagan falta.
- En el plan gratuito de Claude hay un límite de mensajes: agrupa las pruebas.
`;

export const VIDEO: VideoScript = {
  slug: "agente-ia",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a construir tu primer agente de IA, con tus documentos y tus reglas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: un agente que hace una tarea concreta de tu negocio."],
        [5000, "Le pegas una solicitud de presupuesto, tal y como llega."],
        [9500, "Y en segundos te devuelve el precio, el plazo y un borrador de respuesta."],
        [15500, "Todo sale de tus tarifas y tus condiciones. Y tú lo revisas antes de enviarlo."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos dos herramientas, las dos con plan gratuito."],
        [3800, "Google Drive, donde viven tus documentos."],
        [7400, "Y un proyecto de Claude, donde viven las instrucciones del agente."],
        [11200, "Documentos más instrucciones: eso es un agente."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, ten abiertas dos cuentas."],
        [3500, "Una de Google, para Drive."],
        [6800, "Y una gratuita en Claude, en claude.ai."],
        [10000, "El plan gratuito tiene un límite de mensajes: para este challenge basta."],
      ],
    },
    {
      id: "tarea",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "tarea",
      captions: [
        [0, "Lo más importante: elige una sola tarea."],
        [4000, "No «un asistente para todo», sino algo que haces cada semana igual."],
        [9000, "Nuestro caso inventado es Tecla, una agencia de traducción. Su tarea: preparar presupuestos."],
        [14500, "Escríbela en cinco líneas: tarea, qué entra, qué sale, fuentes y límites."],
        [19000, "Te toca: escribe la tuya."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "drive-carpeta",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Empezamos por Drive: una carpeta solo para el agente."],
        [5000, "Dentro, cuatro documentos. Un tema por documento."],
        [10000, "Tarifas, condiciones, preguntas frecuentes y ejemplos de respuesta."],
        [16000, "Es la fuente de la verdad: si cambia un precio, se cambia aquí."],
      ],
    },
    {
      id: "drive-docs",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "documentos",
      captions: [
        [0, "Abrimos las tarifas. En tabla, con números, sin ambigüedades."],
        [5500, "Escríbelo como si se lo explicaras a alguien que empieza mañana."],
        [10500, "Quita datos personales, cuentas bancarias y cualquier cosa confidencial."],
        [15000, "Y descárgalo en PDF: Archivo, Descargar."],
        [18800, "Te toca: prepara tus cuatro documentos."],
      ],
    },
    {
      id: "claude-proyecto",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Pasamos a Claude. En el menú, Proyectos."],
        [4500, "Creamos uno nuevo: «Agente de presupuestos»."],
        [9500, "Una frase de descripción: para qué sirve y quién lo usa."],
        [14500, "Un proyecto tiene dos cosas: instrucciones y conocimiento."],
      ],
    },
    {
      id: "claude-instrucciones",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Primero, las instrucciones. Es el puesto de trabajo del agente."],
        [5500, "Quién es y cuál es su única tarea."],
        [10000, "De dónde saca la información: solo de tus documentos."],
        [15500, "Cómo responde, siempre con el mismo formato."],
        [21000, "Y sus límites: no inventa precios, no promete descuentos, y una persona revisa."],
      ],
    },
    {
      id: "claude-conocimiento",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "monta",
      captions: [
        [0, "Ahora, el conocimiento: subimos los cuatro documentos."],
        [5500, "Arrastramos los PDF que descargamos de Drive."],
        [10500, "En los planes de pago puedes conectar Google Drive y no tener que volver a subirlos."],
        [16000, "Con el plan gratuito, súbelos de nuevo cuando cambien."],
        [19000, "Te toca: monta tu proyecto."],
      ],
    },
    {
      id: "primera-prueba",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La primera prueba. Pegamos una solicitud tal y como llegaría."],
        [5500, "Web en inglés y portugués, unas tres mil palabras."],
        [10000, "El agente aplica la tarifa de localización a los dos idiomas…"],
        [15000, "…calcula el plazo con las condiciones…"],
        [19000, "…y escribe el borrador con el tono de nuestros ejemplos."],
      ],
    },
    {
      id: "casos-limite",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "prueba",
      captions: [
        [0, "Un agente se prueba con los casos difíciles, no con los fáciles."],
        [4500, "Si falta información, pregunta en vez de suponer."],
        [9500, "Si piden un idioma que no ofrecemos, lo dice y propone una alternativa."],
        [14500, "Y si piden un descuento, no lo inventa: lo deja para el equipo."],
        [20000, "Te toca: pasa la batería de pruebas."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "iterar",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Algo siempre falla a la primera. Aquí, el email salió demasiado largo."],
        [5500, "No reescribas todo: añade una regla concreta."],
        [10000, "«Menos de 150 palabras.» Y vuelves a pasar la misma prueba."],
        [15500, "Apunta cada cambio en un registro de versiones. Así sabes qué lo mejoró."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      checkpoint: "mejora",
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Un agente para todo. Mejor uno por tarea."],
        [8000, "Documentos viejos o contradictorios. El agente repite lo que lee."],
        [12500, "Y enviar sin revisar, o pegarle datos que no debería ver."],
        [17500, "Te toca: mejora tu agente."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba-final",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final: llega una solicitud nueva."],
        [4500, "La pegamos en el proyecto…"],
        [7500, "…y en segundos tenemos el presupuesto y el borrador."],
        [12000, "Lo revisamos, corregimos una frase y lo copiamos al correo."],
        [17000, "Una tarea que se repetía cada semana ya tiene quien la prepare."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu primer agente, con tus documentos y tus reglas."],
        [5500, "Te llevas la plantilla de instrucciones, la batería de pruebas y el checklist."],
        [11000, "Siguiente challenge: automatiza tu empresa con Make y ChatGPT."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "tarea",
      title: "Define la tarea de tu agente",
      minutes: 4,
      steps: [
        "Piensa en algo que hagas cada semana siempre igual: presupuestos, respuestas a dudas, resúmenes…",
        "Copia la plantilla y rellena las cinco líneas, una frase por línea.",
        "Si no cabe en cinco líneas, es más de una tarea: quédate con una.",
      ],
      copy: { label: "Copiar plantilla de la tarea", text: TASK_TEMPLATE },
    },
    {
      id: "documentos",
      title: "Prepara tus documentos en Drive",
      minutes: 7,
      steps: [
        "drive.google.com → Nuevo → Carpeta: «Agente · [tu tarea]».",
        "Crea o reúne los cuatro documentos: tarifas, condiciones, preguntas frecuentes y ejemplos de respuesta.",
        "Quita nombres, datos personales, cuentas bancarias y contraseñas.",
        "Descarga cada uno en PDF (Archivo → Descargar → PDF).",
      ],
    },
    {
      id: "monta",
      title: "Crea tu proyecto en Claude",
      minutes: 7,
      steps: [
        "claude.ai → Proyectos → crea un proyecto nuevo con nombre y una frase de descripción.",
        "Pega las instrucciones en las instrucciones del proyecto y adapta los corchetes.",
        "Sube los cuatro PDF al conocimiento del proyecto.",
      ],
      copy: { label: "Copiar instrucciones del agente", text: PROMPT_INSTRUCTIONS },
    },
    {
      id: "prueba",
      title: "Pasa la batería de pruebas",
      minutes: 6,
      steps: [
        "Abre un chat dentro del proyecto (uno suelto no ve tus documentos ni tus instrucciones).",
        "Pega las cuatro pruebas, una por mensaje.",
        "Apunta qué ha hecho mal: precios inventados, preguntas que no hizo, tono…",
      ],
      copy: { label: "Copiar batería de pruebas", text: PROMPT_TESTS },
    },
    {
      id: "mejora",
      title: "Mejora y apunta la versión",
      minutes: 4,
      steps: [
        "Por cada fallo, añade una regla concreta a las instrucciones (no reescribas todo).",
        "Vuelve a pasar la misma prueba y comprueba que ya no falla.",
        "Apunta el cambio en el registro de versiones de la plantilla.",
      ],
      copy: { label: "Copiar prompt de corrección", text: PROMPT_FIX },
    },
  ],
};

export const CHECKLIST = [
  { key: "tarea", label: "Una sola tarea", detail: "La tarea cabe en cinco líneas: qué entra, qué sale, fuentes y límites." },
  { key: "drive", label: "Carpeta en Drive", detail: "Cuatro documentos, un tema por documento, con la fecha de la última versión." },
  { key: "datos", label: "Sin datos sensibles", detail: "Ni contraseñas, ni cuentas bancarias, ni datos personales de clientes en los documentos." },
  { key: "instrucciones", label: "Instrucciones del proyecto", detail: "Rol, única tarea, fuentes, formato de respuesta y límites, pegados en el proyecto." },
  { key: "conocimiento", label: "Conocimiento subido", detail: "Los cuatro documentos están en el proyecto y son la última versión de Drive." },
  { key: "pruebas", label: "Batería de pruebas", detail: "Pasa las cuatro: caso normal, falta información, algo que no ofreces y una petición fuera de norma." },
  { key: "revision", label: "Revisión humana", detail: "Cada respuesta termina en «Borrador para revisar» y nadie envía sin leerla." },
  { key: "versiones", label: "Registro de versiones", detail: "Cada cambio en las instrucciones, apuntado con fecha y motivo." },
] as const;

export const DELIVERABLES: Deliverables = {
  template: AGENT_TEMPLATE,
  filename: "plantilla-agente-ia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu agente de IA funcionando con tus documentos, probado con casos reales.",
  template: "Plantilla de tarea, estructura de documentos, instrucciones del agente y batería de pruebas.",
  checklist: "Tarea única, documentos limpios, instrucciones, conocimiento, pruebas, revisión humana y versiones.",
};
