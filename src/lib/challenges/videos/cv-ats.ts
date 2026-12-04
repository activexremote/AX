import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 24 · CV que supera el ATS: de 40 a 85+ puntos de coincidencia con
//  una oferta real. Versión PRO · Remote Professional.
//
//  El caso que se construye en pantalla: Dani Ortega, perfil INVENTADO (el
//  mismo del challenge 23), CRM en «Tienda Albufera», e-commerce inventado, se
//  presenta a «Lifecycle Marketing Manager» en Quillo, empresa inventada, en
//  remoto para la UE. La oferta, el CV de antes, el de después y las palabras
//  clave son los mismos que en el kit (scripts/challenges/cv-ats/build.py).
//
//  Las cifras de Jobscan del vídeo (41 % → 86 %) son ILUSTRATIVAS: se dicen
//  como ejemplo. Las del escáner de la hoja (20 % → 92 %) salen de su fórmula
//  con los textos del kit. Ninguna puntuación garantiza entrevistas: el
//  vídeo lo dice y lo repite.
//
//  Datos de los ATS comprobados el 2026-12-04 en su documentación:
//  Greenhouse (support.greenhouse.io: «Unsuccessful resume parse» y formatos
//  admitidos), Lever (help.lever.co: «Understanding Resume Parsing») y
//  Workday (doc.workday.com: resultados del parseo según formato; descarte
//  automático solo por preguntas configuradas). Jobscan recomienda un Match
//  Rate de 75 % o más y aclara que no es la puntuación del ATS.
// ══════════════════════════════════════════════════════════

export const PROMPT_KEYWORDS = "Eres reclutador/a técnico para puestos en remoto. Te pego una oferta.\n\n1. Extrae las palabras clave que alguien buscaría en el ATS para este puesto, tal como aparecen escritas (respeta mayúsculas, guiones y siglas).\n2. Clasifícalas: Título (el nombre del puesto), Imprescindible (requisitos y responsabilidades centrales), Importante (herramientas y métodos que repite), Extra (nice to have y rasgos).\n3. Para cada una: nivel, peso (Título 3, Imprescindible 3, Importante 2, Extra 1) y dónde aparece en la oferta.\n4. Añade sinónimos o siglas que la oferta use para lo mismo («A/B testing» y «experimentation»).\n5. Devuélvelo como tabla separada por TABULADORES con columnas: Palabra clave · Nivel · Peso · Dónde. Máximo 25 filas, ordenadas por peso.\n\nNo inventes palabras que no estén en la oferta.\n\nOFERTA:\n[pega aquí la oferta entera]";

export const PROMPT_BULLETS = "Reescribe estos bullets de mi experiencia para la oferta de [puesto] en [empresa].\n\nFórmula: verbo de acción en pasado + qué hice (con una palabra clave de la oferta, escrita igual) + métrica o alcance + cómo o con qué.\nReglas:\n1. Usa SOLO los datos que te doy. Si falta una cifra, escribe [CIFRA] y pregúntame al final; nunca la inventes.\n2. Máximo 220 caracteres por bullet. Sin «Responsible for», «Helped», «Worked on».\n3. Una palabra clave imprescindible por bullet como mucho; que suene natural.\n4. Devuélveme cada bullet en dos versiones: la más fuerte y una más sobria.\n\nPalabras clave imprescindibles de la oferta: [pega la lista]\nMis bullets actuales y lo que sé de cada uno (cifras, herramientas, alcance):\n[pega aquí]";

export const PROMPT_SUMMARY = "Con mi CV y la oferta, escribe:\n1. El titular bajo mi nombre: el título exacto de la oferta + mis 2 especialidades (máx. 80 caracteres).\n2. Un resumen de 3–4 líneas (máx. 400 caracteres) en primera persona implícita, con 4–6 palabras clave imprescindibles escritas como en la oferta, un logro con cifra real y mis idiomas.\n3. La sección Skills en 3–4 líneas agrupadas (Área: palabras separadas por comas), solo con lo que mi CV demuestra.\nSi una palabra clave imprescindible no aparece en mi experiencia, no la pongas: dime cuál es y qué podría hacer para tenerla de verdad.\n\nCV: [pega el texto]\nOFERTA: [pega la oferta]";

export const PROMPT_TAILOR = "Adapta mi CV maestro a esta oferta en 20 minutos de trabajo mío. No reescribas el CV entero.\n\nDame, en este orden:\n1. Las 5 palabras clave imprescindibles que faltan o están flojas en mi CV, y en qué línea concreta de mi experiencia encajan de verdad.\n2. El titular y el resumen adaptados.\n3. Qué 3 bullets subir arriba en cada puesto y cuáles quitar si no cabe en una página.\n4. Las palabras de la oferta que NO debo poner porque mi CV no las demuestra.\n5. El nombre del archivo: Nombre-Apellido-CV-[Puesto].pdf\n\nCV maestro: [pega]\nOFERTA: [pega]";

export const PROMPT_HONESTY = "Revisa mi CV final como lo haría quien recluta en la segunda ronda.\n1. Marca cualquier frase que suene a relleno de palabras clave o a texto escrito por IA genérica.\n2. Marca cada cifra y dime qué pregunta me harían en la entrevista sobre ella.\n3. Dime si alguna palabra clave aparece más de 5 veces.\n4. Comprueba fechas, cargos y formato de fechas: ¿todo es coherente?\n5. Dime qué 3 cosas quitarías para que se lea mejor en 7 segundos.\n\nCV: [pega]";

