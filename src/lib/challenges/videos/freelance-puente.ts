import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 31 · Freelance puente: tu primer cliente internacional
//  en Upwork o Contra. Versión PRO (línea Remote Professional).
//
//  Un «freelance puente» es un servicio pequeño, con precio cerrado y en
//  dólares, que te da ingresos, clientes internacionales y reseñas mientras
//  buscas (o en lugar de buscar) un empleo en remoto.
//
//  El caso que se construye en pantalla es INVENTADO: Noa Prats, analista de
//  datos ficticia de Valencia, que vende dashboards de Looker Studio para
//  tiendas Shopify. Las ofertas, los clientes («Brightloop Home», «Kettle &
//  Pine»…) y las cifras de demanda son también de ejemplo: los mismos que en
//  los descargables (scripts/challenges/freelance-puente/build.py).
//
//  Datos de plataforma comprobados el 4 dic. 2026: comisión de Upwork
//  variable 0–15 % por contrato (se ve antes de enviar la propuesta),
//  Connects a 0,15 $, Freelancer Plus 19,99 $/mes con 100 Connects,
//  retirada a banco local 0,99 $ y 2,99 $ por ACH con domicilio fiscal fuera
//  de EE. UU. desde el 1 sep. 2026; Contra 0 % de comisión (el cliente paga
//  15 $ o 29 $ por pago en el plan gratuito; Pro 29 $/mes o 199 $/año);
//  Malt 10 % que baja al 5 % tras 6 meses en ciertos proyectos de España,
//  Francia y Bélgica. Cambian: el vídeo y el kit lo avisan.
// ══════════════════════════════════════════════════════════

/** La fórmula del nicho: lo que va en el título, el servicio y la primera línea de la propuesta. */
export const NICHE_TEMPLATE = `Servicio concreto (un entregable, no una profesión):
Para quién (tipo de cliente + plataforma o stack que usa):
Resultado que compra (en sus palabras):
Plazo y precio cerrados (en USD):
Mi prueba real (proyecto, empleo o caso propio, sin inventar):
Palabras que el cliente escribe en el buscador (3–5):`;

export const NICHE_EXAMPLE = `Servicio concreto: dashboard de ventas en Looker Studio
Para quién: tiendas Shopify de EE. UU. y Reino Unido que también anuncian en Meta y Google
Resultado: ver ventas, margen y ROAS en una sola pantalla cada lunes, sin hojas a mano
Plazo y precio: 5 días · desde 450 $
Mi prueba: 6 años de analista en e-commerce; 3 dashboards propios publicados en mi portfolio
Palabras de búsqueda: looker studio, shopify dashboard, GA4 report, ecommerce reporting`;

/** El título del perfil (65 caracteres): la palabra clave dentro de los primeros 50. */
export const TITLE = "Looker Studio Dashboards for Shopify Stores | GA4 + Ads Reporting";

export const OVERVIEW_FIRST = "Your Shopify, GA4 and ad numbers live in five tabs and never match.\nI turn them into one Looker Studio dashboard you'll actually open every Monday.";

export const OVERVIEW = `${OVERVIEW_FIRST}

WHAT YOU GET
• One live dashboard: sales, margin, ROAS and repeat customers, updated daily
• Shopify + GA4 + Meta Ads + Google Ads connected (no copy-paste)
• A 10-minute Loom walkthrough so your team can use it without me

HOW I WORK
1. 20-min call or written brief: the 5 numbers you decide with
2. Draft in 72 hours, two rounds of changes
3. Handover: dashboard, data notes and the Loom

WHY ME
6 years as an e-commerce data analyst. Three public sample dashboards in my portfolio (built with demo data).
Async-friendly: daily written updates, overlap 9:00–13:00 New York time.

NOT A FIT IF you need a data warehouse or custom code. I build fast, clear dashboards on the tools you already pay for.

Start small: my fixed-price "Starter" dashboard ships in 5 days.`;

/** La ficha del Project Catalog: título, los tres niveles y las preguntas al cliente. */
export const CATALOG = {
  title: "You will get a Shopify sales dashboard in Looker Studio",
  tiers: [
    { k: "Starter", usd: 450, days: 5, rev: 1, what: "Shopify · 1 página · ventas, pedidos y ticket medio" },
    { k: "Standard", usd: 850, days: 7, rev: 2, what: "Shopify + GA4 + Meta Ads · 3 páginas · margen y ROAS" },
    { k: "Advanced", usd: 1400, days: 10, rev: 3, what: "+ Google Ads, cohortes, email semanal y llamada de traspaso" },
  ],
  requirements: [
    "Which Shopify plan and which ad platforms do you use?",
    "What are the 5 numbers you look at every week?",
    "Who will use the dashboard (you, your team, an agency)?",
    "Can you give me read access to Shopify and GA4? (I'll send the steps)",
  ],
} as const;

