import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 74 · Bulgaria: EOOD al 10 % y dividendo al 5 %
//  Línea GLOBAL · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Sergio Valdés,
//  consultor de marketing digital español que se ha mudado a Sofía en 2026 y
//  vive allí todo el año. Abre «Valdés Growth EOOD» para facturar a clientes
//  B2B de España y Alemania (ficticios). El vídeo insiste en lo esencial: una
//  EOOD sólo tiene sentido si vives de verdad en Bulgaria.
//
//  Datos comprobados el 4–5 dic. 2026: impuesto de sociedades 10 % y retención
//  del 5 % sobre dividendos a personas físicas (nra.bg; la subida al 10 % del
//  borrador de presupuesto de 2026 no se aprobó), capital mínimo de 1 € desde
//  la entrada del euro (Ley de Comercio, art. 117), tasa del Registro
//  Mercantil (tarifa de la Agencia de Registro: 55 BGN por vía electrónica,
//  publicada en euros el 30 dic. 2025), umbral de IVA de 51.130 € por año
//  natural, base de cotización de 620,20 € a 2.300 €/mes desde el 1 ago. 2026,
//  y las páginas de precios de Wise, UniCredit Bulbank y GSL. No es
//  asesoramiento legal ni fiscal.
//
//  Los descargables salen de scripts/challenges/bulgaria-eood/build.py: las
//  cifras de aquí (COSTES, REPARTO) son las de esa hoja.
// ══════════════════════════════════════════════════════════

export const CASE = {
  person: "Sergio Valdés",
  city: "Sofía",
  company: "Valdés Growth EOOD",
  companyBg: "Валдес Гроут ЕООД",
  revenue: 84000,
  expenses: 14000,
  capital: 1000,
} as const;

/** Coste del caso (EUR): partida, año 1, año siguiente. Sale de la hoja Costes. */
export const COSTES = [
  { k: "Tasa del Registro Mercantil (vía electrónica)", y1: 28, y2: 0, src: "55 BGN · tarifa oficial" },
  { k: "Abogado/a: revisión de documentos", y1: 600, y2: 0, src: "Ilustrativo: presupuesto" },
  { k: "Contable · 120 €/mes", y1: 1440, y2: 1440, src: "Ilustrativo: presupuesto" },
  { k: "Wise Business · apertura", y1: 60, y2: 0, src: "wise.com" },
  { k: "Asesoría española del año de salida", y1: 400, y2: 0, src: "Ilustrativo: presupuesto" },
] as const;
export const TOTAL_Y1 = COSTES.reduce((a, c) => a + c.y1, 0);
export const TOTAL_Y2 = COSTES.reduce((a, c) => a + c.y2, 0);

/** Beneficio repartido entero: 10 % de sociedades + 5 % de retención sobre el dividendo. */
const PROFIT = CASE.revenue - CASE.expenses;
const CIT = PROFIT * 0.1;
const DIV = PROFIT - CIT;
const WHT = DIV * 0.05;
export const REPARTO = { profit: PROFIT, cit: CIT, div: DIV, wht: WHT, net: DIV - WHT, eff: (CIT + WHT) / PROFIT } as const;

/** Base mensual de cotización (desde el 1 ago. 2026, Ley de presupuestos de la Seguridad Social). */
export const BASE = { min: 620.2, max: 2300 } as const;

export const PERFIL_TEMPLATE = `Desde cuándo vivo en Bulgaria (fecha de llegada):
Días en España este año y el siguiente:
Dónde están mi vivienda, mi familia y mis cuentas principales:
¿Tengo certificado de residencia de ciudadano de la UE en Bulgaria?:
¿Me he dado de baja en España (consulado, modelo 030) y lo he hablado con un asesor?:
Desde dónde dirigiré la EOOD:
Actividad y clientes (país, B2B/B2C):
Facturación prevista y gastos:
¿Quiero cobrar nómina, dividendo o las dos cosas?:`;

export const PERFIL_EXAMPLE = `Llegada a Sofía: marzo de 2026 · caso ficticio
Días en España: 2026 menos de 183; 2027 unos 20
Vivienda, pareja y cuentas: Sofía
Certificado de residencia UE: sí, de larga duración en trámite
Baja en España: alta consular y modelo 030 presentados; asesor revisa el año de salida
Dirección de la EOOD: Sergio, desde Sofía
Actividad: consultoría de marketing digital B2B · clientes en España y Alemania
Año 1: 84.000 € de ingresos, 14.000 € de gastos
Cobro: base de cotización como gerente + dividendo anual`;

