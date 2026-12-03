"use client";

import { useActionState, useState } from "react";

import { enviarmePrueba, simular, type Resultado } from "@/app/admin/ventas-automaticas/acciones";

const Msg = ({ r }: { r: Resultado }) => (r ? <p className={`axr-va-msg is-${r.tono}`} role="status">{r.msg}</p> : null);

/** Ver un ejemplo (en el iframe) y mandármelo por correo. */
export function Ejemplo({ flow, pasos, labels }: { flow: string; pasos: number; labels: { step: string; see: string; send: string; sending: string; es: string; en: string } }) {
  const [paso, setPaso] = useState(0);
  const [locale, setLocale] = useState<"es" | "en">("es");
  const [abierto, setAbierto] = useState(false);
  const [r, accion, pend] = useActionState(enviarmePrueba, null);
  return (
    <div className="axr-va-ej">
      <div className="axr-va-ej__bar">
        <select value={paso} onChange={(e) => setPaso(Number(e.target.value))} aria-label={labels.step}>
          {Array.from({ length: pasos }, (_, i) => (
            <option key={i} value={i}>
              {labels.step} {i + 1}
            </option>
          ))}
        </select>
        <select value={locale} onChange={(e) => setLocale(e.target.value as "es" | "en")} aria-label="Idioma">
          <option value="es">{labels.es}</option>
          <option value="en">{labels.en}</option>
        </select>
        <button type="button" className="axr-btn axr-btn--ghost axr-btn--small" onClick={() => setAbierto(!abierto)}>
          {labels.see}
        </button>
        <form action={accion}>
          <input type="hidden" name="flow" value={flow} />
          <input type="hidden" name="paso" value={paso} />
          <input type="hidden" name="locale" value={locale} />
          <button type="submit" className="axr-btn axr-btn--small" disabled={pend}>
            {pend ? labels.sending : labels.send}
          </button>
        </form>
      </div>
      <Msg r={r} />
      {abierto ? <iframe title={flow} className="axr-va-ej__frame" src={`/admin/ventas-automaticas/ejemplo?f=${flow}&p=${paso}&l=${locale}`} /> : null}
    </div>
  );
}

export function Simular({ label, sending }: { label: string; sending: string }) {
  const [r, accion, pend] = useActionState(async () => simular(), null);
  return (
    <form action={accion} className="axr-va-sim">
      <button type="submit" className="axr-btn axr-btn--ghost" disabled={pend}>
        {pend ? sending : label}
      </button>
      <Msg r={r} />
    </form>
  );
}
