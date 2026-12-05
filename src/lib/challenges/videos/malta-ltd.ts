import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 69 · Malta: Ltd y el sistema de devoluciones que baja el tipo
//  efectivo cerca del 5 %. Línea GLOBAL.
//
//  Caso INVENTADO: Andrés Quiroga, consultor de marketing de resultados con
//  clientes en la UE, el Reino Unido y EE. UU., que hoy vive en Madrid y se
//  plantea vivir en Malta. Estructura ficticia: «Quiroga Growth Ltd»
//  (sociedad operativa) propiedad de «Quiroga Holdings Ltd» (holding).
//  Beneficio previsto: 200.000 € al año.
//
//  Datos comprobados el 4–5 dic. 2026:
//  · Malta Business Registry (mbr.mt/fees): registro electrónico por BAROS,
//    100 € hasta 1.500 € de capital autorizado. Constituciones sólo por BAROS
//    desde el 1-3-2025. Capital mínimo de una Ltd privada: 1.164,69 € con al
//    menos el 20 % desembolsado (vivid.money, que cita la ley de sociedades;
//    confírmalo con el CSP). Declaración anual: 85 € en el tramo más bajo
//    (proveedores; confírmalo en MBR).
//  · Impuesto de sociedades del 35 % con imputación total; devolución de 6/7
//    a la persona socia sobre beneficios comerciales → 5 % efectivo (KPMG,
//    «Malta tax system»; Ley del Impuesto sobre la Renta, art. 48).
//  · Opción de impuesto final del 15 % sin imputación ni devolución (LN 188
//    de 2025), con permanencia mínima de 5 años (Deloitte, KPMG, EY Malta).
//  · Exención de auditoría sólo para sociedades muy pequeñas (Companies Act
//    art. 185(2); LN 139 de 2025 para fines fiscales; KPMG Malta, ago. 2025).
//  · Binderr / GCS Malta (binderr.com): constitución desde 1.299 €; estructura
//    holding + operativa desde 1.750 € + IVA; tarifas anuales publicadas.
//  · Orden HFP/115/2023 (consolidada a 27-06-2026): Malta NO está en la lista
//    española de jurisdicciones no cooperativas.
//
//  No es asesoramiento legal ni fiscal. Los descargables se generan con
//  scripts/challenges/malta-ltd/build.py: si cambias una cifra aquí, cámbiala
//  allí.
// ══════════════════════════════════════════════════════════

export const CASE = {
  persona: "Andrés Quiroga",
  trade: "Quiroga Growth Ltd",
  hold: "Quiroga Holdings Ltd",
  profit: 200000,
  cit: 0.35,
  refund: 6 / 7,
  fitwi: 0.15,
} as const;

export const TAX = (() => {
  const paid = CASE.profit * CASE.cit;
  const refund = paid * CASE.refund;
  return { paid, refund, net: paid - refund, fitwi: CASE.profit * CASE.fitwi, divNet: CASE.profit - paid, holdCash: CASE.profit - paid + refund };
})();

/** Costes anuales por sociedad (EUR sin IVA). Igual que la pestaña Costes. */
export const COSTS: { trade: [string, number][]; hold: [string, number][]; once: [string, number][] } = {
  once: [
    ["Constitución de holding + operativa (Binderr / GCS Malta, desde)", 1750],
    ["Alta de IVA de la operativa (desde)", 300],
  ],
  trade: [
    ["Domicilio social", 900],
    ["Secretaría", 900],
    ["Cumplimiento y archivo societario", 600],
    ["Contabilidad y estados financieros", 1500],
    ["Auditoría (hasta ≈ 3.000 € según Binderr)", 3000],
    ["Declaración del impuesto", 500],
    ["Declaración anual: 85 € de tasa + 200 € de preparación", 285],
    ["Revolut Business Basic: 12 × 10 €", 120],
  ],
  hold: [
    ["Domicilio social", 900],
    ["Secretaría", 900],
    ["Cumplimiento y archivo societario", 600],
    ["Contabilidad y estados financieros", 1500],
    ["Auditoría o revisión (ilustrativo)", 1000],
    ["Declaración del impuesto", 500],
    ["Declaración anual: 85 € de tasa + 200 € de preparación", 285],
    ["Revolut Business Basic: 12 × 10 €", 120],
    ["Reclamación de la devolución (ilustrativo)", 500],
  ],
};

