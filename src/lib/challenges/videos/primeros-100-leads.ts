import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 06 · Consigue tus primeros 100 leads con IA · versión PRO
//
//  El caso que se construye en pantalla: «Cifra», un servicio inventado de
//  dirección financiera a tiempo parcial (CFO fraccional) para startups de
//  software de 10 a 50 personas en España y Portugal. No es un cliente ni una
//  marca real. Personas, empresas y dominios de las tablas también son
//  inventados (dominio .example, que nunca llega a nadie).
//
//  El sistema, por orden: ICP → Apollo (buscar, 0 créditos) → Clay (email en
//  cascada + dos columnas de IA) → ZeroBounce (verificar) → la hoja de
//  puntuación (cifra-base-100-leads.xlsx) → HubSpot (CRM, con base legal).
//  Todo cabe en los planes gratuitos; el guion dice cuántos créditos gasta
//  cada paso para que nadie se lleve una sorpresa.
//
//  Las cifras del ejemplo cuadran con los descargables (scripts/challenges/
//  primeros-100-leads/build.py): 130 en la lista de Apollo → 126 con email →
//  111 «valid» → 104 con encaje ≥ 3 → 100 cualificados (30 A · 50 B · 20 C).
// ══════════════════════════════════════════════════════════

export const ICP_TEMPLATE = `Sector:
Tamaño:
Zona:
Quién decide:
Señal de que lo necesitan ahora:
A quién NO quiero:`;

export const ICP_EXAMPLE = `Sector: software B2B con producto propio (SaaS)
Tamaño: de 10 a 50 personas
Zona: España y Portugal
Quién decide: CEO, cofundador/a, finanzas u operaciones
Señal de que lo necesitan ahora: ronda en 12 meses o contratando finanzas
A quién NO quiero: agencias, consultoras, empresas con CFO`;

export const PROMPT_SENAL = `Eres analista de prospección B2B. Investiga la empresa {{Company Name}} ({{Domain}}).
Consulta SOLO su web corporativa, su página de empleo y notas de prensa públicas.

Devuelve:
- categoria: exactamente una de estas cinco, sin cambiar ni una letra:
  "Ronda ≤ 12 meses" | "Contratando finanzas" | "Contratando (otros)" | "Expansión internacional" | "Sin señal"
  Si hay varias, elige la primera de la lista que se cumpla.
- frase: menos de 20 palabras en español. Formato: "Hace <producto> para <cliente>; <señal>."
- fuente_url: la URL donde has visto la señal.

Reglas:
- Si no encuentras información fiable: categoria = "Sin señal", frase = "Sin datos", fuente_url = "".
- No inventes cifras, fechas ni nombres de inversores.
- No uses datos personales de nadie: sólo información de la empresa.`;

export const PROMPT_ENCAJE = `Este es mi cliente ideal (ICP):
<pega aquí tu ICP de 6 líneas>

Empresa: {{Company Name}} · Web: {{Domain}} · Empleados: {{Employees}} · País: {{Country}}
Cargo de la persona: {{Title}}
Lo que sabemos: {{Señal.frase}}

Puntúa de 1 a 5 cuánto encaja con el ICP:
5 = encaja en sector, tamaño y cargo, y tiene señal
4 = encaja en sector, tamaño y cargo, sin señal clara
3 = encaja en sector y tamaño; cargo o datos dudosos
2 = falla un criterio importante (tamaño, sector o ya tiene CFO)
1 = está en «A quién NO quiero»

Devuelve encaje (sólo el número) y motivo (menos de 12 palabras, en español).
Si falta información, no subas la nota: elige la más baja que puedas justificar.`;

/** La fórmula de la columna V de la pestaña Leads (sintaxis inglesa, como la guarda el .xlsx). */
export const SCORE_FORMULA = `=IF(OR(T2="Sí",U2="Sí",L2="invalid"),0,O2*Supuestos!$C$5+IFERROR(VLOOKUP(M2,Supuestos!$B$19:$C$23,2,FALSE),0)+IFERROR(VLOOKUP(E2,Supuestos!$B$13:$C$16,2,FALSE),0)+IF(L2="valid",Supuestos!$C$6,IF(L2="catch-all",Supuestos!$C$7,0)))`;

export const APOLLO_FILTERS = `Search › People
Job Titles: CEO · Founder · Co-founder · Head of Finance · COO
Contact location: Spain · Portugal
# Employees: 11–20 · 21–50
Industry & Keywords: Computer Software · palabras clave: SaaS
Exclude keywords: agency · consulting · outsourcing
Email Status: Verified
Señales (búsqueda aparte): Funding › Last round en 12 meses · Job Postings › finance`;

export const ART14_LINE = `Te escribo porque tu perfil profesional como [cargo] en [empresa] encaja con lo que hacemos. Obtuve tus datos profesionales de [Apollo.io / la web de tu empresa] el [fecha]. Responsable: [empresa, email]. Base: interés legítimo. Puedes oponerte o pedir que los borre respondiendo «baja».`;

