import type { Deliverables, DeliversLine, Pro, VideoScript } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Challenge 05 · Construye tu Business Plan con IA en 45 minutos (PRO)
//
//  El caso que se construye en pantalla: «Pista», clases de inglés
//  profesional en directo, en grupos de seis, para empresas de 20 a 199
//  personas que trabajan en remoto. Es inventado a propósito —no es un
//  cliente ni una marca real— y todas sus cifras son supuestos del ejemplo.
//
//  Herramientas, por orden: Claude (proyecto con instrucciones y brief,
//  búsqueda web y artefactos), Google Sheets (el modelo financiero a 24
//  meses que se descarga) y Gamma (el one-pager). El INE se usa para
//  comprobar el tamaño del mercado.
//
//  El modelo de aquí es la MISMA cuenta que hacen las fórmulas de
//  private/challenges/business-plan-ia/pista-modelo-financiero-24m.xlsx
//  (scripts/challenges/business-plan-ia/model.py): si cambias un supuesto,
//  cámbialo en los dos sitios y vuelve a ejecutar build.py y check.py.
// ══════════════════════════════════════════════════════════

// ── El modelo del ejemplo (lo usa también la animación) ───
export const PISTA = {
  precio: 79,
  plazas: 6,
  ini: 2,
  prof: 20,
  plat: 3,
  comPct: 0.015,
  comFijo: 0.25,
  ads: 1500,
  fund: 2400,
  herr: 250,
  gest: 150,
  otros: 200,
  hireMes: 10,
  hireCoste: 2800,
  hireExtra: 1,
  caja: 20000,
  prestamo: 0,
  prestMes: 6,
  colchon: 5000,
} as const;

export type Assumptions = { -readonly [K in keyof typeof PISTA]: number };

export const SCENARIOS = [
  { key: "pesimista", label: "Pesimista", cpl: 110, ld: 0.22, dc: 0.18, ref: 0.5, churn: 0.05 },
  { key: "base", label: "Base", cpl: 85, ld: 0.28, dc: 0.22, ref: 1, churn: 0.03 },
  { key: "optimista", label: "Optimista", cpl: 65, ld: 0.33, dc: 0.27, ref: 1.5, churn: 0.02 },
] as const;

export type Scenario = { cpl: number; ld: number; dc: number; ref: number; churn: number };

/** Mercado!B5:B7. La cifra de empresas es un EJEMPLO: se sustituye por la del INE. */
export const MERCADO = { empresas: 30000, remoto: 0.35, ingles: 0.3 } as const;

export type ForecastRow = {
  mes: number;
  leads: number;
  demos: number;
  nuevos: number;
  inicio: number;
  bajas: number;
  fin: number;
  plazas: number;
  ingresos: number;
  margen: number;
  opex: number;
  resultado: number;
  caja: number;
};

export const MONTHS = 24;

/** La previsión de la pestaña Previsión, mes a mes. */
export function forecast(s: Scenario, a: Assumptions = PISTA): ForecastRow[] {
  const out: ForecastRow[] = [];
  let caja = a.caja;
  let fin: number | null = null;
  for (let mes = 1; mes <= MONTHS; mes++) {
    const leads = a.ads / s.cpl;
    const demos = leads * s.ld;
    const nuevos = demos * s.dc + s.ref + (mes >= a.hireMes ? a.hireExtra : 0);
    const inicio: number = fin === null ? a.ini : fin;
    const bajas = inicio * s.churn;
    fin = inicio + nuevos - bajas;
    const plazas = fin * a.plazas;
    const ingresos = plazas * a.precio;
    const margen = ingresos - plazas * a.prof - plazas * a.plat - (ingresos * a.comPct + fin * a.comFijo);
    const opex = a.ads + a.fund + (a.herr + a.gest + a.otros) + (mes >= a.hireMes ? a.hireCoste : 0);
    const resultado = margen - opex;
    caja = caja + resultado + (mes === a.prestMes ? a.prestamo : 0);
    out.push({ mes, leads, demos, nuevos, inicio, bajas, fin, plazas, ingresos, margen, opex, resultado, caja });
  }
  return out;
}

export function kpis(rows: ForecastRow[], a: Assumptions = PISTA) {
  const be = rows.find((r) => r.resultado >= 0);
  const cajaMinima = Math.min(...rows.map((r) => r.caja));
  const mesCajaMinima = rows.find((r) => r.caja === cajaMinima)?.mes ?? 0;
  return {
    equilibrio: be ? be.mes : null,
    cajaMinima,
    mesCajaMinima,
    financiacion: Math.max(0, a.colchon - cajaMinima),
    ingresos1: rows.slice(0, 12).reduce((x, r) => x + r.ingresos, 0),
    ingresos2: rows.slice(12).reduce((x, r) => x + r.ingresos, 0),
    mrr12: rows[11].ingresos,
    clientes24: rows[MONTHS - 1].fin,
  };
}

/** La pestaña Unit economics. */
export function unitEconomics(s: Scenario, a: Assumptions = PISTA) {
  const arpa = a.plazas * a.precio;
  const cv = a.plazas * (a.prof + a.plat) + arpa * a.comPct + a.comFijo;
  const mb = arpa - cv;
  const pagos = (a.ads / s.cpl) * s.ld * s.dc;
  const cac = a.ads / pagos;
  const vida = 1 / s.churn;
  const ltv = mb * vida;
  return { arpa, cv, mb, mbPct: mb / arpa, pagos, cac, vida, ltv, ratio: ltv / cac, payback: cac / mb };
}

