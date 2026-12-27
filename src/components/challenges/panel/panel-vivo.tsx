"use client";

import { useEffect, useMemo, useState } from "react";

import type { ProgresoVideo } from "@/components/challenges/player/challenge-player";
import { aReal, tramosDe } from "@/lib/challenges/reloj";
import { fmtP, type PanelCopy } from "@/lib/challenges/panel-copy";

// ══════════════════════════════════════════════════════════
//  Las partes vivas del panel de un challenge
//
//  El reproductor cuenta qué pasa (evento «axr:ch-progreso»: tiempo, pausas
//  hechas, si ha terminado) y el checklist cuenta lo marcado
//  («axr:ch-checklist»). Con eso, el progreso, el siguiente paso y «Tu ruta»
//  se actualizan solos mientras se ve el vídeo, sin recargar. Para ir a un
//  paso, se le pide al reproductor con «axr:ch-ir».
// ══════════════════════════════════════════════════════════

export type PasoRuta = {
  id: string;
  title: string;
  minutes: number;
  chapter: string;
  /** Dónde empieza la escena que enseña este paso. */
  atMs: number;
  steps: string[];
  copy?: { label: string; text: string };
  files: { file: string; label: string; href: string }[];
  links: { label: string; url: string }[];
};

type Inicio = { maxMs: number; done: string[]; completed: boolean };

/** Pide al reproductor que vaya a ese punto y siga. */
export function irA(slug: string, ms: number) {
  window.dispatchEvent(new CustomEvent("axr:ch-ir", { detail: { slug, ms } }));
}

const reloj = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

function useProgreso(slug: string, inicio: Inicio) {
  const [p, setP] = useState({ time: 0, max: inicio.maxMs, done: inicio.done, ended: inicio.completed, turno: null as string | null, playing: false });
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<ProgresoVideo>).detail;
      if (!d || d.slug !== slug) return;
      setP((x) => ({
        time: d.time,
        max: Math.max(x.max, d.time),
        done: [...new Set([...x.done, ...d.done])],
        ended: x.ended || d.ended,
        turno: d.turno,
        playing: d.playing,
      }));
    };
    window.addEventListener("axr:ch-progreso", on);
    return () => window.removeEventListener("axr:ch-progreso", on);
  }, [slug]);
  return p;
}

function useChecklist(key: string | null, total: number) {
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!key) return;
    try {
      setDone((JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[]).length);
    } catch {
      setDone(0);
    }
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ key: string; done: number }>).detail;
      if (d?.key === key) setDone(d.done);
    };
    window.addEventListener("axr:ch-checklist", on);
    return () => window.removeEventListener("axr:ch-checklist", on);
  }, [key]);
  return { done: Math.min(done, total), total };
}

// ── Progreso y siguiente paso ─────────────────────────────

export function ProgresoPanel({
  slug,
  t,
  pasos,
  total,
  inicio,
  checklist,
  siguiente,
  preview,
}: {
  slug: string;
  t: PanelCopy;
  pasos: PasoRuta[];
  total: number;
  inicio: Inicio;
  checklist: { key: string; total: number } | null;
  siguiente: { title: string; href: string } | null;
  preview: boolean;
}) {
  const p = useProgreso(slug, inicio);
  const cl = useChecklist(checklist?.key ?? null, checklist?.total ?? 0);
  const hechos = pasos.filter((x) => p.done.includes(x.id)).length;
  const pct = p.ended ? 100 : total ? Math.min(100, Math.round((p.max / total) * 100)) : 0;
  const pendiente = pasos.find((x) => !p.done.includes(x.id));
  const empezado = p.max > 4000 || hechos > 0;

  let texto: string;
  let accion: { label: string; onClick?: () => void; href?: string } | null = null;
  if (preview) texto = t.previewNow;
  else if (!empezado) texto = fmtP(t.nextStart, { n: pasos.length });
  else if (pendiente) {
    const i = pasos.indexOf(pendiente) + 1;
    texto = fmtP(t.nextTurn, { i, n: pasos.length, t: pendiente.title, m: pendiente.minutes });
    accion = { label: t.nextTurnGo, onClick: () => irA(slug, pendiente.atMs) };
  } else if (!p.ended) texto = t.nextFinish;
  else if (checklist && cl.done < cl.total) {
    texto = fmtP(t.nextChecklist, { d: cl.done, n: cl.total });
    accion = { label: t.nextChecklistGo, href: "#entregables" };
  } else if (siguiente) {
    texto = fmtP(t.nextDone, { t: siguiente.title });
    accion = { label: t.nextDoneGo, href: siguiente.href };
  } else texto = t.nextFinish;

  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <section className="axr-chp-prog" aria-label={t.progressTitle}>
      <div className="axr-chp-prog__ring">
        <svg viewBox="0 0 80 80" aria-hidden>
          <circle cx="40" cy="40" r={r} className="is-track" />
          <circle cx="40" cy="40" r={r} className="is-run" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
        </svg>
        <b>{pct}%</b>
        <small>{t.watched}</small>
      </div>
      <dl className="axr-chp-prog__stats">
        <div>
          <dt>
            {preview ? 0 : hechos}/{pasos.length}
          </dt>
          <dd>{t.pausesDone}</dd>
          <i>
            <em style={{ width: `${pasos.length ? ((preview ? 0 : hechos) / pasos.length) * 100 : 0}%` }} />
          </i>
        </div>
        {checklist ? (
          <div>
            <dt>
              {cl.done}/{cl.total}
            </dt>
            <dd>{t.checklistDone}</dd>
            <i>
              <em style={{ width: `${cl.total ? (cl.done / cl.total) * 100 : 0}%` }} />
            </i>
          </div>
        ) : null}
      </dl>
      <div className="axr-chp-prog__next">
        <small>{t.nextTitle}</small>
        <p>{texto}</p>
        {accion ? (
          accion.href ? (
            <a href={accion.href} className="axr-chp-btn">
              {accion.label} →
            </a>
          ) : (
            <button type="button" className="axr-chp-btn" onClick={accion.onClick}>
              {accion.label} →
            </button>
          )
        ) : null}
      </div>
    </section>
  );
}

