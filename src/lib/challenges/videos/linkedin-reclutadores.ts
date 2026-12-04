import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 25 · LinkedIn que aparece en las búsquedas de los reclutadores
//  Línea Remote Professional · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Irene Salas, Product
//  Designer ficticia con 6 años de experiencia en Valencia, que busca un
//  puesto en remoto en empresas SaaS europeas. Las cinco ofertas que se
//  analizan son de empresas también inventadas (Lumbra, Vectra Cloud, Hilo
//  Payments, Brote Health y Orbe Analytics), las mismas que en los
//  descargables (scripts/challenges/linkedin-reclutadores/build.py).
//
//  Herramientas, por orden: LinkedIn (perfil, Open to Work y ajustes),
//  Claude con un Proyecto (palabras clave, titular, Acerca de, inglés),
//  Canva (portada de 1584 × 396) y Resume Worded (auditoría del perfil).
//  Todo se hace a mano en LinkedIn: nada de extensiones, bots ni scraping,
//  que incumplen sus condiciones de uso.
// ══════════════════════════════════════════════════════════

/** El titular de partida del caso (lo que NO funciona). */
export const HEADLINE_BEFORE = "Diseñadora UX/UI | Apasionada por crear experiencias increíbles";

/** El titular final del caso (el límite es 220 caracteres). */
export const HEADLINE = "Senior Product Designer | SaaS B2B | Design Systems · User Research · Figma | 6 años en producto | Remote (EU, CET)";

/** Las palabras clave de las 5 ofertas, con cuántas las piden (mismo orden que la hoja). */
export const KEYWORDS: readonly { k: string; n: number; before: boolean }[] = [
  { k: "Figma", n: 5, before: true },
  { k: "Design systems", n: 5, before: false },
  { k: "B2B SaaS", n: 4, before: false },
  { k: "User research", n: 4, before: false },
  { k: "Prototyping", n: 4, before: true },
  { k: "Product discovery", n: 3, before: false },
  { k: "Usability testing", n: 3, before: false },
  { k: "Interaction design", n: 3, before: true },
  { k: "Accessibility (WCAG)", n: 2, before: false },
  { k: "Stakeholder management", n: 2, before: false },
  { k: "Data-informed design", n: 2, before: false },
  { k: "Workshop facilitation", n: 1, before: false },
];

export const TOP_SKILLS = ["Product Design", "Design Systems", "User Research", "Figma", "Prototyping"] as const;

export const OTW_TITLES = ["Product Designer", "Senior Product Designer", "UX Designer", "Product Design Lead", "UI/UX Designer"] as const;

export const CUSTOM_URL = "linkedin.com/in/irene-salas-product";

export const PROJECT_INSTRUCTIONS = `Eres mi especialista en perfiles de LinkedIn para búsquedas de reclutadores (LinkedIn Recruiter). Escribes en el idioma que te pida, con frases cortas, sin emojis y sin adjetivos vacíos («apasionada», «proactiva», «ninja», «gurú»).

QUIÉN SOY
- Cargo estándar al que aspiro: [Senior Product Designer]
- Años de experiencia en ese tipo de puesto: [6]
- Sector o tipo de empresa: [SaaS B2B]
- Ciudad y país reales: [Valencia, España] · Zona horaria: [CET]
- Modalidad: [remoto, empresas de la UE]
- Logros reales y medibles (no inventes otros): [rediseño del alta de clientes: de 9 a 4 pasos; design system de 140 componentes usado por 3 equipos; 18 entrevistas de research por trimestre]

LAS PALABRAS CLAVE
Te pego el texto de varias ofertas reales. Las palabras clave son las que se repiten: herramientas, métodos, tipo de producto y títulos. Trabaja siempre con las mías, en el orden de frecuencia que te dé.

REGLAS
1. Nunca inventes logros, cifras, empresas ni títulos. Si falta un dato, escribe [CORCHETES].
2. Titular: máximo 220 caracteres. Empieza por el cargo estándar en inglés, tal como lo escribe un reclutador en el buscador.
3. Cada palabra clave aparece de forma natural: titular, Acerca de, experiencia y aptitudes. Nada de listas de palabras sueltas repetidas: LinkedIn penaliza el relleno de palabras clave.
4. Acerca de: máximo 2.600 caracteres. Las 3 primeras líneas (lo que se ve antes de «ver más») dicen qué hago, para quién y con qué resultado.
5. Cuenta los caracteres de cada texto y escribe la cifra entre paréntesis al final.
6. Si te pido la versión en inglés, no traduzcas palabra por palabra: escribe como lo haría una persona nativa del sector.`;

