import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 64 · Singapur: Pte Ltd con director residente, cuenta
//  corporativa y exenciones de startup. Línea GLOBAL.
//
//  El caso que se construye en pantalla: Diego Arce, consultor de analítica
//  de datos INVENTADO, vive en Valencia y tiene clientes en Australia, Japón
//  y Singapur. Se traslada a Singapur el 1 de junio de 2027 con un Employment
//  Pass de su propia sociedad, «Arce Analytics Pte. Ltd.» (inventada).
//  Constituye en marzo con un director residente nominal de un proveedor
//  (paquete de precio cerrado) y no factura hasta que vive allí: así la
//  sociedad se dirige desde Singapur, puede ser residente fiscal para IRAS y
//  optar a la exención de startup.
//
//  Herramientas: ACRA Bizfile (vía proveedor), Osome (paquete con director
//  nominal y EP), Aspire (cuenta), MOM (Employment Pass) e IRAS (ECI, C-S).
//
//  ⚠︎ Cifras comprobadas en fuentes oficiales y en las webs de los proveedores
//  el 4–5 dic. 2026. Información general: no es asesoramiento legal ni fiscal.
//  Los descargables salen de scripts/challenges/singapur-pte/build.py; las
//  cifras del caso (TAX, COSTS) son las que calcula esa hoja.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "4 dic. 2026";

/** El caso inventado. */
export const CASE = {
  person: "Diego Arce",
  company: "Arce Analytics Pte. Ltd.",
  city: "Valencia",
  move: "1 jun. 2027",
  incorporation: "15 mar. 2027",
  fye: "31 dic.",
};

/** Cálculo del impuesto de sociedades del caso, en SGD (IRAS, YA con SUTE y con PTE). */
export const TAX = {
  revenue: 300000,
  salary: 96000,
  other: 24000,
  chargeable: 180000,
  sute: { exempt: 115000, taxable: 65000, tax: 11050 },
  pte: { exempt: 92500, taxable: 87500, tax: 14875 },
  none: 30600,
};

/** Costes del caso en SGD: año 1 y cada año siguiente (hoja Costes). */
export const COSTS = {
  year1: [
    { k: "Paquete Osome «Fully compliant + Visa»", v: 3612, src: "osome.com/sg/nominee-director" },
    { k: "Letter of Consent (director con EP)", v: 400, src: "osome.com/sg/nominee-director" },
    { k: "Tasas MOM del Employment Pass (105 + 225)", v: 330, src: "mom.gov.sg" },
    { k: "Cuenta Aspire Starter", v: 0, src: "aspireapp.com/sg/pricing" },
    { k: "Asesoría en España, año de salida (supuesto)", v: 1800, src: "presupuesto del caso" },
  ],
  next: [
    { k: "Secretaría, contabilidad, C-S y domicilio (supuesto)", v: 2400, src: "pide presupuesto de renovación" },
    { k: "Renovación del EP (tasa MOM)", v: 225, src: "mom.gov.sg · cuando toque" },
    { k: "Cuenta Aspire Starter", v: 0, src: "aspireapp.com/sg/pricing" },
  ],
};
export const YEAR1 = COSTS.year1.reduce((a, b) => a + b.v, 0); // 6.142
export const NEXT = COSTS.next.reduce((a, b) => a + b.v, 0); // 2.625

export const PERFIL_TEMPLATE = `Actividad y clientes (país y moneda):
Dónde vives hoy y dónde vivirás (fecha de traslado):
Quién decidirá, firmará y gestionará la cuenta, y desde dónde:
Pase de trabajo previsto (EP, EntrePass, ninguno) y por qué:
Facturación y beneficio previstos (SGD):
Sueldo que te pagarás (y mínimo del EP para tu edad):
Presupuesto anual máximo para mantener la sociedad:
Alternativas que comparas (2–3):`;

export const PERFIL_EXAMPLE = `Actividad: consultoría de analítica de datos (caso inventado). Clientes en Australia, Japón y Singapur (AUD, JPY, SGD)
Hoy: Valencia. Traslado a Singapur: 1 jun. 2027
Decide, firma y gestiona la cuenta: Diego, desde Singapur a partir del traslado
Pase: Employment Pass patrocinado por su sociedad (EntrePass no encaja: no hay inversión de capital riesgo ni patente)
Facturación año tipo: 300.000 SGD · beneficio sujeto 180.000 SGD
Sueldo: 8.000 SGD/mes (por encima del mínimo del EP para su edad: verificar en la herramienta SAT de MOM)
Presupuesto anual: 3.000 SGD
Alternativas: Hong Kong Ltd · Estonia OÜ · seguir con autónomo o SL en España`;

export const PROMPT_REVIEW = `Eres un revisor de documentos societarios. No das asesoramiento legal: señalas dudas para un profesional de Singapur.
Te pego [el contrato de director nominal / la constitución / la carta de encargo del proveedor].
1. Resume en 10 líneas qué obliga a cada parte, plazos y precio.
2. Marca con (preguntar) cada cláusula sobre: depósito o garantía, indemnidad del director nominal, poderes que conserva
   sobre la cuenta bancaria, cómo y cuándo dimite, qué pasa si no pago, renovación automática y precio del año 2.
3. Compara con esta lista y dime qué falta: [pega la checklist de documentos-modelo/checklist-documentacion.md].
4. Devuelve una tabla: Cláusula | Qué dice | Riesgo para mí (bajo/medio/alto) | Pregunta para el proveedor.`;

