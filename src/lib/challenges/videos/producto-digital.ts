import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 04 · Crea tu primer producto digital en 45 minutos (PRO)
//
//  El caso que se construye en pantalla: «Semana Remota», un sistema de
//  Notion para freelance con varios clientes (4 bases relacionadas:
//  Clientes, Proyectos, Tareas y Registro de horas). Lo crea «Alex Ferrer»,
//  una persona inventada. Los clientes, horas, precios (Básica 19 €, Pro
//  39 €) y el embudo de lanzamiento son del ejemplo, no datos reales.
//
//  Herramientas, por orden: Notion (construir), Canva (visuales), Gumroad
//  (vender y entregar) y Kit (lista de espera). Los descargables se generan
//  con scripts/challenges/producto-digital/build.py y viven en
//  private/challenges/producto-digital/.
//
//  Las cifras de la hoja (21,71 € de precio efectivo, 18,22 € netos por venta
//  en Gumroad, 18 ventas en el escenario base…) salen de las fórmulas de
//  precio-y-lanzamiento.xlsx con los supuestos por defecto: si cambian allí,
//  hay que cambiarlas aquí y en las escenas.
// ══════════════════════════════════════════════════════════

export const PROMESA_FRASE =
  "Semana Remota: planifica tu semana de freelance en 15 minutos y sabe cada viernes qué vas a facturar, con una plantilla de Notion.";

/** La sección 1 de la ficha de producto, rellena con el ejemplo. */
export const PROMESA_CAMPOS = [
  { k: "Para quién", v: "Freelance en remoto con 2–8 clientes a la vez" },
  { k: "Dolor del lunes", v: "«No sé por dónde empezar ni cuántas horas llevo con cada cliente»" },
  { k: "Resultado", v: "Semana planificada en 15 min y facturación del viernes calculada" },
  { k: "Formato", v: "Plantilla de Notion duplicable (vale el plan gratuito)" },
  { k: "Prueba", v: "La uso yo desde hace 2 años con mis clientes" },
  { k: "Precio", v: "Básica 19 € · Pro 39 € · −30 % 72 h para la lista" },
] as const;

/** Fórmulas de Notion (sintaxis 2.0) que se pegan en el vídeo. */
export const FORMULAS = {
  importe: 'if(prop("Facturable"), prop("Horas") * prop("Proyecto").first().prop("Tarifa €/h"), 0)',
  horasUsadas: 'prop("Registro de horas").map(current.prop("Horas")).sum()',
  consumido: 'if(prop("Presupuesto h") > 0, prop("Horas usadas") / prop("Presupuesto h"), 0)',
  semaforo: 'ifs(prop("% consumido") >= 1, "Pasado de horas", prop("% consumido") >= 0.8, "Atención", "En plazo")',
} as const;

export const DESCRIPCION_LINEAS = [
  "Planifica tu semana de freelance en 15 minutos y sabe cada viernes qué vas a facturar.",
  "Para quién es: freelance con 2 a 8 clientes que factura por horas o por proyecto.",
  "Qué incluye: 4 bases relacionadas, tablero semanal, semáforo de presupuesto, guía y ejemplo relleno.",
  "Cómo lo recibes: un email con un botón para duplicarla en tu Notion, al momento.",
] as const;

export const CONTENIDO_GUMROAD =
  "Gracias por tu compra. Pulsa el botón, abre «Empieza aquí» y usa «Duplicar» para copiar Semana Remota en tu Notion (vale el plan gratuito).";

export const PROMPT_DESCRIPCION = `Eres redactor senior de páginas de venta de productos digitales pequeños (plantillas de Notion, hojas de cálculo, guías de 10–40 €). Español de España, segunda persona, frases cortas, sin exageraciones.

Reglas:
1. Primera línea: el resultado concreto + tiempo o esfuerzo.
2. Nunca inventes testimonios, cifras de ventas ni logotipos. Si falta una prueba, deja [PRUEBA REAL AQUÍ].
3. Estructura: Promesa · Para quién es (2 viñetas) · Qué incluye (5–7 viñetas con beneficio) · Versión Pro · Cómo lo recibes · 6 preguntas frecuentes · Política de reembolso.
4. Nada de «revolucionario», «definitivo» ni signos de exclamación.
5. Al final, 3 alternativas de primera línea y cuál elegirías y por qué.

Producto: [nombre]
Promesa: [frase de la ficha]
Para quién: [quién + situación]
Qué incluye: [lista]
Versiones y precio: [Básica X € · Pro Y €]
Entrega: enlace de duplicado de Notion por email
Objeción principal: [la de la ficha]`;

