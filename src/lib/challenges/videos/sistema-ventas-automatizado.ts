import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 07 · Crea tu primer sistema de ventas automatizado
//
//  El caso que se construye en pantalla: «Nexo», un servicio inventado de
//  operaciones en remoto (asistencia de operaciones a tiempo parcial) para
//  agencias pequeñas. No es un cliente ni una marca real. Su oferta de
//  entrada es un diagnóstico gratuito de 30 minutos.
//
//  Herramientas, por orden: HubSpot (CRM gratuito: formulario, contactos y
//  pipeline de negocios), Calendly (la reserva) y Make (la automatización
//  que une las dos). Las tres tienen plan gratuito. Lo que el plan gratuito
//  NO hace se dice en voz alta: Make revisa cada 15 minutos y, con Calendly
//  gratis, la reserva no dispara la automatización: se mueve a mano.
// ══════════════════════════════════════════════════════════

export const FUNNEL_TEMPLATE = `Qué ofrezco en la primera llamada:
Quién debería reservarla:
Etapas del embudo:
Asunto del email de bienvenida:
Seguimiento si no reserva:`;

export const FUNNEL_EXAMPLE = `Qué ofrezco: un diagnóstico gratuito de 30 minutos
Quién debería reservarla: agencias de 3 a 15 personas en remoto
Etapas del embudo: Nuevo · Enlace enviado · Reunión · Propuesta · Cierre
Asunto de bienvenida: Tu diagnóstico de operaciones, aquí
Seguimiento: un único recordatorio amable a los 3 días`;

export const WELCOME_EMAIL = `Asunto: Tu diagnóstico de operaciones, aquí

Hola, [Nombre]:

Gracias por escribirnos. Me has contado que lo que más tiempo te quita es: «[Respuesta del formulario]».

En 30 minutos vemos tu caso y te digo qué haría yo primero. Sin compromiso.
Elige el hueco que mejor te vaya: [tu enlace de Calendly]

Un saludo,
[Tu nombre] · [Tu negocio]

Si no quieres recibir más correos sobre esto, respóndeme «baja» y no te volveré a escribir.`;

export const REMINDER_EMAIL = `Asunto: ¿Lo dejamos para otra semana?

Hola, [Nombre]:

Te escribí hace unos días con el enlace para tu diagnóstico. Por si se perdió entre correos, aquí lo tienes otra vez: [tu enlace de Calendly]

Si ahora no es buen momento, no pasa nada: respóndeme «más adelante» y te escribo dentro de un mes.

[Tu nombre]`;

