import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 22 · Tu sueldo objetivo y lo que te queda neto: empleado, EOR
//  o contractor. Remote Professional · versión PRO.
//
//  Caso que se construye en pantalla (INVENTADO): Noa Ribas, Senior Product
//  Designer en Valencia, recibe dos propuestas de «Brightloop» (empresa
//  inventada de EE. UU.): 52.000 € brutos al año como empleada vía EOR
//  (Deel) o 72.000 $ al año como contractor. Los números salen de
//  scripts/challenges/sueldo-neto-remoto/build.py, que es la misma hoja.
//
//  Datos públicos reales, comprobados el 4 dic. 2026 (cambian): Levels.fyi;
//  Orden PJC/297/2026 de cotización; cuotas RETA 2026; escala estatal del
//  IRPF (art. 63 LIRPF) y AEAT «Novedades normativa 2026»; calculadora de
//  Deel; tipos de referencia del BCE. Todo es informativo: el vídeo y los
//  archivos lo dicen y recomiendan consultar a un profesional.
// ══════════════════════════════════════════════════════════

/** Levels.fyi · Product Designer · España y EE. UU. · 4 dic. 2026. */
export const RANGO = { p25: 35680, p50: 49517, p75: 67651, p90: 83654, n: 47 } as const;
export const RANGO_US = { p25: 113000, p50: 170000, p75: 237000, p90: 338000, n: 1460 } as const;
export const CIFRA = { ancla: 68000, objetivo: 59000, minimo: 50000 } as const;

/** El cálculo del ejemplo (mismo resultado que la hoja). */
export const EMP = { bruto: 52000, ss: 3380, base: 46620, irpf: 11896.4, neto: 36723.6, deel: 35125.66 } as const;
export const EOR = { salario: 4333.33, empleador: 1460.17, fee: 554.68, indemnizacion: 397.22, total: 6745.4, anual: 80944.8 } as const;
export const AUT = { usd: 72000, eur: 66500.42, gastos: 3000, rc: 4921.28, tramo: 14, base: 1732.03, cuotaMes: 545.59, cuota: 6547.07, previo: 56953.34, dj: 3000, bi: 53953.34, irpf: 14609.74, neto: 42343.61, m130: 2847.67, aparta: 1763.07 } as const;
export const VENTANA = { suelo: 57314, techo: 80944.8, pide: 69000, pideUsd: 79000 } as const;
export const FX = { hoy: 1.0827, sep: 1.1652, eurHoy: 66500, eurSep: 61792 } as const;

export const IRPF_TRAMOS = [
  { desde: 0, hasta: 12450, tipo: 19 },
  { desde: 12450, hasta: 20200, tipo: 24 },
  { desde: 20200, hasta: 35200, tipo: 30 },
  { desde: 35200, hasta: 60000, tipo: 37 },
  { desde: 60000, hasta: 300000, tipo: 45 },
  { desde: 300000, hasta: 0, tipo: 47 },
] as const;

export const AVISO = "Informativo, no es asesoramiento fiscal ni legal. Las cifras cambian cada año y dependen de tu comunidad autónoma y tu situación: consulta a un profesional antes de decidir.";

export const SCRIPT_EN = `Based on the scope we've discussed and market data for senior product designers in Europe, I'm targeting 59,000 to 68,000 euros gross per year, depending on the full package.

As a contractor I cover my own social security, taxes and time off, so my annual rate for this scope is 79,000 dollars. If you'd rather hire me through an Employer of Record, my range is 59,000 to 68,000 euros gross per year.`;

export const QUESTIONS = `¿Me contratáis con entidad propia en España, vía EOR (¿cuál?) o como contractor?
¿La cifra es bruta anual? ¿En 12 o 14 pagas? ¿Incluye bonus o acciones?
¿En qué moneda se paga? ¿Quién asume las comisiones de cambio?
¿Revisión salarial anual? ¿Ajuste por inflación o tipo de cambio?
Si es contractor: ¿plazo de pago de las facturas? ¿Preaviso para terminar?`;

