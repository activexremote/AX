import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 68 · Chipre: Ltd, estatus non-dom y residencia fiscal con la
//  regla de los 60 días. Línea GLOBAL.
//
//  Caso INVENTADO: Sara Lledó, diseñadora de producto y desarrolladora web
//  que hoy vive en Valencia y factura a clientes de la UE y del Reino Unido.
//  Piensa mudarse a Limasol en 2027 y montar «Lledó Digital Ltd» (sociedad
//  ficticia). Beneficio previsto: 140.000 € al año.
//
//  Datos comprobados el 4–5 dic. 2026 en fuentes oficiales o del proveedor:
//  · Reforma fiscal publicada en la Gaceta Oficial el 31-12-2025: sociedades
//    del 12,5 % al 15 % desde 2026; SDC sobre dividendos del 17 % al 5 %;
//    se suprime la distribución presunta de dividendos (EY Global Tax News,
//    7-1-2026, que resume las leyes publicadas).
//  · Regla de los 60 días: desde el 1-1-2026 ya no exige «no ser residente
//    fiscal en otro Estado» (PwC Tax Summaries, revisado 4-8-2026).
//  · Registrar of Companies (companies.gov.cy): aprobación de nombre 10 €
//    (+20 € urgente); constitución 165 € (+100 € urgente); estatutos en
//    inglés +160 €; tasa anual de 350 € DEROGADA desde 2024 (Ley 25(I)/2024).
//  · Legarithm Cyprus Ltd (legarithm.io): Starter 1.699 € + IVA, contabilidad
//    desde 290 €/mes, alta de IVA 350 €, VIES 149 €, HE32 20 €.
//  · Orden HFP/115/2023 (consolidada a 27-06-2026): Chipre NO está en la lista
//    española de jurisdicciones no cooperativas.
//
//  No es asesoramiento legal ni fiscal. Los descargables se generan con
//  scripts/challenges/chipre-ltd/build.py: si cambias una cifra aquí,
//  cámbiala allí.
// ══════════════════════════════════════════════════════════

export const CASE = {
  persona: "Sara Lledó",
  company: "Lledó Digital Ltd",
  revenue: 220000,
  profit: 140000,
  cit: 0.15,
  citOld: 0.125,
  sdcDom: 0.05,
  gesy: 0.0265,
} as const;

/** Cascada beneficio → dividendo neto, en EUR (igual que la pestaña Impuestos). */
export const WATERFALL = (() => {
  const tax = CASE.profit * CASE.cit;
  const div = CASE.profit - tax;
  const gesy = Math.round(div * CASE.gesy * 100) / 100;
  const sdc = div * CASE.sdcDom;
  return { tax, div, gesy, sdc, netNonDom: div - gesy, netDom: div - gesy - sdc };
})();

/** Costes de la sociedad (EUR, sin IVA). Igual que la pestaña Costes del xlsx. */
export const COSTS: { year1: [string, number][]; next: [string, number][] } = {
  year1: [
    ["Paquete Starter de Legarithm (nombre, tasas, domicilio y secretaría año 1, TIC)", 1699],
    ["Alta de IVA (Legarithm)", 350],
    ["Alta en VIES (Legarithm)", 149],
    ["Notaría en España: legitimaciones y poder (ilustrativo)", 120],
    ["Contabilidad, IVA e impuestos: 12 × 290 €", 3480],
    ["Auditoría de cuentas (presupuesto ilustrativo)", 1800],
    ["Revolut Business Basic: 12 × 10 €", 120],
  ],
  next: [
    ["Domicilio social y secretaría (renovación; ilustrativo)", 900],
    ["Contabilidad, IVA e impuestos: 12 × 290 €", 3480],
    ["Auditoría de cuentas (presupuesto ilustrativo)", 1800],
    ["Revolut Business Basic: 12 × 10 €", 120],
    ["Declaración anual HE32 en el Registro", 20],
  ],
};

export const total = (rows: readonly (readonly [string, number])[]) => rows.reduce((a, r) => a + r[1], 0);

/** Plan de días de 2027 del caso (suma 365). */
export const PLAN_2027 = [
  { c: "Chipre", d: 95 },
  { c: "España", d: 120 },
  { c: "Portugal", d: 45 },
  { c: "Otros", d: 40 },
  { c: "Sin asignar", d: 65 },
] as const;

