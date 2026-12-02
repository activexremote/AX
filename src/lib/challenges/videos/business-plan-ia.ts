import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 05 · Construye tu Business Plan con IA en 45 minutos
//
//  El caso que se construye en pantalla: «Pista», clases de inglés
//  profesional en directo, por videollamada y en grupos de seis, para
//  equipos que trabajan en remoto. Es inventado a propósito —no es un
//  cliente ni una marca real— y todas sus cifras (precio, costes, altas,
//  mercado) son supuestos del propio ejemplo, no datos de ningún mercado.
//
//  Herramientas, por orden: Claude (plan gratuito en claude.ai) para
//  redactar el plan y criticarlo, y Google Sheets para los números con
//  fórmulas de verdad. Las dos son gratuitas.
//
//  Las fórmulas están escritas para Google Sheets con configuración
//  regional de España: nombres de función en español y «;» como separador.
// ══════════════════════════════════════════════════════════

// ── El modelo del ejemplo (lo usa también la animación) ───
export const PISTA = {
  precio: 79,
  costeProfesor: 20,
  comision: 0.03,
  fijos: 2300,
  caja: 10000,
  personasMes1: 12,
} as const;

export const SCENARIOS = [
  { key: "pesimista", label: "Pesimista", altas: 6, bajas: 0.08 },
  { key: "base", label: "Base", altas: 10, bajas: 0.05 },
  { key: "optimista", label: "Optimista", altas: 14, bajas: 0.04 },
] as const;

export type ForecastRow = {
  mes: number;
  personas: number;
  ingresos: number;
  variables: number;
  fijos: number;
  resultado: number;
  caja: number;
};

/** La misma cuenta que hace la hoja (REDONDEAR redondea medio hacia arriba, como Math.round con positivos). */
export function forecast(altas: number, bajas: number): ForecastRow[] {
  const out: ForecastRow[] = [];
  let personas: number = PISTA.personasMes1;
  let caja: number = PISTA.caja;
  for (let mes = 1; mes <= 12; mes++) {
    if (mes > 1) personas = Math.round(personas * (1 - bajas) + altas);
    const ingresos = personas * PISTA.precio;
    const variables = personas * (PISTA.costeProfesor + PISTA.precio * PISTA.comision);
    const resultado = ingresos - variables - PISTA.fijos;
    caja += resultado;
    out.push({ mes, personas, ingresos, variables, fijos: PISTA.fijos, resultado, caja });
  }
  return out;
}

export function kpis(rows: ForecastRow[]) {
  const be = rows.find((r) => r.resultado >= 0);
  return {
    equilibrio: be ? be.mes : null,
    cajaMinima: Math.min(...rows.map((r) => r.caja)),
    ingresosAno: rows.reduce((a, r) => a + r.ingresos, 0),
  };
}

// ── Brief ─────────────────────────────────────────────────
export const BRIEF_TEMPLATE = `Negocio en una frase:
Quién paga:
Qué problema le resuelves:
Cómo lo resuelves:
Precio y forma de cobro:
Costes que ya conoces:
Dinero con el que empiezas:
Objetivo a 12 meses:`;

export const BRIEF_EXAMPLE = `Negocio en una frase: clases de inglés profesional en directo para equipos remotos
Quién paga: empresas de 20 a 200 personas que trabajan en remoto
Qué problema le resuelves: sus equipos pierden reuniones y clientes por el inglés
Cómo lo resuelves: grupos de 6, 4 clases al mes por videollamada, sobre casos reales
Precio y forma de cobro: 79 € por persona y mes, suscripción mensual
Costes que ya conoces: profesorado freelance, software, marketing y mi sueldo
Dinero con el que empiezas: 10.000 €
Objetivo a 12 meses: cubrir costes y pagarme un sueldo`;

// ── Prompts ───────────────────────────────────────────────
export const PROMPT_PLAN = `Actúa como analista de negocio con experiencia en empresas pequeñas.
Con el brief de abajo, redacta un plan de negocio breve con estas secciones:
1. Resumen (3 frases)
2. Problema
3. Cliente: quién paga y quién usa
4. Solución y por qué es distinta
5. Mercado: TAM, SAM y SOM
6. Modelo de ingresos
7. Estructura de costes (fijos y variables)
8. Riesgos principales

Reglas:
- Cada cifra que no esté en el brief es un SUPUESTO: márcala como [SUPUESTO] y di cómo comprobarla.
- No inventes fuentes, estudios ni estadísticas. Si no sabes un dato, dilo.
- Calcula el SOM de abajo arriba (clientes que puedo conseguir de verdad), no como un porcentaje del mercado.
- Escribe claro, sin jerga, en frases cortas.

BRIEF:
[pega aquí tu brief]`;

