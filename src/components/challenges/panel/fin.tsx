"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { MiniPreview } from "@/components/challenges/panel/mini-preview";
import { fmtP, type PanelCopy } from "@/lib/challenges/panel-copy";

// ══════════════════════════════════════════════════════════
//  Al terminar el vídeo
//
//  Enhorabuena, lo que falta para cerrarlo (el checklist) y el siguiente
//  challenge con su vista previa en pequeño. Si ya lo tiene, se pasa a él
//  con un botón (y solo, a los 15 s, salvo que diga «quedarme aquí»); si no,
//  se abre su primer capítulo gratis, donde puede añadirlo.
// ══════════════════════════════════════════════════════════

export type Siguiente = {
  slug: string;
  n: number;
  title: string;
  outcome: string;
  color: string;
  owned: boolean;
  href: string;
  /** «29,99 € · o todos con el pase». Sólo si no lo tiene. */
  price: string | null;
};

const CUENTA = 15;

export function FinChallenge({ t, siguiente, mineHref, checklist }: { t: PanelCopy; siguiente: Siguiente | null; mineHref: string; checklist: boolean }) {
  const router = useRouter();
  const [s, setS] = useState<number | null>(siguiente?.owned ? CUENTA : null);

  useEffect(() => {
    if (s === null || !siguiente) return;
    if (s <= 0) {
      router.push(siguiente.href);
      return;
    }
    const id = setTimeout(() => setS((x) => (x === null ? null : x - 1)), 1000);
    return () => clearTimeout(id);
  }, [s, siguiente, router]);

  return (
    <div className="axr-chp-end" onClick={(e) => e.stopPropagation()}>
      <div className="axr-chp-end__done">
        <span className="axr-chp-end__kicker">✓ {t.endKicker}</span>
        <h3>{t.endTitle}</h3>
        <p>{t.endBody}</p>
        <div className="axr-chp-end__acts">
          {checklist ? (
            <a href="#entregables" className="axr-chp-btn is-solid" onClick={() => setS(null)}>
              {t.endChecklist} ↓
            </a>
          ) : null}
          <Link href={mineHref} className="axr-chp-btn is-ghost">
            {t.allMine}
          </Link>
        </div>
      </div>

      {siguiente ? (
        <div className="axr-chp-end__next" style={{ ["--c" as string]: siguiente.color }}>
          <small className="axr-chp-end__up">{t.endUp}</small>
          <Link href={siguiente.href} className="axr-chp-end__card" onClick={() => setS(null)}>
            <MiniPreview slug={siguiente.slug} className="axr-chp-end__mini" label={t.player.miniPreview} />
            <span className="axr-chp-end__meta">
              <b>Challenge {String(siguiente.n).padStart(2, "0")}</b>
              <strong>{siguiente.title}</strong>
              <span>{siguiente.outcome}</span>
            </span>
          </Link>
          <div className="axr-chp-end__acts">
            <Link href={siguiente.href} className="axr-chp-btn is-solid" onClick={() => setS(null)}>
              ▶ {siguiente.owned ? t.watchNext : t.previewNext}
            </Link>
            {s !== null ? (
              <button type="button" className="axr-chp-btn is-ghost" onClick={() => setS(null)}>
                {t.endCancel}
              </button>
            ) : null}
          </div>
          {s !== null ? (
            <p className="axr-chp-end__auto" aria-live="polite">
              {fmtP(t.endAuto, { s })}
              <i style={{ width: `${((CUENTA - s) / CUENTA) * 100}%` }} />
            </p>
          ) : siguiente.price ? (
            <p className="axr-chp-end__price">{siguiente.price}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
