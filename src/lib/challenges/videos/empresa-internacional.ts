import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 19 · Abre tu empresa internacional: elige el país adecuado
//
//  El caso que se construye en pantalla: «Nómada Code», una consultora de
//  software inventada con dos personas socias: una vive en Valencia y otra en Ciudad
//  de México, y sus clientes están en Europa y en Estados Unidos. Comparan
//  España, Estonia, Irlanda y EE. UU. (una LLC).
//
//  Herramientas: Google Sheets (la matriz de decisión) y ChatGPT (plan
//  gratuito) para investigar y preparar la reunión con la asesoría.
//
//  ⚠︎ No hay ni un tipo impositivo ni un coste real en pantalla: las
//  puntuaciones son las del caso inventado y se rotulan como ejemplo. El
//  método es el entregable; la decisión real se confirma con una asesoría.
//  La IA se usa para preparar preguntas y fuentes, no para decidir.
// ══════════════════════════════════════════════════════════

export const PERFIL_TEMPLATE = `Dónde vive cada persona socia:
Desde dónde se dirigirá la empresa (dónde se toman las decisiones):
Dónde están tus clientes y en qué moneda pagan:
Cómo vas a cobrar (transferencia, pasarela de pago, plataformas):
¿Vas a contratar personas? ¿Dónde?:
Presupuesto anual que aceptas para mantener la sociedad (gestoría, tasas, contabilidad):
Países candidatos (3–4):`;

export const PERFIL_EXAMPLE = `Personas socias: una en Valencia y otra en Ciudad de México
Dirección: decisiones a medias, en remoto
Clientes: Europa (EUR) y Estados Unidos (USD)
Cobros: transferencia y pasarela de pago
Contratación: dos contractors en Latinoamérica
Países candidatos: España, Estonia, Irlanda, EE. UU. (LLC)`;

export const CRITERIA = [
  { k: "Fiscalidad y doble imposición", w: 25 },
  { k: "Costes de constitución y mantenimiento", w: 15 },
  { k: "Estructura societaria", w: 15 },
  { k: "Banca y cobros", w: 20 },
  { k: "Cercanía a clientes y credibilidad", w: 15 },
  { k: "Gestión en remoto", w: 10 },
] as const;

export const PROMPT_RESEARCH = `Actúa como analista de expansión internacional. No me des asesoramiento legal ni fiscal:
quiero un resumen para preparar una reunión con una asesoría.

Compara estos países para abrir una sociedad: [países candidatos].
Perfil de la empresa: [pega tu perfil].

Para cada país y cada criterio —fiscalidad y doble imposición, costes de constitución y
mantenimiento anual, estructura societaria (personas socias no residentes, capital, administración),
banca y cobros, cercanía a clientes y credibilidad, gestión en remoto— dame:
1. Lo que hay que saber, en dos frases.
2. Qué depende de mi situación personal (dónde viven las personas socias, desde dónde se dirige la empresa).
3. La fuente oficial donde comprobarlo.

Si no estás seguro de un dato o puede haber cambiado, dilo explícitamente.
Devuélvelo en una tabla.`;

export const PROMPT_SCORES = `Con esa tabla, propón una puntuación de 1 a 5 para cada criterio y país, desde el punto de vista
de mi perfil. Justifica cada número en una línea y marca con (verificar) cada puntuación que
dependa de un dato que tengo que comprobar en una fuente oficial o con una asesoría.`;

export const PROMPT_ADVISER = `Prepara 10 preguntas para una asesoría internacional sobre abrir la sociedad en [país elegido].
Las personas socias viven en [países] y la empresa se dirige desde [lugar]. Los clientes están en [mercados].
Incluye preguntas sobre: dónde tributaría la sociedad según desde dónde se dirige, qué obligaciones
tiene cada persona socia en su país de residencia, banca y cobros, contabilidad y declaraciones anuales,
coste anual total de mantenerla y qué pasa si una persona socia cambia de país.`;

