import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 10 · Crea una newsletter profesional desde cero
//
//  El caso que se construye en pantalla: «Huso», una newsletter inventada
//  que llega cada martes a quien trabaja en remoto: una idea, una
//  herramienta, tres ofertas de trabajo en remoto y un recurso. No es una
//  publicación ni una marca real.
//
//  Herramientas: Beehiiv (la plataforma: publicación, captación, editor y
//  envío) y Canva (la cabecera). Las dos tienen plan gratuito. Lo que tiene
//  que ver con la ley va en el guion sin rebajas: consentimiento explícito,
//  doble confirmación, baja en un clic y nada de importar listas sin permiso.
// ══════════════════════════════════════════════════════════

export const PROMISE_TEMPLATE = `Para quién escribo:
Qué se lleva en cada número:
Cada cuánto llega (día y hora):
Formato fijo (secciones):
Por qué suscribirse (en una frase):`;

export const PROMISE_EXAMPLE = `Para quién: gente que trabaja en remoto desde cualquier país
Qué se lleva: ideas y oportunidades que puede usar esa misma semana
Cada cuánto: los martes a las 8:00 (hora de Madrid)
Formato fijo: 1 idea · 1 herramienta · 3 ofertas · 1 recurso
Por qué suscribirse: cinco minutos de lectura que te ahorran horas`;

export const ISSUE_TEMPLATE = `ASUNTO (menos de 50 caracteres): [el beneficio de este número]
TEXTO DE VISTA PREVIA: [completa el asunto, no lo repitas]

[CABECERA 1200 × 400]

Hola, [nombre si lo tienes]:
[Dos frases: de qué va este número y por qué te importa esta semana.]

1 · LA IDEA
[Un párrafo. Una sola idea, con un ejemplo.]

2 · LA HERRAMIENTA
[Nombre] — [para qué sirve en una frase] — [enlace]

3 · TRES OFERTAS
- [Puesto] · [Empresa] · [Zona horaria o país] — [enlace]
- …
- …

4 · EL RECURSO
[Un enlace que merezca la pena guardar, y por qué.]

[UNA SOLA LLAMADA A LA ACCIÓN]
¿Te ha servido? Respóndeme a este email y cuéntame qué te gustaría en el siguiente.

[Pie: quién envía, dirección postal, enlace de baja — Beehiiv lo añade]`;

export const WELCOME_TEMPLATE = `Asunto: Ya estás dentro. Esto es lo que llega cada martes

Hola:

Gracias por suscribirte a [nombre de la newsletter].
Cada [día] a las [hora] te llega: [formato fijo].

Una cosa: respóndeme a este email con una línea contándome a qué te dedicas. Así sé qué contarte, y tu correo aprende que mis emails no son spam.

Hasta el [día],
[Tu nombre]`;

export const NEWSLETTER_TEMPLATE = `# Plantilla · Newsletter profesional (45 MIN CHALLENGE)

## 1. La promesa en cinco líneas
${PROMISE_TEMPLATE}

## 2. Beehiiv · Publicación
- Nombre, descripción (tu promesa en una frase) y categoría.
- Nombre del remitente: una persona o la marca, siempre el mismo.
- Email de respuesta: uno que leas.
- Dirección postal del pie: la piden las normas antispam.

## 3. Beehiiv · Captación (con consentimiento)
- Doble confirmación (double opt-in) activada.
- Texto junto al formulario: qué recibirá, cada cuánto y que puede darse de baja con un clic.
- Enlace a tu política de privacidad.
- Email de bienvenida (abajo).
- Nunca importes contactos que no te han dado permiso para escribirles.

## 4. Canva · Cabecera
- 1200 × 400 px, exporta en PNG.
- Nombre de la newsletter, una línea con la promesa y tus colores.

## 5. Plantilla de cada número
${ISSUE_TEMPLATE}

## 6. Antes de enviar
- Envía un email de prueba y ábrelo en el móvil.
- Revisa enlaces, asunto, vista previa y que se ve el enlace de baja.
- Programa: mismo día y misma hora, siempre.

## Email de bienvenida
${WELCOME_TEMPLATE}
`;

