"use client";

import { useState, type ReactNode } from "react";

import { LocaleLink } from "@/components/locale-link";

// La rejilla del marketplace con su filtro por categoría. Los datos llegan ya
// preparados del servidor (títulos en el idioma, precio formateado, si es
// tuyo): aquí sólo se filtra y se pinta.

export type GridItem = {
  slug: string;
  n: number;
  category: string;
  categoryLabel: string;
  color: string;
  title: string;
  outcome: string;
  tools: string[];
  available: boolean;
  launch?: number;
  owned: boolean;
};

export function CatalogGrid({
  items,
  categories,
  labels,
  buy,
}: {
  items: GridItem[];
  categories: { key: string; label: string; color: string }[];
  labels: { all: string; available: string; soon: string; launch: string; owned: string; see: string; enter: string; inPass: string };
  /** Botón de compra por slug (sólo los disponibles que no son tuyos). */
  buy: Record<string, ReactNode>;
}) {
  const [cat, setCat] = useState<string>("all");
  const shown = items.filter((i) => cat === "all" || i.category === cat);

  return (
    <>
      <div className="axr-ch-filter" role="tablist">
        {[{ key: "all", label: labels.all, color: "#161326" }, ...categories].map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={cat === c.key}
            className={cat === c.key ? "is-on" : undefined}
            onClick={() => setCat(c.key)}
            style={{ ["--c" as string]: c.color }}
          >
            {c.key !== "all" && <i />}
            {c.label}
            <small>{c.key === "all" ? items.length : items.filter((x) => x.category === c.key).length}</small>
          </button>
        ))}
      </div>

      <ul className="axr-ch-grid">
        {shown.map((i) => (
          <li key={i.slug} className={`axr-ch-card${i.available ? " is-live" : ""}`} style={{ ["--c" as string]: i.color }}>
            <LocaleLink href={`/challenges/${i.slug}`} className="axr-ch-card__link" aria-label={i.title} />
            <div className="axr-ch-card__top">
              <span className="axr-ch-card__n">{String(i.n).padStart(2, "0")}</span>
              <span className="axr-ch-card__cat">{i.categoryLabel}</span>
              <span className={`axr-ch-card__status${i.available ? " is-live" : ""}`}>
                {i.owned ? labels.owned : i.available ? labels.available : i.launch ? `${labels.soon} · ${labels.launch} ${i.launch}` : labels.soon}
              </span>
            </div>
            <h3>{i.title}</h3>
            <p>{i.outcome}</p>
            <div className="axr-ch-card__tools">
              {i.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="axr-ch-card__foot">
              <span className="axr-ch-card__time">⏱ 45 min</span>
              {i.available ? (
                i.owned ? (
                  <LocaleLink href={`/challenges/${i.slug}/ver`} className="axr-ch-card__go">
                    {labels.enter} →
                  </LocaleLink>
                ) : (
                  buy[i.slug]
                )
              ) : (
                <small>{labels.inPass}</small>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
