import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 40 · Tus primeros 90 días en remoto: plan 30-60-90, visibilidad
//  y comunicación asíncrona. Versión PRO (Remote Professional).
//
//  Caso de EJEMPLO, inventado: Sam Ortega, analista de producto, empieza el
//  lunes 11 de enero de 2027 en «Fjord Analytics» (empresa ficticia,
//  remote-first, con el equipo repartido entre Ámsterdam, Madrid, Lisboa y
//  Bangalore). Sus compañeros también son inventados: los mismos nombres y
//  cifras que en los descargables (scripts/challenges/primeros-90-dias/
//  build.py).
//
//  Herramientas, por orden: Notion (plan, mapa de stakeholders, manual e
//  impact log), Claude (borradores de updates dentro de la política de IA de
//  la empresa), Slack (estado, horario y envío programado) y Loom (demos).
//  Precios publicados por cada herramienta y comprobados el 4-12-2026.
// ══════════════════════════════════════════════════════════

export const CASO = {
  nombre: "Sam Ortega",
  rol: "Analista de producto",
  empresa: "Fjord Analytics",
  manager: "Ingrid Holm",
  inicio: "11/01/2027",
  d30: "05/02/2027",
  d60: "05/03/2027",
  d90: "09/04/2027",
};

/** El equipo de Sam (inventado). infl / int: influencia e interés de 1 a 5. */
export const STAKEHOLDERS = [
  { n: "Ingrid Holm", r: "Head of Product · tu manager", c: "Ámsterdam", utc: 1, infl: 5, int: 5, cad: "1:1 semanal (martes)", ini: "IH", col: "#7c3aed" },
  { n: "Lucía Paredes", r: "VP Product", c: "Lisboa", utc: 0, infl: 5, int: 4, cad: "Skip-level mensual", ini: "LP", col: "#0e7490" },
  { n: "Ben Carter", r: "Sales Lead", c: "Londres", utc: 0, infl: 4, int: 2, cad: "Update mensual por Slack", ini: "BC", col: "#b45309" },
  { n: "Tomás Reyes", r: "Customer Success Lead", c: "Madrid", utc: 1, infl: 3, int: 5, cad: "Quincenal 30 min", ini: "TR", col: "#15803d" },
  { n: "Priya Nair", r: "Data Engineer", c: "Bangalore", utc: 5.5, infl: 3, int: 4, cad: "Semanal 20 min (09:00 CET)", ini: "PN", col: "#be185d" },
  { n: "Jonas Berg", r: "Product Designer", c: "Ámsterdam", utc: 1, infl: 2, int: 4, cad: "Canal #onboarding-squad", ini: "JB", col: "#2563eb" },
  { n: "Aiko Mori", r: "Engineering Manager", c: "Ámsterdam", utc: 1, infl: 4, int: 3, cad: "Quincenal 30 min", ini: "AM", col: "#4d7c0f" },
  { n: "Marc Soler", r: "Analista de datos (buddy)", c: "Madrid", utc: 1, infl: 2, int: 3, cad: "Café virtual semanal", ini: "MS", col: "#6d28d9" },
] as const;

export function cuadrante(infl: number, int: number): string {
  if (infl >= 4 && int >= 4) return "Gestionar de cerca";
  if (infl >= 4) return "Mantener satisfecho";
  if (int >= 4) return "Mantener informado";
  return "Seguir de lejos";
}

export const PLAN = [
  {
    fase: "Días 1–30",
    k: "Aprender",
    fin: "05/02/2027",
    obj: [
      "10 conversaciones de escucha con las 3 preguntas",
      "Mapa de métricas de activación documentado",
      "Manual de mí publicado y update semanal cada viernes",
    ],
    win: "Victoria rápida: una única definición de «cuenta activada»",
  },
  {
    fase: "Días 31–60",
    k: "Contribuir",
    fin: "05/03/2027",
    obj: [
      "Análisis de abandono en el onboarding con 3 recomendaciones",
      "Demo de 4 minutos en Loom para el equipo",
      "2 objetivos medibles acordados con Ingrid",
    ],
    win: "Entregable propio, con fecha y con dueño",
  },
  {
    fase: "Días 61–90",
    k: "Liderar",
    fin: "09/04/2027",
    obj: [
      "Experimento A/B del onboarding lanzado con producto",
      "Panel semanal de activación que usan otros equipos",
      "Revisión de 90 días con el impact log",
    ],
    win: "Algo que el equipo usa sin pedírtelo",
  },
] as const;

export const UPDATE_FORMAT = `Update semanal · [tu nombre] · semana [n] ([fechas])

Hecho
• [resultado, no actividad: «X listo, sirve para Y»]
• [máximo 3 puntos]

Siguiente
• [lo que harás la semana que viene, con día si lo tiene]

Bloqueos
• [qué te frena y desde cuándo; «ninguno» también vale]

Pido
• @[persona]: [qué necesitas] antes del [día]`;