export const VIDEO: VideoScript = {
  slug: "newsletter",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy creas tu newsletter: la plataforma, la plantilla y tu primer número, programado."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: tu newsletter, llegando a la bandeja de entrada."],
        [5000, "Con una cabecera propia y un formato que se repite cada semana…"],
        [10000, "…una página para que la gente se suscriba, con su consentimiento…"],
        [15000, "…y el primer número, programado para el martes a las ocho."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Dos herramientas, las dos con plan gratuito."],
        [3500, "Beehiiv: la plataforma donde escribes, captas y envías."],
        [8500, "Y Canva, para la cabecera."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, abre estas cuentas."],
        [3000, "Beehiiv, en el plan gratuito, con el email desde el que vas a escribir."],
        [7500, "Canva, gratis."],
        [10000, "Y ten a mano tu logotipo o tus colores, si los tienes."],
      ],
    },
    {
      id: "promesa",
      chapter: "preparacion",
      ms: 25000,
      checkpoint: "promesa",
      captions: [
        [0, "Una newsletter no empieza en la plataforma. Empieza en una promesa."],
        [4500, "Nuestro ejemplo es Huso, para quien trabaja en remoto desde cualquier país."],
        [9500, "Para quién escribes y qué se lleva en cada número."],
        [13500, "Cada cuánto llega, con un formato fijo que sea fácil de cumplir."],
        [18000, "Y por qué suscribirse, en una frase."],
        [21000, "Te toca: escribe tu promesa."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "beehiiv-publicacion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Entramos en Beehiiv y creamos la publicación."],
        [4000, "Nombre, y como descripción, la promesa en una frase."],
        [9000, "En los ajustes: el nombre del remitente, siempre el mismo."],
        [13500, "Un email de respuesta que leas de verdad."],
        [17500, "Y la dirección postal del pie: la piden las normas antispam."],
      ],
    },
    {
      id: "beehiiv-captacion",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "plataforma",
      captions: [
        [0, "Ahora, la captación. Activamos la doble confirmación."],
        [4500, "Quien se suscribe recibe un email y confirma. Así sabes que el permiso es real."],
        [10000, "Junto al formulario, decimos qué va a recibir, cada cuánto y que puede darse de baja con un clic."],
        [16500, "Y escribimos el email de bienvenida. Le pedimos que nos responda: ayuda a no caer en spam."],
        [22000, "Te toca: crea tu publicación y tu captación."],
      ],
    },
    {
      id: "canva-cabecera",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pasamos a Canva. Diseño de mil doscientos por cuatrocientos píxeles."],
        [5000, "El nombre, grande. Debajo, la promesa en una línea."],
        [10000, "Tus colores, y un detalle que se reconozca semana tras semana."],
        [15000, "Descargamos en PNG y lo subimos a Beehiiv."],
      ],
    },
    {
      id: "plantilla",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "plantilla",
      captions: [
        [0, "Ahora, la plantilla de cada número. En el editor de Beehiiv."],
        [4500, "Arriba, la cabecera. Un saludo corto."],
        [8500, "Y las cuatro secciones fijas: la idea, la herramienta, tres ofertas y el recurso."],
        [15000, "Al final, una sola llamada a la acción: que te respondan."],
        [19500, "Con un formato fijo, cada martes sólo tienes que rellenar huecos."],
        [22500, "Te toca: diseña tu cabecera y monta tu plantilla."],
      ],
    },
    {
      id: "primer-numero",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Escribimos el primer número sobre la plantilla."],
        [4500, "El asunto: el beneficio de este número, en menos de cincuenta caracteres."],
        [10500, "El texto de vista previa completa el asunto. No lo repite."],
        [15500, "Y cada sección, corta: se lee en el móvil, entre dos tareas."],
        [21000, "Cinco minutos de lectura. Ésa era la promesa."],
      ],
    },
    {
      id: "envio",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "campana",
      captions: [
        [0, "Antes de enviar a nadie, un email de prueba a ti."],
        [4500, "Lo abrimos en el móvil: la cabecera, los enlaces, el pie con la baja."],
        [10000, "Y lo programamos: martes, ocho de la mañana. Siempre el mismo día y la misma hora."],
        [17500, "Te toca: escribe y programa tu primer número."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "buenas-practicas",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro buenas prácticas."],
        [3000, "Cumple tu calendario. La constancia vale más que la perfección."],
        [8000, "Un asunto concreto: lo que gana quien lo abre."],
        [12500, "Una sola llamada a la acción en cada número."],
        [17000, "Y pide respuestas. Una conversación ayuda más a tu entrega que cualquier truco."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Importar tus contactos sin su permiso. Además de ilegal, te manda a spam."],
        [8500, "Un asunto como «Newsletter número uno»."],
        [12500, "Y escribir sobre ti en lugar de para quien lee."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. Nos suscribimos con otro email."],
        [4500, "Llega la confirmación, confirmamos, y llega la bienvenida."],
        [10000, "En el panel: un suscriptor, confirmado."],
        [13500, "Y el primer número, programado para el martes a las ocho."],
        [18000, "Te toca: haz tu prueba de suscripción."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu newsletter creada, con captación legal y su primer número programado."],
        [5500, "Te llevas la plantilla de cada número, el email de bienvenida y el checklist."],
        [11000, "Siguiente challenge: construye tu primer agente de IA para tu negocio."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "promesa",
      title: "Escribe tu promesa",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las cinco líneas.",
        "Elige una frecuencia que puedas cumplir durante tres meses. Mejor quincenal y constante que semanal y a ratos.",
        "El formato fijo es tu atajo: secciones que se repiten en cada número.",
      ],
      copy: { label: "Copiar plantilla de la promesa", text: PROMISE_TEMPLATE },
    },
    {
      id: "plataforma",
      title: "Crea tu publicación y tu captación en Beehiiv",
      minutes: 8,
      steps: [
        "beehiiv.com → crea tu cuenta y tu publicación: nombre, descripción y categoría.",
        "Ajustes: nombre del remitente, email de respuesta y dirección postal del pie.",
        "Activa la doble confirmación (double opt-in) en los ajustes de suscripción.",
        "En tu página de suscripción, añade el texto de consentimiento y el enlace a tu política de privacidad.",
        "Escribe tu email de bienvenida.",
      ],
      copy: { label: "Copiar email de bienvenida", text: WELCOME_TEMPLATE },
    },
    {
      id: "plantilla",
      title: "Diseña tu cabecera y monta tu plantilla",
      minutes: 9,
      steps: [
        "Canva › Crear diseño › 1200 × 400 px: nombre, promesa en una línea y tus colores. Descarga en PNG.",
        "Beehiiv › Nueva publicación: sube la cabecera y añade un saludo corto.",
        "Crea tus secciones fijas con encabezados (escribe / para ver los bloques).",
        "Cierra con una sola llamada a la acción.",
      ],
      copy: { label: "Copiar plantilla de cada número", text: ISSUE_TEMPLATE },
    },
    {
      id: "campana",
      title: "Escribe y programa tu primer número",
      minutes: 10,
      steps: [
        "Rellena la plantilla: cada sección, corta y con un solo enlace principal.",
        "Asunto de menos de 50 caracteres con el beneficio; vista previa que lo complete.",
        "Envíate un email de prueba y ábrelo en el móvil.",
        "Programa el envío para tu día y tu hora.",
      ],
    },
    {
      id: "revisa",
      title: "Haz tu prueba de suscripción",
      minutes: 4,
      steps: [
        "Suscríbete desde tu página con un email distinto al de la cuenta.",
        "Confirma la suscripción y comprueba que llega la bienvenida.",
        "Mira en el panel que el suscriptor aparece como activo.",
        "Comprueba que el primer número está programado y que el enlace de baja funciona.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: NEWSLETTER_TEMPLATE,
  filename: "plantilla-newsletter-profesional.md",
  checklist: [
    { key: "promesa", label: "Promesa escrita", detail: "Para quién, qué se lleva, cada cuánto, formato fijo y por qué suscribirse." },
    { key: "remitente", label: "Remitente y pie", detail: "Nombre del remitente, email de respuesta y dirección postal configurados." },
    { key: "consentimiento", label: "Consentimiento", detail: "Doble confirmación activada, texto claro junto al formulario y política de privacidad enlazada." },
    { key: "bienvenida", label: "Email de bienvenida", detail: "Llega al confirmar y pide una respuesta." },
    { key: "cabecera", label: "Cabecera", detail: "1200 × 400 px, legible en el móvil y subida a Beehiiv." },
    { key: "plantilla", label: "Plantilla de número", detail: "Secciones fijas y una única llamada a la acción." },
    { key: "prueba", label: "Email de prueba", detail: "Revisado en el móvil: enlaces, asunto, vista previa y enlace de baja." },
    { key: "programado", label: "Primer número programado", detail: "Con fecha y hora fijas, las mismas que prometes." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu newsletter en Beehiiv, con captación legal y el primer número programado.",
  template: "Promesa en 5 líneas, plantilla de cada número y email de bienvenida.",
  checklist: "Promesa, remitente, consentimiento, bienvenida, cabecera, plantilla, prueba y envío.",
};