// ── Textos que se copian ──────────────────────────────────
export const PROJECT_INSTRUCTIONS = `Eres analista de negocio para empresas pequeñas y startups en fase inicial.
Trabajas sobre el plan de negocio de este proyecto. En «Conocimiento del proyecto» tienes:
el brief de contexto y, cuando lo suba, el modelo financiero (pestañas Supuestos, Previsión,
Unit economics, Escenarios y Dashboard).

Reglas fijas:
1. Las cifras del plan salen SOLO del modelo financiero o del brief. Si necesitas una que no
   está, escribe [SUPUESTO: valor · cómo comprobarlo] y no la uses en cálculos.
2. Datos de mercado: cita la fuente exacta (organismo, tabla, fecha). Si no la tienes,
   escribe [VERIFICAR] y di dónde buscarla (INE, Eurostat, informe sectorial con fecha).
   Nunca inventes estudios, estadísticas ni citas.
3. El SOM se calcula de abajo arriba: empresas que el embudo puede captar en 24 meses.
4. Escribe en español de España, frases cortas, sin jerga ni adjetivos vacíos.
5. Cuando escribas una sección del plan, hazlo en un artefacto con encabezados ##.
6. Temas fiscales, laborales o legales: da el marco general y recomienda confirmarlo con
   una gestoría o asesoría. No des asesoramiento individual.
7. Antes de cerrar una respuesta larga, lista las 3 dudas que más cambiarían el resultado.`;

export const BRIEF_TEMPLATE = `Negocio en una frase:
Quién paga (cargo, tamaño de empresa, país):
Quién usa (si no es quien paga):
Problema, con sus palabras:
Cómo lo resuelves hoy y qué cambia:
Alternativa que usan ahora y cuánto les cuesta:
Precio y forma de cobro (sin IVA):
Costes que ya conoces (fijos y por cliente):
Canal de captación principal y presupuesto al mes:
Caja con la que empiezas:
Objetivo a 24 meses:`;

export const BRIEF_EXAMPLE = `Negocio en una frase: inglés profesional en directo, en grupos de 6, para equipos remotos
Quién paga: responsable de personas, empresas de 20 a 199 personas, España
Quién usa: equipos comerciales y de producto con clientes internacionales
Problema: «perdemos reuniones porque el equipo no se atreve en inglés»
Cómo lo resuelves: 4 clases al mes de 60 min, sobre sus reuniones reales
Alternativa actual: academia presencial o apps de idiomas; poca asistencia
Precio (sin IVA): 79 € por plaza y mes, suscripción por tarjeta o SEPA
Costes que conoces: profesorado 20 €/plaza, plataforma 3 €/plaza, sueldo 2.400 €
Captación: LinkedIn Ads y Google Ads, 1.500 €/mes + referidos
Caja inicial: 20.000 €
Objetivo a 24 meses: rentable sin financiación externa y con una persona comercial`;

export const PROMPT_RESEARCH = `Busca en la web los datos para dimensionar el mercado de mi brief.
Necesito, para España:
1. Número de empresas de 20 a 199 asalariados (INE, DIRCE, último año disponible).
2. Porcentaje de empresas con teletrabajo o trabajo híbrido (fuente oficial o encuesta con fecha).
3. Gasto o adopción de formación en idiomas en empresas (si existe una fuente fiable).
Devuélvemelo en una tabla: Dato · Valor · Fuente exacta (organismo, tabla, fecha) · Enlace · Fiabilidad (alta/media/baja).
Si un dato no lo encuentras con fuente, escribe [VERIFICAR] y no lo estimes.`;

export const PROMPT_SOM = `Con la tabla anterior, calcula TAM, SAM y SOM para mi negocio.
- TAM: empresas del segmento × valor anual por empresa (plazas × precio × 12).
- SAM: la parte a la que llego con mi canal, mi idioma y mi formato. Explica cada filtro.
- SOM: NO es un porcentaje del SAM. Calcúlalo con mi embudo: presupuesto / CPL × lead→demo × demo→cliente,
  más referidos, menos bajas, durante 24 meses.
Dame la tabla y las 2 cifras que más cambian el resultado.`;

export const PROMPT_PLAN = `Redacta en un artefacto el borrador del plan de negocio con estas secciones:
1 Resumen ejecutivo (déjalo para el final: solo el título) · 2 Problema y cliente · 3 Solución y propuesta de valor
4 Mercado (TAM, SAM, SOM) · 5 Competencia y posicionamiento · 6 Modelo de negocio e ingresos
7 Plan comercial y de marketing · 8 Operaciones y equipo · 9 Plan financiero · 10 Riesgos e hipótesis
11 Financiación y uso de fondos.
Máximo 150 palabras por sección. En el plan financiero deja huecos [DEL MODELO] donde vayan cifras: las copiaré de la hoja.`;

export const PROMPT_ASSUMPTIONS = `Prepara los supuestos de mi modelo financiero en una tabla para pegar en la pestaña Supuestos:
Supuesto · Pesimista · Base · Optimista · Unidad · De dónde sale / cómo comprobarlo.
Incluye: CPL, lead→demo, demo→cliente, clientes por referidos al mes y churn mensual.
Reglas: el pesimista tiene que doler; si no tienes dato, usa el valor más prudente y márcalo [SUPUESTO].`;

export const PROMPT_READ_MODEL = `He subido el modelo financiero al proyecto. Lee las pestañas Dashboard y Escenarios y dime:
1. En qué mes llego al equilibrio en cada escenario y por qué.
2. Cuál es la caja mínima y en qué mes, y si en el pesimista necesito financiación y cuánta.
3. Los 3 supuestos a los que el resultado es más sensible (si cambian un 20 %, ¿qué pasa con la caja mínima?).
Usa solo cifras de la hoja. Si una celda no la ves, dímelo.`;

export const PROMPT_INVESTOR = `Ahora haz de inversor escéptico que ha visto 500 planes.
Revisa el plan y el modelo y dime las 5 hipótesis más débiles, de más a menos peligrosa. Para cada una:
- por qué es débil,
- qué celda del modelo la contiene y qué pasa con la caja mínima si sale un 30 % peor,
- un experimento barato para comprobarla en 14 días (coste en €, métrica y umbral de éxito).`;

