import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 26 · Tu portfolio de prueba de trabajo: un caso real publicado
//  en 45 minutos. Línea Remote Professional · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Noa Rivas, Customer
//  Success Manager ficticia, convierte un proyecto de su empleo (también
//  ficticio, bajo NDA) en un caso publicado: «Onboarding de clientes: de 21 a
//  9 días». La empresa se anonimiza como «una SaaS B2B de logística de unas
//  80 personas». El dominio noarivas.com es de ejemplo. Los datos son los
//  mismos que en los descargables (scripts/challenges/portfolio-prueba/build.py).
//
//  Herramientas, por orden: Claude (borrador y anonimización), Loom
//  (recorrido de 60–90 s), Framer (publicar) y Cloudflare Registrar (dominio).
// ══════════════════════════════════════════════════════════

export const CASE_TITLE = "Onboarding de clientes: de 21 a 9 días";
export const CASE_URL = "noarivas.com/casos/onboarding-21-a-9";
export const CASE_TLDR = "Rediseñé el onboarding de clientes de una SaaS B2B de logística (unas 80 personas): de 21 a 9 días hasta el primer envío, sin contratar a nadie más.";

/** Las 7 secciones del caso, con su presupuesto de palabras. */
export const CASE_SECTIONS: readonly { k: string; words: string; ex: string }[] = [
  { k: "Titular + TL;DR", words: "1 línea + 30–40", ex: CASE_TLDR },
  { k: "Problema", words: "60–80", ex: "Los clientes nuevos tardaban 21 días de media en hacer su primer envío. El 30 % de las bajas del primer trimestre ocurrían antes de ese primer envío." },
  { k: "Restricciones", words: "30–50", ex: "Sin presupuesto para herramientas nuevas, un equipo de 3 personas y 40 clientes nuevos al mes." },
  { k: "Mi papel", words: "30–50", ex: "Lideré el proyecto: diagnóstico, diseño del nuevo proceso y formación del equipo. Producto hizo dos cambios en el panel." },
  { k: "Proceso", words: "120–180", ex: "1. Entrevisté a 12 clientes y medí dónde se paraba cada uno. 2. Quité 4 pasos que no aportaban. 3. Plantilla de importación y llamada de 30 min el día 1. 4. Alertas cuando un cliente se atasca más de 48 h." },
  { k: "Resultado", words: "40–60", ex: "De 21 a 9 días de media hasta el primer envío (−57 %) en 2 trimestres, medido en el CRM sobre todas las altas." },
  { k: "Qué haría después", words: "40–60", ex: "Automatizar la alerta de 48 h y probar un onboarding sin llamada para clientes pequeños." },
];

export const PROJECT_INSTRUCTIONS = `Eres mi editor/a de casos de portfolio para candidaturas en remoto. Escribes en el idioma que te pida, con frases cortas, en primera persona, sin emojis ni adjetivos vacíos.

QUIÉN SOY
- Rol al que aspiro: [Customer Success Manager en SaaS B2B, remoto, UE]
- Proyecto del caso: [rediseño del onboarding de clientes]
- Empresa (NO la nombres nunca): [descríbela como «una SaaS B2B de logística de unas 80 personas»]

ESTRUCTURA FIJA DEL CASO (en este orden)
1. Titular con el resultado + TL;DR de 30–40 palabras.
2. Problema (60–80 palabras): qué pasaba y por qué importaba al negocio.
3. Restricciones (30–50): presupuesto, plazo, equipo, herramientas.
4. Mi papel (30–50): qué hice yo y qué hicieron otras personas.
5. Proceso (120–180): 3–4 pasos con la decisión clave de cada uno.
6. Resultado (40–60): métrica antes/después, plazo y cómo se midió.
7. Qué haría después (40–60).

REGLAS
1. Nunca inventes cifras, clientes ni resultados. Si falta un dato, escribe [CORCHETES].
2. Anonimiza: nada de nombres de empresa, clientes, personas, herramientas internas ni cifras de negocio absolutas. Usa porcentajes, índices (base 100) o rangos.
3. Separa lo que hice yo de lo que hizo el equipo. Nada de «lideré» si no lo lideré.
4. Cada sección empieza por la frase más importante: quien lo lee en diagonal tiene que entenderlo leyendo sólo la primera frase de cada bloque.
5. Al final, lista los datos que podrían identificar a la empresa para que los revise.`;