export const UPDATE_EJEMPLO = `Update semanal · Sam · semana 2 (18–22 ene)

Hecho
• 7 de 10 conversaciones de escucha. Resumen en Notion: los 3 dolores que más se repiten.
• Mapa de métricas de activación: 14 métricas, 3 con definición distinta en Producto y en CS.

Siguiente
• Cerrar las conversaciones con Ben y Aiko.
• Jueves: propuesta de una única definición de «cuenta activada».

Bloqueos
• Sin acceso de lectura al warehouse de producción (ticket DATA-412, desde el lunes).

Pido
• @Priya: acceso de lectura antes del miércoles.
• @Ingrid: 15 min el jueves para validar la definición.`;

export const CLAUDE_INSTRUCCIONES = `Eres mi editor de updates semanales en el trabajo. Escribes en español de España (o en inglés si te lo pido), con frases cortas, sin emojis y sin adornos.

CONTEXTO
- Soy [rol] en [empresa]. Mi manager es [nombre]. Mis prioridades de este trimestre: [1], [2], [3].
- Formato fijo: Hecho / Siguiente / Bloqueos / Pido. Máximo 150 palabras.

REGLAS
1. «Hecho» habla de resultados, no de actividad. Si sólo te doy actividad, pregúntame qué resultado tuvo.
2. Nunca inventes cifras, nombres ni logros. Si falta un dato, escribe [CORCHETES].
3. Cada «Pido» lleva persona, qué y antes de cuándo.
4. Si un bloqueo dura más de 5 días laborables, súbelo al principio.
5. Al final, dime en una línea qué punto debería ir también a mi impact log.
6. No incluyas datos de clientes, datos personales ni nada marcado como confidencial: si los veo en mis notas, avísame.`;

export const PROMPT_UPDATE = `Aquí van mis notas sueltas de la semana [n]. Conviértelas en mi update con el formato del proyecto:

[pega tus notas: tareas, reuniones, mensajes, lo que te frenó]

Después, dame una versión de 2 líneas para el canal del equipo.`;

export const MANUAL_TEMPLATE = `Manual de mí · [tu nombre] · [rol]

Horario y huso: [ciudad, UTC+x]. Trabajo de [hora] a [hora]. Foco sin reuniones: [franja].
Cómo prefiero que me escribas: [Slack en hilo para lo rápido · email para externos · llamada sólo si es urgente].
Lo urgente: [cómo me lo marcas y en cuánto respondo].
Cómo trabajo mejor: [por escrito, con contexto, con fecha].
Feedback: [cómo me gusta recibirlo y darlo].
Lo que valoro: [3 cosas].
Mis puntos ciegos: [1–2, con lo que hago para compensarlos].
Lo que aún no sé (pregúntame sin miedo / ayúdame con): [tema].
Algo sobre mí: [una frase].`;

export const MANUAL_EJEMPLO = `Manual de mí · Sam Ortega · Analista de producto

Horario y huso: Madrid, UTC+1. Trabajo de 9:00 a 17:30. Foco sin reuniones: 9:00–11:00.
Cómo prefiero que me escribas: Slack, en hilo, con el contexto en el primer mensaje. Email para gente de fuera.
Lo urgente: mención + «urgente» en el primer mensaje. Respondo en menos de 1 hora en mi horario.
Cómo trabajo mejor: con la pregunta de negocio escrita antes del análisis.
Feedback: directo y en privado, mejor por escrito para poder pensarlo.
Lo que valoro: definiciones claras, decisiones por escrito, que me digan «no sé».
Mis puntos ciegos: me cuesta pedir ayuda pronto; me pongo un límite de 2 horas atascado antes de preguntar.
Lo que aún no sé: el modelo de precios y el ciclo de ventas de Fjord.
Algo sobre mí: corro los domingos y me encantan los mapas antiguos.`;

export const PREGUNTAS_1A1 = `Primer 1:1 con tu manager (30 min)
1. ¿Qué tendría que haber conseguido el día 90 para que digas que ha sido un buen fichaje?
2. ¿Cuáles son las 3 prioridades del equipo este trimestre, en orden?
3. ¿Qué decisiones puedo tomar sin preguntarte y cuáles no?
4. ¿Cómo prefieres que te cuente avances: update escrito, 1:1, canal?
5. ¿Qué ha salido mal antes con personas nuevas en este puesto?

Conversaciones de escucha (20 min cada una)
1. ¿Qué tendría que conseguir en 90 días para que te ayude de verdad?
2. ¿Qué es lo que nadie me va a contar y debería saber?
3. ¿Con quién más debería hablar?`;

export const IMPACT_COLUMNS = "Fecha · Qué hice · Resultado (antes → después) · Quién se benefició · Evidencia (enlace) · Competencia · ¿Lo sabe tu manager?";

export const IMPACT_FORMULA = `prop("Qué hice") + " → " + prop("Resultado") + " (" + prop("Quién se benefició") + ")"`;

