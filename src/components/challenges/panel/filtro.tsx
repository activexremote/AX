"use client";

import { useState, type ReactNode } from "react";

/**
 * Filtro por categoría de una rejilla pintada en el servidor: cada tarjeta
 * lleva data-cat y el CSS esconde las que no tocan. Sin volver a pedir nada.
 */
export function FiltroCategorias({ cats, todas, children }: { cats: { key: string; label: string; n: number }[]; todas: string; children: ReactNode }) {
  const [on, setOn] = useState<string>("all");
  return (
    <div className="axr-mch-filter" data-filter={on}>
      <div className="axr-mch-filter__bar" role="tablist">
        <button type="button" role="tab" aria-selected={on === "all"} className={on === "all" ? "is-on" : ""} onClick={() => setOn("all")}>
          {todas}
        </button>
        {cats.map((c) => (
          <button key={c.key} type="button" role="tab" aria-selected={on === c.key} className={on === c.key ? "is-on" : ""} onClick={() => setOn(c.key)}>
            {c.label} <small>{c.n}</small>
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
