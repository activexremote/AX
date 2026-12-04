import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 38 · Cobra en dólares y pierde menos en el cambio: cuentas
//  multidivisa y tu calendario fiscal. Línea Professional · versión PRO.
//
//  El caso es INVENTADO y sigue al del challenge 37: Irene Sanz, diseñadora
//  de producto en Valencia, ya es contractor de «Lumora Health Inc.»
//  (ficticia, EE. UU.) por 4.900 USD al mes, y además factura 1.200 € al mes
//  a «Nordvik Studio AB» (ficticia, Suecia). Las cifras son las de
//  scripts/challenges/cobra-multidivisa/build.py.
//
//  Tarifas comprobadas el 4 dic. 2026 en las páginas oficiales: Wise
//  (recibir USD por ACH gratis, wire/SWIFT 6,11 USD; convertir 3.000 USD
//  desde el saldo mostró 9,20 USD de comisión, ≈0,31 %, con un tipo medio de
//  0,9262), Revolut (Comisiones del plan Estándar en vigor desde el 1 sep.
//  2026: 1.000 €/mes de cambio sin comisión entre semana, 1 % por encima y
//  1 % en fin de semana; Plus 3.000 €/mes y 0,5 %; Premium, Metal y Ultra sin
//  límite) y Deel (opciones de retirada, actualizadas el 22 jul. 2026).
//  Fiscalidad: informativa, con las fichas oficiales de la AEAT; siempre con
//  el aviso de consultarlo con una gestoría.
// ══════════════════════════════════════════════════════════

export const MID = 0.9262;
export const USD_MONTH = 4900;

export type Route = { key: string; name: string; how: string; eur: number | null; cost: number | null; note: string };

/** Las rutas de la pestaña Calculadora, para 4.900 USD a 0,9262. */
export const ROUTES: Route[] = [
  { key: "premium", name: "Deel → Revolut Premium", how: "USD sin comisión de Deel · cambio sin límite · 9,99 €/mes", eur: 4528.39, cost: 9.99, note: "Si conviertes entre semana" },
  { key: "plus", name: "Deel → Revolut Plus", how: "3.000 € sin comisión · 0,5 % el resto · 3,99 €/mes", eur: 4526.7, cost: 11.68, note: "Si conviertes entre semana" },
  { key: "wise", name: "ACH a Wise (o Deel → Wise) y convertir", how: "Recibir ACH gratis · convertir ≈0,31 %", eur: 4524.31, cost: 14.07, note: "Al tipo medio" },
  { key: "wire", name: "Wire/SWIFT a Wise y convertir", how: "6,11 USD por pago · convertir ≈0,31 %", eur: 4518.67, cost: 19.71, note: "Si el cliente solo envía wire" },
  { key: "standard", name: "Deel → Revolut Estándar", how: "1.000 € sin comisión · 1 % el resto", eur: 4503.0, cost: 35.38, note: "Entre semana; en fin de semana, 1 % más" },
  { key: "payoneer", name: "Deel → Payoneer y convertir", how: "1 % de Deel · 0,5 % de conversión", eur: 4470.53, cost: 67.85, note: "Más la retirada a tu banco" },
  { key: "bank", name: "SWIFT directo a tu banco", how: "Comisión de recepción + tipo del banco", eur: null, cost: null, note: "Pon lo que te cobre tu banco" },
];

export const PROMPT_AUDIT = `Te pego los movimientos de un cobro en dólares (importe enviado, importe recibido en euros, comisiones y fecha/hora).
Calcula:
1) el tipo de cambio efectivo (EUR recibidos / USD enviados);
2) el coste total en euros frente al tipo medio que te doy: [tipo medio del día];
3) qué parte es comisión visible y qué parte es margen en el tipo de cambio;
4) el coste en % y lo que supondría en 12 cobros iguales.
No inventes tarifas: usa solo los datos que te pego.`;

export const CLIENT_EMAIL = `Subject: Updated payment details – ACH (USD)

Hi [Name],

From the next invoice, please pay via ACH to my USD account details below (no wire/SWIFT needed):

Account holder: [Your full name]
Bank name: [as shown in your Wise account]
ACH routing number: [9 digits]
Account number: [account number]
Account type: Checking

If your system can only send wires, use the wire routing number shown in the same account.
To confirm these details, I'll send you the same information from my usual email and we can confirm by phone: please don't accept any change of bank details by email alone.

Thanks,
[Your name]`;

