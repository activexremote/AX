"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

import { ChIcon, type IconName } from "@/components/challenges/icons";
import "./graded-plans.scss";

// ══════════════════════════════════════════════════════════
//  Los tres planes como cartas gradeadas
//
//  Cada plan es una carta dentro de su funda de coleccionista: etiqueta
//  arriba (plan, nota, número de serie) y la carta con lámina holográfica
//  que se mueve con el puntero. Dentro, lo que incluye exactamente y el
//  botón de compra. El botón llega ya hecho del servidor (compra, cambio de
//  plan o «ya es tuyo»).
// ══════════════════════════════════════════════════════════

export type GradedPlan = {
  key: string;
  serial: string;
  grade: string;
  gradeLabel: string;
  name: string;
  tagline: string;
  price: string;
  unit: string;
  note?: string;
  badge?: string;
  tone: "silver" | "gold" | "black";
  /** La fila que se compara de un vistazo entre planes: challenges, dispositivos, archivos. */
  stats?: { value: string; label: string; icons?: IconName[]; hot?: boolean }[];
  points: { icon: IconName; text: string; strong?: string }[];
  cta: ReactNode;
  /** Lo que cambia en la carta si se paga al año. */
  yearly?: { price: string; unit: string; note: string; point: string; cta: ReactNode };
};

export type PeriodLabels = { label: string; monthly: string; yearly: string; off: string };

function Slab({ plan: base, yearly }: { plan: GradedPlan; yearly: boolean }) {
  const y = yearly ? base.yearly : undefined;
  const plan: GradedPlan = y
    ? { ...base, ...y, points: base.points.map((p) => (p.icon === "shield" ? { icon: p.icon, text: y.point } : p)) }
    : base;
  const ref = useRef<HTMLDivElement>(null);

  function move(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
  }
  function leave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <div className="axr-gp__cell">
      {plan.badge && <span className="axr-gp__badge">{plan.badge}</span>}
      <div ref={ref} className={`axr-gp is-${plan.tone}`} onPointerMove={move} onPointerLeave={leave}>
        {/* La etiqueta de la funda */}
        <div className="axr-gp__label">
          <div className="axr-gp__label-l">
            <small>45 MIN CHALLENGES · 2026</small>
            <b>{plan.name}</b>
            <span>{plan.serial}</span>
          </div>
          <div className="axr-gp__grade">
            <b>{plan.grade}</b>
            <small>{plan.gradeLabel}</small>
          </div>
        </div>

        {/* La carta */}
        <div className="axr-gp__card">
          <span className="axr-gp__holo" aria-hidden />
          <span className="axr-gp__glare" aria-hidden />
          <div className="axr-gp__body">
            <p className="axr-gp__tag">{plan.tagline}</p>
            <div className="axr-gp__price">
              <b>{plan.price}</b>
              <small>{plan.unit}</small>
            </div>
            {plan.note && <p className="axr-gp__note">{plan.note}</p>}
            {plan.stats?.length ? (
              <dl className="axr-gp__stats">
                {plan.stats.map((s) => (
                  <div key={s.label} className={s.hot ? "is-hot" : undefined}>
                    <dt>
                      {s.icons?.map((i) => <ChIcon key={i} name={i} size={18} />)}
                      <b>{s.value}</b>
                    </dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <ul>
              {plan.points.map((p) => (
                <li key={p.text}>
                  <ChIcon name={p.icon} size={16} />
                  <span>
                    {p.strong && <b>{p.strong} </b>}
                    {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <div className="axr-gp__cta">{plan.cta}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GradedPlans({ plans, period }: { plans: GradedPlan[]; period: PeriodLabels }) {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="axr-gp-period" role="group" aria-label={period.label}>
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
          {period.monthly}
        </button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
          {period.yearly} <em>{period.off}</em>
        </button>
      </div>
      <div className="axr-gp-row">
        {plans.map((p) => (
          <Slab key={p.key} plan={p} yearly={yearly} />
        ))}
      </div>
    </>
  );
}