export const PROMPT_ADVISER = `Prepara 15 preguntas para un asesor fiscal colegiado en España y otro en Singapur.
Caso: vivo en [ciudad], me trasladaré a Singapur el [fecha] con [pase]. Mi Pte Ltd se constituye el [fecha]
y no facturará hasta el traslado. Clientes en [países].
Agrúpalas en: residencia fiscal personal del año de salida (183 días, centro de intereses), sede de dirección efectiva
de la sociedad (art. 8 Ley 27/2014) y residencia para IRAS (control y gestión), transparencia fiscal internacional
(art. 100 Ley 27/2014), convenio España–Singapur, exención de startup (SUTE) y su requisito de residencia,
sueldo y dividendos, GST, y qué pasa si vuelvo a España. Ordénalas por importancia y cita la norma de cada una.`;

export const PROMPT_PROVIDER = `Escribe un correo en inglés para [proveedor] pidiendo un presupuesto cerrado por escrito para:
constitución de una Pte Ltd, director residente nominal durante [meses], secretaría, domicilio social,
contabilidad, ECI y Form C-S del primer año, y solicitud de Employment Pass con Letter of Consent.
Pide que separen: tasas oficiales (ACRA S$15 + S$300, MOM), honorarios, depósitos o garantías, qué NO incluye,
precio de renovación del año 2 y condiciones para que el director nominal dimita cuando yo sea residente.`;

export const TEMPLATE = `# Singapur: Pte Ltd paso a paso · 45 MIN CHALLENGE · línea GLOBAL

> Información general comprobada en fuentes oficiales (ACRA, IRAS, MOM, BOE) y en las webs de los proveedores
> el ${VERIFIED}. **No es asesoramiento legal ni fiscal.** El caso (Diego Arce, Arce Analytics Pte. Ltd.) es
> inventado. Confirma tu caso con un asesor fiscal colegiado en España y un profesional en Singapur.

Descargables: singapur-pte-costes-plazos.xlsx · guia-senior-singapur-pte.docx · documentos-modelo-singapur.zip ·
calendario-obligaciones-singapur.ics · calendario-obligaciones-singapur.csv · prompts-singapur-pte.md

## 1. Cuándo NO te sirve
- **Si sigues viviendo en España y diriges la sociedad desde aquí.** Una entidad es residente en España si aquí
  está su sede de dirección efectiva, «la dirección y control del conjunto de sus actividades» (art. 8 Ley 27/2014, boe.es).
  Tributaría en España por todo, y además pagarías la contabilidad de Singapur.
- **Transparencia fiscal internacional** (art. 100 Ley 27/2014): si controlas una sociedad extranjera que tributa poco
  y sus rentas no tienen medios materiales y personales, se te pueden imputar en tu IRPF. Confírmalo con tu asesor.
- **IRAS tampoco te considera residente**: la residencia de una sociedad se determina «por dónde se controla y gestiona»,
  normalmente dónde se reúne el consejo. Sin residencia no hay exención de startup ni certificado de residencia.
- **CRS**: tu cuenta en Singapur se comunica a tu país de residencia fiscal. No hay nada que «esconder»: se trata de cumplir.
- Singapur **no** está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, actualizada por la
  Orden HAC/649/2026). Hay convenio España–Singapur (BOE-A-2012-404).

## 2. Requisitos (ACRA)
- Al menos **un director residente local**: ciudadano, residente permanente o titular de Employment Pass, Personalised
  Employment Pass u ONE Pass. El EntrePass no aparece en la lista de ACRA. Un titular de EP necesita Letter of Consent de MOM.
- **Secretario** nombrado en los **6 meses** siguientes al registro; persona física residente; no puede ser el director único.
- **Domicilio social** en Singapur, abierto al público en horario laboral.
- Los extranjeros deben usar un **Corporate Service Provider** registrado para reservar el nombre y registrar.
- Desde el 16 jun. 2025, la condición de **director nominal es pública** en el perfil de la empresa; desde el 9 jun. 2025
  (Corporate Service Providers Act 2024) un director nominal profesional debe nombrarse a través de un CSP registrado.

## 3. Pasos y plazos del caso
| Día | Paso | Quién | Coste |
|---|---|---|---|
| 0 | Contratar paquete y KYC online (pasaporte, prueba de domicilio) | Diego + Osome | 3.612 SGD |
| 1–3 | Nombre en ACRA (revisión de hasta 3 días hábiles; reserva válida 120 días) | Osome | 15 SGD (incluido) |
| 3 | Firmar constitución, consentimientos y contrato de director nominal | Diego | — |
| 4 | Registro en Bizfile: UEN y certificado (la mayoría se aprueba al pagar) | Osome | 300 SGD (incluido) |
| 5 | Secretario, libros, certificados de acciones, registro de controladores | Osome | incluido |
| 5–15 | Cuenta Aspire (KYC online) | Diego | 0 SGD |
| 7 | Solicitud del Employment Pass (MOM, unos 10 días hábiles) | Osome | 105 SGD |
| 30 | Letter of Consent para ser director | Osome | 400 SGD |
| 78 | Traslado (1 jun. 2027), emisión del EP, Diego director residente, dimite el nominal | Diego | 225 SGD |
| 78 | Primera factura | Diego | — |

## 4. Impuesto de sociedades (IRAS)
- Tipo: 17 %. Exención de startup (SUTE), 3 primeros YA: 75 % de los primeros 100.000 SGD y 50 % de los
  siguientes 100.000 SGD. Requisitos: constituida en Singapur, **residente fiscal**, ≤ 20 accionistas, todos personas
  físicas o una con ≥ 10 %. Después, exención parcial (PTE): 75 % de los primeros 10.000 y 50 % de los siguientes 190.000.
- Caso (año tipo): beneficio sujeto 180.000 SGD → con SUTE paga **11.050 SGD** (6,1 %); con PTE, 14.875 SGD; sin exención, 30.600 SGD.
- ECI en los 3 meses siguientes al cierre (dispensada si ingresos ≤ 5 M SGD y ECI cero). Form C-S si ingresos ≤ 5 M SGD;
  C-S (Lite) si ≤ 200.000 SGD. Plazo habitual: 30 nov. (confírmalo en tu buzón de myTax Portal).
- GST: registro obligatorio si superas 1 M SGD de volumen sujeto (retrospectivo por año natural o prospectivo a 12 meses). Tipo 9 %.

## 5. Costes (SGD)
| Concepto | Año 1 | Años siguientes |
|---|---|---|
${COSTS.year1.map((c) => `| ${c.k} | ${c.v.toLocaleString("es-ES")} | |`).join("\n")}
${COSTS.next.map((c) => `| ${c.k} | | ${c.v.toLocaleString("es-ES")} |`).join("\n")}
| **Total** | **${YEAR1.toLocaleString("es-ES")}** | **${NEXT.toLocaleString("es-ES")}** |

Los «supuestos» son del caso: sustitúyelos por presupuestos escritos.

## 6. Prompts
\`\`\`
${PROMPT_PROVIDER}
\`\`\`
\`\`\`
${PROMPT_REVIEW}
\`\`\`
\`\`\`
${PROMPT_ADVISER}
\`\`\`
`;