export const INVOICE_MENTIONS = `Cliente de EE. UU. (empresa, fuera de la UE):
«Operación no sujeta a IVA por aplicación de las reglas de localización (art. 69 de la Ley 37/1992).»

Cliente de otro país de la UE (empresa con NIF-IVA válido en VIES):
«Operación exenta / inversión del sujeto pasivo (art. 196 de la Directiva 2006/112/CE).» + NIF-IVA del cliente + tu NIF-IVA (ES…, alta en el ROI).

Factura en USD: añade el contravalor en euros con el tipo del BCE del día del devengo (tipo de referencia publicado por el Banco Central Europeo).
Clientes extranjeros no te retienen IRPF: tendrás que presentar el modelo 130 cada trimestre.
Informativo: confirma las menciones exactas con tu gestoría.`;

export const COBRA_TEMPLATE = `# Mis cobros en dólares y mi calendario fiscal (45 MIN CHALLENGE · PRO)

Informativo: no es asesoramiento fiscal ni financiero. Confírmalo con tu gestoría.
Caso de EJEMPLO inventado: Irene Sanz, contractor de «Lumora Health Inc.» (4.900 USD/mes) y de «Nordvik Studio AB» (1.200 €/mes).
Archivos del kit: calculadora-cobros-multidivisa.xlsx, calendario-fiscal-2027.ics, calendario-fiscal-2027.csv,
plantilla-factura-cliente-extranjero.docx, guia-cobros-y-fiscalidad.docx y emails-instrucciones-de-pago.md.

## 1. El coste real de un cobro
Coste = comisiones visibles + (tipo medio − tipo aplicado) × importe
- Tipo medio del día (Wise o BCE):
- Tipo que me aplican:
- Margen oculto (%) = 1 − tipo aplicado / tipo medio:

## 2. Mis datos para cobrar en USD
- [ ] Cuenta multidivisa abierta (Wise / Revolut) y saldo en USD
- [ ] Datos ACH enviados al cliente (no SWIFT)
- [ ] Si cobro por Deel: método de retirada en USD a mi cuenta multidivisa, como preferido

## 3. Mi ruta elegida (pestaña Calculadora)
| Ruta | Coste por cobro | Coste al año |
|---|---|---|
|  |  |  |
Regla: convierto entre semana. Alerta de tipo de cambio activada.

## 4. Factura a clientes extranjeros
${INVOICE_MENTIONS}

## 5. Calendario fiscal 2027 (informativo)
- 1 feb.: 4T 2026 · modelos 130, 303, 349 y 390 (el 30 de enero es sábado)
- 31 mar.: modelo 720 si tus cuentas en el extranjero suman más de 50.000 €
- 20 abr. · 20 jul. · 20 oct.: modelos 130, 303 y 349 del trimestre (domiciliando, hasta el 15)
- Abril–junio: Renta 2026 (fechas exactas en el calendario del contribuyente)
- 31 ene. 2028: 4T 2027 (el 30 es domingo)

## Prompt para auditar un cobro
${PROMPT_AUDIT}

## Email al cliente con tus datos ACH
${CLIENT_EMAIL}
`;

