import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 14 · Tu departamento de marketing con IA en 45 minutos
//
//  El caso que se construye en pantalla: «Faro», un estudio de diseño de
//  marca de una sola persona que trabaja para startups remotas. Es inventado
//  a propósito —no es un cliente ni una marca real— y se ha elegido porque es
//  el perfil típico de ActiveXRemote: un servicio profesional que se vende a
//  distancia y que no tiene tiempo para un equipo de marketing.
//
//  El sistema: un brief de marca y de voz, ChatGPT para pilares, ideas y
//  textos, una base de datos de Notion como calendario de contenido y una
//  plantilla de Canva para los diseños. Las tres herramientas tienen plan
//  gratuito, que es condición del formato: nadie tiene que pagar nada más
//  para terminar el challenge. (El ChatGPT gratuito limita el uso de los
//  mejores modelos y el kit de marca completo de Canva es de pago; se dice
//  en el vídeo.)
// ══════════════════════════════════════════════════════════

export const BRAND_TEMPLATE = `Qué hago:
Para quién:
Qué le preocupa a esa persona:
Cómo hablo:
Qué no digo nunca:
Qué quiero que haga quien me lee:`;

export const BRAND_EXAMPLE = `Qué hago: identidad de marca para startups remotas que empiezan
Para quién: equipos fundadores de 2 a 10 personas, sin diseño en plantilla
Qué le preocupa a esa persona: parecer pequeña o poco seria ante clientes e inversores
Cómo hablo: cercano y directo, de tú, sin jerga de diseño
Qué no digo nunca: promesas de resultados ni cifras que no pueda demostrar
Qué quiero que haga quien me lee: reservar una revisión de marca de 30 minutos`;

export const PROMPT_PILARES = `Actúa como estratega de contenido para redes profesionales.
Con el brief de marca de abajo, propón 4 pilares de contenido: los temas de los que esta marca hablará siempre.
Para cada pilar dame: nombre, objetivo y por qué le importa a la persona del brief.
Después, dame un banco de 12 ideas de publicación (3 por pilar), con un título de una línea y el formato: carrusel, texto o imagen única.
No inventes datos, cifras ni casos de clientes.

BRIEF DE MARCA:
[pega aquí tu brief]`;

export const PROMPT_COPY = `Escribe la publicación de esta idea siguiendo la voz del brief de marca.
Canal: [LinkedIn o Instagram]
- LinkedIn: gancho en la primera línea, 120–180 palabras, párrafos cortos, cierra con una pregunta.
- Instagram: texto de 60–90 palabras y el texto de un carrusel de 5 diapositivas (máximo 12 palabras cada una).
Sin emojis ni hashtags de relleno. Una sola llamada a la acción: [la de tu brief].
No inventes cifras, testimonios ni nombres de clientes. Si hace falta un dato, deja [DATO] para que lo ponga yo.

IDEA: [pega aquí la idea]`;

export const PROMPT_REVISION = `Repasa este texto como editor exigente.
1. Marca entre [corchetes] cualquier afirmación, cifra o ejemplo que no salga del brief.
2. Señala las frases que suenan genéricas o a texto de IA y propón una versión más directa.
3. No cambies nada más.

TEXTO:
[pega aquí la publicación]`;

export const NOTION_PROPS = [
  { name: "Título", type: "Título", detail: "La idea en una línea" },
  { name: "Fecha", type: "Fecha", detail: "Día de publicación" },
  { name: "Canal", type: "Selección", detail: "LinkedIn · Instagram" },
  { name: "Pilar", type: "Selección", detail: "Tus 4 pilares" },
  { name: "Estado", type: "Estado", detail: "Idea · Borrador · Revisado · Programado · Publicado" },
  { name: "Copy", type: "Texto", detail: "El texto final, revisado" },
  { name: "Diseño", type: "URL", detail: "Enlace al diseño de Canva" },
] as const;

export const ESTADOS = ["Idea", "Borrador", "Revisado", "Programado", "Publicado"] as const;

