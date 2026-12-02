import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 02 · Construye tu landing page en 45 minutos (versión PRO)
//
//  El caso que se construye en pantalla: «Órbita», una asesoría fiscal online
//  para nómadas digitales. Es inventado a propósito —no es un cliente ni una
//  marca real— y sus cifras son ilustrativas.
//
//  El embudo completo: Claude (mapa de mensaje y copy) → Framer (construir y
//  publicar) → Cal.com (reservar la llamada en /gracias) → Google Tag Manager
//  con GA4, píxel de Meta y Consent Mode v2 (medir cumpliendo el RGPD).
//  Los descargables viven en private/challenges/landing-page/ y los genera
//  scripts/challenges/landing-page/build.py.
// ══════════════════════════════════════════════════════════

export const BRIEF_TEMPLATE = `Qué vendo:
A quién (situación + deseo):
Qué problema le quito:
Cómo lo dice el cliente:
Por qué deberían creerme:
Objeción principal:
Oferta de entrada:
Acción única:`;

export const BRIEF_EXAMPLE = `Qué vendo: asesoría fiscal online para freelancers que trabajan desde otro país
A quién: freelancers españoles que pasan más de 3 meses al año fuera
Qué problema le quito: no saben dónde tributar y temen una sanción
Cómo lo dice el cliente: «no sé si tengo que tributar aquí o en España»
Por qué deberían creerme: gestores colegiados, respuesta escrita en 24 h
Objeción principal: «seguro que es caro» y «ya tengo gestor»
Oferta de entrada: diagnóstico gratuito de 20 minutos con informe
Acción única: reservar el diagnóstico`;

export const PROMPT_SYSTEM = `Eres copywriter senior de respuesta directa especializado en landing pages de servicios profesionales en España.
Tu trabajo: convertir el brief del conocimiento del proyecto en el texto de una landing de 7 bloques que consiga UNA acción.
Reglas:
1. Una sola acción en toda la página. Todos los botones llevan a ella.
2. El titular habla del RESULTADO del cliente, no de la empresa. Menos de 10 palabras.
3. Usa las palabras exactas del cliente cuando estén en el conocimiento del proyecto.
4. Nada de prueba inventada: ni testimonios, ni cifras, ni logos que no estén en el brief. Si falta, márcalo con [FALTA PRUEBA] y propone alternativas verificables.
5. Frases de 20 palabras como máximo. Segunda persona. Sin superlativos vacíos.
6. Español de España, lenguaje inclusivo neutro.
7. Si falta un dato del brief, pregúntalo antes de escribir.
8. En temas fiscales, legales o laborales no prometas resultados concretos.
Formato: Markdown, un encabezado por bloque con Titular / Texto / Botón / Nota para diseño.`;

export const PROMPT_MAPA = `Antes de escribir la landing, hazme el mapa de mensaje a partir del brief:
1. Cliente ideal en una frase (situación + deseo).
2. Dolor principal y dos secundarios, con las palabras del cliente.
3. Resultado prometido (concreto, sin exagerar).
4. Mecanismo: por qué funciona nuestra forma de hacerlo (1 frase).
5. Las 5 objeciones que frenan la compra, de más a menos importante.
6. La prueba disponible y la que falta [FALTA PRUEBA].
7. La acción única y qué recibe a cambio.
Devuélvelo en una tabla: Elemento | Contenido.`;

export const PROMPT_STRUCTURE = `Con el mapa de mensaje, escribe la landing en 7 bloques:
1 Hero · 2 Problema · 3 Solución · 4 Prueba · 5 Cómo funciona · 6 Preguntas frecuentes · 7 Llamada a la acción + formulario.
Para cada bloque: Titular, Texto (máx. 2 frases o 3 viñetas), Botón (si lo lleva) y Nota para diseño.
En Preguntas frecuentes, responde las 5 objeciones del mapa, una por pregunta.
Formulario: máximo 3 campos y botón con el beneficio («Quiero mi…»), nunca «Enviar».`;

export const PROMPT_HEADLINES = `Dame 8 titulares alternativos para el hero, 2 por cada fórmula:
A) Resultado sin objeción · B) Para quién + resultado · C) Pregunta de dolor · D) Mecanismo + tiempo.
Puntúa cada uno de 1 a 5 en Claridad, Especificidad, Beneficio y Credibilidad, y suma el total.
Devuélvelo en una tabla ordenada de mayor a menor y recomienda uno en una frase.`;

export const PROMPT_FRAMER = `Landing page de una sola página para [tu negocio], en español.
Estilo: limpio, mucho aire, tipografía sans, color principal [HEX].
7 secciones en este orden, con estos titulares y textos exactos (no inventes texto):
[pega aquí los 7 bloques de Claude]
Última sección: formulario con los campos Nombre, Email y País, y botón «[texto del botón]».
Todos los botones enlazan a la sección del formulario. Menú con 3 anclas: Cómo funciona, Precio, Preguntas.`;