export const PLAN_TEMPLATE = `# Mis primeros 90 días en remoto (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: Sam Ortega, analista de producto en la empresa ficticia Fjord Analytics. Inicio: ${CASO.inicio}.
Archivos: plan-30-60-90-remoto.xlsx, plantilla-notion-primeros-90-dias.md, impact-log-notion.csv, stakeholders-notion.csv, manual-de-mi.docx y updates-asincronos-y-prompts.md.

## 1. Primer 1:1 y conversaciones de escucha
${PREGUNTAS_1A1}

## 2. Plan 30-60-90
${PLAN.map((p) => `### ${p.fase} · ${p.k} (hasta el ${p.fin})\n${p.obj.map((o) => `- [ ] ${o}`).join("\n")}\n- ${p.win}`).join("\n\n")}

## 3. Mapa de stakeholders (influencia × interés, de 1 a 5)
| Persona | Rol | Ciudad | Influencia | Interés | Cuadrante | Cadencia |
|---|---|---|---|---|---|---|
${STAKEHOLDERS.map((s) => `| ${s.n} | ${s.r} | ${s.c} | ${s.infl} | ${s.int} | ${cuadrante(s.infl, s.int)} | ${s.cad} |`).join("\n")}

## 4. Manual de mí
${MANUAL_TEMPLATE}

Ejemplo:
${MANUAL_EJEMPLO}

## 5. Update semanal asíncrono (viernes, antes de las 15:00 de tu equipo)
${UPDATE_FORMAT}

Ejemplo:
${UPDATE_EJEMPLO}

## 6. Normas de Slack
- Estado con caducidad: «Foco hasta las 11:00» · «En una llamada» · «Fuera hasta el lunes».
- Horario de notificaciones = tu horario. Tu hora local se ve en tu perfil.
- Programa los mensajes para que lleguen en el horario de quien los recibe.
- Un tema, un hilo. El primer mensaje lleva todo el contexto: nada de «¿tienes un momento?».

## 7. Demo en Loom (≤ 5 minutos)
Resultado (15 s) → contexto (30 s) → demo (2–3 min) → qué decides o qué pido (30 s). Comparte el enlace con un resumen de 3 líneas encima.

## 8. Impact log
Columnas: ${IMPACT_COLUMNS}.
Fórmula de Notion para la línea de la evaluación: ${IMPACT_FORMULA}

## 9. Política de IA
- Usa sólo la herramienta y la cuenta que aprueba tu empresa.
- Nada de datos de clientes, datos personales ni documentos confidenciales en una cuenta personal.
- Tú revisas y firmas cada texto. Si la política lo pide, indica que lo redactaste con ayuda de IA.

## Instrucciones del proyecto de Claude
${CLAUDE_INSTRUCCIONES}