export const MARKETING_TEMPLATE = `# Plantilla · Departamento de marketing con IA (45 MIN CHALLENGE)

## 1. Brief de marca y de voz
${BRAND_TEMPLATE}

Guárdalo como la primera página de tu espacio de Notion. Lo pegarás al principio de cada conversación con la IA.

## 2. Pilares de contenido (4)
| Pilar | Objetivo | Por qué le importa a tu cliente |
|---|---|---|
| 1. | | |
| 2. | | |
| 3. | | |
| 4. | | |

## 3. Banco de ideas
- 3 ideas por pilar, cada una con formato (carrusel, texto o imagen única).
- Quédate sólo con las que sabrías contar bien sin inventarte nada.

## 4. Calendario de contenido en Notion
Base de datos «Calendario de contenido» con estas propiedades:
${NOTION_PROPS.map((p) => `- ${p.name} (${p.type}): ${p.detail}`).join("\n")}

Vistas:
- Calendario, por Fecha: qué sale cada día.
- Tablero, por Estado: qué tienes que hacer ahora.

Cadencia recomendada para empezar: 2 publicaciones por semana, 4 semanas.

## 5. Plantilla de Canva
- Formato: publicación cuadrada o vertical para carrusel.
- Tus colores (código hexadecimal) y tu fuente, guardados en la propia plantilla.
- Una zona fija para el titular, otra para tu marca. Nada más.
- Una página por publicación: duplica y cambia sólo el texto.
- Comparte el diseño (enlace de sólo lectura) y pégalo en la propiedad «Diseño».

## 6. Rutina semanal (1 hora)
- Lunes (20 min): eliges 2 ideas y generas los textos.
- Martes (20 min): revisas los textos y haces los diseños.
- Miércoles (20 min): programas y mueves el estado en Notion.

## 7. Reglas de calidad
- Nada sale sin que lo leas tú en voz alta.
- Ni cifras, ni testimonios, ni nombres de clientes que no puedas demostrar.
- Nada confidencial de tus clientes en los prompts.

## Prompts

### Pilares y banco de ideas
${PROMPT_PILARES}

---
### Copy por canal
${PROMPT_COPY}

---
### Revisión
${PROMPT_REVISION}
`;

