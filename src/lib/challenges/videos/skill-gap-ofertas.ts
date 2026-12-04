import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 23 · Lee 30 ofertas con IA y descubre las 5 skills que te faltan
//  (y cómo certificarlas gratis). Versión PRO · Remote Professional.
//
//  El caso que se construye en pantalla: Dani Ortega, perfil INVENTADO, seis
//  años en marketing de CRM en un e-commerce de Valencia, que apunta a
//  «Lifecycle Marketing Manager» en remoto para Europa. Las 30 ofertas y sus
//  empresas también son inventadas (las mismas que en la hoja del kit:
//  scripts/challenges/skill-gap-ofertas/build.py).
//
//  Herramientas, por orden: LinkedIn Empleos y portales de empresa (recoger
//  ofertas a mano, sin scraping), Claude con un Proyecto (extraer la matriz),
//  Google Sheets (frecuencia, nivel, gap y plan) y las credenciales gratuitas
//  (Skillshop, Kaggle Learn, Cloud Skills Boost, EF SET, Coursera con ayuda).
//  Los prompts son los mismos que genera build.py en prompts-skill-gap.md.
// ══════════════════════════════════════════════════════════

export const PROMPT_PROYECTO = "Eres mi analista de mercado laboral y reclutador técnico para puestos en remoto. Escribes en español de España, con frases cortas.\n\nQUIÉN SOY\n- Puesto objetivo: [Lifecycle Marketing Manager, remoto, Europa]\n- Experiencia: [6 años en marketing de CRM en un e-commerce]\n- Disponibilidad para formarme: [45 minutos al día durante 30 días]\n\nREGLAS\n1. Nunca inventes requisitos, cifras ni certificaciones. Si algo no está en el texto de las ofertas, no existe.\n2. Distingue siempre lo que se EXIGE (must-have) de lo que se VALORA (nice-to-have).\n3. Cuando cites una oferta, di su número (OFERTA 7).\n4. Solo recomiendas credenciales de la lista que te doy; si no hay ninguna gratuita, dilo.\n5. Si te falta un dato, escribe [CORCHETES] y pregúntamelo al final.";

export const PROMPT_EXTRAE = "Te adjunto 30 ofertas del mismo puesto, separadas por «=== OFERTA n ===».\n\n1. Lee cada oferta entera. Marca como M (exige) lo que aparece como requisito: «required», «must», «you have», «X+ years of», «requirements», «requisitos». Marca como N (valora): «nice to have», «bonus», «a plus», «preferred», «ideally», «se valorará».\n2. Normaliza sinónimos en una sola skill. Ejemplo: «Google Analytics 4», «GA4» y «web analytics» → «GA4 / analítica web». Agrupa herramientas de la misma familia (HubSpot, Braze, Klaviyo, Customer.io → «Email y automatización») salvo que una sola aparezca en más de 8 ofertas.\n3. Quédate con las 14 skills más frecuentes (M + N). El idioma cuenta como skill si lo piden. Ignora rasgos genéricos («team player», «proactive», «passion») salvo que sean un requisito medible.\n\nDEVUÉLVEME, en este orden:\nA) Diccionario: Skill normalizada | Cómo aparece en las ofertas (literal).\nB) Matriz para pegar en Google Sheets, en un bloque de código, separada por TABULADORES. Primera fila: # · Empresa · Puesto · las 14 skills. Después, una fila por oferta (30 filas). En cada skill: M, N o vacío. Sin texto dentro del bloque.\nC) Nivel que piden por skill: 1 (familiaridad), 2 (uso práctico: «hands-on», «experience with») o 3 (dominio: «expert», «advanced», «own», «X+ years»), según la redacción más habitual, con una cita corta.\nD) Comprobación: por cada skill, cuántas M y cuántas N has contado. Recuenta la matriz y corrige si no cuadra.\nE) Tres señales del mercado que te llamen la atención.";

export const PROMPT_NIVEL = "Ahora mi nivel. Te pego mi CV (o mi perfil de LinkedIn) y la lista de las 14 skills.\n\nPara cada skill, propón mi nivel de 0 a 3 con esta rúbrica, y sé estricto:\n0 = no la he usado · 1 = curso o tutorial · 2 = la he usado en un trabajo o proyecto real con un resultado · 3 = la domino y tengo una prueba pública (caso, panel, certificado + proyecto).\n\nPor cada skill dame: nivel · la frase de mi CV que lo justifica (literal) · qué prueba me falta para subir un nivel.\nSi mi CV no dice nada de una skill, el nivel es 0 aunque yo crea que sé algo: dímelo y pregúntame.\nTermina con una tabla de dos columnas (Skill · Mi nivel) para pegar en la pestaña «Mi nivel».";

