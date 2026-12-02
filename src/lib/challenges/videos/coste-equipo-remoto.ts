import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 16 · Cuánto cuesta realmente contratar un equipo remoto (PRO)
//
//  El caso que se construye en pantalla: «Brisa Labs», un SaaS de reservas
//  para clínicas veterinarias con sede en Valencia que contrata sus tres
//  primeros perfiles fuera de España. Es inventado: no es un cliente ni una
//  marca real, y todas las cifras son ILUSTRATIVAS (tipos de cotización de
//  ejemplo consultados el 2 dic. 2026). La narración lo repite y manda a la
//  calculadora, a la fuente oficial y a un profesional.
//
//  Deel (partner de ActiveXRemote): se usa su calculadora pública de costes
//  de empleo, siempre con el enlace con UTM de bienvenida/deel.ts. Nunca se
//  habla de precios de Deel: la columna «Cuota proveedor» se rellena con el
//  presupuesto que pida el alumno, y en la hoja se deja a cero.
//
//  Herramientas, por orden: calculadora de costes de empleo de Deel, Google
//  Sheets (con el .xlsx descargable), Wise Business (pagar al contractor en
//  otra divisa) y el presupuesto de un proveedor de EOR.
// ══════════════════════════════════════════════════════════

const UTM = "utm_source=activexremote&utm_medium=partner&utm_campaign=acreditacion";
export const DEEL_CALC_URL = `https://www.deel.com/es/employee-cost-calculator/?${UTM}`;
const DEEL_SIGNUP_URL = `https://app.deel.com/signup?${UTM}`;

export const ROLES_CSV = `Rol,País,Modalidad,Moneda,Salario o tarifa anual,Licencias €/mes,Contratación €,Solape con Valencia,Idioma de trabajo
Backend sénior,Polonia,EOR,EUR,48000,85,3500,Misma hora (CET),Inglés
Diseño de producto,Portugal,EOR,EUR,34000,110,2500,−1 h (WET),Inglés y portugués
Soporte al cliente,Colombia,Contractor,USD,24000,60,1200,−6 h (COT) · solape 9:00–13:00 de Colombia,Español`;

export const ROLES_TEMPLATE = `Empresa y ciudad:
Presupuesto máximo del equipo el año 1 (€):
Horas de solape que necesitas (hora de España):

Rol 1 · país · modalidad (EOR / entidad propia / contractor) · moneda · salario o tarifa anual · licencias €/mes · coste de selección €
Rol 2 · …
Rol 3 · …`;

export const FORMULAS = `Hoja «Equipo» (fila 5 = primer rol; tabla de países en Supuestos!A16:F20)

F5  Salario en €        =IF(D5="USD",E5*Supuestos!$B$5,E5)
G5  Cargas empleador %  =IF(C5="Contractor",0,VLOOKUP(B5,Supuestos!$A$16:$F$20,2,FALSE))
H5  Coste empleador     =F5*(1+G5)+IF(C5="Contractor",0,VLOOKUP(B5,Supuestos!$A$16:$F$20,3,FALSE))
J5  Operativos / año    =I5*12+Supuestos!$B$8/Supuestos!$B$9+Supuestos!$B$10+Supuestos!$B$11+VLOOKUP(B5,Supuestos!$A$16:$F$20,4,FALSE)*12+VLOOKUP(B5,Supuestos!$A$16:$F$20,5,FALSE)
L5  Coste de divisa     =IF(D5="EUR",0,F5*Supuestos!$B$6)
N5  Total año 1         =H5+J5+K5+L5+M5
O5  Mensual medio       =N5/12
P5  Sobrecoste vs. salario =N5/F5-1

N9  Total equipo        =SUM(N5:N7)
N10 Contingencia        =N9*Supuestos!$B$7
N11 Total con contingencia =N9+N10
N12 % del presupuesto   =N11/Supuestos!$B$4

Tipo de cambio en Google Sheets (Supuestos!B5):
=GOOGLEFINANCE("CURRENCY:USDEUR")

Google Sheets en español traduce las funciones y usa punto y coma:
=SI(D5="USD";E5*Supuestos!$B$5;E5) · =BUSCARV(B5;Supuestos!$A$16:$F$20;2;FALSO)`;