export const JOB_AD = "Lifecycle Marketing Manager — Quillo (Remote, EU · CET ± 2h)\n[Oferta INVENTADA para el ejemplo]\n\nAbout the role\nYou will own Quillo's lifecycle marketing across email, push notifications and in-app messaging for 1.2M users, from onboarding to retention and win-back.\n\nWhat you'll do\n- Design and run customer journeys in Braze: onboarding, activation, retention and churn prevention.\n- Build segmentation with SQL and our CRM data; define audiences with Product and Data.\n- Run A/B testing and experimentation on every journey and report results in GA4 and Looker Studio.\n- Partner with cross-functional teams (Product, Design, Data) and manage stakeholders across markets.\n\nWhat you bring (required)\n- 4+ years in lifecycle marketing, CRM or email marketing at a B2C app or e-commerce.\n- Hands-on with an ESP / marketing automation platform (Braze, HubSpot, Klaviyo or similar).\n- Solid SQL and analytics (GA4); comfortable reading experiment results.\n- Fluent English (C1); copywriting skills.\n\nNice to have\n- Looker Studio, Amplitude, Figma.\n";

export const CV_BEFORE_PLAIN = "DANI ORTEGA      PERFIL\nEspecialista CRM      Apasionada/o del marketing digital y de las\n□ □ □      personas, con ganas de nuevos retos.\nMI TRAYECTORIA      HABILIDADES\n2020 – hoy      Email ●●●●○\nTienda Albufera      Klaviyo ●●●●●\nResponsable de las campañas de email y la newsletter.      HubSpot ●●●○○\nGestión del CRM y de la segmentación de clientes.      Google Analytics ●●○○○\n2018 – 2020      Tests A/B ●●○○○\nAgencia Marea      IDIOMAS\nApoyo en campañas de email marketing para clientes.      Inglés ●●●●○\nFORMACIÓN\nGrado en Publicidad y RR. PP. — Universitat de València";

/** Palabra clave, nivel y peso: los mismos que la pestaña Resultado del escáner. */
export const KEYWORDS: readonly (readonly [string, string, number])[] = [["Lifecycle Marketing Manager", "Título", 3], ["lifecycle marketing", "Imprescindible", 3], ["CRM", "Imprescindible", 3], ["email marketing", "Imprescindible", 3], ["segmentation", "Imprescindible", 3], ["A/B testing", "Imprescindible", 3], ["retention", "Imprescindible", 3], ["SQL", "Imprescindible", 3], ["customer journeys", "Importante", 2], ["Braze", "Importante", 2], ["marketing automation", "Importante", 2], ["GA4", "Importante", 2], ["onboarding", "Importante", 2], ["churn", "Importante", 2], ["push notifications", "Importante", 2], ["experimentation", "Importante", 2], ["HubSpot", "Importante", 2], ["Klaviyo", "Importante", 2], ["in-app", "Extra", 1], ["Looker Studio", "Extra", 1], ["cross-functional", "Extra", 1], ["stakeholders", "Extra", 1], ["copywriting", "Extra", 1], ["English", "Extra", 1]];

export const CV_AFTER = {"name": "DANI ORTEGA", "title": "Lifecycle Marketing Manager · CRM & Email Marketing", "contact": "Valencia, Spain (remote, CET) · dani.ortega@example.com · +34 600 000 000 · linkedin.com/in/dani-ortega-ejemplo", "summary": "Lifecycle marketing specialist with 6 years in B2C e-commerce. I design customer journeys from onboarding to retention and win-back, run A/B testing and experimentation on every flow, and build segmentation with SQL and GA4 data. Hands-on with Klaviyo and HubSpot marketing automation. Fluent English (C1).", "skills": [["Lifecycle & CRM", "Lifecycle marketing, CRM, email marketing, push notifications, customer journeys, onboarding, retention, churn prevention"], ["Tools", "Klaviyo, HubSpot (marketing automation), GA4, Looker Studio, SQL (BigQuery)"], ["Testing & data", "A/B testing, experimentation, segmentation, cohort analysis"], ["Languages", "Spanish (native), English (C1, EF SET 2026)"]], "jobs": [["CRM Marketing Specialist", "Tienda Albufera (e-commerce, 180k subscribers)", "Valencia, Spain", "03/2020 – Present", ["Launched 9 lifecycle journeys in Klaviyo (welcome, onboarding, cart recovery, win-back), lifting email-attributed revenue from 14% to 22% of online sales in 12 months.", "Cut 90-day churn of first-time buyers from 61% to 52% with a retention journey triggered by product category and purchase date.", "Ran 24 A/B tests on subject lines, timing and offers; documented each result and rolled out 9 winners as the new default.", "Rebuilt customer segmentation in HubSpot CRM with SQL exports, moving from 3 to 11 behaviour-based segments.", "Partnered with cross-functional teams (product, design, customer service) and reported weekly to marketing leadership with a GA4 and Looker Studio dashboard."]], ["Email Marketing Assistant", "Agencia Marea (digital agency)", "Valencia, Spain", "09/2018 – 02/2020", ["Built and QA'd 300+ email marketing campaigns for 8 retail clients, keeping a zero-error send record over 18 months.", "Wrote copywriting variants in English and Spanish for UK and Spain launches."]]], "education": [["BA in Advertising and Public Relations", "Universitat de València", "2018"]], "certs": ["Google Analytics Certification — Google Skillshop, 2026", "Intro to SQL — Kaggle Learn, 2026", "Inbound Marketing — HubSpot Academy, 2025"]} as const;