export const FORMULAS = `Hoja «Matriz» — filas 2 a 7: un criterio por fila
A Criterio · B Peso · C España · D Estonia · E Irlanda · F EE. UU.

B8  =SUMA(B2:B7)                          (tiene que dar 100)
C8  =SUMAPRODUCTO($B$2:$B$7;C2:C7)/100    (arrastra hacia la derecha hasta F8)
C9  =JERARQUIA.EQV(C8;$C$8:$F$8)          (puesto de cada país; según la versión, JERARQUIA)

Columna G (opcional): fuente oficial de cada dato y fecha de comprobación.
Formato condicional en C2:F7 → escala de colores, para ver la matriz de un vistazo.`;

export const TEMPLATE = `# Plantilla · Matriz para elegir el país de tu empresa (45 MIN CHALLENGE)

> Esto es un método para comparar y preparar preguntas, no asesoramiento legal ni fiscal.
> Las puntuaciones del ejemplo son de un caso inventado. Confirma la decisión con una
> asesoría que conozca tu país de residencia y el país donde abrirás la sociedad.

## 1. Tu perfil

${PERFIL_TEMPLATE}

## 2. Criterios y pesos (suman 100)

| Criterio | Peso del ejemplo | Tu peso |
|----------|------------------|---------|
${CRITERIA.map((c) => `| ${c.k} | ${c.w} | |`).join("\n")}

Recuerda: dónde vivís y desde dónde dirigís la empresa importa tanto como el país donde la registras.

## 3. Prompts para investigar (ChatGPT)

${PROMPT_RESEARCH}

---
${PROMPT_SCORES}

## 4. La matriz en Google Sheets

${FORMULAS}

## 5. Verificación

Para cada puntuación marcada (verificar):
- [ ] Fuente oficial consultada (registro mercantil, agencia tributaria, banco)
- [ ] Fecha de la consulta anotada
- [ ] Si no hay fuente clara: pregunta para la asesoría

## 6. Preguntas para la asesoría

${PROMPT_ADVISER}

## 7. Resumen de la decisión (una página)

- País elegido y forma societaria:
- Por qué (los dos criterios que más pesan):
- Riesgos y dudas abiertas:
- Coste anual estimado (de un presupuesto real):
- Próximo paso y fecha de la reunión con la asesoría:
`;

export const CHECKLIST = [
  { key: "perfil", label: "Perfil escrito", detail: "Dónde vive cada persona socia, desde dónde se dirige, clientes, cobros y contratación." },
  { key: "pesos", label: "Criterios con peso", detail: "Seis criterios con pesos que suman 100 y reflejan tus prioridades." },
  { key: "investigacion", label: "Investigación con fuentes", detail: "Tabla de ChatGPT con cada dato acompañado de una fuente oficial." },
  { key: "verificado", label: "Datos verificados", detail: "Cada puntuación marcada (verificar) comprobada en la fuente o convertida en pregunta." },
  { key: "matriz", label: "Matriz con fórmulas", detail: "SUMAPRODUCTO por país, suma de pesos = 100 y puesto de cada país." },
  { key: "sensibilidad", label: "Sensibilidad probada", detail: "Has cambiado dos pesos y sabes si el ganador aguanta." },
  { key: "asesoria", label: "Preguntas para la asesoría", detail: "Diez preguntas listas, incluida la de dónde tributaría la sociedad según desde dónde se dirige." },
  { key: "resumen", label: "Resumen de una página", detail: "País, motivos, riesgos, coste anual de un presupuesto real y fecha de la reunión." },
] as const;

