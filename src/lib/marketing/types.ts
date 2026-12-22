import type { Section } from "@/lib/kpis/types";

// ══════════════════════════════════════════════════════════
//  Tipos del panel de marketing (/admin/marketing)
//
//  Los datos crudos de cada fuente y lo que pinta cada vista del panel:
//  Resumen, Programas, Challenges, Canales y Web.
// ══════════════════════════════════════════════════════════

/** Una fila de la pestaña «datos» de la hoja de anuncios (ver lib/marketing/hoja.ts). */
export type HojaFila = {
  fuente: string;
  fecha: string;
  campana: string;
  inversionEur: number;
  impresiones: number;
  clics: number;
  leads: number;
  compras: number;
  valorComprasEur: number;
  sesiones: number;
  sesionesInteraccion: number;
  conversionesWeb: number;
  actualizado: string;
  landing: string;
  origen: string;
  medio: string;
  vistasProducto: number;
  clicsComprar: number;
  pagosAbiertos: number;
  pagoPulsado: number;
};

/** Una sesión de pago de Stripe de los challenges, sin datos de la persona. */
export type SesionPago = {
  day: string;
  status: string;
  paid: boolean;
  amountEur: number;
  offer: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  landingPage: string | null;
  clickId: string | null;
};

export type Linea = "programas" | "challenges";
export type TipoCanal = "pago" | "email" | "organico" | "sin";
export type Canal = "meta" | "google" | "newsletter" | "ventas" | "remoteandtalent" | "email" | "buscadores" | "webs" | "directo" | "otros" | "sin";

/** Un paso de un embudo: null si su fuente no está conectada; rate = % frente al paso anterior con dato. */
export type Paso = { key: string; value: number | null; rate: number | null; fuente: string };

export type CampanaFila = { campaign: string; canal: "meta" | "google"; linea: Linea; inversion: number; impresiones: number; clics: number; ctr: number | null; resultados: number; coste: number | null };

export type ProgramasData = {
  kpi: {
    inversion: number | null;
    meta: number | null;
    google: number | null;
    leads: number | null;
    leads7: number | null;
    leadsPrev7: number | null;
    cpl: number | null;
    llamadosPct: number | null;
    sinLlamar: number | null;
    primeraLlamadaH: number | null;
    matriculas: number | null;
    cobrado: number | null;
    cac: number | null;
    roas: number | null;
  };
  embudo: Paso[];
  /** Leads de 30 días por canal (según «Lead Source» de Zoho) y cómo han acabado. */
  porCanal: { canal: string; seguimiento: number; pendiente: number; descartado: number; sinGestionar: number; total: number }[] | null;
  diario: { day: string; leads: number; meta: number; google: number }[];
  campanas: CampanaFila[];
};

export type ChallengesPanel = {
  kpi: {
    inversion: number | null;
    visitas: number | null;
    clicsComprar: number | null;
    pagosAbiertos: number | null;
    sinTerminar: number | null;
    ventas: number | null;
    ingresos: number | null;
    costeVenta: number | null;
    roas: number | null;
    pasesActivos: number | null;
    mrr: number | null;
  };
  embudo: Paso[];
  diario: { day: string; ventas: number; sinPagar: number; inversion: number }[];
  porCanal: CanalFila[];
  landings: { landing: string; visitas: number; clicsComprar: number; pagosAbiertos: number; compras: number }[];
  top: { slug: string; n: number; cobrado: number }[];
  campanas: CampanaFila[];
};

export type CanalFila = {
  canal: Canal;
  tipo: TipoCanal;
  visitas: number;
  leads: number;
  pagosAbiertos: number;
  ventas: number;
  ingresos: number;
  inversion: number | null;
};

export type CanalesData = {
  filas: CanalFila[];
  porTipo: { tipo: TipoCanal; visitas: number; leads: number; pagosAbiertos: number; ventas: number; ingresos: number; inversion: number }[];
  newsletter: { enviados: number; medibles: number; abiertos: number; clics: number; empezaron: number; compras: number; ingresos: number; bajas: number } | null;
};

export type WebData = {
  sesiones: number;
  interaccionPct: number | null;
  leads: number;
  diario: { day: string; sesiones: number }[];
  landings: { landing: string; sesiones: number; leads: number; pagosAbiertos: number }[];
  origenes: { origen: string; medio: string; canal: Canal; sesiones: number; leads: number }[];
};

/** Una fila de la pestaña «clarity» de la hoja de anuncios. */
export type ClarityFila = { fecha: string; corte: string; valorCorte: string; metrica: string; campo: string; valor: number };

export type Frustracion = "rage" | "dead" | "quickback" | "scrollExcesivo" | "erroresJs" | "errorClicks";

/** Todo, una página o un dispositivo, en los días guardados. */
export type UsabilidadGrupo = {
  clave: string;
  /** Sólo páginas: la URL para abrir su mapa de calor en Clarity. */
  url?: string;
  sesiones: number;
  usuarios: number;
  bots: number;
  paginasSesion: number | null;
  /** % medio de la página que se ve al hacer scroll. */
  scroll: number | null;
  /** Segundos de tiempo activo de media. */
  tiempoActivo: number | null;
  /** % de sesiones con cada señal de frustración. */
  pct: Record<Frustracion, number | null>;
  /** Cuántas veces ha pasado cada una. */
  veces: Record<Frustracion, number>;
};

export type UsabilidadData = {
  /** Días guardados en la ventana (Clarity sólo deja pedir el último). */
  dias: number;
  desde: string | null;
  kpi: Omit<UsabilidadGrupo, "clave" | "url">;
  diario: { day: string; sesiones: number; rage: number; dead: number; quickback: number }[];
  paginas: UsabilidadGrupo[];
  dispositivos: UsabilidadGrupo[];
};

export type Fuente = "hoja" | "crm" | "calls" | "ventas" | "challenges" | "stripe" | "newsletter" | "clarity";

export type MarketingData = {
  generatedAt: string;
  range: { since: string; until: string };
  fuentes: { key: Fuente; status: Section<unknown>["status"]; message?: string }[];
  /** La última vez que los scripts actualizaron la hoja de anuncios. */
  hojaActualizada: string | null;
  programas: ProgramasData;
  challenges: ChallengesPanel;
  canales: CanalesData;
  web: WebData | null;
  usabilidad: UsabilidadData | null;
  /** Inversión diaria por línea (Resumen). */
  inversionDiaria: { day: string; programas: number; challenges: number }[];
};
