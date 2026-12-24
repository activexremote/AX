import "server-only";

import { enviarCorreo, type ResultadoEnvio } from "@/lib/correo/envio";

// ══════════════════════════════════════════════════════════
//  «Ya es tuyo»: el correo de una compra de 45 MIN CHALLENGES
//
//  Sale siempre que se paga un challenge o el pase, tenga o no cuenta quien
//  compra: qué ha comprado, cuánto ha pagado y un botón que entra directo al
//  challenge (o a «Mis challenges» con el pase) sin pedir contraseña. El botón
//  es un enlace mágico de Supabase, que caduca; por eso va también la entrada
//  de siempre, con su email, para cuando caduque.
// ══════════════════════════════════════════════════════════

const FUENTE = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif";
const TINTA = "#161616";
const GRIS = "#525252";
const SUAVE = "#6f6f6f";
const MARCA = "#5b4bf5";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type CompraChallenge = {
  to: string;
  nombre: string | null;
  locale: "es" | "en";
  /** Lo comprado, tal como se enseña: el título del challenge o «Pase 45 MIN CHALLENGES». */
  titulos: string[];
  esPase: boolean;
  importe: string;
  /** Entra ya con la sesión iniciada (enlace mágico). Nulo si no se pudo generar. */
  enlace: string | null;
  /** La entrada normal, para cuando el enlace mágico haya caducado. */
  login: string;
};

const T = {
  es: {
    asunto: (t: string) => `Ya es tuyo: ${t}`,
    saludo: (n: string | null) => (n ? `Hola, ${n.split(" ")[0]}:` : "Hola:"),
    titulo: "¡Listo! Ya es tuyo",
    lead: (pase: boolean) =>
      pase
        ? "Tu pase de 45 MIN CHALLENGES está activo: tienes todos los challenges publicados, en tu ordenador y en tu móvil."
        : "Gracias por tu compra. Ya tienes acceso y puedes empezar cuando quieras.",
    compra: "Tu compra",
    pagado: "Pagado",
    boton: (pase: boolean) => (pase ? "Ir a mis challenges" : "Empezar el challenge"),
    caduca: "El botón te deja dentro sin contraseña y caduca en unas horas. Después, entra en",
    conEmail: "con este mismo email",
    ayuda: "¿Algún problema con el acceso? Responde a este correo y te ayudamos.",
  },
  en: {
    asunto: (t: string) => `It's yours: ${t}`,
    saludo: (n: string | null) => (n ? `Hi ${n.split(" ")[0]},` : "Hi,"),
    titulo: "Done! It's yours",
    lead: (pase: boolean) =>
      pase
        ? "Your 45 MIN CHALLENGES pass is active: you've got every published challenge, on your computer and your phone."
        : "Thanks for your purchase. You already have access and can start whenever you like.",
    compra: "Your purchase",
    pagado: "Paid",
    boton: (pase: boolean) => (pase ? "Go to my challenges" : "Start the challenge"),
    caduca: "The button signs you in without a password and expires in a few hours. After that, sign in at",
    conEmail: "with this same email",
    ayuda: "Any problem with your access? Reply to this email and we'll help.",
  },
};

