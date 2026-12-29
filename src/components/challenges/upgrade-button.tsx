"use client";

import { useState, useTransition } from "react";

import { confirmPassUpgrade, previewPassUpgrade } from "@/app/challenges/actions";
import type { UpgradeQuote } from "@/lib/challenges/upgrade";

// Pasar del pase PC al pase PC + móvil en dos pasos: primero se enseña lo que
// se cobra hoy, desglosado (diferencia del mes en curso + gastos de gestión),
// y sólo al confirmar se cobra. Nada se paga con el primer clic.

export type UpgradeLabels = {
  cta: string;
  loading: string;
  title: string;
  diff: string;
  fee: string;
  total: string;
  then: string;
  diffYear: string;
  thenYear: string;
  free: string;
  confirm: string;
  paying: string;
  cancel: string;
  done: string;
  errors: Record<string, string>;
};

/** El idioma de la página (el <html lang> lo pone el layout raíz). */
const loc = () => (typeof document !== "undefined" && document.documentElement.lang.startsWith("en") ? "en-GB" : "es-ES");
const eur = (cents: number) =>
  new Intl.NumberFormat(loc(), { style: "currency", currency: "EUR", minimumFractionDigits: 2, useGrouping: "always" }).format(cents / 100);
const day = (iso: string) => new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long" }).format(new Date(iso));

export function UpgradeButton({ labels, className, onDone }: { labels: UpgradeLabels; className?: string; onDone?: () => void }) {
  const [quote, setQuote] = useState<UpgradeQuote | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();

  if (done) return <p className="axr-ch-up__done">✓ {labels.done}</p>;

  if (!quote) {
    return (
      <span className="axr-ch-up">
        <button
          type="button"
          className={className}
          disabled={pending}
          onClick={() =>
            start(async () => {
              setError(null);
              const q = await previewPassUpgrade();
              if ("error" in q) setError(labels.errors[q.error] ?? labels.errors.stripe);
              else setQuote(q);
            })
          }
        >
          {pending ? labels.loading : labels.cta}
        </button>
        {error && <small className="axr-ch-buy__error">{error}</small>}
      </span>
    );
  }

  return (
    <div className="axr-ch-up__box" role="dialog" aria-label={labels.title}>
      <b>{labels.title}</b>
      {quote.total > 0 ? (
        <dl>
          <dt>{(quote.yearly ? labels.diffYear : labels.diff).replace("{dias}", String(quote.daysLeft))}</dt>
          <dd>{eur(quote.diff)}</dd>
          <dt>{labels.fee}</dt>
          <dd>{eur(quote.fee)}</dd>
          <dt className="is-total">{labels.total}</dt>
          <dd className="is-total">{eur(quote.total)}</dd>
        </dl>
      ) : (
        <p>{labels.free}</p>
      )}
      <p className="axr-ch-up__then">{(quote.yearly ? labels.thenYear : labels.then).replace("{precio}", eur(quote.newMonthly)).replace("{fecha}", day(quote.renewsAt))}</p>
      {error && <small className="axr-ch-buy__error">{error}</small>}
      <div className="axr-ch-up__actions">
        <button type="button" className="axr-lp__btn axr-lp__btn--ghost" onClick={() => setQuote(null)} disabled={pending}>
          {labels.cancel}
        </button>
        <button
          type="button"
          className="axr-lp__btn axr-lp__btn--solid"
          disabled={pending}
          onClick={() =>
            start(async () => {
              setError(null);
              const r = await confirmPassUpgrade(quote.total);
              if ("error" in r) {
                setError(labels.errors[r.error] ?? labels.errors.stripe);
                if (r.error === "quote_changed") setQuote(null);
                return;
              }
              setDone(true);
              onDone?.();
            })
          }
        >
          {pending ? labels.paying : quote.total > 0 ? `${labels.confirm} · ${eur(quote.total)}` : labels.confirm}
        </button>
      </div>
    </div>
  );
}