export const PROMPT_AUDIT = `Actúa como controller financiero de una startup que contrata en remoto en varios países.
Te pego mi presupuesto de equipo (exportado de una hoja de cálculo, separado por tabuladores).
1. Señala, fila por fila, los costes que faltan o parecen bajos: cargas del empleador, pagas extra, costes obligatorios del país (seguros, revisiones médicas, compensación del teletrabajo), equipo y su envío, licencias, selección, divisa, cuota del proveedor y provisión para el fin de contrato.
2. Marca con «RIESGO DE CLASIFICACIÓN» los contractors cuya descripción se parezca a un empleo (horario fijo, exclusividad, dirección diaria, herramientas y marca de la empresa).
3. Dame tres preguntas concretas para el proveedor de EOR y tres para una asesoría laboral del país.
No inventes tipos de cotización ni importes: si no sabes una cifra, dilo y dime en qué fuente oficial mirarla.
Responde en una tabla: Fila · Problema · Por qué importa · Qué hacer.

PRESUPUESTO:
[pega aquí la hoja Equipo]`;

export const TEMPLATE = `# Calculadora de coste real de un equipo remoto · 45 MIN CHALLENGE PRO

> Caso de ejemplo inventado (Brisa Labs, Valencia). Todas las cifras son ILUSTRATIVAS:
> los tipos de cotización cambian cada año y por situación. Saca los tuyos de la
> calculadora de costes de empleo y de la fuente oficial de cada país, pide
> presupuesto al proveedor y confírmalo con una asesoría antes de hacer una oferta.
> Esto no es asesoramiento legal, laboral ni fiscal.

## 1. El modelo en una línea

Coste real año 1 = salario en € × (1 + cargas del empleador %) + costes obligatorios del país
+ operativos (licencias, equipo amortizado y su envío, formación, viaje, teletrabajo)
+ selección (pago único) + coste de divisa + cuota del proveedor
… y encima, una contingencia del 5 %.

## 2. Los roles del ejemplo

${ROLES_CSV}

Plantilla para los tuyos:

${ROLES_TEMPLATE}

## 3. Supuestos (hoja «Supuestos», celdas amarillas)

| Celda | Supuesto | Ejemplo |
|---|---|---|
| B4 | Presupuesto año 1 | 140.000 € |
| B5 | Tipo USD → EUR | 0,86 (en Sheets: =GOOGLEFINANCE("CURRENCY:USDEUR")) |
| B6 | Coste de conversión de divisa | 0,45 % |
| B7 | Contingencia | 5 % |
| B8 / B9 | Portátil y años de amortización | 1.800 € / 3 años |
| B10 | Formación por persona y año | 500 € |
| B11 | Viaje de equipo por persona y año | 900 € |

Tabla de países (A16:F20): país · cargas del empleador % · costes obligatorios €/año · compensación del teletrabajo €/mes · envío del equipo € · fuente y fecha.

| País | Cargas % (ej.) | Obligatorios €/año (ej.) | Teletrabajo €/mes (ej.) | Envío € (ej.) | De dónde sale |
|---|---|---|---|---|---|
| España | 32,15 % | 0 | 30 | 0 | seg-social.es · bases y tipos de cotización |
| Polonia | 19,48 % | 45 | 30 | 60 | Calculadora de costes de empleo · ZUS |
| Portugal | 23,75 % | 2.550 | 0 | 60 | Calculadora · Segurança Social (TSU) |
| Rumanía | 2,25 % | 4 | 75 | 60 | Calculadora · ANAF |
| Colombia (contractor) | 0 % | 0 | 0 | 350 | Sin cargas: factura su tarifa |

## 4. Fórmulas

${FORMULAS}

## 5. Resultado del ejemplo (ilustrativo)

| Rol | Coste empleador | Operativos | Selección | Divisa | Total año 1 |
|---|---|---|---|---|---|
| Backend · Polonia · EOR | 57.395 € | 3.440 € | 3.500 € | 0 € | 64.335 € |
| Diseño · Portugal · EOR | 44.625 € | 3.380 € | 2.500 € | 0 € | 50.505 € |
| Soporte · Colombia · contractor | 20.640 € | 3.070 € | 1.200 € | 93 € | 25.003 € |
| **Equipo** | | | | | **139.843 €** |
| + contingencia 5 % | | | | | **146.835 € (105 % del presupuesto)** |

Sin contar aún la cuota del proveedor, el plan se pasa. Escenario: backend en Rumanía
(42.000 €, cargas 2,25 %) → 50.429 € y el equipo baja a 132.234 € (94 %), con 7.766 €
de margen para las cuotas reales de los proveedores.

## 6. Contractor o empleo: la matriz (detalle en el PDF)

Puntúa 0 (no), 1 (a veces) o 2 (sí):
1. ¿Tiene horario fijo marcado por ti?
2. ¿Trabaja solo para ti?
3. ¿Recibe instrucciones diarias y le evalúas como a la plantilla?
4. ¿Usa tu correo, tu marca y tus herramientas como si fuera de la casa?
5. ¿Cobra un importe fijo mensual, sin facturar por proyecto?
6. ¿La relación es indefinida, sin entregables cerrados?
7. ¿Tiene vacaciones que le apruebas tú?
0–4: encaja como contractor · 5–8: revisa el contrato y la forma de trabajar · 9–14: valora un EOR y confírmalo con una asesoría del país.

## 7. Qué pedir al proveedor de EOR (detalle en el .docx)

- Cuota por persona y mes, y si cambia por país o por volumen
- Depósito o garantía inicial y cuándo se devuelve
- Provisión para indemnización o fin de contrato, y si la cobran aparte
- Costes obligatorios incluidos y excluidos (seguros, revisiones, pagas extra)
- Margen sobre el tipo de cambio al facturar
- Plazo para la primera nómina y para dar de alta a la persona
- Coste y plazo de salida (baja de la persona o paso a entidad propia)

## 8. Prompt de auditoría

${PROMPT_AUDIT}

## 9. Antes de hacer una oferta

- [ ] Cada tipo de cotización tiene fuente y fecha
- [ ] El tipo de cambio es del día (GOOGLEFINANCE), no escrito hace meses
- [ ] La cuota del proveedor viene de un presupuesto por escrito
- [ ] Los contractors han pasado la matriz
- [ ] El total con contingencia cabe en el presupuesto
- [ ] Un profesional del país ha revisado las cifras
`;

