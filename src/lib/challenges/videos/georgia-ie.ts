import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 73 · Georgia: Individual Entrepreneur con estatus de pequeño
//  negocio al 1 % (línea GLOBAL, PRO)
//
//  Caso INVENTADO: Noa Vidal, desarrollo de apps móviles por encargo (no
//  consultoría), deja Barcelona y se instala en Tiflis en febrero de 2027.
//  Factura unos 168.000 GEL al año (≈ 60.000 € al cambio oficial del Banco
//  Nacional de Georgia del 5 dic. 2026, 1 EUR = 2,7966 GEL) a clientes de
//  fuera de Georgia. Se registra como Individual Entrepreneur en el Public
//  Service Hall, pide el estatus de pequeño negocio en rs.ge, abre cuenta y
//  declara cada mes antes del día 15.
//
//  Mensaje central: el 1 % solo funciona si de verdad vives en Georgia y dejas
//  de ser residente fiscal en España, y si tu actividad no está excluida
//  (la consultoría lo está).
//
//  Cifras comprobadas el 4–5 dic. 2026 en napr.gov.ge, matsne.gov.ge (Código
//  Tributario, consolidación de nov. 2025: confirma la última), boe.es,
//  sede.agenciatributaria.gob.es, nbg.gov.ge y las páginas de precios de los
//  proveedores. Lo no comprobado se dice «confírmalo». No es asesoramiento.
//
//  Descargables: scripts/challenges/georgia-ie/build.py →
//  private/challenges/georgia-ie/. Las cifras de aquí son las de esa hoja.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "4 dic. 2026";
export const FX = 2.7966; // GEL por EUR, Banco Nacional de Georgia, 5 dic. 2026
export const TURNOVER = 168000; // GEL/año, caso ficticio
export const THRESHOLD = 500000; // GEL, art. 90 del Código Tributario

export const OPTIONS = ["IE Georgia 1 %", "LLC georgiana", "Estonia OÜ", "Autónomo en España"] as const;

export const CRITERIA = [
  { k: "Carga fiscal en tu situación real", w: 25 },
  { k: "Sencillez y coste de cumplimiento", w: 20 },
  { k: "Banca y cobros", w: 15 },
  { k: "Encaje con dónde vas a vivir", w: 20 },
  { k: "Tu actividad está admitida", w: 10 },
  { k: "Credibilidad con clientes", w: 10 },
] as const;

/** Notas 1–5 del caso inventado, [criterio][opción]. */
export const SCORES: readonly (readonly number[])[] = [
  [5, 3, 3, 2],
  [4, 3, 3, 3],
  [3, 3, 4, 5],
  [5, 4, 3, 1],
  [3, 5, 5, 5],
  [2, 3, 4, 4],
];

export const SCENARIOS = {
  base: [25, 20, 15, 20, 10, 10],
  sencillez: [15, 35, 15, 20, 10, 5],
  credibilidad: [15, 15, 20, 20, 10, 20],
} as const;

/** Coste del caso en GEL (sin IVA de los servicios). */
export const COSTS = [
  { k: "ExpatHub: registro IE + rs.ge + estatus", y1: 600, y2: 0, src: "expathub.ge (desde 600 GEL + IVA, incluye la tasa estatal)" },
  { k: "Domicilio legal virtual", y1: 390, y2: 390, src: "expathub.ge (390 GEL/año + IVA)" },
  { k: "Declaraciones mensuales (ExpatHub Lite)", y1: 3000, y2: 3000, src: "expathub.ge/accounting-pricing (250 GEL/mes + IVA)" },
  { k: "Solicitud de cuenta (TBC, no residente)", y1: 50, y2: 0, src: "tbcbank.ge (50 GEL, no reembolsable)" },
  { k: "Impuesto del 1 % sobre 168.000 GEL", y1: 1680, y2: 1680, src: "Código Tributario, art. 90" },
] as const;
export const COST_Y1 = COSTS.reduce((a, c) => a + c.y1, 0);
export const COST_Y2 = COSTS.reduce((a, c) => a + c.y2, 0);

export const DIAG_TEMPLATE = `Dónde viviré los próximos 12 meses (días previstos en Georgia y en España):
¿Dejo de ser residente fiscal en España? (vivienda, pareja e hijos menores, centro de intereses):
Actividad exacta (lo que pone en mis facturas):
¿Es consultoría, asesoría, o necesita licencia o permiso?:
Clientes: país y tipo (empresas o particulares):
Facturación anual prevista (EUR y GEL):
¿Superaré 500.000 GEL al año?:
¿Tengo dirección en Georgia con consentimiento del propietario?:
¿Me registro en persona o por poder notarial?:`;

