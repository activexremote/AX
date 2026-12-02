import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 14 · Tu departamento de marketing con IA en 45 minutos (PRO)
//
//  El caso que se construye en pantalla: «Faro Estudio», un estudio de
//  identidad de marca de una sola persona para startups remotas. Es inventado
//  a propósito —no es un cliente ni una marca real— y todas las métricas son
//  datos de ejemplo.
//
//  El sistema, de punta a punta: guía de voz → proyecto de Claude con
//  instrucciones y conocimiento → pilares y banco de ideas con ICE → textos
//  y revisión → calendario importado en Notion desde CSV → plantilla de
//  Canva + «Crear en bloque» → cola de Buffer con UTM → hoja de métricas y
//  dashboard. Los descargables los genera
//  scripts/challenges/marketing-con-ia/build.py.
// ══════════════════════════════════════════════════════════

// ── Lo que también usa el dibujo (components/challenges/videos) ──
export const MARCA = "Faro Estudio";
export const WEB = "faroestudio.example/revision";

export const PILARES = [
  { n: "Errores de marca", short: "Errores", pct: 35, etapa: "Atracción", c: "#e4462f" },
  { n: "Del boceto a la marca", short: "Proceso", pct: 20, etapa: "Confianza", c: "#5b4bf5" },
  { n: "Herramientas sin diseñador", short: "Herramientas", pct: 30, etapa: "Utilidad", c: "#0f9d8a" },
  { n: "Casos y oferta", short: "Oferta", pct: 15, etapa: "Conversión", c: "#d97706" },
] as const;

export const ESTADOS = ["Idea", "Borrador", "Revisado", "Diseñado", "Programado", "Publicado"] as const;
export type Estado = (typeof ESTADOS)[number];

export type Post = {
  id: number;
  /** Día de enero de 2027 (33 = 2 de febrero). */
  day: number;
  dow: "Mar" | "Mié" | "Jue";
  hora: string;
  canal: "LinkedIn" | "Instagram";
  formato: "Texto" | "Imagen" | "Carrusel" | "Carrusel PDF";
  p: 0 | 1 | 2 | 3;
  title: string;
  estado: Estado;
};

// Lo mismo que el CSV de Notion y la hoja de cálculo del kit.
export const POSTS: readonly Post[] = [
  { id: 1, day: 12, dow: "Mar", hora: "08:30", canal: "LinkedIn", formato: "Texto", p: 0, title: "Tu deck y tu web, ¿la misma empresa?", estado: "Programado" },
  { id: 2, day: 13, dow: "Mié", hora: "13:00", canal: "Instagram", formato: "Carrusel", p: 2, title: "Dos colores, siempre los mismos", estado: "Programado" },
  { id: 3, day: 14, dow: "Jue", hora: "08:30", canal: "LinkedIn", formato: "Carrusel PDF", p: 1, title: "Qué pregunto antes de dibujar nada", estado: "Diseñado" },
  { id: 4, day: 19, dow: "Mar", hora: "08:30", canal: "LinkedIn", formato: "Texto", p: 0, title: "5 señales de que tu logo te resta seriedad", estado: "Revisado" },
  { id: 5, day: 20, dow: "Mié", hora: "13:00", canal: "Instagram", formato: "Carrusel", p: 2, title: "Una guía de marca en una página", estado: "Borrador" },
  { id: 6, day: 21, dow: "Jue", hora: "08:30", canal: "LinkedIn", formato: "Imagen", p: 3, title: "Cómo presento una marca por videollamada", estado: "Borrador" },
  { id: 7, day: 26, dow: "Mar", hora: "08:30", canal: "LinkedIn", formato: "Carrusel PDF", p: 1, title: "Una paleta en una tarde: mi método", estado: "Borrador" },
  { id: 8, day: 27, dow: "Mié", hora: "13:00", canal: "Instagram", formato: "Carrusel", p: 0, title: "El error de las cuatro tipografías", estado: "Borrador" },
  { id: 9, day: 28, dow: "Jue", hora: "08:30", canal: "LinkedIn", formato: "Texto", p: 2, title: "Revisar un diseño sin saber de diseño", estado: "Idea" },
  { id: 10, day: 33, dow: "Mar", hora: "08:30", canal: "LinkedIn", formato: "Texto", p: 0, title: "Tu logo no necesita un rediseño", estado: "Idea" },
  { id: 11, day: 34, dow: "Mié", hora: "13:00", canal: "Instagram", formato: "Carrusel", p: 2, title: "Plantillas que el equipo no rompe", estado: "Idea" },
  { id: 12, day: 35, dow: "Jue", hora: "08:30", canal: "LinkedIn", formato: "Imagen", p: 3, title: "Abro 4 revisiones de marca en febrero", estado: "Idea" },
];

/** Métricas de EJEMPLO a 7 días: [impresiones, interacciones, clics, reservas]. */
export const METRICAS: Record<number, readonly [number, number, number, number]> = {
  1: [2140, 67, 31, 2],
  2: [980, 103, 6, 0],
  3: [1720, 76, 18, 1],
  4: [3050, 129, 22, 1],
  5: [1110, 129, 9, 0],
  6: [1380, 42, 25, 2],
};

export const VOICE_TEMPLATE = `GUÍA DE VOZ · [tu marca]

1. Posicionamiento (una frase por línea)
Qué hago:
Para quién:
Qué le preocupa a esa persona:
Cómo hablo:
Qué no digo nunca:
Qué quiero que haga quien me lee:

2. La voz en cuatro escalas (1–10)
Formal 1 ←→ 10 Cercana:
Seria 1 ←→ 10 Divertida:
Técnica 1 ←→ 10 Sencilla:
Prudente 1 ←→ 10 Atrevida:

3. Palabras
Usamos:
Evitamos:

4. Un antes y después
Texto genérico:
Cómo lo diría yo:`;