export const PROMPT_DRAFT = `Con mis notas en bruto (abajo), escribe el caso completo con la estructura fija del proyecto.
Después:
- Dame 3 titulares alternativos, todos con el resultado y en menos de 70 caracteres.
- Marca entre [CORCHETES] cada dato que falte.
- Lista los datos que podrían identificar a la empresa.

MIS NOTAS
[pega aquí todo lo que recuerdes: contexto, qué hiciste, números, capturas descritas, qué salió mal]`;

export const PROMPT_ANON = `Revisa este caso como si fueras la persona responsable legal de mi antigua empresa.
1. Señala cualquier dato que permita identificar a la empresa, a sus clientes o a personas (nombres, cifras absolutas de negocio, ciudades, fechas exactas, nombres de herramientas internas, capturas).
2. Propón la versión anonimizada de cada uno: descriptor de sector y tamaño, porcentaje, índice base 100 o rango.
3. No cambies el resultado ni el sentido del caso.
[PEGA EL CASO]`;

export const PROMPT_LOOM = `Escribe el guion de un vídeo de Loom de 75–90 segundos (unas 150–200 palabras en inglés) para presentar este caso a un hiring manager.
Bloques y tiempos:
0–10 s: el resultado en una frase.
10–25 s: el problema y por qué importaba.
25–55 s: el proceso, con las 2 decisiones clave (mientras enseño la página).
55–75 s: el resultado y cómo se midió.
75–90 s: qué haría después y una invitación a hablar.
Frases cortas, para decir en voz alta. Marca entre [ ] lo que enseño en pantalla en cada bloque.
[PEGA EL CASO]`;

export const LOOM_SCRIPT = [
  { s: "0–10 s", k: "Resultado", txt: "Hi, I'm Noa. In this case I took customer onboarding from 21 days to 9, without hiring anyone." },
  { s: "10–25 s", k: "Problema", txt: "New customers took three weeks to ship for the first time, and a third of early churn happened before that." },
  { s: "25–55 s", k: "Proceso", txt: "I interviewed 12 customers, cut four steps nobody needed, and added a day-one call with an import template." },
  { s: "55–75 s", k: "Resultado", txt: "Two quarters later, time to first shipment was down 57 %, measured on every new account in our CRM." },
  { s: "75–90 s", k: "Después", txt: "Next, I'd automate the 48-hour alert. Happy to walk you through it on a call." },
] as const;

export const FRAMER_DNS = [
  { type: "A", name: "@", value: "31.43.160.6" },
  { type: "A", name: "@", value: "31.43.161.6" },
  { type: "CNAME", name: "www", value: "sites.framer.app" },
] as const;

export const UTM_EXAMPLE = "https://noarivas.com/casos/onboarding-21-a-9?utm_source=linkedin&utm_medium=featured&utm_campaign=busqueda-2027";

export const PORTFOLIO_TEMPLATE = `# Caso de portfolio de prueba de trabajo (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Noa Rivas, Customer Success Manager. La empresa (ficticia) se anonimiza como «una SaaS B2B de logística de unas 80 personas». Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: portfolio-caso.xlsx, plantilla-caso-estudio.docx, prompts-caso-claude.md,
guion-loom-90s.md, anonimizacion-nda.md y imagen-social-1200x630.png.

## 1. Elige el proyecto (hoja › Elegir proyecto)
Puntúa de 1 a 5: relación con el puesto al que aspiras, resultado medible, tu papel claro, riesgo de NDA (5 = ninguno) y material visual. Gana la media ponderada más alta.

## 2. Anonimiza en 5 capas (hoja › Anonimizar)
| Capa | Antes | Después |
|---|---|---|
| Empresa | Nombre real | «Una SaaS B2B de logística de unas 80 personas» |
| Clientes y personas | Nombres | Tipos: «una cadena de distribución regional» |
| Cifras de negocio | 1.240 clientes, 3,2 M€ | Porcentajes, índice base 100 o rangos |
| Capturas | Pantallas reales | Recreadas con datos ficticios |
| Herramientas internas | «Panel Atlas» | «el panel de clientes» |
Si tu contrato o tu NDA lo prohíben, no lo publiques: pide permiso por escrito (plantilla en anonimizacion-nda.md) o elige otro proyecto. No es asesoramiento legal.

## 3. La estructura que se lee en diagonal
${CASE_SECTIONS.map((s) => `### ${s.k} (${s.words} palabras)\nEjemplo: ${s.ex}`).join("\n\n")}

## 4. Recorrido en Loom (60–90 s)
${LOOM_SCRIPT.map((l) => `- ${l.s} · ${l.k}: ${l.txt}`).join("\n")}
Loom › Nueva grabación › Pantalla y cámara › graba › Recortar › Compartir: «Cualquiera con el enlace puede ver» › Copiar enlace.