export const EMAIL_APERTURA = `Asunto: Ya está: tu semana planificada en 15 minutos

Hola:

Hoy abro Semana Remota, la plantilla de Notion con la que sé cada lunes qué toca con cada cliente y cada viernes cuánto voy a facturar.

- 4 bases relacionadas: clientes, proyectos, tareas y horas.
- Semáforo que avisa al 80 % de las horas de un proyecto.
- Funciona con Notion gratis.

Básica 19 € · Pro 39 €. Con el código LANZAMIENTO tienes un 30 % hasta el jueves a las 23:59.

[Ver Semana Remota]

Alex`;

const TEMPLATE = `# Producto digital PRO · Framework, prompts y ejemplo (45 MIN CHALLENGE)

Caso de ejemplo ficticio: «Semana Remota», sistema de Notion para freelance de «Alex Ferrer».
Descargables: semana-remota-bases-notion.zip · precio-y-lanzamiento.xlsx · ficha-de-producto.docx · guia-visual-canva.pdf · emails-y-prompts-lanzamiento.md

## 1. La promesa (ficha de producto, sección 1)
| Campo | Ejemplo |
|---|---|
${PROMESA_CAMPOS.map((c) => `| ${c.k} | ${c.v} |`).join("\n")}

Fórmula: [Nombre]: [resultado] en [tiempo], para [quién], con [formato].
Ejemplo: ${PROMESA_FRASE}

## 2. Escalera de versiones
- Gratis (imán): solo el tablero semanal → Notion Marketplace y lista de espera.
- Básica 19 €: las 4 bases, vistas, guía y ejemplo.
- Pro 39 €: Básica + facturación + vídeo de 12 min + plantilla de propuesta. Hace de ancla de precio.

## 3. Precio y plataforma (precio-y-lanzamiento.xlsx)
- Precio medio = Básica × (1 − %Pro) + Pro × %Pro → 19 × 0,65 + 39 × 0,35 = 26,00 €.
- Precio efectivo = precio medio × (1 − descuento × % ventas con descuento) → 26 × (1 − 0,30 × 0,55) = 21,71 €.
- Comisión por venta = precio efectivo × (% plataforma + % procesamiento) + fijos.
- Neto por venta en el ejemplo: Gumroad 18,22 € · Payhip Free 20,05 € · Polar 19,87 € · Notion Marketplace 19,63 €.
- Regla: empieza donde montes más rápido y con impuestos resueltos; compara de nuevo cuando vendas cada mes.

## 4. Construcción en Notion (semana-remota-bases-notion.zip)
1. Página vacía «Semana Remota» → Importar → CSV, en orden: Clientes, Proyectos, Tareas, Horas.
2. Tipos: Tarifa €/h = Número (Euro) · Fecha = Fecha · Facturable = Casilla · Proyecto = Relación (bidireccional).
3. Fórmulas (2.0):
   - Horas → Importe: \`${FORMULAS.importe}\`
   - Proyectos → Horas usadas: \`${FORMULAS.horasUsadas}\`
   - Proyectos → % consumido: \`${FORMULAS.consumido}\` (Porcentaje · Barra)
   - Proyectos → Semáforo: \`${FORMULAS.semaforo}\`
4. Vistas: Tareas en Tablero por Día (filtro Estado ≠ Hecho) · Calendario por Fecha · Horas en Gráfico de barras por Proyecto.
5. Plantilla de base de datos «Planificar la semana» → Repetir cada semana, lunes 8:00.
6. Páginas: Empieza aquí (3 pasos) · Cómo usarla (lunes, cada día, viernes) · Soporte y novedades.
7. Compartir → Publicar → activa «Duplicar como plantilla» → prueba en ventana privada.

## 5. Visuales en Canva (guia-visual-canva.pdf)
- Portada 1280 × 720 px (medida recomendada por Gumroad) con la app Mockups.
- Galería de 4 imágenes 1280 × 720: la semana, las horas, el semáforo, los 3 pasos.
- Miniatura cuadrada 600 × 600 px en un diseño aparte.
- Descargar → PNG → todas las páginas, nombradas 01…05.

## 6. Página de venta en Gumroad (ficha-de-producto.docx, secciones 5–7)
- Products → New product → Digital product. Nombre: «Semana Remota · Sistema de Notion para freelance».
- URL personalizada antes de publicar: /l/semana-remota.
- Versions: Básica 19 € · Pro 39 €.
- Descripción con el prompt de abajo, FAQ y política de reembolso con consentimiento expreso (texto orientativo: revísalo con un profesional).
- Content: texto corto + botón con el enlace de duplicado. Receipt: «Empieza por Empieza aquí».
- Workflows: email de postventa al día siguiente.

### Prompt de la descripción
${PROMPT_DESCRIPCION}

## 7. Lanzamiento (Kit + hoja, pestañas Lanzamiento y Calendario)
- Kit: landing de lista de espera con doble opt-in (RGPD). Solo escribes a quien confirma.
- Gumroad: código LANZAMIENTO, 30 %, caduca a las 72 h.
- Escenario base del ejemplo: 220 en la lista × 50 % apertura × 28 % clic × 18 % compra = 6 ventas + 600 visitas × 2 % = 12 → 18 ventas, unos 316 € netos.

### Email de apertura
${EMAIL_APERTURA}

## 8. Compra de prueba
Código del 100 % solo para ti → compra → email → botón → Duplicar → borra el código.
`;

