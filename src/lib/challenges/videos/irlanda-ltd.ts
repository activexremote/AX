import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 67 · Irlanda: Ltd al 12,5 % con sustancia real para facturar a
//  toda la UE. Línea GLOBAL.
//
//  El caso que se construye en pantalla es INVENTADO: «Lúmina Analytics
//  Ltd», una consultora de analítica de datos de Marta Quintana (española,
//  se muda a Cork en enero de 2027 y será la directora residente en el EEE)
//  y Andrés Vélez (colombiano, vive en Medellín, socio del 30 %). Clientes
//  B2B en Irlanda, Alemania y Países Bajos.
//
//  Herramientas, por orden: Company Formations Ireland (antes Company Bureau:
//  companybureau.ie redirige a companyformations.ie) para constituir con
//  paquete cerrado, CORE del CRO, el RBO, Revenue (eRegistration / TR2) y
//  Wise Business.
//
//  ⚠︎ Cifras comprobadas el 4 dic. 2026 en cro.ie, revenue.ie, rbo.gov.ie,
//  irishstatutebook.ie, boe.es y en las páginas de precios de cada
//  proveedor. Cambian. No es asesoramiento legal ni fiscal.
//
//  Los descargables se generan con scripts/challenges/irlanda-ltd/build.py
//  en private/challenges/irlanda-ltd/. COSTS y CT_CASE de aquí son los que
//  calcula esa hoja: si cambias uno, cambia el otro.
// ══════════════════════════════════════════════════════════

/** Coste del caso (EUR, IVA incluido): año 1 y cada año siguiente. Hoja «Costes». */
export const COSTS = {
  year1: [
    { k: "Constitución LTD (paquete con tasa del CRO)", v: 295, once: true },
    { k: "Domicilio social (375 € + IVA)", v: 461.25, once: false },
    { k: "Secretaría y mantenimiento con B1 (595 € + IVA)", v: 731.85, once: false },
    { k: "Contabilidad y CT1 (149 €/mes + IVA, referencia)", v: 2199.24, once: false },
    { k: "Cuenta Wise Business (alta)", v: 60, once: true },
    { k: "Tasa del annual return B1 (CRO)", v: 20, once: false },
  ],
  total1: 3767.34,
  totalNext: 3412.34,
  bond: 1957.5,
} as const;

/** Impuesto del caso (hoja «Impuesto»). */
export const CT_CASE = { trading: 40000, passive: 2000, ctTrading: 5000, ctPassive: 500, surcharge: 2625 } as const;

export const PERFIL_TEMPLATE = `Actividad y clientes (país, B2B/B2C, moneda):
Dónde vive cada persona socia y directora hoy, y dónde vivirá en 12 meses:
¿Hay al menos una persona directora residente en el EEE? (sí / no → bono o s.140):
Quién hará de secretaria (no puede ser la directora única):
Desde dónde se tomarán las decisiones (consejos, contratos, banco):
Oficina o domicilio en Irlanda (propio, coworking o servicio):
Facturación y beneficio previstos del año 1:
Ingresos pasivos previstos (intereses, alquileres, royalties):
¿Personas empleadas en Irlanda el año 1?:
Presupuesto anual máximo para mantener la sociedad:`;

export const PERFIL_EXAMPLE = `Actividad: consultora de analítica de datos B2B, clientes en IE, DE y NL, factura en EUR (caso inventado)
Socias: Marta Quintana (70 %), Madrid → Cork en enero de 2027 · Andrés Vélez (30 %), Medellín
Directora residente en el EEE: sí, Marta (antes y después de mudarse)
Secretaría: servicio del proveedor (Andrés no tiene PPSN)
Decisiones: consejos trimestrales en Cork; banco y contratos, Marta desde Cork
Oficina: coworking en Cork desde marzo; domicilio social del proveedor el año 1
Facturación año 1: 140.000 € · beneficio comercial previsto: 40.000 €
Pasivos: unos 2.000 € de intereses
Empleo: Marta en nómina desde el mes 3
Presupuesto: máximo 4.000 €/año sin contar nóminas`;

export const PROMPT_REVIEW = `Actúa como revisor de documentos societarios irlandeses. No das asesoramiento legal ni fiscal: señalas dudas para un solicitor o un chartered accountant irlandés.
Te pego [la constitución / el acta / el contrato de domiciliación / el pacto de socios] de una LTD irlandesa (Companies Act 2014).
1. Resume en 10 líneas qué dice y qué obliga a cada persona.
2. Lista las cláusulas que faltan o chocan con la Companies Act 2014 (número de directores, secretaría, s.137 director del EEE, quórum, transmisión de acciones).
3. Marca con (verificar) cada punto que dependa de un dato que no está en el texto.
4. Termina con 8 preguntas concretas para el profesional que lo revise.
Responde en español de España, en tablas cuando compares.`;

