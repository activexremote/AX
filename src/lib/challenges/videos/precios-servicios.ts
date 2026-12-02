import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 03 · Pon precio a tus servicios como un profesional (PRO)
//
//  El caso que se construye en pantalla: «Estudio Brío», un estudio de una
//  sola persona que diseña marca y web para pequeños negocios en remoto, y su
//  cliente «Horno Lumbre», una panadería de Valencia. Los dos son inventados:
//  no son clientes ni marcas reales, y todas sus cifras son las del ejemplo.
//
//  Herramientas, por orden: Google Sheets (el modelo de costes, niveles y
//  escenarios), ChatGPT con un Proyecto (alcance, objeciones y textos),
//  PandaDoc (propuesta con firma electrónica) y Stripe Payment Links (la
//  señal del 50 %). Todas tienen plan gratuito o sin cuota mensual.
//
//  Las cifras salen del modelo que se descarga
//  (scripts/challenges/precios-servicios/build.py): si cambias una aquí,
//  cámbiala allí y vuelve a generar los archivos.
//
//  Fiscalidad (cuota de autónomos, IRPF, IVA, retenciones): ilustrativa. El
//  vídeo lo dice y remite a la gestoría y a las tablas oficiales.
// ══════════════════════════════════════════════════════════

/** Las cifras del ejemplo, iguales a las del modelo descargable. */
export const BRIO = {
  costs: [
    ["Software de diseño y web", 95],
    ["Coworking e internet", 140],
    ["Gestoría", 65],
    ["Cuota de autónomos (ilustrativa)", 320],
    ["Seguro de responsabilidad civil", 25],
    ["Formación y libros", 45],
    ["Amortización del equipo", 66.67],
    ["Marketing", 60],
  ] as const,
  fixed: 816.67,
  net: 2400,
  irpf: 0.22,
  gross: 3076.92,
  cushion: 0.1,
  cushionEur: 389.36,
  total: 4282.95,
  weeks: 46,
  days: 5,
  hoursDay: 7,
  billable: 0.6,
  hours: 80.5,
  hourly: 53.2,
  margin: 0.35,
  extraRound: 250,
  tiers: [
    { name: "Esencial", sub: 15.5, hours: 17.8, cost: 948.37, min: 1459.03, suggested: 1500, price: 1490, margin: 0.3635, iva: 1802.9 },
    { name: "Profesional", sub: 41.5, hours: 47.7, cost: 2539.18, min: 3906.43, suggested: 3950, price: 3950, margin: 0.3572, iva: 4779.5 },
    { name: "Completo", sub: 71, hours: 81.7, cost: 4344.13, min: 6683.28, suggested: 6700, price: 6900, margin: 0.3704, iva: 8349 },
  ] as const,
  /** Escenarios: +15 % de horas, 10 % de descuento y los dos a la vez. */
  scen: {
    extra: [0.268, 0.2607, 0.276],
    discount: [0.2928, 0.2857, 0.3005],
    both: [0.1867, 0.1786, 0.1955],
    keep: [1700, 4500, 7700],
  },
  /** Señal del 50 % del Profesional con IVA, y la comisión de Stripe (1,5 % + 0,25 €). */
  deposit: 2389.75,
  stripeFee: 36.1,
} as const;

/** Las tareas de cada nivel (horas), como en la pestaña Niveles. */
export const TASKS = [
  ["Briefing y descubrimiento", 2, 3, 4],
  ["Investigación y moodboard", 2, 3, 4],
  ["Logotipo y variantes", 6, 6, 8],
  ["Paleta y tipografías", 1.5, 1.5, 2],
  ["Guía de marca", 2, 4, 6],
  ["Web de 5 páginas en Framer", 0, 16, 20],
  ["Textos de la web", 0, 3, 4],
  ["Plantillas para redes", 0, 0, 6],
  ["Formación para editar la web", 0, 1, 2],
  ["Soporte durante 3 meses", 0, 0, 9],
  ["Rondas de revisión (2 incluidas)", 2, 4, 6],
] as const;

export const NUMEROS_TEMPLATE = `MIS NÚMEROS (al mes, media de los últimos 3 meses)
Software y suscripciones:
Espacio, internet y luz:
Gestoría:
Cuota de autónomos (la de tus recibos):
Seguros:
Formación:
Equipo (precio / meses que te dura):
Marketing:
Sueldo NETO que quiero cobrar:
Tipo medio de IRPF de mi última renta (pregúntalo a la gestoría):
Colchón para meses flojos (10–20 %):
Semanas que trabajo al año:
Horas al día · días a la semana:
% de horas que facturo de verdad (55–65 % es lo normal):`;

