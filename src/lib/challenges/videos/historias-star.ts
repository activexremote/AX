import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 33 · Tu banco de 12 historias STAR para cualquier pregunta de
//  comportamiento. Versión PRO (línea Remote Professional).
//
//  El caso que se construye en pantalla es INVENTADO: Noa Prats, Customer
//  Success Manager en «Tándem Software» (SaaS ficticio de rutas para
//  logística, Barcelona), que prepara entrevistas para un puesto remoto de
//  Senior CSM en «Kestrel Cloud» (empresa ficticia). Sus 12 historias, los
//  clientes que aparecen (Norvía, Farola Retail…) y todas las cifras son
//  inventadas, y son exactamente las mismas que las del kit: build.py lee
//  STORIES y QUESTIONS de este archivo (entre las marcas «json»).
//
//  Herramientas, por orden: Claude con un Proyecto (redactar y pulir),
//  la hoja banco-historias-star.xlsx (duración, diagnóstico, matriz de
//  cobertura y preguntas), Notion (el banco consultable) y Yoodli (ensayo en
//  voz alta). Nada de esto automatiza ni extrae datos de ninguna plataforma.
// ══════════════════════════════════════════════════════════

/** Las 12 competencias de la matriz, con su etiqueta en inglés. */
export const COMPETENCIES = [
  { k: "Own", es: "Responsabilidad", en: "Ownership" },
  { k: "Conf", es: "Conflicto", en: "Conflict" },
  { k: "Frac", es: "Error o fracaso", en: "Failure" },
  { k: "Infl", es: "Influencia sin autoridad", en: "Influence" },
  { k: "Amb", es: "Ambigüedad", en: "Ambiguity" },
  { k: "Rem", es: "Trabajo remoto y asíncrono", en: "Remote collaboration" },
  { k: "Cli", es: "Cliente difícil", en: "Customer focus" },
  { k: "Pres", es: "Presión y prioridades", en: "Prioritisation" },
  { k: "Dat", es: "Decisiones con datos", en: "Data-driven" },
  { k: "Lid", es: "Liderazgo y mentoría", en: "Leadership" },
  { k: "Apr", es: "Aprender rápido", en: "Learning agility" },
  { k: "Inic", es: "Iniciativa y mejora", en: "Initiative" },
] as const;

export type CompKey = (typeof COMPETENCIES)[number]["k"];

export type Story = {
  id: string;
  t: string;
  s: string;
  ta: string;
  a: string;
  r: string;
  l: string;
  /** El resultado en una línea, para la matriz y Notion. */
  m: string;
  /** 2 = historia principal para esa competencia · 1 = también sirve. */
  c: Partial<Record<CompKey, 1 | 2>>;
};

