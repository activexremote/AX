"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { LocaleLink } from "@/components/locale-link";
import { ChIcon } from "@/components/challenges/icons";
import "./jewel.scss";

// La rejilla del marketplace con su filtro por categoría. Los datos llegan ya
// preparados del servidor (títulos en el idioma, precio formateado, si es
// tuyo): aquí sólo se filtra y se pinta.

export type GridItem = {
  slug: string;
  n: number;
  /** Founder (negocio), Professional (empleo remoto) o AI Automation. */
  track: string;
  /** Dificultad 1–3 y su nombre. */
  level: number;
  levelLabel: string;
  category: string;
  categoryLabel: string;
  color: string;
  title: string;
  outcome: string;
  tools: string[];
  available: boolean;
  launch?: number;
  owned: boolean;
  /** Lo que la tarjeta enseña para decidir (ver cardFacts en la página). */
  steps: string[];
  minutes: number;
  pauses: number;
  fileCount: number;
  fileTypes: string[];
  /** El gratuito (sólo con cuenta). */
  free: boolean;
  /** Ilustración y logos ya pintados en el servidor: no viajan en el JS. */
  art: ReactNode;
  toolBadges: { name: string; icon: ReactNode }[];
};

export function CatalogGrid({
  items,
  categories,
  labels,
  buy,
  price,
  tracks,
  levels,
}: {
  items: GridItem[];
  categories: { key: string; label: string; color: string; track: string }[];
  /** Las dos líneas del catálogo, con su nombre y su subtítulo. */
  tracks?: { key: string; label: string; sub: string }[];
  /** Los niveles de dificultad, para filtrar. */
  levels?: { key: number; label: string; hint: string }[];
  labels: { levelLabel: string; allLevels: string; all: string; available: string; soon: string; launch: string; owned: string; see: string; enter: string; inPass: string; with: string; details: string; preview: string; toolsLabel: string; facts: string; files: string; freeBadge: string; freePrice: string };
  /** Precio de un challenge suelto, ya formateado. */
  price?: string;
  /** Botón de compra por slug (sólo los disponibles que no son tuyos). */
  buy: Record<string, ReactNode>;
}) {
  const [cat, setCat] = useState<string>("all");
  const [track, setTrack] = useState<string>("all");
  const [level, setLevel] = useState<number>(0);
  const enLinea = items.filter((i) => track === "all" || i.track === track);
  const shown = enLinea.filter((i) => (cat === "all" || i.category === cat) && (!level || i.level === level));
  const cats = categories.filter((c) => track === "all" || c.track === track);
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
  }, [cat, track, level]);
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
      {tracks?.length ? (
        <div className="axr-ch-tracks" role="tablist">
          {[{ key: "all", label: labels.all, sub: "" }, ...tracks].map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={track === t.key}
              className={track === t.key ? "is-on" : undefined}
              onClick={() => {
                setTrack(t.key);
                setCat("all");
                setSpot(0);
              }}
            >
              <b>
                {t.label} <small>{t.key === "all" ? items.length : items.filter((x) => x.track === t.key).length}</small>
              </b>
              {t.sub ? <span>{t.sub}</span> : null}
            </button>
          ))}
        </div>
      ) : null}
      <div className="axr-ch-filter" role="tablist">
        {[{ key: "all", label: labels.all, color: "#161326" }, ...cats].map((c) => (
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
            <small>{c.key === "all" ? enLinea.length : items.filter((x) => x.category === c.key).length}</small>
          </button>
        ))}
      </div>
      {levels?.length ? (
        <div className="axr-ch-levels" role="tablist" aria-label={labels.levelLabel}>
          <span>{labels.levelLabel}</span>
          {[{ key: 0, label: labels.allLevels, hint: "" }, ...levels].map((l) => (
            <button
              key={l.key}
              type="button"
              role="tab"
              aria-selected={level === l.key}
              className={level === l.key ? "is-on" : undefined}
              title={l.hint || undefined}
              onClick={() => {
                setLevel(l.key);
                setSpot(0);
              }}
            >
              {l.key ? <i data-l={l.key} /> : null}
              {l.label}
              <small>{l.key ? enLinea.filter((x) => x.level === l.key && (cat === "all" || x.category === cat)).length : enLinea.filter((x) => cat === "all" || x.category === cat).length}</small>
            </button>
          ))}
        </div>
      ) : null}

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
                <span className="axr-jw__lvl" data-l={i.level} title={i.levelLabel}>
                  <i />
                  <i />
                  <i />
                  {i.levelLabel}
                </span>
                <span className="axr-jw__no">Nº {String(i.n).padStart(2, "0")}</span>
              </div>
              <div className="axr-jw__window">
                {i.art}
                <span className="axr-jw__cat">
                  <i />
                  {i.categoryLabel}
                </span>
                {i.free ? (
                  <span className="axr-jw__owned is-free">{labels.freeBadge}</span>
                ) : (
                  i.owned && <span className="axr-jw__owned">{labels.owned}</span>
                )}
              </div>
              <h3>{i.title}</h3>
              <p className="axr-jw__out">{i.outcome}</p>

              {/* Con qué vas a trabajar */}
              <div className="axr-jw__stack">
                <small>{labels.toolsLabel}</small>
                <span>
                  {i.toolBadges.map((t) => (
                    <span key={t.name} className="axr-jw__tool">
                      {t.icon}
                      {t.name}
                    </span>
                  ))}
                </span>
              </div>

              {/* Lo que harás tú: los pasos reales del vídeo */}
              {i.steps.length > 0 && (
                <ul className="axr-jw__check">
                  {i.steps.map((st) => (
                    <li key={st}>
                      <ChIcon name="check" size={13} />
                      {st}
                    </li>
                  ))}
                </ul>
              )}

              {/* El formato y lo que te llevas */}
              <div className="axr-jw__facts">
                {i.minutes > 0 && (
                  <span>
                    <ChIcon name="play" size={12} /> {labels.facts.replace("{min}", String(i.minutes)).replace("{n}", String(i.pauses))}
                  </span>
                )}
                {i.fileCount > 0 && (
                  <span className="axr-jw__files">
                    {i.fileCount} {labels.files}
                    {i.fileTypes.slice(0, 4).map((x) => (
                      <em key={x}>{x}</em>
                    ))}
                  </span>
                )}
              </div>
              <div className="axr-jw__foot">
                {i.free ? (
                  <span className="axr-jw__price is-free">{labels.freePrice}</span>
                ) : (
                  i.available && !i.owned && price && <span className="axr-jw__price">{price}</span>
                )}
              </div>
              <div className="axr-jw__actions">
                {i.available ? (
                  i.owned && !i.free ? (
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
                  {i.available && !i.owned && !i.free ? labels.preview : labels.details} →
                </LocaleLink>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
