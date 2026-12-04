"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { loadStripe } from "@stripe/stripe-js/pure";
import type { Appearance, Stripe } from "@stripe/stripe-js";
import { CheckoutElementsProvider, CurrencySelectorElement, PaymentElement, useCheckoutElements } from "@stripe/react-stripe-js/checkout";

import { startChallengeCheckout, type MejoraPago } from "@/app/challenges/actions";
import type { PayLabels } from "@/components/challenges/buy-button";
import { BrandMark } from "@/components/brand-mark";
import type { challengesCopy } from "@/app/challenges/copy";

// ══════════════════════════════════════════════════════════
//  Página de pago (cliente)
//
//  Abre la sesión de Stripe al entrar y la vuelve a abrir si se acepta o se
//  quita la sugerencia (otro challenge o el pase, -10 %). El pedido es el
//  mismo: el servidor lo actualiza y cierra la sesión anterior.
// ══════════════════════════════════════════════════════════

const PK = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
let stripePromise: Promise<Stripe | null> | null = null;
function getStripe() {
  if (!PK) return null;
  stripePromise ??= loadStripe(PK);
  return stripePromise;
}

const APPEARANCE: Appearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#0c8a4d",
    colorBackground: "#ffffff",
    colorText: "#161326",
    colorTextSecondary: "#514d69",
    colorDanger: "#c0362c",
    fontFamily: "Inter, system-ui, sans-serif",
    borderRadius: "10px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": { border: "1px solid #d9d6e8", boxShadow: "none" },
    ".Input:focus": { borderColor: "#0c8a4d", boxShadow: "0 0 0 3px rgba(12, 138, 77, 0.15)" },
    ".Tab": { border: "1px solid #d9d6e8" },
    ".Label": { fontWeight: "600" },
  },
};

type Copy = (typeof challengesCopy)["es"]["checkout"];

export type DatosPago = {
  offerKey: string;
  kind: "single" | "pass" | "plus";
  producto: { name: string; label: string; cadence: string; price: string; points: string[] };
  back: string;
  otros: { slug: string; title: string }[];
  extra: { title: string; body: string } | null;
  mejoraPase: { key: string; name: string; title: string; body: string; then: string; points: string[] } | null;
  passThen: string | null;
  k: Copy;
  pay: PayLabels;
  errors: Record<string, string>;
  locale: string;
};

