import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 20 · Crea tu sistema de gestión de una empresa remota (PRO)
//
//  El caso que se construye en pantalla: «Ruta Norte», una agencia inventada
//  de viajes a medida con seis personas en Madrid, Lisboa, Bogotá y Ciudad
//  de México. Personas, cifras y objetivos son un EJEMPLO: no es un cliente
//  ni una marca real, ni datos de ActiveXRemote.
//
//  Herramientas, por orden: Notion (wiki, tareas, reuniones, decisiones y
//  OKR), Slack (conversación asíncrona y rituales), Loom (vídeo asíncrono) y
//  Zapier (avisos entre herramientas). Se dibujan con trazo propio: sin
//  logotipos ni capturas. Precios y ofertas comprobados el 2 dic. 2026 en sus
//  páginas oficiales; caducan.
//
//  Los descargables los genera scripts/challenges/gestion-empresa-remota/
//  build.py en private/challenges/gestion-empresa-remota/.
// ══════════════════════════════════════════════════════════

// ── Enlaces (comprobados el 2026-12-02) ───────────────────
export const LINKS = {
  notionSignup: "https://www.notion.so/signup",
  notionImport: "https://www.notion.com/help/import-data-into-notion",
  notionAutomations: "https://www.notion.com/help/database-automations",
  notionStartups: "https://www.notion.com/startups",
  slackCreate: "https://slack.com/get-started#/createnew",
  slackPricing: "https://slack.com/intl/es-es/pricing",
  slackRemind: "https://slack.com/intl/es-es/help/articles/208423427-Programar-un-recordatorio",
  loomSignup: "https://www.loom.com/signup",
  zapierSignup: "https://zapier.com/sign-up",
  zapierNotionSlack: "https://zapier.com/apps/notion/integrations/slack",
  meetingPlanner: "https://www.timeanddate.com/worldclock/meetingtime.html",
} as const;

// ── El equipo del ejemplo ─────────────────────────────────
export const TEAM_EXAMPLE = `EQUIPO · Ruta Norte (EJEMPLO)
Persona          Rol                     Ciudad             Huso (invierno / verano)   Horario local
Lucía Marín      Dirección               Madrid             UTC+1 / UTC+2               9:00–18:00
Íñigo Larra      Marketing               Madrid             UTC+1 / UTC+2               9:00–18:00
Duarte Silva     Operaciones             Lisboa             UTC+0 / UTC+1               9:00–18:00
Camila Rojas     Diseño de viajes        Bogotá             UTC−5 (sin cambio)          9:00–18:00
Andrés Pineda    Diseño de viajes        Bogotá             UTC−5 (sin cambio)          9:00–18:00
Mariana Gómez    Ventas y atención       Ciudad de México   UTC−6 (sin cambio)          9:00–18:00

Franja de solape (hora de Madrid): invierno 16:00–18:00 · verano 17:00–18:00`;

// ── Prompts y textos para copiar ──────────────────────────
export const MAP_PROMPT = `Actúa como consultor de operaciones de empresas 100 % remotas.
Te paso mi equipo (persona, rol, ciudad, horario) y cómo trabajamos hoy.
Devuélveme, en tablas:
1. El mapa de mi sistema: para cada pieza (tareas, responsables, documentación, reuniones,
   decisiones, objetivos, conversación, vídeo asíncrono y avisos) dime en qué herramienta vive,
   quién es su dueño y qué regla la gobierna en una frase.
2. Los 5 «agujeros» más probables de mi forma actual de trabajar (información que se pierde,
   preguntas que se repiten, decisiones sin dueño) y cómo los tapa cada pieza.
3. Qué reunión síncrona puedo convertir en asíncrona y cómo.
No inventes herramientas que no te nombro: Notion, Slack, Loom y Zapier.

MI EQUIPO:
[pega aquí la pestaña «Equipo» de la hoja]

CÓMO TRABAJAMOS HOY:
[3–5 líneas: dónde se hablan las cosas, dónde se apuntan, qué reuniones hay]`;

export const TASK_PROPS = `Base de datos «Tareas» (viene en Tareas.csv; ajusta los tipos tras importar)
- Nombre ............ Título
- Estado ............ Estado: Por hacer · En curso · En revisión · Hecho
- Responsable ....... Persona (UNA). Tras importar: cambia de Texto a Persona.
- Fecha límite ...... Fecha
- Proyecto .......... Selección: Islandia 2027 · Japón primavera · Web y marca · Operaciones
- Prioridad ......... Selección: Alta · Media · Baja
- Objetivo .......... Relación → Objetivos (tras importar: cambia de Texto a Relación)
- Origen ............ Selección: Reunión · Slack · Cliente · Planificación
- Retraso ........... Fórmula: if(and(prop("Fecha límite") < now(), prop("Estado") != "Hecho"), "⚠ Vencida", "")

Vistas
- Tablero «Equipo» ...... agrupado por Estado, subagrupado por Responsable
- «Mis tareas» .......... Lista · filtro Responsable contiene «Yo» (el usuario actual) · orden Fecha límite ↑
- «Esta semana» ......... Calendario · filtro Fecha límite es en la semana actual
- «Vencidas» ............ Tabla · filtro Retraso no está vacío
- «Urgentes» ............ Tabla · Prioridad = Alta y Estado ≠ Hecho (origen del aviso de Zapier)`;