// Las 12 historias del caso inventado. JSON estricto entre las marcas: el
// build.py del kit las lee de aquí para que vídeo y archivos coincidan.
// <stories-json>
export const STORIES: Story[] = [
  {
    "id": "H01",
    "t": "Rescate de la cuenta Norvía",
    "s": "En 2024, Norvía, nuestro mayor cliente de logística, avisó de que no renovaría: 84.000 euros al año y tres meses hasta la fecha.",
    "ta": "Yo era su Customer Success Manager y mi objetivo era que renovara sin descuentos que no pudiéramos sostener.",
    "a": "Primero hablé con seis personas usuarias, no solo con quien firmaba, y descubrí que el problema no era el producto: usaban dos de las ocho funciones que pagaban. Con los datos de uso preparé un plan de 30 días con tres objetivos medibles. Organicé formaciones de 20 minutos por equipo, grabadas para el turno de noche, y negocié con producto que adelantaran una integración que pedían desde hacía un año. Cada viernes les enviaba un informe de una página con el avance y lo que tocaba la semana siguiente.",
    "r": "Renovaron a los 28 días, con una ampliación del 12 %, y pasaron de dos a seis funciones en uso.",
    "l": "Aprendí a hablar con quien usa el producto antes que con quien firma. Desde entonces hago esa ronda en todas mis cuentas grandes cada trimestre.",
    "m": "Renovación de 84.000 € con +12 % en 28 días",
    "c": { "Cli": 2, "Own": 2, "Pres": 1 }
  },
  {
    "id": "H02",
    "t": "Onboarding asíncrono en tres husos",
    "s": "En 2025 empezamos a vender en México y Chile, y nuestro onboarding eran seis videollamadas en horario de Barcelona.",
    "ta": "Me pidieron reducir el tiempo hasta que un cliente nuevo usa el producto de verdad, que era de 41 días.",
    "a": "Analicé dónde se atascaban los últimos 20 clientes y vi que casi siempre era esperando una llamada. Convertí las seis sesiones en doce vídeos cortos, una lista de tareas por semana en el portal del cliente y una sola llamada en directo, en su horario. Escribí unas preguntas frecuentes a partir de 300 tickets y las revisé con dos clientes antes de publicarlas. Para no perder el contacto, añadí avisos los días 3, 7 y 14 que me decían si alguien no había completado su semana.",
    "r": "El tiempo hasta el primer uso real bajó de 41 a 23 días y liberé unas cinco horas semanales de llamadas.",
    "l": "Aprendí que en remoto el cuello de botella suele ser la espera, no la información. Ahora diseño cada proceso pensando primero en quien está en otro huso.",
    "m": "De 41 a 23 días hasta el primer uso real",
    "c": { "Rem": 2, "Inic": 2, "Cli": 1 }
  },
  {
    "id": "H03",
    "t": "El informe con la fórmula mal copiada",
    "s": "En mi segundo año en Tándem preparé el informe trimestral de uso de Farola Retail, una cuenta de 30.000 euros al año.",
    "ta": "Con ese informe decidían cuántas licencias renovar, y prepararlo era responsabilidad mía.",
    "a": "Copié una fórmula sin revisar el rango y el informe mostraba la mitad del uso real. El cliente propuso recortar 15 licencias. Esa misma tarde, en cuanto lo vi, llamé a su responsable, le expliqué el error sin excusas y le envié el informe corregido con el cálculo paso a paso. Después escribí una lista de comprobación de cinco puntos y pedí que otra persona del equipo revisara cada informe antes de enviarlo.",
    "r": "Mantuvieron las 15 licencias y en los 14 meses siguientes no salió ni un informe con errores del equipo.",
    "l": "Aprendí que un error contado a tiempo genera más confianza que un informe perfecto. Ahora pruebo cada informe con datos de muestra antes de enviarlo.",
    "m": "15 licencias salvadas · 0 errores en 14 meses",
    "c": { "Frac": 2, "Own": 1, "Apr": 1 }
  },
  {
    "id": "H04",
    "t": "Un bug que producto no priorizaba",
    "s": "Un error de sincronización generaba unos 40 tickets al mes, y producto lo tenía en pendientes desde hacía medio año.",
    "ta": "Yo representaba a soporte en la reunión de prioridades y quería que se arreglara ese trimestre.",
    "a": "La primera vez lo planteé como una queja y el responsable de producto lo rechazó: tenía razón en que no traía datos. Así que pasé dos días etiquetando los tickets de seis meses y calculé las horas de soporte que consumían y las cuentas afectadas, que sumaban el 18 % de nuestros ingresos. Le pedí 20 minutos a solas, le enseñé los datos y le pregunté qué necesitaría para priorizarlo. Me pidió pasos para reproducirlo, y los preparé con un cliente esa misma semana.",
    "r": "Lo arreglaron en dos sprints y los tickets de ese tipo bajaron de 40 a 6 al mes.",
    "l": "Aprendí que un desacuerdo se resuelve con los datos que le importan a la otra persona. Ahora llego a cada reunión de prioridades con el coste en horas.",
    "m": "Tickets de 40 a 6 al mes en dos sprints",
    "c": { "Conf": 2, "Infl": 1, "Dat": 1 }
  },
  {
    "id": "H05",
    "t": "El traspaso de ventas sin tener mando",
    "s": "Cuando ventas cerraba un cliente, nos pasaba la información en un mensaje de Slack, y en el primer mes repetíamos preguntas que el cliente ya había contestado.",
    "ta": "No tenía autoridad sobre el equipo comercial, pero quería un traspaso que no hiciera perder tiempo al cliente.",
    "a": "En lugar de pedir un proceso nuevo, observé tres traspasos y escribí una plantilla de una página con solo siete campos, los que más preguntábamos. La probé primero con la persona que más clientes cerraba y la ajusté con sus comentarios. Después presenté en la reunión de ventas los dos casos en que la plantilla había ahorrado una llamada al cliente, y la integré en el CRM para que rellenarla costara dos minutos. Cada viernes daba las gracias en el canal a quien la había usado.",
    "r": "En seis semanas la usaban cuatro de las cinco personas del equipo comercial y dejamos de repetir llamadas de descubrimiento.",
    "l": "Aprendí que para influir sin autoridad hay que hacer que lo nuevo sea más fácil que lo viejo. Ahora pruebo cualquier cambio con una persona antes de proponerlo a todo un equipo.",
    "m": "4 de 5 comerciales la adoptaron en 6 semanas",
    "c": { "Infl": 2, "Inic": 1, "Rem": 1 }
  },
  {
    "id": "H06",
    "t": "Tres renovaciones en la misma semana",
    "s": "En marzo de 2025 coincidieron tres renovaciones de cuentas grandes en la misma semana, justo cuando una persona del equipo estaba de baja.",
    "ta": "Tenía que asegurar las tres sin dejar sin atención al resto de mi cartera, unas 35 cuentas.",
    "a": "El lunes puntué cada renovación por importe, riesgo y fecha límite, y vi que solo una tenía riesgo real. Le dediqué las mañanas a esa cuenta y preparé para las otras dos una propuesta estándar que podía enviar en una hora. A mi responsable le pedí por escrito dos cosas concretas: aplazar una formación interna y que otra persona cubriera mis tickets durante tres días. Avisé a mis 35 cuentas de que esa semana respondería en 24 horas en lugar de en 4, y lo cumplí.",
    "r": "Se firmaron las tres renovaciones, 160.000 euros en total, y no hubo ni una queja por el tiempo de respuesta.",
    "l": "Aprendí que priorizar es decidir qué no haces y decirlo pronto. Desde entonces reviso las renovaciones con 90 días de antelación para que no se acumulen.",
    "m": "3 de 3 renovaciones · 160.000 € · 0 quejas",
    "c": { "Pres": 2, "Cli": 1, "Own": 1 }
  },
  {
    "id": "H07",
    "t": "El panel de salud de clientes",
    "s": "En Tándem nos enterábamos de que un cliente estaba descontento cuando ya había decidido irse.",
    "ta": "Me propuse detectar el riesgo con al menos dos meses de margen, aunque nadie me lo había pedido.",
    "a": "Crucé en una hoja de cálculo tres señales que ya teníamos: uso semanal, tickets abiertos y si la persona que nos contrató seguía en la empresa. Probé distintos pesos con los 12 clientes que habíamos perdido el año anterior hasta que el panel habría avisado de 10 de ellos. Lo automaticé para que se actualizara cada lunes y escribí una guía de una página con qué hacer en cada color. Lo presenté al equipo con los dos clientes que ya estaba marcando en rojo.",
    "r": "En su primer trimestre señaló seis cuentas en riesgo; recuperamos cinco y la pérdida trimestral de clientes del equipo bajó del 3,1 % al 1,9 %.",
    "l": "Aprendí a validar una métrica con el pasado antes de usarla para el futuro. Ahora no lanzo un indicador sin comprobar qué habría dicho el año anterior.",
    "m": "6 cuentas en riesgo detectadas, 5 recuperadas",
    "c": { "Dat": 2, "Inic": 1 }
  },
  {
    "id": "H08",
    "t": "Mentoría de una incorporación en remoto",
    "s": "En 2025 llegó al equipo una persona desde Valencia que no conocía el sector logístico, y todo el equipo trabajaba en remoto.",
    "ta": "Me encargaron su mentoría durante los tres primeros meses, con un objetivo: que llevara su propia cartera en el tercero.",
    "a": "Preparé un plan de 30, 60 y 90 días que empezaba con tres cuentas pequeñas. La primera semana hacíamos 15 minutos diarios por vídeo y después, dos veces por semana. Grababa en vídeo cómo resolvía casos reales y me enviaba sus propias respuestas para revisarlas por escrito antes de mandarlas. Cuando tuvo su primer problema serio con un cliente, en lugar de resolverlo yo, le ayudé a preparar la llamada y la dirigió sin mí.",
    "r": "En el día 75 ya llevaba 18 cuentas, y su satisfacción de clientes fue la más alta del equipo ese trimestre.",
    "l": "Aprendí que en remoto hay que hacer visible el trabajo para poder enseñarlo. Ahora grabo mis casos difíciles para cualquier persona que se incorpora.",
    "m": "18 cuentas propias en el día 75",
    "c": { "Lid": 2, "Rem": 1 }
  },
  {
    "id": "H09",
    "t": "SQL en tres semanas",
    "s": "Para preparar las revisiones trimestrales dependía del equipo de datos, que tardaba una semana en darme cada informe.",
    "ta": "Quería preparar mis propios informes y me puse un plazo de tres semanas para aprender el SQL necesario.",
    "a": "Reservé 45 minutos cada mañana antes de las reuniones. Hice un curso gratuito los primeros días y, desde la segunda semana, practiqué solo con preguntas reales de mis clientes. Pedí a una persona del equipo de datos 30 minutos semanales para revisar mis consultas, y guardé cada consulta que funcionaba en un documento compartido con comentarios. Al final de la tercera semana preparé el informe de mi cuenta más grande y lo validé con las cifras de su propio equipo.",
    "r": "Desde entonces preparo cada informe en unas dos horas en lugar de esperar una semana, y el documento ya tiene 40 consultas que usa todo el equipo.",
    "l": "Aprendí que aprendo más rápido con problemas reales que con ejercicios. Ahora, cuando necesito una habilidad nueva, empiezo por el problema que tengo esa semana.",
    "m": "Informes en 2 horas en lugar de 1 semana",
    "c": { "Apr": 2, "Dat": 1 }
  },
  {
    "id": "H10",
    "t": "La llamada con el cliente furioso",
    "s": "Un lunes me llamó, muy enfadada, la persona responsable de operaciones de un cliente: una ruta mal calculada había retrasado 60 entregas.",
    "ta": "Tenía que calmar la situación, entender qué había pasado y evitar que escalara a su dirección.",
    "a": "La dejé hablar sin interrumpir y le resumí lo que había entendido para comprobarlo. No le prometí nada que no supiera, pero le di una hora concreta para la siguiente llamada: las 13:00. En esa hora reuní a soporte y a producto, vimos que una actualización de mapas había fallado en su región y preparé tres opciones con su coste. A las 13:00 la llamé con la causa, la solución temporal y la fecha del arreglo definitivo, y se lo envié todo por escrito.",
    "r": "Aceptó la solución temporal esa tarde, el arreglo llegó en cuatro días y renovó ese año sin pedir compensación.",
    "l": "Aprendí que, con alguien enfadado, una hora concreta calma más que una disculpa larga. Ahora doy siempre una hora de respuesta en la primera llamada.",
    "m": "Arreglo en 4 días y renovación sin compensación",
    "c": { "Cli": 1, "Conf": 1, "Pres": 1 }
  },
  {
    "id": "H11",
    "t": "Abrir Portugal sin manual",
    "s": "A finales de 2024 la empresa decidió vender en Portugal y me pidió llevar los primeros clientes, sin playbook ni nadie que hubiera trabajado allí.",
    "ta": "Mi objetivo era tener los primeros clientes activos en un trimestre y dejar un proceso que otras personas pudieran seguir.",
    "a": "Como no había información, escribí cinco hipótesis sobre qué sería distinto, como el idioma del soporte o la forma de facturar, y decidí cómo comprobar cada una en dos semanas. Hablé con seis empresas potenciales antes de cambiar nada. Dos hipótesis eran falsas y las descarté; para las otras tres adapté la documentación y el horario de soporte. Cada dos semanas enviaba a dirección una nota de una página con lo aprendido y la siguiente decisión. Cuando llegaron dos personas nuevas al mercado, les formé con ese playbook.",
    "r": "En el primer trimestre activamos nueve clientes, y el playbook lo siguen usando las dos personas que llegaron después.",
    "l": "Aprendí que la ambigüedad se reduce con hipótesis explícitas y plazos cortos. Ahora empiezo cualquier proyecto nuevo con una lista de lo que no sé.",
    "m": "9 clientes activos en el primer trimestre",
    "c": { "Amb": 2, "Lid": 1, "Apr": 1, "Own": 1 }
  },
  {
    "id": "H12",
    "t": "La migración del viernes",
    "s": "En 2025 recomendé hacer la migración de datos de un cliente un viernes por la tarde, para no molestar a su equipo.",
    "ta": "Era mi proyecto: lo había planificado y había asegurado al cliente que no notarían nada.",
    "a": "La migración falló y su equipo no pudo planificar rutas durante seis horas. En 40 minutos avisé al cliente de lo que pasaba y de cuándo le daría la siguiente noticia. Coordiné por escrito la vuelta atrás con dos personas de ingeniería en otro país, mientras actualizaba al cliente cada hora. El lunes escribí el análisis del error: la causa fue mi decisión de no hacer una prueba completa por falta de tiempo. Propuse dos reglas: ninguna migración en viernes y siempre una prueba con una copia de sus datos.",
    "r": "El cliente siguió con nosotros y las 11 migraciones siguientes salieron sin incidencias.",
    "l": "Aprendí que ahorrar tiempo en una prueba sale caro. Ahora defiendo la prueba completa aunque retrase la fecha.",
    "m": "11 migraciones seguidas sin incidencias",
    "c": { "Frac": 2, "Amb": 1, "Rem": 1 }
  }
];
// </stories-json>

