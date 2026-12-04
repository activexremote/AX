import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 29 · Tu CRM de candidaturas: pipeline, métricas y seguimientos
//  que no se te olvidan · Remote Professional · versión PRO.
//
//  El caso que se construye en pantalla: Dani Ortega, una persona INVENTADA,
//  Senior Product Designer en Valencia que lleva cuatro semanas buscando
//  empleo en remoto en empresas de producto europeas. Las 30 empresas de su
//  pipeline también son inventadas (las mismas que en los descargables:
//  scripts/challenges/crm-candidaturas/build.py). Los ATS que aparecen
//  (Greenhouse, Lever, Ashby…) son herramientas reales y sólo dicen por dónde
//  se envió cada candidatura.
//
//  Herramientas, por orden: Notion (base de datos, tablero y vista de hoy),
//  Google Sheets con Apps Script (embudo, tasas por canal y correo diario de
//  recordatorios), Gmail (filtro que etiqueta los correos de los ATS) y Teal
//  como alternativa ya hecha. Hoy, en el ejemplo, es el viernes 4/12/2026.
// ══════════════════════════════════════════════════════════

export const STAGES = [
  { k: "Guardada", exit: "Encaje ≥ 70 % y remoto válido para tu país" },
  { k: "Preparada", exit: "CV adaptado, formulario escrito, persona de dentro buscada" },
  { k: "Enviada", exit: "Responde una persona, no un correo automático" },
  { k: "Screening", exit: "Siguiente paso confirmado por escrito" },
  { k: "Entrevistas", exit: "Invitación a prueba o a la final" },
  { k: "Prueba", exit: "Entregada dentro de plazo" },
  { k: "Final", exit: "Oferta o un no" },
  { k: "Oferta", exit: "Por escrito: sueldo, contrato y fecha" },
] as const;

/** El embudo del ejemplo (los mismos números que calcula la hoja). */
export const FUNNEL = [
  { k: "Enviada", n: 24 },
  { k: "Screening", n: 6 },
  { k: "Entrevistas", n: 3 },
  { k: "Prueba", n: 2 },
  { k: "Final", n: 1 },
  { k: "Oferta", n: 0 },
] as const;

export const BY_CHANNEL = [
  { k: "Easy Apply", sent: 12, scr: 1 },
  { k: "Web / ATS", sent: 8, scr: 2 },
  { k: "Referencia", sent: 3, scr: 2 },
  { k: "Recruiter", sent: 1, scr: 1 },
] as const;

export const NOTION_S1 = 'dateAdd(prop("Enviada"), if(day(prop("Enviada")) == 6, 6, if(day(prop("Enviada")) == 7, 5, 7)), "days")';
export const NOTION_S2 = 'dateAdd(prop("Enviada"), if(day(prop("Enviada")) == 6, 13, if(day(prop("Enviada")) == 7, 12, 14)), "days")';
export const NOTION_NEXT = 'if(prop("Estado") == "Activa" and prop("Etapa") == "Enviada", if(prop("Seguimientos hechos") == 0, prop("Seguimiento 1"), prop("Seguimiento 2")), dateAdd(now(), 3650, "days"))';

export const FX_S1 = '=SI(K16="";"";DIA.LAB(K16;Config!$C$17;Config!$H$6:$H$25))';
export const FX_RATE = '=CONTAR.SI.CONJUNTO(Candidaturas!$E$5:$E$204;B21;Candidaturas!$P$5:$P$204;">=4")';
export const GMAIL_QUERY = "from:(greenhouse OR lever OR ashbyhq OR workable OR teamtailor OR personio OR smartrecruiters OR myworkday)";

export const FOLLOW_1 = `Hola, [nombre]:

El [día] envié mi candidatura a [puesto] ([ID de la oferta]). Me sigue interesando mucho por [motivo concreto de la empresa].

Desde entonces he [un dato nuevo y útil: un caso publicado, una métrica, un curso terminado]: [enlace].

¿Hay algo más que te ayude a valorar mi candidatura?

Gracias,
[Tu nombre]`;

export const FOLLOW_2 = `Hola, [nombre]:

Vuelvo sobre mi candidatura a [puesto] ([ID]). Si el proceso sigue abierto, me encantaría hablar 20 minutos. Y si ya habéis avanzado con otras personas, también me ayuda saberlo para cerrar mi seguimiento.

Un saludo,
[Tu nombre]`;

export const STAGES_TEMPLATE = `Etapa | Pasa a la siguiente cuando…
Guardada | encaje ≥ 70 % y remoto válido para mi país
Preparada | CV adaptado, formulario escrito y persona de dentro buscada
Enviada | responde una persona (no un correo automático)
Screening | siguiente paso confirmado por escrito
Entrevistas | invitación a prueba o a la final
Prueba | entregada dentro de plazo
Final | oferta o un no
Oferta | por escrito: sueldo, contrato y fecha de inicio

Estados de cierre: Descartada · Sin respuesta · Retirada · Aceptada
Regla: la Etapa nunca baja; un no cambia el Estado.`;

