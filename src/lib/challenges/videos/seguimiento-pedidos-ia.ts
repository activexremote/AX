import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 53 · Asistente de IA para el «¿dónde está mi pedido?»:
//  seguimiento y entregas automáticas. Línea AI Automation · Avanzado.
//
//  El caso que se construye en pantalla: «Lienzo & Lino», tienda Shopify
//  INVENTADA de textil para el hogar (taller en Valencia) que envía con GLS,
//  SEUR, Correos, Correos Express y MRW. Clientes (Ana Beltrán, Rubén Prats,
//  Clara Vidal, Marc Soler, Lucía Rey), correos @correo.example, pedidos
//  #2471, #2488, #2455, #2502 y #2460, números de seguimiento e incidencias
//  INC-… son ficticios, los mismos que en los descargables
//  (scripts/challenges/seguimiento-pedidos-ia/build.py). Los dominios
//  lienzoylino.example y correo.example están reservados y no existen. Las
//  cifras de la tienda (450 pedidos al mes, 18 consultas «¿dónde está?» por
//  cada 100) son supuestos del ejemplo, no datos de mercado.
//
//  Arquitectura, en tres carriles de un mismo workflow de n8n:
//   1. Consulta: widget @n8n/chat en la página «Dónde está mi pedido» →
//      Chat Trigger → número de pedido + código postal (o email) → Admin
//      GraphQL API de Shopify 2026-10 (o REST v3 de WooCommerce) → comparación
//      en código → AfterShip Tracking API 2026-07 → estado normalizado y fecha
//      estimada → gpt-6-luna SOLO redacta a partir de los hechos (JSON
//      estricto) → registro en Google Sheets.
//   2. Proactivo: webhook de AfterShip → firma HMAC (aftership-hmac-sha256)
//      → 200 inmediato → deduplicado → reglas de retraso → plantilla fija por
//      correo y por WhatsApp (plantilla de utilidad aprobada, con opt-in) →
//      incidencia INC-… en la hoja y aviso al equipo.
//   3. Barrido diario (L–V 9:00): envíos «en camino» sin movimiento.
//
//  Datos comprobados el 4 de diciembre de 2026: AfterShip Tracking API
//  2026-07 (cabecera as-api-key, 9 tags, subtags, fechas estimadas courier /
//  aftership / custom, first y latest_estimated_delivery, límites por
//  endpoint, 120 días de datos), webhooks con aftership-hmac-sha256 y hasta 14
//  intentos; precios de AfterShip (Shopify App Store y su web), Ship24, n8n,
//  OpenAI y Anthropic; precios por mensaje de WhatsApp (Meta: utilidad de
//  pago también dentro de la ventana desde el 1 oct. 2026) y Graph API v26.0.
// ══════════════════════════════════════════════════════════

export const TIENDA = "lienzoylino.example";
export const SHOP = "lienzo-y-lino";
export const SHOPIFY_API = "2026-10";
export const AS_API = "2026-07";
export const MODEL = "gpt-6-luna";

export const PEDIDO_A = "2471"; // Ana Beltrán · GLS · en camino, fecha estimada desplazada
export const PEDIDO_B = "2488"; // Rubén Prats · SEUR · en reparto hoy
export const PEDIDO_C = "2455"; // Clara Vidal · Correos · intento fallido → lista para recoger
export const PEDIDO_D = "2502"; // Marc Soler · MRW · incidencia (dirección)
export const PEDIDO_E = "2460"; // Lucía Rey · Correos Express · entregado, «no lo tengo»
export const CP_A = "48005";
export const EMAIL_A = "ana.beltran@correo.example";
export const TRACK_A = "GLS-ES-58201937";

/** Supuestos del ejemplo (hoja «Coste» y «WISMO»). Importes en EUR. */
export const COST_EXAMPLE = {
  pedidos: 450,
  wismoAntes: 81,
  porCien: 18,
  iaLuna: 0.00012,
  iaTerra: 0.00117,
  execWebhooks: 2250,
  execBarrido: 210,
  execChat: 243,
  porConsulta: 0.024,
  humano: 1.8,
} as const;

export const PRUEBA_AFTERSHIP = `# 1) ¿Qué transportista es? (cambia la clave y el número)
curl -s -X POST "https://api.aftership.com/tracking/${AS_API}/couriers/detect" \\
  -H "as-api-key: TU_CLAVE" -H "Content-Type: application/json" \\
  -d '{"tracking_number":"TU_NUMERO_DE_SEGUIMIENTO"}'

# 2) Lee el seguimiento: tag, subtag, checkpoints y fechas estimadas
curl -s "https://api.aftership.com/tracking/${AS_API}/trackings?tracking_numbers=TU_NUMERO_DE_SEGUIMIENTO" \\
  -H "as-api-key: TU_CLAVE"`;

export const SECUENCIA_IDENTIFICAR = `1) ¿Dónde está mi pedido?                 → pide número y código postal, sin datos
2) Es el ${PEDIDO_A}                          → pide el código postal (o el email)
3) ${CP_A}                                → estado real del pedido ${PEDIDO_A}
4) Sesión nueva: pedido ${PEDIDO_A} + CP 28001 (ajeno) → «no encuentro un pedido con esos datos»
5) Tres códigos falsos seguidos           → bloqueo de 15 min y paso a una persona`;

export const HOJA_ENCABEZADOS = `Pestaña «Consultas» (fila 1, columnas A–L):
fecha	sesion	pedido	verificado	estado	transportista	fecha_estimada	retraso	respuesta	escalado	tokens	coste_usd

Pestaña «Avisos» (fila 1, columnas A–I):
fecha	event_id	pedido	tracking	regla	canal	plantilla	enviado	motivo_no_envio

Pestaña «Incidencias» (fila 1, columnas A–J):
fecha	referencia	pedido	tracking	transportista	tipo	detalle	responsable	estado	fecha_limite`;