export const total = (rows: readonly (readonly [string, number])[]) => rows.reduce((a, r) => a + r[1], 0);
export const YEARLY = total(COSTS.trade) + total(COSTS.hold);
export const YEAR1 = YEARLY + total(COSTS.once);

/** Tres escenarios del caso: impuesto en Malta + coste de estructura. */
export const SCENARIOS = [
  { k: "35 % + devolución 6/7 (holding)", tax: TAX.net, cost: YEARLY },
  { k: "Impuesto final del 15 %", tax: TAX.fitwi, cost: total(COSTS.trade) },
  { k: "35 % sin reclamar devolución", tax: TAX.paid, cost: total(COSTS.trade) },
] as const;

/** Beneficio a partir del cual la holding con devolución gana al 15 % final. */
export const BREAKEVEN = Math.round(total(COSTS.hold) / (CASE.fitwi - CASE.cit * (1 - CASE.refund)));

export const PERFIL_TEMPLATE = `Actividad y clientes (países y moneda):
Beneficio previsto del año 1:
Dónde vives hoy y dónde vivirás (fechas):
Quién dirigirá cada sociedad y desde dónde firmará:
¿Domicilio de origen en Malta? (si no, non-dom):
¿Necesitas la holding? (sí / no / no lo sé):
Presupuesto anual máximo para mantener la estructura:
Bancos o cuentas de pago que ya usas:
Fecha objetivo para facturar con la Ltd:`;

export const PERFIL_EXAMPLE = `Actividad: consultoría de marketing de resultados B2B (caso inventado)
Clientes: 50 % UE (EUR) · 30 % Reino Unido (GBP) · 20 % EE. UU. (USD)
Beneficio previsto: 200.000 €
Hoy: Madrid · desde el 1-02-2027: La Valeta
Dirección: Andrés administra las dos sociedades desde Malta
Domicilio de origen: Argentina → non-dom en Malta
Holding: sí (devolución de 6/7 a la holding)
Presupuesto anual: 16.000 €
Facturar con la Ltd: 1-04-2027`;

export const PROMPT_REVIEW = `Actúa como revisor de documentos societarios. No das asesoramiento legal: señalas dudas para un abogado maltés.
Te paso [memorandum and articles / acta / contrato con el CSP] de una Ltd maltesa (Companies Act, Cap. 386).
1. Resume en 10 líneas: capital autorizado y emitido, % desembolsado, clases de acciones, administración, secretaría, firma.
2. Comprueba que las acciones dan derecho a dividendos y a las devoluciones fiscales a la persona socia registrada.
3. Marca lo que no encaje con: holding maltesa como socia única, administrador residente en Malta, servicios de marketing.
4. Termina con 8 preguntas para el abogado o el CSP.
Cita el artículo o la cláusula de cada observación.`;

export const PROMPT_NUMBERS = `Con estos datos de mi estructura en Malta: beneficio [x] €, coste anual de la operativa [y] €, de la holding [z] €.
Compara tres escenarios: 35 % con devolución de 6/7 a la holding, impuesto final del 15 % y 35 % sin devolución.
Para cada uno: impuesto en Malta, coste de estructura, total y caja disponible en la holding o en la operativa.
Calcula el beneficio a partir del cual compensa la holding. Señala qué depende de mi residencia personal
(dividendos de la holding a mí) y conviértelo en preguntas para mi asesor. No inventes tipos: usa sólo los que te doy.`;

export const PROMPT_ADVISER = `Prepara 20 preguntas para dos asesores fiscales colegiados: uno en España y otro en Malta.
Perfil: [pega tu perfil]. Estructura: Ltd operativa maltesa propiedad de una holding maltesa; beneficio previsto [x] €.
Agrupa en: 1) mi residencia fiscal (salida de España, convenio España–Malta);
2) sede de dirección efectiva de las dos sociedades (art. 8 LIS) y transparencia fiscal internacional (art. 100 LIS);
3) devolución de 6/7: requisitos, plazo y quién la cobra; 4) impuesto final del 15 %: plazo de elección y permanencia;
5) cómo tributo yo al recibir dividendos de la holding (non-dom, remesas); 6) IVA de servicios B2B y B2C;
7) auditoría y sustancia; 8) coste anual cerrado por escrito de las dos sociedades.
Ordénalas por riesgo. No respondas tú: sólo las preguntas.`;