export const LEADS_TEMPLATE = `# Sistema de 100 leads · Playbook PRO (45 MIN CHALLENGE)

Caso de ejemplo inventado: «Cifra», dirección financiera a tiempo parcial para startups de software (ES · PT).
Descargables: cifra-base-100-leads.xlsx · hubspot-importar-100-leads.csv · prompts-clay-y-reglas.md · rgpd-interes-legitimo-b2b.docx · playbook-primeros-100-leads.pdf

## 0. El embudo que vas a construir
130 en la lista de Apollo → 126 con email → 111 «valid» en ZeroBounce → 104 con encaje ≥ 3 → **100 cualificados** (30 A · 50 B · 20 C) → HubSpot.

## 1. ICP en 6 líneas
\`\`\`
${ICP_EXAMPLE}
\`\`\`
La última línea es la que más ahorra: lo que excluyes no gasta créditos.

## 2. Apollo · buscar sin gastar
Buscar, filtrar y guardar búsquedas cuesta 0 créditos. Sólo gastas al ver un email (1 crédito) o un móvil (8).
\`\`\`
${APOLLO_FILTERS}
\`\`\`
- Guarda la búsqueda (Save search) para recibir las altas nuevas.
- Selecciona ~130 y **Add to list** › «Cifra · Primeros 100».
- Revela el email sólo de los 75 primeros (los créditos del plan Free); los demás, sin email: Clay los busca.
- Export › CSV.

## 3. Clay · email en cascada y dos columnas de IA
1. New › Table › Import CSV. Free: 200 filas por tabla, 100 data credits y 500 actions al mes.
2. + Add column › Add enrichment › **Find work email** (waterfall). Condición: *Only run if Email is empty*.
3. + Add column › **Use AI** con búsqueda web › prompt «Señal» (salidas: categoria, frase, fuente_url).
4. + Add column › **Use AI** › prompt «Encaje» con tu ICP (salidas: encaje 1–5, motivo).
5. Ejecuta sólo **10 filas**, revisa esas 10 webs, corrige el prompt y luego **Run all**.
6. Filtra Email is not empty › Export › CSV (en el orden A–S de la pestaña Leads). El encaje lo aplica la hoja: así puedes cambiar el mínimo sin volver a Clay.

### Prompt «Señal»
\`\`\`
${PROMPT_SENAL}
\`\`\`

### Prompt «Encaje»
\`\`\`
${PROMPT_ENCAJE}
\`\`\`

## 4. ZeroBounce · verificar antes de escribir
- Validate › Upload file › elige la columna Email › Validate.
- valid = cualifica · catch-all = no se puede confirmar (LinkedIn o revisión manual) · invalid = fuera · unknown = repite en 24–48 h.
- Freemium: 100 validaciones al mes con dominio de empresa. Si te faltan, MillionVerifier regala 100 créditos al registrarte (no caducan); o filtra encaje ≥ 3 en Clay antes de validar.

## 5. La hoja de puntuación (cifra-base-100-leads.xlsx)
- Pega el CSV en la pestaña **Leads** (A–S). Las columnas T–X se calculan solas.
- Puntuación 0–100: encaje × 10 + señal (hasta 25) + cargo (hasta 15) + email valid (10).
\`\`\`
${SCORE_FORMULA}
\`\`\`
- Tier A ≥ 90 · B ≥ 70 · C el resto (umbral editable en **Supuestos**).
- **Supresión**: quien pide la baja va ahí para siempre; la fila queda bloqueada.
- **Dashboard**: el embudo debe acabar en 100.

## 6. HubSpot · el CRM
1. Configuración › Privacidad y consentimiento › activa las funciones del RGPD.
2. Crea las propiedades: Puntuación ICP (número), Tier ICP (desplegable A/B/C), Señal de compra, Fuente del dato.
3. Contactos › Importar › Archivo de tu equipo › Un archivo › Un objeto › Contactos.
4. Usa hubspot-importar-100-leads.csv como modelo de cabeceras: se mapean solas.
5. Base legal: «Legitimate interest – prospect/lead» (interés legítimo – cliente potencial).
6. Vista guardada: Tier ICP = A, ordenada por Puntuación ICP.

## 7. RGPD y canal (B2B en Europa)
- Sólo datos profesionales. Fuente y fecha en cada fila.
- Interés legítimo documentado (rgpd-interes-legitimo-b2b.docx: test de finalidad, necesidad y ponderación).
- Informa en el primer contacto (art. 14 RGPD): de dónde sale el dato y cómo oponerse.
- En España, el art. 21 de la LSSI prohíbe el email comercial no solicitado ni autorizado: primer contacto por LinkedIn o teléfono de la empresa, y email sólo a quien lo pide.
- Nada de listas compradas ni de extraer datos de webs cuyas condiciones lo prohíben.
- Guía práctica, no asesoría legal: confírmalo con un profesional.

Línea informativa (art. 14) para el primer mensaje:
> ${ART14_LINE}

## 8. QA antes de escribir a nadie
| Control | OK si… |
|---|---|
| Volumen | Dashboard › CUALIFICAN ≥ 100 |
| Rebotes | 100 % «valid» entre los cualificados |
| IA | 5 filas al azar: la frase coincide con la web |
| Supresión | «No» en todos los cualificados |
| Trazabilidad | Fuente, fecha y base legal en todas las filas |
`;