export async function enviarCompraChallenge(c: CompraChallenge): Promise<ResultadoEnvio> {
  const t = T[c.locale];
  const principal = c.titulos[0] ?? "45 MIN CHALLENGES";
  const destino = c.enlace ?? c.login;
  const filas = [...c.titulos.map((x) => [t.compra, x] as [string, string]), [t.pagado, c.importe] as [string, string]];
  const tabla = filas
    .map(
      ([k, v], i) =>
        `<tr><td valign="top" style="padding:10px 14px;${i < filas.length - 1 ? "border-bottom:1px solid #e0e0e0;" : ""}font-size:12px;letter-spacing:0.04em;text-transform:uppercase;color:${SUAVE};white-space:nowrap;width:1%;">${esc(k)}</td><td style="padding:10px 14px;${i < filas.length - 1 ? "border-bottom:1px solid #e0e0e0;" : ""}font-size:14px;line-height:1.5;color:${TINTA};">${esc(v)}</td></tr>`,
    )
    .join("");

  const html = `<!doctype html><html lang="${c.locale}"><body style="margin:0;padding:0;background:#f4f4f4;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:24px 12px;font-family:${FUENTE};"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;padding:28px 28px 24px 28px;">
<tr><td>
<p style="margin:0 0 6px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${MARCA};font-weight:700;">45 MIN CHALLENGES · ActiveXRemote</p>
<h1 style="margin:0 0 16px 0;font-size:22px;line-height:1.3;color:${TINTA};">${esc(t.titulo)}</h1>
<p style="margin:0 0 8px 0;font-size:15px;line-height:1.6;color:${GRIS};">${esc(t.saludo(c.nombre))}</p>
<p style="margin:0 0 20px 0;font-size:15px;line-height:1.6;color:${GRIS};">${esc(t.lead(c.esPase))}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e0e0e0;border-radius:8px;margin:0 0 24px 0;">${tabla}</table>
<p style="margin:0 0 20px 0;"><a href="${esc(destino)}" style="display:inline-block;background:${MARCA};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 22px;border-radius:8px;">${esc(t.boton(c.esPase))} →</a></p>
${c.enlace ? `<p style="margin:0 0 16px 0;font-size:13px;line-height:1.6;color:${SUAVE};">${esc(t.caduca)} <a href="${esc(c.login)}" style="color:${MARCA};">${esc(c.login.replace(/^https?:\/\//, "").split("?")[0])}</a> ${esc(t.conEmail)} (${esc(c.to)}).</p>` : ""}
<p style="margin:0;font-size:13px;line-height:1.6;color:${SUAVE};">${esc(t.ayuda)}</p>
</td></tr></table>
</td></tr></table></body></html>`;

  const text = [
    t.titulo,
    "",
    t.saludo(c.nombre),
    t.lead(c.esPase),
    "",
    ...filas.map(([k, v]) => `${k}: ${v}`),
    "",
    `${t.boton(c.esPase)}: ${destino}`,
    c.enlace ? `${t.caduca} ${c.login} ${t.conEmail} (${c.to}).` : "",
    "",
    t.ayuda,
  ]
    .filter((l) => l !== null)
    .join("\n");

  return enviarCorreo({ to: c.to, toName: c.nombre, subject: t.asunto(principal), html, text });
}

// ══════════════════════════════════════════════════════════
//  «Tu enlace para entrar»: para quien va a pagar como invitado algo que ya
//  tiene. En vez de cobrarle otra vez, la página de pago le ofrece este correo
//  con el mismo botón que entra directo.
// ══════════════════════════════════════════════════════════

export type EnlaceEntrada = { to: string; locale: "es" | "en"; titulo: string; esPase: boolean; enlace: string | null; login: string };

const E = {
  es: {
    asunto: (t: string) => `Tu enlace para entrar: ${t}`,
    titulo: "Ya lo tienes: entra desde aquí",
    lead: (t: string, pase: boolean) =>
      pase ? "Tu cuenta ya tiene el pase de 45 MIN CHALLENGES: no hace falta que lo pagues otra vez." : `Tu cuenta ya tiene «${t}»: no hace falta que lo pagues otra vez.`,
    boton: (pase: boolean) => (pase ? "Ir a mis challenges" : "Entrar al challenge"),
    noFuiYo: "Si no lo has pedido tú, ignora este correo: nadie puede entrar sin él.",
  },
  en: {
    asunto: (t: string) => `Your sign-in link: ${t}`,
    titulo: "You already have it: sign in here",
    lead: (t: string, pase: boolean) =>
      pase ? "Your account already has the 45 MIN CHALLENGES pass: no need to pay for it again." : `Your account already has «${t}»: no need to pay for it again.`,
    boton: (pase: boolean) => (pase ? "Go to my challenges" : "Open the challenge"),
    noFuiYo: "If you didn't ask for this, ignore this email: nobody can sign in without it.",
  },
};

export async function enviarEnlaceEntrada(c: EnlaceEntrada): Promise<ResultadoEnvio> {
  const t = E[c.locale];
  const tc = T[c.locale];
  const destino = c.enlace ?? c.login;
  const html = `<!doctype html><html lang="${c.locale}"><body style="margin:0;padding:0;background:#f4f4f4;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:24px 12px;font-family:${FUENTE};"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;padding:28px 28px 24px 28px;">
<tr><td>
<p style="margin:0 0 6px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${MARCA};font-weight:700;">45 MIN CHALLENGES · ActiveXRemote</p>
<h1 style="margin:0 0 16px 0;font-size:22px;line-height:1.3;color:${TINTA};">${esc(t.titulo)}</h1>
<p style="margin:0 0 20px 0;font-size:15px;line-height:1.6;color:${GRIS};">${esc(t.lead(c.titulo, c.esPase))}</p>
<p style="margin:0 0 20px 0;"><a href="${esc(destino)}" style="display:inline-block;background:${MARCA};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 22px;border-radius:8px;">${esc(t.boton(c.esPase))} →</a></p>
${c.enlace ? `<p style="margin:0 0 16px 0;font-size:13px;line-height:1.6;color:${SUAVE};">${esc(tc.caduca)} <a href="${esc(c.login)}" style="color:${MARCA};">${esc(c.login.replace(/^https?:\/\//, "").split("?")[0])}</a> ${esc(tc.conEmail)} (${esc(c.to)}).</p>` : ""}
<p style="margin:0;font-size:13px;line-height:1.6;color:${SUAVE};">${esc(t.noFuiYo)} ${esc(tc.ayuda)}</p>
</td></tr></table>
</td></tr></table></body></html>`;
  const text = [t.titulo, "", t.lead(c.titulo, c.esPase), "", `${t.boton(c.esPase)}: ${destino}`, c.enlace ? `${tc.caduca} ${c.login} ${tc.conEmail} (${c.to}).` : "", "", t.noFuiYo, tc.ayuda].join("\n");
  return enviarCorreo({ to: c.to, toName: null, subject: t.asunto(c.titulo), html, text });
}
