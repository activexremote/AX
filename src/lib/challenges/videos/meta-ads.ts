import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 08 · Lanza tu primera campaña de clientes potenciales en Meta Ads
//  (versión PRO)
//
//  El caso que se construye en pantalla: «Kora», un servicio inventado de
//  preparación de entrevistas en inglés para quien busca trabajo en empresas
//  remotas. No es un cliente ni una marca real. Oferta de entrada: una clase
//  de prueba gratis de 20 minutos que se pide desde una landing.
//
//  Herramientas, por orden: Biblioteca de anuncios de Meta (investigar),
//  Administrador de anuncios y Administrador de eventos (campaña y medición),
//  Stape (API de conversiones sin programar) y Canva (creatividades).
//  Las cifras del ejemplo salen de la hoja kora-plan-medios-meta-ads.xlsx
//  (scripts/challenges/meta-ads/build.py): si cambias una, cámbiala allí.
//  Son ilustrativas: Meta no garantiza resultados y el guion lo dice.
// ══════════════════════════════════════════════════════════

/** Las cifras del ejemplo, iguales que en la hoja. */
export const KORA = {
  price: 149,
  margin: 0.7,
  show: 0.6,
  close: 0.3,
  buffer: 0.3,
  daily: 15,
  days: 14,
  /** 149 × 0,7 × 0,6 × 0,3 */
  cplMax: 18.77,
  /** cplMax × (1 − 0,3) */
  cplTarget: 13.14,
  /** 50 × 13,14 ÷ 7 */
  learningDaily: 93.86,
  cap: 210,
  /** Día 7 del ejemplo. */
  d7: { spend: 105, impressions: 14200, clicks: 236, visits: 198, leads: 9, cpl: 11.67, ctr: 0.0166, cpm: 7.39, conv: 0.0455 },
} as const;

export const NAMES = {
  campaign: "KORA_LEADS_WEB_2026-12_v1",
  adset: "KORA_ES-25-45_ADV+_2026-12_v1",
  ads: ["KORA_MIEDO-BLOQUEO_IMG_2026-12_v1", "KORA_SIMULACRO-REAL_VID_2026-12_v1", "KORA_OFERTA-DIRECTA_IMG_2026-12_v1"],
} as const;

export const URL_PARAMS = "utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}&utm_id={{campaign.id}}";

export const AD_LIBRARY_URL = "https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ES&media_type=all";

export const PROMPT_LIBRARY = `Eres analista de creatividades de Meta Ads. Te paso, en una tabla, anuncios de competidores
sacados de la Biblioteca de anuncios de Meta (país: España, estado: activos), con estas columnas:
anunciante | fecha de inicio | días activo | formato | gancho (primera frase o texto de la imagen) | oferta | botón.

1. Ordena por días activo (más de 30 días suele indicar que al anunciante le funciona).
2. Agrupa los ganchos en 3–5 ángulos (miedo, resultado, prueba social, urgencia, objeción…).
3. Para cada ángulo dime qué promete, qué formato usa y qué NO está haciendo nadie.
4. Propón 3 ángulos para mi oferta que se diferencien de lo que ya hay.
No inventes datos que no estén en la tabla. Escribe en español de España.

MI OFERTA: [p. ej.: clase de prueba gratis de 20 min para preparar entrevistas en inglés]
TABLA:
[pega aquí]`;

export const PROMPT_COPY = `Eres copywriter de respuesta directa para Meta Ads. Escribe para [cliente] que vende [oferta].
Ángulo: [ángulo]. Dolor con las palabras del cliente: [frase literal].

Entrega 5 variaciones de texto principal (≤ 125 caracteres, lo importante en la primera línea),
5 titulares (≤ 40 caracteres, sobre el resultado) y el botón más adecuado
(Registrarte, Reservar, Más información).

Reglas obligatorias (normas de publicidad de Meta):
- No afirmes ni insinúes atributos personales del lector ("¿Estás en paro?", "Sabemos que…").
- Nada de resultados garantizados, superlativos sin prueba ni cifras inventadas.
- Tutea, tono cercano, sin emojis, español de España.
Devuélvelo en una tabla: variación | texto principal | caracteres.`;

export const PROMPT_DIAGNOSIS = `Eres media buyer senior de Meta Ads. Te paso los datos por anuncio de una campaña de
clientes potenciales (sitio web) y mi CPL objetivo.

Para cada anuncio, en este orden: ¿ha gastado al menos 2× el CPL objetivo? Si no, "esperar".
Si sí: CTR del enlace < 1 % → creatividad; conversión de la landing < 5 % → landing;
CPL ≤ objetivo → mantener y escalar +20 %; si no, vigilar 3 días.
Después, una sola recomendación para la campaña y lo que NO debo tocar para no reiniciar el aprendizaje.

CPL OBJETIVO: [p. ej. 13,14 €]
DATOS (anuncio | gasto | impresiones | clics en el enlace | visitas a la página | leads):
[pega aquí]`;

export const AD_COPY = {
  primary: "La entrevista va bien… hasta que cambia al inglés. Practica con una persona que hace entrevistas de verdad. Primera clase gratis, 20 minutos.",
  headline: "Tu entrevista en inglés, sin nervios",
  cta: "Registrarte",
} as const;