export const TEMPLATE = `# Malta: Ltd y el sistema de devoluciones · 45 MIN CHALLENGE

> Información general comprobada el 4–5 dic. 2026 en fuentes oficiales (mbr.mt, MTCA, boe.es) y en la web
> de proveedores. **No es asesoramiento legal ni fiscal.** El caso (Andrés Quiroga, Quiroga Growth Ltd y
> Quiroga Holdings Ltd) es inventado. Confírmalo con un asesor fiscal colegiado en España y otro en Malta.

Descargables: hoja-costes-devoluciones-malta.xlsx · guia-senior-malta-ltd.docx · documentos-modelo-malta.zip ·
calendario-obligaciones-malta.ics · calendario-obligaciones-malta.csv · prompts-malta-ltd.md

## 1. Antes de nada: ¿sigues viviendo en España?
Si diriges desde España, las sociedades pueden ser residentes en España (art. 8 Ley 27/2014). Con un tipo efectivo del 5 %,
muy por debajo del 75 % del impuesto español, y sin medios propios, se aplicaría la transparencia fiscal internacional
(art. 100 LIS). Malta no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, consolidada a
27-06-2026) e intercambia información por CRS.

## 2. Cómo funciona
1. La Ltd paga el 35 % sobre su beneficio.
2. Reparte dividendo con crédito de imputación por el impuesto pagado.
3. La persona socia registrada (aquí, la holding) reclama la devolución: 6/7 del impuesto en beneficios comerciales
   (5/7 en intereses y cánones pasivos; 2/3 si se pidió alivio por doble imposición).
4. Resultado sobre beneficios comerciales: 35 % − 30 % = 5 % efectivo en Malta.
5. Alternativa desde 2025: impuesto final del 15 % sin devolución (LN 188/2025), con permanencia de 5 años.

## 3. Números del caso (ilustrativos)
Beneficio 200.000 € → impuesto 35 %: 70.000 € → devolución 6/7: 60.000 € → impuesto neto 10.000 € (5 %).
Estructura de dos sociedades: ${YEARLY.toLocaleString("es-ES")} €/año. Impuesto final del 15 %: 30.000 € con una sola sociedad.
Punto de equilibrio holding vs 15 %: ≈ ${BREAKEVEN.toLocaleString("es-ES")} € de beneficio.

## 4. Constituir
Capital mínimo 1.164,69 € con al menos el 20 % desembolsado (≈ 233 €) · registro electrónico por BAROS: 100 € hasta 1.500 € de
capital autorizado · secretaría obligatoria · domicilio en Malta · titulares reales · número fiscal automático · IVA si toca.

## 5. Costes (sin IVA)
Año 1: ${YEAR1.toLocaleString("es-ES")} € · Años siguientes: ${YEARLY.toLocaleString("es-ES")} €/año (las dos sociedades).

## 6. Prompts
\`\`\`
${PROMPT_REVIEW}
\`\`\`

\`\`\`
${PROMPT_NUMBERS}
\`\`\`

\`\`\`
${PROMPT_ADVISER}
\`\`\`
`;

export const CHECKLIST = [
  { key: "espana", label: "Residencia decidida", detail: "Fecha de salida de España y desde dónde se dirigen las dos sociedades, revisado con un asesor español." },
  { key: "estructura", label: "Estructura elegida", detail: "35 % con devolución y holding, o impuesto final del 15 %: con los números de tu beneficio." },
  { key: "csp", label: "CSP contratado", detail: "Presupuesto escrito con alta, domicilio, secretaría, contabilidad, auditoría y reclamación de devoluciones." },
  { key: "docs", label: "Diligencia debida lista", detail: "Pasaporte y domicilio legitimados y apostillados, referencia bancaria, CV y origen de fondos." },
  { key: "capital", label: "Capital desembolsado", detail: "Al menos el 20 % del capital (≈ 233 € por sociedad en el mínimo) y justificante." },
  { key: "registro", label: "Sociedades registradas", detail: "Memorandum and articles por BAROS; certificado de las dos sociedades." },
  { key: "fiscal", label: "Alta fiscal", detail: "Número fiscal, IVA si facturas en Malta o a la UE, y la holding registrada como socia para las devoluciones." },
  { key: "banca", label: "Banca operativa", detail: "Cuenta de pago abierta y solicitud en un banco local con el dosier de sustancia." },
  { key: "calendario", label: "Calendario cargado", detail: "Declaración anual, cuentas, impuesto, pagos a cuenta y reclamación de la devolución." },
  { key: "asesores", label: "Dos asesores consultados", detail: "Preguntas enviadas a un asesor colegiado en España y otro en Malta; coste anual cerrado por escrito." },
] as const;

