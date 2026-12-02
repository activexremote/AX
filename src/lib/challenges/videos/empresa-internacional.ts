import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 19 · Abre tu empresa internacional: elige el país adecuado
//  Versión PRO.
//
//  El caso que se construye en pantalla: «Nómada Code», una consultora de
//  software INVENTADA con dos personas socias —Lucía, en Valencia, y Diego,
//  en Ciudad de México— y clientes en Europa (EUR) y EE. UU. (USD). Comparan
//  una SL en España, una OÜ en Estonia, una Ltd en Irlanda y una LLC en
//  Delaware con una matriz ponderada, un coste a tres años y tres escenarios.
//
//  Herramientas, por orden: ChatGPT (investigación profunda con fuentes),
//  Google Sheets (la matriz), Wise Business (cobrar en EUR y USD) y el PAE
//  electrónico con CIRCE (constituir la SL, que es la que gana en el caso).
//
//  ⚠︎ Las cifras son ilustrativas y se comprobaron en fuentes oficiales el
//  2 dic. 2026. Cada dato fiscal va con su fuente y el aviso de confirmarlo
//  con una asesoría. No es asesoramiento legal ni fiscal.
//
//  Los descargables se generan con scripts/challenges/empresa-internacional/
//  build.py en private/challenges/empresa-internacional/. Las cifras de aquí
//  (SCORES, COSTS) son las que calcula esa hoja: si cambias una, cambia la otra.
// ══════════════════════════════════════════════════════════

export const COUNTRIES = ["España", "Estonia", "Irlanda", "EE. UU."] as const;
export const FORMS = ["SL", "OÜ", "Ltd", "LLC"] as const;

export const CRITERIA = [
  { k: "Fiscalidad y doble imposición", w: 25 },
  { k: "Coste total a 3 años", w: 15 },
  { k: "Estructura societaria", w: 10 },
  { k: "Banca y cobros en EUR y USD", w: 20 },
  { k: "Credibilidad con tus clientes", w: 15 },
  { k: "Gestión 100 % en remoto", w: 15 },
] as const;

/** Notas 1–5 del caso inventado, [criterio][país]. La fila 1 (coste) sale de Coste3. */
export const SCORES: readonly (readonly number[])[] = [
  [4, 2, 2, 2],
  [5, 4, 1, 4],
  [4, 4, 3, 4],
  [4, 3, 4, 5],
  [4, 3, 4, 5],
  [3, 5, 3, 4],
];

export const SCENARIO_WEIGHTS = {
  base: CRITERIA.map((c) => c.w as number),
  usa: [20, 10, 10, 20, 25, 15],
  coste: [20, 30, 10, 15, 10, 15],
} as const;

/** Coste del caso en EUR (hoja Coste3, USD a 0,90): único, anual y total a 3 años. */
export const COSTS = [
  { unico: 510, anual: 2160, total: 6990 },
  { unico: 650, anual: 2888, total: 9314 },
  { unico: 510, anual: 5000, total: 15510 },
  { unico: 450, anual: 2997, total: 9441 },
] as const;

export const PERFIL_TEMPLATE = `Actividad:
Dónde vive cada persona socia:
Desde dónde se dirige la empresa (dónde se deciden las cosas, quién firma y gestiona la cuenta):
Clientes por país y moneda (%):
Facturación prevista del año 1:
Cómo cobráis (SEPA, ACH/wire, pasarela, plataformas):
Contratación prevista (dónde y con qué modalidad):
Presupuesto anual máximo para mantener la sociedad:
Países candidatos (3–4, incluido el tuyo):`;

export const PERFIL_EXAMPLE = `Actividad: consultora de software B2B (ejemplo ficticio)
Socias: Lucía Ferrer, Valencia · Diego Salas, Ciudad de México
Dirección: decisiones a medias; cuenta y contratos desde Valencia
Clientes: 55 % Europa (EUR) · 45 % EE. UU. (USD)
Facturación año 1: 180.000 €
Cobros: SEPA, ACH/wire y pasarela
Contratación: dos contractors en Latinoamérica el año 2
Presupuesto anual: máximo 3.000 €
Candidatos: España SL · Estonia OÜ · Irlanda Ltd · EE. UU. LLC`;

export const PROMPT_PROJECT = `Eres analista de expansión internacional para pequeñas empresas de servicios digitales.
Reglas:
1. No das asesoramiento legal ni fiscal. Preparas resúmenes y preguntas para una asesoría.
2. Cada dato lleva su fuente oficial (registro mercantil, agencia tributaria, boletín oficial,
   programa de gobierno) con URL. Si no la encuentras, escribe «sin fuente oficial».
3. Marca con (verificar) todo dato que pueda haber cambiado o dependa de la situación personal.
4. Separa siempre tres capas: dónde se registra la sociedad, desde dónde se dirige
   (sede de dirección efectiva) y dónde viven las personas socias.
5. Cifras en la moneda original y con la fecha de la fuente. Nunca inventes importes.
6. Responde en español de España, en tablas cuando compares.`;