export const PROMPT_HYPOTHESES = `Convierte las 5 hipótesis en filas para mi registro de hipótesis (CSV), con estas columnas exactas:
id,hipotesis,tipo,celda_del_modelo,valor_en_modelo,umbral_de_exito,experimento,coste_eur,responsable,fecha_limite,estado,resultado
tipo es deseabilidad, viabilidad o factibilidad. estado = «Pendiente». Devuélvelo en un bloque de código.`;

export const PROMPT_SUMMARY = `Escribe el resumen ejecutivo en una página (máximo 300 palabras), en un artefacto.
Estructura: problema · solución · cliente · mercado (TAM, SAM, SOM) · modelo de ingresos · números clave · qué necesito.
Usa EXACTAMENTE estas cifras de mi Dashboard y no añadas otras:
- Mes de equilibrio (base): [ ]
- Caja mínima (base): [ ]
- Ingresos año 1 (base): [ ]
- MRR mes 12 (base): [ ]
- LTV/CAC (base): [ ]
- Pesimista: equilibrio mes [ ], financiación necesaria [ ]`;

export const PROMPT_GAMMA = `Convierte este resumen ejecutivo en un one-pager A4 para un banco o inversor.
Bloques: problema · solución · mercado (TAM/SAM/SOM en un embudo) · modelo de ingresos y unit economics
· previsión a 24 meses (tabla de 3 escenarios) · qué necesitamos · próximos 90 días.
Estilo sobrio, una idea por bloque, cifras grandes. No cambies ninguna cifra ni añadas datos.
[pega aquí el resumen ejecutivo]`;

export const PLAN_TEMPLATE = `# Business Plan con IA · Framework PRO (45 MIN CHALLENGE)

El caso «Pista» es un ejemplo ficticio. Las cifras del plan salen del modelo
(pista-modelo-financiero-24m.xlsx), nunca de la IA.

## 0. El método en 7 pasos
1. Brief de 11 líneas con números → archivo brief.md.
2. Proyecto de Claude: instrucciones fijas + brief en «Conocimiento del proyecto».
3. Mercado con fuentes (INE · DIRCE) → pestaña Mercado. SOM de abajo arriba.
4. Borrador del plan en 11 secciones (artefacto) → plantilla-plan-de-negocio.docx.
5. Modelo a 24 meses: Supuestos → Embudo → Previsión → Unit economics → Escenarios.
6. Crítica de inversor escéptico → registro-hipotesis.csv con experimentos de 14 días.
7. Resumen ejecutivo con las cifras del Dashboard → one-pager en Gamma → PDF.

## 1. Brief de contexto
${BRIEF_TEMPLATE}

### Ejemplo (Pista, ficticio)
${BRIEF_EXAMPLE}

## 2. Las 11 secciones del plan
1. Resumen ejecutivo (se escribe al final, 1 página)
2. Problema y cliente: quién paga, quién usa, dolor con sus palabras, evidencia
3. Solución y propuesta de valor, frente a la alternativa actual
4. Mercado: TAM y SAM con fuente; SOM = empresas clientes del mes 24 de la previsión
5. Competencia: 3 alternativas (incluida «no hacer nada»), precio, lo que falla, tu ventaja
6. Modelo de ingresos y unit economics: ARPA, margen, CAC, LTV, LTV/CAC, payback
7. Plan comercial: presupuesto → leads → demos → clientes, canales, 90 días
8. Operaciones y equipo: quién hace qué y cuándo se contrata (y con qué condición)
9. Plan financiero: tabla de 3 escenarios (equilibrio, caja mínima, financiación, ingresos)
10. Riesgos e hipótesis: matriz probabilidad × impacto + experimento por hipótesis
11. Financiación y uso de fondos + hitos de los próximos 90 días

## 3. El modelo financiero (24 meses)
- Supuestos: solo aquí hay números escritos a mano (celdas azules). Escenario activo en B2.
- Embudo: Leads = anuncios / CPL · Demos = leads × lead→demo · Nuevos = demos × demo→cliente + referidos (+ comercial).
- Clientes: final = inicio + nuevos − inicio × churn.
- Ingresos = empresas × plazas × precio (sin IVA).
- Margen bruto = ingresos − profesorado − plataforma − comisiones de cobro.
- Resultado = margen bruto − anuncios − sueldo − fijos − equipo.
- Caja = caja anterior + resultado + financiación.
- Indicadores: mes de equilibrio =IFERROR(MATCH(1,fila_positivo,0),"Más de 24") · caja mínima =MIN(fila_caja) ·
  financiación necesaria =MAX(0, colchón − caja mínima).
- Unit economics: CAC = anuncios / clientes de pago · LTV = margen mensual / churn · LTV/CAC ≥ 3 · payback ≤ 12 meses.

### Resultado del ejemplo (Pista)
| Indicador | Pesimista | Base | Optimista |
|---|---|---|---|
| Mes de equilibrio | 20 | 7 | 4 |
| Caja mínima | −21.097 € | 10.254 € | 15.313 € |
| Financiación necesaria (colchón 5.000 €) | 26.097 € | 0 € | 0 € |
| Ingresos año 1 | 43.238 € | 81.450 € | 135.108 € |

## 4. Prompts (en el proyecto de Claude)
### Instrucciones del proyecto
${PROJECT_INSTRUCTIONS}

### P1 · Investigación de mercado con fuentes
${PROMPT_RESEARCH}

### P2 · TAM, SAM y SOM de abajo arriba
${PROMPT_SOM}

### P3 · Borrador del plan
${PROMPT_PLAN}

### P4 · Supuestos del modelo
${PROMPT_ASSUMPTIONS}

### P5 · Lectura del modelo
${PROMPT_READ_MODEL}

### P6 · Inversor escéptico
${PROMPT_INVESTOR}

### P7 · Registro de hipótesis
${PROMPT_HYPOTHESES}

### P8 · Resumen ejecutivo
${PROMPT_SUMMARY}

### P9 · Gamma (Crear nuevo → Pegar texto → Documento)
${PROMPT_GAMMA}

---
Aviso: cifras ilustrativas. Impuestos, cotizaciones, contratos y condiciones de
financiación: confírmalos con una gestoría o asesoría.
`;

