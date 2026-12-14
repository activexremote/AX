"use client";

import { useActionState, useState } from "react";

import { enviarmeNewsletter, simularNewsletter, type Resultado } from "@/app/admin/ventas-automaticas/acciones";

const Msg = ({ r }: { r: Resultado }) => (r ? <p className={`axr-va-msg is-${r.tono}`} role="status">{r.msg}</p> : null);

type Opcion = { slug: string; label: string };

/** Ver la newsletter de cualquier challenge, mandármela y simular la de hoy. */
export function NewsletterPrueba({ opciones, labels }: { opciones: Opcion[]; labels: { see: string; send: string; sending: string; es: string; en: string; pase: string; simulate: string; simulating: string } }) {
  const [slug, setSlug] = useState(opciones[0]?.slug ?? "");
  const [locale, setLocale] = useState<"es" | "en">("es");
  const [pase, setPase] = useState(false);
  const [abierto, setAbierto] = useState(true);
  const [r, accion, pend] = useActionState(enviarmeNewsletter, null);
  const [rs, simular, pendS] = useActionState(async () => simularNewsletter(), null);
  return (
    <div className="axr-va-ej">
      <div className="axr-va-ej__bar">
        <select value={slug} onChange={(e) => setSlug(e.target.value)} aria-label="Challenge">
          {opciones.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.label}
            </option>
          ))}
        </select>
        <select value={locale} onChange={(e) => setLocale(e.target.value as "es" | "en")} aria-label="Idioma">
          <option value="es">{labels.es}</option>
          <option value="en">{labels.en}</option>
        </select>
        <label className="axr-va-check">
          <input type="checkbox" checked={pase} onChange={(e) => setPase(e.target.checked)} /> {labels.pase}
        </label>
        <button type="button" className="axr-btn axr-btn--ghost axr-btn--small" onClick={() => setAbierto(!abierto)}>
          {labels.see}
        </button>
        <form action={accion}>
          <input type="hidden" name="slug" value={slug} />
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="pase" value={pase ? "1" : "0"} />
          <button type="submit" className="axr-btn axr-btn--small" disabled={pend}>
            {pend ? labels.sending : labels.send}
          </button>
        </form>
        <form action={simular}>
          <button type="submit" className="axr-btn axr-btn--ghost axr-btn--small" disabled={pendS}>
            {pendS ? labels.simulating : labels.simulate}
          </button>
        </form>
      </div>
      <Msg r={r} />
      <Msg r={rs} />
      {abierto ? <iframe title="Newsletter" className="axr-va-ej__frame axr-va-ej__frame--tall" src={`/admin/ventas-automaticas/newsletter?s=${slug}&l=${locale}&pase=${pase ? 1 : 0}`} /> : null}
    </div>
  );
}