export const PROJECT_INSTRUCTIONS = `Eres el equipo de contenido de [MARCA], [qué haces] para [a quién].

OBJETIVO DEL CONTENIDO
Que [público] haga [una acción concreta: reservar, descargar, responder] en [URL].

PÚBLICO
[Quién decide, qué le preocupa, qué no sabe y no quiere aprender.]

VOZ
- [Tú / usted], frases cortas, un párrafo = una idea.
- Escalas: cercanía [8]/10, humor [4]/10, sencillez [8]/10, atrevimiento [6]/10.
- Prohibido: emojis, exclamaciones seguidas, "en el dinámico mundo actual", "descubre", "potencia", "revoluciona".

PILARES (y su % del mes)
1. [Pilar de atracción] ([35] %)
2. [Pilar de confianza] ([20] %)
3. [Pilar de utilidad] ([30] %)
4. [Pilar de conversión] ([15] %)

REGLAS QUE NO SE NEGOCIAN
- No inventes cifras, estudios, clientes, testimonios ni resultados. Si falta un dato, escribe [DATO: qué falta].
- No uses nombres ni datos de clientes reales aunque aparezcan en los archivos.
- Una sola llamada a la acción por pieza.

FORMATO DE SALIDA
(1) La pieza lista para pegar. (2) "Gancho alternativo:". (3) "Revisar:" con lo que yo deba comprobar.`;

export const PROMPT_PILARES = `Con las instrucciones del proyecto y la guía de voz adjunta, revisa los 4 pilares.
Para cada uno dame: objetivo, etapa (atracción, confianza, utilidad o conversión),
3 subtemas y el formato que mejor le va (texto, imagen, carrusel o carrusel PDF).
Termina con una tabla: pilar | % del mes | piezas en 4 semanas, para un total de [12] piezas ([8] LinkedIn y [4] Instagram).`;

export const PROMPT_IDEAS = `Genera 16 ideas de publicación (4 por pilar) en una tabla con columnas:
n.º | pilar | título (máx. 9 palabras) | gancho de la primera línea | formato | canal | impacto (1–5) | confianza (1–5) | facilidad (1–5) | ICE (media de las tres).
Ordena de mayor a menor ICE. Nada de ideas que necesiten datos que no tengo.`;

export const PROMPT_LINKEDIN = `Escribe la publicación de LinkedIn de la idea n.º [X].
Estructura: gancho (máx. 2 líneas, se entiende antes del «ver más») → tensión (el problema con las palabras del cliente) → 3 a 5 puntos concretos → pregunta fácil de contestar → CTA: [la de la idea].
Longitud: 120–200 palabras. Sin hashtags dentro del texto; como mucho 3 al final.`;

export const PROMPT_CARRUSEL = `Convierte la idea n.º [X] en un carrusel de 6 diapositivas de 1080×1350.
Para cada diapositiva: titular (máx. 8 palabras) y texto de apoyo (máx. 18 palabras).
D1 = gancho, D2 = el problema, D3–D5 = un paso por diapositiva, D6 = CTA.
Después, el texto que acompaña (Instagram: 60–110 palabras; LinkedIn: 80–150) y un «título del documento» de máx. 60 caracteres para el PDF de LinkedIn.
Devuélvelo también como tabla CSV con columnas numero,titular,apoyo para «Crear en bloque» de Canva.`;

export const PROMPT_REVISION = `Revisa este texto como editor exigente y responsable de cumplimiento:
1. Marca entre [corchetes] toda afirmación, cifra o ejemplo que no salga de los archivos del proyecto.
2. Señala frases genéricas o con tono de texto de IA y propone una versión más directa.
3. Comprueba: una sola CTA, sin datos personales de terceros, sin promesas de resultados, sin clientes sin permiso escrito.
4. Puntúa de 1 a 10 claridad, voz y utilidad. Si alguna baja de 8, reescribe solo esa parte.
No cambies nada más.
TEXTO:
[pega aquí]`;

export const PROMPT_RECICLAR = `A partir de esta publicación que ha funcionado, crea:
(a) un carrusel de 6 diapositivas para Instagram, (b) una versión de LinkedIn de 60 palabras con otro gancho,
(c) 3 historias de Instagram con un sticker de encuesta o pregunta, (d) un párrafo para la newsletter.
Mantén la idea; cambia el ángulo y el gancho en cada pieza.
PUBLICACIÓN:
[pega aquí]`;

export const NOTION_FORMULA = `if(and(or(prop("Estado") == "Diseñado", prop("Estado") == "Programado", prop("Estado") == "Publicado"), not empty(prop("Diseño"))), "Listo", "Falta")`;

export const NOTION_PROPS = [
  { name: "Título", type: "Título" },
  { name: "Fecha", type: "Fecha (con hora)" },
  { name: "Canal", type: "Selección" },
  { name: "Formato", type: "Selección" },
  { name: "Pilar", type: "Selección" },
  { name: "Etapa", type: "Selección" },
  { name: "Estado", type: "Estado" },
  { name: "Copy", type: "Texto" },
  { name: "Diseño", type: "URL" },
  { name: "Enlace UTM", type: "URL" },
  { name: "Listo", type: "Fórmula" },
] as const;

export const UTM_EXAMPLE = `https://${WEB}?utm_source=linkedin&utm_medium=social&utm_campaign=contenido-2027-01&utm_content=post-01`;

