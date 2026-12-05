import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 78 · Emiratos: visado de trabajo remoto de Dubái, golden visa y
//  certificado de residencia fiscal. Línea GLOBAL, versión PRO.
//
//  Caso de EJEMPLO, inventado: Carla Méndez, diseñadora UX con pasaporte
//  español, empleada en remoto por «Nordbeam B.V.» (empresa ficticia de
//  Ámsterdam), 66.000 € brutos al año. Se muda a Dubái el 1 de febrero de
//  2027. Compara cuatro vías (visado de trabajo remoto, visado de inversor con
//  su propia free zone, golden visa por inmueble y golden visa por talento),
//  elige el visado de trabajo remoto para el año 1 y saca el certificado de
//  residencia fiscal (TRC) que España le pedirá para acreditar que no reside
//  aquí.
//
//  Fuentes oficiales comprobadas el 4–5 dic. 2026: GDRFA Dubái (visado y
//  permiso de residencia de trabajo virtual, tasas y requisitos), u.ae
//  (golden visa), DLD (golden visa por inmueble), Cabinet Decision 85 de 2022
//  y Ministerial Decision 27 de 2023 (residencia fiscal en los EAU), tabla de
//  tasas de la FTA (TRC), BOE-A-2007-1343 (convenio España–EAU, art. 4), Ley
//  35/2006 (art. 9) y lista española de jurisdicciones no cooperativas (Orden
//  HFP/115/2023 modificada por la Orden HAC/649/2026).
//
//  Información general, no asesoramiento. Las cifras salen de scripts/
//  challenges/emiratos-residencia/build.py: si cambias una, cambia la otra.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "2026-12-04";

export const CASO = {
  nombre: "Carla Méndez",
  empresa: "Nordbeam B.V.",
  rol: "Diseñadora UX",
  bruto: 66000,
  llegada: "01/02/2027",
};

export const RUTAS = ["Visado de trabajo remoto", "Visado de inversor (tu free zone)", "Golden visa · inmueble", "Golden visa · talento"] as const;
export const RUTAS_CORTO = ["Remoto", "Inversor", "Golden inmueble", "Golden talento"] as const;

export const CRITERIA = [
  { k: "Coste del año 1", w: 20 },
  { k: "Requisitos que cumples hoy", w: 25 },
  { k: "Duración y estabilidad", w: 15 },
  { k: "Libertad para facturar en los EAU", w: 15 },
  { k: "Sirve para el certificado fiscal", w: 15 },
  { k: "Trámite y plazos", w: 10 },
] as const;

/** Notas 1–5 del caso inventado, [criterio][ruta]. Juicios del caso, no datos de mercado. */
export const SCORES: readonly (readonly number[])[] = [
  [5, 3, 1, 4],
  [5, 4, 1, 2],
  [2, 3, 5, 5],
  [2, 5, 4, 3],
  [4, 5, 5, 5],
  [5, 3, 3, 2],
];

export const SCENARIOS = {
  base: CRITERIA.map((c) => c.w as number),
  freelance: [15, 20, 15, 25, 15, 10],
  estabilidad: [10, 25, 30, 10, 15, 10],
} as const;

export function nota(ri: number, w: readonly number[] = SCENARIOS.base): number {
  return SCORES.reduce((a, row, ci) => a + row[ri] * w[ci], 0) / 100;
}

/** Tasas GDRFA publicadas (AED) del visado y del permiso de residencia de trabajo virtual. */
export const TASAS = {
  visado: 200,
  ivaVisado: 10,
  permiso: 200,
  conocimiento: 10,
  innovacion: 10,
  dentro: 500,
  envio: 20,
  trcSolicitud: 50,
  trcCertificado: 1000,
};
export const TOTAL_GDRFA = TASAS.visado + TASAS.ivaVisado + TASAS.permiso + TASAS.conocimiento + TASAS.innovacion + TASAS.dentro + TASAS.envio;

/** Hitos del contador de días del caso (año 2027). */
export const DIAS = {
  noventa: "16/05/2027",
  cientoOchentaYTres: "07/09/2027",
  espana2027: 79,
  eau2027: 282,
};

export const PERFIL_TEMPLATE = `Persona y pasaporte:
Trabajo (empleo o por cuenta propia) y empresa:
País de la empresa o de tus clientes:
Ingresos brutos al mes (y en USD):
Fecha de llegada a los Emiratos:
Emirato donde vivirás y tipo de vivienda:
Familia que viene contigo (y quién se queda en España):
Bienes e ingresos que mantienes en España:
¿Quieres facturar a clientes de los Emiratos?:
Horizonte (1 año, 3 años, indefinido):`;

export const PERFIL_EXAMPLE = `Persona: Carla Méndez (ficticia), pasaporte español
Trabajo: empleada, diseñadora UX en Nordbeam B.V. (ficticia, Ámsterdam)
Ingresos: 5.500 €/mes brutos (por encima de 3.500 USD)
Llegada: 01/02/2027 a Dubái
Vivienda: alquiler de 12 meses con Ejari
Familia: viene sola; sin cónyuge ni hijos en España
En España: cuenta bancaria y un fondo de inversión; sin vivienda en propiedad
Facturar en los EAU: no (por ahora)
Horizonte: 3 años`;

