import "server-only";

import QRCode from "qrcode";

import { pngArte } from "@/lib/banners/arte-servidor";
import { CHALLENGES, CHALLENGE_PRICE_CENTS, PASS_PRICE_CENTS, challengeBySlug, challengeTitle, isAvailable, isFreeChallenge } from "@/lib/challenges/catalog";
import { formatoEuros } from "@/lib/moneda/formato";

// ══════════════════════════════════════════════════════════
//  Banners del afiliado
//
//  Piezas listas para publicar, con SU enlace dentro (QR) y su código. Se
//  pintan con next/og en /afiliados/banner/<formato>?d=<destino>. Sólo datos
//  ciertos del catálogo: título, duración, precio y que el primero es gratis.
// ══════════════════════════════════════════════════════════

export { FORMATOS_AF, type FormatoAf } from "@/lib/afiliados/formatos";
import { FORMATOS_AF, type FormatoAf } from "@/lib/afiliados/formatos";

/** Lo que se anuncia: un challenge, el pase o el catálogo entero. */
export type DestinoAf = { tipo: "challenge"; slug: string } | { tipo: "pase" } | { tipo: "todos" };

export function destinoDe(d: string | null): DestinoAf {
  if (d === "pase") return { tipo: "pase" };
  const ch = d ? challengeBySlug(d) : undefined;
  if (ch && isAvailable(ch) && !isFreeChallenge(ch.slug)) return { tipo: "challenge", slug: ch.slug };
  return { tipo: "todos" };
}

/** Un challenge con dibujo para las piezas del pase y del catálogo. */
const PORTADA = "landing-page";

const ORO = "#E3C27A";
const INK = "#07060D";