export const PROMPT_AUDIT = `Actúa como auditor de conversión. Revisa la landing final (abajo) y devuelve una tabla Punto | OK/Falla | Arreglo:
1. ¿Se entiende qué es, para quién y qué hacer en 5 segundos?
2. ¿Hay una sola acción?
3. ¿El titular habla del resultado del cliente?
4. ¿Cada bloque tiene un solo mensaje?
5. ¿Las preguntas responden objeciones reales?
6. ¿Hay alguna afirmación sin prueba?
7. ¿El botón dice lo que consigue la persona?
8. ¿El formulario pide solo lo imprescindible?
9. ¿Qué texto sobra? (cítalo)
10. ¿Hay promesas que requieran revisión legal?
LANDING:
[pega aquí el texto final]`;

/** El plan de etiquetas de GTM que se monta en el vídeo (y en la hoja de cálculo). */
export const GTM_TAGS = [
  { name: "GA4 · Etiqueta de Google", type: "Etiqueta de Google", trigger: "Initialization – All Pages", consent: "analytics_storage" },
  { name: "Meta · PageView", type: "Meta Pixel (plantilla)", trigger: "Initialization – All Pages", consent: "ad_storage" },
  { name: "GA4 · generate_lead", type: "Evento de GA4", trigger: "Page Path contiene /gracias", consent: "analytics_storage" },
  { name: "Meta · Lead", type: "Meta Pixel · Lead", trigger: "Page Path contiene /gracias", consent: "ad_storage" },
  { name: "GA4 · book_appointment", type: "Evento de GA4", trigger: "Page Path contiene /reserva-confirmada", consent: "analytics_storage" },
  { name: "Meta · Schedule", type: "Meta Pixel · Schedule", trigger: "Page Path contiene /reserva-confirmada", consent: "ad_storage" },
] as const;

export const LANDING_TEMPLATE = `# Landing de 7 bloques · Framework, prompts y plan de medición

45 MIN CHALLENGE · ActiveXRemote · versión PRO.
Caso de ejemplo: «Órbita», asesoría fiscal online para nómadas digitales (empresa ficticia, cifras ilustrativas).

El embudo que montas: **anuncio o enlace → landing → formulario → /gracias con calendario → /reserva-confirmada**.
Cada flecha se mide con Google Tag Manager, con el consentimiento de cookies por delante.

---

## 1. Brief de 8 líneas

\`\`\`
${BRIEF_TEMPLATE}
\`\`\`

Ejemplo (Órbita):

\`\`\`
${BRIEF_EXAMPLE}
\`\`\`

## 2. Los 7 bloques y sus reglas

| # | Bloque | Regla | Órbita |
|---|---|---|---|
| 1 | Hero | Resultado del cliente en < 10 palabras + a quién + 1 botón + microcopy de riesgo | Trabaja desde cualquier país sin miedo a Hacienda · [Quiero mi diagnóstico gratis] · Sin compromiso |
| 2 | Problema | 3 frases entre comillas, como las diría el cliente | «No sé si tengo que tributar aquí o en España» |
| 3 | Solución | 3 tarjetas de beneficio, no una lista de servicios | Residencia fiscal clara · Papeles al día · Un gestor siempre |
| 4 | Prueba | Solo prueba verdadera: credenciales, proceso, garantía | Gestores colegiados · 24 h · 20 min |
| 5 | Cómo funciona | 3 pasos con verbo + precio «desde» | Reservas · Hablamos 20 min · Recibes tu plan · desde 79 €/mes |
| 6 | Preguntas | Las 4–5 objeciones del mapa de mensaje | ¿Es gratis? · Ya tengo gestor · Llevo meses sin presentar |
| 7 | CTA + formulario | Repite la promesa · 3 campos · botón con beneficio · privacidad no premarcada | Nombre · Email · País · [Quiero mi diagnóstico gratis] |

## 3. Prompts (Claude → Proyecto)

### Instrucciones del proyecto
\`\`\`
${PROMPT_SYSTEM}
\`\`\`

### Prompt 1 · Mapa de mensaje
\`\`\`
${PROMPT_MAPA}
\`\`\`

### Prompt 2 · Los 7 bloques
\`\`\`
${PROMPT_STRUCTURE}
\`\`\`

### Prompt 3 · Titulares con puntuación
\`\`\`
${PROMPT_HEADLINES}
\`\`\`

### Prompt 4 · Para el generador con IA de Framer
\`\`\`
${PROMPT_FRAMER}
\`\`\`

### Prompt 5 · Auditoría antes de publicar
\`\`\`
${PROMPT_AUDIT}
\`\`\`

## 4. Formulario y reservas

- Framer: formulario con **Nombre, Email, País** + casilla de privacidad. Panel derecho → **Send To**: Email (y Webhook si usas un CRM). Al enviar, **redirige a /gracias**.
- /gracias: **ajustes de la página → SEO → ocultar de buscadores (noindex)**. Insert → **Embed** con tu enlace de Cal.com.
- Cal.com: tipo de evento «Diagnóstico 20 min», búfer de 10 min, aviso mínimo de 4 h, pregunta obligatoria «¿Desde qué país trabajas?». En **Confirmación → Redirect on booking**: \`https://tu-dominio/reserva-confirmada\`.

## 5. Plan de etiquetas (Google Tag Manager)

| Etiqueta | Tipo | Activador | Consentimiento |
|---|---|---|---|
${GTM_TAGS.map((t) => `| ${t.name} | ${t.type} | ${t.trigger} | ${t.consent} |`).join("\n")}

Instalación en Framer: **Site Settings → Code**: fragmento 1 al **inicio de <head>**, fragmento 2 al **inicio de <body>**, en todas las páginas.
Consentimiento: componente **Cookie Banner** de Framer conectado al mismo contenedor (Google Consent Mode v2, todo denegado por defecto).
GA4 → Administrar → **Eventos clave**: marca generate_lead y book_appointment.

## 6. Embudo de ejemplo (ilustrativo)

| Paso | Órbita |
|---|---|
| Presupuesto de anuncios | 600 €/mes a 0,45 € por clic → 1.333 clics |
| Visitas totales | 1.633 (con 300 orgánicas) |
| Leads (6 %) | 98 → CPL 6,12 € |
| Reservas (45 %) | 44 |
| Clientes (80 % asisten, 25 % cierran) | 8,8 → CAC 68 € |
| LTV (79 € × 10 meses × 65 % margen) | 513,50 € → LTV/CAC 7,5 |

Sustituye las cifras por las tuyas en la hoja «plan-medicion-y-embudo.xlsx».

---
Aviso: los textos legales (privacidad, cookies) son orientativos. Revísalos con un profesional antes de publicar.
`;