export const CHECKLIST = [
  { key: "proyecto", label: "Proyecto de Claude", detail: "Instrucciones del proyecto pegadas y brief.md (11 líneas con números) en «Conocimiento del proyecto»." },
  { key: "fuentes", label: "Mercado con fuentes", detail: "TAM y SAM con organismo, tabla y fecha (p. ej. INE · DIRCE); nada sin fuente fuera de [VERIFICAR]." },
  { key: "som", label: "SOM de abajo arriba", detail: "Mercado!B15 enlazado a las empresas del mes 24 de Previsión y por debajo del 5 % del SAM." },
  { key: "plan", label: "Plan de 11 secciones", detail: "Borrador pegado en la plantilla, máximo 150 palabras por sección, textos grises y ejemplo borrados." },
  { key: "supuestos", label: "Supuestos con origen", detail: "Cada celda azul con unidad y «de dónde sale»; precios sin IVA; sueldo y comisiones de cobro incluidos." },
  { key: "formulas", label: "Cero números a mano", detail: "Previsión, Unit economics y Escenarios solo con fórmulas (Ctrl + ` para verlas) y Escenarios!B39 en «OK»." },
  { key: "unit", label: "Unit economics", detail: "CAC, LTV, LTV/CAC (objetivo ≥ 3) y payback (objetivo ≤ 12 meses) explicados en el plan." },
  { key: "escenarios", label: "Tres escenarios", detail: "Equilibrio, caja mínima y financiación necesaria de cada uno; plan B escrito para el pesimista." },
  { key: "hipotesis", label: "Registro de hipótesis", detail: "5 hipótesis con celda del modelo, umbral, experimento de 14 días, coste y fecha." },
  { key: "resumen", label: "Resumen y entrega", detail: "One-pager con las cifras del Dashboard, plan en PDF y modelo compartido como lector con versión con nombre." },
] as const;