export const OKR_SETUP = `Base de datos «Objetivos» (Objetivos.csv)
- Objetivo (Título) · Trimestre (Selección) · Responsable (Persona)
- Tareas (Relación ↔ Tareas, bidireccional)
- Progreso (Rollup): Relación Tareas → Propiedad Estado → Calcular «Porcentaje por grupo» → Hecho
  Mostrar como: Barra
- Los KR con cifras viven en okr-tracker-trimestre.xlsx: Notion mide la ejecución (tareas hechas);
  la hoja mide el resultado (las cifras). Se revisan juntos cada 2 semanas.`;

export const OKR_FORMULAS = `Hoja «KR» (fórmulas en inglés; Excel y Google Sheets las traducen solas)
H5  =IFERROR(MAX(0,MIN(1,(G5-E5)/(F5-E5))),0)       progreso del KR (vale para KR que bajan)
I5  =Ajustes!$C$6/Ajustes!$C$5                     progreso esperado a esta semana
J5  =IF(H5>=I5-0.1,"En camino",IF(H5>=I5-0.25,"En riesgo","Fuera de camino"))
Hoja «Objetivos»
D5  =IFERROR(SUMPRODUCT((KR!$B$5:$B$12=A5)*KR!$D$5:$D$12*KR!$H$5:$H$12)/SUMIF(KR!$B$5:$B$12,A5,KR!$D$5:$D$12),0)`;

export const HANDBOOK_CHARTER = `CARTA DE COMUNICACIÓN · Ruta Norte (extracto del manual)
Canal                     Para qué                                  Respuesta esperada
Slack · mensaje en canal  Dudas y avisos del día a día              Mismo día laborable (en tu horario)
Slack · mención @persona  Necesitas a alguien concreto              4 horas laborables
Slack · #urgente          Cliente en viaje con un problema real     30 minutos (guardia rotativa)
Notion · comentario       Feedback sobre un documento o tarea       48 horas
Loom                      Explicar algo de más de 5 líneas          Verlo antes de la siguiente semanal
Email                     Clientes y proveedores externos           24 horas

Reglas
1. En Slack se habla; en Notion queda. Lo que se decide en Slack se apunta en «Decisiones».
2. Fuera de tu horario no se espera respuesta: usa «Programar envío».
3. Una reunión síncrona a la semana, en la franja de solape, con agenda 24 h antes.`;

export const DECISION_TEMPLATE = `Plantilla «Decisión» (base de datos Decisiones · Decisiones.csv)
Título: [verbo + qué] · p. ej. «Pasamos el anticipo de reserva del 30 % al 40 %»
Estado: Propuesta · Decidida · Revertida
Quién decide (D): una persona · Quién aporta (A): 1–3 personas · Informar a: canal o personas
Fecha límite para decidir:
Contexto (3 líneas):
Opciones consideradas (2–3, con su contra):
Decisión y por qué:
Cómo sabremos si fue buena (señal y fecha de revisión):`;

export const MEETING_TEMPLATE = `Plantilla «Semanal Ruta Norte» (base de datos Reuniones · plantilla predeterminada)
Cuándo: martes 16:15–16:45 (Madrid) = 15:15 Lisboa = 10:15 Bogotá = 9:15 Ciudad de México
Regla: si la agenda está vacía el lunes a las 18:00, se cancela.

## Antes (cada persona, en el hilo del lunes)
- Lo hecho · lo próximo · lo que me bloquea

## Agenda (solo temas que necesitan debate; máx. 3)
1. [tema] · [quién lo trae] · [decisión que se pide]

## Decisiones → se copian en «Decisiones»
-

## Acciones → cada una, una tarea con responsable y fecha (Origen = Reunión)
- [ ] … · @responsable · fecha`;

export const SLACK_SETUP = `CANALES (prefijos: así se ordenan solos)
#anuncios ........ solo dirección publica; el resto responde en hilo
#general ......... día a día del equipo · fijado: enlace a «Ruta Norte OS»
#urgente ......... clientes en viaje; guardia rotativa; nada más
#proy-islandia ... un canal por proyecto con fecha de cierre
#proy-japon
#ops-proveedores . operación recurrente
#ayuda ........... preguntas para cualquiera; las repetidas van al manual
#decisiones ...... aviso automático desde Notion (no se escribe a mano)
#cafe ............ lo que no es trabajo

RITUALES (/remind funciona en el plan gratuito)
/remind #general "Check-in semanal: responde EN EL HILO con 1) lo hecho 2) lo próximo 3) lo que te bloquea. Si es largo, un Loom." every Monday at 9:00
/remind #general "Agenda de la semanal: añade tus temas en Notion antes de las 18:00 (Madrid)." every Monday at 15:00
/remind #general "Demo del viernes: un Loom de 3 min con lo que has terminado." every Friday at 12:00
/remind list   → ver y borrar los recordatorios`;

export const ZAP_STEPS = `AUTOMATIZACIÓN 1 · Decisiones → #decisiones (nativa de Notion; se puede crear en el plan Free)
Notion → base Decisiones → icono del rayo (Automatizaciones) → Nueva automatización
Desencadenante: «Estado» cambia a «Decidida»
Acción: Enviar notificación de Slack a → #decisiones

AUTOMATIZACIÓN 2 · Tarea urgente → #urgente (Zapier, plan Free, 2 pasos)
1. zapier.com → Create → Zap
2. Trigger: Notion · «Updated Data Source Item» · base Tareas
3. El plan Free no tiene filtros: usa como origen la vista «Urgentes» (Prioridad = Alta y Estado ≠ Hecho)
4. Action: Slack · «Send Channel Message» · canal #urgente
   Texto: Urgente: {{Nombre}} · responsable {{Responsable}} · vence {{Fecha límite}} · {{URL}}
5. Test → Publish. Comprueba el consumo en Zap history (100 tareas/mes en Free).`;

