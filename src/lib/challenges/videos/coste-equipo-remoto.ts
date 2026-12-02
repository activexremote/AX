import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 16 · Cuánto cuesta realmente contratar un equipo remoto
//
//  El caso que se construye en pantalla: «Brisa Labs», un software de
//  reservas para clínicas veterinarias con sede en Valencia que quiere
//  contratar sus tres primeros perfiles fuera de España. Es inventado a
//  propósito: no es un cliente ni una marca real.
//
//  Herramientas: la calculadora de costes de empleo de Deel (pública y
//  gratuita) y Google Sheets. Todas las cifras del vídeo son ILUSTRATIVAS:
//  la narración lo repite y manda siempre a la calculadora y al proveedor o
//  una asesoría para las cifras reales. No se habla de precios de Deel: la
//  columna de la cuota del proveedor se deja a cero a propósito.
// ══════════════════════════════════════════════════════════

export const ROLES_TEMPLATE = `Empresa:
Rol 1 · país candidato · salario bruto anual objetivo · modalidad prevista (empleo / contractor):
Rol 2 · país candidato · salario bruto anual objetivo · modalidad prevista:
Rol 3 · país candidato · salario bruto anual objetivo · modalidad prevista:
Horario en el que necesito solapar con el equipo:
Presupuesto anual máximo del equipo:`;

export const ROLES_EXAMPLE = `Empresa: Brisa Labs (Valencia)
Rol 1: Backend · Polonia · 48.000 € · empleo (EOR)
Rol 2: Diseño de producto · Portugal · 34.000 € · empleo (EOR)
Rol 3: Soporte al cliente · Colombia · 24.000 USD · contractor
Solape horario: 10:00–14:00 hora de España
Presupuesto máximo: 140.000 € el primer año`;

export const COLUMNS = [
  "Rol",
  "País",
  "Modalidad",
  "Salario bruto anual (€)",
  "Coste empleador anual (€)",
  "Contratación (€)",
  "Operativos anuales (€)",
  "Cuota proveedor (€)",
  "Total año 1 (€)",
  "Mensual (€)",
] as const;

export const FORMULAS = `Columnas: A Rol · B País · C Modalidad · D Salario bruto · E Coste empleador · F Contratación · G Operativos · H Cuota proveedor · I Total año 1 · J Mensual · K Cargas % (opcional)

I2  Total año 1         =E2+F2+G2+H2
J2  Mensual             =I2/12
K2  Cargas sobre bruto  =(E2-D2)/D2
I6  Total equipo        =SUMA(I2:I4)
J6  Mensual del equipo  =SUMA(J2:J4)

Tipo de cambio (celda N1, por ejemplo de dólares a euros):
N1  =GOOGLEFINANCE("CURRENCY:USDEUR")
D4  =24000*$N$1

(Google Sheets en español separa los argumentos con punto y coma: =SI(C2="Contractor";0;E2-D2))`;

export const TEMPLATE = `# Plantilla · Calculadora de coste de un equipo remoto (45 MIN CHALLENGE)

> Las cifras del ejemplo son ilustrativas. Las tuyas salen de la calculadora de
> costes de empleo de Deel (o de tu proveedor) y se confirman con el proveedor o
> con una asesoría antes de hacer una oferta. Esto no es asesoramiento legal ni fiscal.

## 1. Los roles (antes de abrir la hoja)

${ROLES_TEMPLATE}

## 2. Las columnas de la hoja

| Col | Campo | De dónde sale |
|-----|-------|---------------|
| A | Rol | Tu lista de roles |
| B | País | Dónde vive la persona |
| C | Modalidad | Empleo vía EOR, empleo con entidad propia o contractor |
| D | Salario bruto anual | Tu oferta, en euros |
| E | Coste empleador anual | Calculadora de costes de Deel: salario + cotizaciones y costes obligatorios del país |
| F | Contratación | Pago único: anuncio, selección, equipo inicial |
| G | Operativos anuales | Licencias, portátil amortizado, formación, coworking |
| H | Cuota del proveedor | La de TU presupuesto (EOR, gestión de contractors, nómina) |
| I | Total año 1 | =E+F+G+H |
| J | Mensual | =I/12 |

## 3. Fórmulas

${FORMULAS}

## 4. Costes operativos que se olvidan

- Licencias de software por persona (correo, gestor de tareas, diseño, desarrollo)
- Equipo: portátil y periféricos, amortizados en 3 años
- Envío del equipo y aduanas
- Formación y conferencias
- Coworking o ayuda para el teletrabajo
- Viaje de equipo (al menos uno al año)

## 5. Contractor o empleo: preguntas antes de elegir

- ¿Tendrá horario fijo y dirección diaria?
- ¿Trabajará sólo para ti?
- ¿Usará tus herramientas y tu marca como si fuera plantilla?
- Si la respuesta es «sí» a varias, la relación se parece a un empleo: valora un EOR
  y confírmalo con el proveedor o una asesoría del país.

## 6. Antes de hacer la oferta

- [ ] Coste empleador sacado de la calculadora, con fecha
- [ ] Tipo de cambio con GOOGLEFINANCE, no escrito a mano
- [ ] Cuota del proveedor de un presupuesto real
- [ ] Solape horario comprobado
- [ ] Cifras revisadas con el proveedor o una asesoría
`;

