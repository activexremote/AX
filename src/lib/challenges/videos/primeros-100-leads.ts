import type { Deliverables, DeliversLine, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 06 · Consigue tus primeros 100 leads con IA
//
//  El caso que se construye en pantalla: «Cifra», un servicio inventado de
//  dirección financiera a tiempo parcial (CFO fraccional) para startups de
//  software de 10 a 50 personas en España y Portugal. No es un cliente ni una
//  marca real: es el tipo de servicio profesional, vendido en remoto, con el
//  que trabaja quien hace este challenge. Todas las cifras de la pantalla son
//  las del ejemplo.
//
//  Herramientas, por orden: Apollo (buscar prospectos), Clay (enriquecer y
//  puntuar con IA) y Google Sheets (la base comercial). Las tres tienen plan
//  gratuito; Apollo y Clay funcionan con créditos mensuales limitados, y el
//  guion lo dice en voz alta para que nadie se lleve una sorpresa.
// ══════════════════════════════════════════════════════════

export const ICP_TEMPLATE = `Sector:
Tamaño de empresa:
Zona:
Quién decide (cargos):
Señal de que lo necesitan ahora:
A quién NO quiero:`;

export const ICP_EXAMPLE = `Sector: software B2B (SaaS)
Tamaño de empresa: de 10 a 50 personas
Zona: España y Portugal
Quién decide (cargos): CEO, cofundador o responsable de finanzas
Señal de que lo necesitan ahora: ronda reciente o contratando
A quién NO quiero: agencias, consultoras o empresas con CFO`;

export const PROMPT_SENAL = `Visita la web de la empresa: [columna Web].
En una sola frase de menos de 20 palabras, dime a qué se dedica y a quién vende.
Si ves señales de que está creciendo (ofertas de empleo, ronda de inversión reciente, apertura de mercados), añádelas.
Si no encuentras información fiable, responde exactamente: Sin datos.
No inventes nada.`;

export const PROMPT_ENCAJE = `Este es mi cliente ideal:
[pega aquí tu ICP]

Puntúa de 1 a 5 cuánto encaja esta empresa con ese perfil:
Empresa: [columna Empresa] · Sector: [columna Sector] · Personas: [columna Empleados] · Resumen: [columna Señal]
Responde sólo con el número, un guion y el motivo en menos de 12 palabras.
Si la empresa está en la lista de «A quién NO quiero», responde 1.`;

export const SHEET_HEADER = `Nombre	Cargo	Empresa	Web	Email	Email verificado	Empleados	Señal	Encaje (1-5)	Puntuación	Fuente	Base legal	Estado	Próximo paso`;

export const SCORE_FORMULA = `=I2*15+SI(H2<>"Sin datos";15;0)+SI(F2="Verificado";10;0)`;

export const LEADS_TEMPLATE = `# Plantilla · Sistema de 100 leads (45 MIN CHALLENGE)

## 1. Cliente ideal (ICP)
${ICP_TEMPLATE}

## 2. Búsqueda en Apollo
- Filtros de persona: cargos (Job titles), ubicación, número de empleados, sector o palabras clave.
- Excluye lo que no quieres: palabras clave negativas y empresas que ya son clientes.
- Añade los resultados que encajan a una lista («Primeros 100»).
- Exporta a CSV. Si no te quedan créditos para ver emails, exporta sin ellos: Clay los busca.

## 3. Enriquecimiento en Clay
- Tabla nueva → importa el CSV de Apollo.
- Columna «Buscar email de trabajo» (cascada de proveedores) → columna «Validar email».
- Columna de IA «Señal» con el prompt 1.
- Columna de IA «Encaje» con el prompt 2.
- Prueba con 10 filas antes de lanzarlo a toda la tabla: cada fila gasta créditos.
- Filtra: email válido y encaje 3 o más. Exporta a CSV.

## 4. Base comercial en Google Sheets
Cabecera (pégala en la fila 1):
${SHEET_HEADER}

Puntuación (celda J2, arrástrala hacia abajo; máximo 100):
${SCORE_FORMULA}

- Datos › Limpieza de datos › Quitar duplicados (por Email).
- Estado: desplegable con Nuevo · Contactado · Respondió · Reunión · Descartado.
- Formato condicional: Puntuación ≥ 70 en verde.
- Ordena por Puntuación: tus 20 primeros son los 20 de arriba.

## 5. Protección de datos (B2B en Europa)
- Sólo datos profesionales (email de trabajo, cargo, empresa).
- Columna Fuente en cada fila: de dónde salió el dato y cuándo.
- Base legal: interés legítimo, documentado en una nota de una página.
- En el primer mensaje: quién eres, por qué escribes, de dónde sale su dato y cómo dejar de recibir mensajes.
- Si alguien pide que lo borres, lo borras de la hoja y de las herramientas.
- Nada de listas compradas ni de extraer datos de webs cuyas condiciones lo prohíben.
- Esto es una guía práctica, no asesoría legal: si tienes dudas sobre tu caso, consúltalo.

## Prompts

### Prompt 1 · Señal
${PROMPT_SENAL}

### Prompt 2 · Encaje
${PROMPT_ENCAJE}
`;

export const VIDEO: VideoScript = {
  slug: "primeros-100-leads",
  scenes: [
    // ── 00–05 · El objetivo ──────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy construyes tu primera base comercial: cien personas a las que tiene sentido escribir."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 21000,
      captions: [
        [0, "Este es el resultado: una hoja con cien leads, cada uno con su email de trabajo verificado."],
        [6000, "Con una frase que explica qué hace su empresa y si está creciendo…"],
        [11000, "…y una puntuación que te dice por quién empezar."],
        [15500, "No es una lista para mandar correos en masa. Es tu mapa para vender."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 16000,
      captions: [
        [0, "Usaremos tres herramientas, las tres con plan gratuito."],
        [3800, "Apollo, para encontrar a las personas que deciden."],
        [7600, "Clay, para completar sus datos y puntuarlos con IA."],
        [11200, "Y Google Sheets, donde vive tu base comercial."],
      ],
    },
    // ── 05–10 · Preparación ─────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 16000,
      captions: [
        [0, "Abre estas cuentas antes de empezar."],
        [3200, "Apollo, con tu email de trabajo."],
        [6600, "Clay, en su plan gratuito."],
        [9800, "Las dos funcionan con créditos al mes: úsalos sólo en quien encaje."],
        [12800, "Y tu cuenta de Google, para Sheets."],
      ],
    },
    {
      id: "icp",
      chapter: "preparacion",
      ms: 25000,
      checkpoint: "icp",
      captions: [
        [0, "Antes de buscar a nadie, decide a quién buscas."],
        [4200, "Nuestro caso de ejemplo es Cifra: finanzas a tiempo parcial para startups de software."],
        [10000, "Sector, tamaño, zona y quién decide."],
        [14000, "Una señal de que lo necesitan ahora. Y, muy importante, a quién no quieres."],
        [20500, "Te toca: escribe tu cliente ideal en seis líneas."],
      ],
    },
    // ── 10–35 · Workshop ────────────────────────────────
    {
      id: "apollo-filtros",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Abrimos Apollo y vamos a la búsqueda de personas."],
        [4500, "Traducimos el cliente ideal a filtros: primero, los cargos."],
        [9500, "Ubicación: España y Portugal. Tamaño: de once a cincuenta empleados."],
        [15500, "Sector: software. Y excluimos agencias y consultoras."],
        [21000, "De más de mil resultados bajamos a doscientos catorce. Eso ya es una lista con sentido."],
      ],
    },
    {
      id: "apollo-lista",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "busca",
      captions: [
        [0, "Seleccionamos los que encajan y los guardamos en una lista: «Primeros 100»."],
        [6000, "Exportamos a CSV."],
        [9000, "Si no te quedan créditos para ver los emails, no pasa nada: exporta sin ellos."],
        [14000, "Clay los buscará en el siguiente paso."],
        [17500, "Te toca: haz tu búsqueda y exporta tu lista."],
      ],
    },
    {
      id: "clay-importar",
      chapter: "workshop",
      ms: 19000,
      captions: [
        [0, "Pasamos a Clay. Creamos una tabla e importamos el CSV."],
        [5500, "Cada fila es una persona. Cada columna, un dato."],
        [10500, "Y aquí está la gracia de Clay: puedes añadir columnas que se rellenan solas."],
        [15500, "Vamos a por la primera."],
      ],
    },
    {
      id: "clay-enriquecer",
      chapter: "workshop",
      ms: 25000,
      captions: [
        [0, "Añadimos la columna «buscar email de trabajo»."],
        [4500, "Clay prueba varios proveedores en cascada hasta que uno lo encuentra."],
        [10000, "Después, otra columna para validarlo: verificado, arriesgado o no válido."],
        [16000, "Los no válidos se quedan fuera. Escribir a un email que rebota daña tu dominio."],
        [21500, "En el ejemplo, ciento doce encontrados a la primera."],
      ],
    },
    {
      id: "clay-ia",
      chapter: "workshop",
      ms: 25000,
      checkpoint: "enriquece",
      captions: [
        [0, "Ahora, la IA. Una columna que visita la web de cada empresa."],
        [5000, "Le pedimos una frase: a qué se dedica y si hay señales de que está creciendo."],
        [11000, "Y otra que puntúa del uno al cinco cuánto encaja con tu cliente ideal."],
        [16500, "Fíjate: si no sabe algo, le pedimos que diga «Sin datos». Nada de inventar."],
        [21000, "Te toca: enriquece tu tabla en Clay."],
      ],
    },
    {
      id: "sheets-base",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Exportamos de Clay y lo llevamos a Google Sheets."],
        [4500, "Esta es la cabecera: quién es, cómo contactarle y qué sabemos."],
        [10000, "Y dos columnas que casi nadie pone: la fuente del dato y su base legal."],
        [15500, "Quitamos duplicados por email: Datos, Limpieza de datos."],
        [19000, "Ciento cuatro filas. Cuatro repetidas, fuera."],
      ],
    },
    {
      id: "sheets-puntuacion",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "base",
      captions: [
        [0, "Ahora, la puntuación. Una fórmula sencilla."],
        [4000, "El encaje pesa más. Suman la señal de crecimiento y el email verificado."],
        [10000, "La arrastramos hacia abajo y ordenamos de mayor a menor."],
        [14500, "Un desplegable de estado para saber en qué punto está cada persona."],
        [19500, "Te toca: monta tu base comercial."],
      ],
    },
    // ── 35–40 · Optimización ────────────────────────────
    {
      id: "rgpd",
      chapter: "optimizacion",
      ms: 23000,
      captions: [
        [0, "Una parada importante: los datos son de personas."],
        [4000, "En Europa, para contactar con empresas puedes apoyarte en el interés legítimo, si lo documentas."],
        [10000, "Sólo datos profesionales, y apunta de dónde salió cada uno…"],
        [14000, "…y en el primer mensaje di quién eres y cómo dejar de recibir correos."],
        [19000, "Si alguien te pide que borres sus datos, se borran. Siempre."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 20000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Una lista enorme de gente que no encaja. Mejor cien buenos que mil regulares."],
        [8500, "Escribir sin verificar el email."],
        [12500, "Y no apuntar ni la fuente ni el estado: a la semana ya no sabes a quién escribiste."],
      ],
    },
    // ── 40–45 · Resultado final ─────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      checkpoint: "prioriza",
      captions: [
        [0, "Comprobación final. Filtramos: email verificado y encaje de tres o más."],
        [6000, "Cien leads. Ni uno sin fuente."],
        [10000, "Los veinte primeros, en verde: por ahí empiezas mañana."],
        [15000, "Abrimos uno al azar y revisamos que la señal tenga sentido."],
        [19500, "Te toca: revisa tu base y elige tus veinte primeros."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tienes cien leads, enriquecidos y priorizados."],
        [5500, "Te llevas la plantilla del sistema, los prompts de Clay y el checklist."],
        [11000, "Siguiente challenge: crea tu primer sistema de ventas automatizado."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "icp",
      title: "Define tu cliente ideal",
      minutes: 4,
      steps: [
        "Copia la plantilla y rellena las seis líneas pensando en un cliente que ya tengas o que te encantaría tener.",
        "Escribe los cargos exactos tal como aparecerían en un perfil profesional.",
        "La última línea es la más útil: lo que excluyes te ahorra créditos.",
      ],
      copy: { label: "Copiar plantilla del cliente ideal", text: ICP_TEMPLATE },
    },
    {
      id: "busca",
      title: "Busca y exporta en Apollo",
      minutes: 8,
      steps: [
        "Entra en Apollo → búsqueda de personas (People).",
        "Aplica los filtros: cargos, ubicación, número de empleados y sector o palabras clave. Excluye lo que no quieres.",
        "Selecciona entre 120 y 150 personas que encajen y guárdalas en una lista nueva.",
        "Exporta la lista a CSV (con o sin email, según los créditos que te queden).",
      ],
    },
    {
      id: "enriquece",
      title: "Enriquece tu tabla en Clay",
      minutes: 10,
      steps: [
        "En Clay, crea una tabla nueva e importa el CSV de Apollo.",
        "Añade una columna de enriquecimiento para buscar el email de trabajo y otra para validarlo.",
        "Añade una columna de IA con el prompt «Señal» (escribe / para insertar la columna Web).",
        "Añade otra con el prompt «Encaje» y tu ICP. Prueba con 10 filas antes de lanzarlo a toda la tabla.",
        "Filtra email válido y encaje 3 o más, y exporta a CSV.",
      ],
      copy: { label: "Copiar prompt «Señal»", text: PROMPT_SENAL },
    },
    {
      id: "base",
      title: "Monta tu base en Google Sheets",
      minutes: 8,
      steps: [
        "Hoja nueva → pega la cabecera en la fila 1 e importa el CSV de Clay debajo.",
        "Rellena Fuente («Apollo + Clay, fecha») y Base legal («Interés legítimo B2B») en todas las filas.",
        "Datos › Limpieza de datos › Quitar duplicados, marcando la columna Email.",
        "Pega la fórmula de puntuación en J2 y arrástrala. Ordena de mayor a menor.",
        "Insertar › Desplegable en la columna Estado.",
      ],
      copy: { label: "Copiar fórmula de puntuación", text: SCORE_FORMULA },
    },
    {
      id: "prioriza",
      title: "Revisa y elige tus 20 primeros",
      minutes: 5,
      steps: [
        "Cuenta las filas con email verificado y encaje 3 o más: tu objetivo son 100.",
        "Abre cinco filas al azar y comprueba que la señal y el cargo son correctos.",
        "Marca en verde los 20 de mayor puntuación y escribe su próximo paso.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  template: LEADS_TEMPLATE,
  filename: "plantilla-sistema-100-leads.md",
  checklist: [
    { key: "icp", label: "Cliente ideal", detail: "Seis líneas escritas, con cargos concretos y una lista de exclusiones." },
    { key: "volumen", label: "100 leads", detail: "Cien filas que cumplen tu ICP, sin duplicados por email." },
    { key: "emails", label: "Emails verificados", detail: "Todos los emails pasan la validación; los no válidos están fuera." },
    { key: "senal", label: "Señal y encaje", detail: "Cada fila tiene la frase de la IA y su encaje de 1 a 5, revisados en cinco filas al azar." },
    { key: "puntuacion", label: "Puntuación", detail: "La fórmula está en toda la columna y la hoja está ordenada de mayor a menor." },
    { key: "fuente", label: "Fuente y base legal", detail: "Ninguna fila sin origen del dato; nota de interés legítimo guardada." },
    { key: "estado", label: "Estado y próximo paso", detail: "Desplegable de estado en la hoja y próximo paso escrito para los 20 primeros." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu base comercial con 100 leads verificados, enriquecidos y priorizados.",
  template: "El sistema en 5 pasos (ICP, Apollo, Clay, Sheets, RGPD) + los prompts de Clay.",
  checklist: "ICP, volumen, emails verificados, señal, puntuación, fuente y estado.",
};