export const CHECKLIST = [
  { key: "promesa", label: "Promesa y versiones", detail: "Ficha de producto con los 6 campos de la promesa, la frase final y la escalera Gratis / Básica / Pro con precio." },
  { key: "precio", label: "Precio con números", detail: "Hoja rellena con tus precios y comisiones: sabes el neto por venta en tu plataforma y en las otras cuatro." },
  { key: "relaciones", label: "Bases relacionadas", detail: "Las 4 bases importadas, Proyecto como relación bidireccional y las fórmulas Importe, Horas usadas, % consumido y Semáforo sin errores." },
  { key: "vistas", label: "Vistas y plantilla repetida", detail: "Tablero por día con filtro de pendientes, gráfico de horas por proyecto y la tarea «Planificar la semana» que se repite cada lunes." },
  { key: "duplicable", label: "Duplicable de verdad", detail: "Publicada con «Duplicar como plantilla» y probada en ventana privada: la copia trae las 4 bases y las 3 páginas, sin enlaces a contenido de fuera." },
  { key: "visuales", label: "Portada, galería y miniatura", detail: "Portada 1280 × 720, 4 imágenes de galería con un mensaje cada una y miniatura cuadrada de al menos 600 × 600, sin datos reales." },
  { key: "pagina", label: "Página de venta completa", detail: "URL personalizada, 2 versiones, descripción con promesa, qué incluye, entrega, FAQ y política de reembolso revisada." },
  { key: "entrega", label: "Entrega automática", detail: "Content con botón al enlace de duplicado, mensaje en Receipt y workflow de postventa activo." },
  { key: "lista", label: "Lista y código de lanzamiento", detail: "Landing de Kit con doble opt-in, código LANZAMIENTO con caducidad y calendario de 14 días con fechas." },
  { key: "prueba", label: "Compra de prueba y cobros", detail: "Compra con código del 100 % que llega y abre la plantilla; código borrado y Payouts con datos bancarios y fiscales completos." },
] as const;

