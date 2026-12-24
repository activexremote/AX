"use client";

import { useEffect, useRef, useState } from "react";

import { pedirLlamada } from "@/app/oferta/actions";
import { getAttribution } from "@/lib/analytics/atribucion";
import { CATEGORIA_CHALLENGES, pushEcommerce, type ItemEcommerce } from "@/lib/analytics/ecommerce";
import { trackLead } from "@/lib/analytics/events";
import { marketingAllowed } from "@/lib/consent/client";

// ══════════════════════════════════════════════════════════
//  Piezas de cliente de las landings de anuncios (/oferta/…)
// ══════════════════════════════════════════════════════════

function fbq(evento: string, datos?: Record<string, unknown>) {
  if (marketingAllowed()) window.fbq?.("track", evento, datos);
}

/**
 * Al entrar: ViewContent (Meta) y view_item / view_item_list (GA4) con los
 * challenges de la landing. Al pulsar cualquier botón de compra (los que
 * llevan data-cta): InitiateCheckout (Meta) y select_item (GA4). El
 * begin_checkout de GA4 sale de la página de pago, que es donde empieza de
 * verdad y a la que también se llega desde fuera de las landings.
 */
export function OfertaTrack({ interes, items, unico }: { interes: string; items: ItemEcommerce[]; unico: boolean }) {
  useEffect(() => {
    fbq("ViewContent", { content_name: interes, content_category: CATEGORIA_CHALLENGES });
    const lista = { item_list_id: interes, item_list_name: interes };
    if (unico && items[0]) pushEcommerce("view_item", { value: items[0].price, items: [items[0]] }, { axr_landing: interes });
    else pushEcommerce("view_item_list", { ...lista, items }, { axr_landing: interes });
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cta]");
      if (!a) return;
      const plan = a.dataset.cta ?? "";
      const value = Number(a.dataset.value ?? 0);
      const item: ItemEcommerce = {
        item_id: a.dataset.item ?? plan,
        item_name: a.dataset.itemName ?? plan,
        item_category: CATEGORIA_CHALLENGES,
        item_variant: plan,
        price: value,
        quantity: 1,
      };
      pushEcommerce("select_item", { ...lista, value, items: [item] }, { axr_landing: interes, axr_plan: plan });
      fbq("InitiateCheckout", { content_name: `${interes} · ${plan}`, currency: "EUR", value });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [interes, items, unico]);
  return null;
}

