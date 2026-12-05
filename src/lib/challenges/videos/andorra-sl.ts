import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 70 · Andorra: SL, residencia activa y el 10 % de sociedades e
//  IRPF. Línea GLOBAL (constituir empresa en otro país).
//
//  Caso de EJEMPLO, inventado: Iker Azcona, 36 años, consultor de analítica
//  de datos en Bilbao, clientes empresa en España, Francia y Alemania,
//  140.000 € de facturación prevista. Crea «Pirineu Data SL» (ficticia) en
//  Escaldes-Engordany, con el 100 % y como administrador único, y pide la
//  residencia y trabajo por cuenta propia en inversión extranjera. Las mismas
//  cifras están en los descargables (scripts/challenges/andorra-sl/build.py).
//
//  Datos comprobados el 4-12-2026 en fuentes oficiales (Govern d'Andorra,
//  BOPA, CASS, Consell General, BOE, AEAT) o en la web del proveedor que los
//  publica (ProGestió publica la tabla de tasas oficiales). Lo que no se ha
//  podido ver hoy en fuente oficial va marcado «confírmalo». Es información
//  general, no asesoramiento: consúltalo con una gestoría andorrana y con un
//  asesor fiscal colegiado en España.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "04/12/2026";

/** El caso, inventado. */
export const CASO = {
  nombre: "Iker Azcona",
  edad: 36,
  origen: "Bilbao",
  rol: "Consultoría de analítica de datos (B2B)",
  sociedad: "Pirineu Data SL",
  parroquia: "Escaldes-Engordany",
  facturacion: 140000,
  gastos: 18000,
  salario: 40000,
  inicio: "11/01/2027",
  mudanza: "06/04/2027",
};

/** Tasas y costes únicos del año 1. `src`: oficial, proveedor o supuesto del caso. */
export const UNICOS = [
  { k: "Reserva de denominación", v: 5.69, src: "Tasa oficial (tabla publicada por ProGestió)" },
  { k: "Autorización de inversión extranjera", v: 300, src: "Tasa oficial (tabla publicada por ProGestió)" },
  { k: "Inscripción de la SL en el Registre de Societats", v: 1016.67, src: "Tasa oficial (tabla publicada por ProGestió)" },
  { k: "Notaría: escritura de constitución", v: 1000, src: "Supuesto del caso dentro del rango publicado (500–3.000 € + IGI)" },
  { k: "Antecedentes, apostillas y traducciones", v: 150, src: "Supuesto del caso: pide precio" },
  { k: "Honorarios de gestoría por el alta", v: 2000, src: "Supuesto del caso: nadie publica precio cerrado" },
] as const;

export const UNICOS_TOTAL = 4472.36;
export const CAPITAL = 3000;
export const AFA = 50000;

/** CASS por cuenta propia, cifras 2026 publicadas por la CASS. */
export const CASS = {
  base25: 668.13,
  cuota25: 146.99,
  complemento: 85.72,
  mensual1: 232.71,
  base100: 2672.52,
  cuota100: 587.95,
  smi: 1525.33,
  tipo: 0.22,
};

export const RECURRENTES = {
  ano1: [
    { k: "CASS (25 % + complemento art. 99) × 12", v: 2792.52 },
    { k: "Gestoría contable: 200 €/mes + IGI 4,5 % (supuesto)", v: 2508 },
    { k: "Tasa anual de la sociedad con actividad (ProGestió)", v: 214.21 },
  ],
  siguientes: [
    { k: "CASS al 100 % de la base × 12", v: 7055.4 },
    { k: "Gestoría contable: 200 €/mes + IGI 4,5 % (supuesto)", v: 2508 },
    { k: "Tasa anual de la sociedad con actividad (ProGestió)", v: 214.21 },
  ],
  totalAno1: 5514.73,
  totalSiguientes: 9777.61,
};

/** Impuestos del caso (aproximados, sin deducciones). */
export const IMPUESTOS = {
  beneficio: 82000,
  is: 8200,
  irpf: 800,
  total: 9000,
};

export const CRITERIOS = [
  { k: "Fiscalidad total", w: 35 },
  { k: "Coste y barrera de entrada", w: 10 },
  { k: "Vida y entorno", w: 20 },
  { k: "Trámites y plazos", w: 5 },
  { k: "Banca y cobros", w: 10 },
  { k: "Seguridad jurídica y riesgo", w: 20 },
] as const;

export const OPCIONES = ["Andorra: SL + residencia", "España: autónomo", "España: SL", "SL andorrana sin mudarte"] as const;

/** Notas 1–5 del caso (juicios del caso, no datos de mercado). [criterio][opción]. */
export const NOTAS: readonly (readonly number[])[] = [
  [5, 1, 2, 3],
  [2, 5, 4, 3],
  [4, 4, 4, 4],
  [2, 5, 4, 2],
  [3, 5, 5, 2],
  [4, 5, 5, 1],
];
export const RESULTADO = [3.95, 3.4, 3.6, 2.65];

