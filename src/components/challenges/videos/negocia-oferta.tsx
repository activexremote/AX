"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { EMAIL_COUNTER, MARKET, NUMBERS } from "@/lib/challenges/videos/negocia-oferta";

// ══════════════════════════════════════════════════════════
//  Challenge 36 · Negocia tu oferta remota
//  Versión PRO · 22 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/negocia-oferta.ts: los instantes de aquí van atados
//  a esos subtítulos.
//
//  Caso inventado: Dani Ortega negocia con Quillfern (fintech ficticia de
//  Dublín) y compara con Brightmoss (SaaS ficticia de Berlín). Los importes
//  son los que calcula el comparador del kit
//  (scripts/challenges/negocia-oferta/build.py). Los datos de mercado son
//  públicos, con su fecha (Levels.fyi e Indeed, diciembre de 2026).
// ══════════════════════════════════════════════════════════

const LIME = "#65a30d";
const XL = "#107c41";
const LV = "#1b5e5a";
const GD = "#0caa41";
const CL = "#d97757";
const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";
const WARN = "#e08a00";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

const DANI = { ini: "DO", col: "#3f6212" };
const MAYA = { ini: "MK", col: "#7c3aed" };

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

/** Formato español: 82.396. */
function es(n: number): string {
  const s = String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return n < 0 ? `−${s}` : s;
}
const eur = (n: number) => `${es(n)} €`;

// ── El comparador del kit (mismas cifras que la pestaña Ofertas) ──
type Offer = { k: string; sub: string; base: number; bonus: number; equity: number; sign: number; home: number; equip: number; learn: number; pto: number; hours: number; costs: number };
const PTO_REF = 22;
const ptoValue = (base: number, days: number) => (base / 220) * (days - PTO_REF);
const hoursCost = (base: number, h: number) => h * 46 * (base / 1760);
const OFFERS: Offer[] = [
  { k: "Actual · Cobalto", sub: "Empleo directo · España", base: 58000, bonus: 0, equity: 0, sign: 0, home: 0, equip: 0, learn: 500, pto: ptoValue(58000, 23), hours: 0, costs: 0 },
  { k: "Quillfern", sub: "EOR en España · 25 días", base: 72000, bonus: 72000 * 0.08 * 0.8, equity: ((10 - 4) * 3000) / 4 * 0.5, sign: 0, home: 1200, equip: 500, learn: 1000, pto: ptoValue(72000, 25), hours: 0, costs: 0 },
  { k: "Brightmoss", sub: "Contractor · 0 días pagados", base: 85000, bonus: 0, equity: 0, sign: 0, home: 0, equip: 0, learn: 0, pto: ptoValue(85000, 0), hours: -hoursCost(85000, 3), costs: -4800 },
  { k: "Quillfern · final", sub: "Tras negociar", base: 80000, bonus: 80000 * 0.08 * 0.8, equity: ((10 - 4) * 4000) / 4 * 0.5, sign: 3000, home: 1200, equip: 500, learn: 1500, pto: ptoValue(80000, 25), hours: 0, costs: 0 },
];
const total = (o: Offer) => o.base + o.bonus + o.equity + o.sign + o.home + o.equip + o.learn + o.pto + o.hours + o.costs;
const ROWS: { k: string; f: (o: Offer) => number }[] = [
  { k: "Base bruta anual", f: (o) => o.base },
  { k: "Bonus esperado (objetivo × probabilidad)", f: (o) => o.bonus },
  { k: "Equity anual (con descuento por riesgo)", f: (o) => o.equity },
  { k: "Bono de firma (año 1)", f: (o) => o.sign },
  { k: "Teletrabajo (12 × mensual)", f: (o) => o.home },
  { k: "Equipo (inicial ÷ 3 años)", f: (o) => o.equip },
  { k: "Formación anual", f: (o) => o.learn },
  { k: "Vacaciones frente a 22 días", f: (o) => o.pto },
  { k: "Horas fuera de tu franja", f: (o) => o.hours },
  { k: "Costes de contractor", f: (o) => o.costs },
];

// ── Iconos de trazo propio (no son logotipos) ─────────────
type GlyphKind = "levels" | "glassdoor" | "indeed" | "linkedin" | "claude" | "chatgpt" | "gemini" | "blind" | "wttj" | "sheets" | "mail" | "doc" | "phone";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "levels":
      return tile(
        "#e6f2f1",
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={9 + i * 8} y={26 - i * 6} width="6" height={6 + i * 6} rx="1.5" fill={LV} />
          ))}
        </>,
      );
    case "glassdoor":
      return tile(
        "#e7f8ed",
        <>
          <rect x="11" y="9" width="18" height="22" rx="3" fill="none" stroke={GD} strokeWidth="3" />
          <path d="M11 16h18" stroke={GD} strokeWidth="3" />
        </>,
      );
    case "indeed":
      return tile(
        "#e8eefc",
        <>
          <circle cx="21" cy="12" r="3.4" fill="#2557a7" />
          <path d="M21 18v13" stroke="#2557a7" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M10 15c6-6 14-7 20-5" stroke="#2557a7" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </>,
      );
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <circle cx="20" cy="14" r="4" fill="#0a66c2" />
          <path d="M13 28c1.2-5 3.8-7 7-7s5.8 2 7 7z" fill="#0a66c2" />
        </>,
      );
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke={CL} strokeWidth="3" strokeLinecap="round" />);
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "gemini":
      return tile("#eef3ff", <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />);
    case "blind":
      return tile(
        "#1e1e2e",
        <>
          <path d="M8 20c4-6 8-8 12-8s8 2 12 8c-4 6-8 8-12 8s-8-2-12-8z" fill="none" stroke="#fff" strokeWidth="2.4" />
          <path d="M10 30l20-20" stroke="#ff5a5f" strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "wttj":
      return tile(
        "#fff8d6",
        <>
          <path d="M10 28c3-10 6-14 10-14s7 4 10 14" stroke="#1a1a1a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="20" cy="11" r="3" fill="#ffcd00" stroke="#1a1a1a" strokeWidth="1.6" />
        </>,
      );
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" />
          <path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" />
        </>,
      );
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={BAD} strokeWidth="2.4" />
        </>,
      );
    case "doc":
      return tile(
        "#e8eef9",
        <>
          <rect x="11" y="7" width="18" height="26" rx="3" fill="#2b579a" />
          <path d="M14 14h12M14 19h12M14 24h8" stroke="#fff" strokeWidth="1.8" />
        </>,
      );
    case "phone":
      return tile("#eef8e3", <path d="M13 9l5 1 2 6-3 2a14 14 0 0 0 6 6l2-3 6 2 1 5c-1 2-3 3-5 3C17 31 9 23 9 13c0-2 2-4 4-4z" fill={LIME} />);
  }
}