export const VIDEO: VideoScript = {
  slug: "malta-ltd",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3600, "Hoy entiendes la Ltd de Malta y su sistema de devoluciones con números reales, y decides si te compensa."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Esto es lo que te llevas."],
        [3500, "Una hoja que compara tres escenarios: 35 % con devolución, impuesto final del 15 % y sin devolución."],
        [9500, "El coste real de mantener dos sociedades, el punto de equilibrio y el cronograma día a día."],
        [15500, "Y la guía senior, los documentos modelo, el calendario y las preguntas para tus asesores."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para constituir y mantener la estructura comparamos tres proveedores."],
        [5000, "Binderr con GCS Malta publica precios: holding y operativa desde 1.750 euros, y cada servicio anual."],
        [11500, "Icon Partners publica paquetes desde 3.460 euros en oferta. KPMG Malta, presupuesto a medida."],
        [18000, "Elegimos Binderr: es el único que publica también el coste anual. Y en Malta lo caro es mantener."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas pestañas antes de empezar."],
        [3500, "El Malta Business Registry, con su tabla de tasas y el portal BAROS."],
        [8000, "La MTCA, la agencia tributaria maltesa: antes se llamaba CFR."],
        [12500, "Revolut Business, para cobrar mientras el banco local decide."],
        [16500, "Y en España: la sede del Ministerio de Justicia para apostillar y el BOE con el convenio España–Malta."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3000, "La hoja de costes y devoluciones, con siete pestañas y fórmulas."],
        [7000, "La guía senior en Word y la carpeta de documentos modelo."],
        [11500, "El calendario en .ics y en CSV, y los prompts para revisar y preguntar."],
      ],
    },
    {
      id: "caso",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "perfil",
      captions: [
        [0, "Nuestro caso es inventado: Andrés Quiroga, consultor de marketing de resultados."],
        [5000, "Vive en Madrid y trabaja para clientes de la UE, el Reino Unido y Estados Unidos."],
        [10500, "Beneficio previsto: 200.000 euros. Se plantea vivir en Malta desde febrero de 2027."],
        [16000, "Te toca: escribe tu perfil."],
      ],
    },
    {
      id: "capas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Antes de Malta, la pregunta de siempre: ¿desde dónde diriges?"],
        [4500, "Si vives en España y diriges desde aquí, las sociedades pueden ser residentes en España: artículo 8 de la Ley del Impuesto sobre Sociedades."],
        [12000, "Y con un 5 % efectivo, muy por debajo del español, sin medios propios entra la transparencia fiscal internacional."],
        [18500, "Malta es para quien vive allí o fuera de España. Si no, para aquí."],
      ],
    },
    {
      id: "sistema",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "El sistema maltés en una frase: la sociedad paga el 35 % y la persona socia recupera casi todo."],
        [5500, "Se llama imputación total: el impuesto de la sociedad viaja con el dividendo como un crédito."],
        [11500, "Al repartir, la persona socia registrada pide la devolución."],
        [16500, "Sobre beneficios comerciales, seis séptimos. Por eso el tipo efectivo baja cerca del 5 %."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "devolucion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Hagamos las cuentas de Andrés en la pestaña Devolución."],
        [4000, "Beneficio de la operativa: 200.000 euros. Impuesto al 35 %: 70.000."],
        [9500, "Reparte 130.000 euros a la holding, con el crédito de los 70.000."],
        [14500, "La holding reclama 6/7: 60.000 euros de vuelta. Impuesto neto en Malta: 10.000, un 5 %."],
        [20500, "Ojo: primero pagas el 35 % y después recuperas. Planifica la caja."],
      ],
    },
    {
      id: "holding",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿Por qué casi siempre hay una holding?"],
        [4000, "Para que la devolución la cobre una sociedad y no tú: así no tributa en tu país al recibirla."],
        [10000, "Para separar el riesgo de la operativa del dinero acumulado."],
        [14500, "Y porque la holding acumula la caja para reinvertir, sin repartirte a ti cada año."],
        [19500, "El precio: dos sociedades, dos contabilidades, dos declaraciones. Lo vemos en euros."],
      ],
    },
    {
      id: "fitwi",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La novedad que pocos cuentan: desde 2025 hay un impuesto final del 15 %."],
        [5000, "La sociedad elige pagar el 15 % y punto: sin imputación y sin devoluciones."],
        [10500, "Sin holding, sin esperar la devolución y con una sola sociedad que mantener."],
        [15500, "Pero la elección te ata al menos cinco años, y hay plazos para pedirla. Confírmalos con la MTCA."],
      ],
    },
    {
      id: "capital",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Constituir: el capital y el registro."],
        [4000, "Capital mínimo de una Ltd privada: 1.164,69 euros, con al menos el 20 % desembolsado. Unos 233 euros."],
        [10500, "La constitución va por BAROS, el portal del Registro, obligatorio desde marzo de 2025."],
        [15500, "Tasa: 100 euros hasta 1.500 euros de capital autorizado. Lo presenta tu proveedor."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "documentos",
      captions: [
        [0, "El expediente de cada sociedad."],
        [3500, "Memorandum and articles: que las acciones den derecho a dividendos y a la devolución."],
        [9000, "Secretaría obligatoria: si eres administrador único, la secretaría tiene que ser otra persona."],
        [14500, "Domicilio en Malta, registro de titulares reales y la diligencia debida, con documentos apostillados."],
        [19500, "Te toca: prepara tu expediente."],
      ],
    },
    {
      id: "cronograma",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "cronograma",
      captions: [
        [0, "El cronograma, en días."],
        [3500, "Diligencia debida y documentos: la primera semana. El registro, en cuanto el expediente está completo."],
        [10000, "Holding primero, operativa después: la holding tiene que existir para ser la socia."],
        [15000, "La cuenta de pago, en días. El banco local, a menudo, de dos a tres meses."],
        [19500, "Te toca: ajusta las fechas."],
      ],
    },
    {
      id: "fiscal",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Alta fiscal en la MTCA, la antigua CFR."],
        [4000, "El número fiscal de la sociedad se asigna al registrarla."],
        [8000, "IVA: si prestas servicios a empresas de la UE, regístrate para el número intracomunitario."],
        [13000, "Y registra la holding como socia de la operativa: sin eso, la devolución no se puede reclamar."],
      ],
    },
    {
      id: "numeros",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "numeros",
      captions: [
        [0, "Los tres escenarios, con impuesto y coste de estructura."],
        [4000, "35 % con devolución y holding: 10.000 de impuesto y 14.110 de estructura. Total, 24.110."],
        [11000, "Impuesto final del 15 %: 30.000 de impuesto y 7.805 de una sola sociedad. Total, 37.805."],
        [17000, "Sin devolución: 77.805. La holding compensa a partir de unos 63.000 euros de beneficio."],
        [21500, "Te toca: pon tu beneficio y mira tu punto de equilibrio."],
      ],
    },
    {
      id: "costes",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "costes",
      captions: [
        [0, "El coste que los folletos esconden: mantener."],
        [3500, "Por sociedad: domicilio 900, secretaría 900, contabilidad 1.500 y declaraciones."],
        [9500, "Y la auditoría: en Malta sólo se libran las sociedades muy pequeñas. La operativa de Andrés, no."],
        [15000, "Año 1: 16.160 euros. Cada año siguiente: 14.110, más IVA. Pide tu presupuesto cerrado."],
        [20000, "Te toca: sustituye las partidas por tus presupuestos."],
      ],
    },
    {
      id: "quien",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "¿A quién le sirve Malta?"],
        [3500, "A quien vive en Malta o fuera de España, con beneficios altos y clientes internacionales."],
        [9000, "No sirve si diriges desde España, si ganas poco o si necesitas un banco en dos semanas."],
        [14500, "Y si te cuesta adelantar el 35 % y esperar la devolución, mira primero el 15 % final."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "banca",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "banca",
      captions: [
        [0, "La banca es la parte difícil de Malta."],
        [4000, "Los bancos locales piden mucha documentación y tardan; algunos rechazan estructuras con holding."],
        [10000, "Por eso abrimos primero una cuenta de pago: Revolut Business, 10 euros al mes en Basic, con un mes de prueba."],
        [16000, "Y solicitamos a la vez un banco local con el dosier completo."],
        [20500, "Te toca: abre la cuenta de pago."],
      ],
    },
    {
      id: "obligaciones",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "El calendario de las dos sociedades."],
        [3500, "Declaración anual al Registro en los 42 días siguientes a su fecha."],
        [8000, "Cuentas aprobadas a los 10 meses del cierre. Declaración del impuesto a los 9 meses, o el 31 de marzo."],
        [14000, "Y la reclamación de la devolución, en cuanto la operativa paga y reparte."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro trucos de quien lo ha hecho muchas veces."],
        [3500, "Constituye la holding primero: así ya es la socia fundadora de la operativa."],
        [8500, "Pide el precio de la reclamación de devoluciones antes de firmar: muchos lo cobran aparte."],
        [13500, "Paga el impuesto a tiempo: la devolución depende de que el impuesto esté pagado."],
        [18500, "Y busca CFR en blogs antiguos: hoy es MTCA. Si el folleto dice CFR, revisa sus cifras."],
      ],
    },
    {
      id: "espana",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Cuándo NO te sirve una Ltd en Malta."],
        [3500, "Si sigues siendo residente en España: más de 183 días, o tu centro de intereses aquí."],
        [9000, "Si diriges desde España o la Ltd no tiene medios: sede de dirección y transparencia fiscal internacional."],
        [14000, "Y recuerda: Malta intercambia información por CRS. Cumplir es el plan."],
      ],
    },
    {
      id: "asesoria",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso: dos asesores, uno en cada país."],
        [4000, "Veinte preguntas en ocho bloques, ordenadas por riesgo."],
        [9000, "La que más dinero mueve: ¿cómo tributo yo cuando la holding me paga dividendos?"],
        [14000, "Te toca: envía las preguntas y pide el coste anual cerrado de las dos sociedades."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "decision",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final, en una página."],
        [3500, "Residencia, estructura elegida y proveedor con precio cerrado."],
        [9000, "Capital, registro, alta fiscal y cuentas abiertas."],
        [14000, "Y el número que decide: 24.110 euros al año entre impuesto y estructura."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya sabes si Malta te compensa, y cómo montarla si sí."],
        [5000, "Hoja de costes y devoluciones, guía senior, documentos modelo, calendario y prompts."],
        [11000, "Siguiente challenge: Andorra, la SL y la residencia activa."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "perfil",
      title: "Escribe tu perfil",
      minutes: 3,
      steps: [
        "Abre hoja-costes-devoluciones-malta.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Perfil: sustituye las celdas amarillas de la columna B por tus datos.",
        "Fila «Quién dirigirá cada sociedad y desde dónde»: si la respuesta es «desde España», lee el apartado 1 de guia-senior-malta-ltd.docx antes de seguir.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "documentos",
      title: "Prepara tu expediente",
      minutes: 5,
      steps: [
        "Descomprime documentos-modelo-malta.zip y abre 01-checklist-apostillas-traducciones.md.",
        "Pide cita en notaría para legitimar pasaporte y prueba de domicilio; apostilla después en la sede del Ministerio de Justicia.",
        "Elige nombres para la holding y la operativa y escribe la actividad en una línea (02-nombres-y-estructura.md).",
        "Cuando el CSP te mande los estatutos, pega el prompt de revisión con el texto y lleva las dudas al abogado.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVIEW },
      links: [{ label: "Apostilla electrónica (Ministerio de Justicia)", url: "https://sede.mjusticia.gob.es/" }],
    },
    {
      id: "cronograma",
      title: "Ajusta el cronograma",
      minutes: 4,
      steps: [
        "Pestaña Cronograma: cambia la fecha de inicio en B3; todas las fechas se recalculan.",
        "Comprueba que la holding se registra antes que la operativa (filas 12 y 13; B20 dice «OK»).",
        "Marca en la columna G lo que ya tienes hecho.",
      ],
    },
    {
      id: "numeros",
      title: "Calcula tus tres escenarios",
      minutes: 6,
      steps: [
        "Pestaña Devolución: cambia el beneficio en B3 y, si parte es interés o canon pasivo, ajusta la fracción en B5 (6/7 o 5/7).",
        "Mira la tabla de escenarios (A12:D15) y el punto de equilibrio en B18.",
        "Pega el prompt de abajo con tus cifras para preparar las preguntas sobre tu residencia personal.",
      ],
      copy: { label: "Copiar prompt de escenarios", text: PROMPT_NUMBERS },
    },
    {
      id: "costes",
      title: "Pon tus presupuestos",
      minutes: 5,
      steps: [
        "Pestaña Costes: sustituye las partidas de la operativa y de la holding (columna C) por los presupuestos escritos que te den.",
        "No borres la auditoría ni la reclamación de la devolución: pide su precio.",
        "Mira el total anual y el del año 1; vuelve a Devolución para ver si cambia el ganador.",
      ],
    },
    {
      id: "banca",
      title: "Abre la cuenta de pago",
      minutes: 3,
      steps: [
        "Entra en Revolut Business (business.revolut.com/signup) con el certificado de la operativa.",
        "Describe la actividad y los países de tus clientes igual que en la solicitud del banco local.",
        "Prepara la carta al banco local con 05-carta-banco.md de la carpeta de modelos.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las preguntas para tus dos asesores",
      minutes: 4,
      steps: [
        "Pega el prompt de abajo con tu perfil y genera las 20 preguntas.",
        "Añade las del apartado «Preguntas para el proveedor y para tu asesor» de la guía senior.",
        "Envíalas a un asesor fiscal colegiado en España y otro en Malta y pide el coste anual cerrado de las dos sociedades.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Malta: Ltd y el sistema de devoluciones · guía, números y prompts",
  template: TEMPLATE,
  filename: "malta-ltd-guia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Sabes si Malta te compensa: 35 % con devolución frente al 15 % final, coste real de dos sociedades y punto de equilibrio con tu beneficio.",
  template: "Hoja de costes y devoluciones, guía senior, documentos modelo, calendario .ics y CSV, comparativa ponderada y prompts para asesores.",
  checklist: "Residencia, estructura, CSP, diligencia debida, capital, registro, alta fiscal, banca, calendario y dos asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir y mantener la estructura con precios publicados",
      pick: {
        name: "Binderr (con GCS Malta)",
        signup: "https://binderr.com/marketplace/mt/how-much-does-a-malta-company-cost",
        why: "Publica el alta y cada servicio anual: domicilio, secretaría, contabilidad, auditoría, declaraciones y banca.",
        plan: "Ltd desde 1.299 € (tasa del Registro incluida); holding + operativa desde 1.750 € + IVA; domicilio y secretaría desde 900 € + IVA/año cada uno; contabilidad desde 1.500 € + IVA.",
      },
      reason:
        "En Malta lo caro no es constituir sino mantener: dos sociedades con domicilio, secretaría, contabilidad y auditoría. Binderr publica esas cifras anuales, y así puedes comparar el sistema de devoluciones con el 15 % final con números y no con promesas.",
      alternatives: [
        {
          name: "Icon Partners (Malta)",
          signup: "https://www.icon.partners/malta-company-registration",
          why: "Paquetes cerrados con domicilio, IVA y, desde Lite, secretaría el primer año.",
          plan: "Start 3.460 €, Lite 4.460 €, Business 4.710 €, Pro 5.960 € (precios de oferta publicados hasta el 31-12-2026).",
        },
        {
          name: "KPMG Malta",
          signup: "https://kpmg.com/mt/en/services/tax/corporate-services/company-formation-in-malta.html",
          why: "Firma grande con servicios societarios y fiscales, para estructuras con más volumen.",
          plan: "Presupuesto a medida (no publica precios).",
        },
      ],
    },
    {
      job: "Cobrar mientras el banco local decide",
      pick: {
        name: "Revolut Business",
        signup: "https://business.revolut.com/signup",
        why: "Alta online para sociedades del EEE y cuentas en EUR, GBP y USD para clientes de tres mercados.",
        plan: "Basic 10 €/mes; Grow 35 €/mes; Scale 125 €/mes.",
        deal: { text: "Un mes de prueba gratis en Basic, Grow o Scale (una vez por empresa).", url: "https://www.revolut.com/es-ES/legal/business-pm-trial-terms/" },
      },
      reason:
        "Un banco maltés puede tardar meses con una estructura de holding. Revolut deja facturar desde el principio en las tres monedas del caso; el banco local llega después para la sustancia.",
      alternatives: [
        {
          name: "Wise Business",
          signup: "https://wise.com/register/?profileType=BUSINESS",
          why: "Datos de cuenta locales en EUR, GBP y USD sin cuota mensual.",
          plan: "Sin cuota mensual; comisión única de alta publicada en su página de precios.",
        },
        {
          name: "Bank of Valletta",
          signup: "https://www.bov.com/",
          why: "Banco local para la sustancia, pagos locales y relación con el auditor.",
          plan: "Tarifa publicada por el banco; apertura con diligencia debida reforzada.",
        },
      ],
    },
    {
      job: "Registro, tasas y fiscalidad (fuentes oficiales)",
      pick: {
        name: "Malta Business Registry",
        signup: "https://mbr.mt/fees/",
        why: "Tabla oficial de tasas por capital autorizado: 100 € de registro electrónico hasta 1.500 €.",
        plan: "Consulta gratuita; tasas según la tabla.",
      },
      reason: "Las tasas del vídeo salen de aquí. Antes de pagar, comprueba la tabla y que tu proveedor presenta por BAROS.",
      alternatives: [
        {
          name: "MTCA (antes CFR)",
          signup: "https://mtca.gov.mt/",
          why: "Agencia tributaria: número fiscal, IVA, devoluciones y la elección del 15 % final.",
          plan: "Gratis.",
        },
        {
          name: "Convenio España–Malta (BOE)",
          signup: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-15574",
          why: "Residencia y dividendos entre los dos países.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    {
      file: "hoja-costes-devoluciones-malta.xlsx",
      label: "Hoja de costes, devoluciones y plazos (Excel / Google Sheets)",
      description:
        "Siete pestañas: Perfil, Devolución (35 %, 6/7 o 5/7, 15 % final y punto de equilibrio), Costes de la operativa y la holding, Cronograma día a día, Comparativa ponderada con Chipre, Irlanda, Estonia y SL española, Quién sí / quién no, y Fuentes.",
    },
    {
      file: "guia-senior-malta-ltd.docx",
      label: "Guía senior de la Ltd en Malta (Word)",
      description:
        "Requisitos, pasos y documentos, imputación y devoluciones, holding, impuesto final del 15 %, banca, obligaciones anuales, auditoría, riesgos, pros y contras, cuándo no conviene y preguntas para el proveedor y tus asesores.",
    },
    {
      file: "documentos-modelo-malta.zip",
      label: "Carpeta de documentos modelo",
      description:
        "Checklist de apostillas y traducciones, nombres y estructura, acta de nombramiento, contrato con el CSP, carta al banco, carta de reclamación de devolución (guion) y pacto de socios básico. Modelos editables que revisa un profesional local.",
    },
    {
      file: "calendario-obligaciones-malta.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Impórtalo en Google Calendar u Outlook: declaraciones anuales, cuentas, impuesto, IVA y reclamación de la devolución.",
    },
    {
      file: "calendario-obligaciones-malta.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con organismo, coste y fuente.",
    },
    {
      file: "prompts-malta-ltd.md",
      label: "Prompts para revisar documentos y preparar asesores",
      description: "Revisión de estatutos, escenarios con tus cifras, 20 preguntas para dos asesores y comparación de presupuestos de CSP.",
    },
  ],
  tricks: [
    {
      title: "El 5 % no sale gratis: suma la holding",
      body: "El tipo efectivo del 5 % exige pagar el 35 %, repartir y reclamar. Con holding son dos sociedades que mantener: en el caso, 14.110 € al año. Compara siempre impuesto + estructura, no sólo el tipo.",
    },
    {
      title: "Mira el 15 % final antes de montar la holding",
      body: "Desde 2025 una sociedad puede elegir un impuesto final del 15 % sin devoluciones (LN 188/2025). Con beneficios pequeños, una sola sociedad al 15 % puede salir más barata. Ojo: te ata cinco años y tiene plazo de elección.",
    },
    {
      title: "Holding primero, operativa después",
      body: "Registra la holding y úsala como socia fundadora de la operativa. Te ahorras una transmisión de acciones y la devolución sale desde el primer reparto a nombre de la persona socia correcta.",
    },
    {
      title: "Pregunta el precio de la reclamación",
      body: "Muchos proveedores cobran aparte cada reclamación de devolución. Pídelo por escrito antes de firmar: si repartes varias veces al año, se nota.",
    },
    {
      title: "CFR ya es MTCA",
      body: "La agencia tributaria maltesa se llama MTCA. Si un folleto habla sólo de CFR y no menciona el 15 % final, probablemente está desactualizado: revisa sus cifras.",
    },
    {
      title: "Auditoría: los umbrales son muy bajos",
      body: "Sólo se libran las sociedades que no superan dos de tres umbrales muy pequeños (por ejemplo, 93.000 € de facturación). Con 200.000 € de beneficio, la operativa se audita: presupuéstalo desde el día uno.",
    },
    {
      title: "Planifica la caja de la devolución",
      body: "Primero pagas el 35 % y después recuperas los 6/7. En el caso son 60.000 € que la holding cobra más tarde. Ten colchón o pregunta por el 15 % final.",
    },
    {
      title: "Cuenta de pago el mismo día que el certificado",
      body: "Abre Revolut o Wise con el certificado de la operativa y factura ya. El banco local, con el dosier completo y las mismas respuestas: las incoherencias son lo que más bloquea.",
    },
  ],
};
