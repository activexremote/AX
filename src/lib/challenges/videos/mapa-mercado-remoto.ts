import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 21 · Mapa del mercado remoto: qué roles pagan más y qué
//  empresas te contratan desde tu país. Remote Professional · versión PRO.
//
//  Caso que se construye en pantalla: Noa Ribas, Senior Product Designer en
//  Valencia (persona INVENTADA). Las 36 empresas candidatas también son
//  inventadas (las mismas que en scripts/challenges/mapa-mercado-remoto/
//  build.py). Los sueldos por rol SÍ son datos públicos de Levels.fyi
//  (España, 4 dic. 2026) y el tipo de cambio es el de referencia del BCE
//  (3 dic. 2026): se dicen como orden de magnitud y con aviso de que cambian.
//
//  Herramientas: LinkedIn Empleos (con parámetros de URL), Levels.fyi,
//  Wellfound, búsquedas X-ray en Google, Claude (Proyecto) y la hoja de
//  puntuación. Todo a mano: nada de extraer datos de LinkedIn.
// ══════════════════════════════════════════════════════════

/** Sueldos públicos de Levels.fyi · España · compensación total · 4 dic. 2026. */
export const LEVELS_ES = [
  { rol: "Product Manager", p25: 62853, p50: 82396, p75: 106291, p90: 136205, n: 87 },
  { rol: "Software Engineer", p25: 40658, p50: 57036, p75: 77763, p90: 96739, n: 1365 },
  { rol: "Data Scientist", p25: 39750, p50: 52579, p75: 78833, p90: 90019, n: 115 },
  { rol: "Product Designer", p25: 35680, p50: 49517, p75: 67651, p90: 83654, n: 47 },
] as const;
export const LEVELS_US_PD = { p25: 113000, p50: 170000, p75: 237000, p90: 338000, n: 1460 } as const;
/** BCE, 3 dic. 2026: 1 EUR = 1,0827 USD. */
export const EURUSD = 1.0827;

export const BOOLEAN_PD = `("product designer" OR "UX designer" OR "UI/UX designer") NOT (intern OR junior OR "graphic designer")`;

export const URL_PARAMS = `keywords = tu búsqueda booleana
f_WT=2          → solo en remoto (1 presencial · 3 híbrido)
geoId=105646813 → España (91000000 Unión Europea · 92000000 todo el mundo)
f_TPR=r604800   → última semana (r86400 = 24 h · r3600 = última hora)
sortBy=DD       → más recientes primero
f_E=4%2C5       → intermedio-senior y director`;

export const XRAY = `(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) "product designer" (Spain OR EMEA OR Europe) remote
site:jobs.lever.co "product designer" ("Remote - Spain" OR "Remote - EMEA")
site:jobs.ashbyhq.com "product designer" (Spain OR EMEA OR Europe) remote
("countries we hire in" OR "where we hire") remote "Spain"`;

export const SEARCH_PROFILE_TEMPLATE = `Rol principal (como lo escriben las ofertas, en inglés):
Dos roles adyacentes que también podrías hacer:
Seniority (años y nivel):
País de residencia y zona horaria:
Horas de solape que aceptas (p. ej. hasta las 19:00 CET):
Idiomas y nivel:
Sueldo mínimo bruto anual (lo decides hoy, no en la entrevista):
Sectores donde tu experiencia vale más:`;

export const SEARCH_PROFILE_EXAMPLE = `Rol principal: Senior Product Designer
Adyacentes: UX Designer · Product Designer (Design Systems)
Seniority: 7 años · Senior
País y zona: España (Valencia) · CET
Solape: hasta las 19:00 CET (4 h con la costa este de EE. UU.)
Idiomas: español nativo · inglés C1
Mínimo: 50.000 € brutos anuales
Sectores: SaaS B2B, fintech, healthtech`;

export const CLAUDE_PROJECT = `Eres mi analista del mercado laboral remoto. Escribes en español de España, con frases cortas y sin emojis.

QUIÉN SOY
- Rol: [Senior Product Designer]
- País y zona horaria: [España, CET]
- Idiomas: [español nativo, inglés C1]
- Mediana (p50) de mi rol en mi país: [49.517 € · Levels.fyi]
- Tipo de cambio de hoy: [1 USD = 0,9236 EUR]

REGLAS
1. Nunca inventes datos de una empresa ni de una oferta. Si algo no está en el texto que te pego, escribe «no consta».
2. Clasifica la elegibilidad desde mi país solo con frases literales de la oferta, y cítalas entre comillas.
3. Rojo si aparece: US-only, must be US-based, authorized to work in the US, W-2, 401(k), SSN o similar.
4. Verde si aparece mi país, EMEA con mi país incluido, Deel, Remote, Oyster, Employer of Record, EOR o B2B contract.
5. Convierte los sueldos a euros con el tipo de cambio de arriba y dime el porcentaje frente a mi p50.
6. Calcula el solape horario con mi zona (en invierno: EST = CET − 6 h; PST = CET − 9 h).
7. Responde siempre en la tabla que te pido, sin texto de relleno.`;