## Prompt semanal
${PROMPT_UPDATE}
`;

export const VIDEO: VideoScript = {
  slug: "primeros-90-dias",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy montas tus primeros noventa días en remoto: un plan, tu forma de comunicar y un sistema para que tu trabajo se vea."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un plan 30-60-90 con objetivos y fechas, acordado con tu manager."],
        [5500, "Un mapa de las personas que importan, con la cadencia para cada una."],
        [10500, "Tu primer update semanal, enviado: hecho, siguiente, bloqueos y lo que pides."],
        [16000, "Y un impact log que, en tu primera evaluación, escribe la mitad por ti."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Cuatro trabajos y la mejor herramienta para cada uno."],
        [4500, "Para el plan y el impact log: Notion, frente a Google Docs o Confluence."],
        [10000, "Para redactar los updates: Claude, frente a ChatGPT o Gemini. Siempre dentro de la política de IA de tu empresa."],
        [16000, "Para hablar: Slack, si es lo que usa tu empresa. Teams o Google Chat funcionan igual."],
        [20500, "Y para las demos: Loom, frente a Vidyard o la grabación de pantalla de tu ordenador."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 18000,
      captions: [
        [0, "Nuestro caso es inventado: Sam Ortega, analista de producto en Fjord Analytics."],
        [5000, "Empieza el lunes once de enero de 2027. En remoto, desde Madrid."],
        [9500, "Su equipo está repartido en cuatro ciudades y tres husos horarios."],
        [14000, "Nadie le ve trabajar. Lo que no escriba, no existe."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Abre cuatro pestañas."],
        [3000, "Notion, con tu cuenta gratuita. Si tienes email de universidad, el plan Plus es gratis."],
        [8000, "Claude, o la herramienta de IA que apruebe tu empresa. Primero, lee su política."],
        [12500, "Slack, el espacio de tu empresa. Y Loom: el plan gratuito permite vídeos de cinco minutos."],
        [17000, "Cinco minutos es justo lo que debe durar una demo."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "El kit tiene seis archivos."],
        [3500, "La hoja del plan: fases con fechas, stakeholders, updates e impact log con su panel."],
        [9000, "La plantilla de Notion y dos CSV para crear las bases de datos en un minuto."],
        [13500, "Tu manual de mí, en Word, y la guía de updates con los prompts de Claude."],
      ],
    },
    {
      id: "notion-plantilla",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Montamos el espacio. En Notion, Importar, Markdown: la plantilla del kit."],
        [5000, "Sale la página «Mis primeros 90 días», con sus cinco secciones."],
        [10000, "Ahora, Importar, CSV: el impact log y los stakeholders se convierten en bases de datos."],
        [15500, "Cambiamos la columna Competencia a selección y Fecha a fecha."],
        [20000, "Todo en un sitio, y con un enlace que puedes compartir con tu manager."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "primer-1a1",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "El plan no se escribe solo: sale de tu primer uno a uno con tu manager."],
        [4500, "Cinco preguntas. La primera es la que más importa."],
        [8500, "¿Qué tendría que haber conseguido el día noventa para que digas que ha sido un buen fichaje?"],
        [15000, "Y la tercera te ahorra meses: ¿qué decisiones puedo tomar sin preguntarte?"],
        [20000, "Apunta las respuestas literales. Son tu contrato de noventa días."],
      ],
    },
    {
      id: "plan-fases",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Con esas respuestas, el plan tiene tres fases."],
        [4000, "Del uno al treinta, aprender: diez conversaciones, el mapa de métricas y tu primer update."],
        [10000, "Del treinta y uno al sesenta, contribuir: un análisis propio con tres recomendaciones."],
        [15500, "Del sesenta y uno al noventa, liderar: un experimento lanzado que el equipo usa."],
        [21000, "Y en cada fase, una victoria rápida. La de Sam: una única definición de cuenta activada."],
      ],
    },
    {
      id: "plan-hoja",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "plan",
      captions: [
        [0, "En la hoja, pestaña Plan. Pones la fecha de inicio y se calculan los hitos."],
        [5000, "Fin de la semana cuatro, ocho y trece: cinco de febrero, cinco de marzo y nueve de abril."],
        [11000, "Cada objetivo con su estado. El porcentaje de la fase sube solo."],
        [16500, "Truco: comparte el plan con tu manager antes del día diez y pídele que lo corrija."],
        [21500, "Te toca: haz tus cinco preguntas y escribe tu plan."],
      ],
    },
    {
      id: "stakeholders",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "No todos los compañeros pesan igual. Pestaña Stakeholders."],
        [4500, "Para cada persona, influencia e interés de uno a cinco. La hoja la coloca en su cuadrante."],
        [10000, "Ingrid y Lucía, gestionar de cerca. Ben, mantener satisfecho."],
        [15000, "Tomás, Priya y Jonas, mantener informados."],
        [19500, "Y para cada una, una cadencia: uno a uno semanal, quincenal, o un mensaje al mes."],
      ],
    },
    {
      id: "escucha",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "stakeholders",
      captions: [
        [0, "En las primeras dos semanas, diez conversaciones de escucha de veinte minutos."],
        [5000, "Tres preguntas. ¿Qué tendría que conseguir para ayudarte de verdad?"],
        [10000, "¿Qué es lo que nadie me va a contar y debería saber? ¿Con quién más debería hablar?"],
        [15500, "Mira los husos: con Priya en Bangalore, la reunión es a las nueve, hora de Madrid."],
        [20000, "Te toca: haz tu mapa y agenda tus conversaciones."],
      ],
    },
    {
      id: "manual",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "manual",
      captions: [
        [0, "En remoto nadie sabe cómo trabajas. Escríbelo: tu manual de mí."],
        [5000, "Horario y huso, y tu franja de foco sin reuniones."],
        [9500, "Cómo prefieres que te escriban, y qué es urgente para ti."],
        [14500, "Cómo te gusta el feedback, tus puntos ciegos y lo que aún no sabes."],
        [20000, "Una página. Lo enlazas en tu perfil de Slack y en el canal del equipo."],
        [24000, "Te toca: escribe el tuyo con la plantilla."],
      ],
    },
    {
      id: "update-formato",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La pieza que más visibilidad da: el update semanal asíncrono."],
        [4500, "Cuatro bloques: hecho, siguiente, bloqueos y pido."],
        [9000, "En hecho, resultados, no actividad. No «he tenido reuniones»: «mapa de métricas listo»."],
        [15000, "Cada pido con nombre, qué y fecha. Así se resuelve sin una reunión."],
        [19500, "Máximo ciento cincuenta palabras. Los viernes, antes de las tres de tu equipo."],
      ],
    },
    {
      id: "update-claude",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "update",
      captions: [
        [0, "Para escribirlo en cinco minutos: un proyecto en Claude."],
        [4500, "Antes de nada, la política de IA de tu empresa: qué herramienta y qué datos puedes usar."],
        [10000, "Instrucciones del kit: el formato, que no invente cifras y que te avise si pegas datos confidenciales."],
        [16000, "Pegas tus notas sueltas de la semana. Sale el borrador, y una línea para tu impact log."],
        [22000, "Lo revisas, lo firmas tú. Te toca: monta el proyecto y escribe tu primer update."],
      ],
    },
    {
      id: "slack-normas",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Ahora, Slack. Cuatro normas para que el asíncrono funcione."],
        [4000, "Un tema, un hilo. Y el primer mensaje con todo el contexto: nada de «¿tienes un momento?»."],
        [10000, "Programa los mensajes para que lleguen en el horario de quien los recibe."],
        [15500, "Y el update, en el canal del equipo, no por privado: que lo vea quien tiene que verlo."],
      ],
    },
    {
      id: "slack-estado",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "slack",
      captions: [
        [0, "Tres ajustes en tu perfil."],
        [3500, "Estado: «Foco hasta las once», con borrado automático. Tu equipo sabe cuándo responderás."],
        [9500, "Preferencias, Notificaciones: horario de notificaciones igual a tu jornada."],
        [14500, "Y el update: la flecha junto a Enviar, Programar mensaje, viernes a las dos y media."],
        [19500, "Te toca: configura los tres y programa tu update."],
      ],
    },
    {
      id: "loom-guion",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Una demo en vídeo vale más que una reunión de treinta minutos. Con guion."],
        [4000, "Quince segundos: el resultado. Treinta: el contexto."],
        [9000, "Dos o tres minutos de demo. Y treinta segundos: qué decides tú o qué pido yo."],
        [14500, "Menos de cinco minutos: cabe en el plan gratuito de Loom, y la gente lo ve entero."],
      ],
    },
    {
      id: "loom-graba",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "loom",
      captions: [
        [0, "Grabamos. Pantalla y cámara, la pestaña del panel de activación."],
        [5000, "Cuatro minutos y diez segundos. Recortamos el principio."],
        [10000, "Título con lo que se decide: «Demo: definición de cuenta activada · 4 min»."],
        [15500, "Y el truco: escribe el resumen en tres líneas encima del enlace. Mucha gente no le dará al play."],
        [21000, "Te toca: graba tu primera demo, aunque sea de tu plan."],
      ],
    },
    {
      id: "impacto",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "impacto",
      captions: [
        [0, "Lo último del taller, y lo que más se agradece en la primera evaluación: el impact log."],
        [5000, "Una fila por logro: qué hiciste, el resultado antes y después, quién se benefició y la prueba."],
        [11000, "Y una competencia, para que la evaluación se escriba sola por bloques."],
        [16000, "Una fórmula de Notion junta todo en una frase lista para pegar."],
        [21000, "Diez minutos cada viernes, justo después del update. Te toca: apunta tus tres primeras filas."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "ritmo",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "Todo esto funciona si tiene ritmo."],
        [3500, "Lunes: tres prioridades de la semana, en el canal."],
        [7500, "Cada día: estado al empezar y al terminar."],
        [11500, "Viernes: update e impact log. Veinte minutos."],
        [15500, "Y una vez al mes, treinta minutos con tu manager para revisar el plan 30-60-90."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3500, "Trabajar en silencio esperando que se note. Arreglo: el update de cada viernes."],
        [8500, "Contar actividad. Arreglo: resultados, con un antes y un después."],
        [13500, "Pegar datos de clientes en tu cuenta personal de IA. Arreglo: la herramienta aprobada y tu revisión."],
        [19500, "Y acordarte de tus logros el día de la evaluación. Arreglo: el impact log."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Tu plan 30-60-90, con fechas y compartido con tu manager."],
        [5000, "Tu mapa con las conversaciones de escucha en el calendario."],
        [9500, "Tu manual enlazado y tu update programado para el viernes."],
        [14000, "Tu primera demo y las tres primeras filas de tu impact log."],
        [19000, "Te toca: repasa la lista de comprobación."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: plan, personas, comunicación asíncrona y un registro de tu impacto."],
        [5500, "Te llevas la hoja del plan, la plantilla de Notion, los CSV, tu manual y los prompts."],
        [11000, "Siguiente paso: vuelve al catálogo y elige tu próximo challenge."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "plan",
      title: "Monta tu espacio y escribe tu plan 30-60-90",
      minutes: 6,
      steps: [
        "Notion › Configuración › Importar › Texto y Markdown: sube plantilla-notion-primeros-90-dias.md.",
        "Importar › CSV: sube impact-log-notion.csv y stakeholders-notion.csv dentro de la página.",
        "Abre plan-30-60-90-remoto.xlsx › pestaña Plan: escribe tu fecha de inicio en C4 y tus objetivos por fase.",
        "Prepara tu primer 1:1 con las 5 preguntas de abajo y escribe las respuestas literales en la página.",
        "Comparte el plan con tu manager antes del día 10 y pídele que lo corrija.",
      ],
      copy: { label: "Copiar preguntas del 1:1 y de escucha", text: PREGUNTAS_1A1 },
    },
    {
      id: "stakeholders",
      title: "Haz tu mapa y agenda tus conversaciones",
      minutes: 4,
      steps: [
        "Pestaña Stakeholders: hasta 10 personas con rol, ciudad, huso, influencia e interés (1–5).",
        "La hoja calcula el cuadrante y la hora de Madrid que les cae bien. Elige la cadencia de cada una.",
        "Agenda 20 minutos con cada persona en las 2 primeras semanas, en su horario.",
        "Después de cada conversación, apunta en Notion las 3 respuestas y a quién te recomendó.",
      ],
    },
    {
      id: "manual",
      title: "Escribe tu manual de mí",
      minutes: 4,
      steps: [
        "Abre manual-de-mi.docx (o copia la plantilla de abajo en una página de Notion).",
        "Rellena horario y huso, foco, cómo escribirte, urgente, feedback, puntos ciegos y lo que aún no sabes.",
        "Una página como máximo. Publícala y enlázala en el canal del equipo; si tu espacio de Slack tiene un campo de enlace en el perfil, ponla ahí.",
      ],
      copy: { label: "Copiar plantilla del manual", text: MANUAL_TEMPLATE },
    },
    {
      id: "update",
      title: "Monta el proyecto de Claude y escribe tu primer update",
      minutes: 5,
      steps: [
        "Lee la política de IA de tu empresa: qué herramienta, qué cuenta y qué datos se pueden usar.",
        "claude.ai › Proyectos › Crear proyecto «Updates semanales» › Instrucciones: pega el texto de abajo con tus datos.",
        "En un chat del proyecto, pega el prompt semanal de updates-asincronos-y-prompts.md con tus notas.",
        "Revisa el borrador: resultados en Hecho, nombres y fechas en Pido, nada confidencial. Lo firmas tú.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: CLAUDE_INSTRUCCIONES },
    },
    {
      id: "slack",
      title: "Configura Slack y programa tu update",
      minutes: 3,
      steps: [
        "Tu foto › Actualizar tu estado › «Foco hasta las 11:00» › Borrar después de: hoy a las 11:00.",
        "Preferencias › Notificaciones › Horario de notificaciones: tu jornada.",
        "Pega el update en el canal del equipo › flecha junto a Enviar › Programar mensaje › viernes 14:30.",
      ],
      copy: { label: "Copiar formato del update", text: UPDATE_FORMAT },
    },
    {
      id: "loom",
      title: "Graba tu primera demo",
      minutes: 4,
      steps: [
        "loom.com › Nuevo vídeo › Grabar › Pantalla y cámara. Abre la pestaña que vas a enseñar.",
        "Guion: resultado (15 s) → contexto (30 s) → demo (2–3 min) → qué decides o qué pido (30 s).",
        "Recorta el principio, ponle un título con la decisión y la duración, y copia el enlace.",
        "Compártelo en el hilo con un resumen de 3 líneas encima del enlace.",
      ],
    },
    {
      id: "impacto",
      title: "Apunta tus tres primeras filas del impact log",
      minutes: 3,
      steps: [
        "En la base de datos Impact log de Notion (o la pestaña Impact log de la hoja), una fila por logro.",
        "Resultado con antes → después y una evidencia enlazada (documento, panel, mensaje).",
        "Añade una propiedad Fórmula «Línea para la evaluación» con la fórmula de abajo.",
        "Pon un recordatorio de 10 minutos cada viernes, justo después del update.",
      ],
      copy: { label: "Copiar fórmula de Notion", text: IMPACT_FORMULA },
    },
    {
      id: "lanza",
      title: "Revisa tu sistema",
      minutes: 2,
      steps: [
        "Plan compartido con tu manager y fechas de los hitos en tu calendario.",
        "Conversaciones de escucha agendadas y manual publicado.",
        "Update programado, demo grabada y 3 filas en el impact log.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Plan de tus primeros 90 días en remoto + prompts",
  template: PLAN_TEMPLATE,
  filename: "plan-primeros-90-dias-remoto.md",
  checklist: [
    { key: "1a1", label: "Primer 1:1", detail: "Las 5 preguntas hechas y la respuesta a «qué tendría que conseguir el día 90» escrita literal." },
    { key: "plan", label: "Plan 30-60-90", detail: "Tres fases (aprender, contribuir, liderar) con objetivos medibles, una victoria rápida y fechas de hito." },
    { key: "compartido", label: "Plan validado", detail: "Compartido con tu manager antes del día 10 y corregido." },
    { key: "mapa", label: "Mapa de stakeholders", detail: "Influencia e interés de cada persona, cuadrante y cadencia elegida." },
    { key: "escucha", label: "Conversaciones de escucha", detail: "10 conversaciones de 20 minutos agendadas en las 2 primeras semanas, en el horario de cada persona." },
    { key: "manual", label: "Manual de mí", detail: "Una página con horario, foco, canales, urgente, feedback y puntos ciegos, enlazada en el canal del equipo." },
    { key: "update", label: "Update semanal", detail: "Hecho / Siguiente / Bloqueos / Pido, ≤ 150 palabras, resultados y no actividad, programado los viernes." },
    { key: "ia", label: "IA dentro de la política", detail: "Herramienta y cuenta aprobadas, sin datos confidenciales y con tu revisión antes de enviar." },
    { key: "loom", label: "Primera demo", detail: "Menos de 5 minutos, con guion y un resumen de 3 líneas encima del enlace." },
    { key: "impact", label: "Impact log", detail: "3 filas con antes → después, evidencia y competencia; revisión de 10 minutos cada viernes." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Plan 30-60-90 acordado con tu manager, mapa de stakeholders, primer update asíncrono enviado y un impact log en marcha.",
  template: "Hoja del plan con stakeholders, updates e impact log, plantilla de Notion con 2 bases de datos, manual de mí y guía de updates con prompts.",
  checklist: "1:1, plan, validación, mapa, escucha, manual, update, IA según política, demo en Loom e impact log.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Plan, mapa de personas, manual e impact log en un sitio",
      pick: {
        name: "Notion",
        signup: "https://www.notion.so/signup",
        why: "Importa Markdown y CSV en un clic, bases de datos con fórmulas, plantillas que se repiten cada semana y páginas que compartes con un enlace.",
        plan: "Free para uso personal. Plus: 9,50 € por miembro/mes (ahorro de hasta el 20 % con pago anual).",
        deal: { text: "Plus gratis para estudiantes y docentes (1 miembro) con email de un centro educativo.", url: "https://www.notion.com/product/notion-for-education" },
      },
      reason: "El plan, el mapa y el impact log son bases de datos que se relacionan: Notion las monta desde los CSV del kit y la fórmula del impact log escribe la línea de la evaluación sola. Google Docs es más simple y gratis, pero no tiene bases de datos; Confluence es lo mejor si tu empresa ya lo usa, porque tu manager lo verá donde ya está.",
      alternatives: [
        {
          name: "Google Docs y Sheets",
          signup: "https://docs.google.com/document/u/0/",
          why: "Gratis y conocido; la hoja del kit hace de plan, mapa e impact log.",
          plan: "Gratis con una cuenta de Google.",
        },
        {
          name: "Confluence",
          signup: "https://www.atlassian.com/software/confluence/free",
          why: "Si tu empresa ya lo usa: páginas y plantillas donde tu equipo ya lee.",
          plan: "Free hasta 10 usuarios; planes de pago por usuario en su calculadora.",
        },
      ],
    },
    {
      job: "Redactar los updates en cinco minutos",
      pick: {
        name: "Claude (Proyectos)",
        signup: "https://claude.ai/login",
        why: "Un proyecto guarda las instrucciones del formato y tus prioridades: pegas notas sueltas y sale el update con una línea para tu impact log.",
        plan: "Gratis. Pro: 20 $/mes o 17 $/mes con pago anual (200 $). Team: desde 20 $ por plaza/mes anual.",
        deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
      },
      reason: "Escribe un español natural, sigue bien un formato fijo y los Proyectos mantienen tus instrucciones entre semanas. Pero manda la política de tu empresa: si te dan ChatGPT o Gemini con cuenta de empresa, usa esa. Lo importante es el formato y tu revisión, no la marca.",
      alternatives: [
        {
          name: "ChatGPT (Proyectos)",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos con instrucciones y archivos, también en el plan gratuito.",
          plan: "Gratis. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs y Gmail si tu empresa usa Google Workspace; los Gems guardan instrucciones fijas.",
          plan: "Gratis. Google AI Plus 4,99 €/mes; Google AI Pro 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Comunicarte en asíncrono sin perder visibilidad",
      pick: {
        name: "Slack",
        signup: "https://slack.com/get-started#/createnew",
        why: "Estado con borrado automático, horario de notificaciones, mensajes programados, hilos y tu hora local visible en el perfil.",
        plan: "Normalmente lo paga tu empresa. Free: 90 días de historial. Pro: 6,75 € por usuario/mes anual u 8,25 € mensual.",
        deal: { text: "50 % en Pro o Business+ mensual los 3 primeros meses para equipos nuevos que compran en sus primeros 7 días.", url: "https://slack.com/intl/es-es/pricing" },
      },
      reason: "La herramienta la elige tu empresa; lo que cambia tu visibilidad son los cuatro ajustes y las normas. Slack tiene los cuatro (estado, horario, programar y hilos) a dos clics. Teams y Google Chat también los tienen con otros nombres.",
      alternatives: [
        {
          name: "Microsoft Teams",
          signup: "https://www.microsoft.com/es-es/microsoft-teams/compare-microsoft-teams-business-options",
          why: "Si tu empresa usa Microsoft 365: estado con duración, mensajes programados y canales con hilos.",
          plan: "Incluido en los planes de empresa de Microsoft 365 (lo pone tu empresa).",
        },
        {
          name: "Google Chat",
          signup: "https://workspace.google.com/intl/es/products/chat/",
          why: "Si tu empresa usa Google Workspace: espacios con hilos y estado.",
          plan: "Incluido en Google Workspace (lo pone tu empresa).",
        },
      ],
    },
    {
      job: "Enseñar tu trabajo sin otra reunión",
      pick: {
        name: "Loom",
        signup: "https://www.loom.com/signup",
        why: "Pantalla y cámara en un clic, enlace al instante, comentarios con marca de tiempo y quién lo ha visto.",
        plan: "Starter gratis: 25 vídeos por persona y 5 minutos por grabación. Business: 18 $ por usuario/mes (hasta un 17 % menos anual).",
        deal: { text: "Prueba gratis de 14 días de Business + AI (títulos, resúmenes y capítulos automáticos).", url: "https://www.loom.com/pricing" },
      },
      reason: "El límite de 5 minutos del plan gratuito es justo la duración que debe tener una demo, y el enlace con comentarios por segundo sustituye a la reunión. Vidyard da vídeos más largos gratis, pero sólo 5 al mes; la grabación de pantalla del ordenador es gratis, pero hay que subir y compartir el archivo a mano.",
      alternatives: [
        {
          name: "Vidyard",
          signup: "https://www.vidyard.com/pricing/",
          why: "Grabación de pantalla y cámara con vídeos de hasta 30 minutos en el plan gratuito.",
          plan: "Gratis: 5 vídeos al mes. Planes de pago en su web.",
        },
        {
          name: "Grabación de pantalla de macOS",
          signup: "https://support.apple.com/es-es/102618",
          why: "Mayúsculas + Comando + 5 y graba pantalla o una ventana; luego lo subes a tu Drive.",
          plan: "Gratis, incluida en macOS.",
        },
      ],
    },
  ],
  files: [
    { file: "plan-30-60-90-remoto.xlsx", label: "Hoja del plan 30-60-90 (Excel / Google Sheets)", description: "Seis pestañas: Instrucciones, Plan (3 fases con hitos calculados y % por fase), Stakeholders (cuadrante y hora de Madrid para cada huso), Updates (13 semanas con fecha de envío), Impact log y Panel con el resumen. Caso de ejemplo inventado." },
    { file: "plantilla-notion-primeros-90-dias.md", label: "Plantilla de Notion", description: "La página «Mis primeros 90 días» para importar en Notion: preguntas del 1:1, plan por fases, escucha, manual, updates y cómo crear las bases de datos y la plantilla repetida de cada viernes." },
    { file: "impact-log-notion.csv", label: "Impact log (CSV para Notion)", description: "Ocho logros de ejemplo de las 13 semanas de Sam con fecha, resultado antes → después, quién se benefició, evidencia y competencia. Impórtalo como base de datos." },
    { file: "stakeholders-notion.csv", label: "Mapa de stakeholders (CSV para Notion)", description: "Las 8 personas del caso con rol, ciudad, huso, influencia, interés, cuadrante y cadencia." },
    { file: "manual-de-mi.docx", label: "Manual de mí (Word)", description: "Plantilla de una página con 9 apartados y el ejemplo de Sam, más 10 preguntas para escribir el tuyo en 10 minutos." },
    { file: "updates-asincronos-y-prompts.md", label: "Updates asíncronos y prompts", description: "El formato con 3 ejemplos (semanas 1, 2 y 6), normas de Slack, guion de demo en Loom, comprobación de la política de IA, instrucciones del proyecto de Claude y 5 prompts (update, resumen de 2 líneas, preparar el 1:1, revisión de 90 días y traducir al inglés)." },
  ],
  tricks: [
    { title: "La pregunta del día 90", body: "En tu primer 1:1, pregunta: «¿Qué tendría que haber conseguido el día 90 para que digas que ha sido un buen fichaje?». Apunta la respuesta literal y conviértela en los objetivos de la fase 3. Es el criterio con el que te van a evaluar, dicho por quien te evalúa." },
    { title: "«Hecho» es un resultado, no una actividad", body: "«He tenido 7 reuniones» no dice nada. «7 de 10 conversaciones hechas; los 3 dolores que más se repiten están en Notion» sí. Si un punto no tiene resultado, pásalo a «Siguiente»." },
    { title: "Cada «Pido» con nombre y fecha", body: "«@Priya: acceso de lectura antes del miércoles» se resuelve en el hilo. «Necesitaría acceso a datos» se queda una semana esperando. Un update con un buen «Pido» te ahorra una reunión." },
    { title: "Programa para el horario de quien lee", body: "En Slack, la flecha junto a Enviar › Programar mensaje. Un mensaje a Bangalore a las 18:00 de Madrid llega a las 22:30 suyas: prográmalo para las 9:00 de Madrid (13:30 allí). Y tu update, el viernes antes de las 15:00 de tu equipo, para que se lea antes del fin de semana." },
    { title: "El resumen encima del enlace", body: "Mucha gente no le dará al play. Escribe 3 líneas encima del enlace del Loom: qué se ve, qué se decide y qué necesitas. Quien lo vea, verá el detalle; quien no, se entera igual." },
    { title: "Plantilla repetida para el viernes", body: "En la base de datos de updates de Notion, crea una plantilla con los cuatro bloques y pulsa «Repetir» › cada semana › viernes. Cada viernes aparece la página del update lista para rellenar." },
    { title: "La línea de la evaluación, en una fórmula", body: "Propiedad Fórmula en el impact log: prop(\"Qué hice\") + \" → \" + prop(\"Resultado\") + \" (\" + prop(\"Quién se benefició\") + \")\". Filtra por Competencia el día de la evaluación y copia las líneas: la mitad del documento está escrito." },
    { title: "IA sí, pero con la cuenta de la empresa", body: "Antes de pegar nada, lee la política de IA. Nada de datos de clientes, datos personales ni documentos confidenciales en una cuenta personal; usa la herramienta aprobada y revisa cada texto. Pide al asistente, en sus instrucciones, que te avise si ve algo confidencial en tus notas." },
  ],
};