export const PERFIL_TEMPLATE = `Actividad y clientes (países y moneda):
Beneficio previsto del año 1:
Dónde vives hoy y dónde vivirás (fechas):
Días previstos por país el año del cambio:
Vivienda en Chipre (alquiler o propiedad, desde cuándo):
Quién dirigirá la sociedad y desde dónde firmará:
¿Tienes domicilio de origen en Chipre? (casi nunca: non-dom):
Presupuesto anual máximo para mantener la Ltd:
Fecha objetivo para facturar con la Ltd:`;

export const PERFIL_EXAMPLE = `Actividad: diseño de producto y desarrollo web B2B (caso inventado)
Clientes: 60 % UE (EUR) · 40 % Reino Unido (GBP)
Beneficio previsto: 140.000 €
Hoy: Valencia · desde el 15-01-2027: Limasol
Días 2027: Chipre 95 · España 120 · Portugal 45 · otros 40
Vivienda: piso alquilado en Limasol, contrato de 12 meses
Dirección: Sara, administradora única, firma desde Limasol
Domicilio de origen: España → non-dom en Chipre
Presupuesto anual: 8.000 €
Facturar con la Ltd: 1-03-2027`;

export const PROMPT_REVIEW = `Actúa como revisor de documentos societarios. No das asesoramiento legal: señalas dudas para un abogado chipriota.
Te paso [estatutos / acta / contrato de domiciliación] de una Ltd chipriota (Companies Law, Cap. 113).
1. Resume en 10 líneas qué dice: capital, clases de acciones, administradores, quórum, firma, transmisión de acciones.
2. Marca todo lo que no encaje con este perfil: socia única no domiciliada, administradora única que vive en Limasol, actividad de servicios digitales.
3. Lista cláusulas que suelen negociarse (suscripción preferente, arrastre y acompañamiento, mayorías reforzadas).
4. Termina con 8 preguntas para el abogado que firma la HE1.
Cita el artículo o la cláusula de cada observación.`;

export const PROMPT_ADVISER = `Prepara 20 preguntas para dos asesores fiscales colegiados: uno en España y otro en Chipre.
Perfil: [pega tu perfil]. Sociedad: Ltd chipriota, beneficio previsto [x] €. Cambio de residencia previsto el [fecha].
Agrupa en: 1) cuándo dejo de ser residente en España (183 días, centro de intereses económicos, núcleo familiar) y qué presento;
2) regla de los 60 días: cómo pruebo cada condición; 3) convenio España–Chipre: desempate y dividendos;
4) sede de dirección efectiva de la Ltd (art. 8 LIS) y transparencia fiscal internacional (art. 100 LIS);
5) non-dom, GeSY y SDC al repartir; 6) IVA de servicios B2B; 7) sustancia y auditoría; 8) coste anual cerrado por escrito.
Ordénalas por riesgo. No respondas tú: sólo las preguntas.`;

export const PROMPT_DAYS = `Te paso mis vuelos y estancias de [año] (fecha de entrada, fecha de salida, país).
Cuenta los días por país con el criterio que te indique mi asesor (por defecto: el día de llegada cuenta en el país
de destino y el de salida no; confírmalo con la guía de residencia del Tax Department antes de fiarte).
Devuélveme: días por país, si algún país supera 183 días, si llego a 60 en Chipre y qué fechas me quedan de margen.
Tabla: País | Días | ¿>183? | Comentario.`;

