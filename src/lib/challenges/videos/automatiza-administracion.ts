import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 15 · Automatiza tu administración: facturas, emails y documentos
//  Versión PRO
//
//  El caso que se construye en pantalla: «Lumen Consultoría Remota, S.L.»,
//  una consultoría de dos socias en València que recibe unas 45 facturas de
//  proveedor al mes. Es inventada a propósito —no es un cliente ni una marca
//  real—, igual que sus proveedores, sus NIF y sus importes.
//
//  Lo que se construye: un filtro de Gmail; un escenario de Make que separa
//  los PDF, se los da a la API de Gemini con un esquema JSON, decide con un
//  router si la lectura es fiable, archiva el PDF en la carpeta de su
//  trimestre con un nombre ordenado y apunta una fila en el registro; y un
//  segundo escenario que deja cada lunes un borrador para la gestoría.
//
//  Herramientas, por orden: Gmail, Google Drive y Hojas de cálculo, Make y la
//  API de Gemini (Google AI Studio). Los descargables salen de
//  scripts/challenges/automatiza-administracion/build.py.
//
//  Fiscalidad: las cifras son ilustrativas y todo remite a la Agencia
//  Tributaria y a la gestoría. Nada de esto es asesoramiento.
// ══════════════════════════════════════════════════════════

export const GMAIL_QUERY = `has:attachment filename:pdf (factura OR invoice OR recibo OR fra OR "nº factura")`;

export const WATCH_QUERY = `label:facturas -label:procesada`;

export const CATEGORIES = [
  "Alquiler y coworking",
  "Software y SaaS",
  "Hosting y dominios",
  "Telefonía e internet",
  "Servicios profesionales",
  "Diseño y freelance",
  "Material de oficina",
  "Viajes y desplazamientos",
  "Formación",
  "Otros",
] as const;

/** Las columnas de la pestaña «Registro» (A–W), en el orden en que escribe Make. */
export const LOG_COLUMNS = [
  "Fecha factura",
  "Proveedor",
  "NIF proveedor",
  "Nº factura",
  "Concepto",
  "Categoría",
  "Base imponible",
  "Tipo IVA",
  "Cuota IVA",
  "Retención %",
  "Retención importe",
  "Total",
  "ISP",
  "Trimestre",
  "Descuadre",
  "Confianza IA",
  "Estado",
  "Archivo",
  "Enlace",
  "Recibida",
  "ID email",
  "Revisado",
  "Notas",
] as const;

export const SYSTEM_PROMPT = `Eres el asistente de administración de Lumen Consultoría Remota, S.L. (NIF B00000000).
Recibes UN documento PDF que ha llegado por email como posible factura de un proveedor.
Tu único trabajo es leerlo y devolver un JSON que cumpla el esquema. No escribas nada más.

Reglas:
1. Copia los datos tal como aparecen en el documento. Nunca inventes ni completes un dato que no esté: usa null.
2. Importes en euros, con punto decimal y dos decimales (1234.50), sin símbolo de moneda ni separador de miles.
3. Fechas en formato AAAA-MM-DD. Si el documento usa DD/MM/AAAA, conviértela.
4. es_factura = true solo si es una factura completa o simplificada (o una rectificativa). Proformas, presupuestos, albaranes, confirmaciones de pedido, recibos sin datos fiscales, newsletters y contratos: false.
5. NIF del proveedor sin espacios ni guiones, en mayúsculas. Si es de otro país de la UE, con el prefijo del NIF-IVA (IE…, DE…). Nunca devuelvas el NIF B00000000: ése es el cliente, no el proveedor.
6. Si hay varios tipos de IVA, una entrada por tipo en lineas_iva; base_imponible y cuota_iva son la suma de todas las líneas y tipo_iva es null.
7. Retención de IRPF: si la factura la aplica, retencion_porcentaje (p. ej. 15) y retencion_importe; si no, 0 y 0.
8. inversion_sujeto_pasivo = true si el documento dice «inversión del sujeto pasivo», «reverse charge», «autoliquidación» o es de un proveedor de la UE sin IVA repercutido.
9. total = el importe a pagar que figura en el documento.
10. categoria: elige UNA de esta lista: ${CATEGORIES.join(" | ")}.
11. alias_archivo: nombre comercial del proveedor en minúsculas, sin tildes ni eñes, palabras unidas por guiones, máximo 30 caracteres (p. ej. «coral-coworking»).
12. confianza: de 0 a 1. Baja de 0.85 si el PDF está escaneado, borroso o cortado, o si algún dato no cuadra.
13. avisos: lista corta de problemas (falta el NIF, la suma no cuadra, varios tipos de IVA, es una proforma…). Lista vacía si no hay ninguno.`;

/** El esquema, resumido: el completo está en prompt-extraccion-facturas.md. */
export const SCHEMA_FIELDS = `es_factura · tipo_documento · proveedor_nombre · proveedor_nif · numero_factura · fecha_factura · concepto · categoria · base_imponible · tipo_iva · cuota_iva · lineas_iva[] · retencion_porcentaje · retencion_importe · total · moneda · inversion_sujeto_pasivo · alias_archivo · confianza · avisos[]`;

export const API_URL = `/v1beta/models/gemini-4-hydrogen:generateContent`;

