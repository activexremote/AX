import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 82 · Salir de España bien: residencia fiscal, exit tax,
//  paraísos y transparencia fiscal internacional. Línea GLOBAL.
//
//  Caso de EJEMPLO, inventado: Sara Ibáñez, 34 años, desarrolladora de
//  software autónoma en Barcelona, clientes en Alemania y EE. UU. Se muda a
//  Lisboa el 1 de febrero de 2027. Tiene un piso en Barcelona que alquilará
//  y 180.000 € en fondos. Ni cónyuge ni hijos. Las mismas cifras están en los
//  descargables (scripts/challenges/salir-espana/build.py).
//
//  Fuentes oficiales comprobadas el 4-12-2026: BOE (Ley 35/2006 del IRPF,
//  arts. 8.2, 9, 91, 93 y 95 bis; Ley 27/2014, art. 8; Orden HFP/115/2023
//  con la Orden HAC/649/2026; directrices del Plan de Control 2026) y AEAT
//  (modelo 030). Es información general, no asesoramiento: cada caso lo
//  revisa un asesor fiscal colegiado.
// ══════════════════════════════════════════════════════════

export const VERIFIED = "04/12/2026";

/** El caso, inventado. */
export const CASO = {
  nombre: "Sara Ibáñez",
  edad: 34,
  rol: "Desarrolladora de software autónoma",
  ciudad: "Barcelona",
  destino: "Lisboa (Portugal)",
  salida: "01/02/2027",
  facturacion: 95000,
  fondos: 180000,
  alquiler: 1300,
};

/** Días en España en 2027 del caso. */
export const DIAS_2027 = [
  { k: "Enero (antes de salir)", d: 31 },
  { k: "Semana Santa", d: 7 },
  { k: "Agosto", d: 10 },
  { k: "Navidad", d: 12 },
];
export const DIAS_TOTAL = 60;

/** Lista española de jurisdicciones no cooperativas tras la Orden HAC/649/2026. */
export const JNC = [
  "Anguila",
  "Bahréin",
  "Bermudas",
  "Fiji",
  "Guam",
  "Guernsey",
  "Isla de Man",
  "Islas Caimán",
  "Islas Malvinas",
  "Islas Marianas",
  "Islas Salomón",
  "Islas Turcas y Caicos",
  "Islas Vírgenes Británicas",
  "Islas Vírgenes de EE. UU.",
  "Jersey",
  "Palaos",
  "Samoa Americana",
  "Vanuatu",
];
export const JNC_FUERA = ["Barbados", "Dominica", "Gibraltar", "Samoa (offshore)", "Seychelles", "Trinidad y Tobago"];

export const CRITERIOS = [
  { k: "Convenio con España y fuera de la lista", w: 30 },
  { k: "Carga fiscal total", w: 20 },
  { k: "Residencia legal sencilla", w: 15 },
  { k: "Coste de vida", w: 10 },
  { k: "Horario con clientes y vida", w: 15 },
  { k: "Riesgo de inspección", w: 10 },
] as const;
export const DESTINOS = ["Portugal", "Andorra", "Emiratos", "Bahréin"] as const;
/** Notas 1–5 del caso (juicios, no datos de mercado). [criterio][destino]. */
export const NOTAS: readonly (readonly number[])[] = [
  [5, 5, 5, 1],
  [3, 4, 5, 5],
  [5, 2, 3, 3],
  [4, 2, 2, 3],
  [5, 4, 3, 2],
  [4, 3, 2, 1],
];
export const RESULTADO = [4.4, 3.7, 3.8, 2.45];

export const PROMPT_TEST = `Actúa como asistente para preparar una consulta con un asesor fiscal colegiado en España. No das asesoramiento: ordenas hechos y preguntas.

Mis datos de [año]:
- Días en España (con cada viaje): [lista]
- Dónde están mis ingresos (clientes, país desde el que trabajo): [ ]
- Dónde están mis bienes (inmuebles, cuentas, participaciones, fondos) y su valor: [ ]
- Cónyuge no separado legalmente e hijos menores: ¿dónde viven? [ ]
- Nuevo país de residencia y si tengo certificado de residencia fiscal: [ ]

Para cada criterio del art. 9.1 de la Ley 35/2006 del IRPF (183 días con ausencias esporádicas, núcleo de intereses económicos, presunción familiar) dime qué hecho me acerca o me aleja de ser residente en España y qué prueba lo acreditaría.
Después, lista 10 preguntas para mi asesor, ordenadas por riesgo. Marca con (confírmalo) todo lo que dependa de normativa que pueda haber cambiado.`;