export const DEEL_STEPS = `deel.com/es/employee-cost-calculator/
País: España · Moneda: EUR · Salario bruto anual: [tu cifra]
Copia en la pestaña «Coste EOR»: salario mensual, costes del empleador, cuota de Deel e indemnización.`;

export const SUELDO_TEMPLATE = `# Tu sueldo objetivo y lo que te queda neto (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Noa Ribas, Senior Product Designer en Valencia, y la empresa «Brightloop».
${AVISO}

## 1. Rango de mercado (Levels.fyi · Product Designer · España · 4 dic. 2026)
p25 35.680 € · p50 49.517 € · p75 67.651 € · p90 83.654 € (47 salarios)
Mi rol: p25 ___ · p50 ___ · p75 ___ · p90 ___ (fuente y fecha: ___)

## 2. Mi cifra
Ancla (p75 redondeado al alza): ___  ·  Objetivo (entre p50 y p75): ___  ·  Mínimo (no se dice): ___
Ejemplo: 68.000 € · 59.000 € · 50.000 €

## 3. Neto como empleado/a (entidad o EOR)
Bruto ___ − Seguridad Social (6,50 %) ___ − IRPF ___ = Neto ___
Ejemplo: 52.000 − 3.380 − 11.896,40 = 36.723,60 € (Deel estima 35.125,66 €)

## 4. Lo que le cuestas a la empresa vía EOR
Ejemplo (calculadora de Deel): 4.333,33 + 1.460,17 + 554,68 + 397,22 = 6.745,40 €/mes = 80.944,80 €/año

## 5. Neto como contractor (autónomo/a en estimación directa simplificada)
Facturación ___ − gastos ___ − cuota RETA ___ − IRPF ___ = Neto ___
Ejemplo: 72.000 $ = 66.500 € − 3.000 − 6.547,07 (tramo 14) − 14.609,74 = 42.343,61 €

## 6. Ventana de negociación como contractor
Suelo (igualas el neto de empleado): ___ · Techo (coste EOR para la empresa): ___
Ejemplo: ≈ 57.300 € · 80.945 € → pide 69.000 € o 79.000 $ con un 5 % de colchón de divisa

## 7. Lo que digo
${SCRIPT_EN}

## 8. Lo que pregunto
${QUESTIONS}
`;

