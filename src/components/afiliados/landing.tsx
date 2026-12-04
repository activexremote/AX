"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// ══════════════════════════════════════════════════════════
//  Piezas animadas de la landing de afiliados
//
//  · Revelar: entra al hacer scroll (y se queda).
//  · DemoPanel: el panel de ejemplo de la cabecera, con su notificación de
//    venta. Es ilustrativo y lo dice: no hay cifras de afiliados reales.
//  · Calculadora: cuánto generan unas ventas al mes, con las tasas y los
//    precios reales que llegan del servidor.
//  Con «reducir movimiento» todo aparece quieto.
// ══════════════════════════════════════════════════════════

export function Revelar({ children, className = "", retraso = 0, as: Tag = "div" }: { children: ReactNode; className?: string; retraso?: number; as?: "div" | "li" | "section" }) {
  const ref = useRef<HTMLElement | null>(null);
  const [dentro, setDentro] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setDentro(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setDentro(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`axr-afl-rev ${dentro ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${retraso}ms` }}>
      {children}
    </Tag>
  );
}

/** Un número que cuenta desde su valor anterior hasta el nuevo. */
function useCuenta(objetivo: number, activo: boolean, ms = 900) {
  const [v, setV] = useState(0);
  const desde = useRef(0);
  useEffect(() => {
    if (!activo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      desde.current = objetivo;
      return setV(objetivo);
    }
    const a = desde.current;
    let raf = 0;
    const t0 = performance.now();
    const paso = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      const x = a + (objetivo - a) * (1 - Math.pow(1 - k, 3));
      desde.current = x;
      setV(x);
      if (k < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [objetivo, activo, ms]);
  return v;
}

export type DemoTextos = {
  label: string;
  note: string;
  link: string;
  clicks: string;
  sales: string;
  available: string;
  events: { title: string; amount: number }[];
};

/** El panel de ejemplo: las ventas entran una a una y el saldo sube. */
export function DemoPanel({ t, locale }: { t: DemoTextos; locale: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(t.events.length);
    const id = setInterval(() => setN((x) => (x >= t.events.length ? 0 : x + 1)), 2200);
    return () => clearInterval(id);
  }, [t.events.length]);
  const vistos = t.events.slice(0, n);
  const saldo = vistos.reduce((s, e) => s + e.amount, 0);
  const cuenta = useCuenta(saldo, true, 600);
  const fmt = (c: number) => new Intl.NumberFormat(locale === "en" ? "en-IE" : "es-ES", { style: "currency", currency: "EUR" }).format(c / 100);
  return (
    <div className="axr-afl-demo" aria-label={t.label}>
      <div className="axr-afl-demo__bar">
        <i />
        <i />
        <i />
        <span>{t.label}</span>
      </div>
      <div className="axr-afl-demo__link">
        <span>{t.link}</span>
      </div>
      <div className="axr-afl-demo__kpis">
        <div>
          <b>{12 + n * 9}</b>
          <small>{t.clicks}</small>
        </div>
        <div>
          <b>{vistos.length}</b>
          <small>{t.sales}</small>
        </div>
        <div className="is-hi">
          <b>{fmt(cuenta)}</b>
          <small>{t.available}</small>
        </div>
      </div>
      <ul className="axr-afl-demo__feed">
        {vistos
          .slice()
          .reverse()
          .slice(0, 3)
          .map((e, i) => (
            <li key={`${e.title}-${vistos.length - i}`}>
              <span className="axr-afl-demo__dot" />
              <span>{e.title}</span>
              <b>+{fmt(e.amount)}</b>
            </li>
          ))}
      </ul>
      <small className="axr-afl-demo__note">{t.note}</small>
    </div>
  );
}

export type CalcTextos = {
  title: string;
  lead: string;
  singles: string;
  passes: string;
  months: string;
  monthsUnit: string;
  perMonth: string;
  firstMonth: string;
  year: string;
  yearNote: string;
  disclaimer: string;
};

export function Calculadora({
  t,
  locale,
  feeSingle,
  feePassFirst,
  feePassRenewal,
  renewalMonths,
}: {
  t: CalcTextos;
  locale: string;
  feeSingle: number;
  feePassFirst: number;
  feePassRenewal: number;
  renewalMonths: number;
}) {
  const [s, setS] = useState(5);
  const [p, setP] = useState(3);
  const [m, setM] = useState(6);
  const ref = useRef<HTMLDivElement>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setVisto(true);
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && (setVisto(true), io.disconnect()));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const renov = Math.min(Math.max(m - 1, 0), renewalMonths);
  const mes1 = s * feeSingle + p * feePassFirst;
  const anio = 12 * (s * feeSingle + p * (feePassFirst + renov * feePassRenewal));
  const c1 = useCuenta(mes1, visto);
  const c2 = useCuenta(anio, visto);
  const fmt = (c: number) => new Intl.NumberFormat(locale === "en" ? "en-IE" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(c / 100);
  const fila = (label: string, v: number, set: (n: number) => void, max: number, unit = t.perMonth) => (
    <label className="axr-afl-calc__row">
      <span>
        {label}
        <b>
          {v} <small>{unit}</small>
        </b>
      </span>
      <input type="range" min={0} max={max} value={v} onChange={(e) => set(Number(e.target.value))} style={{ ["--p" as string]: `${(v / max) * 100}%` }} />
    </label>
  );
  return (
    <div className="axr-afl-calc" ref={ref}>
      <div className="axr-afl-calc__in">
        {fila(t.singles, s, setS, 50)}
        {fila(t.passes, p, setP, 30)}
        {fila(t.months, m, (x) => setM(Math.max(1, x)), 12, t.monthsUnit)}
      </div>
      <div className="axr-afl-calc__out">
        <div>
          <small>{t.firstMonth}</small>
          <b>{fmt(c1)}</b>
        </div>
        <div className="is-big">
          <small>{t.year}</small>
          <b>{fmt(c2)}</b>
          <span>{t.yearNote}</span>
        </div>
        <p>{t.disclaimer}</p>
      </div>
    </div>
  );
}