export const PROMPT_DOSSIER = `Te pego mi checklist de pruebas de vida en [país] (CSV). Revísalo como lo revisaría un inspector:
1. Qué pruebas son fuertes (certificado de residencia fiscal, contrato de alquiler, empadronamiento o registro, seguridad social o sanidad local, declaración de impuestos allí) y cuáles débiles.
2. Qué falta para cada mes del año y qué señales en España podrían contradecirlo (vivienda disponible, cuentas con domicilio español, médico, coche, empresa dirigida desde España).
3. Un plan para cerrar cada hueco antes del 31 de diciembre.
No inventes requisitos: si no estás seguro, escribe (confírmalo).`;

export const PROMPT_ASESOR = `Prepara una reunión de 45 minutos con un asesor fiscal colegiado para dejar de ser residente fiscal en España.
Datos: me mudo a [país] el [fecha]; nacionalidad [ ]; actividad [ ]; bienes en España [ ]; participaciones en sociedades [valor y %]; familia [ ].
Agrupa 15 preguntas en: año de salida y último IRPF, modelo 030 y certificado de residencia, convenio aplicable (artículo 4), centro de intereses económicos, ganancias por cambio de residencia (art. 95 bis LIRPF), lista de jurisdicciones no cooperativas (art. 8.2 LIRPF), transparencia fiscal internacional (art. 91 LIRPF) y sede de dirección efectiva de mis sociedades, rentas que seguiré teniendo en España como no residente, y un posible regreso (art. 93 LIRPF).
Ordénalas por riesgo y deja hueco para la respuesta.`;

function eur(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
}

export const TEMPLATE = `# Salir de España bien · 45 MIN CHALLENGE · Global

> Información general comprobada el ${VERIFIED} en el BOE y la AEAT. No es asesoramiento fiscal: confírmalo
> con un asesor fiscal colegiado. Caso inventado: Sara Ibáñez, autónoma en Barcelona que se muda a Lisboa.

Descargables: plan-salida-espana.xlsx · guia-senior-salir-espana.docx · documentos-modelo-salida.zip ·
checklist-pruebas-vida-fuera.csv · calendario-salida-espana.ics · calendario-salida-espana.csv ·
prompts-salir-espana.md

## 1. La regla: la residencia es un hecho, no un trámite
Eres residente en España (art. 9.1 LIRPF) si se da CUALQUIERA:
- Más de 183 días en el año natural en España. Las ausencias esporádicas cuentan como días en España salvo
  que acredites tu residencia fiscal en otro país (certificado).
- El núcleo principal o la base de tus actividades o intereses económicos está en España.
- Se presume (salvo prueba en contrario) si viven aquí tu cónyuge no separado legalmente y tus hijos menores.
España no parte el año: o eres residente todo el año o no lo eres.

## 2. Pasos
1. Contador de días con cada viaje (pestaña Días). Caso: ${DIAS_TOTAL} días en España en 2027.
2. Modelo 030: domicilio en el extranjero y condición de no residente (3 meses).
3. Certificado de residencia fiscal del nuevo país, cada año.
4. Lista de jurisdicciones no cooperativas: si te vas a una y eres de nacionalidad española, sigues siendo
   contribuyente ese año y los 4 siguientes (art. 8.2 LIRPF). Lista vigente: Orden HFP/115/2023 modificada
   por la Orden HAC/649/2026 (salen Barbados, Dominica, Gibraltar, Samoa offshore, Seychelles y Trinidad y
   Tobago; entra Rusia por su régimen de holdings desde el 28-12-2026). Para periodos ya iniciados, se aplica la
   lista anterior.
5. Exit tax (art. 95 bis LIRPF): residente 10 de los últimos 15 años y participaciones de más de 4.000.000 €,
   o más del 25 % de una entidad valorada en más de 1.000.000 €.
6. Transparencia fiscal internacional (art. 91 LIRPF) y sede de dirección efectiva (art. 8 Ley 27/2014):
   mientras seas residente, tu sociedad extranjera puede tributar en tu IRPF o ser residente en España.
7. Rentas que sigues teniendo en España: IRNR (modelo 210), Patrimonio por obligación real.
8. Dossier de pruebas de vida fuera.

## 3. Caso
- Días en España 2027: ${DIAS_2027.map((d) => `${d.k} ${d.d}`).join(" · ")} = ${DIAS_TOTAL}.
- Fondos: ${eur(CASO.fondos)} → muy lejos de los umbrales del art. 95 bis.
- Piso alquilado en Barcelona: ${eur(CASO.alquiler)}/mes → IRNR como no residente.

## 4. Prompts
\`\`\`
${PROMPT_TEST}
\`\`\`

\`\`\`
${PROMPT_DOSSIER}
\`\`\`

\`\`\`
${PROMPT_ASESOR}
\`\`\`
`;