function FileIcon({ ext, color, size = 54 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 50 60" aria-hidden style={{ flex: "none" }}>
      <path d="M4 2h30l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d6d3e6" strokeWidth="2" />
      <path d="M34 2v12h12" fill="#eeedf5" stroke="#d6d3e6" strokeWidth="2" />
      <rect x="0" y="32" width="40" height="16" rx="3" fill={color} />
      <text x="20" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
const TABS = ["Instrucciones", "Mercado", "Contraoferta", "Ofertas", "Equity"];
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>comparador-ofertas.xlsx</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {["Archivo", "Inicio", "Insertar", "Fórmulas", "Datos", "Ver"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}` }}>
        {TABS.map((x) => (
          <span key={x} style={{ padding: "0 14px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Una fila de hoja: rótulo + valor (amarillo si es entrada, gris si es fórmula). */
function SheetRow({ r, k, v, input, on, bold }: { r: number; k: string; v: ReactNode; input?: boolean; on?: boolean; bold?: boolean }) {
  return (
    <div style={{ display: "contents" }}>
      <span style={{ height: 32, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{r}</span>
      <span style={{ height: 32, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, fontWeight: bold ? 800 : 400, background: on ? "#fffaf0" : undefined }}>{k}</span>
      <span style={{ height: 32, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 12px", borderBottom: `1px solid ${LINE}`, background: input ? INPUT_BG : CALC_BG, fontWeight: 800, boxShadow: on ? `inset 0 0 0 2px ${WARN}` : undefined }}>{v}</span>
    </div>
  );
}

/** La recta de los números: mínimo, objetivo, mediana y ancla. */
function NumberLine({ t, at, show }: { t: number; at: number; show: ("walk" | "target" | "median" | "anchor")[] }) {
  const x = (v: number) => ((v - 72000) / 16000) * 100;
  const marks = [
    { k: "walk" as const, v: NUMBERS.walk, label: "Mínimo", c: BAD },
    { k: "target" as const, v: NUMBERS.target, label: "Objetivo", c: OK },
    { k: "median" as const, v: MARKET.levels.p50, label: "Mediana", c: LV },
    { k: "anchor" as const, v: NUMBERS.anchor, label: "Ancla", c: WARN },
  ];
  return (
    <div style={{ position: "relative", height: 136 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 54, height: 8, borderRadius: 4, background: "#eceaf4" }} />
      {show.includes("target") && show.includes("anchor") && (
        <div style={{ position: "absolute", left: `${x(NUMBERS.target)}%`, width: `${(x(NUMBERS.anchor) - x(NUMBERS.target)) * inn(t, at + 800, 700)}%`, top: 50, height: 16, borderRadius: 4, background: `${WARN}55` }} />
      )}
      {marks
        .filter((m) => show.includes(m.k))
        .map((m, i) => (
          <div key={m.k} style={{ position: "absolute", left: `${x(m.v)}%`, top: i % 2 ? 70 : 0, transform: "translateX(-50%)", textAlign: "center", ...rise(inn(t, at + i * 300, 400), 6) }}>
            {i % 2 === 0 && <small style={{ display: "block", color: m.c, fontWeight: 800, whiteSpace: "nowrap" }}>{m.label}</small>}
            {i % 2 === 0 && <b style={{ display: "block", fontSize: 15 }}>{es(m.v)}</b>}
            <i style={{ display: "block", width: 4, height: 22, background: m.c, margin: "2px auto", borderRadius: 2 }} />
            {i % 2 === 1 && <b style={{ display: "block", fontSize: 15 }}>{es(m.v)}</b>}
            {i % 2 === 1 && <small style={{ display: "block", color: m.c, fontWeight: 800, whiteSpace: "nowrap" }}>{m.label}</small>}
          </div>
        ))}
    </div>
  );
}

// ── Claude ───────────────────────────────────────────────
function ClaudeShell({ children, input, project }: { children: ReactNode; input: ReactNode; project?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#1f1e1d", fontSize: 13.5 }}>
      <aside style={{ width: 210, background: "#f2f0e8", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "6px 8px" }}>＋ Nuevo chat</span>
        <span style={{ padding: "6px 8px", color: "#6b6a65" }}>Proyectos</span>
        {project && <span style={{ padding: "6px 8px", borderRadius: 8, background: "#e6e2d6", fontWeight: 700 }}>▣ Negociación Quillfern</span>}
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ flex: 1, overflow: "hidden", padding: "18px 36px", display: "grid", alignContent: "start", gap: 10 }}>{children}</div>
        <div style={{ margin: "0 36px 16px", padding: "12px 16px", borderRadius: 16, border: "1px solid #dedad0", background: "#fff", minHeight: 46, fontSize: 13, color: "#6b6a65" }}>{input}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Negocia tu oferta remota con datos" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 260, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 36, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", background: LIME, color: "#fff", fontWeight: 700 }}>Tus tres números · con datos públicos</div>
        <div style={{ padding: "20px 26px 0" }}>
          <NumberLine t={t} at={400} show={["walk", "target", "median", "anchor"]} />
        </div>
        <small style={{ display: "block", padding: "0 26px", color: MUTED }}>Levels.fyi · PM · España · mediana de compensación total · {MARKET.levels.date}</small>
      </div>
      <div style={box(660, 36, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="sheets" size={20} />
          <b>Ofertas · valor total año 1</b>
        </div>
        {OFFERS.slice(0, 3).map((o, i) => {
          const v = total(o);
          return (
            <div key={o.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 5800 + i * 400, 400), 8) }}>
              <span style={{ width: 150 }}>
                <b>{o.k}</b>
                <br />
                <small style={{ color: MUTED }}>base {eur(o.base)}</small>
              </span>
              <i style={{ display: "block", height: 16, borderRadius: 4, background: i === 1 ? OK : i === 2 ? BAD : "#bbb", width: (v / 100000) * 260 * inn(t, 6200 + i * 400, 700) }} />
              <b style={{ marginLeft: "auto" }}>{eur(v)}</b>
            </div>
          );
        })}
      </div>
      <div style={box(60, 330, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "10px 16px", background: "#f6f5f2", display: "flex", gap: 8, alignItems: "center", borderBottom: `1px solid ${LINE}` }}>
          <Glyph k="mail" size={20} />
          <b>Senior Product Manager offer – next steps</b>
        </div>
        <div style={{ padding: "12px 18px", fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-wrap", color: "#3d3950" }}>{EMAIL_COUNTER.split("\n").slice(4, 9).join("\n")}</div>
      </div>
      <div style={box(660, 330, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", background: "#3f6212", color: "#fff", fontWeight: 700 }}>Quillfern · oferta actualizada (por escrito)</div>
        <div style={{ display: "grid", gap: 8, padding: "14px 18px", fontSize: 15 }}>
          {[
            ["Base", "72.000 €", "80.000 €"],
            ["Bono de firma", "—", "3.000 €"],
            ["Opciones", "3.000", "4.000"],
            ["Revisión salarial", "—", "a 6 meses, por escrito"],
          ].map(([k, a, b], i) => (
            <div key={k} style={{ display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, 16800 + i * 400, 400), 6) }}>
              <span style={{ width: 150, color: MUTED }}>{k}</span>
              <span style={{ textDecoration: "line-through", color: "#9a96ad", width: 90 }}>{a}</span>
              <b style={{ color: OK }}>{b}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Fijar tu ancla",
    at: 4000,
    pickAt: 9000,
    opts: [
      { k: "levels", name: "Levels.fyi", plan: "Consulta gratis" },
      { k: "indeed", name: "Indeed Salarios", plan: "Gratis · mercado local" },
      { k: "linkedin", name: "Rangos publicados", plan: "Gratis · ofertas de EE. UU." },
    ],
    reason: "Compensación total por puesto y país, con percentiles y fecha.",
  },
  {
    job: "Ver la empresa concreta",
    at: 14000,
    pickAt: 16500,
    opts: [
      { k: "glassdoor", name: "Glassdoor", plan: "Gratis con cuenta" },
      { k: "blind", name: "Blind", plan: "Gratis · email de empresa" },
      { k: "wttj", name: "Welcome to the Jungle", plan: "Gratis para candidatos" },
    ],
    reason: "Sueldos, entrevistas y opiniones de esa empresa, en un sitio.",
  },
  {
    job: "Email y ensayo",
    at: 19500,
    pickAt: 21500,
    opts: [
      { k: "claude", name: "Claude · Proyectos", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT · voz", plan: "Gratis limitado · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Tus números y tus reglas fijos en cada chat; no inventa datos.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 410, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: LIME, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 20, margin: "4px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 400, 400), 10) }}>
                  <Glyph k={o.k} size={34} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 15 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓ Elegida</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 14, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
            <b>Por qué gana: </b>
            {j.reason}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "levels", name: "Levels.fyi · tu puesto y país", url: "levels.fyi/t/product-manager/locations/spain", plan: "Gratis", at: 3000 },
    { k: "glassdoor", name: "Glassdoor · sueldos", url: "glassdoor.es/Sueldos/index.htm", plan: "Gratis con cuenta", at: 7500 },
    { k: "indeed", name: "Indeed Salarios", url: "es.indeed.com/career/salaries", plan: "Gratis", at: 12000 },
    { k: "claude", name: "Claude · Proyectos", url: "claude.ai/login", plan: "Gratis (5 proyectos)", at: 13800 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 480, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: LIME, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 4 pestañas</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: "#1a73e8" }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 150, width: 310, padding: 20, ...pop(inn(t, 16500, 500)) }}>
        <Glyph k="mail" size={34} />
        <b style={{ display: "block", fontSize: 17, marginTop: 8 }}>La oferta, por escrito</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Si sólo te la han dicho por teléfono: «Could you send me the offer in writing, so I can review the full package?»</p>
      </div>
      <Cursor
        t={t}
        path={[
          [2000, [700, 640]],
          [2800, [600, 235]],
          [7300, [600, 320]],
          [11800, [600, 405]],
          [13600, [600, 490]],
          [15500, [700, 620]],
        ]}
        clicks={[3000, 7500, 12000, 13800]}
      />
    </div>
  );
}

// ── 05 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "comparador-ofertas.xlsx", use: "Mercado, tu ancla y tus ofertas en valor total, con fórmulas.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guion-negociacion.docx", use: "Cada frase de la negociación y 12 objeciones.", at: 6000 },
  { ext: "MD", color: "#3d3950", file: "email-contraoferta.md", use: "Contraoferta, prórroga, aceptar y rechazar, en inglés.", at: 9000 },
  { ext: "MD", color: CL, file: "prompts-claude-negociacion.md", use: "Proyecto, revisar la oferta, email y ensayo.", at: 11000 },
  { ext: "CSV", color: LIME, file: "checklist-compensacion-total.csv", use: "30 puntos que revisar en cualquier oferta remota.", at: 13500 },
  { ext: "PNG", color: WARN, file: "tarjeta-llamada.png", use: "Tu ancla y los 6 pasos, delante en la llamada.", at: 16000 },
];

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>6 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % 3) * 395, top: 170 + Math.floor(i / 3) * 190, width: 370, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 10, color: LIME, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 06 · Tus tres números ─────────────────────────────────
function TresNumeros({ t }: SceneProps) {
  const walk = t < 4500 ? "" : t < 6500 ? typed("74000", t, 5200, 5) : es(NUMBERS.walk);
  const target = t < 10500 ? "" : t < 12500 ? typed("80000", t, 11000, 5) : es(NUMBERS.target);
  const cell = t < 10500 ? "C5" : t < 15000 ? "C6" : "C9";
  const fx = t < 10500 ? walk.replace(/\./g, "") : t < 15000 ? target.replace(/\./g, "") : "=MULTIPLO.SUPERIOR(MAX(C6*(1+C7);Mercado!C12);500)";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={610} url="comparador-ofertas.xlsx · Contraoferta" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Contraoferta" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 1fr 160px", fontSize: 13.5 }}>
            <SheetRow r={4} k="TUS TRES NÚMEROS (privados)" v="" bold />
            <SheetRow r={5} k="Mínimo (walk-away): por debajo, digo que no" v={walk} input on={t > 4500 && t < 10500} />
            <SheetRow r={6} k="Objetivo: lo que de verdad quiero" v={target} input on={t > 10500 && t < 15000} />
            <SheetRow r={7} k="Margen del ancla sobre el objetivo" v="5,5 %" input />
            <SheetRow r={8} k="Mediana de mercado (de la pestaña Mercado)" v={<span style={{ color: MUTED }}>pendiente</span>} />
            <SheetRow r={9} k="ANCLA: la cifra que digo en voz alta" v={<span style={{ color: MUTED }}>pendiente</span>} on={t > 15000} bold />
            <SheetRow r={10} k="Margen para ceder (ancla − objetivo)" v={<span style={{ color: MUTED }}>—</span>} />
            <SheetRow r={11} k="Sueldo actual (sólo para ti)" v="58.000" input />
            <SheetRow r={12} k="Subida del objetivo sobre el actual" v={t > 12500 ? "37,9 %" : "—"} />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 370, padding: 20, ...rise(inn(t, 4500, 500), 16) }}>
        <small style={{ color: LIME, fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0" }}>
          <Avatar p={DANI} size={38} />
          <span>
            <b style={{ fontSize: 17 }}>Dani Ortega</b>
            <br />
            <small style={{ color: MUTED }}>PM · 6 años · Valencia</small>
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Oferta de Quillfern (fintech ficticia, Dublín): Senior Product Manager, 72.000 € de base, contrato vía EOR en España.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 300, width: 370, padding: "20px 22px", ...rise(inn(t, 6000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>En la recta</b>
        <div style={{ marginTop: 10 }}>
          <NumberLine t={t} at={6500} show={t > 15000 ? ["walk", "target"] : t > 10500 ? ["walk", "target"] : ["walk"]} />
        </div>
        <small style={{ color: MUTED }}>El ancla sale del mercado: siguiente paso.</small>
      </div>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 07 · Levels.fyi ───────────────────────────────────────
function Levels({ t }: SceneProps) {
  const L = MARKET.levels;
  const med = count(t, 5500, 8000, 0, L.p50);
  const x = (v: number) => ((v - 40000) / 110000) * 100;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="levels.fyi/t/product-manager/locations/spain" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "18px 30px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Glyph k="levels" size={30} />
            <b style={{ fontSize: 17 }}>Levels.fyi</b>
            <span style={{ marginLeft: 20, flex: 1, maxWidth: 360, padding: "8px 12px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 14 }}>
              {typed("Product Manager", t, 600, 18)}
              {t < 1600 && <Caret t={t} color={LV} />}
            </span>
            <span style={{ padding: "8px 12px", borderRadius: 8, border: `1px solid ${t > 2500 && t < 5500 ? LV : LINE}`, fontSize: 14 }}>📍 {typed("Spain", t, 2600, 12) || "Location"}</span>
          </div>
          <h3 style={{ margin: "20px 0 4px", fontSize: 22 }}>Product Manager Salary in Spain</h3>
          <small style={{ color: MUTED }}>Median Total Compensation</small>
          <div style={{ fontSize: 56, fontWeight: 800, color: LV, letterSpacing: "-0.02em", ...ring(t > 5500 && t < 11000), display: "inline-block", padding: "0 8px", borderRadius: 10 }}>€{med.toLocaleString("en-US")}</div>
          <div style={{ position: "relative", height: 90, marginTop: 26 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 36, height: 10, borderRadius: 5, background: "#e6f2f1" }} />
            <div style={{ position: "absolute", left: `${x(L.p25)}%`, width: `${(x(L.p75) - x(L.p25)) * inn(t, 11000, 800)}%`, top: 30, height: 22, borderRadius: 6, background: `${LV}55` }} />
            {[
              ["25th", L.p25, 11000],
              ["Median", L.p50, 6000],
              ["75th", L.p75, 11500],
              ["90th", L.p90, 12000],
            ].map(([k, v, at]) => (
              <div key={String(k)} style={{ position: "absolute", left: `${x(Number(v))}%`, top: 0, transform: "translateX(-50%)", textAlign: "center", ...rise(inn(t, Number(at), 400), 6) }}>
                <small style={{ color: MUTED, fontWeight: 700 }}>{k}</small>
                <i style={{ display: "block", width: 3, height: 34, background: LV, margin: "2px auto" }} />
                <b style={{ fontSize: 14 }}>€{Number(v).toLocaleString("en-US")}</b>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 30, alignItems: "center" }}>
            <Tag tone="mute" style={{ fontSize: 13 }}>{L.n} salaries</Tag>
            <Tag tone="mute" style={{ fontSize: 13 }}>Updated Dec 3, 2026</Tag>
            <Tag tone={t > 16500 ? "warn" : "mute"} style={{ fontSize: 13 }}>
              Total comp = base + stock + bonus
            </Tag>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 860, top: 360, width: 330, padding: 18, ...rise(inn(t, 21000, 500), 14) }}>
        <b>Apunta en la pestaña Mercado</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 4, marginTop: 8, fontSize: 13 }}>
          <span>Fuente</span>
          <b>Levels.fyi</b>
          <span>Mediana</span>
          <b>{eur(L.p50)}</b>
          <span>N.º de sueldos</span>
          <b>{L.n}</b>
          <span>Fecha</span>
          <b>{L.date}</b>
        </div>
      </div>
      <Rule t={t} at={16500} until={20800} label="Ojo" style={{ left: 820, top: 200, width: 370 }}>
        Es compensación total: incluye bonus y acciones, no sólo la base.
      </Rule>
    </div>
  );
}

// ── 08 · Dos fuentes, dos poblaciones ─────────────────────
function Fuentes({ t }: SceneProps) {
  const posting = t > 16000;
  return (
    <div className="axr-vs axr-vs--dark">
      {!posting ? (
        <>
          <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
            Dos fuentes, <em>dos poblaciones</em>
          </h2>
          {[
            { k: "levels" as GlyphKind, n: "Levels.fyi", v: MARKET.levels.p50, lab: "Mediana · compensación total", pop: "Empresas tecnológicas · datos aportados por profesionales", meta: `${MARKET.levels.n} sueldos · ${MARKET.levels.date}`, c: LV, at: 300 },
            { k: "indeed" as GlyphKind, n: "Indeed Salarios", v: MARKET.indeed.avg, lab: "Media · sueldo publicado", pop: "Todo el mercado local · ofertas y datos de usuarios", meta: `${MARKET.indeed.n} sueldos · ${MARKET.indeed.date}`, c: "#2557a7", at: 600 },
          ].map((s, i) => (
            <div key={s.n} style={{ ...panel, left: 110 + i * 540, top: 160, width: 500, height: 300, padding: 24, ...rise(inn(t, s.at, 500), 18), ...ring(t > 11000 && i === 0) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Glyph k={s.k} size={34} />
                <b style={{ fontSize: 19 }}>{s.n}</b>
                <small style={{ marginLeft: "auto", color: MUTED }}>PM · España</small>
              </div>
              <small style={{ display: "block", marginTop: 18, color: MUTED }}>{s.lab}</small>
              <b style={{ display: "block", fontSize: 54, color: s.c }}>{eur(count(t, s.at + 300, s.at + 2500, 0, s.v))}</b>
              <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 14, opacity: inn(t, 5000, 500) }}>
                <b>Quién: </b>
                {s.pop}
              </div>
              <small style={{ display: "block", marginTop: 10, color: MUTED }}>{s.meta}</small>
            </div>
          ))}
          <div style={{ position: "absolute", left: 300, top: 500, width: 680, padding: "14px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 11000, 600)) }}>
            Quillfern es una tecnológica internacional → referencia: Levels.fyi
          </div>
        </>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={610} url="linkedin.com/jobs · Quillfern" style={rise(inn(t, 16000, 600), 30)}>
          <div style={{ position: "absolute", inset: 0, background: "#f4f2ee", color: "#191919", padding: 24, display: "flex", gap: 18 }}>
            <div style={{ width: 330, display: "grid", gap: 10, alignContent: "start" }}>
              <span style={{ padding: "8px 12px", borderRadius: 6, background: "#fff", fontSize: 13 }}>⌕ Quillfern product manager</span>
              {["Denver, CO (Remote)", "New York, NY (Hybrid)", "Dublin (Remote, EU)"].map((l, i) => (
                <div key={l} style={{ padding: 12, borderRadius: 8, background: "#fff", border: `2px solid ${i === 0 ? "#0a66c2" : "#e0dfdc"}`, fontSize: 13, ...rise(inn(t, 16400 + i * 300, 300), 6) }}>
                  <b>Senior Product Manager</b>
                  <br />
                  Quillfern · {l}
                </div>
              ))}
            </div>
            <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: 22, fontSize: 14, lineHeight: 1.5 }}>
              <b style={{ fontSize: 20 }}>Senior Product Manager, Payments</b>
              <div style={{ color: "#666" }}>Quillfern · Denver, CO (Remote) · ejemplo ficticio</div>
              <p style={{ margin: "12px 0" }}>…own the payments experience for small businesses across our markets…</p>
              <div style={{ padding: 14, borderRadius: 8, background: INPUT_BG, fontWeight: 700, ...ring(t > 18000) }}>
                Pay range (Colorado): $150,000 – $185,000 per year
                <div style={{ fontWeight: 400, fontSize: 12.5, color: "#666" }}>Rango publicado por la ley de transparencia salarial del estado</div>
              </div>
              <p style={{ margin: "12px 0 0", color: "#666", fontSize: 13 }}>No es el sueldo europeo: es la banda de la empresa para el mismo puesto. Te dice dónde está el techo.</p>
            </div>
          </div>
        </AppWindow>
      )}
      <Rule t={t} at={20500} until={24000} label="Dónde" style={{ left: 760, top: 480, width: 420 }}>
        Colorado, California, Nueva York o Washington, entre otros.
      </Rule>
    </div>
  );
}

// ── 09 · El ancla ─────────────────────────────────────────
function Ancla({ t }: SceneProps) {
  const anchor = t > 2500 ? (t < 7000 ? count(t, 2500, 4500, NUMBERS.target, 84400) : NUMBERS.anchor) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={610} url="comparador-ofertas.xlsx · Contraoferta" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Contraoferta" cell="C9" formula="=MULTIPLO.SUPERIOR(MAX(C6*(1+C7);Mercado!C12);500)">
          <div style={{ display: "grid", gridTemplateColumns: "34px 1fr 160px", fontSize: 13.5 }}>
            <SheetRow r={4} k="TUS TRES NÚMEROS (privados)" v="" bold />
            <SheetRow r={5} k="Mínimo (walk-away)" v={es(NUMBERS.walk)} input />
            <SheetRow r={6} k="Objetivo" v={es(NUMBERS.target)} input on={t < 7000} />
            <SheetRow r={7} k="Margen del ancla sobre el objetivo" v="5,5 %" input on={t < 7000} />
            <SheetRow r={8} k="Mediana de mercado (Mercado!C12)" v={es(MARKET.levels.p50)} on={t < 7000} />
            <SheetRow r={9} k="ANCLA: la cifra que digo en voz alta" v={anchor ? es(anchor) : ""} on={t >= 7000} bold />
            <SheetRow r={10} k="Margen para ceder (ancla − objetivo)" v={t > 17000 ? es(NUMBERS.anchor - NUMBERS.target) : "—"} on={t > 17000} />
            <SheetRow r={11} k="Sueldo actual (sólo para ti)" v="58.000" input />
            <SheetRow r={12} k="Subida del objetivo sobre el actual" v="37,9 %" />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 370, padding: 20, ...rise(inn(t, 600, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Cómo se calcula</b>
        <div style={{ marginTop: 10, fontSize: 14, lineHeight: 1.6 }}>
          80.000 × 1,055 = <b>84.400</b>
          <br />
          ≥ mediana 82.396 ✓
          <br />
          redondeo a 500 → <b style={{ color: WARN, fontSize: 20 }}>{t > 7000 ? "84.500" : "…"}</b>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 280, width: 370, padding: 20, ...rise(inn(t, 12000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Precisa, no redonda</b>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fdecea", textAlign: "center" }}>
            <b style={{ fontSize: 22, color: BAD }}>85.000</b>
            <div style={{ fontSize: 12.5, color: MUTED }}>suena a deseo</div>
          </div>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#e7f6f3", textAlign: "center" }}>
            <b style={{ fontSize: 22, color: OK }}>84.500</b>
            <div style={{ fontSize: 12.5, color: MUTED }}>suena a cálculo</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 470, width: 370, padding: "16px 20px", ...rise(inn(t, 17000, 500), 16) }}>
        <NumberLine t={t} at={17000} show={["walk", "target", "median", "anchor"]} />
      </div>
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

// ── 10 · «What are your salary expectations?» ─────────────
function PrimerNumero({ t }: SceneProps) {
  const steps = [
    { at: 6000, n: "1 · Pide el rango", s: "I'd like to understand the full package first. Could you share the range you've budgeted for this role?" },
    { at: 12000, n: "2 · Si insisten", s: "I'm sure we can find a number that works if this is the right fit. What's the range for the role?" },
    { at: 17500, n: "3 · Si no hay salida", s: "Based on market data, I'm looking at eighty-four to ninety-two thousand euros in base, depending on the full package." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 60, top: 50, width: 400, height: 590, background: "#1c1c24", color: "#fff", padding: 24, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ opacity: 0.7 }}>Llamada · Quillfern · screening</small>
        <div style={{ display: "grid", placeItems: "center", marginTop: 30 }}>
          <Avatar p={MAYA} size={110} />
          <b style={{ marginTop: 12, fontSize: 18 }}>Maya K.</b>
          <small style={{ opacity: 0.7 }}>Talent Partner</small>
        </div>
        <div style={{ marginTop: 30, padding: "14px 16px", borderRadius: 14, background: "#2e2e3a", fontSize: 17, lineHeight: 1.4, ...rise(inn(t, 800, 400), 8) }}>{typed("Before we move on… what are your salary expectations?", t, 900, 30)}</div>
        <div style={{ marginTop: 18, textAlign: "center", fontSize: 13, opacity: 0.8 }}>00:{String(14 + Math.floor(t / 1000)).padStart(2, "0")}</div>
      </div>
      {steps.map((s, i) => (
        <div key={s.n} style={{ ...panel, left: 500, top: 60 + i * 150, width: 720, padding: "16px 20px", ...rise(inn(t, s.at, 500), 16), opacity: t < s.at ? 0 : 1, ...ring(t >= s.at && t < (steps[i + 1]?.at ?? 26000)) }}>
          <b style={{ color: LIME, fontSize: 14 }}>{s.n}</b>
          <div style={{ marginTop: 6, fontSize: 17, lineHeight: 1.4 }}>«{typed(s.s, t, s.at + 300, 55)}»</div>
        </div>
      ))}
      <div style={{ ...panel, left: 500, top: 520, width: 720, padding: "14px 20px", ...rise(inn(t, 22000, 500), 14) }}>
        <div style={{ position: "relative", height: 60 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 26, height: 8, borderRadius: 4, background: "#eceaf4" }} />
          <div style={{ position: "absolute", left: "45%", width: "40%", top: 20, height: 20, borderRadius: 6, background: `${WARN}aa` }} />
          <span style={{ position: "absolute", left: "45%", top: 44, fontSize: 12.5, fontWeight: 800, transform: "translateX(-50%)" }}>84.500</span>
          <span style={{ position: "absolute", left: "85%", top: 44, fontSize: 12.5, fontWeight: 800, transform: "translateX(-50%)" }}>92.000</span>
          <span style={{ position: "absolute", left: "25%", top: 0, fontSize: 12.5, fontWeight: 800, color: OK, transform: "translateX(-50%)" }}>Objetivo 80.000</span>
          <i style={{ position: "absolute", left: "25%", top: 18, width: 3, height: 24, background: OK }} />
        </div>
      </div>
    </div>
  );
}

// ── 11 · El sueldo actual y la directiva europea ──────────
function Historial({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 80, top: 70, width: 540, padding: 24, ...rise(inn(t, 0, 500), 18) }}>
        <small style={{ color: MUTED }}>Maya pregunta</small>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>«And what's your current salary?»</div>
        <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: "#fdecea", position: "relative", opacity: 1 - inn(t, 4500, 500) * 0.5 }}>
          <span style={{ color: BAD, fontWeight: 800 }}>✕ «Ahora cobro 58.000…»</span>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 4 }}>Ancla la negociación en tu pasado, no en el puesto.</div>
        </div>
        <div style={{ marginTop: 12, padding: 16, borderRadius: 14, background: "#e7f6f3", fontSize: 16, lineHeight: 1.45, ...rise(inn(t, 5500, 500), 10) }}>
          <b style={{ color: OK }}>✓ </b>«{typed("I'd prefer to keep my current salary private and focus on the value of this role. My expectations are based on market data.", t, 5700, 40)}»
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 70, width: 540, padding: 24, ...rise(inn(t, 10500, 500), 18) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
            <circle cx="20" cy="20" r="18" fill="#003399" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={20 + Math.cos((i / 12) * Math.PI * 2) * 11} cy={20 + Math.sin((i / 12) * Math.PI * 2) * 11} r="1.6" fill="#ffcc00" />
            ))}
          </svg>
          <b style={{ fontSize: 18 }}>Directiva (UE) 2023/970</b>
        </div>
        <div style={{ marginTop: 14, display: "grid", gap: 10, fontSize: 15, lineHeight: 1.45 }}>
          <div style={rise(inn(t, 11000, 400), 8)}>
            <b>Derecho:</b> conocer el salario inicial o su banda antes de la entrevista.
          </div>
          <div style={rise(inn(t, 11800, 400), 8)}>
            <b>Prohibido:</b> preguntar por tu historial salarial.
          </div>
          <div style={{ ...rise(inn(t, 15000, 400), 8), padding: 12, borderRadius: 12, background: INPUT_BG }}>
            <b>Plazo de transposición:</b> 7 de junio de 2026. Comprueba cómo se ha incorporado en tu país (en España, en el BOE).
          </div>
          <small style={{ color: MUTED }}>Información general, no asesoramiento legal.</small>
        </div>
      </div>
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 12 · La oferta, entera ────────────────────────────────
function TotalComp({ t }: SceneProps) {
  const lines: { at: number; k: string; v: string; c: string }[] = [
    { at: 1000, k: "Base salary", v: "€72,000 gross per year", c: LIME },
    { at: 4500, k: "Annual bonus", v: "target 8% of base", c: "#2b579a" },
    { at: 5800, k: "Equity", v: "3,000 stock options", c: "#7c3aed" },
    { at: 9500, k: "Home office", v: "€100 per month", c: OK },
    { at: 10800, k: "Learning", v: "€1,000 per year", c: OK },
    { at: 12000, k: "Time off", v: "25 working days + Spanish public holidays", c: OK },
  ];
  const missing = [
    { at: 14500, k: "Horario y solape con Dublín" },
    { at: 15500, k: "Vesting, cliff y precio de ejercicio" },
    { at: 16500, k: "Fecha de revisión salarial" },
    { at: 19000, k: "Entidad: EOR en España (contrato laboral)" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={610} url="mail · Your offer from Quillfern" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "20px 28px", fontSize: 14 }}>
          <b style={{ fontSize: 19 }}>Your offer from Quillfern</b>
          <div style={{ color: MUTED, fontSize: 13, margin: "4px 0 14px" }}>Maya K. · para Dani Ortega · ejemplo ficticio</div>
          <p style={{ margin: "0 0 12px" }}>Hi Dani, we're delighted to offer you the role of Senior Product Manager. Here's a summary:</p>
          <div style={{ display: "grid", gap: 8 }}>
            {lines.map((l) => (
              <div key={l.k} style={{ display: "flex", gap: 12, padding: "8px 12px", borderRadius: 10, borderLeft: `4px solid ${t >= l.at ? l.c : LINE}`, background: t >= l.at && t < l.at + 3500 ? "#fffaf0" : "#faf9fd" }}>
                <b style={{ width: 130 }}>{l.k}</b>
                <span>{l.v}</span>
              </div>
            ))}
          </div>
          <p style={{ margin: "14px 0 0", color: MUTED }}>Your employment will be through our Employer of Record in Spain. We'd need your answer by Wednesday the 9th.</p>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 370, padding: 20, ...rise(inn(t, 14500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Lo que no dice el email</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {missing.map((m) => (
            <div key={m.k} style={{ display: "flex", gap: 8, fontSize: 14, ...rise(inn(t, m.at, 400), 6) }}>
              <span style={{ color: m.at === 19000 ? OK : BAD, fontWeight: 800 }}>{m.at === 19000 ? "✓" : "?"}</span>
              {m.k}
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={200} until={4300} label="La regla" style={{ left: 850, top: 380, width: 370 }}>
        La base es sólo una parte del paquete.
      </Rule>
    </div>
  );
}

// ── 13 · Equity ───────────────────────────────────────────
function Equity({ t }: SceneProps) {
  const qs = [
    { at: 4500, q: "How many options, and at what strike price?" },
    { at: 6500, q: "What % of fully diluted shares is that?" },
    { at: 10000, q: "What's the vesting schedule and cliff?" },
    { at: 15000, q: "How long is the exercise window if I leave?" },
    { at: 17000, q: "What was the last valuation per share?" },
  ];
  const yrs = prog(t, 10500, 14000) * 4;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Las opciones valen <em>lo que preguntas</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 560, padding: 22, ...rise(inn(t, 3800, 500), 16) }}>
        <b style={{ fontSize: 16 }}>5 preguntas a RR. HH.</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {qs.map((q, i) => (
            <div key={q.q} style={{ display: "flex", gap: 10, fontSize: 15, ...rise(inn(t, q.at, 400), 6) }}>
              <b style={{ color: LIME }}>{i + 1}</b> «{q.q}»
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 150, width: 560, padding: 22, ...rise(inn(t, 10000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Vesting de 4 años con 1 año de cliff</b>
        <div style={{ position: "relative", height: 70, marginTop: 14 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 12, borderRadius: 6, background: "#eceaf4" }} />
          <div style={{ position: "absolute", left: 0, width: `${(yrs / 4) * 100}%`, top: 30, height: 12, borderRadius: 6, background: yrs < 1 ? BAD : OK }} />
          {[0, 1, 2, 3, 4].map((y) => (
            <span key={y} style={{ position: "absolute", left: `${y * 25}%`, top: 48, fontSize: 12, transform: "translateX(-50%)", color: MUTED }}>
              año {y}
            </span>
          ))}
          <span style={{ position: "absolute", left: "25%", top: 0, transform: "translateX(-50%)", fontSize: 12.5, fontWeight: 800, color: BAD }}>cliff: 25 %</span>
        </div>
        <small style={{ color: MUTED }}>Si te vas antes del año 1, no te llevas ninguna.</small>
      </div>
      <div style={{ ...panel, left: 660, top: 380, width: 560, padding: 22, ...rise(inn(t, 19000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>En la hoja (pestaña Equity)</b>
        <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 14, marginTop: 10, lineHeight: 1.7 }}>
          (10 € − 4 €) × 3.000 = 18.000 €
          <br />÷ 4 años = 4.500 €/año
          <br />× (1 − 50 % riesgo) = <b style={{ color: OK, fontSize: 18 }}>2.250 €/año</b>
        </div>
        <small style={{ color: MUTED }}>Valor de referencia y descuento: supuestos del ejemplo. Pon los tuyos.</small>
      </div>
    </div>
  );
}

// ── 14 · El comparador ────────────────────────────────────
function Comparador({ t }: SceneProps) {
  const cols = OFFERS.slice(0, 3);
  const bad = (i: number, j: number) => j === 2 && (i === 7 || i === 8 || i === 9) && t > 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="comparador-ofertas.xlsx · Ofertas" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Ofertas" cell={t > 15500 ? "D16" : "C16"} formula={t > 15500 ? "=SUMA(D5:D14)" : "=SUMA(C5:C14)"}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 360px repeat(3, 1fr)", fontSize: 13.5 }}>
            <span style={{ height: 40, background: "#faf9fd", borderBottom: `1px solid ${LINE}` }} />
            <span style={{ height: 40, display: "flex", alignItems: "center", padding: "0 10px", fontWeight: 800, borderBottom: `1px solid ${LINE}` }}>Concepto (año 1)</span>
            {cols.map((o, j) => (
              <span key={o.k} style={{ height: 40, display: "grid", alignContent: "center", justifyItems: "end", padding: "0 12px", fontWeight: 800, background: j === 2 && t > 11000 ? "#fdecea" : j === 1 && t > 5000 && t < 11000 ? "#e7f6f3" : "#f7f6fb", borderBottom: `1px solid ${LINE}` }}>
                {o.k}
                <small style={{ fontWeight: 500, color: MUTED }}>{o.sub}</small>
              </span>
            ))}
            {ROWS.map((r, i) => (
              <div key={r.k} style={{ display: "contents" }}>
                <span style={{ height: 34, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{i + 5}</span>
                <span style={{ height: 34, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}` }}>{r.k}</span>
                {cols.map((o, j) => {
                  const v = r.f(o);
                  const show = t > 1500 + i * 200 + j * 120;
                  return (
                    <span key={o.k} style={{ height: 34, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 12px", borderBottom: `1px solid ${LINE}`, background: bad(i, j) ? "#fdecea" : CALC_BG, color: v < 0 ? BAD : INK, fontWeight: bad(i, j) ? 800 : 500, opacity: show ? 1 : 0 }}>
                      {v === 0 ? "—" : eur(v)}
                    </span>
                  );
                })}
              </div>
            ))}
            <span style={{ height: 44, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd" }}>16</span>
            <span style={{ height: 44, display: "flex", alignItems: "center", padding: "0 10px", fontWeight: 800 }}>VALOR TOTAL AÑO 1</span>
            {cols.map((o, j) => {
              const v = total(o);
              const at = j === 1 ? 5000 : j === 2 ? 11000 : 3000;
              const shown = j === 2 ? (t < 15500 ? o.base : count(t, 15500, 18500, o.base, v)) : count(t, at, at + 1500, 0, v);
              return (
                <span key={o.k} style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 12px", fontWeight: 800, fontSize: 17, color: j === 1 ? OK : j === 2 && t > 15500 ? BAD : INK, boxShadow: (j === 1 && t > 5000 && t < 11000) || (j === 2 && t > 15500) ? `inset 0 0 0 2px ${j === 1 ? OK : BAD}` : undefined }}>
                  {t > at ? eur(shown) : ""}
                </span>
              );
            })}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 300, top: 560, width: 680, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 20, textAlign: "center", ...pop(inn(t, 21000, 600)) }}>La cifra más alta era la peor oferta.</div>
      <Turn t={t} at={22500} min={6} />
    </div>
  );
}