export const PROMPT_TRIAJE = `Actúa como analista que prepara una reunión con un asesor fiscal colegiado en España y otro en Bulgaria. No me asesores: ordena mi caso.
Mi perfil:
[pega tu perfil]

Dime, con fuentes oficiales (URL: boe.es, agenciatributaria.gob.es, nra.bg) y fecha:
1. Si sigo siendo residente fiscal en España este año según el art. 9 de la Ley 35/2006 (183 días, núcleo de
   actividades o intereses, presunción por cónyuge e hijos) y qué pruebas debería guardar.
2. Qué dice el convenio España–Bulgaria si los dos países me consideran residente (art. 4, desempate).
3. Dónde tendría la EOOD su sede de dirección efectiva y si podría tener un establecimiento permanente en España.
4. Qué obligaciones tengo en España el año de salida y el siguiente.
Marca con (verificar) cada punto y termina con 10 preguntas para los dos asesores.`;

export const PROMPT_DOCS = `Revisa este documento modelo para mi EOOD en Bulgaria (te lo pego). No eres abogado: dime qué debe revisar
un abogado búlgaro. Comprueba: datos del socio único y del gerente, nombre de la sociedad en cirílico y su
transliteración, capital en euros, domicilio social con consentimiento del propietario, objeto social, forma de
representación, firmas que deben legalizarse ante notario y referencias a la Ley de Comercio (Търговски закон).
Devuélveme una lista de cambios y de dudas.`;

export const PROMPT_CONTABLE = `Voy a contratar contable en Bulgaria para mi EOOD. Te pego su oferta.
[pega la oferta]
Hazme una tabla: qué incluye (contabilidad mensual, IVA y VIES el día 14, declaraciones 1 y 6 de cotización,
nómina del gerente, declaración anual del impuesto de sociedades, retención de dividendos, cuentas anuales en el
Registro, estadística), qué NO incluye, límite de documentos al mes, precio y extras. Luego, 8 preguntas para
pedirle por escrito.`;

export const PROMPT_ASESOR = `Prepara 15 preguntas para mi asesor sobre mi EOOD búlgara.
Datos: vivo en [ciudad] desde [fecha], días en España [n], facturación [importe], clientes en [países].
Bloques: mi residencia fiscal el año de salida y los siguientes, convenio España–Bulgaria, sede de dirección
efectiva, establecimiento permanente en España, nómina frente a dividendo, cotización como gerente,
IVA intracomunitario, obligaciones informativas en España y qué pasa si vuelvo. Ordénalas por riesgo.`;