const TEMPLATE = `# Sistema de contenido con IA · plantilla PRO (45 MIN CHALLENGE)

Caso de ejemplo ficticio: **${MARCA}**, estudio de identidad de marca para startups remotas.
Objetivo del mes: 12 piezas (8 LinkedIn, 4 Instagram) y 6 reservas de una revisión de marca gratuita.

## 0. Las herramientas y el flujo
| Trabajo | Herramienta | Alternativas |
|---|---|---|
| Voz, ideas y textos | Claude (Proyectos) | ChatGPT (Proyectos), Gemini (Gems) |
| Calendario y estados | Notion (base de datos desde CSV) | Airtable, ClickUp |
| Diseños | Canva (plantilla + Crear en bloque) | Adobe Express, Figma |
| Programar | Buffer (Free: 3 canales) | Metricool, Hootsuite |
| Medir | Hoja de cálculo del kit (UTM, métricas, dashboard) | Analítica nativa de cada red |

Flujo: guía de voz → proyecto de IA → pilares → banco de ideas (ICE) → textos → revisión → Notion → Canva → Buffer → métricas → decisión del mes siguiente.

## 1. Guía de voz
${VOICE_TEMPLATE}

## 2. Instrucciones del proyecto de IA
Claude → Proyectos → Crear proyecto → «Instrucciones del proyecto». Sube la guía de voz a «Conocimiento del proyecto».

\`\`\`
${PROJECT_INSTRUCTIONS}
\`\`\`

## 3. Pilares y mezcla (ejemplo de Faro)
| Pilar | % | Etapa | Formato estrella |
|---|---|---|---|
| Errores de marca | 35 % | Atracción | Texto en LinkedIn |
| Del boceto a la marca | 20 % | Confianza | Carrusel PDF |
| Herramientas sin diseñador | 30 % | Utilidad | Carrusel de Instagram |
| Casos y oferta | 15 % | Conversión | Imagen + CTA |

Regla: como mucho 1 de cada 6–7 piezas pide la venta. Las demás se ganan la atención.

## 4. Banco de ideas con ICE
ICE = media de Impacto, Confianza y Facilidad (1–5). Quédate con las 12 primeras. Descarta las que necesiten datos que no tienes.

| n.º | Pilar | Título | Formato | Canal | I | C | F | ICE |
|---|---|---|---|---|---|---|---|---|
| 1 | Errores | Tu deck y tu web, ¿la misma empresa? | Texto | LinkedIn | 5 | 5 | 5 | 5,0 |
| 2 | Errores | 5 señales de que tu logo te resta seriedad | Texto | LinkedIn | 5 | 4 | 5 | 4,7 |
| 3 | Herramientas | Dos colores, siempre los mismos | Carrusel | Instagram | 4 | 5 | 4 | 4,3 |
| 4 | Proceso | Qué pregunto antes de dibujar nada | Carrusel PDF | LinkedIn | 4 | 4 | 4 | 4,0 |

## 5. Calendario en Notion
1. Barra lateral → Importar → CSV → \`notion-calendario-contenido.csv\`.
2. Tipos de propiedad:
${NOTION_PROPS.map((p) => `   - ${p.name}: ${p.type}`).join("\n")}
3. Fórmula de «Listo»:
\`\`\`
${NOTION_FORMULA}
\`\`\`
4. Vistas: Calendario (por Fecha) y Tablero (agrupado por Estado).
5. Plantilla de base de datos «Pieza nueva» con el checklist de publicación dentro.

## 6. Canva
- Crear un diseño → Tamaño personalizado → 1080 × 1350 px (vertical 4:5).
- Colores con su código (#12263A, #F2B84B, #FFFFFF) y dos tipografías. En Pro, guárdalos en el Kit de marca.
- Tres cajas de texto fijas: titular, apoyo y pie, más el número.
- Crear en bloque (Pro) → Subir datos → \`canva-crear-en-bloque.csv\` → Conectar datos → Generar.
- Sin Pro: duplica la página y pega los textos de la misma columna.
- Descarga: PNG para Instagram; PDF estándar para el carrusel de LinkedIn.

## 7. Buffer
- Plan Free: 3 canales, 10 publicaciones en cola por canal.
- Instagram: cuenta profesional (empresa o creador). LinkedIn: perfil o página.
- Crear publicación → copy → adjuntar diseño (o PDF con título del documento en LinkedIn) → enlace con UTM → Programar con fecha y hora del calendario.
- Estado en Notion → Programado.

## 8. UTM
\`${UTM_EXAMPLE}\`
Minúsculas, sin espacios ni tildes, una campaña por mes y un utm_content por pieza.

## 9. Métricas y decisión del mes
- Tasa de interacción = (reacciones + comentarios + guardados y compartidos) / impresiones.
- CTR = clics / impresiones. Reservas = las que entran con el utm_content de la pieza.
- Cambia una sola variable al mes. No decidas con menos de 3 piezas por grupo.

## 10. Rutina semanal (unas 3 horas)
- Lunes 50 min: 3 ideas por ICE → textos en el proyecto.
- Martes 35 min: revisión + voz alta → Revisado.
- Miércoles 60 min: diseños → Diseñado.
- Jueves 20 min: Buffer → Programado.
- Último viernes 15 min: métricas → mezcla del mes siguiente.

## 11. Cumplimiento
- RGPD: nada de datos personales de clientes en la IA; permiso escrito para usar su nombre, logo o resultados.
- Sin cifras ni promesas que no puedas demostrar.
- Condiciones de LinkedIn e Instagram: sin bots, sin grupos de interacción automatizados, sin comprar seguidores, sin extraer datos.
- Mensajes directos solo a quien ha mostrado interés. Nada de envíos masivos.
- Orientativo, no es asesoría legal: confírmalo con un profesional.

## Prompts

### Pilares
${PROMPT_PILARES}

### Banco de ideas con ICE
${PROMPT_IDEAS}

### LinkedIn
${PROMPT_LINKEDIN}

### Carrusel
${PROMPT_CARRUSEL}

### Revisión de editor y cumplimiento
${PROMPT_REVISION}

### Reciclar una pieza en cuatro
${PROMPT_RECICLAR}
`;