/** La fórmula de la propuesta: las dos primeras líneas son lo único que se ve en la lista. */
export const PROPOSAL_FORMULA = `LÍNEAS 1–2 (lo que el cliente ve en la lista, unos 200 caracteres):
  1. Su problema con sus palabras + el resultado que le darás, con plazo.
  2. La prueba más parecida a su caso (enlace a un ejemplo o a un Loom de 2 minutos).
CUERPO (700–1.000 caracteres más):
  3. Cómo lo harías, en 3 pasos numerados.
  4. Una pregunta concreta sobre su proyecto (demuestra que has leído y abre conversación).
  5. Salida de bajo riesgo: «Si prefieres probarme antes, empezamos por [alcance pequeño] por [precio]».
PROHIBIDO: «Dear Sir/Madam», «I'm Noa and I'm passionate…», copiar tu perfil, pedir email o pago fuera de la plataforma.`;

export const PROPOSAL_EXAMPLE = `You said your Shopify and Meta numbers never match: I'll build one Looker Studio dashboard that reconciles them, live by Friday.
Here's a 2-minute Loom of a sample dashboard with the same 3 sources (demo data): [link]

How I'd do it:
1. Connect Shopify, GA4 and Meta Ads (read-only access, I'll send the steps).
2. Day 3: draft with sales, margin and ROAS by campaign; you comment in the file.
3. Day 5: final version + a 10-minute walkthrough for your team.

One question: do you count ROAS on Shopify revenue or on Meta's attributed revenue? It changes which numbers we reconcile.

If you'd rather test me first, my Starter scope (Shopify only, 1 page) is $450 fixed.
Noa`;

/** Instrucciones del proyecto de Claude que escribe el perfil, la ficha y las propuestas. */
export const PROJECT_INSTRUCTIONS = `Eres mi redactor de propuestas para Upwork, Contra y Malt. Escribes en inglés claro (nivel cliente de EE. UU. o Reino Unido) salvo que te pida español. Frases cortas, sin emojis, sin adjetivos vacíos.

QUIÉN SOY (rellena)
- Servicio: [dashboard de ventas en Looker Studio para tiendas Shopify]
- Prueba real, sin inventar nada más: [6 años de analista e-commerce; 3 dashboards de muestra con datos de demo]
- Paquetes: Starter [450 $ · 5 días] · Standard [850 $ · 7 días] · Advanced [1.400 $ · 10 días]
- Solapamiento horario: [9:00–13:00 hora de Nueva York]

REGLAS
1. Nunca inventes clientes, cifras, reseñas ni resultados. Si falta un dato, escribe [CORCHETES].
2. Propuesta: las dos primeras líneas suman como máximo 200 caracteres y contienen su problema con SUS palabras, mi resultado con plazo y una prueba enlazada.
3. Después: 3 pasos numerados, UNA pregunta concreta sobre su proyecto y una salida de bajo riesgo con un paquete y su precio en USD.
4. Total entre 700 y 1.200 caracteres. Cuéntalos y escribe la cifra al final entre paréntesis.
5. Prohibido: «Dear Sir/Madam», «I'm passionate», «I have read your job post», repetir mi perfil, pedir email, teléfono, Zoom o pago fuera de la plataforma.
6. Si la oferta no encaja con mi servicio, dímelo y no la escribas.`;

export const PROMPT_JOB = `Oferta (pégala entera):
"""
[texto de la oferta]
"""
Datos del cliente que veo en la oferta: [país] · pago verificado [sí/no] · gastado [$] · tasa de contratación [%] · propuestas [n.º] · Connects que pide [n.º].
1) Puntúa de 0 a 100 si me conviene enviarla, con la tabla de la hoja (pestaña Ofertas) y una línea de motivo.
2) Si da 70 o más, escribe la propuesta con la fórmula. Si no, dime por qué la dejarías pasar.`;

export const PROMPT_PROFILE = `Con mis datos del proyecto, escribe:
A) 5 títulos de perfil de Upwork de 70 caracteres o menos, con la palabra clave principal dentro de los primeros 50. Cuenta los caracteres.
B) El overview (máx. 5.000 caracteres; apunta a 1.200–1.800): las 2 primeras líneas nombran el problema del cliente con sus palabras y el resultado; después WHAT YOU GET, HOW I WORK, WHY ME (solo prueba real), NOT A FIT IF y una llamada a mi paquete Starter.
C) La ficha del Project Catalog: título que empiece por «You will get», 3 niveles (Starter, Standard, Advanced) con entregables, plazo y revisiones, 4 preguntas al cliente y 5 FAQ.`;

export const UPWORK_QUERY = `("looker studio" OR "data studio") AND (shopify OR ecommerce OR "e-commerce") NOT (tutor OR "full time")`;