/** Cuenta atrás hasta el final de la promo. Se pinta tras montar: así el HTML del servidor y el del navegador coinciden. */
export function CuentaAtras({ hasta, className, segundos = true }: { hasta: string; className?: string; segundos?: boolean }) {
  const [resto, setResto] = useState<number | null>(null);
  useEffect(() => {
    const fin = Date.parse(hasta);
    const tick = () => setResto(Math.max(0, fin - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [hasta]);
  if (resto === null || resto <= 0) return <span className={className} />;
  const d = Math.floor(resto / 86_400_000);
  const h = Math.floor((resto / 3_600_000) % 24);
  const m = Math.floor((resto / 60_000) % 60);
  const s = Math.floor((resto / 1000) % 60);
  const dd = (n: number) => String(n).padStart(2, "0");
  return (
    <span className={className} aria-label={`Quedan ${d} días y ${h} horas`}>
      {d > 0 && <b>{d}d</b>} <b>{dd(h)}h</b> <b>{dd(m)}m</b>{segundos && <> <b>{dd(s)}s</b></>}
    </span>
  );
}

// ── «Que me llame un agente» ─────────────────────────────

const ERRORES: Record<string, string> = {
  bad_name: "Revisa tu nombre.",
  bad_email: "Revisa tu email.",
  bad_phone: "Revisa tu teléfono: con prefijo si no es de España.",
  too_many: "Ya hemos recibido tu solicitud. Te llamamos en breve.",
  db: "No hemos podido enviarlo. Inténtalo de nuevo en un momento.",
};

/** Abre la hoja de contacto desde cualquier sitio de la página (botones con data-agente). */
export function AgenteSheet({ interes }: { interes: string }) {
  const [abierta, setAbierta] = useState(false);
  const [estado, setEstado] = useState<"form" | "enviando" | "ok">("form");
  const [error, setError] = useState<string | null>(null);
  const t0 = useRef(0);
  const primerCampo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest("[data-agente]")) {
        e.preventDefault();
        t0.current = Date.now();
        setAbierta(true);
        fbq("Contact", { content_name: interes });
      }
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [interes]);

  useEffect(() => {
    if (!abierta) return;
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierta(false);
    window.addEventListener("keydown", esc);
    const id = window.setTimeout(() => primerCampo.current?.focus(), 250);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", esc);
      window.clearTimeout(id);
    };
  }, [abierta]);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setError(null);
    setEstado("enviando");
    const a = getAttribution();
    const r = await pedirLlamada({
      name: String(f.get("name") ?? ""),
      phone: String(f.get("phone") ?? ""),
      email: String(f.get("email") ?? ""),
      website: String(f.get("website") ?? ""),
      ms: Date.now() - t0.current,
      interes,
      origin: {
        page: window.location.pathname,
        source: a.utm_source,
        medium: a.utm_medium,
        campaign: a.utm_campaign,
        content: a.utm_content,
        term: a.utm_term,
        fbclid: a.fbclid,
        gclid: a.gclid,
        clickId: a.fbclid ?? a.gclid,
        landing: a.landing_page,
        referrer: document.referrer ? new URL(document.referrer).hostname : undefined,
      },
    }).catch(() => ({ error: "db" as const }));
    if ("error" in r) {
      setError(ERRORES[r.error] ?? ERRORES.db);
      setEstado("form");
      return;
    }
    trackLead({ courses: [interes], tipo: "challenges_llamada" });
    setEstado("ok");
  }

  return (
    <div className={`axr-of-sheet${abierta ? " is-open" : ""}`} aria-hidden={!abierta}>
      <button type="button" className="axr-of-sheet__fondo" aria-label="Cerrar" tabIndex={-1} onClick={() => setAbierta(false)} />
      <div className="axr-of-sheet__panel" role="dialog" aria-modal="true" aria-labelledby="axr-of-sheet-t">
        <button type="button" className="axr-of-sheet__x" aria-label="Cerrar" onClick={() => setAbierta(false)}>
          ×
        </button>
        {estado === "ok" ? (
          <div className="axr-of-sheet__ok" role="status">
            <span>✓</span>
            <h2 id="axr-of-sheet-t">Recibido. Te llamamos pronto.</h2>
            <p>Un agente de ActiveXRemote te llamará en horario laboral. Si prefieres no esperar, puedes empezar ya.</p>
            <button type="button" className="axr-of-btn axr-of-btn--go" onClick={() => setAbierta(false)}>
              Seguir viendo la oferta
            </button>
          </div>
        ) : (
          <form onSubmit={enviar} noValidate={false}>
            <h2 id="axr-of-sheet-t">¿Hablamos?</h2>
            <p>Déjanos tu teléfono y un agente te explica qué challenge encaja contigo y cómo aprovechar la oferta. Sin compromiso.</p>
            <label>
              <span>Nombre y apellido</span>
              <input ref={primerCampo} name="name" autoComplete="name" required minLength={2} maxLength={60} />
            </label>
            <label>
              <span>Teléfono (WhatsApp)</span>
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+34 600 000 000" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" inputMode="email" autoComplete="email" required />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" className="axr-of-sheet__trampa" aria-hidden="true" />
            {error && (
              <p className="axr-of-sheet__err" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="axr-of-btn axr-of-btn--go axr-of-btn--full" disabled={estado === "enviando"}>
              {estado === "enviando" ? "Enviando…" : "Quiero que me llamen"}
            </button>
            <small>
              Usamos tus datos solo para contactarte sobre esta consulta. <a href="/legal/privacidad">Privacidad</a>.
            </small>
          </form>
        )}
      </div>
    </div>
  );
}

/** Barra fija abajo en el móvil: aparece al pasar el héroe y se esconde al llegar a los planes. */
/** `medir`: si el botón cuenta como clic de compra en el embudo (no cuando lleva a «Acceder»). */
export function BarraFija({ precio, nota, href, cta, medir = true }: { precio: string; nota: string; href: string; cta: string; medir?: boolean }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("axr-of-hero");
    const planes = document.getElementById("planes");
    if (!hero || !("IntersectionObserver" in window)) return;
    let pasado = false;
    let enPlanes = false;
    const pinta = () => setVisible(pasado && !enPlanes);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pasado = !e.isIntersecting;
        if (e.target === planes) enPlanes = e.isIntersecting;
      }
      pinta();
    });
    io.observe(hero);
    if (planes) io.observe(planes);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`axr-of-barra${visible ? " is-on" : ""}`} aria-hidden={!visible}>
      <div>
        <b>{precio}</b>
        <small>{nota}</small>
      </div>
      <a href={href} className="axr-of-btn axr-of-btn--go" tabIndex={visible ? 0 : -1} {...(href.startsWith("#") || !medir ? {} : { "data-cta": "suelto-barra" })}>
        {cta}
      </a>
    </div>
  );
}