export const CHECKLIST = [
  { key: "supuestos", label: "Supuestos con fuente", detail: "Cada fila de la tabla de países (Supuestos!A16:F20) tiene tipo, costes obligatorios y una fuente con fecha de consulta." },
  { key: "cargas", label: "Cargas del empleador", detail: "El coste empleador de cada rol sale de la calculadora: salario × (1 + %) + costes obligatorios, no el bruto." },
  { key: "formulas", label: "Fórmulas sin #REF!", detail: "Cambias un salario en Equipo!E5 y se mueven solos el total del rol, el del equipo, el % del presupuesto y el dashboard." },
  { key: "operativos", label: "Operativos completos", detail: "Licencias × 12, portátil amortizado, envío del equipo, formación, viaje y compensación del teletrabajo, por persona." },
  { key: "divisa", label: "Divisa al día", detail: "Supuestos!B5 usa GOOGLEFINANCE (o el tipo del día) y el coste de conversión está en la columna L." },
  { key: "modalidad", label: "Modalidad revisada", detail: "Cada contractor tiene su puntuación de la matriz anotada; si pasa de 8, está marcado para revisar con una asesoría." },
  { key: "proveedor", label: "Cuota del proveedor real", detail: "La columna M tiene el importe de un presupuesto por escrito (pide al menos dos), con depósito y fin de contrato aclarados." },
  { key: "escenarios", label: "Escenarios", detail: "Has probado al menos un país alternativo y el escenario pesimista (tipo de cambio +5 %, selección +50 %)." },
  { key: "presupuesto", label: "Cabe en el presupuesto", detail: "Equipo!N12 (total con contingencia / presupuesto) está por debajo del 100 % antes de ofertar." },
  { key: "profesional", label: "Confirmado", detail: "Las cifras de cada país están confirmadas con el proveedor o una asesoría del país antes de hacer la oferta." },
] as const;

