import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 03 · Pon precio a tus servicios como un profesional
//
//  El caso que se construye en pantalla: «Estudio Brío», un estudio de una
//  sola persona que diseña identidad de marca y webs para pequeños negocios,
//  trabajando en remoto. Es inventado: no es un cliente ni una marca real, y
//  todas sus cifras (gastos, sueldo, horas, precios) son las del ejemplo.
//
//  Herramientas, por orden: Google Sheets (costes, coste por hora y márgenes)
//  y ChatGPT (nombres, alcance de cada nivel, objeciones y la oferta en una
//  página). Las dos tienen plan gratuito.
//
//  Las fórmulas van con la configuración regional de España: separador «;»
//  entre argumentos y coma decimal (0,2). Si tu hoja está en inglés, usa
//  SUM, «,» y punto decimal.
// ══════════════════════════════════════════════════════════

/** Las cifras del ejemplo. La animación las usa para que todo cuadre. */
export const BRIO = {
  costs: [
    ["Herramientas y software", 90],
    ["Coworking e internet", 120],
    ["Gestoría", 60],
    ["Cuota de autónomos", 300],
    ["Formación", 50],
  ] as const,
  fixed: 620,
  salary: 2400,
  reserve: 480,
  total: 3500,
  hours: 100,
  hourly: 35,
  tiers: [
    { name: "Esencial", hours: 12, cost: 420, min: 700, price: 750 },
    { name: "Profesional", hours: 30, cost: 1050, min: 1750, price: 1900 },
    { name: "Completo", hours: 52, cost: 1820, min: 3033.33, price: 3400 },
  ] as const,
} as const;

export const NUMEROS_TEMPLATE = `MIS NÚMEROS (al mes)
Gastos fijos del negocio (media de los últimos 3 meses):
- Herramientas y software:
- Espacio, internet, teléfono:
- Gestoría o asesoría:
- Cuota de autónomos o seguridad social:
- Formación:
- Otros:
Sueldo neto que quiero cobrar:
Porcentaje que reservo para impuestos:
Horas que de verdad puedo facturar al mes (no 160):`;

export const SHEET_FORMULAS = `Pestaña «Costes»
A1 Concepto · B1 € al mes
A2–A6 tus gastos fijos · B2–B6 sus importes
A7 Costes fijos          B7  =SUMA(B2:B6)
A8 Sueldo objetivo       B8  (tu cifra)
A9 Reserva impuestos     B9  =B8*0,2      (cambia 0,2 por tu porcentaje)
A10 Total al mes         B10 =B7+B8+B9
A11 Horas facturables    B11 (tu cifra)
A12 Coste por hora       B12 =B10/B11

Pestaña «Niveles» (fila 2 = primer nivel; arrastra hacia abajo)
A Nivel · B Horas · C Coste · D Precio mínimo · E Precio final · F Margen
C2 =B2*Costes!$B$12
D2 =C2/(1-0,4)          (40 % de margen objetivo)
E2 tu precio: D2 redondeado hacia arriba a una cifra limpia
F2 =(E2-C2)/E2          (formato porcentaje)

Si tu hoja está en inglés: SUM en vez de SUMA, coma entre argumentos y punto decimal (0.2).`;

export const PROMPT_OFERTA = `Actúa como consultor de precios para profesionales independientes.
Vendo: [tu servicio]
A quién: [tu cliente ideal]
Tengo tres niveles con estas horas y precios:
- Nivel 1: [horas] h · [precio] €
- Nivel 2: [horas] h · [precio] € (el que más quiero vender)
- Nivel 3: [horas] h · [precio] €
Para cada nivel dame: un nombre corto, para quién es (una frase), qué incluye (4 puntos como máximo, en resultados y no en horas) y qué no incluye.
Haz que el nivel 2 sea la opción evidente para la mayoría. No menciones horas ni precio por hora.`;

export const PROMPT_OBJECIONES = `Ahora escribe las 3 objeciones más probables de este cliente ante estos precios («es caro», «me lo pienso», «otra persona lo hace más barato») y una respuesta breve y honesta para cada una, sin bajar el precio.
Si hace falta ajustar, propón quitar alcance en vez de hacer descuento.`;

export const PROMPT_PAGINA = `Con todo lo anterior, escribe mi oferta en una sola página:
titular, los tres niveles en columnas (nombre, para quién, qué incluye, precio),
qué pasa después de decir que sí (3 pasos),
condiciones (rondas de revisión incluidas, forma de pago, validez de la oferta)
y una frase final para reservar una llamada.`;