// ── 15 · Claude revisa la oferta ──────────────────────────
function ClaudeCarta({ t }: SceneProps) {
  const rows: [string, string, "ok" | "bad" | "warn"][] = [
    ["Base", "72.000 € brutos/año", "ok"],
    ["Bonus", "8 % objetivo · ¿de qué depende?", "warn"],
    ["Equity", "3.000 opciones · sin precio ni vesting", "bad"],
    ["Ventana de ejercicio", "No aparece", "bad"],
    ["Revisión salarial", "No aparece", "bad"],
    ["Vacaciones", "25 días laborables", "ok"],
    ["Entidad", "EOR en España", "ok"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="claude.ai/project · Negociación Quillfern" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project={t > 2000} input={t < 10500 ? "Responde a Claude…" : "Responde a Claude…"}>
          {t < 10500 ? (
            <div style={{ border: "1px solid #dedad0", borderRadius: 14, padding: 16, background: "#fff", fontSize: 12.5, lineHeight: 1.55, ...rise(inn(t, 2000, 400), 8) }}>
              <b style={{ fontSize: 14 }}>Instrucciones del proyecto</b>
              <div style={{ marginTop: 6 }}>Eres mi coach de negociación salarial para empleo remoto internacional…</div>
              <div style={{ marginTop: 6 }}>
                <b>MIS DATOS</b> · Mínimo: <b>74.000 €</b> · Objetivo: <b>80.000 €</b> · Ancla: <b>84.500 €</b> · Mercado: Levels.fyi, mediana 82.396 € (3 dic. 2026)
              </div>
              <div style={{ marginTop: 6, padding: "4px 8px", borderRadius: 6, background: t > 5500 ? INPUT_BG : undefined, fontWeight: t > 5500 ? 700 : 400 }}>1. Nunca inventes datos de mercado, cifras ni políticas de la empresa.</div>
              <div style={{ marginTop: 2, padding: "4px 8px", borderRadius: 6, background: t > 5500 ? INPUT_BG : undefined, fontWeight: t > 5500 ? 700 : 400 }}>2. Nunca propongas una cifra por debajo de mi mínimo.</div>
              <div style={{ marginTop: 2, color: "#6b6a65" }}>3. Tono: cálido, seguro y breve… 7. No es asesoramiento legal ni fiscal.</div>
            </div>
          ) : (
            <>
              <div style={{ justifySelf: "end", maxWidth: "75%", padding: "10px 14px", borderRadius: 14, background: "#ebe7dc", fontSize: 13, ...rise(inn(t, 10500, 400), 8) }}>
                Te pego la carta de oferta… 1. Haz una tabla con cada componente… 2. Marca lo que FALTA… 3. Las 8 preguntas para RR. HH.
                <div style={{ marginTop: 6 }}>
                  <Tag tone="mute">📎 Quillfern_offer.pdf</Tag>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "190px 1fr 40px", fontSize: 13, border: "1px solid #dedad0", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
                {rows.map(([k, v, s], i) => (
                  <div key={k} style={{ display: "contents" }}>
                    <span style={{ padding: "7px 10px", borderTop: i ? "1px solid #eee" : undefined, fontWeight: 700, opacity: inn(t, 12000 + i * 350, 300) }}>{k}</span>
                    <span style={{ padding: "7px 10px", borderTop: i ? "1px solid #eee" : undefined, color: s === "bad" ? BAD : INK, opacity: inn(t, 12000 + i * 350, 300), background: s === "bad" && t > 15500 ? "#fdecea" : undefined }}>{v}</span>
                    <span style={{ padding: "7px 10px", borderTop: i ? "1px solid #eee" : undefined, opacity: inn(t, 12000 + i * 350, 300) }}>{s === "ok" ? "✓" : s === "warn" ? "?" : "✕"}</span>
                  </div>
                ))}
              </div>
              {t > 19500 && (
                <div style={{ fontSize: 13, ...rise(inn(t, 19500, 400), 8) }}>
                  <b>Questions for HR</b> · 1. What's the strike price and the vesting schedule? · 2. When is the first salary review? · 3. What's the exercise window if I leave? · …
                </div>
              )}
            </>
          )}
        </ClaudeShell>
      </AppWindow>
    </div>
  );
}

// ── 16 · El email de contraoferta ─────────────────────────
function Email({ t }: SceneProps) {
  const parts = EMAIL_COUNTER.split("\n\n");
  // 0 asunto, 1 saludo, 2 gracias, 3 cifra, 4 lista, 5 cierre, 6 firma
  const ats = [0, 600, 1200, 5000, 11000, 16000, 18500];
  const hl = (i: number) => (i === 2 && t < 5000) || (i === 3 && t >= 5000 && t < 11000) || (i === 4 && t >= 11000 && t < 16000) || (i === 5 && t >= 16000);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={610} url="mail · Nuevo mensaje" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 13.5 }}>
          <div style={{ padding: "10px 20px", background: "#f2f4f8", display: "flex", justifyContent: "space-between" }}>
            <b>Mensaje nuevo</b>
            <span style={{ color: MUTED }}>— ⤢ ✕</span>
          </div>
          <div style={{ padding: "8px 20px", borderBottom: `1px solid ${LINE}`, color: MUTED }}>Para: maya@quillfern.example</div>
          <div style={{ padding: "8px 20px", borderBottom: `1px solid ${LINE}`, fontWeight: 700 }}>{parts[0].replace("Subject: ", "")}</div>
          <div style={{ padding: "12px 20px", display: "grid", gap: 10, lineHeight: 1.5 }}>
            {parts.slice(1).map((p, i) => {
              const at = ats[i + 1];
              if (t < at) return null;
              return (
                <div key={i} style={{ whiteSpace: "pre-wrap", padding: "4px 8px", borderRadius: 8, background: hl(i + 1) ? INPUT_BG : undefined, ...rise(inn(t, at, 400), 6) }}>
                  {typed(p, t, at, 140)}
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 20, bottom: 16, display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ padding: "8px 20px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Enviar</span>
            <small style={{ color: MUTED }}>{t > 21000 ? "Borrador guardado" : ""}</small>
            <small style={{ marginLeft: 20, color: OK, fontWeight: 700 }}>{t > 19000 ? `${EMAIL_COUNTER.split(/\s+/).length - 3} palabras · 1 cifra · 1 pregunta` : ""}</small>
          </div>
        </div>
      </AppWindow>
      {[
        { at: 600, k: "1 · Gracias y entusiasmo" },
        { at: 5000, k: "2 · Una cifra + su razón" },
        { at: 11000, k: "3 · Dudas del paquete y revisión" },
        { at: 16000, k: "4 · Propón una llamada" },
      ].map((s, i) => (
        <div key={s.k} style={{ ...panel, left: 950, top: 70 + i * 120, width: 270, padding: "14px 16px", fontWeight: 800, fontSize: 15, ...rise(inn(t, s.at, 400), 10), ...ring(hl(i + 2)) }}>
          {s.k}
        </div>
      ))}
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ── 17 · La llamada en 6 pasos ────────────────────────────
function Llamada({ t }: SceneProps) {
  const steps = [
    { at: 0, k: "Abre", s: "I'm really excited about the role and I want to make this work." },
    { at: 5000, k: "Pide", s: "…I was expecting a base of eighty-four thousand five hundred euros." },
    { at: 10000, k: "Calla", s: "Cuenta hasta 7. No rellenes el silencio." },
    { at: 16000, k: "Otras palancas", s: "…a sign-on bonus, more equity or a review at six months, in writing?" },
    { at: 21500, k: "Cierra con condición", s: "If we can get to eighty thousand with a three-thousand sign-on, I'm ready to sign this week." },
    { at: 24500, k: "Por escrito", s: "Could you send me the updated offer in writing?" },
  ];
  const sil = prog(t, 10500, 15500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 60, top: 40, width: 760, display: "grid", gap: 10 }}>
        {steps.map((s, i) => {
          const on = t >= s.at && t < (steps[i + 1]?.at ?? 28000);
          return (
            <div key={s.k} style={{ ...panel, position: "relative", display: "flex", gap: 14, alignItems: "center", padding: "12px 18px", opacity: t >= s.at ? 1 : 0.25, ...ring(on) }}>
              <b style={{ width: 34, height: 34, borderRadius: "50%", background: t >= s.at ? LIME : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", flex: "none" }}>{i + 1}</b>
              <span style={{ minWidth: 0 }}>
                <b style={{ fontSize: 16 }}>{s.k}</b>
                <div style={{ fontSize: 14, color: "#3d3950", marginTop: 2 }}>{t >= s.at ? (i === 2 ? s.s : `«${s.s}»`) : ""}</div>
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ ...panel, left: 860, top: 120, width: 360, height: 420, display: "grid", placeItems: "center", padding: 20, ...pop(inn(t, 10000, 500)) }}>
        <b style={{ fontSize: 18 }}>Silencio</b>
        <svg width="220" height="220" viewBox="0 0 220 220" aria-hidden>
          <circle cx="110" cy="110" r="90" stroke="#eceaf4" strokeWidth="16" fill="none" />
          <circle cx="110" cy="110" r="90" stroke={WARN} strokeWidth="16" fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 90} strokeDashoffset={2 * Math.PI * 90 * (1 - sil)} transform="rotate(-90 110 110)" />
          <text x="110" y="128" textAnchor="middle" fontSize="64" fontWeight="800" fill={INK}>
            {Math.min(7, Math.floor(sil * 7) + (sil > 0 ? 1 : 0))}
          </text>
        </svg>
        <small style={{ color: MUTED, textAlign: "center" }}>Quien rellena el silencio, cede.</small>
      </div>
    </div>
  );
}

// ── 18 · Objeciones: ensayo con Claude ────────────────────
function Objeciones({ t }: SceneProps) {
  const rounds = [
    { at: 1500, r: "That's above our band for this level.", a: "I understand. What's the top of the band? And beyond base, where do you have flexibility?", s: 4 },
    { at: 11000, r: "We don't usually negotiate base.", a: "I appreciate that. Then could we look at a six-month review in writing and the learning budget?", s: 5 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="claude.ai/project · Negociación Quillfern" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project input="Responde a Claude…">
          {rounds.map((r) =>
            t < r.at ? null : (
              <div key={r.at} style={{ display: "grid", gap: 8 }}>
                <div style={{ maxWidth: "70%", padding: "10px 14px", borderRadius: 14, background: "#fff", border: "1px solid #dedad0", fontSize: 14, ...rise(inn(t, r.at, 400), 8) }}>
                  <small style={{ color: MUTED }}>Recruiter (Claude)</small>
                  <br />«{r.r}»
                </div>
                {t > r.at + 2500 && (
                  <div style={{ justifySelf: "end", maxWidth: "70%", padding: "10px 14px", borderRadius: 14, background: "#ebe7dc", fontSize: 14, ...rise(inn(t, r.at + 2500, 400), 8) }}>
                    {typed(r.a, t, r.at + 2600, 45)}
                  </div>
                )}
                {t > r.at + 6000 && (
                  <div style={{ maxWidth: "70%", padding: "10px 14px", borderRadius: 14, background: "#eef8e3", fontSize: 13.5, ...rise(inn(t, r.at + 6000, 400), 8) }}>
                    <b>Nota {r.s}/5.</b> {r.s === 4 ? "Bien: no cedes y preguntas el techo. Mejor: añade tu razón en una frase («given the scope we discussed…»)." : "Perfecto: pasas a palancas que no son sueldo y pides que conste por escrito."}
                  </div>
                )}
              </div>
            ),
          )}
        </ClaudeShell>
      </AppWindow>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 19 · Ofertas que caducan ──────────────────────────────
function Exploding({ t }: SceneProps) {
  const left = Math.max(0, 48 - prog(t, 0, 4500) * 6);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 60, top: 60, width: 420, height: 560, padding: 24, display: "grid", alignContent: "start", justifyItems: "center", ...rise(inn(t, 0, 500), 18) }}>
        <small style={{ color: MUTED }}>La oferta caduca en</small>
        <b style={{ fontSize: 76, color: t > 4500 ? OK : BAD, fontFamily: "ui-monospace, Menlo, monospace" }}>{t > 4500 ? "vie. 11" : `${Math.floor(left)}:00 h`}</b>
        <small style={{ color: MUTED }}>{t > 4500 ? "Prórroga pedida… y concedida" : "«We'd need an answer by Wednesday»"}</small>
        <div style={{ marginTop: 30, width: "100%", display: "grid", gap: 10 }}>
          {["Presión, no una regla", "Pide hasta el viernes", "Pregunta por qué hay plazo", "Decide con el comparador"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, fontSize: 15, ...rise(inn(t, 1000 + i * 3500, 400), 6) }}>
              <b style={{ color: LIME }}>✓</b> {x}
            </div>
          ))}
        </div>
      </div>
      {[
        { at: 4500, to: "Para Quillfern", s: "Thank you, I'm very excited about this. I'm in the final stage with another company and I want to give you a considered yes. Could I have until Friday the eleventh to reply? Is there a specific reason for the deadline?" },
        { at: 10000, to: "Para Brightmoss", s: "I've received an offer with a deadline of Friday the eleventh. You're my first choice, so I wanted to let you know. Is there any way to speed up the next steps?" },
      ].map((m, i) => (
        <div key={m.to} style={{ ...panel, left: 520, top: 60 + i * 280, width: 700, padding: 22, ...rise(inn(t, m.at, 500), 16) }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Glyph k="mail" size={28} />
            <b>{m.to}</b>
          </div>
          <div style={{ marginTop: 10, fontSize: 15, lineHeight: 1.5 }}>«{typed(m.s, t, m.at + 300, 60)}»</div>
        </div>
      ))}
      <Toast t={t} at={15500} until={22000} x={600} y={630} tone="ok">
        ✓ Sin prórroga: decide con el comparador
      </Toast>
    </div>
  );
}

// ── 20 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3000, title: "Dar el primer número", fix: "Pide el rango", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Pues… ¿unos 65.000?»</span>, good: <span style={{ fontSize: 13.5 }}>«Could you share the range for this role?»</span> },
        { at: 8000, title: "Mirar sólo la base", fix: "Valor total año 1", bad: <b style={{ fontSize: 34, color: BAD }}>85.000</b>, good: <b style={{ fontSize: 34, color: OK }}>65.035</b> },
        { at: 13000, title: "Aceptar en la llamada", fix: "Gracias, y por escrito", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«¡Sí, perfecto, acepto!»</span>, good: <span style={{ fontSize: 13.5 }}>«Could you send me the updated offer in writing?»</span> },
        { at: 18000, title: "Negociar por chat", fix: "Email abre, llamada cierra", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Diez mensajes de Slack con cifras sueltas.</span>, good: <span style={{ fontSize: 13.5 }}>Un email con la cifra y 20 minutos de llamada.</span> },
      ]}
    />
  );
}