/** Cronograma del caso: día relativo, fecha, paso, plazo oficial. */
export const CRONO = [
  { d: 0, f: "11/01/2027", paso: "Reserva de denominación y solicitud de inversión extranjera", plazo: "Resolución en 2 meses como máximo; sin respuesta, denegada" },
  { d: 0, f: "11/01/2027", paso: "Pedir antecedentes penales apostillados", plazo: "Validez: 3 meses" },
  { d: 3, f: "14/01/2027", paso: "Reserva de autorización de residencia por cuenta propia (cupo)", plazo: "6 meses para completar el expediente" },
  { d: 10, f: "21/01/2027", paso: "Primera reunión con el banco y dossier", plazo: "—" },
  { d: 30, f: "10/02/2027", paso: "Autorización de inversión extranjera (supuesto del caso)", plazo: "Formalizar en 6 meses" },
  { d: 35, f: "15/02/2027", paso: "Escritura en notaría con 3.000 € de capital depositados", plazo: "—" },
  { d: 40, f: "20/02/2027", paso: "Inscripción en el Registre de Societats y alta tributaria", plazo: "Inversión al Registre d'Inversions Estrangeres: 15 días hábiles" },
  { d: 45, f: "25/02/2027", paso: "Solicitud de residencia + AFA 50.000 € + solicitud de comerç", plazo: "Comerç inscrito en 3 meses desde la solicitud" },
  { d: 65, f: "17/03/2027", paso: "Comerç inscrito en el Comú (2–3 semanas, según ProGestió)", plazo: "—" },
  { d: 70, f: "22/03/2027", paso: "Alta en la CASS (25 % + complemento)", plazo: "Administradores: 30 días desde la inscripción" },
  { d: 85, f: "06/04/2027", paso: "Mudanza, cens parroquial; en España, modelo 030", plazo: "Modelo 030: 3 meses" },
] as const;

export const PROMPT_REVISA = `Actúa como revisor de documentación societaria y migratoria. No eres abogado ni das asesoramiento: preparas dudas para mi gestoría andorrana y para mi asesor fiscal colegiado en España.

Te pego [estatutos / acta / contrato de alquiler / carta del banco]. Devuélveme:
1. Qué datos faltan o no cuadran con mi caso (nombre de la sociedad, administrador, porcentaje de participación, domicilio, objeto social, fechas).
2. Requisitos del expediente de residencia por cuenta propia que este documento debe acreditar (participación superior al 34 %, cargo en el órgano de administración con dirección efectiva, alojamiento) y si los acredita.
3. Frases ambiguas que convenga cambiar, con una propuesta.
4. Preguntas concretas para la gestoría, ordenadas por riesgo.
Marca con (confírmalo) todo lo que dependa de normativa que pueda haber cambiado. Cita la norma andorrana (BOPA) o española (BOE) si la conoces, con su número.`;

export const PROMPT_GESTORIA = `Prepara 15 preguntas para pedir presupuesto cerrado a una gestoría andorrana.
Caso: constituyo una SL con el 100 % y soy administrador único; pido la residencia y trabajo por cuenta propia en inversión extranjera; actividad de consultoría digital para clientes de la UE; facturación prevista [importe].
Agrúpalas en: qué incluye el alta (inversión extranjera, denominación, notaría, registro, comerç, inmigración, CASS), qué no incluye, honorarios anuales (contabilidad, IS, IGI, CASS, cuentas anuales), plazos que se comprometen a cumplir, quién presenta cada formulario, y qué pasa si el cupo de inmigración se agota.
Pide que cada importe venga con o sin IGI y por escrito.`;

export const PROMPT_ASESOR_ES = `Prepara la reunión con mi asesor fiscal colegiado en España antes de mudarme a Andorra.
Datos: resido en [ciudad] hasta [fecha]; tengo [inmuebles, cuentas, participaciones] en España; mis clientes están en [países]; crearé una SL andorrana que dirigiré desde Andorra.
Quiero 12 preguntas sobre: mi último IRPF como residente, el modelo 030, cómo probar la residencia fiscal andorrana (convenio de 2015, artículo 4), el centro de intereses económicos, la sede de dirección efectiva de la SL, establecimiento permanente si viajo a España, ganancias por cambio de residencia (art. 95 bis LIRPF) y qué pruebas guardar cada año.
No me des conclusiones: sólo las preguntas, ordenadas por riesgo.`;

function eur(n: number): string {
  const [i, d] = n.toFixed(2).split(".");
  return `${i.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${d} €`;
}

