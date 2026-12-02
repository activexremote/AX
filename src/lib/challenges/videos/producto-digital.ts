import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 04 · Crea tu primer producto digital en 45 minutos
//
//  El caso que se construye en pantalla: «Semana Remota», una plantilla de
//  Notion para planificar la semana de quien trabaja en remoto con varios
//  clientes. La crea «Alex Ferrer», una persona inventada; los clientes de
//  la base de datos de ejemplo, el precio (19 €) y las horas también son del
//  ejemplo, no datos reales.
//
//  Herramientas, por orden: Notion (construir el producto), Canva (portada
//  y galería) y Gumroad (página de venta, cobro y entrega). Las tres tienen
//  plan gratuito; Gumroad no cobra cuota mensual, sólo una comisión por venta.
// ══════════════════════════════════════════════════════════

export const PROMESA_TEMPLATE = `Para quién:
Su problema hoy:
Qué consigue:
Formato:
Precio:

Mi promesa en una frase:
[Nombre]: [qué consigue] con [formato], para [quién].`;

export const PROMESA_EJEMPLO = `Para quién: freelancers que trabajan en remoto con varios clientes
Su problema hoy: cada lunes no sabe por dónde empezar ni cuántas horas lleva cada cliente
Qué consigue: planificar su semana en 15 minutos y ver sus horas de un vistazo
Formato: plantilla de Notion lista para duplicar
Precio: 19 € de lanzamiento`;

export const PROMESA_FRASE = "Semana Remota: planifica tu semana de freelance en 15 minutos con una plantilla de Notion.";

/** Las cinco secciones del producto y la pregunta que responde cada una. */
export const ESTRUCTURA = [
  { n: 1, title: "Empieza aquí", q: "¿Por dónde empiezo?", detail: "Bienvenida corta y los 3 primeros pasos." },
  { n: 2, title: "Cómo usarla", q: "¿Cómo se usa cada semana?", detail: "La rutina del lunes en 3 pasos, con capturas." },
  { n: 3, title: "Tu semana", q: "¿Dónde planifico?", detail: "La base de datos con sus vistas: el corazón del producto." },
  { n: 4, title: "Ejemplo relleno", q: "¿Cómo queda llena?", detail: "Una semana de ejemplo para que se vea el resultado." },
  { n: 5, title: "Soporte y novedades", q: "¿Y si tengo dudas?", detail: "Cómo contactarte y dónde verá las actualizaciones." },
] as const;

export const ESTRUCTURA_TEMPLATE = `Estructura de un producto digital en 5 secciones

${ESTRUCTURA.map((s) => `${s.n}. ${s.title.toUpperCase()}\n   Responde a: ${s.q}\n   Qué lleva: ${s.detail}`).join("\n\n")}

Regla: escribe cada sección para alguien que no te puede preguntar nada.`;

export const DESCRIPCION_TEMPLATE = `Primera línea (tu promesa): [qué consigue] en [tiempo o esfuerzo].

Para quién es:
- [quién] que [situación concreta]

Qué incluye:
- [pieza 1: la herramienta principal]
- [pieza 2: la guía de uso]
- [pieza 3: el ejemplo relleno]

Cómo lo recibes:
- Al pagar te llega un enlace para duplicarlo en tu cuenta. Al momento.

Preguntas frecuentes:
- ¿Qué necesito? [herramienta y plan]
- ¿Hay actualizaciones? [sí/no y cómo]
- ¿Y si no me sirve? [tu política]`;

export const DESCRIPCION_EJEMPLO = [
  "Planifica tu semana de freelance en 15 minutos.",
  "Para quién: freelancers en remoto con varios clientes.",
  "Qué incluye: la base de datos Tu semana, la guía de uso y un ejemplo relleno.",
  "Cómo lo recibes: un enlace para duplicarla en tu Notion, al momento.",
] as const;

export const CONTENIDO_GUMROAD = "Gracias por tu compra. Pulsa el botón, abre la plantilla y usa «Duplicar» para copiarla en tu Notion.";