export const API_BODY = `{
  "systemInstruction": { "parts": [{ "text": "«prompt de sistema»" }] },
  "contents": [{
    "role": "user",
    "parts": [
      { "inlineData": { "mimeType": "application/pdf", "data": "{{base64(3.data)}}" } },
      { "text": "Extrae los datos de esta factura. Adjunto: {{3.fileName}}. Remitente: {{1.from.address}}." }
    ]
  }],
  "generationConfig": {
    "temperature": 0,
    "responseMimeType": "application/json",
    "responseJsonSchema": «esquema de prompt-extraccion-facturas.md»
  }
}`;

export const PARSE_PATH = `{{4.body.candidates[1].content.parts[1].text}}`;

export const ROUTER_RULES = `Ruta «Lista» (todas):
  5. es_factura                                  = true
  5. confianza                                   ≥ 0.85
  length(5.lineas_iva)                           ≤ 1
  abs(5.base_imponible + 5.cuota_iva
      − 5.retencion_importe − 5.total)           ≤ 0.02
  5. proveedor_nif                               ≠ B00000000 (tu NIF)
Ruta «REVISAR»: fallback (todo lo demás).`;

export const FILE_NAME = `{{5.fecha_factura}}_{{5.alias_archivo}}_{{replace(5.numero_factura; "/[^A-Za-z0-9-]+/g"; "-")}}_{{formatNumber(5.total; 2; "."; "")}}EUR.pdf`;

export const FOLDER_SWITCH = `{{switch(formatDate(parseDate(5.fecha_factura; "YYYY-MM-DD"); "Q"); 1; "ID_CARPETA_T1"; 2; "ID_CARPETA_T2"; 3; "ID_CARPETA_T3"; "ID_CARPETA_T4")}}`;

export const QUARTER_FORMULA = `{{substring(5.fecha_factura; 0; 4)}}-T{{formatDate(parseDate(5.fecha_factura; "YYYY-MM-DD"); "Q")}}`;

export const GAP_FORMULA = `{{5.base_imponible + 5.cuota_iva - 5.retencion_importe - 5.total}}`;

export const STRUCTURE_TEMPLATE = `Google Drive
└── Administración (privada; compartida solo con la gestoría, como Lector)
    ├── Facturas recibidas 2026
    │   ├── 2026-T1 · 2026-T2 · 2026-T3 · 2026-T4
    │   └── _Revisar
    ├── Facturas emitidas 2026 (las genera tu software de facturación)
    └── registro-facturas-lumen-2026 (Hoja de cálculo de Google)

Nombre de cada PDF:
AAAA-MM-DD_alias-proveedor_NUMERO_TOTALEUR.pdf
2026-12-02_papeleria-ondas_PO-5602_62.92EUR.pdf`;

export const SUMMARY_EMAIL = `Para: tu gestoría
Asunto: Facturas recibidas · semana {{formatDate(now; "WW")}} · Lumen

Hola,

Estas son las facturas de proveedor recibidas esta semana. Están en la
carpeta compartida «Facturas recibidas 2026», en la subcarpeta del trimestre.

{{2.text}}

Total de la semana: {{formatNumber(3.result; 2; ","; ".")}} €

Cualquier cosa que no cuadre, dínoslo y lo miramos.

Gracias,
Nerea · Lumen Consultoría Remota`;