export async function piezaAfiliado({
  formato,
  destino,
  enlace,
  codigo,
  locale,
}: {
  formato: FormatoAf;
  destino: DestinoAf;
  enlace: string;
  codigo: string;
  locale: "es" | "en";
}) {
  const { w, h } = FORMATOS_AF[formato];
  const en = locale === "en";
  const total = CHALLENGES.filter(isAvailable).length;
  const slug = destino.tipo === "challenge" ? destino.slug : (challengeBySlug(PORTADA) ? PORTADA : CHALLENGES.find((c) => isAvailable(c) && !isFreeChallenge(c.slug))!.slug);
  const ch = challengeBySlug(slug)!;
  const [arte, qr] = await Promise.all([
    pngArte(slug).then((b) => `data:image/png;base64,${b.toString("base64")}`).catch(() => null),
    QRCode.toDataURL(enlace, { margin: 1, width: 360, color: { dark: "#07060D", light: "#FFFFFF" }, errorCorrectionLevel: "M" }),
  ]);

  const kicker =
    destino.tipo === "challenge"
      ? `45 MIN CHALLENGE · Nº ${String(ch.n).padStart(2, "0")}`
      : destino.tipo === "pase"
        ? en ? "45 MIN PASS" : "PASE 45 MIN"
        : `${total} CHALLENGES · 45 MIN`;
  // Titulares concretos: un resultado que se ve, no una idea abstracta.
  const titulo =
    destino.tipo === "challenge"
      ? challengeTitle(ch, locale)
      : destino.tipo === "pase"
        ? en ? `All ${total} challenges for less than 3 singles` : `Los ${total} challenges por menos de lo que cuestan 3 sueltos`
        : en ? "Your landing page live. Your first 100 leads. Your AI agent." : "Tu landing publicada. Tus primeros 100 leads. Tu agente de IA.";
  const sub =
    destino.tipo === "challenge"
      ? `${en ? "In 45 minutes:" : "En 45 minutos:"} ${(en ? ch.outcome_en : ch.outcome).replace(/\.$/, "").replace(/^./, (x) => x.toLowerCase())}.`
      : destino.tipo === "pase"
        ? en ? "Landing page, Meta Ads, AI agent, LinkedIn B2B… and every new one. No commitment." : "Landing, Meta Ads, agente de IA, LinkedIn B2B… y los nuevos que salgan. Sin permanencia."
        : en ? "45 minutes each, and you finish with it working. The first one is free." : "45 minutos cada uno, y acabas con ello funcionando. El primero, gratis.";
  const precio =
    destino.tipo === "challenge"
      ? formatoEuros(CHALLENGE_PRICE_CENTS, locale)
      : destino.tipo === "pase"
        ? `${formatoEuros(PASS_PRICE_CENTS, locale)}${en ? "/month" : "/mes"}`
        : en ? `from ${formatoEuros(CHALLENGE_PRICE_CENTS, locale)}` : `desde ${formatoEuros(CHALLENGE_PRICE_CENTS, locale)}`;
  const precioNota = destino.tipo === "challenge" ? (en ? "one-off · yours forever" : "pago único · tuyo para siempre") : destino.tipo === "pase" ? (en ? "cancel any time" : "cancela cuando quieras") : en ? "first one free" : "el primero, gratis";
  const cta = en ? "Scan or use the link" : "Escanea o entra con el enlace";
  const codigoTxt = en ? `Code ${codigo.toUpperCase()}` : `Código ${codigo.toUpperCase()}`;

  const vertical = formato === "historia";
  const horizontal = formato === "horizontal";
  const s = horizontal ? 0.62 : 1; // escala de la tipografía

  const marca = (
    <div style={{ display: "flex", alignItems: "center", gap: 14 * s }}>
      <svg width={46 * s * 1.2} height={28 * s * 1.2} viewBox="0 0 46 28" fill="none" stroke={ORO} strokeWidth={2.4}>
        <path d="M11 2 L20 26 L2 26 Z" />
        <path d="M26 2 L44 2 L35 14 Z" />
        <path d="M26 26 L44 26 L35 14 Z" />
      </svg>
      <span style={{ fontSize: 26 * s, fontWeight: 800, letterSpacing: 6 * s, color: "#fff" }}>ACTIVEXREMOTE</span>
    </div>
  );

  const textos = (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 * s }}>
      <span style={{ display: "flex", alignSelf: "flex-start", padding: `${8 * s}px ${18 * s}px`, borderRadius: 999, border: `2px solid ${ORO}`, color: ORO, fontSize: 24 * s, fontWeight: 800, letterSpacing: 4 * s }}>{kicker}</span>
      <span style={{ fontSize: (vertical ? 86 : 70) * s * (titulo.length > 50 ? 0.8 : 1), fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 * s, color: "#fff" }}>{titulo}</span>
      <span style={{ fontSize: (vertical ? 38 : 32) * s, fontWeight: 500, lineHeight: 1.3, color: "rgba(255,255,255,0.72)" }}>{sub}</span>
    </div>
  );

  const pie = (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 * s, padding: 26 * s, borderRadius: 28 * s, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 * s }}>
        <span style={{ fontSize: 64 * s, fontWeight: 800, color: "#fff", letterSpacing: -1.5 * s }}>{precio}</span>
        <span style={{ fontSize: 26 * s, fontWeight: 700, color: ORO }}>{precioNota}</span>
        <span style={{ marginTop: 10 * s, fontSize: 22 * s, fontWeight: 500, color: "rgba(255,255,255,0.6)" }}>{cta}</span>
        <span style={{ fontSize: 24 * s, fontWeight: 700, color: "#fff" }}>{codigoTxt}</span>
      </div>
      <div style={{ display: "flex", padding: 12 * s, borderRadius: 20 * s, background: "#fff" }}>
        <img src={qr} width={190 * s} height={190 * s} alt="" />
      </div>
    </div>
  );

  const fondo = {
    display: "flex",
    width: "100%",
    height: "100%",
    background: `radial-gradient(circle at 85% 10%, rgba(227,194,122,0.28), transparent 45%), radial-gradient(circle at 0% 100%, rgba(91,75,245,0.45), transparent 55%), ${INK}`,
    fontFamily: "Inter",
  } as const;

  if (horizontal) {
    return (
      <div style={{ ...fondo, flexDirection: "row" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720, padding: 48 }}>
          {marca}
          {textos}
          {pie}
        </div>
        <div style={{ display: "flex", width: 480, height: 628, overflow: "hidden" }}>
          {arte && <img src={arte} width={480} height={720} style={{ objectFit: "cover", marginTop: -46 }} alt="" />}
        </div>
      </div>
    );
  }

  return (
    <div style={{ ...fondo, flexDirection: "column", padding: vertical ? 72 : 60, gap: vertical ? 40 : 28 }}>
      {marca}
      <div style={{ display: "flex", flex: 1, gap: 28, flexDirection: vertical ? "column" : "row", alignItems: vertical ? "stretch" : "center" }}>
        <div style={{ display: "flex", flex: vertical ? "none" : 1 }}>{textos}</div>
        {arte && (
          <div style={{ display: "flex", justifyContent: "center", width: vertical ? "100%" : 380, height: vertical ? 900 : 520, borderRadius: 32, overflow: "hidden", border: "1px solid rgba(255,255,255,0.14)" }}>
            <img src={arte} width={vertical ? 936 : 380} height={vertical ? 1404 : 570} style={{ objectFit: "cover", marginTop: vertical ? -250 : -25 }} alt="" />
          </div>
        )}
      </div>
      {pie}
    </div>
  );
}

/** Los destinos con banner: catálogo, pase y cada challenge de pago. */
export function destinosBanner(locale: "es" | "en") {
  return [
    { d: "todos", label: locale === "en" ? "All challenges" : "Todos los challenges" },
    { d: "pase", label: locale === "en" ? "The monthly pass" : "El pase mensual" },
    ...CHALLENGES.filter((c) => isAvailable(c) && !isFreeChallenge(c.slug)).map((c) => ({ d: c.slug, label: challengeTitle(c, locale) })),
  ];
}
