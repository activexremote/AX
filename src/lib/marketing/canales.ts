import type { Canal, Linea, TipoCanal } from "@/lib/marketing/types";

// ══════════════════════════════════════════════════════════
//  Cómo se clasifica cada cosa en el panel de marketing
//
//  · Línea de negocio de una campaña: Challenges si el nombre lleva
//    «CHALLENGE» o «45 MIN»; si no, Programas (Professional y Founder).
//  · Landing de challenges: la página de entrada empieza por /oferta o
//    /challenges (también en inglés, /en/…).
//  · Canal de una visita o de una venta: por su utm_source y utm_medium.
//    La newsletter propia lleva utm_medium=newsletter (la pone /v/[id]) y la
//    de Remote & Talent, utm_source=remoteandtalent.
// ══════════════════════════════════════════════════════════

export const lineaDeCampana = (name: string | null | undefined): Linea => (/challenge|45\s*min/i.test(String(name ?? "")) ? "challenges" : "programas");

export const esLandingChallenges = (path: string | null | undefined): boolean => /^\/(en\/)?(oferta|challenges)(\/|$)/.test(String(path ?? ""));

export function canalDe(source: string | null | undefined, medium: string | null | undefined): Canal {
  const s = String(source ?? "").trim().toLowerCase();
  const m = String(medium ?? "").trim().toLowerCase();
  if (!s && !m) return "sin";
  if (s === "remoteandtalent") return "remoteandtalent";
  if (m === "newsletter") return "newsletter";
  const pago = /^(cpc|ppc|paid|paid_?social|cpm|cpv|ads?)$/.test(m);
  if (pago && /facebook|instagram|^fb$|^ig$|meta|messenger|audience_network/.test(s)) return "meta";
  if (pago && /google|youtube/.test(s)) return "google";
  if (m === "ventas") return "ventas";
  if (m === "email" || s === "email") return "email";
  if (m === "organic") return "buscadores";
  if (m === "referral" || m === "ai-assistant" || m === "social") return "webs";
  if (s === "(direct)") return "directo";
  return "otros";
}

export const TIPO_DE_CANAL: Record<Canal, TipoCanal> = {
  meta: "pago",
  google: "pago",
  newsletter: "email",
  ventas: "email",
  remoteandtalent: "email",
  email: "email",
  buscadores: "organico",
  webs: "organico",
  directo: "organico",
  otros: "organico",
  sin: "sin",
};

/** El orden en que se enseñan los canales. */
export const ORDEN_CANALES: Canal[] = ["meta", "google", "newsletter", "ventas", "remoteandtalent", "email", "buscadores", "webs", "directo", "otros", "sin"];
export const ORDEN_TIPOS: TipoCanal[] = ["pago", "email", "organico", "sin"];

/** El canal de una venta de Stripe: por sus utm; sin ellos, por la red del clic. */
export function canalDeVenta(s: { utmSource: string | null; utmMedium: string | null; clickId: string | null }): Canal {
  if (s.utmSource || s.utmMedium) return canalDe(s.utmSource, s.utmMedium);
  if (s.clickId === "gclid") return "google";
  if (s.clickId === "fbclid") return "meta";
  return "sin";
}

/** El canal de un lead de Zoho, por su «Lead Source». */
export function canalDeLead(source: string | null): "meta" | "google" | "otros" | "sin" {
  const s = String(source ?? "").toLowerCase();
  if (!s) return "sin";
  if (/facebook|instagram|meta/.test(s)) return "meta";
  if (/google|advertisement|anuncio|adwords/.test(s)) return "google";
  return "otros";
}

/** Cómo ha acabado un lead, por su «Lead Status» de Zoho. */
export function grupoDeEstado(status: string | null): "seguimiento" | "pendiente" | "descartado" | "sinGestionar" {
  const s = String(status ?? "").toLowerCase();
  if (!s) return "sinGestionar";
  if (/seguim|pre-qualified|contact in future/.test(s)) return "seguimiento";
  if (/no v[aá]lido|rechaz|junk|lost|not qualified|basura|perdid/.test(s)) return "descartado";
  return "pendiente";
}