export const RULE_TEXT = `Ads Manager › Reglas › Crear regla
Aplicar regla a: Todos los anuncios activos
Acción: Desactivar anuncios
Condiciones (todas):
  · Importe gastado  ≥  [2 × tu CPL objetivo]   (ejemplo: 26,28 €)
  · Resultados       =  0
Intervalo de tiempo: Tiempo máximo
Programación: Continuamente
Notificación: En Facebook y por correo electrónico
Nombre: Freno · gasto sin leads`;

export const META_TEMPLATE = `# Playbook · Primera campaña de clientes potenciales en Meta Ads (45 MIN CHALLENGE · PRO)

Caso de ejemplo inventado: Kora, preparación de entrevistas en inglés para empleos remotos.
Cifras ilustrativas. Meta no garantiza resultados: el presupuesto de prueba compra datos para decidir.
Comprobado el 2 de diciembre de 2026.

## 0. Enlaces que vas a abrir
- Portfolio comercial: https://business.facebook.com/overview
- Administrador de anuncios: https://adsmanager.facebook.com/adsmanager/manage/campaigns
- Administrador de eventos: https://business.facebook.com/events_manager2
- Biblioteca de anuncios (España, activos): ${AD_LIBRARY_URL}
- Stape (API de conversiones): https://stape.io/sign-up
- Canva: https://www.canva.com/es_es/precios/
- Netlify Drop (subir la landing): https://app.netlify.com/drop

## 1. Investiga antes de crear (Biblioteca de anuncios)
1. País: España · Categoría: Todos los anuncios · busca tu categoría («entrevista en inglés»).
2. Filtra «Activos» y abre cada anunciante: la fecha «Empezó a circular el…» te dice cuánto lleva.
3. Más de 30 días activo = probablemente rentable para él. Apunta: anunciante | días | formato | gancho | oferta | botón.
4. Pasa la tabla por el prompt del analista (abajo).

## 2. Tus números (hojas «Supuestos» y «Presupuesto»)
| Dato | Kora (ejemplo) |
|---|---|
| Precio del pack | 149 € |
| Margen bruto | 70 % |
| Asistencia a la clase gratis | 60 % |
| Cierre tras la clase | 30 % |
| CPL máximo rentable = precio × margen × asistencia × cierre | 18,77 € |
| CPL objetivo (colchón 30 %) | 13,14 € |
| Tope de la prueba (15 €/día × 14 días) | 210 € |
| Presupuesto para salir de aprendizaje (50 leads/semana) | 93,86 €/día → no llega: 1 campaña, 1 conjunto, 3 anuncios |

## 3. Medición
- Administrador de eventos › Conectar orígenes de datos › Web › nombre «Píxel Kora» › Configurar el píxel y la API de conversiones › Instalar el código manualmente.
- Copia el ID del píxel y pégalo en script.js de la plantilla de landing (PIXEL_ID).
- El píxel se carga SOLO si la persona acepta las cookies (banner con Aceptar y Rechazar al mismo nivel).
- Lead se dispara solo cuando el envío del formulario va bien, con eventID único.
- Stape › Create › Meta Conversions API Gateway › región UE › Connect to Meta › autoriza el conjunto de datos.
- Probar eventos: PageView y Lead del navegador y del servidor; el Lead aparece deduplicado.
- Verifica el dominio: Configuración del negocio › Seguridad de la marca › Dominios.

## 4. Creatividades (Canva)
- Feed: 1080 × 1350 (4:5). Stories y reels: 1080 × 1920 (9:16).
- Zona segura en reels: libre ~14 % arriba, ~35 % abajo, ~6 % a los lados.
- 3 ángulos distintos: MIEDO-BLOQUEO · SIMULACRO-REAL · OFERTA-DIRECTA.
- Revisión de políticas: sin atributos personales, sin promesas garantizadas, la landing cumple lo que promete el anuncio.

## 5. La campaña (Ads Manager)
CAMPAÑA
- Crear › Clientes potenciales · configuración Advantage+ · presupuesto de campaña 15 €/día.
- Nombre: ${NAMES.campaign}
- Categoría especial: solo empleo, vivienda, crédito o temas sociales/políticos.

CONJUNTO
- Nombre: ${NAMES.adset}
- Ubicación de la conversión: Sitio web · conjunto de datos: Píxel Kora · evento: Cliente potencial.
- Objetivo de rendimiento: maximizar el número de conversiones.
- Fecha de finalización: +14 días.
- Público: España, 25–45, público Advantage+ (lo tuyo como sugerencia).
- Ubicaciones Advantage+.
- Beneficiario y pagador: tu empresa (obligatorio para anuncios que llegan a la UE).

ANUNCIO (×3, uno por ángulo)
- Identidad: página de Facebook + cuenta de Instagram.
- Medios: 4:5 y 9:16 en el mismo anuncio.
- Texto principal (≤ 125 caracteres visibles): ${AD_COPY.primary}
- Titular: ${AD_COPY.headline}
- Botón: ${AD_COPY.cta}
- URL: https://tu-landing.com (limpia)
- Parámetros de URL: ${URL_PARAMS}
- Mejoras creativas de Advantage+: revisa una a una y desactiva las que alteren tu texto o tu imagen.

## 6. El freno (regla automatizada)
${RULE_TEXT}

## 7. Lectura (día 3 y día 7)
Columnas personalizadas: Importe gastado · Impresiones · Alcance · Frecuencia · CPM · Clics en el enlace · CTR (enlace) · CPC (enlace) · Visitas a la página de destino · Clientes potenciales · Coste por cliente potencial.

Orden del diagnóstico por anuncio:
1. ¿Ha gastado 2× CPL objetivo? Si no, esperar.
2. CTR del enlace < 1 % → cambia la creatividad (el gancho).
3. 0 leads → pausar.
4. Conversión de la landing < 5 % → arregla la landing (coherencia con el anuncio).
5. CPL ≤ objetivo → ganador: mantener y escalar +20 % cada 3–4 días.

## Prompts
### Analista de la Biblioteca de anuncios
${PROMPT_LIBRARY}

### Copywriter (con políticas)
${PROMPT_COPY}

### Diagnóstico día 3 / día 7
${PROMPT_DIAGNOSIS}

---
RGPD y fiscalidad: este documento no es asesoría. Revisa tu política de privacidad y cookies y el IVA de las facturas de Meta con un profesional.
`;

