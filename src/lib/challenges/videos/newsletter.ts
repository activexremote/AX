import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 10 · Crea una newsletter profesional desde cero (PRO)
//
//  El caso que se construye en pantalla: «Huso», una newsletter inventada
//  que llega cada martes a quien trabaja en remoto: una idea, una
//  herramienta, tres ofertas y un recurso. No es una publicación ni una marca
//  real, y sus cifras (visitas, conversión, aperturas) son ilustrativas: salen
//  del modelo de crecimiento que se descarga, en su escenario base.
//
//  Herramientas, por orden: Beehiiv (plataforma), Canva (cabecera), Netlify
//  Drop (página de suscripción propia) y mail-tester (prueba de entrega).
//  Lo legal va sin rebajas: consentimiento expreso (LSSI art. 21 y RGPD),
//  doble confirmación, baja en un clic y nada de importar listas sin permiso.
//
//  Enlaces, precios y menús comprobados el 2 de diciembre de 2026.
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

export const CONSENT_TEXT = `Al suscribirte aceptas recibir la newsletter semanal [Nombre] por email.
Te enviaremos un correo para confirmar la suscripción (doble confirmación).
Puedes darte de baja con un clic en cualquier envío.
Responsable: [Nombre o razón social]. Finalidad: enviarte la newsletter. Base legal: tu consentimiento.
Destinatario: beehiiv, Inc. (EE. UU.), con garantías adecuadas. Derechos y más información: [enlace a tu política de privacidad].`;

export const WELCOME_TEMPLATE = `Asunto: Ya estás dentro. Esto es lo que llega cada martes
Vista previa: Y una pregunta rápida para saber qué contarte.

Hola:

Gracias por suscribirte a [nombre de la newsletter].
Cada [día] a las [hora] te llega: [formato fijo].

Una cosa: respóndeme a este email con una línea contándome a qué te dedicas. Así sé qué contarte, y tu correo aprende que mis emails no son spam.

Hasta el [día],
[Tu nombre]`;

export const ISSUE_TEMPLATE = `ASUNTO (30–50 caracteres): [el beneficio de este número]
VISTA PREVIA (40–90 caracteres): [completa el asunto, no lo repite]

[CABECERA 1200 × 400, se ve a 600 px]

Hola:
[Dos frases: de qué va este número y por qué te importa esta semana.]

1 · LA IDEA
[60–90 palabras. Una sola idea, con un ejemplo.]

2 · LA HERRAMIENTA
[Nombre] — [para qué sirve en una frase] — [enlace]

3 · TRES OFERTAS
- [Puesto] · [Empresa] · [Zona horaria o país] — [enlace]
- …
- …

4 · EL RECURSO
[Un enlace que merezca la pena guardar, y por qué.]

[UNA SOLA LLAMADA A LA ACCIÓN]
¿Te ha servido? Respóndeme y cuéntame qué quieres en el siguiente.

[Pie: remitente, dirección postal y baja — Beehiiv lo añade]`;

export const EDITOR_PROMPT = `Eres la editora jefa de [Huso], una newsletter semanal en español de España para [personas que trabajan en remoto desde cualquier país]. Llega los [martes a las 8:00, hora de Madrid] y se lee en cinco minutos en el móvil.

FORMATO FIJO: 1 · La idea (60–90 palabras, un ejemplo) · 2 · La herramienta · 3 · Tres ofertas (puesto · empresa · zona horaria · enlace) · 4 · El recurso · Cierre con UNA llamada a la acción.

ESTILO: segunda persona, frases cortas, lenguaje inclusivo neutro, sin emojis. Cifras solo si te las doy; si falta un dato, escribe [DATO PENDIENTE]. No inventes empresas, ofertas, enlaces ni testimonios. Máximo 450 palabras.

ENTREGA: 1) cinco asuntos de 30–50 caracteres con su recuento y una nota del 1 al 10, y el que recomiendas; 2) tres vistas previas de 40–90 caracteres que completen el asunto; 3) el número completo; 4) lista de comprobación (caracteres, palabras, enlaces, datos pendientes).

Con estas notas, escribe el número [n]:
TEMA: [del calendario editorial]
LA IDEA: [tus notas]
LA HERRAMIENTA: [nombre + enlace]
OFERTAS: [las tres con su enlace]
EL RECURSO: [enlace + por qué]
CTA: [Respóndeme / Comparte / Vota]`;

export const DMARC_RECORD = `Tipo: TXT
Nombre: _dmarc
Valor: v=DMARC1; p=none; rua=mailto:dmarc@tudominio.com`;