export const CHECKS: readonly (readonly [string, string])[] = [["Formato", "Una sola columna, de arriba abajo. Nada de barras laterales."], ["Formato", "Sin tablas, cuadros de texto ni columnas de Word para maquetar."], ["Formato", "Nombre y contacto en el cuerpo del documento, no en el encabezado ni en el pie."], ["Formato", "Sin iconos en lugar de palabras: «Email:», «Phone:», «LinkedIn:» escritos."], ["Formato", "Sin barras ni estrellas de nivel en las skills: el parser no las lee."], ["Formato", "Sin foto, gráficos ni texto dentro de imágenes."], ["Formato", "Fuente estándar (Calibri, Arial, Garamond…) a 10–12 pt; títulos a 12–14 pt."], ["Formato", "Títulos de sección estándar: Summary, Skills, Experience, Education, Certifications."], ["Formato", "Fechas en un formato único: MM/AAAA – MM/AAAA o «Mar 2020 – Present»."], ["Formato", "Viñetas simples (• o -), sin símbolos raros."], ["Formato", "1 página si tienes menos de 8–10 años de experiencia; 2 como máximo."], ["Contenido", "El titular repite el título exacto de la oferta (Lifecycle Marketing Manager)."], ["Contenido", "Resumen de 3–4 líneas con 4–6 palabras clave imprescindibles, en frases naturales."], ["Contenido", "Cada palabra clave imprescindible aparece al menos una vez en Skills y otra en un logro."], ["Contenido", "Siglas con su forma larga al menos una vez: Search Engine Optimization (SEO)."], ["Contenido", "Cada bullet: verbo + qué + métrica (o alcance). Ninguno empieza por «Responsable de»."], ["Contenido", "Las métricas son reales y las puedes explicar en la entrevista."], ["Contenido", "Ninguna palabra clave más de 4–5 veces: más es relleno y se nota."], ["Contenido", "Nada de texto en blanco ni palabras escondidas: quien recluta lo ve al seleccionar el texto."], ["Contenido", "El idioma del CV es el de la oferta."], ["Contenido", "Solo pones skills que de verdad tienes. «Learning X» o «in progress» si estás en ello."], ["Prueba", "Prueba del texto plano: copias todo y lo pegas en un editor sin formato; se lee en orden."], ["Prueba", "Escáner de la hoja: 80 % o más de cobertura ponderada."], ["Prueba", "Jobscan (u otra herramienta): Match Rate de 75 % o más, sin forzar el texto."], ["Prueba", "Revisas las sugerencias una a una: solo añades lo que es verdad."], ["Envío", "Nombre de archivo: Nombre-Apellido-CV-Puesto.pdf (o .docx si lo piden)."], ["Envío", "PDF exportado desde el procesador de texto (texto seleccionable), no escaneado ni «imprimir como imagen»."], ["Envío", "Si el portal autocompleta los campos con tu CV, revisa que fechas y cargos salen bien y corrígelos."], ["Envío", "Respondes con cuidado las preguntas eliminatorias (permiso de trabajo, idioma, años, zona horaria)."], ["Envío", "Guardas la versión enviada con la fecha y el nombre de la empresa."]];


export const FILE_NAME = "Dani-Ortega-CV-Lifecycle-Marketing-Manager.pdf";

export const BULLET_FORMULA = "Verbo en pasado + qué hiciste (con la palabra clave, escrita igual que en la oferta) + métrica o alcance + cómo o con qué.";

export const BULLET_BEFORE = "Responsable de las campañas de email y la newsletter.";
export const BULLET_AFTER = "Launched 9 lifecycle journeys in Klaviyo (welcome, onboarding, cart recovery, win-back), lifting email-attributed revenue from 14% to 22% of online sales in 12 months.";

export const PLAIN_TEST = `Prueba del texto plano (2 minutos)
1. Abre tu CV y selecciona todo (⌘A / Ctrl+A). Copia.
2. Mac: TextEdit › Formato › Convertir a texto normal (⇧⌘T) y pega. Windows: Bloc de notas y pega.
3. Léelo de arriba abajo: ¿se mezclan columnas? ¿faltan nombre, email o teléfono? ¿salen símbolos raros? ¿las fechas siguen junto a su puesto?
4. Si algo falla, arregla el formato del CV (no el texto plano) y repite.`;

const TEMPLATE = `# CV que supera el ATS · plantilla y checklist (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega → Lifecycle Marketing Manager en Quillo (remoto UE). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: plantilla-cv-ats.docx, cv-ejemplo-dani-ortega.docx, escaner-palabras-clave.xlsx,
checklist-ats.md, prompts-cv-ats.md y banco-verbos-logros.csv.

## 1. Estructura de una columna (en este orden)
NOMBRE APELLIDO
[Título exacto del puesto de la oferta] · [Especialidad 1] & [Especialidad 2]
[Ciudad, País] (remote, [zona horaria]) · [email] · [teléfono] · linkedin.com/in/[tu-url]

SUMMARY — 3–4 líneas, 4–6 palabras clave imprescindibles, un logro con cifra real, idiomas.
SKILLS — 3–4 líneas agrupadas «Área: palabra, palabra, palabra», escritas como en la oferta.
EXPERIENCE — Cargo — Empresa · Ciudad, País | MM/AAAA – MM/AAAA, y 3–5 bullets por puesto.
EDUCATION — Título — Centro | Año
CERTIFICATIONS — Nombre exacto — Emisor, año (o «in progress, expected …»)

## 2. Lo que rompe a los parsers (documentación de Greenhouse, Lever y Workday)
- Varias columnas, tablas y cuadros de texto.
- Nombre o contacto dentro del encabezado o del pie de página.
- Iconos en lugar de palabras, barras de nivel, fotos, gráficos y texto dentro de imágenes.
- CV subido como imagen o PDF escaneado. Greenhouse no analiza archivos de más de 2,5 MB.

## 3. La fórmula de cada bullet
${BULLET_FORMULA}
Antes: ${BULLET_BEFORE}
Después: ${BULLET_AFTER}

## 4. Espejo de palabras clave, sin relleno
- Copia la forma exacta de la oferta («A/B testing», no «tests A/B»). Siglas con su forma larga una vez.
- Cada imprescindible: una vez en Skills y otra dentro de un logro. Ninguna más de 5 veces.
- Solo lo que es verdad. Nada de texto en blanco ni palabras escondidas.

## 5. Medir
- Escáner de la hoja (escaner-palabras-clave.xlsx): objetivo 80 % o más de cobertura ponderada.
- Jobscan: recomienda un Match Rate de 75 % o más. Es su medida, no la del ATS de la empresa, y no garantiza entrevistas.

${PLAIN_TEST}

## 6. Enviar
- Nombre del archivo: ${FILE_NAME}
- PDF exportado desde Docs o Word (texto seleccionable). .docx si la oferta lo pide.
- Si el portal autocompleta con tu CV, revisa fechas y cargos.
- Preguntas eliminatorias (permiso de trabajo, idioma, años, zona horaria): son las que descartan automáticamente.

## Prompts
### 1 · Palabras clave de la oferta
${PROMPT_KEYWORDS}

### 2 · Bullets
${PROMPT_BULLETS}

### 3 · Titular, resumen y Skills
${PROMPT_SUMMARY}

### 4 · Adaptar a cada oferta
${PROMPT_TAILOR}

### 5 · Revisión de honestidad
${PROMPT_HONESTY}
`;

