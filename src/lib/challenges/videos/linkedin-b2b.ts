import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 09 · LinkedIn B2B: consigue tus primeros 20 clientes potenciales
//  Versión PRO.
//
//  El caso que se construye en pantalla: «Puente», una consultoría inventada
//  de onboarding remoto para empresas tecnológicas de 51–200 personas en
//  España y Portugal, y su fundador ficticio, Alex Ferrer. Las 20 personas y
//  empresas de la lista también son inventadas (las mismas que en los
//  descargables: scripts/challenges/linkedin-b2b/build.py).
//
//  Herramientas, por orden: Sales Navigator Core (encontrar y priorizar a
//  quien decide), ChatGPT con un Proyecto (perfil y mensajes), HubSpot CRM
//  gratis (seguimiento y enlace de reuniones) y la hoja de prospección.
//  Toda la prospección es manual: nada de extensiones que automaticen
//  invitaciones, mensajes o extracción de datos, que incumplen las
//  condiciones de LinkedIn.
// ══════════════════════════════════════════════════════════

export const POSITION_TEMPLATE = `A quién ayudo (sector, tamaño, país y cargo):
Qué resultado consiguen (medible):
Cómo lo hago (método en una frase):
Una prueba pequeña y real:
Qué ofrezco para empezar (sin coste o de bajo riesgo):`;

export const POSITION_EXAMPLE = `A quién ayudo: tech de 51–200 personas en España y Portugal · Head of People y COO
Qué resultado consiguen: que cada persona nueva rinda desde la semana 1
Cómo lo hago: plan de 30 días, plantillas y acompañamiento
Una prueba pequeña y real: 12 equipos acompañados desde 2023
Qué ofrezco para empezar: revisión gratuita de su onboarding en 20 minutos`;

export const PROJECT_INSTRUCTIONS = `Eres mi copywriter de prospección B2B en LinkedIn. Escribes en español de España, tuteando, con frases cortas y sin emojis.

QUIÉN SOY
- Negocio: [Puente: onboarding remoto para empresas tecnológicas]
- A quién ayudo: [tech de 51–200 personas en España y Portugal que contratan en remoto]
- Resultado: [que cada persona nueva rinda desde la semana 1]
- Cómo: [plan de 30 días, plantillas y acompañamiento]
- Prueba real (no inventes otras): [12 equipos acompañados desde 2023]
- Oferta de entrada: [revisión gratuita de 20 minutos de su onboarding]

REGLAS
1. Nunca inventes cifras, clientes, logros ni datos de la otra persona. Si falta un dato, escribe [CORCHETES].
2. Invitación a conectar: máximo 200 caracteres con espacios, sin enlaces, sin oferta, con un motivo concreto.
3. Ningún mensaje supera 450 caracteres. Uno solo pide algo.
4. Prohibido: «espero que estés bien», «sinergias», «¿tienes 15 minutos?», «apasionado», «gurú».
5. Cuenta los caracteres de cada texto y escribe la cifra entre paréntesis al final.
6. Si la persona dice que no, propones un cierre amable y nada más.
7. Usa sólo información profesional y pública que yo te dé.`;

export const PROMPT_HEADLINE = `Escribe 5 titulares de perfil de LinkedIn de menos de 220 caracteres.
Fórmula: Ayudo a [quién] a [resultado medible] | [cómo] | [prueba real].
Variantes: 2 con la fórmula exacta, 1 que empiece por el resultado, 1 con la palabra clave que mis clientes buscarían ("onboarding remoto") y 1 de menos de 120 caracteres.
Ordénalos de más claro a menos claro para alguien que no me conoce.`;

export const PROMPT_ABOUT = `Escribe mi sección «Acerca de» en primera persona, entre 1.200 y 1.500 caracteres.
Las 3 primeras líneas (lo que se ve antes de «ver más») nombran el problema de mi cliente con sus palabras.
Estructura: problema → qué hago y cómo (3 frases) → prueba real → para quién NO es → invitación concreta a mi oferta de entrada.
Termina con 5 palabras clave separadas por « · » para que me encuentren en búsquedas.`;

export const PROMPT_PERSON = `Prospecto: [nombre], [cargo] en [empresa] ([plantilla] personas, [sector], [ciudad]).
Señal: [qué publicó / cuándo cambió de empleo / cuántas ofertas en remoto tiene].
Escribe:
A) Un comentario de 2–3 frases para su publicación que aporte algo (un dato, una experiencia o una pregunta). Sin mencionarme.
B) La invitación (≤ 200 caracteres).
C) M1, M2 y M3 según el playbook.
Al final, dime qué dato de su perfil haría la invitación aún más concreta.`;

export const BOOLEAN_TITLE = `("Head of People" OR "People Lead" OR "Chief People Officer" OR "Director de Personas" OR "HR Director") NOT (recruiter OR "talent acquisition")`;

/** El titular elegido en el vídeo (131 caracteres). */
export const HEADLINE = "Ayudo a startups tech que contratan en remoto a que cada persona nueva rinda desde la semana 1 | Onboarding en 30 días | 12 equipos";

