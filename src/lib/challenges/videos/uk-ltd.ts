import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 72 · Reino Unido: Ltd en 24 horas desde fuera, Companies House
//  y cuenta en libras. Línea GLOBAL.
//
//  El caso que se construye en pantalla es INVENTADO: «Brisa Studio Ltd»,
//  el estudio de diseño de producto de Inés Aranda (mexicana, vive en Ciudad
//  de México, única socia y directora). Sus clientes son startups de Londres
//  que prefieren contratar a un proveedor con Ltd británica.
//
//  Herramientas, por orden: GOV.UK One Login (verificación de identidad),
//  1st Formations (paquete para no residentes, que verifica como ACSP),
//  Companies House, HMRC y Wise Business.
//
//  ⚠︎ Cifras comprobadas el 4 dic. 2026 en gov.uk (Companies House y HMRC),
//  legislation.gov.uk, boe.es y en las páginas de precios de cada proveedor.
//  Cambian. No es asesoramiento legal ni fiscal.
//
//  Los descargables se generan con scripts/challenges/uk-ltd/build.py en
//  private/challenges/uk-ltd/. COSTS y CT_CASE de aquí son los de esa hoja.
// ══════════════════════════════════════════════════════════

/** Coste del caso en GBP (IVA incluido): año 1 y cada año siguiente. Hoja «Costes». */
export const COSTS = {
  total1: 975.59,
  totalNext: 1098.79,
} as const;

/** Impuesto del caso: beneficio de 60.000 £ con desgravación marginal. */
export const CT_CASE = { profit: 60000, main: 15000, relief: 2850, ct: 12150 } as const;

export const PERFIL_TEMPLATE = `Actividad y clientes (país, B2B/B2C, moneda):
Dónde vive cada persona socia y directora (país de residencia fiscal):
Desde dónde se tomarán las decisiones (contratos, banco, estrategia):
¿Alguien del equipo vive en el Reino Unido o va a vivir?:
Por qué quieres una Ltd británica (clientes, pasarelas, imagen, inversión):
Domicilio en el Reino Unido (propio o servicio):
Facturación y beneficio previstos del año 1 (GBP):
¿Otras sociedades que controlas? (sociedades asociadas):
Presupuesto anual máximo para mantener la sociedad:`;

export const PERFIL_EXAMPLE = `Actividad: diseño de producto (UX/UI) para startups de Londres, factura en GBP (caso inventado)
Socia y directora única: Inés Aranda, 100 %, residente en Ciudad de México
Decisiones: Inés, desde Ciudad de México
Equipo en el Reino Unido: nadie
Por qué: sus clientes piden proveedor con Ltd y cuenta en libras
Domicilio: servicio del proveedor (domicilio social, de servicio y comercial)
Facturación año 1: 95.000 £ · beneficio previsto: 60.000 £
Otras sociedades: ninguna
Presupuesto: máximo 1.500 £/año`;

export const PROMPT_REVIEW = `Actúa como revisor de documentos societarios del Reino Unido. No das asesoramiento legal ni fiscal: señalas dudas para un accountant o un solicitor.
Te pego [los artículos / el acta / el contrato de domicilio / el pacto de socios] de una private company limited by shares (Companies Act 2006).
1. Resume en 10 líneas qué dice y qué obliga a cada persona.
2. Lista lo que falta o choca con la Companies Act 2006 y con los cambios de la Economic Crime and Corporate Transparency Act 2023 (verificación de identidad, domicilio apropiado, correo registrado).
3. Marca con (verificar) cada punto que dependa de un dato que no está en el texto.
4. Termina con 8 preguntas concretas para el profesional que lo revise.
Responde en español de España, en tablas cuando compares.`;

export const PROMPT_ADVISER = `Prepara las preguntas para dos reuniones: un accountant en el Reino Unido y un asesor fiscal en mi país de residencia ([país]).
Datos: Ltd británica de servicios digitales; directora [dónde vive]; socias [dónde viven]; decisiones desde [lugar]; clientes en [países]; beneficio previsto [importe en GBP]; sociedades asociadas [número].
Agrupa en: residencia de la sociedad (incorporación en el Reino Unido, dirección efectiva y el convenio entre los dos países), establecimiento a efectos de IVA (VAT Notice 700/1, sección 9.2), Corporation Tax (19 %, 25 % y desgravación marginal), registro en HMRC y UTR, nómina o dividendos y cómo tributa cada uno en mi país, calendario (confirmation statement, cuentas, CT600) y coste anual cerrado.
15 preguntas por reunión, ordenadas de más a menos riesgo, cada una con la fuente oficial que la motiva (gov.uk, legislation.gov.uk o la autoridad fiscal de mi país).`;