export const CHECKLIST = [
  { key: "mensaje", label: "Mensaje en 5 segundos", detail: "Titular de resultado (< 10 palabras), una sola acción y todos los botones apuntan al formulario." },
  { key: "formulario", label: "Formulario de 3 campos", detail: "Nombre, email y país; botón con beneficio; casilla de privacidad sin premarcar; envío de prueba recibido en tu correo." },
  { key: "gracias", label: "Página /gracias", detail: "El formulario redirige a /gracias, que está en noindex y lleva el calendario de Cal.com incrustado." },
  { key: "reserva", label: "Reserva medida", detail: "Cal.com redirige a /reserva-confirmada al reservar; recordatorios 24 h y 1 h activos." },
  { key: "gtm", label: "Google Tag Manager", detail: "Fragmentos en el inicio de <head> y de <body> de todas las páginas; contenedor publicado (no solo en vista previa)." },
  { key: "eventos", label: "Eventos de conversión", detail: "generate_lead y book_appointment en GA4 DebugView y marcados como eventos clave; Lead y Schedule en «Probar eventos» de Meta." },
  { key: "consentimiento", label: "Consent Mode v2", detail: "Banner con Aceptar y Rechazar al mismo nivel; todo denegado por defecto; el píxel no se carga si se rechaza." },
  { key: "utm", label: "URLs con UTM", detail: "Cada anuncio usa una URL de la pestaña UTM y la fuente aparece en GA4 → Adquisición de tráfico." },
  { key: "rendimiento", label: "Rendimiento móvil", detail: "PageSpeed móvil con LCP < 2,5 s y CLS < 0,1; botón visible sin scroll en 390 px." },
  { key: "dominio", label: "Dominio y Search Console", detail: "Publicada con HTTPS (subdominio de Framer o dominio propio) y propiedad verificada en Search Console." },
] as const;