export const ADMIN_TEMPLATE = `# Sistema PRO · Facturas recibidas en piloto automático (45 MIN CHALLENGE)

Caso de ejemplo ficticio: Lumen Consultoría Remota, S.L. (NIF B00000000), 2 socias,
~45 facturas de proveedor al mes. Cambia nombres, NIF y carpetas por los tuyos.

El sistema: Gmail etiqueta → Make recoge → Gemini lee el PDF y devuelve JSON →
un router decide si la lectura es fiable → Drive archiva por trimestre → Sheets
registra y comprueba → cada lunes, borrador para la gestoría. Una persona da el
visto bueno. Nada se paga ni se envía solo.

## 0 · Cuentas (enlaces de alta)
- Google: https://accounts.google.com/signup · activa la verificación en dos pasos.
- Make: https://www.make.com/en/register · plan Free (1.000 créditos/mes, intervalo mínimo 15 min).
- Google AI Studio (API de Gemini): https://aistudio.google.com/apikey
  → crea la clave y ACTIVA LA FACTURACIÓN antes de usar facturas reales: en el nivel
  gratuito el contenido puede usarse para mejorar los productos de Google.

## 1 · Estructura en Google Drive
${STRUCTURE_TEMPLATE}

Anota el ID de cada carpeta de trimestre (lo que va después de /folders/ en la URL).

## 2 · Registro (registro-facturas-lumen-2026.xlsx → Hojas de cálculo de Google)
Pestañas: Instrucciones · Dashboard · Supuestos · Registro · Control · Resumen trimestral ·
Por categoría · Ahorro y escenarios.
Columnas de «Registro» (Make escribe A–U, tú V–W):
${LOG_COLUMNS.map((c, i) => `${String.fromCharCode(65 + i)} ${c}`).join(" · ")}
Configuración regional de la hoja: España (Archivo › Configuración).

## 3 · Filtro de Gmail
Configuración › Ver todos los ajustes › Filtros y direcciones bloqueadas › Crear un filtro
«Contiene las palabras»:

    ${GMAIL_QUERY}

Acciones: Aplicar la etiqueta «facturas» · No enviarlo nunca a Spam ·
Aplicar el filtro a las conversaciones que coinciden. Crea también la etiqueta «procesada».

## 4 · Prompt de sistema (pégalo en AI Studio y en el cuerpo de la llamada)
\`\`\`text
${SYSTEM_PROMPT}
\`\`\`
Campos del esquema JSON: ${SCHEMA_FIELDS}
(El esquema completo, listo para pegar, está en prompt-extraccion-facturas.md.)

Prueba en AI Studio: System instructions = prompt · Structured output = esquema ·
Temperatura 0 · arrastra prueba-02-factura-con-retencion.pdf.
Debe devolver: base 400.00 · cuota 84.00 · retención 15 % / 60.00 · total 424.00.

## 5 · Escenario A · «Facturas · leer y archivar» (Make)
1. Gmail › Watch emails — Filter type: Gmail filter · Query: ${WATCH_QUERY} · Limit 10 · Mark as read: No
2. Gmail › List email attachments and media — Message ID {{1.id}} · Attachments · Return file data: Yes
3. Flow Control › Iterator — un paquete por adjunto
   Filtro «Solo PDF»: MIME type = application/pdf
4. Google Gemini AI › Make an API call — POST ${API_URL}
\`\`\`json
${API_BODY}
\`\`\`
5. JSON › Parse JSON — JSON string: ${PARSE_PATH}
   (los arrays de Make empiezan en 1) · Data structure: «Generate» con una respuesta de ejemplo
6. Router
\`\`\`text
${ROUTER_RULES}
\`\`\`
7a. Google Drive › Upload a file — Folder ID:
    ${FOLDER_SWITCH}
    File name: ${FILE_NAME}
    Data: {{3.data}}
8a. Google Sheets › Add a row — hoja «Registro», columnas A–U:
    Trimestre: ${QUARTER_FORMULA}
    Descuadre: ${GAP_FORMULA}
    ISP: {{if(5.inversion_sujeto_pasivo; "Sí"; "No")}} · Estado: Lista · Enlace: webViewLink del 7a
7b/8b. Ruta REVISAR: igual, carpeta _Revisar, Estado «REVISAR», Notas = {{join(5.avisos; " · ")}}
9. Gmail › Update email labels — añade «procesada» AL FINAL DE LAS DOS RUTAS

Programación: Weekdays (Mon-Fri) a las 13:00 (~22 ejecuciones/mes).
Scenario settings › Allow storing of incomplete executions: Sí.
Módulo 4 › Add error handler › Break (3 reintentos, cada 15 min).

## 6 · Escenario B · «Resumen para la gestoría» (Make)
1. Google Sheets › Search rows — Recibida ≥ {{formatDate(addDays(now; -7); "YYYY-MM-DD")}}
2. Tools › Text aggregator — {{Fecha}} · {{Proveedor}} · {{Nº}} · {{Total}} € · {{Estado}} · {{Enlace}}
3. Tools › Numeric aggregator — SUM(Total)
4. Gmail › Create a draft email (borrador, no envío)
\`\`\`text
${SUMMARY_EMAIL}
\`\`\`
Programación: Weekly · lunes · 09:00.

## 7 · Rutinas
- Lunes (10 min): pestaña Control a cero → Revisado = Sí → envías tú el borrador.
- Día 1 de cada mes (15 min): busca en Gmail lo que se escapó:
  has:attachment filename:pdf -label:facturas newer_than:31d
- Cierre de trimestre (30 min): Resumen trimestral + Por categoría + enlace a la carpeta del trimestre.
- Cada 6 meses: reautoriza la conexión de Gmail si es una cuenta @gmail.com personal.

## 8 · Errores típicos
- La IA no «ve» el PDF → Return file data = Yes y base64() sobre la pastilla Data del iterador.
- Parse JSON falla → candidates[1]…parts[1] (índice 1, no 0).
- Duplicados → etiqueta «procesada» al final de AMBAS rutas.
- Créditos agotados → nada de 15 minutos: hora fija en días laborables.
- IVA 0 % de un proveedor de la UE marcado como error → es inversión del sujeto pasivo (regla 8).
- Carpeta con «cualquiera con el enlace» → compártela solo con la gestoría.

## 9 · Privacidad y fiscalidad
- Las facturas tienen datos personales: Make y Google son encargados del tratamiento
  (acepta sus DPA). Verificación en dos pasos. Acceso mínimo.
- El PDF original es el documento; la hoja es solo un índice.
- Las facturas que EMITES deben salir de un software adaptado a VERI*FACTU. La fecha de
  obligatoriedad se ha aplazado varias veces: consúltala en sede.agenciatributaria.gob.es.
- Cifras orientativas. Tipos de IVA, retenciones (modelo 111), ISP (y modelo 349) y plazos:
  confírmalos con tu gestoría. Esto no es asesoramiento fiscal.
`;