export const PROMPT_ADVISER = `Prepara las preguntas para dos reuniones: un chartered accountant en Irlanda y un asesor fiscal colegiado en España.
Datos: LTD irlandesa de servicios digitales; directora [dónde vive y desde cuándo]; socio [dónde vive]; decisiones desde [lugar]; clientes en [países]; beneficio previsto [importe]; ingresos pasivos [importe].
Agrupa en: residencia de la sociedad (incorporación, central management and control y convenio España–Irlanda), sustancia (consejos, oficina, personal), Revenue (TR2, IVA, nómina, s.486C), recargo de sociedad cerrada de servicios (s.441), dividendos y retención del 25 %, obligaciones de cada socia en su país, transparencia fiscal internacional (art. 100 LIS) y coste anual cerrado.
15 preguntas por reunión, ordenadas de más a menos riesgo, cada una con la fuente oficial que la motiva (revenue.ie, cro.ie, boe.es).`;

export const PROMPT_SUBSTANCE = `Con este perfil: [pega tu perfil], haz de abogado del diablo.
¿Dónde diría una inspección de España y una de Irlanda que está la dirección efectiva («central management and control») de mi LTD?
Dame las 8 pruebas que miraría cada una (actas, correos, firmas, banco, viajes, oficina, contratos, personal), qué tengo hoy y qué me falta.
Termina con un plan de 90 días para que la respuesta coincida con la realidad, sin inventar nada que no vaya a hacer.`;

const fmt = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const TEMPLATE = `# LTD en Irlanda con sustancia real · 45 MIN CHALLENGE

> Información general, **no es asesoramiento legal ni fiscal**. Caso inventado (Lúmina Analytics Ltd:
> Marta Quintana y Andrés Vélez). Cifras comprobadas el 4 dic. 2026 en fuentes oficiales y en las páginas
> de precios de los proveedores; cambian. Confírmalo con un chartered accountant o solicitor en Irlanda y con
> un asesor fiscal colegiado en España.

Descargables: costes-plazos-irlanda-ltd.xlsx · guia-senior-irlanda-ltd.docx · documentos-modelo-irlanda-ltd.zip ·
calendario-obligaciones-irlanda-ltd.ics · calendario-obligaciones-irlanda-ltd.csv · prompts-irlanda-ltd.md

## 1. Antes de nada: ¿te sirve?

- Te sirve si **vives o vas a vivir en Irlanda** (o allí está quien dirige de verdad) y facturas servicios a empresas de la UE.
- **No te sirve si sigues viviendo en España y diriges desde aquí.** Una sociedad con su «sede de dirección efectiva» en España es residente fiscal en España (art. 8 Ley 27/2014, boe.es), y el convenio España–Irlanda no lo arregla si la dirección está aquí. Si controlas una sociedad que paga menos del 75 % de lo que pagaría en España, puede aplicarse la transparencia fiscal internacional (art. 100 LIS; la excepción para la UE exige actividad económica real). Irlanda no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023), y tus cuentas llegan a Hacienda por CRS.

## 2. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 3. El requisito del director del EEE (s.137 Companies Act 2014)

Al menos una persona directora residente en el EEE, **o** un bono de 25.000 € en la forma prescrita (se presenta con el A1),
**o** un certificado s.140 («real and continuous link» con una actividad económica en Irlanda: Form B67, 40 €, en papel, con una declaración de Revenue de menos de 2 meses).
Bono publicado hoy: Company Formations Ireland 1.957,50 € IVA incl. por 2 años; Open Forest 1.600 € + IVA por 2 años. No es reembolsable.

## 4. Pasos en orden

1. Nombre: búsqueda en CORE; reserva opcional 25 € (28 días; se descuenta del A1 si lo presentas en plazo).
2. Constitución LTD (modelo: Info Leaflet 1, apéndice 5, del CRO) firmada y fechada por los suscriptores ante testigo.
3. Form A1 en CORE (50 €, solo online): directores, secretaría, domicilio social, actividad, capital y declaración s.137.
4. Certificado de incorporación. El CRO publica cada día por qué fecha va: el 4 dic. 2026 tramitaba los A1 ordinarios del 17 nov.
5. RBO en 5 meses (gratis, online). Quien no tenga PPSN: Form VIF con testigo presencial (desde el 30 abr. 2026) → IPN.
6. Revenue: sin directores residentes en Irlanda no hay eRegistration → TR2 en papel (TR2 FT si la sociedad no es residente). Sociedades en 30 días desde que empiezas a operar.
7. IVA: umbral de 42.500 € en servicios y 85.000 € en bienes; para facturar B2B a la UE con inversión del sujeto pasivo, regístrate desde el principio (confírmalo con tu contable).
8. Banco, nómina y sustancia.

## 5. Coste del caso (IVA incluido)

| Concepto | Año 1 | Años siguientes |
|---|---|---|
${COSTS.year1.map((c) => `| ${c.k} | ${fmt(c.v)} € | ${c.once ? "—" : fmt(c.v) + " €"} |`).join("\n")}
| **Total** | **${fmt(COSTS.total1)} €** | **${fmt(COSTS.totalNext)} €** |

Sin directora en el EEE, suma el bono: 1.957,50 € cada 2 años. Nóminas y seguros, aparte.

## 6. Impuesto (hoja «Impuesto»)

12,5 % sobre beneficio comercial y 25 % sobre rentas no comerciales (revenue.ie). Caso: 40.000 € comerciales → 5.000 €; 2.000 € de intereses → 500 €.
Sociedad cerrada de servicios profesionales (s.441): recargo del 15 % sobre la mitad de la renta de servicios no repartida en 18 meses (y 20 % sobre la renta pasiva); en el caso, hasta 2.625 €.
Dividendos: retención del 25 % salvo exención por declaración.

## 7. Calendario (caso: incorporación el 25 ene. 2027)

- RBO: 5 meses desde la incorporación → 25 jun. 2027.
- Primer B1: fecha a los 6 meses (25 jul. 2027) y 56 días para presentarlo → 19 sep. 2027 (20 €). Tarde: 100 € + 3 €/día hasta 1.200 €.
- CT1 del ejercicio a 31 dic. 2027: 23 sep. 2028 (presentando y pagando por ROS).
- Sin impuesto a cuenta el primer ejercicio si el impuesto es inferior a 200.000 €.

## 8. Prompts

\`\`\`
${PROMPT_REVIEW}
\`\`\`

\`\`\`
${PROMPT_ADVISER}
\`\`\`

\`\`\`
${PROMPT_SUBSTANCE}
\`\`\`
`;