export const PROMPT_SPAIN = `Vivo en España y quiero abrir una Ltd en el Reino Unido. Haz de abogado del diablo, sin asesorarme:
1. Con el art. 8 de la Ley 27/2014 y el art. 4.3 del Convenio España–Reino Unido de 2013, ¿dónde sería residente la sociedad si la dirijo desde España?
2. ¿Qué pasaría con la transparencia fiscal internacional (art. 100 LIS), teniendo en cuenta que el Reino Unido no está en la UE?
3. ¿Qué tendría que declarar yo en España y qué información llega a Hacienda por CRS?
4. ¿Qué coste tendría cumplir en los dos países?
Cita las fuentes (boe.es, hacienda.gob.es, gov.uk) y termina con 10 preguntas para un asesor fiscal colegiado.`;

export const TEMPLATE = `# Ltd en el Reino Unido desde fuera · 45 MIN CHALLENGE

> Información general, **no es asesoramiento legal ni fiscal**. Caso inventado (Brisa Studio Ltd: Inés Aranda,
> residente en Ciudad de México). Cifras comprobadas el 4 dic. 2026 en gov.uk y en las páginas de precios de los
> proveedores; cambian. Confírmalo con un accountant en el Reino Unido y con un asesor fiscal de tu país de residencia.

Descargables: costes-plazos-uk-ltd.xlsx · guia-senior-uk-ltd.docx · documentos-modelo-uk-ltd.zip ·
calendario-obligaciones-uk-ltd.ics · calendario-obligaciones-uk-ltd.csv · prompts-uk-ltd.md

## 1. Cuándo NO te sirve: si vives en España

- La sociedad sería residente en España si su **sede de dirección efectiva** está aquí (art. 8 Ley 27/2014).
- El Convenio España–Reino Unido de 2013 (art. 4.3) resuelve la doble residencia de una sociedad a favor del Estado donde está su **sede de dirección efectiva**: si la diriges desde España, tributa en España.
- Transparencia fiscal internacional (art. 100 LIS): la excepción para entidades de la UE/EEE **no** cubre al Reino Unido.
- El Reino Unido no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023); sí lo están Jersey, Guernsey o la Isla de Man.
- Resultado típico: dos contabilidades, dos asesorías y el impuesto español. Consulta a un asesor fiscal colegiado antes de constituir.

## 2. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 3. Pasos en orden

1. **Verifica tu identidad antes de constituir** (obligatorio desde el 18 nov. 2025): GOV.UK One Login con pasaporte biométrico de cualquier país (gratis) o a través de un ACSP. Recibes un **personal code**.
2. Nombre libre en Companies House (termina en Limited o Ltd).
3. Domicilio social apropiado en el Reino Unido (no vale un apartado de Correos) y **correo electrónico registrado**.
4. Datos de la constitución: directora, PSC (más del 25 %), capital y acciones, código SIC, artículos modelo.
5. Constitución online: **100 £** en Companies House; normalmente en 24 horas.
6. HMRC: alta en Corporation Tax en los 3 meses desde que empiezas a operar. El UTR llega por correo (unos 15 días; más si vives fuera).
7. Banco: Wise Business (50 £ de alta) u otro que acepte directores no residentes.
8. Registros, confirmation statement y cuentas.

## 4. Coste del caso (GBP, IVA incluido)

Año 1: **${COSTS.total1.toLocaleString("es-ES")} £** · cada año siguiente: **${COSTS.totalNext.toLocaleString("es-ES")} £**. Desglose en la pestaña Costes.

## 5. Corporation Tax (año fiscal 2026)

19 % hasta 50.000 £ de beneficio; 25 % desde 250.000 £; entre medias, desgravación marginal con fracción 3/200.
Los límites se dividen entre las sociedades asociadas y se reducen en periodos cortos.
Caso: 60.000 £ → 15.000 £ − (250.000 − 60.000) × 3/200 = 12.150 £ (20,25 % efectivo).

## 6. IVA

Umbral de registro: 90.000 £. Pero si la sociedad no tiene establecimiento en el Reino Unido, HMRC la trata como no establecida y **no hay umbral**. Un domicilio registrado, de servicio o virtual **no basta** para crear establecimiento (VAT Notice 700/1, 9.2).

## 7. Calendario (caso: constituida el 12 ene. 2027)

- Alta en Corporation Tax: antes del 12 abr. 2027 (3 meses desde que empieza a operar).
- Confirmation statement: 26 ene. 2028 (50 £).
- Primeras cuentas: 12 oct. 2028 (21 meses desde la constitución).
- Pago del Corporation Tax del primer periodo: 9 meses y 1 día tras su fin; CT600: 12 meses.

## 8. Prompts

\`\`\`
${PROMPT_REVIEW}
\`\`\`

\`\`\`
${PROMPT_ADVISER}
\`\`\`

\`\`\`
${PROMPT_SPAIN}
\`\`\`
`;

