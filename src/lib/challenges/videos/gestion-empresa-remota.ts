import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 20 · Crea tu sistema de gestión de una empresa remota
//
//  El caso que se construye en pantalla: «Ruta Norte», una agencia inventada
//  de viajes a medida con seis personas repartidas entre Madrid, Lisboa,
//  Bogotá y Ciudad de México. No es un cliente ni una marca real.
//
//  Herramientas: Notion (tareas, responsables, documentación, reuniones y
//  objetivos) y Slack (conversación y rituales). Las dos tienen plan
//  gratuito; sus límites cambian, así que la narración no da cifras y manda
//  a revisarlos. Los nombres de menús se describen de forma general.
// ══════════════════════════════════════════════════════════

export const MAP_TEMPLATE = `Las 5 piezas del sistema y dónde viven:

1. Tareas          → Notion · base de datos «Tareas»
2. Responsables    → Notion · propiedad «Responsable» (una persona por tarea)
3. Documentación   → Notion · página «Cómo trabajamos»
4. Reuniones       → Notion · base de datos «Reuniones» con plantilla
5. Objetivos       → Notion · base de datos «Objetivos» conectada a Tareas

Conversación y avisos → Slack
Regla: en Slack se habla; en Notion queda.`;

export const TASK_PROPS = `Base de datos «Tareas» — propiedades:
- Nombre (título)
- Estado (estado): Por hacer · En curso · Hecho
- Responsable (persona): UNA persona
- Fecha límite (fecha)
- Proyecto (selección o relación)
- Objetivo (relación con «Objetivos»)

Vistas:
- Tablero, agrupado por Estado
- «Mis tareas»: filtro Responsable = yo
- Esta semana: filtro Fecha límite dentro de 7 días`;

export const HANDBOOK = `# Cómo trabajamos en [empresa]

## Horario y solape
- Nuestras zonas horarias: [lista]
- Franja de solape para reuniones: [p. ej. 16:00–18:00 hora de Madrid]
- Fuera de esa franja, todo es asíncrono: nadie espera respuesta inmediata.

## Dónde va cada cosa
- Conversación y avisos: Slack
- Tareas, documentos, reuniones y objetivos: Notion
- Si se decide algo en Slack, se apunta en Notion.

## Canales de Slack
- #anuncios: sólo avisos importantes
- #general: el día a día del equipo
- #proy-[nombre]: un canal por proyecto
- #ayuda: preguntas para cualquiera
- #cafe: lo que no es trabajo

## Reuniones
- Una síncrona por semana, 30 min, en la franja de solape.
- Todas con agenda previa y nota en Notion (decisiones y acciones).

## Ritual semanal
- Lunes: cada persona responde en el hilo «Actualización semanal»: qué hice, qué haré, qué me bloquea.

## Vacaciones y ausencias
- [cómo se avisan y dónde se apuntan]`;

export const MEETING_TEMPLATE = `Plantilla «Reunión» (Notion)

Fecha: · Asistentes: · Duración: 30 min

## Agenda (se rellena ANTES)
1.
2.

## Decisiones
-

## Acciones (cada una → tarea en «Tareas» con responsable y fecha)
- [ ] ... · @responsable · fecha`;

export const SLACK_RITUALS = `Recordatorio semanal (escríbelo en cualquier canal de Slack):
/remind #general "Actualización semanal: qué hice, qué haré, qué me bloquea. Responde en el hilo." every Monday at 9am

Plantilla del hilo:
Qué hice la semana pasada:
Qué haré esta semana:
Qué me bloquea:

Fija en #general el enlace a la página de inicio de Notion.`;

export const TEMPLATE = `# Plantilla · Sistema de gestión de una empresa remota (45 MIN CHALLENGE)

> Notion y Slack tienen plan gratuito, pero sus límites (historial, integraciones,
> miembros, bloques) cambian: revísalos antes de invitar a todo el equipo.

## 1. El mapa

${MAP_TEMPLATE}

## 2. Tareas

${TASK_PROPS}

## 3. Objetivos

Base de datos «Objetivos»:
- Objetivo (título) · Trimestre (selección) · Responsable (persona)
- Tareas (relación con «Tareas»)
- Progreso (rollup sobre las tareas relacionadas: porcentaje en estado Hecho)

## 4. Reuniones

${MEETING_TEMPLATE}

## 5. Manual «Cómo trabajamos»

${HANDBOOK}

## 6. Slack: canales y rituales

${SLACK_RITUALS}

## 7. Prueba de una semana

- [ ] El recordatorio del lunes llega y cada persona responde en el hilo
- [ ] La reunión semanal tiene agenda previa y nota en Notion
- [ ] Cada acción de la reunión aparece como tarea con responsable y fecha
- [ ] Una tarea pasa a Hecho y el progreso de su objetivo sube
- [ ] Una decisión tomada en Slack está apuntada en Notion
`;