## 5. Publica en Framer
- Página /casos/onboarding-21-a-9: titular, TL;DR, vídeo (Insertar › Embed › pega el enlace de Loom), las 6 secciones y una fila de métricas.
- Ajustes de la página: título SEO, descripción y imagen social de 1200 × 630.
- Publicar: primero en tu subdominio gratuito .framer.website.

## 6. Tu dominio
- Cómpralo en Cloudflare Registrar (precio de coste) u otro registrador.
- Framer › Site Settings › Domains › Connect a domain you own. Necesita un plan de pago de Framer.
- DNS:
${FRAMER_DNS.map((r) => `  - ${r.type} · ${r.name} · ${r.value}`).join("\n")}
- Borra otros registros A o AAAA del dominio. En Cloudflare, deja estos registros en «Solo DNS». La propagación puede tardar hasta 48 h.

## 7. Enlázalo
- CV: en la cabecera, «Caso: ${CASE_URL}».
- LinkedIn: Destacado › Añadir enlace.
- Candidaturas: campo Portfolio o Website, y en la primera línea de la carta.
- Mide con UTM por canal: ${UTM_EXAMPLE}
- Refresca la vista previa en LinkedIn con Post Inspector (linkedin.com/post-inspector).

## Prompts

### Instrucciones del proyecto de Claude
${PROJECT_INSTRUCTIONS}

### Borrador del caso
${PROMPT_DRAFT}

### Revisión de anonimización
${PROMPT_ANON}