export const CHECKLIST = [
  { key: "encaje", label: "Encaje honesto", detail: "Sabes desde dónde se dirige la sociedad; si es desde España, has hablado con un asesor fiscal antes de seguir." },
  { key: "identidad", label: "Identidad verificada", detail: "Personal code de Companies House de cada directora y PSC (GOV.UK One Login o ACSP)." },
  { key: "domicilio", label: "Domicilio apropiado", detail: "Domicilio social en el Reino Unido (no apartado de Correos), dirección de servicio y correo registrado." },
  { key: "constitucion", label: "Datos de constitución", detail: "Nombre, SIC, capital, PSC y artículos modelo revisados antes de pagar." },
  { key: "registros", label: "Registros al día", detail: "Socios, directores y PSC; cambios de PSC comunicados en 14 días." },
  { key: "hmrc", label: "Alta en HMRC", detail: "Corporation Tax en 3 meses desde que empiezas a operar; UTR guardado." },
  { key: "impuesto", label: "Impuesto calculado", detail: "19 %, 25 % o desgravación marginal, con los límites divididos entre sociedades asociadas." },
  { key: "iva", label: "IVA decidido", detail: "Sabes si eres establecida o no establecida y si necesitas registrarte por debajo de 90.000 £." },
  { key: "calendario", label: "Calendario importado", detail: "Confirmation statement, cuentas, pago y CT600 con aviso 7 días antes." },
  { key: "asesores", label: "Dos asesores", detail: "Preguntas enviadas a un accountant británico y a un asesor de tu país; precio anual cerrado." },
] as const;

const L_IDV = { label: "GOV.UK · verificar tu identidad para Companies House", url: "https://www.gov.uk/guidance/verify-your-identity-for-companies-house" };
const L_FEES = { label: "GOV.UK · tasas de Companies House", url: "https://www.gov.uk/government/publications/companies-house-fees/companies-house-fees" };
const L_ADDR = { label: "GOV.UK · domicilio de la sociedad", url: "https://www.gov.uk/limited-company-formation/company-address" };
const L_PSC = { label: "GOV.UK · personas con control significativo (PSC)", url: "https://www.gov.uk/guidance/people-with-significant-control-pscs" };
const L_CT = { label: "GOV.UK · tipos de Corporation Tax", url: "https://www.gov.uk/corporation-tax-rates" };
const L_VAT = { label: "GOV.UK · VAT Notice 700/1 (establecimiento)", url: "https://www.gov.uk/government/publications/vat-notice-7001-should-i-be-registered-for-vat/vat-notice-7001-should-i-be-registered-for-vat" };

