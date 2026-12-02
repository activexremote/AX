import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 15 · Automatiza tu administración: facturas, emails y documentos
//
//  El caso que se construye en pantalla: «Lumen», una consultoría remota de
//  dos personas a la que las facturas de proveedores le llegan por email y
//  se le pierden entre conversaciones. Es inventada a propósito —no es un
//  cliente ni una marca real— y los proveedores y los importes que salen son
//  los del propio ejemplo.
//
//  Lo que se construye: un filtro de Gmail que etiqueta las facturas, un
//  escenario de Make que guarda cada adjunto en Google Drive con un nombre
//  ordenado y lo apunta en un registro (una hoja de cálculo en el mismo
//  Drive), y un segundo escenario que cada lunes deja preparado un borrador
//  con el resumen para la gestoría. Nada se envía ni se paga sin que una
//  persona lo revise.
//
//  Herramientas, por orden: Gmail, Google Drive (con su hoja de cálculo) y
//  Make. Las tres tienen plan gratuito; el de Make tiene límite mensual de
//  operaciones y un intervalo mínimo entre ejecuciones, y el vídeo lo dice.
// ══════════════════════════════════════════════════════════

export const GMAIL_QUERY = `has:attachment filename:pdf (factura OR invoice OR recibo)`;

export const FILE_NAME = `{{formatDate(fecha; "YYYY-MM-DD")}}_{{proveedor}}_{{nombre del adjunto}}`;

export const WATCH_QUERY = `label:facturas -label:procesada`;

export const LOG_COLUMNS = ["Fecha", "Proveedor", "Asunto", "Archivo", "Enlace", "Importe", "Revisado"] as const;

export const SUMMARY_EMAIL = `Hola,

Estas son las facturas recibidas en Lumen durante la última semana.
Todas están guardadas en la carpeta compartida «Facturas recibidas 2026».

[lista: fecha · proveedor · archivo · enlace]

Si falta alguna o hay algo que no cuadra, dínoslo y lo revisamos.

Gracias,
Lumen`;

export const STRUCTURE_TEMPLATE = `Google Drive
└── Administración (privada; compartida solo con la gestoría)
    ├── Facturas recibidas 2026
    ├── Facturas emitidas 2026
    └── Registro de facturas (hoja de cálculo)
        Columnas: ${LOG_COLUMNS.join(" · ")}

Nombre de cada archivo:
AAAA-MM-DD_proveedor_nombre-original.pdf`;

export const ADMIN_TEMPLATE = `# Plantilla · Administración automática (45 MIN CHALLENGE)

Un sistema de tres piezas para que las facturas que llegan por email se
guarden, se nombren y se apunten solas. Tú solo revisas.

## 1. La estructura en Google Drive

${STRUCTURE_TEMPLATE}

Reglas:
- La carpeta «Administración» es privada. Se comparte solo con tu gestoría
  (o con quien lleve tu contabilidad), nunca con «cualquiera con el enlace».
- Una carpeta por año. El prefijo de fecha ordena los archivos por mes solo.
- Las columnas «Importe» y «Revisado» las rellena una persona.

## 2. El filtro de Gmail

Configuración → Ver todos los ajustes → Filtros y direcciones bloqueadas →
Crear un filtro. En «Contiene las palabras» pega:

    ${GMAIL_QUERY}

Acción: aplicar la etiqueta «facturas» (y «No enviar nunca a spam»).
Marca «Aplicar el filtro a las conversaciones que coinciden».
Crea además una etiqueta vacía: «procesada».

## 3. Escenario A · Guardar y registrar (Make)

1. Gmail · Watch emails
   - Criterio: búsqueda de Gmail → ${WATCH_QUERY}
2. Gmail · Iterate attachments (un paquete por adjunto)
   - Filtro entre módulos: el nombre del adjunto contiene .pdf
3. Google Drive · Upload a file
   - Carpeta: Administración / Facturas recibidas 2026
   - Nombre: ${FILE_NAME}
4. Google Sheets · Add a row (en «Registro de facturas»)
   - Fecha · Proveedor (nombre del remitente) · Asunto · Archivo · Enlace
   - Importe y Revisado: vacíos, para la persona que revisa
5. Gmail · añadir la etiqueta «procesada» al email

Programación: cada hora (o cada 15 minutos como mínimo en el plan
gratuito, que además tiene un límite mensual de operaciones).
Activa los avisos de error de Make para enterarte si algo falla.

## 4. Escenario B · Resumen semanal para la gestoría (Make)

1. Programación: lunes a las 9:00
2. Google Sheets · Search rows → filas de los últimos 7 días
3. Tools · Text aggregator → una línea por factura: fecha · proveedor · archivo · enlace
4. Gmail · Create a draft (borrador, no envío) para tu gestoría

Texto del email:

${SUMMARY_EMAIL}

## 5. Revisión humana (cada lunes, 5 minutos)

- Abre el borrador, comprueba la lista y rellena «Importe» y «Revisado».
- Envíalo tú. Nada se paga ni se presenta sin que una persona lo mire.

## Notas de seguridad
- Las facturas tienen datos fiscales y personales: carpeta privada, cuentas
  con verificación en dos pasos y acceso solo para quien lo necesita.
- Prueba primero con un email de prueba y una carpeta de prueba.
- Si más adelante añades IA para leer importes, ten en cuenta que su API
  suele cobrarse aparte, no le pases datos que no necesite y revisa cada
  cifra: la IA se equivoca con los números.
- Esto organiza tu papeleo; no sustituye tus obligaciones de facturación
  ni el trabajo de tu gestoría.
`;