export const CHECKLIST = [
  { key: "hecho", label: "Sabes que es un hecho, no un trámite", detail: "Los tres criterios del art. 9.1 LIRPF y que España no parte el año." },
  { key: "dias", label: "Contador de días con cada viaje", detail: "Pestaña Días al día, con billetes y tarjetas de embarque guardados." },
  { key: "intereses", label: "Centro de intereses fuera", detail: "Trabajo, clientes, cuentas y bienes principales fuera; vivienda en España sin uso propio o alquilada." },
  { key: "030", label: "Modelo 030 presentado", detail: "Domicilio en el extranjero y no residente, con la fecha de efectos, en los 3 meses siguientes." },
  { key: "certificado", label: "Certificado de residencia fiscal", detail: "Del nuevo país, de cada año, guardado con su traducción si hace falta." },
  { key: "jnc", label: "Lista de no cooperativas comprobada", detail: "Tu destino no está en la lista vigente, o sabes que sigues tributando en España 5 años." },
  { key: "exit", label: "Exit tax descartado o planificado", detail: "Valor de tus participaciones frente a 4.000.000 € y 1.000.000 € con más del 25 %." },
  { key: "tfi", label: "Sociedades revisadas", detail: "TFI y sede de dirección efectiva: ninguna sociedad dirigida desde España." },
  { key: "no-residente", label: "Rentas en España ordenadas", detail: "Alquiler por IRNR (modelo 210), bancos avisados, baja de actividad y de autónomos si procede." },
  { key: "asesor", label: "Reunión con asesor colegiado", detail: "15 preguntas enviadas y dossier de pruebas revisado." },
] as const;

