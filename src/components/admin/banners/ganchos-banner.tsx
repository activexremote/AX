"use client";

import { useMemo, useState } from "react";

import { Icono } from "@/components/admin/publicaciones/iconos";
import { hayArte } from "@/lib/banners/arte";
import { ganchosDe, TIPOS_GANCHO, type TextoGancho, type TipoGancho } from "@/lib/banners/ganchos";
import { challengeDe, challengesAnunciables, esDeChallenges } from "@/lib/banners/producto";
import { challengeBySlug } from "@/lib/challenges/catalog";
import type { BanCopy } from "@/lib/i18n/banners";

// ══════════════════════════════════════════════════════════
//  Lo que el editor ofrece en una campaña de challenges
//
//   · Ganchos verificados: las frases de ahorro, minutos y plan gratuito de
//     lib/banners/ganchos.ts. Un clic y entran en la pieza (etiqueta,
//     titular y línea de apoyo), sin gastar IA.
//   · Fondo animado: la ilustración animada del challenge en vez de la foto.
// ══════════════════════════════════════════════════════════

export function GanchosBanner({
  course,
  idioma,
  copy,
  titular,
  onUsar,
}: {
  course: string;
  idioma: "es" | "en";
  copy: BanCopy;
  /** El titular que tiene ahora la pieza, para marcar el gancho que ya está puesto. */
  titular: string;
  onUsar: (t: TextoGancho) => void;
}) {
  const lista = useMemo(() => ganchosDe(course), [course]);
  const [tipo, setTipo] = useState<TipoGancho | "todos">("todos");
  if (!lista.length) return null;
  const tipos = TIPOS_GANCHO.filter((t) => lista.some((g) => g.tipo === t));
  const vista = tipo === "todos" ? lista : lista.filter((g) => g.tipo === tipo);

  return (
    <section className="axr-ban-hooks">
      <h3>
        <Icono n="chispa" /> {copy.hooksTitle}
      </h3>
      <small className="axr-ban-help">{copy.hooksHint}</small>
      <div className="axr-ban-hooks__chips" role="radiogroup" aria-label={copy.hooksTitle}>
        <button type="button" role="radio" aria-checked={tipo === "todos"} onClick={() => setTipo("todos")}>
          {idioma === "en" ? "All" : "Todos"} · {lista.length}
        </button>
        {tipos.map((t) => (
          <button key={t} type="button" role="radio" aria-checked={tipo === t} onClick={() => setTipo(t)}>
            {copy.hookTipo[t]} · {lista.filter((g) => g.tipo === t).length}
          </button>
        ))}
      </div>
      <ul className="axr-ban-hooks__list">
        {vista.map((g) => {
          const tx = g[idioma];
          const puesto = titular.trim() === tx.headline;
          const ch = g.slug ? challengeBySlug(g.slug) : null;
          return (
            <li key={g.id} className={`axr-ban-hook axr-ban-hook--${g.tipo}${puesto ? " is-on" : ""}`}>
              <div className="axr-ban-hook__body">
                <span className="axr-ban-hook__tipo">
                  {copy.hookTipo[g.tipo]}
                  {ch ? ` · ${copy.hookOf} ${String(ch.n).padStart(2, "0")}` : ""}
                </span>
                <strong>{tx.headline}</strong>
                <span>{tx.sub}</span>
                <details>
                  <summary>{copy.hookSource}</summary>
                  <small>{g.fuente}</small>
                </details>
              </div>
              {puesto ? (
                <span className="axr-ban-hook__on">
                  <Icono n="ok" size={14} /> {copy.hookInUse}
                </span>
              ) : (
                <button type="button" className="axr-btn axr-btn--ghost" onClick={() => onUsar(tx)}>
                  {copy.hookApply}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function FondoArte({
  course,
  enUso,
  posicion,
  copy,
  idioma,
  pending,
  onUsar,
}: {
  course: string;
  /** El challenge cuya animación lleva ya la variante, o null. */
  enUso: string | null;
  posicion: number;
  copy: BanCopy;
  idioma: "es" | "en";
  pending: boolean;
  onUsar: (slug?: string) => void;
}) {
  const propio = challengeDe(course)?.slug ?? null;
  const opciones = useMemo(() => challengesAnunciables().filter((c) => hayArte(c.slug)), []);
  const [elegido, setElegido] = useState(enUso ?? propio ?? opciones[posicion % Math.max(1, opciones.length)]?.slug ?? "");
  if (!esDeChallenges(course) || (propio && !hayArte(propio))) return null;
  const titulo = (slug: string) => {
    const ch = challengeBySlug(slug);
    return ch ? `${String(ch.n).padStart(2, "0")} · ${idioma === "en" ? ch.title_en : ch.title}` : slug;
  };

  return (
    <section className="axr-ban-arte">
      <h3>
        <Icono n="play" /> {copy.artTitle}
      </h3>
      <small className="axr-ban-help">{copy.artHint}</small>
      {!propio ? (
        <div className="axr-form__row">
          <label>{copy.artPick}</label>
          <select value={elegido} onChange={(e) => setElegido(e.target.value)}>
            {opciones.map((c) => (
              <option key={c.slug} value={c.slug}>
                {titulo(c.slug)}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      {enUso && (propio || enUso === elegido) ? (
        <p className="axr-ban-flag axr-ban-flag--ok">
          <Icono n="ok" /> {copy.artInUse}
          {!propio ? ` · ${titulo(enUso)}` : ""}
        </p>
      ) : (
        <button type="button" className="axr-btn" disabled={pending} onClick={() => onUsar(propio ? undefined : elegido)}>
          <Icono n="play" /> {copy.artUse}
        </button>
      )}
    </section>
  );
}
