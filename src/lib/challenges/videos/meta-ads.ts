import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 08 · Lanza tu primera campaña de publicidad en Meta Ads
//
//  El caso que se construye en pantalla: «Kora», un servicio inventado de
//  preparación de entrevistas en inglés para quien busca trabajo en empresas
//  remotas. No es un cliente ni una marca real. Su oferta de entrada es una
//  clase de prueba gratuita de 20 minutos, que se pide desde una landing.
//
//  Herramientas: Meta Ads Manager (y su Administrador de eventos) y Canva.
//  Canva tiene plan gratuito; Meta Ads no: el anuncio se paga. El guion lo
//  dice sin rodeos, propone un presupuesto de prueba pequeño y cerrado
//  (5 € al día durante 7 días, como ejemplo) y no promete resultados. Las
//  métricas que salen en pantalla son las del ejemplo.
// ══════════════════════════════════════════════════════════

export const PLAN_TEMPLATE = `Qué anuncio:
A quién:
La promesa (en una frase):
Qué tienen que hacer:
Presupuesto de prueba:`;

export const PLAN_EXAMPLE = `Qué anuncio: una clase de prueba gratis de 20 minutos
A quién: gente que prepara entrevistas con empresas remotas
La promesa: llega a tu entrevista en inglés sin quedarte en blanco
Qué tienen que hacer: dejar su email en la landing
Presupuesto de prueba: 5 € al día · 7 días · 35 € como máximo`;

export const AD_COPY_TEMPLATE = `TEXTO PRINCIPAL (125 caracteres o menos se leen sin cortar)
[El problema, con las palabras de tu cliente]. [Lo que consigue contigo]. [La oferta y su coste: gratis, 20 minutos…].

TITULAR (unas 5 palabras)
[El resultado]

DESCRIPCIÓN (opcional)
[Quién está detrás o una prueba pequeña y real]

BOTÓN
Registrarte · Más información · Reservar

URL
https://tu-landing.com

PARÁMETROS DE URL
utm_source=meta&utm_medium=paid&utm_campaign=[nombre-campaña]&utm_content=[nombre-anuncio]`;

export const AD_COPY_EXAMPLE = `Texto principal: ¿Te quedas en blanco cuando la entrevista pasa al inglés? Practica con una persona, no con una app. Primera clase gratis, 20 minutos.
Titular: Tu entrevista en inglés, sin nervios
Botón: Registrarte`;

export const PROMPT_COPY = `Escribe 3 versiones de un anuncio de Meta para [tu oferta].
Cliente: [a quién]. Problema que tiene, con sus palabras: [problema].
Para cada versión: texto principal de menos de 125 caracteres, titular de menos de 6 palabras y botón (Registrarte, Más información o Reservar).
No prometas resultados garantizados ni uses superlativos. Tono cercano, tuteando.`;