export const VIDEO: VideoScript = {
  slug: "coste-equipo-remoto",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE PRO."],
        [3400, "En 45 minutos vas a saber cuánto cuesta de verdad tu equipo remoto, persona a persona y país a país."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Este es el resultado: un modelo de costes con seis pestañas que se recalcula solo."],
        [5500, "Por cada persona: salario, cargas del país, costes obligatorios, operativos, selección y divisa."],
        [11500, "Abajo, el total del equipo con un cinco por ciento de contingencia, y el porcentaje del presupuesto."],
        [17500, "Todas las cifras son de un caso inventado y son ilustrativas. Las tuyas saldrán de la calculadora y de un profesional."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 30000,
      captions: [
        [0, "Para saber lo que cuesta un salario en otro país hay tres calculadoras serias y gratuitas."],
        [5500, "La de Deel, la de Remote y las fichas de coste de Oyster."],
        [10500, "Usamos la de Deel: desglosa cada cotización por concepto, al mes, y separa los pagos únicos."],
        [17500, "Ese desglose es justo lo que necesitas para rellenar la hoja y para preguntar al proveedor."],
        [23000, "Para el modelo, Google Sheets; y para pagar en otra divisa, Wise Business."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar."],
        [3500, "La calculadora de costes de empleo de Deel, en español. Es pública; puede pedirte un email para el desglose."],
        [10000, "Google Drive, para abrir el modelo descargable con Google Sheets."],
        [15000, "La página de bases y tipos de cotización de la Seguridad Social, como referencia de España."],
        [20500, "Y, si pagarás a un contractor fuera de la zona euro, el alta de Wise Business."],
      ],
    },
    {
      id: "descargas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Descarga los cinco archivos del challenge."],
        [3500, "El modelo en Excel, con las pestañas Instrucciones, Supuestos, Equipo, Escenarios, Flujo de caja y Dashboard."],
        [10500, "Las celdas amarillas son las que cambias tú. El resto son fórmulas: no las toques."],
        [15500, "Súbelo a Drive y ábrelo con Google Sheets: las fórmulas se traducen solas a tu idioma."],
      ],
    },
    {
      id: "roles",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "roles",
      captions: [
        [0, "Nuestro caso: Brisa Labs, un software de reservas para clínicas veterinarias, en Valencia."],
        [5500, "Contrata tres perfiles: backend en Polonia, diseño de producto en Portugal y soporte en Colombia."],
        [12000, "Para cada rol: país, modalidad, moneda, salario anual, licencias y coste de selección."],
        [18000, "Presupuesto máximo del primer año: ciento cuarenta mil euros."],
        [21500, "Te toca: escribe tus roles en la pestaña Equipo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "supuestos",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primero, la pestaña Supuestos. Todo lo que no es un rol vive aquí."],
        [4500, "Presupuesto, tipo de cambio, coste de conversión y contingencia."],
        [10000, "Portátil, años de amortización, formación y viaje de equipo por persona."],
        [15500, "Y abajo, la tabla de países: cargas del empleador, costes obligatorios, teletrabajo y envío del equipo."],
        [21500, "Así, si cambia un tipo, lo cambias en un sitio y se actualiza todo."],
      ],
    },
    {
      id: "calc-polonia",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "Vamos a la calculadora. País: Polonia. Moneda: euro. Salario anual: cuarenta y ocho mil."],
        [7000, "Y aparece el desglose del empleador, al mes: pensión, incapacidad, fondo de trabajo, accidentes y fondo de garantía."],
        [15000, "Sumados, un diecinueve coma cuarenta y ocho por ciento sobre el bruto. Ese porcentaje va a la hoja."],
        [21000, "Y un pago único: el reconocimiento médico previo. Va a costes obligatorios."],
        [25500, "La persona no cuesta cuarenta y ocho mil. Cuesta más de cincuenta y siete mil."],
      ],
    },
    {
      id: "calc-portugal",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "consulta",
      captions: [
        [0, "Repetimos con Portugal y treinta y cuatro mil euros."],
        [4500, "Ojo: en Portugal el salario anual se paga en catorce pagas. Dos mil cuatrocientos veintiocho al mes."],
        [11000, "La Seguridad Social del empleador es un veintitrés coma setenta y cinco por ciento."],
        [15500, "Y hay costes que no son porcentaje: seguro de accidentes, subsidio de comida y salud laboral."],
        [21500, "Te toca: consulta tus países y anota tipo, extras y fecha."],
      ],
    },
    {
      id: "pasar-datos",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Llevamos cada resultado a la tabla de países, en Supuestos."],
        [5000, "Polonia: diecinueve coma cuarenta y ocho por ciento y cuarenta y cinco euros de extras."],
        [10000, "Portugal: veintitrés coma setenta y cinco y dos mil quinientos cincuenta."],
        [15000, "Y en la última columna, la fuente y la fecha. Las cargas cambian cada año."],
      ],
    },
    {
      id: "formulas",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "Ahora, la pestaña Equipo. Cada columna es una fórmula que lee de Supuestos."],
        [5000, "Salario en euros: si la moneda es dólar, lo multiplica por el tipo de cambio."],
        [11000, "Cargas: un BUSCARV del país en la tabla. Si es contractor, cero."],
        [17000, "Coste empleador: el salario por uno más las cargas, más los costes obligatorios."],
        [23000, "Y el total del año uno suma coste empleador, operativos, selección, divisa y cuota del proveedor."],
      ],
    },
    {
      id: "operativos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "formulas",
      captions: [
        [0, "La columna que todo el mundo olvida: operativos."],
        [4000, "Licencias por doce, el portátil entre tres años, formación y viaje de equipo."],
        [10000, "Más el envío del equipo: en Colombia, con aduanas, mucho más que dentro de la Unión Europea."],
        [15000, "Y la compensación del teletrabajo, que algunos países, como Polonia o Rumanía, regulan."],
        [19500, "Te toca: revisa las fórmulas y rellena tus operativos."],
      ],
    },
    {
      id: "contractor",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "El soporte en Colombia es contractor: factura dos mil dólares al mes y no hay cargas de empleador."],
        [6500, "Pero pagar en otra moneda tiene un coste. En Wise Business, Enviar, de euros a dólares."],
        [13000, "Ves el tipo de cambio y la comisión antes de confirmar. Esa comisión es la columna Divisa."],
        [19000, "En la hoja, el coste de conversión es un porcentaje en Supuestos. Aquí, un cero coma cuarenta y cinco de ejemplo."],
      ],
    },
    {
      id: "modalidad",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "modalidad",
      captions: [
        [0, "Contractor o empleo no lo decides por precio. Lo decide cómo trabaja la persona."],
        [5000, "Abre la matriz del PDF: siete preguntas, de cero a dos puntos."],
        [10000, "Horario fijo, exclusividad, instrucciones diarias, tu correo y tu marca, un fijo al mes."],
        [16000, "Nuestro soporte saca nueve: se parece a un empleo. Toca revisarlo con una asesoría del país."],
        [21500, "Te toca: puntúa a cada contractor."],
      ],
    },
    {
      id: "proveedor",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "proveedor",
      captions: [
        [0, "Falta una columna: la cuota del proveedor de EOR. No la inventes."],
        [4500, "Usa la plantilla de solicitud de presupuesto y envíala a dos o tres proveedores."],
        [10500, "Pregunta la cuota por persona, el depósito, la provisión para el fin de contrato y el margen del cambio."],
        [17000, "Cuando llegue, escribe el importe en la columna M. Hasta entonces, se queda a cero y señalado."],
        [21500, "Te toca: envía tu solicitud de presupuesto."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "escenarios",
      chapter: "optimizacion",
      ms: 28000,
      captions: [
        [0, "Con todo dentro, el equipo cuesta ciento cuarenta y seis mil con la contingencia. Un ciento cinco por ciento."],
        [7000, "Pestaña Escenarios: el mismo backend en España, Polonia y Rumanía."],
        [13000, "En Rumanía las cotizaciones las paga casi todas la persona: el empleador, un dos coma veinticinco."],
        [19500, "Con el backend en Rumanía, el equipo baja al noventa y cuatro por ciento."],
        [24000, "Pero mira también el solape horario, el idioma y el mercado de talento."],
      ],
    },
    {
      id: "divisa",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Si pagas en dólares, no escribas el cambio a mano."],
        [4000, "En Google Sheets, en la celda del tipo de cambio: GOOGLEFINANCE, CURRENCY dos puntos USDEUR."],
        [10500, "Y en Escenarios, el pesimista sube el cambio un cinco por ciento y la selección un cincuenta."],
        [16500, "Si el pesimista no cabe en el presupuesto, el plan no está listo."],
      ],
    },
    {
      id: "auditoria",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Última revisión, con IA. Copia la pestaña Equipo y pégala con el prompt de auditoría."],
        [6000, "Le pides que busque costes que faltan y contractors con riesgo de clasificación."],
        [12000, "Y que no invente tipos: si no sabe una cifra, que te diga en qué fuente oficial mirarla."],
        [17000, "Te devuelve una tabla: fila, problema, por qué importa y qué hacer."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 28000,
      checkpoint: "revisa",
      captions: [
        [0, "Cinco errores que vemos siempre, y su arreglo."],
        [3500, "Presupuestar el bruto. Arreglo: coste empleador de la calculadora."],
        [7500, "Olvidar las catorce pagas o los costes fijos del país. Arreglo: columna de obligatorios."],
        [12000, "Un tipo de cambio de hace meses. Arreglo: GOOGLEFINANCE."],
        [16000, "Llamar contractor a quien trabaja como plantilla. Arreglo: la matriz."],
        [20000, "Y dejar la cuota del proveedor en una suposición. Arreglo: presupuesto por escrito."],
        [24000, "Te toca: revisa tu hoja con estos cinco."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "dashboard",
      chapter: "resultado",
      ms: 26000,
      checkpoint: "presupuesto",
      captions: [
        [0, "El resultado, en el Dashboard: total del año uno, coste medio al mes y porcentaje del presupuesto."],
        [6500, "El coste por rol, en barras, y el flujo de caja de los doce meses."],
        [12000, "El primer mes pesa más: la selección se paga al empezar."],
        [17000, "Prueba final: cambia el salario del diseño a treinta y seis mil… y todo se recalcula."],
        [22000, "Te toca: deja tu plan por debajo del cien por cien."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: sabes cuánto cuesta de verdad tu equipo, persona a persona."],
        [5000, "Te llevas el modelo en Excel, la lista de roles, la matriz, la solicitud de presupuesto y el prompt."],
        [11000, "Siguiente challenge: contrata talento internacional sin abrir una oficina."],
        [14500, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "roles",
      title: "Escribe tus roles en la pestaña Equipo",
      minutes: 4,
      steps: [
        "Descarga calculadora-coste-equipo-remoto.xlsx y súbelo a drive.google.com → Nuevo → Subir archivo; ábrelo con Google Sheets.",
        "Pestaña Supuestos → B3 nombre de tu empresa y B4 tu presupuesto máximo del año 1.",
        "Pestaña Equipo, filas 5 a 7: Rol (A), País (B, desplegable), Modalidad (C, desplegable), Moneda (D) y Salario o tarifa anual (E).",
        "Rellena también Licencias €/mes (I) y Contratación € (K). Si tienes más de tres roles, inserta filas encima de la 7 y copia sus fórmulas.",
      ],
      copy: { label: "Copiar lista de roles del ejemplo (CSV)", text: ROLES_CSV },
    },
    {
      id: "consulta",
      title: "Consulta el coste empleador de cada país",
      minutes: 8,
      steps: [
        "Abre la calculadora de costes de empleo de Deel (enlace en Herramientas).",
        "Para cada rol: país, moneda EUR y salario bruto ANUAL. Si el país paga 14 pagas (Portugal, España con pagas extra), el anual es la suma de todas.",
        "Suma los conceptos del empleador que son porcentaje del salario y divide entre el salario mensual: ése es tu % de cargas.",
        "Apunta aparte los importes fijos (seguros, subsidio de comida, revisión médica): son los costes obligatorios €/año.",
        "Guarda una captura o el PDF del desglose con la fecha de hoy.",
      ],
    },
    {
      id: "formulas",
      title: "Pasa los datos y revisa las fórmulas",
      minutes: 8,
      steps: [
        "Supuestos!A16:F20: escribe cada país con su % de cargas (B), obligatorios €/año (C), teletrabajo €/mes (D), envío € (E) y fuente y fecha (F).",
        "Si tu país no está, sustituye una fila de ejemplo: el desplegable de Equipo!B lee esa misma lista.",
        "Pestaña Equipo: haz clic en F5, H5, J5 y N5 y comprueba en la barra de fórmulas que leen de Supuestos.",
        "Cambia el salario de E5 y mira que se mueven N5, N9 y N12. Si ves #N/A, el país de B5 no está escrito igual que en Supuestos.",
      ],
      copy: { label: "Copiar fórmulas de la hoja Equipo", text: FORMULAS },
    },
    {
      id: "modalidad",
      title: "Puntúa a cada contractor con la matriz",
      minutes: 4,
      steps: [
        "Abre matriz-contractor-o-empleo.pdf.",
        "Responde las 7 preguntas para cada contractor: 0 no, 1 a veces, 2 sí.",
        "0–4: contractor. 5–8: revisa contrato y forma de trabajar. 9–14: valora un EOR y consúltalo con una asesoría del país.",
        "Anota la puntuación en Equipo, columna Q (Fuente y notas).",
      ],
    },
    {
      id: "proveedor",
      title: "Pide presupuesto al proveedor de EOR",
      minutes: 5,
      steps: [
        "Abre solicitud-presupuesto-eor.docx y rellena empresa, países, salarios y fecha prevista de incorporación.",
        "Envíala a dos o tres proveedores desde su página de contacto o de demo (enlaces en Herramientas).",
        "Cuando lleguen, compáralas en la tabla final del documento: cuota, depósito, fin de contrato y margen del cambio.",
        "Escribe la cuota anual por persona en Equipo, columna M.",
      ],
    },
    {
      id: "revisa",
      title: "Revisa con los escenarios y la auditoría",
      minutes: 5,
      steps: [
        "En Google Sheets, sustituye Supuestos!B5 por =GOOGLEFINANCE(\"CURRENCY:USDEUR\") (cambia las monedas por las tuyas).",
        "Pestaña Escenarios: prueba un país alternativo para tu rol más caro y mira la columna Pesimista.",
        "Selecciona Equipo!A4:Q13, copia y pégalo en Claude o ChatGPT con el prompt de auditoría.",
        "Corrige lo que te señale y vuelve a mirar Equipo!N12.",
      ],
      copy: { label: "Copiar prompt de auditoría", text: PROMPT_AUDIT },
    },
    {
      id: "presupuesto",
      title: "Cierra el plan por debajo del 100 %",
      minutes: 3,
      steps: [
        "Pestaña Dashboard: mira total año 1, coste medio al mes y % del presupuesto.",
        "Si pasa del 100 %: cambia de país un rol, retrasa una incorporación o ajusta la selección.",
        "Apunta qué cifras confirmarás con el proveedor o una asesoría antes de hacer la oferta.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Modelo de coste real de un equipo remoto + fórmulas, matriz y prompt",
  template: TEMPLATE,
  filename: "modelo-coste-equipo-remoto.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu modelo de coste real del equipo remoto, por persona y país, con escenarios, flujo de caja y % del presupuesto.",
  template: "Excel de seis pestañas con fórmulas, roles en CSV, matriz contractor o empleo, solicitud de presupuesto de EOR y prompt de auditoría.",
  checklist: "Supuestos con fuente, cargas, fórmulas, operativos, divisa, modalidad, cuota real, escenarios, presupuesto y confirmación.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Saber lo que cuesta un salario en cada país",
      pick: {
        name: "Calculadora de costes de empleo de Deel",
        signup: DEEL_CALC_URL,
        why: "Desglose del coste del empleador por concepto y al mes, con los pagos únicos aparte.",
        plan: "Gratuita y pública; puede pedirte un email para ver el desglose completo.",
      },
      reason:
        "Separa cada cotización (pensión, incapacidad, accidentes, fondos) y los pagos únicos como la revisión médica previa, que es justo lo que necesitas para llenar la tabla de países y para preguntar al proveedor. Además enseña el neto estimado, útil para comparar ofertas entre países.",
      alternatives: [
        {
          name: "Calculadora de costes de Remote",
          signup: "https://remote.com/resources/employee-cost-calculator",
          why: "Coste total por país; con alta gratuita, desglose de cada contribución.",
          plan: "Gratuita; el desglose ampliado pide crear cuenta.",
        },
        {
          name: "Coste de contratación por país de Oyster",
          signup: "https://www.oysterhr.com/cost-of-hiring",
          why: "Fichas por país con impuestos y contribuciones del empleador.",
          plan: "Gratuita y pública.",
        },
      ],
    },
    {
      job: "Montar el modelo de costes y los escenarios",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Abre el .xlsx tal cual, trae el tipo de cambio del día con GOOGLEFINANCE y se comparte con tu asesoría.",
        plan: "Gratis con una cuenta de Google (accounts.google.com/signup).",
      },
      reason:
        "Es la única de las tres con tipo de cambio en vivo en una fórmula (GOOGLEFINANCE), con historial de versiones para ver quién cambió un supuesto y comentarios en la celda para la asesoría, sin pagar nada.",
      alternatives: [
        {
          name: "Microsoft Excel para la web",
          signup: "https://excel.cloud.microsoft/es-es/",
          why: "Abre el modelo sin conversión; en escritorio, tipos de datos de divisa.",
          plan: "Gratis en la web con cuenta Microsoft; escritorio con Microsoft 365 (de pago).",
        },
        {
          name: "Rows",
          signup: "https://rows.com/pricing",
          why: "Hoja con integraciones y tablas de datos importables.",
          plan: "Plan gratuito; Plus 8 $/usuario al mes (6 $ en anual).",
        },
      ],
    },
    {
      job: "Pagar al contractor en otra divisa",
      pick: {
        name: "Wise Business",
        signup: "https://wise.com/register?isBusiness=true",
        why: "Tipo de cambio medio del mercado y comisión visible antes de confirmar cada envío.",
        plan: "Alta única de 60 € en España; conversión desde el 0,2 % según divisa; sin cuota mensual publicada.",
        deal: { text: "Descuento por volumen a partir de 22.000 € (o equivalente) en conversiones", url: "https://wise.com/es/pricing/business" },
      },
      reason:
        "Para un contractor que factura en dólares, lo que encarece es el margen escondido en el cambio. Wise enseña el tipo y la comisión antes de enviar, así la columna Divisa de la hoja es una cifra real y no una suposición.",
      alternatives: [
        {
          name: "Revolut Business",
          signup: "https://business.revolut.com/signup",
          why: "Cuenta de empresa con IBAN español, multidivisa y tarjetas para el equipo.",
          plan: "Basic desde 10 €/mes; Grow 35 €/mes; Scale 125 €/mes.",
          deal: { text: "Un mes de prueba gratis en Basic, Grow o Scale para nuevos clientes de empresa", url: "https://www.revolut.com/es-ES/legal/business-pm-trial-terms/" },
        },
        {
          name: "Airwallex",
          signup: "https://www.airwallex.com/es/signup",
          why: "Cuentas multidivisa y pagos a proveedores en muchos países.",
          plan: "Explora 0 € o 19 €/mes según volumen; Crecer 49 €/mes; cambio desde el 0,5 % en divisas principales.",
          deal: { text: "Un mes gratis en Explora y Crecer para clientes elegibles", url: "https://www.airwallex.com/es/pricing" },
        },
      ],
    },
    {
      job: "Pedir el presupuesto del proveedor de EOR",
      pick: {
        name: "Deel",
        signup: DEEL_SIGNUP_URL,
        why: "EOR y contratos de contractors en la misma plataforma; la cuota la da su equipo en un presupuesto.",
        plan: "Presupuesto a medida: pídelo a su equipo comercial.",
      },
      reason:
        "Usar el mismo proveedor que la calculadora hace que el desglose de cargas y el presupuesto se puedan comparar línea a línea. Aun así, pide al menos dos presupuestos con la plantilla del challenge.",
      alternatives: [
        {
          name: "Remote",
          signup: "https://employ.remote.com/sign-up",
          why: "EOR y gestión de contractors con alta online.",
          plan: "De pago por persona; tarifas en remote.com/pricing.",
        },
        {
          name: "Oyster",
          signup: "https://app.oysterhr.com/users/sign_up",
          why: "EOR y pagos a contractors con alta online.",
          plan: "De pago por persona; tarifas en oysterhr.com/pricing.",
        },
      ],
    },
  ],
  files: [
    {
      file: "calculadora-coste-equipo-remoto.xlsx",
      label: "Modelo de coste real del equipo (Excel)",
      description:
        "Seis pestañas: Instrucciones, Supuestos (tabla de países con cargas y costes obligatorios), Equipo (fórmulas por rol y total con contingencia), Escenarios (país alternativo y pesimista), Flujo de caja de 12 meses y Dashboard con gráficos. Celdas amarillas = las que cambias. Súbelo a Drive y ábrelo con Google Sheets.",
    },
    {
      file: "roles-brisa-labs.csv",
      label: "Lista de roles del ejemplo (CSV)",
      description: "Los tres roles del caso con país, modalidad, moneda, salario, licencias, selección, solape e idioma. Impórtalo en Sheets (Archivo → Importar → Insertar hoja nueva) y sustitúyelos por los tuyos.",
    },
    {
      file: "matriz-contractor-o-empleo.pdf",
      label: "Matriz contractor o empleo",
      description: "Siete preguntas puntuadas de 0 a 2, cómo leer el resultado y señales de alerta por país. Orientativa: confírmalo con una asesoría del país.",
    },
    {
      file: "solicitud-presupuesto-eor.docx",
      label: "Solicitud de presupuesto a proveedores de EOR",
      description: "Correo listo para enviar, 14 preguntas que evitan sorpresas (depósito, fin de contrato, margen del cambio) y tabla para comparar tres presupuestos.",
    },
    {
      file: "prompt-auditoria-presupuesto.md",
      label: "Prompt de auditoría del presupuesto",
      description: "Pégalo en Claude o ChatGPT con tu pestaña Equipo: señala costes que faltan, riesgos de clasificación y preguntas para el proveedor y la asesoría.",
    },
  ],
  tricks: [
    {
      title: "El % de cargas, en una celda",
      body: "Suma los conceptos del empleador que son porcentaje y divide entre el salario mensual: en el ejemplo de Polonia, 779,20 € / 4.000 € = 19,48 %. Los importes fijos van aparte, en costes obligatorios: si los metes en el %, crecen solos al subir el salario.",
    },
    {
      title: "Catorce pagas no son más caras",
      body: "En Portugal (y en España con pagas extra) el salario anual es la suma de las 14 pagas. Escribe siempre el bruto ANUAL en la calculadora y en la hoja; dividir entre 12 o entre 14 sólo cambia la nómina mensual, no el coste.",
    },
    {
      title: "Compara el neto, no sólo el coste",
      body: "Con el mismo bruto, el neto cambia mucho entre países: en Rumanía casi todas las cotizaciones las paga la persona y el empleador sólo un 2,25 % (ejemplo). Una oferta barata para ti puede ser poco competitiva para el candidato.",
    },
    {
      title: "Teletrabajo con coste obligatorio",
      body: "Algunos países obligan a compensar los gastos del trabajo en remoto (Polonia y Rumanía lo regulan; en España, la Ley 10/2021 y el convenio). Pon el importe en la columna de teletrabajo de Supuestos para que no se pierda.",
    },
    {
      title: "GOOGLEFINANCE con histórico",
      body: "=GOOGLEFINANCE(\"CURRENCY:USDEUR\";\"price\";HOY()-365;HOY()) te da el cambio de todo el año: usa el máximo como escenario pesimista en vez de inventarte un +5 %.",
    },
    {
      title: "Lo que casi nadie pregunta al EOR",
      body: "Depósito inicial y cuándo se devuelve, provisión para el fin de contrato (algunos la cobran aparte cada mes), margen sobre el tipo de cambio al facturar y coste de pasar a la persona a tu propia entidad más adelante.",
    },
    {
      title: "Contingencia del 5 % y el primer mes",
      body: "Deja la contingencia aunque cuadre: cubre revisiones de tipos, subidas de licencias y un mes de solape en la incorporación. Y mira el flujo de caja: el mes 1 carga la selección entera, aunque la media mensual parezca cómoda.",
    },
  ],
};