export const SEQUENCE_EXAMPLE = [
  { d: "Día 0", k: "Interactúa", txt: "Comentario útil en su publicación: un dato, una experiencia o una pregunta. Nada de «¡Gran post!»." },
  { d: "Día 1", k: "Invitación", txt: "Hola, Nuria: leí tu post sobre tu primera contratación en Lisboa. Lo del primer día en remoto, muy cierto. Trabajo con equipos que contratan en remoto; me encantaría seguirte." },
  { d: "+3 lab.", k: "Mensaje 1", txt: "Gracias por conectar, Nuria. Te dejo la plantilla de 30 días que usamos para las primeras semanas en remoto, por si os sirve en Rumbo Tech. Sin compromiso." },
  { d: "+5 lab.", k: "Mensaje 2", txt: "Una pregunta, Nuria: ¿cuánto tarda ahora una persona nueva en Rumbo Tech en estar a pleno rendimiento? Te pregunto por lo que contabas de Lisboa." },
  { d: "+7 lab.", k: "Mensaje 3", txt: "Si te apetece, reviso vuestro onboarding en 20 minutos y te digo qué cambiaría. Mi agenda: [enlace de reuniones]. Y si ahora no toca, lo entiendo perfectamente." },
] as const;

export const SCORE_FORMULA = `=IF(AND(G4>=Supuestos!$C$15,G4<=Supuestos!$C$16),Supuestos!$C$5,0)+IF(COUNTIF(Supuestos!$E$5:$E$12,F4)>0,Supuestos!$C$6,0)+IF(I4="Sí",Supuestos!$C$7,0)+IF(COUNTIF(Supuestos!$G$5:$G$8,H4)>0,Supuestos!$C$8,0)`;

export const TRACKER_HEADER = `| Nombre | Cargo | Empresa | Motivo (señal) | Score | Prioridad | Día 0 | Invitación | Aceptó | M1 | M2 | M3 | Estado |
|---|---|---|---|---|---|---|---|---|---|---|---|---|`;

export const LINKEDIN_TEMPLATE = `# Playbook · Prospección B2B en LinkedIn (45 MIN CHALLENGE · PRO)

Caso de EJEMPLO inventado: «Puente», onboarding remoto para empresas tecnológicas. Cambia cada dato por los tuyos.
Archivos que acompañan a esta plantilla: prospeccion-linkedin-b2b.xlsx, hubspot-import-prospectos.csv,
playbook-prospeccion-linkedin.docx, prompts-proyecto-chatgpt.md, calendario-contenido-20-dias.csv y portada-linkedin-1584x396.png.

## 1. Posicionamiento en cinco líneas
${POSITION_TEMPLATE}

Ejemplo:
${POSITION_EXAMPLE}

## 2. ICP y puntuación (0–100)
| Criterio | Ejemplo | Puntos |
|---|---|---|
| Plantilla | 51–200 personas | 15 |
| Sector | SaaS, fintech, healthtech, edtech, ciberseguridad, proptech, logística, movilidad | 10 |
| Rol decisor | Head of People, CPO, Director/a de Personas, COO, CTO (< 80), CEO (< 50) | 15 |
| País | España, Portugal | 10 |
| Señal: ha publicado en 30 días | Sí | 15 |
| Señal: cambio de empleo en 90 días | Sí | 15 |
| Señal: ofertas en remoto abiertas | ≥ 3 | 15 |
| Señal: contacto en común | Sí | 5 |

Prioridad A ≥ 70 (esta semana) · B 50–69 (la siguiente) · C < 50 (sólo contenido).
Fórmula de la hoja (pestaña Prospectos, columna «Pts ICP»; Excel en español la muestra con SI, Y y CONTAR.SI):
\`${SCORE_FORMULA}\`

## 3. Perfil
- Foto: cara visible, fondo limpio, encuadre de hombros.
- Portada 1584 × 396 px: tu promesa en una frase, texto a partir de x = 470 px (la foto tapa la esquina izquierda).
- Titular (máx. 220): Ayudo a [quién] a [resultado] | [cómo] | [prueba].
  Ejemplo (131 caracteres): ${HEADLINE}
- Acerca de (1.200–1.500): problema → qué haces → prueba real → para quién no es → invitación. Las 3 primeras líneas lo deciden.
- Destacado: un recurso útil (plantilla, checklist, caso).
- Abierto a › Proporcionar servicios: crea tu página de servicios.
- URL personalizada: linkedin.com/public-profile/settings › Editar tu URL personalizada.

## 4. Búsqueda en Sales Navigator (Búsqueda de leads › Todos los filtros)
- Geografía: España; Portugal · Sector: Desarrollo de software; Servicios financieros; Tecnología, información e internet
- Plantilla de la empresa: 51–200 · Función: Recursos humanos; Operaciones · Nivel: Director; Vicepresidente; CXO
- Cargo actual (booleana): ${BOOLEAN_TITLE}
- Señales: «Ha publicado en LinkedIn en los últimos 30 días» y, en otra búsqueda guardada, «Ha cambiado de empleo recientemente».
- Guardar búsqueda (alertas) y guardar 20 leads en la lista «Primeros 20», con una nota del motivo.
- Sin Sales Navigator: búsqueda normal › Personas, con la booleana en la barra y los filtros Ubicaciones, Empresa actual y Sector.

## 5. Secuencia manual de 4 toques
${SEQUENCE_EXAMPLE.map((s) => `- ${s.d} · ${s.k}: ${s.txt}`).join("\n")}

Las fechas de M1, M2 y M3 se calculan en la hoja con WORKDAY (DIA.LAB) desde la fecha de aceptación (+3, +5 y +7 días laborables), saltando los festivos de la pestaña Supuestos (columna K).

## 6. Seguimiento en HubSpot CRM (gratis)
- Contactos › Importar › Iniciar una importación › Archivo de tu ordenador › Un archivo › Un objeto › Contactos.
- Sube hubspot-import-prospectos.csv. En el mapeo, «URL de LinkedIn», «Puntuacion ICP», «Prioridad» y «Motivo (senal)» → «Crear nueva propiedad».
- Guarda la vista «Prospección LinkedIn» (filtro: Fuente = LinkedIn · prospección manual) y crea una tarea con fecha para cada M1.
- Enlace de reuniones gratuito de HubSpot para el Mensaje 3.

## 7. Reglas
- Todo a mano: nada de extensiones ni bots que automaticen visitas, invitaciones, mensajes o extracción de datos.
- Empieza con 5 invitaciones al día laborable. LinkedIn limita las semanales y no publica la cifra.
- Cuenta gratuita: 200 caracteres por nota y pocas notas personalizadas al mes. Resérvalas para la prioridad A.
- En la invitación no se vende. Un «no», o tres mensajes sin respuesta, cierran la conversación.
- RGPD: sólo datos profesionales necesarios; informa del tratamiento si pasas a alguien al CRM y atiende cualquier oposición. Confírmalo con un profesional.

## 8. Tabla de seguimiento (si no usas la hoja)
${TRACKER_HEADER}

## Prompts

### Instrucciones del proyecto de ChatGPT
${PROJECT_INSTRUCTIONS}

### Titular
${PROMPT_HEADLINE}

### Acerca de
${PROMPT_ABOUT}

### Mensajes para una persona
${PROMPT_PERSON}
`;