export const TEMPLATE = `# Andorra: SL, residencia activa y el 10 % · 45 MIN CHALLENGE · Global

> Información general comprobada el ${VERIFIED} en fuentes oficiales (Govern d'Andorra, BOPA,
> CASS, Consell General, BOE, AEAT) y en la web de los proveedores. No es asesoramiento legal ni
> fiscal. Caso inventado: Iker Azcona y Pirineu Data SL. Antes de pagar nada, confírmalo con una
> gestoría andorrana y con un asesor fiscal colegiado en España.

Descargables: costes-plazos-andorra-sl.xlsx · guia-senior-andorra-sl.docx · documentos-modelo-andorra.zip ·
checklist-documentacion-andorra.csv · calendario-obligaciones-andorra.ics · calendario-obligaciones-andorra.csv ·
prompts-andorra-sl.md

## 1. Cuándo NO te sirve
- Si sigues viviendo en España: una sociedad dirigida desde España puede ser residente fiscal en España
  (art. 8 de la Ley 27/2014 del Impuesto sobre Sociedades) y tú sigues tributando por tu renta mundial.
- Si no vas a vivir allí al menos 183 días al año (requisito de la residencia por cuenta propia).
- Si no tienes 50.000 € para la AFA más el capital y el colchón del primer año.
- Si tus clientes y tu vida siguen en España: centro de intereses económicos (art. 9 LIRPF).

## 2. Las piezas, en orden
1. Autorización de inversión extranjera (Reglament de 9-4-2025, BOPA 16-4-2025): resolución en
   2 meses como máximo; el silencio es negativo; formalizar en 6 meses.
2. Reserva de la autorización de residencia y trabajo por cuenta propia (cupo 2026: hasta 200).
3. SL: denominación, escritura con 3.000 € de capital desembolsado, Registre de Societats.
4. Comerç en el Comú (acreditarlo en 3 meses desde la solicitud de inmigración).
5. Residencia por cuenta propia: participación superior al 34 %, cargo en la administración con
   dirección efectiva, alojamiento y 50.000 € en la AFA (confírmalo: desde la Llei 2/2026 varias
   fuentes dicen que es definitivo y no reembolsable).
6. CASS: 25 % de la base el primer año + complemento hasta el salario mínimo para la branca general.

## 3. Costes del caso
| Concepto | Año 1 | Años siguientes |
|---|---|---|
${UNICOS.map((u) => `| ${u.k} | ${eur(u.v)} | — |`).join("\n")}
${RECURRENTES.ano1.map((r, i) => `| ${r.k} | ${eur(r.v)} | ${eur(RECURRENTES.siguientes[i].v)} |`).join("\n")}
| **Total (sin AFA ni capital)** | **${eur(UNICOS_TOTAL + RECURRENTES.totalAno1)}** | **${eur(RECURRENTES.totalSiguientes)}** |

Caja que necesitas además: 3.000 € de capital (se queda en la sociedad) y 50.000 € para la AFA.
Impuestos del caso (aproximados): IS 10 % sobre 82.000 € = 8.200 €; IRPF del salario de 40.000 € = 800 €.

## 4. Prompts
\`\`\`
${PROMPT_REVISA}
\`\`\`

\`\`\`
${PROMPT_GESTORIA}
\`\`\`

\`\`\`
${PROMPT_ASESOR_ES}
\`\`\`
`;

export const CHECKLIST = [
  { key: "cuando-no", label: "Sabes si de verdad te sirve", detail: "Vas a vivir allí más de 183 días, dirigir la SL desde Andorra y tienes 50.000 € para la AFA más el colchón." },
  { key: "inversion", label: "Inversión extranjera pedida", detail: "Solicitud presentada; sabes que el silencio a los 2 meses es negativo y respondes requerimientos en 10 días hábiles." },
  { key: "cupo", label: "Cupo reservado", detail: "Reserva de residencia por cuenta propia presentada: tienes 6 meses para completar el expediente." },
  { key: "apostillas", label: "Documentos apostillados", detail: "Antecedentes penales de menos de 3 meses, estado civil, pasaporte y foto 35×45, con apostilla de La Haya." },
  { key: "sl", label: "SL constituida", detail: "Denominación, 3.000 € desembolsados, escritura e inscripción en el Registre de Societats; participación superior al 34 %." },
  { key: "comerc", label: "Comerç inscrito", detail: "Comerç en el Comú y en actividad, acreditado en 3 meses desde la solicitud de inmigración." },
  { key: "residencia", label: "Residencia por cuenta propia", detail: "Alojamiento acreditado, cargo de administración con dirección efectiva y justificante de la AFA." },
  { key: "cass", label: "CASS bien dada de alta", detail: "Base del 25 % el primer año y complemento del art. 99 para tener la branca general." },
  { key: "espana", label: "Salida de España cerrada", detail: "Modelo 030, certificado de residencia fiscal andorrano y dossier de pruebas de vida en Andorra." },
  { key: "calendario", label: "Calendario importado", detail: "CASS cada mes, IGI semestral, IS en julio y pago a cuenta en septiembre, IRPF de abril a septiembre." },
] as const;

