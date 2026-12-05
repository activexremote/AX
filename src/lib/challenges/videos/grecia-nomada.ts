import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 81 · Grecia: visado de nómada digital y la rebaja del 50 % del
//  impuesto durante 7 años (art. 5C). Línea GLOBAL (visados y residencia).
//
//  Caso de EJEMPLO, inventado: Valeria Ríos, investigación UX freelance,
//  nacionalidad mexicana, vive en Madrid con autorización de residencia y
//  trabaja para dos clientes de fuera de Grecia (Cobalto Labs Inc. y Norte
//  Studio GmbH, empresas ficticias). Quiere vivir en Atenas desde el 1 de
//  marzo de 2027. Las mismas cifras están en los descargables
//  (scripts/challenges/grecia-nomada/build.py).
//
//  Datos comprobados el 4 de diciembre de 2026 en fuentes oficiales (ver
//  FUENTES): Ley 5038/2023 (Código de Migración), art. 68 (visado de nómada
//  digital, 3.500 € netos/mes, +20 % cónyuge, +15 % por hijo, tasa 75 €,
//  respuesta del consulado en 10 días, permiso I.8 de 2 años) y art. 171
//  (tasa I.8: 1.000 €, versión de 2023); decisión ministerial 225679/2024
//  (ΦΕΚ Β' 5223, 17-9-2024: 3.500 €/mes, ingresos netos); AADE (art. 5C:
//  exención del 50 % durante 7 años de rentas del trabajo para entidad griega
//  o establecimiento permanente en Grecia, o de actividad empresarial
//  individual en Grecia; art. 5A: 100.000 €/año; art. 5B: 7 %). La escala
//  del IRPF griego de 2026 (ley 5246/2025) se usa como estimación: confírmala.
//  Es información general: no es asesoramiento.
// ══════════════════════════════════════════════════════════

/** El caso, inventado. */
export const CASO = {
  nombre: "Valeria Ríos",
  rol: "Investigación UX freelance",
  nacionalidad: "Mexicana",
  base: "Madrid",
  destino: "Atenas",
  netoMes: 4100,
  beneficioAnual: 52000,
  llegada: "01/03/2027",
  diasGR: 306,
};

export const NOMADA = {
  umbral: 3500,
  conyuge: 20,
  hijo: 15,
  tasaVisado: 75,
  tasaI8: 1000,
  respuestaDias: 10,
};

/** Escala del IRPF griego 2026 (ley 5246/2025, estimación: confírmala). [desde, hasta, tipo %] */
export const ESCALA: readonly (readonly [number, number | null, number])[] = [
  [0, 10000, 9],
  [10000, 20000, 20],
  [20000, 30000, 26],
  [30000, 40000, 34],
  [40000, 60000, 39],
  [60000, null, 44],
];

export function impuestoGR(base: number): number {
  let t = 0;
  for (const [a, b, r] of ESCALA) {
    if (base > a) t += ((b === null ? base : Math.min(base, b)) - a) * (r / 100);
  }
  return Math.round(t);
}

export const CALCULO = {
  base: 52000,
  sin5C: impuestoGR(52000), // 13.580 €
  con5C: impuestoGR(26000), // 4.460 €
};

export const DOCS = [
  { k: "Formulario y pasaporte", v: "Solicitud de visado nacional (tipo D), pasaporte en vigor y fotos.", nuevo: false },
  { k: "Declaración responsable", v: "Que vas a trabajar en remoto y no para empleadores con sede en Grecia (art. 68.2.a).", nuevo: true },
  { k: "Contratos", v: "Contrato con empleador de fuera, o contratos con tus clientes de fuera, o datos de tu empresa de fuera.", nuevo: false },
  { k: "Ingresos", v: "3.500 € netos/mes o más (+20 % cónyuge, +15 % por hijo): contratos, facturas y extractos.", nuevo: false },
  { k: "Seguro y antecedentes", v: "Seguro médico que cubra Grecia y los documentos generales del visado: pide la lista al consulado.", nuevo: false },
  { k: "Tasa", v: "75 € de visado nacional.", nuevo: false },
] as const;

export const CALENDARIO = [
  { f: "07/12/2026", k: "Decide", t: "Supuestos, umbral y 5C en la hoja." },
  { f: "11/01/2027", k: "Consulado", t: "Solicitud del visado en el consulado griego (en persona, correo electrónico o certificado)." },
  { f: "21/01/2027", k: "Respuesta", t: "El consulado debe responder en 10 días (art. 68.2)." },
  { f: "01/03/2027", k: "Llegada", t: "Entrada en Grecia con el visado nacional (válido hasta 12 meses)." },
  { f: "15/03/2027", k: "AFM y AMKA", t: "Número fiscal (AADE) y número de seguridad social (AMKA)." },
  { f: "01/04/2027", k: "5C", t: "Si encajas: solicitud del régimen 5C en myAADE (plazo: confírmalo)." },
  { f: "01/11/2027", k: "Permiso I.8", t: "Pide el permiso de 2 años antes de que caduque el visado." },
  { f: "30/06/2028", k: "Hacienda GR", t: "Declaración griega de 2027 (plazo habitual: confírmalo en AADE)." },
] as const;