export const VIDEO: VideoScript = {
  slug: "cv-ats",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy reescribes tu CV para que lo lean bien Workday, Greenhouse y Lever, y mides su coincidencia con una oferta real."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un CV de una columna que cualquier parser lee en orden."],
        [5500, "Cada bullet con verbo, qué y una cifra. Las palabras de la oferta, escritas igual, sin relleno."],
        [11000, "La coincidencia, medida: en el ejemplo, de cuarenta y uno a ochenta y seis en Jobscan."],
        [16500, "Y una rutina de veinte minutos para adaptarlo a cada oferta. Ojo: una puntuación alta no garantiza entrevistas."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4500, "Para medir la coincidencia: Jobscan, Resume Worded o Teal."],
        [9000, "Gana Jobscan: compara tu CV con la oferta, palabra a palabra, y revisa el formato. El informe básico es gratis."],
        [15000, "Para escribirlo: Google Docs, Word para la web o LibreOffice. Docs exporta un PDF limpio y es gratis."],
        [20500, "Y para adaptarlo a cada oferta: Claude, ChatGPT o Gemini. Usamos Claude, con un Proyecto."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas cuatro pestañas."],
        [3500, "Jobscan, con una cuenta gratuita. Los escaneos del plan gratis son limitados: úsalos bien."],
        [8000, "Google Docs, con tu cuenta de Google."],
        [11500, "Claude, gratis. Y la oferta real a la que te vas a presentar."],
        [15500, "Una sola oferta. Este método se hace oferta a oferta."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos."],
        [3500, "La plantilla de una columna y el CV del ejemplo, ya reescrito."],
        [8000, "El escáner de palabras clave en hoja de cálculo, con constructor de bullets y checklist."],
        [13000, "La checklist de treinta puntos, los prompts y un banco de sesenta verbos de acción."],
      ],
    },
    {
      id: "como-lee-ats",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Antes de tocar nada: qué hace de verdad un ATS con tu CV."],
        [5000, "Lo lee un parser, que intenta repartir el texto en campos: nombre, email, puestos, fechas."],
        [11000, "Después, quien recluta busca y filtra por palabras. Si tu CV no las tiene escritas, no apareces."],
        [17000, "Lo que descarta solo son las preguntas eliminatorias: permiso de trabajo, idioma o años."],
        [22000, "Ningún proveedor dice que su ATS rechace por puntuación. El mito es otro."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "oferta-real",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Nuestra oferta, inventada para el ejemplo: Lifecycle Marketing Manager en Quillo, en remoto para la UE."],
        [6000, "Leemos como un reclutador: el título, las responsabilidades y los requisitos."],
        [12000, "Lifecycle marketing, CRM, segmentation, A/B testing, retention, SQL."],
        [18000, "Y en nice to have: Looker Studio, Amplitude, Figma. Pesan menos."],
      ],
    },
    {
      id: "palabras-clave",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "oferta",
      captions: [
        [0, "Pegamos la oferta en Claude con el prompt uno."],
        [5000, "Devuelve las palabras clave tal como están escritas, con nivel y peso."],
        [10500, "Título, tres. Imprescindibles, tres. Importantes, dos. Extras, uno."],
        [16000, "Veinticuatro palabras. Las pegamos en el escáner del kit, pestaña Resultado."],
        [21000, "Te toca: elige tu oferta y saca sus palabras clave."],
      ],
    },
    {
      id: "jobscan-antes",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "medir",
      captions: [
        [0, "Medimos el punto de partida. Jobscan: pegas el CV a la izquierda y la oferta a la derecha. Escanear."],
        [6500, "Cuarenta y uno por ciento. Jobscan recomienda setenta y cinco o más."],
        [12000, "Hard skills: faltan segmentation, A/B testing, retention, SQL."],
        [17000, "Y en Searchability, avisos de formato: el título del puesto no aparece y faltan datos de contacto."],
        [22000, "Te toca: mide tu CV actual. Apunta la cifra."],
      ],
    },
    {
      id: "rompe-parser",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "¿Por qué faltan datos de contacto si están? Mira el CV de Dani."],
        [5000, "Dos columnas de una plantilla de diseño. Iconos en vez de palabras. Barras de nivel."],
        [11000, "El email y el teléfono, en el encabezado. Y la experiencia, en una tabla."],
        [17000, "Greenhouse lo dice en su ayuda: tablas, encabezados, pies, varias columnas y gráficos fallan al analizar el CV."],
        [23000, "Y una barra de cuatro círculos no dice a nadie qué nivel tienes."],
      ],
    },
    {
      id: "texto-plano",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "texto-plano",
      captions: [
        [0, "La prueba que lo destapa: el texto plano. Seleccionar todo, copiar."],
        [5000, "TextEdit, convertir a texto normal, pegar. O el Bloc de notas."],
        [9500, "Las dos columnas se mezclan línea a línea. Los iconos desaparecen."],
        [14500, "Así es, más o menos, como lo recibe un parser. Te toca: haz la prueba con tu CV."],
      ],
    },
    {
      id: "una-columna",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "plantilla",
      captions: [
        [0, "La solución: la plantilla de una columna del kit. Ábrela en Google Docs."],
        [5500, "Nombre y contacto en el cuerpo, escritos con palabras. Nada en el encabezado."],
        [11000, "Debajo del nombre, el título exacto de la oferta: Lifecycle Marketing Manager."],
        [16500, "Luego Summary, Skills, Experience, Education y Certifications. Títulos con estilo de título, no con negrita suelta."],
        [22500, "Sin tablas ni columnas. Te toca: pasa tu CV a la plantilla."],
      ],
    },
    {
      id: "secciones-fechas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Dos detalles que el parser agradece."],
        [3500, "Nombres de sección estándar. «Mi trayectoria» no le dice nada; «Experience», sí."],
        [9000, "Y fechas en un solo formato: mes y año, guion, mes y año. O Present."],
        [14500, "Así cada puesto queda con su fecha y la antigüedad se calcula bien."],
      ],
    },
    {
      id: "formula-bullet",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, el contenido. Cada bullet sigue una fórmula."],
        [4500, "Verbo en pasado. Qué hiciste, con la palabra clave. Una métrica. Y cómo, o con qué."],
        [11000, "Antes: responsable de las campañas de email y la newsletter."],
        [16000, "Después: lancé nueve journeys de lifecycle en Klaviyo, y el revenue atribuido al email pasó del catorce al veintidós por ciento."],
        [22000, "Las cifras, solo reales. Te las van a preguntar."],
      ],
    },
    {
      id: "reescribe-bullets",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "bullets",
      captions: [
        [0, "Con el prompt dos, Claude reescribe tus bullets con esa fórmula."],
        [5500, "La regla clave: si falta una cifra, escribe CIFRA entre corchetes y te la pregunta. Nunca la inventa."],
        [12000, "En la pestaña Bullets del escáner, cada logro se revisa solo: empieza por verbo, lleva número, no pasa de doscientos veinte."],
        [18500, "Cinco bullets en el puesto actual, dos o tres en los anteriores."],
        [22000, "Te toca: reescribe tus seis mejores bullets."],
      ],
    },
    {
      id: "espejo",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Espejo de palabras clave. Copia la forma exacta de la oferta."],
        [5000, "Si la oferta dice A/B testing, tests A/B no cuenta. Si dice retention, retención tampoco."],
        [10500, "Siglas con su forma larga, una vez. Cada imprescindible, en Skills y dentro de un logro."],
        [16500, "Y sin relleno: ninguna más de cinco veces. Nada de texto en blanco. Quien recluta lo ve al seleccionar."],
        [22000, "Solo lo que es verdad. Braze no lo has usado: no lo pongas."],
      ],
    },
    {
      id: "resumen-titular",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "espejo",
      captions: [
        [0, "El resumen: tres o cuatro líneas, arriba del todo."],
        [4500, "Cuatro a seis palabras imprescindibles, en frases naturales, y un logro con cifra."],
        [10000, "Y Skills agrupadas por área, escritas como en la oferta."],
        [15000, "Te toca: titular, resumen y Skills con el prompt tres."],
      ],
    },
    {
      id: "escaner-hoja",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Antes de gastar otro escaneo, el escáner del kit. Pegas tu CV en la pestaña CV."],
        [5500, "Para cada palabra: si aparece, cuántas veces y un aviso."],
        [11000, "Añádela, ponla también en un logro, o te pasas."],
        [16000, "Cobertura ponderada: del veinte al noventa y dos por ciento. Faltan Braze, in-app y stakeholders. Y está bien."],
      ],
    },
    {
      id: "jobscan-despues",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "remedir",
      captions: [
        [0, "Volvemos a Jobscan con el CV nuevo. Escanear."],
        [5000, "Ochenta y seis por ciento. Por encima del setenta y cinco que recomienda."],
        [10500, "Hard skills casi completas, y Searchability en verde: título, contacto y secciones."],
        [16000, "No persigas el cien. Las sugerencias que no son verdad, se ignoran."],
        [21000, "Te toca: vuelve a medir y exporta a PDF."],
      ],
    },
    {
      id: "exportar",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Exportar. Archivo, descargar, PDF. Con texto seleccionable, nunca escaneado."],
        [5000, "Greenhouse recomienda subir un PDF. Si la oferta pide Word, el .docx de la plantilla."],
        [10000, "El nombre del archivo: nombre, apellido, CV y el puesto."],
        [15000, "Y si el portal rellena el formulario con tu CV, revisa cada fecha y cada cargo."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Una plantilla de diseño a dos columnas. Arreglo: una columna, de arriba abajo."],
        [8500, "El contacto en el encabezado. Arreglo: en el cuerpo, con palabras."],
        [13500, "Bullets de tareas. Arreglo: verbo, qué y métrica."],
        [19000, "Y palabras clave en blanco o repetidas. Arreglo: solo las que demuestras, una o dos veces."],
      ],
    },
    {
      id: "por-oferta",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "No reescribas el CV para cada oferta. Ten un CV maestro y adáptalo en veinte minutos."],
        [5500, "Cinco minutos: palabras clave. Diez: titular, resumen y los tres bullets de arriba."],
        [12000, "Cinco: escáner, prueba del texto plano y exportar."],
        [17000, "Y guarda cada versión con la fecha y la empresa. Sabrás qué enviaste cuando te llamen."],
      ],
    },
    {
      id: "limites",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Y una advertencia honesta."],
        [3000, "El Match Rate es la medida de Jobscan, no la del ATS de la empresa. Ellos mismos lo dicen."],
        [8500, "Un ochenta y seis no te garantiza la entrevista. Te garantiza que, si buscan lo que sabes hacer, te encuentran."],
        [14500, "Lo que decide después es una persona: tus logros, tu experiencia y cómo lo cuentas."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final. El texto plano se lee en orden."],
        [4500, "El escáner, por encima del ochenta por ciento, sin palabras de más."],
        [9000, "Jobscan, por encima del setenta y cinco."],
        [13500, "Y el PDF, con su nombre, listo para enviar."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: un CV que los parsers leen bien y que dice lo que la oferta busca."],
        [5500, "Te llevas la plantilla, el ejemplo, el escáner, la checklist, los prompts y los verbos."],
        [11000, "Siguiente challenge: un LinkedIn que aparece en las búsquedas de los reclutadores."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "oferta",
      title: "Elige tu oferta y saca sus palabras clave",
      minutes: 4,
      steps: [
        "Elige UNA oferta real a la que te vayas a presentar esta semana y copia su texto entero.",
        "En Claude (un chat nuevo o un Proyecto «CV»), pega el prompt de abajo con la oferta al final.",
        "Abre escaner-palabras-clave.xlsx › pestaña Resultado y pega la tabla en B5 (palabra, nivel, peso, dónde).",
        "Revisa que el título del puesto está en la primera fila con peso 3.",
      ],
      copy: { label: "Copiar prompt de palabras clave", text: PROMPT_KEYWORDS },
    },
    {
      id: "medir",
      title: "Mide tu punto de partida",
      minutes: 4,
      steps: [
        "app.jobscan.co › crea tu cuenta gratuita › New Scan.",
        "Pega o sube tu CV actual a la izquierda y la oferta a la derecha › Scan.",
        "Apunta el Match Rate y las Hard skills que faltan. Mira la sección Searchability (contacto, título, secciones, formato).",
        "Sin Jobscan: Resume Worded › Targeted Resume, o el escáner del kit con tu CV pegado en la pestaña CV.",
      ],
    },
    {
      id: "texto-plano",
      title: "Haz la prueba del texto plano",
      minutes: 3,
      steps: [
        "Abre tu CV actual, selecciona todo (⌘A / Ctrl+A) y copia.",
        "Mac: TextEdit › Formato › Convertir a texto normal (⇧⌘T) › pega. Windows: Bloc de notas › pega.",
        "Anota lo que falla: columnas mezcladas, contacto perdido, símbolos, fechas separadas de su puesto.",
      ],
      copy: { label: "Copiar los pasos de la prueba", text: PLAIN_TEST },
    },
    {
      id: "plantilla",
      title: "Pasa tu CV a la plantilla de una columna",
      minutes: 6,
      steps: [
        "Sube plantilla-cv-ats.docx a Google Drive y ábrela con Google Docs (o con Word).",
        "Nombre y contacto en el cuerpo, con palabras: ciudad y zona horaria, email, teléfono con prefijo y URL de LinkedIn.",
        "Debajo del nombre, el título exacto de la oferta y tus 2 especialidades.",
        "Copia tu experiencia, formación y certificaciones en su sección. Fechas MM/AAAA – MM/AAAA o «Present».",
        "Usa cv-ejemplo-dani-ortega.docx como referencia de extensión y tono.",
      ],
    },
    {
      id: "bullets",
      title: "Reescribe tus 6 mejores bullets",
      minutes: 5,
      steps: [
        "Pega el prompt de abajo con tus bullets actuales y lo que sabes de cada uno (cifras, herramientas, alcance).",
        "Responde a cada [CIFRA] con un dato real o quita la métrica y deja el alcance.",
        "Pega los bullets en la pestaña Bullets del escáner y corrige hasta que la Revisión diga «OK».",
        "Busca verbos en banco-verbos-logros.csv si se repiten.",
      ],
      copy: { label: "Copiar prompt de bullets", text: PROMPT_BULLETS },
    },
    {
      id: "espejo",
      title: "Titular, resumen y Skills en espejo con la oferta",
      minutes: 4,
      steps: [
        "Envía el prompt de abajo con tu CV y la oferta.",
        "Copia el titular, el resumen y las Skills en la plantilla. Quita cualquier palabra que tu experiencia no demuestre.",
        "Pega el texto del CV en escaner-palabras-clave.xlsx › CV › A3 y mira la pestaña Resultado: «Añádela» y «Te pasas».",
      ],
      copy: { label: "Copiar prompt de resumen y Skills", text: PROMPT_SUMMARY },
    },
    {
      id: "remedir",
      title: "Vuelve a medir y exporta",
      minutes: 4,
      steps: [
        "Jobscan › nuevo escaneo con el CV nuevo y la misma oferta. Objetivo: 75 % o más, sin forzar el texto.",
        "Repite la prueba del texto plano con el CV nuevo.",
        "Google Docs › Archivo › Descargar › Documento PDF. Nombre: Nombre-Apellido-CV-Puesto.pdf.",
        "Repasa checklist-ats.md (30 puntos) antes de enviar.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plantilla de CV ATS + checklist y prompts",
  template: TEMPLATE,
  filename: "cv-ats-plantilla-checklist.md",
  checklist: [
    { key: "oferta", label: "Una oferta real y sus palabras clave", detail: "24 palabras como máximo, escritas como en la oferta, con nivel y peso (título 3, imprescindibles 3, importantes 2, extras 1)." },
    { key: "base", label: "Punto de partida medido", detail: "Match Rate inicial apuntado y prueba del texto plano hecha con el CV antiguo." },
    { key: "columna", label: "Una columna, sin tablas", detail: "Sin columnas, tablas, cuadros de texto, iconos, barras de nivel ni fotos." },
    { key: "contacto", label: "Contacto en el cuerpo", detail: "Nombre, ciudad y zona horaria, email, teléfono y LinkedIn escritos con palabras, nada en encabezado o pie." },
    { key: "secciones", label: "Secciones y fechas estándar", detail: "Summary, Skills, Experience, Education, Certifications; fechas MM/AAAA – MM/AAAA o Present." },
    { key: "titular", label: "Titular y resumen", detail: "Título exacto de la oferta bajo tu nombre; resumen de 3–4 líneas con 4–6 imprescindibles y un logro real." },
    { key: "bullets", label: "Bullets con fórmula", detail: "Verbo + qué + métrica + cómo, máx. 220 caracteres, ninguno empieza por «Responsable de»." },
    { key: "espejo", label: "Palabras clave sin relleno", detail: "Forma exacta de la oferta, cada imprescindible en Skills y en un logro, ninguna más de 5 veces y solo lo que es verdad." },
    { key: "medida", label: "Medido otra vez", detail: "Escáner de la hoja ≥ 80 % y Jobscan ≥ 75 %, sabiendo que no es la puntuación del ATS ni garantiza entrevistas." },
    { key: "envio", label: "Listo para enviar", detail: "PDF con texto seleccionable y nombre Nombre-Apellido-CV-Puesto, versión guardada y preguntas eliminatorias revisadas." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu CV en una columna que leen Workday, Greenhouse y Lever, adaptado a una oferta real y con su coincidencia medida antes y después.",
  template: "Plantilla .docx ATS, CV de ejemplo, escáner de palabras clave en Excel con constructor de bullets, checklist de 30 puntos, 5 prompts y 60 verbos.",
  checklist: "Palabras clave, punto de partida, una columna, contacto, secciones y fechas, titular, bullets, espejo sin relleno, nueva medida y envío.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Medir la coincidencia del CV con la oferta",
      pick: {
        name: "Jobscan",
        signup: "https://app.jobscan.co/auth/signup",
        why: "Compara tu CV con la oferta (hard skills, soft skills, título) y revisa el formato que suele romper el parseo (Searchability).",
        plan: "Gratis: el informe de coincidencia, con escaneos limitados al mes. Premium: 49,95 $/mes o 89,95 $ cada 3 meses, según Jobscan; confírmalo en tu cuenta (app.jobscan.co/plan).",
      },
      reason: "De las tres, es la única que junta en un informe la coincidencia de palabras con la oferta y los avisos de formato que importan a un parser (contacto, título, secciones, fechas), y el informe básico es gratis. Resume Worded da una buena revisión línea a línea y su Targeted Resume también compara con la oferta; Teal es el mejor para organizar candidaturas y versiones, pero su análisis de coincidencia completo está en el plan de pago.",
      alternatives: [
        {
          name: "Resume Worded",
          signup: "https://resumeworded.com/targeted-resume",
          why: "Targeted Resume: pegas la oferta y te da la relevancia y las palabras que tienes y te faltan; además revisa cada línea del CV.",
          plan: "Gratis con límites. Pro: 49 $/mes, 33 $/mes en trimestral (99 $) o 19 $/mes en anual (229 $).",
          deal: { text: "Pro a 19 $/mes pagando el año (229 $), frente a 49 $ al mes.", url: "https://resumeworded.com/get-pro" },
        },
        {
          name: "Teal",
          signup: "https://app.tealhq.com/",
          why: "Constructor de CV, seguimiento de candidaturas y extensión de Chrome; útil para guardar una versión por oferta.",
          plan: "Gratis (CV y seguimiento ilimitados, IA limitada). Teal+: 13 $/semana, 29 $/mes o 79 $/trimestre.",
        },
      ],
    },
    {
      job: "Escribir el CV en un formato que se lea bien",
      pick: {
        name: "Google Docs",
        signup: "https://accounts.google.com/signup",
        why: "Abre la plantilla .docx del kit, respeta los estilos de título y exporta un PDF con texto seleccionable o un .docx.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason: "La plantilla es un .docx sin tablas ni columnas, y Docs la abre igual, exporta PDF y Word y guarda versiones con fecha (Archivo › Historial de versiones), algo muy útil cuando adaptas un CV por oferta. Word para la web hace lo mismo con una cuenta Microsoft; LibreOffice Writer funciona sin conexión y sin cuenta.",
      alternatives: [
        {
          name: "Microsoft Word para la web",
          signup: "https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web",
          why: "El .docx se abre tal cual; guarda en OneDrive y exporta a PDF.",
          plan: "Gratis con una cuenta Microsoft.",
        },
        {
          name: "LibreOffice Writer",
          signup: "https://www.libreoffice.org/download/download-libreoffice/",
          why: "Programa de escritorio libre; exporta a PDF y a .docx sin cuenta.",
          plan: "Gratis y de código abierto.",
        },
      ],
    },
    {
      job: "Adaptar el CV a cada oferta con IA",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login?plan=free",
        why: "Un Proyecto «CV» con tu CV maestro como archivo: cada oferta nueva se adapta en un chat, con tus reglas (no inventar cifras) siempre activas.",
        plan: "Gratis (con límites de uso). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $), sin impuestos.",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Para reescribir bullets hace falta un modelo que respete la regla de no inventar datos y que escriba un inglés profesional natural; con el CV maestro en un Proyecto, cada oferta es un chat. ChatGPT funciona igual de bien con su Proyecto; Gemini sirve con un Gem si trabajas en Google Docs.",
      alternatives: [
        {
          name: "ChatGPT",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos; los mismos prompts funcionan tal cual.",
          plan: "Gratis. Plus: 20 $/mes (facturación mensual).",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs; un Gem guarda tus instrucciones fijas.",
          plan: "Gratis. Google AI Plus: 9,99 €/mes; Google AI Pro: 21,99 €/mes.",
        },
      ],
    },
  ],
  files: [
    { file: "plantilla-cv-ats.docx", label: "Plantilla de CV ATS (una columna)", description: "Sin tablas, columnas ni encabezados; títulos con estilo de título, viñetas estándar y huecos guiados para titular, resumen, Skills, experiencia con la fórmula de bullets, formación y certificaciones." },
    { file: "cv-ejemplo-dani-ortega.docx", label: "CV de ejemplo, ya reescrito", description: "El CV del caso inventado (Lifecycle Marketing Manager), en inglés, con resumen, Skills agrupadas y bullets verbo + qué + métrica. Referencia de extensión y tono." },
    { file: "escaner-palabras-clave.xlsx", label: "Escáner de palabras clave", description: "Seis pestañas: Resultado (cada palabra de la oferta contra tu CV, con peso, veces y aviso de exceso, y la cobertura ponderada antes y después), CV, Bullets (constructor con revisión automática), Checklist de 30 puntos con progreso, Oferta e Instrucciones." },
    { file: "checklist-ats.md", label: "Checklist ATS (30 puntos)", description: "Formato, contenido, prueba y envío, la prueba del texto plano paso a paso y lo que dicen Greenhouse, Lever y Workday sobre el análisis de CVs, con sus fuentes." },
    { file: "prompts-cv-ats.md", label: "5 prompts para el CV", description: "Palabras clave de la oferta en tabla para el escáner, bullets con la fórmula y sin inventar cifras, titular, resumen y Skills, adaptación en 20 minutos y revisión de honestidad." },
    { file: "banco-verbos-logros.csv", label: "Banco de 60 verbos de acción", description: "Verbos en inglés con su equivalente en español, el tipo de logro y una plantilla de bullet para cada uno." },
  ],
  tricks: [
    { title: "La prueba del texto plano", body: "Selecciona todo tu CV, copia y pégalo en TextEdit (Formato › Convertir a texto normal, ⇧⌘T) o en el Bloc de notas. Si las columnas se mezclan, el contacto desaparece o las fechas quedan lejos de su puesto, un parser tendrá el mismo problema. Dos minutos que te ahorran escaneos." },
    { title: "Lo que Greenhouse dice que falla", body: "Su propia ayuda («Unsuccessful resume parse») cita tablas, encabezados y pies, contacto dentro de encabezado, pie o cuadro de texto, gráficos y fotos, CVs como imagen, varias columnas y letras separadas por espacios. Tampoco analiza archivos de más de 2,5 MB, y a los candidatos les recomienda subir un PDF." },
    { title: "El título exacto, debajo de tu nombre", body: "Quien recluta busca por el título del puesto. Si la oferta dice «Lifecycle Marketing Manager», escríbelo tal cual en el titular del CV (no en tu cargo anterior si no lo era): es lo primero que comprueban Jobscan y una búsqueda en el ATS." },
    { title: "La forma exacta de la palabra", body: "Una búsqueda por «A/B testing» no encuentra «tests A/B», ni «retention» encuentra «retención». Copia la forma de la oferta y escribe las siglas con su forma larga una vez: «Search Engine Optimization (SEO)». El escáner del kit cuenta así, a propósito." },
    { title: "75 % basta; más no siempre es mejor", body: "Jobscan recomienda un Match Rate de 75 % o más y aclara que es su propia medida, no la puntuación del ATS de la empresa. Pasar de 86 a 100 suele obligar a meter palabras que no demuestras. Para ahí." },
    { title: "Lo que descarta solo: las preguntas eliminatorias", body: "Ningún proveedor afirma que su ATS rechace por la puntuación del CV (Greenhouse dice expresamente que su puntuación con IA no avanza ni rechaza a nadie). Lo que sí descarta automáticamente son las preguntas del formulario configuradas como eliminatorias: permiso de trabajo, idioma, años, ubicación. Léelas dos veces." },
    { title: "El autocompletado es un test gratis", body: "Cuando un portal (Workday, por ejemplo) rellena el formulario a partir de tu CV, mira qué sale: si los cargos, empresas o fechas aparecen mezclados, tu formato está fallando. Workday lo advierte en su documentación: el resultado del análisis varía con el formato y el orden de las palabras, y funciona mejor sin imágenes." },
    { title: "Texto en blanco: descarte inmediato", body: "Pegar la oferta en letra blanca o esconder palabras clave se ve en cuanto alguien selecciona el texto o lo abre en el ATS, donde el CV suele verse como texto plano. No suma: te quita credibilidad para esa empresa." },
    { title: "Un CV maestro y una versión por oferta", body: "Guarda un CV maestro con todos tus logros y crea una copia por oferta con el nombre Nombre-Apellido-CV-Puesto y la fecha. En Google Docs, Archivo › Historial de versiones › Asignar nombre a la versión actual. Cuando te llamen, sabrás exactamente qué leyeron." },
  ],
};