export const PRODUCTO_TEMPLATE = `# Plantilla · Tu primer producto digital (45 MIN CHALLENGE)

## 1. La promesa
${PROMESA_TEMPLATE}

Ejemplo (caso inventado):
${PROMESA_EJEMPLO}
Frase: ${PROMESA_FRASE}

## 2. ${ESTRUCTURA_TEMPLATE}

## 3. Construcción en Notion
- Una página principal con el nombre del producto.
- Una subpágina por sección (escribe «/» y elige Página).
- La herramienta: una base de datos con 4–6 propiedades y 2 vistas (tabla y tablero).
- Rellénala con un ejemplo creíble: tu cliente tiene que ver cómo queda.
- Compartir → Publicar → permite duplicar como plantilla → copia el enlace.

## 4. Visuales en Canva
- Portada 1280 × 720: color de fondo, nombre, promesa y una captura del producto.
- Galería: 3 imágenes, una por beneficio (vista general, detalle, pasos).
- Miniatura cuadrada (por ejemplo, 600 × 600) para listados y móvil.
- Exporta en PNG.

## 5. Página de venta en Gumroad
- New product → nombre, producto digital, moneda y precio.
- Portada, miniatura y descripción con esta estructura:

${DESCRIPCION_TEMPLATE}

- Pestaña de contenido: un texto corto y un botón con el enlace de Notion:
  "${CONTENIDO_GUMROAD}"
- Publica y copia la dirección de la página.

## 6. Prueba de entrega
- Crea un código de descuento del 100 % sólo para ti.
- Compra tu propio producto, abre el correo y duplica la plantilla.
- Borra o desactiva el código cuando termines.
`;

export const CHECKLIST = [
  { key: "promesa", label: "Promesa en una frase", detail: "Para quién, qué consigue y en qué formato, en una sola frase que usas como primera línea de la descripción." },
  { key: "contenido", label: "Contenido completo", detail: "Las 5 secciones existen, «Empieza aquí» tiene 3 pasos y la herramienta trae un ejemplo relleno." },
  { key: "duplicable", label: "Plantilla duplicable", detail: "Abierto el enlace en una ventana privada, aparece la opción de duplicar y funciona." },
  { key: "visuales", label: "Portada y galería", detail: "Portada 1280 × 720, miniatura cuadrada y 3 imágenes que enseñan el interior del producto." },
  { key: "pagina", label: "Página de venta", detail: "Nombre, precio, descripción con qué incluye y cómo se recibe, y preguntas frecuentes." },
  { key: "entrega", label: "Entrega probada", detail: "Compra de prueba con un código del 100 %: llega el correo y el enlace abre la plantilla." },
  { key: "cobro", label: "Cobros activados", detail: "Datos de pago completados en los ajustes de Gumroad para recibir el dinero de las ventas." },
  { key: "movil", label: "Revisada en el móvil", detail: "La página de venta se lee bien en el teléfono y el botón de compra se encuentra sin buscarlo." },
] as const;

