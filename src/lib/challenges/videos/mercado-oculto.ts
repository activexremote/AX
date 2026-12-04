import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 27 · El mercado oculto: ofertas remotas que no ves en LinkedIn
//  Remote Professional · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Dani Navas, Customer
//  Success Manager con seis años en SaaS B2B, vive en Valencia y busca un
//  empleo en remoto en una empresa internacional. Las empresas y ofertas de
//  los resultados (Nubo Analytics, Ferrum Pay, Lumo Health…) también son
//  ficticias, las mismas que en los descargables
//  (scripts/challenges/mercado-oculto/build.py). Los dominios de los ATS, los
//  operadores de Google y los feeds de las bolsas son reales y se comprobaron
//  el 4 dic. 2026.
//
//  Herramientas, por orden: Google (búsquedas X-ray, filtro de fecha y
//  Alertas), Himalayas, We Work Remotely, Wellfound y Remotive (bolsas
//  remotas y sus feeds) y Google Sheets (radar con IMPORTFEED y registro).
//  Nada de robots ni extracción de datos: se usan buscadores, feeds y
//  enlaces públicos tal y como sus dueños los ofrecen.
// ══════════════════════════════════════════════════════════

/** La ficha de criterios: lo que hay que decidir antes de buscar. */
export const CRITERIA_TEMPLATE = `Títulos en inglés (3–5, sinónimos reales del puesto):
Seniority (junior / mid / senior / lead):
Dónde puedo trabajar legalmente (países):
Mi zona horaria y el solape máximo que acepto:
Idiomas con nivel (los que puedo usar en una entrevista):
Sueldo bruto anual mínimo y moneda:
Descarto (palabras que eliminan la oferta):`;

export const CRITERIA_EXAMPLE = `Títulos: "customer success manager" · "customer success lead" · "account manager" · "CSM"
Seniority: senior (6 años en SaaS B2B)
Dónde: España y resto de la UE (ciudadanía española)
Zona horaria: UTC+1 (Valencia) · acepto de UTC−1 a UTC+3
Idiomas: español nativo, inglés C1, catalán
Sueldo mínimo: 50.000 € brutos/año (objetivo personal de Dani, no un dato de mercado)
Descarto: "US only" · "United States only" · hybrid · on-site · "must be based in the US"`;

/** Una búsqueda por ATS: la del caso de Dani, la que genera la hoja. */
export const XRAY_GREENHOUSE = `(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ("customer success manager" OR "customer success lead" OR "account manager") remote (EMEA OR Europe OR Spain OR CET) -"US only" -"United States only" -hybrid`;
export const XRAY_LEVER = `(site:jobs.lever.co OR site:jobs.eu.lever.co) ("customer success manager" OR "customer success lead" OR "account manager") remote (EMEA OR Europe OR Spain OR CET) -"US only" -hybrid`;
export const XRAY_ASHBY = `site:jobs.ashbyhq.com ("customer success manager" OR "customer success lead" OR "account manager") remote (EMEA OR Europe OR Spain) -"US only" -hybrid`;
export const XRAY_WORKABLE = `site:apply.workable.com ("customer success manager" OR "account manager") (remote OR "fully remote") (Spain OR Europe OR EMEA)`;

export const XRAY_PACK = `# Búsquedas X-ray (cambia los títulos y la región por los tuyos)
# Pega cada una en Google y añade al final after:AAAA-MM-DD (hace 7 días).

Greenhouse:
${XRAY_GREENHOUSE}

Lever:
${XRAY_LEVER}

Ashby:
${XRAY_ASHBY}

Workable:
${XRAY_WORKABLE}

Otros ATS (uno por búsqueda): site:jobs.smartrecruiters.com · site:teamtailor.com · site:jobs.personio.com · site:jobs.personio.de · site:recruitee.com · site:breezy.hr · site:myworkdayjobs.com`;

/** Lo que se configura en Alertas de Google, en el orden de la pantalla. */
export const ALERT_SETTINGS = `google.com/alerts › pega la búsqueda X-ray (sin after:) › Mostrar opciones:
Frecuencia: Como máximo una vez al día
Fuentes: Automático
Idioma: Inglés
Región: Cualquier región
Cantidad: Todos los resultados
Enviar a: tu correo (o «Feed RSS» para leerla en el radar)
› Crear alerta. Una alerta por ATS.`;