export const PROMPT_FORECAST = `Con el plan anterior, prepara los supuestos de una previsión a 12 meses.
Dame una tabla con tres columnas: Supuesto · Valor · De dónde sale.
Incluye: precio, coste variable por cliente, comisión de cobro, altas nuevas al mes,
bajas mensuales (%), costes fijos al mes, caja inicial y clientes el mes 1.
Sé conservador: si dudas entre dos valores, elige el peor.
Después dime qué filas debería tener la hoja (clientes, ingresos, costes variables,
costes fijos, resultado, caja acumulada) y cómo se calcula cada una.`;

export const PROMPT_REVIEW = `Ahora haz de inversor escéptico.
Revisa el plan y los supuestos, y dime las 5 hipótesis más débiles,
ordenadas de más a menos peligrosa. Para cada una:
- por qué es débil,
- qué pasa con los números si sale peor,
- y una forma barata de comprobarla esta semana.`;

export const PROMPT_SUMMARY = `Escribe el resumen ejecutivo del plan en una sola página.
Estructura: el problema, la solución, el cliente, el modelo de ingresos,
los números clave y lo que necesito ahora.
Usa EXACTAMENTE estas cifras de mi hoja de cálculo y no añadas otras:
- Mes de equilibrio (escenario base): [ ]
- Caja mínima: [ ]
- Ingresos del año 1: [ ]
- Escenario pesimista: equilibrio en el mes [ ], caja mínima [ ]`;

// ── Google Sheets ─────────────────────────────────────────
export const SHEET_SUPUESTOS = `Hoja «Supuestos» (columna A: nombre · B: en uso · C: pesimista · D: base · E: optimista · F: de dónde sale)
A2 Precio por persona y mes         B2 79
A3 Coste de profesorado por persona B3 20
A4 Comisión de cobro                B4 3 %
A5 Altas nuevas al mes              B5 =ELEGIR($B$11; C5; D5; E5)   C5 6    D5 10   E5 14
A6 Bajas mensuales                  B6 =ELEGIR($B$11; C6; D6; E6)   C6 8 %  D6 5 %  E6 4 %
A7 Costes fijos al mes              B7 2300
A8 Caja inicial                     B8 10000
A9 Personas el mes 1                B9 12
A11 Escenario (1 pesimista, 2 base, 3 optimista)   B11 2
(Mientras no tengas escenarios, escribe en B5 y B6 el valor base directamente.)`;

export const SHEET_PREVISION = `Hoja «Previsión» (fila 1: Mes 1 … Mes 12 en B1:M1)
A2 Personas          B2 =Supuestos!B9
                     C2 =REDONDEAR(B2*(1-Supuestos!$B$6)+Supuestos!$B$5; 0)   → arrastra hasta M2
A3 Ingresos          B3 =B2*Supuestos!$B$2
A4 Costes variables  B4 =B2*(Supuestos!$B$3+Supuestos!$B$2*Supuestos!$B$4)
A5 Costes fijos      B5 =Supuestos!$B$7
A6 Resultado         B6 =B3-B4-B5
A7 Caja acumulada    B7 =Supuestos!$B$8+B6
                     C7 =B7+C6                                                 → arrastra hasta M7
A8 ¿En positivo?     B8 =SI(B6>=0; 1; 0)
(Filas 3 a 6 y 8: escribe la fórmula en B y arrastra hasta M.)

A10 Mes de equilibrio  B10 =COINCIDIR(1; B8:M8; 0)
A11 Caja mínima        B11 =MIN(B7:M7)
A12 Ingresos año 1     B12 =SUMA(B3:M3)

Si tu hoja usa nombres de función en inglés: ELEGIR = CHOOSE, REDONDEAR = ROUND,
SI = IF, COINCIDIR = MATCH, SUMA = SUM. Con configuración regional de EE. UU.,
el separador es la coma en lugar del punto y coma.`;