export const CHECKLIST = [
  { key: "cuentas", label: "Cuentas y seguridad", detail: "Google y Make con verificación en dos pasos; clave de Gemini creada en AI Studio con la facturación activada antes de usar facturas reales." },
  { key: "estructura", label: "Drive por trimestres", detail: "Administración › Facturas recibidas 2026 › 2026-T1…T4 y _Revisar, privada y compartida solo con la gestoría como Lector." },
  { key: "registro", label: "Registro importado", detail: "El .xlsx abierto como Hoja de cálculo de Google, configuración regional España, pestañas sin renombrar y filas de ejemplo borradas tras la prueba." },
  { key: "filtro", label: "Filtro de Gmail", detail: "La búsqueda etiqueta «facturas» las 5 facturas de prueba al llegar; existe la etiqueta vacía «procesada»." },
  { key: "prompt", label: "Prompt validado", detail: "En AI Studio, con salida estructurada y temperatura 0, las 5 facturas de prueba devuelven lo esperado (apartado 5 del prompt)." },
  { key: "router", label: "Router con control", detail: "Ruta Lista solo si es factura, confianza ≥ 0,85, un tipo de IVA y descuadre ≤ 0,02 €; la ruta REVISAR es fallback." },
  { key: "archivo", label: "Nombre y carpeta", detail: "Cada PDF acaba en la carpeta de su trimestre como AAAA-MM-DD_proveedor_numero_totalEUR.pdf y el enlace de la fila lo abre." },
  { key: "duplicados", label: "Sin duplicados", detail: "Las dos rutas terminan con «procesada»; una segunda ejecución no crea filas nuevas y Control › Posibles duplicados = 0." },
  { key: "programacion", label: "Programación y errores", detail: "Escenario A en días laborables a hora fija, ejecuciones incompletas activadas y gestor Break en el módulo de IA." },
  { key: "resumen", label: "Resumen semanal", detail: "El lunes aparece un borrador para la gestoría con la lista y el total de la semana. Lo envía una persona tras ver Control a cero." },
] as const;