export function PaginaPago({ datos }: { datos: DatosPago }) {
  const { k } = datos;
  const href = (p: string) => (datos.locale === "en" ? `/en${p}` : p);
  const [sesion, setSesion] = useState<{ clientSecret: string; needsEmail: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mejora, setMejora] = useState<MejoraPago>({});
  const [cambiando, setCambiando] = useState(false);
  const [elegido, setElegido] = useState(datos.otros[0]?.slug ?? "");
  const abierta = useRef(false);

  // Una sola sesión al entrar (en desarrollo React monta dos veces).
  useEffect(() => {
    if (abierta.current) return;
    abierta.current = true;
    startChallengeCheckout(datos.offerKey, true).then((r) => {
      if ("error" in r) setError(r.error);
      else if ("clientSecret" in r) setSesion(r);
    });
  }, [datos.offerKey]);

  async function cambiar(m: MejoraPago) {
    if (!sesion || cambiando) return;
    setCambiando(true);
    const r = await startChallengeCheckout(datos.offerKey, true, m, sesion.clientSecret);
    setCambiando(false);
    if ("error" in r) {
      setError(r.error);
      return;
    }
    if ("clientSecret" in r) {
      setMejora(m);
      setSesion(r);
    }
  }

  const conPase = Boolean(mejora.pase && datos.mejoraPase);
  const producto = conPase ? { ...datos.producto, name: datos.mejoraPase!.name, label: datos.mejoraPase!.name, cadence: k.monthly, points: datos.mejoraPase!.points } : datos.producto;
  const esPase = conPase || datos.kind !== "single";

  const top = (
    <header className="axr-pago__top">
      <a href={href("/challenges")} className="axr-pago__brand" aria-label="ActiveXRemote">
        <BrandMark size={20} />
        <span>ACTIVEXREMOTE</span>
      </a>
      <span className="axr-pago__lock">
        <Candado /> {k.secure}
      </span>
      <a href={href(datos.back)} className="axr-pago__back">
        ← {k.back}
      </a>
    </header>
  );

  const resumen = (totales: React.ReactNode) => (
    <section className="axr-pago__resumen" aria-label={k.summary}>
      <h1>{k.summary}</h1>
      <div className="axr-pago__item">
        <div>
          <small>{producto.label}</small>
          <b>{producto.name}</b>
          <span>{producto.cadence}</span>
        </div>
      </div>
      <h2>{k.included}</h2>
      <ul className="axr-pago__points">
        {producto.points.map((p) => (
          <li key={p}>
            <Check /> {p}
          </li>
        ))}
      </ul>

      {(datos.extra || datos.mejoraPase) && (
        <div className={`axr-pago__ofertas${cambiando ? " is-busy" : ""}`}>
          <span className="axr-pago__kicker">{k.offerKicker}</span>
          {datos.extra && !conPase && (
            <div className={`axr-pago__oferta${mejora.extra ? " is-on" : ""}`}>
              <b>{datos.extra.title}</b>
              <p>{datos.extra.body}</p>
              <div className="axr-pago__oferta-row">
                <select
                  aria-label={k.addPick}
                  value={mejora.extra ?? elegido}
                  disabled={cambiando || !sesion}
                  onChange={(e) => {
                    setElegido(e.target.value);
                    if (mejora.extra) cambiar({ extra: e.target.value });
                  }}
                >
                  {datos.otros.map((o) => (
                    <option key={o.slug} value={o.slug}>
                      {o.title}
                    </option>
                  ))}
                </select>
                <button type="button" disabled={cambiando || !sesion} onClick={() => cambiar(mejora.extra ? {} : { extra: elegido })}>
                  {mejora.extra ? k.remove : k.add}
                </button>
              </div>
            </div>
          )}
          {datos.mejoraPase && (
            <div className={`axr-pago__oferta${conPase ? " is-on" : ""}`}>
              <b>{datos.mejoraPase.title}</b>
              <p>{datos.mejoraPase.body}</p>
              <div className="axr-pago__oferta-row">
                <button type="button" disabled={cambiando || !sesion} onClick={() => cambiar(conPase ? {} : { pase: true })}>
                  {conPase ? k.remove : k.add}
                </button>
              </div>
            </div>
          )}
          {cambiando && <small className="axr-pago__updating">{k.updating}</small>}
        </div>
      )}

      {totales}

      <ul className="axr-pago__trust">
        {k.trust.map((t) => (
          <li key={t}>
            <Candado /> {t}
          </li>
        ))}
        {esPase && (
          <li>
            <Check /> {k.passTrust}
          </li>
        )}
      </ul>
      <p className="axr-pago__help">{k.help}</p>
    </section>
  );

  if (error) {
    return (
      <main className="axr-pago">
        {top}
        <div className="axr-pago__error">
          <p role="alert">{datos.errors[error] ?? datos.errors.stripe}</p>
          {error === "already_owned" || error === "pass_active" ? (
            <a className="axr-pago__btn" href="/mis-challenges">
              {k.mine}
            </a>
          ) : (
            <button type="button" className="axr-pago__btn" onClick={() => window.location.reload()}>
              {k.retry}
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="axr-pago">
      {top}
      {sesion ? (
        <CheckoutElementsProvider
          key={sesion.clientSecret}
          stripe={getStripe()}
          options={{
            clientSecret: sesion.clientSecret,
            elementsOptions: { appearance: APPEARANCE, loader: "auto" },
            adaptivePricing: { allowed: true },
          }}
        >
          <Contenido resumen={resumen} labels={datos.pay} k={k} needsEmail={sesion.needsEmail} then={conPase ? datos.mejoraPase!.then : datos.passThen} />
        </CheckoutElementsProvider>
      ) : (
        <div className="axr-pago__grid">
          {resumen(null)}
          <section className="axr-pago__form">
            <p className="axr-pago__loading">{datos.pay.loading}</p>
          </section>
        </div>
      )}
    </main>
  );
}

function Contenido({
  resumen,
  labels,
  k,
  needsEmail,
  then,
}: {
  resumen: (totales: React.ReactNode) => React.ReactNode;
  labels: PayLabels;
  k: Copy;
  needsEmail: boolean;
  then: string | null;
}) {
  const state = useCheckoutElements();
  if (state.type !== "success") {
    return (
      <div className="axr-pago__grid">
        {resumen(null)}
        <section className="axr-pago__form">
          {state.type === "error" ? <p className="axr-pago__err">{state.error.message}</p> : <p className="axr-pago__loading">{labels.loading}</p>}
        </section>
      </div>
    );
  }
  const { checkout } = state;
  const descuento = checkout.total.discount.minorUnitsAmount > 0;

  const totales = (
    <div className="axr-pago__totales" aria-label={k.lines}>
      {checkout.lineItems.map((li) => (
        <div key={li.id} className="axr-pago__linea">
          <span>{li.name}</span>
          <span>{li.subtotal.amount}</span>
        </div>
      ))}
      {descuento && (
        <div className="axr-pago__linea is-desc">
          <span>{checkout.discountAmounts?.[0]?.displayName ?? k.discount}</span>
          <span>−{checkout.total.discount.amount}</span>
        </div>
      )}
      <div className="axr-pago__linea is-total">
        <span>
          {k.total}
          <small>{k.vat}</small>
        </span>
        <span>{checkout.total.total.amount}</span>
      </div>
      {then && <p className="axr-pago__then">{then}</p>}
    </div>
  );

  return (
    <div className="axr-pago__grid">
      {resumen(totales)}
      <section className="axr-pago__form">
        <PayForm labels={labels} needsEmail={needsEmail} />
      </section>
    </div>
  );
}

function PayForm({ labels, needsEmail }: { labels: PayLabels; needsEmail: boolean }) {
  const state = useCheckoutElements();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (state.type !== "success") return null;
  const { checkout } = state;
  const total = checkout.total.total.amount;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    // Stripe cobra y vuelve a la página de gracias (return_url); si el banco
    // pide 3DS, lo enseña antes.
    const r = await checkout.confirm(needsEmail ? { email } : undefined);
    if (r.type === "error") {
      setError(r.error.message);
      setBusy(false);
    }
  }

  return (
    <form className="axr-pago__pay" onSubmit={submit}>
      <div className="axr-pago__pay-head">
        <b>
          <Candado /> {labels.title}
        </b>
        <span>{total}</span>
      </div>
      {needsEmail && (
        <label className="axr-pago__email">
          <span>{labels.email}</span>
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={labels.emailPlaceholder ?? "tu@email.com"} />
          <small>{labels.emailHint}</small>
        </label>
      )}
      {checkout.currencyOptions?.length ? <CurrencySelectorElement /> : null}
      <PaymentElement options={{ layout: { type: "tabs" } }} />
      {error && (
        <p className="axr-pago__err" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="axr-pago__cta" disabled={busy || !checkout.canConfirm}>
        {!busy && <Candado />}
        {busy ? labels.processing : labels.cta.replace("{total}", total)}
      </button>
      <p className="axr-pago__secure">{labels.secure}</p>
    </form>
  );
}

function Candado() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="axr-pago__ico">
      <path fill="currentColor" d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 4 15h8a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 12 6h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5H6V4.5a2 2 0 1 1 4 0V6Z" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="axr-pago__ico">
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}