export const SALES_TEMPLATE = `# Plantilla · Sistema de ventas automatizado (45 MIN CHALLENGE)

## 1. El embudo en cinco líneas
${FUNNEL_TEMPLATE}

## 2. HubSpot (CRM gratuito)
- Pipeline de negocios con estas etapas: Nuevo lead → Enlace enviado → Reunión agendada → Propuesta enviada → Ganado / Perdido.
  (Ajustes › Objetos › Negocios › Pipelines: renombra las etapas que vienen por defecto.)
- Formulario: Nombre, Email, Empresa y una pregunta abierta («¿Qué es lo que más tiempo te quita?»).
- Consentimiento: activa las opciones de protección de datos y añade la casilla de comunicaciones, sin marcar.
- Publícalo en tu web o comparte el enlace del formulario.

## 3. Calendly (plan gratuito)
- Un tipo de evento: «Diagnóstico de 30 min», videollamada.
- Conecta tu calendario para que no te reserven encima de otra cita.
- Disponibilidad realista y 10 minutos de margen entre reuniones.
- Una pregunta al reservar: «¿Qué te gustaría resolver en esta llamada?».

## 4. Make · Escenario 1: respuesta inmediata
1. HubSpot · Vigilar contactos nuevos (cada 15 min en el plan gratuito).
2. HubSpot · Crear negocio: «[Empresa] · Diagnóstico», etapa Nuevo lead, asociado al contacto.
3. Email (Gmail o el módulo de email de Make) · Enviar bienvenida con tu enlace de Calendly.
4. HubSpot · Actualizar negocio: etapa Enlace enviado.

## 5. Make · Escenario 2: seguimiento
1. Programado: cada día a las 9:00.
2. HubSpot · Buscar negocios en Enlace enviado sin cambios desde hace 3 días.
3. Email · Enviar recordatorio.
4. HubSpot · Actualizar negocio: añade una nota «Recordatorio enviado».

## 6. Cuando alguien reserva
- Con Calendly gratis: te llega el aviso por email; mueves la tarjeta a Reunión agendada (un clic).
- Con un plan de pago de Calendly, Make puede escuchar la reserva y moverla solo.

## Emails

### Bienvenida
${WELCOME_EMAIL}

### Recordatorio (día 3)
${REMINDER_EMAIL}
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
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy montas un sistema que responde a cada contacto nuevo, aunque estés en otra reunión."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Así funciona: alguien rellena tu formulario…"],
        [4500, "…entra en tu CRM como contacto y como oportunidad de venta…"],
        [9500, "…recibe un email con tu enlace para reservar…"],
        [14000, "…y si no reserva, a los tres días le llega un recordatorio."],
        [18000, "Tú sólo apareces en la llamada."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Tres herramientas, las tres con plan gratuito."],
        [3800, "HubSpot, el CRM: formulario, contactos y oportunidades."],
        [7600, "Calendly, para que reserven sin ir y venir de correos."],
        [11200, "Y Make, el pegamento que lo une todo."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 15000,
      captions: [
        [0, "Abre estas cuentas antes de empezar."],
        [3000, "HubSpot, con el CRM gratuito."],
        [6200, "Calendly, conectado a tu calendario."],
        [9600, "Y Make, con el correo desde el que vas a escribir."],
      ],
    },
    {
      id: "embudo",
      chapter: "preparacion",
      ms: 25000,
      checkpoint: "embudo",
      captions: [
        [0, "Antes de automatizar nada, dibuja tu embudo en cinco líneas."],
        [4500, "Nuestro ejemplo es Nexo: operaciones en remoto para agencias pequeñas."],
        [10000, "Qué ofreces en la primera llamada. Quién debería reservarla."],
        [14500, "Las etapas, el email de bienvenida y cuándo haces seguimiento."],
        [20500, "Te toca: escribe tu embudo."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "hubspot-pipeline",
      chapter: "workshop",
      ms: 23000,
      captions: [
        [0, "Empezamos en HubSpot, en Negocios."],
        [4000, "Viene con unas etapas por defecto. Las cambiamos por las de nuestro embudo."],
        [10000, "Nuevo lead, Enlace enviado, Reunión agendada, Propuesta y Cierre."],
        [16500, "Cada tarjeta es una oportunidad. Así ves de un vistazo cuánto tienes en juego."],
      ],
    },
    {
      id: "hubspot-formulario",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "crm",
      captions: [
        [0, "Ahora, el formulario: la puerta de entrada."],
        [4000, "Nombre, email, empresa y una pregunta abierta: qué es lo que más tiempo le quita."],
        [10500, "Esa respuesta la usaremos en el email. Suena a persona, no a robot."],
        [15500, "Y la casilla de consentimiento, sin marcar. Que lo decida quien rellena."],
        [20000, "Te toca: prepara tu pipeline y tu formulario."],
      ],
    },
    {
      id: "calendly-evento",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "calendly",
      captions: [
        [0, "Pasamos a Calendly. Creamos un tipo de evento: diagnóstico de 30 minutos."],
        [5500, "Disponibilidad realista y diez minutos de margen entre reuniones."],
        [11000, "Una sola pregunta al reservar: qué quiere resolver."],
        [15500, "Y copiamos el enlace. Es lo que irá en el email."],
        [20000, "Te toca: crea tu evento en Calendly."],
      ],
    },
    {
      id: "make-escenario",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Y ahora, Make. Creamos un escenario nuevo."],
        [4000, "Primer módulo: HubSpot, vigilar contactos nuevos."],
        [9000, "Segundo: crear un negocio en la etapa Nuevo lead, asociado a ese contacto."],
        [15000, "Tercero: enviar el email de bienvenida."],
        [19500, "Y cuarto: mover el negocio a Enlace enviado."],
        [24000, "Cuatro piezas. Cada una hace una sola cosa."],
      ],
    },
    {
      id: "make-email",
      chapter: "workshop",
      ms: 25000,
      checkpoint: "automatiza",
      captions: [
        [0, "Abrimos el módulo del email y lo escribimos con los datos del formulario."],
        [6000, "El nombre, y la frase con la que nos contó su problema."],
        [11000, "Pulsamos «Ejecutar una vez» y lo probamos con un contacto nuestro."],
        [16000, "Llega. Lo activamos: en el plan gratuito, Make revisa cada quince minutos."],
        [21000, "Te toca: monta tu escenario de respuesta."],
      ],
    },
    {
      id: "make-seguimiento",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "seguimiento",
      captions: [
        [0, "Segundo escenario: el seguimiento. La mayoría de ventas se pierden por no insistir."],
        [5500, "Cada mañana a las nueve, busca los negocios que llevan tres días en Enlace enviado."],
        [11500, "A cada uno le manda un recordatorio amable y deja una nota en HubSpot."],
        [16500, "Uno, no cinco. Insistir no es perseguir."],
        [20000, "Te toca: monta tu seguimiento."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "reglas",
      chapter: "optimizacion",
      ms: 23000,
      captions: [
        [0, "Tres buenas prácticas."],
        [3000, "Responde rápido: quince minutos le ganan a un día."],
        [7500, "Una sola acción en cada email: reservar."],
        [11500, "Y sé honesto con tu plan: con Calendly gratis, la reserva te llega por email…"],
        [16500, "…y mueves la tarjeta a Reunión agendada con un clic. Con un plan de pago, Make lo hace solo."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Activar sin probar con un contacto propio."],
        [8000, "Un email que suena a plantilla. Usa lo que te contaron."],
        [12500, "Y un pipeline que nadie mira. Quince minutos a la semana bastan."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 27000,
      checkpoint: "prueba",
      captions: [
        [0, "Prueba final, de principio a fin. Rellenamos nuestro formulario."],
        [5500, "El contacto aparece en HubSpot."],
        [9000, "Make lo recoge, crea el negocio y lo mueve a Enlace enviado."],
        [14000, "El email llega, con el nombre y la frase correctos."],
        [18500, "Reservamos en Calendly y movemos la tarjeta a Reunión agendada."],
        [23000, "Te toca: haz tu prueba completa."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu embudo capta, responde y hace seguimiento sin ti."],
        [5500, "Te llevas la plantilla del sistema, los dos emails y el checklist."],
        [11000, "Siguiente challenge: lanza tu primera campaña en Meta Ads."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "embudo",
      title: "Dibuja tu embudo",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las cinco líneas.",
        "La primera llamada tiene que ser algo que tu cliente quiera de verdad: un diagnóstico, una revisión, una propuesta.",
        "Decide ya cuándo harás el seguimiento: el sistema lo hará por ti.",
      ],
      copy: { label: "Copiar plantilla del embudo", text: FUNNEL_TEMPLATE },
    },
    {
      id: "crm",
      title: "Prepara tu pipeline y tu formulario en HubSpot",
      minutes: 7,
      steps: [
        "Ajustes › Objetos › Negocios › Pipelines: renombra las etapas como las de tu embudo.",
        "Marketing › Formularios › Crear: Nombre, Email, Empresa y una pregunta abierta.",
        "Activa las opciones de protección de datos y añade la casilla de comunicaciones, sin marcar.",
        "Publica el formulario y copia su enlace (o insértalo en tu landing).",
      ],
    },
    {
      id: "calendly",
      title: "Crea tu evento en Calendly",
      minutes: 5,
      steps: [
        "Conecta tu calendario (Google u Outlook) para evitar reservas solapadas.",
        "Nuevo tipo de evento: 30 minutos, videollamada, 10 minutos de margen después.",
        "Añade una pregunta: «¿Qué te gustaría resolver en esta llamada?».",
        "Copia el enlace del evento.",
      ],
    },
    {
      id: "automatiza",
      title: "Monta el escenario de respuesta en Make",
      minutes: 10,
      steps: [
        "Make › Crear escenario › HubSpot: vigilar contactos nuevos y conecta tu cuenta.",
        "Añade HubSpot: crear negocio (etapa Nuevo lead, asociado al contacto).",
        "Añade tu email (Gmail o el módulo de email de Make) con el texto de bienvenida. Con una cuenta @gmail.com, Make puede pedirte pasos extra para conectarla: sigue su guía.",
        "Añade HubSpot: actualizar negocio a Enlace enviado.",
        "«Ejecutar una vez» con un contacto tuyo, comprueba el email y activa el escenario.",
      ],
      copy: { label: "Copiar email de bienvenida", text: WELCOME_EMAIL },
    },
    {
      id: "seguimiento",
      title: "Monta el seguimiento automático",
      minutes: 6,
      steps: [
        "Nuevo escenario, programado cada día a las 9:00.",
        "HubSpot: buscar negocios en Enlace enviado sin cambios desde hace 3 días.",
        "Email: enviar el recordatorio. HubSpot: añadir una nota «Recordatorio enviado».",
        "Pruébalo con un negocio de prueba antes de activarlo.",
      ],
      copy: { label: "Copiar email de recordatorio", text: REMINDER_EMAIL },
    },
    {
      id: "prueba",
      title: "Haz la prueba de principio a fin",
      minutes: 4,
      steps: [
        "Rellena tu formulario con un email tuyo distinto del de la cuenta.",
        "Espera a la siguiente revisión de Make y comprueba contacto, negocio y etapa en HubSpot.",
        "Abre el email, reserva en Calendly y mueve la tarjeta a Reunión agendada.",
        "Borra el contacto y el negocio de prueba.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: SALES_TEMPLATE,
  filename: "plantilla-sistema-ventas-automatizado.md",
  checklist: [
    { key: "embudo", label: "Embudo escrito", detail: "Oferta de entrada, cliente, etapas, bienvenida y seguimiento en cinco líneas." },
    { key: "pipeline", label: "Pipeline en HubSpot", detail: "Las etapas del CRM coinciden con las de tu embudo." },
    { key: "formulario", label: "Formulario con consentimiento", detail: "Cuatro campos, casilla de comunicaciones sin marcar, publicado o insertado en tu web." },
    { key: "calendly", label: "Evento de Calendly", detail: "Calendario conectado, margen entre reuniones y una pregunta al reservar." },
    { key: "respuesta", label: "Respuesta automática", detail: "Escenario activo: contacto nuevo → negocio → email → Enlace enviado." },
    { key: "seguimiento", label: "Seguimiento a los 3 días", detail: "Escenario programado que envía un único recordatorio y deja nota en HubSpot." },
    { key: "prueba", label: "Prueba completa", detail: "Has pasado por todo el embudo con un contacto propio y lo has borrado después." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu embudo funcionando: formulario, CRM, email con reserva y seguimiento automático.",
  template: "El sistema en 6 pasos (HubSpot, Calendly, dos escenarios de Make) + los dos emails.",
  checklist: "Pipeline, formulario con consentimiento, Calendly, respuesta, seguimiento y prueba.",
};
