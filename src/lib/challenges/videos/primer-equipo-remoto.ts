import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 18 · Construye tu primer equipo remoto: roles, salarios y estructura
//
//  El caso que se construye en pantalla: «Tilde», una agencia de traducción
//  y localización online con sede en Sevilla que pasa de «la persona
//  fundadora + freelancers» a su primer equipo remoto. Es inventada a
//  propósito: no es un cliente ni una marca real.
//
//  Herramientas: Whimsical (plan gratuito) para el inventario de tareas y el
//  organigrama, y Google Sheets para las bandas salariales. Las cifras de
//  las bandas son ILUSTRATIVAS: la narración lo dice y remite a datos de
//  mercado propios. Una banda salarial es una decisión de empresa, no un
//  dato legal; el coste real de cada persona se calcula en el challenge 16.
// ══════════════════════════════════════════════════════════

export const ROLE_CARD = `ROL:
Misión (una frase: para qué existe este rol):
Responsabilidades (máximo 5):
1.
2.
3.
Decide sobre (sin pedir permiso):
Se mide por (1–2 indicadores):
Reporta a:
Dedicación y zona horaria de solape:
Fase en que se contrata (1, 2 o 3):`;

export const ROLE_CARD_EXAMPLE = `ROL: Operaciones y proyectos
Misión: que cada encargo llegue a tiempo y con la calidad prometida.
Responsabilidades: planificar encargos · asignar traductores · controlar plazos · hablar con el cliente durante el proyecto
Decide sobre: a quién se asigna cada encargo y sus plazos internos
Se mide por: % de entregas a tiempo · margen por proyecto
Reporta a: Dirección`;

export const BAND_FORMULAS = `Hoja «Bandas» — columnas:
A Rol · B Nivel · C Mínimo · D Punto medio · E Máximo · F Zona · G Factor · H Medio ajustado

D2  Punto medio: lo decides tú a partir de tus datos de mercado (ofertas publicadas, tu red, informes salariales)
C2  Mínimo   =D2*0,85
E2  Máximo   =D2*1,15
G2  Factor   =BUSCARV(F2;Zonas!A:B;2;FALSO)
H2  Medio ajustado =D2*G2

Hoja «Zonas» (si pagas por zona; si pagas igual en todo el mundo, factor 1 para todas):
A Zona · B Factor
A     1
B     0,85
C     0,7

Masa salarial y peso sobre ingresos:
J2  =SUMA(D2:D6)          (puntos medios de los roles del año)
J3  420000                 (ingresos previstos del año)
J4  =J2/J3                 (formato porcentaje)

Marcar peticiones fuera de banda:
I   Petición de la candidatura (en euros)
Formato > Formato condicional > «La fórmula personalizada es»  =I2>E2  (relleno rojo)`;

export const TEMPLATE = `# Plantilla · Tu primer equipo remoto (45 MIN CHALLENGE)

> Las bandas del ejemplo son ilustrativas. Fija tus puntos medios con datos de mercado
> de tu sector y tus países, y recuerda que el salario no es el coste: el coste empleador
> de cada país se calcula aparte (challenge «Cuánto cuesta realmente contratar un equipo remoto»).

## 1. Inventario de trabajo (antes de pensar en personas)

Escribe una nota adhesiva por cada tarea que tu negocio necesita cada semana o cada mes.
No pongas nombres de personas: sólo trabajo. Después agrúpalas en 4–6 áreas.

## 2. Organigrama

- Una caja por ROL, no por persona (una persona puede cubrir dos roles al principio).
- Cada área tiene UNA persona responsable.
- Las flechas indican a quién reporta cada rol.
- Colorea cada caja según la fase en que se contrata.

## 3. Ficha de rol (una por caja)

${ROLE_CARD}

Ejemplo:
${ROLE_CARD_EXAMPLE}

## 4. Bandas salariales

${BAND_FORMULAS}

## 5. Orden de contratación

| Fase | Cuándo | Roles | Por qué primero |
|------|--------|-------|-----------------|
| 1 | Meses 0–3 | | Lo que hoy te quita más horas a ti |
| 2 | Meses 3–6 | | Lo que hace crecer los ingresos |
| 3 | Meses 6–12 | | Lo que hoy cubren freelancers o nadie |

## 6. Comprobaciones

- [ ] Ninguna tarea del inventario se ha quedado sin área
- [ ] Cada área tiene una sola persona responsable
- [ ] Cada rol tiene ficha con misión, decisiones e indicadores
- [ ] Cada rol tiene banda con mínimo, punto medio y máximo
- [ ] Política de zonas decidida (global o por zona) y por escrito
- [ ] Masa salarial del año comparada con los ingresos previstos
`;