export const TEMPLATE = `# Chipre: Ltd, non-dom y regla de los 60 días · 45 MIN CHALLENGE

> Información general comprobada el 4–5 dic. 2026 en fuentes oficiales (companies.gov.cy, Tax Department, boe.es)
> y en la web del proveedor. **No es asesoramiento legal ni fiscal.** El caso (Sara Lledó, Lledó Digital Ltd)
> es inventado. Confírmalo todo con un asesor fiscal colegiado en España y otro en Chipre.

Descargables: hoja-costes-plazos-chipre.xlsx · guia-senior-chipre-ltd.docx · documentos-modelo-chipre.zip ·
calendario-obligaciones-chipre.ics · calendario-obligaciones-chipre.csv · prompts-chipre-ltd.md

## 1. Antes de nada: ¿sigues viviendo en España?
Si sigues viviendo y dirigiendo desde España, la Ltd será probablemente residente fiscal en España por su sede de
dirección efectiva (art. 8 Ley 27/2014) y tú tributarás aquí por todo; además puede aplicarse la transparencia fiscal
internacional (art. 100 LIS). La Ltd sólo tiene sentido si te mudas de verdad. Chipre no está en la lista española de
jurisdicciones no cooperativas (Orden HFP/115/2023, consolidada a 27-06-2026) e intercambia información por CRS.

## 2. Lo que cambió el 1-1-2026 (leyes publicadas el 31-12-2025)
| Concepto | Hasta 2025 | Desde 2026 |
|---|---|---|
| Impuesto de sociedades | 12,5 % | 15 % |
| SDC sobre dividendos (residente domiciliado) | 17 % | 5 % |
| Distribución presunta de dividendos | Sí | Suprimida (beneficios desde 2026) |
| Regla de 60 días: «no residente en otro Estado» | Exigida | Ya no se exige |
| Tasa anual del Registro (350 €) | Derogada desde 2024 (Ley 25(I)/2024) | — |

## 3. Regla de los 60 días (año natural, todas a la vez)
1. No pasar más de 183 días en total en ningún otro Estado.
2. Estar al menos 60 días en Chipre.
3. Tener negocio, empleo o cargo de administración en una sociedad residente en Chipre en algún momento del año, sin que termine antes del 31-12.
4. Tener vivienda permanente en Chipre, en propiedad o alquilada.

## 4. Números del caso (ilustrativos)
Beneficio 140.000 € → impuesto 15 %: 21.000 € → dividendo 119.000 € → GeSY 2,65 %: 3.153,50 € → SDC non-dom: 0 € → neto 115.846,50 €.
Si fueras domiciliada: SDC 5 % (5.950 €) más. El GeSY tiene un tope de base anual: confírmalo en gesy.org.cy.

## 5. Costes (sin IVA)
Año 1: ${total(COSTS.year1).toLocaleString("es-ES")} € · Años siguientes: ${total(COSTS.next).toLocaleString("es-ES")} €/año. Detalle y fuentes en la hoja.

## 6. Pasos
1. Aprobación de nombre (10 €; +20 € urgente) en el portal del Registrar of Companies.
2. Estatutos en griego (o en inglés con traducción, +160 €), HE1 jurada por abogado, HE2 (domicilio) y HE3 (administradores y secretaría).
3. Constitución: 165 € (+100 € urgente).
4. TIC (número fiscal) en los 60 días siguientes; titulares reales en 90; IVA y VIES si facturas B2B en la UE.
5. Banco: cuenta de pago (Revolut, Wise) en días; banco local en 4–12 semanas.

## 7. Prompts
\`\`\`
${PROMPT_REVIEW}
\`\`\`

\`\`\`
${PROMPT_DAYS}
\`\`\`

\`\`\`
${PROMPT_ADVISER}
\`\`\`
`;

export const CHECKLIST = [
  { key: "espana", label: "Salida de España decidida", detail: "Fecha de cambio de residencia, qué pasa con el centro de intereses y el asesor español que lo revisa." },
  { key: "nombre", label: "Nombre aprobado", detail: "Tres nombres preparados; aprobación de 10 € (o 30 € urgente) en companies.gov.cy." },
  { key: "docs", label: "Documentos y apostillas", detail: "Pasaporte, prueba de domicilio y referencia bancaria legitimados y apostillados en España antes de enviar." },
  { key: "registro", label: "Ltd registrada", detail: "HE1, HE2, HE3 y estatutos presentados; certificado de constitución recibido." },
  { key: "fiscal", label: "TIC, IVA y titulares reales", detail: "TIC en 60 días, titulares reales en 90 y alta de IVA/VIES si facturas B2B en la UE." },
  { key: "dias", label: "Contador de días al día", detail: "Pestaña Dias60 con cada viaje: ≥ 60 en Chipre y ≤ 183 en cualquier otro Estado." },
  { key: "vivienda", label: "Vivienda permanente", detail: "Contrato de alquiler a tu nombre que cubra todo el año, con facturas que lo prueben." },
  { key: "banca", label: "Banca operativa", detail: "Cuenta de pago abierta y solicitud en un banco local con el dosier de sustancia." },
  { key: "calendario", label: "Calendario cargado", detail: "El .ics importado: impuesto provisional, IVA, HE32 y auditoría." },
  { key: "asesores", label: "Dos asesores consultados", detail: "Preguntas enviadas a un asesor colegiado en España y otro en Chipre; presupuesto anual cerrado por escrito." },
] as const;