export const TEMPLATE = `# Kit PRO · Sistema operativo de una empresa remota (45 MIN CHALLENGE)

> Caso de EJEMPLO inventado: Ruta Norte, agencia de viajes a medida con 6 personas en
> Madrid, Lisboa, Bogotá y Ciudad de México. Cifras, personas y objetivos son ilustrativos.
> Precios y ofertas comprobados el 2 dic. 2026 en las webs oficiales: revísalos antes de pagar.
> Lo laboral (teletrabajo, desconexión, registro de jornada) es orientativo: confírmalo con tu asesoría.

## Archivos del kit
- ruta-norte-os-notion.zip · espacio de Notion importable: página de inicio, manual y 5 bases (Tareas, Objetivos, Reuniones, Decisiones, Rituales).
- coste-reuniones-y-solape.xlsx · husos horarios, franja de solape (invierno y verano), coste mensual de cada ritual y escenario síncrono vs. asíncrono.
- okr-tracker-trimestre.xlsx · 3 objetivos y 8 KR con progreso, ritmo esperado por semana, estado automático y gráfico.
- manual-como-trabajamos.docx · el manual del equipo: carta de comunicación, reuniones, decisiones, ausencias, desconexión, seguridad y altas/bajas.
- sop-rituales-y-automatizaciones.pdf · el calendario de rituales y la configuración paso a paso de las automatizaciones.
- canales-slack-y-prompts.md · canales con descripción, recordatorios /remind y prompts.

## 0. Enlaces
- Notion (alta): ${LINKS.notionSignup} · importar: ${LINKS.notionImport}
- Slack (crear espacio): ${LINKS.slackCreate}
- Loom (alta): ${LINKS.loomSignup}
- Zapier (alta): ${LINKS.zapierSignup}
- Planificador de reuniones por husos: ${LINKS.meetingPlanner}

## 1. El equipo y la franja de solape
${TEAM_EXAMPLE}

## 2. El mapa (prompt)
${MAP_PROMPT}

## 3. Tareas
${TASK_PROPS}

## 4. Objetivos y KR
${OKR_SETUP}

${OKR_FORMULAS}

## 5. Carta de comunicación
${HANDBOOK_CHARTER}

## 6. Decisiones
${DECISION_TEMPLATE}

## 7. Reunión semanal
${MEETING_TEMPLATE}

## 8. Slack: canales y rituales
${SLACK_SETUP}

## 9. Automatizaciones
${ZAP_STEPS}

## 10. Semana de prueba
- [ ] Lunes 9:00: llega el check-in y responden las 6 personas en el hilo
- [ ] Lunes 18:00: la semanal tiene agenda (o se cancela)
- [ ] Martes: cada acción de la semanal es una tarea con responsable, fecha y Origen = Reunión
- [ ] Una decisión pasa a «Decidida» y aparece sola en #decisiones
- [ ] Una tarea pasa a «Hecho» y sube la barra de su objetivo
- [ ] Viernes: al menos 3 Loom de demo en el hilo
- [ ] Viernes: actualizas la hoja de KR y miras el estado de cada uno
`;

export const CHECKLIST = [
  { key: "solape", label: "Franja de solape", detail: "Husos de todo el equipo en la hoja, franja de invierno y de verano calculadas y la semanal dentro de ella." },
  { key: "import", label: "Espacio importado", detail: "El .zip importado en Notion; Responsable convertido a Persona y Objetivo a Relación sin valores huérfanos." },
  { key: "tareas", label: "Tareas con dueño", detail: "Cada tarea con un único responsable y fecha; vistas Tablero, Mis tareas, Esta semana, Vencidas y Urgentes creadas." },
  { key: "okr", label: "OKR medibles", detail: "Objetivos con rollup de progreso en Notion y KR con valor inicial, meta y actual en la hoja; ningún error en las fórmulas." },
  { key: "manual", label: "Manual publicado", detail: "Carta de comunicación con tiempos de respuesta, reglas de reuniones, decisiones, ausencias y desconexión." },
  { key: "decisiones", label: "Registro de decisiones", detail: "Base Decisiones con quién decide, contexto, opciones y fecha de revisión; al menos una decisión real registrada." },
  { key: "slack", label: "Canales con prefijos", detail: "Máximo 10 canales, cada uno con descripción; enlace a la página de inicio fijado en #general." },
  { key: "rituales", label: "Rituales programados", detail: "Tres /remind activos (check-in, agenda y demo) visibles en /remind list." },
  { key: "automatiza", label: "Automatizaciones probadas", detail: "Decisión → #decisiones y tarea urgente → #urgente probadas con un caso real; consumo de Zapier revisado." },
  { key: "coste", label: "Coste de reuniones", detail: "Horas y coste mensual de rituales calculados; al menos una reunión pasada a asíncrona." },
] as const;

