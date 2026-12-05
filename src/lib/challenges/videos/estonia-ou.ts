import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 66 · Estonia: OÜ 100 % online con e-Residency
//  Línea GLOBAL · versión PRO.
//
//  El caso que se construye en pantalla es INVENTADO: Daniel Ferraz,
//  desarrollador de software argentino que vive en Buenos Aires, factura a dos
//  clientes B2B de Alemania y Países Bajos (también ficticios) y abre
//  «Ferraz Labs OÜ». Su contador en Argentina revisa la residencia y la
//  transparencia fiscal allí; el vídeo enseña a hacer esa comprobación, no la
//  da por hecha. Y dedica una escena entera al caso contrario: si vives en
//  España, la OÜ puede ser residente fiscal en España.
//
//  Datos comprobados el 4–5 dic. 2026 en fuentes oficiales: e-resident.gov.ee
//  (e-Residency 150 €, registro 265 €, persona de contacto 200–400 €/año,
//  recogida en Madrid, Barcelona, Buenos Aires…), emta.ee (22/78 sobre lo que
//  se reparte desde 2025; IVA general 24 % desde el 1 jul. 2025; umbral de
//  40.000 € y 3 días hábiles para el alta), ariregister.rik.ee (capital
//  mínimo 0,01 €), boe.es (art. 8 y 100 de la Ley 27/2014) y las páginas de
//  precios de Xolo, 1Office, LHV y Wise. No es asesoramiento legal ni fiscal.
//
//  Los descargables salen de scripts/challenges/estonia-ou/build.py: las
//  cifras de aquí (COSTES, IMPUESTO) son las de esa hoja.
// ══════════════════════════════════════════════════════════

export const CASE = {
  person: "Daniel Ferraz",
  city: "Buenos Aires",
  company: "Ferraz Labs OÜ",
  revenue: 96000,
  expenses: 18000,
  capital: 2500,
  dividend: 30000,
} as const;

/** Coste del caso (EUR, sin IVA): partida, año 1, año siguiente. Sale de la hoja Costes. */
export const COSTES = [
  { k: "e-Residency (tasa estatal)", y1: 150, y2: 0, src: "e-resident.gov.ee" },
  { k: "Tasa de registro (265 €)", y1: 0, y2: 0, src: "Incluida por Xolo" },
  { k: "Xolo Leap Standard · 99 €/mes", y1: 990, y2: 1188, src: "xolo.io · 2 meses gratis" },
  { k: "Wise Business · apertura", y1: 60, y2: 0, src: "wise.com" },
  { k: "Asesoría en tu país", y1: 1200, y2: 1200, src: "Ilustrativo: pide la tuya" },
] as const;
export const TOTAL_Y1 = COSTES.reduce((a, c) => a + c.y1, 0);
export const TOTAL_Y2 = COSTES.reduce((a, c) => a + c.y2, 0);

/** 22/78 sobre el dividendo neto (emta.ee, desde 2025). */
export const CIT_RATE = 22 / 78;
export const IMPUESTO = {
  neto: CASE.dividend,
  cit: Math.round(CASE.dividend * CIT_RATE * 100) / 100,
  bruto: Math.round(CASE.dividend * (1 + CIT_RATE) * 100) / 100,
} as const;

export const PERFIL_TEMPLATE = `Dónde vivo y dónde soy residente fiscal hoy:
Días al año que paso en cada país:
Dónde está mi familia, mi casa y mi centro de intereses:
Desde dónde dirigiré la OÜ (quién decide, firma y maneja la cuenta):
Actividad y clientes (país, B2B/B2C):
Facturación prevista año 1 y gastos:
¿Quiero dejar beneficio dentro o repartirlo todo?:
Ciudad de recogida de la e-Residency:
Asesor en mi país de residencia (nombre y si conoce la OÜ):`;

export const PERFIL_EXAMPLE = `Residencia: Buenos Aires (Argentina) · caso ficticio
Días: 330 en Argentina, 35 de viaje
Centro de intereses: Argentina (vivienda, pareja, cuentas)
Dirección de la OÜ: Daniel, desde Buenos Aires
Actividad: desarrollo de software B2B · 2 clientes en Alemania y Países Bajos
Año 1: 96.000 € de ingresos, 18.000 € de gastos
Beneficio: retener el año 1; repartir 30.000 € netos el año 2
Recogida: Buenos Aires
Asesor: contador en Buenos Aires, revisa residencia y transparencia fiscal`;

