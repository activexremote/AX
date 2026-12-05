import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 75 · España: visado de teletrabajo internacional y régimen
//  Beckham al 24 %. Línea GLOBAL (residencia).
//
//  Caso de EJEMPLO, inventado: Valeria Ortiz, diseño de producto, mexicana,
//  empleada indefinida de «Northbeam Labs Inc.» (empresa ficticia de Austin,
//  Texas, constituida en 2019). 60.000 € brutos al año. Viene con su pareja,
//  Andrés. Entra en España como turista el 11/01/2027 y pide la residencia a la
//  UGE-CE desde Madrid el 01/02/2027. Las mismas cifras están en los
//  descargables (scripts/challenges/visado-espana-teletrabajo/build.py).
//
//  Fuentes oficiales comprobadas el 4 y 5 de diciembre de 2026 (ver FUENTES):
//  Ley 14/2013 (arts. 62, 74 bis–quinquies, 75 y 76, texto consolidado del
//  BOE), guía de la UGE-CE para titulares y sus preguntas frecuentes, página
//  del Consulado de España en Nueva York, RD 1013/2026 (SMI 2027), RD 126/2026
//  (SMI 2026), art. 93 LIRPF y la sede de la AEAT (modelo 149). Información
//  general, no asesoramiento: confírmalo con la UGE-CE, el consulado y una
//  persona asesora colegiada.
//
//  Deel es partner de ActiveXRemote: enlaces con UTM y nunca precios de Deel.
// ══════════════════════════════════════════════════════════

const UTM = "utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion";
export const DEEL_EOR_URL = `https://www.deel.com/employer-of-record/?${UTM}`;

export const UGE_URL = "https://www.inclusion.gob.es/web/unidadgrandesempresas/solicitudes";
export const M149_URL = "https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G606.shtml";

/** El caso, inventado. */
export const CASO = {
  nombre: "Valeria Ortiz",
  pais: "México",
  rol: "Diseño de producto",
  empresa: "Northbeam Labs Inc.",
  sede: "Austin, Texas (EE. UU.)",
  constituida: 2019,
  desde: "03/2024",
  brutoAnual: 60000,
  brutoMes: 5000,
  pareja: "Andrés",
  llegada: "11/01/2027",
  solicitud: "01/02/2027",
  alta: "01/03/2027",
  limite149: "01/09/2027",
};

/** SMI: RD 126/2026 (2026) y RD 1013/2026 (2027). 14 pagas. */
export const SMI = {
  y2026: { mes: 1221, anual: 17094, rd: "RD 126/2026" },
  y2027: { mes: 1286, anual: 18004, rd: "RD 1013/2026 (BOE 19-11-2026)" },
};

/** Umbrales 2027 (SMI anual 18.004 €): titular 200 %, primer familiar 75 %, cada uno más 25 %. */
export const UMBRAL = {
  titularAnual: 36008,
  titularMes: 3000.67,
  pareja75Anual: 13503,
  pareja75Mes: 1125.25,
  extra25Anual: 4501,
  extra25Mes: 375.08,
  totalCasoAnual: 49511,
  totalCasoMes: 4125.92,
  titular2026Anual: 34188,
  titular2026Mes: 2849,
};

/** Requisitos, con su artículo. */
export const REQUISITOS = [
  { k: "Quién", v: "Nacional de un tercer Estado, mayor de 18 años. No vale para ciudadanía UE.", art: "art. 74 bis y 62.3 b)" },
  { k: "Trabajo", v: "Empleo para empresas de fuera de España, o actividad profesional con hasta un 20 % para empresas españolas.", art: "art. 74 bis.1" },
  { k: "Antigüedad", v: "Relación de al menos 3 meses antes de la solicitud.", art: "art. 74 ter c) y d)" },
  { k: "Empresa", v: "Actividad real y continuada de al menos 1 año (certificado del registro mercantil).", art: "art. 74 ter a)" },
  { k: "Perfil", v: "Título universitario, FP o escuela de negocios, o 3 años de experiencia.", art: "art. 74 bis.2" },
  { k: "Ingresos", v: "200 % del SMI al mes, +75 % por el primer familiar y +25 % por cada uno más.", art: "art. 62.3 f) · guía UGE-CE" },
  { k: "Seguro", v: "Público, o privado de aseguradora autorizada en España sin copagos ni carencias.", art: "art. 62.3 e) · guía UGE-CE" },
  { k: "Antecedentes", v: "Certificado de los países de residencia de los 2 últimos años + declaración de 5 años.", art: "art. 62.3 c)" },
] as const;

/** Las dos vías. */
export const VIAS = [
  { k: "Consulado", d: "Desde tu país de residencia", dura: "Visado de hasta 1 año", plazo: "10 días hábiles (art. 75.5)", despues: "60 días antes de que caduque, pides la residencia a la UGE-CE" },
  { k: "UGE-CE", d: "Desde España, en estancia regular", dura: "Residencia de hasta 3 años, renovable por 2", plazo: "20 días; si no contestan, silencio positivo (art. 76.1)", despues: "TIE si dura más de 6 meses; renovación en línea" },
] as const;

export const CRONO = [
  { d: "D-60", k: "Papeles en origen", t: "Antecedentes penales, títulos y vida laboral: pedir, apostillar y traducir." },
  { d: "D-45", k: "Empresa", t: "Carta de la empresa, certificado del registro mercantil y registro en la TGSS." },
  { d: "D-30", k: "Seguro", t: "Póliza sin copagos ni carencias de aseguradora autorizada en España." },
  { d: "D 0", k: "Solicitud", t: "UGE-CE en línea con tasa 790-038 pagada y escrito explicativo." },
  { d: "D+20", k: "Resolución", t: "20 días; si no hay respuesta, silencio positivo." },
  { d: "D+30", k: "Alta y TIE", t: "Alta en la Seguridad Social antes de empezar a trabajar y cita para la TIE." },
  { d: "Alta+30", k: "Beckham", t: "Modelo 149 presentado (límite: 6 meses desde el alta)." },
] as const;