export const PROMPT_RESEARCH = `Compara estos países para abrir una sociedad: [países y forma: España SL, Estonia OÜ, Irlanda Ltd, EE. UU. LLC].

Perfil:
[pega tu perfil]

Para cada país y estos seis criterios —fiscalidad y doble imposición, coste total a 3 años
(constitución + mantenimiento anual), estructura societaria (socios no residentes, capital,
administradores), banca y cobros en EUR y USD, credibilidad con mis clientes, gestión 100 % en remoto— dame:
1. Lo esencial en dos frases.
2. Qué depende de dónde viven las socias y desde dónde se dirige la empresa.
3. Importes oficiales (tasas, impuestos anuales) con su URL y fecha.
4. Fuente oficial (URL).
Termina con una tabla país × criterio y la lista de lo que debo verificar.`;

export const PROMPT_SCORES = `Con esa investigación, puntúa de 1 a 5 cada país en cada criterio desde el punto de vista de mi perfil.
Una línea de justificación por nota. Marca con (verificar) las notas que dependan de un dato que aún no he comprobado.
Devuélvelo como tabla: Criterio | España | Estonia | Irlanda | EE. UU. | Justificación
(la pegaré en la pestaña Matriz, C4:F9 y columna G). No puntúes el coste: lo calcula la hoja.`;

export const PROMPT_DEVIL = `Mi matriz da como ganador [país] con [nota] y una ventaja de [x] sobre [segundo].
Haz de abogado del diablo: los 5 motivos más fuertes por los que podría ser una mala elección para mi perfil,
ordenados por riesgo, con la fuente oficial de cada uno. Después dime qué escenario de pesos haría ganar al segundo.`;

export const PROMPT_ADVISER = `Prepara 20 preguntas para una asesoría internacional sobre abrir la sociedad en [país elegido].
Las socias viven en [países]; la empresa se dirige desde [lugar]; clientes en [mercados].
Agrúpalas en: residencia fiscal de la sociedad, obligaciones de cada socia en su país, convenios de doble imposición,
facturación e IVA, banca y cobros, contabilidad y calendario, coste anual total, contratación de contractors
y qué pasa si una socia cambia de país. Ordénalas de más a menos importante.`;

export const FORMULAS = `Matriz!B10   =SUM(B4:B9)                              → tiene que dar 100
Matriz!C11   =SUMPRODUCT($B$4:$B$9,C4:C9)/100         → nota de cada país (arrastra hasta F11)
Matriz!C12   =RANK(C11,$C$11:$F$11)                   → puesto
Matriz!C14   =INDEX($C$3:$F$3,MATCH(MAX(C11:F11),C11:F11,0))  → ganador
Coste3!B4    =SUMIF(Supuestos!$B$4:$B$12,"Única",Supuestos!C$4:C$12)
Coste3!E4    =B4+C4*D4                                 → total a 3 años
Coste3!F4    =ROUND(5-4*(E4-MIN($E$4:$E$7))/(MAX($E$4:$E$7)-MIN($E$4:$E$7)),0)  → nota de coste 1–5
Escenarios!B13 =SUMPRODUCT(B$4:B$9,Matriz!$C$4:$C$9)/100
(En una hoja en español, Sheets y Excel las muestran como SUMAPRODUCTO, JERARQUIA, INDICE, COINCIDIR, SUMAR.SI y REDONDEAR.)`;

