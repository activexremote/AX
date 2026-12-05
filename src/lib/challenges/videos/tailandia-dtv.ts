import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 77 · Tailandia: DTV, el visado de 5 años para nómadas, y la
//  regla de remesas. Línea GLOBAL (visados y residencia).
//
//  Caso de EJEMPLO, inventado: Leo Arranz, desarrollo web freelance con
//  pasaporte español, vive en Barcelona y factura a clientes de fuera de
//  Tailandia (empresas ficticias). Quiere vivir en Chiang Mai desde el 1 de
//  marzo de 2027. Las mismas cifras están en los descargables
//  (scripts/challenges/tailandia-dtv/build.py). El tipo de cambio EUR/THB que
//  se usa (37) es de EJEMPLO: cada persona pone el del día.
//
//  Datos comprobados el 4 de diciembre de 2026 en fuentes oficiales (ver
//  FUENTES): ficha DTV de la Embajada de Tailandia en Madrid (actualizada el
//  22-9-2026), infografía DTV del Ministerio de Exteriores tailandés, hoja de
//  requisitos DTV del MFA, guía del Revenue Department (noviembre de 2025),
//  tabla del impuesto sobre la renta (rd.go.th), guía BOI de Inmigración
//  (prórroga 1.900 THB) y el Convenio España–Tailandia (BOE 9-10-1998).
//  Es información general: no es asesoramiento. Cambia, y en 2026 cambió.
// ══════════════════════════════════════════════════════════

/** El caso, inventado. */
export const CASO = {
  nombre: "Leo Arranz",
  rol: "Desarrollo web freelance",
  base: "Barcelona",
  destino: "Chiang Mai",
  pasaporte: "Español",
  facturacion: 54000,
  ahorros: 21000,
  cambio: 37,
  llegada: "01/03/2027",
  diasTH: 285,
  diasES: 80,
};

export const DTV = {
  fondos: 500000,
  tasaTHB: 10000,
  prorrogaTHB: 1900,
};

/** Tramos del impuesto sobre la renta de las personas físicas (rd.go.th), en THB. */
export const TRAMOS: readonly (readonly [number, number | null, number])[] = [
  [0, 150000, 0],
  [150000, 300000, 5],
  [300000, 500000, 10],
  [500000, 750000, 15],
  [750000, 1000000, 20],
  [1000000, 2000000, 25],
  [2000000, 4000000, 30],
  [4000000, null, 35],
];

/** Impuesto tailandés por tramos sobre una base en THB (sin deducciones ni desgravaciones). */
export function impuestoTH(base: number): number {
  let t = 0;
  for (const [a, b, r] of TRAMOS) {
    if (base > a) t += ((b === null ? base : Math.min(base, b)) - a) * (r / 100);
  }
  return Math.round(t);
}

/** El plan de Leo: remesas de lo facturado en 2027 (10 meses × 2.000 €). */
export const REMESAS = {
  mensualEUR: 2000,
  meses: 10,
  totalEUR: 20000,
  totalTHB: 740000,
  impuestoTHB: impuestoTH(740000), // 63.500 THB antes de deducciones
};

export const DOCS = [
  { k: "Pasaporte", v: "Más de 6 meses de validez. Página de datos en JPG o PDF de menos de 3 MB.", nuevo: false },
  { k: "Foto", v: "Reciente (últimos 6 meses), de frente y con buena luz.", nuevo: false },
  { k: "Residencia", v: "Nacionalidad o residencia permanente del país donde pides (Madrid: España o Andorra).", nuevo: true },
  { k: "Fondos", v: "500.000 THB o más: certificado de saldo o extractos. Lleva 3 meses aunque no fijen meses.", nuevo: false },
  { k: "Workcation", v: "Contrato o certificado de empleo, o portfolio. Mejor dos pruebas que una.", nuevo: false },
  { k: "Antecedentes", v: "Certificado de antecedentes penales de tu país de nacionalidad o residencia.", nuevo: true },
] as const;

export const CALENDARIO = [
  { f: "01/12/2026", k: "Decide", t: "Supuestos, fondos y días en la hoja. Categoría: workcation." },
  { f: "15/12/2026", k: "Papeles", t: "Antecedentes penales, carta de cliente, portfolio y certificado de saldo." },
  { f: "08/01/2027", k: "Solicitud", t: "Thai e-Visa con Madrid como misión y tasa pagada." },
  { f: "01/02/2027", k: "España", t: "Asesoría: residencia fiscal, modelo 030, autónomos e IVA." },
  { f: "01/03/2027", k: "Llegada", t: "Entrada con DTV. TM30 del alojamiento en 24 h (lo hace quien te aloja)." },
  { f: "29/05/2027", k: "90 días", t: "Primer aviso de 90 días (TM47)." },
  { f: "27/08/2027", k: "180 días", t: "Último día de la estancia: sal antes o pide la prórroga." },
  { f: "31/03/2028", k: "Hacienda TH", t: "Declaración tailandesa de 2027 si fuiste residente y remitiste ingresos." },
] as const;