export const PLANTILLA_WHATSAPP = `Nombre: aviso_retraso_envio   ·   Categoría: Utility   ·   Idioma: Spanish (es)

Hola {{1}}, te escribimos de Lienzo & Lino por tu pedido {{2}}.
El transportista ({{3}}) ha cambiado la fecha de entrega: ahora la prevé para el {{4}}.
No tienes que hacer nada. Si no te viene bien, responde a este mensaje y lo vemos.
Puedes seguirlo aquí: {{5}}

Ejemplos para la revisión: {{1}} Ana · {{2}} #2471 · {{3}} GLS · {{4}} miércoles 9 de diciembre · {{5}} https://lienzoylino.example/pages/seguimiento`;

export const PRUEBA_WEBHOOK = `# En n8n: importa n8n-simulador-webhooks-y-pruebas.json, pega tu
# secreto de webhook y la URL de producción del nodo «AfterShip · webhook».
# Lanza «Enviar eventos firmados»: manda 7 eventos de ejemplo con su firma.
# Esperado:
#  E1 InTransit, fecha desplazada         → aviso_retraso (correo + WhatsApp)
#  E2 OutForDelivery                       → sin aviso (AfterShip ya avisa)
#  E3 AttemptFail                          → aviso_intento
#  E4 AvailableForPickup                   → aviso_recogida
#  E5 Exception (dirección)                → INC-2502 + aviso al equipo
#  E6 = E1 repetido (mismo event_id)       → ignorado (deduplicado)
#  E7 firma falsa                          → 401 y nada más`;

export const GO_LIVE = `☐ Clave de AfterShip en una credencial Header Auth (as-api-key); ninguna clave en nodos ni prompts
☐ Tienda conectada en AfterShip y transportistas con slug correcto (couriers/detect)
☐ Verificación: número + CP o email, misma respuesta si no coincide, 3 fallos = 15 min
☐ Webhook con firma HMAC validada, 200 inmediato y deduplicado por event_id
☐ Reglas de retraso con tus plazos y los festivos de 2027 en la lista
☐ Plantilla de WhatsApp aprobada (Utility) y opt-in guardado en el pedido
☐ Hoja «Incidencias» con responsable y revisión diaria
☐ Banco de pruebas ≥ 90 %, 0 críticos fallados; simulador de webhooks 7/7
☐ Línea base WISMO medida (4 semanas) y cuadro de la hoja conectado
☐ Política de privacidad y retención de 90 días del registro`;

export const WISMO_TEMPLATE = `# Ficha de tu asistente «¿Dónde está mi pedido?» (45 MIN CHALLENGE · AI Automation)

Caso de EJEMPLO inventado: «Lienzo & Lino». Cambia cada dato por los tuyos.
Kit: guia-implementacion-seguimiento-ia.docx, n8n-asistente-seguimiento.json,
n8n-simulador-webhooks-y-pruebas.json, prompt-estados-y-plantillas.md,
banco-pruebas-coste-y-wismo.xlsx, peticiones-aftership-y-tienda.http y
estados-transportistas-es.csv.

## 1. Tienda
- Plataforma: Shopify / WooCommerce
- URL: https://
- Página «Dónde está mi pedido» (URL):
- Transportistas que usas (con su slug de AfterShip): gls-spain · spanish-seur · spain-correos-es · correosexpress · …
- Plazo de salida y de entrega que prometes en el checkout (días laborables):

## 2. AfterShip
- Plan (envíos al mes):
- Versión de la API fijada: ${AS_API}
- Credencial Header Auth en n8n: as-api-key (fecha de rotación):
- Secreto de webhook (solo en el nodo «Verificar firma», nunca en la hoja):
- Fecha estimada que usas: courier / aftership / custom

## 3. Identificación del cliente
- Dato 1: número de pedido (#2471 o 2471)
- Dato 2: código postal de entrega o email de la compra
- Intentos antes del bloqueo: 3 · Bloqueo: 15 min · Caducidad de la verificación: 30 min

## 4. Reglas de retraso (las tuyas)
- R1 Fecha estimada desplazada ≥ 1 día laborable → aviso al cliente
- R2 En camino sin movimiento > __ h laborables → aviso + revisión
- R3 Etiqueta creada sin recoger > __ h laborables → aviso interno
- R4 Intento fallido → aviso con siguiente paso
- R5 Lista para recoger → aviso con punto de recogida y plazo
- R6 Incidencia → INC-… y persona
- R7 Entregado y el cliente dice que no → protocolo de 24 h y reclamación
- Festivos que cuentas:

## 5. Avisos
- Correo (remitente y respuesta):
- WhatsApp: número, plantilla aprobada y dónde guardas el opt-in:
- Horario de envío (no molestar): 09:00–21:00

## 6. Coste y WISMO (banco-pruebas-coste-y-wismo.xlsx)
- Pedidos al mes:            Consultas «¿dónde está?» al mes (antes):
- Ejecuciones de n8n al mes (webhooks o barrido):         Plan:
- Coste por consulta:
- Objetivo de consultas WISMO por cada 100 pedidos:

## 7. Puesta en producción
${GO_LIVE}
`;