export const VIDEO: VideoScript = {
  slug: "meta-ads",
  scenes: [
    // ── Objetivo ─────────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 9000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE, versión PRO."],
        [3400, "Hoy lanzas una campaña de clientes potenciales en Meta Ads, medida de punta a punta."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 24000,
      captions: [
        [0, "Este es el resultado al terminar: una campaña activa, con tope de gasto y fecha de fin."],
        [5000, "El píxel y la API de conversiones mandan cada lead una sola vez, deduplicado."],
        [11000, "Y una hoja que te dice cada mañana si cada lead te sale rentable."],
        [17000, "En el ejemplo, nueve leads a 11,67 € cada uno. Son cifras ilustrativas: las tuyas serán otras."],
      ],
    },
    {
      id: "comparativa",
      chapter: "objetivo",
      ms: 30000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas y hemos elegido una."],
        [5000, "Campaña: el Administrador de anuncios de Meta. Birch y Madgicx automatizan, pero cobran desde unos 45 dólares al mes."],
        [12500, "Medición: Stape, para la API de conversiones sin programar. Unos 10 dólares al mes por píxel."],
        [18500, "Creatividades: Canva, por sus formatos de anuncio y el cambio de tamaño del plan Pro."],
        [24000, "E investigación: la Biblioteca de anuncios de Meta. Gratis y con datos de la fuente."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 28000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos ahora, cada uno en una pestaña."],
        [4000, "El portfolio comercial, en business.facebook.com, con tu página y tu Instagram profesional."],
        [9500, "La cuenta publicitaria: moneda euro y zona horaria de Madrid. No se pueden cambiar después."],
        [15500, "Un método de pago y un límite de gasto de la cuenta, para dormir tranquilo."],
        [20500, "Y una cuenta en Stape y otra en Canva. Tienes todos los enlaces en la ficha del challenge."],
      ],
    },
    {
      id: "biblioteca",
      chapter: "preparacion",
      ms: 30000,
      checkpoint: "investiga",
      captions: [
        [0, "Antes de crear nada, mira qué funciona ya: la Biblioteca de anuncios de Meta."],
        [4500, "País, España. Categoría, todos los anuncios. Buscamos «entrevista en inglés»."],
        [10000, "Filtramos los activos y miramos la fecha de inicio: si un anuncio lleva meses activo, suele funcionar."],
        [17000, "Apuntamos el anunciante, los días activo, el formato, el gancho y la oferta."],
        [23000, "Te toca: saca diez anuncios y pásalos por el prompt del analista."],
      ],
    },
    {
      id: "numeros",
      chapter: "preparacion",
      ms: 30000,
      checkpoint: "numeros",
      captions: [
        [0, "Ahora, los números. Abre la hoja del plan de medios, en la pestaña Supuestos."],
        [4500, "Kora vende un pack de 149 €, con un margen del setenta por ciento."],
        [10000, "Seis de cada diez leads van a la clase gratis, y tres de cada diez de ellos compran."],
        [15500, "Resultado: puede pagar hasta 18,77 € por lead. Su objetivo, con colchón: 13,14 €."],
        [22000, "Y la hoja avisa: salir del aprendizaje pediría unos 94 € al día. Con 15, no repartas el presupuesto."],
        [27000, "Te toca: pon tus cifras."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "pixel",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Medición. Administrador de eventos, Conectar orígenes de datos, Web."],
        [5000, "Le ponemos nombre al conjunto de datos: Píxel Kora."],
        [9500, "Elegimos el píxel con la API de conversiones, e instalar el código a mano."],
        [15000, "Copiamos el ID del píxel: es lo único que cambias en nuestra plantilla."],
        [20500, "Y verificamos el dominio en Seguridad de la marca, Dominios."],
      ],
    },
    {
      id: "consentimiento",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Abre la plantilla de landing que te descargas: index, styles y script."],
        [5000, "En script.js pegas tu ID. El píxel solo se carga si la persona acepta las cookies."],
        [11500, "Es lo que pide el RGPD: aceptar y rechazar, con el mismo peso."],
        [17000, "Al enviar el formulario, y solo si el envío va bien, se dispara el evento Lead."],
        [22500, "Con un identificador único, el event ID. Ahora verás por qué importa."],
      ],
    },
    {
      id: "capi",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "El navegador pierde eventos por bloqueadores y restricciones. La API de conversiones los manda desde un servidor."],
        [6500, "En Stape: Crear, Meta Conversions API Gateway, con servidores en la Unión Europea."],
        [13000, "Conectamos con Meta: se abre el Administrador de eventos y autorizamos el conjunto de datos."],
        [19000, "Navegador y servidor mandan el mismo Lead con el mismo event ID, y Meta lo cuenta una vez."],
        [24000, "Y respeta el consentimiento: si alguien rechaza las cookies, no se envía nada."],
      ],
    },
    {
      id: "probar-eventos",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "medicion",
      captions: [
        [0, "Comprobación. Administrador de eventos, Probar eventos."],
        [4000, "Abrimos la landing y aceptamos las cookies: llega PageView, del navegador y del servidor."],
        [10000, "Enviamos el formulario: llega Lead, marcado como deduplicado."],
        [15500, "Si no llega, no sigas: revisa el ID, el consentimiento y que has vuelto a publicar."],
        [20500, "Te toca: sube la landing, conecta Stape y prueba los dos eventos."],
      ],
    },
    {
      id: "canva",
      chapter: "workshop",
      ms: 28000,
      captions: [
        [0, "Creatividades. En Canva, un diseño de 1080 por 1350: el formato 4:5 ocupa más pantalla en el feed."],
        [6500, "Un ángulo por anuncio. El primero: el miedo a quedarse en blanco."],
        [11500, "El titular, grande y arriba; la persona, en el centro; la oferta, en una etiqueta."],
        [17000, "Con Pro, Cambiar tamaño a 1080 por 1920 para stories y reels."],
        [22500, "Y respetamos la zona segura: nada importante en el catorce por ciento de arriba ni en el treinta y cinco de abajo."],
      ],
    },
    {
      id: "matriz",
      chapter: "workshop",
      ms: 24000,
      checkpoint: "creatividades",
      captions: [
        [0, "Abre el brief creativo: tres ángulos distintos, no tres colores del mismo anuncio."],
        [5000, "Miedo al bloqueo, simulacro real y oferta directa. Cada uno con su gancho, su texto y su botón."],
        [11500, "Y su nombre, que genera la hoja: negocio, ángulo, formato, mes y versión."],
        [17000, "Antes de exportar, la revisión de políticas: sin atributos personales ni promesas garantizadas."],
        [21000, "Te toca: diseña tus tres ángulos en los dos tamaños."],
      ],
    },
    {
      id: "campana",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Administrador de anuncios. Crear. Objetivo: Clientes potenciales."],
        [5000, "Configuración de la campaña: Advantage+, con el presupuesto en la campaña."],
        [10000, "El nombre, copiado de la hoja: KORA, LEADS, WEB, mes y versión."],
        [15500, "Categorías especiales, solo si anuncias empleo, vivienda, crédito o temas sociales. La formación no lo es."],
        [20000, "Presupuesto de la campaña: 15 € al día."],
      ],
    },
    {
      id: "conjunto",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "El conjunto de anuncios. Ubicación de la conversión: Sitio web."],
        [5000, "Conjunto de datos: Píxel Kora. Evento de conversión: Cliente potencial."],
        [10500, "Fecha de finalización: dentro de catorce días. Tu tope de 210 €, cerrado."],
        [16000, "Público: España, de veinticinco a cuarenta y cinco años, con el público Advantage+ como sugerencia."],
        [21500, "Ubicaciones Advantage+. Y abajo, beneficiario y pagador: es obligatorio en la Unión Europea."],
      ],
    },
    {
      id: "anuncio",
      chapter: "workshop",
      ms: 30000,
      captions: [
        [0, "El anuncio. Identidad: tu página y tu Instagram."],
        [4500, "Subimos el 4:5 y el 9:16: Meta usa cada uno en su ubicación."],
        [10000, "Texto principal, titular y botón, sacados de la matriz. Y dos variaciones de texto más."],
        [16500, "La URL, limpia. Y en Parámetros de URL, los dinámicos: Meta rellena el nombre de la campaña, del conjunto y del anuncio."],
        [23500, "Revisa las mejoras creativas automáticas y desactiva las que cambien tu texto o tu imagen sin que lo veas."],
      ],
    },
    {
      id: "publicar",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "campana",
      captions: [
        [0, "Repetimos con los otros dos ángulos: duplicar y cambiar el material."],
        [5000, "Publicar. Meta revisa los anuncios, normalmente en menos de veinticuatro horas."],
        [10500, "Estado: Activo. Entrega: Aprendizaje. Es normal: no toques nada estos días."],
        [16500, "Te toca: crea y publica tu campaña."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "reglas",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Ahora, un freno automático. Reglas, Crear regla."],
        [4500, "Se aplica a los anuncios activos. Condición: haber gastado el doble de tu CPL objetivo con cero resultados."],
        [11500, "Acción: desactivar el anuncio y avisarte. En el ejemplo, a partir de 26,28 €."],
        [17500, "Así ningún anuncio flojo se come tu presupuesto mientras duermes."],
      ],
    },
    {
      id: "metricas",
      chapter: "optimizacion",
      ms: 30000,
      checkpoint: "lectura",
      captions: [
        [0, "Día siete. Columnas personalizadas: CPM, CTR del enlace, CPC, visitas a la página y coste por cliente potencial."],
        [6500, "Copiamos cada anuncio en la pestaña Anuncios de la hoja."],
        [11000, "Miedo al bloqueo: siete leads a 6,86 €. Es el ganador."],
        [16000, "Simulacro real: buen CTR, pero la landing convierte poco. El mensaje no casa: se arregla la landing."],
        [22000, "Oferta directa: un CTR del 0,9 %. Hay que cambiar la creatividad."],
        [26500, "Te toca: crea tu regla y tus columnas, y apunta las lecturas del día tres y del día siete."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Tres errores que vemos siempre."],
        [3500, "Leads contados dos veces: el píxel y el servidor, sin el mismo event ID."],
        [9500, "Tocar la campaña cada día: cada cambio grande reinicia el aprendizaje."],
        [15000, "Y el texto tapado por la interfaz de los reels. Respeta la zona segura."],
        [21000, "Si te pasa, aquí tienes el arreglo de cada uno."],
      ],
    },
    // ── Resultado ────────────────────────────────────────
    {
      id: "prueba",
      chapter: "resultado",
      ms: 26000,
      checkpoint: "revisa",
      captions: [
        [0, "Comprobación final."],
        [2500, "Campaña activa, con 15 € al día y fin en catorce días."],
        [7500, "Píxel y servidor, deduplicados. Y el consentimiento, funcionando."],
        [12500, "La regla de freno, creada. Y la hoja, lista para el día tres."],
        [17500, "Y un recordatorio en tu calendario para leerla."],
        [21500, "Te toca: haz tu comprobación final."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 18000,
      captions: [
        [0, "Ya está: tu campaña en marcha, medida y con freno."],
        [5500, "Te llevas el plan de medios, la landing con consentimiento, el brief creativo, el playbook y los prompts."],
        [11000, "Siguiente challenge: LinkedIn B2B, tus primeros veinte clientes potenciales."],
        [15000, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "investiga",
      title: "Investiga 10 anuncios en la Biblioteca",
      minutes: 5,
      steps: [
        "Abre la Biblioteca de anuncios con el enlace de la ficha (ya filtra España y anuncios activos).",
        "Escribe tu categoría en «Buscar por palabra clave o anunciante» (p. ej. «entrevista en inglés», «clases de inglés online»).",
        "Abre 10 anuncios y apunta en una tabla: anunciante | fecha «Empezó a circular el» | días activo | formato | gancho | oferta | botón.",
        "Pega la tabla en ChatGPT, Claude o Gemini con este prompt y quédate con los 3 ángulos que propone.",
      ],
      copy: { label: "Copiar prompt del analista", text: PROMPT_LIBRARY },
    },
    {
      id: "numeros",
      title: "Calcula tu CPL objetivo y tu tope",
      minutes: 5,
      steps: [
        "Abre kora-plan-medios-meta-ads.xlsx (en Excel o súbelo a Google Sheets) › pestaña Supuestos.",
        "Cambia solo las celdas amarillas: precio, margen, asistencia, cierre, presupuesto diario y días.",
        "Pestaña Presupuesto: apunta tu CPL objetivo (B7) y tu tope (B8). Son los dos números de toda la campaña.",
        "Si B14 dice «No», monta 1 campaña, 1 conjunto y 3 anuncios: no repartas el presupuesto.",
        "Pestaña Nombres_UTM: cambia KORA por tu negocio en Supuestos y copia los nombres de la columna F.",
      ],
    },
    {
      id: "medicion",
      title: "Instala píxel, consentimiento y API de conversiones",
      minutes: 9,
      steps: [
        "business.facebook.com/events_manager2 › Conectar orígenes de datos › Web › nombre › Configurar el píxel y la API de conversiones › Instalar el código manualmente. Copia el ID.",
        "Descomprime kora-landing-pixel-consentimiento.zip, pega el ID en script.js (PIXEL_ID), cambia los textos marcados «CAMBIA» y el action del formulario.",
        "Sube la carpeta a app.netlify.com/drop (o pega el código en tu herramienta de landing).",
        "stape.io › Create › Meta Conversions API Gateway › región UE › Connect to Meta › autoriza tu conjunto de datos.",
        "Administrador de eventos › Probar eventos › abre tu URL › acepta cookies › envía el formulario: PageView y Lead, del navegador y del servidor.",
      ],
      copy: { label: "Copiar el evento Lead con eventID", text: "fbq('track', 'Lead', { content_name: 'clase-prueba-20min' }, { eventID: eventId });" },
    },
    {
      id: "creatividades",
      title: "Diseña tus 3 ángulos en 4:5 y 9:16",
      minutes: 9,
      steps: [
        "Canva › Crear un diseño › Tamaño personalizado › 1080 × 1350 px.",
        "Un ángulo por diseño (usa la matriz de kora-brief-creativo-matriz.docx): titular de 6 palabras como mucho, arriba; persona o escena en el centro; oferta en una etiqueta.",
        "Con Canva Pro: Cambiar tamaño › 1080 × 1920. En el plan gratuito: diseño nuevo de ese tamaño y copia los elementos.",
        "En el 9:16 deja libre el 14 % de arriba y el 35 % de abajo (unos 270 px y 670 px).",
        "Compartir › Descargar › PNG. Nombra cada archivo como en la columna F de Nombres_UTM.",
      ],
      copy: { label: "Copiar prompt del copywriter", text: PROMPT_COPY },
    },
    {
      id: "campana",
      title: "Crea y publica tu campaña",
      minutes: 10,
      steps: [
        "adsmanager.facebook.com › + Crear › Clientes potenciales › configuración Advantage+ › presupuesto de campaña: tu presupuesto diario.",
        "Conjunto: Ubicación de la conversión = Sitio web · conjunto de datos = tu píxel · evento = Cliente potencial · fecha de finalización = tus días.",
        "Público: país y edad, con el público Advantage+ · ubicaciones Advantage+ · beneficiario y pagador = tu empresa.",
        "Anuncio: identidad, medios 4:5 + 9:16, texto principal, titular, botón, URL limpia y estos parámetros de URL.",
        "Duplica el anuncio para los otros dos ángulos, cambia medios y textos, y pulsa Publicar.",
      ],
      copy: { label: "Copiar parámetros de URL", text: URL_PARAMS },
    },
    {
      id: "lectura",
      title: "Pon el freno y prepara la lectura",
      minutes: 4,
      steps: [
        "Ads Manager › Reglas › Crear regla con la configuración de abajo (cambia el importe por 2 × tu CPL objetivo).",
        "Columnas › Personalizar columnas: añade CPM, CTR (enlace), CPC (enlace), Visitas a la página de destino y Coste por cliente potencial. Guarda el preajuste.",
        "Pon dos recordatorios en tu calendario: día 3 y día 7, a la misma hora.",
      ],
      copy: { label: "Copiar regla de freno", text: RULE_TEXT },
    },
    {
      id: "revisa",
      title: "Haz tu comprobación final",
      minutes: 3,
      steps: [
        "Campaña en revisión o activa, con tu presupuesto diario y la fecha de fin correcta.",
        "Vista previa en el móvil: feed (4:5) y reels (9:16) sin texto tapado.",
        "Formulario de prueba enviado: Lead recibido y deduplicado en el Administrador de eventos.",
        "Regla de freno activa y hoja de seguimiento con el día 1 relleno.",
      ],
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Playbook de campaña de clientes potenciales en Meta Ads + prompts",
  template: META_TEMPLATE,
  filename: "playbook-campana-meta-ads.md",
  checklist: [
    { key: "cpl", label: "CPL objetivo calculado", detail: "Precio × margen × asistencia × cierre, menos colchón, en la hoja Presupuesto." },
    { key: "tope", label: "Tope cerrado", detail: "Presupuesto diario en la campaña, fecha de finalización en el conjunto y límite de gasto de la cuenta." },
    { key: "consent", label: "Píxel con consentimiento", detail: "El píxel solo se carga tras «Aceptar»; banner con Aceptar y Rechazar al mismo nivel." },
    { key: "capi", label: "API de conversiones", detail: "Stape (o la puerta de enlace de Meta) conectada; PageView y Lead llegan del navegador y del servidor." },
    { key: "dedup", label: "Lead deduplicado", detail: "El Lead lleva eventID y en Probar eventos aparece una sola vez como deduplicado." },
    { key: "dominio", label: "Dominio verificado", detail: "Seguridad de la marca › Dominios en estado Verificado." },
    { key: "creatividades", label: "3 ángulos × 2 formatos", detail: "1080 × 1350 y 1080 × 1920, con la zona segura de reels respetada y revisión de políticas hecha." },
    { key: "utm", label: "Nombres y UTM dinámicos", detail: "Nomenclatura negocio_ángulo_formato_mes_versión y parámetros {{campaign.name}}, {{adset.name}}, {{ad.name}}." },
    { key: "dsa", label: "Beneficiario y pagador", detail: "Rellenos en el conjunto de anuncios (anuncios que llegan a la UE)." },
    { key: "freno", label: "Regla de freno y lectura", detail: "Regla «gasto ≥ 2× CPL y 0 resultados → desactivar» y lecturas del día 3 y 7 en el calendario." },
  ],
};

export const DELIVERS: DeliversLine = {
  result: "Tu campaña de clientes potenciales publicada, con píxel con consentimiento, API de conversiones, tope de gasto y regla de freno.",
  template: "Plan de medios en Excel, landing con píxel y RGPD, brief creativo con matriz de pruebas, playbook en PDF y prompts.",
  checklist: "CPL objetivo, tope, consentimiento, API de conversiones, deduplicación, dominio, creatividades, UTM, DSA y freno.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Crear, lanzar y gestionar la campaña",
      pick: {
        name: "Meta Ads Manager (Administrador de anuncios)",
        signup: "https://adsmanager.facebook.com/adsmanager/manage/campaigns",
        why: "Es donde vive la campaña: objetivos, Advantage+, reglas automatizadas y columnas personalizadas, sin intermediarios.",
        plan: "Sin cuota: pagas solo la inversión en anuncios que tú fijas (presupuesto diario y fecha de fin).",
      },
      reason:
        "Para una primera campaña con 15 €/día, cualquier capa encima cuesta más de lo que aporta: las reglas automatizadas y las columnas personalizadas de Ads Manager cubren el freno y la lectura gratis. Birch y Madgicx tienen sentido cuando gestionas varias cuentas o más de 1.000 €/mes.",
      alternatives: [
        {
          name: "Birch (antes Revealbot)",
          signup: "https://app.bir.ch/signup",
          why: "Reglas de automatización mucho más finas que las de Meta (escalado por horas, condiciones combinadas) e informes.",
          plan: "Essential desde 49 $/mes según tu gasto publicitario; 14 días de prueba sin tarjeta.",
          deal: { text: "Pago anual: un mes gratis (540 $/año en Essential).", url: "https://www.bir.ch/pricing" },
        },
        {
          name: "Madgicx",
          signup: "https://madgicx.com/pricing",
          why: "Panel de creatividades, auditoría de cuenta y públicos con IA sobre tu cuenta de Meta.",
          plan: "Desde 45 $/mes (menos de 1.000 $ de gasto mensual); 7 días de prueba.",
          deal: { text: "Pago anual: 32 $/mes en lugar de 45 $ en el tramo de menos de 1.000 $.", url: "https://madgicx.com/pricing" },
        },
      ],
    },
    {
      job: "Medir: API de conversiones junto al píxel",
      pick: {
        name: "Stape · Meta Conversions API Gateway",
        signup: "https://stape.io/sign-up",
        why: "La API de conversiones de Meta sin programar ni mantener servidores: se conecta a tu conjunto de datos en unos minutos.",
        plan: "Pago por uso: 10 $/píxel/mes (8 $ con pago anual), hasta 10 millones de eventos al mes; 7 días de prueba.",
        deal: { text: "20 % de descuento con pago anual (8 $ por píxel al mes).", url: "https://stape.io/price-gateway" },
      },
      reason:
        "La puerta de enlace oficial de Meta es gratis como software, pero la alojas tú en AWS (desde unos 40 $/mes según Meta) y la mantienes tú. Google Tag Manager de servidor es lo más flexible, pero pide montar y pagar un servidor y saber de etiquetas. Stape da lo mismo por unos 10 $ y sin mantenimiento.",
      alternatives: [
        {
          name: "Puerta de enlace de la API de conversiones de Meta (autoalojada)",
          signup: "https://business.facebook.com/events_manager2",
          why: "La solución oficial de Meta; se configura desde Administrador de eventos › Configuración.",
          plan: "Sin cuota de Meta; pagas el alojamiento en tu cuenta de AWS (Meta estima desde unos 40 $/mes con ECS Express).",
        },
        {
          name: "Google Tag Manager (contenedor de servidor)",
          signup: "https://tagmanager.google.com/",
          why: "Control total: el mismo servidor envía a Meta, Google Ads y Analytics.",
          plan: "Tag Manager es gratis; el servidor se paga aparte (Google Cloud o un alojamiento como Stape).",
        },
      ],
    },
    {
      job: "Diseñar las creatividades (4:5 y 9:16)",
      pick: {
        name: "Canva",
        signup: "https://www.canva.com/es_es/precios/",
        why: "Plantillas de anuncios de Meta, kit de marca y Cambiar tamaño (Pro) para pasar el 4:5 al 9:16 en un clic.",
        plan: "Gratis para empezar; Canva Pro, 110 €/año para una persona (precio publicado para España).",
        deal: {
          text: "Canva Pro gratis para ONG registradas que cumplan los requisitos (programa Canva para ONG); y 30 días de prueba de Pro, una por cuenta.",
          url: "https://www.canva.com/es_es/canva-para-ongs/",
        },
      },
      reason:
        "Para alguien sin diseñador, Canva es la más rápida de las tres: tamaños de Meta preconfigurados y Cambiar tamaño. Figma da más control (componentes, variantes de un anuncio) pero pide saber diseñar; Adobe Express es comparable y mejor si ya pagas Creative Cloud.",
      alternatives: [
        {
          name: "Figma",
          signup: "https://www.figma.com/signup",
          why: "Componentes y variantes: cambias el titular de 10 anuncios a la vez. Ideal si escalas creatividades.",
          plan: "Starter gratis; Professional 16 $/mes por asiento completo.",
          deal: { text: "Gratis para estudiantes y docentes verificados (plan Professional).", url: "https://www.figma.com/education/" },
        },
        {
          name: "Adobe Express",
          signup: "https://express.adobe.com/sp/",
          why: "Plantillas sociales, eliminar fondo y Firefly para imágenes generadas aptas para uso comercial.",
          plan: "Gratis con límites; Premium de pago (precio en adobe.com/es/express/pricing).",
        },
      ],
    },
    {
      job: "Investigar los anuncios de la competencia",
      pick: {
        name: "Biblioteca de anuncios de Meta",
        signup: AD_LIBRARY_URL,
        why: "Todos los anuncios activos en Facebook e Instagram, con su fecha de inicio, sus versiones y sus ubicaciones.",
        plan: "Gratis y sin cuenta.",
      },
      reason:
        "Es la fuente: la que usan por debajo las herramientas de pago. Para una primera campaña basta con 10 anuncios bien apuntados. Foreplay y Atria ahorran tiempo cuando analizas cientos de anuncios o guardas una biblioteca de ganchos de equipo.",
      alternatives: [
        {
          name: "Foreplay",
          signup: "https://app.foreplay.co/sign-up",
          why: "Guarda anuncios de la Biblioteca en tableros, transcribe vídeos y sigue a competidores (Spyder).",
          plan: "Basic 59 $/mes (49 $/mes con pago anual); 7 días de prueba con tarjeta.",
          deal: { text: "Pago anual: unos 120 $ menos al año en Basic.", url: "https://www.foreplay.co/pricing" },
        },
        {
          name: "Atria",
          signup: "https://app.tryatria.com/signup",
          why: "Biblioteca de anuncios ganadores con análisis por IA de ganchos y ángulos.",
          plan: "Maker Starter 19 $/mes.",
          deal: { text: "1.000 créditos gratis al registrarte, sin tarjeta.", url: "https://www.tryatria.com/pricing" },
        },
      ],
    },
  ],
  files: [
    {
      file: "kora-plan-medios-meta-ads.xlsx",
      label: "Plan de medios y seguimiento (Excel)",
      description:
        "Siete pestañas: Instrucciones, Supuestos, Presupuesto (CPL máximo, CPL objetivo, tope y aprendizaje), Nombres_UTM, Seguimiento diario de 14 días, Anuncios con diagnóstico automático y Dashboard con gráficos. Cambia solo las celdas amarillas.",
    },
    {
      file: "kora-landing-pixel-consentimiento.zip",
      label: "Landing con píxel, consentimiento y Lead (HTML)",
      description:
        "index.html, styles.css y script.js: banner de cookies conforme al RGPD, píxel que solo se carga si aceptan y evento Lead con eventID para deduplicar. Cambia PIXEL_ID y súbela a Netlify Drop.",
    },
    {
      file: "kora-brief-creativo-matriz.docx",
      label: "Brief creativo y matriz de pruebas (Word)",
      description: "Objetivo, público, especificaciones y zonas seguras por ubicación, 3 ángulos con gancho, texto, titular y botón, y la revisión de políticas antes de subir.",
    },
    {
      file: "playbook-meta-ads.pdf",
      label: "Playbook de lanzamiento y lectura (PDF)",
      description: "Estructura de cuenta, checklist previa de 11 puntos, calendario de lectura, árbol de diagnóstico, reglas automatizadas y columnas personalizadas.",
    },
    {
      file: "prompts-meta-ads.md",
      label: "Prompts de sistema (Markdown)",
      description: "Analista de la Biblioteca de anuncios, copywriter con las normas de Meta, diagnóstico del día 3 y 7 y brief para generar imágenes.",
    },
  ],
  tricks: [
    {
      title: "Parámetros de URL dinámicos",
      body: "En «Parámetros de URL» pega utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}: Meta los rellena solo y cada visita llega a tu analítica con el anuncio exacto. Si duplicas anuncios, no tienes que tocarlos.",
    },
    {
      title: "La fecha de inicio es el mejor espía",
      body: "En la Biblioteca de anuncios, un anuncio que lleva más de 30 días activo y tiene varias versiones suele ser rentable para quien lo paga. Copia el ángulo, nunca el anuncio.",
    },
    {
      title: "Límite de gasto de la cuenta",
      body: "Configuración de pagos › Límite de gasto de la cuenta: pon tu tope (210 € en el ejemplo). Es un segundo cinturón por si alguien duplica la campaña o te equivocas de cifra: al llegar, todo se para.",
    },
    {
      title: "Escala un 20 %, no un 100 %",
      body: "Subir el presupuesto mucho de golpe suele devolver el conjunto al aprendizaje. Sube un 20 % cada 3–4 días, o duplica el conjunto ganador si necesitas ir más rápido.",
    },
    {
      title: "Meta Pixel Helper",
      body: "Instala la extensión oficial Meta Pixel Helper en Chrome: en tu landing te dice al momento si el píxel se carga, qué eventos dispara y con qué parámetros. Comprueba que antes de aceptar las cookies no aparece nada.",
    },
    {
      title: "Desactiva las mejoras creativas que no controlas",
      body: "En el anuncio, «Mejoras creativas de Advantage+» puede añadir música, retocar la imagen, expandirla o variar el texto. Abre la lista y deja solo lo que hayas revisado: tu mensaje intacto también facilita leer qué funciona.",
    },
    {
      title: "Previsualiza en tu propio móvil",
      body: "En el editor del anuncio, la vista previa se puede compartir o enviar a tu Facebook e Instagram: ves en tu teléfono si el texto queda tapado en reels antes de gastar un euro.",
    },
    {
      title: "IVA de las facturas de Meta",
      body: "Si eres empresa o autónomo con NIF-IVA intracomunitario, añádelo en la información fiscal de la cuenta publicitaria: cambia cómo te facturan. Confirma con tu asesoría cómo te afecta.",
    },
  ],
};