export const PROMPT_CLASSIFY = `Te pego una oferta. Devuélveme una fila con estas columnas, separadas por tabuladores (para pegar en la hoja):
Empresa | Sector (país) | Rol | Elegibilidad (Entidad o EOR en España / Contractor desde España / Desconocido / No (solo EE. UU.)) | Solape h | Sueldo mín. | Sueldo máx. | Moneda | Remote-first (Sí/No) | Frase literal que lo justifica
Después, en una línea: qué le preguntarías al reclutador si algo es «Desconocido».

[PEGA AQUÍ EL TEXTO DE LA OFERTA]`;

export const ASK_RECRUITER = `Hi [Name], I'm a Senior Product Designer based in Spain (CET) and very interested in the [Role] position. Before I apply: are you able to hire in Spain, either through an entity or an Employer of Record, or as a contractor? Thanks, [Your name]`;

/** Las 12 primeras del mapa del ejemplo (inventadas), con la puntuación que calcula la hoja. */
export const TOP = [
  { co: "Brightloop", sec: "SaaS B2B · EE. UU.", el: "EOR", mid: 70000, sc: 100 },
  { co: "Kestrel Health", sec: "Healthtech · R. Unido", el: "EOR", mid: 62500, sc: 90 },
  { co: "Lumen Data", sec: "Analítica · Alemania", el: "EOR", mid: 65000, sc: 90 },
  { co: "Clearpath AI", sec: "IA · R. Unido", el: "EOR", mid: 75000, sc: 90 },
  { co: "Tidewell", sec: "Climate · Suecia", el: "EOR", mid: 58000, sc: 88 },
  { co: "Orbita Pay", sec: "Fintech · P. Bajos", el: "EOR", mid: 67500, sc: 85 },
  { co: "Hexa Commerce", sec: "E-commerce · Irlanda", el: "EOR", mid: 66000, sc: 85 },
  { co: "Thistle", sec: "SaaS · R. Unido", el: "Contractor", mid: 67500, sc: 85 },
  { co: "Lattice Ops", sec: "DevTools · Alemania", el: "EOR", mid: 69000, sc: 85 },
  { co: "Fernway", sec: "Proptech · Portugal", el: "EOR", mid: 50000, sc: 85 },
  { co: "Quartz Labs", sec: "IA · EE. UU.", el: "EOR", mid: 124686, sc: 83 },
  { co: "Nimbus Docs", sec: "Productividad · EE. UU.", el: "EOR", mid: 106214, sc: 78 },
] as const;

export const MAPA_TEMPLATE = `# Mapa del mercado remoto (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Noa Ribas, Senior Product Designer en Valencia. Cambia cada dato por los tuyos.
Archivos: mapa-mercado-remoto.xlsx, busquedas-linkedin-remoto.md, guia-leer-ofertas-remotas.docx,
prompts-claude-mapa.md, fuentes-empresas-remotas.csv, empresas-objetivo-plantilla.csv y sueldos-por-rol-espana.png.

## 1. Tu ficha de búsqueda
${SEARCH_PROFILE_TEMPLATE}

Ejemplo:
${SEARCH_PROFILE_EXAMPLE}

## 2. Qué roles pagan más (Levels.fyi · España · 4 dic. 2026 · cambia)
| Rol | p25 | p50 | p75 | p90 | Salarios |
|---|---|---|---|---|---|
${LEVELS_ES.map((r) => `| ${r.rol} | ${r.p25} € | ${r.p50} € | ${r.p75} € | ${r.p90} € | ${r.n} |`).join("\n")}
| Product Designer · EE. UU. | 113000 $ | 170000 $ | 237000 $ | 338000 $ | 1460 |

Mis 3 roles: (rellena p25 / p50 / p75 y contrasta con Glassdoor e Indeed)

## 3. Búsquedas
URL de LinkedIn Empleos:
${URL_PARAMS}

Booleana: ${BOOLEAN_PD}

X-ray en Google:
${XRAY}

## 4. Semáforo de cada oferta
- Rojo (descarta): US-only · must be US-based · authorized to work in the US · W-2 · 401(k) · SSN
- Ámbar (pregunta): Remote sin país · EMEA · Europe · Americas + Europe
- Verde (puntúa): Remote - Spain · Deel / Remote / Oyster · Employer of Record · B2B contract · CET ± 2

Mensaje para preguntar:
${ASK_RECRUITER}

## 5. Puntuación (0–100)
Elegibilidad 25 · sueldo frente a tu p50 25 · solape horario 15 · remote-first 10 · ofertas abiertas 10 · contacto dentro 10 · encaje 5.
A ≥ 70 (esta semana) · B 50–69 (la siguiente) · C < 50 (reserva) · «No (solo EE. UU.)» = descartada.

## 6. Mis 30 empresas objetivo
| # | Empresa | Elegibilidad | Punto medio € | Puntuación | Prioridad | Próximo paso |
|---|---|---|---|---|---|---|

## 7. Rutina
Lunes, 30 minutos: alertas de LinkedIn, X-ray de la semana, 5 empresas nuevas puntuadas y revisión del Resumen.
`;