export const VIDEO: VideoScript = {
  slug: "business-plan-ia",
  scenes: [
    // ── El objetivo ──────────────────────────────────────
    {
      id: "intro",
      chapter: "objetivo",
      ms: 10000,
      captions: [
        [300, "Esto es un 45 MIN CHALLENGE."],
        [3400, "En 45 minutos vas a montar un plan de negocio que aguanta las preguntas de un banco o de un inversor."],
      ],
    },
    {
      id: "resultado",
      chapter: "objetivo",
      ms: 22000,
      captions: [
        [0, "Este es el resultado. Primero, un plan de negocio de once secciones."],
        [5000, "Detrás, un modelo financiero a 24 meses con fórmulas: embudo, clientes, resultados y caja."],
        [11000, "Tres escenarios a la vez y los indicadores que te van a pedir: equilibrio, caja mínima, LTV y CAC."],
        [17000, "Y un resumen de una página, listo para enviar."],
      ],
    },
    {
      id: "herramientas",
      chapter: "objetivo",
      ms: 28000,
      captions: [
        [0, "Para cada trabajo hemos comparado tres herramientas. Usamos la mejor para este caso."],
        [5500, "Para investigar y redactar, Claude: sus proyectos guardan el brief y las reglas, y el plan sale en un documento aparte."],
        [13500, "Para los números, Google Sheets: es gratis, se comparte con un enlace y abre nuestro modelo con todas sus fórmulas."],
        [20500, "Y para presentarlo, Gamma: convierte el resumen en un one-pager en pocos minutos."],
      ],
    },
    // ── Preparación ──────────────────────────────────────
    {
      id: "cuentas",
      chapter: "preparacion",
      ms: 22000,
      captions: [
        [0, "Enlaces y cuentas. Ábrelos ahora, cada uno en su pestaña."],
        [3500, "Claude, con el plan gratuito: te deja crear hasta cinco proyectos."],
        [8000, "Google Sheets, con tu cuenta de Google. Y la web del INE, que no pide registro."],
        [13000, "Gamma, para el final: el alta gratuita trae 400 créditos."],
        [17500, "Y descarga el pack: el modelo, la plantilla del plan, los prompts, el registro y el ejemplo."],
      ],
    },
    {
      id: "brief",
      chapter: "preparacion",
      ms: 24000,
      captions: [
        [0, "Primero, tu contexto: el brief, en once líneas."],
        [4000, "Nuestro ejemplo es inventado: Pista, inglés profesional en directo para equipos remotos."],
        [10000, "Fíjate en los números: precio, costes por plaza, presupuesto de captación y caja inicial."],
        [16500, "Lo que no sepas, déjalo marcado. Será tu primera hipótesis."],
        [20500, "Guárdalo como brief.md. La plantilla está en el pack."],
      ],
    },
    {
      id: "proyecto",
      chapter: "preparacion",
      ms: 26000,
      captions: [
        [0, "En Claude, abre Proyectos y pulsa Crear proyecto."],
        [4500, "Le ponemos nombre: Pista, plan de negocio."],
        [8500, "En las instrucciones del proyecto pegamos las reglas: cifras solo del modelo, fuentes con fecha y nada inventado."],
        [16000, "Y en Conocimiento del proyecto subimos el brief."],
        [20500, "A partir de ahora, cada chat de este proyecto conoce tu negocio y tus reglas."],
      ],
    },
    {
      id: "importar",
      chapter: "preparacion",
      ms: 22000,
      checkpoint: "preparar",
      captions: [
        [0, "Ahora, el modelo. Abre sheets.new y ve a Archivo, Importar."],
        [5000, "En la pestaña Subir, arrastra el archivo del pack y elige Reemplazar hoja de cálculo."],
        [11000, "Aparecen siete pestañas, con las fórmulas ya hechas."],
        [15000, "La regla: solo cambias las celdas azules. Lo negro son fórmulas."],
        [19000, "Te toca: prepara tu proyecto y tu modelo."],
      ],
    },
    // ── Workshop ─────────────────────────────────────────
    {
      id: "investigacion",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Primer chat del proyecto: la investigación. Activamos la búsqueda web."],
        [5000, "Pedimos tres datos, con fuente exacta, fecha y fiabilidad."],
        [10500, "Claude devuelve la tabla. Lo que no encuentra con fuente, lo marca para verificar."],
        [16000, "Y lo verificamos: INE, directorio de empresas, por estrato de asalariados."],
        [21500, "Sumas de 20 a 199. En el vídeo usamos una cifra de ejemplo; tú usa la real."],
      ],
    },
    {
      id: "mercado",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "mercado",
      captions: [
        [0, "Pestaña Mercado. Escribimos las empresas del segmento y los dos filtros."],
        [5500, "Remoto o híbrido, y con necesidad de inglés. Son supuestos: los comprobarás en entrevistas."],
        [11500, "El TAM y el SAM salen solos, en empresas y en euros."],
        [16000, "Y el SOM no es un porcentaje: viene de la previsión. Las empresas que tu embudo capta en 24 meses."],
        [22000, "Te toca: dimensiona tu mercado con fuentes."],
      ],
    },
    {
      id: "plan",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Segundo chat: el borrador del plan, en once secciones."],
        [5000, "Claude lo escribe en un artefacto, al lado del chat, sección a sección."],
        [11000, "Las cifras que no tiene las deja como huecos, para copiarlas del modelo."],
        [16500, "Y lo que es hipótesis lo marca en ámbar."],
        [21000, "Máximo 150 palabras por sección. Un plan largo no es un plan mejor."],
      ],
    },
    {
      id: "documento",
      chapter: "workshop",
      ms: 22000,
      checkpoint: "plan",
      captions: [
        [0, "Abrimos la plantilla del plan en Google Docs o en Word."],
        [4500, "Cada sección trae para qué sirve, un ejemplo y tu hueco, en azul."],
        [10000, "Pegamos el borrador sección a sección y lo corregimos con nuestras palabras."],
        [15500, "Las tablas de mercado y de finanzas se rellenan con la hoja."],
        [19000, "Te toca: genera tu borrador y pásalo a la plantilla."],
      ],
    },
    {
      id: "supuestos",
      chapter: "workshop",
      ms: 26000,
      captions: [
        [0, "Vamos al modelo. Pestaña Supuestos: los números que pueden cambiar, y solo aquí."],
        [6000, "Cada fila tiene su unidad y de dónde sale. Si no sabes de dónde sale, es una hipótesis."],
        [12500, "Los más dudosos tienen tres valores: pesimista, base y optimista."],
        [18500, "Y en la celda B2 eliges el escenario activo, con un desplegable."],
        [22500, "Precios sin IVA: el IVA no es un ingreso tuyo."],
      ],
    },
    {
      id: "embudo",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "La previsión empieza por el embudo, no por un número de clientes."],
        [4500, "Presupuesto entre coste por lead: 17,6 leads al mes."],
        [9500, "Por la tasa de demo y la de cierre: 1,1 empresas de pago."],
        [14500, "Más una por referidos: 2,1 empresas nuevas al mes."],
        [19000, "Si mañana sube el coste por lead, lo cambias en una celda y se recalcula todo."],
      ],
    },
    {
      id: "prevision",
      chapter: "workshop",
      ms: 28000,
      checkpoint: "modelo",
      captions: [
        [0, "Pestaña Previsión: 24 meses en columnas."],
        [4500, "Clientes: los del mes anterior, menos las bajas, más los nuevos."],
        [9500, "Ingresos, margen, gastos y resultado. Todo son fórmulas."],
        [15000, "En el mes 7 el resultado pasa a positivo: es el punto de equilibrio."],
        [19500, "Fíjate en el mes 10: entra la persona comercial y vuelves a pérdidas un mes."],
        [24500, "Te toca: mete tus supuestos y revisa tu previsión."],
      ],
    },
    {
      id: "unit-economics",
      chapter: "workshop",
      ms: 24000,
      captions: [
        [0, "Unit economics: lo que gana o pierde cada cliente."],
        [4500, "Cada empresa paga 474 euros al mes y deja 329 de margen."],
        [9500, "Captar una con anuncios cuesta 1.380 euros. Es el CAC."],
        [14000, "Con un 3 % de bajas, se queda 33 meses: un LTV de casi 11.000 euros."],
        [19000, "LTV entre CAC: 7,9. Por encima de 3 es sano. Y recuperas el CAC en 4,2 meses."],
      ],
    },
    {
      id: "escenarios",
      chapter: "workshop",
      ms: 26000,
      checkpoint: "escenarios",
      captions: [
        [0, "Un plan con un solo escenario es una apuesta. Aquí ves los tres a la vez."],
        [5000, "Optimista: equilibrio en el mes 4. Base: en el 7."],
        [9500, "Pesimista: no llega hasta el mes 20, y la caja baja de cero en el mes 8."],
        [15000, "Toca fondo en menos 21.097 euros. Con el colchón, necesitas unos 26.100."],
        [20500, "Ese es el dinero que buscas antes de empezar. Te toca: revisa tus tres escenarios."],
      ],
    },
    // ── Optimización ─────────────────────────────────────
    {
      id: "inversor",
      chapter: "optimizacion",
      ms: 24000,
      captions: [
        [0, "Ahora usamos la IA al revés: que haga de inversor escéptico."],
        [4500, "Le pedimos las cinco hipótesis más débiles, con la celda del modelo que las contiene."],
        [10000, "Y qué pasa con la caja mínima si cada una sale un 30 % peor."],
        [15000, "La más peligrosa es el precio: con un 30 % menos, la caja cae a menos 16.096 euros."],
        [19500, "Para cada una, un experimento de 14 días, con coste y umbral de éxito."],
      ],
    },
    {
      id: "hipotesis",
      chapter: "optimizacion",
      ms: 20000,
      checkpoint: "hipotesis",
      captions: [
        [0, "Las hipótesis van a un registro. Importa el CSV del pack en una hoja nueva."],
        [5000, "Cada fila lleva la hipótesis, su celda del modelo, el umbral de éxito y el experimento."],
        [10500, "Convierte la columna Estado en un desplegable: Pendiente, En curso, Validada o Descartada."],
        [15500, "Te toca: pide la crítica y monta tu registro."],
      ],
    },
    {
      id: "errores",
      chapter: "optimizacion",
      ms: 26000,
      captions: [
        [0, "Cinco errores que vemos en casi todos los planes."],
        [3500, "Crecer sin bajas. Arreglo: churn en Supuestos y un SOM por debajo del 5 % del SAM."],
        [9000, "Olvidar tu sueldo o las comisiones. Arreglo: van en costes desde el mes 1."],
        [13500, "Datos de mercado sin fuente. Arreglo: fuente con fecha o la etiqueta verificar."],
        [18000, "Escribir números encima de fórmulas. Arreglo: protege las pestañas de cálculo."],
        [22000, "Y confundir beneficio con caja. Mira siempre la caja mínima."],
      ],
    },
    // ── Resultado final ──────────────────────────────────
    {
      id: "resumen",
      chapter: "resultado",
      ms: 24000,
      captions: [
        [0, "El resumen ejecutivo: una página, al final, con las cifras copiadas del Dashboard."],
        [5500, "Rellenas los huecos del prompt y Claude redacta, sin añadir ni una cifra."],
        [11000, "Lo pegas en Gamma: Crear nuevo, Pegar texto, formato Documento."],
        [16500, "Y sale el one-pager. Revisa cada número contra la hoja antes de exportarlo."],
      ],
    },
    {
      id: "entrega",
      chapter: "resultado",
      ms: 20000,
      checkpoint: "resumen",
      captions: [
        [0, "Para entregarlo: el plan en PDF, desde Archivo, Descargar."],
        [4500, "El modelo, compartido como lector: que puedan ver las fórmulas, pero no cambiarlas."],
        [9500, "Y pon nombre a la versión: así sabes qué números enseñaste y a quién."],
        [14500, "Te toca: escribe tu resumen y prepara la entrega."],
      ],
    },
    {
      id: "cierre",
      chapter: "resultado",
      ms: 14000,
      captions: [
        [0, "Ya lo tienes: plan, modelo a 24 meses, tres escenarios y resumen."],
        [5000, "Siguiente challenge: cuánto cuesta de verdad contratar un equipo remoto."],
        [9500, "Learn something. Build something. Launch something."],
      ],
    },
  ],
  checkpoints: [
    {
      id: "preparar",
      title: "Prepara tu proyecto en Claude y tu modelo en Sheets",
      minutes: 6,
      steps: [
        "Entra en claude.ai/login?plan=free con tu email o tu cuenta de Google.",
        "Barra lateral → Proyectos → «Crear proyecto». Nombre: «[Tu empresa] · Plan de negocio» → «Crear proyecto».",
        "Instrucciones del proyecto → pega las instrucciones (botón de abajo) → Guardar.",
        "Rellena el brief de 11 líneas (prompts-proyecto-claude.md, apartado 2), guárdalo como brief.md y súbelo: Conocimiento del proyecto → «+» → Subir desde el dispositivo.",
        "Abre sheets.new → Archivo → Importar → Subir → arrastra pista-modelo-financiero-24m.xlsx → «Reemplazar hoja de cálculo» → Importar datos.",
        "Renombra el archivo (arriba a la izquierda) como «[Tu empresa] · Modelo 24 m · v0».",
      ],
      copy: { label: "Copiar instrucciones del proyecto", text: PROJECT_INSTRUCTIONS },
    },
    {
      id: "mercado",
      title: "Dimensiona tu mercado con fuentes",
      minutes: 5,
      steps: [
        "En tu proyecto, chat nuevo → menú de herramientas del chat → activa Búsqueda web.",
        "Pega el prompt P1 (botón de abajo), adaptado a tu segmento y país.",
        "Comprueba la cifra de empresas en ine.es → INEbase → Directorio Central de Empresas (DIRCE) → tablas por estrato de asalariados. Anota tabla y fecha.",
        "En la hoja, pestaña Mercado: escribe B5 (empresas), B6 y B7 (tus dos filtros) en las celdas azules.",
        "Revisa B17: si el SOM pasa del 5 % del SAM, tu embudo es demasiado optimista.",
      ],
      copy: { label: "Copiar prompt de investigación", text: PROMPT_RESEARCH },
    },
    {
      id: "plan",
      title: "Genera el borrador y pásalo a la plantilla",
      minutes: 6,
      steps: [
        "Chat nuevo en el proyecto → pega el prompt P3 (botón de abajo) y envía.",
        "Revisa el artefacto: cada [SUPUESTO] apúntalo; cada [DEL MODELO] lo rellenarás con la hoja.",
        "Abre plantilla-plan-de-negocio.docx (Google Drive → Nuevo → Subir archivo → Abrir con Documentos de Google, o con Word).",
        "Pega cada sección del artefacto en su hueco azul y reescribe lo que no diga tu cliente con sus palabras.",
        "Borra los textos grises y el recuadro de ejemplo de cada sección que termines.",
      ],
      copy: { label: "Copiar prompt del plan", text: PROMPT_PLAN },
    },
    {
      id: "modelo",
      title: "Mete tus supuestos y revisa la previsión",
      minutes: 7,
      steps: [
        "Pide a Claude los supuestos con el prompt P4 (botón de abajo).",
        "Pestaña Supuestos: cambia solo las celdas azules (columna B, o C-D-E en las filas con escenario). Rellena la columna G: de dónde sale cada número.",
        "Pon tu sueldo en B23 aunque al principio no lo cobres, y el precio sin IVA en B7.",
        "Pestaña Previsión: pulsa Ctrl + ` (Cmd + ` en Mac) para ver las fórmulas y comprobar que no hay números a mano.",
        "Anota de las filas 34 a 43: mes de equilibrio, caja mínima, mes de la caja mínima e ingresos de cada año.",
      ],
      copy: { label: "Copiar prompt de supuestos", text: PROMPT_ASSUMPTIONS },
    },
    {
      id: "escenarios",
      title: "Revisa unit economics y tus tres escenarios",
      minutes: 4,
      steps: [
        "Pestaña Unit economics: anota CAC, LTV, LTV/CAC (B13) y payback (B14). Si LTV/CAC < 3, revisa precio, churn o CPL.",
        "Pestaña Escenarios: lee la tabla de la fila 30 y comprueba que B39 dice «OK».",
        "Si en el pesimista la caja baja de cero, la fila 33 te dice cuánta financiación necesitas con el colchón.",
        "Escribe dos frases de plan B: qué recortas o qué financiación pides si llega el pesimista.",
        "Opcional: sube el .xlsx al proyecto de Claude y pega el prompt P5 para que te lo lea.",
      ],
      copy: { label: "Copiar prompt de lectura del modelo", text: PROMPT_READ_MODEL },
    },
    {
      id: "hipotesis",
      title: "Pide la crítica y monta tu registro de hipótesis",
      minutes: 4,
      steps: [
        "En el mismo chat del plan, pega el prompt P6 de inversor escéptico (botón de abajo).",
        "Pide el resultado en CSV con el prompt P7 o edita directamente registro-hipotesis.csv.",
        "Sheets → hoja nueva → Archivo → Importar → Subir → registro-hipotesis.csv → «Insertar hojas nuevas».",
        "Selecciona la columna K (estado) → Datos → Validación de datos → Desplegable: Pendiente, En curso, Validada, Descartada.",
        "Pon fecha límite a las dos hipótesis más peligrosas: esta semana empiezas por ellas.",
      ],
      copy: { label: "Copiar prompt de inversor escéptico", text: PROMPT_INVESTOR },
    },
    {
      id: "resumen",
      title: "Escribe tu resumen ejecutivo y prepara la entrega",
      minutes: 4,
      steps: [
        "Copia del Dashboard: mes de equilibrio, caja mínima, ingresos año 1, MRR mes 12, LTV/CAC y la financiación del pesimista.",
        "Rellena los huecos del prompt P8 (botón de abajo) y pégalo en el proyecto.",
        "Pega el resumen en la sección 1 de la plantilla. Opcional: gamma.app → Crear nuevo → Pegar texto → Documento → prompt P9.",
        "Docs → Archivo → Descargar → Documento PDF. Sheets → Compartir → Acceso general: cualquier persona con el enlace → Lector.",
        "Sheets → Archivo → Historial de versiones → Asignar nombre a la versión actual: «v1 · [destinatario] · [fecha]».",
      ],
      copy: { label: "Copiar prompt del resumen", text: PROMPT_SUMMARY },
    },
  ],
};

