"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { LocaleLink } from "@/components/locale-link";
import { ChallengeArt } from "@/components/challenges/illustrations";
import "./jewel.scss";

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
  teacher: string;
};

export function CatalogGrid({
  items,
  categories,
  labels,
  buy,
  price,
}: {
  items: GridItem[];
  categories: { key: string; label: string; color: string }[];
  labels: { all: string; available: string; soon: string; launch: string; owned: string; see: string; enter: string; inPass: string; with: string; details: string; by: string; preview: string };
  /** Precio de un challenge suelto, ya formateado. */
  price?: string;
  /** Botón de compra por slug (sólo los disponibles que no son tuyos). */
  buy: Record<string, ReactNode>;
}) {
  const [cat, setCat] = useState<string>("all");
  const shown = items.filter((i) => cat === "all" || i.category === cat);
  const [hover, setHover] = useState<string | null>(null);
  const [spot, setSpot] = useState(0);
  // Las ilustraciones arrancan todas para no quedarse en el fotograma vacío;
  // al segundo y medio sólo sigue animándose la que está encendida.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(t);
  }, []);
  // El foco sólo recorre las tarjetas que están en pantalla: en el móvil,
  // la que tienes delante; en el ordenador, las de la fila que ves.
  const gridRef = useRef<HTMLUListElement>(null);
  const visible = useRef<Set<number>>(new Set());
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    visible.current = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.i);
          if (e.isIntersecting) visible.current.add(i);
          else visible.current.delete(i);
        }
      },
      { threshold: 0.6 },
    );
    el.querySelectorAll<HTMLElement>("[data-i]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [cat]);
  useEffect(() => {
    if (hover !== null || !shown.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const list = [...visible.current].sort((a, b) => a - b);
      if (!list.length) return;
      setSpot((n) => list.find((i) => i > n) ?? list[0]);
    }, 3800);
    return () => clearInterval(id);
  }, [hover, shown.length]);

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
            onClick={() => {
              setCat(c.key);
              setSpot(0);
            }}
            style={{ ["--c" as string]: c.color }}
          >
            {c.key !== "all" && <i />}
            {c.label}
            <small>{c.key === "all" ? items.length : items.filter((x) => x.category === c.key).length}</small>
          </button>
        ))}
      </div>

      {/* Cada tarjeta, una pieza: el negro y oro del pase de la cabecera,
          con el color del tema sólo dentro de la ventana de la ilustración.
          Las animaciones no van todas a la vez: se enciende la tarjeta que
          tienes debajo del ratón o, si no tocas nada, un foco que las
          recorre de una en una. Así cada una se ve sola. */}
      <ul ref={gridRef} className="axr-jw-grid" onMouseLeave={() => setHover(null)}>
        {shown.map((i, idx) => {
          const on = hover === null ? spot === idx : hover === i.slug;
          return (
            <li
              key={i.slug}
              data-i={idx}
              className={`axr-jw${on ? " is-on" : ""}${i.available ? " is-live" : ""}${ready ? " is-ready" : ""}`}
              style={{ ["--c" as string]: i.color }}
              onMouseEnter={() => setHover(i.slug)}
              onFocus={() => setHover(i.slug)}
            >
              <LocaleLink href={`/challenges/${i.slug}`} className="axr-jw__link" aria-label={i.title} />
              <span className="axr-jw__sheen" aria-hidden />
              <div className="axr-jw__top">
                <span className="axr-jw__mark">
                  45 <i>MIN</i>
                </span>
                <span className="axr-jw__no">Nº {String(i.n).padStart(2, "0")}</span>
              </div>
              <div className="axr-jw__window">
                <ChallengeArt slug={i.slug} color={i.color} className="axr-jw__art" />
                <span className="axr-jw__cat">
                  <i />
                  {i.categoryLabel}
                </span>
                {i.owned && <span className="axr-jw__owned">{labels.owned}</span>}
              </div>
              <h3>{i.title}</h3>
              <p className="axr-jw__out">{i.outcome}</p>
              <span className="axr-jw__tools">{i.tools.slice(0, 3).join(" · ")}</span>
              <div className="axr-jw__foot">
                <span className="axr-jw__who">
                  <small>{labels.by}</small>
                  <b>{i.teacher}</b>
                </span>
                {i.available && !i.owned && price && <span className="axr-jw__price">{price}</span>}
              </div>
              <div className="axr-jw__actions">
                {i.available ? (
                  i.owned ? (
                    <LocaleLink href={`/challenges/${i.slug}/ver`} className="axr-jw__cta">
                      {labels.enter}
                    </LocaleLink>
                  ) : (
                    buy[i.slug]
                  )
                ) : (
                  <LocaleLink href={`/challenges/${i.slug}`} className="axr-jw__cta is-ghost">
                    {labels.details}
                  </LocaleLink>
                )}
                <LocaleLink href={`/challenges/${i.slug}`} className="axr-jw__more">
                  {i.available && !i.owned ? labels.preview : labels.details} →
                </LocaleLink>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