export const VIDEO: VideoScript = {
  slug: "producto-digital",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3600, "En 45 minutos vas a crear un producto digital de verdad y dejarlo vendiendo solo."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado, con un caso de ejemplo: Semana Remota."],
        [4500, "Un sistema de Notion con cuatro bases relacionadas: clientes, proyectos, tareas y horas."],
        [10500, "Una página de venta en Gumroad con dos versiones: Básica a 19 euros y Pro a 39."],
        [16500, "Y la entrega automática: alguien paga, recibe el enlace y duplica la plantilla."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hay tres opciones serias. Te explico por qué elegimos cada una."],
        [5500, "Construir: Notion gana a Airtable y a Google Sheets. Se duplica con un clic y tiene marketplace propio."],
        [12500, "Visuales: Canva, frente a Figma y Adobe Express, por las plantillas y el tamaño personalizado gratis."],
        [18000, "Vender: Gumroad. Payhip y Polar cobran menos, pero Gumroad liquida los impuestos en todo el mundo y trae versiones y emails."],
        [24000, "Y para la lista de espera, Kit: gratis hasta diez mil suscriptores."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Antes de empezar, abre estas cuatro pestañas."],
        [3500, "Notion, en notion.com/signup. El plan gratuito te basta para vender."],
        [8500, "Canva, en canva.com/signup. Y Gumroad, en gumroad.com/signup."],
        [13000, "En Gumroad, ve ya a Settings, Payouts: el banco y los datos fiscales tardan en validarse."],
        [18000, "Y Kit, con el plan Newsletter gratuito."],
      ],
    },
    {
      id: "promesa",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "promesa",
      captions: [
        [0, "Abre la ficha de producto. Es un documento de Word con ocho secciones."],
        [5000, "Empieza por la promesa: para quién, dolor, resultado, formato, prueba y precio."],
        [11500, "El listón: freelance con dos a ocho clientes que cada lunes no sabe por dónde empezar."],
        [18000, "La frase final lo junta todo: resultado, tiempo, para quién y formato."],
        [22500, "Te toca: rellena la promesa y la escalera de versiones."],
      ],
    },
    {
      id: "precio",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "precio",
      captions: [
        [0, "Ahora el precio, con la hoja de cálculo. Cambia solo las celdas amarillas."],
        [5500, "Precio medio por venta: 19 por el 65 % más 39 por el 35 %. Salen 26 euros."],
        [11500, "Con el descuento de lanzamiento, el precio efectivo baja a 21,71."],
        [16500, "La pestaña Plataformas calcula lo que te queda: 18,22 por venta en Gumroad y 20,05 en Payhip."],
        [23000, "Te toca: pon tus precios y elige plataforma con datos, no a ojo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "notion-importar",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Empezamos a construir. Descomprime el paquete de bases de Notion."],
        [5000, "Crea una página vacía llamada Semana Remota."],
        [9000, "Importar, CSV. Por orden: clientes, proyectos, tareas y horas."],
        [15500, "Notion crea cuatro bases con los datos del ejemplo."],
        [20000, "Ahora cambia los tipos: Tarifa a número en euros, Fecha a fecha y Facturable a casilla."],
      ],
    },
    {
      id: "notion-relaciones",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "El corazón del producto: las relaciones."],
        [4000, "En Horas, la columna Proyecto pasa a Relación con la base Proyectos, en los dos sentidos."],
        [11000, "Nueva propiedad de fórmula, Importe: si es facturable, horas por la tarifa del proyecto."],
        [18000, "En Proyectos, Horas usadas suma el registro, y % consumido lo compara con el presupuesto."],
        [24000, "La newsletter va al 86 %: el semáforo marca Atención."],
      ],
    },
    {
      id: "notion-vistas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, las vistas. En Tareas, añade un tablero agrupado por día."],
        [6000, "Filtro: Estado distinto de Hecho. Así, el lunes ves solo lo pendiente."],
        [11500, "En Horas, una vista de gráfico: barras por proyecto, suma de horas."],
        [17000, "Y el truco: una plantilla de tarea que se repite cada lunes a las ocho."],
      ],
    },
    {
      id: "notion-empieza",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "construye",
      captions: [
        [0, "Falta lo que evita emails de soporte: la página Empieza aquí."],
        [4500, "Importa los tres archivos de texto del paquete: Empieza aquí, Cómo usarla y Soporte."],
        [10500, "Tres pasos, un aviso destacado y nada más. Quien compra no te puede preguntar."],
        [17000, "Te toca: monta tus bases, fórmulas, vistas y páginas."],
      ],
    },
    {
      id: "notion-publicar",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Publicamos la plantilla. Compartir, pestaña Publicar."],
        [4500, "Activa Duplicar como plantilla. Sin esto, nadie puede copiarla."],
        [9500, "Copia el enlace y ábrelo en una ventana privada."],
        [14000, "Si aparece el botón Duplicar y la copia trae las cuatro bases, está lista."],
      ],
    },
    {
      id: "canva-portada",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pasamos a Canva. Crear un diseño, Tamaño personalizado: 1280 por 720."],
        [6000, "Es la medida que recomienda Gumroad para la portada."],
        [10500, "Aplicaciones, Mockups: metemos la captura del tablero dentro de un portátil."],
        [17000, "Antetítulo, título, subtítulo y una etiqueta: Funciona con Notion gratis."],
      ],
    },
    {
      id: "canva-galeria",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "visuales",
      captions: [
        [0, "La galería: cuatro imágenes más, una idea por imagen."],
        [5000, "La semana, las horas, el semáforo y los tres pasos. Tienes los bocetos en la guía visual."],
        [11000, "Y la miniatura cuadrada, de 600 por 600, en un diseño aparte."],
        [15500, "Descargar, PNG, todas las páginas."],
        [18500, "Te toca: portada, galería y miniatura."],
      ],
    },
    {
      id: "gumroad-producto",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, Gumroad. Products, New product, Digital product."],
        [5000, "Nombre: Semana Remota, sistema de Notion para freelance. Precio: 19 euros."],
        [11000, "Cambia la URL antes de publicar: semana-remota. Si lo haces después, rompes enlaces."],
        [16500, "En Versions, añade Básica a 19 y Pro a 39. La Pro hace de ancla de precio."],
        [22000, "Sube la portada, la galería y la miniatura."],
      ],
    },
    {
      id: "gumroad-descripcion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La descripción ya la tienes escrita en la ficha de producto, sección 5."],
        [5000, "Primera línea: la promesa. Luego, para quién, qué incluye y cómo se recibe."],
        [11500, "Preguntas frecuentes y política de reembolso, con el consentimiento expreso del contenido digital."],
        [18000, "Ese texto es orientativo: revísalo con un profesional antes de publicar."],
      ],
    },
    {
      id: "gumroad-contenido",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "vende",
      captions: [
        [0, "Pestaña Content: lo que recibe quien compra."],
        [4500, "Un texto corto y un botón con el enlace de duplicado. Nada de un PDF con un enlace dentro."],
        [11000, "En Receipt, un mensaje: empieza por la página Empieza aquí."],
        [15500, "Y en Workflows, el email de postventa sale solo al día siguiente."],
        [20500, "Te toca: monta tu página de venta."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "kit-lista",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Optimizamos el lanzamiento. Antes de abrir ventas, una lista de espera en Kit."],
        [5500, "Grow, Landing pages and forms: una landing nueva con el formulario."],
        [11000, "Activa la doble confirmación: es lo que te cubre con el RGPD."],
        [16500, "En Gumroad, un código de descuento: LANZAMIENTO, 30 %, que caduca a las 72 horas."],
        [22000, "El día de apertura, un solo email a la lista con el código."],
      ],
    },
    {
      id: "lanzamiento",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "¿Cuánto puedes vender? Pestaña Lanzamiento de la hoja."],
        [5000, "Escenario base: 220 personas en la lista. La mitad abre, el 28 % hace clic y el 18 % compra."],
        [11500, "Son seis ventas de la lista y doce del tráfico de LinkedIn: dieciocho en total."],
        [17000, "Unos 316 euros netos. Aún no recuperas las 30 horas: es normal en un primer lanzamiento."],
        [21000, "Te toca: monta la lista y el calendario."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [4000, "Uno: la plantilla enlaza a bases de fuera y quien la duplica ve páginas vacías. Mételo todo dentro."],
        [10500, "Dos: datos reales en el ejemplo. Haz las capturas en una copia ficticia."],
        [15500, "Tres: publicar sin activar Duplicar como plantilla."],
        [19500, "Y cuatro: abrir ventas sin haber hecho una compra de prueba."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "entrega",
      captions: [
        [0, "Comprobación final: la compra de prueba."],
        [4000, "Crea un código del 100 % solo para ti y compra tu propio producto."],
        [10000, "Llega el email de Gumroad. El botón abre la plantilla."],
        [14500, "Duplicar: la copia aparece en tu Notion con las cuatro bases."],
        [19000, "Borra el código. Te toca hacer tu compra de prueba."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu producto digital publicado, a la venta y entregándose solo."],
        [5500, "Te llevas las bases de Notion, la hoja de precio, la ficha, la guía visual y los emails."],
        [11000, "Siguiente challenge: construye tu landing page en 45 minutos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "promesa",
      title: "Rellena la ficha de producto",
      minutes: 4,
      steps: [
        "Descarga ficha-de-producto.docx y ábrela en Word, Google Docs o Pages.",
        "Sección 1: rellena los 6 campos de la columna «Tu producto». Usa el ejemplo como listón de concreción.",
        "Escribe tu frase de promesa con la fórmula del recuadro amarillo.",
        "Sección 4: define tus versiones Gratis / Básica / Pro y un precio para cada una.",
      ],
      copy: { label: "Copiar fórmula de la promesa", text: "[Nombre]: [resultado] en [tiempo], para [quién], con [formato]." },
    },
    {
      id: "precio",
      title: "Calcula tu precio y elige plataforma",
      minutes: 4,
      steps: [
        "Abre precio-y-lanzamiento.xlsx (Excel o Google Sheets: Archivo → Importar).",
        "Supuestos: cambia las celdas amarillas B5 a B14 (precios, % Pro, descuento, tipo de cambio, horas).",
        "Plataformas: comprueba la columna «Neto por venta» y el «Ranking».",
        "Supuestos B17: elige tu plataforma en el desplegable.",
      ],
    },
    {
      id: "construye",
      title: "Monta el producto en Notion",
      minutes: 9,
      steps: [
        "Descomprime semana-remota-bases-notion.zip y abre LEEME.md.",
        "En Notion: página vacía → Importar → CSV, en orden 1-Clientes, 2-Proyectos, 3-Tareas, 4-Horas.",
        "Cambia los tipos de propiedad según la tabla del LEEME (Proyecto → Relación bidireccional).",
        "Pega las 4 fórmulas: Importe en Horas; Horas usadas, % consumido y Semáforo en Proyectos.",
        "Tareas → + Añadir vista → Tablero agrupado por Día, filtro Estado ≠ Hecho. Horas → vista Gráfico.",
        "Tareas → flecha de «Nuevo» → + Nueva plantilla «Planificar la semana» → Repetir cada lunes 8:00.",
        "Importa los 3 .md como páginas (Empieza aquí, Cómo usarla, Soporte).",
      ],
      copy: { label: "Copiar fórmula Importe", text: FORMULAS.importe },
    },
    {
      id: "visuales",
      title: "Diseña portada, galería y miniatura en Canva",
      minutes: 5,
      steps: [
        "Haz 4 capturas de la copia de ejemplo de Notion a zoom 100 %.",
        "Canva → Crear un diseño → Tamaño personalizado → 1280 × 720 px.",
        "Aplicaciones → Mockups → portátil → arrastra la captura del tablero.",
        "Añade 4 páginas (galería) siguiendo la página 2 de guia-visual-canva.pdf.",
        "Diseño aparte de 600 × 600 px para la miniatura. Descargar → PNG → Todas las páginas.",
      ],
    },
    {
      id: "vende",
      title: "Monta la página de venta en Gumroad",
      minutes: 7,
      steps: [
        "Products → New product → Digital product → nombre y precio 19 € → Next.",
        "Cambia la URL a /l/tu-producto antes de publicar.",
        "Versions: añade Básica (19 €) y Pro (39 €).",
        "Pega la descripción de la ficha (sección 5) y sube portada, galería y miniatura.",
        "Content: texto corto + botón con el enlace de duplicado de Notion. Receipt: mensaje de bienvenida.",
        "Workflows → New workflow → Purchase de tu producto → Wait 1 day → email 3 de emails-y-prompts-lanzamiento.md.",
      ],
      copy: { label: "Copiar texto de la pestaña Content", text: CONTENIDO_GUMROAD },
    },
    {
      id: "lanza",
      title: "Lista de espera, código y calendario",
      minutes: 5,
      steps: [
        "Kit → Grow → Landing pages and forms → + New → Landing page.",
        "Settings del formulario → Incentive → activa la confirmación (doble opt-in) y pega el email 0.",
        "Gumroad → Checkout → Discounts → New discount: LANZAMIENTO, 30 %, fecha de fin a 72 h.",
        "Hoja → Supuestos B15: pon tu fecha de apertura. Revisa la pestaña Calendario.",
        "Lanzamiento: rellena tu lista y visitas previstas por escenario.",
      ],
      copy: { label: "Copiar email de apertura", text: EMAIL_APERTURA },
    },
    {
      id: "entrega",
      title: "Haz tu compra de prueba",
      minutes: 3,
      steps: [
        "Gumroad → Checkout → Discounts: crea PRUEBA100 al 100 %, límite de 1 uso.",
        "Abre tu página de venta en una ventana privada y compra con el código.",
        "Abre el email, pulsa el botón y duplica la plantilla.",
        "Borra el código PRUEBA100 y revisa Settings → Payouts.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Framework de producto digital PRO: promesa, precio, Notion, Gumroad y lanzamiento",
  template: TEMPLATE,
  filename: "producto-digital-pro-framework.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu plantilla de Notion con 4 bases relacionadas, a la venta en Gumroad con dos versiones y entrega automática.",
  template: "Bases de Notion importables, hoja de precio y lanzamiento, ficha de producto, guía visual y emails.",
  checklist: "Promesa, precio, relaciones, vistas, duplicado, visuales, página de venta, entrega, lista y compra de prueba.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Construir el producto (la plantilla)",
      pick: {
        name: "Notion",
        signup: "https://www.notion.com/signup",
        why: "Duplicar como plantilla en un clic, con relaciones y fórmulas que viajan con la copia.",
        plan: "Gratis para crear, publicar y que se duplique. Plus: 9,50 € por miembro y mes según su página de precios.",
        deal: {
          text: "Notion for Startups: hasta 6 meses gratis del plan Business con Notion AI (menos de 100 personas, email corporativo, sin promociones previas).",
          url: "https://www.notion.com/startups",
        },
      },
      reason:
        "Es la única de las tres en la que quien compra copia el sistema entero con un botón y lo usa en su plan gratuito: relaciones, fórmulas, vistas y plantillas repetidas incluidas. Además tiene Marketplace propio (8 % + 0,40 USD por venta, Notion actúa como merchant of record) para captar clientes. Airtable obliga a que quien compra trabaje con su cuenta y límites de Airtable; Google Sheets no tiene relaciones ni tableros.",
      alternatives: [
        {
          name: "Airtable",
          signup: "https://airtable.com/signup",
          why: "Bases relacionales potentes, formularios e interfaces; se comparte como base copiable.",
          plan: "Gratis con límites de registros. Team: 20 USD por usuario y mes con facturación anual.",
        },
        {
          name: "Google Sheets",
          signup: "https://docs.google.com/spreadsheets/create",
          why: "Plantillas que se copian con el truco /copy en el enlace; ideal si tu público vive en hojas de cálculo.",
          plan: "Gratis con una cuenta de Google.",
        },
      ],
    },
    {
      job: "Diseñar portada, galería y miniatura",
      pick: {
        name: "Canva",
        signup: "https://www.canva.com/signup",
        why: "Tamaño personalizado, app Mockups y exportación PNG de todas las páginas, en el plan gratuito.",
        plan: "Gratis. Pro: 110 € al año por persona según su página de precios de la zona euro (Redimensionar y Kit de marca son de Pro).",
      },
      reason:
        "Para cinco imágenes de venta, Canva es lo más rápido: diseños multipágina que comparten estilo, mockups de dispositivo sin salir del editor y exportación por lotes. Figma da más control, pero pide oficio de diseño; Adobe Express es parecido a Canva pero con menos plantillas para productos digitales.",
      alternatives: [
        {
          name: "Figma",
          signup: "https://www.figma.com/signup",
          why: "Control total de la maqueta y componentes reutilizables si ya diseñas.",
          plan: "Starter gratis. Professional: 16 USD al mes por asiento completo.",
        },
        {
          name: "Adobe Express",
          signup: "https://new.express.adobe.com/",
          why: "Plantillas y fuentes de Adobe, con eliminación de fondo y efectos rápidos.",
          plan: "Gratis. Premium desde 9,99 USD al mes en su página de precios internacional (varía por país).",
        },
      ],
    },
    {
      job: "Vender, cobrar y entregar",
      pick: {
        name: "Gumroad",
        signup: "https://gumroad.com/signup",
        why: "Merchant of record en todo el mundo, sin cuota, con versiones, códigos, workflows de email y afiliados.",
        plan: "Sin cuota mensual: 10 % + 0,50 USD por venta directa (30 % en Discover), más el procesamiento de tarjeta (2,9 % + 0,30 USD) según su centro de ayuda.",
      },
      reason:
        "Es la más cara por venta (unos 3,49 € de 21,71 € en el ejemplo), pero desde enero de 2025 calcula y liquida el IVA y los impuestos de venta de todo el mundo, no tiene cuota y trae de serie lo que pide un primer producto: versiones, códigos de descuento, emails de postventa, afiliados y Discover. Payhip deja más margen, pero solo liquida el IVA de la UE y el Reino Unido; Polar es merchant of record y más barata, pero está pensada para software. La hoja compara las tres con tus números.",
      alternatives: [
        {
          name: "Payhip",
          signup: "https://payhip.com/auth/register",
          why: "Menos comisión y tienda propia; recauda y liquida el IVA digital de la UE y el Reino Unido.",
          plan: "Free: 0 €/mes + 5 % por transacción. Plus: 29 USD/mes + 2 %. Pro: 99 USD/mes + 0 %. Procesamiento de Stripe o PayPal aparte.",
        },
        {
          name: "Polar",
          signup: "https://polar.sh/signup",
          why: "Merchant of record barato, con claves de licencia y beneficios; muy bueno si vendes software.",
          plan: "Starter gratis: 5 % + 0,50 USD por transacción, +1,5 % con tarjetas de fuera de EE. UU. Pro: 20 USD/mes con 3,8 % + 0,40 USD.",
        },
      ],
    },
    {
      job: "Lista de espera y emails de lanzamiento",
      pick: {
        name: "Kit",
        signup: "https://app.kit.com/users/signup",
        why: "Landing pages y formularios ilimitados con doble opt-in, y emails a la lista, gratis hasta 10.000 suscriptores.",
        plan: "Newsletter gratis hasta 10.000 suscriptores. Las secuencias automáticas son de pago: Creator desde 39 USD/mes (1.000 suscriptores).",
        deal: { text: "Prueba gratuita de 14 días de los planes Creator y Pro, sin tarjeta.", url: "https://kit.com/pricing" },
      },
      reason:
        "Para un lanzamiento solo necesitas una landing con doble confirmación y un par de emails a la lista: Kit lo da gratis con un límite de suscriptores que no vas a tocar en mucho tiempo. El email de postventa lo envía Gumroad, así que no te hacen falta automatizaciones de pago. MailerLite incluye automatizaciones gratis, pero solo hasta 250 suscriptores; beehiiv brilla si vas a hacer una newsletter de crecimiento.",
      alternatives: [
        {
          name: "MailerLite",
          signup: "https://www.mailerlite.com/signup",
          why: "Automatizaciones visuales incluidas en el plan gratuito y editor muy claro.",
          plan: "Gratis hasta 250 suscriptores y 2.500 emails al mes, con 3 automatizaciones activas. De pago desde 12 USD/mes.",
          deal: { text: "30 % de descuento en planes de pago para ONG, con documentación.", url: "https://www.mailerlite.com/pricing" },
        },
        {
          name: "beehiiv",
          signup: "https://www.beehiiv.com/pricing",
          why: "Newsletter con web, recomendaciones y monetización si tu producto vive de una audiencia.",
          plan: "Gratis hasta 2.500 suscriptores con envíos ilimitados. Lite: 49 USD/mes con facturación anual.",
        },
      ],
    },
  ],
  files: [
    {
      file: "semana-remota-bases-notion.zip",
      label: "Bases de Notion importables (Semana Remota)",
      description:
        "4 CSV relacionables (Clientes, Proyectos, Tareas, Horas) con una semana de ejemplo, 3 páginas en Markdown (Empieza aquí, Cómo usarla, Soporte) y un LEEME con la tabla de tipos, las 5 fórmulas y las vistas. Se importa en Notion en 10 minutos.",
    },
    {
      file: "precio-y-lanzamiento.xlsx",
      label: "Hoja de precio, plataformas y lanzamiento",
      description:
        "Supuestos editables, comparador de 5 plataformas (Gumroad, Payhip Free y Plus, Polar, Notion Marketplace) con neto por venta y ranking, embudo de lanzamiento en 3 escenarios, dashboard con gráficos y calendario de 14 días con fechas automáticas.",
    },
    {
      file: "ficha-de-producto.docx",
      label: "Ficha de producto y página de venta",
      description:
        "Lienzo de 8 secciones: promesa, cliente ideal, estructura, escalera de versiones, descripción lista para Gumroad, campos del editor uno a uno, política de reembolso orientativa (con aviso de revisión profesional) y control de calidad.",
    },
    {
      file: "guia-visual-canva.pdf",
      label: "Guía visual para Canva",
      description:
        "Medidas de cada pieza, pasos en Canva, bocetos de las 5 imágenes de la galería con su mensaje, paleta y tipografía del ejemplo, y checklist de exportación con errores típicos.",
    },
    {
      file: "emails-y-prompts-lanzamiento.md",
      label: "Prompts y emails de lanzamiento",
      description:
        "Prompt de sistema para redactar la página de venta, prompt de revisión de la plantilla, 4 emails (confirmación, apertura, recordatorio y postventa) y 3 posts de LinkedIn, con notas de RGPD.",
    },
  ],
  tricks: [
    {
      title: "Plantilla que se repite cada lunes",
      body: "En la base Tareas, flecha junto a «Nuevo» → + Nueva plantilla → menú ··· → Repetir → cada semana, lunes 8:00. Es la función que más valor percibido añade a una plantilla y casi nadie la usa.",
    },
    {
      title: "Recorre relaciones con fórmulas 2.0",
      body: "prop(\"Proyecto\").first().prop(\"Tarifa €/h\") lee la tarifa del proyecto relacionado sin crear un rollup. Menos columnas visibles, menos confusión para quien compra.",
    },
    {
      title: "Prueba el duplicado como un desconocido",
      body: "Abre el enlace publicado en una ventana privada y duplica con una segunda cuenta gratuita de Notion. Si una base vive fuera de la página principal, la copia sale rota: muévela dentro antes de vender.",
    },
    {
      title: "La versión gratis va al Marketplace de Notion",
      body: "Publica una versión reducida (solo el tablero semanal) gratis en el Marketplace de Notion: no necesitas la aprobación de Stripe para listados gratuitos y cada descarga es una persona que ya usa tu sistema. En Soporte, enlaza a la versión de pago.",
    },
    {
      title: "Cambia la URL de Gumroad antes de publicar",
      body: "La URL por defecto es un código aleatorio. Ponle /l/nombre-del-producto antes del primer enlace que compartas: cambiarla después rompe todos los posts y emails.",
    },
    {
      title: "Código de prueba al 100 % con un solo uso",
      body: "En Checkout → Discounts crea PRUEBA100 al 100 % con límite de 1 uso. Haces la compra completa (email, botón, duplicado) sin pagar y, si se te olvida borrarlo, nadie más puede usarlo.",
    },
    {
      title: "Cuándo cambiar de plataforma",
      body: "La hoja calcula a partir de cuántas ventas al mes Payhip Plus sale mejor que Payhip Free (39 en el ejemplo) y cuánto dejas por venta en Gumroad frente a la más barata por venta, sin contar cuotas (2,48 €). Revísalo cada trimestre, no el primer día.",
    },
    {
      title: "Evita Lemon Squeezy para empezar",
      body: "Su página de precios anuncia que ya no acepta altas nuevas y que cerrará el 31 de marzo de 2027; remite a Managed Payments de Stripe. No montes tu primer producto sobre una plataforma que cierra.",
    },
  ],
};