export const FUENTES = [
  ["Ley 5038/2023, Código de Migración (art. 68 y 171)", "https://ypergasias.gov.gr/wp-content/uploads/2024/05/FEK_2023-04-01_A-81_N-5038.pdf"],
  ["Decisión 225679/2024 · medios de vida (ΦΕΚ Β' 5223)", "https://migration.gov.gr/wp-content/uploads/2024/10/3_%CE%9A%CE%A5%CE%91-%CE%95%CF%80%CE%B1%CF%81%CE%BA%CF%8E%CE%BD-%CF%80%CF%8C%CF%81%CF%89%CE%BD.pdf"],
  ["Ministerio de Exteriores · trabajar en Grecia como nómada digital", "https://www.mfa.gr/services/working-in-greece-as-a-digital-nomad/"],
  ["Ministerio de Migración y Asilo", "https://migration.gov.gr/"],
  ["AADE · incentivos para nuevos residentes fiscales (5A, 5B, 5C)", "https://www.aade.gr/omogeneis-katoikoi-exoterikoy/eisodima/forologika-kinitra-proselkysis-neon-forologikon-katoikon"],
  ["AADE · preguntas frecuentes 5C", "https://aade.gr/sites/default/files/2025-10/FAQS_5G_KFE.pdf"],
  ["AADE · incentivos fiscales (nov. 2025, inglés)", "https://www.aade.gr/sites/default/files/2025-11/forologika_kinitra_ENG.pdf"],
  ["myAADE", "https://www.aade.gr/myaade"],
  ["AMKA (servicio oficial)", "https://www.amka.gr/"],
  ["Convenios de doble imposición de España (Grecia incluida)", "https://www.hacienda.gob.es/es-ES/Normativa%20y%20doctrina/Normativa/CDI/Paginas/CDI.aspx"],
  ["Ley del IRPF (art. 8 y 9)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"],
] as const;

export const DECLARACION = `ΥΠΕΥΘΥΝΗ ΔΗΛΩΣΗ / DECLARACIÓN RESPONSABLE (modelo, art. 68.2.a Ley 5038/2023)

Yo, [nombre y apellidos], nacionalidad [mexicana], pasaporte [número], declaro que:
1. Tengo intención de residir en Grecia con visado nacional de nómada digital para trabajar en remoto mediante tecnologías de la información.
2. No prestaré trabajo, servicios ni obras de ningún modo a empleadores con sede en Grecia.
3. Mis clientes / mi empleador están establecidos fuera de Grecia: [Cobalto Labs Inc. (EE. UU.)], [Norte Studio GmbH (Alemania)].
4. Mis ingresos netos son de [4.100] € al mes (documentados con contratos, facturas y extractos).

[Lugar, fecha, firma]

(Modelo genérico: el consulado puede exigir su propio formulario o firma legalizada. No es un documento oficial.)`;

export const PROMPT_ASESOR = `Actúa como mi preparador para dos consultas: una con una asesoría fiscal colegiada en España y otra con un despacho fiscal o de extranjería en Grecia. No me des asesoramiento: ayúdame a preparar las preguntas y los documentos.

MI SITUACIÓN
- Nacionalidad: [mexicana]. Residencia actual: [Madrid, autorización temporal].
- Trabajo: [freelance] para clientes de fuera de Grecia: [EE. UU., Alemania]. Ingresos netos: [4.100 €/mes]. Beneficio anual previsto: [52.000 €].
- Plan: visado de nómada digital (art. 68 Ley 5038/2023) y vivir en [Atenas] desde [01/03/2027]. Días en Grecia en 2027: [306].
- No he sido residente fiscal en Grecia en los últimos [6] años.

PIDO
1. Diez preguntas para Grecia, ordenadas por riesgo: si puedo acogerme al art. 5C con mi forma de trabajo (empleo en entidad griega o establecimiento permanente, o actividad empresarial individual en Grecia), si darme de alta como autónoma en Grecia choca con el visado de nómada, plazo y documentos de la solicitud 5C, cotizaciones a EFKA, AFM y AMKA, y el permiso I.8.
2. Diez preguntas para España: cuándo dejo de ser residente fiscal (art. 9 LIRPF), modelo 030, convenio España–Grecia, qué pasa con mi autorización de residencia española si paso más tiempo fuera.
3. La lista de documentos para cada consulta.
Responde en español de España. No inventes cifras ni plazos; si dependen de la norma vigente, dilo y dime dónde comprobarlo.`;

export const SUPUESTOS_TEMPLATE = `Nacionalidad (UE / no UE) y país de residencia actual:
Forma de trabajo (empleo con empresa de fuera / freelance con clientes de fuera / empresa propia de fuera):
Ingresos netos al mes (€) y familia que te acompaña (cónyuge, hijos):
¿Fuiste residente fiscal en Grecia en los últimos 6 años? (años):
Fecha de llegada prevista y ciudad:
Beneficio o salario anual previsto en Grecia (€):`;