export const CHECKLIST = [
  { key: "encaje", label: "Encaje honesto", detail: "Sabes dónde vivirá quien dirige y has descartado la LTD si sigues dirigiendo desde España." },
  { key: "s137", label: "Requisito s.137 resuelto", detail: "Directora residente en el EEE, bono de 25.000 € o certificado s.140, elegido y presupuestado." },
  { key: "cargos", label: "Cargos completos", detail: "Al menos un director y una secretaría distinta si el director es único; consentimientos firmados." },
  { key: "constitucion", label: "Constitución y A1", detail: "Modelo LTD adaptado, firmas con testigo y fecha, y A1 listo en CORE (50 €)." },
  { key: "rbo", label: "RBO en 5 meses", detail: "Titulares reales registrados; VIF con testigo presencial para quien no tiene PPSN." },
  { key: "revenue", label: "Alta en Revenue", detail: "TR2 o eRegistration según tus directores; sociedades en 30 días; decisión sobre el IVA." },
  { key: "impuesto", label: "Impuesto calculado", detail: "12,5 % comercial, 25 % no comercial y el recargo s.441 si no repartes." },
  { key: "sustancia", label: "Sustancia documentada", detail: "Consejos en Irlanda con acta, oficina, banco operado desde allí y contratos firmados allí." },
  { key: "calendario", label: "Calendario importado", detail: "RBO, B1 (56 días), CT1 y renovaciones en tu agenda con aviso de 7 días." },
  { key: "asesores", label: "Dos asesores", detail: "Preguntas enviadas a un chartered accountant irlandés y a un asesor fiscal colegiado en España." },
] as const;

const L_CRO = { label: "CRO · CORE (registro y formularios)", url: "https://core.cro.ie/" };
const L_RBO = { label: "RBO · preguntas frecuentes", url: "https://rbo.gov.ie/faqs/" };
const L_VIF = { label: "CRO · Form VIF (personas sin PPSN)", url: "https://cro.ie/services-and-help/core/core-help/new-form-vif/" };
const L_S137 = { label: "CRO · Leaflet 17 (director del EEE)", url: "https://cro.ie/information-leaflets/european-economic-area-resident-director-leaflet-17" };

