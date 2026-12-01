"use client";

import { useState, useTransition } from "react";

import { startChallengeCheckout } from "@/app/challenges/actions";

// Un botón → Stripe. Ni formulario ni importe: sólo la clave de la oferta.
export function ChallengeBuyButton({
  offerKey,
  label,
  sending,
  errors,
  className,
}: {
  offerKey: string;
  label: string;
  sending: string;
  errors: Record<string, string>;
  className?: string;
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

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
            const r = await startChallengeCheckout(offerKey);
            if ("error" in r) {
              setError(errors[r.error] ?? errors.stripe);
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