export const GRECIA_TEMPLATE = `# Plan Grecia nómada + 5C (45 MIN CHALLENGE · GLOBAL)

Caso de EJEMPLO inventado: Valeria Ríos (investigación UX freelance, nacionalidad mexicana, Madrid → Atenas desde el 01/03/2027; clientes ficticios fuera de Grecia).
Información general comprobada el 4 de diciembre de 2026. No es asesoramiento: confírmalo con el consulado y con asesorías de los dos países.
Archivos: costes-plazos-grecia.xlsx, guia-senior-grecia-nomada.docx, documentos-modelo-grecia.zip, calendario-obligaciones-grecia.ics, calendario-obligaciones-grecia.csv y prompts-asesores-grecia.md.

## 1. Tus supuestos
${SUPUESTOS_TEMPLATE}

## 2. El visado y el permiso
| Dato | Valor | Fuente |
|---|---|---|
| Para quién | Nacionales de fuera de la UE que trabajan en remoto para empleadores o clientes de fuera de Grecia | Ley 5038/2023, art. 68 |
| Ingresos | 3.500 € netos al mes; +20 % cónyuge, +15 % por hijo | Art. 68 · decisión 225679/2024 |
| Visado | Nacional, hasta 12 meses · tasa 75 € · el consulado responde en 10 días | Art. 68 |
| Permiso | I.8, 2 años, se pide antes de que caduque el visado · tasa 1.000 € (art. 171, versión de 2023: confírmala) | Art. 68.4 · art. 171 |
| Prohibido | Trabajar para empleadores con sede en Grecia | Art. 68.2.a |

## 3. Documentos
${DOCS.map((d) => `- [ ] ${d.k}: ${d.v}`).join("\n")}

## 4. El régimen 5C (AADE)
- Exención del 50 % del impuesto sobre la renta durante 7 años para rentas del trabajo prestado en Grecia a una entidad griega o a un establecimiento permanente de empresa extranjera, o de una actividad empresarial individual en Grecia.
- No haber sido residente fiscal en Grecia 5 de los 6 años anteriores y trasladar la residencia desde un país de la UE/EEE o con acuerdo de cooperación administrativa.
- Empleo remoto para empresa de fuera sin establecimiento en Grecia: por la letra de la norma, no encaja.
- Actividad individual en Grecia con visado de nómada: zona gris. Pide criterio por escrito antes de contar con ello.
- Caso Valeria (estimación con la escala 2026: confírmala): 52.000 € → ${CALCULO.sin5C.toLocaleString("es-ES")} € sin 5C, ${CALCULO.con5C.toLocaleString("es-ES")} € con 5C. Cotizaciones aparte.

## 5. Alternativas fiscales
- Art. 5A: 100.000 € al año por la renta de fuente extranjera, 15 años (+20.000 € por familiar), con inversión exigida.
- Art. 5B: 7 % sobre la renta extranjera de pensionistas, 15 años.

## 6. Calendario
${CALENDARIO.map((c) => `- [ ] ${c.f} · ${c.k}: ${c.t}`).join("\n")}

## Declaración responsable (modelo)
${DECLARACION}

## Prompt para preparar las asesorías
${PROMPT_ASESOR}
`;