export const VIDEO: VideoScript = {
  slug: "primeros-100-leads",
  scenes: [
    // ── El objetivo ─────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "Hoy montas un sistema que encuentra, verifica y prioriza a cien personas que deciden."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado: cien leads en tu CRM, cada uno con su email verificado."],
        [5500, "Con una señal de compra que ha encontrado la IA en la web de su empresa…"],
        [10500, "…una puntuación de cero a cien y un tier: A, B o C."],
        [15500, "Y detrás, la hoja que lo calcula todo: el embudo de ciento treinta a cien."],
      ],
    },
    {
      id: "sistema",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "El sistema tiene seis pasos, y cada uno filtra al anterior."],
        [4500, "Defines a quién buscas. Apollo encuentra a las personas, sin gastar créditos."],
        [10000, "Clay busca los emails que faltan y la IA investiga cada empresa."],
        [15000, "ZeroBounce verifica. Tu hoja puntúa. Y HubSpot guarda los cien buenos."],
      ],
    },
    // ── Preparación ─────────────────────────────────────
    {
      id: "comparativa",
      chapter: "preparacion",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas. Te explicamos por qué elegimos una."],
        [5500, "Para buscar: Apollo, frente a Sales Navigator y Lusha. Apollo filtra por señales y exporta desde el plan gratuito."],
        [12500, "Para enriquecer: Clay, frente a Databar y Bitscale. Clay combina varios proveedores en cascada y la IA en la misma tabla."],
        [19000, "Para verificar: ZeroBounce, con cien validaciones gratis al mes."],
        [23000, "Y para el CRM: HubSpot, gratis hasta mil contactos y con campos de RGPD."],
      ],
    },
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Abre estas cuentas, siempre con tu email de empresa."],
        [3800, "Con un Gmail, Apollo y ZeroBounce te dan menos créditos."],
        [8000, "Apollo: apollo punto io, barra sign-up. Clay: app punto clay punto com, barra signup."],
        [14000, "ZeroBounce: el registro de miembros. HubSpot: el alta directa del CRM gratuito."],
        [19000, "Tienes todos los enlaces exactos debajo del vídeo, en la ficha de herramientas."],
      ],
    },
    {
      id: "icp",
      chapter: "preparacion",
      ms: 26000,
      checkpoint: "icp",
      captions: [
        [0, "Antes de buscar a nadie, decide a quién buscas."],
        [4000, "Nuestro caso de ejemplo es Cifra: finanzas a tiempo parcial para startups de software."],
        [9500, "Sector, tamaño, zona y quién decide. Cada línea se convierte en un filtro de Apollo."],
        [15500, "La señal dice por qué ahora: una ronda reciente, o que contratan a alguien de finanzas."],
        [21000, "Te toca: escribe tu cliente ideal en seis líneas."],
      ],
    },
    // ── Workshop ────────────────────────────────────────
    {
      id: "apollo-filtros",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Abrimos Apollo, Search, People. Empezamos con cuarenta y ocho mil personas."],
        [5000, "Cargos: CEO, Founder, Co-founder, Head of Finance y COO."],
        [10000, "Ubicación: España y Portugal. Tamaño: de once a cincuenta empleados."],
        [15500, "Sector, software. Excluimos agencias, consultoras y outsourcing."],
        [21000, "Y Email Status, Verified. Quedan doscientas catorce. Todo esto, sin gastar un crédito."],
      ],
    },
    {
      id: "apollo-senales",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "Ahora el truco: buscar por señal, no sólo por perfil."],
        [4000, "Funding: última ronda en los últimos doce meses."],
        [8500, "Job Postings: empresas con ofertas de finanzas abiertas."],
        [13000, "Guardamos la búsqueda. Apollo te avisará cuando aparezcan empresas nuevas que encajen."],
        [18000, "Esas, con señal, irán primero en la lista."],
      ],
    },
    {
      id: "apollo-lista",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "busca",
      captions: [
        [0, "Seleccionamos ciento treinta y las añadimos a una lista: Cifra, Primeros 100."],
        [6000, "Ver un email cuesta un crédito. El plan gratuito da setenta y cinco al mes."],
        [11000, "Así que revelamos el email de los setenta y cinco primeros. Ni un móvil: cuestan ocho."],
        [16500, "Exportamos a CSV. Los otros cincuenta y cinco salen sin email: Clay los busca."],
        [21500, "Te toca: haz tu búsqueda, crea tu lista y exporta."],
      ],
    },
    {
      id: "clay-importar",
      chapter: "workshop",
      ms: 22000,
      captions: [
        [0, "En Clay: New, Table, Import CSV."],
        [4500, "Cada fila es una persona. Cada columna, un dato."],
        [9000, "El plan gratuito admite doscientas filas por tabla: ciento treinta caben de sobra."],
        [14500, "Y lo mejor de Clay: añades columnas que se rellenan solas."],
        [18500, "Add column, Add enrichment."],
      ],
    },
    {
      id: "clay-email",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Find work email, en cascada: Clay pregunta a un proveedor tras otro hasta que uno lo encuentra."],
        [6500, "Entradas: nombre, apellido y dominio de la empresa."],
        [11000, "Y la condición que te ahorra la mitad: sólo si el email está vacío."],
        [16000, "Así no pagas por los setenta y cinco que ya trajiste de Apollo."],
        [20500, "Resultado: cincuenta y uno encontrados de cincuenta y cinco. Unos cincuenta y cinco créditos de cien."],
      ],
    },
    {
      id: "clay-ia",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Ahora la IA. Add column, Use AI, con búsqueda web."],
        [4500, "El prompt de la señal: investiga la web, la página de empleo y la prensa."],
        [10500, "Le obligamos a elegir una de cinco categorías exactas. Así luego se puede puntuar."],
        [16500, "Y si no encuentra nada fiable, responde Sin datos. Nada de inventar."],
        [21500, "Primero, sólo diez filas. Abrimos esas diez webs y comprobamos."],
      ],
    },
    {
      id: "clay-encaje",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "enriquece",
      captions: [
        [0, "Segunda columna de IA: el encaje con tu ICP, del uno al cinco, y el motivo."],
        [6000, "Fíjate en Vértice Digital: es una agencia, encaje uno. Fuera."],
        [11000, "Las diez filas están bien. Ahora sí: Run all."],
        [15000, "Filtramos las filas con email y exportamos ciento veintiséis. El encaje lo aplicará la hoja."],
        [19500, "Te toca: enriquece tu tabla en Clay."],
      ],
    },
    {
      id: "zerobounce",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "verifica",
      captions: [
        [0, "Antes de escribir a nadie, verificamos. ZeroBounce, Validate, Upload file."],
        [5500, "Cien validaciones gratis al mes. Las veintiséis que faltan, con los cien créditos de bienvenida de MillionVerifier."],
        [10000, "Ciento once valid. Ocho invalid: rebotarían."],
        [14500, "Seis catch-all: el servidor acepta todo y no se puede confirmar. No cuentan."],
        [20000, "Te toca: valida tu lista y descarga los resultados."],
      ],
    },
    {
      id: "sheets-puntuacion",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Abrimos la plantilla, cifra base cien leads, y pegamos en la pestaña Leads."],
        [5500, "La puntuación sale sola: el encaje vale hasta cincuenta puntos."],
        [11000, "La señal suma hasta veinticinco, el cargo hasta quince y el email valid, diez."],
        [17000, "Los pesos están en la pestaña Supuestos. Cámbialos y todo se recalcula."],
        [22000, "Duplicados y lista de supresión se detectan solos: esa fila puntúa cero."],
      ],
    },
    {
      id: "sheets-dashboard",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "puntua",
      captions: [
        [0, "El Dashboard enseña el embudo entero."],
        [3800, "Ciento veintiséis importados. Ciento once valid. Ciento cuatro con encaje."],
        [9000, "Y cien cualifican: treinta en tier A, cincuenta en B y veinte en C."],
        [14500, "Abajo, por qué se cayó cada uno. Así sabes qué filtro tocar la próxima vez."],
        [18500, "Te toca: puntúa tu base."],
      ],
    },
    {
      id: "hubspot-import",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Último paso: HubSpot. Primero, Configuración, Privacidad y consentimiento: activa el RGPD."],
        [6500, "Crea las propiedades: Puntuación ICP, Tier ICP, Señal de compra y Fuente del dato."],
        [12000, "Contactos, Importar, archivo de tu equipo, un objeto, contactos."],
        [17000, "Usa nuestro CSV como modelo: las cabeceras se mapean solas."],
        [22000, "Y la base legal: interés legítimo, cliente potencial."],
      ],
    },
    {
      id: "hubspot-vista",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "crm",
      captions: [
        [0, "Cien contactos importados. Ni un error."],
        [4000, "Creamos una vista: Tier ICP igual a A, ordenada por puntuación."],
        [9000, "Estado del lead: Nuevo. Cuando escribas, lo cambias."],
        [13500, "Esta vista es tu lista de la semana."],
        [17500, "Te toca: importa tus cien en HubSpot."],
      ],
    },
    // ── Optimización ────────────────────────────────────
    {
      id: "rgpd",
      chapter: "optimizacion",
      ms: 28000,
      captions: [
        [0, "Una parada importante: son datos de personas."],
        [4000, "Te llevas una evaluación de interés legítimo: finalidad, necesidad y ponderación."],
        [10000, "En el primer contacto di de dónde sacaste su dato y cómo oponerse. Es el artículo catorce del RGPD."],
        [16500, "Y el canal tiene su propia ley. En España, la LSSI prohíbe el email comercial no solicitado."],
        [22500, "Por eso Cifra empieza por LinkedIn o por teléfono. Confírmalo con un profesional."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Cuatro errores que vemos siempre, y su arreglo."],
        [3500, "Revelar móviles en Apollo: ocho créditos cada uno. Sólo emails."],
        [8500, "Lanzar la IA en toda la tabla sin probar. Primero, diez filas."],
        [13500, "Contar los catch-all como buenos. No lo son."],
        [18000, "Y borrar a quien pidió la baja, en vez de guardarlo en supresión."],
      ],
    },
    {
      id: "escalar",
      chapter: "optimizacion",
      ms: 22000,
      captions: [
        [0, "¿Y cuando quieras mil leads al mes?"],
        [3500, "Los planes gratuitos se quedan cortos. La pestaña Créditos te dice cuánto te falta."],
        [9000, "Si eres una startup, mira los programas: Apollo hace un cincuenta por ciento el primer año."],
        [14000, "HubSpot, hasta un noventa por ciento. Clay deja probar sus planes de pago catorce días."],
        [18500, "Cada uno tiene sus condiciones: compruébalas en su web."],
      ],
    },
    // ── Resultado ───────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "Comprobación final, con el control de calidad del playbook."],
        [4500, "Cien cualificados. Todos valid. Ninguno en supresión."],
        [9500, "Abrimos cinco filas al azar y comparamos la frase de la IA con su web."],
        [15000, "Cinco de cinco. Fuente, fecha y base legal en todas las filas."],
        [19500, "Tu base está lista para vender."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: cien leads verificados, puntuados y en tu CRM."],
        [5500, "Te llevas la hoja de puntuación, el CSV de HubSpot, los prompts, la plantilla de RGPD y el playbook."],
        [11000, "Siguiente challenge: crea tu primer sistema de ventas automatizado."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "icp",
      title: "Escribe tu ICP y tradúcelo a filtros",
      minutes: 5,
      steps: [
        "Copia la plantilla y rellena las seis líneas pensando en un cliente que ya tengas o que te encantaría tener.",
        "En «Quién decide», escribe los cargos en inglés tal como salen en LinkedIn (CEO, Founder, Head of Finance…): son los que filtra Apollo.",
        "En «Señal», elige como mucho dos: ronda reciente, ofertas de empleo de un área concreta o apertura de país.",
        "En «A quién NO quiero», pon al menos tres palabras clave de exclusión (agency, consulting…) y tus clientes actuales.",
        "Abre playbook-primeros-100-leads.pdf, apartado 1, y escribe al lado de cada línea el filtro de Apollo que le corresponde.",
      ],
      copy: { label: "Copiar plantilla del ICP", text: ICP_TEMPLATE },
    },
    {
      id: "busca",
      title: "Busca, guarda y exporta en Apollo",
      minutes: 8,
      steps: [
        "Entra en app.apollo.io › Search › People.",
        "Aplica los filtros: Job Titles, Contact location, # Employees, Industry & Keywords, Exclude keywords y Email Status = Verified.",
        "Duplica la búsqueda y añade las señales: Funding (última ronda, 12 meses) o Job Postings (finance). Pulsa Save search.",
        "Marca entre 120 y 140 personas (primero las de la búsqueda con señal) › Add to list › lista nueva «Primeros 100».",
        "Revela el email sólo de las 75 primeras (Access email) y no reveles móviles. Mira tu saldo en Settings › Credits.",
        "Abre la lista › selecciona todo › Export › CSV.",
      ],
      copy: { label: "Copiar filtros de Apollo", text: APOLLO_FILTERS },
    },
    {
      id: "enriquece",
      title: "Enriquece y puntúa con IA en Clay",
      minutes: 9,
      steps: [
        "app.clay.com › New › Table › Import CSV › sube el archivo de Apollo.",
        "+ Add column › Add enrichment › Find work email. Entradas: First Name, Last Name y Domain. En Run settings, «Only run if» Email is empty.",
        "+ Add column › Use AI › activa la búsqueda web › pega el prompt «Señal» y define 3 salidas: categoria, frase y fuente_url.",
        "+ Add column › Use AI › pega el prompt «Encaje» con tu ICP. Salidas: encaje (número) y motivo.",
        "Ejecuta sólo 10 filas, abre esas 10 webs y comprueba. Si fallan 2 o más, cambia el prompt. Después, Run all.",
        "Filtra Email is not empty › Export › CSV. No filtres el encaje aquí: lo aplica la hoja.",
      ],
      copy: { label: "Copiar prompt «Señal»", text: PROMPT_SENAL },
    },
    {
      id: "verifica",
      title: "Verifica los emails en ZeroBounce",
      minutes: 4,
      steps: [
        "zerobounce.net › tu cuenta › Validate › Upload file › sube el CSV de Clay (hasta 100 filas con el plan gratuito).",
        "Marca la columna Email como la columna a validar y pulsa Validate.",
        "Cuando termine, descarga los resultados con todas las columnas.",
        "Si tienes más de 100 filas, valida el resto con los 100 créditos de bienvenida de MillionVerifier (app.millionverifier.com/register).",
        "Copia el estado (valid, catch-all, invalid, unknown) a la columna L de la hoja. Sólo «valid» cualifica.",
      ],
    },
    {
      id: "puntua",
      title: "Puntúa tu base en la hoja",
      minutes: 6,
      steps: [
        "Abre cifra-base-100-leads.xlsx (en Google Sheets: Archivo › Importar › Subir).",
        "Borra las filas del ejemplo en Leads y pega tus datos en las columnas A–S, en el mismo orden.",
        "Arrastra las fórmulas de T a X hasta tu última fila.",
        "Revisa los pesos en Supuestos: si para ti el cargo importa más, súbelo y baja la señal.",
        "Mira el Dashboard: el embudo debe acabar en 100 o más. Si no, vuelve a Apollo y amplía el tamaño o la zona.",
      ],
      copy: { label: "Copiar fórmula de puntuación", text: SCORE_FORMULA },
    },
    {
      id: "crm",
      title: "Importa los 100 en HubSpot",
      minutes: 5,
      steps: [
        "Configuración (engranaje) › Privacidad y consentimiento › activa las funciones del RGPD.",
        "Configuración › Propiedades › Crear propiedad (Contacto): Puntuación ICP (número), Tier ICP (desplegable A/B/C), Señal de compra y Fuente del dato (texto).",
        "En la hoja, filtra Cualifica = Sí y descarga como CSV con las cabeceras de hubspot-importar-100-leads.csv.",
        "CRM › Contactos › Importar › Iniciar una importación › Archivo de tu equipo › Un archivo › Un objeto › Contactos.",
        "Revisa el mapeo (ninguna columna en «No importar») y marca la base legal: interés legítimo – cliente potencial/lead.",
        "Crea la vista «Tier A»: filtro Tier ICP = A, ordenada por Puntuación ICP, y guárdala.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Playbook de 100 leads: ICP, filtros, prompts de Clay, puntuación, HubSpot y RGPD",
  template: LEADS_TEMPLATE,
  filename: "playbook-sistema-100-leads.md",
  checklist: [
    { key: "icp", label: "ICP traducido a filtros", detail: "Seis líneas escritas y, al lado de cada una, el filtro exacto de Apollo (cargos en inglés, tamaño, zona, exclusiones)." },
    { key: "busqueda", label: "Búsqueda guardada con señal", detail: "Una búsqueda de Apollo guardada con Funding o Job Postings, y la lista «Primeros 100» con 120–140 personas." },
    { key: "creditos", label: "Créditos bajo control", detail: "Ningún móvil revelado; la pestaña Créditos sin números en rojo, o con el coste extra asumido." },
    { key: "cascada", label: "Email en cascada condicionado", detail: "La columna Find work email de Clay sólo se ejecuta si el email está vacío." },
    { key: "ia", label: "Columnas de IA probadas", detail: "Señal (5 categorías exactas, «Sin datos» si no sabe) y Encaje (1–5 con motivo), probadas en 10 filas antes de lanzarlas." },
    { key: "verificados", label: "100 % valid", detail: "Todos los cualificados tienen estado «valid» en ZeroBounce; catch-all, invalid y unknown, fuera." },
    { key: "puntuacion", label: "Puntuación y tiers", detail: "Columnas T–X con fórmula en todas las filas, pesos revisados en Supuestos y el Dashboard en 100 o más." },
    { key: "supresion", label: "Lista de supresión", detail: "Pestaña Supresión creada y «No» en la columna «¿En supresión?» de todos los cualificados." },
    { key: "hubspot", label: "HubSpot con base legal", detail: "100 contactos importados con Puntuación ICP, Tier ICP, fuente y base legal, y la vista «Tier A» guardada." },
    { key: "rgpd", label: "Interés legítimo documentado", detail: "Evaluación de interés legítimo rellenada, línea del art. 14 lista y canal de primer contacto decidido por país." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "100 leads verificados, puntuados de 0 a 100 y en tu CRM, con su señal de compra.",
  template: "Hoja de puntuación con dashboard, CSV para HubSpot, prompts de Clay, plantilla de interés legítimo y playbook.",
  checklist: "Filtros, créditos, cascada, IA probada, 100 % valid, tiers, supresión, HubSpot y RGPD.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Encontrar a las personas que deciden",
      pick: {
        name: "Apollo.io",
        signup: "https://www.apollo.io/sign-up",
        why: "Base de datos B2B con filtros de cargo, tamaño, ronda y ofertas de empleo, y exportación a CSV.",
        plan: "Free: 75 créditos al mes (email 1, móvil 8); buscar y filtrar no gasta. Basic y Professional, de pago por usuario (precio en apollo.io/pricing).",
        deal: { text: "Apollo for Startups: 50 % en Basic o Professional durante 1 año (hasta 5 usuarios; menos de 20 empleados y vinculación con un partner de su programa).", url: "https://www.apollo.io/startups" },
      },
      reason: "Es la única de las tres que deja filtrar por señales (ronda, ofertas de empleo) y exportar a CSV desde el plan gratuito. Sales Navigator tiene los datos más frescos de LinkedIn, pero no exporta listas; Lusha da 40 créditos al mes frente a los 75 de Apollo.",
      alternatives: [
        {
          name: "LinkedIn Sales Navigator",
          signup: "https://www.linkedin.com/premium/products/?utype=sales_ss",
          why: "Los datos más frescos de cargos y cambios de puesto, con alertas de cuenta.",
          plan: "Core: 119,99 US$/mes o 1.079,88 US$/año. Prueba gratuita según disponibilidad y región.",
          deal: { text: "El pago anual ahorra un 25 % en Core, según su página de planes.", url: "https://business.linkedin.com/sales-solutions/compare-plans" },
        },
        {
          name: "Lusha",
          signup: "https://auth.lusha.com/signup",
          why: "Extensión de navegador rápida para ver el email de un perfil concreto.",
          plan: "Free: 40 créditos al mes. Pro: 69,90 US$/mes o 52,45 US$/mes con pago anual.",
          deal: { text: "El pago anual sale un 25 % más barato que el mensual en el plan Pro.", url: "https://www.lusha.com/pricing/" },
        },
      ],
    },
    {
      job: "Completar emails e investigar cada empresa con IA",
      pick: {
        name: "Clay",
        signup: "https://app.clay.com/signup",
        why: "Tabla con enriquecimiento en cascada de varios proveedores y columnas de IA con búsqueda web.",
        plan: "Free: 100 data credits y 500 actions al mes, 200 filas por tabla, IA con tu propia clave. Launch y Growth, de pago (precio en clay.com/pricing).",
        deal: { text: "Prueba de 14 días de los planes Launch y Growth; el pago anual ahorra un 10 %.", url: "https://www.clay.com/pricing" },
      },
      reason: "Hace en una sola tabla lo que en las otras son pasos sueltos: busca el email en varios proveedores hasta encontrarlo y deja que la IA investigue la web con salidas estructuradas. Databar y Bitscale tienen planes gratuitos parecidos, pero menos proveedores en cascada y menos plantillas.",
      alternatives: [
        {
          name: "Databar",
          signup: "https://databar.ai/registration",
          why: "Muchas fuentes de datos con una interfaz sencilla.",
          plan: "Free: 150 créditos al mes. Build: 99 US$/mes (5.000 créditos).",
          deal: { text: "Prueba gratuita de 14 días del plan premium, sin tarjeta.", url: "https://databar.ai/pricing" },
        },
        {
          name: "Bitscale",
          signup: "https://app.bitscale.ai/signup",
          why: "Columnas de acción e intención de compra en una cuadrícula tipo hoja de cálculo.",
          plan: "Free: 200 créditos, sin tarjeta. Growth: 349 US$/mes (15.000 créditos).",
        },
      ],
    },
    {
      job: "Verificar los emails antes de escribir",
      pick: {
        name: "ZeroBounce",
        signup: "https://www.zerobounce.net/members/signup",
        why: "Clasifica cada email en valid, catch-all, invalid, unknown, spamtrap o abuse.",
        plan: "Freemium: 100 validaciones al mes con dominio de empresa (se renuevan cada mes). Pago por uso: desde 39 US$ por 2.000.",
      },
      reason: "Sus cien validaciones gratuitas se renuevan cada mes y separa los catch-all de los válidos, que es el error que más rebotes causa. MillionVerifier es más barato a volumen (y sus 100 créditos de bienvenida cubren lo que falte) y NeverBounce es rápido, pero ninguno de los dos regala créditos cada mes.",
      alternatives: [
        {
          name: "MillionVerifier",
          signup: "https://app.millionverifier.com/register",
          why: "El precio por email más bajo cuando pasas de miles de contactos.",
          plan: "100 créditos gratis al registrarte; los créditos no caducan. 50.000 verificaciones por 89 US$.",
        },
        {
          name: "NeverBounce",
          signup: "https://app.neverbounce.com/register",
          why: "Limpieza de listas rápida e integraciones con CRM.",
          plan: "Pago por uso, desde 8 US$ por 1.000 verificaciones; plan mensual desde 49 US$.",
        },
      ],
    },
    {
      job: "Guardar y priorizar los 100 en un CRM",
      pick: {
        name: "HubSpot CRM",
        signup: "https://app.hubspot.com/signup-hubspot/crm",
        why: "CRM gratuito con importación por CSV, propiedades a medida y base legal del RGPD en cada contacto.",
        plan: "Free: hasta 1.000 contactos y 2 usuarios, sin límite de tiempo. Starter: 20 US$ por usuario/mes (precio estándar).",
        deal: { text: "HubSpot for Startups: hasta un 90 % el primer año para startups de seed y serie A que cumplan sus requisitos.", url: "https://www.hubspot.com/startups" },
      },
      reason: "Su plan gratis es para siempre, trae las funciones del RGPD (la base legal se marca en el propio asistente de importación) y es el CRM del siguiente challenge, el sistema de ventas automatizado. Attio tiene un plan gratuito más generoso en registros y folk es muy cómodo para LinkedIn, pero tendrías que montar tú los campos de base legal.",
      alternatives: [
        {
          name: "Attio",
          signup: "https://attio.com/go/welcome/sign-in",
          why: "CRM moderno y flexible, con enriquecimiento automático de empresas.",
          plan: "Free: hasta 3 usuarios y 50.000 registros. Plus: 35 €/mes con pago anual (1 usuario incluido).",
          deal: { text: "Programa para startups: 80 % el primer año en el plan Pro anual y 30 % el segundo (con capital riesgo o un partner, workspace de menos de 90 días).", url: "https://attio.com/startups" },
        },
        {
          name: "folk",
          signup: "https://app.folk.app/",
          why: "CRM ligero pensado para relaciones y prospección desde LinkedIn.",
          plan: "Standard: 24 US$ por usuario/mes con pago anual. Prueba gratuita de 14 días, sin tarjeta.",
          deal: { text: "El pago anual ahorra un 20 %.", url: "https://www.folk.app/pricing" },
        },
      ],
    },
  ],
  files: [
    {
      file: "cifra-base-100-leads.xlsx",
      label: "Hoja de puntuación con dashboard",
      description: "Seis pestañas: Instrucciones, Dashboard (embudo, tiers, motivos de descarte y gráfico), Leads (126 filas del ejemplo con puntuación 0–100, duplicados, supresión y tier calculados), Supuestos (pesos editables), Supresión y Créditos. Pega tu export de Clay en Leads y el resto se recalcula.",
    },
    {
      file: "hubspot-importar-100-leads.csv",
      label: "CSV listo para importar en HubSpot",
      description: "Los 100 leads cualificados del ejemplo con las cabeceras que HubSpot mapea solas (nombre, email, cargo, empresa, web, país, ciclo de vida, estado del lead y base legal) más Puntuación ICP, Tier ICP, señal y fuente. Úsalo de modelo o impórtalo en una cuenta de prueba para practicar: los dominios son ficticios.",
    },
    {
      file: "prompts-clay-y-reglas.md",
      label: "Prompts de Clay y reglas de calidad",
      description: "El ICP, los cuatro prompts de las columnas Use AI (señal, encaje, tipo de cargo y primera línea para LinkedIn) con sus campos de salida, cómo probar en 10 filas y la tabla de QA antes de exportar.",
    },
    {
      file: "rgpd-interes-legitimo-b2b.docx",
      label: "Evaluación de interés legítimo (RGPD)",
      description: "Plantilla en Word con los tres tests (finalidad, necesidad y ponderación) rellenados para el ejemplo, la norma del canal (art. 21 LSSI), el texto del art. 14 para el primer contacto y el procedimiento de baja. Orientativa: revísala con un profesional.",
    },
    {
      file: "playbook-primeros-100-leads.pdf",
      label: "Playbook paso a paso (SOP)",
      description: "Dos páginas para tener al lado: ICP traducido a filtros de Apollo, presupuesto de créditos de cada plan gratuito, configuración de Clay, qué significa cada estado de ZeroBounce, rutas exactas de HubSpot y el control de calidad final.",
    },
  ],
  tricks: [
    {
      title: "Busca gratis, paga sólo al revelar",
      body: "En Apollo, buscar, filtrar, guardar búsquedas y mover contactos entre listas no gasta créditos. Gasta al ver un email (1) o un móvil (8). Construye la lista entera antes de revelar nada y revela sólo a quien vas a contactar este mes.",
    },
    {
      title: "La condición que te ahorra la mitad de Clay",
      body: "En la columna Find work email, abre la configuración de ejecución y pon «Only run if» Email is empty. Si importas emails de Apollo, Clay no vuelve a buscarlos. Y en la columna de la primera línea para LinkedIn, «Only run if» Encaje ≥ 3: no escribas para quien ya descartaste.",
    },
    {
      title: "Salidas estructuradas, no párrafos",
      body: "En Use AI, define campos de salida (categoria, frase, fuente_url) en vez de pedir un texto libre. Con categorías cerradas puedes puntuar con una fórmula, filtrar en Clay y detectar alucinaciones de un vistazo: cualquier valor fuera de las cinco categorías es un error.",
    },
    {
      title: "Conecta tu propia clave de IA",
      body: "El plan Free de Clay permite usar tu clave de OpenAI o Anthropic en las columnas de IA: el modelo se paga en tu cuenta del proveedor y reservas los data credits para buscar emails. Usa un modelo pequeño para el encaje y uno con búsqueda web sólo para la señal.",
    },
    {
      title: "Catch-all no es «válido»",
      body: "Un dominio catch-all acepta cualquier dirección, así que nadie puede confirmar que el buzón exista. No lo cuentes en tus 100: contacta a esas personas por LinkedIn o deja que te lleguen por otro canal.",
    },
    {
      title: "Guarda la búsqueda con señal",
      body: "Duplica tu búsqueda de Apollo, añade Funding (última ronda en 12 meses) o Job Postings (finance) y pulsa Save search. Irán apareciendo empresas nuevas con un motivo para hablar contigo ahora: es tu fuente de leads de tier A.",
    },
    {
      title: "La supresión no se borra",
      body: "Si alguien pide la baja, bórralo de Apollo, Clay y HubSpot, pero deja su email en la pestaña Supresión. Si lo borras de todas partes, la próxima importación lo volverá a traer y le escribirás otra vez.",
    },
    {
      title: "Registra la base legal al importar",
      body: "Activa las funciones del RGPD en HubSpot antes de la primera importación: el asistente te pedirá la base legal y la guardará en cada contacto. Hacerlo después obliga a editar los 100 a mano o reimportar.",
    },
  ],
};