export const TEMPLATE = `# Matriz para elegir el país de tu empresa · 45 MIN CHALLENGE PRO

> Método para comparar y preparar preguntas: **no es asesoramiento legal ni fiscal**. El caso
> (Nómada Code) es inventado y sus cifras son ilustrativas, comprobadas en fuentes oficiales el
> 2 dic. 2026. Confirma la decisión con una asesoría que conozca tu país de residencia y el país
> donde abrirás la sociedad.

Descargables: matriz-pais-nomada-code.xlsx · prompts-investigacion-pais.md · fuentes-oficiales.csv ·
rutas-constitucion-4-paises.pdf · guion-reunion-asesoria.docx

## 1. La regla de las tres capas

1. **Dónde se registra** la sociedad (el país del registro mercantil).
2. **Desde dónde se dirige** (sede de dirección efectiva): dónde se toman las decisiones, quién firma, desde dónde se gestiona la cuenta. En España, una sociedad dirigida desde aquí puede considerarse residente fiscal aunque esté registrada fuera (art. 8 de la Ley 27/2014, del Impuesto sobre Sociedades · boe.es).
3. **Dónde viven las personas socias**: cada una tributa en su país por lo que recibe de la sociedad.

Si la 2 está en tu país, abrir fuera rara vez te ahorra la asesoría de aquí: súmala al coste.

## 2. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 3. Criterios y pesos (suman 100)

| Criterio | Peso del ejemplo | Tu peso |
|---|---|---|
${CRITERIA.map((c) => `| ${c.k} | ${c.w} | |`).join("\n")}

Si todos pesan lo mismo, no estás decidiendo: fuerza diferencias.

## 4. Investigación con fuentes (ChatGPT, investigación profunda)

Instrucciones del proyecto:

\`\`\`
${PROMPT_PROJECT}
\`\`\`

Prompt de investigación:

\`\`\`
${PROMPT_RESEARCH}
\`\`\`

Prompt de notas:

\`\`\`
${PROMPT_SCORES}
\`\`\`

## 5. Supuestos de coste del ejemplo (ilustrativos)

| Partida | España SL | Estonia OÜ | Irlanda Ltd | EE. UU. LLC |
|---|---|---|---|---|
| Alta (tasas, notaría o servicio, e-Residency, cuenta) | 510 € | 650 € | 510 € | 500 USD (Stripe Atlas) |
| Contabilidad y declaraciones / año | 1.800 € | 1.188 € | 3.000 € | 1.500 USD |
| Domicilio, agente o persona de contacto / año | — | 300 € | 600 € | 100 USD |
| Tasas anuales / año | 60 € | — | — | 400 USD (Delaware) |
| Seguros y otros / año | 300 € | 200 € | 200 € | — |
| Asesoría en el país de residencia / año | — | 1.200 € | 1.200 € | 1.330 USD |
| **Total a 3 años (EUR, USD a 0,90)** | **6.990 €** | **9.314 €** | **15.510 €** | **9.441 €** |

Fuentes: e-resident.gov.ee (e-Residency 150 €, registro 265 €, persona de contacto 200–400 €/año) ·
stripe.com/atlas (500 USD + 100 USD/año de agente desde el 2.º año) · corp.delaware.gov (impuesto anual LLC 400 USD) ·
boe.es (RD 421/2015, aranceles con estatutos tipo) · wise.com (60 € de activación). El resto, presupuestos ilustrativos: pide los tuyos.

## 6. Fórmulas de la matriz

\`\`\`
${FORMULAS}
\`\`\`

Resultado del ejemplo: España 4,00 · EE. UU. 3,85 · Estonia 3,30 · Irlanda 2,80. Ventaja 0,15 → **ajustada**.

## 7. Sensibilidad

| Escenario | Pesos (fisc., coste, estr., banca, cred., remoto) | Gana |
|---|---|---|
| Base | 25 · 15 · 10 · 20 · 15 · 15 | España 4,00 |
| Clientes EE. UU. | 20 · 10 · 10 · 20 · 25 · 15 | EE. UU. 4,05 |
| Coste mínimo | 20 · 30 · 10 · 15 · 10 · 15 | España 4,15 |

Si el ganador cambia con un ajuste pequeño, la decisión está ajustada: lleva esa duda a la asesoría.

## 8. Abogado del diablo

\`\`\`
${PROMPT_DEVIL}
\`\`\`

## 9. Preguntas para la asesoría

\`\`\`
${PROMPT_ADVISER}
\`\`\`

Las 20 preguntas del ejemplo, con agenda de 45 minutos y hueco para las respuestas, están en guion-reunion-asesoria.docx.

## 10. Resumen de la decisión (una página)

- País y forma societaria:
- Por qué (los dos criterios que más pesan):
- Nota, ventaja y escenarios que gana:
- Cómo cubres su punto débil:
- Riesgos y dudas abiertas:
- Coste anual de un presupuesto real:
- Próximo paso, responsable y fecha:
`;

export const CHECKLIST = [
  { key: "capas", label: "Tres capas escritas", detail: "País de registro, desde dónde se dirige (quién decide, firma y gestiona la cuenta) y dónde vive cada persona socia." },
  { key: "pesos", label: "Pesos que suman 100", detail: "Matriz!B10 = 100 y la celda C10 dice «OK»; ningún criterio por debajo de 10 sin motivo." },
  { key: "fuentes", label: "Fuentes oficiales con fecha", detail: "Cada nota marcada (verificar) tiene URL oficial y fecha en la pestaña Fuentes, o se ha convertido en pregunta." },
  { key: "supuestos", label: "Supuestos con presupuestos reales", detail: "Contabilidad, domicilio y servicio de constitución sustituidos por al menos un presupuesto escrito por país finalista." },
  { key: "doble", label: "Doble cumplimiento sumado", detail: "La asesoría en tu país de residencia está en Supuestos para cada opción extranjera." },
  { key: "coste", label: "Coste a 3 años calculado", detail: "Coste3 sin errores, nota de coste de 1 a 5 y gráfico de coste acumulado por año." },
  { key: "matriz", label: "Matriz con SUMPRODUCT y RANK", detail: "Nota ponderada, puesto y ganador calculados; formato condicional en C4:F9." },
  { key: "escenarios", label: "Sensibilidad probada", detail: "Tres escenarios de pesos; sabes cuántos gana tu ganador y si la ventaja es menor de 0,2." },
  { key: "banca", label: "Plan de cobro en EUR y USD", detail: "Cuenta multidivisa elegida y qué datos de cuenta darás a cada cliente (IBAN, ACH/wire)." },
  { key: "asesoria", label: "Reunión con la asesoría preparada", detail: "Guion de 20 preguntas enviado con 48 h y resumen de una página con próximo paso, responsable y fecha." },
] as const;