export const VIDEO: VideoScript = {
  slug: "producto-digital",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a crear tu primer producto digital y dejarlo listo para vender."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Este es el resultado: un producto digital de verdad, a la venta."],
        [4500, "Una plantilla de Notion que tu cliente duplica en su cuenta…"],
        [9500, "…una portada y una galería que enseñan lo que se lleva…"],
        [14000, "…y una página de venta que cobra y entrega sola, mientras trabajas."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos tres herramientas, todas con plan gratuito."],
        [3500, "Notion, para construir el producto."],
        [7000, "Canva, para que entre por los ojos."],
        [10500, "Y Gumroad, para cobrar y entregarlo. Sin cuota mensual: cobra una comisión por venta."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, abre estas tres cuentas."],
        [3000, "Notion, con el plan gratuito."],
        [6500, "Canva, también gratis."],
        [10000, "Y Gumroad. Los datos para cobrar puedes añadirlos al final."],
      ],
    },
    {
      id: "promesa",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "promesa",
      captions: [
        [0, "Lo más importante no es la herramienta: es la promesa."],
        [4500, "Para quién es, qué problema tiene hoy y qué consigue con tu producto."],
        [10500, "Nuestro caso es inventado: Semana Remota, una plantilla para freelancers en remoto."],
        [16000, "Todo cabe en una frase. Si no cabe, el producto es demasiado grande."],
        [20500, "Te toca: escribe tu promesa."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "estructura",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "estructura",
      captions: [
        [0, "Abrimos Notion y creamos una página nueva: Semana Remota."],
        [5000, "Antes de construir, esbozamos las secciones. Con cinco basta."],
        [10000, "Empieza aquí, cómo usarla, la herramienta, un ejemplo relleno y soporte."],
        [16000, "Cada sección responde a una pregunta que tu cliente se hará al abrirla."],
        [20500, "Te toca: esboza tu estructura."],
      ],
    },
    {
      id: "notion-paginas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Convertimos cada sección en una subpágina."],
        [4500, "Escribes barra, eliges Página, y Notion la crea dentro."],
        [10000, "En Empieza aquí, una bienvenida corta y tres pasos."],
        [16000, "Escríbelo como si tu cliente no te pudiera preguntar nada. Porque no podrá."],
      ],
    },
    {
      id: "notion-base",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "construye",
      captions: [
        [0, "Ahora, el corazón del producto: una base de datos."],
        [4500, "Barra, base de datos, y cinco propiedades: tarea, cliente, día, estado y horas."],
        [11000, "Añadimos una vista de tablero agrupada por día: así se ve la semana."],
        [17000, "Y al pie de las horas, Calcular y Suma: el total de la semana de un vistazo."],
        [21500, "Te toca: construye tu producto."],
      ],
    },
    {
      id: "notion-compartir",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Para venderla, la plantilla tiene que poder duplicarse."],
        [4500, "Botón Compartir, pestaña Publicar, y la publicamos en la web."],
        [9500, "Activamos la opción que permite duplicarla como plantilla."],
        [14000, "Copiamos el enlace. Es lo que Gumroad entregará después de cada compra."],
      ],
    },
    {
      id: "canva-portada",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "En Canva, creamos un diseño con tamaño personalizado: 1280 por 720."],
        [5500, "Es la portada: lo primero que ve quien llega a tu página."],
        [10000, "Un fondo de color, el nombre y la promesa, bien grandes."],
        [15500, "Y una captura de la plantilla: que se vea lo que se lleva."],
        [20000, "Nada de fotos de archivo. Tu producto es el protagonista."],
      ],
    },
    {
      id: "canva-galeria",
      chapter: "workshop",
      ms: 18000,
      checkpoint: "visuales",
      captions: [
        [0, "Duplicamos la página para la galería: tres imágenes más."],
        [4000, "Una por beneficio: la semana de un vistazo, las horas por cliente y los tres pasos."],
        [9000, "Y una miniatura cuadrada, para los listados y el móvil."],
        [12000, "Compartir, Descargar, PNG. Listo."],
        [14500, "Te toca: publica tu plantilla y diseña tus visuales."],
      ],
    },
    {
      id: "gumroad-producto",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pasamos a Gumroad. En Products, pulsamos New product."],
        [4500, "Le damos el nombre, elegimos producto digital y ponemos el precio: en nuestro ejemplo, 19 euros."],
        [11500, "En la página del producto, subimos la portada y la miniatura."],
        [16000, "Y escribimos la descripción con la plantilla: para quién, qué incluye y cómo lo recibe."],
        [22000, "Corta y concreta. Tu promesa, otra vez, en la primera línea."],
      ],
    },
    {
      id: "gumroad-contenido",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "vende",
      captions: [
        [0, "Ahora, lo que recibe quien compra: la pestaña de contenido."],
        [4500, "Una línea de instrucciones y un botón con el enlace de Notion."],
        [10500, "Publicamos. Gumroad nos da la dirección de la página al instante."],
        [15000, "A partir de aquí, cobra y entrega solo, a cualquier hora."],
        [18500, "Te toca: crea tu página de venta."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Tres errores que vemos siempre en un primer producto."],
        [3500, "Hacerlo enorme. Resuelve un problema, no todos."],
        [8500, "Una promesa vaga. «Organízate mejor» no se compra; «planifica tu semana en 15 minutos», sí."],
        [14500, "Y no enseñar el interior. Si no lo ven, no lo compran."],
        [18500, "Mejor pequeño y terminado que perfecto y en un cajón."],
      ],
    },
    {
      id: "mejoras",
      chapter: "optimizacion",
      ms: 18000,
      captions: [
        [0, "Dos ajustes que mejoran la página sin tocar el producto."],
        [4000, "Uno: revísala en el móvil. Muchas compras llegarán desde ahí."],
        [9000, "Dos: unas preguntas frecuentes. Qué necesito, si sirve con Notion gratis, si hay novedades."],
        [14500, "Cada duda sin responder es una venta que no cierras."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final: compramos nuestro propio producto."],
        [4000, "Creamos un código de descuento del 100 %, sólo para la prueba."],
        [9000, "Pasamos por el pago como lo haría tu cliente: cero euros."],
        [13500, "Llega el correo con el contenido. Abrimos el enlace…"],
        [18500, "…y la plantilla se duplica en nuestra cuenta. La entrega funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu producto digital construido, con portada y a la venta."],
        [5500, "Te llevas la estructura de cinco secciones, la promesa, la descripción de venta y el checklist."],
        [11000, "Siguiente challenge: construye tu landing page en 45 minutos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "promesa",
      title: "Escribe la promesa de tu producto",
      minutes: 3,
      steps: [
        "Copia la plantilla y rellena las cinco líneas pensando en una sola persona concreta.",
        "Resume todo en una frase: nombre, qué consigue, formato y para quién.",
        "Si la frase no te cabe, recorta el producto, no la frase.",
      ],
      copy: { label: "Copiar plantilla de la promesa", text: PROMESA_TEMPLATE },
    },
    {
      id: "estructura",
      title: "Esboza tus cinco secciones en Notion",
      minutes: 4,
      steps: [
        "En Notion, crea una página nueva con el nombre de tu producto.",
        "Escribe las cinco secciones y, al lado de cada una, la pregunta que responde.",
        "Adapta los nombres a tu producto: si es una guía, «Tu semana» será el capítulo principal.",
      ],
      copy: { label: "Copiar estructura de 5 secciones", text: ESTRUCTURA_TEMPLATE },
    },
    {
      id: "construye",
      title: "Construye tu producto en Notion",
      minutes: 9,
      steps: [
        "Convierte cada sección en una subpágina: escribe «/», elige Página y ponle el nombre.",
        "En «Empieza aquí», escribe una bienvenida de dos líneas y tres pasos numerados.",
        "En la herramienta, escribe «/», elige una base de datos y crea 4–6 propiedades.",
        "Añade una segunda vista (tablero o calendario) y rellena un ejemplo creíble.",
      ],
    },
    {
      id: "visuales",
      title: "Publica la plantilla y diseña tus visuales",
      minutes: 5,
      steps: [
        "Notion: Compartir → Publicar → activa la opción de duplicar como plantilla → copia el enlace.",
        "Canva: Crear un diseño → tamaño personalizado 1280 × 720 → fondo, nombre, promesa y una captura.",
        "Duplica la página para 3 imágenes de galería y crea una miniatura cuadrada.",
        "Compartir → Descargar → PNG.",
      ],
    },
    {
      id: "vende",
      title: "Crea tu página de venta en Gumroad",
      minutes: 6,
      steps: [
        "Gumroad → Products → New product: nombre, producto digital, moneda y precio.",
        "Sube la portada, la miniatura y escribe la descripción con la plantilla.",
        "En la pestaña de contenido, añade una línea de instrucciones y un botón con el enlace de Notion.",
        "Publica y copia la dirección de tu página.",
      ],
      copy: { label: "Copiar plantilla de descripción", text: DESCRIPCION_TEMPLATE },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: PRODUCTO_TEMPLATE,
  filename: "plantilla-producto-digital.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu producto digital en Notion, con portada y galería, a la venta en Gumroad.",
  template: "Promesa en una frase + estructura de producto en 5 secciones + descripción de venta.",
  checklist: "Promesa, contenido, plantilla duplicable, visuales, página de venta, cobros, entrega probada y móvil.",
};
