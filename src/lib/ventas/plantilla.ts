import { createHmac } from "node:crypto";

import { ENTITY } from "@/app/legal/entity";
import { LINK_URL } from "@/lib/seo";

// ══════════════════════════════════════════════════════════
//  Cómo se pinta un correo de ventas
//
//  El mismo aspecto que los del dry run (tarjeta blanca, borde de tinta, un
//  botón verde), en HTML de correo y en texto plano. Cada enlace pasa por
//  /v/<id> para saber qué correo trajo el clic, y todos llevan la baja de un
//  clic (cabecera List-Unsubscribe y enlace al pie), como pide la LSSI.
// ══════════════════════════════════════════════════════════

const FUENTE = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const TINTA = "#161616";
const GRIS = "#525252";
const SUAVE = "#6f6f6f";
const VERDE = "#038632";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fuerte = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, `<strong style="color:${TINTA};">$1</strong>`);
const plano = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1");

export type Bloque =
  | { t: "p"; texto: string }
  | { t: "lista"; items: string[] }
  | { t: "boton"; texto: string; ruta: string }
  | { t: "tarjeta"; kicker: string; titulo: string; texto: string; ruta: string; cta: string }
  | { t: "nota"; texto: string };

export type Correo = { asunto: string; preheader: string; titulo: string; bloques: Bloque[] };
export type Pintado = { subject: string; html: string; text: string; unsubscribeUrl: string };

// ── Firmas ───────────────────────────────────────────────

function clave(): string {
  return process.env.CRON_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "axr";
}

/** Token de baja: el correo y su firma, para que nadie dé de baja a otra persona. */
export function tokenBaja(email: string): string {
  const e = email.trim().toLowerCase();
  const firma = createHmac("sha256", clave()).update(`baja:${e}`).digest("base64url").slice(0, 22);
  return `${Buffer.from(e).toString("base64url")}.${firma}`;
}

export function leerTokenBaja(token: string): string | null {
  const [b, firma] = token.split(".");
  if (!b || !firma) return null;
  let email: string;
  try {
    email = Buffer.from(b, "base64url").toString("utf8");
  } catch {
    return null;
  }
  return tokenBaja(email) === token ? email : null;
}

// ── Enlaces ──────────────────────────────────────────────

/** Sólo rutas propias: /v/<id> no puede llevar a otra web. */
export function rutaSegura(r: string | null | undefined): string {
  return r && r.startsWith("/") && !r.startsWith("//") ? r : "/";
}

export const pasaPor = (id: string, ruta: string) => `${LINK_URL}/v/${id}?to=${encodeURIComponent(rutaSegura(ruta))}`;