export const FUENTES = [
  ["Embajada de Tailandia en Madrid · DTV", "https://madrid.thaiembassy.org/en/publicservice/dtv?cate=5d7ce71215e39c3e04000520"],
  ["Thai e-Visa (solicitud oficial)", "https://www.thaievisa.go.th/"],
  ["MFA Tailandia · infografía DTV", "https://image.mfa.go.th/mfa/0/xJ3BrCz2xe/DTV_Infographic.pdf"],
  ["MFA Tailandia · requisitos DTV (misión de Tokio)", "https://image.mfa.go.th/mfa/0/RzaiZWKBzF/consular/Visa/18.Destination_Thailand_Visa_(DTV).pdf.pdf"],
  ["Revenue Department · guía de ingresos del extranjero (nov. 2025)", "https://www.rd.go.th/fileadmin/user_upload/porphor/GuideTaxFromAbroad_EN.pdf"],
  ["Revenue Department · orden P.161/2566", "https://www.rd.go.th/fileadmin/user_upload/kormor/newlaw/dn161A.pdf"],
  ["Revenue Department · impuesto sobre la renta", "https://www.rd.go.th/english/6045.html"],
  ["BOI · guía de Inmigración (prórroga TM.7)", "https://www.boi.go.th/upload/content/7.%20Learning%20on%20Immigration%20Regulations%20of%20Thailand_5e270c1d4439e.pdf"],
  ["Inmigración · aviso de 90 días en línea (TM47)", "https://tm47.immigration.go.th/tm47/#/login"],
  ["Convenio España–Tailandia (BOE-A-1998-23417)", "https://www.boe.es/buscar/act.php?id=BOE-A-1998-23417"],
  ["Ley del IRPF (art. 8 y 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"],
  ["Certificado de antecedentes penales (Ministerio de Justicia)", "https://sede.mjusticia.gob.es/es/tramites/certificado-antecedentes"],
] as const;

export const CARTA_CLIENTE = `[Membrete del cliente]

A la Embajada Real de Tailandia en Madrid · Sección consular

Asunto: Confirmación de relación profesional · [nombre y apellidos], pasaporte [número]

Confirmamos que [nombre y apellidos] presta servicios de [desarrollo web] a [nombre del cliente], con sede en [ciudad, país], desde [mes/año], de forma continuada y en remoto.
- Tipo de relación: [contrato de servicios / encargo recurrente]
- Facturación media: [importe] [moneda] al mes
- Lugar de prestación: en remoto. Ningún cliente ni pagador está en Tailandia.
- Vigencia prevista: [indefinida / hasta fecha]

Firma, nombre, cargo, correo de contacto y fecha.

(Modelo genérico, no es un formulario oficial. Adáptalo y que lo revise un profesional si tu caso no es estándar.)`;

export const PROMPT_ASESOR = `Actúa como mi preparador para dos consultas: una con una asesoría fiscal colegiada en España y otra con una asesoría fiscal en Tailandia. No me des asesoramiento: ayúdame a preparar las preguntas y los documentos.

MI SITUACIÓN
- Pasaporte: [español]. Visado previsto: Destination Thailand Visa (DTV), categoría workcation.
- Trabajo: [freelance / empleo] para clientes o empresa de fuera de Tailandia. Facturación anual: [54.000 €].
- Plan: vivir en [Chiang Mai] desde [01/03/2027]. Días previstos en 2027: [285] en Tailandia y [80] en España.
- En España mantengo: [vivienda / familia / cuentas / inversiones / nada].
- Dinero que pienso llevar a Tailandia en 2027: [2.000 €/mes]. Ahorros generados antes de 2027: [21.000 €].

PIDO
1. Diez preguntas para la asesoría española, ordenadas por riesgo: residencia fiscal (art. 9 LIRPF, núcleo de intereses), modelo 030, certificado de residencia fiscal tailandés, convenio España–Tailandia (art. 4), cotización a autónomos e IVA de mis facturas.
2. Diez preguntas para la asesoría tailandesa: residencia (180 días), remesas según la orden P.161/2566, cómo documentar qué dinero es de años sin residencia, número fiscal, declaración anual y crédito por impuestos pagados fuera.
3. La lista de documentos que debo llevar a cada consulta.
Responde en español de España. No inventes cifras; si algo depende de la norma vigente, dilo y dime dónde comprobarlo.`;

export const SUPUESTOS_TEMPLATE = `Pasaporte y país de residencia permanente:
Categoría DTV (workcation / soft power / familiar):
Fondos acreditables hoy (€) y tipo de cambio EUR/THB del día:
Ingresos anuales (€) y país de quien te paga:
Fecha de llegada y salidas previstas del año:
Dinero que llevarás a Tailandia al mes (€) y de qué año es:`;