export const PLAN_TEMPLATE = `# Plantilla · Business Plan con IA (45 MIN CHALLENGE)

## 0. Brief de contexto (8 líneas)
${BRIEF_TEMPLATE}

## 1. El documento del plan (8 secciones)
1. Resumen: 3 frases. Qué haces, para quién y por qué ahora.
2. Problema: lo que le pasa a quien paga, con sus palabras.
3. Cliente: quién paga y quién usa (a veces no son la misma persona).
4. Solución: qué haces y en qué es distinta de la alternativa actual.
5. Mercado:
   - TAM: todo el mercado posible. [SUPUESTO + cómo comprobarlo]
   - SAM: la parte a la que llegas con tu canal y tu idioma. [SUPUESTO]
   - SOM: lo que puedes conseguir en 12 meses, calculado de abajo arriba
     (altas al mes, bajas y precio), no como «el 1 % del mercado».
6. Modelo de ingresos: precio, cómo cobras, cada cuánto.
7. Costes: fijos (cada mes, vendas o no) y variables (por cliente).
8. Riesgos: las 3–5 hipótesis que, si fallan, rompen el plan.

## 2. La hoja de cálculo (Google Sheets)
${SHEET_SUPUESTOS}

${SHEET_PREVISION}

## 3. Los tres escenarios
- Pesimista: menos altas y más bajas. ¿Te llega la caja?
- Base: tus supuestos conservadores.
- Optimista: sólo para saber cuánto margen tienes, no para decidir.
Cambia B11 (1, 2 o 3) y anota el mes de equilibrio y la caja mínima de cada uno.

## 4. Resumen ejecutivo (1 página)
El problema · La solución · El cliente · El modelo de ingresos ·
Los números clave (de la hoja, no de la IA) · Lo que necesitas ahora.

## Prompts
${PROMPT_PLAN}

---
${PROMPT_FORECAST}

---
${PROMPT_REVIEW}

---
${PROMPT_SUMMARY}
`;

export const CHECKLIST = [
  { key: "brief", label: "Brief de contexto", detail: "Las 8 líneas rellenas con datos tuyos: precio, costes que ya conoces y caja inicial." },
  { key: "secciones", label: "Plan con 8 secciones", detail: "Resumen, problema, cliente, solución, mercado, ingresos, costes y riesgos, revisado y en tu documento." },
  { key: "supuestos", label: "Supuestos marcados", detail: "Cada cifra que no sale de ti lleva su etiqueta de supuesto y una forma de comprobarla." },
  { key: "som", label: "SOM de abajo arriba", detail: "Calculado con altas al mes, bajas y precio, y coherente con la hoja." },
  { key: "formulas", label: "Hoja con fórmulas", detail: "Cambias un supuesto y se recalcula todo: ningún número de la previsión está escrito a mano." },
  { key: "costes", label: "Costes completos", detail: "Comisiones de cobro, tu sueldo y los costes fijos incluidos; precios sin IVA y anotado." },
  { key: "escenarios", label: "Tres escenarios", detail: "Mes de equilibrio y caja mínima del pesimista, el base y el optimista; la caja no baja de cero en el pesimista." },
  { key: "resumen", label: "Resumen ejecutivo", detail: "Una página con las cifras copiadas de la hoja, lista para enseñar a un socio o a un banco." },
] as const;