export const FREELANCE_TEMPLATE = `# Freelance puente · Tu primer cliente internacional (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Noa Prats, analista de datos ficticia, vende dashboards de Looker Studio para tiendas Shopify. Clientes, ofertas y cifras de demanda también son inventados. Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: freelance-puente.xlsx, perfil-y-servicio-freelance.docx, propuestas-y-prompts.md, busquedas-guardadas-upwork.csv, plan-30-dias-primer-cliente.csv y portada-servicio-4x3.png.
Precios y comisiones comprobados el 4 dic. 2026: cambian, compruébalos en cada plataforma.

## 1. Nicho en seis líneas
${NICHE_TEMPLATE}

Ejemplo:
${NICHE_EXAMPLE}

Puntúa 2–3 nichos en la pestaña Nicho (demanda, ticket, tu prueba, competencia y ganas, de 1 a 5). Gana el que más puntúa, no el que más te gusta.

## 2. Precio en USD (pestaña Precios)
Neto que quieres en euros ÷ horas facturables = €/h neto. × tipo de cambio ÷ (1 − comisión) = $/h bruto.
Cada paquete = horas × $/h × (1 + colchón), redondeado a 50 $. Ejemplo: 40 €/h neto → 48 $/h → Starter 450 $, Standard 850 $, Advanced 1.400 $.
La comisión de Upwork es variable (0–15 % por contrato) y la ves antes de enviar cada propuesta: escríbela en la hoja.

## 3. Perfil de Upwork
- Título (unos 70 caracteres como máximo; palabra clave en los primeros 50): ${TITLE}
- Overview: las dos primeras líneas se ven sin desplegar.
${OVERVIEW_FIRST}
- Tarifa por hora en el perfil = tu $/h bruto redondeado. Foto real, ubicación real.
- Portfolio: 3 piezas; si usan datos de demostración, dilo. Cada una: problema, qué hiciste, captura y enlace.

## 4. Project Catalog (servicio con precio cerrado)
Find Work › Your services › Create Project. Seis pasos: Overview, Pricing & scope, Gallery, Requirements, Description, Review.
Título: ${CATALOG.title}
${CATALOG.tiers.map((x) => `- ${x.k}: ${x.usd} $ · ${x.days} días · ${x.rev} revisión(es) · ${x.what}`).join("\n")}
Preguntas al cliente:
${CATALOG.requirements.map((q) => `- ${q}`).join("\n")}

## 5. Buscar ofertas y gastar Connects con cabeza
Búsqueda (Upwork acepta comillas, AND, OR y NOT): ${UPWORK_QUERY}
Filtros: Payment verified · Number of proposals: Less than 5 o 5 to 10 · Client history: 1 to 9 hires · Fixed-price y Hourly.
Antes de enviar mira en la oferta: Connects que pide, propuestas, «Last viewed by client», entrevistas abiertas, gasto total y tasa de contratación del cliente.
Connects: 0,15 $ cada uno. Freelancer Plus: 19,99 $/mes con 100 Connects. Cada oferta dice cuántos pide.
Puntuación (pestaña Ofertas): ≥ 70 envía · 50–69 solo si te sobran Connects · < 50 pasa.

## 6. La propuesta
${PROPOSAL_FORMULA}

Ejemplo (caso inventado):
${PROPOSAL_EXAMPLE}

## 7. Contra y Malt
- Contra: 0 % de comisión para quien trabaja. En el plan gratuito, el cliente paga 15 $ por pago (29 $ si supera 500 $); Contra Pro (29 $/mes o 199 $/año) quita esa tarifa. Crea el mismo servicio (Services) con el mismo precio.
- Malt (Europa, en euros): tarifa diaria. Comisión del 10 % que baja al 5 % tras 6 meses de misión en ciertos proyectos de España, Francia y Bélgica, según su centro de ayuda. Ejemplo: 40 €/h neto → unos 360 €/día.

## 8. La primera reseña
- Primer contrato pequeño (Starter), alcance cerrado y entrega antes de plazo, con un Loom de traspaso.
- Al entregar: pide que cierre el contrato y deje su valoración. Nunca ofrezcas descuentos ni nada a cambio de una valoración, ni pidas valoraciones a conocidos: va contra las condiciones.
- Todo dentro de la plataforma: nada de pagos, emails ni llamadas fuera antes de contratar.

## 9. Cobrar en dólares
- Upwork: retirada a banco local 0,99 $; por ACH a una cuenta en EE. UU. con domicilio fiscal fuera de EE. UU., 2,99 $ desde el 1 sep. 2026. Compara el tipo de cambio que te aplican con el de Wise en la pestaña Cobro.
- Fiscalidad (informativo, no es asesoramiento): si facturas de forma habitual desde España, lo normal es darte de alta como autónomo y declarar esos ingresos. Confírmalo con una gestoría.

## Prompts
### Instrucciones del proyecto de Claude
${PROJECT_INSTRUCTIONS}

### Perfil y servicio
${PROMPT_PROFILE}

### Una oferta
${PROMPT_JOB}
`;

