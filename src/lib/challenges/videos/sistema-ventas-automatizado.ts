import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 07 · Crea tu primer sistema de ventas automatizado (versión PRO)
//
//  El caso que se construye en pantalla: «Nexo Operaciones», un servicio
//  inventado de operaciones en remoto para agencias de 3 a 15 personas. Su
//  fundadora de ejemplo, «Lucía Ferrer», y el contacto de prueba, «Carla
//  Núñez» de «Estudio Verde», tampoco existen. Cifras ilustrativas.
//
//  El sistema: formulario de HubSpot con puntuación → contacto y negocio en
//  el CRM → email desde Google Workspace con el enlace de Cal.com ya
//  rellenado (y el ID del negocio dentro) → la reserva llega por webhook y
//  mueve el negocio sola → un único recordatorio al día 3.
//
//  Herramientas, por orden: HubSpot Smart CRM (Free), Cal.com (Free, con
//  webhooks), Make (Free para construir, Core para producción) y Google
//  Workspace. Lo que cada plan NO hace se dice en voz alta: Make Free sólo
//  deja 2 escenarios activos y comprueba cada 15 minutos como mínimo.
//
//  Descargables: scripts/challenges/sistema-ventas-automatizado/build.py →
//  private/challenges/sistema-ventas-automatizado/.
// ══════════════════════════════════════════════════════════

export const CASE = {
  company: "Nexo Operaciones",
  founder: "Lucía Ferrer",
  calLink: "cal.com/nexoops/diagnostico",
  lead: { name: "Carla Núñez", company: "Estudio Verde", email: "carla.nunez@example.com" },
} as const;

/** Las etapas del pipeline: etiqueta que se ve e ID interno que usa Make. */
export const STAGES = [
  { label: "Nuevo lead", id: "appointmentscheduled", p: 10 },
  { label: "Enlace enviado", id: "qualifiedtobuy", p: 20 },
  { label: "Reunión agendada", id: "presentationscheduled", p: 40 },
  { label: "Propuesta enviada", id: "decisionmakerboughtin", p: 60 },
  { label: "Negociación", id: "contractsent", p: 80 },
  { label: "Ganado", id: "closedwon", p: 100 },
  { label: "Perdido", id: "closedlost", p: 0 },
] as const;

export const SCORE_FORMULA = `{{switch(tamano; "1-2"; 5; "3-5"; 25; "6-15"; 40; "16-50"; 30; 10) + switch(presupuesto; "500-1500"; 20; "1500-3000"; 35; ">3000"; 40; 0) + switch(urgencia; "Este mes"; 20; "Este trimestre"; 10; 0)}}`;

export const TEMP_FORMULA = `{{if(score >= 60; "Caliente"; if(score >= 35; "Templado"; "Frío"))}}`;

export const GET_FIELD = `{{get(map(1.values; "value"; "name"; "tamano_equipo"); 1)}}`;

export const BOOKING_LINK = `https://cal.com/nexoops/diagnostico?name={{encodeURL(nombre)}}&email={{encodeURL(email)}}&deal_id={{5.id}}`;

export const WELCOME_EMAIL = `Asunto: {{nombre}}, tu diagnóstico de operaciones (30 min)

Hola, {{nombre}}:

Gracias por escribirnos. Me contabas que lo que más tiempo os quita ahora mismo es: «{{dolor}}».

Es justo el tipo de cosa que vemos en un diagnóstico: en 30 minutos revisamos cómo trabajáis y te digo las dos o tres cosas que yo cambiaría primero. Sin compromiso.

Elige el hueco que mejor te vaya (tus datos ya están rellenados): {{enlace_reserva}}

Un saludo,
Lucía Ferrer · Nexo Operaciones

—
Te escribo porque has pedido el diagnóstico en nuestro formulario. Si no quieres que te volvamos a escribir sobre esto, responde «baja» y no lo haremos.`;

export const REMINDER_EMAIL = `Asunto: ¿Lo dejamos para otra semana?

Hola, {{nombre}}:

Te escribí hace unos días con el enlace para el diagnóstico. Por si se perdió entre correos, aquí lo tienes otra vez: {{enlace_reserva}}

Si ahora no es buen momento, no pasa nada: respóndeme «más adelante» y te escribo dentro de un mes. Y si ya no te interesa, responde «no», y lo cierro.

Lucía`;