export const VIDEO: VideoScript = {
  slug: "business-plan-ia",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a tener tu plan de negocio, con números que se sostienen."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Este es el resultado: un plan de negocio de ocho secciones…"],
        [5000, "…y una hoja de cálculo con la previsión de doce meses."],
        [10000, "Ingresos, costes, resultado y caja, mes a mes."],
        [14500, "Y lo que de verdad importa: cuándo cubres costes y cuánto dinero necesitas."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 14000,
      captions: [
        [0, "Usaremos dos herramientas, las dos gratuitas."],
        [3800, "Claude, para redactar el plan y para criticarlo."],
        [8000, "Y Google Sheets, para los números, con fórmulas de verdad."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 13000,
      captions: [
        [0, "Antes de empezar, ten esto abierto."],
        [3000, "Una cuenta gratuita en claude.ai."],
        [6500, "Tu cuenta de Google, para Sheets."],
        [9500, "Y un documento en blanco donde irás pegando el plan."],
      ],
    },
    {
      id: "brief",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "brief",
      captions: [
        [0, "Lo primero es tu contexto, en ocho líneas."],
        [4500, "Nuestro ejemplo es inventado: Pista, clases de inglés en directo para equipos remotos."],
        [11000, "Fíjate en que hay números: precio, costes que ya conoces y la caja con la que empiezas."],
        [17500, "Sin eso, la IA rellena los huecos a su manera."],
        [21000, "Te toca: escribe tu brief."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "claude-plan",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "Abrimos Claude y pegamos el brief con este prompt."],
        [5500, "Le pedimos ocho secciones, de la idea a los riesgos."],
        [11500, "Y una regla clave: cada cifra que no hayas dado tú, marcada como supuesto."],
        [18500, "Claude escribe el plan, sección a sección."],
        [24500, "Lo que ves en ámbar son hipótesis. Todavía no son datos."],
      ],
    },
    {
      id: "claude-mercado",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "plan",
      captions: [
        [0, "Vamos al mercado: TAM, SAM y SOM."],
        [4000, "El TAM es todo el mercado posible. El SAM, la parte a la que llegas."],
        [9500, "Estas cifras son hipótesis de la IA: compruébalas antes de usarlas."],
        [14500, "Y el SOM no es «el uno por ciento». Sale de abajo arriba: cuántas personas puedes captar de verdad."],
        [21000, "Te toca: genera tu plan y revisa el mercado."],
      ],
    },
    {
      id: "claude-numeros",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Ahora le pedimos los supuestos de la previsión."],
        [4500, "Precio, coste por cliente, comisiones, altas, bajas y costes fijos."],
        [10500, "La columna que más importa es la última: de dónde sale cada número."],
        [15500, "Y le pedimos que sea conservador. Si duda, el peor valor."],
      ],
    },
    {
      id: "sheets-supuestos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pasamos a Google Sheets. Hoja nueva, y una pestaña que se llama Supuestos."],
        [5500, "Un supuesto por fila: el nombre en la columna A y el valor en la B."],
        [12000, "Todo lo que puede cambiar vive aquí, y sólo aquí."],
        [17000, "Así, mañana cambias el precio en una celda y el plan entero se actualiza."],
      ],
    },
    {
      id: "sheets-prevision",
      chapter: "workshop",
      ms: 30000,
      checkpoint: "prevision",
      captions: [
        [0, "Segunda pestaña: Previsión. Doce meses en columnas."],
        [4500, "Personas: las del mes anterior, menos las bajas, más las altas."],
        [10500, "Escribimos la fórmula una vez y la arrastramos hasta el mes doce."],
        [15500, "Ingresos, costes variables, fijos, resultado y caja acumulada."],
        [21000, "Y la pregunta clave: el primer mes en positivo. En el ejemplo, el mes cinco."],
        [26000, "Te toca: monta tu previsión con fórmulas."],
      ],
    },
    {
      id: "sheets-escenarios",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "escenarios",
      captions: [
        [0, "Un plan con un solo escenario es una apuesta. Hagamos tres."],
        [4500, "Las altas y las bajas cambian según el escenario: uno, dos o tres."],
        [10000, "En el pesimista, el equilibrio llega en el mes nueve."],
        [14000, "Y la caja aguanta: nunca baja de unos 3.900 euros. Eso es lo que te deja dormir."],
        [20500, "Te toca: crea tus tres escenarios."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "revision",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Ahora usamos la IA al revés: para que critique el plan."],
        [4500, "Le pedimos que haga de inversor escéptico."],
        [9000, "Y nos devuelve las hipótesis más débiles, de más a menos peligrosa."],
        [14500, "Con una forma barata de comprobar cada una esta misma semana."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3000, "Un crecimiento en palo de hockey, sin bajas y sin techo."],
        [7500, "Olvidar las comisiones, los impuestos o tu propio sueldo."],
        [11500, "Calcular el mercado sólo de arriba abajo."],
        [15000, "Y dar por buenos datos que la IA se ha inventado."],
        [18500, "Te toca: pide la crítica y corrige tu plan."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "resumen",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "resumen",
      captions: [
        [0, "Último paso: el resumen ejecutivo, en una página."],
        [4500, "Las cifras no las escribe la IA: las copiamos de la hoja."],
        [10500, "Mes de equilibrio, caja mínima e ingresos del primer año."],
        [15000, "Es la página que enseñarás a un socio, a un banco o a ti dentro de seis meses."],
        [19000, "Te toca: escribe tu resumen."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu plan de negocio, con su previsión y sus tres escenarios."],
        [5500, "Te llevas la plantilla, las fórmulas, los prompts y el checklist."],
        [11000, "Siguiente challenge: cuánto cuesta realmente contratar un equipo remoto."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "brief",
      title: "Escribe tu brief de contexto",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las ocho líneas con tu negocio.",
        "Pon números donde los tengas: precio, costes que ya conoces y caja inicial.",
        "Si una línea no te sale, déjala marcada: es la primera hipótesis que tendrás que comprobar.",
      ],
      copy: { label: "Copiar plantilla del brief", text: BRIEF_TEMPLATE },
    },
    {
      id: "plan",
      title: "Genera el plan y revisa el mercado",
      minutes: 6,
      steps: [
        "Abre claude.ai con tu cuenta gratuita y empieza un chat nuevo.",
        "Pega el prompt con tu brief al final y envíalo.",
        "Revisa cada [SUPUESTO]: anota cuáles puedes comprobar y cómo.",
        "Comprueba que el SOM está calculado de abajo arriba. Si no, pídeselo así.",
        "Copia el plan a tu documento.",
      ],
      copy: { label: "Copiar prompt del plan", text: PROMPT_PLAN },
    },
    {
      id: "prevision",
      title: "Monta tu previsión en Google Sheets",
      minutes: 9,
      steps: [
        "En el mismo chat, pide los supuestos con el prompt de previsión.",
        "Crea una hoja en sheets.new y comprueba la configuración regional (Archivo → Configuración).",
        "Pestaña «Supuestos»: un supuesto por fila, nombre en A y valor en B.",
        "Pestaña «Previsión»: escribe las fórmulas del mes 1 y del mes 2 y arrástralas hasta el mes 12.",
        "Añade las filas de mes de equilibrio, caja mínima e ingresos del año 1.",
      ],
      copy: { label: "Copiar prompt y fórmulas", text: `${PROMPT_FORECAST}\n\n---\n${SHEET_SUPUESTOS}\n\n${SHEET_PREVISION}` },
    },
    {
      id: "escenarios",
      title: "Crea tus tres escenarios",
      minutes: 4,
      steps: [
        "En Supuestos, añade las columnas Pesimista, Base y Optimista para altas y bajas.",
        "En la columna B, usa ELEGIR con la celda del escenario (B11).",
        "Cambia B11 a 1, 2 y 3 y anota el mes de equilibrio y la caja mínima de cada uno.",
        "Si en el pesimista la caja baja de cero, ya sabes cuánto dinero te falta.",
      ],
      copy: { label: "Copiar fórmula de escenario", text: "=ELEGIR($B$11; C5; D5; E5)" },
    },
    {
      id: "revisa",
      title: "Pide la crítica y corrige",
      minutes: 3,
      steps: [
        "En el mismo chat de Claude, pega el prompt de inversor escéptico.",
        "Elige las dos hipótesis más peligrosas y anota cómo las comprobarás esta semana.",
        "Revisa la hoja: comisiones, tu sueldo e impuestos incluidos, y crecimiento con bajas.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVIEW },
    },
    {
      id: "resumen",
      title: "Escribe tu resumen ejecutivo",
      minutes: 4,
      steps: [
        "Copia de la hoja el mes de equilibrio, la caja mínima y los ingresos del año 1.",
        "Rellena los huecos del prompt con esas cifras y pídele a Claude el resumen.",
        "Revisa que no haya cifras que no estén en tu hoja y pégalo al principio del plan.",
      ],
      copy: { label: "Copiar prompt del resumen", text: PROMPT_SUMMARY },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: PLAN_TEMPLATE,
  filename: "plantilla-business-plan-ia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu plan de negocio de 8 secciones con previsión a 12 meses y tres escenarios.",
  template: "Estructura del plan + hoja de supuestos y previsión con fórmulas + los prompts.",
  checklist: "Supuestos marcados, SOM de abajo arriba, fórmulas, costes completos, escenarios y resumen.",
};