export const PRICING_TEMPLATE = `# Plantilla · Precios en tres niveles (45 MIN CHALLENGE)

## 1. Tus números (al mes)
| Fila | Concepto | € al mes |
|---|---|---|
| 2–6 | Herramientas, espacio, gestoría, cuota de autónomos, formación | (tus importes) |
| 7 | **Costes fijos** | =SUMA(B2:B6) |
| 8 | Sueldo objetivo (neto) | |
| 9 | Reserva para impuestos | =B8*0,2 (pon tu porcentaje) |
| 10 | **Total al mes** | =B7+B8+B9 |
| 11 | Horas facturables al mes | (realistas: ventas, emails y facturas no se facturan) |
| 12 | **Coste por hora** | =B10/B11 |

## 2. Tus tres niveles
| Nivel | Horas | Coste | Precio mínimo (40 %) | Precio final | Margen |
|---|---|---|---|---|---|
| 1 · Entrada | | =B2*Costes!$B$12 | =C2/(1-0,4) | | =(E2-C2)/E2 |
| 2 · El recomendado | | (arrastra) | (arrastra) | | (arrastra) |
| 3 · Completo | | (arrastra) | (arrastra) | | (arrastra) |

Reglas:
- Tres niveles, no cinco. El del medio es el que quieres vender; el tercero lo hace parecer razonable.
- Ningún nivel por debajo del 40 % de margen.
- Prueba con un 15 % más de horas por revisiones e imprevistos. Si el margen se hunde, súbelo al precio o limita las rondas por escrito.
- En la oferta hablas de resultados, nunca de horas ni de precio por hora.

## 3. Cada nivel en una línea
- Nombre:
- Para quién es:
- Qué incluye (máximo 4 puntos):
- Qué NO incluye:
- Precio:

## 4. Condiciones
- Rondas de revisión incluidas:
- Precio de una ronda extra:
- Forma de pago (por ejemplo, 50 % al empezar y 50 % al entregar):
- Validez de la oferta:

## 5. Objeciones
- «Es caro»:
- «Me lo pienso»:
- «Otra persona lo hace más barato»:

## Fórmulas
${SHEET_FORMULAS}

## Prompts
${PROMPT_OFERTA}

---
${PROMPT_OBJECIONES}

---
${PROMPT_PAGINA}
`;