export const SALES_TEMPLATE = `# Sistema de ventas automatizado · Plantilla PRO (45 MIN CHALLENGE)

Caso de ejemplo ficticio: «Nexo Operaciones», operaciones en remoto para agencias de 3 a 15 personas.
Cámbialo por tu negocio. Precios y enlaces comprobados el 2 de diciembre de 2026.

## 0. Arquitectura

Formulario HubSpot → Make 01 (puntúa, crea contacto y negocio, envía email con enlace de Cal.com rellenado)
→ Cal.com (reserva) → webhook → Make 02 (mueve el negocio a «Reunión agendada» y deja nota)
→ Make 03 cada mañana: recordatorio único a quien lleva 3 días en «Enlace enviado».

| Trabajo | Herramienta | Plan |
|---|---|---|
| CRM, formulario y pipeline | HubSpot Smart CRM | Free (2 usuarios) |
| Agenda | Cal.com | Free (webhooks incluidos) |
| Automatización | Make | Free para construir · Core (≈ 9 $/mes anual) para los 3 escenarios |
| Correo | Google Workspace | Business Starter (6,80 €/usuario/mes sin IVA) |

## 1. Enlaces de alta

- HubSpot CRM: https://app.hubspot.com/signup-hubspot/crm
- Cal.com: https://app.cal.com/signup
- Make (elige región EU al registrarte): https://www.make.com/en/register
- Google Workspace: https://workspace.google.com/business/signup/welcome
- Webhooks de Cal.com: https://app.cal.com/settings/developer/webhooks

## 2. HubSpot

### Propiedades (Ajustes › Propiedades › Crear propiedad)
| Objeto | Etiqueta | Nombre interno | Tipo |
|---|---|---|---|
| Contacto | Tamaño del equipo | tamano_equipo | Desplegable: 1-2 · 3-5 · 6-15 · 16-50 · 50+ |
| Contacto | Presupuesto mensual | presupuesto_mensual | Desplegable: <500 · 500-1500 · 1500-3000 · >3000 |
| Contacto | Urgencia | urgencia | Botones: Este mes · Este trimestre · Solo explorando |
| Contacto | ¿Qué es lo que más tiempo os quita? | dolor_principal | Texto de varias líneas |
| Contacto | Lead score Nexo | lead_score_nexo | Número |
| Contacto | Temperatura | temperatura_lead | Desplegable: Caliente · Templado · Frío |
| Negocio | Seguimiento día 3 enviado | seguimiento_d3 | Casilla única |

### Pipeline «Ventas Nexo» (Ajustes › Objetos › Negocios › Pipelines)
${STAGES.map((s) => `- ${s.label} · ID interno \`${s.id}\` · ${s.p} %`).join("\n")}

Renombra las etapas por defecto: el ID interno se conserva y es el que usa Make.

### Formulario «Diagnóstico Nexo»
Nombre, email, empresa, tamaño, presupuesto, urgencia y la pregunta abierta. Texto de consentimiento con enlace a tu política de privacidad y casilla de comunicaciones comerciales SIN marcar.

## 3. Lead scoring (0–100)

| Tamaño | Pts | Presupuesto | Pts | Urgencia | Pts |
|---|---|---|---|---|---|
| 1-2 | 5 | <500 | 0 | Este mes | 20 |
| 3-5 | 25 | 500-1500 | 20 | Este trimestre | 10 |
| 6-15 | 40 | 1500-3000 | 35 | Solo explorando | 0 |
| 16-50 | 30 | >3000 | 40 | | |
| 50+ | 10 | | | | |

Caliente ≥ 60 · Templado 35–59 · Frío < 35.

Fórmula de Make (Tools › Set multiple variables › score):
\`\`\`
${SCORE_FORMULA}
\`\`\`
Temperatura:
\`\`\`
${TEMP_FORMULA}
\`\`\`
Leer un campo del formulario (Watch Submissions for a Form devuelve values[]):
\`\`\`
${GET_FIELD}
\`\`\`

## 4. Cal.com

- Tipo de evento «Diagnóstico de 30 min», slug diagnostico, videollamada.
- Disponibilidad L–V 9:30–13:00 y 16:00–18:00 (Europe/Madrid). Margen 10 min después, aviso mínimo 4 h, máximo 4 al día.
- Avanzado › Preguntas de reserva: «¿Qué te gustaría resolver?» (identificador objetivo) + texto corto oculto con identificador deal_id.
- Flujos de trabajo: recordatorio 24 h y 1 h antes.
- Enlace rellenado que va en el email:
\`\`\`
${BOOKING_LINK}
\`\`\`
- Ajustes › Desarrollador › Webhooks: URL del webhook de Make, eventos Booking Created y Booking Cancelled, secreto aleatorio.

## 5. Make

### 01 · Entrada de leads (cada 30 min, L–V 8:00–20:00)
1. HubSpot CRM › Watch Submissions for a Form
2. Tools › Set multiple variables (tamano, presupuesto, urgencia)
3. Tools › Set multiple variables (score, temperatura, importe)
4. HubSpot CRM › Create or Update a Contact
5. HubSpot CRM › Create a Deal (etapa appointmentscheduled, asociado al contacto)
6. Router → A Caliente (email + aviso interno) · B Templado (email) · C Frío (recurso + nota)
7. HubSpot CRM › Update a Deal → qualifiedtobuy

### 02 · Reservas (webhook instantáneo)
1. Webhooks › Custom webhook (Redetermine data structure con una reserva de prueba)
2. Router: BOOKING_CREATED con deal_id → Update a Deal (presentationscheduled) + Create a Note · BOOKING_CANCELLED → qualifiedtobuy · sin deal_id → aviso interno

### 03 · Seguimiento día 3 (L–V 9:00)
1. HubSpot CRM › Search for Deals: dealstage = qualifiedtobuy, entrada en la etapa < {{addDays(now; -3)}}, seguimiento_d3 ≠ true
2. Contacto asociado → email de recordatorio → Update a Deal: seguimiento_d3 = true

Make Free: 2 escenarios activos y 1.000 créditos/mes; cada comprobación programada gasta 1 crédito aunque no haya datos. Con los tres escenarios, plan Core.

## 6. Entregabilidad
- SPF: TXT @ \`v=spf1 include:_spf.google.com ~all\`
- DKIM: Admin de Google › Apps › Gmail › Autenticar correo → TXT google._domainkey
- DMARC: TXT _dmarc \`v=DMARC1; p=none; rua=mailto:dmarc@tudominio.es\`
- Comprueba en mail-tester.com (≥ 9/10) y da de alta el dominio en postmaster.google.com.

## 7. Emails

### Bienvenida (lead caliente)
${WELCOME_EMAIL}

### Recordatorio (día 3, una sola vez)
${REMINDER_EMAIL}

## 8. RGPD (orientativo: confírmalo con un profesional)
- Bienvenida y recordatorio: respuesta a una solicitud de la persona. Di quién escribe, por qué y cómo parar.
- Comunicaciones comerciales: casilla sin marcar y baja en cada envío.
- Pide sólo los datos que usas. Guías oficiales: aepd.es.
`;