export const CHECKLIST = [
  { key: "estructura", label: "Estructura en Drive", detail: "Carpeta «Administración» privada, carpeta del año y hoja «Registro de facturas» con sus siete columnas." },
  { key: "filtro", label: "Filtro de Gmail", detail: "Las facturas nuevas reciben la etiqueta «facturas» solas, y las antiguas también la tienen." },
  { key: "escenario", label: "Escenario de guardado", detail: "Un email de prueba con PDF termina en Drive con el nombre AAAA-MM-DD_proveedor_archivo.pdf." },
  { key: "registro", label: "Registro", detail: "Cada factura añade una fila con fecha, proveedor, asunto, archivo y un enlace que abre el PDF." },
  { key: "procesada", label: "Sin duplicados", detail: "El email queda con la etiqueta «procesada» y no se vuelve a guardar en la siguiente ejecución." },
  { key: "resumen", label: "Resumen semanal", detail: "El lunes aparece un borrador para la gestoría con la lista de la semana. Lo revisas y lo envías tú." },
  { key: "programacion", label: "Programación y avisos", detail: "Escenarios activos, intervalo dentro del plan gratuito y avisos de error de Make llegando a tu correo." },
  { key: "privacidad", label: "Privacidad", detail: "La carpeta se comparte solo con la gestoría y las cuentas de Google y Make tienen verificación en dos pasos." },
] as const;