### Guion de Loom
${PROMPT_LOOM}
`;

export const VIDEO: VideoScript = {
  slug: "portfolio-prueba",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy conviertes un proyecto tuyo en un caso publicado, con vídeo y con tu dominio."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Una página con tu dominio y un caso: el resultado en el titular."],
        [5500, "Arriba, un recorrido en vídeo de noventa segundos, para quien no quiere leer."],
        [11000, "Debajo, problema, restricciones, tu papel, proceso, resultado y qué harías después."],
        [16500, "Y enlazado desde tu CV, tu LinkedIn y cada candidatura."],
      ],
    },
    {
      id: "lectura",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Así lee un caso quien contrata: en diagonal, de arriba abajo, buscando tres cosas."],
        [5000, "Qué resultado conseguiste. Lo busca en el titular y en el primer párrafo."],
        [10500, "Qué hiciste tú, no tu equipo. Lo busca en «Mi papel»."],
        [15500, "Y cómo piensas: las decisiones del proceso y qué harías después."],
        [20000, "Por eso cada bloque empieza por su frase más importante."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos, tres candidatas cada uno."],
        [3500, "Para escribir y anonimizar: Claude, ChatGPT o Gemini. Claude, por sus Proyectos."],
        [9000, "Para el vídeo: Loom, Tella o Vidyard. Loom gratis llega a cinco minutos: te sobra."],
        [14500, "Para publicar: Framer, Notion o Carrd. Framer, por diseño y porque conecta tu dominio en minutos."],
        [20500, "Y el dominio: Cloudflare, a precio de coste, frente a Porkbun o el que incluye Framer en pago anual."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Abre estas cuatro pestañas."],
        [3500, "Claude, gratis. Loom, plan Starter, gratis."],
        [7500, "Framer: gratis para publicar en su subdominio; tu dominio pide un plan de pago."],
        [12000, "Y Cloudflare, para buscar y comprar el dominio."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit: seis archivos."],
        [3500, "La hoja: elegir proyecto, anonimizar cifras, rúbrica y enlaces con UTM."],
        [8500, "La plantilla del caso, los prompts para Claude y el guion de Loom."],
        [13000, "La guía de anonimización con el correo para pedir permiso, y una imagen social de ejemplo."],
      ],
    },
    {
      id: "elige",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "elige",
      captions: [
        [0, "Primero, qué proyecto. Hoja, pestaña Elegir proyecto. Noa, nuestro caso inventado, duda entre tres."],
        [6000, "Puntúa cada uno: relación con el puesto, resultado medible, tu papel claro, riesgo de NDA y material visual."],
        [13000, "Gana el onboarding: cuatro coma seis. Tiene un número antes y después, y lo lideró ella."],
        [19000, "Te toca: puntúa tus tres proyectos y elige uno."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "anonimiza",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El proyecto es de una empresa con NDA. Antes de escribir, se anonimiza en cinco capas."],
        [5500, "La empresa se convierte en un descriptor: sector, tamaño y mercado."],
        [10500, "Clientes y personas, en tipos. Herramientas internas, en nombres genéricos."],
        [15500, "Las capturas se recrean con datos ficticios. Nunca una pantalla real."],
        [20500, "Y si tu contrato lo prohíbe, pide permiso por escrito o elige otro proyecto."],
      ],
    },
    {
      id: "cifras",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "anonimiza",
      captions: [
        [0, "Las cifras de negocio, nunca en absoluto. La pestaña Anonimizar las convierte."],
        [5000, "Veintiún días a nueve: menos cincuenta y siete por ciento."],
        [9500, "Mil doscientos cuarenta clientes: más de mil. Ingresos: índice base cien."],
        [14500, "El resultado sigue siendo igual de claro, y nadie identifica a la empresa."],
        [18500, "Te toca: anonimiza tus cifras y tus nombres."],
      ],
    },
    {
      id: "estructura",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La estructura, siete bloques con su presupuesto de palabras."],
        [4500, "Titular con el resultado y un resumen de treinta a cuarenta palabras."],
        [9500, "Problema, restricciones y tu papel: cortos y concretos."],
        [14000, "El proceso es lo más largo: tres o cuatro pasos con la decisión clave de cada uno."],
        [19000, "Y cierras con el resultado medido y qué harías después."],
      ],
    },
    {
      id: "claude-caso",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "borrador",
      captions: [
        [0, "Ahora el borrador. Claude, nuevo Proyecto «Portfolio», instrucciones del kit."],
        [5500, "Pegamos las notas en bruto de Noa con el prompt del borrador."],
        [10500, "Claude escribe los siete bloques y marca entre corchetes lo que falta."],
        [16000, "Y lista los datos que podrían identificar a la empresa. Hay dos: los quitamos."],
        [21000, "Te toca: escribe tu borrador y revísalo con el prompt de anonimización."],
      ],
    },
    {
      id: "guion-loom",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El vídeo: noventa segundos como máximo. Más largo, no se ve entero."],
        [4500, "Cinco bloques: resultado, problema, proceso, resultado medido y qué harías después."],
        [10500, "En inglés si te presentas a empresas internacionales. Entre ciento cincuenta y doscientas palabras."],
        [15500, "Claude lo escribe con el prompt de Loom. Léelo en voz alta una vez antes de grabar."],
      ],
    },
    {
      id: "loom-graba",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "loom",
      captions: [
        [0, "Loom, Nueva grabación, Pantalla y cámara. Con la página del caso abierta."],
        [5500, "Graba de un tirón. Si te equivocas, sigue: luego recortas."],
        [11000, "Recortar: quita el inicio y el final. Ochenta y siete segundos."],
        [15500, "Compartir: cualquiera con el enlace puede verlo. Copia el enlace."],
        [19500, "Te toca: escribe tu guion y graba tu Loom."],
      ],
    },
    {
      id: "framer-pagina",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "A publicar. Framer, nuevo proyecto en blanco o una plantilla de portfolio."],
        [5000, "Crea la página del caso con una ruta que se lea: casos, barra, onboarding veintiuno a nueve."],
        [11000, "Arriba, el titular y el resumen. Lo primero que se ve, sin hacer scroll."],
        [16500, "Debajo, una fila de tres métricas: menos cincuenta y siete por ciento, dos trimestres, cero contrataciones."],
      ],
    },
    {
      id: "framer-bloques",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora el vídeo. Insertar, Embed, y pega el enlace de Loom."],
        [5500, "Se ve dentro de la página, con su reproductor."],
        [10000, "Pega los seis bloques del borrador. Un título corto por bloque."],
        [15500, "Las imágenes, recreadas: un esquema del proceso antes y después, con datos ficticios."],
        [20500, "Y al final, tu contacto y un enlace a tu LinkedIn."],
      ],
    },
    {
      id: "framer-seo",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "publica",
      captions: [
        [0, "Antes de publicar, los ajustes de la página: título y descripción."],
        [4500, "Y la imagen social, de mil doscientos por seiscientos treinta. Es la que sale al pegar el enlace."],
        [10500, "Publicar. Primero en tu subdominio gratuito de Framer."],
        [15000, "Ya está en internet. Te toca: monta y publica tu página."],
      ],
    },
    {
      id: "dominio",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Tu dominio. En Cloudflare, busca tu nombre y cómpralo a precio de coste."],
        [5500, "En Framer: Site Settings, Domains, conectar un dominio tuyo. Pide un plan de pago."],
        [11000, "Framer te da los registros: dos registros A y un CNAME para www."],
        [16000, "En Cloudflare, DNS: añádelos en Solo DNS y borra otros registros A."],
        [21000, "Puede tardar hasta cuarenta y ocho horas. Normalmente, mucho menos."],
      ],
    },
    {
      id: "enlaza",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "enlaza",
      captions: [
        [0, "Un caso que nadie encuentra no existe. Enlázalo en cuatro sitios."],
        [4500, "En la cabecera del CV, con texto que se lea. En el Destacado de LinkedIn."],
        [10000, "En el campo Portfolio de cada candidatura, y en la primera línea de tu carta."],
        [15000, "Con una etiqueta UTM por canal, para saber de dónde llegan las visitas."],
        [19500, "Te toca: conecta tu dominio y enlaza el caso."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "rubrica",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Revísalo con la rúbrica de la hoja: diez criterios, de cero a dos."],
        [4500, "¿Se entiende el resultado en cinco segundos? ¿Está claro tu papel? ¿Se midió?"],
        [10500, "Noa saca dieciséis de veinte. Le falta decir cómo se midió."],
        [15000, "Por debajo de catorce, no lo envíes todavía."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que hacen que nadie lea tu caso."],
        [3500, "Una lista de tareas. Arreglo: un resultado en el titular."],
        [8500, "Romper el NDA con nombres o capturas reales. Arreglo: las cinco capas."],
        [13500, "Un vídeo de seis minutos. Arreglo: noventa segundos."],
        [19000, "Y el enlace escondido o roto. Arreglo: tu dominio, en el CV y en LinkedIn."],
      ],
    },
    {
      id: "siguiente",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Un caso es el principio. Uno nuevo al mes, con la misma plantilla."],
        [5000, "Elige el segundo según las ofertas a las que te presentas."],
        [10000, "Y úsalo en la entrevista: es tu historia con resultado, ya ensayada."],
        [14500, "Cuando te pregunten por un logro, comparte la pantalla y enséñalo."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Abre tu caso en el móvil y en una ventana de incógnito."],
        [5000, "El vídeo se reproduce. El candado del https está. Tu dominio responde."],
        [10000, "Pega el enlace en LinkedIn: sale la imagen social. Si no, Post Inspector."],
        [15000, "Te toca: repasa la lista y envía tu primera candidatura con el caso."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: un caso real, anonimizado, con vídeo y en tu dominio."],
        [5500, "Te llevas la hoja, la plantilla, los prompts, el guion y la guía de anonimización."],
        [11000, "Siguiente challenge: el mercado oculto, las ofertas que no ves en LinkedIn."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "elige",
      title: "Elige el proyecto de tu caso",
      minutes: 3,
      steps: [
        "Abre portfolio-caso.xlsx › pestaña Elegir proyecto.",
        "Escribe tus 3 proyectos candidatos y el rol al que aspiras (celdas amarillas).",
        "Puntúa de 1 a 5 cada criterio. Si el riesgo de NDA es alto (1–2), descártalo salvo que tengas permiso.",
        "Quédate con la media ponderada más alta.",
      ],
    },
    {
      id: "anonimiza",
      title: "Anonimiza nombres y cifras",
      minutes: 5,
      steps: [
        "Lee anonimizacion-nda.md y revisa tu contrato o NDA. Si lo prohíbe, pide permiso con el correo de la guía o elige otro proyecto.",
        "En la pestaña Anonimizar, escribe tus cifras reales (sólo en tu ordenador) y copia la versión en porcentaje, índice o rango.",
        "Escribe el descriptor de la empresa: sector + tamaño + mercado.",
        "Sustituye clientes, personas y herramientas internas por tipos y nombres genéricos.",
      ],
    },
    {
      id: "borrador",
      title: "Escribe el borrador con Claude",
      minutes: 5,
      steps: [
        "claude.ai › Proyectos › Crear proyecto «Portfolio» › Instrucciones del proyecto: pega el texto de abajo con tus datos.",
        "En un chat del proyecto, pega el prompt del borrador (prompts-caso-claude.md) con tus notas en bruto.",
        "Rellena los [CORCHETES] con datos reales. No dejes ninguno.",
        "Pasa el caso por el prompt de anonimización y quita lo que señale.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "loom",
      title: "Guion y grabación en Loom (60–90 s)",
      minutes: 5,
      steps: [
        "Pide el guion con el prompt de abajo y léelo una vez en voz alta (guion-loom-90s.md tiene el ejemplo).",
        "loom.com › Nueva grabación › Pantalla y cámara · Pantalla completa · tu micrófono. Ten abierta la página o el documento del caso.",
        "Graba de un tirón. Después: Editar › Recortar el inicio y el final. Máximo 90 s.",
        "Compartir › «Cualquiera con el enlace puede ver» › Copiar enlace.",
      ],
      copy: { label: "Copiar prompt del guion", text: PROMPT_LOOM },
    },
    {
      id: "publica",
      title: "Monta y publica la página en Framer",
      minutes: 6,
      steps: [
        "framer.com › New project (en blanco o plantilla de portfolio). Crea la página /casos/tu-caso.",
        "Arriba: titular con el resultado, TL;DR y una fila de 3 métricas. Insertar › Embed › pega el enlace de Loom.",
        "Pega las 6 secciones con un título corto cada una. Imágenes recreadas, nunca capturas reales.",
        "Page Settings: título, descripción e imagen social 1200 × 630 (imagen-social-1200x630.png de referencia). Publish.",
        "Sin Framer: publica la página en Notion › Compartir › Publicar y conecta el dominio desde Notion Sites.",
      ],
    },
    {
      id: "enlaza",
      title: "Conecta tu dominio y enlaza el caso",
      minutes: 4,
      steps: [
        "cloudflare.com/products/registrar: busca y compra tu dominio (o usa el que ya tengas).",
        "Framer › Site Settings › Domains › Connect a domain you own (plan de pago). Copia los registros.",
        "Cloudflare › tu dominio › DNS › Registros: A @ 31.43.160.6, A @ 31.43.161.6, CNAME www sites.framer.app, en «Solo DNS». Borra otros A/AAAA.",
        "Enlázalo: cabecera del CV, LinkedIn › Destacado › Añadir enlace, y la pestaña Enlaces de la hoja para crear tus URL con UTM.",
      ],
      copy: { label: "Copiar registros DNS", text: FRAMER_DNS.map((r) => `${r.type}\t${r.name}\t${r.value}`).join("\n") },
    },
    {
      id: "lanza",
      title: "Comprueba y envía",
      minutes: 3,
      steps: [
        "Abre el caso en el móvil y en una ventana de incógnito: vídeo, https y textos.",
        "Puntúa el caso en la pestaña Rúbrica de la hoja: 14 de 20 o más.",
        "Pega el enlace en un mensaje de LinkedIn sin enviarlo: si no sale la imagen, linkedin.com/post-inspector.",
        "Envía tu próxima candidatura con el caso enlazado en el campo Portfolio y en la primera línea.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plantilla del caso de portfolio + prompts",
  template: PORTFOLIO_TEMPLATE,
  filename: "caso-portfolio-prueba-de-trabajo.md",
  checklist: [
    { key: "elige", label: "Proyecto elegido", detail: "El de mayor media ponderada: relación con el puesto, resultado medible, papel claro, NDA y visuales." },
    { key: "anon", label: "Anonimizado", detail: "Empresa como descriptor, sin nombres de clientes ni personas, cifras en %, índice o rango, capturas recreadas." },
    { key: "titular", label: "Titular con resultado", detail: "El resultado en menos de 70 caracteres y un TL;DR de 30–40 palabras." },
    { key: "estructura", label: "7 bloques", detail: "Problema, restricciones, tu papel, proceso con decisiones, resultado medido y qué harías después." },
    { key: "loom", label: "Loom de 60–90 s", detail: "Guion en 5 bloques, recortado y compartido con «cualquiera con el enlace»." },
    { key: "framer", label: "Página publicada", detail: "Titular, métricas, vídeo insertado, secciones, contacto, título SEO, descripción e imagen social 1200 × 630." },
    { key: "dominio", label: "Dominio propio", detail: "Registros A y CNAME de Framer en «Solo DNS», sin otros A/AAAA, y https activo." },
    { key: "enlaces", label: "Enlazado", detail: "Cabecera del CV, Destacado de LinkedIn, campo Portfolio y primera línea de la carta, con UTM por canal." },
    { key: "rubrica", label: "Rúbrica ≥ 14/20", detail: "Diez criterios de la hoja revisados antes de enviarlo." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Un caso real anonimizado, con recorrido de 90 s en Loom, publicado en Framer con tu dominio y enlazado en tu CV y tu LinkedIn.",
  template: "Hoja para elegir, anonimizar, puntuar y crear enlaces con UTM; plantilla del caso, prompts, guion de Loom, guía de NDA e imagen social.",
  checklist: "Proyecto, anonimización, titular con resultado, 7 bloques, Loom, página, SEO, dominio, enlaces y rúbrica de 20 puntos.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Escribir y anonimizar el caso",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Un Proyecto fija la estructura de 7 bloques y las reglas de anonimización para todos los chats; escribe muy bien en inglés y en español.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "El riesgo de un caso es inventarse o filtrar datos. Con un Proyecto de Claude, las reglas («no inventes cifras», «no nombres la empresa», «lista lo que identifica») van en todos los chats, también en el plan gratuito. ChatGPT tiene Proyectos y sirve igual; Gemini funciona con un Gem, pero sin juntar instrucciones y archivos en un espacio.",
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
      job: "Grabar el recorrido de 60–90 s",
      pick: {
        name: "Loom",
        signup: "https://www.loom.com/signup",
        why: "Pantalla y cámara a la vez, recorte en el navegador, enlace para compartir y se inserta en Framer o Notion con su reproductor.",
        plan: "Starter gratis: 25 vídeos por persona, grabaciones de hasta 5 min, hasta 720p. Business: 18 $/usuario/mes.",
        deal: { text: "Descuento para estudiantes y docentes verificados (programa educativo de Atlassian), según su página de precios.", url: "https://www.loom.com/pricing" },
      },
      reason: "Para 90 segundos el plan gratuito de Loom sobra: graba pantalla y cámara, recorta, comparte con un enlace y se inserta en la página. Tella da un acabado más pulido, pero es de pago tras 7 días; Vidyard tiene plan gratuito, pero sin alojamiento de vídeo incluido.",
      alternatives: [
        {
          name: "Tella",
          signup: "https://www.tella.com/api/signup",
          why: "Grabación de pantalla con acabado de estudio (fondos, zoom automático) y exportación en 4K.",
          plan: "Prueba de 7 días. Pro: 16 $/mes, o 13 $/mes con pago anual.",
          deal: { text: "Hasta un 45 % menos con pago anual, según su página de precios.", url: "https://www.tella.com/pricing" },
        },
        {
          name: "Vidyard",
          signup: "https://secure.vidyard.com/user/sign_up",
          why: "Grabador gratuito de pantalla y cámara pensado para ventas y presentaciones.",
          plan: "Gratis: 5 vídeos al mes, de hasta 30 min (sin alojamiento incluido). Planes de pago con prueba de 14 días.",
        },
      ],
    },
    {
      job: "Publicar el caso como página web",
      pick: {
        name: "Framer",
        signup: "https://www.framer.com/signup/",
        why: "Diseño profesional sin código, inserción de vídeo, ajustes SEO e imagen social por página, y dominio propio conectado con dos registros A y un CNAME.",
        plan: "Gratis con subdominio de Framer. Basic: 10 $/mes (permite tu dominio). Pro: 30 $/mes.",
        deal: { text: "Dominio de regalo incluido con los planes anuales, según su página de precios.", url: "https://www.framer.com/pricing" },
      },
      reason: "Un caso de portfolio tiene que verse bien en móvil y cargar rápido: Framer lo hace sin código, inserta el Loom, deja poner título, descripción e imagen social a cada página y conecta tu dominio en minutos. Notion es lo más rápido si ya escribes allí, pero el dominio propio se paga aparte por dominio; Carrd es el más barato con dominio, pero se queda corto para un caso largo.",
      alternatives: [
        {
          name: "Notion Sites",
          signup: "https://www.notion.so/signup",
          why: "Publicas la página de Notion tal cual, en un clic, en un subdominio notion.site.",
          plan: "Publicar en notion.site, gratis. Dominio propio: 8 $/mes por dominio con pago anual o 10 $/mes mensual.",
        },
        {
          name: "Carrd",
          signup: "https://carrd.co/signup",
          why: "Páginas de una sola sección, muy simples y baratas.",
          plan: "Gratis con subdominio. Pro Standard: 19 $/año (10 sitios y dominio propio).",
        },
      ],
    },
    {
      job: "Comprar el dominio",
      pick: {
        name: "Cloudflare Registrar",
        signup: "https://www.cloudflare.com/products/registrar/",
        why: "Cobra lo mismo que el registro y la ICANN, sin margen, en el alta y en la renovación; ocultación de datos WHOIS gratuita y DNS incluido.",
        plan: "Precio de coste del dominio (un .com ronda los 10–11 $/año; cambia según el registro). Cuenta gratuita.",
      },
      reason: "Lo que encarece un dominio es la renovación: Cloudflare cobra a precio de coste también al renovar, oculta tus datos en el WHOIS y te deja editar el DNS en la misma pantalla. Porkbun es igual de transparente y algo más caro; el dominio que regala Framer con el plan anual sólo compensa si vas a pagar el año.",
      alternatives: [
        {
          name: "Porkbun",
          signup: "https://porkbun.com/products/domains",
          why: "Precios claros, mismo precio de alta y renovación, y privacidad WHOIS gratuita.",
          plan: ".com: 11,81 $/año de alta y de renovación (precio publicado, cambia según el registro).",
        },
        {
          name: "Dominio incluido en Framer",
          signup: "https://www.framer.com/pricing",
          why: "Te ahorras comprarlo aparte si contratas Framer con pago anual.",
          plan: "Incluido con los planes anuales de Framer, según su web.",
        },
      ],
    },
  ],
  files: [
    { file: "portfolio-caso.xlsx", label: "Hoja del caso (Excel / Google Sheets)", description: "Cinco pestañas: Instrucciones, Elegir proyecto (puntuación ponderada de 3 candidatos), Anonimizar (porcentaje de cambio, índice base 100 y rangos con fórmulas), Rúbrica de 10 criterios con veredicto y Enlaces con UTM por canal. Rellena lo amarillo." },
    { file: "plantilla-caso-estudio.docx", label: "Plantilla del caso", description: "La estructura de 7 bloques con presupuesto de palabras y la frase con la que empieza cada uno, el caso de ejemplo completo y una versión en blanco para rellenar." },
    { file: "prompts-caso-claude.md", label: "Instrucciones y prompts para Claude", description: "Las instrucciones del proyecto con la estructura y las reglas de anonimización, y 6 prompts: borrador, anonimización, titulares, guion de Loom, texto SEO y revisión como hiring manager." },
    { file: "guion-loom-90s.md", label: "Guion de Loom de 90 s", description: "Los 5 bloques con tiempos, qué enseñar en pantalla en cada uno, el guion de ejemplo en inglés y en español y los ajustes de Loom para grabar y compartir." },
    { file: "anonimizacion-nda.md", label: "Guía de anonimización y NDA", description: "Las 5 capas con ejemplos, qué no publicar nunca, cómo convertir cifras, el correo para pedir permiso a tu empresa y avisos (no es asesoramiento legal)." },
    { file: "imagen-social-1200x630.png", label: "Imagen social de ejemplo", description: "La imagen de vista previa del caso a 1200 × 630 px, con el resultado legible en pequeño. Úsala de referencia para la tuya." },
  ],
  tricks: [
    { title: "El resultado va en el titular, no al final", body: "Quien contrata lee en diagonal: titular, primer párrafo y la primera frase de cada bloque. «Onboarding de clientes: de 21 a 9 días» se entiende en cinco segundos; «Proyecto de onboarding 2025» no dice nada." },
    { title: "Anonimiza en 5 capas y con índices", body: "Empresa → descriptor (sector, tamaño, mercado); clientes y personas → tipos; cifras absolutas → porcentaje, índice base 100 o rango («más de mil»); capturas → recreadas con datos ficticios; herramientas internas → nombres genéricos. El resultado sigue claro y nadie identifica a la empresa." },
    { title: "Separa «yo» de «el equipo» en un bloque propio", body: "«Mi papel» es lo que más se lee después del resultado. Di qué hiciste tú y qué hizo cada área. Atribuirte el trabajo de otras personas es lo primero que se nota en la entrevista." },
    { title: "Loom de 90 s, no de 6 minutos", body: "Cinco bloques: resultado (10 s), problema (15 s), proceso (30 s), resultado medido (20 s) y qué harías después (15 s). Entre 150 y 200 palabras en inglés. Recorta inicio y final y compártelo con «cualquiera con el enlace»." },
    { title: "Los DNS exactos de Framer", body: "Para el dominio raíz: A @ 31.43.160.6 y A @ 31.43.161.6; para www: CNAME sites.framer.app. Borra cualquier otro registro A o AAAA del dominio, porque interfiere. En Cloudflare, déjalos en «Solo DNS». La propagación puede tardar hasta 48 h." },
    { title: "Controla la vista previa en LinkedIn", body: "Pon a la página título, descripción e imagen social de 1200 × 630. Si LinkedIn sigue enseñando una vista previa vieja o vacía, pega la URL en linkedin.com/post-inspector: vuelve a leer la página y actualiza la tarjeta." },
    { title: "Una URL con UTM por canal", body: "Añade ?utm_source=linkedin&utm_medium=featured (o cv, candidatura…) al enlace de cada sitio. Si tu web tiene analíticas, sabrás qué canal trae visitas de verdad. La pestaña Enlaces de la hoja las construye." },
    { title: "Pide permiso por escrito antes de publicar", body: "Si el proyecto es de tu empleo actual o anterior, revisa tu contrato y el NDA. Un correo corto a tu responsable con la versión anonimizada adjunta resuelve la mayoría de dudas. Si dicen que no, elige otro proyecto. No es asesoramiento legal." },
  ],
};