export const PROMPT_KEYWORDS = `Te pego 5 ofertas en las que encajo. Para cada una, extrae:
- Título exacto del puesto.
- Herramientas, métodos y conocimientos que pide (en inglés, como los escribe la oferta).
Después, dame una tabla única con cada palabra clave, en cuántas de las 5 ofertas sale (0–5) y si es «imprescindible» (sale en la sección de requisitos) o «deseable».
Ordénala de más a menos frecuente. Junta sinónimos («Design System» y «design systems»), pero no inventes ninguna.

[OFERTA 1]
[OFERTA 2]
[OFERTA 3]
[OFERTA 4]
[OFERTA 5]`;

export const PROMPT_HEADLINE = `Con mis palabras clave (de más a menos frecuente), escribe 5 titulares de LinkedIn de 220 caracteres como máximo.
Fórmula: [Cargo estándar en inglés] | [Sector o tipo de producto] | [3 palabras clave más frecuentes] | [Prueba: años o un logro] | [Remote (zona)].
Variantes: 2 con la fórmula exacta, 1 que meta un logro medible, 1 en menos de 120 caracteres y 1 que nombre dos cargos («Product Designer / UX Designer»).
Para cada uno, dime qué palabras clave cubre y cuántos caracteres tiene.`;

export const PROMPT_ABOUT = `Escribe mi sección «Acerca de» en inglés, entre 1.300 y 2.000 caracteres.
Líneas 1–3: qué hago, para quién y un resultado real.
Después: cómo trabajo (3 frases con mis palabras clave en contexto), 3 logros con cifra en viñetas, herramientas, y qué busco (remoto, zona horaria, tipo de empresa).
Termina con una línea de contacto sin enlaces acortados.
Al final, lista qué palabras clave de mi tabla has usado y cuáles faltan.`;

export const PROMPT_SKILLS = `Con mi tabla de palabras clave y mi experiencia, propón:
1. Mis 5 aptitudes principales (las que van en «Acerca de»), en el nombre exacto que usa LinkedIn en inglés.
2. 25 aptitudes más, agrupadas por puesto de mi experiencia, para asociarlas a cada uno.
3. Las aptitudes que tengo ahora y conviene quitar porque no las pide ninguna oferta.
No inventes aptitudes que no aparezcan en mi experiencia.`;

export const RECRUITER_BOOLEAN = `("Product Designer" OR "UX Designer" OR "Product Design Lead") AND ("design system" OR "design systems") AND Figma NOT (intern OR junior)`;

export const LINKEDIN_TEMPLATE = `# Perfil de LinkedIn para búsquedas de reclutadores (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Irene Salas, Product Designer en Valencia que busca remoto en empresas SaaS de la UE. Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: perfil-reclutadores.xlsx, guia-linkedin-recruiter.docx, prompts-proyecto-claude.md,
titulos-estandar-por-rol.csv, portada-linkedin-1584x396.png y plantilla-zonas-seguras-1584x396.png.

## 1. Cómo te busca un reclutador
LinkedIn Recruiter filtra por cargo (Job titles), aptitudes (Skills), ubicación, palabras clave (acepta booleanas) y señales como «Open to work».
Cada filtro lee un campo de tu perfil:
| Filtro de Recruiter | Lo que lee de tu perfil | Qué hacer |
|---|---|---|
| Job titles | El cargo de tus puestos (sobre todo el actual) | Cargo estándar en inglés, el que se escribe en el buscador |
| Skills | Tu sección de aptitudes | Las palabras clave de las ofertas como aptitudes, asociadas a cada puesto |
| Location | La ubicación de tu perfil | Tu ciudad real (no «Remote») |
| Keywords | Todo el perfil: titular, Acerca de, experiencia | Palabras clave en contexto, sin relleno |
| Open to work | Tus preferencias de empleo | Activado, con 5 cargos y «En remoto» |

## 2. Palabras clave (de 5 ofertas en las que encajas)
| Palabra clave | Ofertas (de 5) | ¿En mi perfil? |
|---|---|---|
${KEYWORDS.map((k) => `| ${k.k} | ${k.n} | ${k.before ? "Sí" : "No → añadir"} |`).join("\n")}

## 3. Titular (máx. 220 caracteres)
Fórmula: [Cargo estándar en inglés] | [Sector] | [3 palabras clave] | [Prueba] | [Remote (zona)]
Antes: ${HEADLINE_BEFORE}
Después (${HEADLINE.length} caracteres): ${HEADLINE}

## 4. Cargo de cada puesto
Usa el título estándar del mercado («Product Designer»), no el interno ni uno creativo. Si tu empresa usa otro, ponlo en la descripción: «Título interno: Diseñadora UX/UI».

## 5. Aptitudes
- Hasta 100 aptitudes. Las 5 principales van en Acerca de › Aptitudes principales: ${TOP_SKILLS.join(", ")}.
- Asocia cada aptitud a los puestos donde la usaste (Aptitudes › lápiz › en cada aptitud, marca los puestos).
- Quita las que no pide ninguna oferta.

## 6. Open to Work (Abierto a › Buscar un nuevo empleo)
- Cargos: ${OTW_TITLES.join(", ")}
- Tipo de lugar de trabajo: En remoto (y Híbrido si te vale)
- Ubicaciones en remoto: España; Unión Europea
- Fecha de inicio y tipo de empleo: los reales
- Visibilidad: Solo reclutadores (sin marco verde; LinkedIn lo oculta a los reclutadores de tu empresa actual, pero no garantiza privacidad total). Si no tienes empleo, «Todos los miembros de LinkedIn» añade el marco #OpenToWork.

## 7. Señales que casi nadie activa
- Ajustes y privacidad › Privacidad de datos › Preferencias de búsqueda de empleo › «Señala tu interés a los reclutadores de empresas para las que has creado alertas de empleo»: activado.
- Crea alertas de empleo en tus 10 empresas objetivo.

## 8. Portada, Destacado y URL
- Portada: 1584 × 396 px, PNG o JPG. La foto tapa la esquina inferior izquierda en escritorio; en móvil se recortan los laterales. Lo esencial, en el centro-derecha.
- Destacado: tu caso de portfolio, tu CV en inglés en PDF y una publicación que demuestre criterio.
- URL: linkedin.com/public-profile/settings › Editar tu URL personalizada › ${CUSTOM_URL}
- Perfil en inglés: Ver perfil › Añadir perfil en otro idioma.

## 9. Mide cada lunes
Perfil › Analíticas › Apariciones en búsquedas: anota el número de la semana, dónde apareciste y los cargos de quienes te buscan, en la pestaña Medición.
Si quienes te buscan no son reclutadores ni del sector, revisa titular y cargos.

## Búsqueda para comprobarte como lo haría un reclutador (barra de búsqueda › Personas)
${RECRUITER_BOOLEAN}

## Prompts

### Instrucciones del proyecto de Claude
${PROJECT_INSTRUCTIONS}

### Palabras clave de 5 ofertas
${PROMPT_KEYWORDS}

### Titular
${PROMPT_HEADLINE}

### Acerca de
${PROMPT_ABOUT}

### Aptitudes
${PROMPT_SKILLS}
`;