export const DTV_TEMPLATE = `# Plan DTV Tailandia (45 MIN CHALLENGE · GLOBAL)

Caso de EJEMPLO inventado: Leo Arranz (desarrollo web freelance, pasaporte español, Barcelona → Chiang Mai desde el 01/03/2027).
Información general comprobada el 4 de diciembre de 2026 en fuentes oficiales. No es asesoramiento: confírmalo con la embajada y con asesorías fiscales de los dos países.
Archivos: costes-plazos-dtv.xlsx, guia-senior-dtv-tailandia.docx, documentos-modelo-dtv.zip, calendario-obligaciones-dtv.ics, calendario-obligaciones-dtv.csv y prompts-asesores-dtv.md.

## 1. Tus supuestos
${SUPUESTOS_TEMPLATE}

## 2. El DTV en una tabla
| Dato | Valor | Fuente |
|---|---|---|
| Categorías | Workcation (nómada digital, trabajo remoto, freelance, talento extranjero) · soft power (muay thai, cocina tailandesa, tratamiento médico…) · familiares | Embajada en Madrid · MFA |
| Fondos | 500.000 THB o más | Embajada en Madrid · MFA |
| Validez | 5 años, entradas múltiples | MFA |
| Estancia | 180 días por entrada; 1 prórroga de hasta 180 días en Inmigración | MFA |
| Tasa | 10.000 THB (en Madrid, su equivalente en euros: confírmalo) | MFA |
| Prórroga | 1.900 THB (TM.7) | BOI · Inmigración |
| Desde el 31-8-2026 | Pides en el país de tu nacionalidad o residencia permanente y aportas antecedentes penales | Embajada en Madrid · MFA |

## 3. Documentos
${DOCS.map((d) => `- [ ] ${d.k}: ${d.v}`).join("\n")}

## 4. Días e impuestos
- Tailandia: eres residente fiscal si pasas 180 días o más en el año natural.
- Desde el 1-1-2024 (órdenes P.161/2566 y P.162/2566): si eres residente, tributa el ingreso del extranjero que traes a Tailandia, si es de un año en que eras residente. Lo ganado antes de 2024 no tributa al traerlo.
- La exención por traerlo en el mismo año o el siguiente es un borrador, no ley (a 4-12-2026).
- España: más de 183 días fuera no basta si tu núcleo de intereses sigue aquí (art. 9 LIRPF). Si dos países te consideran residente, desempata el art. 4 del convenio España–Tailandia.
- Caso Leo 2027: 285 días en Tailandia y 80 en España. Remite 20.000 € (740.000 THB al cambio de ejemplo de 37) → impuesto por tramos antes de deducciones: 63.500 THB.

## 5. Calendario
${CALENDARIO.map((c) => `- [ ] ${c.f} · ${c.k}: ${c.t}`).join("\n")}

## Carta de un cliente (modelo)
${CARTA_CLIENTE}

## Prompt para preparar las asesorías
${PROMPT_ASESOR}
`;