export const PROMPT_PLAN = "Mi top 5 de gap, de la hoja: [pega el top 5 con su puntuación].\nTengo [45] minutos al día durante 30 días, empezando el [lunes 7 de diciembre].\nCredenciales gratuitas disponibles (usa SOLO estas, con su enlace): [pega las filas de la pestaña Certificaciones].\n\nDiseña un plan de 30 días:\n1. Un bloque por skill, ordenados para encadenarlos (lo que aprendo en uno sirve al siguiente).\n2. Cada día: una tarea concreta de 45 minutos que empiece por un verbo, y el recurso exacto.\n3. Cada bloque termina en una PRUEBA DE TRABAJO pública (informe, consultas, panel, brief) con el mismo caso de datos si es posible.\n4. Marca los trámites que tardan (ayudas económicas, reservas de examen) para hacerlos el día 1.\n5. Días 29 y 30: examen pendiente y revisión con ofertas nuevas.\nDevuélvelo como tabla: Día · Bloque · Tarea · Recurso · Entregable.";

export const PROMPT_MUESTRA = "Acabo de conseguir: [credencial, emisor, fecha, URL de verificación] y he hecho esta prueba de trabajo: [qué, con qué datos, enlace].\nPuesto objetivo: [Lifecycle Marketing Manager].\n\nEscríbeme, en inglés:\n1. La línea de la sección «Certifications» del CV: Nombre exacto — Emisor, año.\n2. Un logro para la experiencia o la sección de proyectos con la fórmula verbo + qué + resultado o alcance. Sin inventar cifras: si no hay resultado real, describe el alcance (datos, periodo, cohortes).\n3. Los campos de LinkedIn › Licencias y certificaciones (Nombre, Organización emisora, Fecha, ID y URL de la credencial) y las 3 aptitudes que debo asociarle.\n4. Un post de LinkedIn de menos de 900 caracteres contando qué aprendí y qué construí, sin «I'm thrilled» ni emojis.";

export const PROMPT_RECALIBRA = "Hace 30 días analicé 30 ofertas y esta era la frecuencia: [pega la pestaña Frecuencia].\nTe adjunto 10 ofertas nuevas del mismo puesto, publicadas esta semana.\n1. Haz la misma matriz M/N con las mismas 14 skills (añade una columna «Otra» si aparece algo nuevo en 3 o más).\n2. Dime qué skills suben o bajan y si alguna nueva debería entrar en mi top 5.\n3. Con mi nivel actualizado [pega la pestaña Mi nivel], dime si cambio de bloque para los próximos 30 días.";


export const LINKEDIN_URL = "linkedin.com/jobs/search/?keywords=lifecycle%20marketing%20manager&f_WT=2&f_TPR=r2592000";

export const BOOLEAN_JOBS = `"lifecycle marketing" OR "CRM manager" OR "retention marketing" NOT intern`;

export const SITE_SEARCH = `site:boards.greenhouse.io OR site:job-boards.greenhouse.io OR site:jobs.lever.co OR site:jobs.ashbyhq.com "lifecycle marketing" remote`;

export const IMPORTANCE_FORMULA = "=ROUND((2*C5+D5)/(2*$D$3)*100,1)";
export const GAP_FORMULA = "=ROUND(C5*D5/3,1)";

export const SEPARATOR = `=== OFERTA 1 ===
Puesto:
Empresa:
Ubicación / zona horaria:
Enlace:
Texto completo:`;

const TEMPLATE = `# Skill gap con 30 ofertas · plantilla (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Dani Ortega, Lifecycle Marketing Manager en remoto. Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: analisis-skill-gap.xlsx, prompts-skill-gap.md, plantilla-30-ofertas.docx,
plan-30-dias.docx, certificaciones-gratis.csv y plan-30-dias.ics.

## 1. La muestra: 30 ofertas
- El mismo puesto, publicadas en los últimos 30 días, en remoto para tu zona, de 3 fuentes o más.
- LinkedIn Empleos: ${LINKEDIN_URL}
  (&f_WT=2 = solo en remoto · &f_TPR=r2592000 = últimos 30 días · r604800 = 7 días)
- Booleana en la barra de LinkedIn: ${BOOLEAN_JOBS}
- Portales de las empresas, en Google: ${SITE_SEARCH}
- Se copian a mano: nada de scraping ni extensiones que extraigan datos de LinkedIn.
- Separador entre ofertas:
${SEPARATOR}

## 2. La matriz (prompt 1)
- M = la oferta lo exige · N = lo valora · vacío = no lo menciona. 14 skills normalizadas.
- Pega el bloque B en analisis-skill-gap.xlsx › Ofertas › A4.

## 3. Frecuencia e importancia
Importancia (0–100) = (2 × M + N) / (2 × nº de ofertas) × 100  ·  en la hoja: ${IMPORTANCE_FORMULA}
Una skill exigida pesa el doble que una valorada.

## 4. Tu nivel (0–3), con evidencia
0 = no la he usado · 1 = curso o tutorial · 2 = trabajo o proyecto real con resultado · 3 = dominio con prueba pública.
Sin evidencia, baja un punto.

## 5. Gap y top 5
Brecha = nivel que piden − tu nivel (mínimo 0). Puntuación = Importancia × Brecha / 3  ·  ${GAP_FORMULA}
Ejemplo (Dani): GA4 57,8 · A/B testing 44,5 · SQL 38,9 · Inglés C1 32,2 · Looker Studio 28,9.

| # | Skill | Puntuación | Credencial gratuita | Prueba de trabajo |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

## 6. Plan de 30 días (45 min al día)
- Días 1–7 GA4 (Skillshop + cuenta demo) · 8–14 SQL (Kaggle Learn + dataset público de GA4 en BigQuery)
- 15–21 Looker Studio (Cloud Skills Boost + panel con la demo) · 22–28 A/B testing (Coursera con ayuda económica + brief)
- 27 EF SET 50 · 28 CV y LinkedIn · 29–30 recalibrar con 10 ofertas nuevas.
- Trámites que tardan (ayuda económica de Coursera), el día 1.

## 7. Enseñarlo
- LinkedIn › Añadir sección › Recomendado › Añadir licencias y certificaciones: nombre, organización, fecha, ID y URL.
- CV: sección Certifications (Nombre — Emisor, año) y la skill convertida en logro dentro de la experiencia.
- Sin la credencial aún: «(in progress, expected Jan 2027)» en el CV; en LinkedIn, solo cuando la tengas.

## Prompts
### Instrucciones del proyecto
${PROMPT_PROYECTO}

### 1 · Extraer la matriz
${PROMPT_EXTRAE}

### 2 · Tu nivel
${PROMPT_NIVEL}

### 3 · Plan de 30 días
${PROMPT_PLAN}

### 4 · CV y LinkedIn
${PROMPT_MUESTRA}

### 5 · Recalibrar
${PROMPT_RECALIBRA}
`;