export const VIDEO: VideoScript = {
  slug: "automatiza-administracion",
  scenes: [
    // ── El objetivo ─────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "En 45 minutos tus facturas se van a leer, guardar y apuntar solas, con IA."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Este es el resultado. Llega una factura por email."],
        [4500, "La IA la lee: proveedor, NIF, base, IVA, retención y total."],
        [10000, "El PDF se guarda en la carpeta de su trimestre, con un nombre que se ordena solo."],
        [15500, "Y aparece una fila en el registro, comprobada: si la suma no cuadra, se marca para revisar."],
        [20500, "Tú solo das el visto bueno."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El caso de ejemplo es Lumen, una consultoría remota de dos socias. Es inventada."],
        [5500, "Recibe unas cuarenta y cinco facturas al mes, de ocho proveedores."],
        [10500, "Hay de todo: con retención, de Irlanda sin IVA, tickets escaneados."],
        [15500, "Hoy le cuesta cuatro horas y media al mes. Al terminar, unos cuarenta y cinco minutos."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "comparativa",
      chapter: "preparacion",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4500, "Orquestar: Make, Zapier o n8n. Gana Make: router, iteradores y mil créditos gratis al mes."],
        [12000, "Leer la factura: Gemini, OpenAI o Mindee. Gana Gemini: lee el PDF entero y responde con un esquema JSON."],
        [20000, "Y para archivar y registrar, Drive y Hojas de cálculo de Google: gratis, y tu gestoría ya los usa."],
      ],
    },
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Abre estas páginas. Los enlaces exactos están debajo del vídeo."],
        [4500, "Tu cuenta de Google, con la verificación en dos pasos activada."],
        [9000, "Make, en make.com: el plan gratuito basta para empezar."],
        [13500, "Google AI Studio: crea una clave de API y activa la facturación."],
        [19000, "Con facturas reales, nada de nivel gratuito: ahí Google puede usar el contenido para mejorar sus productos."],
      ],
    },
    {
      id: "descargas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Descarga el kit del challenge: cinco archivos."],
        [4000, "El registro en Excel, con las fórmulas de control ya hechas."],
        [8500, "Cinco facturas de prueba en PDF, el prompt con su esquema, el procedimiento paso a paso…"],
        [15000, "…y el kit para tu gestoría, con los emails y el calendario."],
        [19000, "Todo con datos ficticios: prueba con ellos antes que con facturas reales."],
      ],
    },
    {
      id: "estructura",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "estructura",
      captions: [
        [0, "Primero, Drive. Una carpeta privada: Administración."],
        [4500, "Dentro, Facturas recibidas 2026, con una subcarpeta por trimestre y otra para revisar."],
        [10500, "Subimos el registro y lo abrimos como hoja de cálculo de Google."],
        [15500, "Mira las columnas: en azul, lo que escribirá Make; en amarillo, lo que haces tú."],
        [21500, "Te toca: crea tu estructura."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "gmail-filtro",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "filtro",
      captions: [
        [0, "Ahora, que Gmail separe las facturas por ti."],
        [3500, "Configuración, Filtros, Crear un filtro."],
        [7000, "Buscamos correos con PDF que digan factura, invoice, recibo o número de factura."],
        [13000, "Acción: etiqueta facturas, nunca a spam, y aplicarlo también a lo que ya tienes."],
        [19500, "Te toca: crea tu filtro y la etiqueta procesada."],
      ],
    },
    {
      id: "ai-studio",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "prompt",
      captions: [
        [0, "Antes de automatizar, probamos la IA a mano, en AI Studio."],
        [4500, "Pegamos el prompt de sistema: trece reglas, como leer la retención o detectar una proforma."],
        [10500, "Activamos la salida estructurada con el esquema, y temperatura cero."],
        [15500, "Arrastramos la factura de prueba con retención… y devuelve el JSON."],
        [21500, "Base cuatrocientos, retención sesenta, total cuatrocientos veinticuatro. Te toca."],
      ],
    },
    {
      id: "make-trigger",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pasamos a Make. Nuevo escenario."],
        [3500, "Primer módulo: Gmail, Watch emails."],
        [7500, "Filtro de Gmail: con la etiqueta facturas y sin la etiqueta procesada."],
        [13000, "Límite de diez correos por vuelta, y sin marcarlos como leídos."],
        [17500, "Si tu cuenta es de gmail.com, Make te pedirá reautorizarla cada seis meses."],
      ],
    },
    {
      id: "make-adjuntos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Segundo módulo: listar los adjuntos del correo, con sus datos."],
        [5000, "Un iterador los separa: un paquete por archivo."],
        [10000, "Y un filtro deja pasar solo los PDF."],
        [15000, "El logo de la firma y las imágenes se quedan fuera."],
      ],
    },
    {
      id: "make-gemini",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, la IA. Google Gemini AI, Make an API call."],
        [5000, "La ruta: el modelo y generateContent. Método POST."],
        [10000, "En el cuerpo van el PDF en base64, el prompt y el esquema."],
        [17000, "Truco: temperatura a cero. Para leer facturas no queremos creatividad."],
        [22000, "Ejecutamos una vez: la respuesta trae el JSON dentro de candidates."],
      ],
    },
    {
      id: "make-router",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "flujo",
      captions: [
        [0, "Parse JSON convierte esa respuesta en datos que puedes mapear."],
        [5000, "Ojo: en Make las listas empiezan en uno, no en cero."],
        [9500, "Después, un router con dos rutas."],
        [13000, "Lista: es factura, confianza alta, un solo tipo de IVA y la suma cuadra."],
        [19000, "Si no, ruta Revisar. Nada dudoso entra en el registro como si estuviera bien."],
        [22500, "Te toca: monta el escenario hasta el router."],
      ],
    },
    {
      id: "make-drive",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ruta Lista. Google Drive, subir un archivo."],
        [4000, "La carpeta se elige sola según el trimestre de la factura."],
        [9500, "Y el nombre se monta con fecha, proveedor, número y total."],
        [16000, "Así la carpeta queda en orden y cualquier factura se encuentra buscando."],
      ],
    },
    {
      id: "make-sheet",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "registro",
      captions: [
        [0, "Google Sheets, añadir una fila al registro."],
        [4000, "Cada dato del JSON a su columna: proveedor, NIF, base, IVA, retención, total…"],
        [11500, "…y el trimestre, el descuadre y el enlace al PDF."],
        [16500, "Al final de cada ruta, Gmail añade la etiqueta procesada. Así nada se guarda dos veces."],
        [22000, "Te toca: completa las dos rutas."],
      ],
    },
    {
      id: "resumen",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "resumen",
      captions: [
        [0, "Segundo escenario: el resumen de los lunes para la gestoría."],
        [4500, "Busca las filas de los últimos siete días y las junta en una lista."],
        [10000, "Suma el total de la semana."],
        [13500, "Y crea un borrador. Borrador, no envío: lo mandas tú después de mirar el control."],
        [18500, "Te toca: monta el resumen."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "programar",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "programa",
      captions: [
        [0, "Ahora, que funcione sin ti y sin gastar de más."],
        [3500, "Cada quince minutos son unas dos mil ochocientas comprobaciones al mes. No caben en el plan gratuito."],
        [10000, "De lunes a viernes a una hora fija: veintidós. Te sobra plan."],
        [15000, "Y un gestor de errores en la IA: si la API falla, la ejecución se guarda y se reintenta."],
        [20000, "Te toca: programa y activa."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre, con su arreglo."],
        [3500, "Usar el nivel gratuito de la API con facturas reales. Activa la facturación."],
        [9000, "Facturas duplicadas: falta la etiqueta procesada al final de alguna ruta."],
        [14500, "Marcar como error una factura de Irlanda sin IVA. Es inversión del sujeto pasivo."],
        [20000, "Y compartir la carpeta con cualquiera que tenga el enlace. Solo con la gestoría."],
      ],
    },
    {
      id: "control",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cada lunes, diez minutos en la pestaña Control."],
        [4000, "Pendientes de visto bueno, en estado revisar, descuadres, duplicados y proveedores nuevos."],
        [11000, "Cuando todo está a cero, el semáforo dice listo."],
        [15000, "Y ojo con las facturas que emites: deben salir de un software adaptado a Verifactu."],
        [20000, "Consulta la fecha vigente en la Agencia Tributaria y confírmala con tu gestoría."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 28000,
      captions: [
        [0, "Prueba final: nos enviamos las cinco facturas de prueba."],
        [5000, "Gmail las etiqueta al llegar. Ejecutamos el escenario."],
        [9500, "Tres van por la ruta Lista: la normal, la de retención y la intracomunitaria."],
        [16000, "La de dos tipos de IVA y la proforma van a Revisar. Justo lo que queríamos."],
        [22500, "Cinco correos procesados. Ninguno duplicado."],
      ],
    },
    {
      id: "dashboard",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Y así se ve el trimestre."],
        [4000, "Base, IVA soportado, retenciones del modelo 111 y las facturas de la Unión Europea sin IVA."],
        [11000, "El gasto por categoría, listo para la reunión con tu gestoría."],
        [16000, "Cifras orientativas: el tratamiento fiscal lo confirma un profesional."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tus facturas se leen, se guardan y se apuntan solas."],
        [5500, "Te llevas el registro, las facturas de prueba, el prompt, el procedimiento y el kit para tu gestoría."],
        [11000, "Siguiente challenge: crea el sistema de gestión de tu empresa remota."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "estructura",
      title: "Crea la estructura en Drive e importa el registro",
      minutes: 5,
      steps: [
        "drive.google.com › Nuevo › Carpeta: «Administración». Compartir › Acceso general: Restringido.",
        "Dentro: «Facturas recibidas 2026» y, dentro de ésta, «2026-T1», «2026-T2», «2026-T3», «2026-T4» y «_Revisar».",
        "Abre cada carpeta de trimestre y copia su ID (lo que va tras /folders/ en la URL) en un bloc de notas.",
        "Sube registro-facturas-lumen-2026.xlsx a «Administración» › ábrelo › Archivo › Guardar como Hojas de cálculo de Google.",
        "Archivo › Configuración › Configuración regional: España. En «Supuestos», pon tu empresa, tu NIF y el email de tu gestoría.",
      ],
      copy: { label: "Copiar estructura", text: STRUCTURE_TEMPLATE },
    },
    {
      id: "filtro",
      title: "Crea el filtro de Gmail",
      minutes: 3,
      steps: [
        "Gmail › rueda › Ver todos los ajustes › Filtros y direcciones bloqueadas › Crear un filtro.",
        "Pega la búsqueda en «Contiene las palabras» y pulsa «Crear filtro».",
        "Marca «Aplicar la etiqueta» › Nueva etiqueta: facturas · «No enviarlo nunca a Spam» · «Aplicar el filtro a las conversaciones que coinciden».",
        "Crea otra etiqueta vacía: «procesada» (barra lateral › Etiquetas › ＋).",
      ],
      copy: { label: "Copiar búsqueda del filtro", text: GMAIL_QUERY },
    },
    {
      id: "prompt",
      title: "Valida el prompt en AI Studio",
      minutes: 5,
      steps: [
        "aistudio.google.com/apikey › Create API key. Antes de usar facturas reales: activa la facturación del proyecto.",
        "AI Studio › Chat nuevo › System instructions: pega el prompt.",
        "Panel derecho: Structured output › Edit › pega el esquema de prompt-extraccion-facturas.md · Temperature: 0.",
        "Arrastra prueba-02-factura-con-retencion.pdf y escribe «Extrae los datos de esta factura».",
        "Comprueba: base 400.00, cuota 84.00, retención 60.00, total 424.00. Repite con prueba-05-proforma.pdf: es_factura = false.",
      ],
      copy: { label: "Copiar prompt de sistema", text: SYSTEM_PROMPT },
    },
    {
      id: "flujo",
      title: "Monta el escenario A hasta el router",
      minutes: 9,
      steps: [
        "make.com › Scenarios › Create a new scenario › ＋ › Gmail › Watch emails. Conecta tu cuenta. Filter type: Gmail filter · Query: label:facturas -label:procesada · Limit: 10.",
        "＋ Gmail › List email attachments and media · Message ID: 1. ID · Include: Attachments · Return file data: Yes.",
        "＋ Flow Control › Iterator · Array: los adjuntos del módulo 2. Clic en la línea › Set up a filter: MIME type · Equal to · application/pdf.",
        "＋ Google Gemini AI › Make an API call (conexión: tu clave de AI Studio) · URL: la ruta de abajo · Method: POST · Body: el JSON del archivo del prompt.",
        "＋ JSON › Parse JSON · JSON string: la ruta de la respuesta · Data structure › Generate con una respuesta esperada. ＋ Router con dos rutas: Lista (filtro) y REVISAR (fallback).",
      ],
      copy: { label: "Copiar ruta, cuerpo y reglas", text: `URL: ${API_URL}\n\nBody:\n${API_BODY}\n\nParse JSON: ${PARSE_PATH}\n\n${ROUTER_RULES}` },
    },
    {
      id: "registro",
      title: "Completa las rutas: Drive, registro y etiqueta",
      minutes: 7,
      steps: [
        "Ruta Lista › Google Drive › Upload a file · Folder ID: Map › pega el switch con los ID de tus carpetas · File name: la fórmula · Data: 3. Data.",
        "› Google Sheets › Add a row · tu registro · hoja «Registro» · Table contains headers: Yes · mapea A–U (Estado: Lista).",
        "› Gmail › Update email labels · Message ID: 1. ID · añade «procesada».",
        "Ruta REVISAR: clona los tres módulos (clic derecho › Clone) y cambia carpeta a _Revisar, Estado a «REVISAR» y Notas a join(5.avisos; \" · \").",
        "Envíate prueba-01 y prueba-05, comprueba que tienen la etiqueta y pulsa Run once. Revisa Drive, la hoja y la etiqueta.",
      ],
      copy: { label: "Copiar fórmulas de Make", text: `Folder ID:\n${FOLDER_SWITCH}\n\nFile name:\n${FILE_NAME}\n\nTrimestre:\n${QUARTER_FORMULA}\n\nDescuadre:\n${GAP_FORMULA}\n\nISP:\n{{if(5.inversion_sujeto_pasivo; "Sí"; "No")}}` },
    },
    {
      id: "resumen",
      title: "Monta el resumen de los lunes",
      minutes: 5,
      steps: [
        "Nuevo escenario › Google Sheets › Search rows · hoja «Registro» · filtro: Recibida ≥ {{formatDate(addDays(now; -7); \"YYYY-MM-DD\")}}.",
        "＋ Tools › Text aggregator: una línea por fila (fecha · proveedor · nº · total · estado · enlace).",
        "＋ Tools › Numeric aggregator · Function: SUM · Value: Total.",
        "＋ Gmail › Create a draft email · Para: tu gestoría · pega el texto. Schedule: Weekly · Monday · 09:00.",
      ],
      copy: { label: "Copiar email de resumen", text: SUMMARY_EMAIL },
    },
    {
      id: "programa",
      title: "Programa, protege y activa",
      minutes: 3,
      steps: [
        "Escenario A › reloj del primer módulo › Run scenario: Weekdays (Mon-Fri) · 13:00.",
        "Scenario settings (engranaje) › Allow storing of incomplete executions: Yes.",
        "Clic derecho en el módulo de Gemini › Add error handler › Break · Number of attempts: 3 · Interval: 15 min.",
        "Activa los dos escenarios (interruptor ON) y apunta en tu calendario la revisión de los lunes.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Sistema PRO de facturas recibidas: escenarios, prompt y fórmulas",
  template: ADMIN_TEMPLATE,
  filename: "sistema-facturas-recibidas-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tus facturas de proveedor leídas por IA, archivadas por trimestre y apuntadas en un registro que se comprueba solo, con un borrador semanal para tu gestoría.",
  template: "Registro .xlsx con control y resumen trimestral, 5 facturas de prueba, prompt + esquema JSON, SOP de los dos escenarios de Make y kit de emails para la gestoría.",
  checklist: "Cuentas, Drive por trimestres, registro, filtro, prompt validado, router, nombres, duplicados, programación y resumen semanal.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Orquestar el flujo: vigilar el correo, separar los PDF, decidir y archivar",
      pick: {
        name: "Make",
        signup: "https://www.make.com/en/register",
        why: "Router, iteradores, filtros entre módulos y gestores de error en un lienzo visual.",
        plan: "Free: 1.000 créditos/mes e intervalo mínimo de 15 min (de sobra con ejecución diaria). Core: 10.000 créditos, desde 9 $/mes en pago anual.",
        deal: {
          text: "Startup Program: plan Teams gratis hasta 6 meses y después 50 % en cualquier plan 3 meses, para empresas nuevas en Make con financiación de hasta 5 M$ (no agencias de automatización).",
          url: "https://www.make.com/en/startup-program",
        },
      },
      reason:
        "Con Make el escenario entero (iterador, router con dos rutas, llamada a Gemini y reintentos) cabe en el plan gratuito. En Zapier el plan Free solo permite zaps de dos pasos, y n8n Cloud no tiene plan gratuito: la versión gratuita hay que alojarla y mantenerla tú.",
      alternatives: [
        {
          name: "Zapier",
          signup: "https://zapier.com/sign-up",
          why: "La más fácil de empezar y con más integraciones listas.",
          plan: "Free: 100 tareas/mes, zaps de 2 pasos, cada 15 min. Professional desde 19,99 $/mes en pago anual; prueba de 14 días.",
        },
        {
          name: "n8n",
          signup: "https://app.n8n.cloud/register",
          why: "Código abierto: puedes alojarlo en tu servidor y no pagar por ejecución.",
          plan: "Cloud Starter: 20 €/mes en pago anual (2.500 ejecuciones). Community autoalojada: gratis, pero el servidor y el mantenimiento son tuyos.",
          deal: { text: "Startup Plan: 50 % de descuento en el plan Business para empresas de menos de 20 personas.", url: "https://n8n.io/pricing/startup-plan/" },
        },
      ],
    },
    {
      job: "Leer cada factura y devolver sus datos en JSON",
      pick: {
        name: "API de Gemini (Google AI Studio)",
        signup: "https://aistudio.google.com/apikey",
        why: "Lee el PDF completo (texto y escaneos) y responde ajustándose a un esquema JSON.",
        plan: "Nivel gratuito solo para pruebas con datos ficticios. Nivel de pago por uso: gemini-4-hydrogen a 1,50 $ / 7,50 $ por millón de tokens de entrada / salida (del orden de medio céntimo por factura, estimado).",
      },
      reason:
        "Acepta el PDF directamente en la llamada (sin OCR previo), tiene salida estructurada con esquema y módulo propio en Make. OpenAI es igual de capaz pero no tiene nivel gratuito para probar; Mindee está especializado en facturas pero cuesta desde 44 al mes y su modelo no conoce reglas españolas como la retención o la inversión del sujeto pasivo.",
      alternatives: [
        {
          name: "API de OpenAI",
          signup: "https://platform.openai.com/signup",
          why: "Structured Outputs muy fiable y entrada de archivos PDF.",
          plan: "Pago por uso, sin cuota mensual: precio por millón de tokens según el modelo (openai.com/api/pricing).",
        },
        {
          name: "Mindee",
          signup: "https://app.mindee.com/signup",
          why: "API de OCR especializada en facturas y recibos, sin escribir prompts.",
          plan: "Sin plan gratuito: prueba de 14 días; Starter desde 44 al mes (6.000 créditos).",
        },
      ],
    },
    {
      job: "Archivar los PDF y llevar el registro",
      pick: {
        name: "Google Drive + Hojas de cálculo",
        signup: "https://accounts.google.com/signup",
        why: "Carpetas compartibles con la gestoría y una hoja con fórmulas que Make rellena.",
        plan: "Gratis con una cuenta de Google (15 GB compartidos). Con dominio propio: Google Workspace Business Starter, 6,80 €/usuario/mes, prueba de 14 días.",
      },
      reason:
        "Make tiene módulos nativos para los dos, la gestoría los abre sin instalar nada, y la hoja admite las fórmulas de control (SUMIFS, COUNTIFS, SUMPRODUCT) del registro. Airtable y Notion son mejores bases de datos, pero sus planes gratuitos limitan registros o el tamaño de los adjuntos, y la gestoría casi nunca trabaja en ellos.",
      alternatives: [
        {
          name: "Airtable",
          signup: "https://airtable.com/signup",
          why: "Base de datos con vistas, formularios y adjuntos en cada registro.",
          plan: "Free con límite de registros y adjuntos por base. Team: 20 $/usuario/mes en pago anual.",
        },
        {
          name: "Notion",
          signup: "https://www.notion.com/signup",
          why: "Base de datos y documentación del proceso en el mismo sitio.",
          plan: "Free (archivos de hasta 5 MB, 512 MB en total). Plus: 9,50 €/asiento/mes.",
        },
      ],
    },
  ],
  files: [
    {
      file: "registro-facturas-lumen-2026.xlsx",
      label: "Registro de facturas con control y resumen trimestral (.xlsx)",
      description:
        "8 pestañas: Dashboard, Supuestos (umbrales, categorías con cuenta PGC orientativa y proveedores), Registro (23 columnas con validaciones), Control (9 comprobaciones y semáforo), Resumen trimestral (base, IVA soportado, ISP, retenciones), Por categoría y Ahorro y escenarios. Con 30 facturas de ejemplo. Súbelo a Drive y guárdalo como Hoja de cálculo de Google.",
    },
    {
      file: "facturas-de-prueba.zip",
      label: "5 facturas de prueba en PDF",
      description:
        "Normal, con retención de IRPF, intracomunitaria (inversión del sujeto pasivo), con dos tipos de IVA y una proforma. Envíatelas por email para probar el filtro, el prompt y el router sin tocar facturas reales. Incluye LEEME con el resultado esperado.",
    },
    {
      file: "prompt-extraccion-facturas.md",
      label: "Prompt, esquema JSON y llamada a Gemini",
      description:
        "Prompt de sistema de 13 reglas, esquema JSON completo, cuerpo listo para el módulo Make an API call, ruta de Parse JSON, condiciones del router y la respuesta esperada para cada PDF de prueba.",
    },
    {
      file: "sop-administracion-automatica.pdf",
      label: "SOP: los dos escenarios de Make, módulo a módulo",
      description:
        "Procedimiento de 5 páginas: arquitectura, estructura de Drive, filtro de Gmail, configuración de cada módulo, fórmulas, mapeo de las 23 columnas, programación y consumo de créditos, rutinas, errores típicos y privacidad.",
    },
    {
      file: "kit-gestoria.docx",
      label: "Kit para trabajar con tu gestoría (.docx)",
      description:
        "Qué acordar con la gestoría, emails de resumen semanal, cierre de trimestre y petición de factura corregida, requisitos de una factura completa y calendario orientativo de cierres. Edítalo con tus datos.",
    },
  ],
  tricks: [
    {
      title: "Programa a hora fija, no cada 15 minutos",
      body: "Cada comprobación del disparador cuenta, aunque no haya correo: cada 15 minutos son unas 2.880 al mes y no caben en el plan Free. «Weekdays (Mon-Fri)» a las 13:00 son unas 22. Mide el consumo real en Make › Organización › Uso la primera semana.",
    },
    {
      title: "Valida el prompt en AI Studio antes de tocar Make",
      body: "Cada prueba en Make gasta créditos y te obliga a enviar correos. En AI Studio, con el mismo prompt, el mismo esquema y temperatura 0, pruebas las cinco facturas en cinco minutos. Solo cuando las cinco dan lo esperado, pegas el prompt en el escenario.",
    },
    {
      title: "Nivel de pago para facturas reales",
      body: "En el nivel gratuito de la API de Gemini, Google indica que el contenido puede usarse para mejorar sus productos. Las facturas llevan datos personales: activa la facturación del proyecto (en la práctica, céntimos al mes con 45 facturas) y pon un límite de gasto en Google Cloud.",
    },
    {
      title: "Las listas de Make empiezan en 1",
      body: "La respuesta de Gemini está en candidates[1].content.parts[1].text, no en [0]. Y en Parse JSON pulsa «Generate» y pega una respuesta esperada del archivo del prompt: Make crea la estructura y ya puedes mapear cada campo sin ejecutar.",
    },
    {
      title: "Cuenta @gmail.com: reautoriza cada 6 meses",
      body: "Google limita a seis meses el acceso de apps como Make a las cuentas personales de Gmail. Pon un recordatorio en tu calendario (Make › Connections › Reauthorize) o usa una cuenta de Google Workspace, que no tiene ese límite.",
    },
    {
      title: "Que nada se pierda cuando falla la API",
      body: "Scenario settings › «Allow storing of incomplete executions» y, en el módulo de Gemini, un gestor «Break» con 3 reintentos cada 15 minutos. Si la API devuelve un error, la factura queda en Incomplete executions y se reprocesa sola.",
    },
    {
      title: "Barrido mensual de lo que se escapa",
      body: "El día 1 busca en Gmail: has:attachment filename:pdf -label:facturas newer_than:31d. Lo que aparezca, etiquétalo a mano y mejora el filtro (por ejemplo, con from:(…) de los remitentes de «Supuestos»). Las facturas que el proveedor solo deja en su portal hay que descargarlas a mano.",
    },
    {
      title: "Una sola dirección para las facturas",
      body: "Pide a tus proveedores que envíen las facturas solo a facturas@tudominio (hay un email listo en el kit de la gestoría). Si lo vigilas como alias, el filtro de Gmail puede ser to:facturas@tudominio y deja de depender de las palabras del asunto.",
    },
  ],
};