export const PROMPT_TRIAJE = `Actúa como analista que prepara una reunión con un asesor fiscal colegiado. No me asesores: ordena mi caso.
Mi perfil:
[pega tu perfil]

Quiero abrir una OÜ en Estonia con e-Residency. Dime, con fuentes oficiales (URL) y fecha:
1. Dónde soy residente fiscal según la ley de mi país (días, centro de intereses) y qué dudas hay.
2. Dónde tendría la OÜ su sede de dirección efectiva si la dirijo desde donde vivo, y qué dice el convenio
   de doble imposición entre Estonia y mi país (artículo 4, regla de desempate).
3. Si mi país tiene transparencia fiscal internacional (CFC) que pudiera imputarme el beneficio retenido.
4. Si existe establecimiento permanente en mi país.
5. Cómo tributaría yo el dividendo y una retribución de administrador en mi país.
Marca con (verificar) cada punto y termina con 10 preguntas para mi asesor.`;

export const PROMPT_PROVEEDOR = `Voy a contratar un proveedor para mi OÜ en Estonia. Te pego su página de precios y sus condiciones.
[pega el texto]
Hazme una tabla: qué incluye (registro, tasa de 265 €, domicilio legal, persona de contacto, contabilidad mensual,
declaraciones TSD y KMD, informe anual, IVA y VIES), qué NO incluye, límites (transacciones, socios, ingresos),
permanencia mínima, penalizaciones y extras con su precio. Luego, 8 preguntas para pedirle por escrito antes de pagar.`;

export const PROMPT_DOCS = `Revisa este documento modelo de mi OÜ (te lo pego). No eres abogado: señala lo que un profesional estonio
debería revisar. Comprueba: datos de la sociedad y del registro, que decide el órgano correcto (socio único o
consejo), fechas, importes, firmas digitales, referencias a la Ley de Sociedades Mercantiles de Estonia (Äriseadustik)
y cualquier frase que pueda crear un reparto encubierto de beneficios. Devuélveme una lista de cambios y de dudas.`;

export const PROMPT_ASESOR = `Prepara 15 preguntas para mi asesor fiscal (país: [tu país]) sobre mi OÜ estonia.
Datos: vivo en [ciudad], dirijo la OÜ desde [lugar], facturación [importe], quiero repartir [importe] el año [n].
Bloques: residencia de la sociedad, transparencia fiscal, establecimiento permanente, cómo tributo el dividendo y
la retribución de administrador, convenio con Estonia, obligaciones informativas en mi país, qué pasa si me mudo.
Ordénalas por riesgo.`;

export const MOTIVACION =
  "I run a software development business serving B2B clients in the European Union and want to establish and manage an Estonian private limited company (OÜ) online, with an Estonian service provider for legal address, contact person and accounting.";

export const TEMPLATE = `# Estonia: OÜ 100 % online con e-Residency · 45 MIN CHALLENGE PRO

> Información general, comprobada en fuentes oficiales el 4 dic. 2026. **No es asesoramiento legal ni fiscal.**
> El caso (Daniel Ferraz y Ferraz Labs OÜ) es inventado. Confirma tu caso con un asesor fiscal colegiado
> de tu país de residencia y con un profesional en Estonia.

Descargables: costes-plazos-ferraz-labs-ou.xlsx · guia-senior-estonia-ou.docx · modelos-documentos-estonia-ou.zip ·
calendario-obligaciones-estonia.ics · calendario-obligaciones-estonia.csv · prompts-revision-estonia-ou.md

## 1. Antes de nada: ¿te sirve?

| Tu situación | Semáforo | Por qué |
|---|---|---|
| Vives en España y diriges la OÜ desde aquí | Rojo | La sociedad puede ser residente fiscal en España por su sede de dirección efectiva (art. 8 Ley 27/2014); además, transparencia fiscal internacional (art. 100) |
| Vives en Estonia | Verde | Es el caso para el que está pensada |
| Vives en otro país y tu asesor lo confirma por escrito | Ámbar | Depende de sus reglas de residencia, CFC y del convenio con Estonia |
| «No soy residente en ningún sitio» | Rojo | Casi nunca es cierto, y con CRS tu banco informa de tus cuentas |

## 2. Tu perfil

${PERFIL_TEMPLATE}

Ejemplo (ficticio):
${PERFIL_EXAMPLE}

## 3. Trámites en orden

1. **e-Residency** en e-resident.gov.ee: 150 €, unos 30 minutos. Verificación: unos 30 días; entrega en el punto de recogida: 2–5 semanas. Recogida en persona, con huellas y el mismo documento de la solicitud (Madrid, Barcelona, Buenos Aires, Ciudad de México, São Paulo…).
2. **Proveedor**: domicilio legal y persona de contacto (200–400 €/año según e-resident.gov.ee) o un paquete con contabilidad.
3. **Registro** en el portal del registro mercantil (ariregister.rik.ee): tasa estatal 265 €, de 15 min a 1 h con la tarjeta.
4. **Capital**: mínimo 0,01 € desde el 1 feb. 2023; se confirma la aportación al registrar.
5. **Cuenta** de empresa (de 1 h a 1 semana) e **IVA** si toca (umbral de 40.000 €, alta en 3 días hábiles tras superarlo; voluntaria antes).

## 4. Coste del caso (EUR, sin IVA)

| Partida | Año 1 | Año siguiente | Fuente |
|---|---|---|---|
${COSTES.map((c) => `| ${c.k} | ${c.y1} € | ${c.y2} € | ${c.src} |`).join("\n")}
| **Total** | **${TOTAL_Y1} €** | **${TOTAL_Y2} €** | |

## 5. Impuesto: sólo cuando repartes

Beneficio retenido y reinvertido: 0 % en la sociedad. Al repartir: 22/78 del dividendo neto (emta.ee).
Ejemplo: 30.000 € netos → 8.461,54 € de impuesto (22 % sobre 38.461,54 €). Cómo tributa Daniel ese dividendo
en su país lo dice su asesor. Ojo con los repartos encubiertos (gastos personales, préstamos al socio): tributan igual.

## 6. Calendario

- Día 10 de cada mes: TSD (si ese mes hubo retribuciones o repartos) y pago del impuesto.
- Día 20 de cada mes: declaración de IVA (KMD) y, si facturas B2B a la UE, declaración VD.
- 30 de junio: informe anual del ejercicio anterior en el registro.

## 7. Prompts

\`\`\`
${PROMPT_TRIAJE}
\`\`\`

\`\`\`
${PROMPT_PROVEEDOR}
\`\`\`

\`\`\`
${PROMPT_DOCS}
\`\`\`

\`\`\`
${PROMPT_ASESOR}
\`\`\`

Fuentes: e-resident.gov.ee · ariregister.rik.ee · emta.ee · learn.e-resident.gov.ee · boe.es (Ley 27/2014, art. 8 y 100) ·
hacienda.gob.es (convenios) · xolo.io/zz-en/pricing · 1office.co · lhv.ee/en/price-list · wise.com/es/pricing/business.
`;