export const VIDEO: VideoScript = {
  slug: "sueldo-neto-remoto",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy calculas tu sueldo objetivo y lo que te queda neto como empleado, vía EOR o como contractor."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Tu rango de mercado con datos públicos y tres cifras: ancla, objetivo y mínimo."],
        [6000, "La misma oferta, en neto, como empleado vía EOR y como contractor, lado a lado."],
        [11500, "Tu ventana de negociación: el suelo que iguala tu neto y el techo que le costarías a la empresa."],
        [17000, "Y la frase exacta que dices, en euros o en dólares, con colchón de divisa. Todo informativo: consulta a un profesional."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Tres trabajos y, para cada uno, tres opciones comparadas."],
        [4000, "Tu rango: Levels.fyi, Glassdoor o Indeed. Gana Levels.fyi, por los percentiles."],
        [10000, "El coste vía EOR: Deel, Remote u Oyster. Gana la calculadora de Deel: desglosa cuota e indemnización."],
        [16500, "Y el tipo de cambio: Wise, el Banco Central Europeo o XE. Wise enseña el tipo medio del mercado y su comisión."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas cuatro pestañas. Ninguna pide registro."],
        [3500, "Levels.fyi, en tu rol y tu país."],
        [7000, "La calculadora de coste de Deel, en español."],
        [10500, "El simulador de cuotas de autónomo de la Seguridad Social."],
        [14500, "Y el conversor de Wise, de dólares a euros."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "El kit son seis archivos."],
        [3500, "La hoja: rango, nómina, coste EOR, autónomo, comparativa, divisa y otro país."],
        [9000, "Las tablas fiscales de 2026, cada cifra con su fuente. El guion para decir tu número."],
        [14500, "El checklist del contractor, un registro de datos salariales y el gráfico comparativo."],
      ],
    },
    {
      id: "caso",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Nuestro caso es inventado: Noa Ribas, Senior Product Designer en Valencia."],
        [5000, "Brightloop, también inventada, le ofrece dos caminos."],
        [9500, "Cincuenta y dos mil euros brutos al año como empleada, vía un EOR."],
        [14000, "O setenta y dos mil dólares al año como contractor."],
        [18000, "¿Cuál le deja más? ¿Y cuánto debería pedir? Vamos a calcularlo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "rango",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "rango",
      captions: [
        [0, "Primero, tu rango de mercado. Levels.fyi, Product Designer, España."],
        [5000, "Percentil veinticinco, treinta y cinco mil. Mediana, cuarenta y nueve mil quinientos. Setenta y cinco, sesenta y siete mil seiscientos."],
        [12000, "La hoja saca tres cifras. Ancla, el p75 redondeado: sesenta y ocho mil."],
        [16500, "Objetivo, entre la mediana y el p75: cincuenta y nueve mil. Y tu mínimo: cincuenta mil, que no se dice."],
        [21500, "Te toca: pon los percentiles de tu rol y saca tus tres cifras."],
      ],
    },
    {
      id: "brutos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La regla de oro: di siempre brutos anuales y la moneda."],
        [4500, "Cincuenta y dos mil euros en catorce pagas son tres mil setecientos catorce al mes. En doce, cuatro mil trescientos treinta y tres."],
        [11000, "Si dices un neto mensual, la empresa entiende bruto. Y te paga mucho menos de lo que creías."],
        [16500, "En Estados Unidos se habla en anual. Habla tú también en anual."],
      ],
    },
    {
      id: "nomina",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, el neto como empleada. La EOR es tu empleador legal en España: nómina española."],
        [5500, "Seguridad Social de la trabajadora en 2026: cuatro setenta, uno cincuenta y cinco, cero diez y el MEI, cero quince."],
        [12000, "Seis cincuenta en total. Sobre cincuenta y dos mil, tres mil trescientos ochenta euros."],
        [17000, "La joya: la base máxima es de cinco mil ciento uno euros al mes. Por encima, tu cotización deja de crecer."],
        [22000, "Restamos además dos mil euros de otros gastos. Base para el IRPF: cuarenta y seis mil seiscientos veinte."],
      ],
    },
    {
      id: "irpf",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "empleado",
      captions: [
        [0, "El IRPF va por tramos. Cada tramo solo grava lo que cae dentro de él."],
        [5500, "Diecinueve por ciento hasta doce mil cuatrocientos cincuenta. Veinticuatro, treinta, treinta y siete."],
        [11500, "Menos el mínimo personal, cinco mil quinientos cincuenta. IRPF: once mil ochocientos noventa y seis."],
        [16500, "Neto: treinta y seis mil setecientos veinticuatro. La calculadora de Deel dice treinta y cinco mil ciento veintiséis."],
        [21500, "Diferencias así son normales: comunidad, deducciones y supuestos. Te toca: calcula tu neto de empleado."],
      ],
    },
    {
      id: "deel-calc",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "¿Cuánto le cuestas a la empresa? Abrimos la calculadora de Deel, España, cincuenta y dos mil euros."],
        [6000, "Salario, cuatro mil trescientos treinta y tres al mes. Costes del empleador, mil cuatrocientos sesenta."],
        [12000, "La cuota de Deel, quinientos cincuenta y cinco. Y una provisión de indemnización, trescientos noventa y siete."],
        [17500, "Total: seis mil setecientos cuarenta y cinco euros al mes. Ochenta mil novecientos cuarenta y cinco al año."],
        [22000, "Por cada cien euros que paga la empresa, a Noa le llegan cuarenta y cinco."],
      ],
    },
    {
      id: "coste-empresa",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "eor",
      captions: [
        [0, "Míralo como una barra. Esto es lo que paga la empresa."],
        [4500, "Gris: la cuota de Deel, la indemnización y las cotizaciones de la empresa."],
        [9500, "Naranja: tu Seguridad Social y tu IRPF. Verde: tu neto."],
        [14500, "Ese ochenta mil novecientos es tu techo si te proponen ser contractor. Te toca: saca tu coste en Deel."],
      ],
    },
    {
      id: "autonomo-cuota",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Segundo camino: contractor. En España, eso es darte de alta como autónoma."],
        [5000, "Setenta y dos mil dólares al tipo del Banco Central Europeo: sesenta y seis mil quinientos euros."],
        [10500, "Menos tres mil de gastos y un siete por ciento genérico: cuatro mil novecientos veintiuno al mes de rendimiento."],
        [16500, "Tramo catorce. Base mínima, mil setecientos treinta y dos. Cuota: quinientos cuarenta y seis euros al mes."],
        [21500, "Si es tu primera alta, tarifa plana: ochenta euros al mes el primer año."],
      ],
    },
    {
      id: "autonomo-irpf",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora su IRPF. Ingresos menos gastos menos la cuota: cincuenta y seis mil novecientos cincuenta y tres."],
        [6000, "La joya de 2026: gastos de difícil justificación al diez por ciento, con tope de tres mil euros. Antes era el cinco y dos mil."],
        [12500, "Base: cincuenta y tres mil novecientos cincuenta y tres. IRPF: catorce mil seiscientos diez."],
        [17500, "Neto: cuarenta y dos mil trescientos cuarenta y cuatro. Cinco mil seiscientos más que como empleada."],
        [22000, "Pero nadie le retiene nada. Cada trimestre, el modelo 130. Aparta mil setecientos sesenta y tres euros al mes."],
      ],
    },
    {
      id: "factura",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "autonomo",
      captions: [
        [0, "La factura a una empresa de Estados Unidos va sin IVA: servicio no sujeto. Tu gestoría te dice la referencia legal."],
        [6500, "Si el cliente es una empresa de la Unión Europea: sin IVA, inversión del sujeto pasivo, y alta en el ROI."],
        [12500, "Sin retención de IRPF. Por eso el modelo 130 es cosa tuya."],
        [16500, "Te toca: calcula tu neto como contractor con tu facturación y tus gastos."],
      ],
    },
    {
      id: "comparativa",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Lado a lado. Empleada vía EOR: treinta y seis mil setecientos veinticuatro netos."],
        [5000, "Contractor: cuarenta y dos mil trescientos cuarenta y cuatro. Gana el contractor, en el neto."],
        [10000, "Pero mira lo que no sale en el neto. Treinta días de vacaciones pagadas, paro e indemnización."],
        [16000, "Y la base por la que cotizas: cuatro mil trescientos treinta y tres al mes contra mil setecientos treinta y dos."],
        [21000, "Tu baja y tu pensión se calculan sobre esa base. Puedes elegir una más alta dentro de tu tramo."],
      ],
    },
    {
      id: "ventana",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La joya de este challenge: tu ventana de negociación como contractor."],
        [4500, "Suelo: la facturación que iguala tu neto de empleada. Unos cincuenta y siete mil trescientos euros."],
        [10000, "Techo: lo que le costarías a la empresa vía EOR. Ochenta mil novecientos cuarenta y cinco."],
        [15000, "Los setenta y dos mil dólares de Brightloop caen en medio. Hay margen."],
        [19500, "Noa pide el punto medio: sesenta y nueve mil euros. Y la empresa aún se ahorra casi doce mil."],
      ],
    },
    {
      id: "divisa",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "cifra",
      captions: [
        [0, "Si te pagan en dólares, el tipo de cambio también negocia."],
        [4500, "Setenta y dos mil dólares eran sesenta y un mil setecientos noventa y dos euros el nueve de septiembre."],
        [10000, "Y sesenta y seis mil quinientos el tres de diciembre. Cuatro mil setecientos de diferencia, sin tocar el contrato."],
        [15000, "Por eso, o pides euros, o añades un colchón. Sesenta y nueve mil euros más un cinco por ciento: setenta y nueve mil dólares."],
        [20000, "Te toca: escribe tu cifra, en euros y en dólares, y ensaya la frase."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "otro-pais",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "¿Vives en otro país? La pestaña Otro país es una columna adaptable."],
        [4500, "Pones su cotización, sus tramos oficiales y su mínimo exento, con la fuente y la fecha."],
        [10000, "Y contrastas con la calculadora de Deel para ese país."],
        [15000, "Un mismo bruto deja netos muy distintos según el país. Compara netos, nunca brutos."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que cuestan dinero."],
        [3500, "Decir un neto mensual. Arreglo: brutos anuales y la moneda."],
        [8500, "Aceptar la misma cifra como contractor. Arreglo: tu suelo, que paga tu cuota y lo que pierdes."],
        [13500, "Olvidar el tipo de cambio. Arreglo: euros, o un colchón."],
        [19000, "Dar tu mínimo como extremo bajo del rango. Arreglo: objetivo abajo, ancla arriba."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. Tu rango, con fuente, fecha y número de datos."],
        [5000, "Tu neto como empleado y como contractor, en la misma hoja."],
        [9500, "Tu suelo y tu techo. Y tu frase, en euros y en dólares."],
        [14000, "Recuerda: es informativo. Antes de firmar, revísalo con un profesional. Te toca: repasa la lista."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: sabes cuánto pedir, en qué moneda y cuánto te queda en cada camino."],
        [5500, "Te llevas la hoja, las tablas con fuentes, el guion, el checklist, el registro y el gráfico."],
        [11000, "Siguiente challenge: lee treinta ofertas con IA y descubre las cinco skills que te faltan."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "rango",
      title: "Saca tu rango y tus tres cifras",
      minutes: 5,
      steps: [
        "levels.fyi/t/product-designer/locations/spain: cambia rol y país en la URL por los tuyos. Apunta p25, p50, p75, p90 y el número de salarios.",
        "Contrasta en Glassdoor (glassdoor.es/Sueldos) e Indeed Salarios y apúntalo todo en registro-datos-salariales.csv con fecha.",
        "Abre sueldo-neto-remoto.xlsx › Rango y escribe tus percentiles (C5:C8). La hoja calcula ancla, objetivo y mínimo.",
        "Si tu seniority o especialidad lo justifica, ajusta el porcentaje en C15. Tu mínimo no se dice nunca.",
      ],
      files: ["registro-datos-salariales.csv"],
    },
    {
      id: "empleado",
      title: "Calcula tu neto como empleado/a",
      minutes: 5,
      steps: [
        "Pestaña Supuestos: cambia la escala autonómica (D22:D27) por la de tu comunidad (manual de Renta de la AEAT). Si no, deja la de referencia.",
        "Añade tus mínimos por descendientes o ascendientes a C15 si te corresponden.",
        "Pestaña Empleado: escribe el bruto anual de tu oferta (C5) y las pagas (C6).",
        "Contrasta con la calculadora de Deel y escribe su neto en C19. Una diferencia de 1.000–2.000 € es normal.",
      ],
      files: ["tablas-fiscales-2026-fuentes.md"],
    },
    {
      id: "eor",
      title: "Saca lo que le cuestas a la empresa",
      minutes: 4,
      steps: [
        "deel.com/es/employee-cost-calculator/ › País: España · Moneda: EUR · tu bruto anual.",
        "Copia el desglose mensual en la pestaña «Coste EOR»: salario, costes del empleador, cuota de Deel e indemnización.",
        "Contrasta con remote.com/employee-cost-calculator: la cuota de cada EOR cambia, la cotización no.",
        "Apunta el total anual (D10): es tu techo si te proponen ser contractor.",
      ],
      copy: { label: "Copiar pasos de la calculadora", text: DEEL_STEPS },
    },
    {
      id: "autonomo",
      title: "Calcula tu neto como contractor",
      minutes: 6,
      steps: [
        "Pestaña Autónomo: tu facturación anual (C5), la moneda (C6) y tus gastos de la actividad (C9). ¿Primera alta? Tarifa plana = Sí (C10).",
        "Comprueba tu tramo y tu cuota en el simulador RETA de la Seguridad Social (portal.seg-social.gob.es).",
        "Mira «Aparta cada mes» (C24): esa cantidad va a una cuenta aparte el día que cobras.",
        "Lee checklist-contractor-espana.md: alta 036, ROI si el cliente es de la UE, factura sin IVA, modelos 130, 303 y 349.",
      ],
    },
    {
      id: "cifra",
      title: "Escribe tu cifra y ensaya la frase",
      minutes: 7,
      steps: [
        "Pestaña Comparativa: apunta tu suelo (C22) y tu techo (C23). Tu cifra de contractor va entre los dos.",
        "Pestaña Divisa: actualiza el tipo del BCE (Supuestos › C55) o mira el de wise.com/es/currency-converter/usd-to-eur-rate, y elige tu colchón (C57).",
        "Escribe tus dos frases (empleado y contractor) con el guion de abajo y guion-cifra-salarial.docx.",
        "Ensáyalas en voz alta tres veces. Y apunta las cinco preguntas de la sección 4 del guion para tu próxima llamada.",
      ],
      copy: { label: "Copiar guion (inglés)", text: SCRIPT_EN },
    },
    {
      id: "revisa",
      title: "Repasa y guarda tus números",
      minutes: 3,
      steps: [
        "Comprueba que en tu hoja están: rango con fuente y fecha, neto de empleado, coste EOR, neto de contractor, suelo, techo y tu cifra.",
        "Abre comparativa-neto.png como referencia y rehaz la tuya con tus números si la vas a enseñar a tu gestoría.",
        "Antes de firmar nada: lleva la hoja a un profesional (gestoría o asesoría fiscal).",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Sueldo objetivo y neto: rango, EOR, contractor y tu cifra",
  template: SUELDO_TEMPLATE,
  filename: "sueldo-objetivo-y-neto.md",
  checklist: [
    { key: "rango", label: "Rango de mercado", detail: "p25, p50, p75 y p90 de tu rol y país, con fuente, fecha y número de datos, contrastado en dos fuentes." },
    { key: "cifras", label: "Ancla, objetivo y mínimo", detail: "Tres cifras decididas antes de la llamada; el mínimo no se dice." },
    { key: "anual", label: "Brutos anuales", detail: "Tu cifra en bruto anual y con moneda; sabes si son 12 o 14 pagas." },
    { key: "empleado", label: "Neto como empleado/a", detail: "Seguridad Social, IRPF con la escala de tu comunidad y neto, contrastado con Deel." },
    { key: "eor", label: "Coste EOR", detail: "Desglose de la calculadora de Deel (o de tu EOR) y coste total anual para la empresa." },
    { key: "autonomo", label: "Neto como contractor", detail: "Tramo y cuota RETA, gastos de difícil justificación 2026 e IRPF; cuánto apartas cada mes." },
    { key: "ventana", label: "Suelo y techo", detail: "Facturación que iguala tu neto de empleado y coste EOR de la empresa; tu cifra entre los dos." },
    { key: "divisa", label: "Divisa", detail: "Tu cifra en euros y en dólares con colchón, o contrato en euros." },
    { key: "frase", label: "Tu frase", detail: "Frases de empleado y de contractor ensayadas y las cinco preguntas para la llamada." },
    { key: "profesional", label: "Revisión profesional", detail: "Antes de firmar, la hoja revisada por una gestoría o asesoría fiscal." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu rango de mercado con ancla y mínimo, tu neto real como empleado vía EOR y como contractor, y la cifra exacta que vas a decir.",
  template: "Hoja con nómina, coste EOR, autónomo, comparativa, divisa y otro país; tablas fiscales con fuentes, guion de cifra, checklist y gráfico.",
  checklist: "Rango, tres cifras, brutos anuales, neto de empleado, coste EOR, neto de contractor, suelo y techo, divisa y tu frase.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Fijar tu rango de mercado con datos públicos",
      pick: {
        name: "Levels.fyi",
        signup: "https://www.levels.fyi/t/product-designer/locations/spain",
        why: "Percentiles p25–p90 de compensación total por rol y país, con el número de salarios detrás y la fecha de actualización.",
        plan: "Gratis para consultar.",
      },
      reason: "Para fijar ancla, objetivo y mínimo necesitas percentiles y saber cuántos datos los sostienen: Levels.fyi da las dos cosas en una URL por rol y país. Glassdoor sirve para ver una empresa concreta e Indeed para roles fuera de tecnología; úsalos para contrastar.",
      alternatives: [
        {
          name: "Glassdoor",
          signup: "https://www.glassdoor.es/Sueldos/index.htm",
          why: "Sueldos por empresa y puesto, con opiniones de empleados.",
          plan: "Gratis; para ver más datos pide aportar un sueldo o una opinión.",
        },
        {
          name: "Indeed Salarios",
          signup: "https://es.indeed.com/career/salaries",
          why: "Sueldo medio por puesto y ciudad calculado con ofertas publicadas.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Saber cuánto le cuestas a la empresa vía EOR",
      pick: {
        name: "Calculadora de coste de Deel",
        signup: "https://www.deel.com/es/employee-cost-calculator/",
        why: "Desglosa por país el salario, los costes del empleador, la cuota de Deel y la provisión de indemnización: tu techo si te proponen ser contractor.",
        plan: "Calculadora gratuita. Deel EOR desde 599 $/empleado/mes; Contractor desde 49 $/mes (precios publicados).",
      },
      reason: "Para negociar como contractor necesitas el coste total que tendría la empresa contigo en nómina, cuota del EOR incluida. La calculadora de Deel lo da con cuota e indemnización separadas. La de Remote es igual de rápida y sirve para contrastar; la de Oyster cubre los mismos países.",
      alternatives: [
        {
          name: "Calculadora de Remote",
          signup: "https://remote.com/employee-cost-calculator",
          why: "Coste estimado por país con las cotizaciones obligatorias; desglose ampliado con registro.",
          plan: "Gratis. Remote EOR desde 599 $/mes con pago anual.",
        },
        {
          name: "Calculadora de Oyster",
          signup: "https://www.oysterhr.com/employment-cost-calculator",
          why: "Desglose de impuestos y cotizaciones por país, estado o provincia.",
          plan: "Gratis. Precio de EOR bajo demanda.",
        },
      ],
    },
    {
      job: "Pasar tu cifra a dólares (o a euros) sin perder margen",
      pick: {
        name: "Wise · conversor de divisas",
        signup: "https://wise.com/es/currency-converter/usd-to-eur-rate",
        why: "Enseña el tipo medio del mercado y, si envías o recibes, su comisión antes de confirmar.",
        plan: "Conversor gratis. Cuenta gratuita; cada conversión paga su comisión publicada.",
      },
      reason: "Para fijar tu cifra necesitas el tipo medio del mercado, no el de tu banco, y saber qué te va a costar convertir: Wise enseña las dos cosas. El tipo de referencia del BCE es el oficial para la hoja y XE da el histórico para ver cuánto se mueve.",
      alternatives: [
        {
          name: "BCE · tipos de referencia",
          signup: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
          why: "Tipo oficial EUR/USD de cada día laborable, con gráfico histórico.",
          plan: "Gratis.",
        },
        {
          name: "XE",
          signup: "https://www.xe.com/currencyconverter/",
          why: "Conversor y gráficos históricos para ver la volatilidad de un par.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    { file: "sueldo-neto-remoto.xlsx", label: "Hoja de sueldo y neto (Excel / Google Sheets)", description: "Nueve pestañas: Instrucciones, Supuestos 2026 con fuentes, Rango (ancla, objetivo y mínimo), Empleado (Seguridad Social e IRPF por tramos), Coste EOR, Autónomo (tramo RETA, difícil justificación, IRPF y modelo 130), Comparativa con suelo y techo, Divisa y Otro país." },
    { file: "tablas-fiscales-2026-fuentes.md", label: "Tablas fiscales 2026 con fuentes", description: "Cada cifra con su fuente y fecha: cotización 2026, escala del IRPF, mínimo personal, tramos RETA, difícil justificación 2026, precios y calculadoras de EOR y tipos del BCE." },
    { file: "guion-cifra-salarial.docx", label: "Guion para decir tu cifra", description: "Reglas de tu número, respuestas a «What are your salary expectations?» en inglés y español, frase de contractor, preguntas sobre EOR, pagas y moneda, y errores que cuestan dinero." },
    { file: "checklist-contractor-espana.md", label: "Checklist del contractor en España", description: "Antes de firmar, alta (036, ROI, RETA y tarifa plana), facturas a clientes de fuera y de dentro de la UE, y obligaciones trimestrales y anuales." },
    { file: "registro-datos-salariales.csv", label: "Registro de datos salariales", description: "Plantilla para apuntar cada dato de sueldo con fuente, URL, fecha, percentil y número de datos detrás." },
    { file: "comparativa-neto.png", label: "Gráfico comparativo del ejemplo", description: "A dónde va cada euro: empleada vía EOR frente a contractor, con suelo y techo (caso inventado)." },
  ],
  tricks: [
    { title: "Tu ventana de negociación tiene suelo y techo", body: "Suelo: la facturación con la que, como contractor, igualas tu neto de empleado (en el ejemplo, unos 57.300 €). Techo: lo que le costarías a la empresa vía EOR, cuota incluida (80.944,80 €/año para 52.000 € brutos según la calculadora de Deel). Pide entre los dos: la empresa sigue ahorrando." },
    { title: "Por encima de 61.214 € la cotización deja de crecer", body: "La base máxima de 2026 es 5.101,20 €/mes. Por encima, tu 6,50 % no sube (salvo la pequeña cuota de solidaridad). Por eso el coste del empleador baja en porcentaje en sueldos altos: Deel calcula alrededor de un 21 % sobre 100.000 $ en España, frente al 33,7 % sobre 52.000 €." },
    { title: "2026: difícil justificación al 10 % y hasta 3.000 €", body: "En estimación directa simplificada, la AEAT recoge para 2026 un 10 % del rendimiento neto en provisiones y gastos de difícil justificación, con límite de 3.000 € (antes, 5 % y 2.000 €). En el ejemplo son 3.000 € menos de base, unos 1.110 € menos de IRPF." },
    { title: "Cotizas por tu base, no por tu factura", body: "Como autónoma en el tramo 14, Noa cotiza por 1.732,03 €/mes; como empleada, por 4.333 €/mes. Tu baja y tu pensión se calculan sobre esa base. Dentro de tu tramo puedes elegir una base más alta: más cuota, más protección." },
    { title: "Sin retención, aparta antes de gastar", body: "Una empresa extranjera no te retiene IRPF. Pagas a cuenta cada trimestre con el modelo 130 (20 % del rendimiento neto) y la cuota del RETA cada mes. En el ejemplo, 1.763 €/mes que no son tuyos aunque lleguen a tu cuenta: transfiérelos a otra cuenta el día que cobras." },
    { title: "El dólar se mueve un 7 % en tres meses", body: "Con los tipos del BCE, 72.000 $ eran 61.792 € el 9 sep. 2026 (1,1652) y 66.500 € el 3 dic. 2026 (1,0827). Si cobras en dólares, pide euros o añade un colchón (la hoja usa un 5 % que eliges tú) y revisa tu tarifa cada año." },
    { title: "Di brutos anuales, nunca netos mensuales", body: "52.000 € brutos son 3.714 €/mes en 14 pagas o 4.333 €/mes en 12, y unos 3.060 € netos al mes. Si dices «quiero 3.000 al mes», la empresa entiende brutos y te ofrece menos de lo que creías. En EE. UU. se habla siempre en anual." },
    { title: "Factura sin IVA, pero con la referencia correcta", body: "A una empresa fuera de la UE, el servicio no está sujeto a IVA español; a una empresa de la UE con IVA válido (compruébalo en VIES), inversión del sujeto pasivo, alta en el ROI y modelo 349. Tu gestoría te dice qué frase legal poner en la factura." },
  ],
};
