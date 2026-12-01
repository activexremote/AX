import type { VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 02 · Construye tu landing page en 45 minutos
//
//  El caso que se construye en pantalla: «Órbita», una asesoría fiscal online
//  para nómadas digitales. Es inventado a propósito —no es un cliente ni una
//  marca real— y se ha elegido porque es el alumno típico de ActiveXRemote:
//  un servicio profesional que se vende a distancia.
//
//  Herramientas, por orden: Gemini (estructura y textos), Framer (construir
//  y publicar), Google Analytics 4 y Meta Pixel (medir). Las cuatro tienen
//  plan gratuito, que es condición del formato: nadie tiene que pagar nada
//  más para terminar el challenge.
// ══════════════════════════════════════════════════════════

export const BRIEF_TEMPLATE = `Qué vendo:
A quién:
Qué problema le quito:
Por qué deberían creerme:
Qué quiero que hagan:`;

export const BRIEF_EXAMPLE = `Qué vendo: asesoría fiscal online para nómadas digitales
A quién: freelancers españoles que trabajan desde otro país
Qué problema le quito: no saben dónde tributar y temen una multa
Por qué deberían creerme: +300 nómadas asesorados, gestores colegiados
Qué quiero que hagan: reservar un diagnóstico gratuito de 20 minutos`;

export const PROMPT_STRUCTURE = `Actúa como copywriter de conversión.
Con el brief de abajo, escribe la estructura de una landing page de 7 bloques:
hero, problema, solución, prueba, cómo funciona, preguntas frecuentes y llamada a la acción.
Para cada bloque dame: titular, dos frases de texto y el texto del botón si lo lleva.
Escribe para el cliente del brief, en tono cercano y sin tecnicismos.
Hay una sola acción en toda la página: la del brief.

BRIEF:
[pega aquí tu brief]`;

export const PROMPT_HEADLINES = `Dame 3 titulares alternativos para el hero.
Cada uno, de menos de 10 palabras, sobre el RESULTADO que obtiene el cliente (no sobre nosotros).`;

export const PROMPT_FRAMER = `Landing page de una sola página para [tu negocio].
Estilo: limpio, mucho aire, color principal [tu color].
Usa exactamente estos bloques y textos:
[pega aquí la estructura de Gemini]`;

export const LANDING_TEMPLATE = `# Plantilla · Landing de 7 bloques (45 MIN CHALLENGE)

1. HERO
   - Titular: el resultado que obtiene tu cliente (< 10 palabras)
   - Subtítulo: a quién va dirigido y cómo lo consigues (1 frase)
   - Botón: la única acción de la página ("Quiero mi diagnóstico")

2. PROBLEMA
   - Lo que le pasa a tu cliente, con sus palabras (3 puntos)

3. SOLUCIÓN
   - Qué haces tú y qué cambia para él (2 frases)

4. PRUEBA
   - Una cifra, un testimonio o un logo. Mejor real y pequeño que grande e inventado.

5. CÓMO FUNCIONA
   - 3 pasos: 1 Reserva · 2 Hablamos · 3 Resultado

6. PREGUNTAS FRECUENTES
   - Las 3–5 dudas que frenan la compra (precio, plazo, garantía)

7. LLAMADA A LA ACCIÓN + FORMULARIO
   - Repite el botón del hero. Formulario: nombre y email. Nada más.

## Prompts
${PROMPT_STRUCTURE}

---
${PROMPT_HEADLINES}

---
${PROMPT_FRAMER}
`;

export const CHECKLIST = [
  { key: "dominio", label: "Dominio", detail: "Publicada en una URL que puedes compartir (la gratuita de Framer vale; el dominio propio, mejor)." },
  { key: "formulario", label: "Formulario", detail: "Nombre y email, botón con beneficio, y los envíos te llegan al correo." },
  { key: "analytics", label: "Google Analytics", detail: "Etiqueta G- en el head y visita propia vista en «Tiempo real»." },
  { key: "pixel", label: "Meta Pixel", detail: "Código base instalado y PageView recibido en el Administrador de eventos." },
  { key: "eventos", label: "Eventos de conversión", detail: "generate_lead en Analytics y Lead en Meta al enviar el formulario." },
  { key: "ads", label: "Google Ads", detail: "Vincula Analytics con Google Ads e importa generate_lead como conversión." },
  { key: "movil", label: "Prueba en el móvil", detail: "Abierta en tu teléfono: se lee, el botón se ve sin hacer scroll y el formulario funciona." },
] as const;

export const LANDING_VIDEO: VideoScript = {
  slug: "landing-page",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a pasar de no tener nada a tener tu landing page publicada."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: una landing real, publicada en internet."],
        [5000, "Un titular que habla del problema de tu cliente…"],
        [9500, "…una prueba de que funciona, y un formulario que recoge contactos."],
        [15000, "Y por debajo, midiendo: Google Analytics y el píxel de Meta, listos para tus anuncios."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Usaremos cuatro herramientas, todas con plan gratuito."],
        [4000, "Gemini, para la estructura y los textos."],
        [7500, "Framer, para construir y publicar."],
        [11000, "Y Google Analytics y Meta Pixel, para medir."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 15000,
      captions: [
        [0, "Antes de empezar, ten abiertas estas cuentas."],
        [3500, "Una de Google: te sirve para Gemini y para Analytics."],
        [8000, "Una gratuita en Framer."],
        [11500, "Y Meta Business, si vas a hacer anuncios."],
      ],
    },
    {
      id: "brief",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "brief",
      captions: [
        [0, "Ahora, lo más importante: tu brief en cinco líneas."],
        [4500, "Qué vendes. A quién. Qué problema le quitas."],
        [10000, "Por qué deberían creerte. Y qué quieres que hagan."],
        [16000, "Con esto, la IA escribe para tu cliente y no para cualquiera."],
        [20500, "Te toca: escribe el tuyo."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "gemini-prompt",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "Abrimos Gemini y le pegamos el brief con este prompt."],
        [5500, "Le pedimos una estructura de siete bloques, pensada para convertir."],
        [12500, "Fíjate: le decimos para quién escribe y cuál es la única acción."],
        [19000, "Y Gemini devuelve la estructura, bloque a bloque."],
        [25000, "Hero, problema, solución, prueba, cómo funciona, preguntas y llamada a la acción."],
      ],
    },
    {
      id: "gemini-titulares",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "estructura",
      captions: [
        [0, "Ahora le pedimos tres titulares."],
        [4500, "La regla: el titular habla del resultado del cliente, no de ti."],
        [10000, "Nos quedamos con el segundo: concreto y con un beneficio claro."],
        [15500, "Te toca: genera tu estructura y tus titulares."],
      ],
    },
    {
      id: "framer-ai",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pasamos a Framer. Nuevo proyecto y «Start with AI»."],
        [5500, "Pegamos la estructura que nos ha dado Gemini."],
        [11000, "Y Framer genera la página: secciones, textos y estilo."],
        [18000, "No tiene que salir perfecta. Tiene que salir entera."],
        [22000, "Ahora la hacemos nuestra."],
      ],
    },
    {
      id: "framer-editar",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Cambiamos el titular por el que elegimos."],
        [6000, "Ponemos el color de la marca."],
        [11000, "Y repasamos cada bloque: un mensaje por sección."],
        [17500, "Menos texto, más claro. Si dudas, quítalo."],
      ],
    },
    {
      id: "framer-formulario",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "construye",
      captions: [
        [0, "Lo que convierte una web en una landing: el formulario."],
        [5500, "Insertamos un formulario con nombre y email. Nada más."],
        [11500, "El botón dice lo que la persona consigue, no «Enviar»."],
        [17000, "Y los envíos llegan a tu correo."],
        [20500, "Te toca: construye tu landing."],
      ],
    },
    {
      id: "publicar",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "publica",
      captions: [
        [0, "Publicamos."],
        [2800, "Framer te da una dirección gratuita al instante."],
        [8000, "Y la comprobamos en el móvil: de ahí vendrán la mayoría de tus visitas."],
        [14000, "Si tienes dominio propio, se conecta en Ajustes, Dominios."],
        [17000, "Te toca: publica la tuya."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "analytics",
      chapter: "optimizacion",
      ms: 28000,
      captions: [
        [0, "Ahora, que mida. Primero, Google Analytics."],
        [4500, "Creamos una propiedad y un flujo de datos web."],
        [10000, "Copiamos el ID de medición: el que empieza por G."],
        [15500, "En Framer: Ajustes del sitio, Código personalizado."],
        [21000, "Pegamos la etiqueta en el head y volvemos a publicar."],
      ],
    },
    {
      id: "pixel",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Lo mismo con el píxel de Meta."],
        [4000, "Administrador de eventos, Conectar datos, Web."],
        [9500, "Copiamos el código base y lo pegamos junto al de Analytics."],
        [15500, "Y añadimos el evento Lead cuando alguien envía el formulario."],
        [20500, "Es lo que optimizarán tus anuncios."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      checkpoint: "mide",
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Un titular que habla de ti en vez de tu cliente."],
        [8500, "Tres botones distintos. Una landing, una acción."],
        [13000, "Y publicar sin probarla en el móvil."],
        [17500, "Te toca: instala la medición."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 26000,
      captions: [
        [0, "Comprobación final: rellenamos nuestro propio formulario."],
        [6500, "Enviamos…"],
        [9000, "…y el contacto llega."],
        [13000, "En Analytics, en tiempo real: un usuario y el evento generate_lead."],
        [19500, "Y en Meta, el evento Lead recibido. Todo funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu landing publicada, con formulario y midiendo."],
        [5500, "Te llevas la plantilla de siete bloques, los prompts y el checklist."],
        [11000, "Siguiente challenge: consigue tus primeros 100 leads con IA."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "brief",
      title: "Escribe tu brief",
      minutes: 3,
      steps: [
        "Copia la plantilla y rellena las cinco líneas.",
        "Una frase por línea. Si una no te sale, ésa es la que más trabajo necesita.",
        "Guárdalo: lo pegarás en Gemini en el siguiente paso.",
      ],
      copy: { label: "Copiar plantilla del brief", text: BRIEF_TEMPLATE },
    },
    {
      id: "estructura",
      title: "Genera tu estructura y tus titulares",
      minutes: 6,
      steps: [
        "Abre gemini.google.com con tu cuenta de Google.",
        "Pega el prompt con tu brief al final.",
        "Pide los 3 titulares y elige el que hable del resultado de tu cliente.",
      ],
      copy: { label: "Copiar prompt de estructura", text: PROMPT_STRUCTURE },
    },
    {
      id: "construye",
      title: "Construye tu landing en Framer",
      minutes: 12,
      steps: [
        "framer.com → New project → Start with AI.",
        "Pega el prompt con tu estructura y genera.",
        "Cambia el titular, pon tu color y añade el formulario (nombre + email).",
      ],
      copy: { label: "Copiar prompt para Framer", text: PROMPT_FRAMER },
    },
    {
      id: "publica",
      title: "Publica y pruébala en el móvil",
      minutes: 3,
      steps: [
        "Botón Publish → copia la URL que te da Framer.",
        "Ábrela en tu teléfono y revisa que el botón se ve sin hacer scroll.",
      ],
    },
    {
      id: "mide",
      title: "Instala Analytics y Meta Pixel",
      minutes: 5,
      steps: [
        "Analytics: Administrar → Crear propiedad → Flujo web → copia la etiqueta.",
        "Meta: Administrador de eventos → Conectar datos → Web → copia el código base.",
        "Framer → Site settings → Custom code → pega los dos en <head> y vuelve a publicar.",
      ],
    },
  ],
};