export type Question = { es: string; en: string; c: CompKey; f: string };

// Las 30 preguntas de comportamiento más habituales, con su competencia y la
// repregunta típica. Mismo JSON estricto que STORIES (lo lee build.py).
// <questions-json>
export const QUESTIONS: Question[] = [
  { "es": "Cuéntame una vez que asumiste un problema que no era tuyo.", "en": "Tell me about a time you took ownership of a problem that wasn't yours.", "c": "Own", "f": "¿Por qué no lo dejaste a quien le tocaba?" },
  { "es": "Háblame de un proyecto cuyo resultado dependía de ti.", "en": "Tell me about a project whose outcome you were accountable for.", "c": "Own", "f": "¿Qué habría pasado si no lo hubieras hecho?" },
  { "es": "¿Qué logro profesional te enorgullece más?", "en": "What professional achievement are you most proud of?", "c": "Own", "f": "¿Qué parte fue exactamente tuya?" },
  { "es": "Cuéntame un desacuerdo con alguien de tu equipo y cómo lo resolviste.", "en": "Tell me about a time you disagreed with a colleague. How did you resolve it?", "c": "Conf", "f": "¿Qué cediste tú?" },
  { "es": "Háblame de una vez que tuviste que dar feedback difícil.", "en": "Tell me about a time you had to give difficult feedback.", "c": "Conf", "f": "¿Cómo reaccionó y qué hiciste después?" },
  { "es": "¿Alguna vez te opusiste a una decisión de tu responsable?", "en": "Tell me about a time you pushed back on your manager.", "c": "Conf", "f": "¿Y si no te hubiera dado la razón?" },
  { "es": "Cuéntame un error importante que cometiste.", "en": "Tell me about a significant mistake you made.", "c": "Frac", "f": "¿Cómo sabes que no se ha repetido?" },
  { "es": "Háblame de un proyecto que fracasó. ¿Qué aprendiste?", "en": "Tell me about a project that failed. What did you learn?", "c": "Frac", "f": "¿Qué harías distinto hoy?" },
  { "es": "Cuéntame una vez que no llegaste a un plazo.", "en": "Tell me about a time you missed a deadline.", "c": "Frac", "f": "¿Cuándo avisaste y a quién?" },
  { "es": "Cuéntame cómo convenciste a alguien sobre quien no tenías autoridad.", "en": "Tell me about a time you influenced someone without formal authority.", "c": "Infl", "f": "¿Qué objeción te costó más?" },
  { "es": "Háblame de una idea tuya que adoptaron otros equipos.", "en": "Tell me about an idea of yours that other teams adopted.", "c": "Infl", "f": "¿Quién se resistió y por qué?" },
  { "es": "Cuéntame una vez que avanzaste sin tener toda la información.", "en": "Tell me about a time you moved forward without all the information.", "c": "Amb", "f": "¿Qué riesgo asumiste y cómo lo limitaste?" },
  { "es": "Háblame de un objetivo poco definido y cómo lo concretaste.", "en": "Tell me about a vague goal and how you made it concrete.", "c": "Amb", "f": "¿Cómo supiste que ibas por buen camino?" },
  { "es": "Dame un ejemplo de colaboración con personas en otros husos horarios.", "en": "Give me an example of collaborating across time zones.", "c": "Rem", "f": "¿Qué hiciste por escrito y qué en directo?" },
  { "es": "Cuéntame una decisión que impulsaste por escrito, sin reuniones.", "en": "Tell me about a decision you drove asynchronously, in writing.", "c": "Rem", "f": "¿Cómo estructuraste el documento?" },
  { "es": "Háblame de una vez que mantuviste alineado a un equipo remoto.", "en": "Tell me about a time you kept a remote team aligned.", "c": "Rem", "f": "¿Cómo detectabas que alguien se descolgaba?" },
  { "es": "Cuéntame tu cliente más difícil.", "en": "Tell me about your most difficult customer.", "c": "Cli", "f": "¿Qué querías decirle y no dijiste?" },
  { "es": "Háblame de una vez que superaste lo que esperaba un cliente.", "en": "Tell me about a time you went above and beyond for a customer.", "c": "Cli", "f": "¿Cómo lo mediste?" },
  { "es": "Cuéntame cuando tuviste que decirle que no a un cliente.", "en": "Tell me about a time you had to say no to a customer.", "c": "Cli", "f": "¿Qué le ofreciste a cambio?" },
  { "es": "Cuéntame una semana con más trabajo del que podías hacer. ¿Cómo priorizaste?", "en": "Tell me about a time you had more work than you could handle. How did you prioritise?", "c": "Pres", "f": "¿Qué dejaste sin hacer?" },
  { "es": "Háblame de una vez que trabajaste con un plazo muy ajustado.", "en": "Tell me about a time you worked under a tight deadline.", "c": "Pres", "f": "¿Qué sacrificaste de la calidad, si algo?" },
  { "es": "Cuéntame cuando cambiaron tus prioridades de repente.", "en": "Tell me about a time your priorities changed suddenly.", "c": "Pres", "f": "¿A quién avisaste del cambio?" },
  { "es": "Cuéntame una decisión que tomaste con datos.", "en": "Tell me about a decision you made using data.", "c": "Dat", "f": "¿Qué dato faltaba y cómo lo suplías?" },
  { "es": "Háblame de una vez que los datos contradecían la opinión general.", "en": "Tell me about a time the data contradicted the general opinion.", "c": "Dat", "f": "¿Cómo convenciste a quien no creía los datos?" },
  { "es": "Cuéntame una vez que ayudaste a crecer a otra persona.", "en": "Tell me about a time you helped someone grow.", "c": "Lid", "f": "¿Qué hizo esa persona sin ti al final?" },
  { "es": "Háblame de una vez que lideraste sin ser responsable del equipo.", "en": "Tell me about a time you led without being the manager.", "c": "Lid", "f": "¿Por qué te siguieron?" },
  { "es": "Cuéntame algo que tuviste que aprender muy rápido.", "en": "Tell me about something you had to learn very quickly.", "c": "Apr", "f": "¿Cómo supiste que ya era suficiente?" },
  { "es": "Háblame de una crítica que recibiste y qué cambiaste.", "en": "Tell me about feedback you received and what you changed.", "c": "Apr", "f": "¿Te pareció justa en ese momento?" },
  { "es": "Cuéntame un proceso que mejoraste por iniciativa propia.", "en": "Tell me about a process you improved on your own initiative.", "c": "Inic", "f": "¿Quién te dio permiso?" },
  { "es": "Háblame de una vez que fuiste más allá de tu puesto.", "en": "Tell me about a time you went beyond your role.", "c": "Inic", "f": "¿Qué dejaste de hacer para tener tiempo?" }
];
// </questions-json>