export const VIDEO: VideoScript = {
  slug: "salir-espana",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de la línea Global."],
        [3400, "Hoy aprendes a dejar de ser residente fiscal en España, y a hacerlo bien."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Esto es lo que te llevas."],
        [3000, "Un contador de días que te avisa en rojo. Un test de residencia con los tres criterios de la ley."],
        [9500, "Calculadoras de exit tax y de transparencia fiscal internacional."],
        [14500, "Y un dossier de pruebas de tu vida fuera, con el calendario de todo lo que hay que presentar."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Nuestro caso es inventado: Sara Ibáñez, 34 años, desarrolladora autónoma en Barcelona."],
        [6000, "Sus clientes están en Alemania y Estados Unidos. Se muda a Lisboa el 1 de febrero de 2027."],
        [12500, "Deja un piso en Barcelona que va a alquilar y tiene 180.000 euros en fondos."],
        [18000, "Ni cónyuge ni hijos. Las cifras del vídeo son las de su hoja."],
      ],
    },
    {
      id: "mito",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "El mito: «me doy de baja en Hacienda y ya está»."],
        [4000, "No. La residencia fiscal es un hecho, no un trámite. El modelo 030 comunica; no decide."],
        [11000, "Y España no parte el año: o eres residente todo el año o no lo eres."],
        [17000, "Por eso hoy montamos pruebas, no papeles sueltos. Y lo revisa un asesor fiscal colegiado."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "herramientas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Tres trabajos y una herramienta para cada uno."],
        [3500, "Comunicar el cambio: la sede de la Agencia Tributaria, con Cl@ve o certificado."],
        [9000, "Contar tus días y guardar las pruebas: Google Sheets y una carpeta en la nube."],
        [14500, "Y revisarlo: un asesor fiscal colegiado. Los tres son gratis menos el último, por presupuesto."],
      ],
    },
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Antes de empezar: identidad digital."],
        [3500, "Cl@ve, o el certificado de la FNMT. Pídelo antes de irte: luego cuesta más."],
        [9500, "Abre la sede de la AEAT en la ficha del modelo 030 y el BOE con la Ley del IRPF."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los siete archivos."],
        [3500, "El plan de salida en Excel, la guía senior y la carpeta de cartas modelo."],
        [9500, "El checklist de pruebas, el calendario en ICS y CSV, y los prompts."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "criterios",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "test",
      captions: [
        [0, "El artículo 9 de la Ley del IRPF. Basta con uno de estos criterios para ser residente."],
        [5000, "Uno: más de 183 días en España en el año natural."],
        [9000, "Dos: que aquí esté el núcleo principal de tus actividades o intereses económicos."],
        [14500, "Y la presunción: si aquí viven tu cónyuge no separado y tus hijos menores, se presume que tú también."],
        [21000, "Te toca: haz el test con tus datos."],
      ],
    },
    {
      id: "dias",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "dias",
      captions: [
        [0, "La pestaña Días. Cada estancia en España, con fecha de entrada y de salida."],
        [5000, "Ojo con la trampa: las ausencias esporádicas cuentan como días en España."],
        [10500, "Salvo que acredites tu residencia fiscal en otro país. Por eso el certificado vale oro."],
        [16000, "Sara: enero, Semana Santa, agosto y Navidad. Sesenta días en España en 2027."],
        [21500, "Te toca: apunta tus viajes."],
      ],
    },
    {
      id: "ano-salida",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El año de la salida."],
        [3000, "Sara se va el 1 de febrero de 2027. En 2026 es residente todo el año."],
        [8500, "En 2027 no lo es si se cumplen los tres criterios fuera. Y su último IRPF como residente es el de 2026."],
        [15000, "Si se fuera en septiembre, 2027 entero seguiría siendo un año de residente en España."],
      ],
    },
    {
      id: "centro",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El segundo criterio: el centro de intereses económicos."],
        [4000, "Mira dónde están tus ingresos y tus bienes. Sara cobra de Alemania y EE. UU. trabajando desde Lisboa."],
        [11000, "Su piso de Barcelona, alquilado a un tercero, no es una vivienda que use."],
        [16000, "Si tuviera una SL española dirigida por ella o la mayoría de su patrimonio aquí, el riesgo subiría."],
      ],
    },
    {
      id: "modelo030",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "modelo030",
      captions: [
        [0, "El modelo 030, en la sede de la Agencia Tributaria."],
        [4000, "Cambio de domicilio a una dirección en el extranjero y la casilla de no residente."],
        [10000, "Con la fecha desde la que tiene efectos el cambio de residencia."],
        [15000, "Plazo: tres meses desde el cambio. Y si eras autónoma, la baja de la actividad va por el 036 o el 037."],
        [20000, "Te toca: prepara tu 030."],
      ],
    },
    {
      id: "certificado",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "El documento que más pesa: el certificado de residencia fiscal del nuevo país."],
        [5000, "Lo emite la administración fiscal de allí, para un año concreto y a efectos del convenio."],
        [11000, "Te sirve para las ausencias esporádicas, para el artículo 4 del convenio y para que tus clientes no te retengan."],
        [17000, "Pídelo cada año. Ponlo en el calendario."],
      ],
    },
    {
      id: "jnc",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La regla de los paraísos: el artículo 8.2 de la Ley del IRPF."],
        [4500, "Si tienes nacionalidad española y te vas a una jurisdicción no cooperativa, sigues siendo contribuyente."],
        [10500, "Ese año y los cuatro siguientes: cinco en total."],
        [14500, "La lista cambió en junio de 2026: salen Gibraltar, Barbados, Dominica, Seychelles, Trinidad y Tobago y Samoa."],
        [20500, "Entra Rusia por su régimen de holdings. Y para periodos ya empezados, sigue la lista anterior."],
      ],
    },
    {
      id: "exit-tax",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El exit tax: el artículo 95 bis."],
        [3500, "Si has sido residente diez de los últimos quince años, al irte tributas por la plusvalía latente de tus acciones."],
        [10000, "Pero sólo si valen más de cuatro millones, o más de uno con más del 25 por ciento de una entidad."],
        [16000, "Sara tiene 180.000 euros en fondos: no le aplica."],
        [20000, "Si te vas a la UE, puedes pedir no pagar salvo que vendas en diez años. Hay que comunicarlo."],
      ],
    },
    {
      id: "tfi",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "estructura",
      captions: [
        [0, "Las estructuras que salen caras: transparencia fiscal internacional y sede de dirección efectiva."],
        [5500, "Mientras seas residente, si controlas el 50 por ciento de una sociedad extranjera que paga menos del 75 por ciento de lo que pagaría aquí..."],
        [13000, "...sus rentas pueden imputarse en tu IRPF. Artículo 91."],
        [17000, "Y si la diriges desde España, la sociedad puede ser residente en España. Artículo 8 de la Ley del Impuesto sobre Sociedades."],
        [22500, "Te toca: revisa tus sociedades."],
      ],
    },
    {
      id: "no-residente",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Lo que sigue en España cuando ya no eres residente."],
        [3500, "El alquiler del piso de Sara tributa por el impuesto de no residentes: modelo 210."],
        [9000, "Residente en la UE, al 19 por ciento y con gastos deducibles."],
        [13000, "Y avisa a tus bancos: certificado de no residente y dirección nueva."],
        [17500, "Si tus bienes en España son grandes, revisa también Patrimonio por obligación real."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "inspeccion",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Qué mira Hacienda."],
        [3000, "Su plan de control de 2026 lo dice: simulación de la residencia fiscal fuera de España y uso indebido de convenios."],
        [10000, "Las señales típicas: vivienda disponible aquí, empadronamiento, médico de cabecera, coche, cuentas con domicilio español."],
        [17000, "Y gastos con tarjeta aquí más de seis meses. Cada una se contesta con una prueba."],
      ],
    },
    {
      id: "dossier",
      chapter: "optimizacion",
      ms: 24000,
      checkpoint: "dossier",
      captions: [
        [0, "El dossier: una carpeta por año."],
        [3500, "Certificado de residencia fiscal, contrato de alquiler, registro como residente allí, sanidad y seguridad social."],
        [10500, "Declaración de impuestos allí, extractos, recibos, billetes y el contador de días."],
        [16500, "Si un inspector te escribe dentro de cuatro años, lo abres y contestas en una tarde."],
        [20000, "Te toca: monta tu carpeta."],
      ],
    },
    {
      id: "beckham",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "¿Y si vuelves?"],
        [3000, "El régimen de desplazados, artículo 93: si no has sido residente en los cinco años anteriores."],
        [9000, "Tributas al 24 por ciento hasta 600.000 euros, el año de llegada y los cinco siguientes. Con requisitos."],
        [15000, "Y si aplazaste el exit tax y vuelves sin vender en cinco años, la deuda se extingue."],
      ],
    },
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Lo que sabe quien lo ha hecho muchas veces."],
        [3500, "Sal antes de que acabe el primer semestre y no vuelvas a sumar días por inercia."],
        [9000, "Lleva el contador cada trimestre, no en diciembre."],
        [13500, "Da tu certificado de residencia a tus clientes españoles: evita retenciones que luego cuesta recuperar."],
        [19000, "Y consulta la lista de no cooperativas en el BOE el día que decidas, no en un blog."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Creer que el 030 te hace no residente. Arreglo: pruebas."],
        [8500, "Contar los días a ojo. Arreglo: el contador con cada viaje."],
        [13500, "Dejar la sociedad española dirigida desde aquí. Arreglo: revisar la sede de dirección efectiva."],
        [18500, "Irse a una jurisdicción de la lista. Arreglo: cinco años más en España, o otro destino."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "La reunión con tu asesor fiscal colegiado."],
        [3500, "Quince preguntas en ocho bloques, del año de salida a un posible regreso."],
        [9500, "Envíale el test, el contador y el dossier 48 horas antes."],
        [14000, "El prompt prepara preguntas. La respuesta, el asesor."],
        [17500, "Te toca: prepara la reunión."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "calendario",
      chapter: "resultado",
      ms: 20000,
      checkpoint: "calendario",
      captions: [
        [0, "El calendario de tu salida."],
        [3000, "Salida, modelo 030 en tres meses, último IRPF como residente y revisión del contador cada trimestre."],
        [10000, "El certificado de residencia, cada año. Impórtalo y no pierdas un plazo."],
      ],
    },
    {
      id: "prueba",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Comprobación final."],
        [3000, "Test en verde, sesenta días en España, 030 preparado y destino fuera de la lista."],
        [9000, "Exit tax y transparencia descartados, dossier montado y reunión pedida."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya sabes salir de España bien: con hechos, pruebas y plazos."],
        [5000, "Te llevas el plan, la guía, las cartas, el checklist, el calendario y los prompts."],
        [11000, "Siguiente challenge: Andorra, SL y residencia activa."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "test",
      title: "Haz el test de residencia con tus datos",
      minutes: 4,
      steps: [
        "Abre plan-salida-espana.xlsx → pestaña Test.",
        "Responde las celdas amarillas: centro de intereses, cónyuge e hijos, certificado del nuevo país, destino y nacionalidad.",
        "Mira el semáforo de C14: si sale «Residente en España» o «Revisa», lee el apartado 2 de guia-senior-salir-espana.docx.",
      ],
      copy: { label: "Copiar prompt del test", text: PROMPT_TEST },
    },
    {
      id: "dias",
      title: "Apunta tus días en España",
      minutes: 4,
      steps: [
        "plan-salida-espana.xlsx → pestaña Días: cambia el año en C3.",
        "Una fila por estancia en España: entrada en B y salida en C (amarillo). Borra las del caso.",
        "Mira el total en F20 y el aviso en F21 (rojo a partir de 150 días).",
        "Guarda en una carpeta de la nube los billetes de cada viaje.",
      ],
      copy: { label: "Copiar fórmula de días por estancia", text: "=MAX(0;MIN(C6;FECHA($C$3;12;31))-MAX(B6;FECHA($C$3;1;1))+1)" },
    },
    {
      id: "modelo030",
      title: "Prepara tu modelo 030",
      minutes: 4,
      steps: [
        "Entra en sede.agenciatributaria.gob.es/Sede/procedimientos/G321.shtml con Cl@ve o certificado.",
        "Revisa qué casillas tocan: domicilio en el extranjero, condición de no residente y fecha de efectos.",
        "Apunta en la pestaña Calendario la fecha límite (3 meses desde el cambio).",
        "Si eres autónoma o autónomo, apunta también la baja en la actividad (036/037) y en la Seguridad Social.",
      ],
    },
    {
      id: "estructura",
      title: "Revisa exit tax y sociedades",
      minutes: 4,
      steps: [
        "plan-salida-espana.xlsx → pestaña ExitTax: pon el valor de tus participaciones y tus años de residencia.",
        "Pestaña TFI: si tienes una sociedad fuera, rellena participación, impuesto pagado y medios.",
        "Si cualquiera sale «Aplica» o «Riesgo», añádelo como primera pregunta para tu asesor.",
      ],
    },
    {
      id: "dossier",
      title: "Monta tu carpeta de pruebas",
      minutes: 5,
      steps: [
        "Abre checklist-pruebas-vida-fuera.csv en Google Sheets.",
        "Crea en tu nube una carpeta por año con las subcarpetas del checklist.",
        "Marca lo que ya tienes y pon fecha a lo que te falta.",
        "Pega el checklist en el prompt del dossier para encontrar huecos.",
      ],
      copy: { label: "Copiar prompt del dossier", text: PROMPT_DOSSIER },
    },
    {
      id: "asesor",
      title: "Prepara la reunión con tu asesor",
      minutes: 5,
      steps: [
        "Abre prompts-salir-espana.md y genera las 15 preguntas con tus datos.",
        "Busca un asesor fiscal colegiado (Colegio de Economistas o de Gestores Administrativos de tu provincia) y pide presupuesto.",
        "Envíale 48 horas antes el test, el contador de días y la lista del dossier.",
      ],
      copy: { label: "Copiar prompt para el asesor", text: PROMPT_ASESOR },
    },
    {
      id: "calendario",
      title: "Importa el calendario de tu salida",
      minutes: 4,
      steps: [
        "Google Calendar → Configuración → Importar y exportar → sube calendario-salida-espana.ics.",
        "Cambia las fechas del caso por las tuyas en calendario-salida-espana.csv y vuelve a importarlo si hace falta.",
        "Comprueba con tu asesor las fechas de la campaña de la renta del año de salida.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Salir de España bien · plan, pruebas y prompts",
  template: TEMPLATE,
  filename: "salir-espana-plan.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu salida de España planificada: test de residencia, días contados, 030 preparado, exit tax y TFI revisados y dossier de pruebas.",
  template: "Plan de salida .xlsx (días, test, exit tax, TFI, lista), guía senior, cartas modelo, checklist de pruebas, calendario y prompts.",
  checklist: "Hecho y no trámite, días, intereses, 030, certificado, lista no cooperativa, exit tax, sociedades, rentas en España y asesor.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Comunicar el cambio de domicilio y residencia a la AEAT",
      pick: {
        name: "Sede de la AEAT · modelo 030",
        signup: "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G321.shtml",
        why: "El trámite oficial para el domicilio en el extranjero y la condición de no residente.",
        plan: "Gratis. Necesitas Cl@ve, certificado electrónico o número de referencia.",
      },
      reason:
        "Es la única vía oficial y deja constancia con fecha. Las alternativas no compiten: son la llave para entrar. Pide Cl@ve o el certificado de la FNMT antes de irte, porque desde fuera la identificación se complica.",
      alternatives: [
        {
          name: "Cl@ve",
          signup: "https://clave.gob.es/clave_Home/registro.html",
          why: "Identidad digital para la sede de la AEAT y otras administraciones.",
          plan: "Gratis.",
        },
        {
          name: "Certificado de persona física (FNMT)",
          signup: "https://www.sede.fnmt.gob.es/certificados/persona-fisica",
          why: "Certificado electrónico que sirve también para firmar.",
          plan: "Gratis; la acreditación de identidad es presencial o por videoidentificación (consulta las opciones).",
        },
      ],
    },
    {
      job: "Contar tus días y guardar las pruebas",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "El contador del kit con fórmulas, en el móvil y compartible con tu asesor.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason:
        "Necesitas un registro vivo que actualizas en cada viaje y que tu asesor puede ver. Sheets abre el .xlsx del kit sin perder fórmulas, guarda el historial de versiones (útil como prueba de cuándo apuntaste cada viaje) y se edita desde el móvil en el aeropuerto.",
      alternatives: [
        {
          name: "Excel para la web",
          signup: "https://excel.cloud.microsoft/",
          why: "Si tu asesor trabaja en Excel.",
          plan: "Gratis con cuenta Microsoft.",
        },
        {
          name: "Google Drive",
          signup: "https://drive.google.com",
          why: "La carpeta del dossier, una por año, junto al contador.",
          plan: "Gratis hasta 15 GB.",
        },
      ],
    },
    {
      job: "Revisar tu caso con un profesional",
      pick: {
        name: "Consejo General de Economistas (asesores fiscales colegiados)",
        signup: "https://economistas.es/",
        why: "Colegiación y registro de economistas asesores fiscales; desde ahí llegas al colegio de tu provincia.",
        plan: "Presupuesto del profesional que elijas.",
      },
      reason:
        "Un tema así lo firma alguien colegiado y con seguro de responsabilidad civil. El Consejo de Economistas reúne a los asesores fiscales colegiados; los gestores administrativos también son colegiados y la AEDAF agrupa a asesores fiscales especializados.",
      alternatives: [
        {
          name: "Consejo General de Gestores Administrativos",
          signup: "https://www.consejogestores.org/",
          why: "Gestores colegiados en todas las provincias.",
          plan: "Presupuesto.",
        },
        {
          name: "AEDAF (Asociación Española de Asesores Fiscales)",
          signup: "https://www.aedaf.es/es",
          why: "Asociación de asesores fiscales especializados.",
          plan: "Presupuesto.",
        },
      ],
    },
  ],
  files: [
    {
      file: "plan-salida-espana.xlsx",
      label: "Plan de salida (Excel / Google Sheets)",
      description:
        "Diez pestañas: Instrucciones, Test (art. 9 LIRPF con semáforo), Días (contador por estancia), ExitTax (art. 95 bis), TFI (art. 91), Lista (no cooperativas con los cambios de 2026), Destinos (matriz ponderada), Costes, Calendario y Fuentes. Viene con el caso inventado de Sara.",
    },
    {
      file: "guia-senior-salir-espana.docx",
      label: "Guía senior para salir de España (Word)",
      description:
        "Criterios, año de salida, 030, certificado, convenios, regla de los 5 años, exit tax, TFI, sede de dirección efectiva, no residentes, regreso, señales de inspección, pros y contras y preguntas para tu asesor, con fuentes del BOE y la AEAT.",
    },
    {
      file: "documentos-modelo-salida.zip",
      label: "Cartas y documentos modelo (docx y md)",
      description:
        "Comunicación a bancos, carta a clientes con tu certificado de residencia, petición del certificado al nuevo país, índice del dossier anual, comunicación de la opción del art. 95 bis y guion del 030. Modelos para revisar con tu asesor.",
    },
    {
      file: "checklist-pruebas-vida-fuera.csv",
      label: "Checklist de pruebas de vida fuera (CSV)",
      description: "Cada prueba con su fuerza, quién la emite, cada cuánto y dónde guardarla.",
    },
    {
      file: "calendario-salida-espana.ics",
      label: "Calendario de la salida (ICS)",
      description: "Salida, modelo 030, última renta como residente, revisiones trimestrales del contador y certificado anual.",
    },
    {
      file: "calendario-salida-espana.csv",
      label: "Calendario de la salida (CSV)",
      description: "Las mismas fechas con su fuente, para adaptarlas a tu caso.",
    },
    {
      file: "prompts-salir-espana.md",
      label: "Prompts para el test, el dossier y el asesor",
      description: "Ordenan tus hechos y preparan preguntas. No sustituyen a tu asesor fiscal colegiado.",
    },
  ],
  tricks: [
    {
      title: "Las ausencias esporádicas cuentan como días en España",
      body: "Para los 183 días se suman las ausencias esporádicas salvo que acredites tu residencia fiscal en otro país (art. 9.1.a LIRPF). Sin certificado de residencia del nuevo país, un año «fuera» puede contar como un año dentro. Pídelo en cuanto puedas y cada año.",
    },
    {
      title: "España no parte el año: sal en el primer semestre",
      body: "O eres residente todo el año o no lo eres. Si te vas en septiembre, ese año sigues siendo residente en España por todo. Si te vas en enero o febrero y no vuelves a sumar días por inercia, el año de salida puede ser ya de no residente.",
    },
    {
      title: "Gibraltar salió de la lista, pero no para 2026",
      body: "La Orden HAC/649/2026 sacó de la lista a Gibraltar, Barbados, Dominica, Samoa (offshore), Seychelles y Trinidad y Tobago, pero su disposición transitoria aplica la lista anterior a los periodos impositivos no concluidos: para el IRPF de 2026 siguen en la lista. Y Rusia entra (régimen de holdings) desde el 28-12-2026.",
    },
    {
      title: "Los 5 años sólo afectan a quien tiene nacionalidad española",
      body: "El art. 8.2 LIRPF se aplica a personas de nacionalidad española que acreditan su nueva residencia en una jurisdicción no cooperativa: ese año y los 4 siguientes siguen siendo contribuyentes. Comprueba la lista vigente en el BOE el día que decidas.",
    },
    {
      title: "El exit tax tiene umbrales altos y opción UE",
      body: "Sólo aplica si fuiste residente 10 de los 15 años anteriores y tus participaciones superan 4.000.000 €, o 1.000.000 € con más del 25 % de una entidad. Si te vas a la UE/EEE con intercambio de información, puedes optar por tributar sólo si vendes en 10 años, comunicándolo a la AEAT.",
    },
    {
      title: "Tu sociedad no se muda contigo",
      body: "Una SL española dirigida desde España sigue siendo residente aquí, y una sociedad extranjera dirigida desde España puede serlo (art. 8 de la Ley 27/2014). Mientras seas residente, además, la TFI puede imputarte sus rentas pasivas o sin medios (art. 91 LIRPF). Decide dónde se toman las decisiones antes de mudarte.",
    },
    {
      title: "Da tu certificado de residencia a tus clientes españoles",
      body: "Como no residente, un cliente español puede tener que retenerte. Con tu certificado de residencia fiscal y el convenio aplicable, la retención puede reducirse o no aplicarse según la renta. Envíalo con la primera factura del año y confírmalo con tu asesor.",
    },
    {
      title: "El historial de versiones también es prueba",
      body: "Lleva el contador de días en Google Sheets y actualízalo en cada viaje. El historial de versiones muestra cuándo apuntaste cada estancia: junto a billetes y tarjetas de embarque, es un registro difícil de discutir.",
    },
  ],
};