// ── Botón de seguir ───────────────────────────────────────

export function SeguirBoton({ slug, t, resumeMs }: { slug: string; t: PanelCopy; resumeMs: number }) {
  return (
    <div className="axr-chp-head__go">
      <button type="button" className="axr-chp-btn is-solid" onClick={() => irA(slug, resumeMs)}>
        ▶ {resumeMs > 0 ? fmtP(t.resume, { t: reloj(aReal(tramosDe(slug), resumeMs)) }) : t.start}
      </button>
      {resumeMs > 0 ? (
        <button type="button" className="axr-chp-btn is-ghost" onClick={() => irA(slug, 0)}>
          ↺ {t.restart}
        </button>
      ) : null}
    </div>
  );
}

// ── Tu ruta ───────────────────────────────────────────────

export function RutaPanel({ slug, t, pasos, inicio, preview }: { slug: string; t: PanelCopy; pasos: PasoRuta[]; inicio: Inicio; preview: boolean }) {
  const p = useProgreso(slug, inicio);
  const [abierto, setAbierto] = useState<string | null>(null);
  const [copiado, setCopiado] = useState<string | null>(null);
  // «Ahora»: la pausa en la que está parado el vídeo, o la primera pendiente.
  const ahora = useMemo(() => p.turno ?? pasos.find((x) => !p.done.includes(x.id))?.id ?? null, [p.turno, p.done, pasos]);
  useEffect(() => {
    if (p.turno) setAbierto(p.turno);
  }, [p.turno]);

  return (
    <section className="axr-chp-route" aria-label={t.routeTitle}>
      <header>
        <h2>{t.routeTitle}</h2>
        <p>{t.routeLead}</p>
      </header>
      <ol>
        {pasos.map((x, i) => {
          const hecho = !preview && p.done.includes(x.id);
          const estado = preview ? "locked" : hecho ? "done" : x.id === ahora ? "now" : "next";
          const open = abierto === x.id && !preview;
          return (
            <li key={x.id} className={`axr-chp-step is-${estado}${open ? " is-open" : ""}`}>
              <button type="button" className="axr-chp-step__head" onClick={() => !preview && setAbierto(open ? null : x.id)} aria-expanded={open} disabled={preview}>
                <span className="axr-chp-step__n">{hecho ? "✓" : i + 1}</span>
                <span className="axr-chp-step__t">
                  <strong>{x.title}</strong>
                  <small>
                    {x.chapter} · {x.minutes} min
                    {x.files.length ? ` · ${fmtP(t.facts.files, { n: x.files.length })}` : ""}
                  </small>
                </span>
                <span className="axr-chp-step__s">
                  {estado === "done" ? t.routeDone : estado === "now" ? t.routeNow : estado === "locked" ? t.routeLocked : t.routeNext}
                </span>
              </button>
              {open ? (
                <div className="axr-chp-step__body">
                  <b>{t.routeSteps}</b>
                  <ol>
                    {x.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  {x.files.length || x.links.length ? (
                    <>
                      <b>{t.routeNeed}</b>
                      <ul className="axr-chp-step__res">
                        {x.files.map((f) => (
                          <li key={f.file}>
                            <a href={f.href} download>
                              ↓ {f.label} <small>{f.file}</small>
                            </a>
                          </li>
                        ))}
                        {x.links.map((l) => (
                          <li key={l.url}>
                            <a href={l.url} target="_blank" rel="noopener noreferrer">
                              ↗ {l.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                  <div className="axr-chp-step__go">
                    {x.copy ? (
                      <button
                        type="button"
                        className="axr-chp-btn is-ghost"
                        onClick={() => {
                          void navigator.clipboard?.writeText(x.copy!.text);
                          setCopiado(x.id);
                          setTimeout(() => setCopiado(null), 1800);
                        }}
                      >
                        {copiado === x.id ? `✓ ${t.routeCopied}` : `⧉ ${x.copy.label}`}
                      </button>
                    ) : null}
                    <button type="button" className="axr-chp-btn" onClick={() => irA(slug, x.atMs)}>
                      ▶ {t.routeGo}
                    </button>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