export const VIDEO: VideoScript = {
  slug: "cobra-multidivisa",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO, de la línea Professional."],
        [3600, "Hoy montas cómo cobrar en dólares perdiendo lo mínimo en el cambio, y tu calendario fiscal."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Sabes cuánto te cuesta de verdad cada cobro, ruta por ruta."],
        [5500, "Tienes datos de cuenta en dólares para que te paguen por ACH, sin comisión de recepción."],
        [11000, "Una factura para clientes extranjeros con las menciones de IVA que tocan."],
        [16000, "Y tu calendario fiscal de 2027 en tu agenda, con avisos. Informativo: lo confirmas con tu gestoría."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres opciones, con sus tarifas oficiales de hoy."],
        [3500, "Para recibir dólares: Wise, Revolut o Payoneer. Gana Wise: datos ACH gratis y cambio al tipo medio."],
        [10500, "Si te pagan por Deel: retirar a Wise, a Revolut o a tu banco. Retirar en dólares a Wise o Revolut no tiene comisión de Deel."],
        [17500, "Y para calcular y organizarte: Google Sheets, gratis, con la calculadora del kit."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre cuatro pestañas. Wise, en la página de registro: abrir la cuenta es gratis."],
        [5000, "Deel, si te pagan por ahí: la sección de retiradas."],
        [9500, "Revolut, si ya lo tienes, para comparar su límite de cambio."],
        [13500, "Y Google Sheets para la calculadora. Ninguna cobra cuota por abrirla."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Son seis archivos."],
        [3500, "La calculadora: tarifas con su fuente, rutas, registro de cobros y trimestres."],
        [8000, "El calendario fiscal de 2027, listo para importar en tu agenda, también en CSV."],
        [12500, "La plantilla de factura, la guía y los emails para pedir el pago por ACH."],
      ],
    },
    {
      id: "coste-real",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "tipo",
      captions: [
        [0, "Primero, la fórmula. Un cobro te cuesta dos cosas: la comisión que ves y la que no ves."],
        [5500, "La que no ves está en el tipo de cambio: la diferencia con el tipo medio del mercado."],
        [11000, "Ejemplo ilustrativo: «sin comisiones», pero a cero coma nueve cero tres en vez de cero coma nueve dos seis dos."],
        [17000, "En cuatro mil novecientos dólares son más de ciento diez euros. Cada mes."],
        [21500, "Te toca: busca tu último cobro y calcula su tipo real."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "medio-mercado",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "¿Dónde ves el tipo medio? En el conversor de Wise: hoy, un dólar, cero coma noventa y dos sesenta y dos euros."],
        [7000, "Y en el tipo de referencia del Banco Central Europeo, que se publica cada día laborable."],
        [12500, "El del BCE es el que se usa para pasar a euros una factura en dólares."],
        [17000, "Margen oculto: uno menos el tipo que te dan entre el tipo medio."],
      ],
    },
    {
      id: "wise-alta",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Abrimos la cuenta en Wise: registro, cuenta personal y verificación de identidad."],
        [6000, "Si facturas como autónoma, también puedes abrir una cuenta de empresa. Para empezar basta la personal."],
        [11500, "Ya dentro: Abrir un saldo, dólar estadounidense."],
        [16500, "Y en ese saldo, Datos de la cuenta. Ahí está lo que necesita tu cliente."],
      ],
    },
    {
      id: "wise-datos",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "datos",
      captions: [
        [0, "Tus datos en dólares: titular, número de cuenta y dos números de ruta."],
        [5000, "Uno es para ACH, la transferencia local de Estados Unidos. Recibir por ACH es gratis."],
        [10500, "El otro, para wire. Recibir un wire o un SWIFT cuesta seis con once dólares por pago."],
        [15500, "La regla: da a tu cliente los datos ACH. Para un pago al mes son setenta y tres dólares al año."],
        [20000, "Te toca: abre tu saldo en dólares y copia tus datos."],
      ],
    },
    {
      id: "deel-retirada",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Si te pagan por Deel, el dinero llega a tu saldo de Deel. Luego eliges cómo retirarlo."],
        [5000, "Según Deel: a Wise, sin comisión de retirada. A Revolut, sin comisión, solo en dólares."],
        [11000, "Transferencia local a tu banco: sin coste para ti, pero si cambias de moneda hay un tipo de cambio."],
        [16500, "PayPal, dos coma cinco por ciento. Payoneer, uno por ciento. Tarjeta instantánea, dos por ciento con tope."],
        [21500, "SWIFT internacional: los bancos intermediarios descuentan lo que quieren."],
      ],
    },
    {
      id: "deel-wise",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "deel",
      captions: [
        [0, "La jugada: retira en dólares a tu cuenta multidivisa y convierte tú."],
        [4500, "Retiradas, añadir método, Wise. Moneda: dólar. La cuenta tiene que estar a tu nombre."],
        [10000, "La marcamos como preferida."],
        [13500, "La retirada automática, opcional: si la activas, el dinero sale solo; el cambio lo decides tú en Wise."],
        [18000, "Te toca: configura tu método de retirada."],
      ],
    },
    {
      id: "revolut",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Revolut. En el plan Estándar cambias mil euros al mes sin comisión, entre semana."],
        [5500, "Por encima, un uno por ciento. Y en fin de semana, otro uno por ciento."],
        [11000, "El fin de semana empieza el viernes a las cinco de la tarde en Nueva York: las once de la noche en España."],
        [16500, "Plus sube el límite a tres mil euros; Premium, Metal y Ultra no tienen límite de cambio."],
      ],
    },
    {
      id: "calculadora",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "calculadora",
      captions: [
        [0, "Juntamos todo en la calculadora. Cuatro mil novecientos dólares, al tipo medio: cuatro mil quinientos treinta y ocho euros."],
        [6500, "Wise por ACH: catorce euros. Por wire: diecinueve."],
        [11500, "Revolut Estándar: treinta y cinco. Payoneer: sesenta y ocho."],
        [16500, "Y Revolut Premium: nueve con noventa y nueve fijos, si conviertes entre semana."],
        [21500, "La hoja ordena las rutas y te da el coste al año. Te toca: pon tus importes y tus tarifas."],
      ],
    },
    {
      id: "convertir-cuando",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "¿Porcentaje o cuota fija? Depende de cuánto conviertes."],
        [4500, "Con Wise al cero coma treinta y uno por ciento, una cuota de nueve con noventa y nueve sale a cuenta desde unos tres mil quinientos dólares al mes."],
        [11500, "Por debajo, gana el porcentaje. Y ojo: el tipo de Revolut no es el tipo medio. Compáralo."],
        [16500, "Y no conviertas por impulso: activa una alerta del tipo de cambio."],
      ],
    },
    {
      id: "factura",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "factura",
      captions: [
        [0, "Ahora, la factura. Para Lumora, en Estados Unidos: en dólares y sin IVA."],
        [5000, "Con la mención: operación no sujeta, por las reglas de localización, artículo sesenta y nueve de la ley del IVA."],
        [11000, "Para Nordvik, en Suecia: inversión del sujeto pasivo, con su número de IVA y el tuyo."],
        [16500, "Y en la factura en dólares, el contravalor en euros al tipo del Banco Central Europeo. Te toca: haz tu plantilla."],
      ],
    },
    {
      id: "iva-casillas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "En el modelo 303 esas facturas también se declaran, aunque no lleven IVA."],
        [4500, "Las de Estados Unidos, en la casilla ciento veinte: no sujetas por reglas de localización."],
        [10000, "Las de clientes de la Unión, en la casilla cincuenta y nueve. Y además, el modelo 349."],
        [15500, "Para facturar sin IVA a la Unión necesitas estar en el ROI: se pide con el modelo 036."],
      ],
    },
    {
      id: "calendario",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "calendario",
      captions: [
        [0, "Tu calendario fiscal. Ojo con esto: tus clientes extranjeros no te retienen IRPF."],
        [5500, "Así que te toca el modelo 130 cada trimestre: el veinte por ciento de tu rendimiento."],
        [11000, "Trimestres: del uno al veinte de abril, julio y octubre. El cuarto, hasta el treinta de enero."],
        [16000, "En dos mil veintisiete el treinta de enero es sábado: el plazo pasa al uno de febrero."],
        [20500, "Importamos el calendario del kit en Google Calendar, con avisos. Te toca."],
      ],
    },
    {
      id: "modelo-720",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Una más que casi nadie cuenta: el modelo 720."],
        [3500, "Si tus cuentas fuera de España suman más de cincuenta mil euros, se declara hasta el treinta y uno de marzo."],
        [10000, "Mira el país de tu IBAN: si no empieza por ES, esa cuenta está en el extranjero."],
        [14500, "Informativo: con tu gestoría revisas si te aplica."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3000, "Dar datos SWIFT por costumbre. Arreglo: datos ACH."],
        [8000, "Convertir en fin de semana. Arreglo: entre semana, y con alerta."],
        [13000, "Facturar sin la mención de IVA. Arreglo: la plantilla del kit."],
        [18000, "Y no presentar el 130 porque nadie te retiene. Arreglo: el calendario."],
      ],
    },
    {
      id: "rutina",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "La rutina mensual, en cuatro pasos."],
        [3000, "Día uno: factura, con el contravalor en euros."],
        [7000, "Cuando llega el pago: anótalo en el registro, con el tipo real."],
        [11000, "Convierte un día laborable, o cuando salte tu alerta."],
        [15000, "Y cada trimestre, el resumen de la hoja para tu gestoría."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lista",
      captions: [
        [0, "Comprobación final. Tu saldo en dólares, con datos ACH enviados al cliente."],
        [4500, "Tu método de retirada en Deel, en dólares, a tu cuenta."],
        [8500, "Tu ruta elegida, con su coste al año."],
        [12500, "La plantilla de factura y el calendario en tu agenda."],
        [16500, "Te toca: repasa la lista y envía el resumen a tu gestoría."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: cobras en dólares, sabes lo que cuesta y no se te pasa ningún plazo."],
        [5500, "Te llevas la calculadora, el calendario, la factura, la guía y los emails."],
        [11000, "Siguiente challenge: nómada digital legal."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "tipo",
      title: "Calcula el coste real de tu último cobro",
      minutes: 3,
      steps: [
        "Busca tu último cobro en dólares: cuántos USD envió el cliente, cuántos euros te llegaron y qué día.",
        "Mira el tipo medio de ese día en wise.com/es/currency-converter/usd-to-eur-rate (o el de referencia del BCE).",
        "calculadora-cobros-multidivisa.xlsx › pestaña Calculadora › bloque «Mi último cobro»: escribe los tres datos y mira el coste y el margen oculto.",
        "Si quieres, pega los movimientos en Claude o ChatGPT con el prompt de abajo para que te desglose el coste.",
      ],
      copy: { label: "Copiar prompt para auditar un cobro", text: PROMPT_AUDIT },
    },
    {
      id: "datos",
      title: "Abre tu saldo en USD y envía tus datos ACH",
      minutes: 4,
      steps: [
        "wise.com/register › cuenta personal › verifica tu identidad (puede tardar; sigue con el resto mientras tanto).",
        "En Wise: Abrir un saldo › USD › Datos de la cuenta.",
        "Copia titular, número de cuenta, routing number para ACH y tipo de cuenta.",
        "Envía el email de abajo (emails-instrucciones-de-pago.md) a tu cliente y confirma los datos por otra vía.",
      ],
      copy: { label: "Copiar email con los datos ACH", text: CLIENT_EMAIL },
    },
    {
      id: "deel",
      title: "Configura tu retirada en Deel",
      minutes: 3,
      steps: [
        "Solo si te pagan por Deel: app.deel.com › Retiradas (Withdraw) › añadir método.",
        "Elige Wise (o Revolut) y la moneda USD. La cuenta debe estar a tu nombre.",
        "Márcalo como método preferido. Decide si activas la retirada automática: el cambio lo haces tú después.",
        "Comprueba en la pantalla de retirada el importe que recibirás antes de confirmar.",
      ],
    },
    {
      id: "calculadora",
      title: "Elige tu ruta con la calculadora",
      minutes: 7,
      steps: [
        "calculadora-cobros-multidivisa.xlsx › pestaña Tarifas: revisa cada tarifa (están con su fuente y fecha) y cámbiala si la tuya es distinta.",
        "Pestaña Calculadora: pon tu importe en USD y el tipo medio del día.",
        "En Revolut, mira en la app el tipo que te ofrece y pon la diferencia con el tipo medio en Tarifas › fila 18 («margen de su tipo»).",
        "Si cobras en tu banco, pon su comisión y su tipo en Tarifas › filas 20 y 21: la ruta «SWIFT directo a tu banco» se calcula sola.",
        "Mira la columna «Coste al año» y la posición de cada ruta. Elige una y apúntala en la celda C7 («Ruta elegida»).",
      ],
    },
    {
      id: "factura",
      title: "Prepara tu plantilla de factura",
      minutes: 5,
      steps: [
        "Abre plantilla-factura-cliente-extranjero.docx: hay un modelo para clientes de EE. UU. y otro para la UE.",
        "Cambia tus datos, los del cliente y la numeración (serie correlativa: 2027-001, 2027-002…).",
        "Copia la mención de IVA que toca (texto de abajo). Para un cliente de la UE, comprueba su NIF-IVA en VIES.",
        "En la factura en USD, añade el contravalor en euros con el tipo de referencia del BCE del día de la factura.",
        "Confirma las menciones con tu gestoría la primera vez.",
      ],
      copy: { label: "Copiar menciones de IVA", text: INVOICE_MENTIONS },
      links: [{ label: "VIES: comprobar un NIF-IVA (Comisión Europea)", url: "https://ec.europa.eu/taxation_customs/vies/" }],
    },
    {
      id: "calendario",
      title: "Mete el calendario fiscal en tu agenda",
      minutes: 5,
      steps: [
        "Google Calendar › Configuración › Importar y exportar › Importar › sube calendario-fiscal-2027.ics (o abre calendario-fiscal-2027.csv en Sheets o Notion).",
        "Elige un calendario propio (por ejemplo «Impuestos») para poder ocultarlo.",
        "Comprueba los avisos: 5 días antes de cada plazo, y 10 si domicilias el pago.",
        "Revisa las fechas en el calendario del contribuyente de la AEAT y apunta tu gestoría en la descripción.",
      ],
      links: [{ label: "Calendario del contribuyente (AEAT)", url: "https://sede.agenciatributaria.gob.es/Sede/calendario-contribuyente.html" }],
    },
    {
      id: "lista",
      title: "Repasa y envía el resumen",
      minutes: 3,
      steps: [
        "Comprueba: saldo en USD con datos ACH enviados, retirada de Deel configurada y ruta elegida.",
        "Rellena el registro con tus cobros de este año en la pestaña Registro.",
        "Envía la pestaña Trimestres a tu gestoría y pregunta lo que dependa de tu caso (diferencias de cambio, modelo 720, ROI).",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Cobros en dólares + calendario fiscal",
  template: COBRA_TEMPLATE,
  filename: "cobros-multidivisa-y-calendario.md",
  checklist: [
    { key: "coste", label: "Coste real calculado", detail: "Tu último cobro con su tipo efectivo, el margen oculto y el coste en euros." },
    { key: "usd", label: "Saldo en USD con datos locales", detail: "Cuenta multidivisa abierta y datos ACH copiados." },
    { key: "cliente", label: "Datos ACH enviados", detail: "Email al cliente y confirmación por otra vía: nunca cambios de cuenta solo por email." },
    { key: "deel", label: "Retirada de Deel", detail: "Si cobras por Deel: método en USD a tu cuenta, como preferido." },
    { key: "ruta", label: "Ruta elegida", detail: "Calculadora con tus tarifas y tu importe; coste al año comparado." },
    { key: "cambio", label: "Regla de conversión", detail: "Entre semana y con alerta de tipo de cambio." },
    { key: "factura", label: "Plantilla de factura", detail: "Numeración correlativa, mención de IVA correcta y contravalor en euros al tipo del BCE." },
    { key: "iva", label: "IVA en el 303 y 349", detail: "Clientes de fuera de la UE en la casilla 120; de la UE en la 59 y en el 349, con alta en el ROI." },
    { key: "calendario", label: "Calendario en tu agenda", detail: "Modelos 130, 303, 349, 390, Renta y 720 con avisos." },
    { key: "gestoria", label: "Resumen para la gestoría", detail: "Pestaña Trimestres enviada y dudas de tu caso resueltas." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu ruta de cobro en dólares elegida con su coste real, tus datos ACH enviados al cliente y tu calendario fiscal de 2027 en la agenda.",
  template: "Calculadora de cobros con tarifas, rutas, registro y trimestres; calendario fiscal (.ics y .csv); plantilla de factura; guía y emails.",
  checklist: "Coste real, saldo en USD, datos ACH, retirada de Deel, ruta, conversión, factura, IVA, calendario y gestoría.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Recibir dólares con datos de cuenta locales",
      pick: {
        name: "Wise",
        signup: "https://wise.com/register",
        why: "Datos de cuenta en USD (ACH y wire) para residentes en España; recibir por ACH es gratis y convierte al tipo medio con una comisión visible.",
        plan: "Cuenta gratis, sin cuota. Recibir USD por ACH: gratis; por wire/SWIFT: 6,11 USD por pago. Convertir: desde 0,2 % según divisa (USD→EUR desde el saldo, ≈0,31 % el 4 dic. 2026).",
      },
      reason: "Para cobrar de un cliente de EE. UU. lo decisivo es que pague como si fuera un pago local: con los datos ACH de Wise no hay comisión de recepción ni intermediarios, y la conversión va al tipo medio con la comisión a la vista. Revolut puede salir más barato si ya pagas un plan sin límite de cambio y conviertes entre semana; Payoneer encaja si cobras de marketplaces, pero sus comisiones de recepción y conversión son más altas para este caso.",
      alternatives: [
        {
          name: "Revolut",
          signup: "https://app.revolut.com/start",
          why: "Cuenta con saldo en USD; cambio sin comisión dentro del límite de tu plan y entre semana.",
          plan: "Estándar gratis: 1.000 €/mes de cambio sin comisión, 1 % por encima y 1 % en fin de semana. Plus 3,99 €/mes (3.000 €). Premium 9,99 €/mes, sin límite.",
        },
        {
          name: "Payoneer",
          signup: "https://register.payoneer.com/",
          why: "Pensada para cobrar de marketplaces y clientes internacionales, con varias monedas de recepción.",
          plan: "Cuota de 29,95 USD/año si recibes menos de 6.000 USD en 12 meses. Recibir USD fuera de EE. UU.: tarifa fija o hasta 1 %. Convertir entre saldos: 0,5 %.",
        },
      ],
    },
    {
      job: "Sacar tu dinero de Deel sin perder en el cambio",
      pick: {
        name: "Deel (retirada a Wise en USD)",
        signup: "https://app.deel.com/login",
        why: "Retirar a Wise no tiene comisión de retirada de Deel y llega en hasta 1 día hábil; si retiras en USD, el cambio lo haces tú.",
        plan: "Gratis para ti. Según Deel: Wise y Revolut sin comisión de retirada; PayPal 2,5 %; Payoneer 1 %; tarjeta instantánea fuera de EE. UU. 2 % (tope 15 USD) más cambio.",
      },
      reason: "Si tu empresa te paga por Deel, la retirada decide el coste. Retirar en dólares a una cuenta multidivisa a tu nombre evita la comisión de Deel y te deja elegir cuándo y dónde convertir. Revolut (solo USD) es igual de barata si su plan te cubre el cambio; la transferencia local a tu banco no tiene coste para ti, pero si cambia de moneda se aplica un tipo de cambio que conviene comparar.",
      alternatives: [
        {
          name: "Deel (retirada a Revolut)",
          signup: "https://app.deel.com/login",
          why: "Sin comisión de retirada de Deel, solo en USD; conviertes después en Revolut.",
          plan: "Gratis para ti. Llega en hasta 1 día hábil (según Deel).",
        },
        {
          name: "Deel (transferencia local a tu banco)",
          signup: "https://app.deel.com/login",
          why: "Directo a tu cuenta en euros, en 1–5 días hábiles; útil si no quieres otra cuenta.",
          plan: "Sin coste para la persona contractor según Deel; si retiras en otra moneda distinta a la del contrato, se aplica tipo de cambio.",
        },
      ],
    },
    {
      job: "Calcular el coste y llevar tus cobros y plazos",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Abre la calculadora del kit tal cual, la compartes con tu gestoría y la usas desde el móvil.",
        plan: "Gratis con cuenta de Google.",
      },
      reason: "La calculadora es una hoja con fórmulas: cualquier hoja de cálculo sirve. Google Sheets gana por compartirla con la gestoría sin enviar archivos y porque Google Calendar importa el calendario fiscal del kit en dos clics. Excel para la web y Numbers la abren igual de bien.",
      alternatives: [
        {
          name: "Excel para la web",
          signup: "https://www.microsoft.com/es-es/microsoft-365/free-office-online-for-the-web",
          why: "La misma hoja en el navegador, con las funciones en español.",
          plan: "Gratis con cuenta de Microsoft.",
        },
        {
          name: "Numbers",
          signup: "https://www.icloud.com/numbers/",
          why: "Si trabajas en Mac o iPhone; abre archivos .xlsx.",
          plan: "Gratis con cuenta de Apple.",
        },
      ],
    },
  ],
  files: [
    { file: "calculadora-cobros-multidivisa.xlsx", label: "Calculadora de cobros (Excel / Google Sheets)", description: "Seis pestañas: Instrucciones, Tarifas (cada una con su fuente y fecha), Calculadora (7 rutas con coste por cobro, al año y posición, y tu último cobro), Registro (12 cobros con tipo real y coste), Trimestres (casillas 120 y 59 del 303 y base del 130) y Fuentes. Caso de ejemplo inventado." },
    { file: "calendario-fiscal-2027.ics", label: "Calendario fiscal 2027 (para tu agenda)", description: "Plazos de los modelos 130, 303, 349, 390, 720 y Renta para una persona autónoma, con avisos, listo para importar en Google Calendar, Outlook o Calendario de Apple. Informativo: compruébalo en el calendario del contribuyente." },
    { file: "calendario-fiscal-2027.csv", label: "Calendario fiscal 2027 (CSV)", description: "Los mismos plazos en una tabla, con modelo, qué es, a quién aplica y enlace a la ficha oficial de la AEAT. Para Sheets o Notion." },
    { file: "plantilla-factura-cliente-extranjero.docx", label: "Plantilla de factura para clientes extranjeros", description: "Dos facturas de ejemplo (EE. UU. en USD y UE en EUR) con todos los campos, menciones de IVA, contravalor en euros y datos de pago ACH. Bilingüe español-inglés." },
    { file: "guia-cobros-y-fiscalidad.docx", label: "Guía: cobros en dólares y calendario fiscal", description: "Coste real de un cobro, ACH frente a SWIFT, opciones de retirada de Deel, límites de Revolut, IVA de servicios al extranjero (casillas 120 y 59, 349 y ROI), modelos 130, 303, 390 y 720, y preguntas para tu gestoría. Informativa, con fuentes oficiales." },
    { file: "emails-instrucciones-de-pago.md", label: "Emails para tus clientes", description: "Datos ACH para el cliente, cambio de datos bancarios con verificación (contra el fraude), pedir el pago por Deel y recordatorio de factura vencida. En inglés, con versión española." },
  ],
  tricks: [
    { title: "Da los datos ACH, no los SWIFT", body: "En Wise, recibir USD por ACH es gratis y un wire o SWIFT cuesta 6,11 USD por pago (precios del 4 dic. 2026). Con un cobro al mes son 73,32 USD al año por enviar el mismo dinero por otra vía. Muchas empresas de EE. UU. pagan por ACH si se lo pides." },
    { title: "El fin de semana de Revolut empieza el viernes a las 23:00", body: "Revolut aplica un 1 % en el plan Estándar a los cambios entre las 17:00 del viernes y las 18:00 del domingo, hora de Nueva York: en España, de las 23:00 del viernes a las 00:00 del lunes. Convierte de lunes a viernes por la tarde como muy tarde." },
    { title: "Cuota fija o porcentaje: haz la cuenta", body: "Con una comisión de ≈0,31 %, convertir te cuesta más de 9,99 € al mes a partir de unos 3.480 USD mensuales (a 0,9262). Por encima, un plan con cambio sin límite puede salir más barato; por debajo, gana el porcentaje. Comprueba además que el tipo del plan sea el tipo medio." },
    { title: "Retira de Deel en dólares y convierte tú", body: "Según Deel, retirar a Wise o a Revolut no tiene comisión de retirada (a Revolut, solo en USD). Si retiras en USD a una cuenta multidivisa, eliges cuándo convertir y al tipo de quién, en lugar de aceptar el cambio de la retirada en euros." },
    { title: "El 30 de enero de 2027 es sábado", body: "El cuarto trimestre de 2026 (modelos 130, 303 y 349, y el resumen 390) vence del 1 al 30 de enero; cuando el último día es inhábil, el plazo pasa al siguiente día hábil: el lunes 1 de febrero de 2027. En 2028, el 30 cae en domingo: hasta el 31 de enero." },
    { title: "Sin retención, modelo 130", body: "Los clientes extranjeros sin establecimiento en España no te practican retención de IRPF. Por eso, si facturas a clientes de fuera, presentas el 130 cada trimestre: el 20 % del rendimiento neto acumulado del año, menos lo ya pagado. Solo te libras si el 70 % o más de tus ingresos del año anterior tuvieron retención." },
    { title: "Facturas sin IVA que sí se declaran", body: "Lo facturado a una empresa de EE. UU. va en la casilla 120 del modelo 303 (no sujeto por reglas de localización) y lo facturado a una empresa de otro país de la UE, en la casilla 59 y en el modelo 349, con alta previa en el ROI (modelo 036)." },
    { title: "El contravalor en euros, al tipo del BCE", body: "Puedes facturar en dólares, pero los importes con efecto fiscal se expresan en euros. Usa el tipo de referencia del Banco Central Europeo del día de la factura y escríbelo en ella: luego tu gestoría lo tendrá a mano." },
    { title: "Nunca cambies datos bancarios solo por email", body: "El fraude más común en pagos internacionales es un email falso con «nuevos datos bancarios». Cuando envíes tus datos ACH, confírmalos por una segunda vía (llamada o la plataforma de pagos) y pide al cliente que haga lo mismo." },
  ],
};