export const CHECKLIST = [
  { key: "capas", label: "Dónde vives y desde dónde diriges", detail: "Fecha de traslado escrita y quién decide, firma y gestiona la cuenta desde Singapur. Si sigues en España, para aquí y habla con tu asesor." },
  { key: "director", label: "Director residente resuelto", detail: "Nominal con contrato revisado (depósito, poderes, dimisión) o tú con EP y Letter of Consent." },
  { key: "presupuesto", label: "Presupuesto cerrado por escrito", detail: "Tasas oficiales separadas de honorarios, qué no incluye y precio del año 2." },
  { key: "docs", label: "Documentos de KYC listos", detail: "Pasaporte, prueba de domicilio reciente y, si te la piden, copia certificada o apostillada y traducción." },
  { key: "secretario", label: "Secretario en 6 meses", detail: "Nombrado y en el perfil de ACRA; no puede ser el director único." },
  { key: "banco", label: "Cuenta corporativa abierta", detail: "Aspire u otra; datos de cuenta para cada moneda de tus clientes." },
  { key: "impuesto", label: "Impuesto calculado", detail: "Pestaña Impuesto con tu beneficio: SUTE, PTE y sin exención; requisito de residencia comprobado." },
  { key: "calendario", label: "Calendario importado", detail: "ECI, junta, annual return, Form C-S y revisión de GST en tu calendario." },
  { key: "coste", label: "Coste año 1 y siguientes", detail: "Hoja Costes sin supuestos sin sustituir." },
  { key: "asesor", label: "Preguntas enviadas a los dos asesores", detail: "España y Singapur, con 48 h de antelación." },
] as const;

const LINKS_OFICIALES = [
  { label: "IRAS · tipos y exenciones", url: "https://www.iras.gov.sg/taxes/corporate-income-tax/basics-of-corporate-income-tax/corporate-income-tax-rate-rebates-and-tax-exemption-schemes" },
  { label: "ACRA · plazos de la annual return", url: "https://www.acra.gov.sg/manage/companies/legal-requirements-common-offences/filing-annual-returns-companies/penalties-enforcement-late-annual-return-filing/" },
];