export const VIDEO: VideoScript = {
  slug: "marketing-con-ia",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a montar tu departamento de marketing con IA: ideas, textos, diseños y calendario."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: un calendario de contenido con cuatro semanas planificadas."],
        [5500, "Cada publicación tiene su texto, escrito con IA y revisado por ti…"],
        [10500, "…su diseño, hecho con una plantilla de tu marca…"],
        [15000, "…y su estado: idea, borrador, revisado, programado. Siempre sabes qué toca."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Usaremos tres herramientas, todas con plan gratuito."],
        [4000, "ChatGPT, para las ideas y los textos."],
        [7500, "Notion, para el calendario y el sistema."],
        [11000, "Y Canva, para los diseños."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 15000,
      captions: [
        [0, "Antes de empezar, ten abiertas estas tres cuentas."],
        [3000, "ChatGPT gratuito: limita el uso de los mejores modelos, pero te basta."],
        [8000, "Notion, en el plan gratuito, que sobra para una persona."],
        [11500, "Y Canva, también gratis."],
      ],
    },
    {
      id: "marca",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "marca",
      captions: [
        [0, "Ahora, la base de todo: tu brief de marca y de voz."],
        [4500, "Qué haces, para quién y qué le preocupa a esa persona."],
        [10000, "Cómo hablas, qué no dices nunca y qué quieres que haga quien te lee."],
        [16000, "Sin esto, la IA escribe como todo el mundo. Con esto, escribe como tú."],
        [20500, "Te toca: escribe el tuyo."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "pilares",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Abrimos ChatGPT y pegamos el brief con este prompt."],
        [5500, "Le pedimos cuatro pilares de contenido: los temas de los que siempre vas a hablar."],
        [12500, "Y una regla clara: que no invente datos ni casos de clientes."],
        [18000, "ChatGPT propone los pilares, cada uno con su objetivo."],
        [22500, "Errores de marca, el proceso, el estudio por dentro y herramientas útiles."],
      ],
    },
    {
      id: "ideas",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "ideas",
      captions: [
        [0, "En la misma respuesta llega el banco de ideas: tres por pilar."],
        [5500, "Doce ideas, cada una con su formato: carrusel, texto o imagen."],
        [11000, "Marcamos las que de verdad sabrías contar bien. Las demás, fuera."],
        [17500, "Te toca: genera tus pilares y tu banco de ideas."],
      ],
    },
    {
      id: "copies",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, los textos. Un prompt fijo que reutilizas para cada idea."],
        [5500, "Le das la idea, el canal y las reglas: gancho, longitud y una sola llamada a la acción."],
        [12500, "Y si falta un dato, que deje un hueco entre corchetes para que lo pongas tú."],
        [18500, "Sale la versión de LinkedIn y la del carrusel de Instagram."],
      ],
    },
    {
      id: "revision",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "copies",
      captions: [
        [0, "Y antes de dar nada por bueno, lo revisas tú."],
        [4000, "Fíjate: aquí ha colado una cifra que no podemos demostrar. Fuera."],
        [9500, "Lo lees en voz alta: si una frase no suena a ti, la cambias."],
        [15500, "Te toca: escribe y revisa tus cuatro primeras publicaciones."],
      ],
    },
    {
      id: "notion-base",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pasamos a Notion. Página nueva, con una base de datos de tipo tabla."],
        [6000, "La llamamos Calendario de contenido y le añadimos las propiedades."],
        [11500, "Fecha, canal, pilar, estado, copy y enlace al diseño."],
        [18000, "El estado te dice qué toca: idea, borrador, revisado, programado y publicado."],
      ],
    },
    {
      id: "notion-calendario",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "calendario",
      captions: [
        [0, "Pegamos cada publicación en su fila: título, fecha y el copy dentro."],
        [6000, "Dos por semana. Mejor poco y constante que mucho y abandonado."],
        [11500, "Y añadimos dos vistas: calendario por fecha y tablero por estado."],
        [17500, "Te toca: monta tu calendario en Notion."],
      ],
    },
    {
      id: "canva",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "canva",
      captions: [
        [0, "Último paso: los diseños. En Canva creamos una publicación con nuestros colores y nuestra fuente."],
        [6500, "El kit de marca completo es de pago, así que guardamos los colores en la propia plantilla."],
        [13000, "Duplicamos la página para cada publicación y sólo cambiamos el texto."],
        [18000, "Copiamos el enlace del diseño y lo pegamos en su fila de Notion."],
        [22000, "Te toca: crea tu plantilla y tus diseños."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "rutina",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Ahora, que funcione cada semana. El sistema se usa en una hora."],
        [4500, "Lunes, veinte minutos: eliges dos ideas y generas los textos."],
        [9500, "Martes, veinte minutos: los revisas y haces los diseños."],
        [14000, "Y veinte más para programar y mover el estado. Así no se te acumula."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Publicar el texto de la IA sin leerlo: suena genérico y a veces inventa."],
        [8500, "Planificar treinta días seguidos y abandonarlo a la segunda semana."],
        [13000, "Y un diseño distinto en cada publicación: nadie reconoce tu marca."],
        [17000, "Revisión humana, ritmo realista y una sola plantilla."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final: seguimos una publicación de principio a fin."],
        [5000, "Tiene fecha, canal y pilar."],
        [8500, "El copy está dentro, y revisado."],
        [12500, "El enlace abre su diseño en Canva."],
        [16500, "La pasamos a Programado, y el calendario tiene sus cuatro semanas. Funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu departamento de marketing con IA, funcionando."],
        [5500, "Te llevas el brief de marca, la estructura del calendario, la rutina y los prompts."],
        [11000, "Siguiente challenge: crea una newsletter profesional desde cero."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "marca",
      title: "Escribe tu brief de marca y de voz",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las seis líneas, una frase por línea.",
        "En «Qué no digo nunca», apunta lo que no quieres que la IA se invente: cifras, promesas, clientes.",
        "Guárdalo en una página de Notion: lo pegarás en cada conversación.",
      ],
      copy: { label: "Copiar plantilla del brief de marca", text: BRAND_TEMPLATE },
    },
    {
      id: "ideas",
      title: "Genera tus pilares y tu banco de ideas",
      minutes: 6,
      steps: [
        "Abre chatgpt.com con tu cuenta gratuita y empieza un chat nuevo.",
        "Pega el prompt con tu brief al final. No incluyas datos confidenciales de clientes.",
        "Revisa los 4 pilares y quédate con 8 de las 12 ideas: las que sabrías contar sin inventar nada.",
      ],
      copy: { label: "Copiar prompt de pilares e ideas", text: PROMPT_PILARES },
    },
    {
      id: "copies",
      title: "Escribe y revisa tus cuatro primeras publicaciones",
      minutes: 7,
      steps: [
        "En el mismo chat, usa el prompt de copy con cuatro de tus ideas (por ejemplo, dos para LinkedIn y dos para Instagram).",
        "Rellena los huecos [DATO] con datos reales o borra la frase.",
        "Léelo en voz alta y cambia lo que no suene a ti. Si quieres, pásalo por el prompt de revisión.",
      ],
      copy: { label: "Copiar prompt de copy por canal", text: PROMPT_COPY },
    },
    {
      id: "calendario",
      title: "Monta tu calendario en Notion",
      minutes: 6,
      steps: [
        "Página nueva → base de datos en vista de tabla → llámala «Calendario de contenido».",
        "Añade las propiedades: Fecha, Canal, Pilar, Estado, Copy y Diseño (URL).",
        "Crea una fila por publicación, dos por semana, y añade las vistas de Calendario (por Fecha) y Tablero (por Estado).",
      ],
      copy: {
        label: "Copiar estructura de la base de datos",
        text: NOTION_PROPS.map((p) => `${p.name} (${p.type}): ${p.detail}`).join("\n"),
      },
    },
    {
      id: "canva",
      title: "Crea tu plantilla y tus diseños en Canva",
      minutes: 6,
      steps: [
        "canva.com → Crear un diseño → publicación de Instagram (o el formato de tu canal).",
        "Pon tus colores con su código hexadecimal y tu fuente; deja una zona fija para el titular y otra para tu marca.",
        "Duplica la página para cada publicación y cambia sólo el texto.",
        "Compartir → enlace de sólo lectura → pégalo en la propiedad «Diseño» de su fila.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: MARKETING_TEMPLATE,
  filename: "plantilla-marketing-con-ia.md",
  checklist: [
    { key: "voz", label: "Brief de marca y de voz", detail: "Seis líneas guardadas en Notion: qué haces, para quién, qué le preocupa, cómo hablas, qué no dices y qué acción buscas." },
    { key: "pilares", label: "Pilares e ideas", detail: "Cuatro pilares con objetivo y un banco de al menos ocho ideas que sabrías contar sin inventar nada." },
    { key: "revision", label: "Revisión humana", detail: "Cada texto leído por ti: sin cifras, testimonios ni clientes inventados, y sin huecos [DATO] sin rellenar." },
    { key: "privacidad", label: "Nada confidencial en la IA", detail: "En los prompts no hay datos privados de clientes ni información interna que no publicarías." },
    { key: "notion", label: "Base de datos en Notion", detail: "Propiedades Fecha, Canal, Pilar, Estado, Copy y Diseño, con vistas de Calendario y Tablero." },
    { key: "canva", label: "Plantilla de Canva", detail: "Tus colores y tu fuente en la plantilla, y un diseño por publicación hecho a partir de ella." },
    { key: "enlaces", label: "Todo conectado", detail: "Cada fila tiene su copy y el enlace a su diseño, y el enlace se abre sin pedir permiso." },
    { key: "ritmo", label: "Cuatro semanas planificadas", detail: "Una cadencia que puedes sostener (por ejemplo, dos por semana) y la rutina semanal en tu agenda." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu sistema de contenido: ideas, textos, diseños y cuatro semanas planificadas en Notion.",
  template: "Brief de marca y voz, estructura del calendario en Notion y rutina semanal + los prompts.",
  checklist: "Voz, pilares, revisión humana, privacidad, Notion, plantilla de Canva, enlaces y cadencia.",
};