/** Los enlaces públicos (JSON) de los tres ATS grandes. */
export const ATS_JSON = `Greenhouse: https://boards-api.greenhouse.io/v1/boards/NOMBRE/jobs
  (NOMBRE = lo que va después de job-boards.greenhouse.io/ en la oferta)
Lever:      https://api.lever.co/v0/postings/NOMBRE?mode=json
  (empresas europeas: https://api.eu.lever.co/v0/postings/NOMBRE?mode=json)
Ashby:      https://api.ashbyhq.com/posting-api/job-board/NOMBRE
  (cada oferta trae "isRemote" y "workplaceType")
Ábrelo en el navegador y busca con Ctrl/Cmd + F: Remote, Spain, EMEA.`;

/** El radar en Google Sheets: una fórmula por feed (configuración regional España). */
export const IMPORTFEED_EXAMPLE = `=IMPORTFEED("https://weworkremotely.com/categories/remote-sales-and-marketing-jobs.rss";"items";VERDADERO;20)`;

export const FEEDS = `We Work Remotely (por categoría):
https://weworkremotely.com/categories/remote-sales-and-marketing-jobs.rss
https://weworkremotely.com/categories/remote-customer-support-jobs.rss
https://weworkremotely.com/categories/remote-product-jobs.rss
https://weworkremotely.com/categories/remote-programming-jobs.rss
https://weworkremotely.com/categories/remote-design-jobs.rss
https://weworkremotely.com/remote-jobs.rss  (todas)

Remotive (por categoría):
https://remotive.com/remote-jobs/feed/customer-service
https://remotive.com/remote-jobs/feed/sales
https://remotive.com/remote-jobs/feed/marketing
https://remotive.com/remote-jobs/feed/product
https://remotive.com/remote-jobs/feed/software-development

Himalayas (todas, con la restricción de ubicación y de zona horaria de cada oferta):
https://himalayas.app/jobs/rss

Jobicy:
https://jobicy.com/feed/job_feed`;

export const MERCADO_TEMPLATE = `# El mercado oculto · plan de búsqueda (45 MIN CHALLENGE · PRO)

Caso de ejemplo inventado: Dani Navas, Customer Success Manager (Valencia).
Sustituye cada línea por la tuya.

## 1. Mis criterios
${CRITERIA_TEMPLATE}

## 2. Mis búsquedas X-ray (una por ATS)
- Greenhouse:
- Lever:
- Ashby:
- Workable / otro:
Filtro de fecha: after:AAAA-MM-DD (hace 7 días) o Herramientas › Cualquier fecha › Última semana.

## 3. Mis alertas (google.com/alerts)
- [ ] Greenhouse · como máximo una vez al día · Todos los resultados
- [ ] Lever
- [ ] Ashby

## 4. Mis bolsas y feeds
- Himalayas: país ___ · zona horaria ___ · alerta guardada [ ]
- We Work Remotely: categoría ___ · feed .rss ___
- Wellfound: solo remoto [ ] · zona horaria ___ · horario de EE. UU. sí/no
- Remotive: feed de categoría ___

## 5. Mis 10 empresas objetivo (enlace público del ATS)
| Empresa | ATS | Nombre en el ATS | Enlace JSON | Última revisión |
|---|---|---|---|---|

## 6. Registro (hoja mercado-oculto-buscador.xlsx › Ofertas)
- Ofertas registradas hoy:
- Prioridad A (≥ 75 y < 14 días):
- Candidaturas enviadas por la web de la empresa:

## 7. Rutina (20 minutos al día)
- L · X · V: búsquedas X-ray con after: de hace 3 días.
- Cada día: alertas y radar de feeds.
- Viernes: panel de la hoja y archivar lo de más de 14 días.`;