export const CARTA_EMPRESA = `[Papel con membrete de la empresa]

A la Unidad de Grandes Empresas y Colectivos Estratégicos (UGE-CE)
Ministerio de Inclusión, Seguridad Social y Migraciones

Asunto: Autorización de trabajo a distancia desde España de [nombre y apellidos], pasaporte [número]

[Nombre de la empresa], constituida en [país] el [fecha] e inscrita en [registro], con domicilio en [dirección], declara:

1. Que [nombre] trabaja para la empresa con contrato [indefinido] desde el [fecha] (al menos 3 meses antes de la solicitud).
2. Puesto: [puesto]. Funciones principales: [3–5 funciones concretas].
3. Que todas sus funciones pueden realizarse exclusivamente por medios informáticos, telemáticos y de telecomunicación, sin supervisión presencial.
4. Que la empresa le autoriza expresamente a trabajar a distancia desde España desde el [fecha].
5. Retribución bruta anual: [importe] € (equivalente en euros), pagadera en [12/14] pagas.
6. Que la empresa no tiene sucursal ni centro de trabajo en España, y se compromete a dar de alta a la persona trabajadora en el Régimen General de la Seguridad Social española antes de que empiece a trabajar desde España [o: que aporta certificado de legislación aplicable del país de origen].

[Lugar y fecha]
[Nombre, cargo y firma de quien representa a la empresa]

MODELO GENÉRICO. Revísalo con un profesional de extranjería antes de usarlo.`;

export const PROMPT_REVISION = `Actúa como revisor de un expediente de residencia para teletrabajo de carácter internacional en España (Ley 14/2013, arts. 62 y 74 bis a 74 quinquies). No me des asesoramiento jurídico: señala huecos y preguntas para mi abogado/a de extranjería.

MI CASO
- Nacionalidad: [ ]   Vía: [consulado / UGE-CE desde España]
- Relación: [empleo / profesional]  desde [fecha]  con [empresa, país, fecha de constitución]
- Ingresos brutos: [ ] €/mes   Familiares: [ ]
- Seguro: [aseguradora, ¿sin copagos ni carencias?]
- Seguridad Social: [alta en España / certificado de legislación aplicable / RETA]

PEGO ABAJO: la carta de la empresa, la lista de documentos y el escrito explicativo.

PIDO
1. Requisito por requisito: ¿qué documento lo prueba? Marca lo que falta o es débil.
2. Fechas: ¿algún documento caduca antes de presentar (antecedentes, certificados)?
3. Traducciones y apostillas: qué necesita cada documento extranjero.
4. Las 8 preguntas que debo llevar a la consulta, ordenadas por riesgo de denegación.
Responde en español de España. No inventes cifras ni requisitos: si algo depende de la UGE-CE, dilo.`;

export const PROMPT_BECKHAM = `Ayúdame a preparar una consulta con una persona asesora fiscal colegiada sobre el régimen especial de impatriados (art. 93 LIRPF, modelo 149). No me des asesoramiento: prepárame las preguntas y los datos.

DATOS
- Residencia fiscal en España en los 5 años anteriores: [sí/no, detalla]
- Fecha de entrada en España: [ ]  Días previstos en España este año: [ ]
- Vía: [empleo con visado de teletrabajo / profesional / administrador]
- Fecha de alta en la Seguridad Social (o del certificado de legislación aplicable): [ ]
- Rendimientos del trabajo previstos: [ ] €/año. Otras rentas (alquileres, inversiones, de dónde): [ ]
- Familia que se desplaza: [ ]

PIDO
1. Si encajo en el art. 93.1 y por qué letra.
2. La fecha límite del modelo 149 calculada desde mi alta, y qué documentos adjuntar.
3. Comparación orientativa: régimen general frente a especial con mis datos (sin inventar tipos: usa los que te dé).
4. Qué pasa con mis rentas de fuera de España y con el Impuesto sobre el Patrimonio.
5. Riesgos: establecimiento permanente, trabajos para clientes españoles, cambios de empleador.`;

export const SUPUESTOS_TEMPLATE = `Nacionalidad (tercer Estado):
Vía: consulado / UGE-CE desde España (estancia regular)
Relación: empleo / profesional · desde (≥ 3 meses):
Empresa: país, fecha de constitución (≥ 1 año):
Ingresos brutos al mes (€):
Familiares que vienen (nº):
Fecha de llegada · fecha prevista de solicitud:
Fecha prevista de alta en la Seguridad Social:`;