export const NEWSLETTER_TEMPLATE = `# Playbook · Newsletter profesional (45 MIN CHALLENGE · PRO)

Caso de ejemplo inventado: «Huso», newsletter semanal para quien trabaja en remoto.
Enlaces, precios y menús comprobados el 2 de diciembre de 2026.

## 1. La promesa en cinco líneas
${PROMISE_TEMPLATE}

Ejemplo:
${PROMISE_EXAMPLE}

## 2. El modelo antes de la plataforma
Abre huso-modelo-crecimiento-y-metricas.xlsx:
- Supuestos (celdas amarillas): visitas semanales a tu página, conversión, altas por Recomendaciones, bajas por envío, CPM.
- Escenarios › C3: Pesimista / Base / Optimista.
- Dashboard: suscriptores en la semana 13 y 26, semana en la que pasas de 1.000 y semana en la que necesitas el plan Lite (el Free llega a 2.500).
Escenario base de Huso: 350 visitas/semana × 18 % de conversión + 15 altas por Recomendaciones → 1.134 en la semana 13 y 2.148 en la 26.

## 3. Beehiiv · Alta y ajustes
- Alta: app.beehiiv.com/signup (Free hasta 2.500 suscriptores). Activa los 14 días de prueba de Pro sin tarjeta para configurar los referidos.
- Settings › Publication: nombre, descripción (tu promesa en una frase) y categoría.
- Settings › Emails › Email Sending Details: Sender name («Lucía de Huso»: persona + marca) y Reply-to email (uno que leas).
- Settings › Emails › Email Footer Details: dirección postal (la piden las normas antispam).

## 4. Beehiiv · Consentimiento
- Settings › Emails › Preset Emails › Double Opt-in Email: activado.
- Smart Nudge: activado (un único recordatorio a las 48 h a quien no confirma).
- Welcome Email: el de abajo.
- Texto junto al formulario:
${CONSENT_TEXT}
- Nunca importes contactos que no te han dado permiso expreso (LSSI art. 21). Nada de listas compradas ni scraping.

## 5. Página de suscripción propia (huso-pagina-suscripcion.zip)
- Beehiiv › Grow › Subscribe Forms › Get embed code: copia la URL del src del iframe y pégala en data-embed (index.html).
- Busca «CAMBIA» en index.html y styles.css.
- Arrastra la carpeta a app.netlify.com/drop. Dominio propio: Site configuration › Domain management.
- Enlaza siempre con UTM: ?utm_source=linkedin&utm_medium=post

## 6. Canva · Cabecera
- Crear un diseño › Tamaño personalizado › 1200 × 400 px. Se verá a 600 px: texto de 48 px o más.
- Exporta en PNG y súbela como primer bloque de la plantilla.

## 7. Plantilla de cada número
${ISSUE_TEMPLATE}

## 8. Prompt de sistema del editor (prompt-editor-newsletter.md)
${EDITOR_PROMPT}

## 9. Antes de programar
- Send test email a Gmail y a Outlook; ábrelos en el móvil.
- mail-tester.com: envía el test a la dirección que te da. Objetivo ≥ 9/10.
- Schedule: martes 8:00, zona horaria Europe/Madrid. Siempre el mismo día y la misma hora.

## 10. Entregabilidad (cuando conectes tu dominio de envío, plan Lite)
- SPF (TXT @), DKIM (CNAME [selector]._domainkey) y DMARC (TXT _dmarc): copia los valores exactos que te da Beehiiv.
- Empieza DMARC así:
${DMARC_RECORD}
- Gmail y Yahoo: baja en un clic, quejas por debajo del 0,1 % (nunca 0,3 %).

## 11. Crecimiento
- Grow › Recommendations (Free): recomienda tres newsletters afines.
- Grow › Referral Program (Lite/Pro o prueba): 3 referidos = plantilla · 10 = sesión de 20 min · 25 = mención.
- Calendario editorial de 12 semanas: huso-calendario-editorial-12-semanas.csv.

## 12. Métricas por número (pestaña de la hoja)
- Apertura: solo para comparar (Apple MPP la infla). CTR sano: 3–8 %.
- Bajas > 0,5 % sostenido: revisa la promesa. Quejas ≥ 0,3 %: para.

## Email de bienvenida
${WELCOME_TEMPLATE}

Aviso: los textos legales son plantillas orientativas. Revísalos con un profesional y con la guía de la AEPD (aepd.es).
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
        [300, "Esto es un 45 MIN CHALLENGE, en versión PRO."],
        [3600, "Hoy montas una newsletter profesional: plataforma, captación legal, plantilla y tu primer número programado."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado, con un caso de ejemplo: Huso, una newsletter para quien trabaja en remoto."],
        [5500, "Llega cada martes a las ocho, con una cabecera propia y cuatro secciones fijas."],
        [10500, "Tiene su página de suscripción, con doble confirmación y el texto legal."],
        [15500, "Y por detrás, un modelo de crecimiento y una nota de entrega de nueve sobre diez."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Primero, la plataforma. Comparamos las tres mejores del mercado."],
        [4500, "Kit: gratis hasta diez mil suscriptores. Muy fuerte en automatizaciones y venta de productos."],
        [10000, "Ghost: código abierto y sin comisiones, pero de pago desde el primer día si no te lo alojas tú."],
        [15500, "Y Beehiiv: nacida para newsletters. Web con buen SEO, red de recomendaciones gratis y programa de referidos."],
        [22000, "Elegimos Beehiiv: es la que más hace crecer una newsletter nueva sin pagar."],
      ],
    },
    {
      id: "stack",
      chapter: "objetivo",
      ms: 18000,
      captions: [
        [0, "El resto del equipo, una herramienta por trabajo."],
        [3500, "Canva, para la cabecera."],
        [6500, "Netlify Drop, para publicar tu propia página de suscripción en un minuto."],
        [11000, "Y mail-tester, para saber si tu email llega a la bandeja de entrada antes de enviarlo."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Enlaces y cuentas. Abre estas pestañas antes de empezar."],
        [3500, "app.beehiiv.com/signup. Al crear la cuenta, acepta los catorce días de prueba de Pro: no piden tarjeta."],
        [9500, "canva.com, con tu cuenta de Google."],
        [12500, "app.netlify.com/drop: ni siquiera necesitas cuenta para la primera subida."],
        [16500, "Y mail-tester.com, que se usa sin registro."],
      ],
    },
    {
      id: "promesa",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "promesa",
      captions: [
        [0, "Una newsletter no empieza en la plataforma. Empieza en una promesa."],
        [4000, "Para quién escribes y qué se lleva en cada número."],
        [8500, "Cada cuánto llega: día y hora fijos."],
        [12000, "Un formato fijo, para que cada semana sólo rellenes huecos."],
        [16000, "Y por qué suscribirse, en una frase."],
        [20000, "Te toca: escribe tu promesa."],
      ],
    },
    {
      id: "modelo",
      chapter: "preparacion",
      ms: 30000,
      checkpoint: "modelo",
      captions: [
        [0, "Antes de construir, los números. Abre la hoja del modelo de crecimiento."],
        [4500, "En Supuestos, cambia sólo las celdas amarillas: visitas semanales, conversión de la página y bajas por envío."],
        [11000, "Huso parte de ciento veinte personas que le han dado permiso, y trescientas cincuenta visitas a la semana."],
        [17000, "La pestaña Cálculo lo proyecta veintiséis semanas, con fórmulas."],
        [22000, "Escenario base: mil ciento treinta y cuatro suscriptores en la semana trece. Ése es tu objetivo medible."],
        [26500, "Te toca: rellena tus supuestos."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "beehiiv-alta",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Entramos en Beehiiv y creamos la publicación."],
        [3500, "Nombre: Huso. La dirección web sale sola: huso punto beehiiv punto com."],
        [8500, "La descripción es tu promesa en una frase. Sale en la web, en las recomendaciones y en Google."],
        [14500, "Activamos la prueba de catorce días del plan Pro."],
        [18500, "Al terminar, si no pagas, vuelves al plan gratuito sin perder nada."],
      ],
    },
    {
      id: "beehiiv-emails",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, Settings y Emails. Aquí se decide si te abren."],
        [4000, "Sender name: el nombre de una persona y la marca. Lucía de Huso abre más que «Newsletter»."],
        [10000, "Reply-to: un email que leas de verdad. Las respuestas mejoran tu entrega."],
        [15000, "Y en el pie, la dirección postal. La piden las normas antispam."],
        [20000, "Guardamos."],
      ],
    },
    {
      id: "beehiiv-optin",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "plataforma",
      captions: [
        [0, "La parte legal, en la misma pantalla: Preset Emails."],
        [3500, "Activamos Double Opt-in. Quien se suscribe confirma desde su correo: el permiso queda demostrado."],
        [9500, "Activamos Smart Nudge: un único recordatorio, a las cuarenta y ocho horas, a quien no ha confirmado."],
        [15000, "Y escribimos el email de bienvenida. Termina pidiendo una respuesta."],
        [20000, "En España, la ley exige consentimiento expreso. Nada de importar tu agenda."],
        [23000, "Te toca: configura tu publicación."],
      ],
    },
    {
      id: "canva-cabecera",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "La cabecera, en Canva. Tamaño personalizado: mil doscientos por cuatrocientos."],
        [5000, "Se verá a seiscientos píxeles en el móvil: el nombre, grande; la promesa, en una línea."],
        [10500, "Tus colores, y un detalle que se reconozca cada semana."],
        [15000, "Exportamos en PNG. La usaremos en la plantilla y en la página."],
      ],
    },
    {
      id: "pagina-suscripcion",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "captacion",
      captions: [
        [0, "Ahora, tu página de suscripción. Abre el ZIP que te has descargado."],
        [4000, "En Beehiiv, Grow, Subscribe Forms: copiamos la dirección del formulario incrustado."],
        [9500, "La pegamos en index.html, en data-embed. Cada cosa a cambiar lleva un comentario."],
        [15000, "Junto al formulario, el texto de consentimiento: quién, para qué y cómo darse de baja."],
        [20000, "Arrastramos la carpeta a Netlify Drop. En segundos, está publicada."],
        [24500, "Te toca: publica tu página."],
      ],
    },
    {
      id: "plantilla",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La plantilla de cada número, en el editor de Beehiiv."],
        [4000, "Escribe una barra y salen los bloques: imagen, encabezado, botón, separador."],
        [9500, "Arriba, la cabecera. Después, las cuatro secciones fijas."],
        [14500, "Al final, una sola llamada a la acción: que te respondan."],
        [19000, "La guardamos como plantilla. Cada número nuevo sale de aquí."],
      ],
    },
    {
      id: "primer-numero",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "numero",
      captions: [
        [0, "El primer número. Abrimos el prompt de sistema del editor, en Claude."],
        [4500, "Le damos las notas del calendario editorial: tema, idea, herramienta, ofertas y recurso."],
        [10500, "Devuelve cinco asuntos con sus caracteres y una nota. Elegimos el de cuarenta y cinco."],
        [16500, "Y la vista previa completa el asunto, no lo repite."],
        [21000, "Revisamos cada dato. Si pone dato pendiente, lo buscas tú. La IA no inventa ofertas."],
        [25000, "Te toca: escribe tu primer número."],
      ],
    },
    {
      id: "envio",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "envio",
      captions: [
        [0, "Antes de enviar a nadie, una prueba de entrega."],
        [3500, "En mail-tester copiamos la dirección de un solo uso y le enviamos el email de prueba desde Beehiiv."],
        [9500, "Resultado: nueve con seis sobre diez. Firma correcta, sin listas negras, enlaces sanos."],
        [15000, "Lo abrimos en el móvil: cabecera, enlaces y el pie con la baja."],
        [19000, "Y lo programamos: martes a las ocho, hora de Madrid."],
        [23000, "Te toca: prueba y programa."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "entregabilidad",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Entregabilidad, cuando conectes tu propio dominio de envío."],
        [4000, "Tres registros en tu DNS. SPF dice quién puede enviar por tu dominio."],
        [9000, "DKIM firma cada email. DMARC dice qué hacer si algo falla, y te manda informes."],
        [15000, "Empieza DMARC en p igual a none. A las cuatro semanas sin fallos, súbelo a quarantine."],
        [20500, "Gmail y Yahoo piden baja en un clic y quejas por debajo del cero coma tres por ciento."],
      ],
    },
    {
      id: "crecimiento",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Tres motores de crecimiento."],
        [3000, "Recomendaciones: recomiendas tres newsletters afines, y ellas a ti. Está en el plan gratuito."],
        [9000, "Referidos: cada suscriptor tiene su enlace. Tres referidos, una plantilla. Diez, una sesión."],
        [15500, "Y contenido reutilizado: cada número se convierte en un post, con su enlace y su UTM."],
        [21000, "El calendario editorial de doce semanas ya trae los temas y las llamadas a la acción."],
      ],
    },
    {
      id: "metricas",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cada martes, apunta las métricas del envío en la hoja."],
        [4000, "La apertura está inflada por el Mail de Apple. Úsala sólo para compararte contigo."],
        [9500, "Lo fiable es el clic: entre un tres y un ocho por ciento es sano."],
        [14500, "El semáforo avisa: el número seis tuvo un asunto genérico, más bajas y dos quejas."],
        [20000, "Rojo significa parar y revisar la captación."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Tres errores típicos, con su arreglo."],
        [3500, "Importar tus contactos sin permiso. Es ilegal, y te manda a spam. Arreglo: doble confirmación desde cero."],
        [10000, "Un asunto como «Newsletter número seis». Arreglo: el beneficio, en menos de cincuenta caracteres."],
        [16500, "Y no tener remitente de persona ni email de respuesta. Arreglo: Lucía de Huso, y una bandeja que lees."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. Nos suscribimos desde la página con otro email."],
        [4500, "En Beehiiv aparece como pendiente. Llega la confirmación y confirmamos."],
        [10000, "Pasa a activo, con su origen: utm source prueba."],
        [14000, "Llega la bienvenida. Y el número uno, programado para el martes."],
        [18500, "Te toca: haz tu prueba completa."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu newsletter, con captación legal, página propia y su primer número programado."],
        [5500, "Te llevas el modelo de crecimiento, el playbook, la página, el calendario y el prompt del editor."],
        [11000, "Siguiente challenge: construye tu primer agente de IA para tu negocio."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "promesa",
      title: "Escribe tu promesa en cinco líneas",
      minutes: 3,
      steps: [
        "Copia la plantilla y rellena las cinco líneas, una frase por línea.",
        "Frecuencia: elige un día y una hora que puedas cumplir doce números seguidos.",
        "Formato fijo: de tres a cinco secciones con nombre propio (serán los encabezados de cada número).",
        "Guárdala: la descripción de Beehiiv y el titular de tu página salen de aquí.",
      ],
      copy: { label: "Copiar plantilla de la promesa", text: PROMISE_TEMPLATE },
    },
    {
      id: "modelo",
      title: "Rellena el modelo de crecimiento",
      minutes: 4,
      steps: [
        "Abre huso-modelo-crecimiento-y-metricas.xlsx (Excel, Numbers o Google Sheets › Archivo › Importar).",
        "Pestaña Supuestos: cambia solo las celdas amarillas (B4 suscriptores iniciales con permiso, B5 visitas semanales, B6 conversión, B9 bajas por envío).",
        "Pestaña Escenarios › C3: prueba Pesimista y Base.",
        "Pestaña Dashboard: apunta tu objetivo de la semana 13 y la semana en la que necesitarías el plan Lite.",
      ],
    },
    {
      id: "plataforma",
      title: "Crea y configura tu publicación en Beehiiv",
      minutes: 8,
      steps: [
        "app.beehiiv.com/signup › crea la publicación: nombre, subdominio y la promesa como descripción. Acepta la prueba de 14 días de Pro (sin tarjeta).",
        "Settings › Emails › Email Sending Details: Sender name «Tu nombre de [Marca]» y un Reply-to email que leas.",
        "Settings › Emails › Email Footer Details: tu dirección postal.",
        "Settings › Emails › Preset Emails: activa Double Opt-in Email y Smart Nudge.",
        "Preset Emails › View Welcome Email › Edit Email: pega la bienvenida y guarda (Save).",
      ],
      copy: { label: "Copiar email de bienvenida", text: WELCOME_TEMPLATE },
    },
    {
      id: "captacion",
      title: "Diseña la cabecera y publica tu página de suscripción",
      minutes: 7,
      steps: [
        "Canva › Crear un diseño › Tamaño personalizado 1200 × 400 px: nombre grande y la promesa en una línea. Compartir › Descargar › PNG.",
        "Descomprime huso-pagina-suscripcion.zip y busca «CAMBIA» en index.html.",
        "Beehiiv › Grow › Subscribe Forms › Get embed code: pega la URL del src del iframe en data-embed.",
        "Pon tus datos en el texto de consentimiento, privacidad.html y aviso-legal.html.",
        "Arrastra la carpeta a app.netlify.com/drop y abre la URL en el móvil.",
      ],
      copy: { label: "Copiar texto de consentimiento", text: CONSENT_TEXT },
    },
    {
      id: "numero",
      title: "Escribe tu primer número con el prompt del editor",
      minutes: 9,
      steps: [
        "Claude › Proyectos › Nuevo proyecto › Instrucciones: pega prompt-editor-newsletter.md con tus datos.",
        "Pega las notas de la semana 1 del calendario editorial (CSV).",
        "Elige un asunto de 30–50 caracteres y una vista previa que lo complete.",
        "Beehiiv › Start writing › usa tu plantilla y pega el texto. Rellena cada [DATO PENDIENTE] tú.",
      ],
      copy: { label: "Copiar prompt del editor", text: EDITOR_PROMPT },
    },
    {
      id: "envio",
      title: "Prueba la entrega y programa",
      minutes: 5,
      steps: [
        "mail-tester.com › copia la dirección de un solo uso.",
        "Beehiiv › en el número › Send test email a esa dirección › en mail-tester, pulsa el botón para ver la nota. Objetivo: 9/10 o más.",
        "Envíate otra prueba a Gmail y ábrela en el móvil: cabecera, enlaces, baja.",
        "Publish › Schedule: tu día y tu hora, zona horaria Europe/Madrid.",
      ],
    },
    {
      id: "revisa",
      title: "Haz la prueba completa de suscripción",
      minutes: 4,
      steps: [
        "Abre tu página de Netlify con ?utm_source=prueba y suscríbete con un email distinto al de la cuenta.",
        "Beehiiv › Audience › Subscribers: aparece como pendiente.",
        "Confirma desde el correo: pasa a activo y llega la bienvenida.",
        "Comprueba que el número 1 sale en Posts como programado y que el enlace de baja funciona.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Playbook de newsletter profesional: promesa, Beehiiv, consentimiento, plantilla, entregabilidad y crecimiento",
  template: NEWSLETTER_TEMPLATE,
  filename: "playbook-newsletter-profesional.md",
  checklist: [
    { key: "promesa", label: "Promesa y modelo", detail: "Promesa en cinco líneas y objetivo de la semana 13 sacado del modelo de crecimiento." },
    { key: "remitente", label: "Remitente", detail: "Sender name de persona + marca, Reply-to que lees y dirección postal en Email Footer Details." },
    { key: "consentimiento", label: "Doble confirmación", detail: "Double Opt-in Email y Smart Nudge activados en Settings › Emails › Preset Emails." },
    { key: "texto-legal", label: "Texto de consentimiento", detail: "Responsable, finalidad, base legal, destinatario y baja junto al formulario; privacidad enlazada." },
    { key: "pagina", label: "Página de suscripción", detail: "Publicada en Netlify con el formulario incrustado de Beehiiv y probada en el móvil." },
    { key: "bienvenida", label: "Bienvenida", detail: "Welcome Email que llega al confirmar y pide una respuesta." },
    { key: "plantilla", label: "Plantilla", detail: "Cabecera 1200 × 400, cuatro secciones fijas y una única llamada a la acción, guardada como plantilla." },
    { key: "entrega", label: "Prueba de entrega", detail: "mail-tester con nota de 9/10 o más, y prueba abierta en Gmail en el móvil." },
    { key: "programado", label: "Primer número programado", detail: "Asunto de 30–50 caracteres y envío programado en tu día y hora (Europe/Madrid)." },
    { key: "metricas", label: "Métricas", detail: "Pestaña «Métricas por número» lista para apuntar CTR, bajas y quejas tras el envío." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu newsletter en Beehiiv con doble confirmación, página de suscripción propia y el primer número programado con nota de entrega ≥ 9/10.",
  template: "Modelo de crecimiento en Excel, playbook en Word, página de suscripción en ZIP, calendario editorial en CSV y prompt del editor.",
  checklist: "Promesa, remitente, doble confirmación, texto legal, página, bienvenida, plantilla, prueba de entrega, programación y métricas.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Escribir, captar y enviar la newsletter",
      pick: {
        name: "Beehiiv",
        signup: "https://app.beehiiv.com/signup",
        why: "Plataforma nativa de newsletter: editor, web con SEO, formularios, Recomendaciones y referidos.",
        plan: "Free: hasta 2.500 suscriptores y envíos ilimitados. Lite: desde 49 USD/mes en pago anual (59 USD en mensual), sube con la lista.",
        deal: {
          text: "14 días de prueba del plan Pro al crear la cuenta, sin tarjeta; si no pagas, vuelves al Free.",
          url: "https://www.beehiiv.com/support/article/22101553752471-what-s-available-during-a-free-trial",
        },
      },
      reason:
        "Para una newsletter nueva, lo que cuesta es crecer, y Beehiiv trae los motores dentro: la red de Recomendaciones va en el plan gratuito, el programa de referidos se configura en la prueba y la web de la publicación posiciona en Google. Kit da más suscriptores gratis, pero su fuerte son las automatizaciones de venta; Ghost no cobra comisión, pero se paga desde el primer día si no te lo alojas.",
      alternatives: [
        {
          name: "Kit",
          signup: "https://app.kit.com/users/signup",
          why: "La mejor para creadores que venden productos digitales y secuencias automáticas.",
          plan: "Free: hasta 10.000 suscriptores (sin automatizaciones visuales). Creator: desde 39 USD/mes (1.000 suscriptores); ahorro del 17 % en anual.",
          deal: { text: "14 días de prueba de Creator o Pro sin tarjeta.", url: "https://kit.com/pricing" },
        },
        {
          name: "Ghost(Pro)",
          signup: "https://account.ghost.org/signup",
          why: "Código abierto, 0 % de comisión en suscripciones de pago y web de publicación potente.",
          plan: "Starter: 18 USD/mes en pago anual (1.000 miembros). Publisher: 29 USD/mes. Autoalojado: gratis.",
        },
      ],
    },
    {
      job: "Diseñar la cabecera y las piezas visuales",
      pick: {
        name: "Canva",
        signup: "https://www.canva.com/signup",
        why: "Tamaño personalizado, kit de marca y exportación en PNG en dos clics.",
        plan: "Gratis para la cabecera. Pro: de pago (precio por país en canva.com/pricing).",
      },
      reason:
        "La cabecera es un PNG de 1200 × 400 que se actualiza poco: Canva lo hace en cinco minutos con plantillas de cabecera de email y guarda tus colores. Figma es mejor si ya diseñas producto; Adobe Express, si ya pagas Adobe.",
      alternatives: [
        {
          name: "Figma",
          signup: "https://www.figma.com/signup",
          why: "Control al píxel y componentes reutilizables para todo el sistema visual.",
          plan: "Starter: gratis. Professional: 16 USD/mes por asiento completo.",
          deal: { text: "Programa educativo para estudiantes y centros docentes.", url: "https://www.figma.com/education/" },
        },
        {
          name: "Adobe Express",
          signup: "https://new.express.adobe.com/",
          why: "Plantillas y Adobe Fonts; encaja si ya trabajas con Adobe.",
          plan: "Gratis sin tarjeta. Premium: de pago (precio por país en adobe.com/express/pricing).",
        },
      ],
    },
    {
      job: "Publicar tu propia página de suscripción",
      pick: {
        name: "Netlify Drop",
        signup: "https://app.netlify.com/drop",
        why: "Arrastras la carpeta y tienes una URL con HTTPS al momento; dominio propio con SSL en el plan gratuito.",
        plan: "Free: 0 USD, 300 créditos al mes, dominios propios con SSL. Pro: 20 USD/mes.",
      },
      reason:
        "La página del ZIP es HTML estático: no necesita servidor ni compilación. Netlify Drop es lo único que no pide ni Git ni terminal, y el plan gratuito incluye dominio propio con certificado. Vercel y GitHub Pages piden repositorio o limitan el uso comercial.",
      alternatives: [
        {
          name: "Vercel",
          signup: "https://vercel.com/signup",
          why: "Excelente si después conviertes la página en una app con Next.js.",
          plan: "Hobby: gratis, para proyectos personales. Pro: 20 USD/mes.",
        },
        {
          name: "GitHub Pages",
          signup: "https://github.com/signup",
          why: "Gratis y versionado con Git.",
          plan: "Gratis con repositorio público; 1 GB por sitio y 100 GB/mes de ancho de banda (límite flexible). No admite uso como tienda.",
        },
      ],
    },
    {
      job: "Probar que el email llega a la bandeja de entrada",
      pick: {
        name: "mail-tester",
        signup: "https://www.mail-tester.com/",
        why: "Le envías tu email real y te da una nota sobre 10 con SPF, DKIM, listas negras, enlaces y contenido.",
        plan: "Gratis con límite diario, sin registro; créditos de pago para más pruebas.",
      },
      reason:
        "Prueba el email exacto que vas a enviar, desde Beehiiv, en un minuto y sin cuenta. MXToolbox revisa tu dominio, no el email; GlockApps simula bandejas reales, pero en el plan gratuito sólo da dos pruebas.",
      alternatives: [
        {
          name: "MXToolbox Email Health",
          signup: "https://mxtoolbox.com/emailhealth",
          why: "Revisa el DNS, las listas negras y los registros SPF, DKIM y DMARC de tu dominio.",
          plan: "Gratis: una revisión cada 24 horas. Planes de pago para monitorizar.",
        },
        {
          name: "GlockApps",
          signup: "https://app.glockapps.com/register",
          why: "Te dice en qué carpeta cae tu email en Gmail, Outlook y Yahoo, e incluye informes DMARC.",
          plan: "Free: 2 pruebas de spam y 10.000 mensajes DMARC. Essential: 59 USD/mes.",
          deal: { text: "Pago anual con ahorro del 30 % respecto al mensual.", url: "https://www.glockapps.com/pricing/" },
        },
      ],
    },
  ],
  files: [
    {
      file: "huso-modelo-crecimiento-y-metricas.xlsx",
      label: "Modelo de crecimiento y métricas (Excel)",
      description:
        "Seis pestañas: Instrucciones, Supuestos (celdas amarillas), Escenarios con selector, Cálculo a 26 semanas, Dashboard con gráficos y Métricas por número con semáforo de bajas y quejas. Lo rellenas en el checkpoint del modelo y cada martes tras el envío.",
    },
    {
      file: "huso-playbook-newsletter.docx",
      label: "Playbook de la newsletter (Word)",
      description:
        "La configuración de Beehiiv menú a menú, el texto de consentimiento, la secuencia de bienvenida de tres emails, la plantilla de número, el checklist de envío, los registros SPF/DKIM/DMARC y los umbrales de métricas.",
    },
    {
      file: "huso-pagina-suscripcion.zip",
      label: "Página de suscripción (HTML + CSS + JS)",
      description:
        "Página responsive y accesible con el formulario incrustado de Beehiiv (o botón con UTM), texto de consentimiento, privacidad y aviso legal de ejemplo. Busca «CAMBIA», pega tu formulario y arrástrala a Netlify Drop.",
    },
    {
      file: "huso-calendario-editorial-12-semanas.csv",
      label: "Calendario editorial de 12 semanas (CSV)",
      description:
        "Fechas de envío, tema, idea, herramienta, asunto en borrador, llamada a la acción y estado. Se importa en Google Sheets, Notion o Airtable y es la entrada del prompt del editor.",
    },
    {
      file: "prompt-editor-newsletter.md",
      label: "Prompt de sistema del editor (Markdown)",
      description:
        "Instrucciones para un proyecto de Claude, un GPT o una Gem: formato fijo, estilo, reglas de asunto y vista previa, y cuatro prompts (número, asuntos A/B, revisión antispam y post de LinkedIn).",
    },
  ],
  tricks: [
    {
      title: "Sender name de persona, no de marca",
      body: "En Settings › Emails, activa «Use Post's Author Name as Sender Name» o escribe «Lucía de Huso». En la bandeja de entrada se lee primero el remitente: una persona se abre más que un logotipo.",
    },
    {
      title: "Usa la prueba de 14 días para dejar montados los referidos",
      body: "Durante la prueba de Pro puedes crear hasta tres hitos del Referral Program. Créalos el primer día con premios que no cuestan dinero (una plantilla, una sesión de 20 minutos, una mención): son lo que más tarda en configurarse.",
    },
    {
      title: "Smart Nudge recupera altas perdidas",
      body: "Con la doble confirmación, parte de la gente no confirma. Smart Nudge envía un único recordatorio a las 48 horas: activa los dos interruptores juntos en Preset Emails.",
    },
    {
      title: "UTM en cada enlace a tu página",
      body: "Comparte la página con ?utm_source=linkedin&utm_medium=post. Beehiiv guarda el origen de cada suscriptor y sabrás qué canal funciona sin instalar nada más.",
    },
    {
      title: "Escribe «/» en el editor",
      body: "En el editor de Beehiiv, una barra en una línea vacía abre todos los bloques: imagen, botón, separador, encabezado. Guarda el número 1 como plantilla y crea cada número desde ella.",
    },
    {
      title: "mail-tester antes de cada cambio de plantilla",
      body: "No hace falta en cada envío, pero sí cada vez que cambias la cabecera, añades un patrocinador o conectas un dominio. Por debajo de 8/10, mira el apartado de la firma (DKIM) y los enlaces acortados.",
    },
    {
      title: "DMARC por fases",
      body: "Cuando conectes tu dominio, publica DMARC en p=none con rua para recibir informes. Tras 2–4 semanas sin fallos de tus propios envíos, sube a p=quarantine. Saltarte la fase de informes puede mandar tus emails legítimos a spam.",
    },
    {
      title: "Ojo con la apertura",
      body: "La Protección de privacidad de Mail de Apple marca como abiertos emails que nadie ha leído. Para decidir, usa clics, respuestas y referidos; la apertura, sólo para comparar tus números entre sí.",
    },
  ],
};