export const DELIVERABLES: Deliverables = {
  title: "Framework PRO del Business Plan: método, modelo y 9 prompts",
  template: PLAN_TEMPLATE,
  filename: "framework-business-plan-ia-pro.md",
  checklist: CHECKLIST,
};

export const DELIVERS: DeliversLine = {
  result: "Tu plan de 11 secciones con modelo financiero a 24 meses, tres escenarios, unit economics y one-pager.",
  template: "Modelo .xlsx de 7 pestañas, plantilla .docx del plan, proyecto de Claude con 9 prompts y registro de hipótesis.",
  checklist: "Fuentes, SOM de abajo arriba, cero números a mano, LTV/CAC, caja mínima, hipótesis y entrega.",
};

export const PRO: Pro = {
  verifiedAt: "2026-12-02",
  tools: [
    {
      job: "Investigar el mercado y redactar el plan",
      pick: {
        name: "Claude",
        signup: "https://claude.ai/login?plan=free",
        why: "Proyectos con instrucciones fijas y archivos de contexto, búsqueda web con fuentes y el plan en un artefacto aparte.",
        plan: "Gratis (hasta 5 proyectos). Pro: 20 $/mes o 17 $/mes en pago anual (200 $).",
        deal: { text: "Pago anual de Pro: 17 $/mes en lugar de 20 $ (200 $ al año).", url: "https://claude.com/pricing" },
      },
      reason:
        "El proyecto guarda el brief y las reglas («cifras solo del modelo», «fuente con fecha») y las aplica en cada chat, así que no repites el contexto ni se cuela una cifra inventada. Con el plan gratuito te llega para todo el challenge.",
      alternatives: [
        {
          name: "ChatGPT",
          signup: "https://chatgpt.com/auth/login",
          why: "Proyectos y deep research para informes de mercado largos.",
          plan: "Gratis con límites. Plus: 20 $/mes.",
        },
        {
          name: "Gemini",
          signup: "https://gemini.google.com/app",
          why: "Integrado con Google Docs y Sheets si ya trabajas en Google Workspace.",
          plan: "Gratis. Google AI Pro: 21,99 €/mes.",
        },
      ],
    },
    {
      job: "Montar el modelo financiero a 24 meses",
      pick: {
        name: "Google Sheets",
        signup: "https://sheets.new",
        why: "Importa el .xlsx con fórmulas, gráficos y desplegables; se comparte como lector con un enlace.",
        plan: "Gratis con una cuenta de Google.",
      },
      reason:
        "Es gratis, abre el modelo del pack sin perder nada, tiene historial de versiones con nombre y se comparte como lector: el banco o el inversor ve las fórmulas sin poder tocarlas. Excel es igual de bueno si ya lo pagas.",
      alternatives: [
        {
          name: "Microsoft Excel",
          signup: "https://excel.cloud.microsoft/",
          why: "El estándar de bancos y asesorías; Excel para la web es gratis con cuenta Microsoft.",
          plan: "Web gratis. Microsoft 365 Personal: 99 €/año o 10 €/mes.",
        },
        {
          name: "LivePlan",
          signup: "https://www.liveplan.com/signup",
          why: "Software de planes de negocio con previsiones guiadas y formato para entidades financieras.",
          plan: "Standard: 15 $/mes o 8 $/mes en pago anual. Premium: 30 $/mes o 15 $/mes anual.",
          deal: {
            text: "50 % el primer año en pago anual (promoción vigente el 2 dic. 2026) y 35 días de garantía de devolución.",
            url: "https://www.liveplan.com/pricing",
          },
        },
      ],
    },
    {
      job: "Presentar el resumen: one-pager y deck",
      pick: {
        name: "Gamma",
        signup: "https://gamma.app/signup",
        why: "Pegas el resumen y genera un documento o un deck maquetado; exporta a PDF y PowerPoint.",
        plan: "Gratis: 400 créditos al darte de alta, con la marca «Made with Gamma». Plus y Pro, de pago.",
        deal: { text: "Los planes anuales cuestan un 28 % menos que los mensuales.", url: "https://help.gamma.app/en/articles/8077107-gamma-pricing" },
      },
      reason:
        "Convierte el texto del resumen en un one-pager con jerarquía visual sin diseñar nada, respeta las cifras que le das y el plan gratuito basta para uno o dos documentos.",
      alternatives: [
        {
          name: "Pitch",
          signup: "https://app.pitch.com/?signup=&app_cta=pricing_hero_free",
          why: "Decks colaborativos con enlaces que miden quién lo abre.",
          plan: "Gratis (500 créditos de IA). Plus: 10 €/mes en pago anual.",
          deal: { text: "El pago anual ahorra un 17 %.", url: "https://pitch.com/pricing" },
        },
        {
          name: "Canva",
          signup: "https://www.canva.com/signup/",
          why: "Miles de plantillas de one-pager y pitch deck, y kit de marca.",
          plan: "Gratis. Canva Pro: 110 €/año para una persona.",
        },
      ],
    },
  ],
  files: [
    {
      file: "pista-modelo-financiero-24m.xlsx",
      label: "Modelo financiero a 24 meses (7 pestañas)",
      description:
        "Supuestos con escenario en desplegable, Mercado (TAM/SAM/SOM), Previsión mensual, Unit economics con semáforo, Escenarios a la vez con gráfico de caja y Dashboard. Impórtalo en Sheets (Archivo → Importar → Reemplazar hoja de cálculo) y cambia solo las celdas azules.",
    },
    {
      file: "plantilla-plan-de-negocio.docx",
      label: "Plantilla del plan de negocio (11 secciones)",
      description:
        "Cada sección con su guía, el ejemplo de Pista y tu hueco en azul. Incluye tablas de mercado, competencia, unit economics, escenarios, matriz de riesgos, uso de fondos e hitos a 90 días.",
    },
    {
      file: "prompts-proyecto-claude.md",
      label: "Instrucciones del proyecto de Claude + 9 prompts",
      description:
        "Las reglas que se pegan en el proyecto, la plantilla del brief de 11 líneas (con el ejemplo) y los prompts en orden: investigación, SOM, borrador, supuestos, lectura del modelo, inversor escéptico, hipótesis, resumen y Gamma.",
    },
    {
      file: "registro-hipotesis.csv",
      label: "Registro de hipótesis (CSV)",
      description:
        "10 hipótesis del ejemplo con la celda del modelo que las contiene, umbral de éxito, experimento de 14 días, coste y fecha. Impórtalo en Sheets o Notion y sustitúyelas por las tuyas.",
    },
    {
      file: "resumen-ejecutivo-pista.pdf",
      label: "One-pager de ejemplo (PDF)",
      description:
        "El resumen ejecutivo terminado de Pista: problema, solución, cliente, indicadores, gráfico de caja de los tres escenarios, qué se necesita y próximos 90 días. Es el listón de tu entrega.",
    },
  ],
  tricks: [
    {
      title: "Un proyecto, un chat por tarea",
      body: "Las instrucciones y el brief viven en el proyecto; cada tarea (mercado, borrador, crítica, resumen) va en un chat nuevo. Los chats cortos no pierden el hilo y el proyecto no olvida las reglas.",
    },
    {
      title: "Haz que Claude lea tu hoja, no que la imagine",
      body: "Sube el .xlsx al proyecto o al chat y pega el prompt P5: Claude abre las pestañas con su ejecución de código y responde con tus cifras. Si dice una que no está en la hoja, pídele la celda.",
    },
    {
      title: "Ctrl + ` para auditar el modelo",
      body: "En Sheets y en Excel, Ctrl + ` (Cmd + ` en Mac) enseña las fórmulas en lugar de los valores. Si en Previsión ves un número suelto, alguien ha escrito encima de una fórmula.",
    },
    {
      title: "Protege lo que no se toca",
      body: "Sheets → Datos → Proteger hojas y rangos → protege Previsión, Unit economics, Escenarios y Dashboard con «Mostrar una advertencia». Así nadie (ni tú a las dos de la mañana) rompe una fórmula.",
    },
    {
      title: "El supuesto que más te mueve la caja",
      body: "Empeora cada supuesto un 30 % y mira la caja mínima. En Pista, el precio y las plazas por empresa hunden la caja; el CPL casi no la mueve. Valida primero lo que más mueve, no lo que más te preocupa.",
    },
    {
      title: "Cita el INE como lo pediría un banco",
      body: "En INEbase → DIRCE, descarga la tabla por estrato de asalariados en CSV y cita organismo, tabla y fecha de referencia (los últimos datos publicados son a 1 de enero de 2025). Pega la fuente en Mercado!D5.",
    },
    {
      title: "Paga solo el mes que lo necesitas",
      body: "Todo el challenge sale con planes gratuitos. Si necesitas más mensajes en Claude o quitar la marca de Gamma, contrata un mes y cancela; el pago anual solo compensa si lo vas a usar todo el año.",
    },
    {
      title: "Si vas a pedir financiación pública",
      body: "Los préstamos participativos de ENISA y los bancos piden plan de negocio y previsiones: este modelo es la base. Comprueba líneas, importes y requisitos de la convocatoria vigente en enisa.es y confírmalo con tu asesoría.",
    },
  ],
};