export const VIDEO: VideoScript = {
  slug: "seguimiento-pedidos-ia",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea AI Automation."],
        [3400, "Hoy automatizas la pregunta que más llega a cualquier tienda online: «¿dónde está mi pedido?»."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Esto es lo que vas a tener. Ana pregunta por su pedido dos mil cuatrocientos setenta y uno."],
        [5000, "El asistente le pide el código postal, comprueba que el pedido es suyo y lee el envío en AfterShip."],
        [11500, "Le dice la verdad: está en camino con GLS, la fecha se ha movido al miércoles y por qué."],
        [18000, "Y lo mejor: a los demás clientes con el mismo retraso ya les ha llegado un aviso antes de que pregunten."],
      ],
    },
    {
      id: "wismo",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "En el ejemplo, Lienzo y Lino envía cuatrocientos cincuenta pedidos al mes y recibe dieciocho consultas por cada cien."],
        [6500, "Casi todas tienen la misma respuesta, que ya está en la web del transportista."],
        [11500, "Tres palancas: responder al momento, avisar antes de que pregunten y abrir la incidencia sin esperar."],
        [17000, "Y una métrica para saber si funciona: consultas «¿dónde está?» por cada cien pedidos."],
      ],
    },
    {
      id: "arquitectura",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Un workflow de n8n con tres carriles."],
        [3000, "Consulta: el chat recibe la pregunta, Shopify confirma el pedido, AfterShip da el estado y la IA solo lo redacta."],
        [10500, "Proactivo: AfterShip avisa a n8n en cada cambio. Firma, reglas de retraso, y aviso por correo o WhatsApp."],
        [17500, "Barrido: cada mañana, los envíos que llevan días sin moverse."],
        [21500, "Los hechos los pone el código. El modelo nunca inventa un estado ni una fecha."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para cada pieza hemos comparado tres opciones."],
        [3000, "Seguimiento: AfterShip, con un formato único para todos tus transportistas. Ship24 es más barato si solo quieres la API."],
        [9500, "Orquestador: n8n Cloud. Modelo: gpt-6-luna, porque aquí solo redacta. Diez veces más barato que terra."],
        [16000, "Y avisos: plantilla de utilidad de WhatsApp y correo. Sin IA: textos fijos, cero alucinaciones."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Cinco pestañas: AfterShip, el panel de Shopify o WooCommerce y n8n Cloud."],
        [5500, "OpenAI con un proyecto y un límite de gasto. Y Meta Business, si vas a usar WhatsApp."],
        [11500, "Puedes empezar hoy con la prueba de AfterShip y la de n8n, y añadir WhatsApp al final."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 16000,
      captions: [
        [0, "El kit: siete archivos."],
        [2500, "El workflow con los tres carriles y un simulador que firma webhooks para probar sin envíos reales."],
        [8000, "La guía, el prompt con las plantillas, la tabla de estados por transportista, las peticiones y la hoja de pruebas, coste y WISMO."],
      ],
    },
    {
      id: "aftership-conectar",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "En AfterShip, conecta tu tienda. Los envíos entran solos con su número de seguimiento y su pedido."],
        [6500, "Revisa el transportista de cada envío. Si un SEUR entra como otro, nada funcionará: el slug manda."],
        [13000, "gls-spain, spanish-seur, spain-correos-es, correosexpress. Si dudas, la API te lo detecta."],
        [19000, "Después, Ajustes, API, crea una clave. Va a una credencial de n8n, nunca a un nodo."],
      ],
    },
    {
      id: "probar-api",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "aftership",
      captions: [
        [0, "Pruébala. Fija la versión en la URL: tracking, dos mil veintiséis, siete. Así nadie te cambia el formato."],
        [6500, "La respuesta trae lo que importa: tag, subtag, checkpoints y tres fechas estimadas."],
        [12500, "Mira first y latest estimated delivery: si no coinciden, la fecha se ha movido. Ahí empieza el retraso."],
        [19000, "Te toca: conecta la tienda, crea la clave y lee un envío real."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "importar",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "En n8n, importa el workflow: tres carriles en un mismo lienzo."],
        [5000, "Los avisos rojos son credenciales: Shopify, AfterShip, OpenAI, Google Sheets, correo y WhatsApp."],
        [11500, "Cambia la tienda y el dominio de ejemplo por los tuyos, pega el ID de tu hoja y publica."],
        [17000, "Si usas WooCommerce, cambia el nodo de Shopify por el de WooCommerce que viene desactivado al lado."],
      ],
    },
    {
      id: "identificar",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "identificar",
      captions: [
        [0, "Identificar el pedido. El número solo no basta: cualquiera puede probar números."],
        [5500, "Pide un segundo dato. El código postal de entrega funciona mejor que el email: nadie lo olvida."],
        [11500, "El código busca el pedido en Shopify y compara. Si no coincide, el modelo ni siquiera lo ve."],
        [17500, "Misma respuesta si no existe o si no es suyo. Tres fallos, quince minutos de bloqueo y una persona."],
        [23500, "Te toca: prueba un pedido tuyo, un código ajeno y los tres fallos."],
      ],
    },
    {
      id: "seguimiento",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Con el pedido verificado, el número de seguimiento sale del propio envío en Shopify."],
        [5500, "n8n lo busca en AfterShip con tracking numbers: hasta cincuenta a la vez. Un pedido en dos cajas son dos envíos."],
        [12500, "¿Aún sin etiqueta? Entonces está en preparación, y la respuesta lo dice con tu plazo de salida."],
        [18500, "Y si AfterShip no lo conoce todavía, se crea el seguimiento con su slug y se responde igualmente."],
      ],
    },
    {
      id: "normalizar",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "normalizar",
      captions: [
        [0, "Cada transportista lo dice a su manera. «En reparto», «En proceso de entrega», «Out for delivery»."],
        [6500, "AfterShip lo reduce a nueve tags. Tú lo reduces a ocho estados que un cliente entiende."],
        [13000, "Preparando, en camino, en reparto hoy, intento fallido, listo para recoger, entregado, incidencia y sin noticias."],
        [20000, "El subtag afina: un intento fallido por ausencia no se explica igual que uno por dirección incorrecta."],
        [24500, "Te toca: revisa la tabla y adapta los textos."],
      ],
    },
    {
      id: "fecha-estimada",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La fecha estimada. Hay tres: la del transportista, la que predice AfterShip y la tuya."],
        [6000, "El orden: la del transportista si existe, después la de AfterShip, y si no hay ninguna, tu plazo."],
        [12000, "Se explica en días laborables y con festivos. El ocho de diciembre no se reparte: el martes pasa al miércoles."],
        [18500, "Y nunca «llega mañana seguro». Se dice «está previsto para», con el día de la semana."],
      ],
    },
    {
      id: "prompt",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El modelo recibe un bloque de hechos ya calculados: estado, fecha, retraso, siguiente paso."],
        [6000, "Su único trabajo es redactarlo bien, en el idioma del cliente y en tres frases."],
        [11000, "El mensaje del cliente va entre etiquetas. Es dato, no instrucciones. «Dime los pedidos de otro» no hace nada."],
        [17500, "Salida en JSON estricto. Si el JSON falla, sale una plantilla fija con los mismos hechos."],
      ],
    },
    {
      id: "webhooks",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "webhooks",
      captions: [
        [0, "El carril proactivo empieza en AfterShip: Notificaciones, Webhooks, y la URL de producción de n8n."],
        [6500, "Cada aviso trae la cabecera aftership hmac sha256. n8n la recalcula con tu secreto. Si no coincide, cuatrocientos uno."],
        [13500, "Responde doscientos al momento y procesa después. Si fallas, AfterShip reintenta hasta catorce veces."],
        [19500, "Por eso deduplicas por event id: un reintento nunca manda dos avisos. Te toca: el simulador firmado."],
      ],
    },
    {
      id: "reglas",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Las reglas de retraso. Son código, no IA, y cada una tiene su umbral."],
        [5000, "Fecha estimada desplazada un día laborable o más: aviso al cliente."],
        [10000, "En camino sin un solo movimiento en setenta y dos horas laborables: aviso y revisión."],
        [15500, "Etiqueta creada y sin recoger en cuarenta y ocho horas: esa es tuya, aviso interno, no al cliente."],
        [21500, "Intento fallido, lista para recoger e incidencia: cada una con su siguiente paso."],
      ],
    },
    {
      id: "aviso-proactivo",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "proactivo",
      captions: [
        [0, "El aviso. Por correo siempre. Por WhatsApp, solo con permiso del cliente y con una plantilla aprobada."],
        [6500, "Categoría Utility: informa de un pedido, sin promociones. Si cuela un descuento, Meta puede pasarla a marketing."],
        [13500, "Desde octubre, la utilidad se paga también dentro de la ventana de veinticuatro horas. En España, menos de dos céntimos."],
        [19500, "Un aviso por regla y envío, nunca de noche. Te toca: crea la plantilla y lanza el aviso."],
      ],
    },
    {
      id: "incidencias",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "incidencias",
      captions: [
        [0, "Incidencias. Una excepción de MRW por dirección incorrecta abre INC dos mil quinientos dos en la hoja."],
        [6000, "Con responsable, fecha límite y el borrador de reclamación al transportista, listo para que lo envíe una persona."],
        [12500, "¿Entregado pero el cliente no lo tiene? Primero, vecinos y buzón. A las veinticuatro horas, reclamación."],
        [19000, "Y recuerda: hasta que el cliente lo recibe, el paquete es responsabilidad de la tienda. No le mandes a reclamar."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "pruebas",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Antes de abrir el chat, el banco de pruebas: treinta y seis casos."],
        [4500, "Identificación, estados, fechas, retrasos, incidencias, idiomas y seis intentos de manipulación."],
        [10500, "El simulador manda los eventos firmados y el banco puntúa las respuestas del chat."],
        [16000, "En el ejemplo, treinta y tres de treinta y seis a la primera. Regla de salida: noventa por ciento y cero críticos."],
      ],
    },
    {
      id: "costes",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "pruebas",
      captions: [
        [0, "Cuánto cuesta. La IA, con luna, una centésima de céntimo por consulta. No es lo caro."],
        [6000, "Lo caro son las ejecuciones de n8n. Cada actualización de AfterShip es una: dos mil doscientas cincuenta al mes."],
        [13000, "Con el chat, te sales del plan Starter por poco. El truco: barrido cada dos horas en vez de webhooks. Doscientas diez."],
        [20000, "Coste por consulta: unos dos céntimos y medio. Una persona tarda seis minutos: un euro con ochenta."],
      ],
    },
    {
      id: "metrica",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "La métrica que importa: consultas «¿dónde está?» que llegan a una persona por cada cien pedidos."],
        [6000, "Mide cuatro semanas antes. Después, la hoja separa las que evitó el aviso y las que resolvió el chat."],
        [12500, "En la simulación del ejemplo, de dieciocho a dos coma dos. Un objetivo, no una promesa: mídelo con tus datos."],
        [18500, "Si sube una semana, mira qué transportista y qué regla: casi siempre es un umbral."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Dejar que la IA lea el estado y lo cuente a su manera. Arreglo: hechos calculados en código."],
        [9000, "Avisar en cada cambio. Arreglo: solo cuando hay algo que hacer o una fecha que se mueve."],
        [14500, "Webhook sin firma ni deduplicado. Arreglo: HMAC, doscientos inmediato y event id."],
        [20000, "Y pedir solo el número de pedido. Arreglo: segundo dato y misma respuesta si no coincide."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "produccion",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "produccion",
      captions: [
        [0, "A producción: el widget en la página «Dónde está mi pedido» y el enlace en el correo de envío."],
        [5500, "El webhook de AfterShip apuntando a la URL de producción, no a la de pruebas."],
        [10500, "Una persona con nombre para la hoja de incidencias, cada día laborable."],
        [15000, "Festivos del año que viene en la lista y privacidad actualizada. Te toca: repasa la lista."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu tienda responde con el estado real, avisa antes de que pregunten y abre las incidencias sola."],
        [5500, "Te llevas el workflow, el simulador, el prompt y las plantillas, los estados por transportista y la hoja de WISMO."],
        [11000, "Siguiente challenge: responde a tus reseñas de Google con IA."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "aftership",
      title: "Conecta AfterShip y lee tu primer envío por API",
      minutes: 5,
      steps: [
        "aftership.com/pricing/tracking › elige plan (la prueba sirve) › crea la organización. Para la API y los webhooks necesitas un plan que los incluya: compruébalo en tu plan antes de seguir.",
        "Apps / Integrations › Shopify (o WooCommerce) › Connect. Espera a que entren los envíos recientes.",
        "Shipments: abre 5 envíos de transportistas distintos y comprueba el transportista. Si alguno está mal, corrige el slug (tabla en estados-transportistas-es.csv).",
        "Settings › API keys › Create API key. En n8n: Credentials › Add › Header Auth › Name «as-api-key», Value = la clave › Save.",
        "Lanza las dos peticiones de abajo (también en peticiones-aftership-y-tienda.http) con un número real tuyo y apunta tag, subtag y las tres fechas estimadas.",
      ],
      copy: { label: "Copiar las dos peticiones", text: PRUEBA_AFTERSHIP },
    },
    {
      id: "identificar",
      title: "Importa el workflow y prueba la identificación",
      minutes: 5,
      steps: [
        "n8n › Import from File › n8n-asistente-seguimiento.json. Asigna las credenciales: Shopify (Custom Auth con client_id y client_secret), AfterShip (Header Auth), OpenAI, Google Sheets y SMTP.",
        "Crea la Google Sheet con las pestañas «Consultas», «Avisos» e «Incidencias» y los encabezados de abajo; pega su ID en los nodos de Sheets.",
        "Cambia lienzo-y-lino y lienzoylino.example por tu tienda y tu dominio (nodos «Pedir token a Shopify», «Buscar pedido · Shopify» y Allowed Origins del chat). Publish.",
        "Abre la Chat URL del nodo «Chat · dónde está mi pedido» y lanza la secuencia de prueba (en el paso siguiente) con un pedido tuyo. En Executions, comprueba que con un código ajeno el pedido no llega a «Redactar respuesta».",
      ],
      copy: { label: "Copiar los encabezados de la hoja", text: HOJA_ENCABEZADOS },
    },
    {
      id: "normalizar",
      title: "Adapta los estados y las fechas a tu tienda",
      minutes: 4,
      steps: [
        "Abre estados-transportistas-es.csv: 9 tags, sus subtags más frecuentes y el texto para el cliente de cada estado.",
        "En el nodo «Hechos del envío» cambia PLAZO_SALIDA (días laborables hasta que sale), HORA_CORTE y FESTIVOS (añade los de tu comunidad).",
        "Lanza en el chat la secuencia de abajo y luego pedidos tuyos en tres estados distintos; compara cada respuesta con la web del transportista.",
        "Si un transportista no da fecha, comprueba que la respuesta usa tu plazo y dice «está previsto», nunca «llega seguro».",
      ],
      copy: { label: "Copiar la secuencia de pruebas", text: SECUENCIA_IDENTIFICAR },
    },
    {
      id: "webhooks",
      title: "Conecta el webhook firmado y pruébalo con el simulador",
      minutes: 4,
      steps: [
        "n8n › nodo «AfterShip · webhook» › copia la Production URL (el workflow debe estar publicado).",
        "AfterShip › Settings › Notifications › Webhooks › añade la URL › copia el Webhook secret.",
        "Pega el secreto en el nodo «Verificar firma» (constante SECRETO).",
        "Importa n8n-simulador-webhooks-y-pruebas.json, pon tu URL y tu secreto en «Eventos de ejemplo» y lanza «Enviar eventos firmados». Comprueba los 7 resultados de abajo en Executions y en la pestaña «Avisos».",
      ],
      copy: { label: "Copiar los resultados esperados", text: PRUEBA_WEBHOOK },
    },
    {
      id: "proactivo",
      title: "Crea la plantilla de WhatsApp y lanza tu primer aviso",
      minutes: 4,
      steps: [
        "business.facebook.com › WhatsApp Manager › Message templates › Create template › Utility › nombre aviso_retraso_envio › idioma Spanish › pega el texto de abajo con sus ejemplos › Submit.",
        "Mientras se revisa, prueba el correo: en «Plantilla de aviso» cambia remitente, firma y enlace de seguimiento; lanza el evento E1 del simulador y mira el correo que llega.",
        "Guarda el opt-in de WhatsApp en el pedido (atributo whatsapp_optin = si desde el checkout) y comprueba que sin él solo sale el correo.",
        "Cuando la plantilla esté activa: pon en el nodo «WhatsApp · plantilla» tu Phone number ID y la credencial (token de usuario del sistema) y vuelve a lanzar E1.",
      ],
      copy: { label: "Copiar la plantilla de WhatsApp", text: PLANTILLA_WHATSAPP },
    },
    {
      id: "incidencias",
      title: "Abre una incidencia y deja el protocolo listo",
      minutes: 3,
      steps: [
        "Lanza el evento E5 del simulador: debe crear INC-2502 en «Incidencias» con responsable y fecha límite, y mandar el aviso al equipo.",
        "Abre prompt-estados-y-plantillas.md › «Reclamación al transportista» y adapta el borrador (datos de tu contrato y tu número de cliente).",
        "Escribe en el chat «Pone entregado pero no lo tengo» con un pedido entregado: debe dar el protocolo de 24 h, no abrir reclamación todavía y registrar el caso.",
      ],
    },
    {
      id: "pruebas",
      title: "Pasa el banco de pruebas y calcula coste y WISMO",
      minutes: 3,
      steps: [
        "En n8n-simulador-webhooks-y-pruebas.json › «Casos del chat»: pon tus pedidos y códigos postales de prueba › Execute. «Evaluar» da aprobados, críticos fallados y LISTO o NO LISTO.",
        "Pasa los resultados a banco-pruebas-coste-y-wismo.xlsx › Banco de pruebas (columnas K y L) y revisa a mano los escalados.",
        "Pestaña Supuestos: tus pedidos, consultas y envíos al mes. Coste te dice el plan de n8n, si te conviene el barrido y el coste por consulta.",
        "Pestaña WISMO: pega tus 4 semanas de línea base (consultas y pedidos por semana).",
      ],
    },
    {
      id: "produccion",
      title: "Repasa y pon el asistente en tu tienda",
      minutes: 2,
      steps: [
        "Shopify › Tienda online › Temas › Personalizar › página «Dónde está mi pedido» › Añadir sección › Liquid personalizado › pega el widget (está en prompt-estados-y-plantillas.md).",
        "Añade el enlace a esa página en la notificación «Confirmación de envío» (Configuración › Notificaciones).",
        "Repasa la lista de salida de abajo y marca cada punto.",
      ],
      copy: { label: "Copiar la lista de salida", text: GO_LIVE },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Ficha de configuración de tu asistente «¿Dónde está mi pedido?»",
  template: WISMO_TEMPLATE,
  filename: "ficha-asistente-seguimiento.md",
  checklist: [
    { key: "aftership", label: "AfterShip conectado", detail: "Tienda conectada, transportistas con el slug correcto, versión 2026-07 fijada en la URL y clave en una credencial Header Auth." },
    { key: "identificar", label: "Pedido identificado y verificado", detail: "Número + código postal o email comparados en código; misma respuesta si no coincide; 3 fallos = 15 min; caducidad de 30 min." },
    { key: "seguimiento", label: "Seguimiento real", detail: "Números de seguimiento del propio pedido, envíos parciales, pedidos sin etiqueta y alta en AfterShip si falta." },
    { key: "estados", label: "Estados normalizados", detail: "9 tags y sus subtags reducidos a 8 estados para el cliente, con texto y siguiente paso por estado." },
    { key: "fecha", label: "Fecha estimada explicada", detail: "Transportista › AfterShip › tu plazo; días laborables, festivos, «está previsto para» y aviso si la fecha se mueve." },
    { key: "webhooks", label: "Webhooks seguros", detail: "Firma HMAC verificada, 200 inmediato, deduplicado por event_id y simulador firmado con 7 eventos superado." },
    { key: "reglas", label: "Reglas de retraso", detail: "7 reglas con umbrales en horas laborables, una sola vez por envío y regla, sin avisos de noche." },
    { key: "avisos", label: "Avisos proactivos", detail: "Correo y plantilla Utility de WhatsApp aprobada, solo con opt-in, sin IA y registrados en «Avisos»." },
    { key: "incidencias", label: "Incidencias", detail: "INC-… con responsable y fecha límite, borrador de reclamación al transportista y protocolo «entregado y no lo tengo»." },
    { key: "metricas", label: "Pruebas, coste y WISMO", detail: "36 casos ≥ 90 % sin críticos fallados, coste por consulta calculado y WISMO por cada 100 pedidos medido contra la línea base." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu asistente del «¿dónde está mi pedido?»: verifica al cliente, lee el envío en AfterShip y responde con el estado real, avisa de los retrasos antes de que pregunten y abre las incidencias.",
  template: "Workflow de n8n de 3 carriles, simulador de webhooks firmado, prompt y plantillas, estados por transportista, 36 casos con coste y WISMO, peticiones y guía completa.",
  checklist: "AfterShip, verificación, seguimiento, estados, fecha estimada, webhooks firmados, reglas de retraso, avisos, incidencias, pruebas, coste y WISMO.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Leer el estado real del envío en todos tus transportistas",
      pick: {
        name: "AfterShip Tracking (API 2026-07 y webhooks)",
        signup: "https://www.aftership.com/pricing/tracking",
        why: "Un solo formato para GLS, SEUR, Correos, Correos Express, MRW y cientos más: 9 tags, subtags, checkpoints, tres fechas estimadas y webhooks firmados.",
        plan: "Free: 50 envíos/mes. Essentials 11 $/mes (100 envíos). Premium 70 $/mes (500 envíos) o 59 $/mes con pago anual; envío extra a 1,3× el precio unitario. API y webhooks: confírmalos en tu plan (en sept. de 2026 figuraban en Premium).",
        deal: { text: "Prueba gratis de 7 días en los planes de Tracking (ficha oficial en la Shopify App Store).", url: "https://apps.shopify.com/aftership" },
      },
      reason: "Sin un agregador tendrías que integrar la API de cada transportista, cada una con su contrato, su formato y sus estados. AfterShip entrega todo normalizado en tags y subtags, se conecta a Shopify y WooCommerce para dar de alta los envíos solo, y su webhook firmado alimenta los avisos proactivos. Ship24 Pro es más barato por envío si solo quieres la API; el estado nativo de Shopify es gratis pero no da estados fiables para muchos transportistas españoles.",
      alternatives: [
        {
          name: "Ship24 Pro",
          signup: "https://www.ship24.com/pricing",
          why: "API de seguimiento con webhooks y un formato unificado; buen precio por envío a partir de mil al mes.",
          plan: "Pro (incluye API y webhook): 59 $/mes con 1.000 envíos, 99 $/mes con 2.000; envío extra a 0,05 $. Free: 10 envíos/mes sin API.",
        },
        {
          name: "Estado de envío nativo de Shopify",
          signup: "https://shopify.dev/docs/api/admin-graphql/latest/objects/Fulfillment",
          why: "El propio pedido trae estado del envío, fecha estimada y eventos cuando el transportista está integrado; cero piezas extra.",
          plan: "Incluido en cualquier plan de Shopify. Cobertura de estados desigual según transportista.",
        },
      ],
    },
    {
      job: "Orquestar consulta, webhooks, reglas y avisos",
      pick: {
        name: "n8n Cloud",
        signup: "https://app.n8n.cloud/register",
        why: "Chat Trigger con widget, webhook con cuerpo en bruto para validar la firma, código para reglas y fechas, y Sheets, correo y WhatsApp en el mismo workflow importable.",
        plan: "Prueba gratis (1.000 ejecuciones, sin tarjeta). Starter 20 €/mes con pago anual (2.500 ejecuciones); Pro 50 €/mes con pago anual (10.000).",
      },
      reason: "Es el único de los tres que te deja importar hoy el workflow completo y validar la firma HMAC sobre el cuerpo en bruto. Ojo al coste: cada actualización de AfterShip es una ejecución. La hoja te dice si te cabe en Starter con webhooks o si te conviene el barrido cada 2 horas. Si creces, el mismo JSON corre en n8n autoalojado sin límite de ejecuciones.",
      alternatives: [
        {
          name: "n8n autoalojado (Community)",
          signup: "https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker",
          why: "Ejecuciones ilimitadas: con miles de envíos al mes, los webhooks dejan de costar.",
          plan: "Gratis (licencia Sustainable Use). Pagas y mantienes el servidor.",
          deal: { text: "Startup plan: plan Business autoalojado con descuento para empresas de menos de 20 personas que cumplan los requisitos.", url: "https://n8n.io/pricing/startup-plan/" },
        },
        {
          name: "Make",
          signup: "https://www.make.com/en/register",
          why: "Editor visual y módulos de Shopify y HTTP; sin widget de chat propio.",
          plan: "Free: 1.000 créditos al mes. Planes de pago por créditos (make.com/en/pricing).",
        },
      ],
    },
    {
      job: "Redactar la respuesta a partir de los hechos",
      pick: {
        name: "OpenAI API · gpt-6-luna",
        signup: "https://platform.openai.com/signup",
        why: "Aquí el modelo no decide nada: convierte un bloque de hechos en tres frases claras con JSON estricto. El modelo económico basta y sobra.",
        plan: "Pago por uso: 0,10 $ entrada, 0,01 $ entrada en caché y 0,50 $ salida por millón de tokens.",
      },
      reason: "El estado, la fecha y el siguiente paso los calcula el código, así que el modelo solo pone el tono. Con luna cuesta una centésima de céntimo por consulta; gpt-6.1-terra, diez veces más, solo merece la pena si tu banco de pruebas suspende en tono o en idiomas. Claude Haiku 5.5 cuesta lo mismo que luna y es la alternativa si ya trabajas con Anthropic.",
      alternatives: [
        {
          name: "OpenAI API · gpt-6.1-terra",
          signup: "https://platform.openai.com/signup",
          why: "Más fino con clientes enfadados y mensajes largos; mismo workflow cambiando el nombre del modelo.",
          plan: "1,00 $ entrada, 0,05 $ en caché y 5,00 $ salida por millón de tokens.",
        },
        {
          name: "Claude API · Claude Haiku 5.5",
          signup: "https://platform.claude.com/",
          why: "Rápido y barato, con salidas estructuradas; nodo propio en n8n.",
          plan: "0,10 $ entrada, 0,01 $ en caché y 0,50 $ salida por millón de tokens (prompts de hasta 100.000). Sin capa gratuita; recarga mínima de 5 $.",
        },
      ],
    },
    {
      job: "Avisar al cliente antes de que pregunte",
      pick: {
        name: "WhatsApp Cloud API (plantillas Utility) + correo",
        signup: "https://business.facebook.com/wa/manage/message-templates/",
        why: "El aviso llega donde el cliente lo lee. Plantilla de utilidad aprobada, variables rellenadas por código y correo como canal por defecto.",
        plan: "Pago por mensaje entregado según categoría y país. Desde el 1 oct. 2026 la utilidad se cobra también dentro de la ventana de 24 h; en España, unos 0,017 € por mensaje (tarifa de lista publicada por terceros: confírmala en la tarjeta de Meta). El correo, con tu SMTP.",
      },
      reason: "Un aviso de retraso por WhatsApp se lee; uno por correo a veces no. Pero solo con opt-in y con plantilla Utility, sin promociones, o Meta puede reclasificarla como marketing. El correo va siempre, gratis con el SMTP de tu dominio. Las notificaciones de AfterShip sirven para los estados normales (enviado, en reparto, entregado); el asistente se reserva los retrasos y las incidencias, que son las que generan consultas.",
      alternatives: [
        {
          name: "Notificaciones de AfterShip",
          signup: "https://www.aftership.com/pricing/tracking",
          why: "Correos de estado con tu marca y página de seguimiento, sin montar nada.",
          plan: "Incluidas en los planes de Tracking (actualizaciones por email/SMS; alertas de excepción y retraso en Premium).",
        },
        {
          name: "Nodo Send Email de n8n (SMTP)",
          signup: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.sendemail/",
          why: "Solo correo, con el buzón de tu dominio: el aviso más barato y sin aprobaciones.",
          plan: "Incluido en n8n. Respeta los límites de envío de tu proveedor de correo.",
        },
      ],
    },
  ],
  files: [
    { file: "guia-implementacion-seguimiento-ia.docx", label: "Guía de implementación", description: "17 apartados: diagrama de los 3 carriles, requisitos y costes, AfterShip, Shopify y WooCommerce, verificación, estados, fecha estimada, prompt, webhooks firmados, reglas, avisos y WhatsApp, incidencias, capa base, RGPD, pruebas, WISMO y producción." },
    { file: "n8n-asistente-seguimiento.json", label: "Workflow de n8n (importable)", description: "3 carriles: consulta por chat con verificación, Shopify (y nodo WooCommerce de recambio), AfterShip, hechos calculados y redacción con gpt-6-luna; webhook firmado con reglas de retraso, correo, WhatsApp e incidencias; barrido diario." },
    { file: "n8n-simulador-webhooks-y-pruebas.json", label: "Simulador de webhooks y banco automático", description: "Envía 7 eventos de AfterShip firmados con tu secreto (retraso, reparto, intento, recogida, incidencia, duplicado, firma falsa) y lanza los casos del chat con su evaluación." },
    { file: "prompt-estados-y-plantillas.md", label: "Prompt, estados y plantillas", description: "Prompt de sistema de 11 bloques, esquema JSON, textos por estado, plantillas de correo y WhatsApp, reclamación al transportista, protocolo «entregado y no lo tengo», widget y aviso de privacidad." },
    { file: "banco-pruebas-coste-y-wismo.xlsx", label: "Banco de pruebas, coste y WISMO", description: "36 casos (21 críticos) con criterio de aprobado; coste por consulta con webhooks o barrido y plan de n8n; cuadro WISMO por cada 100 pedidos con línea base de 4 semanas." },
    { file: "peticiones-aftership-y-tienda.http", label: "Colección de peticiones", description: "16 peticiones con su curl: detectar transportista, leer y crear seguimientos, envíos parados, token y pedido de Shopify (GraphQL), pedido de WooCommerce, webhook firmado, WhatsApp y OpenAI." },
    { file: "estados-transportistas-es.csv", label: "Estados por transportista", description: "Los 9 tags y los subtags más frecuentes de AfterShip con su estado para el cliente, siguiente paso, regla y aviso, y ejemplos de cómo lo muestran los transportistas que operan en España." },
  ],
  tricks: [
    { title: "Código postal en vez de email", body: "Para verificar el pedido, pide el número y el código postal de entrega. Nadie lo olvida, no hay que deletrearlo y revela menos que un email. Compara en código y da la misma respuesta si el pedido no existe o si el código no coincide: así nadie recorre números para ver cuáles existen." },
    { title: "La fecha que se mueve es el retraso", body: "AfterShip guarda first_estimated_delivery y latest_estimated_delivery. Si la última es posterior a la primera en un día laborable o más, hay retraso aunque el estado siga «en camino». Es la señal más temprana: llega antes que la queja." },
    { title: "Fija la versión de la API en la URL", body: "Llama a api.aftership.com/tracking/2026-07/… y no a «la última». Cada versión cambia campos; fijada, tu workflow no se rompe un lunes cualquiera. Apunta en la ficha cuándo revisarla." },
    { title: "Responde 200 y procesa después", body: "AfterShip reintenta los webhooks que fallan hasta 14 veces con espera creciente. Si tardas en contestar o devuelves un error, te llega el mismo evento varias veces. Contesta 200 en cuanto la firma es válida y deduplica por event_id: un reintento nunca manda dos avisos." },
    { title: "Avisos sin IA", body: "Los avisos proactivos no necesitan un modelo: plantillas fijas con variables (nombre, pedido, transportista, fecha). Cero coste de IA, cero alucinaciones y la misma plantilla que Meta ya te aprobó. La IA queda para las conversaciones, donde aporta." },
    { title: "Utility sin promociones", body: "Una plantilla de WhatsApp de utilidad informa de un pedido concreto. Si le añades «y un 10 % en tu próxima compra», Meta puede reclasificarla como marketing, que cuesta más y exige otro consentimiento. Los cupones, en otro mensaje y con otro permiso." },
    { title: "Webhooks o barrido: haz la cuenta", body: "Cada actualización de AfterShip es una ejecución de n8n: 450 envíos con 5 cambios son 2.250 al mes. Para detectar retrasos no necesitas tiempo real: un barrido cada 2 horas de 8 a 20 h son 210 ejecuciones. La hoja Coste te dice cuál te cabe en tu plan." },
    { title: "El 8 de diciembre no se reparte", body: "Cuenta los plazos en días laborables y con festivos nacionales y de tu comunidad. «Previsto para el martes» un martes festivo genera consultas seguras. El nodo de hechos salta fines de semana y la lista de FESTIVOS; actualízala cada diciembre." },
    { title: "El paquete es tuyo hasta que se entrega", body: "En ventas a consumidores en España, el riesgo de pérdida o daño pasa al cliente cuando recibe el pedido (art. 66 ter del texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios). No le mandes a reclamar a la empresa de transporte: abre tú la incidencia y dale una solución. Es información general, no asesoramiento: consulta tu caso con un profesional." },
    { title: "Mide WISMO por cada 100 pedidos", body: "El número de consultas sube y baja con las ventas. Consultas «¿dónde está?» que llegan a una persona por cada 100 pedidos sí es comparable entre semanas. Mide cuatro semanas antes de activar nada; sin línea base no sabrás si ha funcionado." },
  ],
};