export const DIAG_EXAMPLE = `Residencia: Tiflis desde febrero de 2027; menos de 60 días en España (caso ficticio)
España: baja de la vivienda de alquiler, sin pareja ni hijos en España
Actividad: desarrollo de apps móviles por encargo
¿Consultoría o licencia?: no
Clientes: empresas de Alemania, Países Bajos y EE. UU.
Facturación: ≈ 60.000 € ≈ 168.000 GEL (1 EUR = 2,7966 GEL, BNG 5 dic. 2026)
¿Más de 500.000 GEL?: no
Dirección: piso alquilado; el propietario no firma → domicilio legal virtual
Registro: en persona en el Public Service Hall de Tiflis`;

export const PROMPT_ACTIVITY = `Actúa como revisor de encaje de actividad para el estatus de pequeño negocio en Georgia.
No das asesoramiento: señalas riesgos y preparas preguntas para un contable georgiano.

Mi actividad, tal como la facturo: [describe en 3 líneas, con ejemplos de factura]
Mis clientes: [país, empresa o particular]

1. Compárala con las actividades excluidas del estatus (Resolución del Gobierno n.º 415 de 2010, anexo 4,
   en su versión vigente): consultoría, actividades con licencia o permiso, operaciones de cambio de divisa,
   actividad médica, arquitectónica, jurídica o de auditoría, juego, cesión de personal, bienes con impuestos especiales.
2. Dime qué palabras de mis facturas podrían leerse como «consultoría» y propón una descripción precisa
   y veraz (no maquilles: si es consultoría, dilo).
3. Devuélveme: Riesgo (bajo/medio/alto) | Motivo | Pregunta para el contable.
No inventes artículos: si citas uno, dime dónde comprobarlo (matsne.gov.ge).`;

export const PROMPT_MONTHLY = `Ayúdame a preparar (no a presentar) mi declaración mensual de pequeño negocio en Georgia.
Mes: [mes y año] · Ingresos del mes por factura: [lista con fecha, cliente, importe y moneda]
Tipo de cambio oficial del Banco Nacional de Georgia de cada fecha de cobro: [pégalo de nbg.gov.ge]

1. Convierte cada ingreso a GEL con el tipo de su fecha y suma el total del mes.
2. Suma el acumulado del año y dime cuánto falta para 500.000 GEL.
3. Calcula el 1 % del mes (o el 3 % si el acumulado ya superó el umbral, desde ese mes).
4. Recuérdame el plazo: declaración y pago antes del día 15 del mes siguiente.
Pon el resultado en una tabla y marca cualquier dato que debas confirmar con tu contable.`;

export const PROMPT_ADVISER = `Prepara 15 preguntas para un asesor fiscal colegiado en España sobre mi traslado a Georgia como
Individual Entrepreneur con estatus de pequeño negocio. Agrúpalas en:
1) cuándo dejo de ser residente fiscal en España (art. 9 de la Ley del IRPF: días, centro de intereses,
   presunción por cónyuge e hijos menores) y qué pasa el año del cambio;
2) cómo acreditarlo: certificado de residencia fiscal georgiano y convenio España–Georgia (art. 4, desempate);
3) qué declarar todavía en España (IRPF del último año, modelo 720, bienes que sigo teniendo aquí);
4) baja en Hacienda y Seguridad Social, y qué hacer con mis clientes españoles;
5) qué pasa si vuelvo antes de tiempo.
Ordénalas por riesgo y añade el documento que debo llevar a cada una.`;