/** Las dos historias del ejemplo que se trabajan en pantalla. */
export const NORVIA = STORIES[0];
export const FAROLA = STORIES[2];

/** Ritmo de lectura de ejemplo de la hoja (Supuestos!C5). Cronométrate y pon el tuyo. */
export const WPM = 140;

export function words(s: string): number {
  const x = s.trim();
  return x ? x.split(/\s+/).length : 0;
}
export function storyWords(st: Story): number {
  return words(st.s) + words(st.ta) + words(st.a) + words(st.r) + words(st.l);
}
export function storySeconds(st: Story): number {
  return Math.round((storyWords(st) / WPM) * 60);
}
export function mmss(sec: number): string {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

/** El borrador de la historia de Farola, antes de pulir (lo que sale en «tensar»). */
export const FAROLA_DRAFT_WORDS = 392;

export const GMAIL_SEARCH = `to:me ("gracias" OR "thank you" OR "great job" OR "buen trabajo") -category:promotions older_than:3m`;
export const SLACK_SEARCH = `"gracias" to:@tu-nombre during:2025`;

export const PROJECT_INSTRUCTIONS = `Actúas como coach de entrevistas de comportamiento para puestos remotos en empresas internacionales. Escribes en español de España (o en inglés si te lo pido), tuteando, con frases cortas y sin emojis.

QUIÉN SOY
- Puesto al que aspiro: [Senior Customer Success Manager, remoto, EMEA]
- Experiencia: [6 años en SaaS B2B; ahora CSM en Tándem Software; antes soporte en Rías Logística]
- Lo que quiero que se note: [responsabilidad, trabajo asíncrono, decisiones con datos]

FORMATO DE CADA HISTORIA: STAR-L
- S (Situación) y T (Tarea): juntas, como mucho el 30 % de las palabras. Una frase de contexto con un dato de escala.
- A (Acción): al menos el 45 %. En primera persona del singular («hablé», «preparé»), con 3–5 pasos concretos y una decisión que yo tomé.
- R (Resultado): con un número. Si no lo tengo, un proxy honesto (tiempo, volumen, antes/después, alcance) marcado con «≈» y cómo lo estimé.
- L (Aprendizaje): qué aprendí y qué hago distinto desde entonces.

REGLAS
1. Nunca inventes hechos, cifras ni personas. Si falta algo, escríbelo entre [CORCHETES] y pregúntamelo.
2. Entre 140 y 280 palabras (de 1 a 2 minutos en voz alta). Cuenta las palabras y ponlo al final: (S+T x % · A x % · total x palabras).
3. Cambia cada «nosotros» de la Acción por lo que hice yo. Si no lo sé, pregúntamelo.
4. Nada de «soy perfeccionista», «apasionado/a», «sinergias» ni frases de manual.
5. Empieza con un titular de una línea que diga el resultado.
6. Cuando te pase una pregunta de entrevista, dime qué historia de mi banco encaja mejor y qué ángulo de la Acción subrayar.`;

export const PROMPT_MINE = `Te paso mi CV y mis notas sueltas. Quiero encontrar 20 momentos con los que construir historias.
Hazme preguntas de una en una (máximo 15), por estas fuentes: evaluaciones de desempeño, mensajes de agradecimiento, proyectos con fecha límite, errores, desacuerdos, cosas que aprendí deprisa, personas a las que ayudé y procesos que cambié.
Cuando acabes, dame una tabla: Momento · Año · Qué hice yo · Resultado (con número o [FALTA]) · Competencias que podría demostrar.

[PEGA AQUÍ TU CV Y TUS NOTAS]`;

export const PROMPT_DRAFT = `Momento: [pega la fila de tu inventario]
Detalles que recuerdo: [quién, cuándo, qué estaba en juego, qué hice paso a paso, cómo acabó]
Escribe la historia en STAR-L siguiendo las instrucciones del proyecto.
Después, escribe 3 preguntas que me haría una persona entrevistadora para comprobar que la historia es mía, con la respuesta que yo debería tener preparada.`;

export const PROMPT_TIGHTEN = `Esta historia dura [segundos] y la hoja dice: [diagnóstico].
Recórtala a un máximo de [palabras objetivo] palabras sin perder ningún hecho ni número:
- S+T en dos frases como máximo.
- La Acción en primera persona, con verbos concretos.
- Quita adjetivos, rodeos y todo lo que no cambie el final.
Devuélvela con el recuento por partes y una lista de lo que quitaste.

[PEGA LA HISTORIA]`;

export const PROMPT_QUANTIFY = `El resultado de esta historia no tiene número: [pega el Resultado].
No inventes nada. Hazme hasta 5 preguntas para encontrar un dato real o un proxy honesto: tiempo ahorrado, volumen (tickets, clientes, personas), antes y después, frecuencia, dinero en juego, alcance (equipos, países) o un ranking.
Con mis respuestas, propón 3 formas de escribir el resultado. Si es una estimación, empieza por «≈» y añade cómo la calculé en una frase.`;

export const PROMPT_ANGLE = `Historia: [pega la historia]
Me van a preguntar por [competencia, p. ej. «influencia sin autoridad»].
Reescribe solo el titular y la Acción para que esa competencia sea lo central, sin cambiar los hechos. Mantén la misma Situación, el mismo Resultado y el total por debajo de 280 palabras.`;

export const PROMPT_FOLLOWUP = `Actúa como entrevistador/a de [empresa] para el puesto [puesto]. Te voy a contar una historia.
Cuando acabe, hazme 3 repreguntas incómodas de una en una («¿qué hiciste tú exactamente?», «¿qué alternativa descartaste?», «¿cómo sabes que funcionó?», «¿qué harías distinto?»).
Al final, puntúa la historia de 1 a 4 en: claridad, protagonismo (yo), resultado medible y aprendizaje, con una frase de mejora para cada criterio.`;

export const PROMPT_ENGLISH = `Translate this STAR-L story into natural spoken English for a remote job interview (B2–C1 level, short sentences, no idioms I might stumble on).
Keep every fact and number. Start with a one-line headline. Mark with / where I should pause for breath.
Then give me the 5 words I'm most likely to mispronounce, with a simple pronunciation hint.

[PASTE THE STORY]`;

export const STAR_TEMPLATE = `Titular (una línea con el resultado):
S · Situación (1–2 frases, con un dato de escala):
T · Tarea (qué te tocaba a ti):
A · Acción (3–5 pasos en primera persona, con una decisión tuya):
R · Resultado (con número o «≈» y cómo lo estimaste):
L · Aprendizaje (qué haces distinto desde entonces):
Competencias (principal = 2 · también sirve = 1):
Repreguntas que me pueden hacer (3):`;

const compEs = (k: string) => COMPETENCIES.find((c) => c.k === k)?.es ?? k;
const compsOf = (s: Story, v: 1 | 2) =>
  Object.entries(s.c)
    .filter(([, x]) => x === v)
    .map(([k]) => compEs(k))
    .join(", ");

export const STAR_TEMPLATE_DOC = `# Banco de historias STAR-L (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Noa Prats, CSM en «Tándem Software» (empresa ficticia). Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: banco-historias-star.xlsx, guia-historias-star.docx, prompts-historias-star.md,
30-preguntas-comportamiento.csv, notion-banco-historias.csv y chuleta-ensayo-12-historias.png.

## 1. La fórmula STAR-L y la regla de los 2 minutos
- S + T: como mucho un 30 % de las palabras. A: al menos un 45 %. R con número. L: qué haces distinto desde entonces.
- De 140 a 280 palabras: entre 1 y 2 minutos a un ritmo de unas ${WPM} palabras por minuto (cronométrate y pon tu ritmo en la hoja).
- Empieza por un titular con el resultado. Termina ofreciendo profundizar: «Si quieres, te cuento cómo lo medí».

## 2. Plantilla de una historia
${STAR_TEMPLATE}

## 3. Ejemplo (inventado): ${NORVIA.t}
Titular: ${NORVIA.m}.
S · ${NORVIA.s}
T · ${NORVIA.ta}
A · ${NORVIA.a}
R · ${NORVIA.r}
L · ${NORVIA.l}

## 4. Las 12 competencias de la matriz
${COMPETENCIES.map((c) => `- ${c.es} (${c.en})`).join("\n")}

Regla de cobertura: cada competencia necesita una historia principal (2) y al menos otra que sirva (1). Una sola historia = «Débil»: si te preguntan dos veces por lo mismo, te quedas sin respuesta.

## 5. Mi banco (12 filas)
| # | Título | Resultado | Duración | Principal para | También sirve para |
|---|---|---|---|---|---|
${STORIES.map((s) => `| ${s.id} | ${s.t} | ${s.m} | ${mmss(storySeconds(s))} | ${compsOf(s, 2)} | ${compsOf(s, 1)} |`).join("\n")}

## 6. Buscar momentos olvidados
- Gmail: ${GMAIL_SEARCH}
- Slack: ${SLACK_SEARCH}
- Tus evaluaciones de desempeño, tus OKR y tu calendario de hace 12 meses.

## 7. Cuantificar sin inventar
Tiempo (horas, días), volumen (tickets, clientes, personas), antes → después, frecuencia, dinero en juego, alcance (equipos, países) o ranking («la primera de 5 propuestas»). Si estimas, «≈» y una frase con el cálculo.

## Prompts
### Instrucciones del proyecto de Claude
${PROJECT_INSTRUCTIONS}

### 1 · Encontrar 20 momentos
${PROMPT_MINE}

### 2 · Primer borrador STAR-L
${PROMPT_DRAFT}

### 3 · Recortar a 2 minutos
${PROMPT_TIGHTEN}

### 4 · Cuantificar sin números
${PROMPT_QUANTIFY}

### 5 · Otro ángulo para otra competencia
${PROMPT_ANGLE}

### 6 · Repreguntas y puntuación
${PROMPT_FOLLOWUP}

### 7 · En inglés para la entrevista
${PROMPT_ENGLISH}
`;

export const VIDEO: VideoScript = {
  slug: "historias-star",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy construyes tu banco de doce historias para responder a cualquier pregunta de comportamiento."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Doce historias escritas en STAR-L, cada una con un resultado medible."],
        [5500, "Una matriz que te dice qué competencias tienes cubiertas y dónde tienes un hueco."],
        [11000, "Las treinta preguntas más habituales, cada una con su historia principal y otra de reserva."],
        [16500, "Y cada historia ensayada en voz alta en menos de dos minutos."],
      ],
    },
    {
      id: "por-que",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "¿Por qué historias? Porque «cuéntame una vez que…» no busca opiniones: busca pruebas."],
        [5500, "En una entrevista estructurada, quien te entrevista tiene una ficha con competencias y una escala."],
        [11000, "Solo puede puntuar lo que dices que hiciste: qué pasó, qué hiciste tú y qué salió."],
        [16500, "Una respuesta como «soy de trabajar en equipo» no da nada que puntuar. Una historia, sí."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas."],
        [4000, "Para redactar y pulir: Claude, ChatGPT o Gemini."],
        [8000, "Gana Claude: un Proyecto guarda tus reglas y tu CV, también gratis, y escribe un español muy natural."],
        [14500, "Para el banco: Notion, Google Docs o Sheets. Notion, porque filtras por competencia en un clic."],
        [20000, "Y para ensayar en voz alta: Yoodli, frente a Interview Warmup o Big Interview."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Enlaces y cuentas. Abre estas cuatro pestañas."],
        [3500, "Claude, con tu cuenta gratuita: te deja hasta cinco proyectos."],
        [7500, "Notion, gratis. Si estudias en una universidad, el plan Plus te sale gratis con el correo de tu centro."],
        [13500, "Yoodli trae cinco sesiones gratis. Y Gmail o Slack, para buscar tus historias."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Seis archivos."],
        [3500, "La hoja: mide cada historia, diagnostica qué falla y calcula tu cobertura."],
        [8500, "La guía en Word, los prompts del proyecto y las treinta preguntas en español y en inglés."],
        [14000, "El CSV para Notion y una chuleta para ensayar sin leer."],
      ],
    },
    {
      id: "inventario",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "inventario",
      captions: [
        [0, "Las historias ya las tienes: están en tu correo. Empieza por un inventario de momentos."],
        [5500, "En Gmail, busca los agradecimientos que te han enviado en los últimos años."],
        [11000, "En Slack, lo mismo: «gracias», dirigido a ti, durante el año pasado."],
        [16500, "Suma tus evaluaciones de desempeño, tus objetivos y tu calendario de hace un año."],
        [22000, "Apunta veinte momentos en bruto, sin pulir. Te toca."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "star-l",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "La fórmula es STAR, con una L al final: situación, tarea, acción, resultado y aprendizaje."],
        [6000, "El reparto importa más que las letras. Situación y tarea, como mucho un treinta por ciento."],
        [12000, "La acción, al menos la mitad: es lo único que demuestra lo que harías en su empresa."],
        [17500, "El resultado, con un número. Y el aprendizaje, con lo que haces distinto desde entonces."],
        [22500, "En dos minutos, eso son unos treinta segundos de contexto y un minuto de acción."],
      ],
    },
    {
      id: "claude-proyecto",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ahora preparamos a Claude. Proyectos, crear proyecto: Banco STAR."],
        [5000, "En las instrucciones pegamos las del kit: quién eres, el formato STAR-L y seis reglas."],
        [11000, "La primera: no inventar nada. Lo que falte, entre corchetes."],
        [15500, "Subimos el CV y el inventario como conocimiento del proyecto."],
        [20000, "Así cada chat ya sabe quién eres y cómo quieres las historias."],
      ],
    },
    {
      id: "borrador",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "borradores",
      captions: [
        [0, "Primer borrador. Nuestro caso inventado: Noa Prats, Customer Success en un SaaS de logística."],
        [6000, "Pegamos el prompt con un momento: el cliente Norvía avisó de que no renovaría."],
        [11500, "Claude escribe la historia con titular, las cinco partes y el recuento de palabras."],
        [17500, "Y añade tres repreguntas que te harán para comprobar que la historia es tuya."],
        [22500, "Te toca: escribe tus primeros borradores. Seis hoy, el resto esta semana."],
      ],
    },
    {
      id: "cuantificar",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "¿Y si no tienes números? Casi siempre los tienes, pero no en euros."],
        [5000, "Tiempo, volumen, antes y después, frecuencia, alcance o un ranking."],
        [10500, "En la pestaña Cuantificar, la calculadora: tres horas por semana, cuatro personas, cuarenta y seis semanas."],
        [17000, "Unas quinientas cincuenta horas al año. Si es una estimación, dilo con «aproximadamente» y cómo la calculaste."],
        [22500, "Nunca inventes una cifra: te la van a repreguntar."],
      ],
    },
    {
      id: "tensar",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "pulir",
      captions: [
        [0, "Ahora medimos. Pestaña Historias: pegas cada parte en su columna."],
        [5500, "La hoja cuenta las palabras y calcula la duración a tu ritmo de lectura."],
        [10500, "El borrador de la historia del informe dura dos minutos cuarenta y ocho. Diagnóstico: recorta."],
        [16500, "Pedimos a Claude que la recorte sin perder hechos, y cambiamos cada «nosotros» por lo que hiciste tú."],
        [22500, "Poco más de un minuto. Diagnóstico: lista. Te toca: pule las tuyas hasta que digan «Lista»."],
      ],
    },
    {
      id: "escucha",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Así suena una historia terminada. Titular primero: renovación de ochenta y cuatro mil euros."],
        [5500, "Situación y tarea en dos frases. Ni una más."],
        [10000, "La acción, con verbos en primera persona: hablé, descubrí, preparé, negocié."],
        [17000, "El resultado con números, y el aprendizaje con lo que hace distinto desde entonces."],
        [22000, "Menos de dos minutos. Y cierra ofreciendo más: «Si quieres, te cuento cómo lo medí»."],
      ],
    },
    {
      id: "matriz",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, la pieza que casi nadie prepara: la matriz. Historias en filas, competencias en columnas."],
        [6000, "Un dos si es tu historia principal para esa competencia. Un uno si también sirve."],
        [11500, "Abajo, la hoja cuenta cuántas historias tienes por competencia y te da el estado."],
        [17000, "Con diez historias, Noa tiene un hueco: ambigüedad. Y dos débiles: error y liderazgo."],
        [22000, "Débil significa una sola historia. Si te lo preguntan dos veces, te quedas sin respuesta."],
      ],
    },
    {
      id: "huecos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "matriz",
      captions: [
        [0, "Los huecos se llenan con historias nuevas, no estirando las que tienes."],
        [5000, "Noa añade dos: abrir Portugal sin manual, y una migración que salió mal un viernes."],
        [11000, "La de Portugal cubre ambigüedad y refuerza liderazgo. La migración, un error de verdad."],
        [16500, "Doce de doce competencias cubiertas. Y la historia más versátil sirve para cuatro."],
        [21500, "Te toca: rellena tu matriz y llena tus huecos."],
      ],
    },
    {
      id: "preguntas",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pestaña Preguntas: las treinta más habituales, en español y en inglés."],
        [5500, "Cada una tiene su competencia. La hoja busca en la matriz tu historia principal y la de reserva."],
        [12000, "«Cuéntame un error importante»: la del informe. Y de reserva, la migración del viernes."],
        [17500, "Si cambias un número en la matriz, la tabla entera se recalcula."],
        [21500, "Y la columna de repreguntas te dice qué te van a preguntar después."],
      ],
    },
    {
      id: "notion",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "notion",
      captions: [
        [0, "La hoja es para construir. Para consultar, Notion. Importar, CSV, y subimos el archivo del kit."],
        [6500, "Notion crea una base de datos con una fila por historia."],
        [11000, "Cambiamos la propiedad Competencias a selección múltiple: Notion separa cada etiqueta por las comas."],
        [17000, "Creamos una vista por competencia y filtramos: error o fracaso. Dos historias."],
        [21500, "Antes de cada entrevista, abres la vista y repasas. Te toca: importa la tuya."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "ensayo",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "ensayo",
      captions: [
        [0, "Una historia escrita no es una historia ensayada. Hay que decirla en voz alta."],
        [5000, "En Yoodli, practicas una entrevista y te devuelve ritmo, muletillas y duración."],
        [11000, "Usa las cinco sesiones gratis en tus cinco preguntas más probables."],
        [16000, "Para el resto, basta con la grabadora del móvil y un cronómetro."],
        [20500, "Ensaya con la chuleta: tres palabras por historia, nunca el texto. Te toca."],
      ],
    },
    {
      id: "repreguntas",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Lo que separa una buena historia de una aprendida son las repreguntas."],
        [4500, "¿Qué hiciste tú exactamente? ¿Qué alternativa descartaste?"],
        [9500, "¿Cómo sabes que funcionó? ¿Qué harías distinto hoy?"],
        [14500, "Prepara tres detalles de reserva por historia: una herramienta, una fecha, una objeción."],
        [19500, "Y pide a Claude que te repregunte y te puntúe de uno a cuatro."],
      ],
    },
    {
      id: "remoto",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Si el puesto es remoto, añade lo que una empresa distribuida necesita comprobar."],
        [5000, "Que escribes con claridad, que decides sin esperar a una reunión y que trabajas entre husos."],
        [11000, "Ten al menos dos historias de trabajo asíncrono, con lo que hiciste por escrito."],
        [16000, "Y lee la página de valores de la empresa: añade sus valores como columnas en tu matriz."],
        [20500, "Muchas preguntan exactamente por ellos."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que descartan candidaturas, y su arreglo."],
        [3500, "Hablar en plural. Arreglo: di qué hiciste tú, aunque fuera un trabajo de equipo."],
        [8500, "El falso fracaso: «soy perfeccionista». Arreglo: un error real, lo que cambiaste y la prueba."],
        [14000, "Tres minutos de contexto. Arreglo: dos frases y a la acción."],
        [19000, "Y el final sin resultado. Arreglo: un número, o una estimación honesta."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Doce historias en la hoja, todas con diagnóstico «Lista»."],
        [5000, "La matriz con las doce competencias cubiertas."],
        [9000, "Las treinta preguntas con historia principal y de reserva."],
        [13000, "Notion con tus vistas, y al menos cinco historias ensayadas en voz alta."],
        [17500, "Te toca: repasa la lista y agenda tus ensayos."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tienes una historia preparada para cualquier pregunta de comportamiento."],
        [5500, "Te llevas la hoja, la guía, los prompts, las treinta preguntas, el CSV y la chuleta."],
        [11000, "Siguiente challenge: gana la prueba de trabajo y la entrevista asíncrona en vídeo."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "inventario",
      title: "Haz el inventario de 20 momentos",
      minutes: 5,
      steps: [
        "Gmail › barra de búsqueda: pega la búsqueda de abajo. Abre los resultados de tus últimos 2–3 años y anota cada momento que te agradecían.",
        "Slack › Buscar: \"gracias\" to:@tu-nombre during:2025 (cambia el año y repite con \"thanks\").",
        "Repasa tus evaluaciones de desempeño, tus objetivos (OKR) y tu calendario de hace 12 meses: busca proyectos con fecha, crisis y errores.",
        "Abre banco-historias-star.xlsx › pestaña Inventario y apunta 20 momentos (columnas B–G). Marca «Sí» en «¿Al banco?» en los 12 mejores.",
      ],
      copy: { label: "Copiar búsqueda de Gmail", text: GMAIL_SEARCH },
    },
    {
      id: "borradores",
      title: "Monta el proyecto de Claude y escribe tus borradores",
      minutes: 7,
      steps: [
        "claude.ai › Proyectos › Crear proyecto › nombre «Banco STAR» › Instrucciones del proyecto: pega el texto de abajo con tus datos.",
        "Conocimiento del proyecto: sube tu CV y tu inventario de momentos.",
        "En un chat del proyecto, pega el prompt 2 de prompts-historias-star.md con tu primer momento. Revisa los [CORCHETES] y contesta.",
        "Repite con tus seis mejores momentos. Pega cada historia por partes (S, T, A, R, L) en las columnas C–G de la pestaña Historias.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "pulir",
      title: "Cuantifica y recorta hasta que digan «Lista»",
      minutes: 5,
      steps: [
        "Pestaña Supuestos: lee en voz alta una historia con cronómetro, calcula tu ritmo (palabras ÷ minutos) y ponlo en C5.",
        "Pestaña Historias › columna U (Diagnóstico): empieza por la que diga «Recorta» o «Falta un número».",
        "Sin número: usa la pestaña Cuantificar y el prompt 4. Si estimas, escribe «≈» y cómo lo calculaste.",
        "Demasiado larga o con poca acción: pega el prompt de abajo en el proyecto. Cambia cada «nosotros» de la Acción por lo que hiciste tú.",
      ],
      copy: { label: "Copiar prompt para recortar", text: PROMPT_TIGHTEN },
    },
    {
      id: "matriz",
      title: "Rellena la matriz y llena tus huecos",
      minutes: 4,
      steps: [
        "Pestaña Matriz: en cada fila, un 2 en la competencia para la que esa historia es la mejor y un 1 donde también sirve. Máximo dos «2» por historia.",
        "Mira la fila Estado: «HUECO» (ninguna historia) primero, «Débil» (una sola) después.",
        "Para cada hueco, vuelve a tu inventario y escribe una historia nueva. No estires una que ya tienes.",
        "Si la empresa publica sus valores, escríbelos en lugar de las competencias de la fila 4 y repite.",
      ],
      copy: { label: "Copiar prompt de otro ángulo", text: PROMPT_ANGLE },
    },
    {
      id: "notion",
      title: "Importa tu banco en Notion",
      minutes: 4,
      steps: [
        "Edita notion-banco-historias.csv con tus historias y guárdalo como CSV UTF-8.",
        "notion.com › barra lateral › Importar › CSV › elige el archivo. Notion crea una base de datos con una fila por historia.",
        "Propiedad «Competencias» › Editar propiedad › Tipo › Selección múltiple: cada valor separado por comas pasa a ser una etiqueta.",
        "Añadir vista › Tabla › Filtro › Competencias contiene «Error o fracaso». Repite con las competencias del puesto.",
        "Revisa en la pestaña Preguntas de la hoja qué historia principal y de reserva tiene cada pregunta.",
      ],
    },
    {
      id: "ensayo",
      title: "Ensaya en voz alta tus 5 historias clave",
      minutes: 4,
      steps: [
        "Elige en 30-preguntas-comportamiento.csv las 5 preguntas más probables para tu puesto.",
        "app.yoodli.ai › practica una entrevista con esas preguntas (las sesiones gratis son 5: úsalas en estas). Sin Yoodli: graba con el móvil y cronometra.",
        "Usa chuleta-ensayo-12-historias.png: tres palabras por historia. No leas el texto.",
        "Objetivo: entre 1:00 y 2:00, sin muletillas al empezar, y un número en el resultado.",
      ],
      copy: { label: "Copiar prompt de repreguntas", text: PROMPT_FOLLOWUP },
    },
    {
      id: "lanza",
      title: "Revisa y agenda tus ensayos",
      minutes: 2,
      steps: [
        "Hoja: 12 historias con «Lista», la matriz con 12 de 12 competencias cubiertas y las 30 preguntas con historia principal.",
        "Pon en tu calendario 15 minutos, tres días por semana, para ensayar dos historias en voz alta.",
        "Antes de cada entrevista: añade los valores de la empresa a la matriz y repasa su vista en Notion.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Banco de historias STAR-L + prompts",
  template: STAR_TEMPLATE_DOC,
  filename: "banco-historias-star-l.md",
  checklist: [
    { key: "inventario", label: "Inventario de momentos", detail: "Sacados de agradecimientos (Gmail y Slack), evaluaciones, objetivos y calendario; elegidos los 12 mejores." },
    { key: "proyecto", label: "Proyecto de Claude", detail: "Instrucciones con el formato STAR-L y las 6 reglas, y tu CV e inventario como conocimiento." },
    { key: "star", label: "12 historias STAR-L", detail: "Titular con el resultado, S+T ≤ 30 %, Acción ≥ 45 % en primera persona y un aprendizaje con lo que haces distinto." },
    { key: "numero", label: "Resultado medible", detail: "Cada Resultado con un número real o una estimación marcada con «≈» y cómo la calculaste." },
    { key: "duracion", label: "Regla de los 2 minutos", detail: "Entre 140 y 280 palabras a tu ritmo: el Diagnóstico de la hoja dice «Lista» en las 12." },
    { key: "matriz", label: "Matriz de cobertura", detail: "Las 12 competencias con estado «Cubierta»: una historia principal y al menos otra de reserva." },
    { key: "preguntas", label: "30 preguntas mapeadas", detail: "Cada pregunta, en español y en inglés, con historia principal, de reserva y repregunta preparada." },
    { key: "notion", label: "Banco en Notion", detail: "Base de datos importada, Competencias como selección múltiple y una vista por competencia del puesto." },
    { key: "ensayo", label: "5 historias ensayadas", detail: "En voz alta, con la chuleta y cronómetro, entre 1 y 2 minutos, y con 3 detalles de reserva para las repreguntas." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "12 historias STAR-L con resultado medible, una matriz sin huecos y las 30 preguntas habituales asignadas.",
  template: "Hoja con duración, diagnóstico, matriz de cobertura y preguntas; guía, prompts, 30 preguntas ES/EN, CSV para Notion y chuleta.",
  checklist: "Inventario, proyecto de IA, 12 historias, números, 2 minutos, matriz, preguntas, Notion y ensayo.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Redactar, cuantificar y recortar las historias",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Los Proyectos guardan tus instrucciones, tu CV y tu inventario para todos los chats; redacta en español y en inglés con naturalidad.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Aquí lo decisivo es que cada historia salga con tus reglas (STAR-L, primera persona, sin inventar) y conociendo tu CV sin volver a pegarlo: un Proyecto de Claude lo hace en el plan gratuito y su español suena hablado, no traducido. ChatGPT también tiene Proyectos gratis y sirve igual de bien; Gemini es cómodo si todo tu material está en Google Docs.",
      alternatives: [
        {
          name: "ChatGPT",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos en el plan gratuito; el modo de voz sirve para ensayar.",
          plan: "Gratis. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs y Gmail; los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Guardar el banco y consultarlo por competencia",
      pick: {
        name: "Notion",
        signup: "https://www.notion.com/signup",
        why: "Importa el CSV como base de datos, convierte las competencias en etiquetas y te deja una vista filtrada por competencia para repasar antes de cada entrevista.",
        plan: "Free: 0 €. Plus: 9,50 €/miembro/mes (hasta un 20 % menos con pago anual).",
        deal: { text: "Plan Education (Plus) gratis para estudiantes y docentes con correo de una universidad acreditada: Ajustes › Mejorar plan › plan educativo gratis.", url: "https://www.notion.com/product/notion-for-education" },
      },
      reason: "Para consultar el banco en cinco minutos antes de una llamada, una base de datos con selección múltiple y vistas filtradas gana a un documento largo. Google Docs es perfecto para escribir y compartir una historia; Sheets abre la hoja del kit con todas sus fórmulas, pero filtrar por varias competencias a la vez es más incómodo.",
      alternatives: [
        {
          name: "Google Docs",
          signup: "https://docs.new",
          why: "Una historia por página con la plantilla del kit; fácil de compartir con quien te ayude a ensayar.",
          plan: "Gratis con una cuenta de Google.",
        },
        {
          name: "Google Sheets",
          signup: "https://sheets.new",
          why: "Abre banco-historias-star.xlsx con duración, diagnóstico, matriz y preguntas funcionando.",
          plan: "Gratis con una cuenta de Google.",
        },
      ],
    },
    {
      job: "Ensayar en voz alta y medir ritmo y duración",
      pick: {
        name: "Yoodli",
        signup: "https://app.yoodli.ai/",
        why: "Simula entrevistas y te devuelve duración, ritmo y muletillas; en Pro también analiza grabaciones que subes.",
        plan: "Starter gratis: 5 sesiones en total. Pro: 8 $/mes con pago anual (10 roleplays a la semana). Advanced: 20 $/mes anual.",
      },
      reason: "Lo que hay que medir al ensayar es duración, ritmo y muletillas, y Yoodli lo hace con entrevistas simuladas: con las 5 sesiones gratis cubres tus 5 preguntas más probables. Interview Warmup de Google es gratis y transcribe tus respuestas, pero en inglés; Big Interview tiene un temario de vídeo muy completo, sin plan gratuito.",
      alternatives: [
        {
          name: "Google Interview Warmup",
          signup: "https://grow.google/interview-warmup",
          why: "Gratis: preguntas de entrevista, respuesta por voz o escrita, transcripción y las palabras que más repites. En inglés.",
          plan: "Gratis. La disponibilidad puede variar según el país.",
        },
        {
          name: "Big Interview",
          signup: "https://www.biginterview.com/",
          why: "Curso de entrevistas en vídeo y práctica grabada con preguntas por sector.",
          plan: "Interview BootCamp 39 $/mes; Accelerator 99 $ por 3 meses; Pro 299 $ de por vida. Garantía de devolución de 30 días.",
        },
      ],
    },
  ],
  files: [
    { file: "banco-historias-star.xlsx", label: "Banco de historias (Excel / Google Sheets)", description: "Siete pestañas: Instrucciones, Supuestos (tu ritmo y los límites), Inventario (20 momentos), Historias (12 de ejemplo con palabras, duración, % de contexto y de acción, y diagnóstico), Matriz de cobertura 12 × 12 con huecos y débiles, Preguntas (30 con historia principal y de reserva calculadas) y Cuantificar (calculadora de proxies). Rellena lo amarillo." },
    { file: "guia-historias-star.docx", label: "Guía STAR-L", description: "La fórmula y el reparto de palabras, la regla de los 2 minutos, cómo minar tus historias, cuantificar sin inventar, la matriz, las repreguntas, historias para puestos remotos, los errores que descartan y una plantilla de una página por historia." },
    { file: "prompts-historias-star.md", label: "Instrucciones y prompts del proyecto", description: "Cómo montar el proyecto de Claude, las instrucciones con las 6 reglas y 7 prompts: inventario, borrador, recorte, cuantificar, otro ángulo, repreguntas con puntuación e inglés." },
    { file: "30-preguntas-comportamiento.csv", label: "Las 30 preguntas de comportamiento", description: "Cada pregunta en español y en inglés, su competencia, qué evalúa, la historia del ejemplo y la repregunta típica. Ábrelo en Sheets, Excel o Notion." },
    { file: "notion-banco-historias.csv", label: "CSV para importar en Notion", description: "Las 12 historias del ejemplo con titular, competencias separadas por comas, resultado, duración y estado. Importar › CSV en Notion y convierte Competencias en selección múltiple." },
    { file: "chuleta-ensayo-12-historias.png", label: "Chuleta de ensayo", description: "Una imagen con las 12 historias, tres palabras clave y la duración de cada una, para ensayar sin leer el texto. Imprímela o tenla en el móvil." },
  ],
  tricks: [
    { title: "Mina tus historias en el correo", body: `En Gmail, ${GMAIL_SEARCH} saca los agradecimientos que te han enviado; en Slack, ${SLACK_SEARCH}. Cada agradecimiento es un momento con testigo y casi siempre con un resultado.` },
    { title: "El reparto 30 / 45 / resto", body: "Situación y tarea, como mucho el 30 % de las palabras; la Acción, al menos el 45 %. La hoja lo calcula por columnas y te avisa con «Mucho contexto» o «Poca acción»: es el fallo más común en historias de dos minutos." },
    { title: "Una competencia con una sola historia está débil", body: "La fila Estado de la matriz marca «Débil» cuando solo tienes una historia. En una entrevista larga, o en dos rondas, te preguntan dos veces por lo mismo con otras palabras: necesitas una principal y una de reserva." },
    { title: "Titular primero, detalle después", body: "Empieza con una frase que diga el resultado («Es la historia de cómo salvé una renovación de 84.000 € en 28 días») y cierra con «Si quieres, te cuento cómo lo medí». Quien te entrevista sabe adónde vas y elige dónde profundizar." },
    { title: "Cuantifica con proxies honestos", body: "Si no hay euros, hay tiempo (de 41 a 23 días), volumen (de 40 a 6 tickets), alcance (3 países), frecuencia o ranking. Si es una estimación, «≈» y el cálculo en una frase: 3 h/semana × 4 personas × 46 semanas ≈ 550 horas al año." },
    { title: "Prepara la capa 2 de cada historia", body: "Las repreguntas («¿qué hiciste tú exactamente?», «¿qué alternativa descartaste?», «¿qué harías distinto?») distinguen una historia vivida de una aprendida. Ten tres detalles de reserva por historia: una herramienta, una fecha, una objeción." },
    { title: "Usa los valores públicos de la empresa", body: "Muchas empresas publican sus valores o principios de liderazgo y preguntan por ellos en la entrevista. Escríbelos en lugar de las competencias de la matriz y verás en un minuto qué historia usar para cada valor." },
    { title: "Un error de verdad, con prueba", body: "En la pregunta de fracaso, «soy perfeccionista» descarta. Elige un error tuyo con consecuencias, dedícale un tercio de la historia y dos tercios a lo que cambiaste, y termina con la prueba de que no se ha repetido (las 11 migraciones siguientes sin incidencias)." },
  ],
};