export const VIDEO: VideoScript = {
  slug: "marketing-con-ia",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "En 45 minutos vas a montar tu departamento de marketing con IA: estrategia, textos, diseños, programación y métricas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Este es el resultado: un mes de contenido planificado, escrito, diseñado y programado."],
        [5500, "En Notion, doce publicaciones con su pilar, su estado y su enlace con UTM."],
        [11000, "En Buffer, la cola lista: LinkedIn los martes y jueves, Instagram los miércoles."],
        [16500, "Y una hoja que te dice qué pilar trae reservas. El caso es Faro Estudio, un ejemplo ficticio."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 30000,
      captions: [
        [0, "Para cada trabajo hay tres herramientas serias. Te contamos cuál usamos y por qué."],
        [6000, "Para escribir con tu voz, Claude: sus proyectos guardan tus instrucciones y tu guía. ChatGPT y Gemini lo hacen con proyectos y Gems."],
        [13500, "Para el calendario, Notion: importa un CSV y te da calendario y tablero. Airtable y ClickUp son la alternativa."],
        [20000, "Para diseñar, Canva, por su función Crear en bloque. Y para programar, Buffer: su plan gratuito incluye LinkedIn."],
        [26000, "Metricool gratis no incluye LinkedIn, y Hootsuite empieza en 99 dólares al mes."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos ahora, en este orden."],
        [4000, "Claude: el plan gratuito permite hasta cinco proyectos. Pro cuesta 17 dólares al mes en pago anual."],
        [10500, "Notion, plan Free. Si tienes una startup con dominio propio, solicita su programa para startups."],
        [16000, "Canva: el plan gratuito vale; Crear en bloque es de Pro, así que mira si tu cuenta tiene prueba."],
        [21000, "Y Buffer, plan Free: tres canales y diez publicaciones en cola por canal."],
      ],
    },
    {
      id: "kit",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son cinco archivos y cada uno se usa en un paso."],
        [4500, "La guía de voz y las instrucciones del proyecto, para la IA."],
        [9500, "El CSV de Notion y el de Canva, para no montar nada a mano."],
        [14500, "Y la hoja de cálculo: calendario, UTM, métricas y dashboard, con fórmulas."],
      ],
    },
    {
      id: "voz",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "voz",
      captions: [
        [0, "La base de todo: tu guía de voz. Abre el documento y rellena la primera página."],
        [5000, "Seis líneas: qué haces, para quién, qué le preocupa, cómo hablas, qué no dices y qué acción buscas."],
        [11500, "Después, cuatro escalas del uno al diez. Faro es un ocho en cercanía y un cuatro en humor."],
        [18000, "Las escalas funcionan mejor que los adjetivos: la IA sabe qué es un ocho."],
        [22000, "Te toca: rellena tu guía de voz."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "proyecto",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "proyecto",
      captions: [
        [0, "En Claude: Proyectos, Crear proyecto. Lo llamamos Faro, Marketing."],
        [6000, "En Instrucciones del proyecto pegamos el bloque del archivo: público, voz, pilares y reglas."],
        [13000, "La regla clave: si falta un dato, escribe DATO entre corchetes. Nunca se lo inventa."],
        [19000, "En Conocimiento del proyecto subimos la guía de voz. Cada chat nuevo ya la conoce."],
        [24500, "Te toca: crea tu proyecto."],
      ],
    },
    {
      id: "pilares",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primer chat del proyecto: los pilares y la mezcla del mes."],
        [5000, "Pedimos, para cada pilar, su objetivo, su etapa y el formato que mejor le va."],
        [11000, "Y una tabla con el porcentaje: errores de marca, treinta y cinco; herramientas, treinta."],
        [17500, "Proceso, veinte; casos y oferta, quince. Solo una de cada siete piezas pide la venta."],
        [22000, "Sin pilares publicas lo que se te ocurre. Con pilares, lo que te trae clientes."],
      ],
    },
    {
      id: "ideas",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "ideas",
      captions: [
        [0, "Ahora, dieciséis ideas puntuadas con el método ICE."],
        [4500, "Impacto, confianza y facilidad, del uno al cinco. La media ordena la lista."],
        [10500, "Nos quedamos con las doce primeras y descartamos las que necesitan datos que no tenemos."],
        [16500, "La tabla se pega tal cual en la hoja o en Notion."],
        [20000, "Te toca: genera tus pilares y tu banco de ideas."],
      ],
    },
    {
      id: "textos",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Los textos. Para LinkedIn, una estructura fija: gancho, tensión, puntos y pregunta."],
        [6000, "El gancho tiene que entenderse en dos líneas, antes del «ver más»."],
        [12000, "Para el carrusel pedimos seis diapositivas y, además, la tabla en CSV para Canva."],
        [18500, "Cada respuesta acaba con un gancho alternativo y una línea «Revisar»: lo que tienes que comprobar tú."],
        [24000, "Lo pegamos en la columna Copy de su fila."],
      ],
    },
    {
      id: "revision",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "textos",
      captions: [
        [0, "Antes de dar nada por bueno, el prompt de editor."],
        [4000, "Ha marcado una cifra sin fuente: el ochenta por ciento de los inversores. Fuera."],
        [9500, "Y una frase con tono de IA. Se cambia por una promesa concreta."],
        [14500, "Puntúa claridad, voz y utilidad. Todo por encima de ocho: pasa a Revisado."],
        [18500, "Te toca: escribe y revisa tus cuatro primeras piezas."],
      ],
    },
    {
      id: "notion-import",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pasamos a Notion. Barra lateral, Importar, CSV."],
        [5000, "Elegimos el archivo del kit y Notion crea la base de datos con las doce filas."],
        [11000, "Ajustamos los tipos: Fecha, fecha; Canal y Pilar, selección; Estado, estado; Diseño, URL."],
        [18500, "Y una propiedad de fórmula, Listo: dice si la pieza tiene diseño y el estado correcto."],
        [23000, "Así ves de un vistazo qué puedes programar."],
      ],
    },
    {
      id: "notion-vistas",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "notion",
      captions: [
        [0, "Dos vistas nuevas. Calendario, por la propiedad Fecha."],
        [5000, "Y Tablero, agrupado por Estado: idea, borrador, revisado, diseñado y programado."],
        [11000, "Truco: una plantilla de base de datos con el checklist de publicación dentro."],
        [16500, "Cada pieza nueva nace con sus pasos."],
        [20500, "Te toca: importa y monta tu calendario."],
      ],
    },
    {
      id: "canva-plantilla",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "En Canva: Crear un diseño, Tamaño personalizado, 1080 por 1350 píxeles."],
        [6000, "Es el vertical cuatro a cinco: ocupa más pantalla en el móvil, en Instagram y en LinkedIn."],
        [12000, "Colores de la marca con su código y dos tipografías. En Pro, los guardas en el Kit de marca."],
        [18500, "Tres cajas de texto fijas: titular, apoyo y pie. Son las que conectaremos con los datos."],
        [23000, "Una plantilla, siempre la misma: así te reconocen."],
      ],
    },
    {
      id: "canva-bloque",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "canva",
      captions: [
        [0, "Ahora, el atajo: Crear en bloque."],
        [4000, "Subir datos, y elegimos el CSV del kit: doce filas, una por portada."],
        [9500, "Conectamos cada caja con su columna: titular, apoyo, pie y número."],
        [15500, "Generar: doce diseños en segundos, todos con la misma plantilla."],
        [21000, "Te toca: crea tu plantilla y genera tus diseños."],
      ],
    },
    {
      id: "programar",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "programa",
      captions: [
        [0, "Último paso del taller: programar en Buffer."],
        [4500, "Conectamos LinkedIn e Instagram. Instagram tiene que ser una cuenta profesional."],
        [10000, "Crear publicación: pegamos el copy, adjuntamos el diseño y, en LinkedIn, el PDF con su título."],
        [17000, "El enlace con UTM sale de la hoja. Fecha y hora, las del calendario."],
        [23000, "En Notion, el estado pasa a Programado. Te toca: programa tu primera semana."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "metricas",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "A los siete días, copia los números de cada pieza en la pestaña Métricas."],
        [5500, "La hoja calcula la tasa de interacción: reacciones, comentarios y guardados entre impresiones."],
        [12000, "Y el dashboard lo agrupa por pilar. En el ejemplo, herramientas tiene más interacción; errores, más reservas."],
        [19000, "La regla: cambia una sola variable al mes y no decidas con menos de tres piezas."],
      ],
    },
    {
      id: "reciclar",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "La pieza que funciona no se archiva: se recicla."],
        [4000, "Con un prompt, una publicación se convierte en carrusel, versión corta, tres historias y un párrafo de newsletter."],
        [11500, "Mismo mensaje, otro ángulo y otro gancho."],
        [16000, "Una buena idea da para un mes. Y tú escribes la mitad."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores típicos, y su arreglo."],
        [3500, "Publicar el texto de la IA sin revisar. Arreglo: prompt de editor y lectura en voz alta."],
        [9000, "Un enlace sin UTM: no sabes qué pieza trajo la reserva. Arreglo: un utm_content por pieza."],
        [14500, "Un enlace en el texto de Instagram, que no se puede pulsar. Arreglo: enlace en la bio."],
        [19000, "Y un ritmo imposible. Arreglo: la celda de capacidad de la hoja te dice si cabe en tu semana."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final: seguimos una pieza de principio a fin."],
        [4500, "Fila de Notion: pilar, copy revisado y diseño enlazado."],
        [9000, "Listo dice sí, y en Buffer está en la cola del martes a las ocho y media."],
        [14500, "El enlace lleva sus UTM. Y la hoja ya tiene su fila de métricas."],
        [19500, "Doce piezas, cuatro semanas y todo medido. Funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu departamento de marketing con IA, funcionando."],
        [5500, "Te llevas la guía de voz, las instrucciones del proyecto, los dos CSV y la hoja con dashboard."],
        [11000, "Siguiente challenge: crea una newsletter profesional desde cero."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "voz",
      title: "Rellena tu guía de voz",
      minutes: 5,
      steps: [
        "Abre guia-de-voz-y-playbook.docx (Word, Pages o Google Docs: Archivo → Abrir → Subir).",
        "Sección 1: sustituye las seis líneas de Faro por las tuyas, una frase por línea.",
        "Sección 2: puntúa tu marca de 1 a 10 en las cuatro escalas y escribe un «Así suena» y un «Así no» por escala.",
        "Sección 3: cinco palabras que usas y cinco que no usarás nunca. Guarda el archivo: lo subirás al proyecto de IA.",
      ],
      copy: { label: "Copiar plantilla de la guía de voz", text: VOICE_TEMPLATE },
    },
    {
      id: "proyecto",
      title: "Crea tu proyecto de IA",
      minutes: 5,
      steps: [
        "claude.ai → barra lateral → Proyectos → Crear proyecto. Nombre: «[Tu marca] · Marketing».",
        "Panel derecho → Instrucciones del proyecto → pega el bloque y cambia todo lo que va entre [corchetes].",
        "Conocimiento del proyecto → + → Subir desde el dispositivo → tu guía de voz (y tu página de servicios en PDF si la tienes).",
        "Ajustes → Privacidad: decide si permites que tus chats se usen para mejorar los modelos. No subas datos de clientes.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "ideas",
      title: "Pilares y banco de ideas con ICE",
      minutes: 6,
      steps: [
        "Dentro del proyecto, chat nuevo → pega el prompt de pilares y ajusta el total de piezas y canales.",
        "En el mismo chat, pega el prompt de ideas: te devuelve 16 ideas con Impacto, Confianza, Facilidad e ICE.",
        "Quédate con las 12 de mayor ICE y borra las que necesiten datos que no tienes.",
        "Copia la tabla en la pestaña Calendario de faro-sistema-de-contenido.xlsx (columnas Título, Gancho, Canal, Formato, Pilar).",
      ],
      copy: { label: "Copiar prompt del banco de ideas", text: PROMPT_IDEAS },
    },
    {
      id: "textos",
      title: "Escribe y revisa tus cuatro primeras piezas",
      minutes: 8,
      steps: [
        "Prompt de LinkedIn con las ideas 1 y 4; prompt de carrusel con las ideas 2 y 3.",
        "Pega cada respuesta en el prompt de revisión: corrige todo lo que marque entre [corchetes].",
        "Rellena o borra cada [DATO]. Lee el texto en voz alta y cambia lo que no suene a ti.",
        "Guarda el copy final en la columna Copy y pon el Estado en «Revisado».",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVISION },
    },
    {
      id: "notion",
      title: "Importa y monta tu calendario en Notion",
      minutes: 7,
      steps: [
        "Notion → barra lateral → Importar → CSV → notion-calendario-contenido.csv (o tu pestaña Calendario exportada como CSV).",
        "Cambia los tipos de propiedad: Fecha → Fecha; Canal, Formato, Pilar y Etapa → Selección; Estado → Estado; Diseño y Enlace UTM → URL.",
        "Añade una propiedad «Listo» de tipo Fórmula y pega la fórmula.",
        "+ Añadir vista → Calendario (mostrar por Fecha) y + Añadir vista → Tablero (agrupar por Estado).",
        "Flecha junto a «Nuevo» → + Nueva plantilla → «Pieza nueva» con el checklist de publicación.",
      ],
      copy: { label: "Copiar fórmula de «Listo»", text: NOTION_FORMULA },
    },
    {
      id: "canva",
      title: "Crea tu plantilla y genera los diseños",
      minutes: 8,
      steps: [
        "canva.com → Crear un diseño → Tamaño personalizado → 1080 × 1350 px.",
        "Pon tus colores con su código hexadecimal y dos tipografías; crea tres cajas de texto: titular, apoyo y pie, más el número.",
        "Barra lateral → Crear en bloque (en Apps si no lo ves) → Subir datos → canva-crear-en-bloque.csv.",
        "Selecciona cada caja → clic derecho → Conectar datos → su columna. Continuar → Generar 12 diseños.",
        "Sin Canva Pro: duplica la página 11 veces y pega los titulares desde el CSV. Compartir → Descargar: PNG para Instagram y PDF estándar para LinkedIn.",
      ],
    },
    {
      id: "programa",
      title: "Programa tu primera semana en Buffer",
      minutes: 6,
      steps: [
        "Alta en el plan Free de Buffer → Conectar canal → LinkedIn (perfil o página) e Instagram (cuenta profesional).",
        "Crear publicación → elige los canales → pega el copy de la fila de Notion y adjunta el diseño (en LinkedIn, el PDF con su título del documento).",
        "Pega el enlace con UTM de la columna «Enlace con UTM» de la hoja (en Instagram, ponlo en la bio).",
        "Programar → fecha y hora del calendario. En Notion, Estado → «Programado» y pega el enlace del diseño en «Diseño».",
      ],
      copy: { label: "Copiar enlace UTM de ejemplo", text: UTM_EXAMPLE },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Sistema de contenido con IA: voz, proyecto, calendario, plantillas y métricas",
  template: TEMPLATE,
  filename: "sistema-de-contenido-con-ia.md",
  checklist: [
    { key: "voz", label: "Guía de voz", detail: "Seis líneas de posicionamiento, cuatro escalas puntuadas de 1 a 10 y lista de palabras sí/no, subida como conocimiento al proyecto." },
    { key: "proyecto", label: "Proyecto de IA", detail: "Instrucciones con público, voz, pilares con %, regla [DATO] y formato de salida con «Revisar:». Un chat nuevo responde ya con tu voz." },
    { key: "mezcla", label: "Pilares y mezcla", detail: "Cuatro pilares con etapa y % que suman 100 %; la celda de control de la pestaña Pilares lo confirma." },
    { key: "ice", label: "Banco de ideas con ICE", detail: "16 ideas puntuadas; las 12 de mayor ICE pasadas al calendario, ninguna que necesite datos que no tienes." },
    { key: "revision", label: "Revisión", detail: "Cada pieza pasada por el prompt de editor, sin [corchetes] ni [DATO] pendientes, con una sola CTA y leída en voz alta." },
    { key: "notion", label: "Notion bien tipado", detail: "Base importada desde CSV con Fecha, Selección, Estado y URL correctos, fórmula «Listo» y vistas Calendario y Tablero." },
    { key: "canva", label: "Plantilla 1080×1350", detail: "Una sola plantilla con colores en código hexadecimal, cajas conectadas a columnas y 12 diseños generados desde el CSV." },
    { key: "utm", label: "UTM por pieza", detail: "utm_source por red, utm_medium=social, una campaña por mes y un utm_content distinto en cada pieza; en Instagram, en la bio." },
    { key: "buffer", label: "Cola programada", detail: "Primera semana en la cola de Buffer con fecha y hora del calendario y Estado «Programado» en Notion." },
    { key: "cumplimiento", label: "RGPD y normas", detail: "Sin datos de clientes en la IA, permisos por escrito para casos, sin bots ni mensajes masivos, condiciones de cada red cumplidas." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Un mes de contenido escrito con tu voz, diseñado, programado en Buffer y medido por pilar.",
  template: "Guía de voz, instrucciones del proyecto de IA, CSV de Notion y Canva y hoja con UTM, métricas y dashboard.",
  checklist: "Voz, proyecto, mezcla, ICE, revisión, Notion, plantilla, UTM, cola programada y cumplimiento.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Escribir con tu voz: estrategia, ideas y textos",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Proyectos con instrucciones fijas y archivos de conocimiento: cada chat nuevo ya conoce tu voz.",
        plan: "Free: hasta 5 proyectos, con límites de uso · Pro: 20 $/mes, o 17 $/mes en pago anual (200 $/año).",
        deal: { text: "Pago anual de Pro: 200 $ al año frente a 240 $ en mensual (40 $ menos).", url: "https://www.claude.com/pricing" },
      },
      reason:
        "Para textos largos en una voz concreta es la que menos «suena a IA» con unas buenas instrucciones, y el plan gratuito ya incluye proyectos: la guía de voz y las reglas viven en el proyecto, no en cada prompt.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos también en el plan gratuito; generación de imagen integrada.",
          plan: "Free con Proyectos · Go y Plus de pago (precio en euros en chatgpt.com/pricing).",
        },
        {
          name: "Gemini (Gems)",
          signup: "https://gemini.google.com/app",
          why: "Gems con instrucciones guardadas y conexión directa con Google Docs y Drive.",
          plan: "Gratis · Google AI Plus 4,99 €/mes · Google AI Pro 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Calendario editorial y estados de cada pieza",
      pick: {
        name: "Notion",
        signup: "https://www.notion.so/signup",
        why: "Importa un CSV como base de datos, con vistas de calendario y tablero, fórmulas y plantillas de página.",
        plan: "Free para uso individual (archivos de hasta 5 MB) · Plus 9,50 €/miembro/mes (hasta un 20 % menos en anual).",
        deal: {
          text: "Notion para startups: hasta 6 meses gratis del plan Business con Notion AI (según requisitos: correo de empresa, menos de 100 personas, sin promociones previas).",
          url: "https://www.notion.com/startups",
        },
      },
      reason:
        "El calendario, el copy, el enlace al diseño y el estado viven en la misma fila, y la importación de CSV evita montar la base a mano. Para una persona, el plan gratuito sobra.",
      alternatives: [
        {
          name: "Airtable",
          signup: "https://airtable.com/signup",
          why: "Base de datos más potente (automatizaciones, interfaces) si el calendario lo comparten varias personas.",
          plan: "Free · Team 20 $/usuario/mes en pago anual.",
        },
        {
          name: "ClickUp",
          signup: "https://app.clickup.com/signup",
          why: "Gestor de tareas con vistas de calendario y tablero si ya organizas ahí tus proyectos.",
          plan: "Free Forever · Core 9 $/usuario/mes en pago anual.",
        },
      ],
    },
    {
      job: "Diseñar las piezas con tu marca",
      pick: {
        name: "Canva",
        signup: "https://www.canva.com/signup/",
        why: "Plantilla reutilizable y «Crear en bloque»: un CSV de 12 filas se convierte en 12 diseños conectados a la plantilla.",
        plan: "Gratis · Pro 110 €/año para una persona (Crear en bloque y Kit de marca son de Pro). Si tu cuenta tiene prueba de Pro, verás «Pruébalo gratis».",
      },
      reason:
        "Es la única de las tres que genera en lote desde una hoja de cálculo sin plugins, y las plantillas y el formato 1080×1350 están a dos clics. Sin Pro sigue sirviendo: duplicas la página y pegas los textos.",
      alternatives: [
        {
          name: "Adobe Express",
          signup: "https://new.express.adobe.com/",
          why: "Plantillas sociales, kit de marca en Premium y programación de publicaciones integrada.",
          plan: "Free · Premium 9,99 $/mes.",
          deal: { text: "Prueba gratuita de 30 días de Premium.", url: "https://www.adobe.com/express/pricing" },
        },
        {
          name: "Figma (Buzz)",
          signup: "https://www.figma.com/signup",
          why: "Control de diseño total y componentes; Figma Buzz (en beta) está pensado para piezas de marketing.",
          plan: "Starter gratis · Professional 16 $/puesto completo/mes.",
        },
      ],
    },
    {
      job: "Programar la publicación y medir",
      pick: {
        name: "Buffer",
        signup: "https://login.buffer.com/signup?product=buffer&plan=free",
        why: "El plan gratuito conecta 3 canales, incluido LinkedIn, y admite el carrusel PDF de LinkedIn y los carruseles de Instagram.",
        plan: "Free: 3 canales, 10 publicaciones en cola por canal · Essentials 5 $/canal/mes.",
        deal: { text: "Prueba gratuita de 14 días de los planes de pago.", url: "https://buffer.com/pricing" },
      },
      reason:
        "Para LinkedIn más Instagram con 3 piezas por semana, la cola gratuita de 10 por canal da para casi un mes. Metricool gratis no incluye LinkedIn y Hootsuite no tiene plan gratuito.",
      alternatives: [
        {
          name: "Metricool",
          signup: "https://app.metricool.com/register",
          why: "Analítica más completa y competidores; el plan gratuito sirve si solo publicas en Instagram.",
          plan: "Free: 1 marca, 20 publicaciones/mes, sin LinkedIn · Starter desde 16 €/mes en pago anual (sin IVA).",
          deal: { text: "Pago anual: hasta un 24 % menos que el mensual.", url: "https://metricool.com/pricing/" },
        },
        {
          name: "Hootsuite",
          signup: "https://www.hootsuite.com/plans",
          why: "Bandeja de entrada social, aprobaciones y escucha para equipos con varias marcas.",
          plan: "Standard 99 $/mes en pago anual (149 $ en mensual).",
          deal: { text: "Prueba gratuita de 14 días en los planes de autoservicio.", url: "https://www.hootsuite.com/plans" },
        },
      ],
    },
  ],
  files: [
    {
      file: "guia-de-voz-y-playbook.docx",
      label: "Guía de voz y playbook (DOCX)",
      description: "Posicionamiento en seis líneas, voz en cuatro escalas, palabras sí/no, antes y después, especificaciones por formato, rutina semanal y cumplimiento. La rellenas en el paso de voz y la subes al proyecto de IA.",
    },
    {
      file: "proyecto-ia-instrucciones.md",
      label: "Instrucciones del proyecto + 8 prompts (MD)",
      description: "El bloque que pegas en «Instrucciones del proyecto» de Claude (vale para ChatGPT o un Gem) y la biblioteca de prompts: pilares, ideas con ICE, LinkedIn, carrusel, revisión, reciclaje, análisis del mes y respuestas.",
    },
    {
      file: "faro-sistema-de-contenido.xlsx",
      label: "Hoja de contenido con dashboard (XLSX)",
      description: "Pestañas Supuestos, Pilares, Calendario, UTM, Métricas y Dashboard: listas desplegables, enlaces UTM automáticos, control de capacidad, tasa de interacción, coste por reserva y gráficos por pilar. Con datos de ejemplo de Faro.",
    },
    {
      file: "notion-calendario-contenido.csv",
      label: "Calendario para importar en Notion (CSV)",
      description: "12 publicaciones con fecha y hora, canal, formato, pilar, etapa, estado, gancho, CTA, copy y enlace UTM. Notion → Importar → CSV y ajustas los tipos de propiedad.",
    },
    {
      file: "canva-crear-en-bloque.csv",
      label: "Datos para «Crear en bloque» de Canva (CSV)",
      description: "Columnas numero, pilar, titular, apoyo y pie para generar las 12 portadas desde tu plantilla 1080×1350.",
    },
  ],
  tricks: [
    {
      title: "La IA no se inventa nada si le das una salida",
      body: "La regla «si falta un dato, escribe [DATO: qué falta]» en las instrucciones del proyecto funciona mejor que «no inventes». Antes de publicar, busca «[DATO» en el texto.",
    },
    {
      title: "El carrusel de LinkedIn es un PDF",
      body: "Descarga el carrusel de Canva como «PDF estándar» y súbelo como documento. En Buffer, el título del documento es obligatorio: usa el gancho en menos de 60 caracteres.",
    },
    {
      title: "Pide el CSV en la misma respuesta",
      body: "Termina el prompt de carrusel con «devuélvelo también como tabla CSV con columnas numero,titular,apoyo». Lo copias, lo guardas como .csv y va directo a «Crear en bloque».",
    },
    {
      title: "Un utm_content por pieza",
      body: "Con la misma campaña para todo el mes y un utm_content distinto (post-01, post-02…), en Google Analytics sabes qué publicación trajo cada reserva, no solo qué red.",
    },
    {
      title: "La cola gratuita de Buffer, bien usada",
      body: "Son 10 publicaciones en cola por canal. Con 2 de LinkedIn por semana, programa como mucho 4 semanas y libera huecos a medida que se publican. El primer comentario programado es de pago: ponlo a mano o deja el enlace en el texto.",
    },
    {
      title: "Plantilla de base de datos en Notion",
      body: "En la flecha junto a «Nuevo», crea la plantilla «Pieza nueva» con el checklist de publicación y márcala como predeterminada: cada fila nueva nace con sus pasos.",
    },
    {
      title: "Recicla antes de escribir",
      body: "Cada mes, mira en el dashboard la pieza con más tasa de interacción y pásala por el prompt de reciclaje: un carrusel, una versión corta, tres historias y un párrafo de newsletter con la idea ya validada.",
    },
    {
      title: "Ahorra en el plan, no en la revisión",
      body: "Claude, Notion, Canva y Buffer tienen plan gratuito suficiente para empezar. Si pagas algo, que sea Canva Pro por «Crear en bloque» o el pago anual de Claude Pro; y solicita Notion para startups si tienes dominio propio.",
    },
  ],
};