export const TEMPLATE = `# Georgia: Individual Entrepreneur al 1 % · 45 MIN CHALLENGE PRO (línea GLOBAL)

> Información general comprobada el ${VERIFIED} en fuentes oficiales (napr.gov.ge, matsne.gov.ge,
> boe.es, sede.agenciatributaria.gob.es, nbg.gov.ge) y en la página de precios del proveedor.
> **No es asesoramiento legal ni fiscal.** El caso (Noa Vidal) es inventado. Confírmalo con un asesor
> fiscal colegiado en España y un contable en Georgia.

Descargables: costes-plazos-georgia.xlsx · guia-senior-georgia.docx · documentos-modelo-georgia.zip ·
calendario-georgia-2027.ics · calendario-georgia-2027.csv · prompts-georgia.md

## 0. Cuándo NO te sirve

- Si sigues siendo residente fiscal en España (más de 183 días aquí, tu centro de intereses aquí, o la
  presunción por cónyuge e hijos menores que viven aquí): España grava tu renta mundial en el IRPF.
- Si tu actividad está excluida del estatus: consultoría, actividades con licencia o permiso, cambio de divisa,
  actividad médica, arquitectónica, jurídica o de auditoría, juego, cesión de personal (Resolución n.º 415 de 2010,
  anexo 4: confirma la versión vigente).
- Si vas a facturar más de 500.000 GEL al año: el tipo pasa al 3 % desde el mes en que lo superas, y si lo superas
  dos años seguidos pierdes el estatus.

## 1. Diagnóstico

${DIAG_TEMPLATE}

Ejemplo (ficticio):
${DIAG_EXAMPLE}

## 2. Cifras clave

| Concepto | Dato | Fuente |
|---|---|---|
| Registro de IE en el Public Service Hall | 26 GEL (1 día hábil) · 75 GEL (en el día) | napr.gov.ge |
| Estatus de pequeño negocio | 1 % de los ingresos de la actividad | Código Tributario, art. 90 |
| Umbral anual | 500.000 GEL; por encima, 3 % desde ese mes | Código Tributario, art. 90 |
| Pérdida del estatus | Más de 500.000 GEL dos años seguidos | Código Tributario, art. 89 |
| Declaración y pago | Antes del día 15 del mes siguiente | Código Tributario |
| IVA | Registro obligatorio al superar 100.000 GEL en 12 meses | Código Tributario, art. 165 |
| Residencia fiscal | 183 días en cualquier periodo de 12 meses que acabe en el año | Código Tributario, art. 34 |
| Convenio España–Georgia | Firmado el 7 jun. 2010, en vigor el 1 jul. 2011 | BOE-A-2011-9527 |

## 3. Coste del caso (GEL, sin IVA de los servicios)

| Partida | Año 1 | Años siguientes | Fuente |
|---|---|---|---|
${COSTS.map((c) => `| ${c.k} | ${c.y1} | ${c.y2} | ${c.src} |`).join("\n")}
| **Total** | **${COST_Y1}** | **${COST_Y2}** | |

## 4. Prompts

\`\`\`
${PROMPT_ACTIVITY}
\`\`\`

\`\`\`
${PROMPT_MONTHLY}
\`\`\`

\`\`\`
${PROMPT_ADVISER}
\`\`\`
`;

export const CHECKLIST = [
  { key: "residencia", label: "Residencia decidida", detail: "Días previstos en Georgia y en España escritos; sabes si dejas de ser residente en España y cómo lo acreditarás." },
  { key: "actividad", label: "Actividad admitida", detail: "Tu actividad comparada con el anexo 4 de la Resolución n.º 415; nada de «consultoría» si no lo es." },
  { key: "domicilio", label: "Domicilio legal", detail: "Consentimiento del propietario firmado o domicilio legal virtual contratado." },
  { key: "registro", label: "IE registrado", detail: "Extracto del registro (NAPR) guardado; en persona o por poder notarial apostillado." },
  { key: "rsge", label: "Acceso a rs.ge", detail: "Usuario del portal del Revenue Service activo y verificado." },
  { key: "estatus", label: "Estatus de pequeño negocio", detail: "Solicitud presentada y certificado guardado; fecha de efecto anotada." },
  { key: "banco", label: "Cuenta abierta", detail: "Cuenta de IE en TBC o Bank of Georgia; los cobros de clientes entran ahí." },
  { key: "mensual", label: "Declaración mensual", detail: "Recordatorio el día 10 de cada mes; declaras y pagas antes del 15, también con cero ingresos." },
  { key: "umbral", label: "Umbral vigilado", detail: "Acumulado anual en GEL con el tipo oficial de cada cobro; aviso al pasar de 400.000 GEL." },
  { key: "espana", label: "España cerrada", detail: "Reunión con tu asesor: último IRPF como residente, baja y certificado de residencia georgiano." },
] as const;