export const VIDEO: VideoScript = {
  slug: "freelance-puente",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy montas tu escaparate para el primer cliente internacional: nicho, perfil, un servicio con precio cerrado y una propuesta que destaca."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un perfil que dice en una línea qué vendes y a quién."],
        [5500, "Un servicio con tres precios cerrados en dólares, que el cliente compra sin hablar contigo."],
        [11000, "Una propuesta cuyas dos primeras líneas ganan en una lista de cincuenta."],
        [16500, "Y una hoja que te dice qué ofertas merecen tus Connects. Con un caso inventado: Noa, analista de datos."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado las tres mejores opciones."],
        [4500, "Para el primer cliente internacional: Upwork, Contra o Malt."],
        [9000, "Gana Upwork: es donde más empresas de fuera publican trabajos pequeños. Contra y Malt, como segundo escaparate."],
        [15000, "Para escribir: Claude, ChatGPT o Gemini. Usamos Claude, con un proyecto que ya conoce tu servicio."],
        [20500, "Y para cobrar en dólares: Wise, frente a Payoneer o la retirada directa al banco."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar."],
        [4000, "Upwork, con cuenta de freelance. Es gratis; los Connects se compran aparte."],
        [8500, "Contra: perfil gratis y cero por ciento de comisión para ti."],
        [12500, "Malt, si quieres clientes en Europa y en euros."],
        [16500, "Y Claude, con tu cuenta gratuita. Ojo: Upwork verifica tu identidad; ten a mano el documento."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos y los vas a usar todos."],
        [4500, "La hoja: nicho, precios en dólares, ofertas puntuadas, Connects y cobro."],
        [9000, "El documento de perfil y servicio, listo para copiar. Las propuestas y los prompts."],
        [14000, "Las búsquedas guardadas de Upwork, un plan de treinta días y una portada para tu servicio."],
      ],
    },
    {
      id: "nicho",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "nicho",
      captions: [
        [0, "Lo primero es el nicho. «Analista de datos» compite con miles de perfiles."],
        [5500, "«Dashboards de Looker Studio para tiendas Shopify» compite con pocos, y el cliente sabe qué compra."],
        [11500, "En la pestaña Nicho puntúas dos o tres opciones del uno al cinco: demanda, ticket, tu prueba, competencia y ganas."],
        [17500, "La fórmula pondera y da una nota sobre cien. Gana Shopify, con ochenta y dos."],
        [22500, "Te toca: escribe tus seis líneas y puntúa tus nichos."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "demanda",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Antes de escribir nada, comprobamos que hay demanda. Upwork, Find Work, buscar."],
        [5000, "El buscador acepta comillas, AND, OR y NOT. Pegamos la búsqueda del kit."],
        [10500, "Filtros: pago verificado, menos de diez propuestas y clientes con historial."],
        [16000, "En nuestro ejemplo salen treinta y ocho ofertas en la última semana. Hay mercado."],
        [20000, "Guardamos la búsqueda: cada día te enseña las nuevas."],
      ],
    },
    {
      id: "tarifa",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "precio",
      captions: [
        [0, "Ahora el precio, en dólares y desde lo que quieres ganar. Pestaña Precios."],
        [5000, "Noa quiere dos mil euros netos al mes con cincuenta horas facturables: cuarenta euros la hora."],
        [10500, "Por el tipo de cambio y dividido entre uno menos la comisión: cuarenta y ocho dólares la hora."],
        [16000, "La comisión de Upwork va del cero al quince por ciento y la ves antes de enviar. Aquí ponemos un diez de ejemplo."],
        [21000, "Cada paquete: horas por tarifa más un quince por ciento de colchón. Te toca: calcula los tuyos."],
      ],
    },
    {
      id: "perfil-titulo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pasamos al perfil. En Claude, un proyecto con tus datos y seis reglas."],
        [5500, "La primera: no inventar clientes ni cifras. Pedimos cinco títulos."],
        [10500, "El título admite unos setenta caracteres, pero en muchas listas se corta antes: la palabra clave va delante."],
        [16000, "Elegimos: Looker Studio Dashboards for Shopify Stores. Sesenta y cinco caracteres."],
        [20000, "Lo que vendes, para quién y con qué herramientas, sin «experto apasionado»."],
      ],
    },
    {
      id: "perfil-overview",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "perfil",
      captions: [
        [0, "Ahora el overview. Las dos primeras líneas son lo único que se lee sin desplegar."],
        [5500, "Problema del cliente con sus palabras, y tu resultado. Nada de «Hola, soy Noa»."],
        [11000, "Después, qué se lleva, cómo trabajas, por qué tú y para quién no es."],
        [16500, "Y la tarifa por hora: cuarenta y ocho dólares, la que sale de la hoja."],
        [21000, "Te toca: título, overview y tarifa en tu perfil."],
      ],
    },
    {
      id: "portfolio",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Sin reseñas, el portfolio es tu prueba. Tres piezas bastan."],
        [4500, "Cada una con el problema, lo que hiciste, una captura y el enlace."],
        [9500, "Si son proyectos propios con datos de demostración, dilo. La honestidad no resta; lo inventado, sí."],
        [15000, "Y un Loom de dos minutos enseñando una de ellas. Lo enlazarás en cada propuesta."],
      ],
    },
    {
      id: "catalogo",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "La joya de Upwork: el Project Catalog. El cliente compra un servicio cerrado, sin que gastes Connects."],
        [6000, "Find Work, Your services, Create Project."],
        [10500, "Seis pasos: resumen, precio y alcance, galería, requisitos, descripción y revisión."],
        [16500, "El título empieza por «You will get» y dice el entregable exacto."],
        [22000, "Categoría y etiquetas, con las palabras que el cliente busca."],
      ],
    },
    {
      id: "catalogo-niveles",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "catalogo",
      captions: [
        [0, "Tres niveles, y el del medio es el que quieres vender."],
        [4500, "Starter, cuatrocientos cincuenta dólares en cinco días. Standard, ochocientos cincuenta en siete."],
        [10000, "Advanced, mil cuatrocientos: ancla el precio y hace que Standard parezca razonable."],
        [15000, "En requisitos, cuatro preguntas para empezar sin reunión. Y la portada del kit en la galería."],
        [19500, "Te toca: publica tu servicio con sus tres niveles."],
      ],
    },
    {
      id: "connects",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Para las ofertas abiertas necesitas Connects. Cada uno cuesta quince céntimos de dólar."],
        [5500, "Cada oferta dice cuántos pide antes de enviar."],
        [11000, "Freelancer Plus son diecinueve noventa y nueve al mes, con cien Connects."],
        [16000, "La hoja suma lo que gastas y cuánto te cuesta cada entrevista. Ese número manda."],
        [20500, "Diez propuestas buenas a la semana valen más que cuarenta a ciegas."],
      ],
    },
    {
      id: "filtro-ofertas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿A cuál envías? Abrimos una oferta y leemos lo que casi nadie mira."],
        [5000, "Pago verificado, gasto total y tasa de contratación del cliente."],
        [10000, "Cuántas propuestas tiene, si el cliente la ha visto hace poco y cuántas entrevistas ha abierto."],
        [15500, "Lo pasamos a la pestaña Ofertas: Brightloop Home saca noventa y cinco. Se envía."],
        [20000, "Por debajo de cincuenta, la dejas pasar y te ahorras los Connects."],
      ],
    },
    {
      id: "propuesta",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "propuesta",
      captions: [
        [0, "La propuesta. En la lista, el cliente sólo ve el principio de la carta."],
        [5000, "Línea uno: su problema con sus palabras y tu resultado con plazo."],
        [10500, "Línea dos: la prueba más parecida a su caso. Un Loom de dos minutos."],
        [16000, "Luego, tres pasos, una pregunta concreta y una salida de bajo riesgo: el Starter."],
        [22000, "Claude la escribe con tu proyecto, y tú la revisas. Te toca: envía tus dos primeras."],
      ],
    },
    {
      id: "contra",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Segundo escaparate: Contra. Para ti, cero por ciento de comisión."],
        [5000, "Pero en el plan gratuito el cliente paga quince dólares por pago, o veintinueve si pasa de quinientos."],
        [11000, "Contra Pro quita esa tarifa al cliente: veintinueve al mes o ciento noventa y nueve al año."],
        [16500, "Creamos el mismo servicio, con el mismo precio. Y la URL de Contra va a tu LinkedIn."],
      ],
    },
    {
      id: "malt",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "contra-malt",
      captions: [
        [0, "Y si quieres clientes en Europa, Malt. Trabaja en euros y con tarifa diaria."],
        [5000, "Su comisión: un diez por ciento que baja al cinco tras seis meses en ciertos proyectos de España, Francia y Bélgica."],
        [11500, "Cuarenta euros netos la hora, con ese diez por ciento, dan unos trescientos sesenta al día."],
        [16500, "Te toca: Contra y Malt, con el mismo servicio y el mismo precio."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "primera-resena",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "La primera reseña vale más que el primer cobro. Así se consigue sin trampas."],
        [5000, "Primer contrato pequeño y cerrado: el Starter. Entregas un día antes, con un Loom de traspaso."],
        [11000, "Al entregar, pides que cierre el contrato y deje su valoración."],
        [15500, "Nunca un descuento a cambio, ni valoraciones de conocidos: va contra las condiciones."],
        [20000, "Y todo dentro de la plataforma. Pedir un email o un pago fuera puede costarte la cuenta."],
      ],
    },
    {
      id: "cobro",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Cobrar. Upwork te deja retirar a tu banco local por noventa y nueve céntimos."],
        [5000, "Por ACH a una cuenta de Estados Unidos, con domicilio fiscal fuera, dos noventa y nueve desde septiembre de 2026."],
        [11000, "En la pestaña Cobro comparas el cambio que te aplican con el de Wise. Elige el que te deje más euros."],
        [16500, "Y si facturas de forma habitual, habla con una gestoría: alta, IVA e IRPF dependen de tu caso."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que descartan una propuesta en dos segundos."],
        [3500, "Título genérico. Arreglo: el entregable y la herramienta."],
        [8500, "Empezar por ti: «Hola, soy Noa». Arreglo: su problema en la primera línea."],
        [13500, "Ser el más barato. Arreglo: precio cerrado, con un Starter de bajo riesgo."],
        [19000, "Y pedir el email para hablar fuera. Arreglo: todo en la plataforma hasta el final."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Tu perfil, visto como lo ve un cliente: título, dos líneas y tarifa."],
        [5000, "Tu servicio publicado, con tres niveles y portada."],
        [9500, "Dos propuestas enviadas a ofertas con más de setenta puntos."],
        [14000, "Contra y Malt con el mismo servicio. Y la rutina: tres ofertas al día, quince minutos."],
        [19000, "Te toca: repasa la lista y agenda tu plan de treinta días."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: nicho, perfil, servicio cerrado y tus primeras propuestas en marcha."],
        [5500, "Te llevas la hoja, el documento de perfil, las propuestas, las búsquedas, el plan y la portada."],
        [11000, "Siguiente challenge: un simulador de entrevistas con IA que te puntúa."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "nicho",
      title: "Elige tu nicho con números",
      minutes: 4,
      steps: [
        "Escribe tus seis líneas con la plantilla de abajo. El servicio es un entregable («dashboard de ventas»), no una profesión («analista»).",
        "Abre freelance-puente.xlsx › pestaña Nicho. Escribe 2 o 3 nichos candidatos en las celdas amarillas (B6:B8).",
        "Puntúa cada uno del 1 al 5 en demanda, ticket, tu prueba, competencia (5 = poca) y ganas. Ajusta los pesos de la fila 4 si quieres.",
        "Quédate con el de más nota en la columna Puntos. Si dos empatan, gana el que tenga mejor prueba real.",
      ],
      copy: { label: "Copiar plantilla de nicho", text: NICHE_TEMPLATE },
    },
    {
      id: "precio",
      title: "Calcula tu tarifa y tus tres paquetes en USD",
      minutes: 4,
      steps: [
        "freelance-puente.xlsx › pestaña Precios. Rellena lo amarillo: neto mensual en euros, horas facturables, tipo de cambio del día y colchón.",
        "Comisión: escribe un 10 % de momento; cuando prepares tu primera propuesta en Upwork, cambia la celda por la que te enseñe la plataforma.",
        "Pon las horas de cada paquete (Starter, Standard, Advanced). La hoja redondea a 50 $ y te dice lo que te llega en euros.",
        "Apunta tu $/h bruto: es la tarifa por hora de tu perfil.",
      ],
    },
    {
      id: "perfil",
      title: "Monta el proyecto de Claude y deja el perfil listo",
      minutes: 6,
      steps: [
        "claude.ai › Proyectos › Crear proyecto «Freelance puente» › Instrucciones del proyecto: pega el texto de abajo con tus datos. Añade perfil-y-servicio-freelance.docx como archivo.",
        "En un chat del proyecto, pega el prompt de perfil de propuestas-y-prompts.md. Elige un título de unos 70 caracteres o menos con la palabra clave al principio.",
        "Upwork › tu foto › Profile › lápiz del título: pega el título. Lápiz del overview: pega el overview y comprueba que las dos primeras líneas se entienden solas.",
        "Tarifa por hora: la de la pestaña Precios. Añade 3 piezas de portfolio (di si usan datos de demostración).",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "catalogo",
      title: "Publica tu servicio en el Project Catalog",
      minutes: 5,
      steps: [
        "Upwork › Find Work › Your services › Create Project.",
        "Overview: título que empiece por «You will get» + categoría + etiquetas con tus palabras de búsqueda.",
        "Pricing & scope: activa los tres niveles con los precios, plazos y revisiones de la pestaña Precios.",
        "Gallery: sube tu portada (usa portada-servicio-4x3.png como referencia; comprueba el tamaño que pide el formulario). Requirements: las 4 preguntas de perfil-y-servicio-freelance.docx. Description y Review: envía a revisión.",
      ],
    },
    {
      id: "propuesta",
      title: "Filtra ofertas y envía tus dos primeras propuestas",
      minutes: 6,
      steps: [
        "Upwork › Find Work › busca con la consulta de abajo (adáptala) y aplica los filtros de busquedas-guardadas-upwork.csv. Guarda la búsqueda.",
        "Abre 5 ofertas. Copia en la pestaña Ofertas de freelance-puente.xlsx: pago verificado, gasto, tasa de contratación, propuestas, «Last viewed», Connects y encaje.",
        "En el proyecto de Claude, pega el prompt de oferta (propuestas-y-prompts.md) con las de 70 puntos o más.",
        "Revisa la propuesta: dos primeras líneas de unos 200 caracteres, un enlace de prueba, una pregunta. Envía dos y apunta los Connects en la pestaña Connects.",
      ],
      copy: { label: "Copiar búsqueda de Upwork", text: UPWORK_QUERY },
    },
    {
      id: "contra-malt",
      title: "Abre Contra y Malt con el mismo servicio",
      minutes: 3,
      steps: [
        "contra.com/sign-up › crea tu perfil › Services › añade el servicio con el mismo título, niveles y precio en USD.",
        "malt.es/signup › crea tu perfil de freelance › tarifa diaria: la de la pestaña Precios (fila Malt).",
        "Pon la URL de tu perfil de Contra en tu LinkedIn (Información de contacto › Sitio web).",
      ],
    },
    {
      id: "lanza",
      title: "Revisa y agenda tu plan de 30 días",
      minutes: 2,
      steps: [
        "Abre tu perfil público de Upwork en una ventana de incógnito: título, dos primeras líneas, tarifa y portfolio.",
        "Importa plan-30-dias-primer-cliente.csv en tu calendario o en Notion.",
        "Agenda 15 minutos cada día laborable: revisar la búsqueda guardada, puntuar 3 ofertas y enviar la mejor.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plantilla de freelance puente: nicho, perfil, servicio y propuesta",
  template: FREELANCE_TEMPLATE,
  filename: "freelance-puente-plantilla.md",
  checklist: [
    { key: "nicho", label: "Nicho puntuado", detail: "Seis líneas escritas y 2–3 nichos puntuados en la pestaña Nicho; gana el de más nota." },
    { key: "precio", label: "Precio en USD", detail: "Tarifa por hora desde tu neto en euros, con tipo de cambio, comisión real y tres paquetes redondeados a 50 $." },
    { key: "titulo", label: "Título del perfil", detail: "Unos 70 caracteres o menos, palabra clave al principio: entregable + cliente + herramientas." },
    { key: "overview", label: "Overview", detail: "Dos primeras líneas con el problema del cliente y tu resultado; qué se lleva, cómo trabajas, prueba real y para quién no es." },
    { key: "portfolio", label: "Portfolio", detail: "Tres piezas con problema, solución, captura y enlace, y un Loom de 2 minutos; los datos de demostración, dichos como tales." },
    { key: "catalogo", label: "Project Catalog", detail: "Servicio «You will get…» con tres niveles, portada, cuatro preguntas al cliente y enviado a revisión." },
    { key: "busqueda", label: "Búsqueda guardada", detail: "Consulta con comillas y OR, filtros de pago verificado y pocas propuestas, guardada." },
    { key: "propuestas", label: "Dos propuestas", detail: "Enviadas solo a ofertas con 70 puntos o más, con la fórmula de dos líneas, una pregunta y un Starter de salida." },
    { key: "contra-malt", label: "Contra y Malt", detail: "Mismo servicio y precio en Contra; perfil de Malt con tarifa diaria calculada." },
    { key: "rutina", label: "Rutina y normas", detail: "15 minutos al día en el calendario; todo dentro de la plataforma y sin pedir valoraciones a cambio de nada." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Perfil de nicho en Upwork, un servicio con tres precios cerrados en USD publicado y tus dos primeras propuestas enviadas.",
  template: "Hoja de nicho, precios, ofertas, Connects y cobro; documento de perfil y servicio, propuestas y prompts, búsquedas, plan de 30 días y portada.",
  checklist: "Nicho, precio en USD, título, overview, portfolio, Project Catalog, búsqueda, propuestas, Contra y Malt, rutina.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Conseguir el primer cliente internacional",
      pick: {
        name: "Upwork",
        signup: "https://www.upwork.com/nx/signup/?dest=home",
        why: "El mayor volumen de trabajos pequeños de empresas de EE. UU. y Reino Unido, búsqueda con operadores, búsquedas guardadas y Project Catalog para vender un servicio cerrado sin gastar Connects.",
        plan: "Basic gratis (Connects a 0,15 $ cada uno). Freelancer Plus: 19,99 $/mes con 100 Connects. Comisión variable del 0 al 15 % por contrato, visible antes de enviar la propuesta.",
      },
      reason: "Para un primer cliente fuera de España lo que manda es el volumen de ofertas y que el cliente pueda comprarte sin conocerte: Upwork tiene ambas cosas, y su Project Catalog vende tu servicio cerrado aunque no gastes ni un Connect. Contra no cobra comisión y es perfecta como portfolio y segundo canal, pero tiene menos ofertas; Malt es la mejor para Europa en euros, con proyectos más largos y tarifa diaria.",
      alternatives: [
        {
          name: "Contra",
          signup: "https://contra.com/sign-up",
          why: "Perfil-portfolio y servicios con 0 % de comisión para quien trabaja; ideal para cobrar a clientes que traes tú.",
          plan: "Gratis (el cliente paga 15 $ por pago, 29 $ si supera 500 $). Pro: 29 $/mes o 199 $/año, sin esa tarifa para el cliente.",
          deal: { text: "Pro anual a 199 $ (un 43 % menos que 12 meses a 29 $).", url: "https://contra.com/pricing" },
        },
        {
          name: "Malt",
          signup: "https://www.malt.es/signup",
          why: "La plataforma de referencia en Europa: clientes de España, Francia, Alemania y Benelux, en euros y por tarifa diaria.",
          plan: "Alta gratis. Comisión del 10 % (sin IVA) que baja al 5 % tras 6 meses de misión en ciertos proyectos de España, Francia y Bélgica.",
        },
      ],
    },
    {
      job: "Escribir perfil, servicio y propuestas sin sonar a plantilla",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Inglés y español muy naturales; un proyecto guarda tus instrucciones, tus paquetes y tu documento de servicio para cada propuesta.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Una propuesta gana por sonar a persona que ha leído la oferta, en un inglés natural y sin inventar nada: Claude escribe así y su proyecto guarda tus reglas, tus paquetes y tu prueba real para no repetirlos en cada oferta. ChatGPT también tiene Proyectos gratis y funciona igual de bien con estas instrucciones; Gemini sirve con un Gem, pero no reúne instrucciones, archivos y chats en un mismo espacio.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos también en el plan gratuito.",
          plan: "Gratis, con Proyectos. Plus: 20 $/mes (se cobra en euros con IVA según país).",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs y Gmail; los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Cobrar en dólares y pasarlo a euros",
      pick: {
        name: "Wise",
        signup: "https://wise.com/register",
        why: "Cuenta con datos bancarios en USD: recibir por ACH no cuesta nada y conviertes a euros al tipo medio, con la comisión a la vista antes de confirmar.",
        plan: "Cuenta personal gratis. Recibir USD por ACH: gratis. Conversión con una comisión que Wise enseña antes de cada cambio.",
      },
      reason: "Cobrar en dólares sin regalar el tipo de cambio es lo que más dinero ahorra a medio plazo: Wise te da datos en USD y cambia al tipo medio enseñando la comisión. Ojo: desde el 1 sep. 2026 Upwork cobra 2,99 $ por retirada por ACH si tu domicilio fiscal está fuera de EE. UU., así que compara en la hoja con la retirada directa a tu banco (0,99 $) y elige la que te deje más euros. Payoneer sirve para otras plataformas, pero cobra cuota anual si recibes poco.",
      alternatives: [
        {
          name: "Payoneer",
          signup: "https://register.payoneer.com/",
          why: "Cuenta receptora en varias divisas, aceptada por muchas plataformas y marketplaces.",
          plan: "Cuota anual de 29,95 $ si recibes menos de 6.000 $ en 12 meses; 1 % al recibir en una divisa que no es tu local.",
        },
        {
          name: "Retirada directa a banco local (Upwork)",
          signup: "https://support.upwork.com/hc/en-us/articles/211060578",
          why: "Sin cuentas nuevas: Upwork envía a tu banco español en euros.",
          plan: "0,99 $ por retirada (tu banco puede cobrar la entrada). El tipo de cambio lo aplica Upwork.",
        },
      ],
    },
  ],
  files: [
    { file: "freelance-puente.xlsx", label: "Hoja del freelance puente (Excel / Google Sheets)", description: "Seis pestañas: Instrucciones, Nicho (puntuación ponderada), Precios (de tu neto en euros a $/h y tres paquetes), Ofertas (10 de ejemplo puntuadas: enviar o pasar), Connects (gasto y coste por entrevista) y Cobro (retirada local frente a Wise). Rellena lo amarillo." },
    { file: "perfil-y-servicio-freelance.docx", label: "Perfil y servicio, listos para copiar", description: "Título, overview completo, portfolio, la ficha del Project Catalog con tres niveles, requisitos y FAQ, y las versiones para Contra y Malt. Súbelo al proyecto de Claude." },
    { file: "propuestas-y-prompts.md", label: "Fórmula de propuesta, 5 plantillas y prompts", description: "La fórmula de dos líneas, cinco propuestas para tipos de oferta distintos, respuestas a las preguntas de cribado, las instrucciones del proyecto y los prompts de perfil, oferta y seguimiento." },
    { file: "busquedas-guardadas-upwork.csv", label: "8 búsquedas guardadas para Upwork", description: "Consultas con comillas, OR y NOT y los filtros (pago verificado, número de propuestas, historial del cliente, tipo de contrato) para cuatro nichos de ejemplo. Cambia las palabras por las tuyas." },
    { file: "plan-30-dias-primer-cliente.csv", label: "Plan de 30 días", description: "Una tarea de 15 minutos por día laborable: búsqueda, puntuación, propuesta, seguimiento, portfolio y revisión semanal de números. Impórtalo en tu calendario o en Notion." },
    { file: "portada-servicio-4x3.png", label: "Portada de ejemplo para el servicio", description: "Imagen 4:3 con el entregable, el cliente y el plazo, legible en miniatura. Úsala como referencia de jerarquía para la galería de tu Project Catalog o de Contra." },
  ],
  tricks: [
    { title: "La propuesta se gana en 200 caracteres", body: "En la lista de propuestas el cliente ve tu nombre, tu tarifa y el arranque de la carta. Si esas dos líneas no dicen su problema con sus palabras y tu resultado con plazo, no abre el resto. Escríbelas las últimas y cuéntalas." },
    { title: "Mira «Last viewed by client» antes de gastar Connects", body: "En «Activity on this job» Upwork enseña propuestas, cuándo la vio el cliente por última vez, entrevistas abiertas e invitaciones. Una oferta con 50 propuestas o más, sin vistas en días o con varias entrevistas en curso rara vez paga los Connects." },
    { title: "Operadores en el buscador de Upwork", body: "El buscador de trabajos acepta comillas para frase exacta, OR, AND y NOT, y la búsqueda se puede guardar. Con («looker studio» OR «data studio») AND shopify NOT tutor quitas ruido y cada día ves solo lo nuevo." },
    { title: "La comisión ya no es fija: léela en cada oferta", body: "Desde mayo de 2025 la comisión de Upwork para quien trabaja es variable, del 0 al 15 % por contrato, y queda fijada cuando envías la propuesta o aceptas la oferta. Ponla en la pestaña Precios: con un 15 % tu Starter de 450 $ te deja 22,50 $ menos que con un 10 %." },
    { title: "Project Catalog: clientes sin gastar Connects", body: "Un servicio publicado en Find Work › Your services lo compra el cliente directamente, con alcance y precio cerrados. No consume Connects y trabaja mientras duermes. Tres niveles: el caro ancla el precio y el del medio es el que quieres vender." },
    { title: "Contra Pro solo si el cliente lo nota", body: "En Contra no pagas comisión, pero en el plan gratuito tu cliente paga 15 $ por pago (29 $ si supera 500 $). Si cobras un proyecto de 1.800 $ en tres hitos de 600 $, eso son 87 $ que paga tu cliente: ahí Pro (199 $/año) empieza a compensar." },
    { title: "Retira a tu banco local, no por ACH", body: "Desde el 1 sep. 2026 Upwork cobra 2,99 $ por retirada por ACH a una cuenta en EE. UU. si tu domicilio fiscal está fuera; a banco local son 0,99 $. Compara el cambio que te aplica Upwork con el de Wise en la pestaña Cobro y agrupa retiradas." },
    { title: "Nunca fuera de la plataforma", body: "Pedir el email o el teléfono, o cobrar fuera a alguien que conociste en Upwork, va contra sus condiciones y puede costarte la cuenta. Llamada y pago, siempre desde el contrato. Si es un cliente tuyo de antes, usa los contratos directos (Direct Contracts)." },
  ],
};