export const SHEET_FORMULAS = `Modelo: modelo-precios-estudio-brio.xlsx (las fórmulas ya están; esto es para entenderlas)

Supuestos
B13 Total gastos fijos        =SUM(B5:B12)
B18 Sueldo bruto necesario    =B16/(1-B17)          (neto / (1 - IRPF), no neto × 1,22)
B26 Horas facturables al mes  =B22*B23*B24*B25/12

Coste
B8  Total a cubrir al mes     =B6+B7                (gastos + bruto + colchón)
B10 Coste por hora            =B8/B9                (tu suelo)

Niveles (columnas B, C y D = Esencial, Profesional, Completo)
B17 Horas totales             =B15+B16              (tareas + 15 % de gestión)
B18 Coste                     =B17*Coste!$B$10
B19 Precio mínimo             =B18/(1-Supuestos!$B$29)
B20 Precio sugerido           =CEILING(B19,Supuestos!$B$30)
B21 PRECIO FINAL              (lo escribes tú, igual o por encima de B20)
B22 Margen real               =(B21-B18)/B21

En Google Sheets en español las verás traducidas: SUMA, MULTIPLO.SUPERIOR, SI…`;

export const PROJECT_INSTRUCTIONS = `Eres consultor/a de precios para profesionales y estudios pequeños que venden servicios a distancia.
Trabajas con el archivo modelo-precios-estudio-brio.xlsx del proyecto:
- Pestaña Coste: B10 es el coste por hora. Nunca propongas un precio por debajo de Niveles fila 19 (precio mínimo con margen).
- Pestaña Niveles: columnas B, C y D son los niveles Esencial, Profesional y Completo; fila 21 es el precio final.
Reglas:
1. Hablas de resultados y entregables, nunca de horas ni de precio por hora delante del cliente.
2. Siempre tres niveles. El del medio es el recomendado; el tercero hace de ancla.
3. Si el cliente pide rebaja, propones quitar alcance o cambiar el calendario de pagos, no bajar el precio.
4. Español de España, frases cortas, tono cercano y profesional, sin emojis ni superlativos.
5. Si te falta un dato, pregúntalo antes de inventarlo. No inventes testimonios, cifras de clientes ni logotipos.
6. Las cifras fiscales (IVA, IRPF, cuota de autónomos) son orientativas: recuerda confirmarlas con la gestoría.`;

export const PROMPT_CHECK = `Lee la hoja del proyecto. Dime en una tabla: coste por hora, total a cubrir al mes y, para cada nivel, horas totales, coste, precio final y margen.
Señala cualquier nivel con margen por debajo del objetivo de Supuestos!B29 y cualquier tarea con 0 horas que debería tener alguna.`;

export const PROMPT_OFERTA = `Vendo: [tu servicio]. Cliente ideal: [a quién].
Mis niveles: Esencial [precio], Profesional [precio] (el que quiero vender), Completo [precio].
Para cada nivel dame: nombre corto (2 palabras máximo), para quién es (1 frase), qué incluye (4 puntos como máximo, en resultados), qué NO incluye y plazo.
Haz que el Profesional sea la opción evidente para la mayoría. Nada de horas.`;

export const PROMPT_OBJECIONES = `Escribe las 6 objeciones más probables de [cliente ideal] ante estos precios.
Para cada una: qué suele significar, una respuesta honesta de 2 frases sin bajar el precio, y qué alcance quitarías si hay que ajustar.
Formato: tabla.`;

export const PROMPT_PROPUESTA = `Cliente: [nombre, negocio, ciudad]. Lo que me contó: [3 puntos de la llamada].
Escribe las secciones 1 (Lo que nos contaste) y 2 (El objetivo) de mi propuesta con sus palabras, en 120 palabras como máximo.
Después, el email de envío (asunto + 80 palabras) con el enlace [enlace de PandaDoc] y una fecha límite.`;