export const TEMPLATE = `# Expediente: residencia por teletrabajo internacional en España + régimen Beckham (45 MIN CHALLENGE · GLOBAL)

Caso de EJEMPLO inventado: Valeria Ortiz (México), diseño de producto, empleada de la empresa ficticia Northbeam Labs Inc. (Austin, EE. UU.).
Información general comprobada el 4 y 5 de diciembre de 2026 en fuentes oficiales (BOE, UGE-CE, exteriores.gob.es, AEAT). No es asesoramiento: confírmalo con la UGE-CE o el consulado y con una persona asesora colegiada.

## 1. Tus supuestos
${SUPUESTOS_TEMPLATE}

## 2. Las dos vías
| Vía | Desde | Duración | Plazo | Después |
|---|---|---|---|---|
${VIAS.map((v) => `| ${v.k} | ${v.d} | ${v.dura} | ${v.plazo} | ${v.despues} |`).join("\n")}

## 3. Requisitos (Ley 14/2013)
${REQUISITOS.map((r) => `- **${r.k}** (${r.art}): ${r.v}`).join("\n")}

## 4. Umbral de ingresos 2027 (SMI ${SMI.y2027.mes} € × 14 = ${SMI.y2027.anual} €/año, ${SMI.y2027.rd})
- Titular (200 %): 36.008 €/año · 3.000,67 €/mes
- Primer familiar (75 %): 13.503 €/año · 1.125,25 €/mes
- Cada familiar más (25 %): 4.501 €/año · 375,08 €/mes
- Caso Valeria + Andrés: 49.511 €/año · 4.125,92 €/mes. Gana 5.000 €/mes: cumple.
- Si presentas en 2026 rige el SMI 2026 (RD 126/2026): titular 34.188 €/año.
- Son cantidades brutas. Si no llegas, la UGE-CE admite ahorros que cubran la diferencia durante toda la autorización.

## 5. Seguridad Social
- Empleo: la empresa extranjera se registra en la TGSS como empresa sin establecimiento en España y te da de alta en el Régimen General antes de empezar; o certificado de legislación aplicable del país de origen, si hay convenio, que diga expresamente que cubre el teletrabajo desde España (no valen solicitudes).
- Profesional: alta en el RETA. No cabe importar el derecho por convenio.

## 6. Cronograma
${CRONO.map((c) => `- [ ] ${c.d} · ${c.k}: ${c.t}`).join("\n")}

## 7. Régimen Beckham (art. 93 LIRPF)
- No residente en España en los 5 periodos anteriores. Trabajadores por cuenta ajena con visado de teletrabajo: encajan expresamente (art. 93.1.b.1º).
- 24 % hasta 600.000 € de base; 47 % en adelante. Año del cambio y 5 siguientes.
- Modelo 149: máximo 6 meses desde la fecha de inicio de actividad del alta en la Seguridad Social (o del documento que mantiene la de origen). Caso: alta 01/03/2027 → límite 01/09/2027.

## Carta de la empresa (modelo)
${CARTA_EMPRESA}

## Prompt de revisión del expediente
${PROMPT_REVISION}

## Prompt para la consulta fiscal
${PROMPT_BECKHAM}
`;

