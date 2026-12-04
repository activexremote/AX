import Link from "next/link";

import { rellenar } from "@/lib/afiliados/copy";
import { afiliadoDe, ajustes, resumenAfiliado } from "@/lib/afiliados/datos";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { formatoEuros } from "@/lib/moneda/formato";
import "@/components/campus/cross-sell/cross-sell.scss";
import "@/components/afiliados/afiliados.scss";

// ══════════════════════════════════════════════════════════
//  «Recomienda y gana»: el programa de afiliados dentro del campus
//
//  Va junto al aviso de venta cruzada (<CrossSell/>) en Inicio, Mis tareas,
//  Mi progreso, los módulos, Mis challenges, el reproductor y la página de
//  gracias de la compra. A quien no es afiliado le invita a unirse; a quien
//  ya lo es, le recuerda lo que lleva y le lleva a su enlace.
// ══════════════════════════════════════════════════════════

const COPY = {
  es: {
    k: "Recomienda y gana",
    joinTitle: "Gana el {first} de cada challenge que recomiendes",
    joinBody: "Comparte tu enlace de afiliado: te llevas el {first} de cada compra y el {renewal} de las renovaciones del pase durante {months} meses. Gratis, con tu cuenta.",
    joinCta: "Conseguir mi enlace",
    inTitle: "Tu enlace de afiliado",
    inBody: "{sales} ventas · {available} disponible · {waiting} en espera.",
    inBodyNone: "Todavía sin ventas. Compártelo donde te sigan: cada compra te deja el {first}.",
    inCta: "Ver mi panel y mi enlace",
  },
  en: {
    k: "Recommend and earn",
    joinTitle: "Earn {first} of every challenge you recommend",
    joinBody: "Share your affiliate link: you get {first} of every purchase and {renewal} of pass renewals for {months} months. Free, with your account.",
    joinCta: "Get my link",
    inTitle: "Your affiliate link",
    inBody: "{sales} sales · {available} available · {waiting} pending.",
    inBodyNone: "No sales yet. Share it where people follow you: every purchase earns you {first}.",
    inCta: "See my dashboard and link",
  },
} as const;

export async function InvitaYGana() {
  const profile = await getCurrentProfile();
  if (!profile || profile.role === "comercial") return null;
  const [{ locale }, a, af] = await Promise.all([getI18n(), ajustes(), afiliadoDe(profile.id)]);
  if (!a.enabled || af?.status === "bloqueado") return null;
  const L = COPY[locale === "en" ? "en" : "es"];
  const r = (t: string) => rellenar(t, a, locale);

  if (!af) {
    return (
      <aside className="axr-xs axr-xs--af" aria-label={L.k}>
        <div className="axr-xs__body">
          <span className="axr-xs__k">{L.k}</span>
          <strong>{r(L.joinTitle)}</strong>
          <p>{r(L.joinBody)}</p>
        </div>
        <Link href="/afiliados" className="axr-xs__cta">
          {L.joinCta} →
        </Link>
      </aside>
    );
  }

  const s = await resumenAfiliado(af.id);
  const eur = (c: number) => formatoEuros(c, locale);
  return (
    <aside className="axr-xs axr-xs--af" aria-label={L.k}>
      <div className="axr-xs__body">
        <span className="axr-xs__k">{L.k}</span>
        <strong>{L.inTitle}</strong>
        <p>
          {s.ventas
            ? L.inBody.replace("{sales}", String(s.ventas)).replace("{available}", eur(s.disponible)).replace("{waiting}", eur(s.enEspera))
            : r(L.inBodyNone)}
        </p>
      </div>
      <Link href="/afiliados" className="axr-xs__cta">
        {L.inCta} →
      </Link>
    </aside>
  );
}