export const CHECKLIST = [
  { key: "roles", label: "Roles y países", detail: "Cada rol tiene país, salario bruto objetivo y modalidad prevista, por escrito." },
  { key: "calculadora", label: "Coste empleador", detail: "El coste de cada rol sale de la calculadora de Deel, con la fecha de la consulta anotada." },
  { key: "formulas", label: "Fórmulas", detail: "Total año 1 y mensual se calculan solos: cambias un salario y todo se actualiza." },
  { key: "operativos", label: "Costes operativos", detail: "Licencias, equipo, formación y contratación incluidos, no sólo el salario." },
  { key: "divisa", label: "Divisa", detail: "Los importes en otra moneda se convierten con GOOGLEFINANCE, no con un tipo escrito a mano." },
  { key: "modalidad", label: "Modalidad revisada", detail: "Cada contractor ha pasado las preguntas de contractor o empleo." },
  { key: "proveedor", label: "Cuota del proveedor", detail: "La columna de la cuota tiene el importe de un presupuesto real, no una suposición." },
  { key: "asesoria", label: "Confirmado", detail: "Antes de hacer una oferta, las cifras se han confirmado con el proveedor o una asesoría." },
] as const;

export const VIDEO: VideoScript = {
  slug: "coste-equipo-remoto",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a saber cuánto cuesta de verdad contratar a tu equipo remoto."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: una calculadora de costes por persona y por país."],
        [5000, "Salario, cargas del país, contratación y costes operativos, en una sola fila."],
        [10500, "Y abajo, el total del equipo: al año y al mes."],
        [15500, "Ojo: las cifras de este vídeo son de ejemplo. Las tuyas saldrán de la calculadora."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos dos herramientas gratuitas."],
        [3500, "La calculadora de costes de empleo de Deel, que te da lo que cuesta un salario en cada país."],
        [9000, "Y Google Sheets, donde lo juntamos todo y hacemos las cuentas."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, ten esto a mano."],
        [3000, "Tu cuenta de Google, para la hoja de cálculo."],
        [6500, "La calculadora de Deel abierta en otra pestaña. Es pública; puede pedirte un email para el desglose."],
        [11000, "Y una lista de los roles que quieres cubrir."],
      ],
    },
    {
      id: "roles",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "roles",
      captions: [
        [0, "Nuestro caso de ejemplo es Brisa Labs, un software inventado para clínicas veterinarias."],
        [5500, "Quiere tres perfiles: backend en Polonia, diseño en Portugal y soporte en Colombia."],
        [11500, "Para cada rol, apunta país, salario bruto objetivo y si será empleo o contractor."],
        [17000, "Te toca: escribe tus roles."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "hoja",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Abrimos una hoja nueva en Google Sheets."],
        [4000, "Primera fila: las columnas de la calculadora."],
        [8500, "Rol, país, modalidad y salario bruto."],
        [13000, "Coste empleador, contratación, operativos y la cuota del proveedor."],
        [18000, "Y al final, el total del primer año y el coste mensual."],
      ],
    },
    {
      id: "deel-calculadora",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Vamos a la calculadora de costes de Deel."],
        [3500, "Elegimos el país: Polonia. Y escribimos el salario bruto anual."],
        [9500, "La calculadora suma las cotizaciones y costes obligatorios del empleador en ese país."],
        [15500, "Ese total es lo que cuesta de verdad la persona, no su salario."],
        [20500, "Repetimos con Portugal. Cada país tiene sus propias cargas."],
      ],
    },
    {
      id: "copiar-datos",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "datos",
      captions: [
        [0, "Llevamos cada resultado a la columna de coste empleador."],
        [5000, "Y anotamos la fecha de la consulta: las cargas cambian con el tiempo."],
        [10500, "En el contractor no hay cargas de empleador: factura su tarifa."],
        [15500, "Te toca: consulta tus países y pasa los datos a la hoja."],
      ],
    },
    {
      id: "formulas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora, que la hoja haga las cuentas."],
        [3500, "Total del primer año: coste empleador, más contratación, más operativos, más la cuota."],
        [10000, "Mensual: el total entre doce."],
        [14000, "Arrastramos las fórmulas hacia abajo y ya tenemos las tres filas."],
        [19500, "Abajo, una suma: el coste de todo el equipo."],
      ],
    },
    {
      id: "operativos",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "calculadora",
      captions: [
        [0, "La columna que todo el mundo olvida: costes operativos."],
        [4500, "Licencias, el portátil amortizado, formación, un viaje de equipo al año."],
        [10500, "Y la cuota del proveedor: pon la de tu presupuesto. Aquí la dejamos a cero para no inventarla."],
        [17500, "Te toca: monta las fórmulas y los operativos."],
      ],
    },
    {
      id: "modalidad",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La columna de modalidad cambia mucho el coste. Y el riesgo."],
        [4500, "Un contractor factura su tarifa y no genera cargas de empleador."],
        [9500, "Pero si tiene horario fijo, exclusividad y dirección diaria, se parece a un empleo."],
        [15000, "En ese caso, valora un EOR: un proveedor que contrata en el país por ti."],
        [19000, "Las reglas cambian por país: confírmalo con el proveedor o una asesoría."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "divisa",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Si pagas en otra moneda, no escribas el tipo de cambio a mano."],
        [4500, "Usa GOOGLEFINANCE: la hoja trae el cambio del día."],
        [10000, "Los 24.000 dólares del soporte se convierten solos a euros."],
        [15000, "Y si el cambio se mueve, tu presupuesto se mueve con él."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      checkpoint: "revisa",
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Presupuestar el salario bruto como si fuera el coste."],
        [8000, "Usar un tipo de cambio de hace meses."],
        [12500, "Y llamar contractor a alguien que trabaja como plantilla."],
        [17000, "Te toca: revisa tu hoja con estos tres."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "escenarios",
      chapter: "resultado",
      ms: 23000,
      checkpoint: "presupuesto",
      captions: [
        [0, "Comprobación final: comparamos el rol de backend en tres países."],
        [5000, "El más barato no siempre gana: mira el solape horario, el idioma y la modalidad."],
        [11000, "Y probamos la hoja: subimos el coste de selección del backend… y el total se recalcula solo."],
        [17000, "Te toca: compara tu presupuesto con tu límite."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 17000,
      captions: [
        [0, "Ya está: tu calculadora de costes, por persona y por país."],
        [5000, "Te llevas la plantilla con las columnas y las fórmulas, y el checklist."],
        [10000, "Siguiente challenge: contrata talento internacional sin abrir una oficina."],
        [14000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "roles",
      title: "Escribe tus roles",
      minutes: 4,
      steps: [
        "Copia la plantilla y escribe una línea por rol.",
        "Para cada uno: país candidato, salario bruto anual objetivo y modalidad prevista.",
        "Añade tu solape horario y tu presupuesto máximo: los usarás al final.",
      ],
      copy: { label: "Copiar plantilla de roles", text: ROLES_TEMPLATE },
    },
    {
      id: "datos",
      title: "Consulta el coste empleador de cada país",
      minutes: 8,
      steps: [
        "Crea una hoja en sheets.new y escribe las 10 columnas en la fila 1.",
        "Abre la calculadora de costes de empleo de Deel en otra pestaña.",
        "Para cada rol: país + salario bruto → copia el coste total del empleador en la columna E.",
        "Anota la fecha de la consulta en una nota de la celda.",
      ],
      copy: { label: "Copiar columnas", text: COLUMNS.join("\t") },
    },
    {
      id: "calculadora",
      title: "Monta las fórmulas y los costes operativos",
      minutes: 9,
      steps: [
        "En I2 escribe =E2+F2+G2+H2 y en J2 =I2/12.",
        "Arrastra las dos fórmulas hasta la última fila de rol.",
        "Rellena contratación y operativos por persona; deja la cuota del proveedor hasta tener presupuesto.",
        "Añade una fila de total con =SUMA(I2:I4).",
      ],
      copy: { label: "Copiar fórmulas", text: FORMULAS },
    },
    {
      id: "revisa",
      title: "Revisa divisa y modalidad",
      minutes: 5,
      steps: [
        "Pon el tipo de cambio en una celda con =GOOGLEFINANCE(\"CURRENCY:USDEUR\") (cambia las monedas por las tuyas).",
        "Multiplica los importes en otra moneda por esa celda.",
        "Pasa a cada contractor las preguntas de contractor o empleo de la plantilla.",
      ],
    },
    {
      id: "presupuesto",
      title: "Compara con tu presupuesto",
      minutes: 4,
      steps: [
        "Compara el total del equipo con tu presupuesto máximo.",
        "Cambia un coste de contratación o un operativo y mira cómo se mueve el total.",
        "Apunta qué cifras vas a confirmar con el proveedor o una asesoría antes de ofertar.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: TEMPLATE,
  filename: "plantilla-calculadora-coste-equipo-remoto.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu calculadora de costes por persona y país, con el total del equipo al mes y al año.",
  template: "Columnas, fórmulas y lista de costes operativos listas para copiar en Google Sheets.",
  checklist: "Coste empleador, operativos, divisa, modalidad, cuota del proveedor y confirmación.",
};