export const FUENTES = [
  ["Ley 14/2013 consolidada (arts. 62, 74 bis–quinquies, 75, 76)", "https://www.boe.es/buscar/act.php?id=BOE-A-2013-10074"],
  ["UGE-CE · solicitudes", UGE_URL],
  ["UGE-CE · documentación para titulares (teletrabajo)", "https://www.inclusion.gob.es/documents/d/unidadgrandesempresas/informacion-documentacion-titulares"],
  ["UGE-CE · preguntas frecuentes de teletrabajadores", "https://bibliovirtual.inclusion.gob.es/documents/d/unidadgrandesempresas/nomadas-digitales-faqs-espanol"],
  ["Consulado de España en Nueva York · visado de teletrabajo", "https://exteriores.gob.es/Consulados/nuevayork/en/ServiciosConsulares/Paginas/Consular/Visado-de-teletrabajo.aspx"],
  ["SMI 2027 · RD 1013/2026", "https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf"],
  ["SMI 2026 · RD 126/2026", "https://www.boe.es/buscar/act.php?id=BOE-A-2026-3815"],
  ["Ley del IRPF (art. 9 y 93)", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764"],
  ["AEAT · modelo 149", M149_URL],
] as const;

export const VIDEO: VideoScript = {
  slug: "visado-espana-teletrabajo",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy preparas tu residencia en España como teletrabajador internacional, y el régimen fiscal del veinticuatro por ciento."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un expediente completo para la UGE-CE, requisito por requisito, con el documento que lo prueba."],
        [6000, "El umbral de ingresos calculado con el salario mínimo de 2027, para ti y tu familia."],
        [11500, "Un cronograma día a día, de los antecedentes penales a la tarjeta de identidad de extranjero."],
        [16500, "Y la fecha límite del modelo 149 en tu calendario, para no perder el régimen Beckham."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Cuatro trabajos y, para cada uno, la mejor opción."],
        [3500, "Para presentar: la sede de la UGE-CE desde España, frente al consulado o una abogacía de extranjería."],
        [9500, "Para el seguro: una aseguradora autorizada en España, comprobada en el registro de la DGSFP."],
        [14500, "Para traducir: un traductor jurado de la lista oficial de Exteriores."],
        [19000, "Y para Hacienda: el modelo 149 en la sede de la Agencia Tributaria, con certificado digital."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Nuestro caso es inventado: Valeria Ortiz, mexicana, diseñadora de producto."],
        [4500, "Trabaja desde marzo de 2024 para Northbeam Labs, una empresa ficticia de Austin fundada en 2019."],
        [10000, "Gana sesenta mil euros brutos al año. Viene a Madrid con su pareja, Andrés."],
        [15000, "Todo es información general con fuentes oficiales. Para tu caso, un profesional colegiado."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Antes de empezar, abre cinco pestañas."],
        [3000, "La página de solicitudes de la UGE-CE y su guía de documentación para titulares."],
        [8000, "El texto consolidado de la Ley 14/2013 en el BOE: lo citarás en tu escrito."],
        [12500, "La sede de la Agencia Tributaria, en el modelo 149."],
        [16000, "Y tu certificado digital o Cl@ve. Sin él, todo va más lento."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "El kit tiene siete archivos."],
        [3000, "La hoja de costes y plazos, con umbral, cronograma, Beckham y la comparativa de alternativas."],
        [8500, "La guía senior, la carpeta de documentos modelo y el checklist de apostillas."],
        [13000, "El calendario de obligaciones en ics y csv, y los prompts para revisar tu expediente."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "supuestos",
      captions: [
        [0, "Abrimos la hoja, pestaña Supuestos. Lo amarillo es tuyo."],
        [4500, "Nacionalidad: México. Vía: UGE-CE desde España. Relación: empleo, desde marzo de 2024."],
        [10500, "Empresa constituida en 2019. Ingresos: cinco mil euros brutos al mes. Un familiar."],
        [16000, "Y dos fechas: la de solicitud y la del alta en la Seguridad Social. De ellas cuelga todo."],
        [20500, "Te toca: rellena tus supuestos."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "dos-vias",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La primera decisión: desde dónde lo pides."],
        [4000, "Desde tu país, en el consulado: un visado de hasta un año. Se resuelve en diez días hábiles."],
        [10000, "Desde España, si estás en estancia regular: residencia de hasta tres años en la UGE-CE."],
        [15500, "La UGE-CE tiene veinte días para resolver. Si no contesta, se entiende concedida."],
        [20500, "Y presentar la solicitud prorroga tu estancia hasta que resuelvan. Por eso Valeria la pide desde Madrid."],
      ],
    },
    {
      id: "requisitos",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Los requisitos, con su artículo de la Ley 14/2013."],
        [4000, "Ser de fuera de la Unión Europea. Trabajar para empresas de fuera de España."],
        [9000, "Si eres profesional, puedes facturar a empresas españolas hasta un veinte por ciento de tu actividad. Si eres empleado, nada."],
        [15500, "Tres meses de relación. Una empresa con un año de actividad real."],
        [20500, "Y título universitario, de formación profesional o de escuela de negocios, o tres años de experiencia."],
      ],
    },
    {
      id: "umbral",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "umbral",
      captions: [
        [0, "Los ingresos. El salario mínimo de 2027 es de mil doscientos ochenta y seis euros, en catorce pagas."],
        [6000, "Dieciocho mil cuatro euros al año. El doscientos por ciento: treinta y seis mil ocho."],
        [11500, "Tres mil euros al mes, más o menos. Por Andrés, un setenta y cinco por ciento más."],
        [17000, "Total: cuatro mil ciento veintiséis euros al mes. Valeria gana cinco mil: cumple."],
        [22000, "Ojo: son brutos, y con nóminas y extractos de los tres últimos meses que coincidan. Te toca."],
      ],
    },
    {
      id: "empresa-carta",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El documento que más expedientes tumba: la carta de la empresa."],
        [4000, "Tiene que decir el puesto, las funciones y el sueldo en euros."],
        [9000, "Y una frase literal: que el trabajo se hace exclusivamente por medios telemáticos y que te autorizan a hacerlo desde España."],
        [16000, "Añade el certificado del registro mercantil del país de la empresa. En Texas, el de la Secretaría de Estado."],
        [21000, "La carta modelo está en el kit, con cada frase que pide la guía de la UGE-CE."],
      ],
    },
    {
      id: "seguridad-social",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Seguridad Social: aquí es donde más dudas hay."],
        [4000, "Si eres empleado, tu empresa se registra en la Tesorería como empresa sin establecimiento en España y te da de alta en el Régimen General."],
        [11500, "La alternativa: un certificado de legislación aplicable de tu país, si hay convenio, que diga expresamente que cubre el teletrabajo desde España."],
        [18500, "Si eres autónomo, alta en el RETA. Ahí no cabe importar el derecho."],
        [22500, "Y si tu empresa no quiere registrarse en España, habla con ella de un Employer of Record."],
      ],
    },
    {
      id: "seguro",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El seguro. Si vas a tener alta en la Seguridad Social española, la propia alta te cubre."],
        [5500, "Si no, un seguro privado de una aseguradora autorizada para operar en España."],
        [10500, "Sin copagos, sin carencias, y no de reembolso. Los de viaje no valen."],
        [15500, "Antes de pagar, busca la aseguradora en el registro de la DGSFP."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "documentos",
      captions: [
        [0, "Pestaña Documentos. Cada requisito, su prueba, y su estado."],
        [4500, "Pasaporte completo, todas las páginas. Contrato. Tres nóminas y el certificado bancario con los pagos marcados."],
        [11000, "Título, currículum, carta de la empresa, registro mercantil, antecedentes y declaración responsable."],
        [17000, "Y un escrito explicativo que ordene todo. La propia UGE-CE lo recomienda."],
        [21500, "Te toca: marca qué tienes y qué te falta."],
      ],
    },
    {
      id: "apostillas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Lo que retrasa semanas: apostillas y traducciones."],
        [4000, "Los documentos públicos extranjeros van apostillados. México y Estados Unidos son del Convenio de La Haya."],
        [10000, "Y traducidos por un traductor jurado de la lista de Exteriores. No sirve una traducción simple."],
        [15500, "El currículum, en cambio, admite traducción simple."],
        [19500, "Truco: pide el antecedente penal el último. Caduca, y es lo que más tarda en llegar de vuelta."],
      ],
    },
    {
      id: "ugece",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "presentar",
      captions: [
        [0, "Presentamos. Primero, la tasa: modelo 790, código 038. El importe sale al rellenarlo."],
        [6000, "Después, la solicitud electrónica en la UGE-CE, con el formulario firmado y los PDF ordenados."],
        [12000, "Un archivo por requisito, con el número del checklist en el nombre."],
        [17000, "Y guarda la tarjeta de embarque y el sello de entrada: pueden pedirte que pruebes que estabas en España al presentar."],
        [21500, "Te toca: prepara tu carpeta y tu tasa."],
      ],
    },
    {
      id: "plazos-tie",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Los plazos de Valeria. Presenta el uno de febrero de 2027."],
        [4500, "La UGE-CE tiene veinte días. La hoja calcula la fecha en días hábiles."],
        [9500, "Con la resolución, la empresa la da de alta el uno de marzo, antes de empezar a trabajar."],
        [14500, "Como la autorización dura más de seis meses, pide cita para la tarjeta de identidad de extranjero."],
        [19000, "Y la renovación: por dos años, en línea, y presentándola antes de que caduque."],
      ],
    },
    {
      id: "familia",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La familia. Cónyuge o pareja, hijos menores o dependientes y ascendientes a cargo."],
        [5000, "Pueden pedirlo a la vez que tú o después, y su autorización les deja trabajar en España sin restricciones."],
        [11000, "Necesitas el certificado de matrimonio o la prueba de la pareja, apostillado y traducido."],
        [16000, "Y el umbral sube: setenta y cinco por ciento del salario mínimo por el primero, veinticinco por cada uno más."],
      ],
    },
    {
      id: "beckham",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, Hacienda. El régimen especial de impatriados, el artículo 93 de la Ley del IRPF."],
        [5500, "Tributas al veinticuatro por ciento hasta seiscientos mil euros de base. Por encima, al cuarenta y siete."],
        [11500, "El año que llegas y los cinco siguientes, si no fuiste residente en España en los cinco anteriores."],
        [17000, "La ley nombra a quien trabaja por cuenta ajena con el visado de teletrabajo. Si eres autónomo, consúltalo antes: no es lo mismo."],
        [23000, "Valeria: sesenta mil euros por veinticuatro por ciento, catorce mil cuatrocientos de cuota."],
      ],
    },
    {
      id: "modelo-149",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "beckham",
      captions: [
        [0, "La trampa: el plazo. El modelo 149 se presenta en seis meses desde la fecha de inicio de actividad del alta en la Seguridad Social."],
        [7500, "Si se te pasa, no hay régimen para ese desplazamiento. No se puede pedir después."],
        [12500, "Alta de Valeria, uno de marzo. Límite: uno de septiembre. Ella lo presenta en marzo."],
        [17500, "En la sede de la Agencia Tributaria, con certificado digital, y adjuntando la carta de la empresa y la resolución."],
        [22000, "Te toca: calcula tu fecha y ponla en tu calendario."],
      ],
    },
    {
      id: "residencia-fiscal",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿Y cuándo eres residente fiscal? Más de ciento ochenta y tres días en España en el año, o aquí el centro de tus intereses."],
        [6500, "Si llegas después del dos de julio, ese año normalmente no lo eres. Tu primer año del régimen será el siguiente."],
        [12500, "Si tu país también te considera residente, desempata el convenio de doble imposición."],
        [17500, "Y pide a tu país el certificado de que dejas de ser residente allí. Te lo pedirán."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que retrasan o tumban el expediente."],
        [3500, "Una carta de empresa sin la frase del trabajo exclusivamente telemático."],
        [8500, "Un seguro de viaje, o con copago."],
        [13500, "Nóminas que no cuadran con el extracto del banco."],
        [18000, "Y el modelo 149 fuera de plazo: seis meses que no se recuperan."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "asesor",
      captions: [
        [0, "Antes de presentar, una revisión. Pega tu expediente en el prompt del kit."],
        [5000, "Te devuelve requisito por requisito qué documento lo prueba, qué caduca y qué falta."],
        [11000, "Y prepara las preguntas para tu abogada de extranjería y tu asesor fiscal."],
        [16000, "Ellos deciden. La inteligencia artificial sólo te ahorra la mitad de la consulta."],
        [19500, "Te toca: revisa tu expediente con el prompt."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final. Umbral cumplido con tus nóminas y tu familia."],
        [4500, "Checklist en verde: carta, registro mercantil, seguro, antecedentes, apostillas."],
        [9500, "Seguridad Social decidida. Tasa pagada. Solicitud lista."],
        [14000, "Y en tu calendario: resolución, alta, TIE, modelo 149 y renovación."],
        [18500, "Te toca: repasa la lista."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: expediente completo, plazos controlados y el veinticuatro por ciento a tiempo."],
        [5500, "Te llevas la hoja, la guía, los documentos modelo, el checklist, el calendario y los prompts."],
        [11000, "Siguiente challenge: Portugal, el visado D8 y el IFICI."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "supuestos",
      title: "Rellena tus supuestos",
      minutes: 4,
      steps: [
        "Abre costes-plazos-teletrabajo-espana.xlsx en Excel o en Google Sheets (Archivo › Importar › Subir) › pestaña Supuestos.",
        "Rellena lo amarillo: nacionalidad, vía (consulado o UGE-CE), tipo de relación y fecha de inicio, fecha de constitución de la empresa, ingresos brutos al mes y familiares.",
        "Pon la fecha prevista de solicitud y la de alta en la Seguridad Social: el cronograma y el calendario se calculan con ellas.",
        "Mira las celdas de control: «3 meses de relación» y «1 año de empresa» tienen que salir en verde.",
      ],
      copy: { label: "Copiar plantilla de supuestos", text: SUPUESTOS_TEMPLATE },
    },
    {
      id: "umbral",
      title: "Comprueba el umbral de ingresos",
      minutes: 4,
      steps: [
        "Pestaña Umbral: elige el año del SMI (2026 o 2027) según la fecha en que vas a presentar.",
        "Pon tus familiares: la hoja suma 75 % del SMI por el primero y 25 % por cada uno más.",
        "Compara con tus 3 últimas nóminas o facturas. Si no llegas, calcula el ahorro que cubre la diferencia durante toda la autorización.",
        "Pide al banco un certificado sellado de esos 3 meses y marca los cobros que coinciden con las nóminas.",
      ],
      links: [{ label: "SMI 2027 · RD 1013/2026 (BOE)", url: "https://www.boe.es/boe/dias/2026/11/19/pdfs/BOE-A-2026-24189.pdf" }],
    },
    {
      id: "documentos",
      title: "Marca tus documentos",
      minutes: 5,
      steps: [
        "Abre checklist-documentacion-apostillas.csv (o la pestaña Documentos): una fila por documento con apostilla, traducción y caducidad.",
        "Marca Tengo / Pedido / Falta. Empieza por lo que tarda: antecedentes penales y certificado del registro mercantil de la empresa.",
        "Envía a tu empresa la carta modelo de documentos-modelo-teletrabajo-espana.zip para que la pase a su papel y la firme.",
        "Busca un traductor jurado en la lista oficial de Exteriores para los documentos públicos que no estén en castellano.",
      ],
      copy: { label: "Copiar carta de la empresa", text: CARTA_EMPRESA },
      links: [{ label: "Guía UGE-CE · documentación titulares", url: "https://www.inclusion.gob.es/documents/d/unidadgrandesempresas/informacion-documentacion-titulares" }],
    },
    {
      id: "presentar",
      title: "Prepara la carpeta y la tasa",
      minutes: 4,
      steps: [
        "Rellena el modelo 790 código 038 y págalo: guarda el justificante (el importe sale en el propio modelo).",
        "Escanea en PDF un archivo por requisito, con el número del checklist en el nombre (01-pasaporte.pdf, 02-tasa-790-038.pdf…).",
        "Adapta el escrito explicativo del zip: índice de documentos y una línea por requisito con el artículo.",
        "Guarda la tarjeta de embarque y una foto del sello de entrada por si te piden probar que estabas en España.",
      ],
      links: [{ label: "UGE-CE · solicitudes", url: UGE_URL }],
    },
    {
      id: "beckham",
      title: "Calcula tu plazo del modelo 149",
      minutes: 5,
      steps: [
        "Pestaña Beckham: pon tu fecha de alta en la Seguridad Social (o la del certificado de legislación aplicable). La hoja da el límite de 6 meses.",
        "Comprueba las tres condiciones: no residente en España en los 5 años anteriores, desplazamiento por la vía del art. 93.1.b y sin establecimiento permanente.",
        "Importa calendario-obligaciones-espana.ics en tu calendario: avisos de resolución, alta, TIE, modelo 149 y renovación.",
        "Reserva ya la consulta fiscal para el mes del alta. Prepárala con el prompt de abajo.",
      ],
      copy: { label: "Copiar prompt para la consulta fiscal", text: PROMPT_BECKHAM },
      links: [{ label: "AEAT · modelo 149", url: M149_URL }],
    },
    {
      id: "asesor",
      title: "Revisa tu expediente con el prompt",
      minutes: 5,
      steps: [
        "Copia el prompt de revisión y pega debajo tu carta de empresa, la lista de documentos y el escrito explicativo (sin números de pasaporte ni datos bancarios).",
        "Corrige lo que marque como débil y apunta las preguntas en prompts-revision-expediente.md.",
        "Lleva esas preguntas a una abogacía de extranjería colegiada antes de presentar.",
      ],
      copy: { label: "Copiar prompt de revisión", text: PROMPT_REVISION },
    },
    {
      id: "revisa",
      title: "Repasa tu expediente",
      minutes: 3,
      steps: [
        "Umbral en verde con nóminas y extracto que coinciden.",
        "Checklist sin «Falta»: carta, registro mercantil, seguro sin copagos, antecedentes, apostillas y traducciones.",
        "Calendario con resolución, alta, TIE, modelo 149 y renovación.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Expediente de teletrabajo internacional + plan Beckham",
  template: TEMPLATE,
  filename: "expediente-teletrabajo-espana.md",
  checklist: [
    { key: "via", label: "Vía elegida", detail: "Consulado (visado de hasta 1 año) o UGE-CE desde España en estancia regular (residencia de hasta 3 años)." },
    { key: "relacion", label: "Relación y empresa", detail: "≥ 3 meses de relación y empresa con ≥ 1 año de actividad real, con contrato y registro mercantil." },
    { key: "clientes", label: "Límite del 20 %", detail: "Si eres profesional, facturación a empresas españolas ≤ 20 % de tu actividad; si eres empleado, sólo empresas de fuera." },
    { key: "perfil", label: "Título o experiencia", detail: "Título universitario, FP o escuela de negocios, o 3 años de experiencia acreditada." },
    { key: "umbral", label: "Umbral de ingresos", detail: "200 % del SMI vigente (+75 % y +25 % por familiar), brutos, con 3 nóminas y certificado bancario." },
    { key: "carta", label: "Carta de la empresa", detail: "Puesto, funciones, sueldo en euros, trabajo exclusivamente telemático y autorización desde España." },
    { key: "ss", label: "Seguridad Social", detail: "Alta en España (Régimen General o RETA) o certificado de legislación aplicable que cubra el teletrabajo." },
    { key: "seguro", label: "Seguro", detail: "Público, o privado autorizado en España sin copagos ni carencias (no de viaje ni de reembolso)." },
    { key: "apostillas", label: "Apostillas y traducciones", detail: "Documentos públicos extranjeros apostillados y con traducción jurada; antecedentes en vigor." },
    { key: "beckham", label: "Modelo 149 a tiempo", detail: "Fecha límite de 6 meses desde el alta calculada y en el calendario; consulta fiscal reservada." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Expediente de residencia por teletrabajo listo para la UGE-CE o el consulado y el modelo 149 del régimen Beckham con su fecha límite.",
  template: "Hoja de costes y plazos con umbral, cronograma y Beckham, guía senior, documentos modelo, checklist de apostillas, calendario .ics y prompts.",
  checklist: "Vía, relación y empresa, límite del 20 %, título, umbral, carta, Seguridad Social, seguro, apostillas y modelo 149.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Presentar la solicitud de residencia",
      pick: {
        name: "UGE-CE (Unidad de Grandes Empresas y Colectivos Estratégicos)",
        signup: UGE_URL,
        why: "Desde España y en estancia regular: residencia de hasta 3 años, resolución en 20 días con silencio positivo y tu estancia prorrogada mientras tanto.",
        plan: "Tasa modelo 790 código 038 (el importe sale al rellenar el modelo). Presentación electrónica con certificado digital o mediante representante.",
      },
      reason: "Si puedes entrar en España sin visado y estás en estancia regular, la UGE-CE te da de una vez una residencia de hasta 3 años en lugar de un visado de 1 año que luego hay que convertir. El consulado es la vía obligatoria si pides desde fuera. Una abogacía de extranjería colegiada te ahorra errores si tu caso tiene aristas (autónomo con cliente español, empresa propia, familia numerosa).",
      alternatives: [
        {
          name: "Consulado de España de tu demarcación (visado)",
          signup: "https://www.exteriores.gob.es/es/EmbajadasConsulados/Paginas/index.aspx",
          why: "La vía desde fuera: visado de hasta 1 año, resuelto en 10 días hábiles; 60 días antes de que caduque pides la residencia a la UGE-CE.",
          plan: "Tasa de visado según el consulado (consulta su tabla de tasas).",
        },
        {
          name: "Abogacía de extranjería colegiada (censo del CGAE)",
          signup: "https://www.abogacia.es/servicios/ciudadanos/censo-de-letrados/",
          why: "Comprueba que quien te representa está colegiado. Puede presentar en tu nombre con poder de representación.",
          plan: "Presupuesto: pide precio cerrado por escrito con lo que incluye (familia, TIE, renovación).",
        },
      ],
    },
    {
      job: "Contratar un seguro que valga",
      pick: {
        name: "Registro de entidades de la DGSFP",
        signup: "https://dgsfp.mineco.gob.es/es/Paginas/Iniciocarrousel.aspx",
        why: "Comprueba que la aseguradora está autorizada para operar en España antes de pagar la póliza.",
        plan: "Gratis. La póliza, según aseguradora, edad y cobertura: pide presupuesto con «sin copagos ni carencias» por escrito.",
      },
      reason: "La UGE-CE rechaza los seguros de viaje, los de reembolso y los que tienen copagos o carencias. El registro oficial te evita pagar una póliza que no vale. Si vas a tener alta en la Seguridad Social española, la guía de la UGE-CE dice que no hace falta el seguro (confírmalo en tu caso).",
      alternatives: [
        {
          name: "Alta en la Seguridad Social española (Import@ss)",
          signup: "https://portal.seg-social.gob.es/wps/portal/importass/importass/inicio",
          why: "Si tu empresa te da de alta en el Régimen General o tú en el RETA, ya tienes sanidad pública.",
          plan: "Cotización según régimen y base.",
        },
        {
          name: "Deel (Employer of Record en España)",
          signup: DEEL_EOR_URL,
          why: "Si tu empresa no quiere registrarse en la Tesorería, un EOR te contrata en España con alta y nómina española.",
          plan: "Lo contrata la empresa: presupuesto a medida. Ojo: con un empleador en España ya no es el visado de teletrabajo y cambia la vía.",
        },
      ],
    },
    {
      job: "Traducir y apostillar",
      pick: {
        name: "Lista oficial de traductores-intérpretes jurados (Exteriores)",
        signup: "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Traductores-Interpretes-Jurados.aspx",
        why: "Sólo valen las traducciones juradas de esta lista (o las de los consulados, legalizadas). Busca por idioma y provincia.",
        plan: "Precio libre por traductor: pide presupuesto por página o por documento.",
      },
      reason: "La UGE-CE exige traducción jurada de los documentos públicos que no estén en castellano; el currículum admite traducción simple. La apostilla se pide en el país que emite el documento, no en España.",
      alternatives: [
        {
          name: "Apostilla de La Haya (HCCH, autoridades por país)",
          signup: "https://www.hcch.net/es/instruments/conventions/authorities1/?cid=41",
          why: "Encuentra la autoridad que apostilla en tu país (en México, la SRE o las entidades federativas; en EE. UU., la Secretaría de Estado de cada estado).",
          plan: "Según el país.",
        },
        {
          name: "Legalización y apostilla (Exteriores)",
          signup: "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Legalizacion-y-apostilla.aspx",
          why: "Para países que no son del Convenio de La Haya: legalización consular y en el Ministerio.",
          plan: "Gratis la información.",
        },
      ],
    },
    {
      job: "Optar al régimen Beckham",
      pick: {
        name: "AEAT · modelo 149",
        signup: M149_URL,
        why: "La comunicación de opción al régimen especial (art. 93 LIRPF). Telemática, con documentación adjunta.",
        plan: "Gratis. Necesitas certificado digital o Cl@ve.",
      },
      reason: "Es un trámite gratis pero con plazo improrrogable: 6 meses desde la fecha de inicio de actividad del alta en la Seguridad Social. Presentarlo el mismo mes del alta es la mejor póliza de seguro de todo el proceso.",
      alternatives: [
        {
          name: "Certificado digital FNMT (persona física)",
          signup: "https://www.sede.fnmt.gob.es/certificados/persona-fisica",
          why: "Para firmar y presentar en la UGE-CE y en la AEAT. Necesitas NIE y acreditarte en una oficina.",
          plan: "Gratis.",
        },
        {
          name: "Cl@ve",
          signup: "https://clave.gob.es/clave_Home/registro.html",
          why: "Alternativa al certificado para muchos trámites de la AEAT.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    { file: "costes-plazos-teletrabajo-espana.xlsx", label: "Hoja de costes, plazos y Beckham", description: "Supuestos, Umbral (SMI 2026 y 2027 con familia), Documentos, Costes año 1 y siguientes, Cronograma día a día con días hábiles, Beckham con plazo del modelo 149, Alternativas con matriz ponderada y Fuentes. Caso de ejemplo inventado." },
    { file: "guia-senior-visado-teletrabajo-espana.docx", label: "Guía senior", description: "Requisitos con su artículo, consulado frente a UGE-CE, Seguridad Social, seguro, documentos, familia, TIE, renovación, residencia fiscal, Beckham, riesgos, pros y contras, cuándo no conviene y preguntas para tu abogacía y tu asesoría. Fuentes oficiales." },
    { file: "documentos-modelo-teletrabajo-espana.zip", label: "Documentos modelo (docx y md)", description: "Carta de la empresa, declaración responsable de antecedentes, compromiso de alta en la Seguridad Social, escrito explicativo para la UGE-CE, autorización de representación y carta al banco. Modelos genéricos que debe revisar un profesional." },
    { file: "checklist-documentacion-apostillas.csv", label: "Checklist de documentos y apostillas", description: "Cada documento con requisito, quién lo emite, apostilla, traducción jurada, caducidad y estado." },
    { file: "calendario-obligaciones-espana.ics", label: "Calendario de obligaciones (.ics)", description: "Resolución, alta, TIE, modelo 149, renta anual y renovación, con avisos." },
    { file: "calendario-obligaciones-espana.csv", label: "Calendario de obligaciones (.csv)", description: "Lo mismo en tabla, para Notion o tu gestor de tareas." },
    { file: "prompts-revision-expediente.md", label: "Prompts para revisar y preparar consultas", description: "Revisión del expediente, consulta fiscal Beckham, carta de la empresa y respuesta a un requerimiento de la UGE-CE." },
  ],
  tricks: [
    { title: "Presenta desde dentro y tu estancia se prorroga", body: "Si puedes entrar sin visado, pide la residencia a la UGE-CE durante tu estancia regular. La Ley 14/2013 (art. 76.1) dice que la solicitud prorroga tu estancia hasta que resuelvan, y la UGE-CE tiene 20 días: si no contesta, silencio positivo. Guarda la tarjeta de embarque y el sello de entrada: pueden pedirte que pruebes que estabas en España al presentar." },
    { title: "La frase que no puede faltar en la carta", body: "La guía de la UGE-CE pide que la carta de la empresa declare expresamente que el trabajo puede hacerse por medios telemáticos y que te autoriza a hacerlo desde España, con funciones y sueldo en euros. Sin esa frase, requerimiento seguro. Usa la carta modelo del kit." },
    { title: "Nóminas que cuadren con el extracto", body: "No basta con el contrato: la UGE-CE pide las nóminas o facturas de los 3 meses anteriores y un certificado bancario sellado del mismo periodo con los cobros marcados por separado. Si el banco no lo sella, pídeselo por escrito con la carta modelo del kit." },
    { title: "El 20 % sólo es para profesionales", body: "Si trabajas por cuenta ajena, sólo puedes trabajar para empresas de fuera de España. Si eres profesional, puedes facturar a empresas españolas hasta el 20 % de tu actividad, y siempre como relación profesional, nunca laboral. Lleva la cuenta por cliente en la hoja." },
    { title: "Seis meses que no se recuperan", body: "El modelo 149 se presenta como máximo en 6 meses desde la fecha de inicio de actividad que conste en el alta en la Seguridad Social (o en el documento que mantiene la de tu país). Fuera de plazo no hay régimen para ese desplazamiento. Preséntalo el mes del alta." },
    { title: "Beckham y autónomos: no es automático", body: "El art. 93.1.b.1º LIRPF nombra a quien trabaja por cuenta ajena con el visado de teletrabajo. Si facturas como autónomo, tu encaje depende de otras letras (actividad emprendedora, profesional altamente cualificado para empresas emergentes) y además no puedes obtener rentas por establecimiento permanente en España. Consúltalo antes de optar." },
    { title: "Llega antes de julio", body: "Para ser residente fiscal un año necesitas más de 183 días en España (o tener aquí el centro de tus intereses). Si llegas después del 2 de julio, normalmente ese año no eres residente y tu primer año de régimen será el siguiente. Planifícalo con tu asesoría." },
    { title: "El antecedente penal, el último", body: "El certificado de antecedentes tiene fecha, y la apostilla y la traducción jurada tardan. Pide todo lo demás primero y deja el antecedente para el final, para que no caduque mientras esperas otros papeles." },
  ],
};
