import { ENTITY } from "@/app/legal/entity";
import { LINK_URL } from "@/lib/seo";
import { pasaPor, tokenBaja, type Pintado } from "@/lib/ventas/plantilla";
import type { Edicion, Tarjeta } from "@/lib/newsletter/contenido";

// ══════════════════════════════════════════════════════════
//  Cómo se pinta la newsletter
//
//  HTML de correo de verdad: tablas, estilos en línea y 600 px de ancho, que
//  es lo que respetan Gmail, Apple Mail y Outlook. Todo lleva a la landing del
//  challenge: la imagen, el título, los dos botones y cada relacionado, y cada
//  enlace pasa por /v/<id> para saber qué correo trajo la visita.
//
//  Orden pensado para el clic: imagen tipo vídeo con botón de play, titular,
//  el gancho verificado y el botón, todo antes del primer scroll. Debajo, para
//  quien quiere más: lo que te llevas, los pasos con sus minutos, el precio y
//  tres challenges más.
// ══════════════════════════════════════════════════════════

const FUENTE = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const TINTA = "#0a0a0c";
const CUERPO = "#3f3f46";
const GRIS = "#71717a";
const LINEA = "#e4e4e7";
const SUAVE = "#f4f4f6";
// Violeta algo más hondo que el de la web: aguanta el modo oscuro de Gmail,
// que invierte los colores. Un violeta claro se queda en azul marino sobre
// negro; éste se queda legible en los dos sentidos.
const ACENTO = "#3a29c0";
/** El mismo violeta como texto: más hondo, para que invertido siga leyéndose. */
const ACENTO_TXT = "#3322b0";
const AMBAR = "#ffb547";
/** Fondo del bloque del precio: color liso, nunca degradado (ver abajo). */
const OFERTA = "#1d1747";

// ── Modo oscuro ──
// Gmail en el móvil no hace caso de color-scheme: invierte él los colores.
// Invierte el fondo y el texto a la vez, así que el contraste aguanta... salvo
// cuando el fondo es una imagen o un degradado (ésos no los toca, y el texto
// blanco acaba negro sobre oscuro). Por eso aquí no hay fondos de imagen
// detrás de texto, y los colores sobre los que va texto blanco son hondos.
// Apple Mail sí respeta «light only» y la enseña tal cual.