export const VIDEO: VideoScript = {
  slug: "linkedin-b2b",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy montas tu sistema de prospección en LinkedIn: perfil, veinte decisores puntuados y una secuencia en marcha."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Un perfil que dice en una línea a quién ayudas y qué consigue."],
        [5500, "Una lista de veinte personas que deciden, cada una con su puntuación y su motivo."],
        [11000, "Un CRM con cada contacto, su estado y la próxima acción con fecha."],
        [16500, "Y las cinco primeras invitaciones, enviadas hoy. A mano, sin robots y sin spam."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 26000,
      captions: [
        [0, "Para cada trabajo hemos comparado las tres mejores herramientas del mercado."],
        [4500, "Para encontrar a quien decide: Sales Navigator, Apollo o Lusha."],
        [9000, "Gana Sales Navigator. Es la única que ve quién ha publicado esta semana o ha cambiado de empleo."],
        [15000, "Para escribir: ChatGPT, Claude o Gemini. Usamos ChatGPT, porque sus Proyectos son gratis."],
        [20500, "Y para el seguimiento: HubSpot, gratis y sin caducidad, frente a Pipedrive o folk."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Enlaces y cuentas. Abre estas cuatro pestañas antes de empezar."],
        [4000, "Tu perfil de LinkedIn, en la pantalla de perfil público y URL."],
        [8000, "La prueba de Sales Navigator Core. Sólo si no has tenido otra en el último año."],
        [12500, "Pide tarjeta, y LinkedIn te avisa siete días antes de cobrar. Apúntalo igualmente."],
        [16500, "ChatGPT, con tu cuenta gratuita. Y HubSpot CRM, gratis, sin tarjeta."],
      ],
    },
    {
      id: "descargables",
      chapter: "preparacion",
      ms: 20000,
      captions: [
        [0, "Descarga el kit del challenge. Son seis archivos y los usarás todos."],
        [4500, "La hoja de prospección: puntúa, calcula fechas y mide el embudo."],
        [9000, "El playbook con búsquedas, mensajes y normas. Los prompts para ChatGPT."],
        [14000, "El CSV para HubSpot, el calendario de contenido y una portada de ejemplo para tu perfil."],
      ],
    },
    {
      id: "icp",
      chapter: "preparacion",
      ms: 28000,
      checkpoint: "icp",
      captions: [
        [0, "Lo primero no es LinkedIn: es a quién buscas. Abrimos la hoja, pestaña Supuestos."],
        [5000, "Nuestro ejemplo es Puente: onboarding remoto para tecnológicas de cincuenta y una a doscientas personas."],
        [11000, "La mitad de la puntuación es encaje: tamaño, sector, rol decisor y país."],
        [16500, "La otra mitad son señales: ha publicado, ha cambiado de empleo, tiene ofertas en remoto."],
        [22000, "Setenta puntos o más es prioridad A. Te toca: ajusta tus pesos y tu posicionamiento."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "gpt-proyecto",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora preparamos a ChatGPT para que escriba como tú. Proyectos, nuevo proyecto."],
        [5500, "Lo llamamos Prospección LinkedIn y abrimos las instrucciones."],
        [10000, "Pegamos las del kit: quién eres, tu prueba real y siete reglas."],
        [16000, "La más importante: no inventar cifras. Y contar los caracteres de cada texto."],
        [21000, "Subimos el playbook como archivo. Cada chat del proyecto ya lo sabe todo."],
      ],
    },
    {
      id: "perfil-titular",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Dentro del proyecto, pedimos cinco titulares con una fórmula."],
        [5000, "Ayudo a quién, a qué resultado, cómo, y una prueba real."],
        [10500, "Elegimos el más claro para alguien que no te conoce. Ciento treinta y un caracteres."],
        [16500, "En LinkedIn: tu perfil, el lápiz de la introducción, campo Titular."],
        [21500, "Es lo que se lee junto a tu nombre en cada comentario y cada invitación."],
      ],
    },
    {
      id: "perfil-acerca",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "perfil",
      captions: [
        [0, "Ahora el Acerca de. Las tres primeras líneas son las que se ven antes de «ver más»."],
        [6000, "Problema, qué haces, prueba real, para quién no es e invitación."],
        [11500, "Subimos la portada del kit: mil quinientos ochenta y cuatro por trescientos noventa y seis."],
        [16500, "En Destacado, la plantilla de treinta días. Y en Abierto a, proporcionar servicios."],
        [22000, "URL limpia en perfil público. Te toca: deja tu perfil listo."],
      ],
    },
    {
      id: "navigator-filtros",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Pasamos a Sales Navigator. Búsqueda de leads, todos los filtros."],
        [4500, "Geografía: España y Portugal. Plantilla de la empresa: de cincuenta y uno a doscientos."],
        [10000, "Función: recursos humanos y operaciones. Nivel: director, vicepresidente y CXO."],
        [15500, "Y en Cargo actual, una búsqueda booleana: comillas, OR en mayúsculas y NOT para quitar a quien recluta."],
        [22500, "De más de ciento ochenta mil resultados bajamos a ochocientos cuarenta."],
      ],
    },
    {
      id: "navigator-senales",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Ochocientas personas son demasiadas. Ahora filtramos por señales."],
        [4500, "Ha publicado en LinkedIn en los últimos treinta días: está ahí y lee."],
        [9500, "Doscientos doce resultados. Guardamos la búsqueda y activamos las alertas."],
        [15000, "En otra búsqueda guardada, ha cambiado de empleo: quien llega nuevo revisa procesos."],
        [20000, "Así, cada semana te llegan los leads nuevos sin buscar."],
      ],
    },
    {
      id: "navigator-lista",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "No guardamos a todos. Abrimos perfiles y leemos su actividad."],
        [5000, "Nuria Campos publicó sobre su primera contratación en Lisboa. Eso es un motivo."],
        [10500, "Guardar en lista: Primeros 20. Y una nota con el motivo, en el propio lead."],
        [16000, "Si no encuentras un motivo para escribirle, todavía no es el momento."],
        [20000, "Repetimos hasta tener veinte."],
      ],
    },
    {
      id: "puntuacion",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "lista",
      captions: [
        [0, "Pasamos los veinte a la hoja, pestaña Prospectos. Una fila por persona."],
        [5000, "Rellenas lo amarillo: plantilla, sector, rol y las cuatro señales."],
        [10000, "La fórmula suma los puntos con los pesos de Supuestos. Sin tocar nada."],
        [15500, "Ordenamos por Score. Elena, noventa y cinco. Nuria y Sara, ochenta y cinco."],
        [21000, "Diez personas en prioridad A. Te toca: busca, guarda y puntúa tus veinte."],
      ],
    },
    {
      id: "secuencia",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Ahora, qué les decimos. Cuatro toques en tres semanas."],
        [4500, "Día cero, interactúas: un comentario que aporta, en su publicación."],
        [9500, "Día uno, la invitación. Sin vender nada."],
        [13500, "Cuando acepta, la hoja calcula el resto en días laborables y se salta los festivos."],
        [18500, "Mensaje uno a los tres días, algo útil. El dos, una pregunta. El tres, una propuesta con salida amable."],
      ],
    },
    {
      id: "personaliza",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "secuencia",
      captions: [
        [0, "La primera línea es la que convierte. Pegamos en el proyecto el prompt de una persona."],
        [6000, "Con su motivo, ChatGPT escribe el comentario, la invitación y los tres mensajes."],
        [11500, "Revisamos: ciento setenta y cinco caracteres. El límite en cuentas gratuitas es doscientos."],
        [17000, "En su perfil: Conectar, añadir una nota, pegar y enviar. A mano."],
        [21500, "Te toca: escribe tu secuencia y envía las cinco primeras de prioridad A."],
      ],
    },
    {
      id: "hubspot-import",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "crm",
      captions: [
        [0, "Último paso del taller: el seguimiento. Abrimos HubSpot, Contactos, Importar."],
        [5500, "Archivo de tu ordenador, un archivo, un objeto: contactos. Subimos el CSV del kit."],
        [11000, "En el mapeo, las columnas de LinkedIn, puntuación y motivo se crean como propiedades nuevas."],
        [17000, "Veinte contactos importados. Guardamos la vista Prospección LinkedIn."],
        [21500, "Y una tarea con fecha para cada mensaje. Te toca: importa los tuyos."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "ritmo",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "El sistema funciona si lo haces cada día. Veinticinco minutos."],
        [4500, "Diez para comentar. Diez para invitar. Cinco para los mensajes que vencen hoy."],
        [10500, "Empieza con cinco invitaciones al día. LinkedIn limita las semanales y no publica la cifra."],
        [16500, "Los viernes, retira las pendientes de más de tres semanas."],
        [20500, "Ojo: a quien le retiras una invitación no puedes reinvitarle en tres semanas."],
      ],
    },
    {
      id: "embudo",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "La pestaña Embudo se actualiza sola con lo que marcas en Prospectos."],
        [4500, "Invitaciones, aceptadas, respuestas y llamadas, contra tu objetivo."],
        [10000, "Si aceptan menos del treinta por ciento, el problema es el titular o la nota."],
        [15000, "Y en Escenarios: con veinte invitaciones a la semana, unas tres llamadas al mes."],
        [20000, "Son tasas de ejemplo. A las cuatro semanas, pon las tuyas."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Un titular con tu cargo. Arreglo: el resultado de tu cliente."],
        [8500, "Vender en la invitación. Arreglo: el motivo y nada más."],
        [13500, "Usar extensiones que automatizan. Arreglo: todo a mano, o te restringen la cuenta."],
        [19000, "Y escribir a cien sin motivo. Arreglo: veinte, puntuados, con su porqué."],
      ],
    },
    // ── Resultado final ─────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "lanza",
      captions: [
        [0, "Comprobación final. Tu perfil, visto como lo ve alguien que no te conoce."],
        [5000, "La lista de Sales Navigator, con veinte leads y sus notas."],
        [9500, "HubSpot, con cinco contactos en estado Intentando contactar."],
        [14000, "Y la hoja: cinco invitaciones hoy y la próxima acción de cada persona, con fecha."],
        [19000, "Te toca: repasa la lista de comprobación y agenda tu rutina."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: perfil listo, veinte decisores puntuados y una secuencia en marcha."],
        [5500, "Te llevas la hoja, el playbook, los prompts, el CSV, el calendario y la portada."],
        [11000, "Siguiente challenge: crea una newsletter profesional desde cero."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "icp",
      title: "Define tu ICP y tu posicionamiento",
      minutes: 4,
      steps: [
        "Abre prospeccion-linkedin-b2b.xlsx › pestaña Supuestos.",
        "Cambia las celdas amarillas: plantilla mínima y máxima (C15:C16), tus sectores (E5:E12), países (G5:G8) y festivos (K5:K20).",
        "Ajusta los pesos si una señal te importa más (C5:C13). La suma ideal es 100.",
        "Escribe tus cinco líneas de posicionamiento con la plantilla de abajo. «A quién» tiene que poder buscarse: sector, tamaño, país y cargo.",
      ],
      copy: { label: "Copiar plantilla de posicionamiento", text: POSITION_TEMPLATE },
    },
    {
      id: "perfil",
      title: "Monta el proyecto de ChatGPT y deja tu perfil listo",
      minutes: 9,
      steps: [
        "chatgpt.com › Proyectos › Nuevo proyecto › nombre «Prospección LinkedIn» › Instrucciones: pega el texto de abajo con tus datos.",
        "Añadir archivos: sube playbook-prospeccion-linkedin.docx.",
        "En un chat del proyecto, pide los titulares (prompts-proyecto-chatgpt.md, prompt 1). LinkedIn › Yo › Ver perfil › lápiz de la introducción › Titular › Guardar.",
        "Pide el Acerca de (prompt 2) y pégalo en Acerca de. Sube tu portada de 1584 × 396 px (usa portada-linkedin-1584x396.png como referencia: texto a partir de x = 470).",
        "Destacado › Añadir › Enlace o Documento con tu recurso. Abierto a › Proporcionar servicios.",
        "linkedin.com/public-profile/settings › Editar tu URL personalizada: tu nombre, sin números.",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "lista",
      title: "Busca, guarda y puntúa tus 20 decisores",
      minutes: 9,
      steps: [
        "Sales Navigator › Búsqueda de leads › Todos los filtros: Geografía, Sector, Plantilla de la empresa (51–200), Función y Nivel de responsabilidad.",
        "Cargo actual: pega la booleana de abajo, adaptada a tus cargos.",
        "Activa «Ha publicado en LinkedIn en los últimos 30 días» y pulsa Guardar búsqueda (alertas). Crea otra con «Ha cambiado de empleo recientemente».",
        "Abre perfiles: si hay motivo, Guardar › lista nueva «Primeros 20» y añade una nota con el motivo.",
        "Pasa cada persona a la pestaña Prospectos (columnas B–N). Ordena por Score: la prioridad A es tu semana.",
        "Sin Sales Navigator: búsqueda normal › Personas, con la booleana en la barra y los filtros Ubicaciones, Empresa actual y Sector.",
      ],
      copy: { label: "Copiar búsqueda booleana", text: BOOLEAN_TITLE },
    },
    {
      id: "secuencia",
      title: "Escribe tu secuencia y envía las cinco primeras",
      minutes: 8,
      steps: [
        "En el proyecto de ChatGPT, pega el prompt de abajo con los datos y el motivo de tu primera persona A.",
        "Comprueba que la invitación tiene 200 caracteres o menos y no lleva enlaces ni oferta.",
        "Comenta su publicación (Día 0). Después: su perfil › Conectar (o Más › Conectar) › Añadir una nota › pega › Enviar.",
        "Repite con cinco personas A. En la hoja: fecha en «Invitación enviada» y Estado = Invitado.",
      ],
      copy: { label: "Copiar prompt para una persona", text: PROMPT_PERSON },
    },
    {
      id: "crm",
      title: "Importa tus 20 en HubSpot",
      minutes: 5,
      steps: [
        "Edita hubspot-import-prospectos.csv con tus 20 y guárdalo como CSV UTF-8.",
        "HubSpot › CRM › Contactos › Importar › Iniciar una importación › Archivo de tu ordenador › Un archivo › Un objeto › Contactos.",
        "Mapeo: First Name, Last Name, Job Title, Company Name, Lifecycle Stage y Lead Status se reconocen solos; «URL de LinkedIn», «Puntuacion ICP», «Prioridad» y «Motivo (senal)» › Crear nueva propiedad.",
        "Guarda la vista «Prospección LinkedIn» y crea una tarea con fecha para cada M1 cuando acepten.",
      ],
    },
    {
      id: "lanza",
      title: "Revisa y agenda tu rutina",
      minutes: 3,
      steps: [
        "Abre tu perfil público en una ventana de incógnito: titular, portada, Acerca de y Destacado.",
        "Comprueba en la hoja: 20 filas, 5 invitaciones con fecha y una «Próxima acción» en cada persona.",
        "Pon en tu calendario 25 minutos cada día laborable a las 9:00 y 10 minutos los viernes para retirar pendientes y mirar el Embudo.",
        "Programa tus cinco primeras publicaciones de calendario-contenido-20-dias.csv.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Playbook de prospección B2B en LinkedIn + prompts",
  template: LINKEDIN_TEMPLATE,
  filename: "playbook-prospeccion-linkedin-b2b.md",
  checklist: [
    { key: "titular", label: "Titular", detail: "Ayudo a [quién] a [resultado] | [cómo] | [prueba], en menos de 220 caracteres, sin «apasionado» ni emojis." },
    { key: "perfil", label: "Portada, Acerca de y Destacado", detail: "Portada 1584 × 396 con tu promesa; Acerca de de 1.200–1.500 caracteres con el problema en las 3 primeras líneas; un recurso en Destacado." },
    { key: "url", label: "URL y servicios", detail: "linkedin.com/in/tu-nombre sin números y «Proporcionar servicios» activado." },
    { key: "proyecto", label: "Proyecto de ChatGPT", detail: "Instrucciones con tu prueba real y las 7 reglas, y el playbook subido como archivo." },
    { key: "busqueda", label: "Búsquedas guardadas", detail: "Booleana en Cargo actual y señal de actividad, guardada con alertas; otra búsqueda con cambio de empleo." },
    { key: "lista", label: "Lista de 20 puntuada", detail: "20 leads en la lista «Primeros 20» con nota del motivo, y en la hoja con Score y Prioridad calculados." },
    { key: "secuencia", label: "Secuencia de 4 toques", detail: "Comentario, invitación de ≤ 200 caracteres sin oferta, M1 útil, M2 pregunta y M3 propuesta con salida amable." },
    { key: "invitaciones", label: "Primeras 5 enviadas", detail: "Cinco invitaciones a personas A, a mano, con fecha y estado «Invitado» en la hoja." },
    { key: "crm", label: "HubSpot", detail: "20 contactos importados con puntuación y motivo, vista guardada y tareas con fecha." },
    { key: "rutina", label: "Rutina y embudo", detail: "25 minutos diarios en el calendario y revisión semanal del Embudo; retira pendientes de más de 3 semanas." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Perfil optimizado, 20 decisores puntuados en tu CRM y tus primeras 5 invitaciones enviadas a mano.",
  template: "Hoja de prospección con puntuación y embudo, playbook, prompts de proyecto, CSV para HubSpot, calendario de contenido y portada.",
  checklist: "Titular, perfil, proyecto de IA, búsquedas guardadas, lista de 20, secuencia, primeras 5, CRM y rutina.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Encontrar y priorizar a quien decide",
      pick: {
        name: "LinkedIn Sales Navigator Core",
        signup: "https://www.linkedin.com/premium/products/?utype=sales_ss",
        why: "Filtros de señal (ha publicado, ha cambiado de empleo), booleana en Cargo actual, búsquedas guardadas con alertas, listas con notas y 50 InMail al mes.",
        plan: "Core: 120,99 €/mes o 1.088,88 €/año (precio publicado, sin IVA). Prueba gratuita con tarjeta si no has tenido otra en 365 días.",
        deal: { text: "Prueba gratuita (LinkedIn avisa por email 7 días antes del cobro) y un 25 % menos pagando Core por año.", url: "https://business.linkedin.com/sales-solutions/compare-plans" },
      },
      reason: "Para prospectar dentro de LinkedIn no tiene rival: es la única que ve la actividad real en LinkedIn (quién publicó esta semana, quién acaba de llegar a su empresa) y te deja guardar, anotar y recibir alertas sin salir de la plataforma ni incumplir sus condiciones. Apollo y Lusha dan emails y teléfonos y sirven para cualificar empresas, pero no ven esas señales; y la prueba de Core cubre de sobra este challenge.",
      alternatives: [
        {
          name: "Apollo.io",
          signup: "https://app.apollo.io/#/signup",
          why: "Base de datos B2B con filtros por tecnología, crecimiento y ofertas de empleo; útil para cualificar empresas antes de buscar en LinkedIn.",
          plan: "Plan gratuito con créditos limitados; Basic desde 49 $/usuario/mes con pago anual.",
        },
        {
          name: "Lusha",
          signup: "https://auth.lusha.com/signup",
          why: "Datos de contacto verificados y extensión de navegador; para pasar de LinkedIn a email sólo cuando haya base legal.",
          plan: "Gratis: 40 créditos/mes. Starter: 49,90 $/mes, o 37,45 $/mes con pago anual.",
          deal: { text: "Alrededor de un 25 % menos con pago anual en Starter, Pro y Premium.", url: "https://www.lusha.com/pricing/" },
        },
      ],
    },
    {
      job: "Escribir perfil, comentarios y mensajes sin sonar a plantilla",
      pick: {
        name: "ChatGPT (Proyectos)",
        signup: "https://chatgpt.com/auth/login",
        why: "Los Proyectos guardan instrucciones y archivos (tu playbook) para todos los chats del proyecto, también en el plan gratuito.",
        plan: "Gratis, con Proyectos incluidos. Plus: 20 $/mes (se cobra en euros con IVA según país).",
      },
      reason: "Lo decisivo aquí es que cada mensaje salga con tu posicionamiento, tu prueba real y tus reglas sin volver a pegarlos: los Proyectos de ChatGPT lo hacen en el plan gratuito. Claude escribe un español muy natural y también tiene Proyectos, pero gratis se queda en cinco; Gemini sirve con un Gem, pero no reúne instrucciones, archivos y chats en un mismo espacio de trabajo como un Proyecto.",
      alternatives: [
        {
          name: "Claude",
          signup: "https://claude.ai/login",
          why: "Redacción en español muy natural y Proyectos con instrucciones y archivos.",
          plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes, o 17 $/mes con pago anual (200 $).",
          deal: { text: "Pro a 17 $/mes pagando el año por adelantado, frente a 20 $ al mes.", url: "https://claude.com/pricing" },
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
      job: "Llevar el seguimiento y agendar la llamada",
      pick: {
        name: "HubSpot CRM (gratis)",
        signup: "https://app.hubspot.com/signup-hubspot/crm",
        why: "Gratis sin caducidad: importación de CSV, propiedades a medida, tareas con fecha, plantillas y enlace de reuniones para el Mensaje 3.",
        plan: "Gratis: 2 usuarios y 1.000 contactos, sin tarjeta. Planes de pago cuando los necesites.",
        deal: { text: "HubSpot for Startups: hasta un 90 % el primer año para startups en fase seed o serie A que cumplan los requisitos.", url: "https://www.hubspot.com/startups" },
      },
      reason: "Para tus primeros cientos de prospectos, HubSpot gratis hace todo lo que necesitas (importar, puntuar con propiedades propias, tareas y agenda) sin pagar ni caducar, y crece contigo. folk guarda contactos de LinkedIn en un clic y Pipedrive tiene el tablero más visual, pero los dos son de pago tras la prueba.",
      alternatives: [
        {
          name: "Pipedrive",
          signup: "https://www.pipedrive.com/en/register",
          why: "El tablero de embudo más claro y automatizaciones sencillas por etapa.",
          plan: "Sin plan gratuito. Prueba de 14 días sin tarjeta; Lite desde 14 $/usuario/mes con pago anual.",
        },
        {
          name: "folk",
          signup: "https://app.folk.app/",
          why: "CRM ligero con extensión que guarda contactos de LinkedIn en un clic y plantillas de mensaje.",
          plan: "Prueba de 14 días sin tarjeta. Standard: 24 $/usuario/mes con pago anual.",
          deal: { text: "Un 20 % menos con pago anual.", url: "https://www.folk.app/pricing" },
        },
      ],
    },
  ],
  files: [
    { file: "prospeccion-linkedin-b2b.xlsx", label: "Hoja de prospección (Excel / Google Sheets)", description: "Cinco pestañas: Instrucciones, Supuestos (pesos del ICP, embudo y festivos), Prospectos (20 de ejemplo con Score, Prioridad y fechas M1–M3 calculadas con WORKDAY), Embudo con gráficos y Escenarios. Rellena lo amarillo." },
    { file: "playbook-prospeccion-linkedin.docx", label: "Playbook de prospección", description: "ICP y puntuación, filtros exactos de Sales Navigator y búsqueda booleana, de la señal al mensaje, secuencia de 4 toques, respuestas a objeciones, rutina diaria y normas de LinkedIn y RGPD. Súbelo al proyecto de ChatGPT." },
    { file: "prompts-proyecto-chatgpt.md", label: "Instrucciones y prompts del proyecto", description: "Cómo montar el proyecto, las instrucciones con las 7 reglas y 6 prompts: titular, Acerca de, Destacado y portada, mensajes para una persona, respuestas y revisión semanal." },
    { file: "hubspot-import-prospectos.csv", label: "CSV para importar en HubSpot", description: "Los 20 prospectos de ejemplo con nombre, cargo, empresa, país, Lifecycle Stage, Lead Status, puntuación, prioridad y motivo. Sustitúyelos por los tuyos e impórtalo en Contactos › Importar." },
    { file: "calendario-contenido-20-dias.csv", label: "Calendario de contenido (20 días)", description: "Cuatro semanas de publicaciones con gancho, desarrollo, formato y llamada a la acción, para que tus prospectos te vean antes de la invitación. Ábrelo en Sheets o Notion." },
    { file: "portada-linkedin-1584x396.png", label: "Portada de perfil de ejemplo", description: "Imagen de 1584 × 396 px con la promesa del caso y el texto fuera de la zona que tapa la foto. Úsala como referencia de medidas y jerarquía para la tuya." },
  ],
  tricks: [
    { title: "Booleana en «Cargo actual», no en palabras clave", body: "El filtro Cargo actual de Sales Navigator acepta comillas, OR, AND y NOT en mayúsculas y paréntesis. Ponerla ahí (y no en la barra de palabras clave) evita resultados que sólo mencionan el cargo en algún lugar del perfil." },
    { title: "Dos búsquedas guardadas, dos señales", body: "Guarda una búsqueda con «Ha publicado en los últimos 30 días» y otra con «Ha cambiado de empleo recientemente». Sales Navigator te avisa de los leads nuevos que cumplen los filtros: tu lista se rellena sola cada semana." },
    { title: "Activa la prueba el día que vayas a usarla", body: "La prueba de Sales Navigator sólo vale si no has tenido otra en los últimos 365 días, pide tarjeta y LinkedIn avisa 7 días antes del cobro. Actívala cuando tengas el ICP hecho y pon un recordatorio dos días antes de que termine." },
    { title: "Reserva las notas personalizadas para la prioridad A", body: "En una cuenta gratuita, la nota tiene 200 caracteres y hay pocas al mes. Úsalas con las personas A; con las B, comenta primero su publicación y envía la invitación sin nota." },
    { title: "Retira pendientes los viernes, con cuidado", body: "Mi red › Gestionar › Enviadas › Retirar las de más de 3 semanas libera margen del límite semanal. Pero a quien le retiras una invitación no puedes volver a invitarle durante hasta 3 semanas: retira sólo a quien no vas a perseguir." },
    { title: "Mide tu SSI cada lunes", body: "linkedin.com/sales/ssi muestra tu Social Selling Index (0–100) en cuatro componentes. Anótalo cada semana: si sube «Interactuar con información», tus comentarios del Día 0 están funcionando." },
    { title: "«Proporcionar servicios» te pone en otro buscador", body: "Abierto a › Proporcionar servicios crea una página de servicios en tu perfil y te hace visible a quien busca ese servicio en LinkedIn. Elige los servicios que coincidan con tu titular." },
    { title: "Festivos fuera del calendario de mensajes", body: "WORKDAY (DIA.LAB en Excel en español) acepta un tercer argumento con los festivos. La hoja ya lo usa con la lista de Supuestos, columna K: sin ella, un M1 calculado para el 8 de diciembre caería en festivo. Añade los de tu comunidad y tu ciudad." },
  ],
};