export const VIDEO: VideoScript = {
  slug: "skill-gap-ofertas",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy lees treinta ofertas con IA y sales con las cinco skills que te faltan y un plan para certificarlas gratis."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Una matriz con treinta ofertas reales y lo que cada una exige o valora."],
        [5500, "Una tabla de frecuencias: qué pide el mercado de verdad, no lo que dice un artículo."],
        [11000, "Tu gap puntuado, con tus cinco prioridades ordenadas solas."],
        [16500, "Y un plan de treinta días, en tu calendario, con credenciales gratuitas y una prueba de trabajo por skill."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4500, "Para leer y contar treinta ofertas: Claude, ChatGPT o NotebookLM."],
        [9000, "Gana Claude: un Proyecto guarda las instrucciones y las ofertas, y sigue un formato estricto sin saltarse filas."],
        [15000, "Para puntuar y seguir el plan: Google Sheets, gratis, frente a Excel para la web o LibreOffice."],
        [20500, "Y para certificarte: Skillshop, HubSpot Academy o Coursera. Usamos la que toque para cada skill."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar."],
        [3500, "LinkedIn Empleos, con tu sesión iniciada."],
        [7000, "Claude, con tu cuenta gratuita. Para este challenge no hace falta pagar."],
        [11500, "Google Sheets, con tu cuenta de Google."],
        [15000, "Y Skillshop: crea ya tu perfil, que lo usarás el primer día del plan."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos."],
        [3500, "La hoja de análisis: matriz, frecuencia, nivel, gap, plan y certificaciones."],
        [8500, "Los prompts y la plantilla para recoger las treinta ofertas con su separador."],
        [13500, "El plan de treinta días, el catálogo de credenciales gratuitas y un calendario para importar."],
      ],
    },
    {
      id: "por-que-30",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "¿Por qué treinta? Porque una oferta es una opinión y treinta son un mercado."],
        [5500, "En una sola oferta, SQL parece imprescindible. En treinta, lo exigen trece."],
        [11000, "Y hay que separar dos cosas: lo que exigen, que descarta, y lo que valoran, que desempata."],
        [17000, "Nuestro caso, inventado: Dani Ortega, seis años en CRM, apunta a Lifecycle Marketing Manager en remoto."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "buscar-ofertas",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "ofertas",
      captions: [
        [0, "Primero, la muestra. LinkedIn Empleos: lifecycle marketing manager, en la Unión Europea."],
        [5500, "Filtro En remoto y Fecha de publicación: el último mes."],
        [10500, "El truco: en la URL, f_WT igual a 2 deja solo remoto, y f_TPR elige los días."],
        [16500, "Y en Google, site dos puntos boards punto greenhouse punto io: ofertas que no siempre llegan a LinkedIn."],
        [22500, "Copias a mano, sin extensiones. Te toca: reúne tus treinta."],
      ],
    },
    {
      id: "doc-ofertas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Todo va a un único documento, con la plantilla del kit."],
        [4500, "Cada oferta empieza con su separador: tres iguales, OFERTA y su número."],
        [9500, "Pegas la oferta entera: responsabilidades, requisitos y lo que «sería un plus»."],
        [15000, "Treinta separadores. El prompt los usará para contar y para citar cada oferta."],
      ],
    },
    {
      id: "claude-proyecto",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, Claude. Proyectos, Crear proyecto. Lo llamamos Skill gap."],
        [5500, "En las instrucciones pegamos las del kit: quién eres, a qué puesto apuntas y cinco reglas."],
        [11500, "La primera: no inventar requisitos. Si no está en el texto, no existe."],
        [16500, "Y subimos el documento de las treinta ofertas al conocimiento del proyecto."],
        [21500, "Cada chat del proyecto ya lo tiene todo delante."],
      ],
    },
    {
      id: "claude-extrae",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "extrae",
      captions: [
        [0, "Pegamos el prompt de extracción. Lee cada oferta y separa lo que exige de lo que valora."],
        [6000, "M, si dice required, must o tantos años de. N, si dice nice to have, bonus o preferred."],
        [12000, "Y devuelve una matriz separada por tabuladores: treinta filas, catorce skills."],
        [18000, "Fíjate en el bloque D: le obligamos a recontar. Así la matriz cuadra."],
        [23000, "Te toca: monta tu proyecto y saca tu matriz."],
      ],
    },
    {
      id: "sinonimos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Lo que hace útil la matriz es el diccionario de sinónimos."],
        [4500, "Google Analytics 4, GA4 y web analytics son la misma skill."],
        [9000, "HubSpot, Braze, Klaviyo y Customer.io, también: email y automatización."],
        [14000, "Sin normalizar, cada nombre suma poco y la skill más pedida parece secundaria."],
      ],
    },
    {
      id: "hoja-matriz",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Copiamos el bloque B y abrimos la hoja, pestaña Ofertas, celda A4."],
        [5000, "Pegar. Los tabuladores reparten cada valor en su columna."],
        [10000, "Las M salen en violeta y las N en naranja. Ya se ve dónde se acumulan."],
        [15500, "Inglés, GA4 y email: casi todas las filas los exigen."],
        [20500, "Figma, en cambio, solo aparece como plus. Nadie te descarta por ella."],
      ],
    },
    {
      id: "frecuencias",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "matriz",
      captions: [
        [0, "La pestaña Frecuencia se calcula sola, con CONTAR.SI sobre la matriz."],
        [5000, "Exigen, valoran y la importancia, de cero a cien."],
        [9500, "Una skill exigida pesa el doble que una valorada: dos por M más N, entre dos por treinta."],
        [15500, "GA4: veinticuatro la exigen y cuatro la valoran. Importancia, ochenta y seis coma siete."],
        [21000, "Te toca: pega tu matriz y mira tu tabla de frecuencias."],
      ],
    },
    {
      id: "autoevaluacion",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "nivel",
      captions: [
        [0, "Ahora, tú. Pestaña Mi nivel, con una rúbrica de cero a tres."],
        [5000, "Cero, no la has usado. Uno, un curso. Dos, un trabajo real con resultado. Tres, dominio con prueba pública."],
        [12000, "La regla: sin evidencia, bajas un punto. Lo que no puedes enseñar, no cuenta."],
        [17000, "El prompt dos lee tu CV y propone tu nivel, citando la frase que lo justifica."],
        [22000, "Te toca: rellena tu nivel, con evidencia."],
      ],
    },
    {
      id: "gap-score",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La pestaña Gap cruza las dos cosas."],
        [4000, "Brecha: el nivel que piden menos el tuyo. Si ya llegas, cero."],
        [9000, "Puntuación: importancia por brecha, entre tres. De cero a cien."],
        [14500, "GA4: ochenta y seis coma siete por dos, entre tres. Cincuenta y siete coma ocho."],
        [20000, "Una skill que no sabes pero nadie pide puntúa poco. Es justo lo que queremos."],
      ],
    },
    {
      id: "top5",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Y el top cinco sale ordenado solo."],
        [3500, "GA4, A/B testing, SQL, inglés C1 y Looker Studio."],
        [9000, "Fuera se quedan Amplitude y Python: las piden pocas ofertas y casi siempre como plus."],
        [14500, "Cinco skills que se refuerzan entre sí. Eso es un plan, no una lista de deseos."],
      ],
    },
    {
      id: "certificaciones",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "certs",
      captions: [
        [0, "Para cada una, una credencial de verdad gratuita."],
        [4000, "GA4: la certificación de Google Analytics en Skillshop, sin coste."],
        [8500, "SQL: Intro to SQL de Kaggle Learn, con certificado gratis. Looker Studio: un curso sin coste de Cloud Skills Boost."],
        [15000, "Inglés: EF SET cincuenta, gratis, con nivel del Marco Europeo y botón para LinkedIn."],
        [20000, "A/B testing: Coursera ya no deja auditar el curso entero. Pide la ayuda económica el primer día: tarda."],
        [24500, "Te toca: elige la credencial de cada skill."],
      ],
    },
    {
      id: "plan-30",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "plan",
      captions: [
        [0, "El plan: treinta días, cuarenta y cinco minutos al día."],
        [4500, "Una semana por skill, en este orden: GA4, SQL, Looker Studio y A/B testing."],
        [10500, "El inglés, con examen el día veintisiete. Los dos últimos días, vuelves a medir."],
        [16000, "Importas el archivo de calendario: treinta sesiones a las siete de la tarde."],
        [22000, "Te toca: genera tu plan con el prompt tres e impórtalo."],
      ],
    },
    {
      id: "prueba-trabajo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Una credencial sola no te consigue la entrevista. Una prueba de trabajo te acerca mucho más."],
        [5000, "El truco: un mismo caso para tres skills. La cuenta demo de Google Analytics es gratis y tiene datos reales."],
        [11000, "En BigQuery hay un dataset público con datos de GA4 de esa tienda: ahí practicas SQL."],
        [16500, "Y con lo mismo, un panel en Looker Studio. Tres pruebas, una historia que contar."],
      ],
    },
    {
      id: "linkedin-cert",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Enseñarlo. En LinkedIn: añadir sección, recomendado, licencias y certificaciones."],
        [5500, "Nombre exacto, organización emisora y fecha."],
        [10000, "Y la URL de la credencial: que quien te lea pueda verificarla en un clic."],
        [15000, "Asocia sus aptitudes: así cuenta también en las búsquedas de quien recluta."],
      ],
    },
    {
      id: "cv-skills",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "muestra",
      captions: [
        [0, "En el CV, dos sitios. Una sección de certificaciones, con nombre y año."],
        [5000, "Y lo que de verdad pesa: la skill convertida en logro, dentro de la experiencia."],
        [10500, "Si aún estás en ello: en curso, con fecha prevista. Nunca la des por hecha."],
        [16000, "Te toca: deja preparadas las líneas con el prompt cuatro."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Analizar cinco ofertas. Arreglo: treinta, del mismo puesto y del último mes."],
        [8500, "Tratar igual lo exigido y lo valorado. Arreglo: M pesa el doble."],
        [13500, "Coleccionar certificados. Arreglo: cada uno con su prueba de trabajo."],
        [19000, "Y creer los enlaces que inventa la IA. Arreglo: solo los del catálogo, comprobados."],
      ],
    },
    {
      id: "recalibra",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "El mercado se mueve. Cada treinta días, diez ofertas nuevas y el prompt cinco."],
        [5000, "Compara la frecuencia: qué sube, qué baja y qué aparece."],
        [10000, "Actualiza tu nivel con lo que ya puedes enseñar."],
        [15000, "Y la hoja te da el siguiente top cinco. El plan nunca se queda viejo."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final. La matriz: treinta filas y catorce skills."],
        [4500, "La frecuencia y tu nivel, cada uno con su evidencia."],
        [9000, "El top cinco, con su credencial gratuita al lado."],
        [13500, "Y treinta sesiones en tu calendario, la primera el lunes."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: sabes qué pide el mercado, qué te falta y cómo cerrarlo en treinta días."],
        [5500, "Te llevas la hoja, los prompts, la plantilla, el plan, el catálogo y el calendario."],
        [11000, "Siguiente challenge: un CV que supera el ATS."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "ofertas",
      title: "Reúne tus 30 ofertas",
      minutes: 5,
      steps: [
        "Abre plantilla-30-ofertas.docx (o un Google Doc nuevo) y copia el separador de abajo.",
        "LinkedIn Empleos: busca tu puesto exacto, Ubicación: tu región, filtros «En remoto» y «Último mes». O añade &f_WT=2&f_TPR=r2592000 al final de la URL.",
        "Prueba la booleana en la barra: \"lifecycle marketing\" OR \"CRM manager\" NOT intern (cambia los títulos por los tuyos).",
        "En Google: site:boards.greenhouse.io \"tu puesto\" remote. Repite con site:jobs.lever.co y site:jobs.ashbyhq.com.",
        "Copia a mano 30 ofertas enteras del mismo puesto, de 3 fuentes o más. Sin extensiones ni scraping.",
      ],
      copy: { label: "Copiar separador", text: SEPARATOR },
      links: [{ label: "LinkedIn Empleos · remoto, último mes", url: `https://www.${LINKEDIN_URL}` }],
    },
    {
      id: "extrae",
      title: "Monta el proyecto de Claude y saca tu matriz",
      minutes: 6,
      steps: [
        "claude.ai › Proyectos › Crear proyecto › nombre «Skill gap» › Instrucciones: pega las del proyecto (prompts-skill-gap.md, prompt 0) con tus datos.",
        "Añade al conocimiento del proyecto tu documento con las 30 ofertas.",
        "Abre un chat en el proyecto y envía el prompt de abajo.",
        "Revisa el bloque D: si las sumas no cuadran, pídele que recuente esa skill.",
        "Sin Claude: ChatGPT (un Proyecto) o NotebookLM (cada oferta como una fuente) con el mismo prompt.",
      ],
      copy: { label: "Copiar prompt de extracción", text: PROMPT_EXTRAE },
    },
    {
      id: "matriz",
      title: "Pega la matriz y lee tu frecuencia",
      minutes: 4,
      steps: [
        "Abre analisis-skill-gap.xlsx en Google Sheets (Archivo › Importar › Subir) y ve a la pestaña Ofertas.",
        "Borra el ejemplo de A4:Q34, copia el bloque B de Claude y pégalo en A4.",
        "Comprueba en Frecuencia que D3 dice 30 y que cada skill tiene su nombre.",
        "Apunta las 3 skills con más importancia y las que solo aparecen como N.",
      ],
    },
    {
      id: "nivel",
      title: "Puntúa tu nivel con evidencia",
      minutes: 4,
      steps: [
        "En el chat del proyecto, pega tu CV y el prompt de abajo.",
        "Pestaña Mi nivel: copia en C5:C18 el nivel que piden (bloque C del prompt 1) y en D5:D18 tu nivel.",
        "En E5:E18, una evidencia por skill. Si no tienes ninguna que enseñar, baja un punto.",
      ],
      copy: { label: "Copiar prompt de autoevaluación", text: PROMPT_NIVEL },
    },
    {
      id: "certs",
      title: "Elige una credencial gratuita por skill",
      minutes: 4,
      steps: [
        "Pestaña Gap: anota tu top 5 (I5:J9) y la credencial sugerida (columna K).",
        "Abre certificaciones-gratis.csv o la pestaña Certificaciones y comprueba cada enlace: las condiciones cambian.",
        "Crea hoy las cuentas que falten: skillshop.withgoogle.com, kaggle.com/learn, efset.org.",
        "Si usas Coursera: busca el curso y pide la ayuda económica ya (se pide por curso y puede tardar unas dos semanas).",
      ],
      links: [
        { label: "Google Skillshop", url: "https://skillshop.withgoogle.com/" },
        { label: "Kaggle Learn · Intro to SQL", url: "https://www.kaggle.com/learn/intro-to-sql" },
        { label: "EF SET 50", url: "https://www.efset.org/ef-set-50/" },
        { label: "Looker Studio Pro Essentials", url: "https://www.cloudskillsboost.google/course_templates/1185" },
      ],
    },
    {
      id: "plan",
      title: "Genera tu plan de 30 días y ponlo en el calendario",
      minutes: 4,
      steps: [
        "Envía el prompt de abajo con tu top 5, tus minutos al día y las filas de Certificaciones.",
        "Pega el resultado en la pestaña Plan 30 días (columnas D y E) y pon tu fecha de inicio en C3.",
        "Google Calendar › Configuración › Importar y exportar › Importar: sube plan-30-dias.ics (el del ejemplo) o pide a Claude el tuyo en formato .ics.",
        "Marca el día 1 con lo que tarda: la ayuda económica de Coursera y la reserva de examen, si la hay.",
      ],
      copy: { label: "Copiar prompt del plan", text: PROMPT_PLAN },
    },
    {
      id: "muestra",
      title: "Deja listas tus líneas de CV y LinkedIn",
      minutes: 3,
      steps: [
        "Con el prompt de abajo, prepara la línea de Certifications y un logro por skill.",
        "LinkedIn › Ver perfil › Añadir sección › Recomendado › Añadir licencias y certificaciones (cuando tengas la primera).",
        "Rellena nombre, organización emisora, fecha, ID y URL de la credencial, y asocia 2–3 aptitudes.",
        "Guarda las líneas en plan-30-dias.docx, apartado 5, para usarlas el día 28.",
      ],
      copy: { label: "Copiar prompt de CV y LinkedIn", text: PROMPT_MUESTRA },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Análisis de skill gap + plan de 30 días",
  template: TEMPLATE,
  filename: "skill-gap-30-ofertas.md",
  checklist: [
    { key: "muestra", label: "30 ofertas válidas", detail: "Mismo puesto, último mes, en remoto para tu zona y de 3 fuentes o más, copiadas a mano con su separador." },
    { key: "proyecto", label: "Proyecto de IA", detail: "Instrucciones con tu puesto y las 5 reglas (sin inventar requisitos) y las ofertas en el conocimiento del proyecto." },
    { key: "matriz", label: "Matriz M/N", detail: "30 filas × 14 skills normalizadas, con diccionario de sinónimos y recuento comprobado (bloque D)." },
    { key: "frecuencia", label: "Frecuencia e importancia", detail: "Pestaña Frecuencia con 30 ofertas en D3 e importancia (2 × M + N) calculada para cada skill." },
    { key: "nivel", label: "Nivel con evidencia", detail: "Nivel que piden y tu nivel 0–3 con una evidencia por skill; sin evidencia, un punto menos." },
    { key: "top5", label: "Top 5 de gap", detail: "Puntuación = importancia × brecha / 3 y las cinco prioridades ordenadas en la pestaña Gap." },
    { key: "credenciales", label: "Credencial gratuita por skill", detail: "Una por skill del top 5, con el enlace comprobado y las cuentas creadas; ayudas que tardan, pedidas el día 1." },
    { key: "plan", label: "Plan de 30 días en el calendario", detail: "30 sesiones de 45 minutos con tarea concreta, importadas al calendario, y revisión los días 29 y 30." },
    { key: "pruebas", label: "Una prueba de trabajo por skill", detail: "Informe, consultas, panel o brief públicos, a ser posible con el mismo caso de datos." },
    { key: "mostrar", label: "CV y LinkedIn", detail: "Licencias y certificaciones con URL verificable, aptitudes asociadas y la skill convertida en logro en el CV." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tus 5 skills prioritarias sacadas de 30 ofertas reales, con un plan de 30 días en tu calendario y una credencial gratuita para cada una.",
  template: "Hoja de análisis con matriz, frecuencia, nivel y gap, 6 prompts, plantilla de recogida, plan de 30 días, catálogo de credenciales y calendario .ics.",
  checklist: "Muestra de 30, proyecto de IA, matriz M/N, frecuencia, nivel con evidencia, top 5, credenciales, plan, pruebas de trabajo y CV/LinkedIn.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Leer las 30 ofertas y convertirlas en una matriz",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login?plan=free",
        why: "Un Proyecto guarda instrucciones y documentos para todos sus chats; lee las 30 ofertas de una vez y devuelve la matriz lista para pegar.",
        plan: "Gratis (con límites de uso). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $), sin impuestos.",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Lo difícil aquí es leer 30 textos largos sin perder ninguno y contar bien. Claude con un Proyecto guarda las reglas y las ofertas en el mismo sitio y sigue instrucciones de formato estrictas (la matriz por tabuladores y el recuento). ChatGPT lo hace bien con su propio Proyecto; NotebookLM es gratis y cita la fuente exacta, pero no produce tan bien una tabla de 30 filas lista para la hoja.",
      alternatives: [
        {
          name: "ChatGPT",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos; el mismo prompt funciona tal cual.",
          plan: "Gratis. Plus: 20 $/mes (facturación mensual).",
        },
        {
          name: "NotebookLM",
          signup: "https://notebooklm.google.com/",
          why: "Cada oferta como una fuente, con citas a la oferta exacta en cada respuesta.",
          plan: "Gratis: 100 cuadernos y 50 fuentes por cuaderno (límites que Google puede cambiar).",
        },
      ],
    },
    {
      job: "Puntuar el gap y seguir el plan",
      pick: {
        name: "Google Sheets",
        signup: "https://accounts.google.com/signup",
        why: "Abre el .xlsx del kit con todas sus fórmulas, el pegado por tabuladores reparte la matriz solo y se comparte con un enlace.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason: "La hoja del kit hace el trabajo (frecuencia, gap con pesos, top 5, plan y progreso) y en Sheets funciona sin instalar nada, en cualquier ordenador, y se pega directamente la salida de Claude. Excel para la web y LibreOffice abren el mismo archivo; elige uno de ellos si ya trabajas ahí.",
      alternatives: [
        {
          name: "Microsoft Excel para la web",
          signup: "https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web",
          why: "Gratis con una cuenta Microsoft; guarda en OneDrive y respeta el formato del .xlsx.",
          plan: "Gratis con una cuenta Microsoft.",
        },
        {
          name: "LibreOffice Calc",
          signup: "https://www.libreoffice.org/download/download-libreoffice/",
          why: "Programa de escritorio libre, sin cuenta; abre y calcula la hoja sin conexión.",
          plan: "Gratis y de código abierto.",
        },
      ],
    },
    {
      job: "Certificar las skills sin pagar",
      pick: {
        name: "Google Skillshop",
        signup: "https://skillshop.withgoogle.com/",
        why: "La certificación de Google Analytics (GA4) y las de Google Ads, con formación incluida y sin coste.",
        plan: "Gratis: Skillshop no tiene coste y las certificaciones básicas siguen siendo gratuitas. Duran un año.",
      },
      reason: "Para la skill número uno del caso (GA4) es la credencial que el mercado reconoce, la emite Google y es gratis. Para el resto del top 5 el kit usa otras gratuitas (Kaggle Learn para SQL, Cloud Skills Boost para Looker Studio, EF SET para el inglés). HubSpot Academy es la mejor opción gratuita para inbound y su software; Coursera tiene el catálogo más grande, pero el certificado se paga o se pide con ayuda económica.",
      alternatives: [
        {
          name: "HubSpot Academy",
          signup: "https://academy.hubspot.com/certification-overview",
          why: "Certificaciones gratuitas de Inbound, Digital Marketing, Content Marketing y del software de HubSpot.",
          plan: "Gratis: cursos y certificaciones.",
        },
        {
          name: "Coursera",
          signup: "https://www.coursera.org/?authMode=signup",
          why: "El mayor catálogo universitario y de empresas; útil para skills sin credencial gratuita (A/B testing, estadística).",
          plan: "Vista previa gratis del primer módulo (sustituye a la auditoría desde agosto de 2025). Coursera Plus: 52 €/mes.",
          deal: { text: "Ayuda económica (Financial Aid): se solicita curso a curso y, si se concede, el curso y su certificado salen gratis.", url: "https://www.coursera.support/s/article/learner-000001455?language=en_US" },
        },
      ],
    },
  ],
  files: [
    { file: "analisis-skill-gap.xlsx", label: "Hoja de análisis de skill gap", description: "Siete pestañas: Instrucciones, Ofertas (matriz M/N de 30 × 14 donde pegas la salida de la IA), Frecuencia con gráfico, Mi nivel (rúbrica 0–3), Gap con top 5 automático y calculadora de muestra para A/B tests, Plan 30 días con progreso y Certificaciones con enlaces." },
    { file: "prompts-skill-gap.md", label: "Instrucciones y 5 prompts", description: "Instrucciones del proyecto y los prompts para extraer la matriz con recuento, autoevaluarte con evidencia, generar el plan, preparar CV y LinkedIn y recalibrar cada 30 días." },
    { file: "plantilla-30-ofertas.docx", label: "Plantilla de recogida de ofertas", description: "Reglas de la muestra, dónde buscar con filtros de URL y búsquedas site: de Greenhouse, Lever y Ashby, y 30 separadores listos para pegar las ofertas." },
    { file: "plan-30-dias.docx", label: "Plan de 30 días del ejemplo", description: "Diagnóstico, método, las 30 sesiones día a día, las pruebas de trabajo por skill y cómo enseñar cada credencial en LinkedIn y en el CV." },
    { file: "certificaciones-gratis.csv", label: "Catálogo de credenciales gratuitas", description: "14 credenciales por skill (Skillshop, Kaggle Learn, Cloud Skills Boost, EF SET, HubSpot Academy, Trailhead, Meta Blueprint, Coursera…), con qué es gratis exactamente, el enlace y la fecha de comprobación." },
    { file: "plan-30-dias.ics", label: "Calendario del plan (.ics)", description: "Las 30 sesiones de 45 minutos del ejemplo, a las 19:00 desde el lunes 7 de diciembre. Google Calendar › Configuración › Importar y exportar." },
  ],
  tricks: [
    { title: "Dos parámetros en la URL de LinkedIn Empleos", body: "Añade &f_WT=2 a la URL de la búsqueda para ver solo ofertas en remoto y &f_TPR=r2592000 para las de los últimos 30 días (r604800 = 7 días, r86400 = 24 horas). Guarda esa URL como marcador: es tu búsqueda de cada lunes. Si algún día no filtra bien, usa los filtros de la página." },
    { title: "Las ofertas que no salen en LinkedIn", body: "En Google: site:boards.greenhouse.io \"tu puesto\" remote (y site:job-boards.greenhouse.io, site:jobs.lever.co, site:jobs.ashbyhq.com). Son los portales de empleo de las propias empresas: muchas ofertas están ahí antes, o solo ahí." },
    { title: "Lo exigido pesa el doble", body: "Importancia = (2 × M + N) / (2 × nº de ofertas). Una skill que solo valoran (Figma en el caso) te ayuda a desempatar; una que exigen 24 de 30 (GA4) es la que te descarta. Por eso no se suman a pelo." },
    { title: "Obliga a la IA a recontar", body: "El bloque D del prompt pide el número de M y N por skill y que recuente la matriz. Sin esa comprobación, los modelos se saltan filas o cuentan dos veces la misma oferta. Si no cuadra, pide «recuenta solo la columna SQL, oferta por oferta»." },
    { title: "Un caso de datos, tres pruebas de trabajo", body: "La cuenta de demostración de Google Analytics (Google Merchandise Store) es gratis; en BigQuery está el dataset público bigquery-public-data.ga4_obfuscated_sample_ecommerce con datos de GA4 de esa tienda, y Looker Studio se conecta a ambos. Con el mismo caso haces el informe de GA4, las consultas SQL y el panel: tres pruebas que cuentan una sola historia en la entrevista." },
    { title: "Coursera ya no se audita: pide la ayuda el día 1", body: "Desde agosto de 2025 Coursera sustituyó la auditoría por una vista previa gratuita del primer módulo. Para el curso entero y el certificado, pide la ayuda económica (Financial Aid) del curso concreto el primer día del plan: se revisa a mano y puede tardar unas dos semanas." },
    { title: "Inglés certificado en 50 minutos, gratis", body: "EF SET 50 (lectura y comprensión oral) da un certificado gratuito con tu nivel del Marco Común Europeo y un botón para añadirlo a LinkedIn. Si una oferta pide C1, «English C1 (EF SET, 2026)» en el CV responde a la pregunta antes de que te la hagan." },
    { title: "Un certificado sin ID de credencial", body: "Los certificados de Kaggle Learn son un PDF sin número de credencial. En LinkedIn, pon como URL de la credencial tu perfil público de Kaggle o el enlace a la prueba de trabajo (las consultas SQL): quien lo mire verá algo verificable." },
    { title: "«In progress» sí, inventado no", body: "En el CV puedes poner «Google Analytics Certification — Google (in progress, expected Jan 2027)». En LinkedIn, añádela solo cuando la tengas, con su URL. Y una credencial caducada (las de Skillshop duran un año) se renueva o se quita." },
  ],
};