export const CHECKLIST = [
  { key: "triaje", label: "Semáforo de residencia hecho", detail: "Dónde vives, desde dónde se dirige la OÜ y qué dice tu asesor, por escrito. Si vives en España, rojo salvo que un asesor lo justifique." },
  { key: "eres", label: "e-Residency solicitada", detail: "Formulario enviado, 150 € pagados, foto válida y punto de recogida elegido, con el mismo pasaporte que llevarás a recogerla." },
  { key: "proveedor", label: "Proveedor elegido con lo que no incluye", detail: "Tabla de incluido / no incluido, permanencia mínima y extras; condiciones guardadas en PDF." },
  { key: "capital", label: "Nombre y capital decididos", detail: "Nombre libre en el registro, capital elegido (mínimo 0,01 €) y sabes cómo y cuándo se aporta." },
  { key: "registro", label: "Solicitud de registro preparada", detail: "Domicilio, persona de contacto, consejo, socio, actividad y correo; firma con la tarjeta y 265 €." },
  { key: "banca", label: "Cuenta y cobro listos", detail: "Cuenta de empresa con IBAN y facturas con número de registro, IVA si aplica y mención de inversión del sujeto pasivo." },
  { key: "iva", label: "Decisión de IVA tomada", detail: "Registro voluntario o al superar 40.000 € (3 días hábiles); declaraciones KMD y VD el día 20." },
  { key: "costes", label: "Coste año 1 y siguientes", detail: "Hoja Costes con tus presupuestos, incluida la asesoría de tu país; cronograma con fechas." },
  { key: "calendario", label: "Calendario importado", detail: "El .ics en tu calendario: días 10 y 20 de cada mes y 30 de junio." },
  { key: "asesor", label: "Reunión con el asesor preparada", detail: "15 preguntas enviadas con 48 h y respuestas por escrito antes de repartir nada." },
] as const;