export const CHECKLIST = [
  { key: "mapa", label: "Mapa de 5 piezas", detail: "Tareas, responsables, documentación, reuniones y objetivos, con dónde vive cada una." },
  { key: "tareas", label: "Base de tareas", detail: "Estado, responsable único, fecha y objetivo; tablero y vista «Mis tareas»." },
  { key: "manual", label: "Manual «Cómo trabajamos»", detail: "Zonas horarias, franja de solape, dónde va cada cosa, canales y ausencias." },
  { key: "reuniones", label: "Reuniones con plantilla", detail: "Agenda previa, decisiones y acciones que se convierten en tareas." },
  { key: "objetivos", label: "Objetivos conectados", detail: "Cada objetivo enlaza sus tareas y su progreso se calcula solo." },
  { key: "slack", label: "Canales de Slack", detail: "Canales con nombres coherentes y el enlace a Notion fijado en #general." },
  { key: "ritual", label: "Ritual semanal", detail: "Recordatorio /remind de los lunes e hilo de actualización con las tres preguntas." },
  { key: "semana", label: "Semana de prueba", detail: "Has visto pasar una tarea de una reunión a Hecho y mover el progreso del objetivo." },
] as const;

export const VIDEO: VideoScript = {
  slug: "gestion-empresa-remota",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a montar el sistema con el que se gestiona tu empresa remota."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: una página de inicio en Notion con todo el sistema."],
        [5000, "Tareas con responsable, documentación, reuniones y objetivos que se actualizan solos."],
        [11000, "Y al lado, Slack: canales ordenados y un ritual semanal."],
        [16000, "Cualquier persona del equipo sabe qué hacer, sin preguntar a nadie."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 15000,
      captions: [
        [0, "Usaremos dos herramientas con plan gratuito."],
        [3500, "Notion, para todo lo que tiene que quedar: tareas, documentos, reuniones y objetivos."],
        [9000, "Y Slack, para hablar. Revisa los límites de cada plan antes de invitar al equipo."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 14000,
      captions: [
        [0, "Antes de empezar, abre esto."],
        [3000, "Un espacio de trabajo en Notion."],
        [6000, "Un espacio de trabajo en Slack."],
        [9000, "Y la lista de tu equipo, con la zona horaria de cada persona."],
      ],
    },
    {
      id: "mapa",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "mapa",
      captions: [
        [0, "Nuestro caso es Ruta Norte, una agencia de viajes inventada, con seis personas en cuatro ciudades."],
        [6000, "Su sistema tiene cinco piezas: tareas, responsables, documentación, reuniones y objetivos."],
        [12000, "Y una regla: en Slack se habla; en Notion queda."],
        [17000, "Te toca: dibuja tu mapa."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "notion-tareas",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "En Notion, una página nueva: Ruta Norte OS. Será la página de inicio."],
        [5000, "Dentro, una base de datos: Tareas."],
        [9000, "Le añadimos propiedades: estado, responsable, fecha límite y proyecto."],
        [15500, "Y una vista de tablero agrupada por estado."],
        [20500, "Por hacer, en curso y hecho: el trabajo de todo el equipo, de un vistazo."],
      ],
    },
    {
      id: "responsables",
      chapter: "workshop",
      ms: 20000,
      checkpoint: "tareas",
      captions: [
        [0, "Cada tarea, una sola persona responsable. Si son dos, no es de nadie."],
        [5500, "Y una fecha. Sin fecha, es un deseo."],
        [9500, "Creamos la vista Mis tareas: un filtro con el responsable igual a mí."],
        [15500, "Te toca: crea tu base de tareas."],
      ],
    },
    {
      id: "documentacion",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "La pieza que más tiempo ahorra en remoto: el manual de cómo trabajamos."],
        [5000, "Zonas horarias y la franja de solape para reunirse."],
        [10000, "Dónde va cada cosa, qué canal usar y cómo avisar de una ausencia."],
        [15500, "Lo que hoy se pregunta tres veces por semana, aquí se responde una vez."],
      ],
    },
    {
      id: "reuniones",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "docs",
      captions: [
        [0, "Las reuniones también viven en Notion: una base de datos con plantilla."],
        [5000, "Agenda antes de la reunión. Decisiones y acciones durante."],
        [10500, "Cada acción se convierte en una tarea, con responsable y fecha."],
        [16000, "Y quien no pudo estar, lo lee después en dos minutos."],
        [19500, "Te toca: escribe tu manual y la plantilla de reuniones."],
      ],
    },
    {
      id: "objetivos",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "objetivos",
      captions: [
        [0, "Última pieza de Notion: objetivos."],
        [3500, "Una base de datos con los objetivos del trimestre, cada uno con su responsable."],
        [9000, "La conectamos con Tareas con una relación."],
        [13000, "Y un rollup calcula el porcentaje de tareas hechas. El progreso se mueve solo."],
        [18000, "Te toca: crea tus objetivos y conéctalos."],
      ],
    },
    {
      id: "slack-canales",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Pasamos a Slack. Pocos canales y con nombres que se entienden."],
        [4500, "Anuncios, general, uno por proyecto, ayuda… y uno para charlar."],
        [10500, "Los de proyecto empiezan igual, para encontrarlos rápido."],
        [15000, "Y en general fijamos el enlace a la página de inicio de Notion."],
      ],
    },
    {
      id: "rituales",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "slack",
      captions: [
        [0, "En un equipo repartido por husos horarios, lo asíncrono es la norma."],
        [5000, "Una franja de solape para la única reunión semanal: dos horas que cuadran para todos."],
        [11000, "Y el lunes, un recordatorio automático: actualización semanal en un hilo."],
        [16000, "Qué hice, qué haré, qué me bloquea."],
        [18500, "Te toca: monta tus canales y tu ritual."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 21000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Decidir en Slack y no apuntarlo en ningún sitio."],
        [8000, "Treinta canales el primer mes."],
        [12500, "Y tareas sin responsable ni fecha."],
        [17000, "Tu sistema ya lo evita: mira la regla, los canales y las propiedades."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final: una semana en Ruta Norte."],
        [3500, "Lunes, nueve de la mañana: llega el recordatorio y el equipo responde en el hilo."],
        [9000, "En la reunión semanal sale una acción. Ya es una tarea, con responsable."],
        [14500, "El jueves pasa a hecho…"],
        [17000, "…y el progreso del objetivo sube solo. El sistema funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 17000,
      captions: [
        [0, "Ya está: el sistema de gestión de tu empresa remota."],
        [5000, "Te llevas el mapa, las propiedades, el manual, la plantilla de reuniones y el checklist."],
        [10000, "Siguiente challenge: contrata talento internacional sin abrir una oficina."],
        [14000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "mapa",
      title: "Dibuja tu mapa",
      minutes: 3,
      steps: [
        "Copia el mapa de las cinco piezas.",
        "Al lado de cada pieza, apunta qué usas hoy (si es que usas algo).",
        "Escribe la regla en la primera línea: en Slack se habla; en Notion queda.",
      ],
      copy: { label: "Copiar el mapa", text: MAP_TEMPLATE },
    },
    {
      id: "tareas",
      title: "Crea tu base de tareas",
      minutes: 9,
      steps: [
        "En Notion, crea la página de inicio de tu empresa y, dentro, una base de datos llamada Tareas.",
        "Añade las propiedades: Estado, Responsable (persona), Fecha límite, Proyecto y Objetivo.",
        "Crea una vista de tablero agrupada por Estado y otra «Mis tareas» con el filtro Responsable = yo.",
        "Mete cinco tareas reales con responsable y fecha.",
      ],
      copy: { label: "Copiar propiedades y vistas", text: TASK_PROPS },
    },
    {
      id: "docs",
      title: "Escribe tu manual y la plantilla de reuniones",
      minutes: 9,
      steps: [
        "Crea la página «Cómo trabajamos» y pega el manual; rellena los corchetes.",
        "Crea la base de datos Reuniones y una plantilla con agenda, decisiones y acciones.",
        "Convierte una acción en tarea para comprobar el flujo.",
      ],
      copy: { label: "Copiar el manual", text: HANDBOOK },
    },
    {
      id: "objetivos",
      title: "Crea tus objetivos y conéctalos",
      minutes: 6,
      steps: [
        "Crea la base de datos Objetivos con Trimestre y Responsable.",
        "Añade una relación con Tareas.",
        "Añade un rollup sobre las tareas relacionadas que calcule el porcentaje en estado Hecho.",
      ],
    },
    {
      id: "slack",
      title: "Monta tus canales y tu ritual",
      minutes: 6,
      steps: [
        "Crea los canales: #anuncios, #general, #proy-…, #ayuda y #cafe.",
        "Fija en #general el enlace a tu página de inicio de Notion.",
        "Escribe el /remind de la plantilla para los lunes y comprueba que aparece programado.",
      ],
      copy: { label: "Copiar el ritual de Slack", text: SLACK_RITUALS },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: TEMPLATE,
  filename: "plantilla-sistema-empresa-remota.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu workspace en Notion y Slack con tareas, responsables, documentación, reuniones y objetivos.",
  template: "Mapa de cinco piezas, propiedades de las bases de datos, manual, plantilla de reuniones y ritual de Slack.",
  checklist: "Mapa, tareas, manual, reuniones, objetivos, canales, ritual semanal y semana de prueba.",
};
