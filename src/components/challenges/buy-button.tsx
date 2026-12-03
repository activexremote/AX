"use client";

import { useState, useTransition, type FormEvent } from "react";
// /pure: Stripe.js no se descarga al cargar la página, sólo al abrir el pago.
import { loadStripe } from "@stripe/stripe-js/pure";
import type { Appearance, Stripe } from "@stripe/stripe-js";
import { CheckoutElementsProvider, CurrencySelectorElement, PaymentElement, useCheckoutElements } from "@stripe/react-stripe-js/checkout";

import { startChallengeCheckout } from "@/app/challenges/actions";

// ══════════════════════════════════════════════════════════
//  Comprar sin salir de la tarjeta
//
//  Con la clave publicable (NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) el botón se
//  abre ahí mismo en un formulario de pago de Stripe Elements: email (si no
//  hay sesión), tarjeta / Apple Pay / Google Pay y «Pagar». Sin la clave,
//  vuelve al comportamiento de antes: página de pago de Stripe.
//
//  Lo que no cambia: el importe sale del servidor (sólo viaja la clave de la
//  oferta), el pedido se crea antes de pagar y el acceso lo da el webhook
//  con checkout.session.completed, igual en los dos casos.
// ══════════════════════════════════════════════════════════

const PK = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
let stripePromise: Promise<Stripe | null> | null = null;
function getStripe() {
  if (!PK) return null;
  stripePromise ??= loadStripe(PK);
  return stripePromise;
}

export type PayLabels = {
  title: string;
  email: string;
  emailHint: string;
  emailPlaceholder?: string;
  cta: string;
  processing: string;
  cancel: string;
  secure: string;
  loading: string;
};

const GOLD = "#e3c27a";

function appearance(theme: "light" | "dark"): Appearance {
  const dark = theme === "dark";
  return {
    theme: dark ? "night" : "stripe",
    variables: {
      colorPrimary: dark ? GOLD : "#5b4bf5",
      colorBackground: dark ? "#16132a" : "#ffffff",
      colorText: dark ? "#ffffff" : "#161326",
      colorTextSecondary: dark ? "rgba(255,255,255,0.65)" : "#514d69",
      colorDanger: "#ff6b5a",
      fontFamily: "Inter, system-ui, sans-serif",
      borderRadius: "12px",
      spacingUnit: "4px",
    },
    rules: {
      ".Input": { border: dark ? "1px solid rgba(255,255,255,0.16)" : "1px solid #e7e4f5", boxShadow: "none" },
      ".Input:focus": { borderColor: dark ? GOLD : "#5b4bf5", boxShadow: "none" },
      ".Tab": { border: dark ? "1px solid rgba(255,255,255,0.16)" : "1px solid #e7e4f5" },
    },
  };
}

export function ChallengeBuyButton({
  offerKey,
  label,
  sending,
  errors,
  className,
  pay,
  theme = "light",
}: {
  offerKey: string;
  label: string;
  sending: string;
  errors: Record<string, string>;
  className?: string;
  pay?: PayLabels;
  theme?: "light" | "dark";
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<{ clientSecret: string; needsEmail: boolean } | null>(null);
  const embedded = Boolean(PK && pay);

  if (session && pay) {
    return (
      <span className={`axr-ch-buy is-open is-${theme}`} onClick={(e) => e.stopPropagation()}>
        <CheckoutElementsProvider
          stripe={getStripe()}
          options={{
            clientSecret: session.clientSecret,
            elementsOptions: { appearance: appearance(theme), loader: "auto" },
            // Pagar en la moneda local (Adaptive Pricing, ver crearSesionCheckout).
            // El total de arriba y el del botón ya salen en la moneda elegida.
            adaptivePricing: { allowed: true },
          }}
        >
          <PayForm labels={pay} needsEmail={session.needsEmail} onCancel={() => setSession(null)} />
        </CheckoutElementsProvider>
      </span>
    );
  }

  return (
    <span className="axr-ch-buy">
      <button
        type="button"
        className={className}
        disabled={pending}
        onClick={(e) => {
          e.stopPropagation();
          setError(null);
          start(async () => {
            const r = await startChallengeCheckout(offerKey, embedded);
            if ("error" in r) {
              setError(errors[r.error] ?? errors.stripe);
              return;
            }
            if ("clientSecret" in r) {
              setSession(r);
              return;
            }
            window.location.assign(r.url);
          });
        }}
      >
        {pending ? sending : label}
      </button>
      {error && (
        <small className="axr-ch-buy__error" role="alert">
          {error}
        </small>
      )}
    </span>
  );
}

function PayForm({ labels, needsEmail, onCancel }: { labels: PayLabels; needsEmail: boolean; onCancel: () => void }) {
  const state = useCheckoutElements();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (state.type === "loading") return <p className="axr-ch-pay__loading">{labels.loading}</p>;
  if (state.type === "error") return <p className="axr-ch-buy__error">{state.error.message}</p>;
  const { checkout } = state;
  const total = checkout.total.total.amount;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    // Si no hace falta 3DS, Stripe cobra y redirige a la página de gracias
    // (return_url); si hace falta, enseña el paso del banco y vuelve ahí.
    const r = await checkout.confirm(needsEmail ? { email } : undefined);
    if (r.type === "error") {
      setError(r.error.message);
      setBusy(false);
    }
  }

  return (
    <form className="axr-ch-pay" onSubmit={submit}>
      <div className="axr-ch-pay__head">
        <b>{labels.title}</b>
        <span>{total}</span>
      </div>
      {needsEmail && (
        <label className="axr-ch-pay__email">
          <span>{labels.email}</span>
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={labels.emailPlaceholder ?? "tu@email.com"} />
          <small>{labels.emailHint}</small>
        </label>
      )}
      {/* Euros o la moneda local: Stripe sólo lo enseña cuando se puede elegir. */}
      {checkout.currencyOptions?.length ? <CurrencySelectorElement /> : null}
      <PaymentElement options={{ layout: { type: "tabs" } }} />
      {error && (
        <small className="axr-ch-buy__error" role="alert">
          {error}
        </small>
      )}
      <button type="submit" className="axr-ch-pay__cta" disabled={busy || !checkout.canConfirm}>
        {busy ? labels.processing : labels.cta.replace("{total}", total)}
      </button>
      <div className="axr-ch-pay__foot">
        <small>{labels.secure}</small>
        <button type="button" onClick={onCancel} disabled={busy}>
          {labels.cancel}
        </button>
      </div>
    </form>
  );
}