export const TEMPLATE = `# Bulgaria: EOOD al 10 % y dividendo al 5 % · 45 MIN CHALLENGE PRO

> Información general, comprobada en fuentes oficiales el 4 dic. 2026. **No es asesoramiento legal ni fiscal.**
> El caso (Sergio Valdés y Valdés Growth EOOD) es inventado. Confirma tu caso con un asesor fiscal colegiado
> en España y con un abogado y un contable en Bulgaria.

Descargables: costes-plazos-valdes-growth-eood.xlsx · guia-senior-bulgaria-eood.docx · modelos-documentos-bulgaria-eood.zip ·
calendario-obligaciones-bulgaria.ics · calendario-obligaciones-bulgaria.csv · prompts-revision-bulgaria-eood.md

## 1. La regla: sólo si vives en Bulgaria

| Tu situación | Semáforo | Por qué |
|---|---|---|
| Vives en Bulgaria todo el año, con casa, familia y cuentas allí | Verde | Es el caso para el que tiene sentido |
| Te mudas este año | Ámbar | El año de salida, España puede seguir considerándote residente (183 días, centro de intereses, presunción por cónyuge e hijos) |
| Vives en España y la diriges desde aquí | Rojo | Sede de dirección efectiva en España (art. 8 Ley 27/2014), establecimiento permanente y tu IRPF |

## 2. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 3. Trámites en orden

1. **Residencia**: certificado de residencia de ciudadano de la UE en Bulgaria y baja en España (alta consular, modelo 030), revisados con asesor.
2. **Nombre** en el Registro Mercantil (Agencia de Registro): en cirílico, con transliteración.
3. **Documentos**: acto constitutivo, consentimiento y muestra de firma del gerente legalizados ante notario, declaraciones, titular real y consentimiento del domicilio.
4. **Capital**: mínimo 1 € desde el 1 ene. 2026 (Ley de Comercio, art. 117).
5. **Registro** en el portal de la Agencia de Registro con firma electrónica cualificada: 55 BGN por vía electrónica según la tarifa (tarifa en euros publicada el 30 dic. 2025: confírmala).
6. **Contable, banco e IVA**: alta de IVA al superar 51.130 € en el año natural (7 días) y, si prestas servicios B2B a la UE, antes de la primera factura (confírmalo).

## 4. Coste del caso (EUR)

| Partida | Año 1 | Año siguiente | Fuente |
|---|---|---|---|
${COSTES.map((c) => `| ${c.k} | ${c.y1} € | ${c.y2} € | ${c.src} |`).join("\n")}
| **Total** | **${TOTAL_Y1} €** | **${TOTAL_Y2} €** | |

Las cifras ilustrativas se sustituyen por presupuestos escritos. La cotización del gerente va aparte.

## 5. Impuestos

- Sociedades: 10 % sobre el beneficio, declaración anual hasta el 31 de marzo.
- Dividendo a persona física: retención del 5 %.
- Ejemplo: beneficio 70.000 € → 7.000 € de sociedades → dividendo 63.000 € → 3.150 € de retención → 59.850 € netos (14,5 % en total).
- Cotización como gerente: base mensual entre 620,20 € y 2.300 € desde el 1 ago. 2026. El porcentaje lo fija la ley: confírmalo con tu contable en nra.bg.

## 6. Calendario

- Día 14: IVA y declaración VIES del mes anterior.
- Día 25: declaraciones de cotización (1 y 6) y pago.
- Fin del mes siguiente a cada trimestre: retención de dividendos repartidos.
- 31 de marzo: impuesto de sociedades anual. 30 de abril: tu declaración personal. 30 de junio: cuentas anuales al Registro.

## 7. Prompts

\`\`\`
${PROMPT_TRIAJE}
\`\`\`

\`\`\`
${PROMPT_DOCS}
\`\`\`

\`\`\`
${PROMPT_CONTABLE}
\`\`\`

\`\`\`
${PROMPT_ASESOR}
\`\`\`

Fuentes: nra.bg · portal.registryagency.bg · registryagency.bg (tarifa) · noi.bg · boe.es (Ley 35/2006, art. 9; Ley 27/2014, art. 8) ·
hacienda.gob.es (convenio España–Bulgaria) · ec.europa.eu (VIES) · wise.com/es/pricing/business · unicreditbulbank.bg · gsl.org.
`;

export const CHECKLIST = [
  { key: "triaje", label: "Semáforo de residencia hecho", detail: "Vives en Bulgaria de verdad: días, vivienda, familia y cuentas. El año de salida, revisado con un asesor español." },
  { key: "residencia", label: "Residencia en regla en los dos países", detail: "Certificado de residencia de la UE en Bulgaria, alta consular y modelo 030 en España, pruebas guardadas." },
  { key: "nombre", label: "Nombre comprobado", detail: "Nombre en cirílico y transliteración sin choques en el Registro Mercantil." },
  { key: "documentos", label: "Documentos de constitución", detail: "Acto constitutivo, consentimiento y muestra de firma del gerente ante notario, declaraciones, titular real y consentimiento del domicilio." },
  { key: "registro", label: "Registro presentado", detail: "Solicitud por el portal con firma electrónica cualificada y tasa pagada; ЕИК (código de la sociedad) recibido." },
  { key: "contable", label: "Contable contratado por escrito", detail: "Oferta con lo que incluye y lo que no; calendario compartido." },
  { key: "banca", label: "Cuenta abierta", detail: "Banco local en oficina o Wise Business; IBAN en las facturas." },
  { key: "iva", label: "IVA y VIES decididos", detail: "Alta antes de la primera factura B2B a la UE o al superar 51.130 €; VIES del cliente comprobado." },
  { key: "costes", label: "Costes y reparto calculados", detail: "Hoja con tus presupuestos, nómina frente a dividendo y base de cotización." },
  { key: "asesor", label: "Reunión con los asesores", detail: "15 preguntas enviadas con 48 h y respuestas por escrito." },
] as const;