export const CHECKLIST = [
  { key: "inventario", label: "Inventario de trabajo", detail: "Todas las tareas del negocio en notas, sin nombres de personas, agrupadas en áreas." },
  { key: "organigrama", label: "Organigrama por roles", detail: "Una caja por rol, flechas de reporte y una sola persona responsable por área." },
  { key: "fichas", label: "Fichas de rol", detail: "Misión, hasta 5 responsabilidades, decisiones e indicadores en cada rol." },
  { key: "bandas", label: "Bandas salariales", detail: "Mínimo, punto medio y máximo por rol, con fórmulas y la fuente del punto medio anotada." },
  { key: "zonas", label: "Política de zonas", detail: "Decidido si pagas igual en todas partes o por zona, con los factores por escrito." },
  { key: "fases", label: "Orden de contratación", detail: "Cada rol tiene fase (1, 2 o 3) y un motivo para ir primero." },
  { key: "presupuesto", label: "Masa salarial", detail: "La suma de los puntos medios del año comparada con tus ingresos previstos." },
] as const;

export const VIDEO: VideoScript = {
  slug: "primer-equipo-remoto",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a diseñar tu primer equipo remoto: roles, salarios y estructura."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: el organigrama de tu primer equipo."],
        [5000, "Cada caja es un rol, con su responsable y la fase en que se contrata."],
        [10500, "Y al lado, las bandas salariales: mínimo, punto medio y máximo para cada rol."],
        [16000, "Así cada oferta sale de un criterio, no de una negociación a ciegas."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos dos herramientas con plan gratuito."],
        [3500, "Whimsical, para el inventario de tareas y el organigrama."],
        [8500, "Y Google Sheets, para las bandas salariales y el presupuesto."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, abre esto."],
        [3000, "Una cuenta gratuita en Whimsical; puedes entrar con Google."],
        [6500, "Una hoja nueva en Google Sheets."],
        [9500, "Y tu agenda del último mes: te dirá en qué se va tu tiempo."],
      ],
    },
    {
      id: "inventario",
      chapter: "preparacion",
      ms: 24000,
      checkpoint: "inventario",
      captions: [
        [0, "Nuestro caso es Tilde, una agencia de traducción online inventada, con sede en Sevilla."],
        [6000, "Empezamos sin personas: sólo trabajo. Una nota por tarea."],
        [11000, "Presupuestar, asignar traductores, revisar calidad, facturar, captar clientes…"],
        [17000, "Si no está en una nota, nadie se va a encargar."],
        [20000, "Te toca: haz tu inventario de tareas."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "areas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Ahora agrupamos las notas por afinidad."],
        [4500, "Operaciones y proyectos. Traducción y calidad."],
        [9500, "Ventas y cuentas. Y atención y marketing."],
        [14500, "Cada grupo es un área. Y cada área, al principio, un rol."],
        [18500, "Una persona puede cubrir dos roles. Lo que no puede es quedar un área sin dueño."],
      ],
    },
    {
      id: "organigrama",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "En Whimsical, un tablero nuevo."],
        [3500, "Arriba, dirección: la persona fundadora."],
        [7500, "Debajo, una caja por rol. Escribimos el nombre del rol, no el de una persona."],
        [14000, "Y arrastramos flechas: a quién reporta cada uno."],
        [19500, "Con colores, la fase de contratación: verde ahora, amarillo después, gris más adelante."],
      ],
    },
    {
      id: "responsabilidades",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "organigrama",
      captions: [
        [0, "Cada caja necesita su ficha de rol."],
        [3500, "La misión, en una frase: para qué existe este rol."],
        [8500, "Hasta cinco responsabilidades. Y qué puede decidir sin pedir permiso."],
        [14000, "Y cómo se mide. En remoto, se mide por resultados, no por horas conectadas."],
        [19500, "Te toca: dibuja tu organigrama y escribe las fichas."],
      ],
    },
    {
      id: "bandas",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pasamos a Google Sheets: las bandas salariales."],
        [4000, "Para cada rol, un punto medio. Lo decides con datos de mercado: ofertas, tu red, informes."],
        [10500, "El mínimo, un quince por ciento por debajo. El máximo, un quince por encima."],
        [16500, "Arrastramos las fórmulas y cada rol tiene su banda."],
        [20500, "Las cifras de este caso son de ejemplo."],
      ],
    },
    {
      id: "zonas",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "bandas",
      captions: [
        [0, "En un equipo remoto hay que decidir algo más: ¿pagas igual en todas partes o por zona?"],
        [6000, "Si es por zona, una pequeña tabla de factores."],
        [10500, "Y BUSCARV trae el factor de cada persona y ajusta su punto medio."],
        [15500, "Las dos políticas son válidas. Lo que no vale es no tener ninguna."],
        [18500, "Te toca: monta tus bandas."],
      ],
    },
    {
      id: "fases",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "fases",
      captions: [
        [0, "¿A quién contratas primero?"],
        [3000, "Fase uno: lo que hoy te quita más horas a ti. En Tilde, operaciones y calidad."],
        [8500, "Fase dos: lo que hace crecer los ingresos. Ventas."],
        [12500, "Fase tres: lo que hoy cubren freelancers. Atención y marketing."],
        [16500, "Te toca: pon fase a cada rol."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Dibujar el organigrama con personas en vez de con roles."],
        [8000, "Un área con dos responsables: al final, ninguno."],
        [12500, "Y negociar cada sueldo por separado, sin banda."],
        [17000, "Revisa tu organigrama y tu hoja con estos tres."],
      ],
    },
    {
      id: "presupuesto",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "presupuesto",
      captions: [
        [0, "Último ajuste: ¿te lo puedes permitir?"],
        [3500, "Sumamos los puntos medios de los roles de este año."],
        [7500, "Y lo dividimos entre los ingresos previstos."],
        [11500, "Recuerda: es salario. El coste de empleador de cada país se suma aparte."],
        [16000, "Te toca: calcula tu masa salarial."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      captions: [
        [0, "Comprobación final, con una candidatura de prueba."],
        [3500, "Pide 44.000 euros para operaciones. La banda llega a 41.400."],
        [9000, "La hoja lo marca: fuera de banda. Ya sabes qué responder y por qué."],
        [14500, "Y en el organigrama, cada área con una sola persona responsable."],
        [18500, "Estructura, roles y salarios: listos."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 17000,
      captions: [
        [0, "Ya está: tu primer equipo remoto, diseñado."],
        [5000, "Te llevas la ficha de rol, las fórmulas de las bandas y el checklist."],
        [10000, "Siguiente challenge: crea tu sistema de gestión de una empresa remota."],
        [14000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "inventario",
      title: "Haz tu inventario de tareas",
      minutes: 5,
      steps: [
        "En whimsical.com, crea un tablero nuevo.",
        "Añade una nota adhesiva por cada tarea semanal o mensual de tu negocio. Mira tu agenda del último mes.",
        "Ni un nombre de persona: sólo trabajo. Apunta al menos 15 notas.",
      ],
    },
    {
      id: "organigrama",
      title: "Dibuja tu organigrama y escribe las fichas",
      minutes: 10,
      steps: [
        "Agrupa las notas en 4–6 áreas y ponle nombre a cada grupo.",
        "Dibuja una caja por rol debajo de dirección y conéctalas con flechas de reporte.",
        "Copia la ficha de rol y rellena una por caja: misión, responsabilidades, decisiones e indicadores.",
      ],
      copy: { label: "Copiar ficha de rol", text: ROLE_CARD },
    },
    {
      id: "bandas",
      title: "Monta tus bandas salariales",
      minutes: 9,
      steps: [
        "En una hoja nueva: Rol, Nivel, Mínimo, Punto medio, Máximo, Zona, Factor y Medio ajustado.",
        "Escribe el punto medio de cada rol y anota de dónde sale.",
        "Mínimo =D2*0,85 y máximo =D2*1,15; arrastra hacia abajo.",
        "Decide tu política de zonas: global (factor 1) o por zona con BUSCARV.",
      ],
      copy: { label: "Copiar fórmulas de las bandas", text: BAND_FORMULAS },
    },
    {
      id: "fases",
      title: "Pon fase a cada rol",
      minutes: 3,
      steps: [
        "Fase 1: lo que hoy te quita más horas. Fase 2: lo que hace crecer ingresos. Fase 3: lo demás.",
        "Colorea cada caja del organigrama según su fase.",
      ],
    },
    {
      id: "presupuesto",
      title: "Calcula tu masa salarial",
      minutes: 4,
      steps: [
        "Suma los puntos medios de los roles que contratarás este año.",
        "Divide entre tus ingresos previstos y dale formato de porcentaje.",
        "Si quieres el coste real por país, pásalo por la calculadora del challenge 16.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: TEMPLATE,
  filename: "plantilla-primer-equipo-remoto.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "El organigrama de tu primer equipo remoto, con fichas de rol y bandas salariales.",
  template: "Inventario de tareas, ficha de rol, fórmulas de bandas por zona y orden de contratación.",
  checklist: "Inventario, organigrama por roles, fichas, bandas, zonas, fases y masa salarial.",
};