export const VIDEO: VideoScript = {
  slug: "tailandia-dtv",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy pides el visado DTV de Tailandia y entiendes cuándo tributas allí por el dinero que llevas."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. La solicitud del DTV lista en el portal oficial, con cada documento."],
        [5500, "Un plan de estancias que respeta los ciento ochenta días por entrada."],
        [11000, "Un plan de remesas: qué dinero llevas a Tailandia y cuánto impuesto puede generar."],
        [16000, "Y el calendario del año con cada obligación, en los dos países."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor opción entre tres."],
        [4000, "Para pedir el visado: el portal oficial Thai e-Visa. El trámite es en línea y no necesitas agencia."],
        [9500, "Para acreditar fondos y mover dinero: Wise, frente a Revolut o tu banco."],
        [14500, "Para la salud: Genki Traveler o SafetyWing. El DTV no lo exige, pero tú sí lo necesitas."],
        [19000, "Y para cumplir allí: el aviso de noventa días y la declaración, en las webs oficiales."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Nuestro caso es inventado: Leo Arranz, desarrollo web freelance, en Barcelona."],
        [5000, "Pasaporte español. Factura cincuenta y cuatro mil euros al año a clientes de fuera de Tailandia."],
        [10500, "Quiere vivir en Chiang Mai desde el uno de marzo de 2027."],
        [15000, "Todo es información general, comprobada en fuentes oficiales. Para tu caso, consulta a un profesional."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre cinco pestañas antes de empezar."],
        [3000, "El portal Thai e-Visa, donde crearás tu cuenta."],
        [6500, "La ficha del DTV de la embajada en Madrid: es la que manda si pides desde España."],
        [11000, "La sede del Ministerio de Justicia, para el certificado de antecedentes penales."],
        [15000, "Y tu banco o Wise, para el certificado de saldo."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit tiene seis archivos."],
        [3500, "La hoja de costes y plazos: año uno, años siguientes, días, remesas y comparativa."],
        [9000, "La guía senior, los documentos modelo, el calendario en ics y csv, y los prompts para tus asesorías."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "supuestos",
      captions: [
        [0, "Abrimos la hoja, pestaña Supuestos. Lo amarillo es tuyo."],
        [4500, "Pasaporte español, categoría workcation. Ahorros: veintiún mil euros."],
        [9500, "El tipo de cambio lo pones tú, el del día. Aquí usamos treinta y siete como ejemplo."],
        [14500, "La hoja convierte: setecientos setenta y siete mil bat. Por encima de quinientos mil."],
        [19500, "Te toca: pon tus datos y tu cambio del día."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "que-es",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Primero, qué es el DTV. Un visado de cinco años, de entradas múltiples."],
        [5000, "Cada entrada te da ciento ochenta días. Y puedes prorrogar una vez, otros ciento ochenta, en Inmigración."],
        [11500, "Después del máximo, sales del país y vuelves a entrar con el mismo visado."],
        [16500, "La tasa oficial es de diez mil bat. En Madrid se paga su equivalente en euros: confírmalo al pedir."],
      ],
    },
    {
      id: "categorias",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Hay tres categorías."],
        [3000, "Workcation: nómada digital, trabajo remoto, freelance o talento extranjero. La de Leo."],
        [8500, "Soft power: muay thai, cocina tailandesa, tratamiento médico y otras actividades."],
        [13500, "Y familiares: cónyuge e hijos menores de veinte años de quien tiene el DTV."],
        [17500, "Ojo: workcation es trabajar para fuera. No te deja trabajar para empresas ni clientes de Tailandia."],
      ],
    },
    {
      id: "reglas-2026",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Lo que cambió en 2026, y casi nadie ha actualizado."],
        [4500, "Desde el treinta y uno de agosto, pides en la misión del país de tu nacionalidad o de tu residencia permanente."],
        [11000, "En Madrid: nacionales o residentes permanentes de España o Andorra."],
        [15500, "Y hay un documento nuevo: el certificado de antecedentes penales."],
        [20000, "El viejo truco de pedirlo en Vientián o en Kuala Lumpur ya no sirve si no vives allí."],
      ],
    },
    {
      id: "donde-pedir",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "elegibilidad",
      captions: [
        [0, "Con esto, decides dónde y cómo pides."],
        [4000, "¿Nacionalidad española o residencia permanente aquí? Pides en thaievisa punto go punto th, con Madrid como misión."],
        [10500, "¿Eres de otro país y vives en España con residencia temporal? Confírmalo con la embajada antes de pagar."],
        [16500, "¿Ya estás en Tailandia? Varias fuentes indican que el portal no acepta solicitudes desde dentro: sal antes."],
        [20500, "Te toca: marca tu categoría y tu misión en la hoja."],
      ],
    },
    {
      id: "fondos",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El requisito que más rechaza: quinientos mil bat en fondos."],
        [4500, "Madrid pide un extracto o un certificado de saldo. No dice cuántos meses."],
        [9500, "Tokio pide tres meses de extractos, con ese saldo mínimo y emitidos hace menos de un mes."],
        [15000, "Truco: prepara tres meses aunque no te los pidan. Y que el saldo no aparezca el día antes."],
        [19500, "Leo tiene veintiún mil euros. Con el cambio de ejemplo, setecientos setenta y siete mil bat."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "documentos",
      captions: [
        [0, "La carpeta de documentos. Seis piezas."],
        [3500, "Pasaporte con más de seis meses de validez, y una foto reciente."],
        [8000, "Prueba de residencia en España. Fondos. Y para workcation, contrato, certificado o portfolio."],
        [14000, "Truco: no mandes solo el portfolio. Añade una carta de un cliente con lo que facturas y desde cuándo."],
        [19500, "Y el certificado de antecedentes penales, que en España se pide en línea."],
        [22500, "Te toca: reúne tu carpeta con el checklist."],
      ],
    },
    {
      id: "evisa",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, el portal. Thai e-Visa: crear cuenta y nueva solicitud."],
        [5000, "País donde solicitas: España. Misión: Embajada Real de Tailandia en Madrid."],
        [10000, "Tipo de visado: Destination Thailand Visa. Motivo: workcation."],
        [15000, "Subes cada archivo en JPG o PDF, de menos de tres megas cada uno."],
        [20000, "Revisas, pagas con tarjeta y guardas el número de solicitud."],
      ],
    },
    {
      id: "plazos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Los plazos reales."],
        [3000, "La embajada no publica un plazo de resolución. Cuenta con semanas, no con días."],
        [8000, "Pide con al menos dos meses de margen antes de tu vuelo. Y no compres billetes no reembolsables."],
        [13500, "Si te piden algo más, contesta por correo, el canal que la embajada prefiere."],
        [18000, "La aprobación llega por correo: imprímela y llévala en el viaje."],
      ],
    },
    {
      id: "estancias",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "estancias",
      captions: [
        [0, "Pestaña Estancias. Cada entrada abre un reloj de ciento ochenta días."],
        [5000, "Leo entra el uno de marzo. Su estancia acaba el veintisiete de agosto."],
        [10000, "Vuelve a España del diez al treinta de agosto y entra de nuevo el treinta y uno: reloj nuevo."],
        [16000, "Si se quedara, pediría la prórroga en Inmigración: mil novecientos bat."],
        [20500, "Te toca: apunta tus entradas y salidas, y mira la fecha límite de cada una."],
      ],
    },
    {
      id: "avisos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Dos avisos que nadie te cuenta en el consulado."],
        [3500, "El TM30: quien te aloja comunica tu dirección a Inmigración. Pídeselo al hotel o al casero."],
        [9500, "Y el aviso de noventa días, el TM47, mientras sigas en el país sin salir."],
        [14500, "El primero suele hacerse en persona. Los siguientes, en la web de Inmigración."],
        [18500, "Salir del país reinicia la cuenta de noventa días."],
      ],
    },
    {
      id: "residencia",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, impuestos. Tailandia te considera residente fiscal con ciento ochenta días o más en el año."],
        [6500, "Leo pasa doscientos ochenta y cinco. En 2027 es residente en Tailandia."],
        [11500, "En España pasa ochenta. Pero estar fuera más de ciento ochenta y tres días no basta."],
        [16500, "Si tu núcleo de intereses sigue en España, Hacienda te puede seguir considerando residente."],
        [21000, "Si los dos países te reclaman, desempata el convenio España–Tailandia, artículo cuatro."],
      ],
    },
    {
      id: "remesas",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "remesas",
      captions: [
        [0, "La regla de las remesas. Desde 2024, si eres residente, tributa lo que traes del extranjero."],
        [6000, "Si ese ingreso es de un año en que eras residente. Lo ganado antes de 2024 no tributa al traerlo."],
        [12500, "Leo trae dos mil euros al mes de lo que factura en 2027. Diez meses: setecientos cuarenta mil bat."],
        [18500, "Por tramos, antes de deducciones: sesenta y tres mil quinientos bat."],
        [23000, "La exención por traerlo en el mismo año o el siguiente es un borrador, no ley. No cuentes con ella."],
      ],
    },
    {
      id: "dos-cuentas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La técnica de quien lo ha hecho muchas veces: dos cuentas separadas."],
        [4500, "Una con los ahorros de 2026, cuando Leo no era residente en Tailandia. Otra con lo que factura en 2027."],
        [11000, "Si vive de la primera, y lo documenta, lo que trae es de un año en que no era residente."],
        [16500, "Es planificación legal, no ocultar: guarda los extractos y confírmalo con una asesoría tailandesa."],
        [20500, "Y ojo: sacar de un cajero tailandés con tarjeta extranjera también puede contar como remesa."],
      ],
    },
    {
      id: "espana",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El lado español. Antes de irte, cierra bien."],
        [4000, "Comunica tu domicilio en el extranjero a Hacienda con el modelo cero treinta."],
        [8500, "Revisa con tu asesoría el alta en autónomos y el IVA de tus facturas desde fuera."],
        [13500, "Pide en Tailandia el certificado de residencia fiscal: es tu prueba si Hacienda pregunta."],
        [18500, "Y comprueba el año que te vas la lista española de jurisdicciones no cooperativas."],
      ],
    },
    {
      id: "costes",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "costes",
      captions: [
        [0, "Pestaña Costes. Año uno y años siguientes."],
        [4000, "La tasa del visado, una vez cada cinco años. Prórrogas si las necesitas. Antecedentes y traducciones."],
        [10000, "El seguro de salud es el gasto mayor: el precio lo pones con tu edad."],
        [15000, "Y el impuesto tailandés estimado, que sale de la pestaña Remesas."],
        [19500, "Te toca: completa tus costes y compara con la pestaña Alternativas."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que retrasan o tumban un DTV."],
        [3500, "Pedirlo desde un país donde no vives. Desde agosto de 2026, rechazo."],
        [8500, "Fondos que aparecen el día antes. Arreglo: tres meses de saldo estable."],
        [13500, "Solo un portfolio de capturas. Arreglo: contrato o carta de cliente con fechas e importes."],
        [19000, "Y creer que el DTV te libra de impuestos. Arreglo: plan de remesas y asesoría."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Dos consultas de treinta minutos, una en cada país, rinden el doble si llegas con las preguntas."],
        [5500, "El prompt del kit las prepara: residencia, convenio, remesas, cotización e IVA."],
        [11000, "Lleva tu hoja de días, tus extractos separados por año y la aprobación del visado."],
        [16500, "Te toca: genera tus preguntas y reserva las dos consultas."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Solicitud enviada con los seis documentos."],
        [5000, "Estancias planificadas, sin pasar de ciento ochenta días por entrada."],
        [9500, "Remesas separadas por año y el impuesto estimado."],
        [14000, "Y el calendario en tu agenda, con las dos asesorías reservadas."],
        [18000, "Te toca: repasa la lista."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: DTV pedido con las reglas de 2026, estancias bajo control y remesas planificadas."],
        [5500, "Te llevas la hoja de costes, la guía, los modelos, el calendario y los prompts."],
        [11000, "Siguiente challenge: salir de España bien."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "supuestos",
      title: "Pon tus supuestos",
      minutes: 3,
      steps: [
        "Abre costes-plazos-dtv.xlsx (en Google Sheets: Archivo › Importar › Subir) › pestaña Supuestos.",
        "Rellena lo amarillo: pasaporte, país de residencia permanente, categoría DTV, ahorros, ingresos y fecha de llegada.",
        "Pon el tipo de cambio EUR/THB del día (en Wise o en tu banco). El 37 del ejemplo no es un dato.",
        "Mira la celda «¿Llegas a 500.000 THB?»: si sale en rojo, no pidas todavía.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: SUPUESTOS_TEMPLATE },
    },
    {
      id: "elegibilidad",
      title: "Elige categoría y misión",
      minutes: 4,
      steps: [
        "Lee la ficha DTV de la Embajada en Madrid (enlace abajo): quién puede pedir allí y qué documentos pide hoy.",
        "Pestaña Supuestos: marca tu categoría (workcation, soft power o familiar) y la misión donde pedirás.",
        "Si no eres español ni residente permanente en España, escribe a la embajada antes de pagar la tasa.",
        "Si vas a trabajar para clientes o empresas de Tailandia, el DTV no te sirve: pregunta por un visado de trabajo.",
      ],
      links: [
        { label: "Embajada de Tailandia en Madrid · DTV", url: "https://madrid.thaiembassy.org/en/publicservice/dtv?cate=5d7ce71215e39c3e04000520" },
        { label: "Thai e-Visa", url: "https://www.thaievisa.go.th/" },
      ],
    },
    {
      id: "documentos",
      title: "Reúne la carpeta de documentos",
      minutes: 6,
      steps: [
        "Abre documentos-modelo-dtv.zip › 01-checklist-documentos.md y ve marcando.",
        "Pide el certificado de antecedentes penales en la sede del Ministerio de Justicia (enlace abajo).",
        "Pide a tu banco o a Wise un certificado de saldo y descarga 3 meses de extractos en PDF.",
        "Adapta la carta de cliente (botón de abajo) y pide a tu cliente principal que la firme.",
        "Escanea todo en JPG o PDF de menos de 3 MB por archivo, con nombres claros (01-pasaporte.pdf…).",
      ],
      copy: { label: "Copiar carta de cliente (modelo)", text: CARTA_CLIENTE },
      files: ["documentos-modelo-dtv.zip"],
      links: [{ label: "Certificado de antecedentes penales", url: "https://sede.mjusticia.gob.es/es/tramites/certificado-antecedentes" }],
    },
    {
      id: "estancias",
      title: "Planifica tus entradas y salidas",
      minutes: 4,
      steps: [
        "Pestaña Estancias: una fila por cada entrada en Tailandia, con su fecha de salida.",
        "Mira «Último día permitido» (entrada + 179 días) y decide: salir antes o pedir la prórroga.",
        "Comprueba los totales del año: días en Tailandia (180 o más = residente fiscal) y días en España.",
        "Importa calendario-obligaciones-dtv.ics en tu agenda y cambia las fechas por las tuyas.",
      ],
      files: ["calendario-obligaciones-dtv.ics", "calendario-obligaciones-dtv.csv"],
    },
    {
      id: "remesas",
      title: "Haz tu plan de remesas",
      minutes: 5,
      steps: [
        "Pestaña Remesas: separa tu dinero por año de origen (antes de 2024, años sin residencia en Tailandia, años con residencia).",
        "Escribe cuánto traerás al mes y de qué bolsa. La hoja calcula el impuesto por tramos antes de deducciones.",
        "Abre un saldo o cuenta aparte para los ahorros de antes y guarda los extractos de cierre de año.",
        "Apunta lo que no tengas claro en «Preguntas para la asesoría». La exención de 2 años sigue siendo un borrador.",
      ],
    },
    {
      id: "costes",
      title: "Cierra costes y compara",
      minutes: 4,
      steps: [
        "Pestaña Costes: pon el precio de tu seguro (cotiza en Genki o SafetyWing con tu edad) y el de traducciones si te las piden.",
        "Revisa el total del año 1 y el de cada año siguiente.",
        "Pestaña Alternativas: puntúa de 1 a 5 cada opción con tus pesos. La hoja da el total ponderado.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las dos asesorías",
      minutes: 3,
      steps: [
        "Copia el prompt de abajo en tu asistente de IA con tus datos y revisa las preguntas.",
        "Reserva una consulta con una asesoría fiscal colegiada en España y otra con una asesoría en Tailandia.",
        "Lleva la hoja de días, los extractos separados y guia-senior-dtv-tailandia.docx.",
      ],
      copy: { label: "Copiar prompt para las asesorías", text: PROMPT_ASESOR },
      files: ["prompts-asesores-dtv.md", "guia-senior-dtv-tailandia.docx"],
    },
    {
      id: "lanza",
      title: "Revisa tu plan",
      minutes: 2,
      steps: [
        "Solicitud enviada en Thai e-Visa con los seis documentos y el número de solicitud guardado.",
        "Estancias del año planificadas y fechas en tu calendario.",
        "Plan de remesas por años y dos asesorías reservadas.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan DTV Tailandia: solicitud, estancias y remesas",
  template: DTV_TEMPLATE,
  filename: "plan-dtv-tailandia.md",
  checklist: [
    { key: "categoria", label: "Categoría y misión", detail: "Workcation, soft power o familiar, y pides en el país de tu nacionalidad o residencia permanente (regla del 31-8-2026)." },
    { key: "fondos", label: "500.000 THB acreditados", detail: "Certificado de saldo y 3 meses de extractos con el cambio del día; saldo estable, no de última hora." },
    { key: "actividad", label: "Actividad remota probada", detail: "Contrato o certificado y, además, carta de cliente o portfolio. Ningún pagador en Tailandia." },
    { key: "antecedentes", label: "Antecedentes penales", detail: "Certificado del Ministerio de Justicia (o de tu país); pregunta si piden traducción o legalización." },
    { key: "solicitud", label: "Solicitud enviada", detail: "Thai e-Visa con la misión correcta, archivos de menos de 3 MB, tasa pagada y número guardado." },
    { key: "estancias", label: "Estancias planificadas", detail: "Cada entrada con su fin a los 180 días; salida o prórroga (1.900 THB) decidida." },
    { key: "avisos", label: "TM30 y 90 días", detail: "Quien te aloja comunica tu dirección; tú haces el aviso de 90 días (TM47)." },
    { key: "residencia", label: "Residencia fiscal clara", detail: "Días en cada país contados; en España, núcleo de intereses y modelo 030 revisados con tu asesoría." },
    { key: "remesas", label: "Plan de remesas", detail: "Dinero separado por año de origen, impuesto tailandés estimado y extractos guardados." },
    { key: "asesorias", label: "Dos asesorías", detail: "Consulta en España y en Tailandia con las preguntas del prompt y tus documentos." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "DTV pedido con las reglas de 2026, estancias de 180 días planificadas y un plan de remesas con el impuesto tailandés estimado.",
  template: "Hoja de costes y plazos .xlsx, guía senior con fuentes, documentos modelo, calendario .ics/.csv, comparativa ponderada y prompts.",
  checklist: "Categoría y misión, fondos, actividad, antecedentes, solicitud, estancias, TM30 y 90 días, residencia fiscal, remesas y asesorías.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Pedir el DTV",
      pick: {
        name: "Thai e-Visa (portal oficial)",
        signup: "https://www.thaievisa.go.th/",
        why: "El canal oficial del DTV: creas cuenta, eliges España y la embajada de Madrid, subes los documentos y pagas en línea.",
        plan: "Tasa de visado: 10.000 THB (MFA). En Madrid, su equivalente en euros: confírmalo al pagar.",
      },
      reason: "El DTV se pide entero en línea y la embajada de Madrid publica su lista de documentos: una agencia no te ahorra ningún paso oficial y, desde el 31-8-2026, tampoco puede pedirlo por ti en otro país. Usa la embajada para dudas (prefiere el correo) y deja a un despacho para casos con rechazos previos o antecedentes.",
      alternatives: [
        {
          name: "Embajada de Tailandia en Madrid (consultas)",
          signup: "https://madrid.thaiembassy.org/en/publicservice/dtv?cate=5d7ce71215e39c3e04000520",
          why: "La ficha DTV que manda para quien pide desde España (actualizada el 22-9-2026) y el contacto de la sección consular.",
          plan: "Gratis. Atención por correo preferente; teléfono de 15:00 a 17:00 en días laborables.",
        },
        {
          name: "Siam Legal (despacho de inmigración)",
          signup: "https://www.siam-legal.com/visa-to-thailand/dtv-thailand.php",
          why: "Servicio de DTV para casos complejos: rechazos previos, antecedentes o dudas de categoría.",
          plan: "Presupuesto: pide el precio cerrado por escrito antes de contratar.",
        },
      ],
    },
    {
      job: "Acreditar los 500.000 THB y mover tu dinero",
      pick: {
        name: "Wise (cuenta multidivisa)",
        signup: "https://wise.com/register",
        why: "Extractos en PDF por divisa, saldos separados para ordenar tu dinero por año y envíos a THB con la comisión a la vista antes de pagar.",
        plan: "Cuenta gratis; cada envío o conversión muestra su comisión antes de confirmar.",
      },
      reason: "Para el plan de remesas necesitas separar el dinero por año de origen y poder demostrarlo: Wise deja abrir varios saldos y descargar extractos de cada uno. Tu banco español sirve igual para el certificado de saldo (con sello, es lo más clásico para un consulado); Revolut es parecido a Wise, con planes de pago.",
      alternatives: [
        {
          name: "Revolut",
          signup: "https://www.revolut.com/es-ES/",
          why: "Cuenta con varias divisas y subcuentas; extractos descargables.",
          plan: "Plan Standard gratis; planes de pago con más cambio sin recargo (precios en su web).",
        },
        {
          name: "Tu banco en España (certificado de saldo)",
          signup: "https://clientebancario.bde.es/pcb/es/",
          why: "El certificado de saldo sellado por el banco. El Portal del Cliente Bancario del Banco de España explica tus derechos y comisiones.",
          plan: "Según tu banco: pregunta si cobra por el certificado.",
        },
      ],
    },
    {
      job: "Asegurar tu salud allí",
      pick: {
        name: "Genki Traveler",
        signup: "https://consultation.genki.world/",
        why: "Seguro de salud por meses para estancias de hasta 12 meses, con precio en euros y alta en línea.",
        plan: "Desde 52,50 €/mes según edad y franquicia (precio publicado). Aseguradora: Squarelife Insurance AG.",
      },
      reason: "El DTV no exige seguro, pero una hospitalización privada en Tailandia se paga. Genki Traveler cotiza en euros y por meses; para vivir allí años, compara con Genki Native. SafetyWing es una suscripción flexible en dólares.",
      alternatives: [
        {
          name: "SafetyWing Nomad Insurance Essential",
          signup: "https://safetywing.com/nomad-insurance",
          why: "Suscripción cada 4 semanas, con días de cobertura en tu país.",
          plan: "Essential: 62,72 $ / 4 semanas (18–39 años, precio publicado).",
        },
        {
          name: "Genki Native",
          signup: "https://genki.world/products/native",
          why: "Para quien se va a largo plazo, sin límite de duración.",
          plan: "Precio según edad y franquicia (ver su web).",
        },
      ],
    },
    {
      job: "Cumplir en Tailandia: avisos y declaración",
      pick: {
        name: "Inmigración · aviso de 90 días (TM47)",
        signup: "https://tm47.immigration.go.th/tm47/#/login",
        why: "El aviso de dirección cada 90 días en línea, después del primero.",
        plan: "Gratis si lo haces en plazo.",
      },
      reason: "El riesgo práctico en Tailandia es olvidar un aviso o no declarar lo que remites. Los dos se hacen en webs oficiales; para la primera declaración, una asesoría local evita errores con el número fiscal y el crédito por impuestos pagados fuera.",
      alternatives: [
        {
          name: "Revenue Department · e-Filing",
          signup: "https://efiling.rd.go.th/",
          why: "Declaración del impuesto sobre la renta en línea y herramienta de crédito por impuestos del extranjero.",
          plan: "Gratis.",
        },
        {
          name: "Certificado de antecedentes penales (Ministerio de Justicia)",
          signup: "https://sede.mjusticia.gob.es/es/tramites/certificado-antecedentes",
          why: "El documento nuevo del DTV desde el 31-8-2026, en línea con certificado digital o Cl@ve.",
          plan: "Tasa según la sede del ministerio: confírmala al pedirlo.",
        },
      ],
    },
  ],
  files: [
    { file: "costes-plazos-dtv.xlsx", label: "Hoja de costes, plazos, estancias y remesas", description: "Diez pestañas: Instrucciones, Supuestos (fondos en THB con tu cambio), Costes año 1 y siguientes, Cronograma día a día, Estancias (180 días por entrada y residencia fiscal), Remesas con impuesto por tramos, Alternativas con matriz ponderada, Obligaciones, Preguntas y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-senior-dtv-tailandia.docx", label: "Guía senior del DTV y la fiscalidad", description: "Categorías, reglas del 31-8-2026, documentos, plazos, TM30 y 90 días, residencia fiscal en los dos países, remesas P.161/2566, convenio España–Tailandia, pros y contras, cuándo no te conviene y preguntas para la embajada y tus asesorías. Con fuentes oficiales." },
    { file: "documentos-modelo-dtv.zip", label: "Documentos modelo y checklist", description: "Checklist de documentación (traducciones, legalización, formato de archivos), carta de cliente, carta de presentación workcation, petición de certificado de saldo, registro de remesas por año y correo a la embajada. Modelos que debe revisar un profesional." },
    { file: "calendario-obligaciones-dtv.ics", label: "Calendario de obligaciones (.ics)", description: "Hitos del caso con aviso: papeles, solicitud, llegada, TM30, avisos de 90 días, fin de estancia, prórroga y declaraciones en los dos países. Impórtalo en Google Calendar u Outlook." },
    { file: "calendario-obligaciones-dtv.csv", label: "Calendario de obligaciones (.csv)", description: "Las mismas fechas en tabla, con país, responsable y fuente, para Notion o cualquier hoja." },
    { file: "prompts-asesores-dtv.md", label: "Prompts para revisar documentos y preparar asesorías", description: "Cinco prompts: preguntas para la asesoría española y la tailandesa, revisión de tu carpeta DTV, carta de cliente y plan de remesas. No sustituyen a un profesional." },
  ],
  tricks: [
    { title: "Desde el 31-8-2026, pedir el DTV en un país vecino se acabó", body: "Durante dos años mucha gente lo pedía en Vientián, Kuala Lumpur o Phnom Penh. Ahora pides en la misión del país de tu nacionalidad o de tu residencia permanente, con antecedentes penales. Desde España: Madrid, para nacionales o residentes permanentes de España o Andorra." },
    { title: "Tres meses de saldo, aunque Madrid no lo diga", body: "La ficha de Madrid pide extracto o certificado con 500.000 THB, sin fijar meses; otras misiones (Tokio) piden 3 meses de extractos emitidos hace menos de un mes. Lleva certificado de saldo y 3 meses: un saldo que aparece el día antes es motivo clásico de rechazo." },
    { title: "Dos pruebas de trabajo remoto, no una", body: "Madrid acepta contrato, certificado de empleo o portfolio. Un portfolio de capturas solo es débil. Súmale una carta de tu cliente principal con importe medio, fecha de inicio y que no hay pagador en Tailandia (modelo en el kit)." },
    { title: "Separa el dinero por año de origen", body: "La orden P.161/2566 grava lo que traes si eres residente y el ingreso es de un año en que eras residente; lo de antes de 2024 no tributa al traerlo. Un saldo para ahorros de años sin residencia tailandesa y otro para lo que facturas allí, con extractos de cierre de año, es la prueba que pedirá tu asesoría." },
    { title: "La exención de dos años es un borrador", body: "Se ha anunciado eximir lo que se trae en el mismo año o el siguiente, pero a 4-12-2026 no está publicada como ley. Planifica con la regla vigente y revísalo cada enero en la web del Revenue Department." },
    { title: "La prórroga cuesta 1.900 THB; salir antes, nada", body: "Cada entrada da 180 días y una prórroga de hasta 180 en Inmigración (TM.7, 1.900 THB). Si vas a salir de todos modos (vuelta a casa, viaje), hazlo antes del último día: la siguiente entrada abre un reloj nuevo." },
    { title: "El TM30 lo hace quien te aloja, pero el problema es tuyo", body: "Hotel o casero deben comunicar tu dirección a Inmigración. En alquileres particulares se olvida, y te lo piden al hacer la prórroga o el aviso de 90 días. Pide el resguardo al firmar el alquiler." },
    { title: "Workcation no es permiso de trabajo en Tailandia", body: "El DTV cubre trabajar en remoto para empleadores o clientes de fuera. Un cliente tailandés o trabajar en un negocio local exige permiso de trabajo. Escríbelo en tu carta: «ningún pagador en Tailandia»." },
  ],
};