export const VIDEO: VideoScript = {
  slug: "gestion-empresa-remota",
  scenes: [
    // ── Objetivo ────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "En 45 minutos vas a montar el sistema operativo de tu empresa remota."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: una página de inicio en Notion con todo el sistema."],
        [5000, "Tareas con dueño, decisiones registradas, reuniones con acta y objetivos que se actualizan solos."],
        [11500, "Al lado, Slack: pocos canales, rituales programados y avisos que llegan solos."],
        [17000, "Y una hoja que te dice cuánto te cuestan las reuniones cada mes."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para el centro del sistema hemos comparado tres: Notion, ClickUp y Asana."],
        [5500, "ClickUp y Asana gestionan proyectos muy bien, pero la documentación queda en segundo plano."],
        [12000, "Notion junta wiki, bases de datos y reuniones en un mismo sitio, e importa nuestro kit de una vez."],
        [18500, "Alrededor: Slack para hablar, Loom para el vídeo asíncrono y Zapier para los avisos."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos ahora, en pestañas."],
        [3500, "Notion, con tu email de trabajo: el plan gratuito te basta para empezar."],
        [8500, "Slack: crea un espacio nuevo. Si vas a pagar Pro, hazlo en los primeros siete días: hay un cincuenta por ciento durante tres meses."],
        [16000, "Loom y Zapier, con tu cuenta de trabajo."],
        [19500, "Y descarga el kit: el zip para Notion y las dos hojas de cálculo."],
      ],
    },
    {
      id: "equipo-husos",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "solape",
      captions: [
        [0, "Nuestro caso de ejemplo: Ruta Norte, una agencia de viajes inventada, con seis personas en cuatro ciudades."],
        [6500, "En la hoja de solape metes cada ciudad y su horario. Las fórmulas pintan las horas comunes."],
        [13000, "En invierno, todo el equipo coincide de cuatro a seis de la tarde, hora de Madrid."],
        [18000, "Ojo: en verano Europa adelanta la hora y Colombia y México no. La franja se queda en una hora."],
        [23000, "Te toca: rellena tu equipo."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "importar",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "No empezamos de cero: importamos el kit."],
        [3500, "En Notion: Configuración, Importar, y eliges el archivo zip."],
        [9000, "Aparecen la página de inicio, el manual y cinco bases de datos con datos de ejemplo."],
        [15000, "Un detalle que casi nadie sabe: el CSV entra como texto."],
        [19000, "Cambia Responsable al tipo Persona y Objetivo al tipo Relación. Notion enlaza por nombre."],
      ],
    },
    {
      id: "tareas",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "importa",
      captions: [
        [0, "La base de tareas. Cada tarea, un solo responsable y una fecha."],
        [5000, "Tablero agrupado por estado y subagrupado por persona: ves quién está saturado."],
        [11000, "La vista Mis tareas filtra por el usuario actual. Cada persona ve lo suyo sin tocar nada."],
        [17000, "Y una fórmula marca las vencidas. La pegas tal cual desde el kit."],
        [22500, "Te toca: importa el kit y adapta las tareas."],
      ],
    },
    {
      id: "objetivos",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Los objetivos del trimestre, en su propia base."],
        [4500, "Cada objetivo se relaciona con sus tareas."],
        [8500, "Y un rollup calcula el porcentaje de tareas en Hecho, y lo muestra como barra."],
        [15000, "Eso mide la ejecución. El resultado, las cifras, va en la hoja de KR."],
        [20500, "Así nadie confunde estar ocupado con avanzar."],
      ],
    },
    {
      id: "okr-hoja",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "okr",
      captions: [
        [0, "La hoja de KR: valor inicial, meta y valor actual."],
        [4500, "El progreso se calcula también para los KR que bajan, como las horas de reunión."],
        [10500, "Y se compara con el ritmo esperado a esta semana del trimestre."],
        [15500, "Si vas diez puntos por detrás, el estado pasa a En riesgo él solo."],
        [20500, "Te toca: escribe tus objetivos y tus KR."],
      ],
    },
    {
      id: "manual",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La pieza que más tiempo ahorra: el manual Cómo trabajamos."],
        [4500, "Su corazón es la carta de comunicación: qué canal para qué, y en cuánto tiempo se responde."],
        [11500, "Una mención, cuatro horas laborables. Un comentario en Notion, cuarenta y ocho."],
        [17000, "Y la regla de oro: fuera de tu horario, nadie espera respuesta. Se programa el envío."],
      ],
    },
    {
      id: "decisiones",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "manual",
      captions: [
        [0, "En remoto, lo que más se pierde son las decisiones."],
        [4000, "Por eso tienen su base: quién decide, quién aporta, contexto, opciones y fecha de revisión."],
        [11000, "Decide una persona. Si deciden tres, no decide nadie."],
        [15500, "Te toca: adapta el manual y registra tu primera decisión."],
      ],
    },
    {
      id: "reuniones",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La semanal: martes a las cuatro y cuarto en Madrid, nueve y cuarto en México."],
        [5500, "La plantilla crea el acta: agenda, decisiones y acciones."],
        [11000, "Si el lunes por la tarde la agenda está vacía, se cancela."],
        [15500, "Y cada acción se convierte en tarea, con responsable, fecha y origen Reunión."],
      ],
    },
    {
      id: "coste-reuniones",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "¿Cuánto cuestan vuestras reuniones? La hoja lo calcula."],
        [4500, "Duración, por asistentes, por su coste por hora, por veces al mes."],
        [10000, "En el ejemplo, los rituales síncronos suman setenta y cuatro horas de persona al mes: unos dos mil euros."],
        [15000, "Pasando el stand-up diario y la planificación a formato asíncrono, se ahorra la mitad."],
        [20000, "El dato convence más que cualquier opinión."],
      ],
    },
    {
      id: "slack-canales",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Pasamos a Slack. Pocos canales, con prefijos y descripción."],
        [5000, "Proy para proyectos, ops para lo recurrente. Se ordenan solos en la barra lateral."],
        [11000, "Un canal urgente, solo para clientes en viaje, con guardia rotativa."],
        [16000, "Y en general, fijado, el enlace a la página de inicio de Notion."],
        [20000, "El plan gratuito guarda noventa días: lo importante tiene que vivir en Notion."],
      ],
    },
    {
      id: "rituales",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "slack",
      captions: [
        [0, "Los rituales se programan, no se recuerdan."],
        [3500, "Con barra remind: el check-in del lunes, la agenda de la semanal y la demo del viernes."],
        [10000, "Funciona en el plan gratuito, en cualquier canal."],
        [13500, "Lo hecho, lo próximo, lo que te bloquea. Siempre en el hilo, nunca en el canal."],
        [19500, "Te toca: crea tus canales y tus tres recordatorios."],
      ],
    },
    {
      id: "loom",
      chapter: "workshop",
      ms: 20000,
      captions: [
        [0, "Si algo necesita más de cinco líneas, es un vídeo."],
        [4000, "Con Loom grabas pantalla y cámara, y compartes el enlace en el hilo."],
        [9000, "La transcripción sale sola: quien está en Bogotá lo ve a su hora."],
        [14500, "En el plan gratuito, vídeos de hasta cinco minutos. Para un update, de sobra."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "automatizaciones",
      chapter: "optimizacion",
      ms: 28000,
      checkpoint: "automatiza",
      captions: [
        [0, "Ahora, que el sistema avise solo."],
        [3500, "Primera: en Notion, cuando una decisión pasa a Decidida, manda un aviso al canal de decisiones."],
        [9500, "Esa notificación de Slack se puede crear incluso en el plan gratuito de Notion."],
        [14500, "Segunda, con Zapier: una tarea urgente publica un mensaje en el canal urgente, con su enlace."],
        [21000, "Pruébalas con un caso real y mira el consumo de tareas en el historial."],
        [25000, "Te toca: crea tus dos automatizaciones."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Decidir en Slack y no apuntarlo: la base de decisiones y su aviso lo evitan."],
        [8500, "Treinta canales el primer mes: máximo diez, y se archivan al cerrar el proyecto."],
        [13500, "Tareas con dos responsables: un dueño, y el resto como colaboradores."],
        [18500, "Y la semanal en verano, fuera de la franja: revísala al cambiar la hora."],
      ],
    },
    {
      id: "permisos",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Antes de invitar a nadie, permisos."],
        [3500, "Colaboradores externos: como invitados en Notion y, si pagas Slack, en canales compartidos. Nunca como miembros."],
        [10000, "Y una lista de baja: el día que alguien se va, se le quitan los accesos y se traspasan sus tareas."],
        [15500, "Lo tienes en el manual, con las fuentes oficiales sobre teletrabajo y desconexión."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final: una semana en Ruta Norte."],
        [3500, "Lunes a las nueve: llega el check-in y responden las seis personas en el hilo."],
        [9000, "Martes: en la semanal sale una acción. Ya es una tarea con responsable."],
        [14000, "Miércoles: se decide un cambio en el anticipo, y el aviso llega solo al canal de decisiones."],
        [19000, "Jueves: la tarea pasa a Hecho y la barra del objetivo sube. El sistema funciona."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: el sistema operativo de tu empresa remota, funcionando."],
        [5000, "Te llevas el espacio de Notion, las dos hojas, el manual, el procedimiento y los prompts."],
        [11000, "Siguiente challenge: contrata talento internacional sin abrir una oficina."],
        [14500, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "solape",
      title: "Rellena tu equipo y calcula la franja de solape",
      minutes: 5,
      steps: [
        "Abre coste-reuniones-y-solape.xlsx (o súbelo a Google Drive y ábrelo con Hojas de cálculo).",
        "Pestaña «Equipo»: sustituye las 6 filas del ejemplo por tu gente. Celdas amarillas: nombre, ciudad, desfase UTC en invierno, si cambia de hora en verano (Sí/No), hora de inicio y de fin, y coste por hora.",
        "Pestaña «Solape»: mira la fila «Todo el equipo» en invierno y en verano. Apunta la franja en la que cabe tu reunión semanal.",
        "Si la franja de verano tiene menos de 1 hora, decide ya qué ritual pasa a asíncrono esos meses.",
        "Comprueba una hora en timeanddate.com/worldclock/meetingtime.html con tus ciudades.",
      ],
      copy: { label: "Copiar el prompt del mapa", text: MAP_PROMPT },
    },
    {
      id: "importa",
      title: "Importa el kit en Notion y adapta las tareas",
      minutes: 9,
      steps: [
        "No hace falta descomprimir: en Notion ve a Configuración → Importar → «Texto y Markdown» y sube ruta-norte-os-notion.zip.",
        "Mueve la página «Ruta Norte OS» importada a tu espacio de equipo y renómbrala con el nombre de tu empresa.",
        "En Tareas: clic en la cabecera «Responsable» → Editar propiedad → Tipo → Persona. Repite con «Objetivo» → Relación → Objetivos.",
        "Crea las vistas: Tablero agrupado por Estado (subgrupo Responsable), «Mis tareas» (filtro Responsable contiene Yo), «Esta semana», «Vencidas» y «Urgentes».",
        "Pega la fórmula «Retraso» y borra las tareas del ejemplo cuando hayas metido 5 tuyas.",
      ],
      copy: { label: "Copiar propiedades, fórmula y vistas", text: TASK_PROPS },
    },
    {
      id: "okr",
      title: "Escribe tus objetivos y tus KR",
      minutes: 6,
      steps: [
        "En Notion, base Objetivos: máximo 3 objetivos para el trimestre, con una persona responsable cada uno.",
        "Añade el rollup Progreso: Relación Tareas → Estado → Porcentaje por grupo → Hecho → Mostrar como Barra.",
        "En okr-tracker-trimestre.xlsx, pestaña «Ajustes»: semanas del trimestre (13) y semana actual.",
        "Pestaña «KR»: 2–3 KR por objetivo con valor inicial, meta, actual y peso. No toques las columnas grises: son fórmulas.",
      ],
      copy: { label: "Copiar configuración y fórmulas de OKR", text: `${OKR_SETUP}\n\n${OKR_FORMULAS}` },
    },
    {
      id: "manual",
      title: "Adapta el manual y registra tu primera decisión",
      minutes: 7,
      steps: [
        "Abre manual-como-trabajamos.docx y sustituye todo lo que está entre corchetes, o edita la página «Cómo trabajamos» que ya importaste.",
        "Ajusta la carta de comunicación: tus canales y tus tiempos de respuesta. Que sean tiempos que de verdad vais a cumplir.",
        "En la base Decisiones, crea una decisión real de las últimas dos semanas con la plantilla: quién decide, contexto, opciones y fecha de revisión.",
        "Las secciones de teletrabajo y desconexión llevan fuentes oficiales: confírmalas con tu asesoría laboral.",
      ],
      copy: { label: "Copiar la carta de comunicación", text: HANDBOOK_CHARTER },
    },
    {
      id: "slack",
      title: "Crea tus canales y tus tres recordatorios",
      minutes: 6,
      steps: [
        "En Slack, crea los canales con prefijo (proy-, ops-) y escribe la descripción de cada uno (nombre del canal → Acerca de → Descripción).",
        "En #general: pega el enlace de la página de inicio de Notion → menú del mensaje (⋮) → Fijar en el canal.",
        "Escribe los tres /remind del kit en #general, uno por mensaje.",
        "Escribe /remind list y comprueba que aparecen los tres con su día y hora.",
      ],
      copy: { label: "Copiar canales y recordatorios", text: SLACK_SETUP },
    },
    {
      id: "automatiza",
      title: "Crea tus dos automatizaciones",
      minutes: 7,
      steps: [
        "Notion → base Decisiones → icono del rayo (Automatizaciones) → Nueva → Desencadenante «Estado» es «Decidida» → Acción «Enviar notificación de Slack» → canal #decisiones.",
        "Pon una decisión en «Decidida» y comprueba que llega el aviso.",
        "Zapier → Create → Zap → Trigger Notion «Updated Data Source Item» (base Tareas) → Action Slack «Send Channel Message» a #urgente.",
        "Usa los campos del ejemplo en el texto (Nombre, Responsable, Fecha límite, URL); después Test y Publish.",
        "Abre Zap history y anota cuántas tareas ha gastado la prueba.",
      ],
      copy: { label: "Copiar los pasos de las automatizaciones", text: ZAP_STEPS },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Kit PRO del sistema operativo remoto: espacio de Notion, OKR, coste de reuniones, manual y automatizaciones",
  template: TEMPLATE,
  filename: "kit-sistema-empresa-remota.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "El sistema operativo de tu empresa remota funcionando: Notion con tareas, OKR, reuniones y decisiones; Slack con rituales; avisos automáticos.",
  template: "Espacio de Notion importable, hoja de solape y coste de reuniones, tracker de OKR con fórmulas, manual del equipo, SOP de rituales y prompts.",
  checklist: "Solape, importación, tareas con dueño, OKR, manual, decisiones, canales, rituales, automatizaciones y coste de reuniones.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Wiki, tareas, reuniones, decisiones y objetivos en un solo sitio",
      pick: {
        name: "Notion",
        signup: LINKS.notionSignup,
        why: "Documentos y bases de datos relacionadas en el mismo espacio; importa CSV y Markdown, con rollups, fórmulas y automatizaciones.",
        plan: "Free 0 €; Plus 9,50 € por miembro/mes; Business 19,50 € por miembro/mes (hasta un 20 % menos con pago anual). Las automatizaciones de base de datos son de pago, salvo la notificación de Slack.",
        deal: {
          text: "Notion para startups: de 1 a 6 meses gratis del plan Business con Notion AI, para quien aún no paga Notion y tiene menos de 100 personas. Con menos de 10 personas, o si eres empresa de servicios, la oferta es de 1 mes; 3 y 6 meses son para startups tecnológicas o de sus socios aceleradores.",
          url: LINKS.notionStartups,
        },
      },
      reason:
        "El sistema de una empresa remota es, sobre todo, información que tiene que quedar escrita y enlazada: el manual, las actas, las decisiones y las tareas que salen de ellas. Notion es la única de las tres en la que todo eso son páginas del mismo espacio, relacionadas entre sí (decisión ↔ reunión ↔ tarea ↔ objetivo), y que se importa de un zip. ClickUp y Asana gestionan mejor proyectos complejos con dependencias, pero su wiki es secundaria y, para seis personas, añaden más configuración que valor.",
      alternatives: [
        {
          name: "ClickUp",
          signup: "https://app.clickup.com/signup",
          why: "Muy completo en proyectos: dependencias, Gantt, objetivos y automatizaciones incluidas en los planes de pago.",
          plan: "Free Forever 0 USD; Core desde 9 USD y Business desde 17 USD por usuario/mes (hasta un 33 % menos con pago anual).",
        },
        {
          name: "Asana",
          signup: "https://asana.com/create-account",
          why: "La más clara para seguir proyectos y objetivos con portfolios; poca curva para equipos no técnicos.",
          plan: "Personal gratis; Starter 10,99 USD por usuario/mes con pago anual (13,49 USD mensual); Advanced 24,99 USD anual (30,49 USD mensual).",
        },
      ],
    },
    {
      job: "Conversación asíncrona, canales y rituales",
      pick: {
        name: "Slack",
        signup: LINKS.slackCreate,
        why: "Canales, hilos, recordatorios /remind, envío programado y la integración con Notion, Loom y Zapier más madura.",
        plan: "Gratuito 0 € (90 días de historial, máximo 10 apps); Pro 8,25 € por usuario/mes con pago mensual o 6,75 € con pago anual; Business+ 18 € o 15 €.",
        deal: {
          text: "50 % de descuento durante 3 meses en Pro o Business+ si lo contratas en los 7 días siguientes a crear el espacio de trabajo (oferta por tiempo limitado, sujeta a sus términos).",
          url: LINKS.slackPricing,
        },
      },
      reason:
        "En un equipo repartido en cuatro husos, el chat tiene que ser asíncrono por defecto: hilos, recordatorios programados y «Programar envío» para no escribir a nadie a las once de su noche. Slack lo hace mejor que Teams y Google Chat, y sus integraciones con Notion (avisos nativos), Loom (vista previa del vídeo) y Zapier son las más fiables. El gratuito basta para empezar si lo importante vive en Notion.",
      alternatives: [
        {
          name: "Microsoft Teams Essentials",
          signup: "https://www.microsoft.com/es-es/microsoft-teams/essentials",
          why: "La opción si ya trabajáis con Outlook y Office: chat, reuniones y archivos en un mismo sitio.",
          plan: "3,50 € por usuario/mes con pago anual, sin IVA.",
        },
        {
          name: "Google Chat (Google Workspace)",
          signup: "https://workspace.google.com/business/signup/welcome",
          why: "Incluido en Google Workspace: si ya usáis Gmail y Calendar, no pagas otra herramienta.",
          plan: "Business Starter 6,80 € por usuario/mes, sin impuestos; 14 días de prueba.",
        },
      ],
    },
    {
      job: "Vídeo asíncrono para updates, demos y explicaciones",
      pick: {
        name: "Loom",
        signup: LINKS.loomSignup,
        why: "Graba pantalla y cámara en un clic; transcripción y vista previa dentro de Slack y Notion.",
        plan: "Starter 0 USD (25 vídeos, hasta 5 min); Business 18 USD por usuario/mes con pago mensual o 180 USD al año (ahorro del 17 %).",
      },
      reason:
        "El vídeo asíncrono es lo que permite quitar reuniones sin perder contexto. Loom es el estándar que todo el mundo sabe abrir, la transcripción se puede buscar y el enlace se ve como vídeo dentro del hilo de Slack. Para updates de tres minutos el plan gratuito sobra; solo compensa pagar cuando grabas formaciones largas.",
      alternatives: [
        {
          name: "Zight",
          signup: "https://share.zight.com/signup",
          why: "Vídeo, capturas anotadas y GIF en la misma app; muy útil para soporte y para explicar errores.",
          plan: "Free 0 USD; Create 9,95 USD y Collaborate 12 USD por usuario/mes con pago anual.",
        },
        {
          name: "Vidyard",
          signup: "https://secure.vidyard.com/user/sign_up",
          why: "Pensado para ventas: vídeos personalizados para clientes con analítica de visualización.",
          plan: "Free 0 USD; planes de pago por usuario en su página de precios.",
        },
      ],
    },
    {
      job: "Avisos automáticos entre Notion y Slack",
      pick: {
        name: "Zapier",
        signup: LINKS.zapierSignup,
        why: "Plantillas Notion → Slack listas, configuración guiada y el historial de cada ejecución para depurar.",
        plan: "Free 0 USD (100 tareas/mes, zaps de 2 pasos, cada 15 min); Professional desde 19,99 USD/mes (750 tareas, varios pasos y filtros).",
      },
      reason:
        "Para un equipo pequeño que empieza, lo que importa es que el aviso funcione el primer día y que cualquiera entienda por qué ha fallado. Zapier tiene los disparadores de Notion y las acciones de Slack mejor documentados y un historial por ejecución muy claro. Make sale más barato a volumen y n8n es imbatible si alguien técnico lo mantiene, pero para dos o tres avisos el plan gratuito de Zapier basta.",
      alternatives: [
        {
          name: "Make",
          signup: "https://www.make.com/en/register",
          why: "Editor visual de escenarios con ramas y bucles; más operaciones por euro que Zapier.",
          plan: "Free 0 USD (1.000 créditos/mes); planes de pago según los créditos, en make.com/en/pricing.",
        },
        {
          name: "n8n",
          signup: "https://app.n8n.cloud/register",
          why: "Código abierto: en la nube o autoalojado gratis, sin límite de pasos por flujo.",
          plan: "Starter 20 €/mes con pago anual (2.500 ejecuciones); Community Edition autoalojada gratis.",
          deal: {
            text: "Plan Startup: 50 % de descuento en el plan Business para empresas de menos de 20 personas que cumplan sus requisitos.",
            url: "https://n8n.io/pricing/",
          },
        },
      ],
    },
  ],
  files: [
    {
      file: "ruta-norte-os-notion.zip",
      label: "Espacio de Notion importable (zip)",
      description: "Página de inicio, manual «Cómo trabajamos» y cinco bases de datos con datos del ejemplo: Tareas, Objetivos, Reuniones, Decisiones y Rituales. En Notion: Configuración → Importar → sube el zip tal cual. Después convierte Responsable en Persona y Objetivo en Relación.",
    },
    {
      file: "coste-reuniones-y-solape.xlsx",
      label: "Hoja de solape horario y coste de reuniones",
      description: "Pestañas Instrucciones, Equipo, Solape (24 h en invierno y en verano, con formato condicional), Rituales (coste y horas al mes de cada reunión), Escenarios (síncrono vs. asíncrono) y Dashboard con gráfico. Rellena solo las celdas amarillas.",
    },
    {
      file: "okr-tracker-trimestre.xlsx",
      label: "Tracker de OKR del trimestre",
      description: "3 objetivos y 8 KR del ejemplo con progreso (también para KR que bajan), ritmo esperado según la semana, estado automático, progreso ponderado por objetivo y gráfico. Se actualiza cada viernes.",
    },
    {
      file: "manual-como-trabajamos.docx",
      label: "Manual del equipo «Cómo trabajamos»",
      description: "El manual completo para adaptar: principios, husos y solape, carta de comunicación con tiempos de respuesta, reuniones, decisiones, documentación, ausencias, desconexión digital y teletrabajo (con fuentes oficiales), seguridad, altas y bajas.",
    },
    {
      file: "sop-rituales-y-automatizaciones.pdf",
      label: "Procedimiento de rituales y automatizaciones",
      description: "El calendario semanal y mensual de rituales con su formato, y la configuración paso a paso de las automatizaciones (Notion → Slack, Zapier, /remind), con los fallos típicos y cómo arreglarlos.",
    },
    {
      file: "canales-slack-y-prompts.md",
      label: "Canales de Slack, recordatorios y prompts",
      description: "La lista de canales con su descripción lista para pegar, los /remind, plantillas de mensajes (check-in, traspaso de guardia, aviso de ausencia) y los prompts para el mapa, el resumen semanal y el acta.",
    },
  ],
  tricks: [
    {
      title: "Convierte texto en relación después de importar",
      body: "El CSV entra con Responsable y Objetivo como texto. Cambia el tipo de propiedad a Relación (→ Objetivos): Notion intenta enlazar por el título de la página. Hazlo antes de editar a mano y revisa las celdas que se queden vacías: suelen ser un espacio de más o una tilde.",
    },
    {
      title: "El horario de verano te roba una hora de solape",
      body: "Europa cambia la hora el último domingo de marzo y de octubre; Colombia no tiene horario de verano y México lo eliminó en 2022 (salvo algunas zonas fronterizas). Con un equipo así, la franja común pasa de 2 horas a 1. Pon un /remind la semana antes de cada cambio para revisar la hora de la semanal.",
    },
    {
      title: "Notificación de Slack en el Notion gratuito",
      body: "Las automatizaciones de base de datos son de pago, pero la acción «Enviar notificación de Slack» se puede crear en el plan Free. Úsala para decisiones y tareas bloqueadas antes de pagar Zapier.",
    },
    {
      title: "Aprovecha la oferta de Slack en la primera semana",
      body: "El 50 % durante 3 meses en Pro solo vale si contratas en los 7 días siguientes a crear el espacio. Si vas a pagar, decide esa semana. Con 6 personas en pago mensual pasas de 49,50 € a 24,75 € al mes durante ese tiempo (sin impuestos).",
    },
    {
      title: "Ahorra tareas en el Zapier gratuito",
      body: "El Free solo hace zaps de 2 pasos y no tiene filtros. En vez de filtrar en Zapier, crea en Notion la vista «Urgentes» (Prioridad = Alta y Estado ≠ Hecho) y úsala como origen: solo gasta tarea lo que de verdad hay que avisar. Mira el consumo en Zap history el primer viernes.",
    },
    {
      title: "Programar envío y horario de notificaciones",
      body: "En Slack, la flecha junto a Enviar → «Programar para más tarde» deja el mensaje listo para la mañana de quien lo recibe. Pide a cada persona que ponga su horario en Preferencias → Notificaciones; así nadie recibe un aviso a medianoche y respetas la desconexión digital.",
    },
    {
      title: "Plantilla predeterminada y repetición para la semanal",
      body: "En la base Reuniones, la flecha junto a «Nuevo» → Nueva plantilla. Ponle la fecha «Hoy» y los asistentes, márcala como predeterminada y usa «Repetir» cada martes: el acta se crea sola y nadie empieza con la página en blanco.",
    },
    {
      title: "Archiva canales, no los borres",
      body: "Al cerrar un proyecto, archiva su canal: deja de verse en la barra lateral y no se pierde. Si tenéis más de 10 canales activos con 6 personas, sobran canales.",
    },
  ],
};