export const META_TEMPLATE = `# Plantilla · Primera campaña en Meta Ads (45 MIN CHALLENGE)

## 1. El plan en cinco líneas
${PLAN_TEMPLATE}

Presupuesto: decide ANTES cuánto puedes perder aprendiendo. Ejemplo: 5 € al día durante 7 días (35 € como máximo).
Meta no garantiza resultados: este dinero compra datos, no clientes.

## 2. Medición (Administrador de eventos)
- Conectar orígenes de datos → Web → nombra tu píxel (conjunto de datos).
- Instala el código base en el <head> de tu landing (o usa la integración de tu herramienta).
- Evento Lead («Cliente potencial») al enviar el formulario.
- Comprueba en «Probar eventos»: PageView y Lead recibidos.
- Recomendado: verifica tu dominio en Configuración del negocio › Seguridad de la marca › Dominios.

## 3. Creatividades (Canva)
- Diseño 1 · 1080 × 1080 (feed). Diseño 2 · 1080 × 1920 (historias y reels).
- Una idea por imagen: el problema o el resultado, en 6 palabras como mucho.
- Texto grande y legible en el móvil; tu marca pequeña en una esquina.
- En el plan gratuito, crea el segundo tamaño como diseño nuevo y copia los elementos.

## 4. La campaña (Ads Manager)
CAMPAÑA
- Objetivo: Clientes potenciales.
- Nombre: [negocio] · Leads · [mes].
- Categoría especial: sólo si anuncias empleo, vivienda, crédito o temas sociales y políticos.

CONJUNTO DE ANUNCIOS
- Ubicación de la conversión: Sitio web. Píxel: el tuyo. Evento: Cliente potencial.
- Presupuesto diario: [tu cifra]. Fecha de finalización: dentro de 7 días.
- Público: país o ciudades, edad razonable; deja que Meta amplíe si lo propone.
- Ubicaciones: Advantage+ (automáticas).

ANUNCIO
${AD_COPY_TEMPLATE}

## 5. Cómo leer los resultados (a partir del día 3)
- CTR del enlace bajo y pocos clics → cambia la creatividad, no el público.
- Muchos clics y ningún lead → el problema está en la landing.
- Coste por cliente potencial: compáralo con lo que vale para ti un cliente.
- No edites cada día: cada cambio grande reinicia el aprendizaje.

## Prompt para el texto del anuncio
${PROMPT_COPY}
`;