export const VIDEO: VideoScript = {
  slug: "andorra-sl",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy montas tu plan para Andorra: SL, residencia activa y el diez por ciento."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Esto es lo que te llevas: un plan cerrado, no una idea."],
        [4500, "La hoja de costes del año uno y de los siguientes, con cada tasa y su fuente."],
        [10000, "El cronograma día a día: de la inversión extranjera a la tarjeta de residente."],
        [15500, "Los documentos modelo, el calendario de obligaciones y la comparativa con las alternativas."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Nuestro caso es inventado: Iker Azcona, 36 años, consultor de datos en Bilbao."],
        [5500, "Factura unos 140.000 euros al año a empresas de España, Francia y Alemania."],
        [11000, "Quiere vivir en Andorra y trabajar con su propia sociedad: Pirineu Data SL, también ficticia."],
        [17500, "Todas las cifras del vídeo son las de su hoja. Tú pondrás las tuyas."],
      ],
    },
    {
      id: "cuando-no",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Antes de nada: cuándo NO te sirve."],
        [3500, "Si sigues viviendo en España, una SL andorrana dirigida desde aquí puede ser residente en España."],
        [10000, "Lo dice el artículo 8 de la Ley del Impuesto sobre Sociedades. Y tú sigues tributando aquí por todo."],
        [16000, "Hacienda lo vigila: su plan de control de 2026 cita la simulación de residencia fuera de España."],
        [21500, "Andorra funciona si te mudas de verdad. Si no, no sigas."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "herramientas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Tres trabajos, tres candidatas para cada uno."],
        [4000, "Los trámites, en el portal oficial del Govern: tramits.ad. Gratis, y es donde se presenta todo."],
        [10000, "La gestoría que lo coordina: ninguna publica precio cerrado. Elegimos la que publica la tabla de tasas oficiales."],
        [17000, "Y el banco: MoraBanc, Andbank o Creand. Pide reunión con dos a la vez."],
      ],
    },
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas: tramits.ad, el BOPA y la CASS."],
        [5000, "En la CASS, la página de cotizaciones por cuenta propia."],
        [9500, "La gestoría, para pedir presupuesto. Y la banca de empresas de MoraBanc."],
        [14500, "No pagues nada todavía: primero el plan y el presupuesto por escrito."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los siete archivos del challenge."],
        [3500, "La hoja de costes y plazos, la guía senior y la carpeta de documentos modelo."],
        [9500, "El checklist de apostillas, el calendario en ICS y en CSV, y los prompts."],
      ],
    },
    {
      id: "mapa",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "requisitos",
      captions: [
        [0, "El mapa. Son cinco piezas y el orden importa."],
        [4500, "Uno: la autorización de inversión extranjera. Dos: reservar el cupo de residencia."],
        [10500, "Tres: la SL. Cuatro: el comerç en el Comú. Cinco: la residencia por cuenta propia."],
        [16500, "Y alrededor, la CASS y tu salida de España."],
        [21000, "Te toca: comprueba si cumples los requisitos."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "inversion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pieza uno: la autorización de inversión extranjera."],
        [4000, "Se presenta en formato electrónico, con los documentos de la propia solicitud."],
        [9500, "El ministerio tiene dos meses para resolver. Ojo: si no contesta, se entiende denegada."],
        [15500, "Si te piden más documentos, tienes diez días hábiles. Y el plazo se para mientras."],
        [21000, "Con la autorización, tienes seis meses para formalizar la inversión."],
      ],
    },
    {
      id: "cupo",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "cupo",
      captions: [
        [0, "Pieza dos, y la que más gente olvida: reservar el cupo."],
        [4000, "En 2026 el Govern fijó hasta 200 autorizaciones por cuenta propia, repartidas por modalidad."],
        [10000, "La reserva te da seis meses para completar el expediente."],
        [14500, "Pídela el mismo día que la inversión extranjera, no después."],
        [18000, "Te toca: prepara la reserva y la solicitud."],
      ],
    },
    {
      id: "apostillas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Los documentos que retrasan semanas."],
        [3500, "Antecedentes penales de tu país, de tu nacionalidad y de donde hayas vivido: de menos de tres meses."],
        [10000, "Todo documento extranjero, con apostilla de La Haya o legalizado."],
        [14500, "Pasaporte o DNI, estado civil y una foto de 35 por 45 reciente."],
        [18500, "El checklist te dice qué pedir primero para que nada caduque."],
      ],
    },
    {
      id: "constitucion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pieza tres: la SL."],
        [3000, "Reserva de denominación: 5,69 euros. Inscripción en el Registre de Societats: 1.016,67."],
        [9000, "Son las tasas oficiales que publica ProGestió. Confírmalas el día que presentes."],
        [14000, "Capital mínimo: 3.000 euros, desembolsados. No es un gasto: se queda en la sociedad."],
        [19500, "En la escritura, Iker con el cien por cien y administrador único."],
      ],
    },
    {
      id: "banco",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Para la escritura necesitas el certificado del depósito del capital. Así que el banco va antes."],
        [5500, "Los bancos andorranos piden un dossier completo: origen de los fondos, actividad, clientes."],
        [11500, "Iker lleva la carta modelo, su plan de negocio y tres contratos con clientes."],
        [17000, "Pide reunión con dos bancos a la vez. Si uno tarda, el otro sigue."],
      ],
    },
    {
      id: "comerc",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pieza cuatro: el comerç, la licencia de actividad del Comú."],
        [4000, "Tienes tres meses desde la solicitud de inmigración para acreditar que está inscrito y en actividad."],
        [10500, "ProGestió calcula dos o tres semanas desde que el expediente está completo."],
        [15500, "Y en dieciocho meses tendrás que demostrar actividad efectiva: cuentas y balance."],
      ],
    },
    {
      id: "residencia",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "expediente",
      captions: [
        [0, "Pieza cinco: la residencia y trabajo por cuenta propia."],
        [4000, "Participación de más del 34 por ciento. Cargo en la administración, con dirección efectiva."],
        [10000, "Alojamiento acreditado: contrato de alquiler o escritura, con condiciones de habitabilidad."],
        [15000, "Y 50.000 euros en la AFA. Ojo: desde 2026 podrían no ser reembolsables. Confírmalo antes de pagar."],
        [21500, "Te toca: monta tu expediente."],
      ],
    },
    {
      id: "cass",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La CASS, la seguridad social andorrana."],
        [3500, "El primer año puedes cotizar sobre el 25 por ciento de la base: 146,99 euros al mes."],
        [9500, "Pero con esa base no tienes la branca general. El complemento del artículo 99 cuesta 85,72."],
        [15500, "Total del año uno: 232,71 al mes. Después, al cien por cien: 587,95 con la base de 2026."],
        [21500, "Son cifras de la CASS para 2026. Cada año cambian."],
      ],
    },
    {
      id: "impuestos",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "costes",
      captions: [
        [0, "Los impuestos de Iker, en la pestaña Impuestos."],
        [3500, "Sociedades: el diez por ciento. Sobre 82.000 euros de beneficio, 8.200."],
        [9000, "IRPF: los primeros 24.000 euros, exentos; hasta 40.000, un cinco efectivo; y luego el diez."],
        [15000, "Con un salario de 40.000, Iker paga unos 800 euros de IRPF."],
        [19500, "El IGI, el IVA andorrano, es del 4,5 por ciento. Lo que factura fuera, pregúntalo a tu gestoría."],
        [24500, "Te toca: pon tus cifras."],
      ],
    },
    {
      id: "coste-anual",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La foto completa del dinero."],
        [3500, "Puesta en marcha: 4.472,36 euros. Funcionamiento del año uno: 5.514,73."],
        [9500, "Desde el año dos, 9.777,61: la CASS sube al cien por cien."],
        [15000, "Y la caja aparte: 3.000 de capital y 50.000 para la AFA."],
        [19000, "Si este número te asusta, mejor saberlo hoy."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "espana",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Ahora, salir de España bien."],
        [3000, "Andorra no está en la lista española de jurisdicciones no cooperativas. No aplica la regla de los cinco años."],
        [10000, "Hay convenio desde 2015: si los dos países te reclaman, decide el artículo 4."],
        [15500, "Presenta el modelo 030, pide cada año el certificado de residencia fiscal andorrano y guarda pruebas."],
        [21000, "El challenge Salir de España bien lo explica paso a paso."],
      ],
    },
    {
      id: "matriz",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "matriz",
      captions: [
        [0, "¿Y si no fuera Andorra? La matriz ponderada."],
        [4000, "Para Iker, con la fiscalidad pesando 35: Andorra 3,95, SL en España 3,60."],
        [10000, "Pero si la vida pesa más que los impuestos, gana la SL en España."],
        [15000, "Y la SL andorrana sin mudarse saca la peor nota: 2,65."],
        [19500, "Te toca: pon tus pesos."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Lo que sabe quien lo ha hecho muchas veces."],
        [3500, "Los antecedentes penales, los últimos: caducan a los tres meses."],
        [8500, "Pide la reserva de cupo el mismo día que la inversión extranjera."],
        [13000, "Llama a los treinta días: el silencio de inversión extranjera es negativo."],
        [18000, "Firma las decisiones de la SL en Andorra y guárdalo todo: es tu sede de dirección efectiva."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que cuestan meses o dinero."],
        [3500, "Constituir y no mudarse. Arreglo: 183 días y la vida allí."],
        [8500, "Cotizar al 25 por ciento sin el complemento. Arreglo: formulario CASS-0187."],
        [13500, "Dejar que caduque la autorización. Arreglo: escritura antes de seis meses."],
        [18500, "Comparar sólo el tipo del impuesto. Arreglo: la hoja con CASS, gestoría y AFA."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Dos reuniones, dos países."],
        [3500, "Con la gestoría andorrana: presupuesto cerrado por escrito, qué incluye y qué no."],
        [9000, "Con tu asesor fiscal colegiado en España: tu salida, tus bienes aquí y tus pruebas."],
        [14500, "Los prompts te preparan las preguntas. No sustituyen a nadie."],
        [18000, "Te toca: envía las dos peticiones."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "calendario",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "calendario",
      captions: [
        [0, "Último paso: el calendario de obligaciones."],
        [3500, "CASS cada mes, del 1 al 15. IGI cada semestre si facturas menos de 250.000."],
        [9500, "Cuentas anuales en julio, Sociedades en julio y pago a cuenta en septiembre."],
        [14500, "Tu IRPF andorrano, de abril a septiembre. Impórtalo y no pierdas un plazo."],
      ],
    },
    {
      id: "prueba",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final."],
        [3000, "Costes del año uno y siguientes, con fuente. Cronograma con fechas."],
        [8500, "Documentos modelo listos para la gestoría. Y el calendario en tu agenda."],
        [13500, "Si todo está en verde, ya puedes pedir el primer trámite."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya tienes tu plan para Andorra, con números y con fuentes."],
        [5000, "Te llevas la hoja, la guía, los documentos, el calendario y los prompts."],
        [11000, "Siguiente challenge: Salir de España bien."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "requisitos",
      title: "Comprueba si Andorra te sirve",
      minutes: 3,
      steps: [
        "Abre costes-plazos-andorra-sl.xlsx → pestaña Requisitos.",
        "Responde Sí o No en la columna C: 183 días al año, dirección desde Andorra, más del 34 % de la sociedad, 50.000 € para la AFA, alojamiento.",
        "Si sale algún No en rojo, para aquí: lee «Cuándo no conviene» en guia-senior-andorra-sl.docx.",
      ],
    },
    {
      id: "cupo",
      title: "Prepara la inversión extranjera y la reserva de cupo",
      minutes: 5,
      steps: [
        "Entra en tràmits del Govern y busca «inversió estrangera»: descarga el formulario de autorización previa.",
        "Busca «reserva d'autorització de residència i treball per compte propi» (formulario T2 G040) y lee su ficha técnica.",
        "En checklist-documentacion-andorra.csv, marca qué documentos tienes y la fecha en que caducan.",
        "Pon en tu calendario un aviso a los 30 días de presentar la inversión extranjera.",
      ],
      links: [
        { label: "Tràmits del Govern d'Andorra", url: "https://www.tramits.ad/" },
        { label: "Ficha T2 G040 (reserva de cupo)", url: "https://www.govern.ad/documents/d/guest/t2g040-pdf" },
      ],
    },
    {
      id: "expediente",
      title: "Monta tu expediente de residencia",
      minutes: 5,
      steps: [
        "Abre documentos-modelo-andorra.zip y rellena la decisión del socio único y el nombramiento de administrador.",
        "Rellena la carta al banco con tus datos y el origen de los fondos.",
        "En la pestaña Cronograma, cambia la fecha de inicio (C3) y revisa que ningún documento caduque antes de su paso.",
        "Pregunta por escrito al Servei d'Immigració si los 50.000 € de la AFA son hoy reembolsables.",
      ],
      files: ["costes-plazos-andorra-sl.xlsx"],
    },
    {
      id: "costes",
      title: "Pon tus cifras en la hoja",
      minutes: 6,
      steps: [
        "costes-plazos-andorra-sl.xlsx → pestaña Supuestos: cambia las celdas amarillas (facturación, gastos, salario, gestoría, vivienda).",
        "Pestaña Impuestos: comprueba IS e IRPF con tu salario; la fórmula del IRPF está en C8.",
        "Pestañas Año1 y Siguientes: mira el total sin AFA ni capital y la caja necesaria.",
        "Sustituye cada «supuesto» por un presupuesto escrito en cuanto lo tengas.",
      ],
      copy: { label: "Copiar fórmula del IRPF andorrano", text: "=MAX(0;MIN(C5;40000)-24000)*5%+MAX(0;C5-40000)*10%" },
    },
    {
      id: "matriz",
      title: "Pon tus pesos en la matriz",
      minutes: 3,
      steps: [
        "costes-plazos-andorra-sl.xlsx → pestaña Matriz: reparte 100 puntos en B4:B9 (B10 tiene que dar 100).",
        "Cambia las notas de 1 a 5 si tu caso es distinto del de Iker.",
        "Mira el ganador en C13 y prueba el escenario «Vida primero» de la pestaña Escenarios.",
      ],
    },
    {
      id: "asesor",
      title: "Pide presupuesto y prepara a tu asesor",
      minutes: 5,
      steps: [
        "Abre prompts-andorra-sl.md y genera las 15 preguntas para la gestoría con tus datos.",
        "Envíalas a dos gestorías pidiendo presupuesto cerrado por escrito, con y sin IGI.",
        "Genera las 12 preguntas para tu asesor fiscal colegiado en España y reserva la reunión.",
      ],
      copy: { label: "Copiar prompt de presupuesto", text: PROMPT_GESTORIA },
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 3,
      steps: [
        "Google Calendar → Configuración → Importar y exportar → sube calendario-obligaciones-andorra.ics a un calendario nuevo «Andorra».",
        "Abre calendario-obligaciones-andorra.csv y comprueba con tu gestoría las fechas del año que empiezas.",
        "Añade el aviso anual para pedir el certificado de residencia fiscal andorrano.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Andorra: SL y residencia activa · plan, costes y prompts",
  template: TEMPLATE,
  filename: "andorra-sl-plan.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu plan para Andorra: requisitos comprobados, cronograma con fechas, costes del año 1 y siguientes, y salida de España preparada.",
  template: "Hoja de costes y plazos, guía senior, documentos modelo, checklist de apostillas, calendario .ics/.csv, matriz y prompts.",
  checklist: "Cuándo no sirve, inversión extranjera, cupo, apostillas, SL, comerç, residencia, CASS, salida de España y calendario.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Presentar los trámites oficiales (inversión extranjera, sociedad, inmigración)",
      pick: {
        name: "Govern d'Andorra · tràmits",
        signup: "https://www.tramits.ad/",
        why: "El portal oficial donde están los formularios y se presentan los trámites.",
        plan: "Gratis el portal. Tasas oficiales: denominación 5,69 €, inversión extranjera 300 € e inscripción de la SL 1.016,67 € (tabla publicada por ProGestió, comprobada por ellos en agosto de 2026: confírmalas al presentar).",
      },
      reason:
        "Todo lo que hace una gestoría acaba en este portal y en el BOPA. Conocerlo te deja revisar lo que te cobran, saber qué formulario va en cada paso y leer los requisitos actualizados sin depender de nadie.",
      alternatives: [
        {
          name: "BOPA (Butlletí Oficial)",
          signup: "https://www.bopa.ad/",
          why: "Para leer las normas vigentes: inversión extranjera, cupo de inmigración, CASS.",
          plan: "Gratis.",
        },
        {
          name: "CCIS (Cambra de Comerç)",
          signup: "https://www.ccis.ad/",
          why: "Guías y calendario fiscal anual con los plazos de cada impuesto.",
          plan: "Gratis la información pública.",
        },
      ],
    },
    {
      job: "Coordinar el alta con una gestoría andorrana",
      pick: {
        name: "ProGestió Andorra",
        signup: "https://progestioandorra.com/en/company-formation-andorra/",
        why: "Publica la tabla de tasas oficiales y los plazos que maneja; el servicio, por presupuesto.",
        plan: "Presupuesto: no publica precio cerrado del servicio.",
      },
      reason:
        "Ninguna de las tres publica un paquete con precio cerrado, así que gana la más transparente: ProGestió enseña las tasas oficiales que vas a pagar y los plazos (2–3 meses en total, 2–3 semanas para el comerç). Pide a dos un presupuesto cerrado por escrito con el prompt del kit.",
      alternatives: [
        {
          name: "Andorre Gestoria",
          signup: "https://andorregestoria.fr/en/creation-de-societe-andorre",
          why: "Lista lo que cubre su presupuesto: inversión extranjera, notaría, registro, comerç, CASS.",
          plan: "Presupuesto personalizado antes de comprometerte; sus honorarios llevan IGI del 4,5 %.",
        },
        {
          name: "Andorra Solutions",
          signup: "https://www.andorra-solutions.com/active-residence-andorra/",
          why: "Centrada en residencia activa y constitución de sociedades.",
          plan: "Presupuesto.",
        },
      ],
    },
    {
      job: "Abrir la cuenta de la sociedad y depositar el capital",
      pick: {
        name: "MoraBanc · Empresas",
        signup: "https://www.morabanc.ad/es/empresas",
        why: "Banca de empresas andorrana con atención en castellano; la reunión se pide desde su web.",
        plan: "Comisiones según la tarifa del banco: pídela por escrito en la primera reunión.",
      },
      reason:
        "Sin banco no hay escritura (necesitas el certificado del depósito del capital) y sin escritura no hay residencia. Los tres bancos piden un dossier completo; lo que cambia es la rapidez con tu perfil. Pide reunión con dos a la vez y quédate con el primero que te confirme por escrito.",
      alternatives: [
        {
          name: "Andbank",
          signup: "https://www.andbank.com/andorra/",
          why: "Grupo andorrano con presencia internacional.",
          plan: "Comisiones según la tarifa del banco.",
        },
        {
          name: "Creand (antes Crèdit Andorrà)",
          signup: "https://creand.ad/ca/empreses",
          why: "El grupo bancario más grande del país.",
          plan: "Comisiones según la tarifa del banco.",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-andorra-sl.xlsx",
      label: "Hoja de costes y plazos (Excel / Google Sheets)",
      description:
        "Once pestañas: Instrucciones, Requisitos, Supuestos, Año1, Siguientes, Impuestos, Cronograma (día a día), Matriz, Escenarios, CASS y Fuentes. Fórmulas reales y celdas amarillas para tus datos; viene con el caso inventado de Iker.",
    },
    {
      file: "guia-senior-andorra-sl.docx",
      label: "Guía senior: requisitos, pasos, banca, riesgos y cuándo no conviene (Word)",
      description:
        "Requisitos y pasos con su fuente oficial, documentos, banca, obligaciones anuales, CASS, impuestos, salida de España, pros y contras, cuándo no conviene y preguntas para la gestoría y para tu asesor.",
    },
    {
      file: "documentos-modelo-andorra.zip",
      label: "Carpeta de documentos modelo (docx y md)",
      description:
        "Decisión del socio único, nombramiento de administrador, borrador de poder, carta al banco, pacto de socios básico, cláusulas para el alquiler y declaración de origen de fondos. Modelos genéricos que debe revisar un profesional andorrano.",
    },
    {
      file: "checklist-documentacion-andorra.csv",
      label: "Checklist de documentación, apostillas y traducciones (CSV)",
      description: "Cada documento con quién lo emite, si necesita apostilla o traducción, su validez y en qué paso se usa.",
    },
    {
      file: "calendario-obligaciones-andorra.ics",
      label: "Calendario de obligaciones (ICS)",
      description: "CASS mensual, IGI semestral, cuentas anuales, IS, pago a cuenta, IRPF y certificado de residencia fiscal. Impórtalo en Google Calendar u Outlook.",
    },
    {
      file: "calendario-obligaciones-andorra.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas en tabla, con formulario y fuente, para revisarlas con tu gestoría.",
    },
    {
      file: "prompts-andorra-sl.md",
      label: "Prompts para revisar documentos y preparar las dos reuniones",
      description: "Revisión de documentos, presupuesto cerrado para la gestoría y preguntas para tu asesor fiscal colegiado en España.",
    },
  ],
  tricks: [
    {
      title: "Reserva el cupo el mismo día que pides la inversión extranjera",
      body: "El cupo de residencia por cuenta propia es limitado (hasta 200 autorizaciones en 2026, con un número fijo por modalidad que no se traspasa). La reserva te da 6 meses para completar el expediente: si esperas a tener la sociedad, puedes encontrarte tu modalidad agotada.",
    },
    {
      title: "El silencio de la inversión extranjera es un no",
      body: "El ministerio tiene 2 meses para resolver y, si no contesta, se entiende denegada. Llama a los 30 días y responde cualquier requerimiento en los 10 días hábiles que te dan: mientras tanto el plazo se para, no corre en tu contra.",
    },
    {
      title: "Los antecedentes penales, lo último",
      body: "Tienen que tener menos de 3 meses al presentar y llevar apostilla. Pídelos cuando ya tengas fecha de presentación de la reserva, no al empezar: es el documento que más expedientes devuelve.",
    },
    {
      title: "El 25 % de la CASS sin complemento te deja sin la branca general",
      body: "El primer año puedes cotizar sobre el 25 % de la base (146,99 €/mes en 2026), pero para tener derecho a las prestaciones de la branca general tu base debe llegar al salario mínimo: pide el complemento del art. 99 con el formulario CASS-0187 (85,72 €/mes en 2026).",
    },
    {
      title: "Banco antes que notaría",
      body: "La escritura necesita el certificado del depósito de los 3.000 € de capital. Pide reunión con dos bancos la primera semana, con la carta modelo, el plan de negocio y contratos de clientes: el que antes confirme por escrito, ese.",
    },
    {
      title: "Formaliza antes de los 6 meses",
      body: "La autorización de inversión extranjera caduca si no formalizas en el plazo que diga o, si no dice nada, en 6 meses (prorrogable una sola vez, hasta 3 meses). Pon la fecha límite en el calendario el día que la recibas.",
    },
    {
      title: "Dirige desde Andorra y que se vea",
      body: "Firma las decisiones del socio único y las actas en Andorra, con fecha y lugar, y guarda billetes y facturas. Es tu prueba de sede de dirección efectiva si Hacienda pregunta desde España (art. 8 de la Ley del Impuesto sobre Sociedades).",
    },
    {
      title: "Base de la CASS adaptativa",
      body: "Desde 2024 puedes pedir una base adaptativa con los datos del año en curso si son al menos un 25 % inferiores a los del mismo periodo del año anterior, y en octubre puedes ajustarla con lo facturado hasta el 30 de septiembre × 1,3333. Pregúntalo a tu gestoría antes de cada enero.",
    },
  ],
};