export const PROMPT_RUTAS = `Actúa como especialista en residencia en los Emiratos. No das asesoramiento legal ni fiscal.
Mi perfil: [pega tu perfil].
Compara para mí: visado de trabajo remoto (GDRFA o ICP), visado de inversor a través de mi propia sociedad de free zone,
golden visa por inmueble y golden visa por talento o profesión.
Para cada una: requisitos oficiales, documentos, tasas publicadas, duración, qué me permite (trabajar, facturar, patrocinar familia)
y si me sirve para pedir el certificado de residencia fiscal de los EAU.
Cita la página oficial (gdrfad.gov.ae, icp.gov.ae, u.ae, dubailand.gov.ae) de cada dato y marca (confírmalo) lo que no encuentres.`;

export const PROMPT_EMPLEADOR = `Redacta en inglés una carta de mi empleador para el visado de trabajo remoto de Dubái.
Empresa: [nombre, país, número de registro]. Empleada: [nombre, puesto, fecha de alta, tipo de contrato].
Debe decir: que trabajo en remoto para la empresa desde fuera de su país, que no presto servicios a empresas de los EAU,
mi salario bruto mensual y su moneda, y la duración prevista del contrato.
Firma: [nombre y cargo en RR. HH.], con sello y datos de contacto. Tono formal, una página.`;

export const PROMPT_TRC = `Prepara la lista de documentos y una carta de presentación en inglés para pedir el Tax Residency Certificate
de los EAU como persona física en EmaraTax.
Datos: llegada el [fecha], días en los EAU en los últimos 12 meses [n.º], permiso de residencia [tipo y caducidad],
vivienda [contrato y Ejari], empleo [empresa y país].
Indica qué prueba (183 días, o 90 días con permiso de residencia y vivienda permanente o empleo) acredito y con qué documento.
Pide el certificado para el periodo [01/01/AAAA–31/12/AAAA] y explica que es para presentarlo ante la Agencia Tributaria española.`;

export const PROMPT_ASESOR = `Prepara 20 preguntas para un asesor fiscal colegiado en España sobre mi salida a los Emiratos.
Caso: me voy el [fecha]; en España mantengo [bienes, cuentas, ingresos]; mi familia [dónde vive];
trabajo para [empresa y país]; tendré TRC de los EAU desde [fecha].
Agrúpalas en: residencia fiscal el año de salida y el siguiente (art. 9 LIRPF, ausencias esporádicas),
convenio España–EAU (art. 4: personas físicas no nacionales de los EAU), presunción por familia,
centro de intereses económicos, rentas que seguirán tributando en España como no residente,
qué hace mi empresa con la nómina y las retenciones, comunicaciones a la AEAT (modelo 030) y pruebas que guardar.
Ordénalas de más a menos riesgo.`;

export const FORMULAS = `Días!F6  =MAX(0,MIN(E6,$F$2)-MAX(D6,$E$2)+1)              → días de cada estancia dentro del año (E2:F2 = 1/1 y 31/12)
Días!C3  =SUMIF(C6:C40,"EAU",F6:F40)                      → días en los EAU en el año
Días!C4  =SUMIF(C6:C40,"España",F6:F40)                   → días en España en el año
Días!H6  =SUMIFS($F$6:F6,$C$6:C6,"EAU")                   → acumulado EAU
Días!I6  =IF(AND(C6="EAU",H6>=90,H6-F6<90),MAX(D6,$E$2)+(90-(H6-F6))-1,"")  → fecha en que llegas a 90 (J6, a 183)
Rutas!D12 =SUMPRODUCT($C$4:$C$9,D4:D9)/100                → nota ponderada de cada vía
Costes!C12 =SUM(C5:C11)                                   → tasas GDRFA del visado y el permiso
Costes!C20 =C12+SUM(C14:C19)                              → total conocido del año 1`;