export const PROMPT_WEEKLY = `Eres mi analista de búsqueda de empleo. Adjunto mi pipeline de candidaturas en CSV.
Columnas clave: Canal, Etapa (máx.) = la etapa más alta alcanzada (Guardada < Preparada < Enviada < Screening < Entrevistas < Prueba < Final < Oferta), Estado (Activa, Descartada, Sin respuesta, Retirada, Aceptada), Enviada (fecha), Encaje %.

Hazlo en este orden y sin inventar nada que no esté en el CSV:
1. Embudo: cuántas candidaturas llegaron AL MENOS a cada etapa desde Enviada y la tasa de conversión de cada paso.
2. La misma tasa Enviada → Screening por Canal y por tramo de Encaje (< 70 %, 70–84 %, ≥ 85 %).
3. El paso con la conversión más baja y tres hipótesis de por qué, ordenadas por probabilidad, citando las filas que lo apoyan.
4. UN solo cambio para la semana que viene, medible, y cómo sabré el viernes si ha funcionado.
5. Qué candidaturas activas necesitan acción hoy (Fecha próxima ≤ [hoy]).
Si hay menos de 20 enviadas, dilo y no saques conclusiones de tasas.
Formato: tablas cortas y viñetas. Español de España.`;

export const CRM_TEMPLATE = `# Tu CRM de candidaturas (45 MIN CHALLENGE · Remote Professional · PRO)

Caso de EJEMPLO inventado: Dani Ortega, Senior Product Designer en Valencia (persona y empresas ficticias). Cambia cada dato por los tuyos.
Archivos del kit: crm-candidaturas.xlsx, notion-candidaturas.csv, guia-notion-crm.md, recordatorios-seguimiento.gs,
playbook-pipeline-candidaturas.docx, prompts-revision-semanal.md y ritual-candidaturas.ics.

## 1. Etapas y criterio de salida
${STAGES_TEMPLATE}

## 2. Columnas mínimas
Empresa · Puesto · Enlace · Canal · Encaje % · Guardada · Enviada · Etapa (máx.) · Estado · Último contacto · Seguimientos hechos · Próxima acción · Fecha próxima · Notas

## 3. Cadencia
- Día 0: envías por el mejor canal. Guardas el texto completo de la oferta y el job ID.
- +5 días laborables: seguimiento 1, en el mismo hilo, con un dato nuevo.
- +10 días laborables: seguimiento 2, corto, abre la puerta a un no.
- +15 días laborables sin nada: Estado = Sin respuesta.
- < 24 h tras cada entrevista: agradecimiento personalizado.
En la hoja: =DIA.LAB(Enviada; 5; Festivos) (WORKDAY en inglés). En Notion: ${NOTION_S1}

## 4. Métricas
- Llegaron a cada etapa (aunque luego fuera un no) y conversión de cada paso.
- Tasa Enviada → Screening por canal: =CONTAR.SI.CONJUNTO(Canal; "Referencia"; Nº etapa; ">=4") / CONTAR.SI.CONJUNTO(Canal; "Referencia"; Nº etapa; ">=3")
- Ejemplo de Dani: 24 enviadas → 6 screening (25 %) → 3 entrevistas → 2 pruebas → 1 final. Easy Apply 1/12 (8 %), Web / ATS 2/8 (25 %), Referencia 2/3 (67 %).

## 5. Recordatorios
- Google Sheets › Extensiones › Apps Script › pega recordatorios-seguimiento.gs › ejecuta crearDisparador.
- Gmail: filtro con ${GMAIL_QUERY} › etiqueta «Candidaturas».

## 6. Ritual del viernes (30 min)
1 Inbox a cero · 2 Seguimientos · 3 Embudo y canal · 4 Un solo cambio · 5 Pipeline lleno (8 guardadas, 6 a enviar, 3 con referencia) · 6 Agenda.
Cada día laborable, 10 minutos a las 9:00 con la vista «Hoy toca seguir».

## Plantillas
### Seguimiento 1
${FOLLOW_1}

### Seguimiento 2
${FOLLOW_2}

## Prompt de revisión semanal
${PROMPT_WEEKLY}
`;