export const VIDEO: VideoScript = {
  slug: "chipre-ltd",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3600, "Hoy montas una Ltd en Chipre y entiendes, con fuentes oficiales, cuándo te conviene y cuándo no."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Esto es lo que te llevas."],
        [3500, "Una hoja con el coste del primer año y de los siguientes, cada partida con su fuente."],
        [9000, "El cronograma día a día del registro, el contador de la regla de los 60 días y tus números después de impuestos."],
        [15500, "Y la carpeta de documentos modelo, el calendario de obligaciones y las preguntas para tus dos asesores."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para constituir comparamos tres proveedores con precio publicado."],
        [5000, "Legarithm: 1.699 euros más IVA con nombre, tasas, domicilio y secretaría el primer año y el número fiscal."],
        [11500, "Expanship: 1.799 dólares, con tasas y apoyo para abrir cuenta. Icon Partners publica una oferta desde 700 euros, sólo el registro."],
        [18500, "Elegimos Legarithm: precio cerrado en euros, proveedor autorizado por el Colegio de Abogados y contabilidad publicada."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas pestañas antes de empezar."],
        [3500, "El portal del Registrar of Companies, con su lista de tasas."],
        [8000, "El Tax Department y su portal Tax For All, para el número fiscal y el IVA."],
        [12500, "Revolut Business, para cobrar desde la primera semana."],
        [16500, "Y en España: la sede del Ministerio de Justicia para apostillar y el BOE con el convenio España–Chipre."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3000, "La hoja de costes y plazos, con siete pestañas y fórmulas."],
        [7000, "La guía senior en Word y la carpeta de documentos modelo."],
        [11500, "El calendario en .ics y en CSV, y los prompts para revisar documentos."],
      ],
    },
    {
      id: "caso",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "perfil",
      captions: [
        [0, "Nuestro caso es inventado: Sara Lledó, diseñadora de producto y desarrolladora web."],
        [5000, "Vive en Valencia y factura 220.000 euros a clientes de la Unión Europea y del Reino Unido."],
        [10500, "Beneficio previsto: 140.000 euros. Quiere mudarse a Limasol en enero de 2027."],
        [16000, "Te toca: escribe tu perfil en nueve líneas."],
      ],
    },
    {
      id: "capas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "La pregunta que va antes que Chipre: ¿te vas de verdad?"],
        [4500, "Si sigues viviendo en España y diriges la Ltd desde aquí, Hacienda puede considerarla residente en España."],
        [11000, "Lo dice el artículo 8 de la Ley del Impuesto sobre Sociedades: sede de dirección efectiva."],
        [16500, "Y además puede aplicarse la transparencia fiscal internacional. Sin mudanza real, esto no es para ti."],
      ],
    },
    {
      id: "reforma",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Ojo con los blogs: Chipre cambió sus impuestos el 1 de enero de 2026."],
        [4500, "El impuesto de sociedades sube del 12,5 al 15 por ciento."],
        [9500, "La contribución de defensa sobre dividendos baja del 17 al 5 por ciento para quien está domiciliado."],
        [14500, "Desaparece la distribución presunta de dividendos y la regla de 60 días se simplifica."],
        [19500, "Y la tasa anual de 350 euros del Registro no existe desde 2024."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "nombre",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Paso uno: la aprobación del nombre en el portal del Registro."],
        [4500, "Propones hasta tres nombres, con la actividad en una línea."],
        [9500, "Cuesta 10 euros por nombre; 20 más si lo quieres por la vía urgente."],
        [15000, "Truco: evita palabras como bank, insurance o trust, que exigen permisos y retrasan la aprobación."],
      ],
    },
    {
      id: "estatutos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "documentos",
      captions: [
        [0, "Paso dos: el expediente de constitución."],
        [4000, "Estatutos en griego, o en inglés con traducción y 160 euros más."],
        [9000, "La HE1, que jura un abogado ante el tribunal; la HE2 con el domicilio social y la HE3 con administradores y secretaría."],
        [15500, "La tasa: 165 euros, o 265 por la vía urgente. El proveedor lo presenta por ti."],
        [19500, "Te toca: prepara tu expediente con la carpeta de modelos."],
      ],
    },
    {
      id: "apostillas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El error que retrasa tres semanas: mandar copias sin legalizar."],
        [4500, "En España, legitima en notaría la copia del pasaporte y la prueba de domicilio."],
        [9500, "Después, la apostilla electrónica en la sede del Ministerio de Justicia, sin coste."],
        [14500, "Y pide a tu banco la referencia bancaria en inglés el mismo día. Sin ella, el proveedor no cierra la diligencia debida."],
      ],
    },
    {
      id: "cronograma",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "cronograma",
      captions: [
        [0, "La pestaña Cronograma pone todo en días."],
        [4000, "Día 1, documentos. Día 3, nombre. Hasta el día 14, registro por la vía normal."],
        [10000, "Número fiscal en los 60 días siguientes; titulares reales, en 90."],
        [15000, "La cuenta de pago, en una semana; el banco local, de 4 a 12 semanas."],
        [19500, "Te toca: ajusta las fechas a tu caso."],
      ],
    },
    {
      id: "tic",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Con el certificado en la mano, el alta fiscal."],
        [4000, "El número de identificación fiscal de la sociedad, en Tax For All."],
        [8500, "IVA y VIES si facturas servicios a empresas de la UE: sin VIES, tu cliente no puede aplicar la inversión del sujeto pasivo."],
        [14500, "Y el registro de titulares reales. Tres plazos que el calendario ya trae marcados."],
      ],
    },
    {
      id: "regla60",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "dias",
      captions: [
        [0, "Ahora tu residencia: la regla de los 60 días, con sus cuatro condiciones a la vez."],
        [5000, "No pasar más de 183 días en ningún otro Estado."],
        [8500, "Estar al menos 60 días en Chipre."],
        [11500, "Tener negocio, empleo o un cargo de administración en una sociedad residente en Chipre, sin que termine antes de fin de año."],
        [17500, "Y vivienda permanente en Chipre, en propiedad o alquilada."],
        [21500, "Te toca: rellena tu contador de días."],
      ],
    },
    {
      id: "nondom",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Non-dom significa que tu domicilio de origen no está en Chipre. Es el caso de casi todo el que llega."],
        [6000, "Con estatus non-dom no pagas la contribución de defensa sobre los dividendos."],
        [11500, "Pero sí la contribución a la sanidad pública, el GeSY: un 2,65 % sobre el dividendo."],
        [17000, "Tras la reforma la ventaja es menor: el SDC sobre dividendos ya es sólo del 5 %."],
      ],
    },
    {
      id: "numeros",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "costes",
      captions: [
        [0, "Los números de Sara en la pestaña Impuestos."],
        [3500, "Beneficio: 140.000 euros. Impuesto de sociedades al 15 %: 21.000."],
        [9000, "Dividendo: 119.000. GeSY: 3.153,50. SDC, cero por ser non-dom."],
        [14500, "Neto: 115.846 euros. Y la sociedad cuesta 7.718 el primer año y 6.320 los siguientes."],
        [20500, "Te toca: pon tu beneficio y tus presupuestos."],
      ],
    },
    {
      id: "ipbox",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "¿Y el IP box? Exime el 80 % del beneficio cualificado de patentes y software protegido."],
        [6000, "Con el 15 %, el tipo efectivo ronda el 3 % sobre ese beneficio."],
        [10500, "Pero exige desarrollo propio y el enfoque nexo. Vender horas de diseño no cuenta."],
        [15500, "Si tienes un producto de software, es la pregunta número uno para tu asesor."],
      ],
    },
    {
      id: "sustancia",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Sustancia: lo que demuestra que la Ltd vive en Chipre."],
        [4000, "Decisiones y actas firmadas en Chipre, administradora residente y cuenta gestionada desde allí."],
        [10000, "Un despacho o coworking con contrato, y la contabilidad y la auditoría locales."],
        [15000, "Guarda el dosier: lo pedirán el banco, el auditor y, si llega el caso, Hacienda."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "banca",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "banca",
      captions: [
        [0, "La banca, sin sustos: dos cuentas, no una."],
        [4000, "Revolut Business: alta online, IBAN en euros y plan Basic de 10 euros al mes, con un mes de prueba."],
        [10500, "Y un banco local, como Bank of Cyprus, para la sustancia: cuenta con 4 a 12 semanas."],
        [16500, "Lleva el dosier: contratos con clientes, facturación prevista y tu contrato de alquiler."],
        [20500, "Te toca: abre la cuenta de pago."],
      ],
    },
    {
      id: "obligaciones",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "El calendario del año, ya en tu .ics."],
        [3500, "Impuesto provisional en dos plazos: 31 de julio y 31 de diciembre."],
        [8500, "IVA trimestral. La declaración anual HE32, 20 euros, a los 18 meses de constituir."],
        [14000, "Y cuentas auditadas cada año: en Chipre la auditoría es la norma, no la excepción."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro trucos de quien lo ha hecho muchas veces."],
        [3500, "Pide la vía urgente sólo del nombre: 20 euros que ahorran días."],
        [8500, "Firma el alquiler antes de llegar: la vivienda se prueba con el contrato, no con la mudanza."],
        [13500, "Guarda tarjetas de embarque y un registro de días: dentro de Schengen no hay sellos."],
        [18500, "Y pide al proveedor el precio de renovación por escrito antes de pagar el alta."],
      ],
    },
    {
      id: "espana",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Cuándo NO te sirve una Ltd en Chipre."],
        [3500, "Si sigues siendo residente en España: más de 183 días, o tu centro de intereses o tu familia aquí."],
        [9000, "Si la Ltd no tiene medios propios: transparencia fiscal internacional."],
        [13500, "Y recuerda: con el intercambio automático CRS, tu banco chipriota informa a Hacienda. Cumplir es el plan."],
      ],
    },
    {
      id: "asesoria",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso: dos asesores, uno en cada país."],
        [4000, "El prompt prepara veinte preguntas en ocho bloques, ordenadas por riesgo."],
        [9500, "La primera, siempre: ¿cuándo dejo de ser residente fiscal en España?"],
        [14500, "Te toca: envía las preguntas y pide un presupuesto anual cerrado."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "decision",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final, en una página."],
        [3500, "Fecha de salida de España, Ltd registrada, número fiscal e IVA."],
        [9000, "Contador de días por encima de 60, vivienda y cuentas abiertas."],
        [14000, "Y el coste real: 7.718 euros el primer año. Ahora decides con números."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya tienes tu Ltd en Chipre planificada de principio a fin."],
        [5000, "Hoja de costes, guía senior, documentos modelo, calendario y prompts."],
        [11000, "Siguiente challenge: Malta, la Ltd y el sistema de devoluciones."],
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
        "Abre hoja-costes-plazos-chipre.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Perfil: sustituye las celdas amarillas de la columna B por tus datos.",
        "Fila «Quién dirigirá la sociedad y desde dónde»: escribe ciudad y persona. Si la respuesta es «desde España», para y lee el apartado 1 de guia-senior-chipre-ltd.docx.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "documentos",
      title: "Prepara tu expediente de constitución",
      minutes: 6,
      steps: [
        "Descomprime documentos-modelo-chipre.zip y abre 01-checklist-apostillas-traducciones.md.",
        "Pide cita en notaría para legitimar pasaporte y prueba de domicilio; apostilla después en la sede del Ministerio de Justicia.",
        "Escribe tres nombres posibles para la Ltd y la actividad en una línea (modelo 02-solicitud-nombre.md).",
        "Rellena el acta de nombramiento y el contrato de domiciliación (03 y 04) y guárdalos para el proveedor.",
        "Cuando el proveedor te mande los estatutos, pega el prompt de revisión en tu asistente con el texto y lleva las dudas al abogado.",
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
        "Elige la vía en B4 (Normal o Urgente) y mira cómo cambian los días y el coste en B5.",
        "Marca en la columna G lo que ya tienes hecho.",
      ],
    },
    {
      id: "dias",
      title: "Rellena tu contador de días",
      minutes: 4,
      steps: [
        "Pestaña Dias60: escribe tus estancias previstas en A:C (país, entrada, salida).",
        "Comprueba H4 (días en Chipre ≥ 60) y H5 (ningún otro Estado > 183).",
        "Si tienes los vuelos en el correo, pega el prompt de abajo con las fechas para contarlos.",
      ],
      copy: { label: "Copiar prompt del contador", text: PROMPT_DAYS },
    },
    {
      id: "costes",
      title: "Pon tus números",
      minutes: 5,
      steps: [
        "Pestaña Impuestos: cambia el beneficio en B3 y elige en B4 «Non-dom» o «Domiciliada».",
        "Pestaña Costes: sustituye las partidas ilustrativas por los presupuestos que te den (columna C) y su fuente (D).",
        "Mira el total del año 1 y de los siguientes, y el neto en tu bolsillo en Impuestos!B12.",
      ],
    },
    {
      id: "banca",
      title: "Abre la cuenta de pago",
      minutes: 3,
      steps: [
        "Entra en Revolut Business (business.revolut.com/signup) con el certificado de constitución y los datos de la Ltd.",
        "Ten a mano los titulares reales, la actividad y los países de tus clientes; contesta igual que en la solicitud del banco local.",
        "Prepara la carta al banco local con 05-carta-banco.md de la carpeta de modelos.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las preguntas para tus dos asesores",
      minutes: 5,
      steps: [
        "Pega el prompt de abajo con tu perfil y genera las 20 preguntas.",
        "Añade las preguntas del apartado «Preguntas para el proveedor y para tu asesor» de la guía senior.",
        "Envíalas a un asesor fiscal colegiado en España y otro en Chipre y pide presupuesto anual cerrado por escrito.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Chipre: Ltd, non-dom y regla de los 60 días · guía, números y prompts",
  template: TEMPLATE,
  filename: "chipre-ltd-guia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu Ltd en Chipre planificada: pasos con plazos, coste del año 1 y siguientes, contador de 60 días y números tras la reforma de 2026.",
  template: "Hoja de costes y plazos, guía senior, documentos modelo, calendario .ics y CSV, comparativa ponderada y prompts para asesores.",
  checklist: "Salida de España, nombre, apostillas, registro, TIC e IVA, días, vivienda, banca, calendario y dos asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir la Ltd con precio cerrado",
      pick: {
        name: "Legarithm (Nicosia)",
        signup: "https://legarithm.io/company-formation/cyprus/",
        why: "Paquete en euros con nombre, tasas del Registro, domicilio y secretaría el primer año y número fiscal; proveedor autorizado por el Colegio de Abogados de Chipre.",
        plan: "Starter 1.699 € + IVA; Standard 2.749 €; Premium 4.999 €. Contabilidad desde 290 €/mes; IVA 350 €; VIES 149 €.",
      },
      reason:
        "Publica precio cerrado en euros, detalla qué incluye (tasas de 175 €, domicilio, secretaría, TIC) y qué no (IVA, renovaciones, banco), y da plazos: 8–12 días laborables. Así comparas con presupuestos de despachos locales sin sorpresas.",
      alternatives: [
        {
          name: "Expanship",
          signup: "https://www.expanship.com/cy/incorporation/pricing",
          why: "Paquete con tasas, domicilio, secretaría el primer año y apoyo para abrir cuenta en Airwallex.",
          plan: "Basic 1.799 USD (10 días); Premium 2.999 USD (5 días, con apostilla y certificados).",
        },
        {
          name: "Icon Partners",
          signup: "https://www.icon.partners/cyprus-company-registration",
          why: "La entrada más barata si sólo necesitas el registro y ya tienes domicilio y secretaría.",
          plan: "Start desde 700 € (oferta publicada válida hasta el 31-12-2026, sólo registro); resto de paquetes en su web.",
        },
      ],
    },
    {
      job: "Cobrar desde la primera semana",
      pick: {
        name: "Revolut Business",
        signup: "https://business.revolut.com/signup",
        why: "Alta online para sociedades del EEE, IBAN en euros y tarjetas en días, mientras el banco local estudia tu expediente.",
        plan: "Basic 10 €/mes; Grow 35 €/mes; Scale 125 €/mes.",
        deal: { text: "Un mes de prueba gratis en Basic, Grow o Scale (una vez por empresa).", url: "https://www.revolut.com/es-ES/legal/business-pm-trial-terms/" },
      },
      reason:
        "Un banco chipriota tarda de 4 a 12 semanas. Revolut abre en días y deja facturar a tiempo; el banco local llega después para la sustancia y los pagos locales.",
      alternatives: [
        {
          name: "Wise Business",
          signup: "https://wise.com/register/?profileType=BUSINESS",
          why: "Datos de cuenta en EUR y GBP para clientes del Reino Unido, sin cuota mensual.",
          plan: "Sin cuota mensual; comisión única de alta publicada en su página de precios.",
        },
        {
          name: "Bank of Cyprus",
          signup: "https://www.bankofcyprus.com/",
          why: "Banco local para la sustancia: pagos locales, alquiler y relación con el auditor.",
          plan: "Comisiones según su tarifa publicada; apertura con cita y diligencia debida (4–12 semanas).",
        },
      ],
    },
    {
      job: "Registro, número fiscal y residencia (fuentes oficiales)",
      pick: {
        name: "Registrar of Companies",
        signup: "https://www.companies.gov.cy/en/knowledgebase/form-for-name-approval",
        why: "Tasas oficiales: nombre 10 € (+20 € urgente), constitución 165 € (+100 € urgente), HE32 20 €; y la derogación de la tasa anual.",
        plan: "Consulta gratuita; tasas según la lista oficial.",
      },
      reason: "Cada tasa del vídeo sale de aquí o del proveedor. Antes de pagar nada, abre la lista de tasas y comprueba que no ha cambiado.",
      alternatives: [
        {
          name: "Tax For All (Tax Department)",
          signup: "https://taxforall.mof.gov.cy/",
          why: "Portal del Tax Department para el número fiscal, el IVA y las declaraciones.",
          plan: "Gratis.",
        },
        {
          name: "Convenio España–Chipre (BOE)",
          signup: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-5485",
          why: "Desempate de residencia y tributación de dividendos entre los dos países.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    {
      file: "hoja-costes-plazos-chipre.xlsx",
      label: "Hoja de costes, plazos, impuestos y días (Excel / Google Sheets)",
      description:
        "Siete pestañas: Perfil, Costes (año 1 y siguientes con fuente), Impuestos (cascada con 15 %, SDC y GeSY), Cronograma día a día, Dias60 (contador con fórmulas), Comparativa ponderada con Malta, Irlanda, Estonia y SL española, y Fuentes.",
    },
    {
      file: "guia-senior-chipre-ltd.docx",
      label: "Guía senior de la Ltd en Chipre (Word)",
      description:
        "Requisitos, pasos y documentos, la reforma de 2026, regla de los 60 días, non-dom, IP box, sustancia, banca, obligaciones anuales, riesgos, pros y contras, cuándo no conviene y preguntas para el proveedor y tus asesores.",
    },
    {
      file: "documentos-modelo-chipre.zip",
      label: "Carpeta de documentos modelo",
      description:
        "Checklist de apostillas y traducciones, solicitud de nombre, acta de nombramiento, contrato de domiciliación, carta al banco, poder y pacto de socios básico. Modelos editables que debe revisar un profesional local.",
    },
    {
      file: "calendario-obligaciones-chipre.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Impórtalo en Google Calendar u Outlook: TIC, titulares reales, impuesto provisional, IVA, HE32, auditoría y revisión del contador de días.",
    },
    {
      file: "calendario-obligaciones-chipre.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con organismo, coste y fuente, para tu gestor de tareas.",
    },
    {
      file: "prompts-chipre-ltd.md",
      label: "Prompts para revisar documentos y preparar asesores",
      description: "Revisión de estatutos y actas, contador de días desde tus vuelos, 20 preguntas para dos asesores y comparación de presupuestos.",
    },
  ],
  tricks: [
    {
      title: "Los blogs de 2025 ya están mal",
      body: "Desde el 1-1-2026 el impuesto de sociedades es del 15 % y el SDC sobre dividendos del 5 %. Si un proveedor te vende «el 12,5 %», pregúntale de qué año es su folleto.",
    },
    {
      title: "La tasa anual de 350 € ya no existe",
      body: "La Ley 25(I)/2024 la derogó desde 2024. Si un presupuesto la incluye como «annual levy», pide que la quiten. Lo que sí pagas es la HE32: 20 €.",
    },
    {
      title: "Urgente sólo el nombre",
      body: "La vía urgente del nombre cuesta 20 € más y desbloquea todo lo demás. La urgente de la constitución son 100 € más: sólo si tienes una fecha de cliente que lo exija.",
    },
    {
      title: "Apostilla antes de enviar nada",
      body: "Legitima en notaría y apostilla en la sede del Ministerio de Justicia antes de mandar el expediente. Mandar copias simples es el error que más retrasa: el proveedor no puede cerrar la diligencia debida.",
    },
    {
      title: "La vivienda se prueba con el contrato",
      body: "La condición de vivienda permanente se prueba con un alquiler o una propiedad a tu nombre. Fírmalo antes de llegar y que cubra todo el año: un alquiler turístico de semanas no sirve.",
    },
    {
      title: "Cuenta días con tarjetas de embarque",
      body: "Dentro de Schengen no hay sellos. Guarda tarjetas de embarque y facturas y lleva la pestaña Dias60 al día: es lo primero que te pedirá tu asesor si alguien discute tu residencia.",
    },
    {
      title: "El non-dom vale menos que antes",
      body: "Con el SDC al 5 %, ser non-dom te ahorra 5 puntos sobre dividendos, no 17. El GeSY del 2,65 % se paga igual. Haz los números con la hoja antes de decidir por el non-dom.",
    },
    {
      title: "Dos cuentas desde el primer día",
      body: "Abre Revolut o Wise para facturar ya y solicita a la vez un banco local para la sustancia. Usa las mismas respuestas en los dos formularios: las incoherencias son lo que más bloquea.",
    },
  ],
};