export const VIDEO: VideoScript = {
  slug: "grecia-nomada",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy preparas el visado de nómada digital de Grecia y miras, con lupa, si te toca la rebaja del 50 %."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. La carpeta del visado lista para el consulado, con el umbral comprobado."],
        [5500, "Los trámites de llegada en orden: AFM, AMKA y el permiso de dos años."],
        [11000, "Una respuesta clara sobre el régimen 5C: si encajas, cuánto ahorras, y si no, por qué."],
        [16000, "Y el calendario y los costes del primer año y de los siguientes."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor opción entre tres."],
        [4000, "Para el visado: el consulado griego, directo. Un abogado solo si tu caso se complica."],
        [9500, "Para el número fiscal y el 5C: myAADE, la sede de la Hacienda griega."],
        [14500, "Para la salud: Genki o SafetyWing, o una póliza que el consulado acepte."],
        [19000, "Y si el 5C pasa por un empleo en Grecia: un Employer of Record como Deel."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Nuestro caso es inventado: Valeria Ríos, investigación UX freelance, en Madrid."],
        [5000, "Nacionalidad mexicana. Dos clientes de fuera de Grecia. Cuatro mil cien euros netos al mes."],
        [10500, "Quiere vivir en Atenas desde el uno de marzo de 2027."],
        [15000, "Todo es información general, comprobada en fuentes oficiales. Para tu caso, consulta a un profesional."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre cinco pestañas."],
        [3000, "La ficha de nómada digital del Ministerio de Exteriores griego."],
        [6500, "La ley 5038 de 2023, artículo sesenta y ocho. Es corta y es la que manda."],
        [11000, "La web de la sección consular que te corresponde, para pedir su lista y su cita."],
        [15000, "Y la página de la AADE sobre incentivos para nuevos residentes."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit tiene seis archivos."],
        [3500, "La hoja de costes y plazos: umbral, costes, cronograma, días, cálculo del 5C y comparativa."],
        [9000, "La guía senior, los documentos modelo, el calendario en ics y csv, y los prompts."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "supuestos",
      captions: [
        [0, "Pestaña Supuestos. Lo amarillo es tuyo."],
        [4500, "Nacionalidad mexicana. Viaja sola: sin cónyuge ni hijos."],
        [9500, "Ingresos netos: cuatro mil cien euros al mes."],
        [14000, "La hoja calcula su umbral: tres mil quinientos. Margen: diecisiete por ciento."],
        [19000, "Te toca: pon tus datos. Si vas con familia, el umbral sube solo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "quien",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La primera pregunta: ¿tienes pasaporte de la Unión Europea?"],
        [4500, "Si lo tienes, no necesitas este visado. Vas por libre circulación y te registras a los tres meses."],
        [10500, "Si no lo tienes, como Valeria, este es tu camino: visado nacional de nómada digital."],
        [16000, "Y una condición que manda en todo lo demás: trabajas para empleadores o clientes de fuera de Grecia."],
      ],
    },
    {
      id: "requisitos",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Artículo sesenta y ocho de la ley 5038. Los requisitos, sin adornos."],
        [5000, "Tres mil quinientos euros al mes. Netos, después de impuestos en el país donde trabajas."],
        [11000, "Veinte por ciento más por cónyuge o pareja, y quince por ciento por cada hijo."],
        [16000, "Y una declaración responsable: no trabajarás para ningún empleador con sede en Grecia."],
        [21000, "Truco: si eres freelance, acredítalo con facturas y extractos, no solo con contratos."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "documentos",
      captions: [
        [0, "La carpeta. Seis piezas."],
        [3500, "Formulario, pasaporte y fotos. La declaración responsable, firmada."],
        [8500, "Los contratos con tus clientes de fuera, o los datos de tu empresa de fuera."],
        [13500, "La prueba de ingresos: contratos, facturas y doce meses de extractos."],
        [18500, "Seguro médico que cubra Grecia y los documentos generales que pida el consulado."],
        [22500, "Te toca: reúne tu carpeta con el checklist del kit."],
      ],
    },
    {
      id: "consulado",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La solicitud. La ley permite presentarla en persona, por correo electrónico o por correo certificado."],
        [6000, "El consulado tiene que responder en diez días y resolver en una sola visita."],
        [11500, "La tasa es de setenta y cinco euros."],
        [15500, "El visado dura hasta doce meses. Pide la cita con margen: los diez días cuentan desde tu solicitud completa."],
        [20500, "Truco: lleva todo traducido al inglés o al griego si el consulado lo pide. Pregúntalo por escrito antes."],
      ],
    },
    {
      id: "llegada",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "tramites",
      captions: [
        [0, "Ya en Grecia. Primero, el AFM, tu número fiscal, en la AADE."],
        [5000, "Sin AFM no hay alquiler a tu nombre, ni cuenta bancaria, ni régimen 5C."],
        [10000, "Después, el AMKA, tu número de seguridad social, para la sanidad y casi cualquier trámite."],
        [15500, "Alquiler con contrato registrado y cuenta en un banco griego."],
        [20500, "Te toca: ordena tus trámites de llegada en el cronograma."],
      ],
    },
    {
      id: "permiso",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El visado es la entrada. Para quedarte, el permiso de residencia I punto ocho."],
        [5000, "Dura dos años. Se pide en la Administración Descentralizada de donde vivas."],
        [10000, "Y se pide antes de que caduque el visado. Es la fecha que no puedes perder."],
        [15000, "La tasa que fija la ley es de mil euros. Confírmala el día que pagues."],
        [19500, "Truco: pídelo en cuanto tengas AFM y alquiler. No esperes al último mes."],
      ],
    },
    {
      id: "residencia",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Impuestos. En Grecia eres residente fiscal con más de ciento ochenta y tres días en el año."],
        [5500, "Valeria pasa trescientos seis días en 2027. Es residente en Grecia."],
        [10500, "En España, revisa con tu asesoría el núcleo de intereses y el modelo cero treinta."],
        [15500, "Si dos países te reclaman, desempata el convenio España–Grecia."],
        [19500, "Y ojo: tu autorización de residencia española puede verse afectada si pasas mucho tiempo fuera. Confírmalo."],
      ],
    },
    {
      id: "regla-5c",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El régimen 5C. La rebaja es real: cincuenta por ciento del impuesto durante siete años."],
        [5500, "Condición uno: no haber sido residente fiscal en Grecia cinco de los seis años anteriores."],
        [11000, "Condición dos: venir de un país de la Unión, del Espacio Económico Europeo o con acuerdo de cooperación."],
        [16000, "Condición tres, la que nadie lee: el trabajo se presta en Grecia a una entidad griega o a un establecimiento permanente allí."],
        [22000, "O una actividad empresarial individual en Grecia."],
      ],
    },
    {
      id: "arbol-5c",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "5c",
      captions: [
        [0, "Ahora, el árbol. ¿Encajas o no?"],
        [3500, "Empleo remoto para una empresa de fuera sin presencia en Grecia: por la letra de la norma, no encaja."],
        [9500, "Empleo con una entidad griega o mediante un Employer of Record en Grecia: encaja. Pero el visado de nómada lo prohíbe."],
        [16000, "Freelance dado de alta en Grecia: la AADE habla de actividad individual. Con visado de nómada, es zona gris."],
        [22000, "Valeria pedirá criterio por escrito antes de contar con la rebaja. Te toca: recorre tu árbol."],
      ],
    },
    {
      id: "calculo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pestaña 5C. Cuánto vale, si encajas."],
        [4000, "Beneficio de cincuenta y dos mil euros. Con la escala griega de 2026, unos trece mil quinientos ochenta de impuesto."],
        [10500, "Con el 5C, tributa la mitad: unos cuatro mil cuatrocientos sesenta."],
        [15500, "Unos nueve mil euros al año, siete años. Por eso merece una consulta de pago."],
        [20000, "La escala es una estimación: confírmala en la AADE. Y las cotizaciones van aparte."],
      ],
    },
    {
      id: "flat-tax",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Las otras dos vías griegas, para que no te las vendan mal."],
        [4000, "Artículo 5A: cien mil euros al año por toda tu renta extranjera, quince años. Con inversión exigida."],
        [10500, "Artículo 5B: siete por ciento para pensionistas que traen su pensión de fuera."],
        [15500, "Para una nómada con cincuenta mil euros, ninguna de las dos tiene sentido. El 5C, sí, si encajas."],
      ],
    },
    {
      id: "comparativa",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "comparativa",
      captions: [
        [0, "Pestaña Comparativa. Grecia frente a sus vecinos."],
        [4000, "Portugal pide tres mil seiscientos ochenta al mes. Croacia, tres mil seiscientos veintidós con cincuenta."],
        [10000, "España, desde dentro, treinta y cuatro mil ciento ochenta y ocho al año."],
        [14500, "Pesos y puntuaciones: legal, fiscal, coste, trámite y vida."],
        [19000, "Para Valeria gana Grecia, con o sin 5C. Te toca: pon tus pesos."],
      ],
    },
    {
      id: "costes",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "costes",
      captions: [
        [0, "Pestaña Costes. Año uno: visado, setenta y cinco. Permiso, mil."],
        [5000, "Traducciones, seguro y asesorías: los pones tú con tus presupuestos."],
        [10000, "Años siguientes: impuesto, seguro, contable y la renovación del permiso."],
        [15000, "Te toca: completa tus costes y mira el total."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Contar los tres mil quinientos en bruto. Arreglo: netos, después de impuestos."],
        [8500, "Dejar el permiso para el último mes. Arreglo: pídelo en cuanto tengas AFM y alquiler."],
        [13500, "Dar por hecho el 5C con un empleo de fuera. Arreglo: el árbol y criterio por escrito."],
        [19000, "Y aceptar un cliente griego. Arreglo: el visado lo prohíbe. Para eso, otro permiso."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "Dos consultas, una en cada país. Llega con las preguntas."],
        [4500, "El prompt del kit las prepara: 5C, alta como autónoma, cotizaciones, permiso y residencia en España."],
        [11000, "Lleva contratos, facturas, extractos y tu árbol del 5C impreso."],
        [16000, "Te toca: genera tus preguntas y reserva las dos consultas."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Carpeta del visado completa y umbral con margen."],
        [5000, "Trámites de llegada en orden y la fecha del permiso en el calendario."],
        [9500, "Tu árbol del 5C con su respuesta, y la pregunta escrita si es zona gris."],
        [14000, "Y los costes del primer año y los siguientes."],
        [18000, "Te toca: repasa la lista."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: visado preparado, permiso en el calendario y el 5C mirado con lupa."],
        [5500, "Te llevas la hoja, la guía, los modelos, el calendario y los prompts."],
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
        "Abre costes-plazos-grecia.xlsx (en Google Sheets: Archivo › Importar › Subir) › pestaña Supuestos.",
        "Rellena lo amarillo: nacionalidad, forma de trabajo, ingresos netos al mes, cónyuge e hijos, años de residencia griega y fecha de llegada.",
        "Mira «Tu umbral» y «Margen». Si el margen es menor del 10 %, refuerza la prueba de ingresos antes de pedir.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: SUPUESTOS_TEMPLATE },
    },
    {
      id: "documentos",
      title: "Reúne la carpeta del visado",
      minutes: 6,
      steps: [
        "Abre documentos-modelo-grecia.zip › 01-checklist-documentos.md y ve marcando.",
        "Escribe al consulado griego que te corresponda y pide su lista de documentos generales y si exigen traducción (correo modelo en el zip).",
        "Adapta y firma la declaración responsable (botón de abajo).",
        "Reúne contratos con tus clientes de fuera, facturas y 12 meses de extractos donde se vean los cobros.",
        "Cotiza un seguro médico que cubra Grecia y guarda la póliza en PDF.",
      ],
      copy: { label: "Copiar declaración responsable (modelo)", text: DECLARACION },
      files: ["documentos-modelo-grecia.zip"],
      links: [
        { label: "Ministerio de Exteriores · nómada digital", url: "https://www.mfa.gr/services/working-in-greece-as-a-digital-nomad/" },
        { label: "Ley 5038/2023 (art. 68)", url: "https://ypergasias.gov.gr/wp-content/uploads/2024/05/FEK_2023-04-01_A-81_N-5038.pdf" },
      ],
    },
    {
      id: "tramites",
      title: "Ordena los trámites de llegada",
      minutes: 4,
      steps: [
        "Pestaña Cronograma: pon tu fecha de llegada en Supuestos y mira cómo se fechan AFM, AMKA, alquiler, banco y permiso I.8.",
        "Decide si harás el AFM tú en la AADE o con un contable con poder (pide presupuesto cerrado).",
        "Apunta la fecha de caducidad de tu visado: el permiso I.8 se pide ANTES.",
        "Importa calendario-obligaciones-grecia.ics en tu agenda y cambia las fechas por las tuyas.",
      ],
      files: ["calendario-obligaciones-grecia.ics", "calendario-obligaciones-grecia.csv"],
      links: [{ label: "myAADE", url: "https://www.aade.gr/myaade" }],
    },
    {
      id: "5c",
      title: "Recorre tu árbol del 5C",
      minutes: 5,
      steps: [
        "Pestaña 5C: responde las preguntas del árbol (años de residencia en Grecia, país de procedencia, forma de trabajo).",
        "Si eres empleada de una empresa de fuera sin presencia en Grecia, la hoja marca «No encaja»: es la letra de la norma.",
        "Si eres freelance y piensas darte de alta en Grecia, la hoja marca «Zona gris»: redacta la pregunta para la AADE o tu despacho.",
        "Mira el cálculo con y sin 5C (escala de 2026 como estimación) y apunta la diferencia.",
      ],
      links: [{ label: "AADE · incentivos para nuevos residentes", url: "https://www.aade.gr/omogeneis-katoikoi-exoterikoy/eisodima/forologika-kinitra-proselkysis-neon-forologikon-katoikon" }],
    },
    {
      id: "comparativa",
      title: "Compara con las alternativas",
      minutes: 4,
      steps: [
        "Pestaña Comparativa: reparte 100 puntos entre los cinco criterios.",
        "Puntúa de 1 a 5 Grecia, Portugal, Croacia y España con tu juicio.",
        "Comprueba el umbral de cada país en su fuente oficial (columna Fuente) antes de decidir.",
      ],
    },
    {
      id: "costes",
      title: "Cierra los costes",
      minutes: 4,
      steps: [
        "Pestaña Costes: pon tus presupuestos de traducciones, seguro, contable y despacho.",
        "Revisa el total del año 1 y el de cada año siguiente.",
        "Si el 5C es zona gris en tu caso, mira la fila de impuesto sin 5C: planifica con esa.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara las dos asesorías",
      minutes: 3,
      steps: [
        "Copia el prompt de abajo en tu asistente de IA con tus datos y revisa las preguntas.",
        "Reserva una consulta con una asesoría colegiada en España y otra con un despacho fiscal o de extranjería en Grecia.",
        "Lleva guia-senior-grecia-nomada.docx y tu árbol del 5C impreso.",
      ],
      copy: { label: "Copiar prompt para las asesorías", text: PROMPT_ASESOR },
      files: ["prompts-asesores-grecia.md", "guia-senior-grecia-nomada.docx"],
    },
    {
      id: "lanza",
      title: "Revisa tu plan",
      minutes: 2,
      steps: [
        "Carpeta del visado completa y cita o envío al consulado en el calendario.",
        "Trámites de llegada y fecha límite del permiso I.8 en tu agenda.",
        "Respuesta del 5C (encaja, no encaja o pregunta escrita enviada) y costes cerrados.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan Grecia: visado de nómada, permiso I.8 y régimen 5C",
  template: GRECIA_TEMPLATE,
  filename: "plan-grecia-nomada.md",
  checklist: [
    { key: "via", label: "Vía correcta", detail: "Con pasaporte UE, libre circulación y registro; sin él, visado nacional de nómada digital (art. 68 Ley 5038/2023)." },
    { key: "umbral", label: "Umbral con margen", detail: "3.500 € netos/mes (+20 % cónyuge, +15 % por hijo), acreditados con contratos, facturas y extractos." },
    { key: "declaracion", label: "Declaración responsable", detail: "Firmada: no trabajarás para empleadores con sede en Grecia." },
    { key: "carpeta", label: "Carpeta completa", detail: "Lista del consulado pedida por escrito, seguro que cubre Grecia y traducciones si las exigen." },
    { key: "solicitud", label: "Solicitud enviada", detail: "En persona, por correo electrónico o certificado; tasa de 75 €; respuesta en 10 días." },
    { key: "llegada", label: "AFM y AMKA", detail: "Número fiscal y de seguridad social en las primeras semanas; alquiler y banco." },
    { key: "permiso", label: "Permiso I.8 a tiempo", detail: "Pedido antes de que caduque el visado; tasa de la ley confirmada." },
    { key: "residencia", label: "Residencia fiscal", detail: "Días en Grecia (más de 183) y salida de España revisada: 030, convenio y tu autorización española." },
    { key: "5c", label: "Árbol del 5C", detail: "Encaja, no encaja o zona gris con pregunta escrita; ahorro estimado con la escala confirmada." },
    { key: "asesorias", label: "Dos asesorías", detail: "España y Grecia, con las preguntas del prompt y tus documentos." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Visado de nómada preparado para el consulado, llegada y permiso I.8 en el calendario y el régimen 5C resuelto: encajas, no, o pregunta escrita.",
  template: "Hoja de costes y plazos .xlsx con cálculo del 5C, guía senior con fuentes, documentos modelo, calendario .ics/.csv, comparativa ponderada y prompts.",
  checklist: "Vía, umbral, declaración responsable, carpeta, solicitud, AFM y AMKA, permiso I.8, residencia fiscal, árbol del 5C y asesorías.",
};

const UTM = "utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion";

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Pedir el visado de nómada digital",
      pick: {
        name: "Consulado de Grecia (Ministerio de Exteriores)",
        signup: "https://www.mfa.gr/services/working-in-greece-as-a-digital-nomad/",
        why: "La ficha oficial del visado y el acceso a la red consular: la solicitud se presenta en el consulado que te corresponde.",
        plan: "Tasa del visado nacional: 75 € (ley 5038/2023, art. 68).",
      },
      reason: "La ley obliga al consulado a responder en 10 días y a resolver en una sola visita, y deja presentar por correo electrónico o certificado: no necesitas intermediario para un caso limpio. Un despacho griego compensa si tu caso tiene familia, ingresos irregulares o un rechazo previo; pide precio cerrado por escrito.",
      alternatives: [
        {
          name: "Ministerio de Migración y Asilo (permiso I.8)",
          signup: "https://migration.gov.gr/",
          why: "Información oficial del permiso de residencia de 2 años que pides ya en Grecia.",
          plan: "Tasa del permiso I.8: 1.000 € según el art. 171 (versión de 2023): confírmala.",
        },
        {
          name: "Despacho de extranjería en Grecia",
          signup: "https://www.dsa.gr/",
          why: "Para casos complejos: busca un abogado colegiado en el Colegio de Abogados de Atenas.",
          plan: "Presupuesto: pide precio cerrado por escrito antes de contratar.",
        },
      ],
    },
    {
      job: "AFM y régimen 5C",
      pick: {
        name: "myAADE (Hacienda griega)",
        signup: "https://www.aade.gr/myaade",
        why: "La sede de la AADE: registro fiscal, solicitudes de los regímenes 5A, 5B y 5C y declaraciones.",
        plan: "Gratis.",
      },
      reason: "El 5C se pide a la AADE y su página de incentivos es la fuente que manda. Un contable griego (λογιστής) te ahorra tiempo con el AFM y el alta de actividad, pero no cambia los requisitos: lleva tu árbol del 5C resuelto.",
      alternatives: [
        {
          name: "AADE · incentivos para nuevos residentes",
          signup: "https://www.aade.gr/omogeneis-katoikoi-exoterikoy/eisodima/forologika-kinitra-proselkysis-neon-forologikon-katoikon",
          why: "Requisitos y preguntas frecuentes de los arts. 5A, 5B y 5C.",
          plan: "Gratis.",
        },
        {
          name: "AMKA (servicio oficial)",
          signup: "https://www.amka.gr/",
          why: "Tu número de seguridad social griego: sanidad y trámites.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Seguro de salud para el visado y la vida allí",
      pick: {
        name: "Genki Traveler",
        signup: "https://consultation.genki.world/",
        why: "Seguro de salud por meses para estancias de hasta 12 meses, con precio en euros y alta en línea.",
        plan: "Desde 52,50 €/mes según edad y franquicia (precio publicado). Aseguradora: Squarelife Insurance AG.",
      },
      reason: "Necesitas una póliza que cubra Grecia para el visado: pregunta al consulado si aceptan un seguro de viaje-salud como Genki o SafetyWing o si exigen otra cobertura antes de contratar. Para el permiso de 2 años, compara con Genki Native.",
      alternatives: [
        {
          name: "SafetyWing Nomad Insurance Essential",
          signup: "https://safetywing.com/nomad-insurance",
          why: "Suscripción cada 4 semanas, flexible si aún no sabes cuánto te quedas.",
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
      job: "Si el 5C pasa por un empleo en Grecia",
      pick: {
        name: "Deel (Employer of Record)",
        signup: `https://www.deel.com/employer-of-record/?${UTM}`,
        why: "Tu empresa te contrata en Grecia a través de la entidad local de Deel: contrato, nómina y cotizaciones griegas.",
        plan: "Lo contrata la empresa: presupuesto de su equipo comercial.",
      },
      reason: "El 5C de empleo exige trabajar para una entidad griega o un establecimiento permanente en Grecia: un EOR con entidad local es la vía limpia si tu empresa quiere. Pero el visado de nómada prohíbe trabajar para empleadores con sede en Grecia: esta ruta es para pasaporte UE o con otro permiso de trabajo. Remote y Oyster hacen lo mismo; compara dos presupuestos.",
      alternatives: [
        {
          name: "Remote",
          signup: "https://remote.com/employer-of-record",
          why: "EOR con entidades propias en muchos países y guías de empleo por país.",
          plan: "Lo contrata la empresa: precio según país en su web.",
        },
        {
          name: "Oyster",
          signup: "https://www.oysterhr.com/employer-of-record",
          why: "EOR y contratación de contractors, con fichas de coste y normativa por país.",
          plan: "Lo contrata la empresa: precio según país en su web.",
        },
      ],
    },
  ],
  files: [
    { file: "costes-plazos-grecia.xlsx", label: "Hoja de costes, plazos y cálculo del 5C", description: "Diez pestañas: Instrucciones, Supuestos (umbral con familia y margen), Costes año 1 y siguientes, Cronograma día a día, Días (residencia fiscal), 5C (árbol y cálculo con y sin rebaja), Comparativa ponderada con Portugal, Croacia y España, Obligaciones, Preguntas y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-senior-grecia-nomada.docx", label: "Guía senior del visado, el permiso I.8 y el 5C", description: "Quién puede pedirlo, requisitos del art. 68, documentos, plazos, AFM y AMKA, permiso I.8, residencia fiscal, el 5C con sus condiciones y su zona gris, 5A y 5B, pros y contras, cuándo no te conviene y preguntas para el consulado y tus asesorías. Con fuentes oficiales." },
    { file: "documentos-modelo-grecia.zip", label: "Documentos modelo y checklist", description: "Checklist de documentación (traducciones, apostillas, copias), declaración responsable, carta de cliente, correo al consulado, poder para contable griego y pregunta escrita a la AADE sobre el 5C. Modelos que debe revisar un profesional." },
    { file: "calendario-obligaciones-grecia.ics", label: "Calendario de obligaciones (.ics)", description: "Solicitud, respuesta del consulado, llegada, AFM, AMKA, 5C, permiso I.8 y declaraciones. Impórtalo en Google Calendar u Outlook." },
    { file: "calendario-obligaciones-grecia.csv", label: "Calendario de obligaciones (.csv)", description: "Las mismas fechas en tabla, con país, responsable y fuente." },
    { file: "prompts-asesores-grecia.md", label: "Prompts para revisar documentos y preparar asesorías", description: "Cinco prompts: preguntas para las dos asesorías, revisión de la carpeta del visado, pregunta escrita sobre el 5C, prueba de ingresos y correo al consulado." },
  ],
  tricks: [
    { title: "Los 3.500 € son netos", body: "El art. 68 dice que, si los ingresos son de trabajo por cuenta ajena o servicios, el mínimo se refiere a ingresos netos después de impuestos en el país donde trabajas. Un bruto de 3.600 € no llega. Calcula tu neto real y deja margen." },
    { title: "El consulado tiene 10 días", body: "La ley obliga al consulado a responder en 10 días desde la solicitud y a cerrar el trámite en una sola visita, y permite presentar por correo electrónico o certificado. Si pasan los 10 días, escribe citando el art. 68.2 de la ley 5038/2023." },
    { title: "El 5C no es para el empleo remoto de fuera", body: "La AADE habla de trabajo prestado en Grecia a una entidad griega o a un establecimiento permanente de una empresa extranjera, o de actividad empresarial individual en Grecia. Una nómina de una empresa de EE. UU. sin presencia en Grecia no encaja por la letra de la norma." },
    { title: "Visado de nómada y EOR griego se excluyen", body: "La ruta limpia al 5C de empleo es un EOR con entidad en Grecia, pero el visado de nómada exige no trabajar para empleadores con sede en Grecia. Con pasaporte UE no hay conflicto; sin él, necesitas otro permiso de trabajo." },
    { title: "El permiso se pide antes de que caduque el visado", body: "El I.8 de 2 años se solicita en la Administración Descentralizada antes de que expire el visado. Pídelo en cuanto tengas AFM y alquiler: el error caro es esperar al último mes." },
    { title: "Pide criterio por escrito si eres freelance", body: "Darte de alta como autónoma en Grecia con visado de nómada para facturar a clientes de fuera es una zona gris para el 5C. Una pregunta escrita a la AADE o un informe de tu despacho antes de solicitarlo vale más que siete años de incertidumbre (modelo en el zip)." },
    { title: "El 5A cuesta 100.000 € al año", body: "La «flat tax» griega del art. 5A es un impuesto fijo de 100.000 € por toda la renta extranjera, 15 años, con inversión exigida. Tiene sentido para patrimonios grandes, no para una nómada: no dejes que te la vendan como «el régimen para expatriados»." },
    { title: "Tu residencia española también cuenta", body: "Si no eres de la UE y vives en España con autorización temporal, pasar meses fuera puede afectar a su renovación. Pregúntalo antes de irte: perderla te deja sin plan B." },
  ],
};