export const VIDEO: VideoScript = {
  slug: "crm-candidaturas",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE de Remote Professional, versión PRO."],
        [3600, "Hoy montas tu CRM de candidaturas: etapas, métricas y seguimientos que no se olvidan."],
      ],
    },
    {
      id: "caso",
      chapter: "objetivo",
      ms: 20000,
      captions: [
        [0, "Te presento a Dani Ortega. Es un caso inventado: Senior Product Designer en Valencia."],
        [5500, "Lleva cuatro semanas buscando en remoto. Veinticuatro candidaturas enviadas."],
        [10500, "Las tiene repartidas entre correos, pestañas abiertas y notas sueltas."],
        [15000, "Y no sabe responder a la pregunta clave: ¿dónde está fallando?"],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un tablero con ocho etapas, cada una con su criterio de salida."],
        [5500, "Un embudo que dice cuántas llegan a cada paso, y por qué canal funcionan."],
        [11000, "Un correo cada mañana con los seguimientos que vencen hoy."],
        [16500, "Y un ritual de treinta minutos cada viernes para decidir qué cambias."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Para cada trabajo comparamos las tres mejores opciones."],
        [4000, "Para el pipeline: Notion, Airtable o Trello. Gana Notion: fórmulas y vistas gratis."],
        [10500, "Para medir y avisar: Google Sheets, Excel o LibreOffice. Gana Sheets, por Apps Script."],
        [17000, "Y para guardar ofertas en un clic: Teal, Huntr o el Web Clipper de Notion."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 18000,
      captions: [
        [0, "Abre cuatro pestañas. Notion, con tu cuenta gratuita."],
        [4000, "Si estudias, pide el plan de educación con tu correo de la universidad."],
        [8500, "Google Drive, para abrir la hoja. Gmail, para el filtro."],
        [12500, "Y la extensión de Teal, sólo si quieres guardar ofertas con un clic."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit. Siete archivos."],
        [3500, "La hoja con fechas, embudo y gráficos. El CSV y la guía para Notion."],
        [9000, "El script de recordatorios. El playbook con las plantillas de seguimiento."],
        [14500, "Los prompts de la revisión semanal y el calendario con tu ritual."],
      ],
    },
    {
      id: "etapas",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "etapas",
      captions: [
        [0, "Antes de cualquier herramienta, las etapas. Ocho, de Guardada a Oferta."],
        [5000, "Cada una tiene un criterio de salida. Si no lo cumple, no ha avanzado."],
        [10500, "Enviada sólo sale cuando responde una persona. Un acuse automático no cuenta."],
        [16000, "Y cuatro cierres: Descartada, Sin respuesta, Retirada y Aceptada."],
        [21500, "Te toca: escribe tus etapas y tus criterios de salida."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "notion-import",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Empezamos en Notion. Configuración, Importar, CSV."],
        [5000, "Subimos el CSV del kit: treinta candidaturas de ejemplo."],
        [10000, "En el mapeo elegimos el tipo de cada columna."],
        [15000, "Canal, Etapa y Estado son de selección. Las fechas, de fecha. Seguimientos, número."],
        [21000, "Treinta filas importadas. Ya tenemos la base de datos."],
      ],
    },
    {
      id: "etapa-estado",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La joya que más se olvida: separa Etapa y Estado."],
        [4500, "Selva Foods llegó a entrevistas y luego dijo que no."],
        [9500, "Si cambias la etapa a Descartada, tu embudo pierde esa entrevista."],
        [15000, "Así que la etapa es la más alta que alcanzaste y nunca baja."],
        [19500, "El no va en Estado. Y el embudo dice la verdad."],
      ],
    },
    {
      id: "notion-formulas",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora los seguimientos. Nueva propiedad, fórmula, Seguimiento uno."],
        [5000, "Truco: cinco días laborables desde un día entre semana son siete naturales."],
        [11000, "La fórmula mira el día de la semana. Sábado, seis. Domingo, cinco. Si no, siete."],
        [17000, "Halden, enviada el viernes veintisiete: seguimiento el viernes cuatro. Hoy."],
        [21500, "El segundo, a diez laborables: catorce naturales."],
      ],
    },
    {
      id: "notion-tablero",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "notion",
      captions: [
        [0, "Vista nueva: tablero, agrupado por Etapa. Filtro: Estado es Activa."],
        [5500, "Faro Security confirmó entrevista con el hiring manager."],
        [10000, "Cumple el criterio de salida: la arrastramos de Screening a Entrevistas."],
        [15500, "Y en la plantilla de cada página, pegamos la oferta entera. Las ofertas se borran."],
        [20000, "Te toca: importa, pon las fórmulas y monta tu tablero."],
      ],
    },
    {
      id: "notion-hoy",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Segunda vista: Hoy toca seguir. Una tabla con tres filtros."],
        [4500, "Estado Activa, Etapa Enviada y Próximo seguimiento igual o anterior a hoy."],
        [10500, "Salen Vantia, vencida desde ayer, Halden y Marea Studio. Y dos que ya toca cerrar."],
        [15500, "Diez minutos cada mañana con esta vista. Ni uno más."],
      ],
    },
    {
      id: "sheets-abre",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Para medir pasamos a Google Sheets. Drive, subir archivo, la hoja del kit."],
        [5500, "Abrir con Hojas de cálculo de Google y guardar como hoja de Google."],
        [10500, "Pestaña Candidaturas: amarillo lo escribes tú, gris lo calcula la hoja."],
        [16000, "Si prefieres no usar Notion, esta hoja es tu CRM completo."],
      ],
    },
    {
      id: "sheets-festivos",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La columna Seguimiento uno usa DIA.LAB: días laborables."],
        [5000, "Con un tercer argumento: la lista de festivos de la pestaña Config."],
        [10000, "Alba Insurtech, enviada el miércoles dos de diciembre."],
        [14500, "Sin festivos, el seguimiento caería el nueve. Con el ocho de diciembre, cae el diez."],
        [19500, "Añade los de tu comunidad y tu ciudad."],
      ],
    },
    {
      id: "sheets-embudo",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Pestaña Embudo. Cuenta cuántas llegaron, al menos, a cada etapa."],
        [5000, "Veinticuatro enviadas. Seis a screening: un veinticinco por ciento."],
        [10500, "Tres a entrevistas. Dos a prueba. Una a la final."],
        [15500, "Dieciocho de veinticuatro se pierden en el primer paso."],
        [20500, "El problema de Dani no está en las entrevistas. Está antes."],
      ],
    },
    {
      id: "sheets-canal",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "metricas",
      captions: [
        [0, "Ahora la misma tasa, por canal. Contar si conjunto, con dos condiciones."],
        [5500, "Easy Apply: una de doce. Un ocho por ciento."],
        [10000, "Web de la empresa: dos de ocho. Referencia: dos de tres."],
        [15000, "Con los datos de Dani, una referencia rinde ocho veces más que un clic."],
        [20500, "Te toca: mete tus candidaturas y lee tu embudo por canal."],
      ],
    },
    {
      id: "cadencia",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "seguimientos",
      captions: [
        [0, "La cadencia. Día cero, envías. Más cinco laborables, seguimiento uno."],
        [5500, "En el mismo hilo, sin cambiar el asunto, y con un dato nuevo."],
        [11000, "Más diez, seguimiento dos: corto, y abre la puerta a un no."],
        [16000, "Más quince sin nada: Sin respuesta. Y dejas de pensar en ella."],
        [21000, "Te toca: envía hoy los seguimientos que te tocan."],
      ],
    },
    {
      id: "apps-script",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora, que te lo recuerde la hoja. Extensiones, Apps Script."],
        [5000, "Pegamos el script del kit y guardamos."],
        [9500, "Ejecutamos crear disparador una sola vez. Google pide permiso para tu cuenta."],
        [16000, "Cada mañana, a las ocho, lee la columna Alerta."],
        [21000, "Y te escribe: cinco acciones hoy, dos vencidas. Si no hay nada, no escribe."],
      ],
    },
    {
      id: "gmail-filtro",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "recordatorios",
      captions: [
        [0, "Último paso: que ningún correo de un ATS se pierda entre la publicidad."],
        [4500, "En Gmail, buscamos por remitente: Greenhouse, Lever, Ashby, Workable…"],
        [10000, "Crear filtro, etiqueta Candidaturas, marcar como importante."],
        [15000, "Te toca: instala el script y crea el filtro."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "ritual",
      chapter: "optimizacion",
      ms: 26000,
      checkpoint: "ritual",
      captions: [
        [0, "El sistema sólo funciona con un ritual. Viernes, treinta minutos."],
        [4500, "Inbox a cero. Seguimientos. Embudo y canal."],
        [10000, "Un solo cambio para la semana. Llenar el pipeline. Y agenda."],
        [15500, "Y cada día laborable, diez minutos a las nueve."],
        [19500, "Te toca: importa el calendario del kit."],
      ],
    },
    {
      id: "diagnostico",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cómo leer tu embudo. Mira dónde está la caída más grande."],
        [5000, "Si pierdes en Enviada a Screening, el problema es CV, encaje o canal."],
        [10500, "Si pierdes en screening, revisa tu pitch, el sueldo y el horario."],
        [15500, "Si pierdes en entrevistas, tus historias y la prueba."],
        [20000, "Y cambia una sola cosa por semana. Si cambias tres, no sabrás cuál funcionó."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre."],
        [3000, "Bajar la etapa al recibir un no. Arreglo: Etapa y Estado separados."],
        [8000, "Seguir sin fecha. Arreglo: cada fila viva tiene una próxima acción con día."],
        [13000, "Perseguir para siempre. Arreglo: dos seguimientos y cerrar."],
        [18000, "Y no guardar la oferta. Arreglo: copia literal el día que la guardas."],
      ],
    },
    {
      id: "teal",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Si no quieres montar nada, Teal lo trae hecho, gratis."],
        [4500, "Su extensión guarda la oferta desde el portal con un clic, con la descripción."],
        [10000, "Y tiene su propio tablero por etapas."],
        [14000, "Lo que no te da es la tasa por canal. Pásala a la hoja cada viernes."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 22000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Tu tablero, con cada candidatura viva en su etapa."],
        [4500, "La vista de hoy, con lo que vence."],
        [8500, "El embudo y la tasa por canal, con tus datos."],
        [13000, "El correo de recordatorio programado y el filtro de Gmail."],
        [17000, "Te toca: repasa la lista y deja tu primer viernes en el calendario."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: etapas con criterio, métricas que dicen dónde fallas y seguimientos con fecha."],
        [5500, "Te llevas la hoja, la base de Notion, el script, el playbook, los prompts y el calendario."],
        [11000, "Siguiente challenge: consigue una referencia interna."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "etapas",
      title: "Define tus etapas y sus criterios de salida",
      minutes: 4,
      steps: [
        "Abre crm-candidaturas.xlsx › pestaña Config. Revisa las 8 etapas (B6:B13) y su criterio de salida (C6:C13).",
        "Ajusta los criterios a tu búsqueda: por ejemplo, el encaje mínimo para guardar una oferta o lo que para ti es «remoto válido».",
        "Revisa la cadencia (C17:C21) y añade tus festivos en la columna H: los de tu comunidad y tu ciudad.",
        "Si vas a usar Notion, copia el texto de abajo: es la tabla de etapas para la página de tu base de datos.",
      ],
      copy: { label: "Copiar etapas y criterios", text: STAGES_TEMPLATE },
    },
    {
      id: "notion",
      title: "Monta la base de datos en Notion",
      minutes: 7,
      steps: [
        "notion.com › Settings (Configuración) › Import › CSV › sube notion-candidaturas.csv › crear una base de datos nueva.",
        "Tipos: Canal, Etapa y Estado = Select; Guardada, Enviada y Último contacto = Fecha; Seguimientos hechos = Número; Enlace = URL.",
        "Añade las fórmulas Seguimiento 1, Seguimiento 2 y Próximo seguimiento de guia-notion-crm.md. La primera está abajo para copiar.",
        "Nueva vista › Tablero › Agrupar por Etapa › Filtro Estado = Activa.",
        "Nueva vista › Tabla «Hoy toca seguir» › Filtros: Estado = Activa, Etapa = Enviada, Próximo seguimiento es igual o anterior a Hoy.",
        "Nuevo › + Nueva plantilla «Candidatura» con los bloques de la guía (oferta literal, por qué encajo, persona de dentro, registro).",
      ],
      copy: { label: "Copiar fórmula Seguimiento 1", text: NOTION_S1 },
    },
    {
      id: "metricas",
      title: "Mete tus candidaturas y lee tu embudo",
      minutes: 6,
      steps: [
        "drive.google.com › Nuevo › Subir archivo › crm-candidaturas.xlsx › Abrir con Hojas de cálculo de Google › Archivo › Guardar como Hojas de cálculo de Google.",
        "Pestaña Candidaturas: borra las filas de ejemplo (sólo las columnas amarillas) y escribe tus candidaturas de las últimas semanas.",
        "Etapa = la más alta a la que llegaste; Estado = cómo está hoy. En Config › C23 escribe =HOY().",
        "Pestaña Embudo: anota tu tasa Enviada → Screening y la tasa por canal. Lee el diagnóstico de B15.",
      ],
    },
    {
      id: "seguimientos",
      title: "Envía los seguimientos que te tocan hoy",
      minutes: 3,
      steps: [
        "Filtra Alerta = Vencido u Hoy (o abre la vista «Hoy toca seguir» de Notion).",
        "Abre el correo de confirmación de cada una y pulsa Responder: mismo hilo, mismo asunto.",
        "Pega la plantilla de abajo y cambia los corchetes. Un dato nuevo y una sola pregunta.",
        "Suma 1 en «Seg. hechos». Las otras plantillas (seguimiento 2, agradecimiento, respuesta a un no) están en playbook-pipeline-candidaturas.docx.",
      ],
      copy: { label: "Copiar seguimiento 1", text: FOLLOW_1 },
    },
    {
      id: "recordatorios",
      title: "Programa el correo diario y el filtro de Gmail",
      minutes: 4,
      steps: [
        "En tu hoja de Google: Extensiones › Apps Script › borra el contenido de Código.gs y pega recordatorios-seguimiento.gs › Guardar.",
        "Elige la función crearDisparador › Ejecutar › Revisar permisos › tu cuenta › Permitir. Después ejecuta enviarResumen para probarlo.",
        "En Gmail: icono de opciones de la barra de búsqueda › De: pega la búsqueda de abajo › Crear filtro.",
        "Marca «Aplicar la etiqueta» › Nueva etiqueta «Candidaturas» y «Marcar siempre como importante» › Crear filtro.",
      ],
      copy: { label: "Copiar búsqueda de Gmail", text: GMAIL_QUERY },
    },
    {
      id: "ritual",
      title: "Deja el ritual en tu calendario",
      minutes: 3,
      steps: [
        "Google Calendar › Configuración › Importar y exportar › Importar › ritual-candidaturas.ics › Importar.",
        "Mueve la revisión del viernes a la hora que te vaya mejor. Son 30 minutos.",
        "Abre prompts-revision-semanal.md: el prompt 1 es tu revisión semanal con IA. Cópialo en tu nota del viernes.",
      ],
      copy: { label: "Copiar prompt de revisión semanal", text: PROMPT_WEEKLY },
    },
    {
      id: "lanza",
      title: "Comprueba tu sistema",
      minutes: 3,
      steps: [
        "Tablero: cada candidatura viva en su etapa y cada fila con «Próxima acción» y fecha.",
        "Embudo: al menos tu tasa Enviada → Screening y la tasa de tu mejor y tu peor canal.",
        "Apps Script › Activadores: hay uno diario de enviarResumen. Gmail: la etiqueta «Candidaturas» ya filtra.",
        "Escribe en la pestaña Semanas (columna I) el único cambio que vas a probar la semana que viene.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Tu CRM de candidaturas: etapas, métricas, seguimientos y ritual",
  template: CRM_TEMPLATE,
  filename: "crm-candidaturas-plantilla.md",
  checklist: [
    { key: "etapas", label: "Etapas con criterio de salida", detail: "8 etapas de Guardada a Oferta, cada una con lo que tiene que pasar para avanzar, y 4 cierres." },
    { key: "etapa-estado", label: "Etapa y Estado separados", detail: "La etapa es la más alta alcanzada y no baja; un no cambia el Estado." },
    { key: "base", label: "Base de datos montada", detail: "Notion importado desde CSV con tipos correctos, o la hoja de Google con tus candidaturas reales." },
    { key: "formulas", label: "Seguimientos con fecha", detail: "Seguimiento 1 a +5 y 2 a +10 días laborables, calculados, saltando tus festivos." },
    { key: "vistas", label: "Tablero y vista de hoy", detail: "Tablero por etapa con las activas y una vista «Hoy toca seguir» con lo vencido." },
    { key: "embudo", label: "Embudo por etapa", detail: "Cuántas llegaron a cada etapa y la conversión de cada paso, con el diagnóstico leído." },
    { key: "canal", label: "Tasa por canal", detail: "Enviada → Screening por canal; sabes cuál es tu mejor y tu peor canal." },
    { key: "recordatorio", label: "Recordatorio automático", detail: "Apps Script con un disparador diario que te envía lo vencido y lo de hoy." },
    { key: "gmail", label: "Filtro de Gmail", detail: "Los correos de los ATS llegan etiquetados como «Candidaturas» e importantes." },
    { key: "ritual", label: "Ritual semanal", detail: "Viernes 30 min y 10 min diarios en el calendario, con un solo cambio por semana escrito." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu pipeline de candidaturas en marcha: etapas con criterio de salida, embudo por etapa y por canal, y un correo diario con los seguimientos que vencen.",
  template: "Hoja .xlsx con fechas en días laborables, embudo y gráficos, base de Notion en CSV con fórmulas, Apps Script de recordatorios, plantillas de seguimiento, prompts y calendario.",
  checklist: "Etapas, Etapa frente a Estado, cadencia +5/+10, festivos, vista de hoy, tasa por canal, diagnóstico, recordatorio, filtro de Gmail y ritual del viernes.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-04",
  tools: [
    {
      job: "Montar el pipeline: base de datos, tablero y vista de hoy",
      pick: {
        name: "Notion",
        signup: "https://www.notion.com/signup",
        why: "Importa el CSV en un paso, fórmulas con dateAdd y day() para las fechas de seguimiento, tablero por etapa y vistas filtradas por «hoy», todo en el plan gratuito.",
        plan: "Gratis para uso individual. Plus desde 9,50 €/licencia/mes según su página de precios (hasta un 20 % menos con pago anual).",
        deal: { text: "Plan de educación gratuito (un espacio de un miembro con funciones de pago) para estudiantes y docentes con el correo de su centro como correo principal.", url: "https://www.notion.com/product/notion-for-education" },
      },
      reason: "Una búsqueda de empleo seria tiene decenas de filas con fechas, estados y texto largo (la oferta, las notas de cada entrevista). Notion junta las tres cosas: base de datos con fórmulas, una página por candidatura y vistas de tablero y de «hoy», gratis. Airtable calcula mejor pero es más pesado de montar para una sola persona; Trello es el tablero más sencillo, pero no calcula fechas ni conversiones.",
      alternatives: [
        {
          name: "Airtable",
          signup: "https://airtable.com/signup",
          why: "Base de datos relacional con fórmulas potentes (WORKDAY incluido) e interfaz de tablero.",
          plan: "Plan gratuito. Team: 20 $/usuario/mes con pago anual.",
        },
        {
          name: "Trello",
          signup: "https://trello.com/signup",
          why: "El tablero kanban más rápido de montar: una lista por etapa y una tarjeta por oferta, con fecha de vencimiento.",
          plan: "Gratis hasta 10 tableros por espacio de trabajo. Standard: 5 $/usuario/mes con pago anual o 6 $ al mes.",
        },
      ],
    },
    {
      job: "Medir conversión por etapa y canal, y recibir recordatorios",
      pick: {
        name: "Google Sheets + Apps Script",
        signup: "https://sheets.new",
        why: "Abre el .xlsx del kit con DIA.LAB/WORKDAY y festivos, CONTAR.SI.CONJUNTO por canal, gráficos y un Apps Script que te envía un correo diario.",
        plan: "Gratis con una cuenta de Google (Apps Script incluido).",
      },
      reason: "Lo que hace único este trabajo es el aviso automático: con Apps Script, la propia hoja te escribe cada mañana lo que vence, sin pagar ninguna herramienta. Excel para la web abre la hoja y calcula igual, pero no trae esa automatización gratis; LibreOffice es perfecto sin conexión, pero no avisa de nada.",
      alternatives: [
        {
          name: "Microsoft Excel para la web",
          signup: "https://www.office.com/launch/excel",
          why: "Abre el .xlsx tal cual, con fórmulas (DIA.LAB, CONTAR.SI.CONJUNTO) y gráficos.",
          plan: "Gratis con una cuenta de Microsoft.",
        },
        {
          name: "LibreOffice Calc",
          signup: "https://www.libreoffice.org/download/download-libreoffice/",
          why: "Hoja de cálculo de código abierto y sin conexión, compatible con las fórmulas del kit.",
          plan: "Gratis.",
        },
      ],
    },
    {
      job: "Guardar ofertas desde el navegador en un clic",
      pick: {
        name: "Teal (extensión Job Search Companion)",
        signup: "https://chromewebstore.google.com/detail/teal-job-search-companion/opafjjlpbiaicbbgifbejoochmmeikep",
        why: "Guarda la oferta con su descripción desde decenas de portales y la pone en un tablero de candidaturas por etapas.",
        plan: "Tracker y extensión gratis. Teal+ (funciones de IA y de CV) es de pago: mira el precio vigente en tealhq.com/pricing antes de suscribirte.",
      },
      reason: "Guardar la oferta entera el día que la ves es lo que te salva cuando la retiran antes de tu entrevista. Teal lo hace en un clic y gratis, con un tablero ya hecho por si no quieres montar nada. Huntr hace lo mismo pero limita el plan gratuito a 100 ofertas; el Web Clipper de Notion guarda la página en tu base de datos, pero sin campos de candidatura.",
      alternatives: [
        {
          name: "Huntr",
          signup: "https://huntr.co/pricing",
          why: "Tracker de candidaturas con extensión, tablero por etapas y contactos.",
          plan: "Gratis hasta 100 ofertas. Pro: 40 $/mes, 90 $ por trimestre o 160 $ por semestre.",
          deal: { text: "Pro sale a 30 $/mes pagando el trimestre (90 $) y a 26,66 $/mes pagando el semestre, frente a 40 $ al mes.", url: "https://huntr.co/pricing" },
        },
        {
          name: "Notion Web Clipper",
          signup: "https://www.notion.com/web-clipper",
          why: "Guarda la página de la oferta en tu base de datos de Notion desde el navegador.",
          plan: "Gratis.",
        },
      ],
    },
  ],
  files: [
    { file: "crm-candidaturas.xlsx", label: "CRM de candidaturas (Google Sheets / Excel)", description: "Seis pestañas: Instrucciones, Config (etapas, cadencia, festivos y umbrales), Candidaturas (30 de ejemplo con seguimientos en días laborables, próxima acción y alerta), Embudo con tasas por etapa y canal, diagnóstico y gráficos, Semanas y Revisión. Rellena lo amarillo." },
    { file: "notion-candidaturas.csv", label: "Base de datos para Notion (CSV)", description: "Las mismas 30 candidaturas con las columnas listas para Settings › Import › CSV. Sustitúyelas por las tuyas o impórtala tal cual para practicar." },
    { file: "guia-notion-crm.md", label: "Guía de Notion con fórmulas", description: "Tipos de propiedad, 6 fórmulas para copiar y pegar (seguimientos, próximo seguimiento, alerta, nº de etapa, días sin respuesta), 4 vistas, plantilla de página y criterios de salida." },
    { file: "recordatorios-seguimiento.gs", label: "Apps Script de recordatorios", description: "Pégalo en Extensiones › Apps Script de tu hoja y ejecuta crearDisparador: cada mañana te llega un correo con los seguimientos vencidos y los de hoy. Sólo te escribe a ti." },
    { file: "playbook-pipeline-candidaturas.docx", label: "Playbook del pipeline", description: "Etapas y criterios de salida, cadencia, 6 plantillas de seguimiento (+5, +10, agradecimiento, fecha pasada, respuesta a un no y retirada), diagnóstico por etapa, ritual semanal, filtro de Gmail y normas." },
    { file: "prompts-revision-semanal.md", label: "Prompts de revisión y seguimiento", description: "Siete prompts para Claude o ChatGPT: revisión semanal con tu CSV, seguimientos 1 y 2, agradecimiento, post mortem de un no, puntuación de encaje y la búsqueda de Gmail." },
    { file: "ritual-candidaturas.ics", label: "Calendario del ritual", description: "Dos eventos recurrentes para importar en Google Calendar u Outlook: 10 minutos cada día laborable a las 9:00 y la revisión de 30 minutos de los viernes." },
  ],
  tricks: [
    { title: "Etapa y Estado, dos columnas distintas", body: "La Etapa es la más alta a la que llegaste y no baja nunca; el Estado dice si sigue viva o cómo terminó. Si al recibir un no cambias la etapa a «Descartada», tu embudo borra esa entrevista y te dirá que fallas donde no fallas." },
    { title: "+5 laborables = +7 naturales (si envías entre semana)", body: "Notion no tiene WORKDAY. Pero 5 días laborables desde un día de lunes a viernes son exactamente 7 naturales, y 10 son 14. La fórmula del kit sólo corrige sábado (+6) y domingo (+5) con day(), que en Notion devuelve 1 = lunes … 7 = domingo." },
    { title: "DIA.LAB con tu lista de festivos", body: "=DIA.LAB(K16; 5; Config!$H$6:$H$25) (WORKDAY en inglés) salta fines de semana y festivos. Sin el tercer argumento, el seguimiento de una candidatura enviada el 2 de diciembre caería el 9 en vez del 10, por el 8 de diciembre." },
    { title: "La tasa por canal te quita el sesgo", body: "=CONTAR.SI.CONJUNTO(Canal; \"Referencia\"; Nº etapa; \">=4\") / CONTAR.SI.CONJUNTO(Canal; \"Referencia\"; Nº etapa; \">=3\"). Con 20 o más enviadas, comparar canales con TUS datos dice dónde invertir la semana mejor que cualquier opinión." },
    { title: "Seguimiento en el mismo hilo", body: "Responde al correo de confirmación o a tu último mensaje sin cambiar el asunto: quien lo lee ve tu candidatura, el puesto y el ID sin buscar. Y añade un dato nuevo (un caso publicado, una métrica): un «¿hay novedades?» solo no aporta nada." },
    { title: "Dos seguimientos y cerrar", body: "Más 5 y más 10 días laborables. Si a los 15 no hay nada, Estado = Sin respuesta. Cerrar libera atención para las que sí avanzan; si contestan más tarde, la reabres en un clic." },
    { title: "Guarda la oferta literal el día que la guardas", body: "Las ofertas se despublican al cerrarse, a veces antes de tu entrevista. Pega el texto completo en la página de la candidatura (o usa el Web Clipper de Notion o la extensión de Teal). Es tu guion para preparar la entrevista." },
    { title: "Filtro de Gmail por ATS", body: "Busca from:(greenhouse OR lever OR ashbyhq OR workable OR teamtailor OR personio OR smartrecruiters OR myworkday) y crea un filtro con la etiqueta «Candidaturas» y «Marcar siempre como importante». Añade los remitentes de otros ATS que te lleguen." },
    { title: "Un solo cambio por semana", body: "Escribe cada viernes en la pestaña Semanas el único cambio que pruebas (CV adaptado, canal, pitch). Si cambias tres a la vez y la tasa sube, no sabrás cuál funcionó." },
  ],
};