export const VIDEO: VideoScript = {
  slug: "estonia-ou",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO de la línea Global."],
        [3600, "Hoy montamos una OÜ en Estonia, 100 % online, con e-Residency y sin pisar Tallin."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El resultado: la OÜ registrada con un proveedor de paquete cerrado, la cuenta abierta y la contabilidad en marcha."],
        [6500, "Con el coste del primer año y de los siguientes, el cronograma día a día y el calendario de obligaciones."],
        [13000, "Y algo que casi nadie te enseña: cuándo una OÜ NO te sirve."],
        [17500, "El caso es inventado: Daniel Ferraz, desarrollador, vive en Buenos Aires."],
      ],
    },
    {
      id: "semaforo",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Primero, el semáforo. La OÜ es estonia, pero tú vives en algún sitio."],
        [4500, "Si vives en Estonia: verde. Es para lo que está pensada."],
        [8500, "Si vives en otro país y tu asesor de allí lo revisa por escrito: ámbar."],
        [13500, "Si vives en España y la diriges desde aquí: rojo. Lo vemos a fondo en un momento."],
        [19500, "Y «no soy residente en ningún sitio»: rojo. Tu banco informa de tus cuentas a tu país."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para constituir y llevar la contabilidad comparamos tres caminos."],
        [4000, "Xolo Leap: registro, domicilio, persona de contacto y contabilidad en un paquete. Desde 59 euros al mes."],
        [10500, "1Office: 315 euros de alta y 195 al año de domicilio y contacto, pero la contabilidad va aparte."],
        [16000, "O hacerlo tú en el registro con un contable. Más barato sobre el papel, más horas y más riesgo."],
        [21000, "Gana Xolo para Daniel: un precio cerrado que incluye lo que más se olvida."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Abre estas pestañas: e-Residency, el registro mercantil y la agencia tributaria estonia, la EMTA."],
        [6500, "Xolo y Wise Business, de momento sólo para mirar precios."],
        [10500, "Y el BOE, para el artículo 8 de la Ley del Impuesto sobre Sociedades."],
        [15500, "Necesitarás tu pasaporte, una foto reciente y una tarjeta de pago."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Descarga los seis archivos."],
        [3000, "La hoja de costes y plazos, con el cronograma y la comparativa con otros países."],
        [8000, "La guía senior, la carpeta de documentos modelo, el calendario en ICS y CSV y los prompts."],
      ],
    },
    {
      id: "perfil",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "triaje",
      captions: [
        [0, "Pestaña Triaje. Nueve preguntas antes de pagar nada."],
        [4500, "Daniel vive en Buenos Aires: 330 días al año, casa y pareja allí."],
        [9500, "Dirigirá la OÜ desde Buenos Aires. Su contador revisa residencia y transparencia fiscal en Argentina."],
        [16000, "La hoja pinta el semáforo: ámbar, con informe del asesor. Puede seguir."],
        [20000, "Te toca: rellena tu triaje."],
      ],
    },
    {
      id: "espana",
      chapter: "preparacion",
      ms: 30000,
      captions: [
        [0, "Ahora, el gran aviso. Si vives en España."],
        [3500, "Artículo 8 de la Ley del Impuesto sobre Sociedades: es residente en España la sociedad que tiene aquí su sede de dirección efectiva."],
        [10500, "Si decides, firmas y mueves la cuenta desde Valencia, la OÜ puede tributar en España como una SL."],
        [16500, "El convenio con Estonia desempata por la sede de dirección efectiva. Y además está el artículo 100: transparencia fiscal internacional."],
        [23000, "Estonia no está en la lista española de jurisdicciones no cooperativas, pero eso no te salva. Consulta a un asesor colegiado de los dos países."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "solicitud",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Empezamos. e-resident.gov.ee, botón Apply."],
        [4000, "Datos personales tal como salen en el pasaporte. Una letra distinta y te lo devuelven."],
        [9500, "La foto: fondo claro, sin sombras, reciente. Es el motivo de rechazo más tonto."],
        [14500, "La motivación: una frase concreta. Empresa de desarrollo de software para clientes de la UE."],
        [20000, "Punto de recogida: Buenos Aires. Pagamos 150 euros y listo."],
      ],
    },
    {
      id: "recogida",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "solicita",
      captions: [
        [0, "Y ahora, esperar con método."],
        [3000, "Unos 30 días de verificación y de 2 a 5 semanas hasta que la tarjeta llega a tu punto de recogida."],
        [9000, "Recoges en persona: huellas y el mismo documento que usaste en la solicitud."],
        [14000, "En casa: lector de tarjetas, la app DigiDoc4 y los PIN del sobre. Prueba a firmar un PDF."],
        [19500, "Te toca: envía tu solicitud."],
      ],
    },
    {
      id: "proveedor",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "proveedor",
      captions: [
        [0, "Mientras llega la tarjeta, cerramos proveedor."],
        [3500, "Xolo Leap Standard: 99 euros al mes más IVA. Un socio, hasta 50 ventas y 20 compras al mes."],
        [9500, "Incluye la tasa de registro, domicilio, contabilidad, declaraciones e informe anual."],
        [14500, "Aparte: correcciones y retrasos, de 100 a 200 euros; ayuda en auditoría; y la liquidación, 499."],
        [19000, "Y su promoción: dos meses gratis si te das de alta antes del 31 de enero, con seis meses de permanencia. Te toca."],
      ],
    },
    {
      id: "nombre-capital",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Nombre y capital."],
        [2500, "En el registro buscamos «Ferraz Labs». Libre. Ojo a los nombres parecidos: te los pueden rechazar."],
        [9000, "Capital mínimo: un céntimo desde febrero de 2023."],
        [13000, "Pero con menos de 2.500 euros, si la empresa no paga, puedes responder hasta esa cifra."],
        [18500, "Daniel pone 2.500 y lo confirma al registrar. Es dinero de la empresa, no un gasto."],
      ],
    },
    {
      id: "registro",
      chapter: "workshop",
      ms: 30000,
      checkpoint: "registro",
      captions: [
        [0, "Con la tarjeta en el lector, entramos en el portal del registro mercantil."],
        [4500, "Sociedad de responsabilidad limitada. Nombre, domicilio y persona de contacto: los que da Xolo."],
        [11000, "Consejo de administración: Daniel. Socio único: Daniel, cien por cien."],
        [16000, "Actividad principal: programación informática. Correo y web."],
        [20500, "Firmamos con el PIN2 y pagamos la tasa de 265 euros. De 15 minutos a una hora."],
        [25500, "Te toca: prepara tu solicitud."],
      ],
    },
    {
      id: "documentos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La carpeta de documentos modelo."],
        [3000, "Decisión del socio único que nombra el consejo. Decisión de reparto de dividendo."],
        [8500, "Checklist del contrato de domicilio y persona de contacto, carta al banco y checklist de documentación."],
        [14000, "Son modelos editables. Los revisa un profesional estonio antes de firmarlos."],
      ],
    },
    {
      id: "banca",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La cuenta. Comparamos Wise Business, LHV y Revolut Business."],
        [5000, "Wise: 60 euros una vez, sin cuota mensual, IBAN en euros y cambio al tipo real."],
        [11000, "LHV, banco estonio: con socios no residentes, 300 euros de solicitud y 30 al mes. Y puede decir que no."],
        [17000, "Ten a mano el extracto del registro, la estructura y una descripción del negocio con tus clientes."],
      ],
    },
    {
      id: "iva",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "IVA. El tipo general estonio es del 24 % desde el 1 de julio de 2025."],
        [5000, "El alta es obligatoria al pasar de 40.000 euros de operaciones con lugar de entrega en Estonia. Tienes tres días hábiles."],
        [12000, "Daniel factura servicios B2B a Alemania y Países Bajos: inversión del sujeto pasivo, sin IVA estonio."],
        [18000, "Se registra de forma voluntaria para tener número de IVA y comprueba el de sus clientes en VIES."],
      ],
    },
    {
      id: "impuesto",
      chapter: "workshop",
      ms: 30000,
      checkpoint: "costes",
      captions: [
        [0, "El impuesto de sociedades estonio. Lo que no repartes no tributa."],
        [4500, "Lo que repartes paga 22/78 del dividendo neto. Es el 22 % sobre el bruto."],
        [10000, "Daniel reparte 30.000 euros netos el año 2: la OÜ paga 8.461,54 de impuesto."],
        [16000, "Gastos personales, préstamos al socio o regalos se tratan como reparto encubierto. Pagan igual."],
        [21500, "Y el dividendo, Daniel lo declara en su país. Te toca: tu hoja de costes."],
      ],
    },
    {
      id: "mensual",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "calendario",
      captions: [
        [0, "Cada mes, tres fechas."],
        [2500, "Día 10: la declaración TSD si hubo retribuciones o repartos, y el pago."],
        [7500, "Día 20: el IVA, modelo KMD, y la declaración VD de servicios a la UE."],
        [12500, "30 de junio: el informe anual del ejercicio anterior."],
        [17000, "Con Xolo las prepara tu contable; tú subes facturas y recibos. Te toca: importa el calendario."],
      ],
    },
    {
      id: "sueldo",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "¿Cómo te pagas? Dos vías."],
        [3000, "Retribución como miembro del consejo: Estonia la grava y puede llevar impuesto social."],
        [9000, "O dividendo: 22/78 en la sociedad y lo que diga tu país."],
        [14000, "La mezcla depende de tu residencia. Pide el cálculo al contable y a tu asesor."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "trucos",
      chapter: "optimizacion",
      ms: 28000,
      captions: [
        [0, "Lo que hace quien ha abierto muchas."],
        [3000, "Pide la e-Residency con el pasaporte que llevarás a la recogida, y que no caduque antes."],
        [9000, "Compra el lector de tarjetas antes de recogerla y prueba DigiDoc4 el mismo día."],
        [14000, "Contrata el proveedor antes de registrar: el domicilio y la persona de contacto se piden en el formulario."],
        [20000, "Y separa a fondo: nada personal pagado con la tarjeta de la empresa."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que cuestan dinero."],
        [2500, "Creer que la OÜ te saca de Hacienda. No: depende de dónde vives y desde dónde diriges."],
        [8000, "Olvidar el informe anual: el registro puede acabar disolviendo la sociedad."],
        [13000, "Sacar dinero sin acta de reparto. Y no contar la asesoría de tu país en el coste."],
      ],
    },
    {
      id: "asesor",
      chapter: "optimizacion",
      ms: 22000,
      checkpoint: "asesor",
      captions: [
        [0, "La reunión con tu asesor."],
        [2500, "Quince preguntas en ocho bloques: residencia, transparencia, establecimiento permanente, dividendos…"],
        [9000, "La primera, siempre: ¿dónde está la sede de dirección efectiva de mi OÜ?"],
        [14000, "Envíalas con 48 horas y pide la respuesta por escrito. Te toca."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "checklist",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final."],
        [2500, "Semáforo, e-Residency, proveedor, nombre y capital, registro, banco, IVA, costes, calendario y asesor."],
        [10000, "Daniel: 2.400 euros el primer año y 2.388 los siguientes, más el impuesto cuando reparta."],
        [16000, "Unas once semanas de la solicitud a la primera factura."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu OÜ, con números, fechas y sabiendo cuándo no te conviene."],
        [5000, "Te llevas la hoja, la guía, los modelos, el calendario y los prompts."],
        [10500, "Siguiente challenge: Irlanda, una Ltd con sustancia real."],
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
        "Abre costes-plazos-ferraz-labs-ou.xlsx → pestaña Triaje: sustituye las respuestas amarillas por las tuyas.",
        "Mira el semáforo (celda B14): si sale «ROJO», para aquí y lleva el caso a tu asesor antes de pagar nada.",
        "Si vives en España, lee la sección «Si vives en España» de guia-senior-estonia-ou.docx.",
        "Pega tu perfil en el prompt de abajo (ChatGPT o la IA que uses) y guarda las 10 preguntas que te devuelve.",
      ],
      copy: { label: "Copiar prompt de triaje", text: PROMPT_TRIAJE },
    },
    {
      id: "solicita",
      title: "Solicita tu e-Residency",
      minutes: 5,
      steps: [
        "e-resident.gov.ee → Apply: datos exactamente como en el pasaporte que llevarás a la recogida.",
        "Foto reciente con fondo claro; motivación en una frase concreta (copia la de abajo y adáptala).",
        "Elige el punto de recogida (Madrid, Barcelona, Buenos Aires, Ciudad de México…) y paga 150 €.",
        "Escribe la fecha de solicitud en la pestaña Cronograma (B4): la hoja calcula las fechas siguientes.",
      ],
      copy: { label: "Copiar motivación (inglés)", text: MOTIVACION },
      links: [{ label: "Solicitar e-Residency", url: "https://www.e-resident.gov.ee/become-an-e-resident/" }],
    },
    {
      id: "proveedor",
      title: "Elige proveedor con lo que no incluye",
      minutes: 4,
      steps: [
        "Abre las páginas de precios de Xolo y 1Office (enlaces en las herramientas del challenge).",
        "Pega cada página en el prompt de abajo y compara las tablas de incluido / no incluido.",
        "Pestaña Costes de la hoja: cambia la fila del proveedor si eliges otro.",
        "Guarda en PDF las condiciones del que elijas (permanencia, penalizaciones, extras).",
      ],
      copy: { label: "Copiar prompt del proveedor", text: PROMPT_PROVEEDOR },
    },
    {
      id: "registro",
      title: "Prepara la solicitud de registro",
      minutes: 5,
      steps: [
        "ariregister.rik.ee → busca tu nombre y dos variantes; anótalas en la ficha de datos para el registro.",
        "Decide el capital (mínimo 0,01 €) y apunta cómo y cuándo lo aportarás.",
        "Rellena la ficha «datos-para-el-registro» de modelos-documentos-estonia-ou.zip: domicilio, persona de contacto, consejo, socio, actividad, correo.",
        "Con la tarjeta: firma con el PIN2 y paga los 265 € (o deja que los cubra tu proveedor si los incluye).",
      ],
      links: [{ label: "Portal del registro mercantil", url: "https://ariregister.rik.ee/eng" }],
    },
    {
      id: "costes",
      title: "Pon tus números en la hoja",
      minutes: 5,
      steps: [
        "Pestaña Costes: cambia los importes amarillos por tus presupuestos (incluida la asesoría de tu país).",
        "Mira el total del año 1 (E10) y el de los años siguientes (F10).",
        "Pestaña Impuesto: escribe en B4 el dividendo neto que quieres repartir y mira el 22/78 que paga la OÜ.",
        "Pestaña Cronograma: comprueba la fecha estimada de la primera factura.",
      ],
      copy: { label: "Copiar fórmula del impuesto", text: "=ROUND(B4*22/78,2)" },
    },
    {
      id: "calendario",
      title: "Importa el calendario de obligaciones",
      minutes: 3,
      steps: [
        "Google Calendar → Configuración → Importar y exportar → sube calendario-obligaciones-estonia.ics.",
        "Abre el CSV y quita las líneas de IVA si no te registras.",
        "Pon un aviso 5 días antes de cada fecha para mandar facturas y recibos a tu contable.",
      ],
    },
    {
      id: "asesor",
      title: "Prepara la reunión con tu asesor",
      minutes: 4,
      steps: [
        "Abre prompts-revision-estonia-ou.md y genera tus 15 preguntas con el prompt de abajo.",
        "Añade las dudas que quedaron en (verificar) en el triaje.",
        "Envíalas con 48 h junto con la pestaña Costes y pide la respuesta por escrito.",
      ],
      copy: { label: "Copiar prompt de preguntas", text: PROMPT_ASESOR },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "OÜ en Estonia: triaje, trámites, costes y calendario",
  template: TEMPLATE,
  filename: "estonia-ou-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu OÜ en marcha con e-Residency, proveedor de precio cerrado, cuenta, IVA decidido y un semáforo de residencia hecho.",
  template: "Hoja de costes y plazos, guía senior, carpeta de documentos modelo, calendario .ics y .csv, comparativa y prompts.",
  checklist: "Triaje, e-Residency, proveedor, capital, registro, banca, IVA, costes, calendario y asesor.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Constituir la OÜ y llevar la contabilidad mensual",
      pick: {
        name: "Xolo Leap (Standard)",
        signup: "https://www.xolo.io/zz-en/pricing",
        why: "Paquete cerrado: tasa de registro, domicilio legal, contabilidad, declaraciones estonias e informe anual.",
        plan: "Starter 59 €/mes (sólo 12 meses o hasta 4.000 € de ingresos), Standard 99 €/mes, Pro 139 €/mes, Premium desde 259 €/mes; + IVA.",
        deal: { text: "Alta antes del 31 ene. 2027: 2 meses gratis y la tasa de constitución incluida (permanencia mínima de 6 meses).", url: "https://www.xolo.io/zz-en/pricing" },
      },
      reason:
        "Daniel necesita lo que más se olvida —domicilio, persona de contacto, declaraciones mensuales e informe anual— por un precio cerrado. Xolo lo incluye en todos sus planes y publica los extras (correcciones de 100 a 200 €, liquidación 499 €). 1Office es más barato si sólo quieres domicilio y contacto; hacerlo por tu cuenta sólo compensa si ya tienes contable en Estonia.",
      alternatives: [
        {
          name: "1Office (Start)",
          signup: "https://1office.co/estonia/product/start-a-company-in-estonia-online-eresident/",
          why: "Lo mínimo: constitución, domicilio en Tallin y persona de contacto, con módulo de facturas.",
          plan: "315 € una vez y 195 €/año + IVA de domicilio y contacto; contabilidad e IVA aparte.",
        },
        {
          name: "Por tu cuenta: e-Business Register + contable",
          signup: "https://ariregister.rik.ee/eng",
          why: "Registro directo con tu tarjeta y un proveedor de domicilio y contacto elegido por ti.",
          plan: "Tasa estatal 265 €; persona de contacto 200–400 €/año (e-resident.gov.ee); contable: presupuesto.",
        },
      ],
    },
    {
      job: "Cuenta de empresa y cobros en euros",
      pick: {
        name: "Wise Business",
        signup: "https://wise.com/register/?profileType=BUSINESS",
        why: "IBAN en euros y datos de cuenta en otras divisas, sin cuota mensual y con cambio al tipo real.",
        plan: "Comisión única de apertura de 60 €, sin cuota mensual (wise.com/es/pricing/business).",
      },
      reason:
        "Una OÜ de e-resident necesita una cuenta que se abra en remoto y que cobre por SEPA. Wise lo hace por 60 € una vez y sin cuota. Un banco estonio como LHV da más servicios, pero cobra a las empresas con socios no residentes y puede rechazar la solicitud; Revolut da tarjetas y control de gastos con cuota mensual.",
      alternatives: [
        {
          name: "LHV (banco estonio)",
          signup: "https://www.lhv.ee/en/business-client",
          why: "Banco local con cuenta de empresa estonia; útil si tienes vínculo real con Estonia.",
          plan: "Empresa estonia con socios no residentes: 300 € de solicitud (no reembolsable) y 30 €/mes (lhv.ee/en/price-list).",
        },
        {
          name: "Revolut Business",
          signup: "https://business.revolut.com/signup",
          why: "Tarjetas para gastos, multidivisa y control desde el móvil.",
          plan: "De pago mensual: Basic desde 10 €/mes, Grow 35 €/mes, Scale 125 €/mes (precios de España; confirma los de tu país).",
        },
      ],
    },
    {
      job: "Revisar documentos y preparar preguntas para el asesor",
      pick: {
        name: "ChatGPT (Proyectos)",
        signup: "https://auth.openai.com/create-account",
        why: "Un proyecto con tus reglas («no me asesores», «marca verificar») y los documentos de tu OÜ.",
        plan: "Gratis con límites; Plus 23 €/mes en España (chatgpt.com/es-ES/pricing).",
      },
      reason:
        "Los prompts del challenge ordenan tu caso y preparan preguntas; no sustituyen a un asesor. Un proyecto guarda las instrucciones y los modelos para no repetirlos en cada chat.",
      alternatives: [
        {
          name: "Perplexity",
          signup: "https://www.perplexity.ai/pro",
          why: "Cada frase con su enlace: útil para contrastar una cifra con la fuente oficial.",
          plan: "Gratis; Pro 20 USD/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Exporta el informe a Google Docs para compartirlo con tu asesor.",
          plan: "Gratis con uso limitado; Google AI Pro de pago.",
        },
      ],
    },
  ],
  files: [
    {
      file: "costes-plazos-ferraz-labs-ou.xlsx",
      label: "Costes, plazos, impuesto y comparativa (Excel)",
      description:
        "Siete pestañas: Instrucciones, Triaje (semáforo con fórmula), Costes (año 1 y siguientes por concepto, con fuente), Impuesto (22/78 y repartos), Cronograma día a día con fechas, Comparativa ponderada con Bulgaria, Irlanda y SL española, y Fuentes oficiales.",
    },
    {
      file: "guia-senior-estonia-ou.docx",
      label: "Guía senior de la OÜ (Word)",
      description:
        "Requisitos, pasos, documentos, banca, obligaciones, riesgos, pros y contras, «si vives en España», cuándo no conviene y preguntas para el proveedor y para tu asesor.",
    },
    {
      file: "modelos-documentos-estonia-ou.zip",
      label: "Carpeta de documentos modelo (zip)",
      description:
        "Decisión del socio único que nombra el consejo, decisión de reparto de dividendo, checklist del contrato de domicilio y persona de contacto, carta al banco, ficha de datos para el registro y checklist de documentación. Modelos editables que revisa un profesional estonio.",
    },
    {
      file: "calendario-obligaciones-estonia.ics",
      label: "Calendario de obligaciones (.ics)",
      description: "Días 10 (TSD) y 20 (KMD y VD) de cada mes y 30 de junio (informe anual), para importar en Google Calendar u Outlook.",
    },
    {
      file: "calendario-obligaciones-estonia.csv",
      label: "Calendario de obligaciones (CSV)",
      description: "Las mismas fechas de 2027 con la obligación, quién la prepara y la fuente.",
    },
    {
      file: "prompts-revision-estonia-ou.md",
      label: "Prompts de triaje, proveedor, documentos y asesor",
      description: "Cuatro prompts largos para ordenar tu caso, comparar proveedores, revisar modelos y preparar la reunión con tu asesor, sin sustituirlo.",
    },
  ],
  tricks: [
    {
      title: "El pasaporte de la solicitud es el de la recogida",
      body: "La recogida exige el mismo documento que usaste al solicitar. Si tu pasaporte caduca en los próximos meses, renuévalo antes de pedir la e-Residency: si no, tendrás que empezar de nuevo.",
    },
    {
      title: "Contrata domicilio y persona de contacto antes de registrar",
      body: "El formulario del registro pide el domicilio legal y la persona de contacto. Si los contratas antes, registras en una sola sesión; si no, la solicitud se queda a medias.",
    },
    {
      title: "Capital de 2.500 € si te lo puedes permitir",
      body: "Desde 2023 basta un céntimo, pero con menos de 2.500 € puedes responder hasta esa cifra si la sociedad no paga. Aportar 2.500 € no es un gasto: es dinero de la empresa que usa en su actividad.",
    },
    {
      title: "Registro voluntario de IVA si facturas B2B a la UE",
      body: "Tus servicios a empresas de otros países de la UE van con inversión del sujeto pasivo, pero un número de IVA da credibilidad y te deja deducir el IVA de proveedores estonios como el propio Xolo. Confírmalo con tu contable.",
    },
    {
      title: "Nada de gastos personales en la tarjeta de la empresa",
      body: "En Estonia, lo que pagas por ti con dinero de la OÜ se trata como reparto encubierto y paga el 22/78 igual que un dividendo. Separa cuentas y tarjetas desde el primer día.",
    },
    {
      title: "Lee la permanencia antes de aprovechar una promoción",
      body: "La de Xolo (2 meses gratis y la tasa de constitución) exige 6 meses: si te vas antes, devuelves lo regalado. Calcula el coste con la permanencia incluida en la pestaña Costes.",
    },
    {
      title: "La primera pregunta al asesor: desde dónde se dirige la OÜ",
      body: "Quién decide, firma y maneja la cuenta, y desde qué país. Si es desde España, la OÜ puede ser residente aquí (art. 8 Ley 27/2014) y todo el plan cambia.",
    },
  ],
};