/** El challenge al que lleva una ruta (/challenges/<slug> o /en/challenges/<slug>), si lleva a uno. */
export function slugDeRuta(ruta: string): string | null {
  const m = ruta.split(/[?#]/)[0].match(/^(?:\/en)?\/challenges\/([a-z0-9-]+)\/?$/);
  return m && m[1] !== "afiliados" ? m[1] : null;
}

/** El píxel de apertura (ver /v/<id>/abierto). */
export const pixel = (id: string) =>
  `<img src="${LINK_URL}/v/${id}/abierto" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0;opacity:0;">`;

/** El enlace de baja: el token y, para saber qué correo la trajo, su id. */
export const enlaceBaja = (email: string, id: string, api = false) =>
  `${LINK_URL}${api ? "/api/baja" : "/baja"}?t=${tokenBaja(email)}${/^[0-9a-f-]{36}$/i.test(id) ? `&e=${id}` : ""}`;

// ── Pintar ───────────────────────────────────────────────

function bloqueHtml(b: Bloque, id: string): string {
  const p = `margin:0 0 16px 0;font-size:15px;line-height:1.6;color:${GRIS};`;
  switch (b.t) {
    case "p":
      return `<p style="${p}">${fuerte(b.texto)}</p>`;
    case "nota":
      return `<p style="margin:0 0 16px 0;font-size:13px;line-height:1.55;color:${SUAVE};">${fuerte(b.texto)}</p>`;
    case "lista":
      return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px 0;">${b.items
        .map((i) => `<tr><td valign="top" style="padding:0 10px 10px 0;font-size:9px;line-height:24px;color:${VERDE};">&#9632;</td><td style="padding:0 0 10px 0;font-size:15px;line-height:1.55;color:${GRIS};">${fuerte(i)}</td></tr>`)
        .join("")}</table>`;
    case "boton":
      return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:8px 0 20px 0;"><tr><td bgcolor="${VERDE}" style="background-color:${VERDE};"><a href="${esc(pasaPor(id, b.ruta))}" style="display:block;padding:16px 20px;font-family:${FUENTE};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">${esc(b.texto)} &nbsp;&rarr;</a></td></tr></table>`;
    case "tarjeta":
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;border:1px solid ${TINTA};"><tr><td style="padding:16px 18px;font-family:${FUENTE};"><div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${SUAVE};padding-bottom:6px;">${esc(b.kicker)}</div><div style="font-size:17px;line-height:1.3;font-weight:700;color:${TINTA};padding-bottom:6px;">${esc(b.titulo)}</div><div style="font-size:14px;line-height:1.55;color:${GRIS};padding-bottom:10px;">${fuerte(b.texto)}</div><a href="${esc(pasaPor(id, b.ruta))}" style="font-size:14px;font-weight:700;color:${VERDE};text-decoration:none;">${esc(b.cta)} &rarr;</a></td></tr></table>`;
  }
}

function bloqueTexto(b: Bloque, id: string): string {
  switch (b.t) {
    case "p":
    case "nota":
      return plano(b.texto);
    case "lista":
      return b.items.map((i) => `- ${plano(i)}`).join("\n");
    case "boton":
      return `${b.texto}: ${pasaPor(id, b.ruta)}`;
    case "tarjeta":
      return `${b.kicker.toUpperCase()}\n${b.titulo}\n${plano(b.texto)}\n${b.cta}: ${pasaPor(id, b.ruta)}`;
  }
}

export function pintar(c: Correo, id: string, email: string, locale: "es" | "en"): Pintado {
  const en = locale === "en";
  const subject = `ActiveXRemote · ${c.asunto}`;
  const baja = enlaceBaja(email, id);
  const cuerpo = c.bloques.map((b) => bloqueHtml(b, id)).join("\n");
  const firma = en ? "The ActiveXRemote team" : "El equipo de ActiveXRemote";
  const responde = en ? "Any questions? Just reply to this email: a person from the team reads it." : "¿Alguna duda? Responde a este correo: lo lee una persona del equipo.";
  const pie = en
    ? `You get this email at ${esc(email)} because you have an account with ActiveXRemote or started a purchase. ${esc(ENTITY.legalName)}, ${esc(ENTITY.address)}. <a href="${esc(baja)}" style="color:#8d8d8d;text-decoration:underline;">Unsubscribe from these emails</a>.`
    : `Recibes este correo en ${esc(email)} porque tienes cuenta en ActiveXRemote o empezaste una compra. ${esc(ENTITY.legalName)}, ${esc(ENTITY.address)}. <a href="${esc(baja)}" style="color:#8d8d8d;text-decoration:underline;">Darme de baja de estos correos</a>.`;

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;">
<div style="display:none;font-size:1px;color:#f4f4f4;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${esc(c.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4;">
<tr><td align="center" style="padding:40px 16px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:560px;max-width:100%;">
<tr><td style="background-color:${TINTA};padding:0 6px 6px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;border:1px solid ${TINTA};">
<tr><td style="padding:36px 40px 28px 40px;font-family:${FUENTE};">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;"><tr>
<td style="padding-right:12px;" valign="middle"><img src="${LINK_URL}/email/logo-axr.png" width="46" height="28" alt="ActiveXRemote" style="display:block;border:0;outline:none;width:46px;height:28px;"></td>
<td valign="middle" style="font-family:${FUENTE};"><div style="font-size:15px;font-weight:700;letter-spacing:0.14em;color:${TINTA};">ACTIVEXREMOTE</div><div style="font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:${SUAVE};padding-top:2px;">The Remote Business School</div></td>
</tr></table>
<h1 style="margin:0 0 16px 0;font-size:24px;line-height:1.25;font-weight:700;color:${TINTA};">${esc(c.titulo)}</h1>
${cuerpo}
<div style="height:1px;line-height:1px;font-size:0;background-color:#e0e0e0;margin:24px 0 18px 0;">&nbsp;</div>
<p style="margin:0 0 4px 0;font-size:14px;line-height:1.5;color:${TINTA};font-weight:700;">${firma}</p>
<p style="margin:0;font-size:13px;line-height:1.55;color:${SUAVE};">${responde}</p>
</td></tr>
</table>
</td></tr>
</table>
<p style="margin:20px 0 0 0;font-family:${FUENTE};font-size:11px;line-height:1.5;color:#8d8d8d;max-width:560px;">${pie}</p>
${pixel(id)}
</td></tr>
</table>
</body>
</html>`;

  const text = [
    c.titulo,
    "",
    c.bloques.map((b) => bloqueTexto(b, id)).join("\n\n"),
    "",
    "—",
    firma,
    plano(responde),
    "",
    `${en ? "Unsubscribe" : "Darte de baja"}: ${baja}`,
  ].join("\n");

  return { subject, html, text, unsubscribeUrl: enlaceBaja(email, id, true) };
}