export const VIDEO: VideoScript = {
  slug: "precios-servicios",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a dejar de poner precios a ojo: tres niveles, con su margen calculado."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: una oferta en una página, con tres niveles claros."],
        [5500, "Detrás, una hoja que sabe cuánto te cuesta cada hora de trabajo…"],
        [10500, "…y cuánto margen te deja cada nivel."],
        [15000, "El caso es inventado: Estudio Brío, una diseñadora que hace marcas y webs para pequeños negocios, en remoto."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 14000,
      captions: [
        [0, "Usaremos dos herramientas, las dos con plan gratuito."],
        [4000, "Google Sheets, para los números: costes, coste por hora y márgenes."],
        [8500, "Y ChatGPT, para convertir esos números en una oferta que se entiende."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 13000,
      captions: [
        [0, "Antes de empezar, ten esto a mano."],
        [3000, "Tu cuenta de Google, para abrir una hoja nueva."],
        [6500, "Una cuenta gratuita de ChatGPT."],
        [9500, "Y tus gastos de los últimos tres meses: el banco o tus facturas."],
      ],
    },
    {
      id: "numeros",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "numeros",
      captions: [
        [0, "Ahora, tus números. Sin ellos, cualquier precio es una apuesta."],
        [5000, "Lo que te cuesta el negocio cada mes, aunque no trabajes."],
        [10000, "El sueldo que quieres cobrar, y lo que apartas para impuestos."],
        [14500, "Y las horas que de verdad puedes facturar. No son ciento sesenta."],
        [19000, "Te toca: apunta los tuyos."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "hoja-costes",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Abrimos una hoja nueva en Google Sheets y llamamos a la pestaña «Costes»."],
        [5500, "En la columna A, cada gasto fijo. En la B, lo que cuesta al mes."],
        [12500, "Herramientas, coworking, gestoría, la cuota de autónomos y formación."],
        [18000, "Y debajo, la suma: igual SUMA, de B2 a B6."],
        [22500, "A Brío, el negocio le cuesta seiscientos veinte euros al mes."],
      ],
    },
    {
      id: "coste-hora",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "coste-hora",
      captions: [
        [0, "Ahora sumamos el sueldo que Brío quiere cobrar: dos mil cuatrocientos."],
        [5000, "Y una reserva para impuestos: en el ejemplo, un veinte por ciento. Tu gestoría te dirá el tuyo."],
        [11000, "En total, tres mil quinientos euros al mes."],
        [14500, "Lo dividimos entre las horas facturables: cien."],
        [18500, "Treinta y cinco euros. Por debajo de eso, Brío pierde dinero."],
        [22500, "Te toca: calcula tu coste por hora."],
      ],
    },
    {
      id: "niveles",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Segunda pestaña: «Niveles». Tres, no cinco."],
        [4500, "Esencial, Profesional y Completo, con las horas que le lleva cada uno."],
        [10500, "El coste es horas por coste por hora. Fíjate en los dólares: fijan la celda."],
        [17000, "Arrastramos la fórmula hacia abajo y ya sabemos lo que cuesta cada nivel."],
        [22000, "Ahora, el precio."],
      ],
    },
    {
      id: "margen",
      chapter: "workshop",
      ms: 27000,
      checkpoint: "niveles",
      captions: [
        [0, "Para cobrar con un cuarenta por ciento de margen, el precio mínimo es el coste entre cero coma seis."],
        [7000, "Y lo redondeamos hacia arriba, a un precio limpio."],
        [11000, "El margen se comprueba con su propia fórmula: precio menos coste, entre precio."],
        [16500, "El del medio, Profesional, es el que Brío quiere vender."],
        [20000, "El Completo hace de ancla: a su lado, el Profesional parece razonable."],
        [23500, "Te toca: monta tus tres niveles."],
      ],
    },
    {
      id: "chatgpt-oferta",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Con los números cerrados, pasamos a ChatGPT."],
        [4000, "Le damos el servicio, el cliente y los tres niveles con sus precios."],
        [10500, "Y le pedimos, para cada nivel, para quién es, qué incluye y qué no."],
        [16000, "Una regla: ni horas ni precio por hora en la oferta. Tu cliente compra resultados."],
        [21500, "Y nos devuelve tres niveles que se entienden de un vistazo."],
      ],
    },
    {
      id: "chatgpt-objeciones",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "oferta",
      captions: [
        [0, "Ahora, lo que te van a decir cuando vean el precio."],
        [4000, "«Es caro», «me lo pienso», «otra persona lo hace más barato»."],
        [9500, "Le pedimos respuestas honestas, sin bajar el precio."],
        [13500, "Si hay que ajustar, se quita alcance, no se regala margen."],
        [18500, "Te toca: escribe tu oferta y tus respuestas."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "revisiones",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Un detalle que se come el margen sin avisar: las revisiones."],
        [4500, "Si el Profesional acaba llevando un quince por ciento más de horas…"],
        [9500, "…el margen baja del cuarenta y cinco al treinta y seis por ciento."],
        [14000, "Dos salidas: sumas ese colchón al precio, o limitas las rondas por escrito."],
        [18500, "Brío incluye dos rondas y cobra aparte la tercera."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      checkpoint: "revisa",
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Vender horas en vez de resultados: invita a regatear cada hora."],
        [8000, "Cinco niveles. Quien duda entre cinco, no elige ninguno."],
        [12500, "Y copiar el precio de otra persona sin saber tu coste."],
        [17000, "Te toca: revisa tus márgenes."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "oferta-final",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "envia",
      captions: [
        [0, "Último paso: la oferta en una página."],
        [4000, "Le pedimos a ChatGPT que lo junte todo: niveles, pasos y condiciones."],
        [9500, "La pegamos en un documento y la descargamos en PDF."],
        [14000, "Y la prueba de fuego: se la enseñamos a alguien de confianza y le preguntamos cuál elegiría."],
        [20000, "Te toca: termina la tuya y envíala."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tres niveles con su margen y tu oferta lista para enviar."],
        [5500, "Te llevas la hoja de costes y márgenes, los prompts y el checklist."],
        [11000, "Siguiente challenge: crea tu primer producto digital en 45 minutos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "numeros",
      title: "Apunta tus números",
      minutes: 4,
      steps: [
        "Abre el banco o tus facturas de los últimos tres meses y saca la media de cada gasto fijo.",
        "Decide el sueldo neto que quieres cobrar al mes y el porcentaje que apartas para impuestos.",
        "Estima tus horas facturables reales: quita las de ventas, emails, facturas y formación.",
      ],
      copy: { label: "Copiar plantilla de números", text: NUMEROS_TEMPLATE },
    },
    {
      id: "coste-hora",
      title: "Calcula tu coste por hora",
      minutes: 6,
      steps: [
        "Escribe sheets.new en el navegador y renombra la pestaña como «Costes».",
        "Columna A: tus gastos fijos. Columna B: su importe. Debajo, =SUMA(B2:B6).",
        "Añade sueldo, reserva para impuestos (=B8*0,2), el total (=B7+B8+B9) y tus horas facturables.",
        "En B12 escribe =B10/B11: ése es tu coste por hora, tu suelo.",
      ],
      copy: { label: "Copiar las fórmulas", text: SHEET_FORMULAS },
    },
    {
      id: "niveles",
      title: "Monta tus tres niveles",
      minutes: 7,
      steps: [
        "Crea la pestaña «Niveles» con las columnas Nivel, Horas, Coste, Precio mínimo, Precio final y Margen.",
        "Pon tus tres niveles y las horas que te lleva cada uno.",
        "Coste: =B2*Costes!$B$12. Precio mínimo: =C2/(1-0,4). Arrastra las dos fórmulas hacia abajo.",
        "Redondea hacia arriba en Precio final y comprueba el margen con =(E2-C2)/E2 en formato porcentaje.",
      ],
      copy: { label: "Copiar las fórmulas", text: SHEET_FORMULAS },
    },
    {
      id: "oferta",
      title: "Convierte los niveles en una oferta",
      minutes: 6,
      steps: [
        "Abre chatgpt.com con tu cuenta gratuita.",
        "Pega el prompt con tu servicio, tu cliente y tus tres niveles.",
        "Pide después las objeciones y quédate con las respuestas que dirías con tus palabras.",
      ],
      copy: { label: "Copiar prompt de la oferta", text: `${PROMPT_OFERTA}\n\n---\n${PROMPT_OBJECIONES}` },
    },
    {
      id: "revisa",
      title: "Revisa tus márgenes",
      minutes: 3,
      steps: [
        "Suma un 15 % a las horas de cada nivel y mira cuánto baja el margen.",
        "Si alguno queda por debajo del 40 %, sube el precio o recorta lo que incluye.",
        "Decide cuántas rondas de revisión incluyes y cuánto cuesta una extra.",
      ],
    },
    {
      id: "envia",
      title: "Termina la oferta y envíala",
      minutes: 3,
      steps: [
        "Pide a ChatGPT la oferta en una página con el prompt.",
        "Pégala en un documento (Google Docs vale), repásala y descárgala en PDF.",
        "Envíasela a una persona de confianza de tu sector y pregúntale qué nivel elegiría.",
      ],
      copy: { label: "Copiar prompt de la página", text: PROMPT_PAGINA },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: PRICING_TEMPLATE,
  filename: "plantilla-precios-tres-niveles.md",
  checklist: [
    { key: "coste-hora", label: "Coste por hora", detail: "Calculado con tus gastos reales, tu sueldo, la reserva para impuestos y horas facturables realistas." },
    { key: "tres-niveles", label: "Tres niveles", detail: "Ni uno ni cinco: entrada, el recomendado y el completo, cada uno con sus horas." },
    { key: "margen", label: "Margen por nivel", detail: "Ninguno por debajo del 40 %, comprobado con =(precio-coste)/precio." },
    { key: "colchon", label: "Colchón de revisiones", detail: "Probado con un 15 % más de horas, y las rondas de revisión limitadas por escrito." },
    { key: "ancla", label: "Ancla", detail: "El nivel del medio es la opción evidente y el completo lo hace parecer razonable." },
    { key: "alcance", label: "Alcance claro", detail: "Cada nivel dice para quién es, qué incluye y qué no, sin horas ni precio por hora." },
    { key: "objeciones", label: "Objeciones", detail: "Una respuesta preparada para «es caro», «me lo pienso» y «otra persona lo hace más barato»." },
    { key: "oferta", label: "Oferta enviada", detail: "En PDF de una página, con condiciones de pago y revisiones, y enseñada al menos a una persona." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tus tres niveles de precio con el margen calculado y tu oferta en una página.",
  template: "Hoja de costes, coste por hora y márgenes por nivel + los prompts de oferta y objeciones.",
  checklist: "Coste por hora, tres niveles, margen, colchón de revisiones, ancla, alcance, objeciones y envío.",
};