export const VIDEO: VideoScript = {
  slug: "mercado-oculto",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3400, "Hoy buscas ofertas remotas donde casi nadie mira: en los portales de empleo de las propias empresas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Búsquedas X-ray que leen Greenhouse, Lever y Ashby por ti."],
        [5500, "Alertas y feeds de las mejores bolsas de empleo remoto, filtradas por tu país y tu zona horaria."],
        [11000, "Una hoja que registra cada oferta, marca los duplicados y la puntúa."],
        [16500, "Y cinco candidaturas priorizadas para hoy. Todas abiertas a quien vive en España."],
      ],
    },
    {
      id: "por-que",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "¿Por qué fuera de LinkedIn? Porque la oferta nace en el portal de empleo de la empresa. LinkedIn, si llega, es una copia."],
        [6500, "Ese portal lo genera su sistema de selección, el ATS: Greenhouse, Lever, Ashby, Workable…"],
        [12500, "Cada ATS publica en un dominio fijo. Si conoces el dominio, Google te deja buscar dentro."],
        [18000, "Eso es una búsqueda X-ray. Entras por la puerta que lee el equipo de selección."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Tres trabajos y tres candidatas para cada uno. Nos quedamos con la mejor."],
        [4500, "Para buscar dentro de los ATS: Google, Bing o HiringCafe. Gana Google: filtra por fecha y crea alertas."],
        [11000, "Para las bolsas remotas: Himalayas, We Work Remotely o Wellfound. Himalayas dice en cada oferta qué países admite."],
        [17500, "Las otras dos también entran, por sus feeds. Y para registrar: Google Sheets, frente a Notion o Airtable."],
        [22500, "Todo gratis. Hoy no necesitas pagar nada."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas antes de empezar."],
        [3500, "Google con tu cuenta, para las alertas. Himalayas, con un perfil gratuito."],
        [9000, "Wellfound, también gratis: marca solo remoto y tu zona horaria."],
        [14000, "We Work Remotely y Remotive no piden cuenta: sus feeds son públicos. Y una hoja nueva en sheets punto new."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "El kit tiene seis archivos."],
        [3500, "El buscador en Excel: genera tus búsquedas X-ray y las abre en Google con un clic."],
        [8500, "La chuleta de los ATS, el directorio de bolsas y un archivo OPML con todos los feeds."],
        [14000, "Y la guía para leer la ubicación de una oferta remota sin caer en las trampas."],
      ],
    },
    {
      id: "criterios",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "criterios",
      captions: [
        [0, "Antes de buscar, decide qué buscas. Pestaña Criterios."],
        [4500, "Nuestro caso es inventado: Dani Navas, Customer Success Manager en Valencia, seis años en SaaS."],
        [10500, "De tres a cinco títulos en inglés: las ofertas internacionales se publican así."],
        [16000, "Dónde puedes trabajar legalmente: España y la Unión Europea. Y tu zona horaria: de UTC menos uno a UTC más tres."],
        [21500, "Y lo que descartas: US only, híbrido, presencial. Te toca."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "xray-anatomia",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Así se construye una búsqueda X-ray. Pieza a pieza."],
        [4000, "site, dos puntos y el dominio del ATS. Sin espacio después de los dos puntos."],
        [9000, "Los títulos entre comillas, unidos con OR en mayúsculas y entre paréntesis."],
        [14500, "Remote y tu región: EMEA, Europe, Spain, CET."],
        [19500, "Y con el signo menos, fuera lo que no puedes solicitar: US only, hybrid."],
      ],
    },
    {
      id: "xray-greenhouse",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primera: Greenhouse. Tiene dos dominios: job-boards punto greenhouse punto io y el antiguo, boards."],
        [6500, "Pegamos la búsqueda que genera la hoja. Aparecen ofertas que no estaban en LinkedIn."],
        [12500, "Herramientas, Cualquier fecha, Última semana. O mejor: after, dos puntos y la fecha de hace siete días."],
        [19000, "En el ejemplo, de 214 resultados quedan 23 de la última semana. Esas son las que importan."],
      ],
    },
    {
      id: "xray-lever-ashby",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Lever: jobs punto lever punto co y, para empresas europeas, jobs punto eu punto lever punto co."],
        [6000, "Ashby: jobs punto ashbyhq punto com. Lo usan muchas startups jóvenes."],
        [11500, "Una búsqueda por ATS. Google recorta las búsquedas muy largas: si las juntas todas, pierdes resultados."],
        [17500, "Cada resultado abre la oferta original. Ahí solicitas, por la puerta principal."],
      ],
    },
    {
      id: "xray-mas-ats",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "xray",
      captions: [
        [0, "Hay más ATS. Workable: apply punto workable punto com."],
        [4500, "SmartRecruiters, Teamtailor, Personio, Recruitee, Breezy: muy usados por empresas europeas."],
        [10500, "La hoja tiene una fila por ATS. Cambias tus títulos una vez y se reescriben todas."],
        [16000, "Te toca: lanza tus búsquedas en Greenhouse, Lever y Ashby y abre las diez mejores."],
      ],
    },
    {
      id: "fecha-alertas",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "alertas",
      captions: [
        [0, "Ahora, que Google trabaje por ti. Copia la búsqueda en Alertas de Google."],
        [5500, "Mostrar opciones. Frecuencia: como máximo una vez al día. Cantidad: todos los resultados."],
        [11500, "Enviar a: tu correo, o Feed RSS para leerla junto al resto de feeds."],
        [17000, "Una alerta por ATS. Avisan de menos ofertas que la búsqueda manual: son tu red de seguridad, no tu buscador."],
        [22000, "Te toca: crea tus tres alertas."],
      ],
    },
    {
      id: "api-empresas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Una joya: vigila tus diez empresas favoritas sin pasar por Google."],
        [5000, "Abre una oferta de su web de empleo. La dirección te dice el ATS y el nombre de la empresa dentro de él."],
        [11000, "Greenhouse, Lever y Ashby publican todas sus ofertas en un enlace público, en formato JSON."],
        [17000, "Ábrelo en el navegador y busca Remote con Control F: todas sus ofertas, con ubicación y fecha."],
      ],
    },
    {
      id: "himalayas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, las bolsas especializadas. Empezamos por Himalayas."],
        [4500, "Busca tu título y filtra por país: Spain. Solo salen ofertas abiertas a quien vive en España."],
        [10500, "Y por zona horaria: muchas ofertas piden solape con un horario concreto."],
        [16000, "Guarda la búsqueda como alerta. En el plan gratuito llega una vez por semana; en Plus, cada día."],
      ],
    },
    {
      id: "wwr",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "We Work Remotely: categorías claras y un feed RSS por categoría."],
        [5500, "Cada oferta lleva su región: Anywhere in the World, Europe Only, EMEA Only, Canada Only…"],
        [11500, "Y la lista de países admitidos. Si España no está, no la solicites."],
        [16500, "Copia el feed de tu categoría: la dirección termina en punto rss."],
      ],
    },
    {
      id: "wellfound-remotive",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "bolsas",
      captions: [
        [0, "Wellfound es el mundo startup. En tu perfil: solo remoto, tu zona horaria y si aceptas horario de Estados Unidos."],
        [7000, "La mayoría de sus ofertas enseñan sueldo y equity antes de solicitar."],
        [12500, "Remotive tiene un feed por categoría. Su API pública va con 24 horas de retraso: lo último, en su web."],
        [18500, "Te toca: perfiles en Himalayas y Wellfound, y copia tus feeds."],
      ],
    },
    {
      id: "radar-rss",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "radar",
      captions: [
        [0, "Juntamos todo en un radar. En Google Sheets, la función IMPORTFEED."],
        [6000, "IMPORTFEED, la dirección del feed, items, verdadero y veinte: veinte ofertas con título, enlace y fecha."],
        [12500, "Una pestaña por feed, y se refresca sola. Sin abrir cinco webs cada mañana."],
        [18000, "¿Prefieres un lector? Importa el OPML del kit en Feedly o Inoreader: todos los feeds de un clic."],
      ],
    },
    {
      id: "hoja-registro",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Cada oferta que encaja va a la pestaña Ofertas. Una fila por oferta."],
        [5000, "Pegas el enlace y la hoja detecta el ATS y si ya la tenías: duplicado."],
        [11000, "Días desde la publicación: a partir de catorce, la prioridad baja."],
        [16500, "El encaje suma puntos: título, país admitido, zona horaria, idioma y sueldo publicado."],
        [21500, "Y la próxima acción se calcula en días laborables."],
      ],
    },
    {
      id: "priorizar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "registro",
      captions: [
        [0, "Ordena por puntuación. Prioridad A: setenta y cinco o más, y menos de catorce días."],
        [6000, "En el ejemplo, de veinte ofertas salen cinco A."],
        [11000, "Las A se solicitan hoy, en la web de la empresa. No por Easy Apply."],
        [16500, "Te toca: registra tus diez mejores y marca tus A."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "leer-oferta",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Antes de solicitar, lee la ubicación como la lee el equipo de selección."],
        [5000, "«Remote, US»: no es para ti, aunque diga remoto."],
        [9500, "EMEA o Europe: busca si nombra países. Si dice «must be based in», es literal."],
        [15000, "Mira cómo contratan: employer of record, contractor o una entidad propia en España."],
        [20500, "Y si piden cuatro horas de solape con Nueva York, haz la cuenta antes de solicitar."],
      ],
    },
    {
      id: "rutina",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "La rutina: veinte minutos al día."],
        [4000, "Lunes, miércoles y viernes: tus búsquedas X-ray con after de hace tres días."],
        [9500, "Cada día: alertas y radar. Cada viernes: el panel de la hoja."],
        [15000, "Lo que pasa de catorce días sin respuesta, se archiva."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Buscar solo «remote». Salen ofertas de Estados Unidos. Añade tu región y excluye US only."],
        [9000, "Solicitar ofertas de hace un mes. Filtra por fecha."],
        [14500, "Meter todos los ATS en una búsqueda. Google la recorta. Una por ATS."],
        [20000, "Y no registrar: acabas solicitando dos veces en la misma empresa. La hoja marca los duplicados."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprueba antes de terminar."],
        [3500, "Tres búsquedas X-ray en la hoja, con su enlace."],
        [8000, "Tres alertas creadas y tus feeds en el radar."],
        [12500, "Diez ofertas registradas y tus A con fecha de candidatura."],
        [17500, "Te toca: la revisión final."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu mercado oculto, vigilado cada día."],
        [5500, "Te llevas el buscador, la chuleta, el directorio, los feeds y la guía."],
        [11000, "Siguiente challenge: tu agente de IA que busca empleo por ti."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "criterios",
      title: "Define tus criterios de búsqueda",
      minutes: 4,
      steps: [
        "Abre mercado-oculto-buscador.xlsx › pestaña Criterios. Rellena solo las celdas amarillas.",
        "C5:C9: de 3 a 5 títulos en inglés, tal como se publican (mira 3 ofertas reales de tu puesto si dudas).",
        "C11:C14: tu región en palabras que salen en las ofertas: EMEA, Europe, Spain, CET (o las de tu país).",
        "C16:C19: lo que descartas (US only, hybrid, on-site…). C21: tu sueldo mínimo; C22: tu zona horaria (UTC+1 en España peninsular en invierno).",
        "Escribe también tu ficha con la plantilla de abajo: la usarás en el challenge del agente de IA.",
      ],
      copy: { label: "Copiar ficha de criterios", text: CRITERIA_TEMPLATE },
    },
    {
      id: "xray",
      title: "Lanza tus búsquedas X-ray",
      minutes: 7,
      steps: [
        "En la pestaña Generador X-ray, comprueba la columna «Búsqueda» (se escribe sola con tus criterios) y pulsa «Abrir en Google» en la fila de Greenhouse.",
        "Si Google da pocos resultados, quita un título o la región; si da demasiados, añade un título más exacto entre comillas.",
        "Abre las ofertas de la primera página que encajen. Comprueba la ubicación antes de guardarlas.",
        "Repite con Lever y Ashby (y Workable si en tu país se usa mucho). Una búsqueda por ATS, nunca todas juntas.",
        "Copia en la pestaña Ofertas las 10 mejores: enlace, empresa, título y fecha de publicación.",
      ],
      copy: { label: "Copiar búsquedas X-ray de ejemplo", text: XRAY_PACK },
    },
    {
      id: "alertas",
      title: "Crea tus tres alertas",
      minutes: 3,
      steps: [
        "google.com/alerts › pega tu búsqueda X-ray de Greenhouse (sin el after:, la alerta ya mira lo nuevo).",
        "Mostrar opciones: Frecuencia «Como máximo una vez al día» · Idioma «Inglés» · Cantidad «Todos los resultados» · Enviar a: tu correo o «Feed RSS».",
        "Crear alerta. Repite con Lever y Ashby.",
        "En Gmail, crea un filtro para las alertas (De: googlealerts-noreply@google.com) con la etiqueta «Empleo · X-ray».",
      ],
      copy: { label: "Copiar configuración de la alerta", text: ALERT_SETTINGS },
    },
    {
      id: "bolsas",
      title: "Perfiles en las bolsas y tus feeds",
      minutes: 5,
      steps: [
        "himalayas.app/signup: crea tu perfil gratuito. Busca tu título, filtra por tu país y tu zona horaria y guarda la búsqueda como alerta.",
        "wellfound.com/candidates/remote: crea tu perfil y marca solo remoto, tu zona horaria y si aceptas horario de EE. UU.",
        "En directorio-bolsas-remotas.csv, elige el feed .rss de tu categoría en We Work Remotely y en Remotive y pégalos en la pestaña Bolsas de la hoja (columna Feed).",
        "Opcional: guarda una búsqueda en HiringCafe, que reúne ofertas de las webs de empleo de las empresas.",
      ],
      copy: { label: "Copiar feeds RSS", text: FEEDS },
    },
    {
      id: "radar",
      title: "Monta tu radar de feeds",
      minutes: 4,
      steps: [
        "sheets.new › renombra la hoja «Radar de ofertas» › una pestaña por feed (WWR, Remotive, Himalayas).",
        "En A1 de cada pestaña pega la fórmula de abajo con la dirección de su feed. Con la configuración regional de EE. UU., cambia los «;» por «,» y VERDADERO por TRUE.",
        "Opcional: importa feeds-empleo-remoto.opml en Feedly o en Inoreader (opción Importar OPML).",
        "Revisa las 20 primeras de cada feed y lleva a Ofertas solo las que admiten tu país.",
      ],
      copy: { label: "Copiar fórmula IMPORTFEED", text: IMPORTFEED_EXAMPLE },
    },
    {
      id: "registro",
      title: "Registra y prioriza tus ofertas",
      minutes: 4,
      steps: [
        "En la pestaña Ofertas, borra las 20 filas de ejemplo de Dani (o déjalas para comparar) y pega tus ofertas desde la fila 5.",
        "Rellena las columnas amarillas: ¿admite tu país?, zona horaria, idioma y sueldo publicado (Sí/No). La puntuación y la prioridad se calculan solas.",
        "Si sale «DUPLICADO» en la columna D, borra la fila: ya la tenías.",
        "Datos › Filtro › ordena por Puntuación. Pon fecha de candidatura a tus A y solicita en la web de la empresa.",
      ],
    },
    {
      id: "lanza",
      title: "Revisión final y rutina",
      minutes: 3,
      steps: [
        "Comprueba: 3 búsquedas con enlace en el Generador, 3 alertas en google.com/alerts y tus feeds en el radar.",
        "Comprueba: 10 ofertas registradas, ninguna duplicada y tus A con fecha de candidatura.",
        "Pon en tu calendario 20 minutos cada día laborable y 10 minutos los viernes para el panel.",
        "Lee guia-leer-ofertas-remotas.docx antes de tu primera candidatura: 5 minutos que te ahorran candidaturas imposibles.",
      ],
      copy: { label: "Copiar plan de búsqueda", text: MERCADO_TEMPLATE },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan de búsqueda en el mercado oculto",
  template: MERCADO_TEMPLATE,
  filename: "plan-mercado-oculto.md",
  checklist: [
    { key: "criterios", label: "Criterios", detail: "3–5 títulos en inglés, países donde puedes trabajar, zona horaria, idiomas, sueldo mínimo y palabras que descartan." },
    { key: "xray", label: "Búsquedas X-ray", detail: "Una por ATS (Greenhouse, Lever, Ashby y uno más), con títulos entre comillas, región y exclusiones con el signo menos." },
    { key: "fecha", label: "Filtro de fecha", detail: "after:AAAA-MM-DD de hace 7 días (o Última semana) en cada búsqueda manual." },
    { key: "alertas", label: "Alertas de Google", detail: "Tres alertas, como máximo una vez al día, «Todos los resultados», con filtro y etiqueta en Gmail." },
    { key: "empresas", label: "Empresas objetivo", detail: "10 empresas con su ATS y su enlace JSON público revisado cada semana." },
    { key: "bolsas", label: "Bolsas remotas", detail: "Himalayas (país + zona horaria + alerta), Wellfound (solo remoto y zona horaria) y feeds de WWR y Remotive." },
    { key: "radar", label: "Radar de feeds", detail: "IMPORTFEED en Google Sheets o el OPML en un lector; revisado cada mañana." },
    { key: "registro", label: "Registro", detail: "10 ofertas en la pestaña Ofertas, sin duplicados, con puntuación, prioridad y próxima acción." },
    { key: "ubicacion", label: "Lectura de ubicación", detail: "Cada A revisada: país admitido, «must be based in», forma de contratación y solape horario." },
    { key: "rutina", label: "Rutina", detail: "20 minutos al día y panel los viernes; archivar lo que pase de 14 días." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu radar del mercado oculto: búsquedas X-ray en los ATS, alertas, feeds de bolsas remotas y 10 ofertas puntuadas.",
  template: "Buscador .xlsx que genera las X-ray y puntúa ofertas, chuleta de ATS, directorio de bolsas, feeds OPML y guía de lectura.",
  checklist: "Criterios, X-ray por ATS, filtro de fecha, alertas, empresas objetivo, bolsas, radar, registro, ubicación y rutina.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Buscar dentro de los portales de empleo de las empresas (X-ray)",
      pick: {
        name: "Google Búsqueda + Alertas de Google",
        signup: "https://www.google.com/alerts",
        why: "Acepta site:, comillas, OR, el signo menos y los operadores de fecha after: y before: (documentados por Google), y convierte cualquier búsqueda en una alerta diaria por correo o RSS.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason: "Es el índice más completo de las páginas de Greenhouse, Lever y Ashby, y el único de los tres que une búsqueda avanzada, filtro de fecha (after: o Herramientas › Última semana) y alertas sin pagar. Bing también entiende site: y OR y a veces encuentra ofertas que Google no, y HiringCafe reúne ofertas de las webs de las empresas ya filtradas, pero no te deja construir tu propia búsqueda por ATS ni avisarte con ella.",
      alternatives: [
        {
          name: "Bing",
          signup: "https://www.bing.com/",
          why: "Entiende site:, comillas, OR y el signo menos: repetir la misma X-ray en Bing saca ofertas que Google no ha indexado.",
          plan: "Gratis.",
        },
        {
          name: "HiringCafe",
          signup: "https://hiringcafe.com/",
          why: "Buscador que reúne ofertas de las páginas de empleo de las empresas, con filtros de remoto, sueldo y empresa.",
          plan: "Gratis para quien busca empleo; se puede buscar sin cuenta.",
        },
      ],
    },
    {
      job: "Encontrar ofertas en bolsas especializadas en remoto",
      pick: {
        name: "Himalayas",
        signup: "https://himalayas.app/signup",
        why: "Cada oferta dice qué países y qué zonas horarias admite; páginas por país (himalayas.app/jobs/countries/spain), alertas y un feed RSS público.",
        plan: "Free: alertas semanales. Plus: 9 $/mes con alertas diarias. Max: 29 $/mes.",
      },
      reason: "Para quien vive en España lo decisivo es saber si la oferta le admite, y Himalayas lo publica en cada oferta (restricción de ubicación y de zona horaria), también en su feed. We Work Remotely tiene los feeds por categoría más limpios y marca la región, y Wellfound es la mejor para startups con sueldo y equity a la vista; las usamos las dos, pero como fuentes del radar.",
      alternatives: [
        {
          name: "We Work Remotely",
          signup: "https://weworkremotely.com/",
          why: "Un feed RSS por categoría y, en cada oferta, la región (Anywhere in the World, Europe Only, EMEA Only…) y la lista de países admitidos.",
          plan: "Gratis para buscar y leer los feeds, sin cuenta.",
        },
        {
          name: "Wellfound",
          signup: "https://wellfound.com/candidates/remote",
          why: "Ofertas de startups; en el perfil marcas solo remoto, tu zona horaria y si aceptas horario de EE. UU. La mayoría de las ofertas enseña sueldo y equity.",
          plan: "Gratis para quien busca empleo.",
        },
      ],
    },
    {
      job: "Registrar, quitar duplicados y priorizar",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "IMPORTFEED trae los feeds a una pestaña y se refresca sola; abre el buscador .xlsx del kit con sus fórmulas.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason: "Es la única de las tres que lee un feed RSS con una fórmula (IMPORTFEED), así que el radar y el registro viven en el mismo archivo y gratis. Notion y Airtable son mejores como tablero visual de candidaturas (lo verás en el challenge del CRM de candidaturas), pero aquí necesitas fórmulas de duplicados, días y puntuación.",
      alternatives: [
        {
          name: "Notion (bases de datos)",
          signup: "https://www.notion.so/signup",
          why: "Tablero visual por estados y vista de calendario para las candidaturas.",
          plan: "Free para uso individual; planes de pago para equipos.",
        },
        {
          name: "Airtable",
          signup: "https://airtable.com/signup",
          why: "Base de datos con vistas, formularios y automatizaciones sencillas.",
          plan: "Free: 1.000 registros por base. Team: 20 $ por persona y mes en pago anual.",
        },
      ],
    },
  ],
  files: [
    { file: "mercado-oculto-buscador.xlsx", label: "Buscador y registro (Excel / Google Sheets)", description: "Seis pestañas: Instrucciones, Criterios, Generador X-ray (escribe una búsqueda por ATS con tus títulos y tu región y la abre en Google con la fecha de hace 7 días), Bolsas, Ofertas (20 de ejemplo con duplicados, días, puntuación, prioridad y próxima acción calculados) y Panel. Rellena lo amarillo." },
    { file: "chuleta-xray-ats.md", label: "Chuleta de X-ray y ATS", description: "Los dominios de 12 ATS, los operadores que funcionan en Google, 24 búsquedas listas por perfil (CS, ventas, marketing, producto, desarrollo, datos, diseño, operaciones), los enlaces JSON públicos de Greenhouse, Lever y Ashby y cómo descubrir el ATS de una empresa." },
    { file: "directorio-bolsas-remotas.csv", label: "Directorio de bolsas remotas", description: "16 bolsas con su enlace, para qué perfiles sirve, el filtro de ubicación que tiene, su feed RSS o sus alertas y si es gratis. Ábrelo en Sheets o Notion." },
    { file: "feeds-empleo-remoto.opml", label: "Feeds en OPML", description: "Los feeds de We Work Remotely, Remotive, Himalayas y Jobicy, agrupados. Impórtalo en Feedly o Inoreader y tienes el radar en un clic." },
    { file: "guia-leer-ofertas-remotas.docx", label: "Guía para leer una oferta remota", description: "Cómo leer la ubicación (Remote US, EMEA, «must be based in»), la forma de contratación (employer of record, contractor, entidad local), el solape horario, las señales de oferta fantasma y la rutina semanal." },
    { file: "plan-mercado-oculto.md", label: "Plan de búsqueda", description: "La plantilla del challenge: criterios, búsquedas, alertas, bolsas, empresas objetivo, registro y rutina, para rellenar con lo tuyo." },
  ],
  tricks: [
    { title: "Una búsqueda por ATS, nunca todas juntas", body: "Google recorta las búsquedas muy largas (el límite conocido es de 32 palabras, y los operadores cuentan). Si unes Greenhouse, Lever, Ashby y Workable en una sola búsqueda con cinco títulos, pierdes resultados sin aviso. Una búsqueda por ATS, con 3–4 títulos." },
    { title: "Greenhouse tiene dos dominios", body: "Las páginas nuevas viven en job-boards.greenhouse.io (y job-boards.eu.greenhouse.io) y las antiguas en boards.greenhouse.io. Pon los dos con OR: (site:job-boards.greenhouse.io OR site:boards.greenhouse.io). Con Lever igual: jobs.lever.co y jobs.eu.lever.co." },
    { title: "after: en vez del menú de fechas", body: "Google documenta after:AAAA-MM-DD y before:AAAA-MM-DD. Escrito en la propia búsqueda, el filtro viaja con el enlace: la hoja lo calcula con la fecha de hoy menos 7 días, así que el enlace de cada fila siempre busca la última semana." },
    { title: "El enlace JSON de cada empresa", body: "boards-api.greenhouse.io/v1/boards/NOMBRE/jobs, api.lever.co/v0/postings/NOMBRE?mode=json y api.ashbyhq.com/posting-api/job-board/NOMBRE devuelven todas las ofertas publicadas de una empresa, con ubicación y fecha. Son públicos y están pensados para mostrar ofertas: ábrelos en el navegador, sin robots, y busca Remote o Spain." },
    { title: "La región de We Work Remotely está en el feed", body: "Cada oferta del feed .rss de WWR trae <region> (Anywhere in the World, Europe Only, EMEA Only, USA Only…) y <country> con los países admitidos. Si España no está en la lista, no gastes la candidatura." },
    { title: "IMPORTFEED: el radar sin programar", body: "En Google Sheets, =IMPORTFEED(url;\"items\";VERDADERO;20) trae título, autor, enlace, fecha y resumen de las 20 últimas ofertas de un feed. Con la configuración regional de EE. UU., separa con comas y escribe TRUE." },
    { title: "Excluye con el signo menos y comillas", body: "-\"US only\" -\"United States only\" -hybrid quitan la mayoría de ofertas que no puedes solicitar. No excluyas -\"United States\" a secas: muchas ofertas abiertas a Europa nombran también EE. UU." },
    { title: "Busca cómo contratan, no solo dónde", body: "Añade a una X-ray (\"employer of record\" OR EOR OR contractor) y Spain: salen empresas que ya contratan en España a través de un tercero. Es la mejor señal de que tu candidatura es viable." },
  ],
};