export const VIDEO: VideoScript = {
  slug: "empresa-internacional",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a comparar países para abrir tu empresa, con método y no a ojo."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: una matriz de decisión con tus criterios y tus pesos."],
        [5500, "Cada país, puntuado de uno a cinco, y una nota final que se calcula sola."],
        [11000, "Y una lista de preguntas para llevar a tu asesoría."],
        [15500, "No es una recomendación de país: es la forma de llegar a la tuya."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos dos herramientas gratuitas."],
        [3500, "ChatGPT, para investigar rápido y preparar preguntas. Nunca para decidir por ti."],
        [9000, "Y Google Sheets, para la matriz y las cuentas."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, ten esto abierto."],
        [3000, "Tu cuenta de Google, para la hoja."],
        [6000, "ChatGPT; con la cuenta gratuita es suficiente."],
        [9500, "Y tres o cuatro países candidatos. Si dudas, incluye el tuyo."],
      ],
    },
    {
      id: "necesidades",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "necesidades",
      captions: [
        [0, "Nuestro caso es Nómada Code, una consultora de software inventada."],
        [5000, "Una de las personas socias vive en Valencia y la otra en Ciudad de México. Sus clientes, en Europa y Estados Unidos."],
        [11500, "Antes de mirar países, escribe tu perfil: dónde vivís, desde dónde decidís, cómo cobráis."],
        [17500, "Esto importa tanto como el país donde registras la empresa."],
        [20500, "Te toca: escribe tu perfil."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "criterios",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "criterios",
      captions: [
        [0, "Ahora, los criterios. Seis, con un peso cada uno."],
        [4000, "Fiscalidad, costes, estructura societaria, banca, cercanía a clientes y gestión en remoto."],
        [10500, "Los pesos suman cien y dicen qué te importa más."],
        [14500, "A Nómada Code le pesan la fiscalidad y poder cobrar sin problemas."],
        [18500, "Te toca: pon tus pesos."],
      ],
    },
    {
      id: "chatgpt-investiga",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Abrimos ChatGPT y le pegamos este prompt con nuestro perfil."],
        [5500, "Le pedimos un resumen por país y criterio. Y le decimos que no queremos asesoramiento."],
        [11500, "Lo más importante: que diga qué depende de nuestra situación y dónde comprobarlo."],
        [17500, "Y que avise cuando no esté seguro."],
        [21000, "Devuelve una tabla: nuestro punto de partida, no la respuesta."],
      ],
    },
    {
      id: "verificar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "investiga",
      captions: [
        [0, "La IA se equivoca y los datos cambian. Así que verificamos."],
        [4000, "Cada dato, con su fuente oficial: el registro, la agencia tributaria, el banco."],
        [9500, "Lo que no podemos comprobar se convierte en una pregunta para la asesoría."],
        [14500, "Y anotamos la fecha: lo que vale hoy puede no valer el año que viene."],
        [18500, "Te toca: investiga y verifica tus países."],
      ],
    },
    {
      id: "matriz",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pasamos a Google Sheets: la matriz."],
        [3500, "Criterios en filas, pesos en una columna y un país por columna."],
        [9000, "Puntuamos de uno a cinco con lo que hemos verificado."],
        [15000, "Con formato condicional, la matriz se lee de un vistazo."],
        [19500, "Las puntuaciones son las de nuestro caso inventado."],
      ],
    },
    {
      id: "sumaproducto",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "matriz",
      captions: [
        [0, "Ahora, la nota de cada país."],
        [3000, "SUMAPRODUCTO multiplica cada puntuación por su peso y lo suma."],
        [8500, "Lo arrastramos a la derecha y tenemos la nota de los cuatro."],
        [12500, "Sorpresa en el caso: gana España. A veces la respuesta es tu propio país."],
        [17500, "Te toca: monta tu matriz."],
      ],
    },
    {
      id: "sensibilidad",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "¿Y si cambian las prioridades?"],
        [3000, "Si los clientes de Estados Unidos fueran lo principal, subimos ese peso."],
        [8000, "Y la LLC empata con España."],
        [12000, "Si el ganador cambia con un pequeño ajuste, es que la decisión está ajustada: pregunta más."],
        [16500, "Si aguanta, tienes una decisión sólida."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Elegir país sólo por el impuesto que sale en un titular."],
        [8000, "Olvidar que dónde vives y desde dónde diriges también cuenta."],
        [12500, "Y no sumar la banca, la gestoría y el mantenimiento de cada año."],
        [17000, "Tu matriz ya tiene los tres en cuenta."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso con la IA: preparar la reunión con la asesoría."],
        [4000, "Le pedimos diez preguntas para nuestro país ganador y nuestro perfil."],
        [9500, "La primera, siempre: ¿dónde tributaría la sociedad si la dirigimos desde aquí?"],
        [15000, "Te toca: genera tus preguntas."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final: el resumen en una página."],
        [3500, "País y forma societaria. Los dos criterios que más pesan."],
        [8000, "Riesgos y dudas abiertas. El coste anual, de un presupuesto real."],
        [12500, "Y la fecha de la reunión con la asesoría."],
        [16000, "Con esto, llegas a la reunión sabiendo qué preguntar."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 17000,
      captions: [
        [0, "Ya está: tu matriz para elegir país, con fuentes y preguntas."],
        [5000, "Te llevas la plantilla, los tres prompts, las fórmulas y el checklist."],
        [10000, "Siguiente challenge: crea tu sistema de gestión de una empresa remota."],
        [14000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "necesidades",
      title: "Escribe tu perfil",
      minutes: 4,
      steps: [
        "Copia la plantilla y responde cada línea con una frase.",
        "Detalla bien dónde vive cada persona socia y desde dónde se toman las decisiones.",
        "Elige 3–4 países candidatos; incluye el tuyo.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "criterios",
      title: "Pon peso a tus criterios",
      minutes: 3,
      steps: [
        "Usa los seis criterios de la plantilla (o cambia alguno si no te aplica).",
        "Reparte 100 puntos según lo que más te importa.",
        "Si todos pesan lo mismo, no estás decidiendo: fuerza diferencias.",
      ],
      copy: { label: "Copiar criterios", text: CRITERIA.map((c) => `${c.k}\t${c.w}`).join("\n") },
    },
    {
      id: "investiga",
      title: "Investiga y verifica",
      minutes: 12,
      steps: [
        "Abre chatgpt.com, pega el prompt y añade tu perfil y tus países.",
        "Pide después las puntuaciones con el segundo prompt (está en la plantilla).",
        "Para cada dato marcado (verificar), busca la fuente oficial y anota la fecha.",
        "Lo que no puedas comprobar, apúntalo como pregunta para la asesoría.",
      ],
      copy: { label: "Copiar prompt de investigación", text: PROMPT_RESEARCH },
    },
    {
      id: "matriz",
      title: "Monta tu matriz",
      minutes: 8,
      steps: [
        "En sheets.new: criterios en A2:A7, pesos en B2:B7 y un país por columna desde C.",
        "Puntúa de 1 a 5 con lo que has verificado.",
        "En C8 escribe =SUMAPRODUCTO($B$2:$B$7;C2:C7)/100 y arrástralo a la derecha.",
        "Comprueba que =SUMA(B2:B7) da 100 y cambia dos pesos para ver si el ganador aguanta.",
      ],
      copy: { label: "Copiar fórmulas", text: FORMULAS },
    },
    {
      id: "asesor",
      title: "Prepara la reunión con la asesoría",
      minutes: 5,
      steps: [
        "Pega el prompt en ChatGPT con tu país ganador y tu perfil.",
        "Revisa las diez preguntas y añade las que salieron en la verificación.",
        "Rellena el resumen de una página y pide cita con una asesoría.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: TEMPLATE,
  filename: "plantilla-matriz-pais-empresa.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu matriz de decisión de país, con fuentes verificadas y las preguntas para tu asesoría.",
  template: "Perfil, seis criterios con peso, fórmulas de la matriz y los tres prompts para ChatGPT.",
  checklist: "Perfil, pesos, fuentes, verificación, matriz, sensibilidad, preguntas y resumen.",
};