export const VIDEO: VideoScript = {
  slug: "empresa-internacional",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO."],
        [3400, "En 45 minutos vas a elegir el país de tu empresa con números, fuentes oficiales y un plan."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: una hoja de cálculo que decide contigo."],
        [5000, "Cuatro países, seis criterios con peso y una nota que se calcula sola."],
        [10500, "El coste real a tres años, tres escenarios y cada dato con su fuente oficial."],
        [16500, "Y un guion de veinte preguntas para tu asesoría. El caso es inventado; el método, no."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor herramienta del mercado."],
        [4500, "Para investigar comparamos ChatGPT, Perplexity y Gemini."],
        [9500, "Gana ChatGPT: su investigación profunda lee decenas de fuentes, cita cada una y trabaja dentro de un proyecto con tus archivos."],
        [16500, "La matriz, en Google Sheets. Los cobros, en Wise Business."],
        [21000, "Y la constitución, por la vía oficial del país que gane."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Enlaces y cuentas. Abre estas pestañas antes de empezar."],
        [4000, "ChatGPT: con la cuenta gratuita basta; la investigación profunda tiene un cupo limitado."],
        [9500, "Google Sheets: escribe sheets.new en el navegador y tienes una hoja en blanco."],
        [14000, "Las fuentes oficiales: Agencia Tributaria, BOE, e-Residency, Delaware y el IRS."],
        [19000, "Wise Business y el PAE electrónico, de momento sólo para mirar."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los cinco archivos del challenge."],
        [3500, "La matriz en Excel, que se abre igual en Google Sheets."],
        [7500, "Los prompts, las fuentes oficiales en CSV y las rutas de constitución de los cuatro países."],
        [13000, "Y el guion de la reunión con la asesoría. Los usaremos todos."],
      ],
    },
    {
      id: "perfil",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "perfil",
      captions: [
        [0, "Nuestro caso: Nómada Code, una consultora de software inventada."],
        [4500, "Lucía vive en Valencia y Diego, en Ciudad de México."],
        [8500, "Sus clientes: un 55 % en Europa, que pagan en euros, y un 45 % en Estados Unidos, en dólares."],
        [14500, "Rellenamos la pestaña Perfil: nueve líneas, sin adornos."],
        [19500, "Te toca: escribe tu perfil."],
      ],
    },
    {
      id: "direccion-efectiva",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Antes de mirar países, la regla que más dinero ahorra: las tres capas."],
        [5000, "Dónde registras la sociedad. Desde dónde la diriges. Y dónde viven las personas socias."],
        [11000, "En España, una sociedad dirigida desde aquí puede considerarse residente fiscal aunque esté registrada fuera."],
        [17500, "Lo dice el artículo 8 de la Ley del Impuesto sobre Sociedades. Confírmalo con tu asesoría."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "pesos",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "pesos",
      captions: [
        [0, "Abrimos la pestaña Matriz. Seis criterios y cien puntos para repartir."],
        [5000, "Las celdas amarillas son tuyas; tienen validación de cero a cien."],
        [10000, "Nómada Code da 25 a la fiscalidad y 20 a poder cobrar en euros y en dólares."],
        [15000, "La celda B10 suma: si no da cien, se pone roja."],
        [18500, "Te toca: reparte tus pesos."],
      ],
    },
    {
      id: "deep-research",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Pasamos a ChatGPT. Primero, un proyecto: País de la empresa."],
        [4500, "En instrucciones pegamos las reglas: sin asesoramiento, cada dato con fuente y la marca verificar."],
        [11000, "Subimos la hoja al proyecto y abrimos un chat nuevo."],
        [15000, "En el botón más, elegimos investigación profunda."],
        [19000, "Pegamos el prompt con el perfil y los cuatro países."],
        [23500, "Antes de empezar, te propone un plan. Lo revisas y le das a iniciar."],
      ],
    },
    {
      id: "informe",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "En unos minutos vuelve con un informe y decenas de fuentes."],
        [4500, "Mira las citas: Agencia Tributaria, el registro de Estonia, Revenue, el estado de Delaware."],
        [11000, "Cada importe lleva su enlace. Lo que puede haber cambiado, marcado con verificar."],
        [16500, "Le pedimos las notas en una tabla lista para pegar en la matriz. El coste no: ése lo calcula la hoja."],
      ],
    },
    {
      id: "fuentes",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "investiga",
      captions: [
        [0, "La IA se equivoca y las tasas cambian. Así que verificamos."],
        [4500, "En la pestaña Fuentes tienes dieciocho fuentes oficiales ya enlazadas."],
        [9500, "Ejemplo: el informe dice que la LLC de Delaware paga 300 dólares al año."],
        [14000, "Abrimos la web del estado: hoy son 400. Corregimos y anotamos la fecha."],
        [19000, "Lo que no puedas comprobar pasa a estado Pregunta para asesoría."],
        [22500, "Te toca: investiga y verifica."],
      ],
    },
    {
      id: "supuestos",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, el dinero. Pestaña Supuestos."],
        [3500, "Una fila por partida: tasas, notaría o servicio, e-Residency, contabilidad, domicilio."],
        [9500, "Y la que casi todo el mundo olvida: la asesoría en tu país de residencia."],
        [14500, "Si diriges desde Valencia, la necesitas también con la OÜ, la Ltd o la LLC."],
        [19500, "EE. UU. va en dólares; el tipo de cambio está en C15. En Sheets puedes usar GOOGLEFINANCE."],
      ],
    },
    {
      id: "coste3",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "costes",
      captions: [
        [0, "La pestaña Coste3 hace las cuentas sola."],
        [3500, "SUMAR.SI separa lo que pagas una vez de lo que pagas cada año."],
        [9000, "A tres años: España, 6.990 euros; Estonia, 9.314; EE. UU., 9.441; e Irlanda, 15.510."],
        [15500, "Y convierte el coste en una nota de uno a cinco: el más barato saca un cinco."],
        [21500, "Te toca: pon tus presupuestos."],
      ],
    },
    {
      id: "matriz",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Volvemos a la Matriz con las notas verificadas."],
        [4000, "SUMAPRODUCTO multiplica cada nota por su peso y lo divide entre cien."],
        [9500, "España, 4,00. EE. UU., 3,85. Estonia, 3,30. Irlanda, 2,80."],
        [15000, "Gana España, pero por 0,15: la hoja lo marca como ajustada."],
        [19500, "A veces el mejor país es el tuyo. Pero ajustada significa: sigue preguntando."],
      ],
    },
    {
      id: "escenarios",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "matriz",
      captions: [
        [0, "Pestaña Escenarios: ¿y si cambian tus prioridades?"],
        [4000, "Si los clientes de EE. UU. pesan 25, gana la LLC por una décima."],
        [9500, "Si manda el coste, España gana con más margen."],
        [14000, "España gana dos de tres. Y ya sabes cuál es su punto débil: cobrar en dólares."],
        [19500, "Te toca: monta tu matriz y tus escenarios."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "banca",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "El punto débil se arregla con la banca. Comparamos Wise Business, Revolut Business y Qonto."],
        [6500, "Elegimos Wise: sin cuota mensual, una comisión única de 60 euros y datos de cuenta locales en varias divisas."],
        [13500, "Con datos de cuenta en USD, tus clientes de EE. UU. te pagan por ACH como a un proveedor de allí."],
        [20000, "Y cobras en euros por SEPA con tu IBAN. Pide los datos en cuanto tengas la sociedad."],
      ],
    },
    {
      id: "constituir",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Constituir, según el país que gane. El PDF de rutas tiene los pasos de los cuatro."],
        [5000, "En España: certificado de denominación, DUE en el PAE electrónico y firma en notaría con estatutos tipo."],
        [12000, "Si ganara EE. UU., Stripe Atlas: 500 dólares y la LLC en días."],
        [17000, "Si ganara Estonia: e-Residency, a 150 euros por persona, y Xolo para la contabilidad."],
        [21500, "Ninguna vía te dice dónde tributas. Eso, la asesoría."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Elegir por el impuesto del titular. Arreglo: seis criterios con peso."],
        [8500, "Creer que registrar fuera cambia dónde tributas. Arreglo: las tres capas."],
        [13500, "Contar sólo la constitución. Arreglo: coste a tres años con la doble asesoría."],
        [18500, "Y fiarse de la IA sin abrir la fuente. Arreglo: un dato, una fuente, una fecha."],
      ],
    },
    {
      id: "asesoria",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso: preparar la reunión con la asesoría."],
        [4000, "Abre el guion: veinte preguntas en seis bloques y una agenda de 45 minutos."],
        [10000, "La primera, siempre: ¿dónde tendría su sede de dirección efectiva la sociedad?"],
        [15500, "Envíalo con 48 horas de antelación, junto con el dashboard de la matriz."],
        [18500, "Te toca: prepara tu reunión."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "decision",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final: el dashboard y el resumen de una página."],
        [4500, "Ganador, nota y ventaja. Escenarios que gana. El más barato a tres años."],
        [10500, "Fuentes verificadas y preguntas abiertas."],
        [14500, "Y el próximo paso con responsable y fecha. Así llegas a la asesoría sabiendo qué preguntar."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu país elegido con método, números y fuentes."],
        [5000, "Te llevas la matriz, los prompts, las fuentes, las rutas y el guion de la asesoría."],
        [11000, "Siguiente challenge: crea tu sistema de gestión de una empresa remota."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "perfil",
      title: "Escribe tu perfil",
      minutes: 4,
      steps: [
        "Abre matriz-pais-nomada-code.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Perfil: sustituye las respuestas amarillas de la columna B por las tuyas.",
        "Fila «Desde dónde se dirige»: escribe quién decide, quién firma y desde qué ciudad se gestiona la cuenta.",
        "Elige 3 o 4 países candidatos e incluye siempre el tuyo.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "pesos",
      title: "Reparte 100 puntos de peso",
      minutes: 3,
      steps: [
        "Pestaña Matriz → celdas B4:B9: escribe tu peso para cada criterio (entero de 0 a 100).",
        "Comprueba que B10 da 100 y que C10 dice «OK» (si no, B10 se pone roja).",
        "Si cambias el nombre de un criterio, cámbialo también en la pestaña Escenarios (A4:A9).",
      ],
      copy: { label: "Copiar criterios y pesos", text: CRITERIA.map((c) => `${c.k}\t${c.w}`).join("\n") },
    },
    {
      id: "investiga",
      title: "Investiga con fuentes y verifica",
      minutes: 12,
      steps: [
        "chatgpt.com → Proyectos → Nuevo proyecto «País de la empresa» → Instrucciones: pega el texto de abajo.",
        "Añade tu matriz al proyecto y abre un chat: botón + → Investigación profunda → pega el prompt de investigación (está en prompts-investigacion-pais.md) con tu perfil.",
        "Revisa el plan que te propone y pulsa Iniciar. Cuando termine, pega el prompt de notas y copia la tabla en Matriz C4:F9 (salvo la fila de coste) y en la columna G.",
        "Pestaña Fuentes: abre cada URL, comprueba el dato, pon la fecha en E y el estado en F (Verificado / Pregunta para asesoría).",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROMPT_PROJECT },
    },
    {
      id: "costes",
      title: "Pon tus presupuestos en Supuestos",
      minutes: 7,
      steps: [
        "Pestaña Supuestos → columnas C:F: sustituye los importes amarillos por presupuestos reales (EE. UU. en USD).",
        "No borres la fila «Asesoría en el país de residencia»: ponle importe en cada opción extranjera.",
        "Actualiza el tipo de cambio en C15 (en Sheets: =GOOGLEFINANCE(\"CURRENCY:USDEUR\")) y el horizonte en C16.",
        "Pestaña Coste3: comprueba que no hay errores y mira qué país sale «Más barato» en E8.",
      ],
      copy: { label: "Copiar fórmula de nota de coste", text: "=ROUND(5-4*(E4-MIN($E$4:$E$7))/(MAX($E$4:$E$7)-MIN($E$4:$E$7)),0)" },
    },
    {
      id: "matriz",
      title: "Lee la matriz y prueba los escenarios",
      minutes: 6,
      steps: [
        "Matriz: mira C11:F11 (nota), C12:F12 (puesto), C14 (ganador) y C16 (Ajustada / Ventaja clara).",
        "Escenarios → columnas C y D: cambia los pesos de dos escenarios realistas para ti (cada columna suma 100).",
        "Mira B18:D18 (ganador de cada escenario) y D22: ¿cuántos de 3 gana tu ganador?",
        "Si la ventaja es menor de 0,2, pega el prompt de abogado del diablo en tu proyecto de ChatGPT.",
      ],
      copy: { label: "Copiar prompt de abogado del diablo", text: PROMPT_DEVIL },
    },
    {
      id: "asesor",
      title: "Prepara la reunión con la asesoría",
      minutes: 6,
      steps: [
        "Abre guion-reunion-asesoria.docx y adapta las 20 preguntas a tu país ganador (o genera las tuyas con el prompt de abajo).",
        "Añade al final cada fuente que quedó como «Pregunta para asesoría».",
        "Rellena el resumen de una página (última hoja del guion) y envíalo con el Dashboard 48 h antes.",
        "Pide a dos asesorías un presupuesto anual cerrado por escrito y llévalo a Supuestos.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Matriz para elegir el país de tu empresa: método, fórmulas y prompts",
  template: TEMPLATE,
  filename: "matriz-pais-empresa-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu país elegido con una matriz ponderada, el coste a 3 años, tres escenarios y cada dato con su fuente oficial.",
  template: "Hoja con fórmulas, prompts de investigación, 18 fuentes oficiales, rutas de constitución en 4 países y guion para la asesoría.",
  checklist: "Tres capas, pesos, fuentes con fecha, presupuestos reales, doble cumplimiento, coste, matriz, escenarios, banca y reunión.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Investigar países con fuentes oficiales citadas",
      pick: {
        name: "ChatGPT (investigación profunda + Proyectos)",
        signup: "https://auth.openai.com/create-account",
        why: "Investigación profunda que lee decenas de fuentes y cita cada una, dentro de un proyecto con tus instrucciones y tu hoja.",
        plan: "Gratis con investigación profunda limitada; Plus 23 €/mes en España con acceso completo (chatgpt.com/es-ES/pricing).",
      },
      reason:
        "Aquí importan tres cosas: que cite la fuente de cada dato, que respete unas reglas fijas (sin asesoramiento, marca «verificar») y que trabaje sobre tu hoja. ChatGPT reúne las tres: la investigación profunda devuelve un informe con citas, los Proyectos guardan las instrucciones y los archivos, y el plan gratuito ya incluye un cupo para probarlo.",
      alternatives: [
        {
          name: "Perplexity",
          signup: "https://www.perplexity.ai/pro",
          why: "La mejor para contrastar: cada frase con su enlace y búsqueda en tiempo real.",
          plan: "Gratis; Pro 20 USD/mes o 200 USD/año.",
        },
        {
          name: "Gemini (Deep Research)",
          signup: "https://gemini.google.com/app",
          why: "Deep Research que exporta el informe a Google Docs, junto a tu hoja de Sheets.",
          plan: "Gratis con uso limitado; Google AI Pro con acceso ampliado a Deep Research (precio en one.google.com).",
        },
      ],
    },
    {
      job: "Montar la matriz, el coste a 3 años y los escenarios",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Gratis, colaborativa con tu socia en tiempo real y con GOOGLEFINANCE para el tipo de cambio.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason:
        "La matriz se trabaja entre dos personas socias en países distintos: Sheets la comparte con un enlace, guarda el historial de versiones de cada cambio de peso y actualiza el USD/EUR con GOOGLEFINANCE. Abre el .xlsx del challenge sin perder fórmulas, validaciones ni gráficos.",
      alternatives: [
        {
          name: "Microsoft Excel para la web",
          signup: "https://excel.cloud.microsoft/",
          why: "Si tu asesoría trabaja en Excel: mismo archivo, sin conversión.",
          plan: "Gratis con cuenta Microsoft; Microsoft 365 de pago para la app de escritorio.",
        },
        {
          name: "Airtable",
          signup: "https://airtable.com/pricing",
          why: "Si quieres convertir las fuentes en una base con estados, vistas y formularios.",
          plan: "Gratis; Team 20 USD por usuario/mes en pago anual.",
        },
      ],
    },
    {
      job: "Cobrar en EUR y USD desde el primer cliente",
      pick: {
        name: "Wise Business",
        signup: "https://wise.com/register/?profileType=BUSINESS",
        why: "Datos de cuenta locales en varias divisas (IBAN en EUR, ACH/wire en USD) y cambio al tipo real.",
        plan: "Sin cuota mensual; comisión única de 60 € para activar la cuenta y los datos de cuenta (wise.com/es/pricing/business).",
      },
      reason:
        "El punto débil de la SL en el caso es cobrar en dólares. Wise lo resuelve para cualquiera de los cuatro países: tus clientes de EE. UU. pagan por ACH a unos datos de cuenta en USD, sin transferencia internacional, y no pagas cuota mensual. Revolut y Qonto son mejores como banco del día a día con tarjetas para el equipo, pero cobran cuota.",
      alternatives: [
        {
          name: "Revolut Business",
          signup: "https://business.revolut.com/signup",
          why: "Cuenta multidivisa con tarjetas para el equipo, control de gastos y pasarela de pago.",
          plan: "Basic desde 10 €/mes; Grow 35 €/mes; Scale 125 €/mes.",
          deal: { text: "Prueba gratuita de un mes en Basic, Grow o Scale (una por empresa).", url: "https://www.revolut.com/es-ES/legal/business-pm-trial-terms/" },
        },
        {
          name: "Qonto",
          signup: "https://welcome.qonto.com/signup/select-country",
          why: "Cuenta de empresa con conciliación y facturación integradas, cómoda para la gestoría.",
          plan: "Basic 9 €/mes, Smart 19 €/mes, Premium 39 €/mes (+ IVA, precio en pago anual).",
          deal: { text: "Un mes de prueba gratis en los tres planes.", url: "https://qonto.com/es/pricing" },
        },
      ],
    },
    {
      job: "Constituir la sociedad en el país ganador",
      pick: {
        name: "PAE electrónico + CIRCE (España, SL)",
        signup: "https://paeelectronico.es/es-es/CreaEmpresaPorTiMismo/Paginas/MapaTramitesPae.aspx",
        why: "La vía oficial y telemática: un solo formulario (DUE) envía los datos a notaría, registro y Hacienda.",
        plan: "El trámite es gratuito; pagas los aranceles de notaría y registro, reducidos con estatutos tipo (RD 421/2015), y el certificado de denominación.",
      },
      reason:
        "En el caso gana la SL, y para una SL el PAE electrónico con CIRCE es la vía más barata: con estatutos tipo los aranceles están limitados por norma y el DUE sustituye más de veinte formularios. Si en tu matriz gana otro país, cambia a su vía: Stripe Atlas para una LLC o e-Residency con Xolo para una OÜ.",
      alternatives: [
        {
          name: "Stripe Atlas (EE. UU., LLC o C corp en Delaware)",
          signup: "https://dashboard.stripe.com/register/atlas",
          why: "Constitución en Delaware, EIN y agente registrado el primer año, todo online.",
          plan: "500 USD una vez (incluye la tasa de Delaware y el 1.er año de agente); 100 USD/año de agente después.",
          deal: { text: "Incluye ofertas de socios por más de 200.000 USD y 2.500 USD en créditos de productos de Stripe (sujeto a condiciones).", url: "https://stripe.com/atlas/partners" },
        },
        {
          name: "Xolo Leap (Estonia, OÜ con e-Residency)",
          signup: "https://www.xolo.io/zz-en/pricing",
          why: "Registro de la OÜ, domicilio legal y contabilidad en un paquete para e-residents.",
          plan: "Starter 59 €/mes, Standard 99 €/mes, Pro 139 €/mes (+ IVA); aparte, e-Residency 150 € y registro 265 €.",
        },
      ],
    },
  ],
  files: [
    {
      file: "matriz-pais-nomada-code.xlsx",
      label: "Matriz de país con coste a 3 años (Excel / Google Sheets)",
      description:
        "Ocho pestañas: Instrucciones, Perfil, Supuestos, Coste3, Matriz, Escenarios, Fuentes y Dashboard. Celdas de entrada en amarillo con validación, SUMPRODUCT, RANK, SUMIF e INDEX/MATCH, formato condicional y gráficos. Viene con el caso Nómada Code: sustituye sus datos por los tuyos.",
    },
    {
      file: "prompts-investigacion-pais.md",
      label: "Instrucciones del proyecto de ChatGPT y 4 prompts",
      description:
        "Las reglas para el proyecto (sin asesoramiento, cada dato con fuente, marca «verificar»), el prompt de investigación profunda, el de notas listo para pegar en la matriz, el de abogado del diablo y el de preguntas para la asesoría.",
    },
    {
      file: "fuentes-oficiales.csv",
      label: "18 fuentes oficiales por país y criterio (CSV)",
      description:
        "BOE, Agencia Tributaria, PAE, Registro Mercantil Central, e-Residency, EMTA, Revenue, CRO, Delaware, IRS y SAT, con el dato que comprobar en cada una. Impórtalo en Sheets (Archivo → Importar) o úsalo junto a la pestaña Fuentes.",
    },
    {
      file: "rutas-constitucion-4-paises.pdf",
      label: "Rutas de constitución: SL, OÜ, Ltd y LLC (PDF)",
      description:
        "Para cada país: vía, pasos numerados, organismo, coste ilustrativo, el «ojo» que más pesa y las fuentes oficiales. Para la escena de constituir y para saber qué te espera después de decidir.",
    },
    {
      file: "guion-reunion-asesoria.docx",
      label: "Guion de reunión con la asesoría (Word)",
      description:
        "Qué enviar 48 h antes, agenda de 45 minutos, 20 preguntas en 6 bloques con hueco para la respuesta y el resumen de decisión de una página con el ejemplo rellenado.",
    },
  ],
  tricks: [
    {
      title: "Escribe la sede de dirección efectiva antes de mirar ningún país",
      body: "Quién decide, quién firma y desde dónde se gestiona la cuenta pesa más que el país del registro. Si la respuesta es «desde España», añade la asesoría española al coste de cada opción extranjera: es la fila que hace que Estonia o la LLC dejen de parecer gratis.",
    },
    {
      title: "Un proyecto de ChatGPT, no un chat suelto",
      body: "Crea el proyecto «País de la empresa», pega las instrucciones y sube la matriz. Cada chat nuevo (investigación, notas, abogado del diablo, preguntas) hereda las reglas y los archivos, y no repites el perfil cuatro veces.",
    },
    {
      title: "Revisa el plan de la investigación profunda antes de pulsar Iniciar",
      body: "Antes de empezar te enseña lo que va a buscar. Pídele que priorice dominios oficiales (boe.es, agenciatributaria.gob.es, e-resident.gov.ee, revenue.ie, corp.delaware.gov, irs.gov): gastas menos cupo y el informe sale con menos blogs.",
    },
    {
      title: "Contrasta con una segunda IA y marca sólo lo que coincide",
      body: "Pega el mismo prompt en Perplexity. Si las dos citan la misma fuente oficial con el mismo importe, márcalo como Verificado; si no coinciden, abre la fuente tú. Así se detecta que el impuesto anual de una LLC en Delaware ya no es de 300 USD sino de 400.",
    },
    {
      title: "GOOGLEFINANCE para el tipo de cambio",
      body: "En Google Sheets, cambia Supuestos!C15 por =GOOGLEFINANCE(\"CURRENCY:USDEUR\") y el coste de la LLC se actualiza solo. En Excel no existe: usa Datos → Monedas, o escribe el valor a mano con su fecha.",
    },
    {
      title: "Fórmulas en inglés, hoja en español",
      body: "Si pegas fórmulas de otro sitio en una hoja configurada en español, Sheets espera punto y coma y nombres en español (SUMAPRODUCTO, JERARQUIA). El .xlsx del challenge guarda las fórmulas en formato interno y Sheets o Excel las traducen solas al abrirlo.",
    },
    {
      title: "Pide los datos de cuenta en USD el mismo día que tengas el NIF",
      body: "En Wise Business, con la empresa verificada, añade la divisa USD y abre sus datos de cuenta. Ponlos en la primera factura a tus clientes de EE. UU.: pagan por ACH como a un proveedor local y te ahorras las comisiones de transferencia internacional.",
    },
    {
      title: "Si ganara la LLC, mira los créditos de Atlas antes de pagar herramientas",
      body: "Stripe Atlas incluye ofertas de socios y créditos de Stripe. Revisa su página de socios antes de contratar alojamiento, CRM o IA para la nueva sociedad: algunas ofertas sólo se pueden canjear durante un tiempo desde la constitución.",
    },
  ],
};