export const VIDEO: VideoScript = {
  slug: "irlanda-ltd",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Vas a montar una LTD en Irlanda, con sus plazos, su coste real y la sustancia que pide la ley."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Esto es lo que te llevas: el plan completo de una LTD irlandesa, con el caso montado."],
        [5000, "El coste del primer año y de cada año siguiente, concepto a concepto y con su fuente."],
        [10500, "El cronograma día a día, del nombre al alta en Revenue."],
        [15500, "Y el calendario de obligaciones en tu agenda. El caso es inventado; los trámites y las tasas, no."],
      ],
    },
    {
      id: "encaje",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Antes de gastar un euro, la pregunta honesta: ¿te sirve?"],
        [4500, "Te sirve si vives en Irlanda, o vas a vivir, y desde allí se dirige la empresa."],
        [10000, "Si sigues en España y diriges desde aquí, la sociedad es residente fiscal en España: artículo 8 de la Ley del Impuesto sobre Sociedades."],
        [17500, "Y si pagas menos del 75 % de lo que pagarías aquí, puede aplicarse la transparencia fiscal internacional."],
        [22000, "Irlanda no está en la lista española de paraísos, y tus cuentas llegan a Hacienda por CRS."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "¿Quién te la constituye? Comparamos tres vías con precio publicado."],
        [4500, "Hacerlo tú en CORE: 50 euros de tasa, pero la constitución y las firmas son cosa tuya."],
        [9500, "Open Forest: precio de entrada bajo, con el IVA aparte y el domicilio como extra."],
        [14000, "Elegimos Company Formations Ireland, la antigua Company Bureau: 295 euros con IVA y tasa del CRO."],
        [19500, "Y sus servicios de domicilio y secretaría, con precio cerrado por año."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas: CORE, del registro mercantil irlandés, y el registro de titulares reales, el RBO."],
        [6000, "Revenue, para el alta fiscal. Y el proveedor que elijas."],
        [11000, "Wise Business para cobrar: 60 euros de alta y sin cuota mensual."],
        [15500, "Todavía no pagues nada: primero, el plan."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 17000,
      captions: [
        [0, "Descarga los seis archivos del challenge."],
        [3500, "La hoja de costes y plazos, la guía senior y los documentos modelo."],
        [9500, "El calendario de obligaciones, en .ics y en CSV, y los prompts para revisar documentos."],
      ],
    },
    {
      id: "caso",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "perfil",
      captions: [
        [0, "El caso, inventado: Lúmina Analytics, analítica de datos para empresas."],
        [4500, "Marta Quintana tiene el 70 % y se muda de Madrid a Cork en enero."],
        [9500, "Andrés Vélez, el 30 %, vive en Medellín y no tiene número personal irlandés, el PPSN."],
        [14500, "Clientes en Irlanda, Alemania y Países Bajos. Beneficio previsto: 40.000 euros."],
        [19500, "Te toca: escribe tu perfil en la pestaña Supuestos."],
      ],
    },
    {
      id: "residencia",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Dos reglas deciden dónde tributa la sociedad."],
        [4000, "Irlanda: si se constituye allí, es residente, salvo que un convenio diga otra cosa."],
        [9500, "España: es residente si su dirección efectiva está aquí. Las dos pueden reclamarla."],
        [15000, "Entonces manda el convenio España–Irlanda. Por eso importa dónde se decide de verdad."],
        [20000, "Marta decide en Cork. Ahí está la sustancia."],
      ],
    },
    {
      id: "director-eee",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "director",
      captions: [
        [0, "El requisito que más confunde: el artículo 137 de la ley de sociedades."],
        [4500, "La LTD necesita al menos una persona directora residente en el EEE."],
        [9000, "Si no la tienes: un bono de 25.000 euros. Hoy cuesta 1.957,50 euros por dos años, y no se devuelve."],
        [15500, "O el certificado de la sección 140: vínculo real con una actividad en Irlanda, formulario B67 y declaración de Revenue."],
        [21500, "Marta cumple. Te toca: elige tu vía."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "nombre",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Paso uno: el nombre. Lo buscamos en CORE."],
        [4000, "Lúmina Analytics Limited: libre. Una LTD termina en Limited o Teoranta."],
        [9500, "Reservarlo cuesta 25 euros y te lo guarda 28 días."],
        [14000, "Si presentas el A1 dentro de ese plazo, esos 25 euros se descuentan de la tasa."],
      ],
    },
    {
      id: "constitucion",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Paso dos: la constitución. Una LTD tiene un solo documento."],
        [4500, "El CRO incluye un modelo de constitución para LTD en su folleto número 1."],
        [9500, "Lo adaptamos: objeto, acciones, número de directores y dónde se reúne el consejo."],
        [15500, "Nosotros añadimos: los consejos se celebran en Irlanda. Es sustancia por escrito."],
        [20000, "Los suscriptores firman y fechan ante testigo."],
      ],
    },
    {
      id: "a1",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Paso tres: el formulario A1 en CORE. Solo online, 50 euros."],
        [4500, "Directores: Marta, con dirección en Cork. Andrés, en Medellín."],
        [9500, "Secretaría: el servicio del proveedor. Y recuerda: una directora única no puede ser también secretaria."],
        [15000, "Domicilio social, actividad y capital: 100 acciones de un euro."],
        [20000, "Y la declaración del 137: tenemos directora residente en el EEE."],
        [24000, "El proveedor lo presenta y el CRO lo tramita por fecha de entrada."],
      ],
    },
    {
      id: "plazos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "constituir",
      captions: [
        [0, "¿Cuánto tarda? El CRO publica cada día por qué fecha va."],
        [4500, "El 4 de diciembre tramitaba los A1 ordinarios del 17 de noviembre: unas dos semanas y media."],
        [11000, "El cronograma de la hoja lo calcula en días hábiles."],
        [15000, "El error que más retrasa: una firma sin testigo o sin fecha. Vuelve atrás y pierdes el turno."],
        [20500, "Te toca: prepara tu A1 con los documentos modelo."],
      ],
    },
    {
      id: "rbo",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "rbo",
      captions: [
        [0, "Paso cuatro: el registro de titulares reales, el RBO."],
        [4000, "Tienes cinco meses desde la incorporación. Es gratis y online."],
        [9000, "Marta y Andrés superan el 25 %: los dos son titulares reales."],
        [13500, "Andrés no tiene PPSN: presenta el formulario VIF y recibe un número de persona identificada."],
        [19000, "Desde el 30 de abril de 2026, el VIF se firma ante testigo en persona. Te toca."],
      ],
    },
    {
      id: "revenue",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Paso cinco: Revenue. Sociedades, IVA y nómina."],
        [4500, "Ojo: sin directores residentes en Irlanda, no hay alta online. Va en papel, con el TR2."],
        [11000, "Marta ya vive en Cork: con su PPSN, el alta va por eRegistration."],
        [16000, "Sociedades, en los 30 días desde que empiezas a operar."],
        [20000, "Y adjunta pruebas de actividad: contrato del coworking, contratos y facturas."],
      ],
    },
    {
      id: "iva",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El IVA. El umbral en servicios es de 42.500 euros; en bienes, 85.000."],
        [5000, "Pero Lúmina factura a empresas de Alemania y Países Bajos."],
        [9500, "Para facturar B2B en la UE con inversión del sujeto pasivo y presentar la declaración VIES, necesitas estar registrada."],
        [16500, "Así que pedimos el IVA desde el principio. Confírmalo con tu contable."],
      ],
    },
    {
      id: "impuesto",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "costes",
      captions: [
        [0, "Pestaña Impuesto. El 12,5 % es para el beneficio comercial."],
        [4500, "40.000 euros de beneficio: 5.000 de impuesto."],
        [8500, "Los 2.000 euros de intereses van al 25 %: 500 más."],
        [12500, "Y la joya que nadie cuenta: una sociedad cerrada de servicios profesionales paga un recargo si no reparte."],
        [18500, "El 15 % sobre la mitad de lo no repartido en 18 meses. En el caso, hasta 2.625 euros."],
        [22500, "Te toca: pon tus cifras."],
      ],
    },
    {
      id: "sustancia",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La sustancia que pide la realidad, no un papel."],
        [4000, "Consejos en Irlanda con acta. Oficina, aunque sea un coworking."],
        [9000, "El banco y los contratos, operados desde allí. Y una persona en nómina."],
        [14000, "Revenue lo mira para el IVA y España lo mira para decidir la residencia."],
        [18500, "Si una inspección leyera tus correos, ¿dónde diría que se decide?"],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "banca",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "La banca. Comparamos Wise Business, Revolut Business y AIB."],
        [5000, "Wise: 60 euros de alta, sin cuota, y cobra en varias divisas. Sus datos en euros son belgas."],
        [11500, "Revolut Business da IBAN irlandés, desde 10 euros al mes."],
        [16000, "AIB te identifica en sucursal y, si una directora no reside, pide documentos extra."],
        [20000, "Para Lúmina: Wise para cobrar y, con Marta en Cork, un banco irlandés después."],
      ],
    },
    {
      id: "calendario",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario. Constituida el 25 de enero, el RBO vence el 25 de junio."],
        [5500, "El primer annual return, el B1, a los seis meses. Y tienes 56 días para presentarlo."],
        [11000, "Tarde: 100 euros y 3 al día, hasta 1.200."],
        [14500, "El CT1 del primer ejercicio, el 23 de septiembre de 2028. Sin pago a cuenta el primer año si el impuesto es menor de 200.000."],
        [21000, "Te toca: importa el calendario."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Las triquiñuelas legales de quien lo ha hecho muchas veces."],
        [4000, "Reserva el nombre solo si vas a tardar: los 25 euros se descuentan del A1."],
        [9000, "Quien no tenga PPSN: VIF con testigo antes de constituir, no después."],
        [14000, "El bono dura dos años: pon la renovación en el calendario el primer día."],
        [19000, "Y escribe Irlanda en el acta de cada consejo: lugar, hora y quién asistió."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Cuatro errores caros."],
        [3500, "Firmar como directora y secretaria a la vez: el CRO rechaza el formulario."],
        [8000, "Contar con el alta online en Revenue sin directores residentes."],
        [12500, "No repartir y comerse el recargo de servicios."],
        [16500, "Y creer que una LTD irlandesa cambia dónde tributas tú."],
      ],
    },
    {
      id: "asesores",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso: dos asesores, uno en cada país."],
        [4000, "Con el prompt de preguntas preparas las dos reuniones en diez minutos."],
        [9000, "La primera pregunta: con mis consejos en Cork, ¿dónde está la dirección efectiva?"],
        [14500, "Y pide un precio anual cerrado por escrito. Te toca."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "resumen",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final del caso."],
        [3500, "Requisito del 137: cumplido. Cargos completos. RBO y Revenue en el calendario."],
        [9500, "Coste del año 1: 3.767 euros. Cada año siguiente: 3.412."],
        [14500, "Y dos asesores con las preguntas preparadas."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu LTD irlandesa planificada, con números, plazos y sustancia."],
        [5000, "Te llevas la hoja, la guía, los modelos, el calendario y los prompts."],
        [11000, "Siguiente challenge: Malta, Ltd y su sistema de devoluciones."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "perfil",
      title: "Escribe tu perfil y tus supuestos",
      minutes: 4,
      steps: [
        "Abre costes-plazos-irlanda-ltd.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Supuestos: cambia las celdas amarillas por tus datos (personas, dónde viven, beneficio, ingresos pasivos).",
        "Escribe en una línea desde dónde se tomarán las decisiones. Si la respuesta es «desde España», lee el apartado 1 de guia-senior-irlanda-ltd.docx antes de seguir.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "director",
      title: "Elige tu vía para el requisito del artículo 137",
      minutes: 3,
      steps: [
        "¿Alguna persona directora reside en el EEE? Escribe «sí» o «no» en Supuestos, celda C8.",
        "Si es «no»: compara el bono (Company Formations Ireland 1.957,50 € IVA incl. por 2 años; Open Forest 1.600 € + IVA) con el certificado s.140 (Form B67, 40 €, solo si tienes vínculo real con una actividad en Irlanda).",
        "Mira cómo cambia el total del año 1 en la pestaña Costes.",
      ],
      links: [L_S137, { label: "Bono · Company Formations Ireland", url: "https://www.companyformations.ie/corporate-secretarial-services/irish-non-resident-director-bond/" }],
    },
    {
      id: "constituir",
      title: "Prepara el A1 con los documentos modelo",
      minutes: 7,
      steps: [
        "Descomprime documentos-modelo-irlanda-ltd.zip y abre 01-checklist-documentacion.md: marca lo que ya tienes (pasaportes, prueba de domicilio, PPSN o VIF).",
        "Rellena 02-consentimiento-cargos.docx y 03-notas-constitucion-ltd.docx con tus datos (son modelos: los revisa tu proveedor o un solicitor).",
        "Pestaña Cronograma: escribe tu fecha de inicio en C3 y mira la fecha estimada de incorporación.",
        "Si vas con proveedor, pide por escrito qué incluye el paquete y qué no (domicilio, secretaría, RBO, bono).",
      ],
      links: [L_CRO, { label: "Company Formations Ireland · precios", url: "https://www.companyformations.ie/company-formations/company-formations-price-list/" }],
    },
    {
      id: "rbo",
      title: "Planifica el RBO",
      minutes: 3,
      steps: [
        "Pestaña Supuestos: lista los titulares reales (más del 25 %) en las filas de titulares.",
        "Para quien no tenga PPSN: abre el Form VIF del CRO y busca dónde firmarlo ante testigo en persona.",
        "Comprueba el vencimiento (5 meses desde la incorporación) en la pestaña Calendario.",
      ],
      links: [L_RBO, L_VIF],
    },
    {
      id: "costes",
      title: "Calcula costes e impuesto",
      minutes: 6,
      steps: [
        "Pestaña Costes: sustituye los precios por los de tu proveedor (columna C), el IVA que haya que sumar (D) y si se paga una vez o cada año (F).",
        "Pestaña Impuesto: pon tu beneficio comercial (C4), tus ingresos pasivos (C5) y lo que piensas repartir (C6).",
        "Mira el recargo s.441 estimado: si no piensas repartir, llévalo como pregunta a tu contable.",
        "Pestaña Comparativa: ajusta los pesos (suman 100) y mira si Irlanda sigue ganando a tus alternativas.",
      ],
      links: [{ label: "Revenue · recargo de sociedades cerradas", url: "https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/close-companies/surcharge.aspx" }],
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 3,
      steps: [
        "Abre calendario-obligaciones-irlanda-ltd.ics con tu agenda (Google Calendar: Configuración → Importar y exportar → Importar).",
        "Si tu fecha de incorporación no es la del caso, cámbiala en la pestaña Calendario de la hoja: las fechas se recalculan; usa el CSV para importarlas.",
        "Comprueba que cada evento tiene aviso 7 días antes.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las dos reuniones",
      minutes: 5,
      steps: [
        "Abre prompts-irlanda-ltd.md y pega el prompt de preguntas en tu IA con tus datos.",
        "Revisa las 30 preguntas: borra las que no apliquen y añade las dudas que dejaste en la hoja.",
        "Envíalas con 48 h de antelación a un chartered accountant irlandés y a un asesor fiscal colegiado en España, y pide precio anual cerrado.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "LTD en Irlanda: pasos, costes, calendario y prompts",
  template: TEMPLATE,
  filename: "irlanda-ltd-plan.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu LTD irlandesa planificada: requisito del EEE resuelto, A1 listo, RBO y Revenue en plazo, coste anual y sustancia documentada.",
  template: "Hoja de costes, impuesto, cronograma y comparativa; guía senior; documentos modelo; calendario .ics/.csv y prompts.",
  checklist: "Encaje, s.137, cargos, constitución y A1, RBO, Revenue, impuesto, sustancia, calendario y dos asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir la LTD con precio cerrado",
      pick: {
        name: "Company Formations Ireland (antes Company Bureau)",
        signup: "https://www.companyformations.ie/company-formations/company-formations-price-list/",
        why: "Paquete LTD con tasa del CRO, revisión del nombre y constitución redactada, y servicios anuales de domicilio, secretaría y bono con precio publicado.",
        plan: "LTD 295 € (Digital Pack 249 €), IVA y tasa del CRO incluidos; domicilio desde 375 € + IVA/año; secretaría con mantenimiento y B1 595 € + IVA/año; bono s.137 1.957,50 € IVA incl. por 2 años.",
      },
      reason:
        "Para quien constituye desde fuera, lo caro no es la tasa de 50 €: es que el A1 vuelva atrás por una firma o una secretaría mal puesta. Company Formations Ireland publica el precio de todo lo que puede faltar (domicilio, secretaría, B1, bono) con IVA, así que el coste del año 1 se cierra antes de empezar. Open Forest es más barato en la primera línea pero suma IVA y extras; CORE directo solo compensa si ya has constituido antes.",
      alternatives: [
        {
          name: "Open Forest",
          signup: "https://openforest.co/pricing",
          why: "Paquete anual con constitución, secretaría, annual return y RBO; IPN para personas sin PPSN.",
          plan: "Compliant Company Package 199 €/año + IVA (oferta; precio estándar 348 €); domicilio 199 €/año; IPN 75 €/persona; bono 1.600 € + IVA por 2 años.",
        },
        {
          name: "CORE del CRO (hazlo tú)",
          signup: "https://core.cro.ie/",
          why: "La vía oficial: alta gratuita en CORE, A1 online y pago de la tasa con tarjeta.",
          plan: "Form A1 50 € (solo online); reserva de nombre 25 € (se descuenta del A1 si lo presentas en 28 días).",
        },
      ],
    },
    {
      job: "Registrar a los titulares reales",
      pick: {
        name: "RBO (Register of Beneficial Ownership)",
        signup: "https://rbo.gov.ie/faqs/",
        why: "Registro obligatorio en 5 meses desde la incorporación; la presentación es gratuita y online.",
        plan: "Gratis. Quien no tenga PPSN presenta antes el Form VIF del CRO (con testigo presencial desde el 30 abr. 2026) para obtener un IPN.",
      },
      reason:
        "No hay alternativa: es un registro legal. Lo que sí eliges es quién lo presenta. Si tu proveedor lo incluye (Open Forest lo hace en su paquete), pídelo por escrito; si no, se hace en diez minutos con los datos de cada titular.",
      alternatives: [
        {
          name: "Open Forest (RBO incluido)",
          signup: "https://openforest.co/pricing",
          why: "Incluye la presentación del RBO en su paquete anual.",
          plan: "Dentro del Compliant Company Package (199 €/año + IVA, oferta).",
        },
        {
          name: "Form VIF del CRO",
          signup: "https://cro.ie/services-and-help/core/core-help/new-form-vif/",
          why: "Para directores y titulares sin PPSN: da el IPN que piden el A1 y el RBO.",
          plan: "Tasa del CRO: confírmala en cro.ie; firma ante testigo en persona.",
        },
      ],
    },
    {
      job: "Darse de alta en Revenue (sociedades, IVA y nómina)",
      pick: {
        name: "Revenue · eRegistration o TR2",
        signup: "https://www.revenue.ie/en/starting-a-business/registering-for-tax/eregistration.aspx",
        why: "Alta online si hay directores residentes en Irlanda; si no, TR2 en papel (TR2 FT para sociedades no residentes).",
        plan: "Gratis. Sociedades en 30 días desde que empiezas a operar; IVA obligatorio desde 42.500 € en servicios.",
      },
      reason:
        "El alta la hace Revenue y no tiene precio; lo que cambia es el canal. Con Marta ya residente en Cork y con PPSN, eRegistration evita el papel. Un contable irlandés puede hacerlo por ti como agente en ROS, y es quien después presenta el CT1.",
      alternatives: [
        {
          name: "Revenue · TR2 (FT) para no residentes",
          signup: "https://www.revenue.ie/en/self-assessment-and-self-employment/documents/form-tr2-non-resident.pdf",
          why: "El formulario en papel cuando ninguna directora reside en Irlanda.",
          plan: "Gratis.",
        },
        {
          name: "Contable como agente en ROS (Open Forest)",
          signup: "https://openforest.co/pricing",
          why: "Presenta el alta, el IVA y el CT1 por ti.",
          plan: "Referencia publicada: contabilidad 79, 149 o 249 €/mes + IVA (confirma qué incluye cada plan).",
        },
      ],
    },
    {
      job: "Cobrar en euros y otras divisas",
      pick: {
        name: "Wise Business",
        signup: "https://wise.com/register/?profileType=BUSINESS",
        why: "Cuenta multidivisa sin cuota mensual y cambio al tipo real; datos de cuenta en EUR (IBAN belga) y otras divisas.",
        plan: "Comisión única de 60 € para activar la cuenta; sin cuota mensual (wise.com/ie/pricing/business).",
      },
      reason:
        "Una LTD recién creada con un socio fuera del EEE tarda en conseguir banco irlandés tradicional. Wise se abre en remoto y cobra SEPA en euros desde el primer cliente. Su IBAN es belga: si alguien te pide IBAN irlandés, Revolut Business lo da en todos sus planes, y AIB cuando Marta pueda ir a una sucursal.",
      alternatives: [
        {
          name: "Revolut Business",
          signup: "https://business.revolut.com/signup",
          why: "IBAN irlandés en todos los planes, tarjetas para el equipo y multidivisa.",
          plan: "Basic 10 €/mes, Grow 35 €/mes, Scale 125 €/mes (Irlanda; confirma en su web).",
        },
        {
          name: "AIB (cuenta de empresa)",
          signup: "https://www.aib.ie/content/dam/frontdoor/business/docs/products/current-accounts/bao-01-form.pdf",
          why: "Banco irlandés tradicional: credibilidad local y relación para crédito.",
          plan: "Comisiones según tarifa de AIB; formulario BAO.01, identificación en sucursal y documentos extra si un director no reside.",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-irlanda-ltd.xlsx",
      label: "Hoja de costes, impuesto, cronograma y comparativa (Excel / Google Sheets)",
      description:
        "Siete pestañas: Supuestos, Costes (año 1 y siguientes, con el bono s.137 si no hay director del EEE), Impuesto (12,5 %, 25 % y recargo s.441), Cronograma día a día con WORKDAY, Calendario, Comparativa ponderada con 4 alternativas y Fuentes oficiales con fecha.",
    },
    {
      file: "guia-senior-irlanda-ltd.docx",
      label: "Guía senior de la LTD irlandesa (Word)",
      description:
        "Cuándo sirve y cuándo no, requisitos, pasos con plazos, documentos, banca, obligaciones anuales, riesgos, pros y contras, preguntas para el proveedor y para tus dos asesores. Con fuentes oficiales y fecha.",
    },
    {
      file: "documentos-modelo-irlanda-ltd.zip",
      label: "Documentos modelo y checklist de documentación (ZIP)",
      description:
        "Checklist de apostillas, traducciones y copias; consentimiento de cargos; notas para la constitución LTD; acta del primer consejo; contrato de domiciliación; pacto de socios básico; carta al banco y poder. Modelos que debe revisar un profesional en Irlanda.",
    },
    {
      file: "calendario-obligaciones-irlanda-ltd.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "RBO, primer B1, CT1, IVA, renovación del bono y consejos trimestrales del caso, con aviso 7 días antes. Se importa en Google Calendar, Outlook o Apple Calendar.",
    },
    {
      file: "calendario-obligaciones-irlanda-ltd.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con su regla de cálculo y su fuente, para adaptarlas a tu fecha de incorporación.",
    },
    {
      file: "prompts-irlanda-ltd.md",
      label: "Prompts para revisar documentos y preparar a tus asesores",
      description: "Revisión de documentos societarios, preguntas para el contable irlandés y el asesor español, y el abogado del diablo sobre la dirección efectiva.",
    },
  ],
  tricks: [
    {
      title: "Una directora residente en España cumple el 137, pero ese no es el problema",
      body: "España está en el EEE: una directora que vive en Madrid evita el bono de 25.000 €. Pero si decide desde Madrid, la sociedad puede ser residente fiscal en España (art. 8 LIS). El requisito societario se cumple; el fiscal, no. Decide primero dónde vas a vivir.",
    },
    {
      title: "Reserva el nombre solo si vas a tardar",
      body: "La reserva cuesta 25 € y guarda el nombre 28 días; si presentas el A1 dentro de ese plazo, se descuentan de la tasa. Si tu A1 está listo hoy, no reserves: presenta.",
    },
    {
      title: "El VIF, antes que el A1",
      body: "Quien no tenga PPSN necesita un IPN, y desde el 30 de abril de 2026 el Form VIF se firma ante testigo en persona. Hazlo antes de constituir: es lo que más retrasa a los socios que viven fuera.",
    },
    {
      title: "Sin directores residentes en Irlanda, Revenue va en papel",
      body: "eRegistration no está disponible para sociedades sin directores residentes en Irlanda: toca el TR2 (o TR2 FT). Cuéntalo en el cronograma o encarga el alta a un contable que actúe como agente en ROS.",
    },
    {
      title: "Adjunta pruebas de actividad al pedir el IVA",
      body: "El manual de Revenue (TDM 38-01-03b) lista lo que sirve: contrato de alquiler o del coworking, contratos con clientes, facturas, listas de clientes y proveedores, proyecciones. Envíalo con la solicitud y te ahorras la ronda de preguntas.",
    },
    {
      title: "El recargo de servicios se evita repartiendo a tiempo",
      body: "Una sociedad cerrada de servicios profesionales que no reparte en 18 meses paga el 15 % sobre la mitad de esa renta no repartida (s.441), además del 20 % sobre la renta pasiva. Decide con tu contable cuánto repartir antes de que venza el plazo.",
    },
    {
      title: "Un retraso en el B1 ya no te quita la exención de auditoría; dos, sí",
      body: "Desde el 16 de julio de 2025, la exención de auditoría se pierde 2 años si presentas tarde más de una vez en 5 años. Una sola vez cuesta la multa (100 € + 3 €/día hasta 1.200 €). Pon el B1 en el calendario con 14 días de margen.",
    },
    {
      title: "El acta dice dónde se decide",
      body: "Cada consejo con lugar, hora, asistentes y decisiones. Si las actas dicen «Cork» y los correos de las decisiones salen de Cork, la dirección efectiva está donde dices. Si no, una inspección leerá los correos antes que las actas.",
    },
  ],
};