export const VIDEO: VideoScript = {
  slug: "sistema-ventas-automatizado",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy montas un sistema que capta, puntúa, responde y hace seguimiento a cada lead sin ti."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Este es el resultado. Una persona rellena tu formulario."],
        [4200, "En HubSpot aparece como contacto, con una puntuación de cero a cien, y como negocio en tu pipeline."],
        [9800, "Le llega un email tuyo, con su nombre y su problema, y un enlace de reserva con sus datos ya puestos."],
        [15200, "Reserva, y el negocio pasa solo a «Reunión agendada»."],
        [19000, "Y si no reserva, a los tres días recibe un único recordatorio."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas serias."],
        [4000, "CRM: HubSpot, Pipedrive y Attio. Gana HubSpot: formulario, pipeline y propiedades en el plan gratuito."],
        [10500, "Agenda: Cal.com, Calendly y HubSpot Meetings. Gana Cal.com: es el único gratuito con webhooks."],
        [16500, "Automatización: Make, Zapier y n8n. Gana Make: router, filtros y webhooks sin servidor, desde nueve dólares."],
        [22500, "Y el correo sale de Google Workspace, desde tu dominio, para no caer en spam."],
      ],
    },
    {
      id: "arquitectura",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Así encaja todo: tres escenarios de Make, cada uno con un solo trabajo."],
        [4500, "El 01 recoge el formulario cada treinta minutos, puntúa y responde."],
        [9500, "El 02 escucha a Cal.com por webhook: en cuanto alguien reserva, mueve el negocio."],
        [14500, "Y el 03 se despierta cada mañana a las nueve para el recordatorio."],
        [18500, "La pieza que lo une: el ID del negocio viaja dentro del enlace de reserva."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos en pestañas antes de empezar."],
        [3600, "HubSpot, en la página de alta del CRM gratuito."],
        [7600, "Cal.com, y conecta tu Google Calendar en el primer paso."],
        [11600, "Make: al registrarte, elige la región europea. Después no se puede cambiar."],
        [16200, "Y Google Workspace con tu dominio: el correo de Gmail gratuito da problemas al conectarlo a Make."],
        [21000, "Todos los enlaces exactos están en la ficha del challenge."],
      ],
    },
    {
      id: "embudo-hoja",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Antes de automatizar, haz números. Abre la hoja de cálculo del challenge."],
        [4600, "En Supuestos, las celdas amarillas son tuyas: sesenta formularios al mes, y cuántos reservan, se presentan y cierran."],
        [11000, "La pestaña Embudo lo calcula etapa a etapa: de sesenta formularios salen unos tres clientes."],
        [16500, "Y lo más útil: cuánto vale cada formulario. En el ejemplo, unos doscientos setenta euros."],
        [21500, "Con ese número sabrás cuánto puedes pagar por un lead."],
      ],
    },
    {
      id: "scoring",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "numeros",
      captions: [
        [0, "Ahora, la puntuación. Tres preguntas del formulario dan hasta cien puntos."],
        [4600, "Tamaño del equipo, presupuesto mensual y urgencia."],
        [8800, "Sesenta o más es caliente: llamada y aviso al móvil. De treinta y cinco a sesenta, templado. Menos, frío."],
        [15000, "La hoja la calcula con BUSCARV. Y la misma tabla va en una fórmula de Make."],
        [20000, "Te toca: pon tus números y tus puntos."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "hubspot-propiedades",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Empezamos en HubSpot. Ajustes, Propiedades, Crear propiedad."],
        [4500, "Tamaño del equipo, de tipo desplegable, con nombre interno tamano_equipo."],
        [10000, "Fíjate en el nombre interno: es el que leerá Make. Sin tildes ni espacios."],
        [15000, "Repite con presupuesto, urgencia, el dolor principal, la puntuación y la temperatura."],
      ],
    },
    {
      id: "hubspot-pipeline",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Ahora el pipeline. Ajustes, Objetos, Negocios, Pipelines."],
        [4200, "Renombramos las etapas por defecto: Nuevo lead, Enlace enviado, Reunión agendada, Propuesta, Negociación, Ganado y Perdido."],
        [11500, "El truco: al renombrar, el ID interno no cambia. Make usará esos IDs, no los nombres."],
        [16800, "Y ponemos la probabilidad de cada etapa para tener el pipeline ponderado."],
      ],
    },
    {
      id: "hubspot-formulario",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El formulario: Marketing, Formularios, Crear formulario."],
        [4000, "Arrastramos los campos: nombre, email, empresa y las tres preguntas que puntúan."],
        [9800, "Y una pregunta abierta: qué es lo que más tiempo os quita. Irá, literal, en el email."],
        [15000, "En Opciones, protección de datos: texto de consentimiento y casilla de comunicaciones sin marcar."],
        [20500, "Tras el envío, redirige a la página de gracias que te llevas en el zip."],
      ],
    },
    {
      id: "hubspot-importar",
      chapter: "workshop",
      ms: 18000,
      checkpoint: "crm",
      captions: [
        [0, "Para ver el tablero con vida, importamos el CSV de ejemplo."],
        [3800, "Contactos, Importar, Varios objetos: contactos y negocios en un solo archivo."],
        [8800, "Doce negocios repartidos por etapas, con su importe. Antes de producción, los borras."],
        [14000, "Te toca: propiedades, pipeline, formulario e importación."],
      ],
    },
    {
      id: "calcom-evento",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pasamos a Cal.com. Tipos de evento, Nuevo: diagnóstico de treinta minutos."],
        [4800, "Límites: diez minutos de margen, aviso mínimo de cuatro horas y como mucho cuatro al día."],
        [10500, "En Avanzado, Preguntas de reserva, añadimos una de texto con el identificador deal_id, y la ocultamos."],
        [17000, "Esa pregunta oculta se rellena desde el enlace. Así sabremos qué negocio mover."],
      ],
    },
    {
      id: "calcom-webhook",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "agenda",
      captions: [
        [0, "Ahora el webhook. Ajustes, Desarrollador, Webhooks, Nuevo."],
        [4200, "Pegamos la URL que nos da Make y marcamos reserva creada y reserva cancelada."],
        [10000, "Y un secreto largo: Cal.com firma cada aviso con él."],
        [14500, "Te toca: crea tu evento y deja el webhook preparado."],
      ],
    },
    {
      id: "make-entrada",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Y ahora, Make. Escenario 01: entrada de leads."],
        [4000, "Disparador: HubSpot, Watch Submissions for a Form, con nuestro formulario."],
        [8800, "Dos módulos de variables para la puntuación, y después crear o actualizar el contacto."],
        [13800, "Crear el negocio en Nuevo lead, asociado al contacto, con el importe estimado."],
        [18500, "Un router con tres rutas: caliente, templado y frío. Y al final, mover el negocio a Enlace enviado."],
      ],
    },
    {
      id: "make-mapeo",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "entrada",
      captions: [
        [0, "Lo que separa un escenario PRO de uno frágil: el mapeo."],
        [4200, "El formulario llega como una lista de pares nombre y valor. Con get y map lees cada campo por su nombre."],
        [11000, "La puntuación, con switch: la misma tabla de la hoja de cálculo."],
        [15800, "Y el enlace de reserva: nombre y email codificados con encodeURL, y el ID del negocio."],
        [21500, "Te toca: monta el escenario 01 y pruébalo con «Ejecutar una vez»."],
      ],
    },
    {
      id: "make-reservas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Escenario 02: reservas. Empieza con un webhook personalizado."],
        [4200, "Copiamos su URL a Cal.com, hacemos una reserva de prueba y Make aprende la estructura del aviso."],
        [10200, "Router: si es una reserva con deal_id, actualizamos ese negocio a Reunión agendada y dejamos una nota."],
        [16500, "Si la cancelan, vuelve a Enlace enviado. Y todo, en segundos."],
      ],
    },
    {
      id: "make-seguimiento",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "reservas",
      captions: [
        [0, "Escenario 03: seguimiento. Programado de lunes a viernes a las nueve."],
        [4500, "Busca negocios en Enlace enviado desde hace más de tres días y sin recordatorio."],
        [10000, "Les manda un único email y marca la casilla seguimiento_d3, para no repetirlo."],
        [15000, "Un recordatorio, no cinco. Insistir no es perseguir."],
        [18500, "Te toca: escenarios 02 y 03."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "entregabilidad",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "De nada sirve un email perfecto si cae en spam."],
        [3500, "En el DNS de tu dominio, tres registros: SPF, DKIM y DMARC."],
        [9500, "DKIM se genera en la consola de Google Workspace. DMARC, empieza en modo observación."],
        [15000, "Pruébalo en mail-tester: apunta a nueve sobre diez o más."],
      ],
    },
    {
      id: "creditos",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Ojo con los créditos de Make. Cada comprobación programada gasta uno, aunque no haya nada."],
        [5500, "Programa el 01 sólo en horario laboral, cada treinta minutos: unas quinientas comprobaciones al mes."],
        [11500, "Con sesenta formularios ya pasas de los mil créditos del plan gratuito."],
        [15500, "Y el tercer escenario no cabe en Free. Para producción, plan Core."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "optimiza",
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3200, "Poner el nombre de la etapa en vez de su ID interno: usa appointmentscheduled."],
        [8000, "Un enlace con el email sin codificar: usa encodeURL."],
        [12500, "El recordatorio que sale cada día: marca la casilla y fíltrala."],
        [17000, "Y la casilla de comunicaciones premarcada. Siempre sin marcar."],
        [20500, "Te toca: DNS, créditos y repaso de errores."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 28000,
      checkpoint: "prueba",
      captions: [
        [0, "Prueba de principio a fin. Rellenamos el formulario como Carla, de Estudio Verde."],
        [5500, "Ejecutamos el escenario 01: noventa y cinco puntos, caliente."],
        [10000, "Contacto y negocio en HubSpot, y el email en la bandeja, con su nombre y su frase."],
        [15500, "Pulsa el enlace: Cal.com con sus datos puestos. Reserva."],
        [20000, "Y el negocio salta solo a Reunión agendada, con la nota."],
        [24000, "Te toca: haz tu prueba completa y borra los datos de prueba."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu sistema capta, puntúa, responde y hace seguimiento sin ti."],
        [5500, "Te llevas la hoja del embudo, el SOP, los emails y fórmulas, el CSV y la landing."],
        [11000, "Siguiente challenge: lanza tu primera campaña en Meta Ads."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "numeros",
      title: "Haz tus números y tu tabla de puntos",
      minutes: 4,
      steps: [
        "Abre nexo-sistema-ventas.xlsx (o súbelo a Google Sheets: Archivo › Importar).",
        "Pestaña Supuestos: cambia sólo las celdas amarillas (formularios al mes, % de reserva, show rate, % de propuesta, % de cierre, ticket).",
        "Pestaña Embudo: apunta el «Valor de cada formulario». Es lo máximo que podrías pagar por un lead.",
        "Pestaña Scoring: ajusta los puntos de tamaño, presupuesto y urgencia a tu cliente ideal y los umbrales (60 / 35).",
        "Prueba con los 10 leads de ejemplo: cambia los desplegables y mira cómo cambia la ruta en Make.",
      ],
    },
    {
      id: "crm",
      title: "Prepara HubSpot: propiedades, pipeline, formulario e importación",
      minutes: 9,
      steps: [
        "Ajustes (rueda arriba a la derecha) › Propiedades › Crear propiedad: crea las 6 de contacto y la de negocio del SOP (sección 3.1). Copia el nombre interno exacto.",
        "Ajustes › Objetos › Negocios › Pipelines: renombra el pipeline a «Ventas Nexo» y las etapas a Nuevo lead, Enlace enviado, Reunión agendada, Propuesta enviada, Negociación, Ganado y Perdido. Pon las probabilidades 10/20/40/60/80/100/0.",
        "Marketing › Formularios › Crear formulario › En blanco: añade los 7 campos; Opciones › Protección de datos: casilla de comunicaciones sin marcar; Tras el envío: redirigir a tu gracias.html.",
        "Publica el formulario y pega su código de inserción en index.html del zip (busca «PEGA AQUÍ»).",
        "Contactos › Importar › Iniciar importación › Archivo del equipo › Varios objetos › Contactos + Negocios › sube hubspot-import-nexo.csv. Asigna las columnas propias a tus propiedades.",
      ],
    },
    {
      id: "agenda",
      title: "Crea tu evento de Cal.com y el webhook",
      minutes: 6,
      steps: [
        "app.cal.com › Tipos de evento › Nuevo: «Diagnóstico de 30 min», slug diagnostico, 30 min, Cal Video o Google Meet.",
        "Pestaña Límites: margen después 10 min, aviso mínimo 4 h, límite 4 reservas al día.",
        "Pestaña Avanzado › Preguntas de reserva › Añadir: tipo Texto corto, identificador deal_id, oculta. Añade también «¿Qué te gustaría resolver?» (identificador objetivo).",
        "Pestaña Flujos de trabajo: recordatorio por email 24 h antes y 1 h antes.",
        "Ajustes › Desarrollador › Webhooks › Nuevo: deja la pestaña abierta; la URL la copias de Make en el siguiente paso. Eventos: Booking Created y Booking Cancelled. Secreto: una cadena larga aleatoria.",
      ],
      copy: { label: "Copiar enlace de reserva rellenado", text: BOOKING_LINK },
    },
    {
      id: "entrada",
      title: "Monta el escenario 01 · Entrada de leads",
      minutes: 10,
      steps: [
        "make.com › Escenarios › Crear un escenario nuevo › HubSpot CRM › Watch Submissions for a Form. Crea la conexión (un Super Admin de HubSpot debe aprobar la app) y elige «Diagnóstico Nexo».",
        "Tools › Set multiple variables: tamano, presupuesto y urgencia con get(map(1.values; …)). Segundo Set multiple variables: score, temperatura e importe (fórmulas en nexo-emails-y-formulas-make.md, sección 2).",
        "HubSpot CRM › Create or Update a Contact (email, lead_score_nexo, temperatura_lead) y Create a Deal (pipeline default, etapa appointmentscheduled, importe, asociado al contacto).",
        "Router con filtros temperatura = Caliente / = Templado / fallback. En cada ruta, Gmail › Send an email con el email correspondiente y el enlace rellenado; en Caliente, otro email de aviso para ti.",
        "Cierra las rutas A y B con HubSpot CRM › Update a Deal → qualifiedtobuy. Pulsa «Run once», envía tu formulario y revisa la burbuja de cada módulo.",
        "Programación: reloj del disparador › At regular intervals 30 min · Advanced scheduling: L–V, 08:00–20:00.",
      ],
      copy: { label: "Copiar fórmula de puntuación", text: SCORE_FORMULA },
    },
    {
      id: "reservas",
      title: "Monta los escenarios 02 (reservas) y 03 (seguimiento)",
      minutes: 8,
      steps: [
        "Escenario nuevo › Webhooks › Custom webhook › Add › nombre «Cal.com reservas» › Copy address to clipboard. Pégala en el webhook de Cal.com y guarda.",
        "En Make pulsa «Redetermine data structure» y haz una reserva de prueba con el enlace rellenado: el webhook queda «successfully determined».",
        "Router: ruta 1 filtro triggerEvent = BOOKING_CREATED y payload.responses.deal_id.value existe → Update a Deal (presentationscheduled) + Create a Note. Ruta 2 BOOKING_CANCELLED → qualifiedtobuy. Ruta 3 sin deal_id → email de aviso.",
        "Escenario 03: HubSpot CRM › Search for Deals con dealstage = qualifiedtobuy, fecha de entrada en la etapa < {{addDays(now; -3)}} y seguimiento_d3 ≠ true. Después: contacto, email de recordatorio y Update a Deal seguimiento_d3 = true.",
        "Programa el 03: Days of the week L–V a las 09:00. Activa los tres (con Make Free sólo puedes tener 2 activos: deja el 03 en pausa hasta pasar a Core).",
      ],
      copy: { label: "Copiar email de recordatorio", text: REMINDER_EMAIL },
    },
    {
      id: "optimiza",
      title: "DNS, créditos y repaso de errores",
      minutes: 5,
      steps: [
        "Google Admin › Aplicaciones › Google Workspace › Gmail › Autenticar correo › Generar registro DKIM. Cópialo a tu DNS como TXT google._domainkey y pulsa «Iniciar autenticación».",
        "En el DNS: TXT @ v=spf1 include:_spf.google.com ~all y TXT _dmarc v=DMARC1; p=none; rua=mailto:dmarc@tudominio.",
        "Envía un email de bienvenida a la dirección de mail-tester.com y corrige hasta 9/10 o más.",
        "Pestaña Créditos Make de la hoja: mete tus formularios al mes y decide intervalo y plan.",
        "Repasa los 4 errores: IDs de etapa, encodeURL, casilla seguimiento_d3, consentimiento sin marcar.",
      ],
    },
    {
      id: "prueba",
      title: "Prueba de principio a fin",
      minutes: 4,
      steps: [
        "Rellena tu formulario con un email tuyo distinto del de la cuenta (truco: tunombre+prueba1@…).",
        "Escenario 01 › Run once: comprueba en HubSpot contacto, puntuación, negocio y etapa Enlace enviado.",
        "Abre el email: nombre y frase correctos; el enlace abre Cal.com con tus datos rellenados.",
        "Reserva: en segundos el negocio pasa a Reunión agendada con nota. Cancela y comprueba que vuelve.",
        "Borra el contacto, el negocio y los 12 de ejemplo del CSV antes de abrir el formulario al público.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Sistema de ventas automatizado · Plantilla PRO (HubSpot + Cal.com + Make)",
  template: SALES_TEMPLATE,
  filename: "plantilla-sistema-ventas-automatizado-pro.md",
  checklist: [
    { key: "numeros", label: "Embudo y valor del lead", detail: "Hoja rellena con tus tasas; sabes cuánto vale cada formulario y cada reserva." },
    { key: "propiedades", label: "Propiedades en HubSpot", detail: "tamano_equipo, presupuesto_mensual, urgencia, dolor_principal, lead_score_nexo, temperatura_lead y seguimiento_d3 creadas con su nombre interno." },
    { key: "pipeline", label: "Pipeline de 7 etapas", detail: "Etapas renombradas (IDs internos intactos) y probabilidades 10/20/40/60/80/100/0." },
    { key: "formulario", label: "Formulario con consentimiento", detail: "7 campos, casilla comercial sin marcar, enlace a la política de privacidad y redirección a gracias.html." },
    { key: "calcom", label: "Evento y webhook de Cal.com", detail: "Límites, recordatorios 24 h/1 h, pregunta oculta deal_id y webhook con secreto para creada y cancelada." },
    { key: "entrada", label: "Escenario 01 activo", detail: "Puntúa con switch(), crea contacto y negocio, envía el email según temperatura y mueve a qualifiedtobuy. Programado L–V 8–20 h." },
    { key: "reservas", label: "Escenario 02 activo", detail: "Webhook instantáneo: la reserva mueve el negocio a presentationscheduled con nota; la cancelación lo devuelve." },
    { key: "seguimiento", label: "Seguimiento día 3", detail: "Escenario 03 con filtro de 3 días y casilla seguimiento_d3 (o tarea en HubSpot si sigues en Make Free)." },
    { key: "dns", label: "SPF, DKIM y DMARC", detail: "Los tres registros publicados y 9/10 o más en mail-tester." },
    { key: "prueba", label: "Prueba de principio a fin", detail: "Formulario → email → reserva → etapa movida, comprobado y datos de prueba borrados." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu embudo funcionando solo: formulario con scoring, CRM, email con reserva rellenada, etapa que se mueve sola y seguimiento.",
  template: "Hoja del embudo y créditos, SOP módulo a módulo, emails y fórmulas de Make, CSV para HubSpot y landing con Cal.com.",
  checklist: "Propiedades, pipeline, consentimiento, Cal.com y webhook, 3 escenarios, DNS y prueba completa.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "CRM, formulario y pipeline",
      pick: {
        name: "HubSpot Smart CRM",
        signup: "https://app.hubspot.com/signup-hubspot/crm",
        why: "Formularios, propiedades personalizadas, pipeline de negocios y módulos nativos en Make, gratis.",
        plan: "Free hasta 2 usuarios. Starter desde 7 $/usuario/mes en pago anual (10 $ mensual), oferta para nuevos clientes.",
        deal: { text: "HubSpot for Startups: 90 % de descuento el primer año para fundadores en fase seed o serie A.", url: "https://www.hubspot.com/startups" },
      },
      reason:
        "Es el único de los tres que da gratis el formulario con consentimiento, las propiedades para puntuar y el pipeline en el mismo sitio, y Make tiene módulos para todo (Watch Submissions for a Form, Create a Deal, Search for Deals). Pipedrive no tiene plan gratuito y Attio es excelente pero no trae formularios.",
      alternatives: [
        {
          name: "Pipedrive",
          signup: "https://www.pipedrive.com/en/register",
          why: "El pipeline visual más ágil para quien vende a diario; muy bueno en actividades y previsiones.",
          plan: "Sin plan gratuito: prueba de 14 días. Lite desde 14 $/usuario/mes en pago anual.",
        },
        {
          name: "Attio",
          signup: "https://app.attio.com/welcome/sign-up",
          why: "CRM moderno que se rellena solo desde tu email y calendario; ideal si tu venta es muy relacional.",
          plan: "Free hasta 3 usuarios (50.000 registros). Plus 35 €/mes en pago anual.",
          deal: { text: "Programa para startups con financiación: 80 % en Pro anual el primer año (solicitar en los 90 días tras crear el espacio).", url: "https://attio.com/startups" },
        },
      ],
    },
    {
      job: "Agenda y reservas",
      pick: {
        name: "Cal.com",
        signup: "https://app.cal.com/signup",
        why: "Tipos de evento ilimitados, campos rellenables por URL y webhooks en el plan gratuito.",
        plan: "Free para uso individual. Teams 12 $/usuario/mes en pago anual (16 $ mensual), 14 días de prueba.",
      },
      reason:
        "Para que la reserva mueva el negocio sola hace falta un webhook. Cal.com lo incluye gratis (Calendly lo reserva a los planes de pago) y deja pasar el ID del negocio en una pregunta oculta rellenada desde el enlace. Sin ese detalle, alguien tendría que mover las tarjetas a mano.",
      alternatives: [
        {
          name: "Calendly",
          signup: "https://calendly.com/signup",
          why: "El estándar que tus clientes ya conocen; integración nativa con HubSpot en los planes de pago.",
          plan: "Free con 1 tipo de evento y sin webhooks. Standard 10 $/usuario/mes.",
          deal: { text: "17 % de ahorro con facturación anual en Standard (20 % en Teams).", url: "https://calendly.com/pricing" },
        },
        {
          name: "HubSpot Meetings",
          signup: "https://app.hubspot.com/signup-hubspot/sales",
          why: "Ya viene en tu HubSpot: la reserva queda registrada en el contacto sin integraciones.",
          plan: "Free: 1 enlace personal con marca de HubSpot. Starter: hasta 1.000 enlaces, sin marca.",
        },
      ],
    },
    {
      job: "Automatización entre herramientas",
      pick: {
        name: "Make",
        signup: "https://www.make.com/en/register",
        why: "Editor visual con router, filtros, funciones (switch, map, encodeURL) y webhooks instantáneos.",
        plan: "Free: 1.000 créditos/mes, 2 escenarios activos, cada 15 min. Core ≈ 9 $/mes en pago anual (10.000 créditos, ilimitados, desde 1 min).",
        deal: { text: "Make Startup Program: plan Teams gratis hasta 6 meses y 50 % los 3 meses siguientes (financiación hasta 5 M$, cliente nuevo).", url: "https://www.make.com/en/startup-program" },
      },
      reason:
        "El escenario 01 necesita router con tres rutas y fórmulas; Zapier Free sólo permite zaps de dos pasos y el multipaso empieza en 19,99 $/mes. n8n es potentísimo pero hay que alojarlo o pagar su nube desde 20 €/mes. Make lo hace todo por unos 9 $ al mes.",
      alternatives: [
        {
          name: "Zapier",
          signup: "https://zapier.com/sign-up",
          why: "El catálogo de integraciones más grande y el más fácil para empezar.",
          plan: "Free: 100 tareas/mes, sólo zaps de 2 pasos, cada 15 min. Professional desde 19,99 $/mes en pago anual.",
          deal: { text: "15 % de descuento para organizaciones sin ánimo de lucro.", url: "https://zapier.com/pricing" },
        },
        {
          name: "n8n",
          signup: "https://app.n8n.cloud/register",
          why: "Código abierto: autoalojado no tiene límite de ejecuciones; ideal si tienes perfil técnico.",
          plan: "Cloud Starter 20 €/mes en pago anual (2.500 ejecuciones), con prueba gratuita. Community Edition autoalojada.",
          deal: { text: "Start-up plan: 50 % en el plan Business para empresas de menos de 20 personas.", url: "https://n8n.io/pricing/startup-plan" },
        },
      ],
    },
    {
      job: "Correo desde tu dominio",
      pick: {
        name: "Google Workspace",
        signup: "https://workspace.google.com/business/signup/welcome",
        why: "Gmail con tu dominio, DKIM en dos clics y el módulo Gmail de Make sin pasos extra.",
        plan: "Business Starter 6,80 €/usuario/mes sin IVA (con compromiso anual se ahorra un 16 %). 14 días de prueba.",
        deal: { text: "Precio inicial con 20 % de descuento durante 3 meses para cuentas nuevas, según la página de precios.", url: "https://workspace.google.com/intl/es/pricing" },
      },
      reason:
        "Con una cuenta @gmail.com gratuita, Make exige crear tu propio proyecto de Google Cloud para conectar Gmail, y tus emails salen sin tu dominio. Workspace lo resuelve y te da DKIM. Brevo es mejor para envíos masivos y Microsoft 365 si tu empresa ya vive en Outlook.",
      alternatives: [
        {
          name: "Brevo",
          signup: "https://onboarding.brevo.com/account/register",
          why: "Email transaccional y marketing con plantillas; módulo propio en Make.",
          plan: "Free: 300 emails al día. Planes de pago según volumen.",
        },
        {
          name: "Microsoft 365 Empresa Básico",
          signup: "https://www.microsoft.com/es-es/microsoft-365/business/microsoft-365-business-basic",
          why: "Outlook con tu dominio; módulo Microsoft 365 Email en Make.",
          plan: "6,07 €/usuario/mes en pago anual, sin IVA.",
        },
      ],
    },
  ],
  files: [
    {
      file: "nexo-sistema-ventas.xlsx",
      label: "Modelo del embudo, scoring y créditos de Make (.xlsx)",
      description:
        "7 pestañas: Supuestos, Embudo (valor de cada formulario y pipeline ponderado), Scoring con desplegables y BUSCARV, Créditos Make (Free frente a Core), Escenarios y Dashboard con gráficos. Cambia sólo las celdas amarillas.",
    },
    {
      file: "nexo-sop-sistema-ventas.docx",
      label: "SOP del sistema, módulo a módulo (.docx)",
      description:
        "Propiedades de HubSpot con su nombre interno, IDs de etapa, configuración de Cal.com, los tres escenarios de Make en tablas, registros DNS, prueba completa y mantenimiento de los lunes.",
    },
    {
      file: "nexo-emails-y-formulas-make.md",
      label: "Emails y fórmulas de Make (.md)",
      description:
        "Los 5 emails (caliente, templado, frío, recordatorio y aviso interno), las fórmulas switch/map/encodeURL listas para pegar, los filtros del router y un JSON de ejemplo del webhook de Cal.com.",
    },
    {
      file: "hubspot-import-nexo.csv",
      label: "Contactos y negocios de ejemplo para HubSpot (.csv)",
      description:
        "12 contactos ficticios (example.com) con sus negocios repartidos por etapas, importe y fecha de cierre. Impórtalo como «Varios objetos» para probar el tablero y bórralo antes de producción.",
    },
    {
      file: "nexo-landing-diagnostico.zip",
      label: "Landing + página de gracias con Cal.com (.zip)",
      description:
        "index.html con hueco para el formulario de HubSpot, gracias.html con el calendario de Cal.com insertado, styles.css adaptable y modo oscuro. Lista para Netlify Drop; los comentarios «CAMBIA» dicen qué tocar.",
    },
  ],
  tricks: [
    {
      title: "Usa el ID interno de la etapa, no su nombre",
      body: "Al renombrar las etapas del pipeline por defecto, HubSpot conserva appointmentscheduled, qualifiedtobuy, presentationscheduled… Make los necesita así. Si creas un pipeline nuevo, los IDs son números: cópialos desde Ajustes › Pipelines › «Copiar ID interno».",
    },
    {
      title: "El ID del negocio viaja dentro del enlace de reserva",
      body: "Añade en Cal.com una pregunta oculta con identificador deal_id y monta el enlace con ?deal_id={{5.id}}. El webhook te lo devuelve en payload.responses.deal_id.value y sabes exactamente qué negocio mover, sin buscar por email.",
    },
    {
      title: "get(map()) para leer formularios de HubSpot",
      body: "Watch Submissions for a Form entrega values[] como pares nombre/valor. get(map(1.values; \"value\"; \"name\"; \"email\"); 1) lee el campo por su nombre interno y no se rompe si reordenas el formulario.",
    },
    {
      title: "Un trigger programado gasta créditos aunque no haya nada",
      body: "Cada 15 minutos, 24 h, son unas 2.900 comprobaciones al mes: casi tres veces el plan Free. En Advanced scheduling limita el 01 a L–V de 8 a 20 h cada 30 minutos (≈ 530) y deja los webhooks para lo que tiene que ser instantáneo.",
    },
    {
      title: "Región EU en Make, y para siempre",
      body: "El formulario de alta de Make deja elegir región EU o US. Para datos de clientes europeos elige EU: no se puede cambiar después sin crear otra organización y rehacer los escenarios.",
    },
    {
      title: "Incomplete executions para no perder leads",
      body: "En los ajustes del escenario activa «Allow storing of incomplete executions». Si HubSpot falla un momento, la ejecución se guarda y la reintentas desde el historial en vez de perder el formulario.",
    },
    {
      title: "Aviso al móvil sólo para los calientes",
      body: "El email interno lleva [CALIENTE] en el asunto. En Gmail crea un filtro con ese texto que lo marque como importante y activa las notificaciones de prioridad alta: te enteras en minutos sin vivir pegado al CRM.",
    },
    {
      title: "Prueba con alias y Run once",
      body: "Usa tunombre+prueba1@tudominio para cada prueba: llega a tu bandeja y HubSpot lo trata como contacto nuevo. Con «Run once» ves la burbuja de datos de cada módulo antes de activar nada.",
    },
  ],
};