export const VIDEO: VideoScript = {
  slug: "mapa-mercado-remoto",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy dibujas tu mapa del mercado remoto: qué paga tu rol y qué empresas te pueden contratar desde tu país."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Los roles de tu área, ordenados por lo que pagan, con datos públicos."],
        [5500, "Una búsqueda de LinkedIn que solo enseña ofertas remotas abiertas a tu país, con alerta."],
        [11000, "Y treinta empresas objetivo, puntuadas de cero a cien, con su prioridad y su siguiente paso."],
        [16500, "Lo que sale de aquí es tu semana: a quién aplicas primero y a quién no dedicas ni un minuto."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para cada trabajo hemos comparado las tres mejores opciones."],
        [4000, "Ofertas: LinkedIn Empleos, Wellfound o Himalayas. Gana LinkedIn, por los parámetros de su URL."],
        [10000, "Sueldos: Levels.fyi, Glassdoor o Indeed. Gana Levels.fyi: percentiles y número de salarios detrás."],
        [16500, "Y para leer ofertas: Claude, ChatGPT o Gemini. Usamos Claude con un Proyecto, que cita la frase que lo justifica."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas cuatro pestañas. Todo es gratis."],
        [3500, "LinkedIn Empleos, con tu sesión iniciada para poder guardar alertas."],
        [7500, "Levels.fyi, en la página de tu rol y tu país."],
        [11500, "Wellfound, con tu perfil de candidatura creado."],
        [15500, "Y Claude. El plan gratuito basta para este challenge."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "El kit son siete archivos."],
        [3500, "La hoja del mapa: sueldos por rol, treinta y seis empresas puntuadas y un resumen que se actualiza solo."],
        [9000, "Las búsquedas de LinkedIn y Google, listas para pegar. La guía para leer ofertas remotas."],
        [14500, "Los prompts para Claude, las fuentes de empresas, la plantilla en CSV y el gráfico de sueldos."],
      ],
    },
    {
      id: "ficha",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "ficha",
      captions: [
        [0, "Antes de buscar, decide qué buscas. Nuestro caso es inventado: Noa Ribas, Senior Product Designer en Valencia."],
        [6500, "Su rol principal, escrito como lo escriben las ofertas: en inglés. Y dos roles adyacentes."],
        [12000, "Su zona horaria y el solape que acepta: hasta las siete de la tarde."],
        [17000, "Y su mínimo, decidido hoy y no en la entrevista. Te toca: rellena tu ficha de búsqueda."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "roles-pagan",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primera pregunta: qué roles pagan más. Levels.fyi, España, compensación total."],
        [5500, "Product Manager, ochenta y dos mil de mediana. Software Engineer, cincuenta y siete mil."],
        [11000, "Data Scientist, cincuenta y dos mil quinientos. Product Designer, cuarenta y nueve mil quinientos."],
        [16500, "La mediana de Product Designer en Estados Unidos: ciento setenta mil dólares."],
        [21500, "La joya: un rol adyacente puede valer más que un ascenso. Mira el de al lado del tuyo."],
      ],
    },
    {
      id: "levels-rango",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "sueldos",
      captions: [
        [0, "Abrimos la página de Product Designer en España. Lee siempre cuatro números, no uno."],
        [5500, "Percentil veinticinco, treinta y cinco mil. Mediana, cuarenta y nueve mil. Setenta y cinco, sesenta y siete mil."],
        [12000, "Y mira cuántos salarios hay detrás: cuarenta y siete. Con menos de treinta, es una pista, no una verdad."],
        [18000, "Contrasta con Glassdoor. Te toca: apunta los percentiles de tus tres roles en la pestaña Sueldos."],
      ],
    },
    {
      id: "linkedin-url",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora las ofertas. En LinkedIn, el truco está en la barra de direcciones."],
        [5000, "f_WT igual a dos: solo en remoto."],
        [9500, "geoId de España. Así LinkedIn enseña ofertas remotas cuya ubicación incluye España."],
        [15000, "f_TPR: la última semana. Y sortBy DD: las más recientes primero."],
        [20500, "Y en las palabras clave, una booleana: comillas, OR en mayúsculas y NOT para quitar lo junior."],
      ],
    },
    {
      id: "linkedin-mundo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Compara dos búsquedas. Con ubicación España y en remoto, casi todo lo que sale te puede contratar."],
        [5500, "Con En todo el mundo salen muchas más ofertas. Pero buena parte son solo para Estados Unidos."],
        [11000, "Por eso, la segunda búsqueda añade EMEA, Europe o CET a las palabras clave."],
        [16500, "Guardamos las dos con su alerta. Cada mañana te llegan las nuevas, sin buscar."],
      ],
    },
    {
      id: "leer-remote",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Remote no significa desde cualquier país. Leemos una oferta como lo haría quien recluta."],
        [5500, "Ubicación: United States, Remote. Primera alarma."],
        [10000, "Y en el texto: must be authorized to work in the US, y beneficios con 401(k). Rojo: se descarta."],
        [16000, "Esta otra: Remote, EMEA, y we hire through Deel. Verde: te pueden contratar vía EOR."],
        [21000, "Una frase decide la oferta. Aprende a encontrarla en diez segundos."],
      ],
    },
    {
      id: "semaforo",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "busqueda",
      captions: [
        [0, "El semáforo. Rojo: US only, W-2, SSN. Descarta."],
        [5000, "Ámbar: Remote sin país, o EMEA a secas. Pregunta antes de aplicar, con una línea."],
        [10500, "Verde: tu país, Deel, Remote, Oyster, EOR o contrato B2B."],
        [15500, "Te toca: monta tus dos búsquedas con alerta y clasifica las diez primeras ofertas."],
      ],
    },
    {
      id: "xray",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Muchas empresas remotas publican primero en su ATS y días después en LinkedIn."],
        [5000, "Una búsqueda X-ray en Google las encuentra: site, dos puntos, y el dominio del ATS."],
        [10500, "Greenhouse tiene dominio nuevo, job-boards.greenhouse.io. Pon los dos."],
        [16000, "Lever y Ashby igual. Herramientas, última semana. Ofertas que casi nadie ha visto todavía."],
      ],
    },
    {
      id: "wellfound",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Tercera fuente: Wellfound, la bolsa de startups."],
        [4500, "Su ventaja: cada oferta enseña el rango de sueldo y la equity, antes de aplicar."],
        [10000, "Filtramos por remoto y por las ubicaciones desde las que contratan."],
        [15500, "Kestrel Health, inventada: de cincuenta y cinco a setenta mil euros, contrata en Europa. A la lista."],
      ],
    },
    {
      id: "eor-pistas",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "fuentes",
      captions: [
        [0, "Cómo saber si una empresa contrata en tu país sin preguntarlo."],
        [4500, "Su página de dónde contratamos. El handbook público de GitLab, por ejemplo, lista sus países y el modelo."],
        [10500, "En LinkedIn, su página, Personas, ubicación España: si ya hay gente aquí, contratan aquí."],
        [16000, "Y bolsas por país, como Himalayas. Te toca: reúne cuarenta candidatas."],
      ],
    },
    {
      id: "claude-clasifica",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Leer cuarenta ofertas a mano es una tarde. Con Claude, unos minutos."],
        [5000, "Creamos el Proyecto Mapa remoto con siete reglas. La primera: no inventar nada."],
        [10500, "Pegamos el texto de una oferta, copiado a mano: nada de extraer datos de LinkedIn."],
        [15500, "Claude devuelve una fila lista para la hoja: elegibilidad, solape, sueldo en euros."],
        [21000, "Y cita la frase literal que lo justifica. Así compruebas cada clasificación de un vistazo."],
      ],
    },
    {
      id: "hoja-puntuacion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pegamos las filas en la pestaña Empresas. Lo amarillo lo rellenas tú, lo gris se calcula."],
        [5500, "La elegibilidad pesa veinticinco de cien. Y si es solo Estados Unidos, la puntuación es cero."],
        [11000, "El sueldo se pasa a euros con el tipo del Banco Central Europeo y se compara con tu mediana."],
        [16500, "Solape, remote-first, ofertas abiertas, contacto dentro y encaje."],
        [21000, "Brightloop: cien puntos. Contrata vía EOR, paga por encima de la mediana y Noa tiene un contacto dentro."],
      ],
    },
    {
      id: "top30",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "top30",
      captions: [
        [0, "Filtramos las descartadas y ordenamos por puntuación."],
        [4500, "De treinta y seis candidatas quedan treinta. Seis eran solo para Estados Unidos."],
        [10000, "Dieciocho A, seis B y seis C. Las A son tu semana."],
        [15000, "Cada una con su próximo paso: aplicar hoy, pedir referencia o preguntar si contratan en España."],
        [19500, "Te toca: puntúa tus cuarenta y quédate con tus treinta."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "rutina",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "El mapa caduca. Treinta minutos cada lunes lo mantienen vivo."],
        [4500, "Las alertas de la semana, las búsquedas X-ray y cinco empresas nuevas puntuadas."],
        [10000, "Y la pestaña Resumen: qué fuente te da más A. Si una no te da ninguna, déjala."],
        [15500, "La oferta de ayer vale más que la de hace un mes. Aplica en las primeras cuarenta y ocho horas."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que hacen perder semanas."],
        [3500, "Aplicar a ofertas US only. Arreglo: el semáforo, antes de abrir el formulario."],
        [8500, "Comparar dólares con euros. Arreglo: el tipo del día y tu mediana de país."],
        [13500, "Fiarte de un dato con diez salarios detrás. Arreglo: dos fuentes y el número de datos."],
        [19000, "Una lista de cien empresas sin puntuar. Arreglo: treinta, puntuadas, con su siguiente paso."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. Tus roles, con percentiles y fuente."],
        [5000, "Dos búsquedas guardadas en LinkedIn, con alerta."],
        [9500, "Treinta empresas en la hoja, con prioridad y siguiente paso."],
        [14000, "Y el lunes en tu calendario. Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: sabes qué paga tu rol, dónde buscar y qué treinta empresas te pueden contratar."],
        [5500, "Te llevas la hoja, las búsquedas, la guía, los prompts, las fuentes y el gráfico."],
        [11000, "Siguiente challenge: tu sueldo objetivo y lo que te queda neto."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "ficha",
      title: "Rellena tu ficha de búsqueda",
      minutes: 3,
      steps: [
        "Copia la plantilla de abajo en un documento o en la pestaña Instrucciones de mapa-mercado-remoto.xlsx.",
        "Escribe tu rol tal como lo escriben las ofertas (en inglés) y dos roles adyacentes que podrías hacer mañana.",
        "Decide tu solape horario máximo y tu sueldo mínimo bruto anual. Hoy, no en la entrevista.",
        "En la pestaña Supuestos, escribe tu rol en C4.",
      ],
      copy: { label: "Copiar ficha de búsqueda", text: SEARCH_PROFILE_TEMPLATE },
    },
    {
      id: "sueldos",
      title: "Apunta los percentiles de tus tres roles",
      minutes: 4,
      steps: [
        "levels.fyi/t/product-designer/locations/spain: cambia el rol y el país en la URL por los tuyos.",
        "Apunta p25, p50, p75, p90 y el número de salarios en la pestaña Sueldos (filas 14–16).",
        "Contrasta la mediana en Glassdoor (glassdoor.es/Sueldos) e Indeed Salarios. Si difieren más de un 25 %, quédate con la fuente que tiene más datos.",
        "Copia la p50 de tu rol principal en Supuestos › C5: es la vara de medir de todas las empresas.",
      ],
      files: ["sueldos-por-rol-espana.png"],
    },
    {
      id: "busqueda",
      title: "Monta tus dos búsquedas con alerta y clasifica diez ofertas",
      minutes: 6,
      steps: [
        "Abre busquedas-linkedin-remoto.md y copia la URL 1. Cambia las palabras clave por tu booleana (la de abajo es la del ejemplo).",
        "Comprueba los filtros: ubicación «España», «En remoto» marcado, «Última semana». Activa «Configurar alerta».",
        "Repite con la URL 4 (todo el mundo + EMEA OR Europe OR CET) y guarda su alerta.",
        "Abre las diez primeras ofertas y ponles semáforo: rojo (US-only, W-2, SSN), ámbar (Remote sin país, EMEA) o verde (tu país, Deel, EOR, B2B).",
        "A las ámbar que te gusten, envía el mensaje de guia-leer-ofertas-remotas.docx (sección 5) antes de aplicar.",
      ],
      copy: { label: "Copiar búsqueda booleana", text: BOOLEAN_PD },
    },
    {
      id: "fuentes",
      title: "Reúne 40 empresas candidatas",
      minutes: 5,
      steps: [
        "Pega en Google las búsquedas X-ray de abajo con tu rol. Herramientas › Cualquier fecha › Última semana.",
        "Wellfound › Jobs: filtra por remoto y ubicaciones; apunta las que enseñan rango.",
        "Himalayas › Remote Jobs in Spain (himalayas.app/jobs/countries/spain) y las fuentes de fuentes-empresas-remotas.csv.",
        "Apunta cada empresa (nombre, fuente, rol) en la pestaña Empresas. Objetivo: 40 filas para quedarte con 30.",
      ],
      copy: { label: "Copiar búsquedas X-ray", text: XRAY },
    },
    {
      id: "top30",
      title: "Clasifica con Claude y prioriza tus 30",
      minutes: 9,
      steps: [
        "claude.ai › Proyectos › Crear proyecto «Mapa remoto» › Instrucciones: pega el texto de abajo con tus datos. Añade busquedas-linkedin-remoto.md y guia-leer-ofertas-remotas.docx como conocimiento.",
        "Para cada oferta: copia su texto a mano y pégalo con el prompt 1 de prompts-claude-mapa.md. Para diez de golpe, el prompt 2.",
        "Pega cada fila en Empresas (columnas B–J) y completa Remote-first, Ofertas abiertas, Contacto dentro y Encaje.",
        "Comprueba la frase literal de cada «verde»: si no te convence, ponla en «Desconocido».",
        "Filtra Prioridad ≠ Descartada y ordena por Puntuación. Escribe el próximo paso de cada A.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: CLAUDE_PROJECT },
    },
    {
      id: "revisa",
      title: "Revisa el mapa y agenda tu lunes",
      minutes: 3,
      steps: [
        "Pestaña Resumen: al menos 30 empresas en el mapa y 8 o más A. Si no llegas, amplía con las X-ray.",
        "LinkedIn › Empleos › Alertas de empleo: comprueba que tienes las dos búsquedas.",
        "Pon en tu calendario 30 minutos cada lunes: alertas, X-ray, cinco empresas nuevas y Resumen.",
        "Si vas a seguir en Notion o Airtable, importa empresas-objetivo-plantilla.csv con tus filas.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Mapa del mercado remoto: búsquedas, semáforo y puntuación",
  template: MAPA_TEMPLATE,
  filename: "mapa-mercado-remoto.md",
  checklist: [
    { key: "ficha", label: "Ficha de búsqueda", detail: "Rol en inglés, dos adyacentes, zona y solape, idiomas y sueldo mínimo decidido hoy." },
    { key: "sueldos", label: "Sueldos por rol", detail: "p25, p50, p75 y p90 de tus tres roles en Levels.fyi, con el número de salarios y contraste en Glassdoor o Indeed." },
    { key: "p50", label: "Tu vara de medir", detail: "La p50 de tu rol en tu país y el tipo de cambio del día en Supuestos." },
    { key: "busquedas", label: "Dos búsquedas con alerta", detail: "LinkedIn con f_WT=2 y tu país, y otra en todo el mundo con EMEA OR Europe OR CET, guardadas con alerta." },
    { key: "semaforo", label: "Semáforo aplicado", detail: "Diez ofertas clasificadas en rojo, ámbar o verde por una frase literal; las ámbar, preguntadas." },
    { key: "fuentes", label: "40 candidatas", detail: "De LinkedIn, X-ray en Greenhouse, Lever y Ashby, Wellfound y Himalayas, con su fuente." },
    { key: "claude", label: "Proyecto de Claude", detail: "Instrucciones con las 7 reglas y las ofertas clasificadas con la frase que lo justifica." },
    { key: "top30", label: "30 empresas priorizadas", detail: "Puntuación 0–100, prioridad A/B/C, descartadas fuera y próximo paso en cada A." },
    { key: "rutina", label: "Rutina del lunes", detail: "30 minutos semanales en el calendario y revisión de la pestaña Resumen." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tus roles ordenados por lo que pagan, dos búsquedas remotas con alerta y 30 empresas que te contratan desde tu país, priorizadas.",
  template: "Hoja de mapa con sueldos y puntuación, búsquedas de LinkedIn y X-ray, guía de ofertas remotas, prompts de Claude, fuentes y gráfico.",
  checklist: "Ficha, sueldos por rol, vara de medir, búsquedas con alerta, semáforo, 40 candidatas, Claude, top 30 y rutina.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Encontrar ofertas remotas abiertas a tu país",
      pick: {
        name: "LinkedIn Empleos",
        signup: "https://www.linkedin.com/jobs/search/?f_WT=2&geoId=105646813&sortBy=DD",
        why: "Los parámetros de su URL (f_WT=2, geoId de tu país, f_TPR, sortBy) y la búsqueda booleana filtran lo que la interfaz no deja, y las alertas te traen lo nuevo cada día.",
        plan: "Gratis. Premium Career es opcional y no hace falta para este challenge.",
      },
      reason: "Es donde publican casi todas las empresas y la única que te deja combinar ubicación de tu país + remoto + fecha + booleana en una URL que guardas con alerta. Wellfound gana en transparencia de sueldo para startups y Himalayas filtra muy bien por país admitido, pero tienen muchas menos ofertas: las usamos como segunda y tercera fuente.",
      alternatives: [
        {
          name: "Wellfound",
          signup: "https://wellfound.com/jobs/signup",
          why: "Startups: cada oferta enseña rango de sueldo y equity; filtros de remoto y de ubicación.",
          plan: "Gratis para candidaturas.",
        },
        {
          name: "Himalayas",
          signup: "https://himalayas.app/jobs/countries/spain",
          why: "Ofertas remotas cuyo requisito de ubicación incluye tu país (más de 7.000 para España el 4 dic. 2026).",
          plan: "Gratis para buscar ofertas.",
        },
      ],
    },
    {
      job: "Saber qué roles pagan más (datos públicos de sueldo)",
      pick: {
        name: "Levels.fyi",
        signup: "https://www.levels.fyi/t/product-designer/locations/spain",
        why: "Percentiles p25–p90 de compensación total por rol y país, con el número de salarios detrás y la fecha de actualización.",
        plan: "Gratis para consultar.",
      },
      reason: "Para comparar roles y países necesitas percentiles, no una media, y saber cuántos datos hay detrás: Levels.fyi da las dos cosas en una URL por rol y país. Glassdoor es mejor para ver una empresa concreta e Indeed para roles fuera de tecnología, así que los usamos para contrastar.",
      alternatives: [
        {
          name: "Glassdoor",
          signup: "https://www.glassdoor.es/Sueldos/index.htm",
          why: "Sueldos por empresa y opiniones de empleados; contrasta lo que paga una empresa concreta.",
          plan: "Gratis; para ver más datos pide aportar un sueldo o una opinión.",
        },
        {
          name: "Indeed Salarios",
          signup: "https://es.indeed.com/career/salaries",
          why: "Sueldo medio por puesto y ciudad calculado con ofertas publicadas; cubre roles fuera de tecnología.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Leer y clasificar 40 ofertas sin pasarte la tarde",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Un Proyecto guarda tus instrucciones y tus guías; cada oferta pegada sale como fila de la hoja, con la frase literal que justifica la elegibilidad.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual.",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Aquí lo que importa es que no invente y que cite: con las reglas del Proyecto, Claude devuelve la fila y la frase exacta de la oferta, y lees cuarenta en minutos con cada decisión comprobable. ChatGPT y Gemini también sirven con instrucciones fijas; usa la que ya tengas si prefieres.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos, también en el plan gratuito.",
          plan: "Gratis. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Gems con instrucciones fijas e integración con Google Sheets.",
          plan: "Gratis. Google AI Pro 21,99 €/mes.",
        },
      ],
    },
  ],
  files: [
    { file: "mapa-mercado-remoto.xlsx", label: "Hoja del mapa (Excel / Google Sheets)", description: "Cinco pestañas: Instrucciones, Supuestos (p50, tipo de cambio y pesos), Sueldos (Levels.fyi por rol, con gráfico), Empresas (36 de ejemplo con puntuación 0–100, prioridad y ranking calculados) y Resumen por prioridad y por fuente." },
    { file: "busquedas-linkedin-remoto.md", label: "Búsquedas de LinkedIn y X-ray", description: "Cada parámetro de la URL de LinkedIn Empleos (f_WT, geoId, f_TPR, sortBy, f_E, f_JT), seis URLs listas, la booleana y seis búsquedas X-ray para Greenhouse, Lever, Ashby y Workable." },
    { file: "guia-leer-ofertas-remotas.docx", label: "Guía para leer ofertas remotas", description: "Entidad, EOR o contractor; el semáforo con frases literales; cómo comprobar si una empresa contrata en tu país; mensajes para preguntar en inglés y español; errores que descartan." },
    { file: "prompts-claude-mapa.md", label: "Proyecto y prompts de Claude", description: "Instrucciones con 7 reglas y 5 prompts: clasificar una oferta, diez de golpe, investigar una empresa, roles que pagan más y revisión semanal." },
    { file: "fuentes-empresas-remotas.csv", label: "Fuentes de empresas remotas", description: "Bolsas, directorios, páginas de «dónde contratamos», fuentes de sueldo y X-ray, con URL real, filtro clave y coste." },
    { file: "empresas-objetivo-plantilla.csv", label: "Plantilla de empresas objetivo (CSV)", description: "Las 36 filas del ejemplo con su puntuación y prioridad, para importar en Sheets, Notion o Airtable." },
    { file: "sueldos-por-rol-espana.png", label: "Gráfico de sueldos por rol", description: "p25–p75, mediana y p90 de cuatro roles en España (Levels.fyi, 4 dic. 2026)." },
  ],
  tricks: [
    { title: "El geoId de tu país es el filtro de elegibilidad", body: "En LinkedIn, f_WT=2 con geoId=105646813 (España) enseña ofertas remotas cuya ubicación incluye España: casi todas te pueden contratar. Con geoId=92000000 (todo el mundo) salen muchas más, pero buena parte son solo para EE. UU. Empieza por tu país y amplía después con EMEA OR Europe OR CET en las palabras clave." },
    { title: "f_TPR=r86400: aplica en las primeras 48 horas", body: "El parámetro f_TPR es «r» más segundos: r86400 son las últimas 24 horas y r3600 la última hora. Con sortBy=DD ves lo más reciente arriba. Una oferta remota recibe muchas candidaturas en pocos días: llegar pronto cuenta." },
    { title: "Una frase decide la oferta", body: "«Must be authorized to work in the US», «W-2», «401(k)» o «SSN» significan solo EE. UU.: el ATS te filtra con una pregunta de autorización y nadie lee tu CV. «We hire through Deel/Remote/Oyster», «Employer of Record» o «Remote - Spain» significan que sí. Búscalas con Cmd/Ctrl + F antes de leer el resto." },
    { title: "X-ray: Greenhouse cambió de dominio", body: "Muchas ofertas de Greenhouse viven ahora en job-boards.greenhouse.io y otras en boards.greenhouse.io. Pon los dos en tu site: con OR. Lever (jobs.lever.co) y Ashby (jobs.ashbyhq.com) escriben la ubicación como «Remote - Spain» o «Remote - EMEA»: búscalo entre comillas." },
    { title: "Lee el número de salarios, no solo la mediana", body: "En Levels.fyi, Product Designer en España tenía 47 salarios detrás el 4 dic. 2026 y Software Engineer 1.365. Con menos de 30, la mediana se mueve mucho con cada dato nuevo: contrasta con Glassdoor o Indeed y úsala como orden de magnitud." },
    { title: "¿Contratan en tu país? Mira quién trabaja ya allí", body: "Página de la empresa en LinkedIn › Personas › filtra por ubicación «España». Si ya hay gente en tu país, tienen entidad o EOR aquí. Algunas lo publican: el handbook público de GitLab tiene una página «Employment Solutions» con sus países y el modelo de contratación." },
    { title: "La elegibilidad pesa más que el sueldo", body: "En la hoja, la elegibilidad vale 25 de 100 y «solo EE. UU.» deja la puntuación en 0 aunque paguen el doble. Una oferta a la que no te pueden contratar no es una oferta: es tiempo perdido." },
    { title: "Pasa siempre a euros con el tipo del día", body: "Un rango de 120.000–150.000 $ eran 124.686 € de punto medio con el tipo del BCE del 3 dic. 2026 (1 EUR = 1,0827 USD). Con el del 9 de septiembre (1,1652) habrían sido 115.860 €. La hoja convierte con la celda de Supuestos: actualízala cada lunes." },
  ],
};