export const TEMPLATE = `# Residencia en los Emiratos y certificado de residencia fiscal · 45 MIN CHALLENGE PRO

> Información general con fuentes oficiales comprobadas el 4 de diciembre de 2026. **No es
> asesoramiento legal ni fiscal.** El caso (Carla Méndez y Nordbeam B.V.) es inventado. Confírmalo con
> GDRFA o ICP, con la FTA y con un asesor fiscal colegiado en España.

Descargables: costes-plazos-residencia-eau.xlsx · guia-senior-residencia-eau.docx · documentos-modelo-residencia-eau.zip ·
calendario-residencia-eau.ics · calendario-residencia-eau.csv · prompts-residencia-eau.md

## 0. Lo que no hace un visado

- Un visado de los Emiratos **no te convierte en no residente en España**. España decide con sus reglas (art. 9 Ley 35/2006):
  más de 183 días en España, centro de intereses económicos aquí, o presunción si tu cónyuge no separado y tus hijos
  menores viven aquí. Las ausencias esporádicas cuentan como días en España **salvo que acredites tu residencia fiscal
  en otro país**: para eso sirve el certificado de residencia fiscal (TRC) de los EAU.
- **Convenio España–EAU** (BOE-A-2007-1343, art. 4.1.b): para los Emiratos, residente es la persona domiciliada allí **y
  nacional de los EAU**. Con pasaporte español no hay desempate del convenio: si España te considera residente, lo eres.
- **Lista española de jurisdicciones no cooperativas**: hoy los EAU no están (Orden HFP/115/2023, modificada por la
  Orden HAC/649/2026, en vigor el 28/06/2026). Revísala cada año.

## 1. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 2. Las cuatro vías (caso)

| Vía | Requisito clave (fuente oficial) | Duración | Tasas publicadas |
|---|---|---|---|
| Visado de trabajo remoto (Dubái) | Empleo o clientes fuera de los EAU e ingresos ≥ 3.500 USD/mes; seguro médico (gdrfad.gov.ae) | 1 año, renovable | Visado 200 + 5 % IVA; permiso 200 + 10 + 10 + 500 dentro del país + 20 envío (AED) |
| Visado de inversor con tu free zone | Licencia con cupo de visado (challenge 63) | Según la free zone | RAKEZ 14.000 AED/año con 1 visado |
| Golden visa por inmueble | Inmueble con valor de compra ≥ 2.000.000 AED (dubailand.gov.ae) | 10 años, renovable | Tasas en el portal |
| Golden visa por talento | Categorías de u.ae (talento, especialidades) | Hasta 10 años | Según categoría |

## 3. Matriz ponderada (caso)

| Criterio | Peso | ${RUTAS_CORTO.join(" | ")} |
|---|---|---|---|---|---|
${CRITERIA.map((c, i) => `| ${c.k} | ${c.w} | ${SCORES[i].join(" | ")} |`).join("\n")}
| **Nota** | 100 | ${RUTAS.map((_, i) => nota(i).toFixed(2).replace(".", ",")).join(" | ")} |

Escenario «paso a freelance» y escenario «estabilidad»: gana el visado de inversor. La decisión es ajustada.

## 4. Residencia fiscal en los EAU (Cabinet Decision 85/2022 y Ministerial Decision 27/2023)

- 183 días o más en un periodo de 12 meses consecutivos; o
- 90 días o más en 12 meses, siendo nacional de los EAU o del CCG o titular de un permiso de residencia válido,
  **y** con vivienda permanente en los EAU (escritura o contrato de alquiler registrado, Ejari) **o** empleo o negocio allí; o
- residencia habitual y centro de intereses financieros y personales en los EAU.
Cuenta cualquier parte de un día. TRC en EmaraTax: solicitud 50 AED + certificado 1.000 AED para persona física sin TRN
(tabla de tasas de la FTA; confírmalo antes de pagar).

Caso: 90 días el ${DIAS.noventa}; 183 días el ${DIAS.cientoOchentaYTres}. En España en 2027: ${DIAS.espana2027} días.

## 5. Fórmulas

\`\`\`
${FORMULAS}
\`\`\`

## 6. Prompts

\`\`\`
${PROMPT_RUTAS}
\`\`\`

\`\`\`
${PROMPT_EMPLEADOR}
\`\`\`

\`\`\`
${PROMPT_TRC}
\`\`\`

\`\`\`
${PROMPT_ASESOR}
\`\`\`
`;

export const CHECKLIST = [
  { key: "salida", label: "Salida de España planificada", detail: "Menos de 183 días en España, sin centro de intereses aquí, familia contigo o fuera, modelo 030 y baja en el padrón." },
  { key: "ruta", label: "Vía elegida con matriz", detail: "Cuatro vías puntuadas con tus pesos; sabes qué escenario cambiaría la decisión." },
  { key: "carta", label: "Carta del empleador", detail: "Empleo fuera de los EAU, salario mensual y moneda, sin servicios a empresas de los EAU, firmada y sellada." },
  { key: "seguro", label: "Seguro médico válido en Dubái", detail: "Póliza aceptada para el visado y en vigor antes de la prueba médica." },
  { key: "visado", label: "Visado y permiso de residencia", detail: "Solicitud en GDRFA con UAE Pass o en un centro Amer; prueba médica, biometría y Emirates ID." },
  { key: "ejari", label: "Vivienda permanente", detail: "Contrato de 12 meses registrado en Ejari: la prueba de vivienda para el test de 90 días." },
  { key: "dias", label: "Contador de días al día", detail: "Cada entrada y salida en la pestaña Días; informe de entradas y salidas de ICP guardado." },
  { key: "trc", label: "Certificado de residencia fiscal", detail: "Pedido en EmaraTax en cuanto cumples el test, y otro para el año natural completo en enero." },
  { key: "espana", label: "Asesor fiscal en España", detail: "Veinte preguntas enviadas; pruebas de residencia archivadas; empresa informada para nómina y retenciones." },
  { key: "calendario", label: "Calendario importado", detail: "Renovaciones de visado, seguro y Ejari, TRC y fechas españolas en tu agenda." },
] as const;

