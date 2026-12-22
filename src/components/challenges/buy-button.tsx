"use client";

import { useState, useTransition } from "react";

import { startChallengeCheckout } from "@/app/challenges/actions";
import { getAttribution } from "@/lib/analytics/atribucion";

// ══════════════════════════════════════════════════════════
//  Botón de compra de un challenge o del pase
//
//  Con la clave publicable (NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) lleva a
//  nuestra página de pago, /challenges/pagar?oferta=<clave>: resumen del
//  pedido y formulario de Stripe, en claro (components/challenges/pagina-pago).
//  Sin la clave, vuelve al comportamiento de antes: página de pago de Stripe.
//
//  El importe nunca sale del navegador: sólo viaja la clave de la oferta.
// ══════════════════════════════════════════════════════════

const PK = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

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

/** La página de pago, en el idioma de la página en la que está el botón. */
export function pagoHref(offerKey: string): string {
  const en = typeof window !== "undefined" && /^\/en(\/|$)/.test(window.location.pathname);
  return `${en ? "/en" : ""}/challenges/pagar?oferta=${encodeURIComponent(offerKey)}`;
}

export function ChallengeBuyButton({
  offerKey,
  label,
  sending,
  errors,
  className,
  pay,
}: {
  offerKey: string;
  label: string;
  sending: string;
  errors: Record<string, string>;
  className?: string;
  pay?: PayLabels;
  /** Ya no cambia nada: el pago va en su propia página, en claro. */
  theme?: "light" | "dark";
}) {
  const [pending, start] = useTransition();
  const [going, setGoing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const embedded = Boolean(PK && pay);

  return (
    <span className="axr-ch-buy">
      <button
        type="button"
        className={className}
        disabled={pending || going}
        onClick={(e) => {
          e.stopPropagation();
          setError(null);
          if (embedded) {
            setGoing(true);
            window.location.assign(pagoHref(offerKey));
            return;
          }
          start(async () => {
            const r = await startChallengeCheckout(offerKey, false, {}, undefined, getAttribution());
            if ("error" in r) {
              setError(errors[r.error] ?? errors.stripe);
              return;
            }
            if ("url" in r) window.location.assign(r.url);
          });
        }}
      >
        {pending || going ? sending : label}
      </button>
      {error && (
        <small className="axr-ch-buy__error" role="alert">
          {error}
        </small>
      )}
    </span>
  );
}