export const LANDING_VIDEO: VideoScript = {
  slug: "landing-page",
  scenes: [
    // ── Objetivo ────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3600, "En 45 minutos vas a tener una landing publicada, que capta, agenda y mide."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado, con un caso de ejemplo: Órbita, una asesoría fiscal ficticia."],
        [5500, "Una landing de siete bloques, con un titular que habla del resultado del cliente."],
        [10500, "Al enviar el formulario, la persona llega a una página de gracias y reserva hora."],
        [16000, "Y por debajo, cada paso se mide: lead, reserva y origen del clic. Con consentimiento."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 30000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas y nos quedamos con una."],
        [5000, "El copy, con Claude: sigue instrucciones largas y respeta el tono mejor que las demás."],
        [11000, "La web, con Framer: diseño libre, formularios nativos y publicas en un clic."],
        [17000, "Las reservas, con Cal.com: gratis, varios tipos de evento y redirección al reservar."],
        [23000, "Y la medición, con Google Tag Manager: GA4, Meta y consentimiento en un solo sitio."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Abre estas cuentas antes de empezar. Los enlaces exactos están debajo del vídeo."],
        [5000, "Claude y Framer, con tu email de trabajo."],
        [9500, "Cal.com, conectando tu Google Calendar para que no te reserven encima de otra cosa."],
        [15000, "Tag Manager y Analytics, con la misma cuenta de Google."],
        [19500, "Y el Administrador de eventos de Meta, si vas a hacer anuncios."],
      ],
    },
    {
      id: "kit",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga el kit del challenge. Son cinco archivos y los usarás todos."],
        [4500, "El framework de copy y los prompts, para escribir."],
        [9000, "La plantilla web, por si prefieres publicar en Netlify."],
        [12500, "Y el plan de medición y el checklist, para no lanzar a ciegas."],
      ],
    },
    {
      id: "brief",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "brief",
      captions: [
        [0, "Abre el framework de copy y rellena el brief de ocho líneas."],
        [5000, "Fíjate en la cuarta: cómo lo dice el cliente, con sus palabras literales."],
        [11000, "Y en la sexta: la objeción que frena la compra. La responderás en la página."],
        [17000, "Si una línea no te sale, ésa es la que más trabajo necesita."],
        [21000, "Te toca: escribe tu brief."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "claude-proyecto",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "En Claude, crea un proyecto. Así el brief y las reglas valen para todos los chats."],
        [5500, "Pega las instrucciones del proyecto: están en el archivo de prompts."],
        [11500, "Y sube el brief como archivo del proyecto."],
        [16500, "Si tienes emails de clientes, súbelos también, sin nombres ni datos personales."],
      ],
    },
    {
      id: "claude-mapa",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primer prompt: el mapa de mensaje. Antes de escribir, ordenamos qué decir."],
        [6000, "Claude devuelve el cliente ideal, los dolores y la promesa."],
        [12000, "Las cinco objeciones, ordenadas. Serán tus preguntas frecuentes."],
        [18000, "Y marca la prueba que falta. Nada de testimonios inventados."],
      ],
    },
    {
      id: "claude-bloques",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Segundo prompt: los siete bloques, en el mismo chat."],
        [5500, "Cada bloque trae titular, texto, botón y una nota para diseño."],
        [12000, "Mira el formulario: tres campos y un botón que dice lo que consigues."],
        [18500, "Repasa cada bloque: un mensaje por sección. Si dudas, quítalo."],
      ],
    },
    {
      id: "claude-titulares",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "copy",
      captions: [
        [0, "Tercer prompt: ocho titulares, puntuados en cuatro criterios."],
        [5500, "Claridad, especificidad, beneficio y credibilidad."],
        [11000, "Gana el de más puntos, no el más ingenioso."],
        [16000, "Aquí, «Trabaja desde cualquier país sin miedo a Hacienda», con diecisiete sobre veinte."],
        [21000, "Te toca: genera tu mapa, tus bloques y tu titular."],
      ],
    },
    {
      id: "framer-ai",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pasamos a Framer. Nuevo proyecto y empieza con la IA."],
        [5000, "Pegamos el cuarto prompt, con los textos exactos de Claude y tu color."],
        [11000, "Framer genera las siete secciones, con estilos y versión móvil."],
        [17500, "No tiene que salir perfecta. Tiene que salir entera, con tus textos."],
      ],
    },
    {
      id: "framer-estilo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, el sistema de estilo: un color de marca, guardado como estilo de color."],
        [6000, "Así, si cambias el color, cambian todos los botones a la vez."],
        [11500, "Revisa el móvil en el selector de breakpoints, arriba."],
        [17000, "En 390 píxeles, el botón tiene que verse sin hacer scroll."],
      ],
    },
    {
      id: "framer-formulario",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El formulario: nombre, email y país. Y la casilla de privacidad, sin marcar."],
        [6500, "En el panel derecho, Send To: tu email. Y un webhook, si usas un CRM."],
        [13000, "Al enviar, redirige a la página /gracias."],
        [18000, "Y a /gracias, ocúltala de los buscadores. Si no, contarías leads falsos."],
      ],
    },
    {
      id: "cal-reservas",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "construye",
      captions: [
        [0, "En Cal.com, crea el evento: diagnóstico de veinte minutos."],
        [5000, "Diez minutos de margen entre llamadas y cuatro horas de aviso mínimo."],
        [10500, "En Confirmación, activa la redirección a /reserva-confirmada. Así mides la reserva."],
        [16500, "Copia el enlace y pégalo en /gracias, con un Embed de Framer."],
        [22000, "Te toca: construye la landing, el formulario y la reserva."],
      ],
    },
    {
      id: "publicar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "publica",
      captions: [
        [0, "Publicamos. Framer te da un subdominio gratis al instante."],
        [5000, "Con el plan Basic conectas tu dominio: Framer te enseña los registros DNS a copiar."],
        [11500, "Abre la URL en tu móvil y haz un envío de prueba con tu email."],
        [17500, "Te toca: publica y prueba el recorrido entero."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "gtm-instalar",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Ahora, la medición. En Tag Manager, crea una cuenta y un contenedor web."],
        [6000, "Te da dos fragmentos de código."],
        [9500, "En Framer, Site Settings, Code: el primero al inicio del head."],
        [15500, "El segundo, al inicio del body. En todas las páginas."],
        [21000, "Si el campo aparece bloqueado, necesitas un plan de pago de Framer."],
      ],
    },
    {
      id: "gtm-etiquetas",
      chapter: "optimizacion",
      ms: 30000,
      captions: [
        [0, "Con la pestaña Plan de eventos de la hoja, crea seis etiquetas."],
        [5500, "La etiqueta de Google con tu ID de GA4, y el píxel de Meta, en todas las páginas."],
        [12000, "El lead se mide en /gracias: generate_lead en GA4 y Lead en Meta."],
        [18500, "Más fiable que medir el clic: sólo cuenta quien envía de verdad."],
        [24000, "Y la reserva, en /reserva-confirmada: book_appointment y Schedule."],
      ],
    },
    {
      id: "cookies",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "mide",
      captions: [
        [0, "En Europa no mides nada sin consentimiento."],
        [4000, "Inserta el componente Cookie Banner de Framer y conéctalo a tu contenedor."],
        [10000, "Todo empieza denegado. Aceptar y Rechazar, al mismo nivel."],
        [15000, "Es el Consent Mode v2 que exige Google para anunciarte en el Espacio Económico Europeo."],
        [19500, "Te toca: instala la medición y el banner."],
      ],
    },
    {
      id: "rendimiento",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Antes de pagar un clic, pasa la URL por PageSpeed, en móvil."],
        [5000, "Busca un LCP por debajo de 2,5 segundos y un CLS por debajo de 0,1."],
        [10500, "Lo que más pesa casi siempre es la imagen del hero. Súbela comprimida."],
        [15500, "Y añade Microsoft Clarity desde Tag Manager: mapas de calor gratis."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cinco errores que vemos siempre, y cómo se arreglan."],
        [3500, "Medir el lead con el clic del botón. Mídelo en /gracias."],
        [8000, "Dejar /gracias indexada: entran visitas desde Google y cuentan como leads."],
        [13000, "Pegar el píxel a mano además de en Tag Manager: cada lead cuenta dos veces."],
        [17500, "Publicar en Framer y olvidar publicar el contenedor de Tag Manager."],
        [22000, "Y anuncios sin UTM: no sabrás qué anuncio trae los leads."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 28000,
      checkpoint: "prueba",
      captions: [
        [0, "Comprobación final, con la vista previa de Tag Manager."],
        [5000, "Aceptas las cookies, envías el formulario y llegas a /gracias."],
        [10500, "Tag Assistant enseña qué etiquetas se han disparado, y cuántas veces."],
        [16500, "En GA4, DebugView recibe generate_lead. En Meta, Probar eventos recibe Lead."],
        [22500, "Cuando todo cuadra, publica el contenedor. Te toca."],
      ],
    },
    {
      id: "embudo",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "embudo",
      captions: [
        [0, "Último paso: tus números, en la hoja del embudo."],
        [4500, "Con 600 euros a 0,45 por clic y un 6 % de conversión, salen 98 leads."],
        [11000, "Eso es un coste por lead de 6,12 euros, y unos nueve clientes al mes."],
        [17000, "Cifras de ejemplo. Cámbialas por las tuyas en las celdas amarillas."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 16000,
      captions: [
        [0, "Ya está: landing publicada, reservas automáticas y cada paso medido."],
        [5500, "Te llevas el framework, los prompts, la plantilla web, la hoja y el checklist."],
        [11000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "brief",
      title: "Escribe tu brief de 8 líneas",
      minutes: 4,
      steps: [
        "Abre framework-copy-landing.docx, apartado 1, y rellena la columna «Tu negocio».",
        "En «Cómo lo dice el cliente», copia una frase literal de un email, una llamada o una reseña.",
        "En «Oferta de entrada», escribe lo que recibe a cambio de dejar sus datos (diagnóstico, demo, presupuesto).",
        "Guarda el documento: lo subirás a Claude en el siguiente paso.",
      ],
      copy: { label: "Copiar plantilla del brief", text: BRIEF_TEMPLATE },
    },
    {
      id: "copy",
      title: "Genera mapa de mensaje, 7 bloques y titular con Claude",
      minutes: 8,
      steps: [
        "claude.ai → Projects → Create project. Nombre: «Landing · tu negocio».",
        "Set project instructions: pega las instrucciones (botón de abajo).",
        "Sube tu brief al panel de archivos del proyecto.",
        "En un chat del proyecto, lanza los prompts 1, 2 y 3 de prompts-copy-landing.md, en este orden.",
        "Elige el titular con más puntos y apúntalo.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROMPT_SYSTEM },
    },
    {
      id: "construye",
      title: "Construye la landing, el formulario y la reserva",
      minutes: 12,
      steps: [
        "Framer → New Project → empieza con la IA. Pega el prompt de abajo con tus 7 bloques y tu color HEX.",
        "Panel de estilos → Colors → «+»: guarda tu color de marca como «Marca» y aplícalo a los botones.",
        "Añade un formulario con Nombre, Email y País. Send To → Email. Al enviar: redirigir a /gracias.",
        "Crea la página /gracias → ajustes de página → SEO → ocultar de buscadores.",
        "Cal.com → Event Types → New: «Diagnóstico 20 min», búfer 10 min, aviso mínimo 4 h. Confirmación → Redirect on booking → https://tu-sitio/reserva-confirmada.",
        "En /gracias: Insert → Embed → pega el enlace público de tu evento de Cal.com.",
      ],
      copy: { label: "Copiar prompt para Framer", text: PROMPT_FRAMER },
    },
    {
      id: "publica",
      title: "Publica y prueba el recorrido",
      minutes: 4,
      steps: [
        "Botón Publish → copia la URL .framer.website (o conecta tu dominio en Site Settings → Domains).",
        "Ábrela en tu móvil: el botón del hero se ve sin hacer scroll.",
        "Envía el formulario con tu email, reserva una hora en /gracias y cancélala después.",
        "Comprueba que el envío te ha llegado al correo.",
      ],
    },
    {
      id: "mide",
      title: "Instala Tag Manager, GA4, Meta y el banner de cookies",
      minutes: 10,
      steps: [
        "tagmanager.google.com → Crear cuenta → contenedor «Web». Copia los dos fragmentos.",
        "Framer → Site Settings → Code: fragmento 1 al inicio de <head>, fragmento 2 al inicio de <body>, todas las páginas.",
        "En GTM, crea las 6 etiquetas de la pestaña «Plan de eventos» (plan-medicion-y-embudo.xlsx).",
        "Activador del lead: Page View → Some Page Views → Page Path contiene /gracias.",
        "Framer → Insert → Cookie Banner: conecta tu ID de contenedor y deja todo denegado por defecto.",
        "En GA4 → Administrar → Eventos clave: marca generate_lead y book_appointment.",
      ],
      copy: { label: "Copiar activador del lead", text: "Tipo: Page View · Se activa en: Some Page Views · Page Path · contiene · /gracias" },
    },
    {
      id: "prueba",
      title: "Prueba con Tag Assistant y publica el contenedor",
      minutes: 4,
      steps: [
        "GTM → Preview → pega la URL publicada → Connect.",
        "En la ventana que se abre: acepta cookies, envía el formulario y llega a /gracias.",
        "Tag Assistant: GA4 · generate_lead y Meta · Lead disparados UNA vez cada una.",
        "GA4 → Administrar → DebugView: ves generate_lead. Meta → Administrador de eventos → Probar eventos: ves Lead.",
        "GTM → Submit → Publish. Sin este paso, nada se mide en la web real.",
      ],
    },
    {
      id: "embudo",
      title: "Pon tus números en la hoja del embudo",
      minutes: 3,
      steps: [
        "Abre plan-medicion-y-embudo.xlsx → pestaña Supuestos.",
        "Cambia las celdas amarillas: presupuesto, CPC, conversión, precio y meses de permanencia.",
        "Mira en Embudo el «CPL máximo rentable»: es el coste por lead que no debes superar.",
        "Pestaña QA: marca los 36 puntos. No lances anuncios por debajo del 90 %.",
      ],
    },
  ],
};

// ══════════════════════════════════════════════════════════
//  Ficha PRO: herramientas, descargables y trucos
// ══════════════════════════════════════════════════════════
export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Escribir el mapa de mensaje y el copy",
      pick: {
        name: "Claude",
        signup: "https://claude.ai/login",
        why: "Proyectos con instrucciones y archivos fijos: el brief y las reglas valen para todos los chats.",
        plan: "Gratis para el challenge; Pro 20 $/mes (17 $/mes con pago anual de 200 $).",
        deal: { text: "Pago anual de Pro: 200 $/año en vez de 240 $.", url: "https://claude.com/pricing" },
      },
      reason:
        "Sigue instrucciones largas con reglas negativas (sin prueba inventada, sin superlativos) mejor que las otras dos, mantiene el tono en español de España y los Proyectos guardan el brief y el sistema de prompts sin volver a pegarlos.",
      alternatives: [
        {
          name: "ChatGPT",
          signup: "https://chatgpt.com/auth/login",
          why: "GPTs personalizados y búsqueda web integrada para investigar a la competencia.",
          plan: "Gratis; Plus 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Gratis con tu cuenta de Google y enlazado con Docs y Drive.",
          plan: "Gratis; Google AI Pro 19,99 $/mes.",
        },
      ],
    },
    {
      job: "Construir y publicar la landing",
      pick: {
        name: "Framer",
        signup: "https://www.framer.com/signup/",
        why: "Generador con IA, formularios nativos con envío a email o webhook, Cookie Banner y publicación en un clic.",
        plan: "Free con subdominio .framer.website; Basic 10 $/mes para dominio propio (dominio de regalo con pago anual); Pro 30 $/mes.",
        deal: { text: "Framer for Startups: primer año de Pro gratis para startups seleccionadas.", url: "https://www.framer.com/startups/" },
      },
      reason:
        "Es el único de los tres que junta diseño libre de verdad, IA que genera la página entera desde tus textos, formularios sin herramientas externas y un componente de cookies con Consent Mode, por 0 € para empezar.",
      alternatives: [
        {
          name: "Webflow",
          signup: "https://webflow.com/signup",
          why: "Más control de CMS e interacciones; curva de aprendizaje mayor.",
          plan: "Starter gratis en webflow.io; Basic 15 $/mes con pago anual (25 $ mensual).",
        },
        {
          name: "Unbounce",
          signup: "https://app.unbounce.com/signup",
          why: "Especialista en landings de pago: pruebas A/B y Smart Traffic.",
          plan: "Desde 29 $/mes; prueba de 14 días sin tarjeta.",
          deal: { text: "25 % de descuento con facturación anual.", url: "https://unbounce.com/pricing/" },
        },
      ],
    },
    {
      job: "Agendar la llamada tras el formulario",
      pick: {
        name: "Cal.com",
        signup: "https://app.cal.com/signup",
        why: "Enlaces de reserva ilimitados, webhooks y flujos de recordatorio gratis; redirección al reservar.",
        plan: "Individuals gratis para siempre; Teams 12 $/usuario/mes con pago anual.",
      },
      reason:
        "Gratis da lo que Calendly cobra (varios tipos de evento, webhooks, recordatorios) y su «Redirect on booking» permite medir la reserva como conversión en tu propia web.",
      alternatives: [
        {
          name: "Calendly",
          signup: "https://calendly.com/signup",
          why: "El más conocido por tus clientes; integraciones maduras.",
          plan: "Free con 1 tipo de evento y 1 calendario; Standard 10 $/usuario/mes.",
        },
        {
          name: "TidyCal",
          signup: "https://tidycal.com/register",
          why: "Pago único, sin cuota mensual.",
          plan: "Gratis para empezar; licencia de por vida 29 $ (pago único en AppSumo).",
        },
      ],
    },
    {
      job: "Medir leads y reservas con consentimiento",
      pick: {
        name: "Google Tag Manager + Google Analytics 4",
        signup: "https://tagmanager.google.com/#/admin/accounts/create",
        why: "Un solo contenedor para GA4, el píxel de Meta y el Consent Mode v2; se cambia sin tocar la web.",
        plan: "Gratis.",
      },
      reason:
        "Es lo que leen Google Ads y Meta Ads para optimizar: generate_lead se importa como conversión en Google Ads y el mismo contenedor gestiona el consentimiento que exige Google en el EEE.",
      alternatives: [
        {
          name: "Plausible",
          signup: "https://plausible.io/register",
          why: "Analítica sin cookies, ligera y alojada en la UE; no alimenta las campañas de Google ni de Meta.",
          plan: "Starter 9 $/mes (hasta 10.000 páginas vistas); prueba de 30 días.",
        },
        {
          name: "PostHog",
          signup: "https://eu.posthog.com/signup",
          why: "Analítica de producto, grabaciones de sesión y pruebas A/B; región UE.",
          plan: "Gratis hasta 1 millón de eventos y 5.000 grabaciones al mes.",
          deal: { text: "PostHog for Startups: hasta 50.000 $ en créditos para equipos en fase inicial.", url: "https://posthog.com/startups" },
        },
      ],
    },
  ],
  files: [
    {
      file: "framework-copy-landing.docx",
      label: "Framework de copy de 7 bloques",
      description:
        "Brief de 8 líneas, mapa de mensaje, reglas y ejemplos bien/mal de cada bloque, banco de fórmulas de titular, matriz de objeciones → FAQ y microcopy del formulario. Rellenas la columna «Tu negocio» y lo subes a Claude.",
    },
    {
      file: "prompts-copy-landing.md",
      label: "Instrucciones de proyecto y 5 prompts para Claude",
      description:
        "El system prompt del Proyecto de Claude y la cadena de prompts: mapa de mensaje, 7 bloques, titulares puntuados, prompt para el generador de Framer y auditoría de conversión.",
    },
    {
      file: "plantilla-landing-orbita.zip",
      label: "Plantilla web lista para publicar",
      description:
        "index.html + gracias.html + styles.css + script.js: landing responsive y accesible con formulario Netlify, UTM a campos ocultos, Consent Mode v2 y eventos al dataLayer. Busca «CAMBIA:» y arrástrala a Netlify Drop, o úsala de referencia en Framer.",
    },
    {
      file: "plan-medicion-y-embudo.xlsx",
      label: "Plan de medición y embudo",
      description:
        "8 pestañas: supuestos, embudo con CPL, CAC y LTV, escenarios con gráfico, plan de etiquetas de GTM con estado, constructor de URL con UTM, QA de 36 puntos y dashboard. Solo tocas las celdas amarillas.",
    },
    {
      file: "checklist-lanzamiento-landing.pdf",
      label: "Checklist de lanzamiento (36 puntos)",
      description:
        "Mensaje, formulario, reservas, medición, RGPD, rendimiento, móvil, accesibilidad, SEO y dominio, con cómo comprobar cada punto. Para imprimir y marcar antes de meter tráfico.",
    },
  ],
  tricks: [
    {
      title: "Mide el lead en /gracias, no en el clic",
      body: "Un clic en el botón se registra aunque el formulario falle. Redirige a /gracias y usa el activador Page Path contiene /gracias: sólo cuenta quien envía de verdad. Y pon /gracias en noindex o contarás visitas de Google como leads.",
    },
    {
      title: "Cal.com te mide la reserva gratis",
      body: "En el evento → Confirmación → Redirect on booking, pon https://tu-sitio/reserva-confirmada. Cal.com añade a esa URL datos como la hora y el email (Forward parameters): no los envíes a GA4 ni a Meta, pero book_appointment te dice cuántos leads acaban agendando.",
    },
    {
      title: "Dominio de regalo con Framer anual",
      body: "Framer incluye un dominio de regalo con los planes de sitio de pago anual. Si vas a usar dominio propio, elige Basic con pago anual y te ahorras comprarlo aparte el primer año.",
    },
    {
      title: "UTM automáticos en Meta",
      body: "En el anuncio, en «Parámetros de URL», escribe utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}. Meta rellena los nombres solo y en GA4 ves qué anuncio trae cada lead.",
    },
    {
      title: "Prueba sin ensuciar los datos",
      body: "Usa la vista previa de GTM (Tag Assistant): los eventos van a DebugView, no a tus informes. En Meta, «Probar eventos» enseña el Lead en directo, sin esperar a que aparezca en los informes.",
    },
    {
      title: "Un solo sitio para cada etiqueta",
      body: "Si pegas el píxel de Meta en Framer y además en GTM, cada lead cuenta dos veces y Meta optimiza mal. Todo va en GTM. Y no rellenes a la vez el campo de GA4 de Framer y la etiqueta de Google en GTM: elige uno.",
    },
    {
      title: "Mapas de calor gratis con Clarity",
      body: "Microsoft Clarity es gratuito: crea el proyecto en clarity.microsoft.com y añádelo en GTM con su plantilla, sujeto a consentimiento de analítica. En una semana ves dónde se paran y hasta dónde bajan en móvil.",
    },
    {
      title: "Consent Mode v2 no es opcional",
      body: "Desde marzo de 2024 Google exige Consent Mode v2 para usar datos de usuarios del Espacio Económico Europeo en sus anuncios. Comprueba en Tag Assistant → Consent que todo empieza en «denied» y pasa a «granted» al aceptar.",
    },
  ],
};

// Mismo formato de módulo que los demás challenges (videos/index.ts).
export const VIDEO = LANDING_VIDEO;
export const DELIVERABLES: Deliverables = {
  title: "Framework de landing de 7 bloques + prompts + plan de medición",
  template: LANDING_TEMPLATE,
  filename: "framework-landing-7-bloques.md",
  checklist: CHECKLIST,
};
export const DELIVERS: DeliversLine = {
  result: "Tu landing publicada en Framer, con formulario, reserva en Cal.com y cada paso medido con consentimiento.",
  template: "Framework de copy de 7 bloques, 5 prompts para Claude, plantilla web, plan de medición y embudo en Excel.",
  checklist: "36 comprobaciones: mensaje, formulario, GTM, GA4, Meta, Consent Mode v2, UTM, rendimiento y dominio.",
};