export const VIDEO: VideoScript = {
  slug: "georgia-ie",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO de la línea Global."],
        [3400, "Vas a darte de alta como autónomo en Georgia con el estatus de pequeño negocio, al uno por ciento."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: Individual Entrepreneur registrado, estatus de pequeño negocio y cuenta en Tiflis."],
        [6500, "Sobre 168.000 lari de facturación, el uno por ciento son 1.680 lari al año."],
        [11500, "Con el coste cerrado: 5.720 lari el primer año y 5.070 los siguientes, impuesto incluido."],
        [17000, "Y la declaración de cada mes, antes del día 15. El caso es inventado; las reglas, no."],
      ],
    },
    {
      id: "cuando-no",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Antes de nada: cuándo no te sirve."],
        [3500, "Si sigues viviendo en España, eres residente fiscal aquí y España grava todo lo que ganas, también en Georgia."],
        [10500, "Si tu actividad es consultoría, o necesita licencia, no puedes tener el estatus de pequeño negocio."],
        [16500, "Y si facturas más de 500.000 lari al año, el tipo pasa al tres por ciento."],
        [21000, "Georgia es para quien se muda de verdad y presta servicios admitidos."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para registrarte comparamos tres caminos."],
        [3500, "Hacerlo tú en el Public Service Hall: 26 lari en un día hábil, pero el portal fiscal y el estatus van aparte."],
        [9500, "ExpatHub: desde 600 lari más IVA, con el registro, el alta en rs.ge y el estatus incluidos."],
        [15000, "PB Services también lo hace por poder, pero no publica precio."],
        [19000, "Gana ExpatHub por precio cerrado. El banco, TBC. Y las declaraciones, en rs.ge."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "enlaces",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre estas pestañas."],
        [3000, "Las tasas del registro en napr.gov.ge y el portal del Revenue Service, rs.ge."],
        [8000, "El Código Tributario en matsne.gov.ge y el tipo de cambio oficial en nbg.gov.ge."],
        [13000, "En España: el convenio con Georgia en el BOE y la lista de jurisdicciones no cooperativas."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3000, "La hoja de costes y plazos con el control del umbral, y la guía senior."],
        [8000, "Los documentos modelo: consentimiento del propietario, poder notarial, carta al banco y checklist."],
        [13000, "El calendario con las doce declaraciones, y los prompts."],
      ],
    },
    {
      id: "diagnostico",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "diagnostico",
      captions: [
        [0, "El caso: Noa Vidal, persona ficticia, desarrolla apps móviles por encargo."],
        [4500, "Deja Barcelona y se instala en Tiflis en febrero de 2027. Sin pareja ni hijos en España."],
        [10000, "Factura unos 60.000 euros a empresas de Alemania, Países Bajos y Estados Unidos."],
        [15000, "Al cambio oficial, 168.000 lari: lejos del umbral de 500.000."],
        [19500, "Te toca: haz tu diagnóstico."],
      ],
    },
    {
      id: "actividad",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "actividad",
      captions: [
        [0, "La lista que más solicitudes tumba: las actividades excluidas del estatus."],
        [4500, "Consultoría. Actividades con licencia o permiso. Cambio de divisa."],
        [9500, "Actividad médica, de arquitectura, jurídica o de auditoría. Juego. Cesión de personal."],
        [15000, "Desarrollar apps por encargo no está en la lista. Llamarlo consultoría tecnológica sí te pondría en riesgo."],
        [20500, "Te toca: revisa tu actividad."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "matriz",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La matriz compara cuatro opciones con seis criterios."],
        [4000, "IE en Georgia, una LLC georgiana, una OÜ en Estonia y seguir de autónomo en España."],
        [9500, "Con los pesos de Noa gana el IE en Georgia, con 4,00."],
        [14000, "Pero el criterio que manda es dónde vas a vivir. Si te quedas en España, cambia la nota y cambia todo."],
      ],
    },
    {
      id: "domicilio",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Primer requisito: un domicilio legal en Georgia."],
        [4000, "Si no es el de tu documento de identidad, necesitas el consentimiento del propietario."],
        [9500, "Muchos propietarios no lo firman. La alternativa: un domicilio legal virtual, 390 lari al año más IVA."],
        [15000, "Tienes un modelo de consentimiento en la carpeta."],
      ],
    },
    {
      id: "registro",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "En el Public Service Hall de Tiflis: registro de Individual Entrepreneur."],
        [4500, "Pasaporte, dirección legal con su consentimiento, teléfono georgiano y correo."],
        [10000, "La actividad, descrita igual que en tus facturas: desarrollo de software y apps."],
        [15500, "Tasa: 26 lari en un día hábil, o 75 en el mismo día."],
        [20000, "Pide el extracto del registro: 20 lari, y en inglés por 26 más."],
      ],
    },
    {
      id: "poder",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "registro",
      captions: [
        [0, "¿Y si no estás en Georgia? Se puede por representante, con poder notarial."],
        [4500, "Lo firmas ante notario en España, lo apostillas y lo traduces al georgiano. Confirma el formato con quien lo presente."],
        [10000, "ExpatHub cobra 600 lari más por el trámite remoto. Pero recuerda: el uno por ciento exige vivir allí."],
        [15000, "Te toca: prepara tu registro."],
      ],
    },
    {
      id: "rsge",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Con el número de IE, el acceso al portal del Revenue Service: rs.ge."],
        [4500, "Usuario, contraseña y verificación por SMS al número georgiano."],
        [9500, "Aquí pedirás el estatus, presentarás cada declaración y pagarás."],
        [14500, "Truco: guarda el número de contribuyente y el usuario en tu gestor de contraseñas el mismo día."],
      ],
    },
    {
      id: "estatus",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "estatus",
      captions: [
        [0, "La solicitud del estatus de pequeño negocio."],
        [4000, "Lo concede el Revenue Service y te da un certificado. Lo regulan los artículos 88 a 90 del Código Tributario."],
        [10500, "Eliges la actividad. Si encaja en la lista de excluidas, te lo deniegan."],
        [15500, "La fecha en que empieza a aplicarse cambió en 2026: confirma la tuya con tu contable y anótala."],
        [20000, "Te toca: pide tu estatus."],
      ],
    },
    {
      id: "banco",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "banco",
      captions: [
        [0, "La cuenta: TBC o Bank of Georgia."],
        [4000, "TBC cobra 50 lari por estudiar la solicitud de un no residente, y no los devuelve si te la rechaza."],
        [9500, "Bank of Georgia tiene solicitud en línea para no residentes, con una tasa de estudio que no publica."],
        [15000, "Lleva el pasaporte, el extracto del registro y cómo cobrarás: contratos y facturas de tus clientes."],
        [20000, "Te toca: prepara la cuenta."],
      ],
    },
    {
      id: "declaracion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Cada mes, en rs.ge: la declaración de pequeño negocio."],
        [4500, "Los ingresos del mes, en lari, con el tipo oficial del día de cada cobro."],
        [10000, "Noa cobró 14.000 lari en marzo: el uno por ciento son 140."],
        [14500, "Declaras y pagas antes del día 15 del mes siguiente."],
        [19000, "Y aunque un mes no factures, presenta la declaración. Es la regla segura."],
      ],
    },
    {
      id: "umbral",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "declarar",
      captions: [
        [0, "La hoja lleva el acumulado del año contra el umbral."],
        [4000, "Si pasas de 500.000 lari, tributas al tres por ciento desde ese mes hasta final de año."],
        [9500, "Y si lo superas dos años seguidos, pierdes el estatus desde el año siguiente."],
        [14000, "La hoja te avisa al llegar a 400.000."],
        [17500, "Te toca: prepara tu primera declaración."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "iva-pension",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Dos cosas que se olvidan."],
        [2500, "IVA: el registro es obligatorio al superar 100.000 lari en doce meses de operaciones sujetas."],
        [8000, "Los servicios a empresas de fuera suelen localizarse donde está el cliente. Confírmalo con tu contable."],
        [13500, "Pensiones: para autónomos es voluntaria, al cuatro por ciento, y alcanza a extranjeros con residencia permanente."],
      ],
    },
    {
      id: "residencia",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "La residencia fiscal en Georgia: 183 días en cualquier periodo de doce meses que termine en el año."],
        [6000, "Cualquier parte de un día cuenta como un día. Guarda los sellos y las tarjetas de embarque."],
        [11500, "Hay otra vía para grandes patrimonios, con requisitos propios. Confírmalos antes de contar con ella."],
        [17000, "Con los días cumplidos, pide tu certificado de residencia fiscal: lo necesitarás en España."],
      ],
    },
    {
      id: "espana",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "asesor",
      captions: [
        [0, "Y en España, lo que decide todo."],
        [3000, "Eres residente si pasas aquí más de 183 días, si aquí está tu centro de intereses, o si aquí viven tu cónyuge e hijos menores."],
        [10500, "Si hay conflicto, decide el convenio España–Georgia, en vigor desde julio de 2011."],
        [16000, "Georgia no está en la lista española de jurisdicciones no cooperativas."],
        [20500, "Te toca: prepara la reunión con tu asesor en España."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cinco errores que vemos siempre."],
        [3000, "Registrarte y seguir viviendo en España. Describir tu actividad como consultoría."],
        [9000, "No presentar la declaración de un mes sin ingresos. Convertir con un tipo de cambio inventado."],
        [15000, "Y no pedir el certificado de residencia fiscal cuando cumples los 183 días."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "costes",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "El coste del caso, en la pestaña Costes."],
        [3500, "5.720 lari el primer año, unos 2.045 euros, y 5.070 los siguientes, con el impuesto incluido."],
        [10000, "Sin contable, haciendo tú las declaraciones en rs.ge, quitas 3.000 lari al año."],
        [14500, "Más tu asesor en España el año de la salida."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu IE en Georgia, con su estatus, su cuenta y su calendario."],
        [5000, "Te llevas la hoja, la guía, los documentos modelo, el calendario y los prompts."],
        [11000, "Siguiente challenge: Bulgaria, una EOOD en la Unión Europea."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "diagnostico",
      title: "Haz tu diagnóstico de residencia",
      minutes: 4,
      steps: [
        "Abre costes-plazos-georgia.xlsx → pestaña Diagnóstico y responde las nueve preguntas.",
        "Escribe en B14 los días que pasarás en España en el año: si son más de 183, la celda B16 te para.",
        "Si tu pareja o tus hijos menores siguen viviendo en España, márcalo en B15: la ley española presume que sigues siendo residente.",
      ],
      copy: { label: "Copiar plantilla del diagnóstico", text: DIAG_TEMPLATE },
    },
    {
      id: "actividad",
      title: "Comprueba que tu actividad está admitida",
      minutes: 3,
      steps: [
        "Copia el prompt y pégalo en tu asistente de IA con tres facturas tuyas (sin datos personales).",
        "Compara el resultado con la lista de excluidas de la guía senior y con la Resolución n.º 415 en matsne.gov.ge.",
        "Si sale riesgo alto (consultoría, licencia), para: el estatus no es para ti.",
      ],
      copy: { label: "Copiar prompt de actividad", text: PROMPT_ACTIVITY },
      links: [{ label: "Resolución n.º 415 (matsne)", url: "https://matsne.gov.ge/ka/document/view/1164635" }],
    },
    {
      id: "registro",
      title: "Prepara tu registro como Individual Entrepreneur",
      minutes: 5,
      steps: [
        "Elige vía: en persona en el Public Service Hall (26 GEL, un día hábil) o con ExpatHub (desde 600 GEL + IVA; +600 GEL por poder).",
        "Domicilio: firma consentimiento-propietario.docx con tu casero o contrata un domicilio legal virtual.",
        "Si vas por poder: poder-notarial-registro.docx ante notario en España, apostilla y traducción al georgiano (confirma el formato con quien lo presente).",
        "Escribe la descripción de la actividad igual que en tus facturas y guárdala para el formulario.",
      ],
      links: [
        { label: "Tasas y plazos del registro (NAPR)", url: "https://napr.gov.ge/en/page/fees-and-terms" },
        { label: "ExpatHub · registro de IE", url: "https://expathub.ge/individual-entrepreneur-georgia-business-registration/" },
      ],
    },
    {
      id: "estatus",
      title: "Pide el estatus de pequeño negocio",
      minutes: 4,
      steps: [
        "Entra en rs.ge con tu usuario de IE (o pide a tu proveedor que lo active).",
        "Solicita el estatus de pequeño negocio con la misma actividad del registro.",
        "Descarga el certificado y anota la fecha de efecto en la pestaña Cronograma (fila «Estatus concedido»).",
      ],
      links: [{ label: "Revenue Service · portal", url: "https://www.rs.ge/" }],
    },
    {
      id: "banco",
      title: "Prepara la cuenta bancaria",
      minutes: 4,
      steps: [
        "Elige banco: TBC (50 GEL por estudiar la solicitud, no reembolsables) o Bank of Georgia (solicitud en línea para no residentes).",
        "Reúne pasaporte, extracto del registro (en inglés si lo pide), número de teléfono georgiano y contratos o facturas de clientes.",
        "Escribe la descripción del negocio con carta-banco-georgia.docx de la carpeta de modelos.",
      ],
      links: [
        { label: "Bank of Georgia · no residentes", url: "https://bankofgeorgia.ge/en/retail/non-resident" },
        { label: "TBC · tasa de solicitud de no residentes", url: "https://www.tbcbank.ge/web/en/application-fee-for-non-resident-individuals" },
      ],
    },
    {
      id: "declarar",
      title: "Prepara tu primera declaración mensual",
      minutes: 5,
      steps: [
        "Pestaña Ingresos: una fila por cobro con fecha, importe, moneda y el tipo oficial del Banco Nacional de Georgia de ese día (nbg.gov.ge).",
        "Mira el impuesto de cada cobro (columna G) y el acumulado contra 500.000 GEL (celdas J4:J6).",
        "Importa calendario-georgia-2027.ics: recordatorio el día 10 de cada mes para declarar y pagar antes del 15.",
      ],
      copy: { label: "Copiar prompt de la declaración", text: PROMPT_MONTHLY },
      links: [{ label: "Tipo de cambio oficial (BNG)", url: "https://nbg.gov.ge/en/monetary-policy/currency" }],
    },
    {
      id: "asesor",
      title: "Prepara la reunión con tu asesor en España",
      minutes: 5,
      steps: [
        "Pega el prompt en tu asistente de IA con tu diagnóstico y revisa las 15 preguntas.",
        "Añade las de guia-senior-georgia.docx (capítulo «Preguntas para tu asesor») y envíalas con 48 h.",
        "Pide presupuesto cerrado y súmalo en la pestaña Costes (fila «Asesor en España»).",
      ],
      copy: { label: "Copiar prompt para el asesor", text: PROMPT_ADVISER },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Georgia: Individual Entrepreneur al 1 %: método, costes, calendario y prompts",
  template: TEMPLATE,
  filename: "georgia-ie-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu IE en Georgia con estatus de pequeño negocio, cuenta y declaración mensual en marcha, sabiendo cuándo deja de servirte.",
  template: "Hoja de costes, plazos y control del umbral, guía senior, documentos modelo, calendario .ics/.csv y prompts.",
  checklist: "Residencia, actividad admitida, domicilio, registro, rs.ge, estatus, banco, declaración mensual, umbral y España.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Registrar el IE y pedir el estatus de pequeño negocio",
      pick: {
        name: "ExpatHub · registro de Individual Entrepreneur",
        signup: "https://expathub.ge/individual-entrepreneur-georgia-business-registration/",
        why: "Precio publicado con el registro, el alta en my.gov.ge y rs.ge, el estatus de pequeño negocio y la tasa estatal incluidos; también por poder.",
        plan: "Desde 600 GEL + IVA; +600 GEL si es en remoto por poder; domicilio legal virtual 390 GEL/año + IVA.",
      },
      reason:
        "Es el único proveedor que encontramos con precio publicado que incluye el registro, el alta en rs.ge y el estatus. Hacerlo tú en el Public Service Hall cuesta 26 GEL, pero el portal fiscal y el estatus son en georgiano y es donde se cometen los errores que retrasan semanas. PB Services ofrece lo mismo por poder, sin precio publicado.",
      alternatives: [
        {
          name: "Public Service Hall (hacerlo tú)",
          signup: "https://napr.gov.ge/en/page/fees-and-terms",
          why: "La vía oficial y más barata si estás en Georgia y te manejas con el trámite.",
          plan: "26 GEL (un día hábil) o 75 GEL (en el día); extracto 20 GEL, en inglés 26 GEL más.",
        },
        {
          name: "PB Services",
          signup: "https://pbservices.ge/",
          why: "Registro en remoto por poder y estatus de pequeño negocio.",
          plan: "Presupuesto (no publica precio).",
        },
      ],
    },
    {
      job: "Presentar la declaración mensual",
      pick: {
        name: "ExpatHub · contabilidad Lite",
        signup: "https://expathub.ge/accounting-pricing/",
        why: "Declaraciones mensuales de un IE sin IVA con precio cerrado por tramos de operaciones.",
        plan: "Lite 250 GEL/mes + IVA (hasta 10 operaciones al mes; 350 GEL de 11 a 30). Sin asesoramiento fiscal.",
      },
      reason:
        "Los primeros meses son los que más fallan: tipo de cambio de cada cobro, declaración a cero y plazo del 15. Un contable con precio cerrado lo evita. Cuando domines el portal, puedes declarar en rs.ge por tu cuenta y ahorrarte 3.000 GEL al año.",
      alternatives: [
        {
          name: "Revenue Service · rs.ge (hacerlo tú)",
          signup: "https://www.rs.ge/",
          why: "Gratis: declaración mensual de pequeño negocio y pago desde el portal; hay vídeo guía oficial.",
          plan: "Gratis.",
        },
        {
          name: "ExpatHub · contabilidad Business",
          signup: "https://expathub.ge/accounting-pricing/",
          why: "Si te registras en IVA o te adhieres a la pensión: incluye esas declaraciones.",
          plan: "350 GEL/mes + IVA (hasta 10 operaciones al mes).",
        },
      ],
    },
    {
      job: "Abrir la cuenta en Georgia",
      pick: {
        name: "TBC Bank",
        signup: "https://www.tbcbank.ge/web/en/application-fee-for-non-resident-individuals",
        why: "Uno de los dos grandes bancos georgianos, con tasa de solicitud publicada para no residentes.",
        plan: "Solicitud de no residente: 50 GEL, no reembolsable aunque te la denieguen.",
      },
      reason:
        "Elegimos TBC porque publica su tasa de estudio para no residentes, así sabes lo que arriesgas. Bank of Georgia permite empezar la solicitud en línea, pero no publica el importe de su tasa. Para recibir de clientes de fuera, ten además una cuenta multidivisa como respaldo.",
      alternatives: [
        {
          name: "Bank of Georgia",
          signup: "https://bankofgeorgia.ge/en/retail/non-resident",
          why: "Solicitud en línea para no residentes (kyc.bog.ge).",
          plan: "Tasa de estudio de la apertura: no publica el importe; no se devuelve si rechazan la solicitud.",
        },
        {
          name: "Wise (cuenta personal multidivisa)",
          signup: "https://wise.com/register/",
          why: "Datos de cuenta en EUR y USD para cobrar a clientes de fuera y pasar a GEL.",
          plan: "Abrir es gratis; comisiones por divisa en wise.com/es/pricing. Comprueba que tu país de residencia está admitido.",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-georgia.xlsx",
      label: "Costes, plazos y control del umbral (Excel / Google Sheets)",
      description:
        "Pestañas: Instrucciones, Diagnóstico, Costes (año 1 y siguientes en GEL y EUR, con fuente), Cronograma día a día, Ingresos (1 % por cobro, acumulado y aviso de umbral), Días (contador de 183 días), Matriz, Escenarios y Fuentes.",
    },
    {
      file: "guia-senior-georgia.docx",
      label: "Guía senior del IE en Georgia (Word)",
      description:
        "Requisitos, pasos y plazos, documentos, banca, obligaciones mensuales y anuales, residencia fiscal, España (art. 9 LIRPF y convenio), riesgos, pros y contras, cuándo no conviene y preguntas para el proveedor y para tu asesor.",
    },
    {
      file: "documentos-modelo-georgia.zip",
      label: "Carpeta de documentos modelo (docx y md)",
      description:
        "Consentimiento del propietario para el domicilio legal, poder notarial para el registro, carta al banco, descripción de actividad, registro de días y checklist de apostillas y traducciones. Modelos para revisar con un profesional.",
    },
    {
      file: "calendario-georgia-2027.ics",
      label: "Calendario de obligaciones 2027 (.ics)",
      description: "Las doce declaraciones mensuales (aviso el día 10), el control del umbral, los 183 días, el certificado de residencia y las fechas en España.",
    },
    {
      file: "calendario-georgia-2027.csv",
      label: "Calendario de obligaciones 2027 (.csv)",
      description: "Las mismas fechas con organismo, trámite, cómo se hace y fuente oficial.",
    },
    {
      file: "prompts-georgia.md",
      label: "Prompts para revisar la actividad, declarar y preparar al asesor",
      description: "Encaje de la actividad con las excluidas, preparación de la declaración mensual, preguntas para el asesor en España y abogado del diablo.",
    },
  ],
  tricks: [
    {
      title: "Describe la actividad igual en el registro, en rs.ge y en tus facturas",
      body: "El estatus se deniega o se revisa por la actividad. Si facturas «consultoría tecnológica» aunque hagas desarrollo, te pones en la lista de excluidas. Escribe una descripción precisa y veraz («desarrollo de aplicaciones móviles por encargo») y úsala en los tres sitios.",
    },
    {
      title: "Convierte cada cobro con el tipo oficial de su día",
      body: "El Banco Nacional de Georgia publica el tipo oficial cada día (nbg.gov.ge). La pestaña Ingresos tiene una columna para él: así el acumulado contra el umbral y el 1 % de cada mes cuadran con lo que verá el Revenue Service.",
    },
    {
      title: "Presenta la declaración también en los meses sin ingresos",
      body: "Proveedores locales informan de que desde 2026 no presentar una declaración a cero puede multarse. No lo hemos podido confirmar en la fuente oficial, pero la regla segura es presentarla cada mes antes del 15, facture o no.",
    },
    {
      title: "Alarma a 400.000 GEL, no a 500.000",
      body: "Si pasas de 500.000 GEL tributas al 3 % desde ese mes hasta final de año, y si lo superas dos años seguidos pierdes el estatus. La hoja te avisa al 80 % para que planifiques con tu contable antes de cruzarlo.",
    },
    {
      title: "Pide el extracto del registro en inglés para el banco",
      body: "El NAPR emite el extracto en inglés por 26 GEL más. El banco y tus clientes lo entienden sin traducción; si alguien en España te lo pide, pregunta antes si acepta esa versión o exige traducción jurada.",
    },
    {
      title: "Guarda las pruebas de los 183 días desde el primero",
      body: "Para Georgia cuenta cualquier parte de un día. Guarda sellos del pasaporte, tarjetas de embarque y el contrato de alquiler y apunta cada entrada y salida en la pestaña Días: es lo que te pedirán para el certificado de residencia y lo que usará tu asesor en España.",
    },
    {
      title: "El consentimiento del propietario, firmado antes de ir al Public Service Hall",
      body: "Si la dirección legal no es la de tu documento de identidad, hace falta el consentimiento del propietario. Llévalo firmado (modelo en la carpeta) o contrata un domicilio legal virtual: es el motivo más común de volver otro día.",
    },
  ],
};