export const VIDEO: VideoScript = {
  slug: "automatiza-administracion",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos tus facturas van a guardarse, nombrarse y apuntarse solas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el caso: Lumen, una consultoría remota de dos personas, inventada para el ejemplo."],
        [5500, "Las facturas de sus proveedores llegan por email, mezcladas con todo lo demás."],
        [10500, "Al terminar, cada factura acaba sola en su carpeta, con un nombre ordenado…"],
        [15500, "…apuntada en un registro, y el lunes hay un resumen listo para la gestoría."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Usaremos tres herramientas, todas con plan gratuito."],
        [3800, "Gmail, donde llegan las facturas."],
        [7000, "Google Drive, donde se guardan, con una hoja de cálculo como registro."],
        [11000, "Y Make, que une las dos y hace el trabajo repetitivo."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 17000,
      captions: [
        [0, "Antes de empezar, ten abiertas dos cuentas."],
        [3500, "Una de Google: te da Gmail y Drive, con 15 gigas gratis compartidos."],
        [8000, "Y una gratuita en Make. Tiene un límite de operaciones al mes, de sobra para esto."],
        [13000, "Activa la verificación en dos pasos en las dos: aquí van datos fiscales."],
      ],
    },
    {
      id: "carpetas",
      chapter: "preparacion",
      ms: 23000,
      checkpoint: "estructura",
      captions: [
        [0, "Primero, el sitio donde vivirá todo: una carpeta privada llamada Administración."],
        [5500, "Dentro, una carpeta por año para las facturas recibidas."],
        [9500, "Y una hoja de cálculo: el registro de facturas, con siete columnas."],
        [14500, "Importe y Revisado se quedan para la persona que revisa."],
        [19500, "Te toca: crea tu estructura."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "gmail-filtro",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "filtro",
      captions: [
        [0, "Ahora, que Gmail separe las facturas por ti."],
        [3500, "Configuración, Filtros, Crear un filtro."],
        [7000, "Buscamos los emails con un PDF adjunto que hablen de factura, invoice o recibo."],
        [12500, "Acción: aplicar la etiqueta «facturas», también a las que ya tienes."],
        [18000, "Te toca: crea tu filtro."],
      ],
    },
    {
      id: "make-escenario",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pasamos a Make. Crear un nuevo escenario."],
        [4000, "El primer módulo es el disparador: Gmail, vigilar emails."],
        [8500, "Conectamos la cuenta de Google. Según tu tipo de cuenta, Make puede pedirte pasos extra: sigue su guía."],
        [15000, "Y le decimos qué vigilar: lo que tenga la etiqueta facturas y aún no esté procesado."],
      ],
    },
    {
      id: "make-adjuntos",
      chapter: "workshop",
      ms: 21000,
      captions: [
        [0, "Un email puede traer varios adjuntos."],
        [3500, "Por eso añadimos un iterador: separa cada adjunto en un paquete."],
        [9000, "Y entre medias, un filtro: solo pasan los que son PDF."],
        [14500, "Así las firmas y los logos de los emails no llenan tu carpeta."],
      ],
    },
    {
      id: "make-drive",
      chapter: "workshop",
      ms: 25000,
      checkpoint: "flujo",
      captions: [
        [0, "Tercer módulo: Google Drive, subir un archivo."],
        [4000, "Carpeta: Administración, Facturas recibidas 2026."],
        [8000, "Y el nombre, montado con los datos del email: fecha, proveedor y archivo."],
        [14000, "Con la fecha delante, la carpeta se ordena sola por meses."],
        [19000, "Te toca: monta tu escenario hasta Drive."],
      ],
    },
    {
      id: "make-sheet",
      chapter: "workshop",
      ms: 21000,
      captions: [
        [0, "Cuarto módulo: añadir una fila al registro."],
        [3500, "Arrastramos cada dato a su columna: fecha, proveedor, asunto, archivo…"],
        [10000, "…y el enlace al PDF que acaba de subir Drive."],
        [14500, "Importe y Revisado, vacíos: los rellenarás tú al revisar."],
      ],
    },
    {
      id: "make-etiqueta",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "registro",
      captions: [
        [0, "Último módulo: marcar el email como procesado."],
        [4000, "Le añadimos la etiqueta «procesada», y así nunca se guarda dos veces."],
        [9000, "Ejecutar una vez, con un email de prueba."],
        [12500, "Cada módulo se marca en verde y muestra lo que ha hecho."],
        [18000, "Te toca: completa el registro y pruébalo."],
      ],
    },
    {
      id: "resumen",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "resumen",
      captions: [
        [0, "Segundo escenario: el resumen de los lunes."],
        [4000, "Programado a las nueve. Busca en el registro las filas de los últimos siete días."],
        [9500, "El agregador de texto las junta en una lista, una línea por factura."],
        [14500, "Y Gmail crea un borrador para la gestoría. Borrador, no envío: lo mandas tú."],
        [20000, "Te toca: monta tu resumen."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "programar",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Ahora, que funcione sin ti."],
        [3000, "Activamos el escenario y elegimos cada cuánto mira el correo."],
        [7500, "En el plan gratuito, como mínimo cada quince minutos. Cada hora ahorra operaciones."],
        [13000, "Y activamos los avisos de error: si algo falla, Make te escribe."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Vigilar toda la bandeja de entrada: las operaciones se acaban enseguida."],
        [8500, "Nombres sin fecha. A los tres meses nadie encuentra nada."],
        [13000, "Y la carpeta abierta a cualquiera con el enlace. Compártela solo con la gestoría."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 25000,
      captions: [
        [0, "Comprobación final: nos enviamos una factura de prueba."],
        [5000, "Gmail le pone la etiqueta facturas al llegar."],
        [9500, "Make la recoge en su siguiente vuelta…"],
        [13000, "…el PDF aparece en Drive con su nombre, y la fila en el registro."],
        [19000, "Y el email queda como procesado. Todo funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tus facturas se guardan, se nombran y se apuntan solas."],
        [5500, "Te llevas la plantilla con la estructura, los dos escenarios y el checklist."],
        [11000, "Siguiente challenge: crea tu sistema de gestión de una empresa remota."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "estructura",
      title: "Crea tu estructura en Drive",
      minutes: 4,
      steps: [
        "En drive.google.com crea la carpeta «Administración» y déjala privada.",
        "Dentro, crea «Facturas recibidas 2026» y una hoja de cálculo «Registro de facturas».",
        "En la primera fila de la hoja escribe las columnas: Fecha, Proveedor, Asunto, Archivo, Enlace, Importe, Revisado.",
      ],
      copy: { label: "Copiar estructura", text: STRUCTURE_TEMPLATE },
    },
    {
      id: "filtro",
      title: "Crea el filtro de Gmail",
      minutes: 3,
      steps: [
        "Gmail → Configuración → Ver todos los ajustes → Filtros y direcciones bloqueadas → Crear un filtro.",
        "Pega la búsqueda en «Contiene las palabras», pulsa «Crear filtro» y marca «Aplicar la etiqueta: facturas» (créala si no existe).",
        "Marca también «Aplicar el filtro a las conversaciones que coinciden». Crea otra etiqueta vacía: «procesada».",
      ],
      copy: { label: "Copiar búsqueda del filtro", text: GMAIL_QUERY },
    },
    {
      id: "flujo",
      title: "Monta el escenario hasta Drive",
      minutes: 10,
      steps: [
        "make.com → Create a new scenario → módulo Gmail «Watch emails». Conecta tu cuenta siguiendo la guía de Make.",
        "Criterio de búsqueda: label:facturas -label:procesada.",
        "Añade Gmail «Iterate attachments» y, en la línea entre módulos, un filtro: el nombre del archivo contiene .pdf.",
        "Añade Google Drive «Upload a file»: carpeta Facturas recibidas 2026 y el nombre con fecha, proveedor y archivo.",
      ],
      copy: { label: "Copiar búsqueda y nombre", text: `Búsqueda: ${WATCH_QUERY}\nNombre del archivo: ${FILE_NAME}` },
    },
    {
      id: "registro",
      title: "Completa el registro y pruébalo",
      minutes: 5,
      steps: [
        "Añade Google Sheets «Add a row» en tu hoja de registro y asigna cada dato a su columna (deja Importe y Revisado vacíos).",
        "Añade el módulo de Gmail que añade una etiqueta al email: «procesada».",
        "Envíate un email de prueba con un PDF, comprueba que tiene la etiqueta y pulsa «Run once». Revisa Drive, la hoja y la etiqueta.",
      ],
    },
    {
      id: "resumen",
      title: "Monta el resumen de los lunes",
      minutes: 5,
      steps: [
        "Nuevo escenario: Google Sheets «Search rows» en tu registro, con las filas de los últimos 7 días.",
        "Añade Tools → «Text aggregator»: una línea por fila con fecha, proveedor, archivo y enlace.",
        "Añade Gmail «Create a draft» para tu gestoría con este texto. Prográmalo los lunes a las 9:00.",
      ],
      copy: { label: "Copiar email de resumen", text: SUMMARY_EMAIL },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: ADMIN_TEMPLATE,
  filename: "plantilla-administracion-automatica.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tus facturas guardándose, nombrándose y apuntándose solas, con un resumen semanal para tu gestoría.",
  template: "Estructura de carpetas, filtro de Gmail y los dos escenarios de Make, módulo a módulo.",
  checklist: "Drive, filtro, guardado, registro, sin duplicados, resumen, programación y privacidad.",
};
