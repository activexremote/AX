// ══════════════════════════════════════════════════════════
//  Programa de afiliados · lo que comparten servidor y navegador
// ══════════════════════════════════════════════════════════

/** Cookie con el último enlace de afiliado: `<código>.<segundos>`. */
export const COOKIE_REF = "axr_ref";

/** Parámetro del enlace. Los utm_* van al lado y se guardan con el clic. */
export const PARAM_REF = "ref";

export const CODIGO_RE = /^[a-z0-9][a-z0-9-]{2,31}$/;

export type Ajustes = {
  enabled: boolean;
  first_rate: number;
  renewal_rate: number;
  renewal_months: number;
  min_payout_cents: number;
  hold_days: number;
  cookie_days: number;
};

/** Lo pactado (4 dic. 2026). La tabla affiliate_settings manda si existe. */
export const AJUSTES_POR_DEFECTO: Ajustes = {
  enabled: true,
  first_rate: 20,
  renewal_rate: 5,
  renewal_months: 12,
  min_payout_cents: 5000,
  hold_days: 30,
  cookie_days: 60,
};

/** El enlace que comparte el afiliado. */
export function enlaceAfiliado(base: string, path: string, codigo: string, canal?: string): string {
  const u = new URL(path, base);
  u.searchParams.set(PARAM_REF, codigo);
  u.searchParams.set("utm_source", "afiliados");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", codigo);
  const c = (canal ?? "").trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  if (c) u.searchParams.set("utm_content", c);
  return u.toString();
}

/** Trimestre de una fecha: «2026-T4». */
export function trimestre(d: Date): string {
  return `${d.getUTCFullYear()}-T${Math.floor(d.getUTCMonth() / 3) + 1}`;
}

/** Primer día del trimestre siguiente: a partir de ahí se paga el anterior. */
export function proximoPago(d = new Date()): Date {
  const q = Math.floor(d.getUTCMonth() / 3);
  return new Date(Date.UTC(d.getUTCFullYear() + (q === 3 ? 1 : 0), ((q + 1) % 4) * 3, 1));
}