export const VIDEO: VideoScript = {
  slug: "linkedin-reclutadores",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy dejas tu perfil de LinkedIn listo para salir cuando un reclutador busca a alguien como tú."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un titular que empieza por el cargo que escribe el reclutador."],
        [5500, "Las palabras clave de cinco ofertas reales, convertidas en aptitudes y en tu experiencia."],
        [11000, "Open to Work activado sólo para reclutadores, con cargos y trabajo en remoto."],
        [16500, "Y una línea base: cuántas veces apareces hoy en búsquedas, para medir cada lunes."],
      ],
    },
    {
      id: "como-busca",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Primero, cómo busca un reclutador. Esto es LinkedIn Recruiter, la herramienta de pago que usan."],
        [5500, "Filtra por cargo: lee el cargo de tus puestos, no tu titular."],
        [10500, "Filtra por aptitudes: lee tu sección de aptitudes, tal cual."],
        [15000, "Por ubicación: tu ciudad real. Y con palabras clave, que buscan en todo el perfil."],
        [20500, "Y tiene un filtro de señal: Open to work. Si no lo activas, ni entras en esa lista."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4000, "Para sacar las palabras clave y escribir: Claude, ChatGPT o Gemini. Gana Claude, por sus Proyectos y su inglés."],
        [11000, "Para la portada: Canva, Adobe Express o Figma. Canva, gratis y con la medida exacta."],
        [17000, "Y para auditar el perfil: Resume Worded, gratis con cuenta, frente a Jobscan o Premium."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar."],
        [3500, "Tu perfil de LinkedIn, en modo edición."],
        [7000, "Claude, con tu cuenta gratuita. Canva, gratis."],
        [11500, "Y Resume Worded, en su revisión de LinkedIn. Pega la URL pública de tu perfil."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga el kit. Seis archivos."],
        [3500, "La hoja: frecuencia de palabras clave, contador del titular, aptitudes y medición."],
        [8500, "La guía de LinkedIn Recruiter, los prompts para Claude y la tabla de títulos estándar."],
        [13000, "Y dos imágenes: una portada de ejemplo y la plantilla con las zonas seguras."],
      ],
    },
    {
      id: "linea-base",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "base",
      captions: [
        [0, "Antes de tocar nada, la línea base. Tu perfil, Analíticas, Apariciones en búsquedas."],
        [6000, "Irene, nuestro caso inventado, aparece nueve veces esta semana."],
        [10500, "Y mira quién la busca: sobre todo personas de su red, no reclutadores."],
        [15500, "Anótalo en la pestaña Medición, con la fecha. Es tu punto de partida."],
        [20000, "Te toca: apunta tu número y pasa tu perfil por Resume Worded."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "ofertas",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Las palabras clave no se inventan: se copian de las ofertas. Elige cinco en las que encajes."],
        [6000, "En Claude, crea un Proyecto y pega las instrucciones del kit."],
        [11000, "Pega las cinco ofertas con el prompt de palabras clave."],
        [16000, "Claude devuelve una tabla: cada palabra, en cuántas ofertas sale y si es imprescindible."],
        [21000, "Figma y design systems, en las cinco. User research y B2B SaaS, en cuatro."],
      ],
    },
    {
      id: "cobertura",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "keywords",
      captions: [
        [0, "Pasa la tabla a la hoja, pestaña Palabras clave."],
        [4500, "En la última columna marcas si cada palabra ya está en tu perfil."],
        [9500, "La hoja calcula tu cobertura, ponderada por frecuencia. Irene parte del treinta y dos por ciento."],
        [15500, "Lo que falta y salía en tres ofertas o más, es lo primero que añades."],
        [20000, "Te toca: saca tus palabras clave y calcula tu cobertura."],
      ],
    },
    {
      id: "cargo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El cambio que más se nota: el cargo de tu puesto actual."],
        [4500, "Irene tenía «Diseñadora UX/UI». Ningún reclutador internacional escribe eso."],
        [9500, "Escriben «Product Designer». En el filtro de cargo, si no coincide, no sales."],
        [15000, "Pon el título estándar del mercado, en inglés. El interno, en la descripción."],
        [19500, "La tabla de títulos estándar del kit te da el tuyo según tu rol."],
      ],
    },
    {
      id: "titular",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "titular",
      captions: [
        [0, "Ahora el titular. En un resultado de búsqueda se lee el principio, junto a tu nombre."],
        [5500, "Fórmula: cargo estándar, sector, tres palabras clave, una prueba y remoto con zona horaria."],
        [11500, "La hoja cuenta los caracteres: ciento quince de doscientos veinte."],
        [16500, "En LinkedIn: tu perfil, el lápiz de la introducción, campo Titular, y Guardar."],
        [21500, "Te toca: cambia tu cargo actual y escribe tu titular."],
      ],
    },
    {
      id: "aptitudes",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Las aptitudes son lo que lee el filtro Skills. Puedes tener hasta cien."],
        [5000, "Añadir sección, Aptitudes, y escribe cada palabra clave que te falta."],
        [10000, "LinkedIn propone el nombre estándar. Elige ese, en inglés: «Design Systems», no una variante."],
        [16000, "Y en cada aptitud, marca los puestos donde la usaste."],
        [21500, "Una aptitud ligada a tu experiencia pesa más que una suelta al final."],
      ],
    },
    {
      id: "principales",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "skills",
      captions: [
        [0, "El orden lo deciden tus aptitudes principales. Acerca de, lápiz, Aptitudes principales."],
        [5500, "Caben cinco. Irene pone las cinco más pedidas que de verdad domina."],
        [11000, "Salen bajo tu Acerca de, y arriba en tu sección de aptitudes."],
        [15500, "Y quita las que no pide ninguna oferta: Photoshop o Microsoft Office sólo hacen ruido."],
        [20000, "Te toca: añade, asocia y ordena tus aptitudes."],
      ],
    },
    {
      id: "acerca",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El Acerca de también se busca. Hasta dos mil seiscientos caracteres."],
        [4500, "Las tres primeras líneas: qué haces, para quién y un resultado real."],
        [10000, "Las palabras clave, dentro de frases. No una lista de palabras repetidas."],
        [15000, "LinkedIn lo dice en su ayuda: un perfil sobreoptimizado puede activar sus sistemas antispam."],
      ],
    },
    {
      id: "open-to-work",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "opentowork",
      captions: [
        [0, "Open to Work. Tu perfil, botón Abierto a, Buscar un nuevo empleo."],
        [5000, "Cargos: los cinco títulos que buscaría tu reclutador."],
        [9500, "Tipo de lugar de trabajo: En remoto. Ubicaciones en remoto: España y Unión Europea."],
        [15000, "Y la clave: Visibilidad. Solo reclutadores, sin marco verde, y oculto a los de tu empresa."],
        [21500, "Con eso entras en el filtro Open to work de Recruiter. Te toca: actívalo."],
      ],
    },
    {
      id: "senales",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Un ajuste que casi nadie activa. Ajustes, Privacidad de datos, Preferencias de búsqueda de empleo."],
        [6500, "Señala tu interés a los reclutadores de empresas para las que has creado alertas."],
        [12000, "Actívalo y crea alertas de empleo en tus diez empresas objetivo."],
        [16500, "Así, sus reclutadores pueden ver que te interesa su empresa."],
      ],
    },
    {
      id: "portada",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La portada no posiciona, pero convence en tres segundos. Canva, tamaño personalizado."],
        [5500, "Mil quinientos ochenta y cuatro por trescientos noventa y seis píxeles."],
        [10500, "Importa la plantilla de zonas seguras del kit como primera capa."],
        [15500, "La foto tapa la esquina inferior izquierda, y en el móvil se recortan los lados."],
        [20500, "Así que tu cargo y tu promesa, en el centro-derecha. Descarga en PNG."],
      ],
    },
    {
      id: "destacado-url",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "perfil",
      captions: [
        [0, "Destacado: lo que el reclutador abre después de leerte."],
        [4500, "Tu caso de portfolio, tu CV en inglés en PDF y una publicación que demuestre criterio."],
        [10500, "URL: perfil público, Editar tu URL personalizada. Sin números ni guiones de más."],
        [16000, "Y el perfil en inglés: Añadir perfil en otro idioma. Escrito para quien contrata fuera."],
        [21500, "Te toca: Acerca de, portada, Destacado, URL y perfil en inglés."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "comprueba",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "¿Sales? Compruébalo como lo haría un reclutador. Buscador, Personas, y una búsqueda booleana."],
        [6000, "Comillas para la frase exacta, AND, OR y NOT en mayúsculas."],
        [11000, "Filtra por ubicación y mira los perfiles que salen arriba: copia lo que hacen bien."],
        [17000, "Ojo: los resultados dependen de tu red. Es una comprobación orientativa, no un ranking."],
      ],
    },
    {
      id: "auditoria",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Segunda opinión: Resume Worded, revisión de LinkedIn. Vuelve a pegar tu URL."],
        [5000, "Compara la puntuación con la de la línea base."],
        [9500, "Y lee la lista de arreglos: logros sin cifra, titular, aptitudes."],
        [15000, "Arregla lo que encaje con tus ofertas. No persigas el cien: persigue a tu reclutador."],
      ],
    },
    {
      id: "medir",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cada lunes, cinco minutos. Apariciones en búsquedas de la última semana."],
        [5000, "La hoja calcula la variación y la media de cuatro semanas."],
        [10000, "Mira también los cargos de quienes te buscan. Si aparecen reclutadores, vas bien."],
        [15500, "Si no, revisa el cargo y las aptitudes. Son los dos filtros que más pesan."],
        [20000, "Los números del caso son de ejemplo. Los tuyos, a partir de hoy."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que te sacan de las búsquedas."],
        [3500, "Un cargo creativo. Arreglo: el título estándar que se escribe en el buscador."],
        [8500, "«Remote» como ubicación. Arreglo: tu ciudad real; el remoto va en Open to Work."],
        [13500, "Rellenar de palabras clave. Arreglo: dentro de frases, y con aptitudes asociadas."],
        [19000, "Y Open to Work sin cargos. Arreglo: cinco títulos y trabajo en remoto."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Tu perfil público, en una ventana de incógnito."],
        [5000, "Titular con el cargo delante, portada legible y URL limpia."],
        [9500, "Aptitudes principales y Open to Work sólo para reclutadores."],
        [14000, "Y en la hoja: cobertura por encima del ochenta por ciento y la línea base apuntada."],
        [19000, "Te toca: repasa la lista y pon el recordatorio de los lunes."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: un perfil que habla el idioma del buscador de los reclutadores."],
        [5500, "Te llevas la hoja, la guía, los prompts, los títulos estándar y la portada."],
        [11000, "Siguiente challenge: tu portfolio de prueba de trabajo, publicado en 45 minutos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "base",
      title: "Apunta tu línea base",
      minutes: 3,
      steps: [
        "LinkedIn › Yo › Ver perfil › Analíticas › «Apariciones en búsquedas»: anota el número de la última semana y los cargos de quienes te buscan.",
        "Abre perfil-reclutadores.xlsx › pestaña Medición y escríbelo en la fila de la semana 0 (celdas amarillas).",
        "resumeworded.com/linkedin-review: crea tu cuenta gratuita, pega la URL pública de tu perfil y anota la puntuación en la misma fila.",
      ],
    },
    {
      id: "keywords",
      title: "Saca tus palabras clave de 5 ofertas",
      minutes: 6,
      steps: [
        "Busca 5 ofertas en remoto en las que encajes de verdad y copia su texto completo.",
        "claude.ai › Proyectos › Crear proyecto «Perfil LinkedIn» › Instrucciones del proyecto: pega el texto de abajo con tus datos.",
        "En un chat del proyecto, pega el prompt 1 de prompts-proyecto-claude.md con tus 5 ofertas.",
        "Pasa la tabla a perfil-reclutadores.xlsx › Palabras clave (columnas A–H) y marca «Sí/No» en «¿En mi perfil?». Anota tu cobertura.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "titular",
      title: "Cambia tu cargo y escribe tu titular",
      minutes: 4,
      steps: [
        "Busca tu rol en titulos-estandar-por-rol.csv y elige el título estándar en inglés.",
        "Perfil › Experiencia › lápiz de tu puesto actual › Cargo: el título estándar. En la descripción: «Título interno: …». Guardar.",
        "Pide los titulares (prompt 2) en el proyecto de Claude y pruébalos en la pestaña Titular de la hoja: debe quedar en «OK» (≤ 220).",
        "Perfil › lápiz de la introducción › Titular › pega › Guardar.",
      ],
      copy: { label: "Copiar prompt del titular", text: PROMPT_HEADLINE },
    },
    {
      id: "skills",
      title: "Añade, asocia y ordena tus aptitudes",
      minutes: 5,
      steps: [
        "Pide las aptitudes (prompt 4) en el proyecto de Claude.",
        "Perfil › Añadir sección › Principal › Añadir aptitudes: escribe cada palabra clave que falta y elige el nombre que propone LinkedIn.",
        "En cada aptitud, marca los puestos donde la usaste.",
        "Acerca de › lápiz › Aptitudes principales: tus 5 más pedidas. Borra las que no pide ninguna oferta.",
      ],
      copy: { label: "Copiar prompt de aptitudes", text: PROMPT_SKILLS },
    },
    {
      id: "opentowork",
      title: "Activa Open to Work y la señal de interés",
      minutes: 4,
      steps: [
        "Perfil › Abierto a › Buscar un nuevo empleo: 5 cargos, tipo de lugar de trabajo «En remoto», ubicaciones en remoto, fecha de inicio y tipo de empleo.",
        "Visibilidad: «Solo reclutadores» si tienes empleo; «Todos los miembros de LinkedIn» (marco verde) sólo si no lo tienes y quieres que lo vea tu red.",
        "linkedin.com/mypreferences/d/categories/job-seeking › «Señala tu interés a los reclutadores de empresas para las que has creado alertas de empleo»: Sí.",
        "Empleos › crea alertas en tus 10 empresas objetivo.",
      ],
      copy: { label: "Copiar mis 5 cargos", text: OTW_TITLES.join("\n") },
    },
    {
      id: "perfil",
      title: "Acerca de, portada, Destacado, URL e inglés",
      minutes: 6,
      steps: [
        "Pide el Acerca de (prompt 3) y pégalo en Acerca de › lápiz.",
        "Canva › Crear un diseño › Tamaño personalizado 1584 × 396 px. Importa plantilla-zonas-seguras-1584x396.png como guía, diseña y descarga en PNG (sin la guía). Perfil › cámara de la portada › Subir.",
        "Destacado › Añadir: tu caso de portfolio (enlace), tu CV en inglés (PDF) y una publicación.",
        "linkedin.com/public-profile/settings › Editar tu URL personalizada: tu nombre y tu rol, sin números.",
        "Perfil › Añadir perfil en otro idioma › English: titular, Acerca de y experiencia en inglés.",
      ],
      copy: { label: "Copiar prompt del Acerca de", text: PROMPT_ABOUT },
    },
    {
      id: "lanza",
      title: "Compruébate y agenda la medición",
      minutes: 3,
      steps: [
        "Abre tu perfil público en una ventana de incógnito: titular, portada, Destacado y URL.",
        "Buscador › Personas: pega tu búsqueda booleana (abajo, adaptada) y filtra por ubicación. Mira dónde sales.",
        "Revisa en la hoja que la cobertura pasa del 80 % y que la semana 0 está apuntada.",
        "Pon un recordatorio cada lunes, 5 minutos: Apariciones en búsquedas › pestaña Medición.",
      ],
      copy: { label: "Copiar búsqueda booleana", text: RECRUITER_BOOLEAN },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Perfil de LinkedIn para reclutadores: guía y prompts",
  template: LINKEDIN_TEMPLATE,
  filename: "perfil-linkedin-reclutadores.md",
  checklist: [
    { key: "base", label: "Línea base", detail: "Apariciones en búsquedas de la semana y puntuación de Resume Worded, apuntadas en la pestaña Medición." },
    { key: "keywords", label: "Palabras clave", detail: "Tabla de 5 ofertas con frecuencia y cobertura de tu perfil calculada." },
    { key: "cargo", label: "Cargo estándar", detail: "Tu puesto actual con el título del mercado en inglés; el interno, en la descripción." },
    { key: "titular", label: "Titular", detail: "Cargo delante, sector, 3 palabras clave, una prueba y remoto con zona horaria, en 220 caracteres o menos." },
    { key: "aptitudes", label: "Aptitudes", detail: "Las palabras clave que faltaban, con el nombre estándar, asociadas a tus puestos; 5 principales en Acerca de." },
    { key: "acerca", label: "Acerca de", detail: "Las 3 primeras líneas dicen qué haces, para quién y un resultado; palabras clave en frases, sin relleno." },
    { key: "otw", label: "Open to Work", detail: "5 cargos, «En remoto», ubicaciones en remoto y visibilidad «Solo reclutadores» (o marco verde si no tienes empleo)." },
    { key: "senal", label: "Señal de interés", detail: "Ajuste de preferencias de búsqueda activado y alertas en 10 empresas objetivo." },
    { key: "visual", label: "Portada, Destacado y URL", detail: "Portada 1584 × 396 con lo esencial en el centro-derecha, 3 piezas en Destacado y URL sin números." },
    { key: "ingles", label: "Perfil en inglés", detail: "Perfil secundario en inglés con titular, Acerca de y experiencia." },
    { key: "medir", label: "Medición semanal", detail: "Recordatorio cada lunes y cobertura por encima del 80 %." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu perfil con cargo estándar, palabras clave de 5 ofertas, Open to Work solo para reclutadores y tu línea base de apariciones en búsquedas.",
  template: "Hoja de palabras clave, titular, aptitudes y medición; guía de LinkedIn Recruiter, prompts, títulos estándar y portada con zonas seguras.",
  checklist: "Línea base, palabras clave, cargo, titular, aptitudes, Acerca de, Open to Work, señal de interés, portada, URL, inglés y medición.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Sacar las palabras clave de las ofertas y escribir el perfil",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Un Proyecto guarda tus instrucciones, tus logros reales y tus palabras clave para todos los chats; muy buen inglés profesional para el perfil secundario.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Aquí lo decisivo es extraer y contar palabras clave de cinco ofertas largas sin inventar ninguna, y después escribir en un inglés que suene nativo. Claude lo hace bien en el plan gratuito y su Proyecto guarda tus logros reales para que ningún texto se los invente. ChatGPT también tiene Proyectos gratis y sirve igual; Gemini funciona con un Gem, pero no junta instrucciones, archivos y chats en un espacio.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos también en el plan gratuito.",
          plan: "Gratis. Plus: 20 $/mes (se cobra en euros con IVA según país).",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs; los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Diseñar la portada de 1584 × 396",
      pick: {
        name: "Canva",
        signup: "https://www.canva.com/signup/",
        why: "Tamaño personalizado en píxeles, plantillas de portada de LinkedIn y exportación en PNG, todo en el plan gratuito.",
        plan: "Gratis. Pro: 110 €/año para una persona (precio publicado en su web para la eurozona).",
      },
      reason: "Para una portada basta con un lienzo a la medida, texto legible y exportar en PNG: Canva lo hace gratis y en minutos, y deja importar la plantilla de zonas seguras como capa. Adobe Express hace lo mismo y tiene una prueba de Premium de 30 días; Figma da más control, pero es más lento si no lo usas a diario.",
      alternatives: [
        {
          name: "Adobe Express",
          signup: "https://new.express.adobe.com/",
          why: "Plantillas de portada de LinkedIn y tamaño personalizado; buena tipografía.",
          plan: "Gratis. Premium: 11,99 €/mes con IVA (tienda de Francia).",
          deal: { text: "Prueba gratuita de 30 días de Premium.", url: "https://www.adobe.com/express/pricing" },
        },
        {
          name: "Figma",
          signup: "https://www.figma.com/signup",
          why: "Control total de capas y medidas; ideal si ya diseñas en Figma.",
          plan: "Plan Starter gratis.",
        },
      ],
    },
    {
      job: "Auditar el perfil con una segunda opinión",
      pick: {
        name: "Resume Worded · LinkedIn Review",
        signup: "https://resumeworded.com/linkedin-review/",
        why: "Pegas la URL pública de tu perfil, sin dar acceso a tu cuenta, y te da una puntuación y una lista de arreglos.",
        plan: "Revisión de LinkedIn gratis con cuenta. Pro de pago (mensual, trimestral o anual): mira el precio en su web antes de pagar.",
      },
      reason: "Lo que necesitas es una segunda opinión rápida sin conectar tu cuenta de LinkedIn ni pagar: Resume Worded la da gratis con sólo la URL pública. Jobscan compara tu perfil con una oferta concreta, pero su optimizador de LinkedIn es de pago; Premium Career enseña más datos de quién te ve, pero no audita el texto.",
      alternatives: [
        {
          name: "Jobscan",
          signup: "https://app.jobscan.co/signup",
          why: "Compara tu CV o tu perfil con el texto de una oferta concreta y te dice qué palabras faltan.",
          plan: "Gratis: unos pocos escaneos al mes. Premium de pago mensual o trimestral (precio en su web).",
        },
        {
          name: "LinkedIn Premium Career",
          signup: "https://www.linkedin.com/premium/products/",
          why: "Más datos de quién ve tu perfil y de las búsquedas, InMail y comparativa con otras candidaturas.",
          plan: "De pago; el precio depende del país y se muestra al activarlo.",
        },
      ],
    },
  ],
  files: [
    { file: "perfil-reclutadores.xlsx", label: "Hoja del perfil (Excel / Google Sheets)", description: "Cinco pestañas: Instrucciones, Palabras clave (5 ofertas, frecuencia, prioridad y cobertura ponderada), Titular (contador de caracteres y comprobaciones), Aptitudes (las 5 principales y las que sobran) y Medición semanal de apariciones en búsquedas. Rellena lo amarillo." },
    { file: "guia-linkedin-recruiter.docx", label: "Guía: cómo busca LinkedIn Recruiter", description: "Qué campo lee cada filtro, cargo estándar, fórmula del titular, aptitudes, Open to Work y sus visibilidades, la señal de interés, portada, Destacado, URL, perfil en inglés, medición y errores que te sacan de las búsquedas." },
    { file: "prompts-proyecto-claude.md", label: "Instrucciones y prompts para Claude", description: "Las instrucciones del proyecto con tus logros reales y 6 prompts: palabras clave de 5 ofertas, titular, Acerca de en inglés, aptitudes, descripciones de puesto y revisión final." },
    { file: "titulos-estandar-por-rol.csv", label: "Títulos estándar por rol", description: "Títulos internos o creativos frecuentes y el título estándar en inglés que escribe un reclutador, con 3 aptitudes asociadas y variantes de búsqueda." },
    { file: "portada-linkedin-1584x396.png", label: "Portada de ejemplo", description: "Portada del caso inventado a 1584 × 396 px, con el cargo y la promesa en la zona segura." },
    { file: "plantilla-zonas-seguras-1584x396.png", label: "Plantilla de zonas seguras", description: "Guía de 1584 × 396 px con la zona que tapa la foto en escritorio y los laterales que se recortan en móvil (aproximados). Impórtala en Canva como primera capa y bórrala antes de descargar." },
  ],
  tricks: [
    { title: "El filtro de cargo lee tus puestos, no tu titular", body: "En Recruiter, «Job titles» busca en el cargo de tus experiencias (sobre todo la actual). Si tu empresa te llama «Diseñadora UX/UI» o «Ninja de producto», pon el título estándar del mercado en el campo Cargo y el interno en la descripción. Es el cambio que más resultados mueve." },
    { title: "«Solo reclutadores» también te mete en el filtro Open to work", body: "Recruiter tiene un filtro de señal «Open to work». Con la visibilidad «Solo reclutadores» entras en él sin marco verde, y LinkedIn lo oculta a los reclutadores de tu empresa actual (aunque avisa de que no garantiza privacidad total). Si dejas de responder InMails, LinkedIn te pedirá confirmarlo o lo desactivará." },
    { title: "Tu ubicación real, no «Remote»", body: "Quien contrata en remoto filtra por los países donde puede contratar. Si pones «Remote» o «Worldwide» como ubicación, desapareces de esos filtros. Pon tu ciudad real y declara el remoto en Open to Work › Tipo de lugar de trabajo y Ubicaciones en remoto." },
    { title: "La señal de interés oculta en Ajustes", body: "Ajustes y privacidad › Privacidad de datos › Preferencias de búsqueda de empleo › «Señala tu interés a los reclutadores de empresas para las que has creado alertas de empleo». Actívalo y crea alertas en tus 10 empresas objetivo: sus reclutadores pueden ver que te interesa su empresa." },
    { title: "Aptitudes con el nombre de LinkedIn y asociadas a puestos", body: "Al escribir una aptitud, elige la que propone LinkedIn (el nombre estándar): es la que se filtra. Después marca en cada una los puestos donde la usaste. Y en Acerca de › Aptitudes principales caben 5: son las que se ven primero." },
    { title: "Nada de relleno: LinkedIn lo penaliza", body: "La ayuda de LinkedIn dice que las palabras clave que describen tu experiencia ayudan, pero que un perfil que parece sobreoptimizado puede verse afectado por sus sistemas antispam. Palabras clave dentro de frases, una vez en cada sección, no listas repetidas." },
    { title: "Perfil secundario en inglés, no un perfil bilingüe", body: "Ver perfil › Añadir perfil en otro idioma crea una versión en inglés del mismo perfil. Quien busca en inglés ve esa versión. Es mejor que mezclar idiomas en un solo titular." },
    { title: "Mide con «Apariciones en búsquedas» y mira quién te busca", body: "Cada lunes, Analíticas › Apariciones en búsquedas: el número de la semana, dónde apareciste y los cargos de quienes te buscan. Si sube pero quienes te buscan no son reclutadores ni del sector, el problema es el cargo o las aptitudes." },
  ],
};