export const VIDEO: VideoScript = {
  slug: "meta-ads",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy lanzas tu primera campaña en Meta Ads, midiendo cada contacto que consigue."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: tu anuncio, publicado en Instagram y Facebook."],
        [5000, "Una campaña con un presupuesto pequeño y cerrado…"],
        [9500, "…y el píxel avisando cada vez que alguien deja sus datos en tu landing."],
        [15000, "Así sabrás cuánto te cuesta cada contacto. No lo que crees: lo que es."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Usaremos dos herramientas y una pieza de Meta."],
        [3800, "El Administrador de anuncios, donde vive la campaña. Aquí sí pagas: el anuncio."],
        [8600, "El Administrador de eventos, para medir. Es gratis."],
        [11800, "Y Canva, gratis, para las imágenes."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 17000,
      captions: [
        [0, "Antes de empezar, necesitas esto."],
        [3000, "Un portfolio comercial de Meta, en business.facebook.com."],
        [6500, "Tu página de Facebook y, si puedes, tu cuenta profesional de Instagram."],
        [10000, "Una cuenta publicitaria con un método de pago."],
        [13000, "Y una landing con formulario. Si no la tienes, haz antes el challenge de la landing."],
      ],
    },
    {
      id: "plan",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "plan",
      captions: [
        [0, "Ahora, el plan en cinco líneas."],
        [3500, "Nuestro ejemplo es Kora: preparación de entrevistas en inglés para trabajos en remoto."],
        [9500, "Qué anuncias, a quién, la promesa y qué tienen que hacer."],
        [14500, "Y lo más importante: cuánto puedes gastar aprendiendo. En el ejemplo, cinco euros al día durante siete días."],
        [21500, "Te toca: escribe tu plan y decide tu tope."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "pixel",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primero, medir. Sin esto, tus anuncios van a ciegas."],
        [4000, "Administrador de eventos: Conectar orígenes de datos, Web."],
        [9000, "Le ponemos nombre y elegimos instalar el código a mano."],
        [14000, "Pegamos el código base en el head de la landing."],
        [19000, "Y añadimos el evento Lead cuando alguien envía el formulario."],
      ],
    },
    {
      id: "pixel-prueba",
      chapter: "workshop",
      ms: 21000,
      checkpoint: "pixel",
      captions: [
        [0, "Lo comprobamos en «Probar eventos»."],
        [3500, "Abrimos la landing: llega PageView."],
        [7500, "Enviamos el formulario: llega Lead."],
        [11500, "Si no llega, no sigas: el anuncio no sabría qué optimizar."],
        [16500, "Te toca: instala tu píxel y pruébalo."],
      ],
    },
    {
      id: "canva",
      chapter: "workshop",
      ms: 27000,
      checkpoint: "creatividad",
      captions: [
        [0, "Ahora, la imagen. En Canva, un diseño cuadrado de mil ochenta píxeles."],
        [5500, "Una sola idea, en seis palabras como mucho: el problema de tu cliente."],
        [11000, "Una foto o una ilustración que se entienda sin leer, y tu marca pequeña."],
        [16000, "Y una segunda versión vertical para historias y reels."],
        [20000, "En el plan gratuito, la creas como diseño nuevo y copias los elementos."],
        [23500, "Te toca: diseña tus dos imágenes."],
      ],
    },
    {
      id: "campana",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Vamos al Administrador de anuncios. Crear."],
        [3500, "Elegimos el objetivo: Clientes potenciales."],
        [8000, "Le ponemos un nombre que entiendas dentro de tres meses."],
        [12500, "Y sólo si anuncias empleo, vivienda, crédito o temas sociales, lo declaras aquí."],
      ],
    },
    {
      id: "conjunto",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, el conjunto de anuncios. Aquí decides dónde, a quién y cuánto."],
        [5000, "Ubicación de la conversión: sitio web. Píxel: el nuestro. Evento: cliente potencial."],
        [11000, "Presupuesto diario de cinco euros y fecha de fin a los siete días. Tu tope, cerrado."],
        [17500, "Público: España, de veinticinco a cuarenta y cinco años. Sin afinar de más."],
        [23000, "Y ubicaciones automáticas: Meta reparte entre feed, historias y reels."],
      ],
    },
    {
      id: "anuncio",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Por último, el anuncio. Subimos las dos imágenes."],
        [5000, "El texto principal: el problema, la solución y la oferta, en menos de ciento veinticinco caracteres."],
        [12000, "Un titular corto y el botón: Registrarte."],
        [16500, "La URL de la landing, con parámetros para reconocer estas visitas en tu analítica."],
        [21500, "Y revisamos la vista previa en cada ubicación."],
      ],
    },
    {
      id: "publicar",
      chapter: "workshop",
      ms: 19000,
      checkpoint: "campana",
      captions: [
        [0, "Publicamos."],
        [2500, "El anuncio pasa una revisión de Meta. Suele tardar unas horas."],
        [7500, "Cuando se aprueba, pasa a Activo y empieza a gastar."],
        [11500, "Tu tope está en el presupuesto y en la fecha de fin. No hay sorpresas."],
        [15000, "Te toca: crea y publica tu campaña."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "metricas",
      chapter: "optimizacion",
      ms: 27000,
      captions: [
        [0, "Al tercer día, mira cuatro números. Éstos son los del ejemplo; los tuyos serán otros."],
        [6000, "Impresiones y CTR del enlace: si casi nadie hace clic, cambia la imagen."],
        [12000, "Clics sin contactos: el problema está en la landing, no en el anuncio."],
        [17500, "Y el coste por cliente potencial: compáralo con lo que vale para ti un cliente."],
        [22500, "No toques la campaña cada día: los cambios grandes reinician el aprendizaje."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Publicar sin comprobar el píxel."],
        [8000, "Un público tan estrecho que no llega a nadie."],
        [12500, "Y llenar la imagen de texto. Una idea, grande, se lee en un segundo."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 23000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final."],
        [2500, "La campaña está activa, con su presupuesto y su fecha de fin."],
        [7000, "El anuncio se ve bien en el móvil, en el feed y en historias."],
        [12000, "Y al enviar el formulario de prueba, el evento Lead llega."],
        [16000, "Apunta en tu calendario la revisión del tercer día."],
        [19500, "Te toca: haz tu comprobación final."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu campaña publicada, con medición y un tope de gasto."],
        [5500, "Te llevas la plantilla de campaña, las fórmulas de texto y el checklist."],
        [11000, "Siguiente challenge: LinkedIn B2B, tus primeros veinte clientes potenciales."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "plan",
      title: "Escribe tu plan y decide tu tope",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las cinco líneas.",
        "La oferta tiene que ser fácil de aceptar: algo gratis o pequeño, no tu servicio completo.",
        "Escribe tu tope: presupuesto diario × días. Es dinero para aprender; Meta no garantiza resultados.",
      ],
      copy: { label: "Copiar plantilla del plan", text: PLAN_TEMPLATE },
    },
    {
      id: "pixel",
      title: "Instala tu píxel y pruébalo",
      minutes: 7,
      steps: [
        "business.facebook.com › Administrador de eventos › Conectar orígenes de datos › Web.",
        "Ponle nombre e instala el código base en el <head> de tu landing (o usa la integración de tu herramienta).",
        "Añade el evento Lead al enviar el formulario.",
        "«Probar eventos»: abre tu landing y envía el formulario. Tienen que llegar PageView y Lead.",
      ],
    },
    {
      id: "creatividad",
      title: "Diseña tus dos imágenes en Canva",
      minutes: 8,
      steps: [
        "Canva › Crear diseño › 1080 × 1080 px.",
        "Una idea en 6 palabras como mucho, texto grande, una imagen que se entienda sin leer y tu marca pequeña.",
        "Crea un segundo diseño de 1080 × 1920 y copia los elementos, recolocándolos.",
        "Descarga las dos en PNG.",
      ],
    },
    {
      id: "campana",
      title: "Crea y publica tu campaña",
      minutes: 10,
      steps: [
        "Administrador de anuncios › Crear › Clientes potenciales. Ponle un nombre claro.",
        "Conjunto: ubicación de la conversión Sitio web, tu píxel, evento Cliente potencial.",
        "Presupuesto diario y fecha de finalización (tu tope). Público: país, edad; ubicaciones Advantage+.",
        "Anuncio: tus dos imágenes, texto principal, titular, botón y URL con parámetros UTM.",
        "Revisa la vista previa y publica.",
      ],
      copy: { label: "Copiar plantilla del texto del anuncio", text: AD_COPY_TEMPLATE },
    },
    {
      id: "revisa",
      title: "Haz tu comprobación final",
      minutes: 4,
      steps: [
        "Campaña en revisión o activa, con presupuesto diario y fecha de fin correctos.",
        "Vista previa revisada en el móvil: feed e historias.",
        "Envía el formulario de prueba y mira el evento Lead en el Administrador de eventos.",
        "Pon un recordatorio para revisar los números el día 3, no antes.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: META_TEMPLATE,
  filename: "plantilla-campana-meta-ads.md",
  checklist: [
    { key: "tope", label: "Tope de gasto", detail: "Presupuesto diario y fecha de fin puestos: sabes el máximo que puedes gastar." },
    { key: "pixel", label: "Píxel instalado", detail: "Código base en tu landing y PageView recibido en «Probar eventos»." },
    { key: "lead", label: "Evento de conversión", detail: "Lead llega al enviar el formulario, y es el evento que optimiza el conjunto de anuncios." },
    { key: "creatividades", label: "Dos creatividades", detail: "1080 × 1080 y 1080 × 1920, una idea cada una y legibles en el móvil." },
    { key: "texto", label: "Texto y botón", detail: "Texto principal de menos de 125 caracteres, titular corto y un único botón." },
    { key: "utm", label: "URL con UTM", detail: "La URL lleva utm_source, utm_medium y utm_campaign para reconocer las visitas." },
    { key: "dominio", label: "Dominio verificado", detail: "Recomendado: dominio de la landing verificado en Configuración del negocio." },
    { key: "revision", label: "Revisión del día 3", detail: "Recordatorio puesto para leer CTR, clics, leads y coste por lead." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu primera campaña publicada, con el píxel midiendo leads y un tope de gasto cerrado.",
  template: "Plan de campaña de 5 líneas, estructura de campaña, fórmulas de texto y guía de lectura.",
  checklist: "Tope de gasto, píxel, evento Lead, creatividades, texto, UTM, dominio y revisión.",
};