export const VIDEO: VideoScript = {
  slug: "emiratos-residencia",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO de la línea Global."],
        [3400, "En 45 minutos vas a elegir tu visado en los Emiratos y a preparar el certificado de residencia fiscal que te pedirá España."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El resultado: tu vía de residencia elegida con una matriz ponderada y sus tasas oficiales."],
        [5500, "Un contador de días que te dice cuándo cumples el test de 90 y el de 183."],
        [11000, "El certificado de residencia fiscal preparado, y la salida de España en regla."],
        [16500, "Nuestro caso es inventado: Carla, diseñadora UX, empleada en remoto por una empresa de Ámsterdam."],
      ],
    },
    {
      id: "cuando-no",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Lo primero: un visado de los Emiratos no te hace no residente en España."],
        [4500, "España decide con sus reglas: más de 183 días aquí, tu centro de intereses económicos o tu familia."],
        [11000, "Y el convenio con los Emiratos no te ampara con pasaporte español: para ellos, residente es quien además es nacional."],
        [18000, "Por eso esto va de irse de verdad, cumplir y guardar pruebas. Y de consultarlo con un asesor de los dos países."],
      ],
    },
    {
      id: "rutas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Cuatro vías para vivir en los Emiratos."],
        [3000, "El visado de trabajo remoto: empleo fuera del país e ingresos de al menos 3.500 dólares al mes."],
        [9000, "El visado de inversor con tu propia free zone: puedes facturar desde allí."],
        [14000, "La golden visa por inmueble: una compra de al menos 2 millones de dírhams, y diez años."],
        [19000, "Y la golden visa por talento, con categorías y requisitos propios."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Las herramientas, todas oficiales."],
        [3000, "GDRFA Dubái para el visado: en línea con UAE Pass o en un centro Amer, en 48 horas."],
        [9000, "EmaraTax, de la autoridad fiscal, para el certificado de residencia fiscal."],
        [14000, "El Departamento de Tierras de Dubái para registrar tu alquiler en Ejari."],
        [18000, "Y la hoja del challenge para decidir y contar días."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Abre estas pestañas."],
        [3000, "GDRFA Dubái y, si vas a otro emirato, los servicios de ICP."],
        [8000, "UAE Pass, EmaraTax y el Departamento de Tierras."],
        [13000, "Y la sede de la Agencia Tributaria, para el lado español."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 16000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3500, "La hoja de costes, rutas y días, la guía senior y la carpeta de documentos modelo."],
        [9000, "El calendario en .ics y csv, y los prompts para tu empleador, la FTA y tu asesor."],
      ],
    },
    {
      id: "perfil",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "perfil",
      captions: [
        [0, "Pestaña Supuestos. Carla escribe su perfil."],
        [4500, "Empleada en remoto por una empresa de fuera de los Emiratos, con 5.500 euros brutos al mes."],
        [10500, "Llega a Dubái el 1 de febrero de 2027 y alquila un piso doce meses."],
        [15500, "La fila clave: qué deja en España. Una cuenta y un fondo; ni vivienda ni familia."],
        [20500, "Te toca: tu perfil."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "requisitos",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Los requisitos del visado de trabajo remoto, según GDRFA."],
        [4000, "Pasaporte con más de seis meses, foto en fondo blanco y seguro médico válido."],
        [9500, "Prueba de que trabajas en remoto para una entidad de fuera de los Emiratos."],
        [14500, "Y un ingreso mensual de al menos 3.500 dólares. Carla gana 5.500 euros: cumple con margen."],
        [19500, "Truco: la carta del empleador dice salario, moneda y que no trabajas para empresas de los Emiratos."],
      ],
    },
    {
      id: "solicitud",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "visado",
      captions: [
        [0, "La solicitud, en el portal de GDRFA. Entras con UAE Pass o con usuario."],
        [4500, "Buscas el servicio de visado de trabajo virtual y rellenas el formulario."],
        [10000, "Subes la foto, el pasaporte, la carta del empleador, la nómina y el seguro."],
        [15500, "Tasas publicadas: 200 dírhams más el 5 % de IVA. Plazo previsto: 48 horas."],
        [21000, "Te toca: prepara tu solicitud."],
      ],
    },
    {
      id: "residencia",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ya en Dubái, el permiso de residencia de trabajo virtual."],
        [4000, "Prueba médica, el certificado de salario, el seguro y la biometría del Emirates ID."],
        [10000, "Tasas publicadas: 200 de permiso, 10 y 10 de tasas de conocimiento e innovación, 500 si se emite dentro del país y 20 de envío."],
        [17500, "Un año, renovable. Y puedes patrocinar a tu familia por el mismo periodo."],
      ],
    },
    {
      id: "golden",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La golden visa, para comparar."],
        [3500, "Por inmueble: valor de compra de al menos 2 millones de dírhams; diez años, renovable."],
        [9000, "Por talento: médicos, científicos, creativos, ejecutivos, especialistas. Cada categoría tiene sus requisitos."],
        [15500, "Más estable, pero otro presupuesto u otro perfil. Para Carla, hoy no."],
      ],
    },
    {
      id: "inversor",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El visado de inversor, con tu propia sociedad en una free zone."],
        [4000, "Es el que te deja facturar desde los Emiratos. Lo vimos en el challenge de la free zone."],
        [9500, "Ejemplo publicado: RAKEZ, 14.000 dírhams al año con un visado incluido."],
        [14500, "Si Carla pasa a freelance, esta es su vía. Hoy, como empleada, no le hace falta."],
      ],
    },
    {
      id: "matriz",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "rutas",
      captions: [
        [0, "Pestaña Rutas: seis criterios y cien puntos de peso."],
        [4500, "Carla da 25 a los requisitos que cumple hoy y 20 al coste del primer año."],
        [10000, "Visado remoto, 3,95. Inversor, 3,85. Golden por talento, 3,45. Por inmueble, 2,85."],
        [16000, "Ajustada: si pasa a freelance o busca estabilidad, gana el de inversor. Te toca."],
      ],
    },
    {
      id: "ejari",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Una joya que poca gente usa: el contrato de alquiler registrado en Ejari."],
        [4500, "Para la residencia fiscal de los Emiratos, cuenta como vivienda permanente."],
        [9500, "Con permiso de residencia y vivienda permanente, te bastan 90 días en lugar de 183."],
        [15500, "Alquila doce meses, regístralo en Ejari y guarda el certificado en PDF."],
      ],
    },
    {
      id: "dias",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "dias",
      captions: [
        [0, "Pestaña Días: cada estancia, una fila. Las escapadas también."],
        [4500, "Carla llega el 1 de febrero. Vuelve a España en abril, en agosto y en Navidad, y va a Lisboa en octubre."],
        [11000, "El acumulado de los Emiratos llega a 90 el 16 de mayo y a 183 el 7 de septiembre."],
        [17000, "Y en España, 79 días en todo 2027. Cuenta cualquier parte de un día."],
        [21500, "Te toca: tus viajes."],
      ],
    },
    {
      id: "trc",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "trc",
      captions: [
        [0, "El certificado de residencia fiscal, en EmaraTax, con UAE Pass."],
        [4500, "Pasaporte, Emirates ID, permiso de residencia, Ejari, informe de entradas y salidas, certificado de salario y extractos."],
        [11500, "Tasas de la FTA: 50 dírhams de solicitud y 1.000 por el certificado, para una persona física sin número fiscal."],
        [17000, "Joya: pide el periodo del 1 de enero al 31 de diciembre. Es el año fiscal que mira España."],
        [21500, "Te toca: tu expediente del certificado."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "espana-cdi",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Para qué te sirve el certificado en España."],
        [4000, "La ley del IRPF cuenta tus ausencias esporádicas como días en España, salvo que acredites tu residencia fiscal en otro país."],
        [11500, "Ese certificado es tu prueba. Sin él, tus 282 días en Dubái pueden contar como días en España."],
        [18000, "Y la presunción por familia: si tu cónyuge y tus hijos menores se quedan, se presume que resides aquí."],
      ],
    },
    {
      id: "lista",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "¿Están los Emiratos en la lista española de paraísos fiscales?"],
        [3500, "Estaban en la lista de 1991. Salieron por el convenio, en vigor desde abril de 2007."],
        [9500, "La lista vigente es la de 2023, modificada en junio de 2026. Los Emiratos no están."],
        [15000, "Revísala cada año: si volvieran, cambiaría la regla de los cinco años para quien se va."],
      ],
    },
    {
      id: "salida",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "espana",
      captions: [
        [0, "La salida de España, en orden."],
        [3000, "Modelo 030 con tu domicilio en el extranjero y baja en el padrón."],
        [8000, "Inscripción en el registro consular. Aviso a tu empresa para la nómina y las retenciones."],
        [13500, "Y a tus bancos españoles: tu residencia fiscal cambia y lo comunicarán con CRS."],
        [19000, "Te toca: tu salida y tus preguntas para el asesor."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Errores que vemos siempre."],
        [3000, "Creer que el visado basta. España mira días, intereses y familia."],
        [8000, "Pedir el certificado sin Ejari, o con un alquiler corto."],
        [12500, "No apuntar las escapadas. Y pedir el certificado de doce meses que no coinciden con el año natural."],
        [17500, "Dejar caducar el seguro médico: sin él no renuevas."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "calendario",
      chapter: "resultado",
      ms: 20000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario del año."],
        [3500, "Visado, prueba médica y Emirates ID en febrero; certificado en mayo y otro en enero."],
        [9500, "Renovación del permiso, del seguro y del Ejari, y revisión de la lista española en junio."],
        [15000, "Importa el .ics. Te toca."],
      ],
    },
    {
      id: "decision",
      chapter: "resultado",
      ms: 20000,
      captions: [
        [0, "Comprobación final, en el panel."],
        [4000, "Vía elegida, tasas del año uno, días en los Emiratos y en España."],
        [9500, "Fechas de los tests de 90 y 183 días, y el certificado pedido."],
        [14500, "Y tus preguntas para el asesor fiscal en España."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 16000,
      captions: [
        [0, "Ya tienes tu residencia elegida y tu certificado preparado."],
        [5000, "Siguiente challenge: tu empresa en una free zone de los Emiratos."],
        [11000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "perfil",
      title: "Escribe tu perfil",
      minutes: 4,
      steps: [
        "Abre costes-plazos-residencia-eau.xlsx (en Google Drive: Nuevo → Subir archivo → Abrir con Google Sheets).",
        "Pestaña Supuestos: sustituye lo amarillo (C4:C13) y pon el cambio de tu moneda a USD del día en C16.",
        "Fila «Qué dejas en España»: vivienda, familia, cuentas, inversiones e ingresos. Es la que mirará tu asesor.",
        "Si tu familia se queda en España, lee antes la sección 1 de guia-senior-residencia-eau.docx.",
      ],
      copy: { label: "Copiar plantilla del perfil", text: PERFIL_TEMPLATE },
    },
    {
      id: "visado",
      title: "Prepara la solicitud del visado",
      minutes: 5,
      steps: [
        "Pide a RR. HH. la carta del empleador con el prompt de abajo (modelo 02 del zip).",
        "Reúne en PDF: pasaporte (más de 6 meses), foto en fondo blanco, nómina o certificado de salario y póliza de seguro médico.",
        "Abre la ficha del servicio en GDRFA y comprueba requisitos y tasas del día.",
        "Si vas a otro emirato, busca el mismo servicio en los servicios de ICP.",
      ],
      copy: { label: "Copiar prompt de la carta del empleador", text: PROMPT_EMPLEADOR },
      links: [
        { label: "GDRFA · visado de trabajo virtual", url: "https://www.gdrfad.gov.ae/en/node/13898" },
        { label: "GDRFA · permiso de residencia de trabajo virtual", url: "https://gdrfad.gov.ae/en/node/13964" },
        { label: "ICP · servicios", url: "https://smartservices.icp.gov.ae/" },
      ],
    },
    {
      id: "rutas",
      title: "Puntúa las cuatro vías",
      minutes: 4,
      steps: [
        "Pestaña Rutas: tus pesos en C4:C9 (suman 100: mira C10) y tus notas de 1 a 5 en D4:G9.",
        "Mira la nota (D12:G12), la ganadora (C14) y los escenarios (J14:L14).",
        "Si la ventaja es menor de 0,2, pega el prompt de abajo para contrastar con fuentes oficiales.",
      ],
      copy: { label: "Copiar prompt de comparación de vías", text: PROMPT_RUTAS },
    },
    {
      id: "dias",
      title: "Apunta tus estancias",
      minutes: 4,
      steps: [
        "Pestaña Días: una fila por estancia (país, entrada, salida), también las escapadas.",
        "Pon el año en C2 y mira C3 (días en los EAU) y C4 (días en España).",
        "Columnas I y J: la fecha en que el acumulado de los EAU llega a 90 y a 183 días.",
        "Cuando tengas Emirates ID, descarga el informe de entradas y salidas de ICP y compáralo.",
      ],
    },
    {
      id: "trc",
      title: "Prepara el certificado de residencia fiscal",
      minutes: 5,
      steps: [
        "Abre el zip → 05-checklist-trc.md y marca lo que ya tienes.",
        "Con el prompt de abajo, redacta la carta de presentación (modelo 06 del zip).",
        "En EmaraTax (con UAE Pass): busca el servicio de certificado de residencia fiscal para persona física y revisa tasas y documentos del día.",
        "Pide el periodo del 1 de enero al 31 de diciembre cuando el año esté cerrado; uno anterior si lo necesitas antes.",
      ],
      copy: { label: "Copiar prompt del certificado", text: PROMPT_TRC },
      links: [{ label: "EmaraTax (FTA)", url: "https://eservices.tax.gov.ae/" }],
    },
    {
      id: "espana",
      title: "Tu salida de España y tu asesor",
      minutes: 5,
      steps: [
        "Abre guia-senior-residencia-eau.docx → sección «Salida de España» y marca cada paso.",
        "Presenta el modelo 030 en la sede de la Agencia Tributaria con tu domicilio en el extranjero.",
        "Escribe a tu empresa (modelo 07 del zip) para que revise nómina y retenciones con su asesoría.",
        "Genera tus 20 preguntas con el prompt de abajo y pide cita con un asesor fiscal colegiado.",
      ],
      copy: { label: "Copiar prompt para el asesor", text: PROMPT_ASESOR },
      links: [{ label: "AEAT · sede electrónica", url: "https://sede.agenciatributaria.gob.es/" }],
    },
    {
      id: "calendario",
      title: "Importa el calendario",
      minutes: 3,
      steps: [
        "Google Calendar → Configuración → Importar y exportar → sube calendario-residencia-eau.ics.",
        "Cambia las fechas del caso por las tuyas (llegada, caducidad del permiso, Ejari, seguro).",
        "Añade el aviso de revisar la lista española de jurisdicciones no cooperativas cada junio.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Residencia en los Emiratos y certificado de residencia fiscal: vías, días y prompts",
  template: TEMPLATE,
  filename: "residencia-emiratos-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu vía de residencia en los Emiratos elegida, visado y Emirates ID planificados, contador de días y certificado de residencia fiscal preparado.",
  template: "Hoja con fórmulas (vías, tasas, días 90/183, cronograma), guía senior, 8 documentos modelo, calendario .ics y prompts.",
  checklist: "Salida de España, vía, carta del empleador, seguro, visado, Ejari, días, certificado fiscal, asesor y calendario.",
};

export const PRO: Pro = {
  verifiedAt: VERIFIED,
  tools: [
    {
      job: "Pedir el visado y el permiso de residencia",
      pick: {
        name: "GDRFA Dubái · trabajo virtual",
        signup: "https://www.gdrfad.gov.ae/en/node/13898",
        why: "La vía oficial: en línea con UAE Pass o usuario, o en un centro Amer, con plazo previsto de 48 horas.",
        plan: "Visado 200 AED + 5 % IVA; permiso de residencia 200 AED + 10 + 10 + 500 si se emite dentro del país + 20 de envío.",
      },
      reason:
        "Carla es empleada de una empresa de fuera de los Emiratos y cumple con margen los 3.500 USD al mes: el visado de trabajo remoto es la vía más barata y rápida, sin sociedad. GDRFA publica requisitos, tasas y plazo en la ficha del servicio. Si vives en otro emirato, el equivalente está en ICP.",
      alternatives: [
        {
          name: "ICP · servicios inteligentes",
          signup: "https://smartservices.icp.gov.ae/",
          why: "Para los emiratos distintos de Dubái: visados, residencia y Emirates ID.",
          plan: "Tasas según servicio: el portal las muestra antes de pagar.",
        },
        {
          name: "DLD · golden visa para inversor inmobiliario",
          signup: "https://dubailand.gov.ae/en/eservices/request-for-golden-visa-investor/",
          why: "Si compras un inmueble en Dubái con valor de compra de al menos 2.000.000 AED: residencia de 10 años renovable.",
          plan: "Tasas del servicio en el portal de la DLD.",
        },
      ],
    },
    {
      job: "Sacar el certificado de residencia fiscal (TRC)",
      pick: {
        name: "EmaraTax (Federal Tax Authority)",
        signup: "https://eservices.tax.gov.ae/",
        why: "Donde se pide el Tax Residency Certificate de persona física, con UAE Pass.",
        plan: "50 AED de solicitud + 1.000 AED por certificado de persona física sin TRN (tabla de tasas de la FTA; confírmalo en el portal).",
      },
      reason:
        "Es el documento que te pedirá España para acreditar tu residencia fiscal en otro país. No hay otro emisor: lo que decides es cuándo pedirlo (en cuanto cumples el test) y para qué periodo (el año natural, que es el que mira España).",
      alternatives: [
        {
          name: "UAE Pass",
          signup: "https://uaepass.ae/",
          why: "La identidad digital con la que entras en GDRFA, ICP y EmaraTax.",
          plan: "Gratis; la cuenta verificada necesita el Emirates ID.",
        },
        {
          name: "Registro de agentes fiscales de la FTA",
          signup: "https://tax.gov.ae/en/tax.agents.aspx",
          why: "Si prefieres que una persona registrada ante la FTA presente el expediente por ti.",
          plan: "Presupuesto de cada agente.",
        },
      ],
    },
    {
      job: "Acreditar vivienda permanente (Ejari)",
      pick: {
        name: "Dubai Land Department · registro de alquiler (Ejari)",
        signup: "https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract",
        why: "Registra o renueva tu contrato en línea (también desde la app Dubai REST): es la prueba de vivienda que admite la normativa de residencia fiscal.",
        plan: "Tasa de registro publicada en el servicio de la DLD: confírmala antes de pagar.",
      },
      reason:
        "Con permiso de residencia y vivienda permanente, el test de residencia fiscal baja de 183 a 90 días (Cabinet Decision 85/2022 y Ministerial Decision 27/2023, que cita el contrato registrado en Ejari como prueba). Un alquiler de 12 meses registrado vale más que cualquier carta.",
      alternatives: [
        {
          name: "Bayut",
          signup: "https://www.bayut.com/to-rent/property/dubai/",
          why: "Portal de alquiler de Dubái con filtros por zona, precio y duración del contrato.",
          plan: "Gratis para buscar.",
        },
        {
          name: "Property Finder",
          signup: "https://www.propertyfinder.ae/en/rent/properties-for-rent.html",
          why: "Alternativa con muchas agencias; útil para comparar precios de alquiler anual.",
          plan: "Gratis para buscar.",
        },
      ],
    },
    {
      job: "Decidir la vía y contar días",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Abre la hoja del challenge con fórmulas y la compartes con tu asesor; cada viaje se apunta desde el móvil.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason:
        "El contador de días es la prueba que más se usa y se actualiza en cada viaje: en Sheets lo haces desde la app del móvil y tu asesor lo ve al día. El .xlsx se abre igual en Excel.",
      alternatives: [
        {
          name: "Microsoft Excel para la web",
          signup: "https://excel.cloud.microsoft/",
          why: "Si tu asesoría trabaja en Excel: mismo archivo, sin conversión.",
          plan: "Gratis con cuenta Microsoft; Microsoft 365 de pago para la app de escritorio.",
        },
        {
          name: "Airtable",
          signup: "https://airtable.com/pricing",
          why: "Si quieres convertir estancias y documentos en una base con adjuntos y recordatorios.",
          plan: "Gratis; planes de pago por usuario (precio en su página).",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-residencia-eau.xlsx",
      label: "Hoja de vías, tasas, días y cronograma (Excel / Google Sheets)",
      description:
        "Ocho pestañas: Instrucciones con panel, Supuestos, Rutas (matriz ponderada de 4 vías con 3 escenarios), Costes (tasas publicadas de GDRFA y FTA, año 1 y siguientes), Días (contador EAU y España con los tests de 90 y 183), Cronograma día a día, Alternativas (otros países) y Fuentes.",
    },
    {
      file: "guia-senior-residencia-eau.docx",
      label: "Guía senior: visados, residencia fiscal, TRC y salida de España (Word)",
      description:
        "Lo que no hace un visado, las cuatro vías con requisitos y tasas oficiales, seguro médico y Emirates ID, tests de residencia fiscal de los EAU, el TRC paso a paso, el lado español (art. 9 LIRPF, convenio, lista), salida de España, pros y contras y preguntas para la administración y tu asesor.",
    },
    {
      file: "documentos-modelo-residencia-eau.zip",
      label: "Carpeta de 8 documentos modelo (Markdown y Word)",
      description:
        "Checklist de documentos con apostillas y traducciones, carta del empleador, declaración de ingresos, registro de estancias, checklist del TRC, carta de presentación del TRC, aviso a tu empresa y escrito para aportar el TRC a la Agencia Tributaria. Modelos genéricos que debe revisar un profesional.",
    },
    {
      file: "calendario-residencia-eau.ics",
      label: "Calendario del año (Google Calendar, Outlook o Apple)",
      description: "Fechas del caso: visado, residencia, Emirates ID, Ejari, tests de 90 y 183 días, TRC, renovaciones y fechas españolas. Cámbialas por las tuyas.",
    },
    {
      file: "calendario-residencia-eau.csv",
      label: "El mismo calendario en CSV, con fuentes",
      description: "Fecha, trámite, organismo, cómo y URL oficial, para Sheets, Notion o tu gestor de tareas.",
    },
    {
      file: "prompts-residencia-eau.md",
      label: "Prompts para tu empleador, la FTA y tu asesor",
      description: "Comparar vías con fuentes oficiales, carta del empleador, expediente y carta del TRC, revisar el contrato de alquiler y 20 preguntas para un asesor fiscal colegiado en España. No sustituyen a ninguno.",
    },
  ],
  tricks: [
    {
      title: "Con Ejari, 90 días en lugar de 183",
      body: "Cabinet Decision 85/2022: con permiso de residencia válido y vivienda permanente en los EAU (contrato registrado en Ejari, según la Ministerial Decision 27/2023) o empleo allí, bastan 90 días en 12 meses. Alquila 12 meses y regístralo desde el primer día.",
    },
    {
      title: "Pide el TRC del año natural",
      body: "España mide la residencia por año natural. Pide un certificado del 1 de enero al 31 de diciembre en cuanto cierre el año; si lo necesitas antes (banco, empleador), pide otro de los 12 meses que ya cumplas.",
    },
    {
      title: "Las ausencias esporádicas y el certificado",
      body: "Art. 9.1.a LIRPF: tus ausencias de España cuentan como días aquí salvo que acredites tu residencia fiscal en otro país. El TRC de los EAU es esa prueba. Sin él, tus meses en Dubái pueden sumar como días en España.",
    },
    {
      title: "El convenio no te desempata con pasaporte español",
      body: "Convenio España–EAU, art. 4.1.b (BOE-A-2007-1343): para los EAU, residente es la persona domiciliada allí y nacional de los EAU. Si España te considera residente por sus reglas, el convenio no te ayuda: vete de verdad y guarda pruebas.",
    },
    {
      title: "Cuenta las partes de día",
      body: "Ministerial Decision 27/2023: cualquier parte de un día en los EAU cuenta como día en los EAU. Apunta entradas y salidas exactas y compáralas con el informe de entradas y salidas de ICP.",
    },
    {
      title: "La carta del empleador que no falla",
      body: "Debe decir que trabajas en remoto para una entidad de fuera de los EAU, tu salario mensual y su moneda (al menos 3.500 USD o su equivalente), la duración del contrato y que no prestas servicios a empresas de los EAU. En inglés, firmada por RR. HH. y con sello.",
    },
    {
      title: "Visado remoto si eres empleada; de inversor si facturas",
      body: "El visado de trabajo remoto no te deja trabajar para empresas de los EAU. Si pasas a freelance con clientes, la vía es tu propia sociedad de free zone con visado de inversor (challenge 63).",
    },
    {
      title: "Mira la lista española cada junio",
      body: "Los EAU salieron de la lista de 1991 gracias al convenio de 2007 y no están en la vigente (Orden HFP/115/2023, modificada por la Orden HAC/649/2026). Si volvieran, se aplicaría la regla del art. 8.2 LIRPF a quien se traslada. Ponlo en el calendario.",
    },
  ],
};