export const VIDEO: VideoScript = {
  slug: "bulgaria-eood",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO de la línea Global."],
        [3600, "Hoy constituimos una EOOD en Bulgaria: sociedad unipersonal, impuesto del 10 % y dividendo al 5 %."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El resultado: la EOOD inscrita en el Registro Mercantil, con contable, cuenta y el IVA intracomunitario en regla."],
        [6500, "Sabrás cuánto pagas en cada capa: sociedad, dividendo y cotización como gerente."],
        [12000, "Con el coste del primer año y de los siguientes, el cronograma y el calendario de obligaciones."],
        [17000, "El caso es inventado: Sergio Valdés, consultor de marketing, vive en Sofía desde marzo de 2026."],
      ],
    },
    {
      id: "cuando-sirve",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Una regla antes de nada: una EOOD sólo tiene sentido si vives de verdad en Bulgaria."],
        [5500, "Si vives allí todo el año, con casa, familia y cuentas: verde."],
        [10000, "Si te mudas este año: ámbar. España puede seguir considerándote residente el año de salida."],
        [16000, "Si vives en España y la diriges desde aquí: rojo. La sociedad sería residente en España y tú tributas aquí por todo."],
        [23000, "El 10 % no viaja contigo. Se queda en Bulgaria."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para constituir comparamos tres caminos."],
        [3500, "Por tu cuenta en el portal del Registro, con firma electrónica cualificada: la tasa es de 55 leva, unos 28 euros."],
        [10000, "Un abogado o abogada local con presupuesto cerrado por escrito: revisa documentos y presenta."],
        [15500, "Un paquete con precio publicado, como el de GSL: 4.700 euros, pensado para quien no vive allí."],
        [21000, "Sergio vive en Sofía: lo presenta él, con una revisión del abogado."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas pestañas: el portal de la Agencia de Registro y la agencia tributaria búlgara, la NAP."],
        [6000, "El Instituto Nacional de la Seguridad Social y VIES, para comprobar números de IVA."],
        [11000, "Wise Business y la tarifa de tu banco búlgaro."],
        [15000, "Y el BOE: el artículo 9 de la Ley del IRPF y el 8 de la de Sociedades."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3000, "La hoja de costes y plazos, con nómina frente a dividendo y la comparativa con otros países."],
        [8500, "La guía senior, los modelos de constitución, el calendario en ICS y CSV y los prompts."],
      ],
    },
    {
      id: "perfil",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "triaje",
      captions: [
        [0, "Pestaña Triaje."],
        [2500, "Sergio llegó a Sofía en marzo de 2026. En España, menos de 183 días este año."],
        [8000, "Vivienda, pareja y cuentas en Sofía. Dirigirá la EOOD desde allí."],
        [13500, "Pero 2026 es su año de salida: su asesor español revisa si sigue siendo residente aquí."],
        [19500, "Semáforo: verde para 2027, ámbar para 2026. Te toca."],
      ],
    },
    {
      id: "residencia",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "residencia",
      captions: [
        [0, "La residencia se demuestra en los dos países."],
        [3500, "En Bulgaria: el certificado de residencia de ciudadano de la UE, para estancias de más de tres meses."],
        [9500, "En España: alta en el registro consular y cambio de domicilio fiscal con el modelo 030."],
        [15000, "Y guarda pruebas: contrato de alquiler, empadronamiento, facturas, billetes. Las pedirán si hay dudas."],
        [21000, "Ojo: si tu cónyuge e hijos menores siguen en España, la ley presume que tú también. Te toca."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "nombre",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Nombre. En el portal del Registro Mercantil buscamos «Валдес Гроут»."],
        [5500, "El nombre va en cirílico; la transliteración latina, «Valdes Growth», puede añadirse."],
        [11000, "Libre. ЕООД significa sociedad unipersonal de responsabilidad limitada."],
        [16000, "Si temes que te lo quiten, puedes reservarlo en el mismo portal."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "documentos",
      captions: [
        [0, "Los documentos. Son cinco."],
        [2500, "El acto constitutivo del socio único: nombre, domicilio, objeto, capital y gerente."],
        [8500, "El consentimiento del gerente con su muestra de firma, legalizada ante notario."],
        [14000, "Las declaraciones del registro, la del titular real y el consentimiento del propietario del domicilio."],
        [20000, "Están en la carpeta de modelos, en español y con hueco para el búlgaro. Los revisa un abogado. Te toca."],
      ],
    },
    {
      id: "capital",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Capital. Desde el 1 de enero de 2026 Bulgaria usa el euro."],
        [4500, "El mínimo legal de una EOOD es de 1 euro, según la Ley de Comercio."],
        [9500, "Sergio pone 1.000 euros: da margen al principio y no es un gasto, es dinero de la sociedad."],
        [14500, "Pregunta al banco y al abogado cómo acreditar el desembolso antes de inscribir."],
      ],
    },
    {
      id: "registro",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "registro",
      captions: [
        [0, "El registro. Portal de la Agencia de Registro, con la firma electrónica cualificada."],
        [5000, "Solicitud de inscripción de una EOOD. Datos de la sociedad, socio único y gerente."],
        [11000, "Adjuntamos los documentos firmados y escaneados."],
        [15500, "Tasa por vía electrónica: 55 leva en la tarifa, la mitad que en papel."],
        [20500, "Al inscribirse, la sociedad recibe su ЕИК: su número para todo. Te toca."],
      ],
    },
    {
      id: "contable-domicilio",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Domicilio y contable."],
        [2500, "El domicilio social puede ser tu piso, con el consentimiento por escrito del propietario."],
        [8500, "Contable: en la práctica, imprescindible. IVA, cotizaciones, nómina, cuentas anuales."],
        [14000, "No hay paquete estándar publicado que te sirva: pide dos presupuestos cerrados y compáralos con el prompt."],
        [19500, "En la hoja, un ejemplo ilustrativo de 120 euros al mes."],
      ],
    },
    {
      id: "banca",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La cuenta. Dos vías."],
        [2500, "Un banco búlgaro, como UniCredit Bulbank: tarifa publicada, pero en remoto sólo si el representante es ciudadano búlgaro."],
        [10000, "Tú vas a la oficina con el pasaporte, el extracto del registro y la descripción del negocio."],
        [15500, "Y Wise Business para cobrar y pagar en otras divisas: 60 euros una vez y sin cuota."],
      ],
    },
    {
      id: "iva",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "IVA. El alta obligatoria llega al pasar de 51.130 euros en el año natural. Tienes siete días."],
        [7000, "Pero Sergio factura servicios B2B a España y Alemania: el cliente aplica la inversión del sujeto pasivo."],
        [13500, "Para eso necesita estar registrado antes de la primera factura. Confírmalo con tu contable."],
        [19000, "Comprueba cada número de IVA del cliente en VIES y declara cada mes, antes del día 14."],
      ],
    },
    {
      id: "impuesto",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "costes",
      captions: [
        [0, "Los impuestos en dos capas."],
        [2500, "Sociedad: 10 % sobre el beneficio. Sergio gana 70.000 euros: 7.000 de impuesto."],
        [9000, "Dividendo: retención del 5 %. De 63.000, 3.150."],
        [14500, "Le quedan 59.850 euros netos. En total, un 14,5 % sobre el beneficio."],
        [20000, "Es la suma de dos tipos, no un regalo: cumple los dos calendarios. Te toca: tu hoja."],
      ],
    },
    {
      id: "cotizacion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La cotización como gerente."],
        [2500, "Se calcula sobre una base mensual con mínimo y máximo."],
        [7000, "Desde el 1 de agosto de 2026: mínimo 620,20 euros y máximo 2.300 al mes."],
        [13000, "Por encima del máximo no cotizas más. Es el gran atractivo, y también tu pensión futura."],
        [19500, "El porcentaje lo fija la ley cada año. Pídele el cálculo exacto a tu contable."],
      ],
    },
    {
      id: "nomina-dividendo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿Nómina o dividendo?"],
        [2500, "La nómina del gerente paga cotización y un 10 % de impuesto personal, y es gasto de la sociedad."],
        [8500, "El dividendo paga el 10 % de la sociedad y el 5 % de retención, sin cotizar."],
        [14000, "Sergio cotiza por una base razonable y reparte dividendo una vez al año."],
        [19000, "Cotizar por el mínimo ahorra hoy y te cuesta pensión mañana. Decide con números."],
      ],
    },
    {
      id: "calendario",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario."],
        [2000, "Día 14: IVA y VIES. Día 25: cotizaciones."],
        [7000, "Fin del mes siguiente a cada trimestre: la retención de los dividendos repartidos."],
        [12500, "31 de marzo: sociedades. 30 de abril: tu declaración. 30 de junio: cuentas al Registro."],
        [19000, "Importa el calendario y compártelo con tu contable. Te toca."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Lo que hace quien lo ha montado muchas veces."],
        [2500, "Saca la firma electrónica cualificada antes de nada: sin ella, todo va en papel y al doble de tasa."],
        [8500, "Legaliza la muestra de firma del gerente en Bulgaria: fuera necesitarías apostilla y traducción jurada."],
        [14500, "Pide el certificado de residencia fiscal búlgaro en la NAP y dáselo a tus clientes españoles."],
        [20000, "Y factura desde el primer día con el ЕИК y el número de IVA correctos."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que cuestan caro."],
        [2500, "Abrir la EOOD sin mudarte: la sociedad acaba siendo española."],
        [7500, "Olvidar el año de salida en España."],
        [11500, "Facturar a la UE sin alta de IVA. Y cotizar por el mínimo sin pensar en la pensión."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "La reunión con tus asesores: uno en España y otro en Bulgaria."],
        [4000, "Quince preguntas: residencia, convenio, establecimiento permanente, nómina, cotización, IVA…"],
        [10500, "La primera: ¿soy residente fiscal en Bulgaria este año, y cómo lo demuestro?"],
        [15500, "Envíalas con 48 horas y pide la respuesta por escrito. Te toca."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "checklist",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final."],
        [2500, "Semáforo, residencia, nombre, documentos, registro, contable, banco, IVA, costes y asesores."],
        [10000, "Sergio: 2.528 euros el primer año y 1.440 los siguientes, con cifras ilustrativas, más su cotización."],
        [16500, "Unas siete semanas desde la firma electrónica hasta la primera factura."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu EOOD, con números, fechas y la regla clara."],
        [5000, "Te llevas la hoja, la guía, los modelos, el calendario y los prompts."],
        [10500, "Siguiente challenge: España, el visado de teletrabajo y el régimen de impatriados."],
        [14500, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "triaje",
      title: "Haz tu semáforo de residencia",
      minutes: 4,
      steps: [
        "Abre costes-plazos-valdes-growth-eood.xlsx → pestaña Triaje: sustituye las respuestas amarillas por las tuyas.",
        "Mira el semáforo (B14): si sale «ROJO», no constituyas todavía; lleva el caso a un asesor.",
        "Si es tu año de salida de España, apunta las dudas en la columna C.",
        "Pega tu perfil en el prompt de abajo y guarda las 10 preguntas que te devuelve.",
      ],
      copy: { label: "Copiar prompt de triaje", text: PROMPT_TRIAJE },
    },
    {
      id: "residencia",
      title: "Pon tu residencia en regla en los dos países",
      minutes: 5,
      steps: [
        "Bulgaria: pide cita para el certificado de residencia de ciudadano de la UE en la Dirección de Migración (si aún no lo tienes).",
        "España: alta en el registro consular y cambio de domicilio fiscal (modelo 030; si eras autónomo, modelo 036 y baja en el RETA).",
        "Crea una carpeta «Pruebas de residencia» con contrato de alquiler, facturas, billetes y cuentas.",
        "Revisa con tu asesor español el año de salida antes de facturar desde la EOOD.",
      ],
      links: [
        { label: "Modelo 030 (Agencia Tributaria)", url: "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G321.shtml" },
        { label: "Ley 35/2006 del IRPF (art. 9)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" },
      ],
    },
    {
      id: "documentos",
      title: "Prepara los documentos de constitución",
      minutes: 5,
      steps: [
        "Abre modelos-documentos-bulgaria-eood.zip y rellena el acto constitutivo con tus datos.",
        "Rellena el consentimiento del gerente y pide cita en una notaría búlgara para legalizar la muestra de firma.",
        "Completa la declaración de titular real y el consentimiento del propietario del domicilio.",
        "Pasa cada documento por el prompt de abajo y envía la lista de dudas al abogado.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_DOCS },
    },
    {
      id: "registro",
      title: "Presenta la solicitud en el Registro",
      minutes: 4,
      steps: [
        "Consigue tu firma electrónica cualificada (KEP) con un proveedor búlgaro de servicios de confianza.",
        "portal.registryagency.bg → Registro Mercantil → solicitud de inscripción de EOOD (formulario A4).",
        "Adjunta los documentos firmados, firma con la KEP y paga la tasa electrónica.",
        "Apunta el número de entrada y, al inscribirse, el ЕИК en la pestaña Cronograma.",
      ],
      links: [{ label: "Portal de la Agencia de Registro", url: "https://portal.registryagency.bg/en/" }],
    },
    {
      id: "costes",
      title: "Pon tus números en la hoja",
      minutes: 5,
      steps: [
        "Pestaña Costes: sustituye los importes ilustrativos por tus presupuestos (E11 año 1, F11 siguientes).",
        "Pestaña Reparto: escribe tus ingresos y gastos; mira el 10 % de sociedades y el 5 % del dividendo.",
        "Pestaña Cotización: elige tu base mensual (entre 620,20 € y 2.300 €) y el porcentaje que te confirme tu contable.",
        "Compara las dos columnas de Nómina frente a dividendo.",
      ],
      copy: { label: "Copiar fórmula del neto", text: "=(B4-B5)*(1-0.10)*(1-0.05)" },
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 3,
      steps: [
        "Google Calendar → Configuración → Importar y exportar → sube calendario-obligaciones-bulgaria.ics.",
        "Comparte el calendario con tu contable.",
        "Revisa el CSV: quita la retención de dividendos de los trimestres en los que no repartas.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara la reunión con tus asesores",
      minutes: 4,
      steps: [
        "Abre prompts-revision-bulgaria-eood.md y genera tus 15 preguntas con el prompt de abajo.",
        "Pasa la oferta de tu contable por el prompt del contable.",
        "Envía las preguntas con 48 h a tu asesor español y a tu contable búlgaro; pide la respuesta por escrito.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ASESOR },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "EOOD en Bulgaria: residencia, trámites, impuestos y calendario",
  template: TEMPLATE,
  filename: "bulgaria-eood-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu EOOD inscrita con contable, cuenta e IVA intracomunitario, y el reparto entre nómina y dividendo calculado.",
  template: "Hoja de costes, plazos y reparto, guía senior, modelos de constitución, calendario .ics y .csv, comparativa y prompts.",
  checklist: "Residencia, nombre, documentos, registro, contable, banco, IVA, impuestos, cotización y asesores.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir la EOOD",
      pick: {
        name: "Portal de la Agencia de Registro (Registro Mercantil)",
        signup: "https://portal.registryagency.bg/en/",
        why: "Inscripción electrónica con firma cualificada, a mitad de tasa que en papel.",
        plan: "Tasa de inscripción de EOOD: 55 BGN por vía electrónica y 110 BGN en papel (tarifa oficial; versión en euros publicada el 30 dic. 2025).",
      },
      reason:
        "Sergio vive en Sofía, así que puede firmar en notaría y presentar él mismo con su firma electrónica cualificada. La tasa electrónica es la mitad que la de papel y pagas sólo lo que necesitas: una revisión del abogado. Un paquete con precio publicado como el de GSL tiene sentido para quien no vive allí, que es justo el caso en que una EOOD no conviene.",
      alternatives: [
        {
          name: "Abogado/a en Bulgaria (Colegio Supremo de Abogados)",
          signup: "https://www.vas.bg/",
          why: "Redacta y presenta, y te explica cada documento en tu idioma si lo pides.",
          plan: "Presupuesto cerrado por escrito: no hay tarifa pública estándar.",
        },
        {
          name: "GSL (paquete con precio publicado)",
          signup: "https://gsl.org/en/offers/registration-and-maintenance-of-a-company-in-bulgaria/",
          why: "Registro, domicilio y representante el primer año en un solo precio.",
          plan: "Registro 4.700 € + comisión de cumplimiento 440 €; administración anual 3.500 €; contabilidad 100–350 €/h (julio 2026).",
        },
      ],
    },
    {
      job: "Cuenta de empresa y cobros",
      pick: {
        name: "Wise Business",
        signup: "https://wise.com/register/?profileType=BUSINESS",
        why: "IBAN en euros y datos de cuenta en otras divisas, sin cuota mensual.",
        plan: "Comisión única de apertura de 60 €, sin cuota mensual (wise.com/es/pricing/business).",
      },
      reason:
        "Wise se abre en remoto y cobra en euros sin cuota. Para la relación con la Administración y la operativa local, Sergio abre además una cuenta en un banco búlgaro en oficina.",
      alternatives: [
        {
          name: "UniCredit Bulbank",
          signup: "https://www.unicreditbulbank.bg/en/small-business/banking/accounts/remote-business-account-opening/",
          why: "Banco local con paquetes para pequeñas empresas.",
          plan: "Tarifa publicada (actualizada el 1 ene. 2026); apertura remota sólo si el representante es ciudadano búlgaro: si no, en oficina.",
        },
        {
          name: "Revolut Business",
          signup: "https://business.revolut.com/signup",
          why: "Tarjetas, multidivisa y control de gastos desde el móvil.",
          plan: "Basic desde 10 €/mes, Grow 35 €/mes, Scale 125 €/mes (precios de España; confirma los de Bulgaria).",
        },
      ],
    },
    {
      job: "Comprobar el IVA de tus clientes de la UE",
      pick: {
        name: "VIES (Comisión Europea)",
        signup: "https://ec.europa.eu/taxation_customs/vies/",
        why: "Comprueba que el número de IVA del cliente es válido antes de facturar con inversión del sujeto pasivo.",
        plan: "Gratis.",
      },
      reason:
        "Facturar sin IVA a un cliente de la UE sólo funciona si su número es válido y tú estás registrado. VIES da un número de consulta que guardas con la factura.",
      alternatives: [
        {
          name: "NAP · servicios electrónicos",
          signup: "https://portal.nra.bg/",
          why: "Donde tu contable presenta IVA, VIES y cotizaciones y tú consultas tu situación.",
          plan: "Gratis con firma electrónica cualificada.",
        },
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://auth.openai.com/create-account",
          why: "Para ordenar tu caso y revisar modelos con los prompts del challenge, sin sustituir a nadie.",
          plan: "Gratis con límites; Plus 23 €/mes en España.",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-valdes-growth-eood.xlsx",
      label: "Costes, plazos, reparto y comparativa (Excel)",
      description:
        "Ocho pestañas: Instrucciones, Triaje (semáforo), Costes (año 1 y siguientes, con fuente), Reparto (10 % + 5 %), Cotización (base y nómina frente a dividendo), Cronograma día a día, Comparativa ponderada con autónomo en Bulgaria, Estonia OÜ y Chipre Ltd, y Fuentes.",
    },
    {
      file: "guia-senior-bulgaria-eood.docx",
      label: "Guía senior de la EOOD (Word)",
      description:
        "Cuándo tiene sentido, el año de salida de España, requisitos, pasos, documentos, apostillas y traducciones, banca, impuestos, cotización, obligaciones, pros y contras y preguntas para el contable y los asesores.",
    },
    {
      file: "modelos-documentos-bulgaria-eood.zip",
      label: "Modelos de constitución (zip)",
      description:
        "Acto constitutivo del socio único, consentimiento del gerente con muestra de firma, consentimiento del propietario del domicilio, declaración de titular real, contrato de gestión con el gerente, carta al banco y checklist de apostillas, traducciones y copias. Modelos editables que revisa un abogado búlgaro.",
    },
    {
      file: "calendario-obligaciones-bulgaria.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Días 14 y 25 de cada mes, retenciones trimestrales, 31 de marzo, 30 de abril y 30 de junio de 2027.",
    },
    {
      file: "calendario-obligaciones-bulgaria.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas con la obligación, quién la prepara y la fuente.",
    },
    {
      file: "prompts-revision-bulgaria-eood.md",
      label: "Prompts de triaje, documentos, contable y asesores",
      description: "Cuatro prompts largos para ordenar tu caso, revisar modelos, comparar ofertas de contable y preparar la reunión con tus asesores.",
    },
  ],
  tricks: [
    {
      title: "La firma electrónica cualificada antes que nada",
      body: "Con KEP presentas en el portal del Registro, en la NAP y en la Seguridad Social sin desplazarte, y la tasa de inscripción por vía electrónica es la mitad que en papel (55 frente a 110 BGN en la tarifa).",
    },
    {
      title: "Legaliza la muestra de firma en Bulgaria, no en España",
      body: "Si firmas el consentimiento del gerente ante notario fuera, necesitarás apostilla y traducción jurada al búlgaro. Hacerlo en una notaría búlgara te ahorra una o dos semanas y dos facturas.",
    },
    {
      title: "Certificado de residencia fiscal para tus clientes españoles",
      body: "Pídelo en la NAP y envíalo a tus clientes en España: aclara dónde tributas y evita que te apliquen retenciones o te pidan papeles a última hora.",
    },
    {
      title: "Alta de IVA antes de la primera factura B2B a la UE",
      body: "Para servicios a empresas de otros países de la UE, la inversión del sujeto pasivo exige que estés registrado. Hazlo antes de facturar y guarda la consulta de VIES con cada factura. Confírmalo con tu contable.",
    },
    {
      title: "El año de salida se planifica, no se improvisa",
      body: "España mira el año natural: 183 días, centro de intereses y la presunción por cónyuge e hijos menores. Si te mudas a mitad de año, constituye cuando tu asesor confirme desde qué fecha eres residente en Bulgaria.",
    },
    {
      title: "Base de cotización: decide con tu pensión delante",
      body: "Cotizar por el máximo (2.300 €/mes desde el 1 ago. 2026) cuesta más hoy y da derecho a más mañana. Pide al contable el cálculo con tres bases y elige con las cifras delante.",
    },
    {
      title: "Nombre en cirílico pensado de antemano",
      body: "Elige la transliteración antes de ir a la notaría: el nombre debe coincidir letra a letra en todos los documentos o el Registro te pedirá subsanar.",
    },
  ],
};