// ── 21 · El resultado, por escrito ────────────────────────
function Prueba({ t }: SceneProps) {
  const A = OFFERS[1];
  const B = OFFERS[3];
  const rows: [string, string, string, number][] = [
    ["Base", eur(A.base), eur(B.base), 4000],
    ["Bono de firma", "—", eur(B.sign), 5500],
    ["Opciones", "3.000", "4.000", 7000],
    ["Formación", eur(A.learn), eur(B.learn), 9500],
    ["Revisión salarial", "—", "a 6 meses, con criterios", 11000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 760, padding: 26, ...rise(inn(t, 0, 500), 18) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="doc" size={34} />
          <b style={{ fontSize: 19 }}>Quillfern · Offer letter v2</b>
          <Tag tone="ok" style={{ marginLeft: "auto" }}>Por escrito ✓</Tag>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "200px 160px 1fr", marginTop: 16, fontSize: 15 }}>
          {["", "Antes", "Después"].map((h) => (
            <b key={h} style={{ padding: "6px 0", color: MUTED, borderBottom: `1px solid ${LINE}` }}>
              {h}
            </b>
          ))}
          {rows.map(([k, a, b, at]) => (
            <div key={k} style={{ display: "contents" }}>
              <span style={{ padding: "10px 0", borderBottom: `1px solid ${LINE}`, opacity: inn(t, at, 400) }}>{k}</span>
              <span style={{ padding: "10px 0", borderBottom: `1px solid ${LINE}`, color: "#9a96ad", textDecoration: "line-through", opacity: inn(t, at, 400) }}>{a}</span>
              <b style={{ padding: "10px 0", borderBottom: `1px solid ${LINE}`, color: OK, opacity: inn(t, at, 400) }}>{b}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 50, width: 360, padding: 24, textAlign: "center", ...rise(inn(t, 14000, 500), 18), ...ring(t > 14000) }}>
        <small style={{ color: MUTED }}>Valor total año 1</small>
        <b style={{ display: "block", fontSize: 40, color: OK }}>{eur(count(t, 14000, 16500, total(A), total(B)))}</b>
        <small style={{ color: MUTED }}>antes {eur(total(A))} · +{eur(total(B) - total(A))}</small>
      </div>
      <div style={{ ...panel, left: 860, top: 260, width: 360, padding: 20, fontSize: 14, lineHeight: 1.5, ...rise(inn(t, 15000, 500), 18) }}>
        <b>Escalera usada</b>
        <div>84.500 → 82.500 (+ revisión a 6 meses) → 80.000 + 3.000 de firma + 1.000 opciones</div>
        <small style={{ color: MUTED }}>Nunca por debajo de 74.000. Cada paso, a cambio de algo.</small>
      </div>
      <Turn t={t} at={17500} min={3} />
    </div>
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Tu ancla con datos, tus ofertas en valor total y la contraoferta lista"],
        ["El kit", "Comparador, guion, emails, prompts, lista de compensación y tarjeta"],
        ["Checklist", "Números, mercado, expectativas, comparador, email, llamada y por escrito"],
      ]}
      next="Lee tu contrato remoto con IA"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "tres-numeros": TresNumeros,
  levels: Levels,
  fuentes: Fuentes,
  ancla: Ancla,
  "primer-numero": PrimerNumero,
  historial: Historial,
  "total-comp": TotalComp,
  equity: Equity,
  comparador: Comparador,
  "claude-carta": ClaudeCarta,
  email: Email,
  llamada: Llamada,
  objeciones: Objeciones,
  exploding: Exploding,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (portada, «Tu turno», nota, errores, cierre)
// ══════════════════════════════════════════════════════════

function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const r = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#no-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="no-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#bef264" />
            <stop offset="1" stopColor="#65a30d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#d9f99d" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 54 : 64 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Learn", "Build", "Launch"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

function ErrorsRow({ t, heading, cards }: { t: number; heading: ReactNode; cards: ErrCard[] }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        const w = cards.length > 3 ? 272 : 340;
        const g = cards.length > 3 ? 22 : 40;
        const x0 = (1280 - cards.length * w - (cards.length - 1) * g) / 2;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: x0 + i * (w + g), width: w, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ fontSize: 15, color: INK }}>
              {fixed ? c.good : c.bad}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

function Closing({ t, items, next }: { t: number; items: [string, string][]; next: string }) {
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map(([k, v], i) => (
          <div key={k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#d9f99d" }}>0{i + 1}</span>
            <b>{k}</b>
            <small>{v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next} →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 15000 + i * 600, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16800, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}