/** El color de la categoría, oscurecido hasta que se lea como texto en claro y en oscuro. */
function tono(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  let [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => x / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  const L = Math.min(l, 0.38);
  const q = L < 0.5 ? L * (1 + s) : L + s - L * s, pp = 2 * L - q;
  const f = (t: number) => {
    t = (t + 1) % 1;
    return t < 1 / 6 ? pp + (q - pp) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? pp + (q - pp) * (2 / 3 - t) * 6 : pp;
  };
  [r, g, b] = s ? [f(h + 1 / 3), f(h), f(h - 1 / 3)] : [L, L, L];
  return "#" + [r, g, b].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (ruta: string) => (ruta.startsWith("http") ? ruta : `${LINK_URL}${ruta}`);

function boton(href: string, texto: string, fondo = ACENTO, color = "#ffffff"): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="${fondo}" style="background-color:${fondo};border-radius:12px;">
<a href="${esc(href)}" style="display:block;padding:18px 24px;font-family:${FUENTE};font-size:17px;font-weight:700;line-height:1.2;color:${color};text-decoration:none;border-radius:12px;">${esc(texto)} &rarr;</a>
</td></tr></table>`;
}

const ICONO: Record<string, string> = { resultado: "&#10003;", plantilla: "&#9636;", checklist: "&#9776;" };

function relacionado(t: Tarjeta, href: string, ver: string): string {
  return `<tr><td style="padding:0 0 14px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINEA};border-radius:14px;background:#ffffff;">
<tr>
<td class="ax-rel-img" width="190" valign="top" style="width:190px;padding:12px 0 12px 12px;"><a href="${esc(href)}"><img src="${esc(abs(t.imagen))}" width="178" alt="${esc(t.titulo)}" style="display:block;width:178px;height:auto;border:0;border-radius:10px;"></a></td>
<td class="ax-rel-txt" valign="top" style="padding:14px 16px 14px 14px;font-family:${FUENTE};">
<div style="font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${tono(t.color)};padding-bottom:4px;">N.º ${esc(t.numero)} · ${esc(t.kicker)}</div>
<a href="${esc(href)}" style="display:block;font-size:16px;line-height:1.3;font-weight:700;color:${TINTA};text-decoration:none;padding-bottom:6px;">${esc(t.titulo)}</a>
<div style="font-size:13px;line-height:1.5;color:${GRIS};padding-bottom:8px;">${esc(t.texto)}</div>
<a href="${esc(href)}" style="font-size:14px;font-weight:700;color:${ACENTO_TXT};text-decoration:none;">${esc(ver)} &rarr;</a>
</td>
</tr>
</table>
</td></tr>`;
}

export function pintarNewsletter(e: Edicion, id: string, email: string, locale: "es" | "en"): Pintado {
  const en = locale === "en";
  const p = e.principal;
  const ir = (ruta: string) => pasaPor(id, ruta);
  const href = ir(p.ruta);
  const baja = `${LINK_URL}/baja?t=${tokenBaja(email)}`;
  const subject = `45 MIN · ${e.asunto}`;
  const T = en
    ? { hoy: "Today's challenge", llevas: "What you walk away with", pasos: "The 45 minutes, step by step", min: "min", herramientas: "Tools you'll use", mas: "3 more challenges for you", ver: "See it", guiados: "guided steps", practica: "min of hands-on practice", firma: "The ActiveXRemote team", responde: "Any questions? Just reply: a person from the team reads every email.", pase: "Already in your pass" }
    : { hoy: "El challenge de hoy", llevas: "Lo que te llevas", pasos: "Los 45 minutos, paso a paso", min: "min", herramientas: "Herramientas que usarás", mas: "3 challenges más para ti", ver: "Verlo", guiados: "pasos guiados", practica: "min de práctica en tu pantalla", firma: "El equipo de ActiveXRemote", responde: "¿Alguna duda? Responde a este correo: lo lee una persona del equipo.", pase: "Ya está en tu pase" };

  const resumen = [`45 ${T.min}`, p.nPasos ? `${p.nPasos} ${T.guiados}` : "", p.nivel.split(" · ")[0]].filter(Boolean).join(" &nbsp;·&nbsp; ");

  const gancho = p.gancho
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px 0;"><tr>
<td width="5" style="width:5px;background:${p.color};border-radius:4px 0 0 4px;">&nbsp;</td>
<td style="background:${SUAVE};padding:16px 18px;border-radius:0 12px 12px 0;font-family:${FUENTE};">
<div style="font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${tono(p.color)};padding-bottom:4px;">${esc(p.gancho.kicker)}</div>
<div style="font-size:18px;line-height:1.3;font-weight:800;color:${TINTA};padding-bottom:4px;">${esc(p.gancho.titular)}</div>
<div style="font-size:14px;line-height:1.5;color:${CUERPO};">${esc(p.gancho.sub)}</div>
</td></tr></table>`
    : "";

  const entregables = p.entregables.length
    ? `<div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${GRIS};padding:8px 0 14px 0;">${T.llevas}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${p.entregables
        .map(
          (x) => `<tr><td width="44" valign="top" style="width:44px;padding:0 0 16px 0;"><div style="width:34px;height:34px;line-height:34px;border-radius:10px;background:${ACENTO};color:#ffffff;text-align:center;font-size:16px;font-weight:700;">${ICONO[x.icono]}</div></td>
<td valign="top" style="padding:0 0 16px 0;font-family:${FUENTE};"><div style="font-size:15px;font-weight:700;color:${TINTA};padding:1px 0 3px 0;">${esc(x.titulo)}</div><div style="font-size:14px;line-height:1.5;color:${CUERPO};">${esc(x.texto)}</div></td></tr>`,
        )
        .join("")}</table>`
    : "";

  const pasos = p.pasos.length
    ? `<div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${GRIS};padding:14px 0 14px 0;">${T.pasos}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${LINEA};border-radius:14px;">${p.pasos
        .map(
          (x, i) => `<tr><td style="padding:12px 16px;${i ? `border-top:1px solid ${LINEA};` : ""}font-family:${FUENTE};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="30" valign="top" style="width:30px;font-size:13px;font-weight:800;color:${ACENTO_TXT};padding-top:1px;">${String(i + 1).padStart(2, "0")}</td>
<td valign="top" style="font-size:15px;line-height:1.4;color:${TINTA};font-weight:600;">${esc(x.titulo)}</td>
<td width="64" align="right" valign="top" style="width:64px;"><span style="display:inline-block;padding:3px 9px;border-radius:999px;background:${SUAVE};font-size:12px;font-weight:700;color:${CUERPO};white-space:nowrap;">${x.min} ${T.min}</span></td>
</tr></table></td></tr>`,
        )
        .join("")}</table>
<p style="margin:10px 0 0 0;font-size:13px;color:${GRIS};">${p.nPasos} ${T.guiados} · ${p.minutosPractica} ${T.practica}</p>`
    : p.nPasos
      ? `<p style="margin:4px 0 0 0;font-size:15px;line-height:1.5;color:${CUERPO};"><strong style="color:${TINTA};">${p.nPasos} ${T.guiados}</strong>, ${p.minutosPractica} ${T.practica}.</p>`
      : "";

  const datos = p.datos.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 0 0;"><tr>${p.datos
        .map(
          (x, i) => `<td class="ax-col" width="50%" valign="top" style="width:50%;padding:0 ${i ? "0" : "6px"} 0 ${i ? "6px" : "0"};">
<div style="background:${TINTA};border-radius:14px;padding:18px;font-family:${FUENTE};">
<div style="font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${AMBAR};padding-bottom:6px;">${esc(x.kicker)}</div>
<div style="font-size:15px;line-height:1.35;font-weight:700;color:#ffffff;padding-bottom:6px;">${esc(x.titular)}</div>
<div style="font-size:13px;line-height:1.45;color:#b4b4bb;">${esc(x.sub)}</div>
</div></td>`,
        )
        .join("")}</tr></table>`
    : "";

  const herramientas = p.herramientas.length
    ? `<div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${GRIS};padding:26px 0 10px 0;">${T.herramientas}</div>
<div style="line-height:2.3;">${p.herramientas.map((h) => `<span style="display:inline-block;margin:0 6px 0 0;padding:5px 12px;border:1px solid ${LINEA};border-radius:999px;font-size:13px;font-weight:600;color:${TINTA};white-space:nowrap;">${esc(h)}</span>`).join(" ")}</div>`
    : "";

  const o = e.oferta;
  const puntos = o.puntos.map((x) => `<tr><td width="22" valign="top" style="width:22px;color:${AMBAR};font-size:14px;font-weight:800;padding:0 0 8px 0;">&#10003;</td><td style="padding:0 0 8px 0;font-size:15px;color:#ffffff;">${esc(x)}</td></tr>`).join("");
  const cabeceraOferta =
    o.tipo === "compra"
      ? `<div style="font-size:44px;line-height:1;font-weight:800;color:#ffffff;letter-spacing:-1px;padding-bottom:6px;">${esc(o.precio)}</div>`
      : `<div style="font-size:26px;line-height:1.15;font-weight:800;color:#ffffff;padding-bottom:6px;">${esc(o.tipo === "gratis" ? (en ? "Free" : "Gratis") : T.pase)}</div>`;
  const oferta = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:30px 0 0 0;"><tr><td bgcolor="${OFERTA}" style="background-color:${OFERTA};border-radius:18px;padding:28px 26px;font-family:${FUENTE};">
<div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${AMBAR};padding-bottom:10px;">${esc(p.titulo)}</div>
${cabeceraOferta}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:14px 0 18px 0;">${puntos}</table>
${boton(href, e.cta, "#ffffff", TINTA)}
${o.tipo === "compra" ? `<p style="margin:14px 0 0 0;font-size:13px;line-height:1.5;color:#c9c5e8;text-align:center;">${esc(o.pase)}</p>` : ""}
</td></tr></table>`;

  const relacionados = e.relacionados.length
    ? `<tr><td style="padding:34px 0 0 0;font-family:${FUENTE};">
<div style="font-size:20px;line-height:1.25;font-weight:800;color:${TINTA};padding:0 0 14px 4px;">${T.mas}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${e.relacionados.map((t) => relacionado(t, ir(t.ruta), T.ver)).join("")}</table>
</td></tr>`
    : "";

  const pie = en
    ? `You get this newsletter at ${esc(email)} because you have an ActiveXRemote account. ${esc(ENTITY.legalName)}, ${esc(ENTITY.address)}. <a href="${esc(baja)}" style="color:${GRIS};text-decoration:underline;">Unsubscribe</a>.`
    : `Recibes esta newsletter en ${esc(email)} porque tienes cuenta en ActiveXRemote. ${esc(ENTITY.legalName)}, ${esc(ENTITY.address)}. <a href="${esc(baja)}" style="color:${GRIS};text-decoration:underline;">Darme de baja</a>.`;

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${esc(subject)}</title>
<style>
:root { color-scheme: light only; supported-color-schemes: light only; }
@media (max-width: 620px) {
  .ax-pad { padding-left: 20px !important; padding-right: 20px !important; }
  .ax-h1 { font-size: 26px !important; }
  .ax-col { display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; }
  .ax-rel-img { display: block !important; width: 100% !important; padding: 12px 12px 0 12px !important; box-sizing: border-box; }
  .ax-rel-img img { width: 100% !important; }
  .ax-rel-txt { display: block !important; width: 100% !important; box-sizing: border-box; }
  .ax-full { width: 100% !important; }
  .ax-hide { display: none !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background-color:#eceef4;">
<div style="display:none;font-size:1px;color:#eceef4;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${esc(e.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eceef4;">
<tr><td align="center" style="padding:28px 12px 40px 12px;">
<table role="presentation" class="ax-full" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;">

<tr><td style="padding:0 4px 16px 4px;font-family:${FUENTE};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="middle"><img src="${LINK_URL}/email/logo-axr-badge.png" width="32" height="32" alt="ActiveXRemote" style="display:inline-block;vertical-align:middle;border:0;width:32px;height:32px;border-radius:8px;"><span style="display:inline-block;vertical-align:middle;padding-left:10px;font-size:13px;font-weight:800;letter-spacing:0.14em;color:${TINTA};">ACTIVEXREMOTE</span></td>
<td class="ax-hide" align="right" valign="middle" style="font-size:12px;font-weight:800;letter-spacing:0.06em;color:${TINTA};"><span style="color:${AMBAR};background:${TINTA};padding:4px 8px;border-radius:6px;">45</span>&nbsp;MIN · ${T.hoy.toUpperCase()}</td>
</tr></table>
</td></tr>

<tr><td style="background:#ffffff;border-radius:20px;overflow:hidden;">
<a href="${esc(href)}"><img src="${esc(abs(p.imagen))}" width="600" alt="${esc(p.titulo)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:20px 20px 0 0;"></a>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="ax-pad" style="padding:30px 36px 36px 36px;font-family:${FUENTE};">
<p style="margin:0 0 6px 0;font-size:15px;line-height:1.55;color:${TINTA};font-weight:600;">${esc(e.saludo)}</p>
<p style="margin:0 0 22px 0;font-size:15px;line-height:1.55;color:${CUERPO};">${esc(e.intro)}</p>
<div style="padding-bottom:10px;"><span style="display:inline-block;padding:5px 11px;border-radius:999px;background:${tono(p.color)};color:#ffffff;font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;">N.º ${esc(p.numero)} · ${esc(p.kicker)}</span></div>
<a href="${esc(href)}" class="ax-h1" style="display:block;margin:0 0 12px 0;font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-0.5px;color:${TINTA};text-decoration:none;">${esc(p.titulo)}</a>
<p style="margin:0 0 22px 0;font-size:16px;line-height:1.55;color:${CUERPO};">${esc(p.texto)}</p>
${gancho}
${boton(href, e.cta)}
<p style="margin:12px 0 30px 0;font-size:13px;color:${GRIS};text-align:center;">${resumen}</p>
${entregables}
${pasos}
${datos}
${herramientas}
${oferta}
${e.posdata ? `<p style="margin:24px 0 0 0;font-size:14px;line-height:1.55;color:${CUERPO};">${esc(e.posdata)} <a href="${esc(href)}" style="color:${ACENTO_TXT};font-weight:700;text-decoration:none;">${esc(e.cta)} &rarr;</a></p>` : ""}
</td></tr></table>
</td></tr>

${relacionados}

<tr><td style="padding:26px 6px 0 6px;font-family:${FUENTE};">
<p style="margin:0 0 4px 0;font-size:14px;font-weight:700;color:${TINTA};">${T.firma}</p>
<p style="margin:0 0 18px 0;font-size:13px;line-height:1.55;color:${GRIS};">${T.responde}</p>
<p style="margin:0;font-size:11px;line-height:1.55;color:#9a9aa2;">${pie}</p>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    e.saludo,
    "",
    e.intro,
    "",
    p.titulo.toUpperCase(),
    p.texto,
    p.gancho ? `\n${p.gancho.titular}. ${p.gancho.sub}` : "",
    "",
    `${e.cta}: ${href}`,
    "",
    ...(p.pasos.length ? [T.pasos, ...p.pasos.map((x, i) => `${i + 1}. ${x.titulo} (${x.min} ${T.min})`), ""] : []),
    o.tipo === "compra" ? `${o.precio} · ${o.puntos.join(" · ")}\n${o.pase}` : o.puntos.join(" · "),
    e.posdata ? `\n${e.posdata}` : "",
    "",
    e.relacionados.length ? T.mas : "",
    ...e.relacionados.map((t) => `- ${t.titulo}: ${ir(t.ruta)}`),
    "",
    "—",
    T.firma,
    T.responde,
    "",
    `${en ? "Unsubscribe" : "Darte de baja"}: ${baja}`,
  ].join("\n");

  return { subject, html, text, unsubscribeUrl: `${LINK_URL}/api/baja?t=${tokenBaja(email)}` };
}