export const PRICING_TEMPLATE = `# Precios en tres niveles · framework y prompts (45 MIN CHALLENGE · PRO)

Caso de ejemplo inventado: Estudio Brío (marca y web para pequeños negocios) y su cliente Horno Lumbre.
Archivos que acompañan a esta plantilla: modelo-precios-estudio-brio.xlsx, propuesta-tres-niveles-estudio-brio.docx,
guion-llamada-y-objeciones.pdf, prompts-consultor-precios.md y pagina-precios-estudio-brio.zip.

## 1. El método en 6 pasos
1. **Total a cubrir al mes** = (gastos fijos + sueldo BRUTO) × (1 + colchón).
   - Sueldo bruto = neto / (1 − tipo medio de IRPF). Ejemplo: 2.400 / (1 − 0,22) = 3.076,92 €.
   - Brío: (816,67 + 3.076,92) × 1,10 = **4.282,95 € al mes**.
2. **Horas facturables** = semanas × días × horas × % facturable / 12.
   - Brío: 46 × 5 × 7 × 0,60 / 12 = **80,5 h al mes** (no 160).
3. **Coste por hora** = total / horas facturables. Brío: **53,20 €**. Es tu suelo, no tu precio.
4. **Horas por nivel** desde las tareas (no a ojo) + 10–20 % de gestión y coordinación.
5. **Precio mínimo** = coste / (1 − margen objetivo). Redondea hacia arriba (CEILING) y decide el precio final.
6. **Prueba de estrés**: +15 % de horas y −10 % de descuento. Si el margen cae por debajo del objetivo, sube el precio o limita alcance por escrito.

## 2. Los tres niveles de Brío (sin IVA)
| | Esencial | Profesional (recomendado) | Completo |
|---|---|---|---|
| Horas totales | 17,8 | 47,7 | 81,7 |
| Coste | 948 € | 2.539 € | 4.344 € |
| Precio mínimo (35 %) | 1.459 € | 3.906 € | 6.683 € |
| **Precio final** | **1.490 €** | **3.950 €** | **6.900 €** |
| Margen real | 36,4 % | 35,7 % | 37,0 % |
| Con +15 % de horas | 26,8 % | 26,1 % | 27,6 % |
| Precio para aguantar +15 % | 1.700 € | 4.500 € | 7.700 € |

Ronda de revisión extra: 3 h × 53,20 € / 0,65 → **250 €** + IVA.
Mes tipo: 1 Profesional + 1 Esencial = 5.440 € y 65,5 h (81 % de ocupación): cubre el mes con 1.157 € de margen.

## 3. Reglas de diseño de la oferta
- Tres niveles. El del medio es el que quieres vender; el tercero es el ancla (preséntalo primero).
- Cada nivel: para quién, qué incluye (máx. 4 puntos, en resultados), qué NO incluye, plazo y precio.
- Nunca enseñes horas ni precio por hora. El precio por hora implícito (fila 28) es solo para ti.
- Las rondas de revisión están presupuestadas dentro del nivel: limítalas por escrito y pon precio a la extra.
- Si piden rebaja: quita alcance, cambia el calendario de pagos o cambia el nivel. No regales margen.
- Señal del 50 % al aceptar. Sin señal, no hay fecha de inicio.

## 4. Fórmulas
${SHEET_FORMULAS}

## 5. Instrucciones del Proyecto de ChatGPT
${PROJECT_INSTRUCTIONS}

## 6. Prompts
### Comprueba la hoja
${PROMPT_CHECK}

### Nombres y alcance de los niveles
${PROMPT_OFERTA}

### Objeciones
${PROMPT_OBJECIONES}

### Propuesta para un cliente concreto
${PROMPT_PROPUESTA}

## 7. Aviso
Cuota de autónomos, IRPF, IVA y retenciones: cifras ilustrativas. Dependen de tu actividad y tus rendimientos.
Confírmalas con tu gestoría (tablas oficiales en seg-social.es y sede.agenciatributaria.gob.es).
Las condiciones de la propuesta son orientativas: revísalas con un profesional.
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
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3600, "Vas a calcular tus precios como lo haría un consultor: con tus costes, tu margen y una prueba de estrés."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: tres niveles con un precio que no sale de la intuición."],
        [4800, "Detrás, un modelo con cinco pestañas: supuestos, coste, niveles, escenarios y un panel de control."],
        [10500, "Delante, una propuesta lista para firmar online y un enlace para cobrar la señal."],
        [15500, "El caso es inventado: Estudio Brío, una diseñadora que hace marca y web para pequeños negocios, en remoto."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas y nos quedamos con una."],
        [4500, "Los números, en Google Sheets: es gratis, se comparte con tu gestoría y entiende las fórmulas de Excel."],
        [10000, "Los textos, en ChatGPT con un Proyecto: guarda tus instrucciones y tu hoja para todos los chats."],
        [15500, "La propuesta, en PandaDoc: el plan gratuito permite cinco documentos al mes con firma electrónica."],
        [21000, "Y la señal, con un enlace de pago de Stripe: sin cuota mensual, solo una comisión por cobro."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "enlaces",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Abre estas cuatro pestañas antes de empezar. Los enlaces exactos están debajo del vídeo."],
        [5000, "sheets.new te abre una hoja nueva con tu cuenta de Google."],
        [9000, "En chatgpt.com, entra con tu cuenta y busca «Proyectos» en la barra lateral."],
        [13500, "En PandaDoc, el alta del plan gratuito no pide tarjeta."],
        [17500, "Y en Stripe, crea la cuenta: puedes probarlo todo en modo de prueba antes de activar los pagos."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Ahora, los archivos de este challenge. Son cinco, y todos se usan en el vídeo."],
        [4500, "El modelo de precios en Excel, la propuesta en Word, el guion de la llamada en PDF…"],
        [10000, "…los prompts del consultor de precios y una página de precios lista para publicar."],
        [14500, "Importa el modelo en Sheets: Archivo, Importar, Subir, y «Reemplazar hoja de cálculo»."],
        [19000, "En amarillo, tus datos. Lo demás se calcula solo."],
      ],
    },
    {
      id: "supuestos",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "supuestos",
      captions: [
        [0, "Pestaña Supuestos. Empezamos por lo que te cuesta el negocio, aunque no factures nada."],
        [5500, "Software, coworking, gestoría, la cuota de autónomos, el seguro, formación…"],
        [11000, "…y dos que casi todo el mundo olvida: la amortización del portátil y lo que gastas en marketing."],
        [17000, "La suma la hace la celda B13: a Brío el negocio le cuesta ochocientos dieciséis euros al mes."],
        [22000, "La cuota de autónomos es ilustrativa: depende de tus rendimientos. Confírmala con tu gestoría."],
        [25500, "Te toca: rellena tus gastos."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "sueldo-horas",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora tu sueldo. Brío quiere cobrar dos mil cuatrocientos euros netos."],
        [4500, "Pero el precio tiene que cubrir el bruto: neto entre uno menos el IRPF."],
        [9500, "Con un veintidós por ciento de tipo medio, son tres mil setenta y siete euros. No es neto por uno coma veintidós."],
        [15500, "Y las horas: cuarenta y seis semanas, cinco días, siete horas, y solo un sesenta por ciento facturable."],
        [21500, "Resultado: ochenta horas y media al mes. Muy lejos de ciento sesenta."],
      ],
    },
    {
      id: "coste-hora",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "coste-hora",
      captions: [
        [0, "Pestaña Coste. No escribes nada: todo viene de Supuestos."],
        [4000, "Gastos más sueldo bruto, más un diez por ciento de colchón para los meses flojos."],
        [9000, "Brío tiene que cubrir cuatro mil doscientos ochenta y tres euros cada mes."],
        [13500, "Entre ochenta horas y media: cincuenta y tres euros con veinte. Ése es su coste por hora."],
        [18500, "No es su precio. Es el suelo: por debajo, pierde dinero."],
        [21500, "Te toca: ajusta tu tiempo y apunta tu coste por hora."],
      ],
    },
    {
      id: "desglose",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pestaña Niveles. Las horas de cada nivel no se ponen a ojo: salen de las tareas."],
        [5000, "Briefing, investigación, logotipo, guía de marca, la web, los textos, el soporte…"],
        [11000, "Y las rondas de revisión van presupuestadas como una tarea más. No se regalan."],
        [16000, "Encima, un quince por ciento de gestión: emails, llamadas y entregas que nadie apunta."],
        [21000, "El Profesional se va a cuarenta y siete horas y media. El Completo, a casi ochenta y dos."],
      ],
    },
    {
      id: "precio-minimo",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "niveles",
      captions: [
        [0, "El coste de cada nivel es horas por coste por hora. Los dólares fijan la celda al arrastrar."],
        [5500, "El precio mínimo divide el coste entre uno menos el margen objetivo: aquí, un treinta y cinco por ciento."],
        [11500, "MULTIPLO.SUPERIOR lo redondea hacia arriba, de cincuenta en cincuenta."],
        [16000, "Y en la fila veintiuno decides tú: mil cuatrocientos noventa, tres mil novecientos cincuenta y seis mil novecientos."],
        [21000, "La fila de control dice OK en los tres. Te toca: monta tus niveles."],
      ],
    },
    {
      id: "ancla",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "¿Por qué tres niveles? Porque la gente no elige en el vacío: compara."],
        [4500, "El Completo hace de ancla. Al lado de seis mil novecientos, tres mil novecientos cincuenta parece razonable."],
        [10500, "El del medio se marca como recomendado y se presenta el último en la llamada."],
        [15000, "Y el Esencial existe para quien solo puede eso, sin rebajar a los demás."],
        [18500, "Lo que nunca aparece en la oferta: horas o precio por hora."],
      ],
    },
    {
      id: "proyecto-chatgpt",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Con los números cerrados, pasamos a ChatGPT. Pero no a un chat suelto: a un Proyecto."],
        [5000, "Barra lateral, Proyectos, Nuevo proyecto. Lo llamamos «Precios · Estudio Brío»."],
        [10000, "En Instrucciones pegamos las del consultor de precios, del archivo de prompts."],
        [14500, "Y en Archivos subimos el modelo, descargado de Sheets en formato Excel."],
        [19000, "Así cada chat del proyecto sabe tu coste por hora y no propone precios por debajo."],
      ],
    },
    {
      id: "oferta-chatgpt",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "oferta",
      captions: [
        [0, "Primer prompt: que lea la hoja y nos devuelva una tabla de control."],
        [4500, "Si un margen está por debajo del objetivo, lo tiene que señalar. Es tu verificación."],
        [9500, "Segundo prompt: para cada nivel, para quién es, qué incluye, qué no y el plazo."],
        [15000, "Revisa que no aparezcan horas y que el Profesional sea la opción evidente."],
        [20000, "Te toca: crea tu proyecto y genera tu oferta."],
      ],
    },
    {
      id: "objeciones",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Ahora, lo que te van a decir al ver el precio."],
        [3500, "El guion en PDF trae la llamada de treinta minutos, minuto a minuto, y ocho objeciones con su respuesta."],
        [9500, "«Es caro»: ¿comparado con qué? Calcula con el cliente lo que le cuesta no hacerlo."],
        [14500, "«¿Me haces un descuento?»: el precio no se toca. Se ajusta el alcance o el calendario de pagos."],
        [19000, "Ensáyalo en voz alta una vez antes de la llamada."],
      ],
    },
    {
      id: "pandadoc",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "propuesta",
      captions: [
        [0, "La propuesta, en PandaDoc. Documents, New, Upload, y subimos la plantilla de Word."],
        [6000, "Se abre en el editor. Arriba, el destinatario: Marta Ibáñez, con el rol Client."],
        [11500, "En la barra derecha, Fillable fields: arrastramos Signature y Date a la página de aceptación."],
        [17500, "Y la enviamos primero a nosotros mismos para ver cómo llega al cliente."],
        [22000, "PandaDoc te avisa cuando la abre y cuánto tiempo pasa en cada página. Te toca."],
      ],
    },
    {
      id: "stripe",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Sin señal, no hay fecha de inicio. La cobramos con un enlace de pago de Stripe."],
        [4500, "En el panel: Pagos, Enlaces de pago, Nuevo. Producto: «Señal 50 % · Profesional»."],
        [10000, "Importe: dos mil trescientos ochenta y nueve con setenta y cinco, IVA incluido. Pago único."],
        [15000, "En opciones, activa que el cliente añada su número de identificación fiscal."],
        [19000, "Crear enlace, copiar, y lo pegas en la propuesta. La comisión: uno coma cinco por ciento más veinticinco céntimos."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "escenarios",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Pestaña Escenarios: la prueba de estrés que casi nadie hace."],
        [4000, "Si el Profesional acaba llevando un quince por ciento más de horas, el margen cae del treinta y seis al veintiséis por ciento."],
        [11000, "Con un diez por ciento de descuento, al veintinueve. Con las dos cosas, al dieciocho."],
        [16500, "Para aguantar las horas de más, el precio tendría que ser cuatro mil quinientos."],
        [21000, "Y abajo, el mes tipo: un Profesional y un Esencial cubren el mes con un ochenta y uno por ciento de ocupación."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "revisa",
      captions: [
        [0, "Cuatro errores típicos, con su arreglo."],
        [3000, "Calcular con el sueldo neto: el precio se queda corto. Usa el bruto de la fila dieciocho."],
        [8500, "Contar ciento sesenta horas: tu coste por hora sale a la mitad. Usa tus horas facturables."],
        [14000, "Regalar revisiones: cada ronda sin límite se come margen. Dos incluidas y la extra, a doscientos cincuenta."],
        [19500, "Y bajar el precio en la llamada. Si hay que ajustar, se quita alcance. Te toca: revisa tu modelo."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "pagina-precios",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Un extra que vende solo: tu página de precios."],
        [3500, "Descomprime la plantilla, cambia los textos marcados con «CAMBIA» y los colores en styles.css."],
        [9500, "Arrastra la carpeta a Netlify Drop y en unos segundos tienes una dirección pública."],
        [14500, "Tiene un botón para ver los precios con o sin IVA, y en el móvil el recomendado sale primero."],
        [18500, "Pon el enlace en tu firma de email y en tu perfil."],
      ],
    },
    {
      id: "oferta-final",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "envia",
      captions: [
        [0, "Último paso: todo junto. La propuesta, con el enlace de la señal dentro."],
        [5000, "La enviamos a Horno Lumbre desde PandaDoc con el email que nos escribió ChatGPT."],
        [10000, "Marta la abre, elige el Profesional y firma."],
        [14000, "Paga la señal con el enlace, y Brío empieza el lunes."],
        [18500, "Te toca: publica tu página, crea tu enlace de pago y envía tu primera propuesta."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu coste por hora, tres niveles con su margen y una propuesta que se firma y se cobra online."],
        [6000, "Te llevas el modelo, la propuesta, el guion, los prompts y la página de precios."],
        [11000, "Siguiente challenge: crea tu primer producto digital en 45 minutos."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "supuestos",
      title: "Importa el modelo y rellena tus gastos",
      minutes: 5,
      steps: [
        "Descarga modelo-precios-estudio-brio.xlsx de esta página.",
        "Escribe sheets.new en el navegador → Archivo → Importar → Subir → arrastra el archivo → «Reemplazar hoja de cálculo» → Importar datos.",
        "Pestaña Supuestos: cambia B5:B12 por la media de tus gastos de los últimos 3 meses (extracto del banco o facturas). Las cuotas anuales, divididas entre 12.",
        "Comprueba que B13 (Total gastos fijos) tiene sentido. Si trabajas en casa, pon la parte proporcional de internet y luz.",
      ],
      copy: { label: "Copiar la lista de números", text: NUMEROS_TEMPLATE },
    },
    {
      id: "coste-hora",
      title: "Calcula tu sueldo bruto y tu coste por hora",
      minutes: 4,
      steps: [
        "Supuestos B16: tu sueldo neto mensual. B17: el tipo medio de IRPF de tu última renta (pídelo a tu gestoría). B19: colchón entre 10 % y 20 %.",
        "B22 a B25: semanas al año, días por semana, horas por día y % facturable (55–65 % si llevas tú las ventas).",
        "Pestaña Coste: apunta B8 (total a cubrir al mes) y B10 (coste por hora). B10 es tu suelo.",
      ],
      copy: { label: "Copiar las fórmulas explicadas", text: SHEET_FORMULAS },
    },
    {
      id: "niveles",
      title: "Monta tus tres niveles desde las tareas",
      minutes: 7,
      steps: [
        "Pestaña Niveles: cambia los nombres de A4:A14 por las tareas de tu servicio (pon 0 donde un nivel no incluye la tarea).",
        "Rellena las horas de cada tarea en las columnas B, C y D, incluidas las rondas de revisión.",
        "Mira la fila 20 (precio sugerido) y escribe tu PRECIO FINAL en la fila 21, igual o por encima.",
        "La fila 23 tiene que decir OK en los tres niveles. Apunta el precio de la ronda extra (B30).",
      ],
    },
    {
      id: "oferta",
      title: "Crea tu Proyecto en ChatGPT y genera la oferta",
      minutes: 5,
      steps: [
        "En Sheets: Archivo → Descargar → Microsoft Excel (.xlsx), con tus datos.",
        "chatgpt.com → barra lateral → Proyectos → Nuevo proyecto → «Precios · tu negocio».",
        "Menú del proyecto → Instrucciones → pega las instrucciones del consultor. Después, Añadir archivos → sube tu .xlsx.",
        "En un chat del proyecto, pega el prompt de comprobación y después el de niveles (están en prompts-consultor-precios.md).",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "propuesta",
      title: "Monta tu propuesta en PandaDoc",
      minutes: 6,
      steps: [
        "Abre propuesta-tres-niveles-estudio-brio.docx, borra el cuadro amarillo y cambia los datos por los de tu cliente y tus precios de la fila 21.",
        "Alta gratuita en PandaDoc → Documents → + New → Upload → sube el .docx.",
        "Add recipient: nombre y email del cliente, rol Client. En la barra derecha, Fillable fields: arrastra Signature y Date a la página de aceptación y asígnalos a Client.",
        "Send → envíatela primero a ti para revisar cómo llega.",
      ],
      copy: { label: "Copiar prompt de la propuesta", text: PROMPT_PROPUESTA },
    },
    {
      id: "revisa",
      title: "Haz la prueba de estrés",
      minutes: 3,
      steps: [
        "Pestaña Escenarios: deja G4 en 15 % y G5 en 10 % (o pon tus sustos reales).",
        "Si alguna celda de B5:D7 sale en rojo, sube el precio hacia la fila 8 o limita por escrito rondas y alcance.",
        "En B12:D12, pon cuántos proyectos de cada nivel haces en un mes normal y mira E16 (ocupación) y E19 (estado).",
      ],
    },
    {
      id: "envia",
      title: "Publica, crea el enlace de pago y envía",
      minutes: 4,
      steps: [
        "Descomprime pagina-precios-estudio-brio.zip, cambia los textos «CAMBIA» y arrastra la carpeta a app.netlify.com/drop.",
        "Stripe → Pagos → Enlaces de pago → + Nuevo → producto «Señal 50 % · tu nivel», pago único, con IVA → activa recopilar el NIF → Crear enlace.",
        "Pega el enlace de pago en el apartado «Cómo seguimos» de la propuesta y envíala desde PandaDoc a tu cliente (o a una persona de confianza que haga de cliente).",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Framework de precios en tres niveles + modelo, propuesta y prompts",
  template: PRICING_TEMPLATE,
  filename: "framework-precios-tres-niveles.md",
  checklist: [
    { key: "bruto", label: "Sueldo bruto, no neto", detail: "Supuestos!B18 = neto / (1 − tipo medio de IRPF), con el tipo confirmado por tu gestoría." },
    { key: "horas", label: "Horas facturables reales", detail: "Supuestos!B26 calculado con semanas, días, horas y % facturable (55–65 %), no 160 h." },
    { key: "coste-hora", label: "Coste por hora", detail: "Coste!B10 = total a cubrir (gastos + bruto + colchón) / horas facturables, y apuntado como suelo." },
    { key: "tareas", label: "Niveles desde tareas", detail: "Horas de cada nivel sumadas tarea a tarea, con rondas de revisión y un 10–20 % de gestión." },
    { key: "margen", label: "Margen por nivel", detail: "Fila 21 ≥ fila 20 y la fila 23 dice OK en los tres niveles." },
    { key: "estres", label: "Prueba de estrés", detail: "Escenarios con +15 % de horas y −10 % de descuento revisados; ningún nivel en rojo o alcance limitado por escrito." },
    { key: "oferta", label: "Oferta sin horas", detail: "Cada nivel dice para quién, qué incluye, qué no y plazo; ninguna mención a horas ni precio por hora." },
    { key: "propuesta", label: "Propuesta firmable", detail: "En PandaDoc con destinatario en rol Client, campos Signature y Date, condiciones de revisión, pago y validez." },
    { key: "senal", label: "Señal del 50 %", detail: "Enlace de pago de Stripe con IVA incluido y NIF del cliente, pegado en la propuesta." },
    { key: "enviada", label: "Enviada", detail: "Página de precios publicada y propuesta enviada al menos a un cliente o a una persona de confianza." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu coste por hora, tres niveles con margen probado y una propuesta que se firma y se cobra online.",
  template: "Modelo de precios en Excel (6 pestañas), propuesta en Word, guion de objeciones, prompts y página de precios.",
  checklist: "Sueldo bruto, horas reales, coste por hora, tareas, margen, prueba de estrés, oferta, propuesta, señal y envío.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Calcular costes, coste por hora, niveles y escenarios",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Gratis, se comparte con tu gestoría en un clic y abre el modelo .xlsx con sus fórmulas y gráficos.",
        plan: "Gratis con una cuenta de Google",
      },
      reason:
        "El modelo usa fórmulas estándar (SUM, CEILING, IF) que Sheets traduce solas al español, y la gestoría puede comentar celda a celda sin instalar nada. Excel es igual de bueno si ya lo pagas; Zoho Sheet es la opción gratuita si no quieres depender de Google.",
      alternatives: [
        {
          name: "Microsoft Excel",
          signup: "https://go.microsoft.com/fwlink/?linkid=2288515&clcid=0x40A&culture=es-es&country=es",
          why: "El estándar de las gestorías; la versión web es gratis y la de escritorio tiene más gráficos y Power Query.",
          plan: "Excel para la web gratis con cuenta Microsoft; Microsoft 365 Personal 99 €/año o 10 €/mes",
          deal: { text: "Microsoft 365 Personal a 69 € el primer año (oferta por tiempo limitado, no válida si ya usaste la prueba)", url: "https://www.microsoft.com/es-es/microsoft-365/buy/compare-all-microsoft-365-products" },
        },
        {
          name: "Zoho Sheet",
          signup: "https://www.zoho.com/es-xl/sheet/signup.html",
          why: "Hoja de cálculo gratuita y colaborativa, compatible con .xlsx.",
          plan: "Gratis",
        },
      ],
    },
    {
      job: "Escribir alcance, objeciones y textos de la oferta",
      pick: {
        name: "ChatGPT (Proyectos)",
        signup: "https://chatgpt.com/auth/login",
        why: "Los Proyectos guardan tus instrucciones y tu hoja para todos los chats; están incluidos en el plan gratuito.",
        plan: "Gratis (Proyectos sí, subida de archivos limitada); Plus de pago, precio en chatgpt.com/es-ES/pricing",
      },
      reason:
        "El Proyecto con instrucciones fijas y el modelo adjunto evita repetir el contexto y que la IA proponga precios por debajo de tu coste. Claude escribe con un tono muy natural y también tiene proyectos; Gemini encaja si vives en Google Workspace.",
      alternatives: [
        {
          name: "Claude",
          signup: "https://claude.ai/login",
          why: "Muy bueno con documentos largos y tono natural; Projects con instrucciones y archivos.",
          plan: "Gratis (hasta 5 proyectos); Pro 20 $/mes o 17 $/mes en pago anual",
          deal: { text: "Pago anual de Pro: 200 $ al año (40 $ menos que pagar mes a mes)", url: "https://claude.com/pricing" },
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Docs y Sheets; los Gems guardan instrucciones fijas.",
          plan: "Gratis; Google AI Plus 4,99 €/mes, Google AI Pro 21,99 €/mes",
        },
      ],
    },
    {
      job: "Enviar la propuesta y conseguir la firma",
      pick: {
        name: "PandaDoc",
        signup: "https://signup.pandadoc.com/free",
        why: "Sube tu .docx, añade campos de firma y fecha, y te avisa cuando el cliente la abre.",
        plan: "Free: 5 documentos al mes con firma electrónica, sin tarjeta; Starter 19 $/usuario/mes anual o 35 $ mensual",
        deal: { text: "Pago anual: ahorro de hasta el 46 % frente al mensual; prueba gratis de 14 días del Starter", url: "https://www.pandadoc.com/pricing/" },
      },
      reason:
        "Es la única de las tres con plan gratuito permanente: cinco propuestas firmables al mes bastan para un estudio de una persona. Qwilr hace propuestas más vistosas tipo web y Better Proposals es la más barata de pago, pero ninguna tiene plan gratuito.",
      alternatives: [
        {
          name: "Qwilr",
          signup: "https://app.qwilr.com/#/signup",
          why: "Propuestas como páginas web interactivas, con tabla de precios y aceptación.",
          plan: "Starter 35 $/usuario/mes anual o 49 $ mensual; prueba de 14 días sin tarjeta",
          deal: { text: "Pago anual del Starter: 29 % de ahorro", url: "https://qwilr.com/pricing/" },
        },
        {
          name: "Better Proposals",
          signup: "https://betterproposals.io/signup?p=1",
          why: "Plantillas de propuesta y firma, con buen precio para una persona.",
          plan: "Starter 13 $/mes anual o 19 $ mensual; prueba de 14 días sin tarjeta",
        },
      ],
    },
    {
      job: "Cobrar la señal del 50 %",
      pick: {
        name: "Stripe Payment Links",
        signup: "https://dashboard.stripe.com/register",
        why: "Enlace de pago en dos minutos, sin web ni cuota mensual; pide el NIF del cliente.",
        plan: "Sin cuota mensual; 1,5 % + 0,25 € por pago con tarjeta estándar del EEE",
      },
      reason:
        "Es la comisión más baja de las tres para tarjetas europeas de consumo y el enlace se pega en la propuesta. Mollie añade Bizum, y Holded junta factura con Verifactu y cobro si prefieres una sola herramienta. Con Stripe, la factura la sigues emitiendo en tu programa de facturación.",
      alternatives: [
        {
          name: "Mollie",
          signup: "https://my.mollie.com/dashboard/signup",
          why: "Enlaces de pago incluidos, con Bizum y tarjetas.",
          plan: "Sin cuota; tarjetas de consumo del EEE 1,80 % + 0,25 €",
        },
        {
          name: "Holded",
          signup: "https://app.holded.com/signup",
          why: "Facturación con Verifactu, presupuestos y cobros en la misma herramienta.",
          plan: "Light gratis (20 facturas/año); Starter 19 €/mes + IVA",
          deal: { text: "50 % de descuento los tres primeros meses de cualquier plan de pago y 14 días de prueba sin tarjeta", url: "https://www.holded.com/es/precios" },
        },
      ],
    },
  ],
  files: [
    {
      file: "modelo-precios-estudio-brio.xlsx",
      label: "Modelo de precios en tres niveles",
      description:
        "Seis pestañas (Instrucciones, Supuestos, Coste, Niveles, Escenarios y Dashboard) con fórmulas, validación de datos, avisos en rojo y dos gráficos. Importa en Google Sheets o abre en Excel y cambia solo las celdas amarillas.",
    },
    {
      file: "propuesta-tres-niveles-estudio-brio.docx",
      label: "Plantilla de propuesta con tres niveles",
      description:
        "Propuesta completa para Horno Lumbre: lo que nos contaste, objetivo, tabla de niveles con y sin IVA, calendario, condiciones y página de aceptación, más un anexo de condiciones generales orientativas. Lista para subir a PandaDoc.",
    },
    {
      file: "guion-llamada-y-objeciones.pdf",
      label: "Guion de la llamada y respuestas a objeciones",
      description:
        "La llamada de propuesta de 30 minutos minuto a minuto, preguntas de diagnóstico, 8 objeciones con su respuesta y su ajuste de alcance, frases que restan y dos emails de seguimiento.",
    },
    {
      file: "prompts-consultor-precios.md",
      label: "Instrucciones del Proyecto de ChatGPT y prompts",
      description:
        "Las instrucciones del consultor de precios para pegar en el Proyecto y una cadena de 6 prompts: comprobar la hoja, niveles, objeciones, propuesta, página de precios y revisión trimestral.",
    },
    {
      file: "pagina-precios-estudio-brio.zip",
      label: "Página de precios lista para publicar",
      description:
        "index.html, styles.css y script.js: tres tarjetas con el recomendado destacado, botón con o sin IVA, preguntas frecuentes y llamada a la acción. Responsive y accesible. Arrástrala a Netlify Drop.",
    },
  ],
  tricks: [
    {
      title: "El sueldo se divide, no se multiplica",
      body: "Bruto = neto / (1 − IRPF). Con 2.400 € netos y un 22 %, son 3.076,92 €; con neto × 1,22 te salen 2.928 € y pierdes 149 € al mes sin darte cuenta.",
    },
    {
      title: "Importa con «Reemplazar hoja de cálculo»",
      body: "En Sheets, Archivo → Importar → Subir y elige «Reemplazar hoja de cálculo»: conserva las seis pestañas, las fórmulas, la validación y el formato condicional. «Insertar hojas nuevas» rompe las referencias entre pestañas.",
    },
    {
      title: "Termina en 90 o en 50 si el precio es calculado",
      body: "1.490 € y 3.950 € parecen calculados al detalle; 1.500 € parece redondeado a ojo y anima a regatear. En el nivel ancla, una cifra redonda más alta (6.900 €) refuerza el contraste.",
    },
    {
      title: "Presenta el Completo primero",
      body: "En la llamada, enseña los niveles de mayor a menor y termina en el recomendado. El primer precio que se oye hace de referencia para los demás.",
    },
    {
      title: "Las 5 propuestas gratis de PandaDoc rinden más con plantillas",
      body: "Sube el .docx una vez, déjalo con tus condiciones y guárdalo como plantilla en Templates. Cada propuesta nueva sale de ahí en un minuto y no gastas documentos del mes haciendo pruebas desde cero.",
    },
    {
      title: "Prueba el enlace de pago en modo de prueba",
      body: "Stripe tiene un interruptor de modo de prueba: crea el enlace allí y paga con la tarjeta 4242 4242 4242 4242 para ver lo que verá tu cliente. Cuando funcione, repítelo en modo real.",
    },
    {
      title: "Stripe cobra, pero no factura por ti",
      body: "El enlace de pago no sustituye a la factura. Emítela en tu programa de facturación (con Verifactu cuando te sea obligatorio) y, si aplicas retención de IRPF, cobra por transferencia o ajusta el importe del enlace al total a cobrar de la fila 26.",
    },
    {
      title: "Revisa precios cada trimestre con datos reales",
      body: "Apunta las horas reales de cada proyecto y pásalas al prompt de revisión trimestral. Si una tarea se te va siempre de horas, súbela en la pestaña Niveles y deja que el precio sugerido se recalcule.",
    },
  ],
};