export const VIDEO: VideoScript = {
  slug: "uk-ltd",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Vas a constituir una Ltd británica desde fuera, con la nueva verificación de identidad y sin sorpresas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Esto es lo que te llevas: la Ltd planificada de principio a fin, con el caso montado."],
        [5000, "El coste del primer año y de cada año siguiente, en libras y con su fuente."],
        [10500, "Tu identidad verificada, la constitución en Companies House y el alta en HMRC."],
        [15500, "Y el calendario de obligaciones en tu agenda. El caso es inventado; las tasas y los plazos, no."],
      ],
    },
    {
      id: "encaje",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Primero, la pregunta honesta: ¿te sirve?"],
        [4000, "Si vives en España y diriges desde aquí, no."],
        [7500, "La ley española hace residente a la sociedad cuya dirección efectiva está en España."],
        [12500, "Y el convenio con el Reino Unido desempata por la sede de dirección efectiva: gana España."],
        [18000, "La excepción europea de la transparencia fiscal internacional no cubre al Reino Unido."],
        [23000, "Resultado: dos contabilidades y el impuesto español. Habla antes con un asesor fiscal."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "¿Quién te la constituye? Tres vías con precio publicado."],
        [4500, "Directo en Companies House: 100 libras, pero el domicilio y la verificación son cosa tuya."],
        [10000, "Companies Made Simple: paquete internacional de 199,99 más IVA, con el primer confirmation statement."],
        [15500, "Elegimos 1st Formations, paquete para no residentes: 199,99 libras con la tasa incluida."],
        [20000, "Verifica tu identidad como agente autorizado y te da los tres domicilios un año."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas: la guía oficial de verificación de identidad y las tasas de Companies House."],
        [6000, "La búsqueda de nombres, HMRC y el proveedor."],
        [11000, "Y Wise Business para cobrar en libras: 50 libras de alta."],
        [15500, "Todavía no pagues nada: primero, la identidad y el plan."],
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
        [0, "El caso, inventado: Brisa Studio, diseño de producto."],
        [4000, "Inés Aranda vive en Ciudad de México y es la única socia y directora."],
        [9000, "Sus clientes son startups de Londres que piden un proveedor con Ltd y cuenta en libras."],
        [14500, "Beneficio previsto del primer año: 60.000 libras."],
        [19000, "Te toca: escribe tu perfil en la pestaña Supuestos."],
      ],
    },
    {
      id: "verificacion",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "identidad",
      captions: [
        [0, "Lo nuevo: desde el 18 de noviembre de 2025, verificar la identidad es obligatorio."],
        [5000, "Las directoras nuevas verifican antes de constituir. Y el periodo de transición ya terminó."],
        [10500, "Dos vías. GOV.UK One Login: gratis, con la app y un pasaporte biométrico de cualquier país."],
        [17000, "O un agente autorizado, un ACSP, que verifica desde cualquier país y puede cobrar."],
        [22000, "Al final recibes tu personal code. Es tuyo, no de la sociedad. Te toca."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "domicilios",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Los tres domicilios, que no son lo mismo."],
        [3500, "El domicilio social: una dirección física en el Reino Unido. Desde 2024 tiene que ser apropiada; un apartado de Correos no vale."],
        [11000, "La dirección de servicio de la directora, que es pública. Y la comercial."],
        [16000, "Y un correo electrónico registrado, obligatorio y que no se publica."],
        [20000, "El paquete de Inés trae los tres domicilios para un año."],
      ],
    },
    {
      id: "nombre",
      chapter: "workshop",
      ms: 18000,
      captions: [
        [0, "El nombre. Lo buscamos en Companies House."],
        [4000, "Brisa Studio Ltd: disponible. Tiene que terminar en Limited o Ltd."],
        [9500, "Si se parece mucho a otra marca, revisa también la oficina de marcas antes de pagar."],
      ],
    },
    {
      id: "datos",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Los datos de la constitución, en el formulario del proveedor."],
        [4000, "Directora: Inés, con su personal code."],
        [8500, "Persona con control significativo: Inés, con el 100 %. El umbral es más del 25 %."],
        [14000, "Capital: 100 acciones de una libra. Código SIC de diseño."],
        [19000, "Artículos modelo: los de la ley. Secretaría: opcional en una private company."],
        [24000, "Revisamos y pagamos."],
      ],
    },
    {
      id: "constituir",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "constituir",
      captions: [
        [0, "El pedido: paquete de no residentes, 199,99 libras con la tasa de Companies House."],
        [5500, "Lo que no incluye: la tasa del confirmation statement, el reenvío de cartas y la constitución en el mismo día."],
        [12000, "Companies House registra online normalmente en 24 horas."],
        [16000, "Y llega el certificado: número de sociedad y fecha. Es el día cero de tu calendario."],
        [20000, "Te toca: prepara tus datos con los documentos modelo."],
      ],
    },
    {
      id: "registros",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "registros",
      captions: [
        [0, "Lo que una Ltd lleva al día: los registros."],
        [3500, "Socios, directores y personas con control significativo."],
        [8000, "Un cambio de PSC se comunica en 14 días, y hay que decirlo aunque no haya ninguna."],
        [13000, "Los registros se guardan en el domicilio social o donde le digas a Companies House."],
        [17500, "Te toca: rellena tus registros."],
      ],
    },
    {
      id: "hmrc",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "HMRC. Corporation Tax: tienes tres meses desde que empiezas a operar para darte de alta."],
        [6000, "El número de referencia, el UTR, llega por correo en unos quince días. Si vives fuera, tarda más."],
        [12500, "Por eso importa el reenvío de cartas del domicilio: escaneadas, no en papel."],
        [17500, "Con el UTR, el accountant ya puede actuar como agente."],
      ],
    },
    {
      id: "impuesto",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "costes",
      captions: [
        [0, "El Corporation Tax del año fiscal 2026."],
        [3500, "19 % hasta 50.000 libras de beneficio. 25 % a partir de 250.000."],
        [9000, "Entre medias, desgravación marginal: fracción de 3 sobre 200."],
        [14000, "Inés gana 60.000: 15.000 al 25 %, menos 2.850 de desgravación. Paga 12.150."],
        [20000, "La joya: si controlas otra sociedad, los límites se dividen entre las dos."],
        [24500, "Te toca: pon tus cifras."],
      ],
    },
    {
      id: "iva",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El IVA. El umbral de registro es de 90.000 libras."],
        [4500, "Pero ojo: si la sociedad no tiene establecimiento en el Reino Unido, no hay umbral."],
        [10500, "Y un domicilio registrado o virtual no basta para crear establecimiento. Lo dice la VAT Notice 700/1."],
        [17500, "Inés dirige desde México: probablemente es no establecida."],
        [21500, "Cómo encajan sus servicios B2B: pregunta número uno para su accountant."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "banca",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "La cuenta en libras. Comparamos cuatro."],
        [4000, "Wise Business: 50 libras de alta, datos de cuenta británicos y multidivisa."],
        [10000, "Revolut Business pide al menos una persona residente en el Reino Unido, el EEE o Suiza."],
        [15500, "Tide pide un móvil británico; confirma lo que piden hoy. Starling y ANNA, solo residentes."],
        [21000, "Para Inés: Wise, solicitado el día del certificado."],
      ],
    },
    {
      id: "calendario",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario. Constituida el 12 de enero de 2027."],
        [4000, "Alta en Corporation Tax antes del 12 de abril."],
        [8000, "Confirmation statement: cada 12 meses, con 14 días para presentarlo. 50 libras."],
        [13500, "Las primeras cuentas, 21 meses después de constituir: 12 de octubre de 2028. Tarde, desde 150 libras, y el doble si repites."],
        [21000, "Te toca: importa el calendario."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Las triquiñuelas legales de quien lo ha hecho muchas veces."],
        [4000, "Verifica tu identidad antes de pagar el paquete: sin personal code no hay constitución."],
        [9500, "Pide el escaneo de cartas desde el primer día: el UTR llega en papel."],
        [14500, "Elige la fecha de cierre pensando en tu calendario, no en la del registro."],
        [19500, "Y desde abril de 2028, las cuentas solo se presentan con software: elige accountant que ya lo use."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Cuatro errores caros."],
        [3500, "Dar un apartado de Correos como domicilio social."],
        [7500, "Esperar el UTR en una dirección que nadie abre."],
        [11500, "Creer que el umbral de 90.000 libras te protege siendo no establecida."],
        [16000, "Y dirigir la Ltd desde España pensando que tributa en el Reino Unido."],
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
        [9000, "La primera: ¿dónde está la dirección efectiva de Brisa Studio y qué dice el convenio?"],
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
        [3500, "Identidad verificada. Domicilios y correo registrado. Registros al día. Alta en HMRC en el calendario."],
        [10000, "Coste del año 1: 976 libras. Cada año siguiente: 1.099."],
        [14500, "Y dos asesores con las preguntas preparadas."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu Ltd británica planificada, con números, plazos y sin sorpresas."],
        [5000, "Te llevas la hoja, la guía, los modelos, el calendario y los prompts."],
        [11000, "Siguiente challenge: Georgia, autónomo con estatus de pequeño negocio."],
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
        "Abre costes-plazos-uk-ltd.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Supuestos: cambia las celdas amarillas por tus datos (dónde vives, desde dónde decides, beneficio, sociedades asociadas).",
        "Si vives en España y vas a dirigir desde aquí, lee el apartado 1 de guia-senior-uk-ltd.docx y pega el prompt «España» antes de seguir.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "identidad",
      title: "Verifica tu identidad para Companies House",
      minutes: 4,
      steps: [
        "Abre la guía oficial de verificación (enlace abajo) y elige vía: GOV.UK One Login (gratis, app y pasaporte biométrico) o un ACSP.",
        "Si vas con One Login: descarga la app, escanea el chip del pasaporte y sigue los pasos hasta recibir tu personal code.",
        "Si vas con proveedor: comprueba que su paquete incluye la verificación como ACSP y guarda el personal code que te dé.",
        "Anota el personal code en la pestaña Supuestos (no lo compartas por correo sin cifrar).",
      ],
      links: [L_IDV],
    },
    {
      id: "constituir",
      title: "Prepara los datos de la constitución",
      minutes: 6,
      steps: [
        "Descomprime documentos-modelo-uk-ltd.zip y abre 01-checklist-documentacion.md: marca lo que ya tienes.",
        "Comprueba el nombre en Companies House y anota el código SIC de tu actividad.",
        "Rellena 02-datos-constitucion.docx (directora, PSC, capital, SIC, domicilios, correo registrado).",
        "Compara el paquete del proveedor con la pestaña Costes: qué incluye, qué no y cuánto cuesta renovarlo.",
      ],
      links: [{ label: "Companies House · buscar nombre", url: "https://find-and-update.company-information.service.gov.uk/company-name-availability" }, L_ADDR],
    },
    {
      id: "registros",
      title: "Rellena tus registros",
      minutes: 3,
      steps: [
        "Abre 04-registros-socios-directores-psc.docx y rellena una fila por persona.",
        "Marca qué condición de PSC cumple cada una (acciones, votos, nombramiento de directores, influencia significativa).",
        "Pon un recordatorio: cualquier cambio de PSC se comunica en 14 días.",
      ],
      links: [L_PSC],
    },
    {
      id: "costes",
      title: "Calcula costes e impuesto",
      minutes: 6,
      steps: [
        "Pestaña Costes: sustituye los precios por los de tu proveedor (columna C), el IVA (D) y si se paga una vez o cada año (F).",
        "Pestaña Impuesto: pon tu beneficio (C4) y el número de sociedades asociadas (C5).",
        "Comprueba el tipo efectivo y si caes en la desgravación marginal.",
        "Pestaña Comparativa: ajusta los pesos (suman 100) y mira si la Ltd sigue ganando a tus alternativas.",
      ],
      links: [L_CT],
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 3,
      steps: [
        "Abre calendario-obligaciones-uk-ltd.ics con tu agenda (Google Calendar: Configuración → Importar y exportar → Importar).",
        "Si tu fecha de constitución no es la del caso, cámbiala en la pestaña Calendario: las fechas se recalculan; usa el CSV para importarlas.",
        "Comprueba que cada evento tiene aviso 7 días antes.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las dos reuniones",
      minutes: 5,
      steps: [
        "Abre prompts-uk-ltd.md y pega el prompt de preguntas en tu IA con tus datos.",
        "Añade la pregunta del IVA: ¿somos establecidos o no establecidos según la VAT Notice 700/1?",
        "Envíalas con 48 h de antelación a un accountant británico y a un asesor fiscal de tu país, y pide precio anual cerrado.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
      links: [L_VAT],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Ltd en el Reino Unido: pasos, costes, calendario y prompts",
  template: TEMPLATE,
  filename: "uk-ltd-plan.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu Ltd británica planificada: identidad verificada, constitución lista, HMRC en plazo, cuenta en libras y coste anual cerrado.",
  template: "Hoja de costes, impuesto, cronograma y comparativa; guía senior; documentos modelo; calendario .ics/.csv y prompts.",
  checklist: "Encaje, identidad, domicilio, constitución, registros, HMRC, impuesto, IVA, calendario y dos asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir la Ltd desde fuera con precio cerrado",
      pick: {
        name: "1st Formations · paquete Non-Residents",
        signup: "https://www.1stformations.co.uk/package/non-residents/",
        why: "Verifica tu identidad como ACSP, te da domicilio social, de servicio y comercial un año, alta en IVA y la constitución con la tasa incluida.",
        plan: "199,99 £ (incluye la tasa de 100 £; IVA solo sobre la parte que la supera). No incluye la tasa del confirmation statement (50 £), constitución el mismo día (79,99 £) ni el reenvío de cartas (0,50 £ por carta). Renovación: domicilios 161 £ + IVA/año.",
      },
      reason:
        "Para quien vive fuera, lo difícil no es el formulario: es verificar la identidad y tener un domicilio apropiado antes de constituir. El paquete de no residentes de 1st Formations resuelve las dos cosas y publica qué no incluye y cuánto cuesta renovarlo, así que el año 1 y el 2 se cierran antes de pagar. Companies Made Simple es la alternativa con Wise incluido; Companies House directo solo compensa si ya tienes domicilio en el Reino Unido.",
      alternatives: [
        {
          name: "Companies Made Simple · International",
          signup: "https://www.companiesmadesimple.com/packages/non-uk-residents",
          why: "Paquete para no residentes con domicilio en Londres, dirección de servicio, primer confirmation statement y cuenta de Wise Business (sujeta a aprobación).",
          plan: "199,99 £ + IVA (incluye la tasa de 100 £ y un año de reenvío internacional de correo).",
        },
        {
          name: "Companies House (directo)",
          signup: "https://www.gov.uk/limited-company-formation/register-your-company",
          why: "La vía oficial: constitución online con la tasa mínima.",
          plan: "100 £ online (156 £ el mismo día por software; 124 £ en papel). Domicilio y verificación, por tu cuenta.",
        },
      ],
    },
    {
      job: "Verificar tu identidad para Companies House",
      pick: {
        name: "GOV.UK One Login",
        signup: "https://www.gov.uk/guidance/verify-your-identity-for-companies-house",
        why: "Gratis, con la app y un pasaporte biométrico de cualquier país; te da el personal code.",
        plan: "Gratis.",
      },
      reason:
        "Es la vía oficial y gratuita. Si el pasaporte no se puede leer en la app o prefieres que lo haga otro, un ACSP (como 1st Formations en su paquete) verifica desde cualquier país.",
      alternatives: [
        {
          name: "ACSP · 1st Formations",
          signup: "https://www.1stformations.co.uk/identity-verification/",
          why: "Agente autorizado de Companies House: verifica tu identidad y te da el personal code.",
          plan: "Incluido con la constitución (no publican precio suelto).",
        },
        {
          name: "ACSP · Your Company Formations",
          signup: "https://www.yourcompanyformations.co.uk/",
          why: "Verificación suelta como extra.",
          plan: "24,99 £ + IVA como servicio suelto (gratis con sus paquetes).",
        },
      ],
    },
    {
      job: "Cobrar en libras y otras divisas",
      pick: {
        name: "Wise Business",
        signup: "https://wise.com/register/?profileType=BUSINESS",
        why: "Datos de cuenta británicos en GBP y en otras divisas, sin cuota mensual y con cambio al tipo real.",
        plan: "Comisión única de 50 £ para los datos de cuenta (wise.com/gb/pricing/business).",
      },
      reason:
        "Inés no reside en el Reino Unido ni en el EEE: Starling y ANNA piden residencia británica y Revolut Business exige al menos una persona residente en el Reino Unido, el EEE o Suiza. Wise se abre en remoto y sus clientes de Londres le pagan por transferencia local en libras. Confirma la elegibilidad al abrirla: cambia.",
      alternatives: [
        {
          name: "Revolut Business",
          signup: "https://business.revolut.com/signup",
          why: "Buena opción si alguna directora o titular vive en el Reino Unido, el EEE o Suiza (por ejemplo, en España).",
          plan: "Planes con cuota mensual; consulta el precio vigente en revolut.com/business.",
        },
        {
          name: "Tide",
          signup: "https://www.tide.co/support/joining/bank-account/who-can-open-a-tide-account/",
          why: "Cuenta de empresa británica con facturación integrada.",
          plan: "Planes y precios en tide.co; pide móvil británico. Confirma hoy si aceptan directores que viven fuera.",
        },
      ],
    },
    {
      job: "Contabilidad, cuentas anuales y CT600",
      pick: {
        name: "Plan de contabilidad de 1st Formations",
        signup: "https://www.1stformations.co.uk/compare-packages/",
        why: "Referencia publicada para presupuestar el año: contabilidad y presentaciones de una Ltd pequeña.",
        plan: "49 £ + IVA al mes (referencia publicada; confirma qué incluye).",
      },
      reason:
        "Necesitas un accountant que presente las cuentas, el CT600 y el confirmation statement, y que desde abril de 2028 presente las cuentas por software. Usamos este precio publicado para presupuestar; pide dos presupuestos cerrados y compáralos con el prompt de proveedores.",
      alternatives: [
        {
          name: "HMRC · registrar Corporation Tax",
          signup: "https://www.gov.uk/limited-company-formation/set-up-your-company-for-corporation-tax",
          why: "El alta oficial, si la haces tú.",
          plan: "Gratis.",
        },
        {
          name: "Companies House · presentar cuentas",
          signup: "https://www.gov.uk/file-your-company-annual-accounts",
          why: "Información oficial del cambio a presentación solo por software desde el 1 de abril de 2028.",
          plan: "Gratis (sin tasa por presentar cuentas).",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-uk-ltd.xlsx",
      label: "Hoja de costes, impuesto, cronograma y comparativa (Excel / Google Sheets)",
      description:
        "Siete pestañas: Supuestos, Costes en GBP (año 1 y siguientes, IVA sobre la parte que supera la tasa), Impuesto (19 %, 25 % y desgravación marginal con sociedades asociadas), Cronograma con WORKDAY, Calendario, Comparativa ponderada con 4 alternativas y Fuentes oficiales con fecha.",
    },
    {
      file: "guia-senior-uk-ltd.docx",
      label: "Guía senior de la Ltd británica (Word)",
      description:
        "Cuándo no te sirve (si vives en España), verificación de identidad, domicilios, pasos, banca para no residentes, IVA y establecimiento, obligaciones anuales, riesgos, pros y contras, y preguntas para el proveedor y tus asesores.",
    },
    {
      file: "documentos-modelo-uk-ltd.zip",
      label: "Documentos modelo y checklist de documentación (ZIP)",
      description:
        "Checklist de identidad, apostillas y traducciones; hoja de datos de la constitución; acta de la primera reunión del consejo; registros de socios, directores y PSC; contrato de domicilio; pacto de socios básico; carta al banco y autorización al proveedor. Modelos para que los revise un profesional.",
    },
    {
      file: "calendario-obligaciones-uk-ltd.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Alta en Corporation Tax, confirmation statement, cuentas, pago y CT600 del caso, con aviso 7 días antes.",
    },
    {
      file: "calendario-obligaciones-uk-ltd.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con su regla de cálculo y su fuente, para adaptarlas a tu fecha de constitución.",
    },
    {
      file: "prompts-uk-ltd.md",
      label: "Prompts para revisar documentos y preparar a tus asesores",
      description: "Revisión de documentos, preguntas para el accountant y el asesor de tu país, el abogado del diablo «vivo en España» y la comparación de presupuestos.",
    },
  ],
  tricks: [
    {
      title: "Sin personal code no hay constitución",
      body: "Desde el 18 de noviembre de 2025, cada directora nueva verifica su identidad antes de constituir. Hazlo primero con GOV.UK One Login (gratis, pasaporte biométrico de cualquier país) y guarda el personal code: es tuyo y lo reutilizas en cualquier sociedad.",
    },
    {
      title: "Un domicilio virtual no te hace «establecida» para el IVA",
      body: "La VAT Notice 700/1 (9.2) dice que una oficina registrada, de servicio o virtual no basta para crear establecimiento. Si la Ltd se dirige desde fuera, HMRC puede tratarla como no establecida y, para sus operaciones sujetas en el Reino Unido, no hay umbral de 90.000 £. Pregúntalo antes de facturar.",
    },
    {
      title: "Los límites del 19 % se dividen entre sociedades asociadas",
      body: "Los 50.000 £ y 250.000 £ se reparten entre todas las sociedades asociadas. Con dos sociedades, el 19 % solo llega a 25.000 £ en cada una. Ponlo en la pestaña Impuesto antes de crear una segunda Ltd.",
    },
    {
      title: "El UTR llega en papel: escanea las cartas desde el día uno",
      body: "HMRC envía el UTR por correo al cabo de unos 15 días, y tarda más si vives fuera. Activa el escaneo de cartas del domicilio (0,50 £ por carta en 1st Formations) para no perder el plazo de 3 meses del alta en Corporation Tax.",
    },
    {
      title: "Si vives en España, el convenio desempata a favor de España",
      body: "El art. 4.3 del Convenio España–Reino Unido de 2013 considera residente a la sociedad solo en el Estado de su sede de dirección efectiva. Si la diriges desde España, tributa aquí, y la excepción europea del art. 100 LIS no cubre al Reino Unido.",
    },
    {
      title: "Primeras cuentas a los 21 meses, no a los 9",
      body: "El primer periodo contable puede durar más de 12 meses: las primeras cuentas se presentan 21 meses después de constituir. Pero ese periodo largo genera dos periodos de Corporation Tax: pide a tu accountant las dos fechas de pago.",
    },
    {
      title: "Desde abril de 2028, cuentas solo por software",
      body: "Companies House cerrará la presentación de cuentas por web y papel el 1 de abril de 2028. Elige ya un accountant o un programa que presente por software; las cuentas abreviadas y simplificadas se mantienen.",
    },
    {
      title: "Lo que el paquete no dice: la renovación",
      body: "El paquete de no residentes cuesta 199,99 £, pero el año 2 los domicilios renuevan a 161 £ + IVA y el servicio de cumplimiento a 149,99 £. Ponlo en Costes antes de elegir, junto con los 50 £ del confirmation statement.",
    },
  ],
};