export const VIDEO: VideoScript = {
  slug: "singapur-pte",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Vas a montar una Pte Ltd en Singapur como lo haría un asesor senior: precio cerrado, plazos y calendario."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El resultado: tu plan completo para constituir en ACRA."],
        [4500, "Costes del año uno y de los siguientes, el cronograma día a día y el impuesto calculado con la exención de startup."],
        [11500, "Un calendario con cada plazo de ACRA e IRAS, documentos modelo y la comparativa con otros países."],
        [17000, "El caso es inventado: Diego Arce, consultor de datos que se muda a Singapur."],
      ],
    },
    {
      id: "cuando-no",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Antes de nada: cuándo NO te sirve una sociedad en Singapur."],
        [4500, "Si sigues viviendo en España y la diriges desde aquí, su sede de dirección efectiva está en España: artículo 8 de la Ley del Impuesto sobre Sociedades."],
        [12000, "Y si no, la transparencia fiscal internacional puede imputarte sus rentas en tu IRPF."],
        [16500, "IRAS dice lo mismo desde el otro lado: una sociedad es residente donde se controla y gestiona."],
        [21500, "Sin residencia no hay exención de startup. Por eso Diego no facturará hasta vivir allí."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos y la mejor opción para cada uno."],
        [4000, "Constituir con director nominal: comparamos Osome, Sleek y un proveedor que tú eliges."],
        [9500, "Gana Osome: publica un paquete cerrado con director nominal, secretaría, contabilidad y la solicitud del Employment Pass, sin depósito."],
        [17000, "La cuenta, en Aspire. El pase, en MOM. Y los impuestos, en myTax Portal de IRAS."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas pestañas: son las fuentes oficiales que vas a consultar."],
        [4000, "ACRA y Bizfile, para el registro. IRAS, para el impuesto. MOM, para el pase."],
        [10000, "Los proveedores: Osome y Sleek. La cuenta: Aspire o Airwallex."],
        [15500, "Y el BOE: el artículo 8 de la Ley del Impuesto sobre Sociedades y la lista de jurisdicciones no cooperativas."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3500, "La hoja de costes y plazos, con fórmulas. La guía senior en Word."],
        [8500, "La carpeta de documentos modelo, el calendario para importar y los prompts."],
        [13500, "Todo con el caso de Diego ya relleno, para que lo sustituyas por el tuyo."],
      ],
    },
    {
      id: "caso",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "caso",
      captions: [
        [0, "El caso: Diego Arce, consultor de analítica de datos. Persona inventada."],
        [4500, "Vive en Valencia y sus clientes están en Australia, Japón y Singapur."],
        [9000, "Se traslada el 1 de junio de 2027 con un Employment Pass de su propia sociedad."],
        [14500, "La fila clave del perfil: quién decide, firma y gestiona la cuenta, y desde dónde."],
        [19500, "Te toca: escribe tu perfil en ocho líneas."],
      ],
    },
    {
      id: "residente",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "El requisito que más confunde: el director residente local."],
        [4500, "Según ACRA cuenta un ciudadano, un residente permanente o quien tenga Employment Pass, Personalised Employment Pass u ONE Pass."],
        [12000, "El EntrePass no aparece en esa lista. Y con Employment Pass necesitas además una Letter of Consent de MOM."],
        [18000, "Mientras Diego no vive allí, el director residente lo pone el proveedor: un director nominal."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "paquete",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "proveedor",
      captions: [
        [0, "Elegimos el paquete. Osome publica tres con director nominal."],
        [4500, "Starter, desde 2.228 dólares de Singapur, con director nominal tres meses."],
        [9000, "Fully compliant, 3.562, con un año. Y Fully compliant más Visa, 3.612: seis meses de nominal y la solicitud del Employment Pass."],
        [16500, "Los tres incluyen la tasa de ACRA, secretaría, domicilio un año, contabilidad, ECI y la declaración."],
        [21500, "Diego elige el de Visa. Te toca: pide tu presupuesto cerrado por escrito."],
      ],
    },
    {
      id: "nombre",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Paso uno: el nombre. El proveedor lo comprueba en Bizfile."],
        [4500, "La solicitud cuesta 15 dólares y ACRA puede tardar hasta tres días hábiles en revisarla."],
        [10500, "Una vez aprobada, la reserva dura 120 días."],
        [15000, "Truco: evita palabras como bank, finance o holdings. Mandan el nombre a otra autoridad y el plazo se alarga semanas."],
      ],
    },
    {
      id: "kyc",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "documentos",
      captions: [
        [0, "Paso dos: los documentos para la diligencia debida del proveedor."],
        [4000, "Pasaporte y una prueba de domicilio reciente: factura o extracto de menos de tres meses."],
        [9500, "Si te piden copias certificadas, hazlas en notaría con apostilla: España y Singapur están en el Convenio de La Haya."],
        [15500, "Y la descripción de la actividad: escríbela igual en el proveedor, en ACRA y en el banco."],
        [19500, "Te toca: reúne tus documentos con la checklist."],
      ],
    },
    {
      id: "nominal",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El director nominal no es un trámite: es un contrato."],
        [4000, "Desde junio de 2025, un director nominal profesional se nombra a través de un proveedor registrado, y su condición de nominal es pública en ACRA."],
        [11500, "Lee tres cláusulas: qué firma, qué poder tiene sobre la cuenta y cómo dimite."],
        [17000, "Diego pacta que dimita el día que él llegue con su pase. Así no paga meses de más."],
      ],
    },
    {
      id: "bizfile",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Paso tres: el registro en Bizfile. Lo presenta el proveedor, porque un extranjero sin Singpass no puede."],
        [5500, "Tasa: 300 dólares. La mayoría se aprueba poco después de pagar."],
        [10000, "Sale el número UEN y el perfil de la empresa. Desde 2025, los controladores se registran ese mismo día."],
        [16000, "Guarda el certificado, la constitución, los consentimientos y el registro de accionistas: te los pedirá el banco."],
      ],
    },
    {
      id: "secretario",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "El secretario: tienes seis meses desde el registro para nombrarlo."],
        [4500, "Persona física residente en Singapur y nunca el director único. Si no lo nombras, multa de hasta mil dólares."],
        [11500, "En el paquete de Diego va incluido desde el primer día. Y lleva las actas, los libros y la annual return."],
      ],
    },
    {
      id: "banco",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "banco",
      captions: [
        [0, "La cuenta corporativa. Comparamos Aspire, Airwallex y DBS."],
        [4500, "Aspire: plan Starter a cero dólares al mes y sin comisión de apertura."],
        [9500, "Airwallex: Explore gratis, con cambio desde un 0,4 % sobre el interbancario en divisas principales."],
        [14500, "DBS, el banco local: pide un saldo medio de 10.000 dólares en su cuenta multidivisa."],
        [19500, "Diego abre Aspire con el certificado de ACRA. Te toca: elige y prepara tu solicitud."],
      ],
    },
    {
      id: "impuesto",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El impuesto. Tipo general: 17 %."],
        [3500, "La exención de startup, los tres primeros años: el 75 % de los primeros 100.000 dólares y el 50 % de los siguientes 100.000, exentos."],
        [11000, "Con 180.000 de beneficio, Diego tributa por 65.000: paga 11.050. Un 6,1 %."],
        [17000, "Desde el cuarto año, la exención parcial: 14.875. Sin ninguna, 30.600."],
        [21500, "Pero sólo si la sociedad es residente: controlada y gestionada desde Singapur."],
      ],
    },
    {
      id: "calendario",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario del primer ejercicio, que Diego cierra el 31 de diciembre."],
        [4000, "Estimated Chargeable Income: tres meses después del cierre. 31 de marzo."],
        [9000, "Junta en seis meses, 30 de junio, y annual return en siete, 31 de julio."],
        [14000, "Form C-S hasta el 30 de noviembre. Todo está en el archivo de calendario."],
        [19000, "Te toca: calcula tus fechas e impórtalas."],
      ],
    },
    {
      id: "gst",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "El GST, el IVA de Singapur, al 9 %."],
        [4000, "El registro es obligatorio si superas un millón de dólares de volumen sujeto en el año natural, o si prevés superarlo en los doce meses siguientes."],
        [12500, "Diego está lejos. Pero la hoja revisa el acumulado de doce meses cada trimestre y te avisa."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "pase",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "¿Propiedad en remoto o mudarte? Tres caminos."],
        [4000, "Propiedad en remoto: puedes ser accionista desde fuera, pero el director residente sigue siendo otra persona y la sociedad, probablemente, no es residente."],
        [11500, "EntrePass: para empresas con capital riesgo o tecnología propia registrada. Una consultora no suele encajar."],
        [17500, "Employment Pass: sueldo mínimo de 5.600 dólares a los 23 años, que sube con la edad, y 6.000 desde el 1 de enero de 2027. Más 40 puntos de COMPASS."],
      ],
    },
    {
      id: "alternativas",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "La comparativa: Singapur frente a Hong Kong, Estonia y seguir en España."],
        [4500, "Seis criterios con peso. Para el perfil de Diego, que se muda, gana Singapur."],
        [10500, "Si no se mudara, ganaría España: es la única opción sin doble cumplimiento."],
        [15500, "Cambia los pesos en la hoja y mira si el ganador aguanta."],
      ],
    },
    {
      id: "costes",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "costes",
      captions: [
        [0, "Los costes. Año uno: 6.142 dólares de Singapur."],
        [4000, "El paquete, la Letter of Consent, las tasas de MOM y la asesoría en España del año de salida."],
        [10500, "Años siguientes: unos 2.625, con un supuesto de renovación que tienes que sustituir por un presupuesto escrito."],
        [16500, "El precio del año dos es la pregunta que casi nadie hace al contratar. Hazla."],
        [20000, "Te toca: pon tus cifras."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro trucos de quien lo ha hecho muchas veces."],
        [3500, "Constituye poco antes de mudarte, no un año antes: pagas menos meses de director nominal."],
        [8500, "Fija el cierre del ejercicio pensando en la exención: son tres años de evaluación que empiezan a contar."],
        [13500, "Sal de España antes de pasar 183 días aquí en el año. Y celebra las reuniones del consejo en Singapur, con acta."],
        [19500, "Usa el mismo texto de actividad en todos los formularios: los bancos rechazan por incoherencias."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Último paso: dos asesores, uno en cada país."],
        [4000, "El prompt prepara quince preguntas: residencia del año de salida, sede de dirección, convenio, exención y dividendos."],
        [11000, "La primera siempre: ¿desde qué fecha dejo de ser residente en España y desde cuándo la sociedad lo es en Singapur?"],
        [17000, "Te toca: envíalas con 48 horas."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "checklist",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Comprobación final: diez puntos."],
        [4000, "Residencia y dirección, director, presupuesto, documentos, secretario, banco, impuesto, calendario, costes y asesores."],
        [12000, "Si los diez están en verde, ya puedes firmar con el proveedor."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya tienes tu Pte Ltd planificada de principio a fin."],
        [5000, "Te llevas la hoja, la guía, los documentos modelo, el calendario y los prompts."],
        [11000, "Siguiente challenge: Hong Kong, la Limited y el offshore claim."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "caso",
      title: "Escribe tu perfil y decide si sigue teniendo sentido",
      minutes: 3,
      steps: [
        "Abre singapur-pte-costes-plazos.xlsx → pestaña Perfil y sustituye las respuestas amarillas por las tuyas.",
        "Fila «Quién decidirá, firmará y gestionará la cuenta»: escribe la ciudad. Si es una ciudad de España, lee la sección «Cuándo no te sirve» de guia-senior-singapur-pte.docx antes de seguir.",
        "Escribe la fecha de traslado y el pase que piensas pedir.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "proveedor",
      title: "Pide un presupuesto cerrado por escrito",
      minutes: 5,
      steps: [
        "Compara los paquetes de Osome y de Sleek en la pestaña Proveedores de singapur-pte-costes-plazos.xlsx (enlaces abajo).",
        "Elige los meses de director nominal que necesitas: de la constitución a tu llegada con el pase, más un margen de un mes.",
        "Envía el correo de abajo a dos proveedores y apunta las respuestas en la pestaña Proveedores.",
      ],
      copy: { label: "Copiar correo al proveedor", text: PROMPT_PROVIDER },
      links: [
        { label: "Osome · paquetes con director nominal", url: "https://osome.com/sg/nominee-director/" },
        { label: "Sleek · director nominal", url: "https://sleek.com/sg/nominee-director-services-in-singapore/" },
      ],
    },
    {
      id: "documentos",
      title: "Reúne los documentos y revisa el contrato del nominal",
      minutes: 5,
      steps: [
        "Abre documentos-modelo-singapur.zip → checklist-documentacion.md y marca lo que ya tienes.",
        "Escanea pasaporte y una prueba de domicilio de menos de 3 meses en PDF a color.",
        "Cuando el proveedor te mande el contrato de director nominal, pásalo por el prompt de revisión (prompts-singapur-pte.md) y apunta las preguntas.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVIEW },
    },
    {
      id: "banco",
      title: "Elige la cuenta corporativa",
      minutes: 4,
      steps: [
        "Pestaña Banca de singapur-pte-costes-plazos.xlsx: puntúa Aspire, Airwallex y DBS para tus monedas y tu volumen.",
        "Prepara lo que piden: certificado y perfil de ACRA, constitución, pasaporte de directores y accionistas, descripción de la actividad y web.",
        "Adapta la carta al banco de documentos-modelo-singapur.zip (carta-banco.md).",
      ],
      links: [
        { label: "Aspire · precios", url: "https://aspireapp.com/sg/pricing" },
        { label: "Airwallex Singapur · precios", url: "https://www.airwallex.com/sg/pricing" },
      ],
    },
    {
      id: "calendario",
      title: "Calcula tu impuesto y tus fechas",
      minutes: 5,
      steps: [
        "Pestaña Impuesto de singapur-pte-costes-plazos.xlsx: escribe tu facturación, sueldo y otros gastos; mira SUTE, PTE y sin exención.",
        "Pestaña Calendario: cambia la fecha de constitución y la de cierre del ejercicio; las fechas se recalculan.",
        "Importa calendario-obligaciones-singapur.ics en Google Calendar (Configuración → Importar y exportar) y ajusta lo que no coincida.",
      ],
      links: LINKS_OFICIALES,
    },
    {
      id: "costes",
      title: "Pon tus cifras de coste",
      minutes: 4,
      steps: [
        "Pestaña Costes de singapur-pte-costes-plazos.xlsx: sustituye cada fila marcada «supuesto» por un presupuesto escrito.",
        "Revisa el tipo de cambio SGD → EUR de la celda de supuestos y ponle fecha.",
        "Compara el total del año 1 y de los siguientes con tu presupuesto máximo del perfil.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las preguntas para tus asesores",
      minutes: 4,
      steps: [
        "Pega el prompt de abajo en tu asistente de IA con tus datos.",
        "Abre guia-senior-singapur-pte.docx → «Preguntas para tus asesores» y añade las que falten.",
        "Envíalas a un asesor fiscal colegiado en España y a un profesional en Singapur 48 h antes de la reunión.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Singapur Pte Ltd: requisitos, pasos, impuesto, costes y prompts",
  template: TEMPLATE,
  filename: "singapur-pte-guia.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu Pte Ltd planificada: proveedor con precio cerrado, director residente resuelto, cuenta elegida y calendario de ACRA e IRAS.",
  template: "Hoja de costes y plazos con fórmulas, guía senior, documentos modelo, calendario .ics y prompts para revisar y preguntar.",
  checklist: "Residencia y dirección, director, presupuesto, documentos, secretario, banco, impuesto, calendario, costes y asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir con director residente nominal, secretaría y contabilidad",
      pick: {
        name: "Osome (paquete «Fully compliant + Visa»)",
        signup: "https://osome.com/sg/nominee-director/",
        why: "Paquete publicado con tasa de ACRA, director nominal 6 meses sin depósito, secretaría, domicilio 1 año, contabilidad, ECI, Form C-S y solicitud del Employment Pass.",
        plan: "Desde 3.612 SGD (Starter desde 2.228 SGD con nominal 3 meses; Fully compliant desde 3.562 SGD con 1 año). Letter of Consent: 400 SGD aparte.",
        deal: { text: "Promoción publicada: registra la empresa, abre cuenta en Aspire y recibe hasta 750 de vuelta (consulta las condiciones).", url: "https://osome.com/sg/pricing/" },
      },
      reason:
        "Para quien se muda con un Employment Pass, el paquete con Visa junta en un precio lo que en otros sitios se contrata por separado: el director nominal justo hasta que llegas, el EP y la secretaría. No pide depósito por el nominal y publica qué incluye. Sleek es buena alternativa si sólo quieres el nominal anual, pero exige contratar su contabilidad.",
      alternatives: [
        {
          name: "Sleek",
          signup: "https://sleek.com/sg/nominee-director-services-in-singapore/",
          why: "Director nominal con contrato, presentación en ACRA y soporte de cumplimiento; también 3 y 6 meses.",
          plan: "Director nominal 2.000 SGD/año; obliga a contratar su contabilidad, desde 900 SGD/año.",
        },
        {
          name: "ACRA Bizfile (a través de un CSP registrado)",
          signup: "https://www.bizfile.gov.sg/",
          why: "La vía oficial: si ya tienes director residente, cualquier proveedor registrado presenta por ti.",
          plan: "Tasas oficiales: nombre 15 SGD y registro 300 SGD; honorarios del proveedor aparte (presupuesto).",
        },
      ],
    },
    {
      job: "Abrir la cuenta corporativa",
      pick: {
        name: "Aspire",
        signup: "https://aspireapp.com/sg/pricing",
        why: "Cuenta de empresa en Singapur con alta online, sin comisión de apertura y plan gratuito.",
        plan: "Starter 0 SGD/mes; Scale 25 SGD/mes; Max 75 SGD/mes.",
        deal: { text: "Max a 49 SGD/mes durante 3 meses con la promoción aplicada antes del 31 dic. 2026; Scale gratis 2 meses para clientes que cumplan requisitos.", url: "https://aspireapp.com/sg/pricing" },
      },
      reason:
        "Para una consultora pequeña lo que pesa es abrir rápido y no pagar cuota: Aspire no cobra apertura ni mensualidad en Starter y trabaja con los proveedores de constitución. Airwallex es mejor si cobras en muchas divisas con volumen; DBS te da un banco local, pero pide saldo medio.",
      alternatives: [
        {
          name: "Airwallex Singapur",
          signup: "https://www.airwallex.com/sg/pricing",
          why: "Multidivisa con transferencias locales gratis y cambio desde un 0,4 % sobre el interbancario en divisas principales.",
          plan: "Explore gratis; Grow 79 SGD/mes; Accelerate desde 399 SGD/mes (sin GST).",
          deal: { text: "La cuota de Grow se perdona un mes a clientes que cumplan requisitos.", url: "https://www.airwallex.com/sg/pricing" },
        },
        {
          name: "DBS Business Multi-Currency Account",
          signup: "https://www.dbs.com.sg/sme/contact-us.page/fees-and-charges",
          why: "Banco local con presencia física; útil si tus clientes o tu casero lo esperan.",
          plan: "Saldo medio diario mínimo de 10.000 SGD (o equivalente); comisiones en su guía de precios.",
        },
      ],
    },
    {
      job: "Conseguir el pase para ser director residente tú mismo",
      pick: {
        name: "Employment Pass (MOM)",
        signup: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility",
        why: "El pase que ACRA reconoce para ser director residente; tu Pte Ltd puede patrocinarte.",
        plan: "Tasas: 105 SGD solicitud + 225 SGD emisión. Sueldo mínimo desde 5.600 SGD/mes (6.000 desde el 1 ene. 2027), según edad; COMPASS 40 puntos.",
      },
      reason:
        "Una consultora de servicios rara vez cumple el EntrePass (capital riesgo o tecnología propia registrada), y el EntrePass no está en la lista de ACRA de residentes locales. El EP sí está: con él y una Letter of Consent eres el director residente y el nominal sobra.",
      alternatives: [
        {
          name: "EntrePass (MOM)",
          signup: "https://www.mom.gov.sg/passes-and-permits/entrepass/eligibility",
          why: "Para fundadores de empresas con inversión de capital riesgo o propiedad intelectual registrada, con al menos un 30 % de la sociedad.",
          plan: "Requisitos y tasas en mom.gov.sg.",
        },
        {
          name: "Osome «Fully compliant + Visa»",
          signup: "https://osome.com/sg/nominee-director/",
          why: "Si no quieres preparar la solicitud del EP tú: va incluida en el paquete.",
          plan: "Desde 3.612 SGD con 6 meses de director nominal.",
        },
      ],
    },
    {
      job: "Presentar ECI, Form C-S y vigilar el GST",
      pick: {
        name: "IRAS myTax Portal",
        signup: "https://mytax.iras.gov.sg/",
        why: "Donde se presentan la ECI y el Form C-S y donde IRAS te escribe; el contable presenta con su acceso.",
        plan: "Gratis.",
      },
      reason:
        "Lo presente quien lo presente, la cuenta de IRAS es tuya: ahí ves los plazos de tu YA, las notificaciones y si se ha presentado. El paquete de Osome incluye la ECI y el Form C-S del primer año.",
      alternatives: [
        {
          name: "Osome (contabilidad incluida en el paquete)",
          signup: "https://osome.com/sg/nominee-director/",
          why: "Contabilidad, ECI, estados financieros no auditados y Form C-S o C dentro del paquete.",
          plan: "Incluido en los paquetes desde 2.228 SGD.",
        },
        {
          name: "Sleek (contabilidad)",
          signup: "https://sleek.com/sg/pricing/",
          why: "Contabilidad anual si sólo quieres ese servicio.",
          plan: "Desde 900 SGD/año.",
        },
      ],
    },
  ],
  files: [
    {
      file: "singapur-pte-costes-plazos.xlsx",
      label: "Costes, impuesto, cronograma y comparativa (Excel / Google Sheets)",
      description:
        "Pestañas Perfil, Costes (año 1 y siguientes con fuente), Impuesto (SUTE, PTE y sin exención con fórmulas), Cronograma día a día, Calendario con fechas que se recalculan, Proveedores, Banca, Comparativa ponderada con otros países y Fuentes oficiales.",
    },
    {
      file: "guia-senior-singapur-pte.docx",
      label: "Guía senior de la Pte Ltd (Word)",
      description:
        "Cuándo no te sirve, requisitos de ACRA, pasos y documentos, director nominal, banca, impuesto, GST, obligaciones anuales, pases, riesgos, pros y contras, preguntas para el proveedor y para tus asesores.",
    },
    {
      file: "documentos-modelo-singapur.zip",
      label: "Documentos modelo y checklist (zip)",
      description:
        "Acta de nombramiento del secretario, resolución escrita de los directores, carta de encargo al proveedor, puntos del contrato de director nominal, pacto de socios básico, poder, carta al banco y checklist de apostillas y traducciones. Modelos que debe revisar un profesional.",
    },
    {
      file: "calendario-obligaciones-singapur.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Secretario, ECI, junta, annual return, Form C-S, revisión trimestral del GST y los hitos del traslado, con aviso previo. Importa y ajusta tus fechas.",
    },
    {
      file: "calendario-obligaciones-singapur.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con organismo, norma y fuente, para tu hoja o tu gestor de tareas.",
    },
    {
      file: "prompts-singapur-pte.md",
      label: "Prompts para revisar documentos y preparar asesores",
      description: "Correo de presupuesto al proveedor, revisión del contrato de director nominal y de la constitución, y 15 preguntas para los dos asesores.",
    },
  ],
  tricks: [
    {
      title: "Contrata el director nominal por meses, no por años",
      body: "Si te mudas con Employment Pass, sólo necesitas el nominal de la constitución a tu llegada. Osome publica paquetes con 3, 6 y 12 meses: elige el que cubra hasta tu fecha con un mes de margen y pacta por escrito que dimita el día que tengas el pase y la Letter of Consent.",
    },
    {
      title: "Sin residencia en Singapur no hay exención de startup",
      body: "La SUTE exige que la sociedad sea residente fiscal: controlada y gestionada en Singapur, lo que IRAS mira sobre todo en dónde se reúne el consejo. Si diriges desde España, no la tienes y además España puede considerar la sociedad residente aquí. Por eso Diego no factura hasta mudarse.",
    },
    {
      title: "El EntrePass no te hace director residente",
      body: "La lista de ACRA de residentes locales incluye ciudadanos, residentes permanentes y titulares de Employment Pass, Personalised Employment Pass u ONE Pass. El EntrePass no está. Si vas por EP, pide a la vez la Letter of Consent: sin ella no puedes ser director.",
    },
    {
      title: "Las palabras que paran el nombre",
      body: "Términos como bank, finance, insurance o holdings hacen que ACRA envíe la solicitud a otra autoridad, y ese circuito puede tardar de 14 a 60 días. Si no eres eso, no lo pongas en el nombre.",
    },
    {
      title: "Planifica el año de salida con los 183 días",
      body: "Si pasas más de 183 días del año natural en España sigues siendo residente aquí ese año. Diego sale el 1 de junio: 151 días. Aun así, tu asesor revisará el centro de intereses económicos y la familia, y presentarás el cambio de domicilio fiscal.",
    },
    {
      title: "El mismo texto de actividad en todas partes",
      body: "La causa más común de preguntas o rechazo en el banco es una actividad distinta en ACRA (código SSIC), en tu web y en la solicitud. Escribe una descripción de dos líneas y pégala igual en los tres sitios.",
    },
    {
      title: "Celebra el consejo en Singapur y déjalo por escrito",
      body: "IRAS mira dónde se toman las decisiones estratégicas. Una reunión virtual cuenta como celebrada en Singapur si al menos la mitad de los directores que deciden, o el presidente, están físicamente allí. Acta con lugar y fecha de cada decisión.",
    },
    {
      title: "Pregunta siempre el precio del año 2",
      body: "Los paquetes publican el primer año. La renovación de secretaría, domicilio y contabilidad no siempre está en la web: pídela por escrito antes de firmar y ponla en la pestaña Costes.",
    },
  ],
};
