"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import {
  BRIEF_EXAMPLE,
  MERCADO,
  PISTA,
  SCENARIOS,
  forecast,
  kpis,
  unitEconomics,
  type Assumptions,
  type ForecastRow,
  type Scenario,
} from "@/lib/challenges/videos/business-plan-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 05 · Construye tu Business Plan con IA (PRO)
//  Las 22 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/business-plan-ia.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Ninguna cifra está escrita a mano: salen de forecast(), kpis() y
//  unitEconomics(), la misma cuenta que hacen las fórmulas del .xlsx que se
//  descarga, así que vídeo, hoja y plantillas cuadran.
// ══════════════════════════════════════════════════════════

const CLAUDE = "#d9774b";
const GREEN = "#188038";
const RED = "#d93025";
const VIOLET = "#5b4bf5";
const AMBER = "#ffb547";
const BLUE = "#1f4eaa";
const INK = "#2c2370";
const GAMMA = "#7b3fe4";

const BASE = SCENARIOS[1];
const ROWS = SCENARIOS.map((s) => forecast(s));
const K = ROWS.map((r) => kpis(r));
const U = unitEconomics(BASE);
const KB = K[1];
const KP = K[0];
const KO = K[2];

// ── Formatos (como los enseña la hoja en español) ─────────
function fmt(n: number): string {
  const r = Math.round(n);
  const s = Math.abs(r)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return r < 0 ? `−${s}` : s;
}
const eur = (n: number) => `${fmt(n)} €`;
const dec = (n: number, d = 1) => n.toFixed(d).replace(".", ",");
const pct = (n: number, d = 0) => `${dec(n * 100, d)} %`;

// ── Iconos propios (no son logotipos) ─────────────────────
type GlyphKind = "claude" | "sheets" | "doc" | "gamma" | "ine" | "csv" | "pdf" | "chatgpt" | "gemini" | "excel" | "liveplan" | "pitch" | "canva" | "google";
function Glyph({ kind, size = 40 }: { kind: GlyphKind; size?: number }) {
  const letter = (bg: string, l: string, fg = "#fff", r = 10) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect width="40" height="40" rx={r} fill={bg} />
      <text x="20" y="26.5" textAnchor="middle" fontSize="17" fontWeight="800" fill={fg} fontFamily="Inter, Arial, sans-serif">
        {l}
      </text>
    </svg>
  );
  const sheet = (bg: string, fold: string, inner: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h15l9 9v23a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill={bg} />
      <path d="M24 3v7a2 2 0 0 0 2 2h7z" fill={fold} />
      {inner}
    </svg>
  );
  switch (kind) {
    case "claude":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={CLAUDE} />
          <path d="M9 12.5a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H18l-6 5v-5h1a4 4 0 0 1-4-4z" fill="#fff" />
          <text x="20" y="22.5" textAnchor="middle" fontSize="12" fontWeight="800" fill={CLAUDE}>
            C
          </text>
        </svg>
      );
    case "sheets":
      return sheet(
        "#1e8e3e",
        "#81c995",
        <>
          <rect x="12" y="18" width="16" height="12" rx="1" fill="none" stroke="#fff" strokeWidth="2" />
          <path d="M12 24h16M19 18v12" stroke="#fff" strokeWidth="2" />
        </>,
      );
    case "doc":
      return sheet("#4285f4", "#a1c2fa", <path d="M13 19h14M13 24h14M13 29h9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />);
    case "csv":
      return sheet(
        "#0f9d8a",
        "#8fd8cc",
        <text x="20" y="30" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
          CSV
        </text>,
      );
    case "pdf":
      return sheet(
        "#d93025",
        "#f3a59d",
        <text x="20" y="30" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
          PDF
        </text>,
      );
    case "gamma":
      return letter(GAMMA, "G");
    case "ine":
      return letter("#8a1538", "INE", "#fff", 8);
    case "chatgpt":
      return letter("#10a37f", "◎");
    case "gemini":
      return letter("#4f8cff", "✦");
    case "excel":
      return letter("#1d6f42", "X");
    case "liveplan":
      return letter("#ff7a00", "L");
    case "pitch":
      return letter("#1b1b1f", "P");
    case "canva":
      return letter("#00b5d8", "C");
    case "google":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="15" fill="none" stroke="#4285f4" strokeWidth="5" strokeDasharray="70 25" />
          <path d="M20 20h14" stroke="#4285f4" strokeWidth="5" />
        </svg>
      );
  }
}

/** Etiqueta de estado dentro de un texto: supuesto (ámbar), del modelo (violeta), verificar (rojo). */
function Tag({ kind, glow = 0, children }: { kind: "sup" | "mod" | "ver" | "ok"; glow?: number; children?: ReactNode }) {
  const c = {
    sup: ["#ffe9bd", "#7a4d00", "SUPUESTO", "255,181,71"],
    mod: ["#e7e3ff", "#3c2fc0", "DEL MODELO", "91,75,245"],
    ver: ["#fde4e1", "#a52714", "VERIFICAR", "217,48,37"],
    ok: ["#e6f4ea", "#137333", "DEL DASHBOARD", "24,128,56"],
  }[kind];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        margin: "0 2px",
        padding: "0 6px",
        borderRadius: 6,
        background: c[0],
        color: c[1],
        fontWeight: 600,
        whiteSpace: "nowrap",
        boxShadow: glow > 0 ? `0 0 0 ${2 + glow * 2}px rgba(${c[3]},${0.35 + glow * 0.45})` : undefined,
      }}
    >
      {children}
      <b style={{ fontSize: 8.5, letterSpacing: "0.08em", opacity: 0.8 }}>{c[2]}</b>
    </span>
  );
}

const card: CSSProperties = { position: "absolute", borderRadius: 16, background: "#fff", boxShadow: "0 24px 70px rgba(20,14,70,.28)" };
const mono: CSSProperties = { fontFamily: "var(--axr-code, ui-monospace, SFMono-Regular, Menlo, monospace)" };

// ── Claude (recreación con nuestro trazo) ─────────────────
function ClaudeShell({
  children,
  input,
  focus,
  title,
  nav = "chat",
  tools,
  side,
}: {
  children: ReactNode;
  input?: ReactNode;
  focus?: boolean;
  title: ReactNode;
  nav?: "chat" | "proyectos";
  /** Píldora de «Búsqueda web» activada (0..1). */
  tools?: number;
  /** Panel lateral (artefacto, conocimiento del proyecto…). */
  side?: ReactNode;
}) {
  const navItem = (k: string, label: string) => (
    <span
      key={k}
      style={{
        padding: "7px 10px",
        borderRadius: 8,
        fontSize: 12.5,
        fontWeight: nav === k ? 700 : 500,
        background: nav === k ? "#e4ddcf" : undefined,
        color: "#3d392f",
      }}
    >
      {label}
    </span>
  );
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf8f3", color: "#29261f", fontSize: 13.5 }}>
      <aside style={{ width: 176, flex: "none", padding: "14px 10px", background: "#f0ece3", borderRight: "1px solid #e4dfd3", display: "grid", alignContent: "start", gap: 4 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <Glyph kind="claude" size={24} />
          <b style={{ fontSize: 14 }}>Claude</b>
        </span>
        <span style={{ padding: "8px 10px", borderRadius: 10, background: "#fff", border: "1px solid #e4dfd3", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>+ Nuevo chat</span>
        {navItem("chat", "Chats")}
        {navItem("proyectos", "Proyectos")}
        {navItem("artefactos", "Artefactos")}
        <small style={{ marginTop: 12, color: "#8a8475", fontSize: 10.5 }}>Recientes</small>
        {[82, 64, 72].map((w, i) => (
          <i key={i} style={{ display: "block", width: `${w}%`, height: 8, margin: "4px 10px", borderRadius: 5, background: "#e2ddd1" }} />
        ))}
      </aside>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ height: 40, flex: "none", display: "flex", alignItems: "center", padding: "0 20px", borderBottom: "1px solid #eee9de", fontSize: 12.5, fontWeight: 600, color: "#5d584c", gap: 8 }}>
          {title}
        </div>
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
            <div style={{ flex: 1, minHeight: 0, overflow: "hidden", padding: "14px 28px 0", display: "flex", flexDirection: "column", gap: 10 }}>{children}</div>
            {input !== undefined && (
              <div
                style={{
                  margin: "8px 28px 14px",
                  padding: "10px 14px 8px",
                  borderRadius: 16,
                  background: "#fff",
                  border: `1px solid ${focus ? CLAUDE : "#e2ddd2"}`,
                  boxShadow: focus ? "0 0 0 3px rgba(217,119,75,.15)" : "0 2px 8px rgba(0,0,0,.04)",
                }}
              >
                <div style={{ minHeight: 34, maxHeight: 74, overflow: "hidden", fontSize: 12.5, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{input}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <span style={{ width: 24, height: 24, display: "grid", placeItems: "center", borderRadius: 7, border: "1px solid #e2ddd2", fontSize: 14, color: "#6b6556" }}>+</span>
                  <span style={{ width: 24, height: 24, display: "grid", placeItems: "center", borderRadius: 7, border: "1px solid #e2ddd2", fontSize: 11, color: "#6b6556" }}>⚙</span>
                  {tools !== undefined && tools > 0 && (
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: 999,
                        background: "#e8f0fe",
                        color: "#1a56c4",
                        fontSize: 11,
                        fontWeight: 700,
                        ...pop(tools),
                      }}
                    >
                      ◍ Búsqueda web
                    </span>
                  )}
                  <span style={{ marginLeft: "auto", display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: 9, background: CLAUDE, color: "#fff", fontWeight: 800 }}>↑</span>
                </div>
              </div>
            )}
          </div>
          {side}
        </div>
      </div>
    </div>
  );
}

const ph = (s: string) => <span style={{ color: "#9a9486" }}>{s}</span>;

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ alignSelf: "flex-end", maxWidth: "78%", padding: "9px 14px", borderRadius: 14, background: "#ece6da", fontSize: 12, lineHeight: 1.45, whiteSpace: "pre-wrap", ...style }}>
      {children}
    </div>
  );
}

function Answer({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12.5, lineHeight: 1.5, ...style }}>
      <Glyph kind="claude" size={22} />
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  );
}

function TypingInput({ text, t, at, cps, tail = 200, until }: { text: string; t: number; at: number; cps: number; tail?: number; until?: number }) {
  if (until !== undefined && t >= until) return ph("Responde a Claude…");
  const s = typed(text, t, at, cps);
  if (!s) return ph("¿En qué puedo ayudarte hoy?");
  return (
    <span>
      {s.length > tail ? `…${s.slice(-tail)}` : s}
      <Caret t={t} color={CLAUDE} />
    </span>
  );
}

// ── Google Sheets (recreación con nuestro trazo) ──────────
const SH_HEAD = 104; // título + barra de herramientas + barra de fórmulas
const COL_H = 22;
const ROW_H = 26;
const ROW_HDR = 34;

type Tone = "neg" | "pos" | "head" | "key" | "dim" | "in" | "link" | "sec" | "bold";
type Cell = { v: string; tone?: Tone; o?: number; right?: boolean; /** El texto invade las celdas vacías de la derecha, como en Sheets. */ spill?: boolean };

/**
 * Una hoja de cálculo. `cols` son las letras visibles (pueden saltarse
 * columnas) y `rows` los números de fila visibles (pueden saltarse filas):
 * así se enseña la parte que importa sin falsear dónde está cada celda.
 */
function SheetApp({
  name,
  tabs,
  tab,
  cellRef,
  formula,
  caret,
  cols,
  widths,
  rows,
  cells,
  sel,
  range,
  t,
  overlay,
}: {
  name: string;
  tabs: string[];
  tab: number;
  cellRef: string;
  formula: ReactNode;
  caret?: boolean;
  cols: string[];
  widths: number[];
  rows: number[];
  cells: Record<string, Cell>;
  sel?: [string, number];
  range?: [string, number, string, number];
  t: number;
  overlay?: ReactNode;
}) {
  const xs: number[] = [];
  let acc = ROW_HDR;
  for (const w of widths) {
    xs.push(acc);
    acc += w;
  }
  const ci = (l: string) => cols.indexOf(l);
  const ri = (r: number) => rows.indexOf(r);
  const rowY = (i: number) => SH_HEAD + COL_H + i * ROW_H;
  const total = acc;
  const selC = sel ? ci(sel[0]) : -1;
  const selR = sel ? ri(sel[1]) : -1;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 12 }}>
      <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
        <Glyph kind="sheets" size={24} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>{name}</b>
          <span style={{ display: "flex", gap: 12, fontSize: 11, color: "#5f6368" }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas", "Extensiones"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 18, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: 30, margin: "0 10px", borderRadius: 16, background: "#edf2fa", display: "flex", alignItems: "center", gap: 14, padding: "0 14px", color: "#444746", fontSize: 11 }}>
        {["↶", "↷", "100 %", "€", "%", ".0", ".00", "123", "Arial", "10"].map((x) => (
          <span key={x}>{x}</span>
        ))}
        <span style={{ fontWeight: 700 }}>B</span>
        <span style={{ fontStyle: "italic" }}>I</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 74, height: 30, display: "flex", alignItems: "center", borderBottom: "1px solid #e1e3e1" }}>
        <span style={{ width: 70, flex: "none", padding: "0 10px", color: "#444746", borderRight: "1px solid #e1e3e1" }}>{cellRef}</span>
        <i style={{ padding: "0 10px", color: "#80868b", fontStyle: "italic", fontFamily: "Georgia, serif" }}>fx</i>
        <span style={{ ...mono, fontSize: 11.5, whiteSpace: "nowrap", overflow: "hidden" }}>
          {formula}
          {caret && <Caret t={t} color="#1a73e8" />}
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, top: SH_HEAD, width: total, height: COL_H, background: "#f8f9fa", borderBottom: "1px solid #c7c7c7" }}>
        {widths.map((w, c) => (
          <span
            key={c}
            style={{
              position: "absolute",
              left: xs[c],
              width: w,
              height: COL_H,
              display: "grid",
              placeItems: "center",
              fontSize: 10.5,
              color: "#5f6368",
              borderLeft: "1px solid #e1e3e1",
              background: selC === c ? "#d3e3fd" : undefined,
            }}
          >
            {cols[c]}
          </span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div key={r} style={{ position: "absolute", left: 0, top: rowY(i), width: total, height: ROW_H, borderBottom: "1px solid #e8eaed" }}>
          <span style={{ position: "absolute", left: 0, width: ROW_HDR, height: ROW_H, display: "grid", placeItems: "center", fontSize: 10.5, color: "#5f6368", background: selR === i ? "#d3e3fd" : "#f8f9fa", borderRight: "1px solid #c7c7c7" }}>
            {r}
          </span>
          {widths.map((w, c) => {
            const key = `${cols[c]}${r}`;
            const cell = cells[key];
            const tone = cell?.tone;
            const num = cell && (cell.right ?? /^[−-]?[\d.,]+( ?[€%])?$/.test(cell.v));
            return (
              <span
                key={key}
                style={{
                  position: "absolute",
                  left: xs[c],
                  width: w,
                  height: ROW_H,
                  padding: "0 6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: num ? "flex-end" : "flex-start",
                  borderLeft: "1px solid #e8eaed",
                  whiteSpace: "nowrap",
                  overflow: cell?.spill ? "visible" : "hidden",
                  zIndex: cell?.spill ? 1 : undefined,
                  fontWeight: tone === "head" || tone === "sec" || tone === "bold" || tone === "in" || tone === "key" ? 700 : 400,
                  color:
                    tone === "neg" ? RED : tone === "pos" ? GREEN : tone === "dim" ? "#80868b" : tone === "in" ? BLUE : tone === "link" ? "#137333" : tone === "head" ? "#fff" : tone === "sec" ? INK : "#202124",
                  background: tone === "head" ? INK : tone === "key" ? "#fff4dc" : tone === "in" ? "#dcebff" : tone === "sec" ? "#eeebfb" : undefined,
                  fontStyle: tone === "dim" ? "italic" : undefined,
                  fontSize: tone === "dim" ? 10.5 : undefined,
                  opacity: cell?.o ?? 1,
                }}
              >
                {cell?.v}
              </span>
            );
          })}
        </div>
      ))}
      {range && ci(range[0]) >= 0 && (
        <div
          style={{
            position: "absolute",
            left: xs[ci(range[0])],
            top: rowY(ri(range[1])),
            width: xs[ci(range[2])] + widths[ci(range[2])] - xs[ci(range[0])],
            height: (ri(range[3]) - ri(range[1]) + 1) * ROW_H,
            border: "2px dashed #1a73e8",
            background: "rgba(26,115,232,.07)",
            pointerEvents: "none",
          }}
        />
      )}
      {selC >= 0 && selR >= 0 && (
        <div style={{ position: "absolute", left: xs[selC] - 1, top: rowY(selR) - 1, width: widths[selC] + 2, height: ROW_H + 2, border: "2px solid #1a73e8", pointerEvents: "none" }}>
          <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: "#1a73e8", border: "1px solid #fff" }} />
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 32, display: "flex", alignItems: "center", gap: 2, padding: "0 12px", background: "#f8f9fa", borderTop: "1px solid #e1e3e1", overflow: "hidden" }}>
        <span style={{ marginRight: 8, color: "#5f6368" }}>+ ≡</span>
        {tabs.map((x, i) => (
          <span key={x} style={{ padding: "5px 12px", borderRadius: 6, fontSize: 11.5, whiteSpace: "nowrap", fontWeight: i === tab ? 700 : 500, color: i === tab ? "#0b57d0" : "#444746", background: i === tab ? "#e1e9f7" : undefined }}>
            {x}
          </span>
        ))}
      </div>
      {overlay}
    </div>
  );
}

/** Centro de una celda de un SheetApp dentro de un AppWindow en (x0, y0), en coordenadas del escenario. */
function cellAt(x0: number, y0: number, cols: string[], widths: number[], rows: number[], l: string, r: number): [number, number] {
  const c = cols.indexOf(l);
  const i = rows.indexOf(r);
  const x = x0 + ROW_HDR + widths.slice(0, c).reduce((a, b) => a + b, 0) + widths[c] / 2;
  const y = y0 + 40 + SH_HEAD + COL_H + i * ROW_H + ROW_H / 2;
  return [x, y];
}

const TABS = ["Instrucciones", "Dashboard", "Supuestos", "Mercado", "Previsión", "Unit economics", "Escenarios"];
const MODEL_NAME = "Pista · Modelo 24 m · v0";
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const MONTH_COLS = "CDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// ── El gráfico de caja de los tres escenarios ────────────
const SCN_COLORS = [RED, VIOLET, GREEN];
function CashChart({ w, h, reveal = [1, 1, 1], dark, marks }: { w: number; h: number; reveal?: number[]; dark?: boolean; marks?: ReactNode }) {
  const pad = { l: 58, r: 74, t: 12, b: 22 };
  const all = ROWS.flat().map((r) => r.caja);
  const vmax = Math.max(...all);
  const vmin = Math.min(0, ...all);
  const x = (m: number) => pad.l + ((m - 1) / 23) * (w - pad.l - pad.r);
  const y = (v: number) => pad.t + ((vmax - v) / (vmax - vmin)) * (h - pad.t - pad.b);
  const ink = dark ? "#d9d5f5" : "#5f6368";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden style={{ overflow: "visible" }}>
      {[vmax, vmax / 2, 0, vmin].map((v, i) => (
        <g key={i}>
          <line x1={pad.l} x2={w - pad.r} y1={y(v)} y2={y(v)} stroke={ink} strokeOpacity={v === 0 ? 0.7 : 0.15} strokeDasharray={v === 0 ? undefined : "3 4"} />
          <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" fontSize="10" fill={ink}>
            {v === 0 ? "0 €" : `${fmt(v / 1000)} k€`}
          </text>
        </g>
      ))}
      {[1, 6, 12, 18, 24].map((m) => (
        <text key={m} x={x(m)} y={h - 4} textAnchor="middle" fontSize="10" fill={ink}>
          mes {m}
        </text>
      ))}
      {ROWS.map((rows, si) => {
        const n = Math.max(0, Math.min(24, reveal[si] * 24));
        if (n < 1) return null;
        const pts = rows.filter((r) => r.mes <= Math.ceil(n)).map((r) => `${x(r.mes)},${y(r.caja)}`);
        const last = rows[Math.min(23, Math.ceil(n) - 1)];
        return (
          <g key={si}>
            <polyline points={pts.join(" ")} fill="none" stroke={SCN_COLORS[si]} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
            {n >= 24 && (
              <text x={x(24) + 6} y={y(last.caja) + 4} fontSize="11" fontWeight="700" fill={SCN_COLORS[si]}>
                {SCENARIOS[si].label}
              </text>
            )}
          </g>
        );
      })}
      {marks}
    </svg>
  );
}
function cashXY(w: number, h: number, si: number, m: number): [number, number] {
  const pad = { l: 58, r: 74, t: 12, b: 22 };
  const all = ROWS.flat().map((r) => r.caja);
  const vmax = Math.max(...all);
  const vmin = Math.min(0, ...all);
  const x = pad.l + ((m - 1) / 23) * (w - pad.l - pad.r);
  const y = pad.t + ((vmax - ROWS[si][m - 1].caja) / (vmax - vmin)) * (h - pad.t - pad.b);
  return [x, y];
}

function Kpi({ k, v, tone = "#fff4dc", style }: { k: string; v: string; tone?: string; style?: CSSProperties }) {
  return (
    <div style={{ padding: "10px 14px", borderRadius: 12, background: tone, display: "grid", gap: 2, ...style }}>
      <small style={{ fontSize: 11, color: "#6b6880" }}>{k}</small>
      <b style={{ fontSize: 21, letterSpacing: "-0.02em", color: INK }}>{v}</b>
    </div>
  );
}

function Callout({ x, y, p, children, tone = INK, w }: { x: number; y: number; p: number; children: ReactNode; tone?: string; w?: number }) {
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        padding: "9px 13px",
        borderRadius: 12,
        background: tone,
        color: "#fff",
        fontSize: 13.5,
        fontWeight: 600,
        lineHeight: 1.35,
        boxShadow: "0 14px 36px rgba(0,0,0,.25)",
        zIndex: 3,
        ...pop(p),
      }}
    >
      {children}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  01 · Intro
// ══════════════════════════════════════════════════════════
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7600));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu Business Plan con IA en 45 minutos".split(" ");
  const out = 1 - prog(t, 9300, 10000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#bp-pro-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="bp-pro-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#b9b2ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · PRO
        </span>
        <h1>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Plan de 11 secciones", "Modelo a 24 meses", "3 escenarios"].map((p, i) => (
            <span key={p} style={{ ...pop(inn(t, 3600 + i * 380, 500)), fontSize: 16 }}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  02 · El resultado
// ══════════════════════════════════════════════════════════
const SECTIONS = [
  "Resumen ejecutivo",
  "Problema y cliente",
  "Solución y propuesta de valor",
  "Mercado: TAM, SAM y SOM",
  "Competencia",
  "Modelo de ingresos",
  "Plan comercial",
  "Operaciones y equipo",
  "Plan financiero",
  "Riesgos e hipótesis",
  "Financiación y uso de fondos",
];

function Resultado({ t }: SceneProps) {
  const reveal = prog(t, 6000, 12500);
  const tiles = [
    { k: "Equilibrio (base)", v: `mes ${KB.equilibrio}`, at: 11400 },
    { k: "Caja mínima", v: eur(KB.cajaMinima), at: 12000 },
    { k: "LTV / CAC", v: dec(U.ratio), at: 12600 },
    { k: "CAC", v: eur(U.cac), at: 13200 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...card, left: 50, top: 40, width: 390, height: 600, padding: "24px 28px", ...rise(inn(t, 0, 700), 40) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph kind="doc" size={26} />
          <small style={{ color: "#6c6880", fontSize: 12 }}>plantilla-plan-de-negocio.docx</small>
        </div>
        <h3 style={{ margin: "12px 0 14px", fontSize: 24, letterSpacing: "-0.03em", color: INK }}>Plan de negocio · Pista</h3>
        {SECTIONS.map((s, i) => {
          const p = inn(t, 600 + i * 380, 380);
          return (
            <div key={s} style={{ marginBottom: 8, ...rise(p, 8) }}>
              <b style={{ fontSize: 12.5 }}>
                {i + 1}. {s}
              </b>
              <i style={{ display: "block", height: 5, marginTop: 4, width: `${86 - (i % 3) * 14}%`, borderRadius: 4, background: "#ebe9f4" }} />
            </div>
          );
        })}
      </div>
      <AppWindow x={470} y={40} w={760} h={420} url="docs.google.com/spreadsheets · Dashboard" style={rise(inn(t, 4600, 700), 40)}>
        <div style={{ position: "absolute", inset: 0, padding: "14px 20px", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph kind="sheets" size={22} />
            <b style={{ fontSize: 15, fontWeight: 600 }}>Caja a 24 meses · tres escenarios</b>
          </div>
          <div style={{ display: "flex", gap: 8, margin: "10px 0 4px" }}>
            {tiles.map((x) => (
              <Kpi key={x.k} k={x.k} v={x.v} style={{ flex: 1, ...pop(inn(t, x.at, 500)) }} />
            ))}
          </div>
          <CashChart w={716} h={250} reveal={[reveal, reveal, reveal]} />
        </div>
      </AppWindow>
      <div style={{ ...card, left: 470, top: 486, width: 370, height: 154, padding: "16px 18px", display: "flex", gap: 14, ...rise(inn(t, 17000, 600), 30) }}>
        <Glyph kind="pdf" size={46} />
        <div>
          <b style={{ fontSize: 15 }}>Resumen ejecutivo · 1 página</b>
          <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "#6c6880", lineHeight: 1.45 }}>
            Problema, solución, cliente, indicadores, escenarios y qué necesitas. Listo para un banco.
          </p>
        </div>
      </div>
      <div style={{ ...card, left: 860, top: 486, width: 370, height: 154, padding: "16px 18px", display: "flex", gap: 14, ...rise(inn(t, 17800, 600), 30) }}>
        <Glyph kind="csv" size={46} />
        <div>
          <b style={{ fontSize: 15 }}>Registro de hipótesis</b>
          <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "#6c6880", lineHeight: 1.45 }}>
            Cada supuesto con su celda, umbral de éxito y un experimento de 14 días.
          </p>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  03 · Tres herramientas por trabajo
// ══════════════════════════════════════════════════════════
type Opt = { g: GlyphKind; name: string; why: string; plan: string };
const JOBS: { job: string; at: number; pick: number; reason: string; opts: Opt[] }[] = [
  {
    job: "Investigar y redactar",
    at: 5500,
    pick: 0,
    reason: "El brief y las reglas viven en el proyecto: cada chat los aplica.",
    opts: [
      { g: "claude", name: "Claude", why: "Proyectos + búsqueda web + artefactos", plan: "Gratis · Pro 20 $/mes" },
      { g: "chatgpt", name: "ChatGPT", why: "Proyectos y deep research", plan: "Gratis · Plus 20 $/mes" },
      { g: "gemini", name: "Gemini", why: "Integrado con Docs y Sheets", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
  },
  {
    job: "Modelo financiero",
    at: 13500,
    pick: 0,
    reason: "Gratis, abre el .xlsx con fórmulas y se comparte como lector.",
    opts: [
      { g: "sheets", name: "Google Sheets", why: "Importa el modelo sin perder nada", plan: "Gratis" },
      { g: "excel", name: "Excel", why: "Estándar de bancos y asesorías", plan: "Web gratis · 365 99 €/año" },
      { g: "liveplan", name: "LivePlan", why: "Previsiones guiadas para bancos", plan: "Desde 8 $/mes (anual)" },
    ],
  },
  {
    job: "Presentar el resumen",
    at: 20500,
    pick: 0,
    reason: "Maqueta el one-pager sin diseñar y respeta tus cifras.",
    opts: [
      { g: "gamma", name: "Gamma", why: "Texto → one-pager o deck", plan: "Gratis · 400 créditos" },
      { g: "pitch", name: "Pitch", why: "Decks con analítica de lectura", plan: "Gratis · Plus 10 €/mes" },
      { g: "canva", name: "Canva", why: "Plantillas de pitch deck", plan: "Gratis · Pro 110 €/año" },
    ],
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 44, fontSize: 38 }}>
        3 trabajos · 3 opciones · <em>1 elegida</em>
      </h2>
      {JOBS.map((j, ji) => {
        const x = 40 + ji * 410;
        const chosen = inn(t, j.at, 600);
        return (
          <div key={j.job} style={{ ...card, left: x, top: 122, width: 390, height: 500, padding: "18px 18px", background: "#fbfaff", ...rise(inn(t, 700 + ji * 350, 600), 30) }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", color: VIOLET }}>TRABAJO {ji + 1}</span>
            <h3 style={{ margin: "4px 0 16px", fontSize: 25, letterSpacing: "-0.02em", color: INK }}>{j.job}</h3>
            {j.opts.map((o, oi) => {
              const isPick = oi === j.pick;
              const on = isPick ? chosen : 0;
              return (
                <div
                  key={o.name}
                  style={{
                    position: "relative",
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    padding: "16px 14px",
                    marginBottom: 14,
                    borderRadius: 12,
                    background: "#fff",
                    border: `2px solid ${on > 0.5 ? VIOLET : "#ebe9f4"}`,
                    opacity: chosen > 0.5 && !isPick ? 0.55 : 1,
                    transform: `scale(${1 + on * 0.03})`,
                  }}
                >
                  <Glyph kind={o.g} size={46} />
                  <span style={{ display: "grid", gap: 3, minWidth: 0 }}>
                    <b style={{ fontSize: 19 }}>{o.name}</b>
                    <small style={{ fontSize: 14, color: "#4b4860" }}>{o.why}</small>
                    <small style={{ fontSize: 13, color: "#0b7a6b", fontWeight: 700 }}>{o.plan}</small>
                  </span>
                  {isPick && on > 0 && (
                    <span style={{ position: "absolute", right: 10, top: -9, padding: "2px 8px", borderRadius: 999, background: VIOLET, color: "#fff", fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", ...pop(on) }}>
                      ELEGIDA
                    </span>
                  )}
                </div>
              );
            })}
            <p style={{ margin: "10px 2px 0", fontSize: 16.5, lineHeight: 1.45, color: INK, fontWeight: 600, ...rise(inn(t, j.at + 900, 500), 10) }}>
              ✓ {j.reason}
            </p>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  04 · Enlaces y cuentas
// ══════════════════════════════════════════════════════════
const LINKS: { g: GlyphKind; url: string; what: string; plan: string; at: number }[] = [
  { g: "claude", url: "claude.ai/login?plan=free", what: "Proyecto, investigación y redacción", plan: "Gratis · hasta 5 proyectos", at: 3500 },
  { g: "sheets", url: "sheets.new", what: "El modelo financiero (con tu cuenta de Google)", plan: "Gratis", at: 8000 },
  { g: "ine", url: "ine.es → INEbase → DIRCE", what: "Empresas por estrato de asalariados", plan: "Sin registro", at: 10500 },
  { g: "gamma", url: "gamma.app/signup", what: "El one-pager del final", plan: "Gratis · 400 créditos", at: 13000 },
  { g: "pdf", url: "Pack de descargas · 5 archivos", what: ".xlsx · .docx · .md · .csv · .pdf", plan: "Incluido", at: 17500 },
];

function Cuentas({ t }: SceneProps) {
  const x0 = 170;
  const y0 = 150;
  const step = 84;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: x0 - 30, top: 56, width: 1000, height: 560, padding: "26px 34px", boxShadow: "0 30px 80px rgba(41,29,112,.18)", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "6px 0 18px", fontSize: 30, letterSpacing: "-0.03em", color: INK }}>Ábrelos ahora, cada uno en su pestaña</h3>
        {LINKS.map((l, i) => {
          const done = t > l.at + 600;
          return (
            <div
              key={l.url}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                height: 70,
                marginBottom: step - 70,
                padding: "0 16px",
                borderRadius: 14,
                border: `1px solid ${done ? "#bfe7dd" : "#ebe9f4"}`,
                background: done ? "#f1fbf8" : "#fff",
                ...rise(inn(t, 500 + i * 250), 12),
              }}
            >
              <span style={{ width: 26, height: 26, display: "grid", placeItems: "center", borderRadius: 8, border: `2px solid ${done ? "#0f9d8a" : "#cfcbe3"}`, background: done ? "#0f9d8a" : undefined, color: "#fff", fontWeight: 800 }}>
                {done ? "✓" : ""}
              </span>
              <Glyph kind={l.g} size={36} />
              <span style={{ display: "grid", gap: 3, flex: 1 }}>
                <b style={{ ...mono, fontSize: 16, color: "#1a56c4" }}>{l.url}</b>
                <small style={{ fontSize: 13.5, color: "#6c6880" }}>{l.what}</small>
              </span>
              <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>{l.plan}</span>
            </div>
          );
        })}
      </div>
      <Cursor
        t={t}
        path={[
          [1200, [1000, 640]],
          [3200, [x0 + 200, y0 + 40]],
          [7600, [x0 + 200, y0 + 40]],
          [8000, [x0 + 150, y0 + 40 + step]],
          [10100, [x0 + 150, y0 + 40 + step]],
          [10500, [x0 + 200, y0 + 40 + step * 2]],
          [12600, [x0 + 200, y0 + 40 + step * 2]],
          [13000, [x0 + 180, y0 + 40 + step * 3]],
          [17100, [x0 + 180, y0 + 40 + step * 3]],
          [17500, [x0 + 240, y0 + 40 + step * 4]],
          [20000, [x0 + 300, y0 + 40 + step * 4 + 30]],
        ]}
        clicks={[3500, 8000, 10500, 13000, 17500]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  05 · El brief
// ══════════════════════════════════════════════════════════
const NUM_RE = /(\d[\d.]*(?:,\d+)?\s?(?:€|%)?(?:\/plaza|\/mes)?(?: por plaza y mes)?)/g;

function Brief({ t }: SceneProps) {
  const lines = BRIEF_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const hl = inn(t, 10000, 600);
  const flag = inn(t, 16500, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={820} h={610} url="Editor de texto · brief.md" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, padding: "20px 28px", background: "#fffdf7", fontSize: 15, lineHeight: 1.45 }}>
          <div style={{ ...mono, color: "#9a9486", fontSize: 12, marginBottom: 8 }}># Brief de contexto · Pista (ejemplo ficticio)</div>
          {lines.map((l, i) => {
            const at = 1200 + i * 650;
            const txt = typed(l.v, t, at + 200, 90);
            const p = inn(t, at, 250);
            if (p <= 0) return null;
            const isFlag = i === 5;
            const parts = txt.split(NUM_RE);
            return (
              <div key={l.k} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px dashed #ece7da", opacity: p }}>
                <b style={{ width: 178, flex: "none", color: INK, fontSize: 14 }}>{l.k}:</b>
                <span style={{ flex: 1 }}>
                  {parts.map((s, j) =>
                    j % 2 === 1 ? (
                      <mark key={j} style={{ background: `rgba(255,213,79,${hl * 0.85})`, borderRadius: 4, padding: `0 ${hl * 2}px`, fontWeight: hl > 0.5 ? 700 : 400, color: "inherit" }}>
                        {s}
                      </mark>
                    ) : (
                      <span key={j}>{s}</span>
                    ),
                  )}
                  {isFlag && flag > 0 && (
                    <span style={{ marginLeft: 6, ...pop(flag), display: "inline-block" }}>
                      <Tag kind="sup" glow={Math.sin(t / 200) * 0.5 + 0.5}>
                        ¿cuánto les cuesta?
                      </Tag>
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </AppWindow>
      <div style={{ ...card, left: 900, top: 60, width: 330, padding: "20px 22px", ...rise(inn(t, 10000, 600), 20) }}>
        <span className="axr-vs__card-kicker">Los números del brief</span>
        {[
          ["Precio", "79 €/plaza/mes"],
          ["Coste variable", "23 €/plaza/mes"],
          ["Captación", "1.500 €/mes"],
          ["Caja inicial", "20.000 €"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0eef6", ...rise(inn(t, 10600 + i * 500), 8) }}>
            <span style={{ color: "#6c6880" }}>{k}</span>
            <b style={{ color: INK }}>{v}</b>
          </div>
        ))}
      </div>
      <div style={{ ...card, left: 900, top: 350, width: 330, padding: "18px 22px", background: "#fff8e8", ...rise(flag, 20) }}>
        <b style={{ color: "#7a4d00", fontSize: 15 }}>Lo que no sabes, marcado</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#5d4a1f" }}>
          Cada hueco es una hipótesis. Irá al registro con su experimento.
        </p>
      </div>
      <Toast t={t} at={20800} until={24000} x={330} y={600} tone="ok">
        ✓ Guardado · brief.md
      </Toast>
      <Keys t={t} at={20500} label="⌘ S" x={460} y={540} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  06 · El proyecto de Claude
// ══════════════════════════════════════════════════════════
const INSTR_LINES = [
  "Eres analista de negocio para empresas pequeñas y startups.",
  "Reglas fijas:",
  "1. Las cifras salen SOLO del modelo financiero o del brief.",
  "2. Datos de mercado con fuente exacta (organismo, tabla, fecha).",
  "   Si no la tienes: [VERIFICAR]. Nunca inventes estudios.",
  "3. El SOM se calcula de abajo arriba, con el embudo.",
  "4. Español de España, frases cortas, sin jerga.",
  "5. Secciones del plan en un artefacto con encabezados ##.",
  "6. Fiscal, laboral o legal: confírmalo con una asesoría.",
];

function Proyecto({ t }: SceneProps) {
  const phase = t < 4500 ? 0 : t < 8500 ? 1 : 2;
  const name = typed("Pista · Plan de negocio", t, 5000, 22);
  const goal = typed("Plan de negocio y modelo a 24 meses para banco", t, 6200, 40);
  const pasted = inn(t, 10200, 400);
  const up = prog(t, 16800, 18800);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={630} url="claude.ai/projects" style={rise(inn(t, 0, 500), 20)}>
        <ClaudeShell
          nav={t > 1500 ? "proyectos" : "chat"}
          title={
            phase < 2 ? (
              "Proyectos"
            ) : (
              <>
                <span style={{ color: "#8a8475" }}>Proyectos /</span> Pista · Plan de negocio
              </>
            )
          }
          side={
            phase === 2 ? (
              <div style={{ width: 400, flex: "none", borderLeft: "1px solid #eee9de", padding: "14px 18px", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", gap: 12, background: "#fdfcf9", overflow: "hidden" }}>
                <div style={{ border: `1px solid ${pasted > 0 && t < 16000 ? CLAUDE : "#e4dfd3"}`, borderRadius: 12, padding: "10px 12px", background: "#fff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <b style={{ fontSize: 12.5 }}>Instrucciones del proyecto</b>
                    <small style={{ color: "#8a8475" }}>{pasted > 0 ? "Guardado" : "Editar"}</small>
                  </div>
                  <div style={{ ...mono, marginTop: 8, fontSize: 10.5, lineHeight: 1.55, color: "#3d392f", minHeight: 150 }}>
                    {pasted > 0 ? INSTR_LINES.map((l, i) => <div key={i} style={{ opacity: inn(t, 10200 + i * 160, 200), whiteSpace: "pre-wrap" }}>{l}</div>) : ph("Indica a Claude cómo responder en este proyecto…")}
                  </div>
                </div>
                <div style={{ border: `1px solid ${t > 16000 && t < 20500 ? CLAUDE : "#e4dfd3"}`, borderRadius: 12, padding: "10px 12px", background: "#fff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <b style={{ fontSize: 12.5 }}>Conocimiento del proyecto</b>
                    <span style={{ width: 22, height: 22, display: "grid", placeItems: "center", borderRadius: 6, border: "1px solid #e4dfd3" }}>+</span>
                  </div>
                  {t > 16600 ? (
                    <div style={{ marginTop: 10, display: "flex", gap: 10, alignItems: "center", ...pop(inn(t, 16600, 400)) }}>
                      <span style={{ ...mono, width: 34, height: 40, display: "grid", placeItems: "center", borderRadius: 6, background: "#f0ece3", fontSize: 9, fontWeight: 800 }}>MD</span>
                      <span style={{ flex: 1 }}>
                        <b style={{ fontSize: 12.5 }}>brief.md</b>
                        <small style={{ display: "block", color: "#8a8475", fontSize: 11 }}>11 líneas · {up < 1 ? `subiendo ${Math.round(up * 100)} %` : "1 % de la capacidad"}</small>
                        <i style={{ display: "block", height: 4, marginTop: 4, borderRadius: 3, background: "#eee9de" }}>
                          <i style={{ display: "block", height: 4, width: `${up * 100}%`, borderRadius: 3, background: CLAUDE }} />
                        </i>
                      </span>
                    </div>
                  ) : (
                    <small style={{ display: "block", marginTop: 8, color: "#8a8475" }}>Sin archivos todavía</small>
                  )}
                </div>
              </div>
            ) : undefined
          }
          input={phase === 2 ? ph("Empieza un chat en este proyecto…") : undefined}
        >
          {phase === 0 && (
            <div style={{ display: "grid", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <b style={{ fontSize: 22 }}>Proyectos</b>
                <span style={{ padding: "8px 14px", borderRadius: 10, background: "#29261f", color: "#fff", fontWeight: 700, fontSize: 12.5 }}>+ Crear proyecto</span>
              </div>
              <span style={{ padding: "9px 12px", borderRadius: 10, border: "1px solid #e4dfd3", color: "#9a9486", background: "#fff" }}>Buscar proyectos…</span>
              {["Ideas de producto", "Web y textos"].map((p) => (
                <div key={p} style={{ padding: "14px 16px", borderRadius: 12, border: "1px solid #e4dfd3", background: "#fff" }}>
                  <b>{p}</b>
                  <small style={{ display: "block", color: "#8a8475" }}>Actualizado hace 3 días</small>
                </div>
              ))}
            </div>
          )}
          {phase === 1 && (
            <div style={{ alignSelf: "center", marginTop: 30, width: 520, padding: "22px 24px", borderRadius: 16, background: "#fff", border: "1px solid #e4dfd3", boxShadow: "0 20px 60px rgba(0,0,0,.12)", ...pop(inn(t, 4500, 400)) }}>
              <b style={{ fontSize: 18 }}>Crear un proyecto personal</b>
              <label style={{ display: "grid", gap: 6, marginTop: 16, fontSize: 12.5, fontWeight: 600 }}>
                ¿En qué estás trabajando?
                <span style={{ padding: "9px 12px", borderRadius: 10, border: `1px solid ${t < 6200 ? CLAUDE : "#e2ddd2"}`, fontWeight: 400, minHeight: 20 }}>
                  {name || ph("Nombre del proyecto")}
                  {t < 6200 && t > 5000 && <Caret t={t} color={CLAUDE} />}
                </span>
              </label>
              <label style={{ display: "grid", gap: 6, marginTop: 12, fontSize: 12.5, fontWeight: 600 }}>
                ¿Qué intentas conseguir?
                <span style={{ padding: "9px 12px", borderRadius: 10, border: `1px solid ${t >= 6200 ? CLAUDE : "#e2ddd2"}`, fontWeight: 400, minHeight: 38 }}>
                  {goal || ph("Describe tu proyecto, objetivos…")}
                  {t >= 6200 && <Caret t={t} color={CLAUDE} />}
                </span>
              </label>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
                <span style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #e2ddd2" }}>Cancelar</span>
                <span style={{ padding: "8px 14px", borderRadius: 10, background: "#29261f", color: "#fff", fontWeight: 700 }}>Crear proyecto</span>
              </div>
            </div>
          )}
          {phase === 2 && (
            <div style={{ display: "grid", gap: 10 }}>
              <b style={{ fontSize: 22 }}>Pista · Plan de negocio</b>
              <span style={{ color: "#6b6556" }}>Plan de negocio y modelo a 24 meses para banco</span>
              <div style={{ marginTop: 20, padding: "16px", borderRadius: 12, border: "1px dashed #d9d2c2", color: "#8a8475", lineHeight: 1.5 }}>
                Los chats de este proyecto usan sus instrucciones y su conocimiento.
                {t > 20500 && (
                  <b style={{ display: "block", marginTop: 6, color: GREEN, ...rise(inn(t, 20500, 400), 6) }}>✓ Listo: contexto y reglas en cada chat nuevo.</b>
                )}
              </div>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Keys t={t} at={9900} label="⌘ V" x={1030} y={230} />
      <Cursor
        t={t}
        path={[
          [600, [700, 500]],
          [1400, [140, 205]],
          [2400, [140, 205]],
          [3400, [1090, 125]],
          [4400, [1090, 125]],
          [5000, [640, 250]],
          [7600, [760, 410]],
          [8000, [858, 410]],
          [9400, [1000, 230]],
          [15600, [1000, 230]],
          [16200, [1192, 368]],
          [19000, [1100, 470]],
        ]}
        clicks={[1500, 3500, 8000, 9700, 16300]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  07 · Importar el modelo en Sheets
// ══════════════════════════════════════════════════════════
const SUP_ROWS: [number, string, string, string, string, string, string][] = [
  // fila, supuesto, en uso, pesimista, base, optimista, unidad
  [7, "Precio por plaza y mes (sin IVA)", "79 €", "", "", "", "€/plaza/mes"],
  [8, "Plazas medias por empresa cliente", "6", "", "", "", "plazas"],
  [9, "Empresas clientes al empezar", "2", "", "", "", "empresas"],
  [11, "Profesorado por plaza y mes", "20 €", "", "", "", "€/plaza/mes"],
  [12, "Plataforma y materiales por plaza", "3 €", "", "", "", "€/plaza/mes"],
  [13, "Comisión de cobro (%)", "1,5 %", "", "", "", "% ingresos"],
  [14, "Comisión de cobro (fija)", "0,25 €", "", "", "", "€/cobro"],
  [16, "Presupuesto de anuncios al mes", "1.500 €", "", "", "", "€/mes"],
  [17, "Coste por lead (CPL)", "85 €", "110 €", "85 €", "65 €", "€/lead"],
  [18, "Lead → demo", "28,0 %", "22,0 %", "28,0 %", "33,0 %", "%"],
  [19, "Demo → cliente", "22,0 %", "18,0 %", "22,0 %", "27,0 %", "%"],
  [20, "Clientes por referidos al mes", "1,0", "0,5", "1,0", "1,5", "empresas/mes"],
  [21, "Bajas mensuales (churn)", "3,0 %", "5,0 %", "3,0 %", "2,0 %", "%/mes"],
];
const SUP_SRC: Record<number, string> = {
  7: "Precio de lista. Compáralo con 3 alternativas.",
  8: "Un grupo de 6 en el piloto.",
  9: "Pilotos firmados antes de lanzar.",
  11: "4 clases × 30 €/h ÷ 6 plazas.",
  12: "Videollamada + materiales.",
  13: "Stripe, tarjeta EEE: 1,5 % + 0,25 €.",
  14: "Un cobro al mes por empresa.",
  16: "Decisión tuya, no un dato.",
  17: "Mídelo con 300 € en 2 semanas.",
  18: "Sale del CRM tras 30 leads.",
  19: "Sale de tus primeras 10 demos.",
  20: "Lo que consigues sin anuncios.",
  21: "3 % = vida media de 33 meses.",
};
const SECS: Record<number, string> = { 6: "INGRESOS", 10: "COSTES VARIABLES", 15: "ADQUISICIÓN", 22: "COSTES FIJOS" };

function supCells(opts: { scen?: string; withSrc?: boolean } = {}): Record<string, Cell> {
  const c: Record<string, Cell> = {
    A1: { v: "Supuestos del modelo · Pista (ejemplo ficticio)", tone: "bold", spill: true },
    A2: { v: "Escenario activo", tone: "bold" },
    B2: { v: opts.scen ?? "Base", tone: "in" },
    C2: { v: "← Elige Pesimista, Base u Optimista", tone: "dim", spill: true },
    A3: { v: "Índice del escenario" },
    B3: { v: String(SCENARIOS.findIndex((s) => s.label === (opts.scen ?? "Base")) + 1) },
    A5: { v: "Supuesto", tone: "head" },
    B5: { v: "En uso", tone: "head" },
    C5: { v: "Pesimista", tone: "head" },
    D5: { v: "Base", tone: "head" },
    E5: { v: "Optimista", tone: "head" },
    F5: { v: "Unidad", tone: "head" },
    G5: { v: "De dónde sale / cómo comprobarlo", tone: "head" },
  };
  for (const [r, s] of Object.entries(SECS)) {
    for (const l of "ABCDEFG") c[`${l}${r}`] = { v: l === "A" ? s : "", tone: "sec" };
  }
  for (const [r, label, b, p, ba, o, u] of SUP_ROWS) {
    const scen = p !== "";
    c[`A${r}`] = { v: label };
    c[`B${r}`] = { v: b, tone: scen ? "bold" : "in", right: true };
    if (scen) {
      c[`C${r}`] = { v: p, tone: "in", right: true };
      c[`D${r}`] = { v: ba, tone: "in", right: true };
      c[`E${r}`] = { v: o, tone: "in", right: true };
    }
    c[`F${r}`] = { v: u, tone: "dim" };
    if (opts.withSrc !== false) c[`G${r}`] = { v: SUP_SRC[r], tone: "dim" };
  }
  return c;
}
const SUP_COLS = ["A", "B", "C", "D", "E", "F", "G"];
const SUP_W = [260, 82, 82, 70, 82, 96, 440];

function Importar({ t }: SceneProps) {
  const loaded = t >= 11000;
  const menu = window_(t, 1500, 4200, 200);
  const modal = t >= 4300 && t < 11000;
  const drag = prog(t, 5600, 7400);
  const dropped = t >= 7500;
  const legend = [
    { c: "#dcebff", f: BLUE, k: "Azul", v: "Entrada: la cambias tú" },
    { c: "#fff", f: "#202124", k: "Negro", v: "Fórmula: no la toques" },
    { c: "#fff", f: "#137333", k: "Verde", v: "Viene de otra pestaña" },
    { c: "#fff4dc", f: INK, k: "Amarillo", v: "Indicador para el plan" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={630} url={loaded ? "docs.google.com/spreadsheets/d/…/edit#gid=Supuestos" : "sheets.new"}>
        <SheetApp
          name={loaded ? MODEL_NAME : "Hoja de cálculo sin título"}
          tabs={loaded ? TABS : ["Hoja 1"]}
          tab={loaded ? 2 : 0}
          cellRef={loaded ? "B2" : "A1"}
          formula={loaded ? "Base" : ""}
          cols={SUP_COLS}
          widths={SUP_W}
          rows={range(1, 16)}
          cells={loaded ? supCells() : {}}
          t={t}
          sel={loaded ? ["B", 2] : ["A", 1]}
          overlay={
            <>
              {menu > 0 && (
                <div style={{ position: "absolute", left: 48, top: 40, width: 250, padding: "6px 0", borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.2)", opacity: menu, zIndex: 4 }}>
                  {["Nuevo", "Abrir", "Importar", "Crear una copia", "Compartir", "Enviar por correo", "Descargar", "Historial de versiones", "Configuración"].map((m) => (
                    <div key={m} style={{ padding: "6px 16px", fontSize: 12.5, background: m === "Importar" && t > 3000 ? "#e8eaed" : undefined, fontWeight: m === "Importar" ? 700 : 400 }}>
                      {m}
                    </div>
                  ))}
                </div>
              )}
              {modal && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(32,33,36,.45)", display: "grid", placeItems: "center", zIndex: 5 }}>
                  {!dropped || t < 8000 ? (
                    <div style={{ width: 700, height: 400, borderRadius: 10, background: "#fff", padding: "18px 22px", ...pop(inn(t, 4300, 350)) }}>
                      <b style={{ fontSize: 17 }}>Importar archivo</b>
                      <div style={{ display: "flex", gap: 20, margin: "12px 0", borderBottom: "1px solid #e1e3e1", fontSize: 12.5 }}>
                        {["Mi unidad", "Compartido conmigo", "Recientes", "Subir"].map((x) => (
                          <span key={x} style={{ padding: "8px 0", color: x === "Subir" && t > 4900 ? "#0b57d0" : "#444746", borderBottom: x === "Subir" && t > 4900 ? "3px solid #0b57d0" : "3px solid transparent", fontWeight: 600 }}>
                            {x}
                          </span>
                        ))}
                      </div>
                      <div style={{ height: 270, borderRadius: 8, border: `2px dashed ${drag > 0.8 ? "#0b57d0" : "#c7c7c7"}`, background: drag > 0.8 ? "#e8f0fe" : "#fafafa", display: "grid", placeItems: "center", textAlign: "center", color: "#5f6368" }}>
                        {dropped ? (
                          <b style={{ color: "#0b57d0" }}>✓ pista-modelo-financiero-24m.xlsx</b>
                        ) : (
                          <span>
                            Arrastra un archivo aquí
                            <br />o
                            <br />
                            <span style={{ display: "inline-block", marginTop: 8, padding: "7px 16px", borderRadius: 6, background: "#0b57d0", color: "#fff", fontWeight: 600 }}>Examinar</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div style={{ width: 520, borderRadius: 10, background: "#fff", padding: "20px 24px", ...pop(inn(t, 8000, 300)) }}>
                      <b style={{ fontSize: 17 }}>Importar archivo</b>
                      <small style={{ display: "block", margin: "4px 0 12px", color: "#5f6368" }}>pista-modelo-financiero-24m.xlsx</small>
                      <b style={{ fontSize: 12.5 }}>Ubicación de importación</b>
                      {["Crear hoja de cálculo nueva", "Insertar hojas nuevas", "Reemplazar hoja de cálculo"].map((o) => {
                        const on = o === "Reemplazar hoja de cálculo" && t > 8800;
                        return (
                          <div key={o} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", fontSize: 13 }}>
                            <i style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${on ? "#0b57d0" : "#5f6368"}`, boxShadow: on ? "inset 0 0 0 3px #fff, inset 0 0 0 8px #0b57d0" : undefined }} />
                            {o}
                          </div>
                        );
                      })}
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 10 }}>
                        <span style={{ padding: "7px 14px", color: "#0b57d0", fontWeight: 600 }}>Cancelar</span>
                        <span style={{ padding: "7px 14px", borderRadius: 6, background: "#0b57d0", color: "#fff", fontWeight: 600 }}>Importar datos</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          }
        />
      </AppWindow>
      {modal && !dropped && drag > 0 && drag < 1 && (
        <div style={{ position: "absolute", left: track(t, [[5600, 1150], [7400, 640]]), top: track(t, [[5600, 620], [7400, 390]]), padding: "8px 12px", borderRadius: 8, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.25)", display: "flex", gap: 8, alignItems: "center", zIndex: 6 }}>
          <Glyph kind="sheets" size={22} />
          <b style={{ fontSize: 12 }}>pista-modelo-financiero-24m.xlsx</b>
        </div>
      )}
      {loaded && (
        <div style={{ position: "absolute", left: 660, top: 456, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: 560, zIndex: 4 }}>
          {legend.map((l, i) => (
            <div key={l.k} style={{ padding: "10px 12px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 30px rgba(20,14,70,.2)", display: "flex", gap: 10, alignItems: "center", ...pop(inn(t, 15000 + i * 350, 400)) }}>
              <span style={{ width: 34, height: 24, borderRadius: 4, border: "1px solid #d6d3e6", background: l.c, color: l.f, fontWeight: 800, fontSize: 11, display: "grid", placeItems: "center" }}>79</span>
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 13, color: l.f }}>{l.k}</b>
                <small style={{ fontSize: 12, color: "#6c6880" }}>{l.v}</small>
              </span>
            </div>
          ))}
        </div>
      )}
      <Toast t={t} at={11200} until={14500} x={520} y={600} tone="ok">
        ✓ Importado · 7 pestañas · 1.073 fórmulas
      </Toast>
      <Spot t={t} at={11500} until={14800} x={40 + 150} y={30 + 630 - 32} w={720} h={30} r={8} />
      <Cursor
        t={t}
        path={[
          [600, [500, 400]],
          [1400, [96, 105]],
          [2800, [100, 230]],
          [3800, [100, 230]],
          [4700, [920, 205]],
          [5200, [920, 205]],
          [7400, [640, 390]],
          [8400, [500, 445]],
          [8800, [500, 445]],
          [9800, [870, 500]],
          [10400, [870, 500]],
          [12000, [400, 640]],
        ]}
        clicks={[1500, 3800, 4900, 8800, 10000]}
        hidden={drag > 0 && drag < 1}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  08 · Investigación con fuentes
// ══════════════════════════════════════════════════════════
const RESEARCH_SHORT = "Busca en la web los datos para dimensionar el mercado de mi brief. Para España: empresas de 20 a 199 asalariados (INE, DIRCE), % con teletrabajo o híbrido y gasto en formación en idiomas. Tabla: Dato · Valor · Fuente exacta · Enlace · Fiabilidad. Sin fuente → [VERIFICAR].";
const ESTRATOS = ["Sin asalariados", "De 1 a 2", "De 3 a 5", "De 6 a 9", "De 10 a 19", "De 20 a 49", "De 50 a 99", "De 100 a 199", "De 200 a 499", "De 500 a 999", "De 1.000 o más"];

function Investigacion({ t }: SceneProps) {
  const sent = t >= 8600;
  const rowsAt = [11200, 12400, 13600];
  const ine = inn(t, 16000, 700);
  const sum = inn(t, 21500, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={860} h={630} url="claude.ai/project/pista-plan-de-negocio">
        <ClaudeShell
          title={
            <>
              <span style={{ color: "#8a8475" }}>Pista · Plan de negocio /</span> Mercado con fuentes
            </>
          }
          tools={inn(t, 2400, 400)}
          focus={!sent && t > 4800}
          input={<TypingInput text={RESEARCH_SHORT} t={t} at={5000} cps={90} until={8600} />}
        >
          {sent && <UserMsg style={rise(inn(t, 8600, 400), 10)}>{RESEARCH_SHORT}</UserMsg>}
          {t > 9300 && (
            <Answer style={rise(inn(t, 9300, 400), 10)}>
              <small style={{ display: "inline-block", padding: "2px 8px", borderRadius: 6, background: "#f0ece3", color: "#6b6556", marginBottom: 6 }}>
                {t < 10800 ? "Buscando en la web…" : "◍ 7 resultados consultados"}
              </small>
              {t > 10800 && (
                <div style={{ border: "1px solid #e4dfd3", borderRadius: 10, overflow: "hidden", fontSize: 11.5, background: "#fff" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.3fr .8fr 1.5fr .6fr", background: "#f0ece3", fontWeight: 700, padding: "6px 10px" }}>
                    <span>Dato</span>
                    <span>Valor</span>
                    <span>Fuente exacta</span>
                    <span>Fiab.</span>
                  </div>
                  {[
                    ["Empresas de 20 a 199 asalariados", <b key="v">30.000*</b>, "INE · DIRCE · empresas por estrato de asalariados · 1-1-2025", "Alta"],
                    ["Empresas con teletrabajo o híbrido", <Tag key="v" kind="ver" />, "Encuesta oficial con fecha: no encontrada para el segmento", "—"],
                    ["Gasto en formación en idiomas", <Tag key="v" kind="ver" />, "Sin fuente fiable para empresas de este tamaño", "Baja"],
                  ].map((r, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "1.3fr .8fr 1.5fr .6fr", gap: 6, padding: "7px 10px", borderTop: "1px solid #eee9de", ...rise(inn(t, rowsAt[i], 400), 6) }}>
                      <span>{r[0]}</span>
                      <span>{r[1]}</span>
                      <span style={{ color: "#5d584c" }}>{r[2]}</span>
                      <span>{r[3]}</span>
                    </div>
                  ))}
                </div>
              )}
              {t > 14200 && (
                <p style={{ margin: "8px 0 0", fontSize: 11.5, color: "#6b6556", ...rise(inn(t, 14200, 400), 6) }}>
                  * Cifra de ejemplo de este vídeo. Copia la real del INE. Los dos [VERIFICAR] los comprobarás en entrevistas.
                </p>
              )}
            </Answer>
          )}
        </ClaudeShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 660, top: 110, width: 590, height: 520, opacity: ine, transform: `translateX(${(1 - ine) * 80}px)` }}>
        <AppWindow x={0} y={0} w={590} h={520} url="ine.es/dyngs/INEbase/…/DIRCE · últimos datos">
          <div style={{ position: "absolute", inset: 0, padding: "14px 20px", background: "#fff", fontSize: 12.5 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Glyph kind="ine" size={30} />
              <span>
                <b style={{ display: "block", fontSize: 14 }}>Directorio Central de Empresas (DIRCE)</b>
                <small style={{ color: "#6c6880" }}>Últimos datos · Fecha de referencia: 1 de enero de 2025</small>
              </span>
            </div>
            <b style={{ display: "block", margin: "12px 0 6px", color: "#8a1538" }}>Empresas por estrato de asalariados</b>
            {ESTRATOS.map((e, i) => {
              const hit = i >= 5 && i <= 7;
              return (
                <div key={e} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 8px", borderBottom: "1px solid #f0eef6", background: hit && sum > 0 ? `rgba(255,213,79,${sum * 0.6})` : undefined, fontWeight: hit && sum > 0 ? 700 : 400 }}>
                  <span>{e}</span>
                  <i style={{ display: "block", width: 70 - (i % 4) * 9, height: 9, borderRadius: 4, background: "#d8d5e6" }} />
                </div>
              );
            })}
            <small style={{ display: "block", marginTop: 8, color: "#6c6880" }}>Descarga: CSV · Excel · PC-Axis</small>
          </div>
        </AppWindow>
      </div>
      <Callout x={880} y={556} p={sum} tone={GREEN} w={340}>
        Σ de 20 a 199 → Mercado!B5, y la fuente en Mercado!D5
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  09 · Mercado: TAM, SAM y SOM
// ══════════════════════════════════════════════════════════
const MK_ROWS = range(1, 17).filter((r) => r !== 3 && r !== 16);
function Mercado({ t }: SceneProps) {
  const valorEmpresa = PISTA.plazas * PISTA.precio * 12;
  const sam = MERCADO.empresas * MERCADO.remoto * MERCADO.ingles;
  const som = KB.clientes24;
  const b5 = typed("30000", t, 1200, 8);
  const tamOn = t > 11500;
  const samOn = t > 12800;
  const somOn = t > 16200;
  const cells: Record<string, Cell> = {
    A1: { v: "Mercado · TAM, SAM y SOM", tone: "bold", spill: true },
    A2: { v: "El SOM no es «el 1 % del mercado»: sale de la previsión.", tone: "dim", spill: true },
    A4: { v: "Dato", tone: "head" },
    B4: { v: "Valor", tone: "head" },
    C4: { v: "Unidad", tone: "head" },
    D4: { v: "Fuente / cómo comprobarlo", tone: "head" },
    A5: { v: "Empresas de 20 a 199 asalariados" },
    B5: { v: t < 1200 ? "" : t < 3000 ? b5 : fmt(MERCADO.empresas), tone: "in", right: true },
    C5: { v: "empresas", tone: "dim" },
    D5: { v: "EJEMPLO → INE · DIRCE · 1-1-2025", tone: "dim" },
    A6: { v: "% remoto o híbrido" },
    B6: { v: t > 6000 ? pct(MERCADO.remoto, 1) : "", tone: "in", right: true },
    C6: { v: "%", tone: "dim" },
    D6: { v: "SUPUESTO · 15 entrevistas", tone: "dim" },
    A7: { v: "% con necesidad de inglés" },
    B7: { v: t > 8000 ? pct(MERCADO.ingles, 1) : "", tone: "in", right: true },
    C7: { v: "%", tone: "dim" },
    D7: { v: "SUPUESTO · pregúntalo", tone: "dim" },
    A8: { v: "Plazas medias por empresa" },
    B8: { v: String(PISTA.plazas), tone: "link" },
    A9: { v: "Precio anual por plaza" },
    B9: { v: eur(PISTA.precio * 12), tone: "link" },
    A10: { v: "Valor anual por empresa" },
    B10: { v: eur(valorEmpresa) },
    A12: { v: "Capa", tone: "head" },
    B12: { v: "Empresas", tone: "head" },
    C12: { v: "€ al año", tone: "head" },
    D12: { v: "Cómo se calcula", tone: "head" },
    A13: { v: "TAM · mercado total", tone: "bold" },
    B13: { v: tamOn ? fmt(MERCADO.empresas) : "" },
    C13: { v: tamOn ? eur(MERCADO.empresas * valorEmpresa) : "", tone: "key" },
    D13: { v: "Empresas × valor anual", tone: "dim" },
    A14: { v: "SAM · a las que llegas", tone: "bold" },
    B14: { v: samOn ? fmt(sam) : "" },
    C14: { v: samOn ? eur(sam * valorEmpresa) : "", tone: "key" },
    D14: { v: "TAM × remoto × inglés", tone: "dim" },
    A15: { v: "SOM · captas en 24 meses", tone: "bold" },
    B15: { v: somOn ? dec(som) : "", tone: "link", right: true },
    C15: { v: somOn ? eur(som * valorEmpresa) : "", tone: "key" },
    D15: { v: "Empresas del mes 24 (Previsión)", tone: "dim" },
    A17: { v: "SOM como % del SAM" },
    B17: { v: t > 19000 ? `${dec((som / sam) * 100, 2)} %` : "", tone: "key", right: true },
  };
  let sel: [string, number] = ["B", 5];
  let formula: ReactNode = t < 3000 ? b5 : "30000";
  let ref = "B5";
  if (t > 5500) [sel, formula, ref] = [["B", 6], "35%", "B6"];
  if (t > 7700) [sel, formula, ref] = [["B", 7], "30%", "B7"];
  if (t > 11500) [sel, formula, ref] = [["C", 14], "=B14*$B$10", "C14"];
  if (t > 16000) [sel, formula, ref] = [["B", 15], "='Previsión'!$C$42", "B15"];
  if (t > 19000) [sel, formula, ref] = [["B", 17], "=IF(B14=0,0,B15/B14)", "B17"];
  const layers = [
    { k: "TAM", e: fmt(MERCADO.empresas), v: eur(MERCADO.empresas * valorEmpresa), w: 300, on: inn(t, 11500, 600), c: "#d8d3fb" },
    { k: "SAM", e: fmt(sam), v: eur(sam * valorEmpresa), w: 210, on: inn(t, 12800, 600), c: "#a99ff5" },
    { k: "SOM", e: dec(som), v: eur(som * valorEmpresa), w: 120, on: inn(t, 16200, 600), c: VIOLET },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={880} h={630} url="docs.google.com/spreadsheets · Mercado">
        <SheetApp
          name={MODEL_NAME}
          tabs={TABS}
          tab={3}
          cellRef={ref}
          formula={formula}
          caret={t > 1200 && t < 3000}
          cols={["A", "B", "C", "D"]}
          widths={[250, 110, 140, 300]}
          rows={MK_ROWS}
          cells={cells}
          sel={sel}
          t={t}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 940, top: 60, width: 310, display: "grid", justifyItems: "center", gap: 10 }}>
        <span className="axr-vs__card-kicker" style={rise(inn(t, 11000))}>
          De arriba abajo… y de abajo arriba
        </span>
        {layers.map((l) => (
          <div key={l.k} style={{ width: l.w, padding: "14px 10px", borderRadius: 14, background: l.c, color: l.k === "SOM" ? "#fff" : INK, textAlign: "center", ...pop(l.on) }}>
            <b style={{ fontSize: 20 }}>{l.k}</b>
            <div style={{ fontSize: 12.5 }}>{l.e} empresas</div>
            <div style={{ fontSize: 13.5, fontWeight: 700 }}>{l.v}/año</div>
          </div>
        ))}
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: INK, textAlign: "center", ...rise(inn(t, 17500), 8) }}>
          El SOM sale del embudo: <b>{dec(som)} empresas</b> en el mes 24, no de un porcentaje.
        </p>
      </div>
      <Spot t={t} at={16200} until={21800} x={30 + ROW_HDR + 250} y={30 + 40 + SH_HEAD + COL_H + MK_ROWS.indexOf(15) * ROW_H} w={110} h={ROW_H} r={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  10 · El borrador del plan (artefacto)
// ══════════════════════════════════════════════════════════
const PLAN_DRAFT: { h: string; body: ReactNode; at: number }[] = [
  { h: "1. Resumen ejecutivo", body: <i style={{ color: "#8a8475" }}>Se escribe al final.</i>, at: 5600 },
  { h: "2. Problema y cliente", body: <>Paga RR. HH. de empresas de 20 a 199 personas. «Perdemos reuniones por el inglés».</>, at: 6400 },
  { h: "3. Solución", body: <>Grupos de 6, 4 clases al mes, sobre sus reuniones reales.</>, at: 7200 },
  { h: "4. Mercado", body: <>TAM y SAM con INE; SOM de abajo arriba: <Tag kind="mod" /></>, at: 8000 },
  { h: "5. Competencia", body: <>Academia presencial, apps de idiomas y «no hacer nada».</>, at: 8800 },
  { h: "6. Modelo de ingresos", body: <>79 €/plaza/mes. LTV/CAC: <Tag kind="mod" /></>, at: 9600 },
  { h: "7. Plan comercial", body: <>LinkedIn y Google Ads; CPL <Tag kind="sup">85 €</Tag></>, at: 10400 },
  { h: "8. Operaciones y equipo", body: <>Comercial desde el mes 10 si el pipeline triplica el objetivo.</>, at: 11200 },
  { h: "9. Plan financiero", body: <>Equilibrio en el mes <Tag kind="mod" />; caja mínima <Tag kind="mod" /></>, at: 12000 },
  { h: "10. Riesgos e hipótesis", body: <>Churn mensual <Tag kind="sup">3 %</Tag>; cierre de demos <Tag kind="sup">22 %</Tag></>, at: 12800 },
  { h: "11. Financiación", body: <>Necesidad en el pesimista: <Tag kind="mod" /></>, at: 13600 },
];

function Plan({ t }: SceneProps) {
  const art = inn(t, 4800, 600);
  const scroll = track(t, [
    [9500, 0],
    [14500, 150],
  ]);
  const glowM = window_(t, 11000, 16300, 400);
  const glowS = window_(t, 16500, 21000, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={630} url="claude.ai/project/pista-plan-de-negocio">
        <ClaudeShell
          title={
            <>
              <span style={{ color: "#8a8475" }}>Pista · Plan de negocio /</span> Borrador del plan
            </>
          }
          input={ph("Responde a Claude…")}
          side={
            art > 0 ? (
              <div style={{ width: 560 * art, flex: "none", overflow: "hidden", borderLeft: "1px solid #e4dfd3", background: "#fff", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 40, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 16px", borderBottom: "1px solid #eee9de", minWidth: 540 }}>
                  <b style={{ fontSize: 13 }}>Plan de negocio · Pista (borrador)</b>
                  <span style={{ marginLeft: "auto", display: "flex", gap: 4, fontSize: 11.5 }}>
                    <span style={{ padding: "3px 8px", borderRadius: 6, background: "#f0ece3", fontWeight: 700 }}>Vista previa</span>
                    <span style={{ padding: "3px 8px", color: "#8a8475" }}>Código</span>
                    <span style={{ padding: "3px 8px", color: "#8a8475" }}>Copiar</span>
                  </span>
                </div>
                <div style={{ flex: 1, overflow: "hidden", padding: "12px 20px", minWidth: 540 }}>
                  <div style={{ transform: `translateY(${-scroll}px)` }}>
                    <h3 style={{ margin: "0 0 8px", fontSize: 19, color: INK }}>Plan de negocio · Pista</h3>
                    {PLAN_DRAFT.map((s) => {
                      const p = inn(t, s.at, 400);
                      if (p <= 0) return null;
                      return (
                        <div key={s.h} style={{ marginBottom: 10, ...rise(p, 8) }}>
                          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                            <b style={{ fontSize: 15 }}>{s.h}</b>
                            {t > 21000 && <small style={{ marginLeft: "auto", fontSize: 10.5, color: GREEN, fontWeight: 700 }}>✓ ≤ 150 palabras</small>}
                          </div>
                          <div
                            style={{
                              fontSize: 13.5,
                              lineHeight: 1.55,
                              color: "#3d392f",
                              borderRadius: 6,
                              boxShadow: (s.h.startsWith("9") || s.h.startsWith("11") || s.h.startsWith("4") || s.h.startsWith("6")) && glowM > 0 ? `0 0 0 ${glowM * 3}px rgba(91,75,245,.25)` : (s.h.startsWith("7") || s.h.startsWith("10")) && glowS > 0 ? `0 0 0 ${glowS * 3}px rgba(255,181,71,.45)` : undefined,
                            }}
                          >
                            {s.body}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : undefined
          }
        >
          <UserMsg style={rise(inn(t, 500, 400), 10)}>
            Redacta en un artefacto el borrador del plan con estas 11 secciones… Máximo 150 palabras por sección. En el plan financiero deja huecos [DEL MODELO].
          </UserMsg>
          {t > 2600 && (
            <Answer style={rise(inn(t, 2600, 400), 10)}>
              Aquí tienes el borrador en un artefacto. He dejado <Tag kind="mod" /> donde van cifras de tu hoja y he marcado como <Tag kind="sup" /> lo que aún no está comprobado.
              {t > 14500 && (
                <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 8, background: "#f0ece3", fontSize: 12, ...rise(inn(t, 14500, 400), 6) }}>
                  <b>3 dudas que más cambian el resultado:</b> precio aceptado, plazas por empresa y cierre de demos.
                </div>
              )}
            </Answer>
          )}
        </ClaudeShell>
      </AppWindow>
      <Callout x={420} y={430} p={window_(t, 11300, 16300, 400)} tone={VIOLET} w={300}>
        Huecos «del modelo»: las cifras las copias de la hoja, nunca de la IA.
      </Callout>
      <Callout x={420} y={430} p={window_(t, 16700, 21000, 400)} tone="#a35f00" w={300}>
        En ámbar, las hipótesis: irán al registro con su experimento.
      </Callout>
      <Callout x={420} y={430} p={inn(t, 21200, 400)} tone={GREEN} w={300}>
        Máximo 150 palabras por sección.
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  11 · La plantilla del plan (Docs / Word)
// ══════════════════════════════════════════════════════════
const PASTE = "Paga la persona responsable de personas en empresas de 20 a 199 empleados que trabajan en remoto. Usan el servicio sus equipos comerciales y de producto. Dolor: «perdemos reuniones y propuestas porque el equipo no se atreve en inglés».";

function Documento({ t }: SceneProps) {
  const scroll = track(t, [
    [15200, 0],
    [16200, 330],
  ]);
  const pasted = t > 10300;
  const txt = typed(PASTE, t, 10300, 160);
  const fill = (i: number) => inn(t, 16400 + i * 450, 350);
  const outlineActive = t < 15500 ? 1 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={630} url="docs.google.com/document · plantilla-plan-de-negocio">
        <div style={{ position: "absolute", inset: 0, background: "#f8f9fa", fontSize: 12.5 }}>
          <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", background: "#fff" }}>
            <Glyph kind="doc" size={24} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 14, fontWeight: 500 }}>Plan de negocio · Pista</b>
              <span style={{ display: "flex", gap: 12, fontSize: 11, color: "#5f6368" }}>
                {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Herramientas"].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </span>
            </span>
            <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 18, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
          </div>
          <div style={{ height: 30, margin: "0 10px", borderRadius: 16, background: "#edf2fa", display: "flex", alignItems: "center", gap: 14, padding: "0 14px", color: "#444746", fontSize: 11 }}>
            {["↶", "↷", "100 %", "Texto normal", "Arial", "11", "B", "I", "U", "≡", "☰"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <div style={{ position: "absolute", left: 16, top: 90, width: 230, fontSize: 11.5, color: "#444746" }}>
            <b style={{ display: "block", marginBottom: 8 }}>Esquema del documento</b>
            {SECTIONS.map((s, i) => (
              <div key={s} style={{ padding: "4px 8px", borderRadius: 6, background: i === outlineActive ? "#d3e3fd" : undefined, fontWeight: i === outlineActive ? 700 : 400 }}>
                {i + 1}. {s}
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 300, top: 84, width: 620, bottom: 0, overflow: "hidden" }}>
            <div style={{ background: "#fff", minHeight: 900, padding: "36px 52px", boxShadow: "0 1px 3px rgba(0,0,0,.15)", transform: `translateY(${-scroll}px)` }}>
              <h2 style={{ margin: "0 0 4px", fontSize: 17, color: INK }}>2. Problema y cliente</h2>
              <p style={{ margin: "0 0 10px", fontStyle: "italic", color: "#6b6880", fontSize: 11.5, boxShadow: window_(t, 4500, 9800, 300) > 0 ? "0 0 0 3px rgba(107,104,128,.25)" : undefined }}>
                Quién paga, quién usa, qué le duele (con sus palabras) y qué evidencia tienes.
              </p>
              <div style={{ padding: "10px 12px", background: "#f4f3fb", borderRadius: 4, fontSize: 11.5, lineHeight: 1.5, marginBottom: 10, boxShadow: window_(t, 6200, 9800, 300) > 0 ? "0 0 0 3px rgba(91,75,245,.25)" : undefined }}>
                <b>Ejemplo · Pista (ficticio)</b>
                <br />
                Paga: responsable de personas. Usa: equipos comerciales y de producto.
                <br />
                Evidencia: [n.º] entrevistas hechas · [n.º] lo citan como prioritario.
              </div>
              <p style={{ margin: 0, color: BLUE, lineHeight: 1.55, boxShadow: window_(t, 7800, 10200, 300) > 0 ? "0 0 0 3px rgba(31,78,170,.25)" : undefined }}>
                {pasted ? (
                  <span style={{ color: "#202124" }}>
                    {txt}
                    {txt.length < PASTE.length && <Caret t={t} color="#1a73e8" />}
                  </span>
                ) : (
                  "[Escribe aquí tu versión]"
                )}
              </p>
              <h2 style={{ margin: "36px 0 4px", fontSize: 17, color: INK }}>3. Solución y propuesta de valor</h2>
              <p style={{ margin: "0 0 10px", fontStyle: "italic", color: "#6b6880", fontSize: 11.5 }}>Qué haces, cómo, y por qué es mejor que la alternativa que ya usan.</p>
              <p style={{ margin: "0 0 30px", color: BLUE }}>[Escribe aquí tu versión]</p>
              <h2 style={{ margin: "0 0 4px", fontSize: 17, color: INK }}>4. Mercado: TAM, SAM y SOM</h2>
              <p style={{ margin: "0 0 10px", fontStyle: "italic", color: "#6b6880", fontSize: 11.5 }}>Pestaña Mercado del modelo. SOM de abajo arriba.</p>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
                <thead>
                  <tr style={{ background: INK, color: "#fff" }}>
                    {["Capa", "Empresas", "€ al año", "Fuente / cálculo"].map((h) => (
                      <th key={h} style={{ padding: "6px 8px", textAlign: "left" }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["TAM", fmt(MERCADO.empresas), eur(MERCADO.empresas * PISTA.plazas * PISTA.precio * 12), "INE · DIRCE (ejemplo)"],
                    ["SAM", fmt(MERCADO.empresas * MERCADO.remoto * MERCADO.ingles), eur(MERCADO.empresas * MERCADO.remoto * MERCADO.ingles * PISTA.plazas * PISTA.precio * 12), "TAM × 35 % × 30 %"],
                    ["SOM (24 m)", dec(KB.clientes24), eur(KB.clientes24 * PISTA.plazas * PISTA.precio * 12), "Previsión, mes 24"],
                  ].map((r, i) => (
                    <tr key={r[0]} style={{ borderBottom: "1px solid #ddd" }}>
                      {r.map((v, j) => (
                        <td key={j} style={{ padding: "6px 8px", background: j > 0 && j < 3 && fill(i) > 0 && fill(i) < 1 ? "#e6f4ea" : undefined, opacity: j > 0 && j < 3 ? fill(i) : 1 }}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <h2 style={{ margin: "30px 0 4px", fontSize: 17, color: INK }}>5. Competencia y posicionamiento</h2>
              <p style={{ margin: "0 0 10px", fontStyle: "italic", color: "#6b6880", fontSize: 11.5 }}>Tres alternativas reales que usa tu cliente hoy (también «no hacer nada»).</p>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
                <thead>
                  <tr style={{ background: INK, color: "#fff" }}>
                    {["Alternativa", "Lo bueno", "Lo que falla", "Nuestra ventaja"].map((h) => (
                      <th key={h} style={{ padding: "6px 8px", textAlign: "left" }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Academia presencial", "Profesorado conocido", "Desplazamientos", "Remoto y sobre su trabajo"],
                    ["App de idiomas", "Barata", "Poca práctica oral", "Grupo en directo"],
                    ["No hacer nada", "Sin coste", "Se pierden reuniones", "Progreso medido"],
                  ].map((r) => (
                    <tr key={r[0]} style={{ borderBottom: "1px solid #ddd" }}>
                      {r.map((v, j) => (
                        <td key={j} style={{ padding: "6px 8px" }}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ position: "absolute", right: 16, top: 100, width: 250, display: "grid", gap: 10 }}>
            {[
              { k: "Gris", v: "Para qué sirve la sección", at: 4500, c: "#6b6880" },
              { k: "Recuadro", v: "Ejemplo de Pista", at: 6200, c: VIOLET },
              { k: "Azul", v: "Tu hueco: aquí pegas y corriges", at: 7800, c: BLUE },
            ].map((x) => (
              <div key={x.k} style={{ padding: "10px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 6px 20px rgba(0,0,0,.08)", borderLeft: `4px solid ${x.c}`, ...rise(inn(t, x.at, 400), 8) }}>
                <b style={{ color: x.c }}>{x.k}</b>
                <small style={{ display: "block", color: "#444746" }}>{x.v}</small>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <Keys t={t} at={10000} label="⌘ V" x={640} y={470} />
      <Callout x={960} y={470} p={inn(t, 16400, 400)} tone={GREEN} w={260}>
        Cifras de la pestaña Mercado: copiar y pegar, sin reescribirlas.
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  12 · Supuestos
// ══════════════════════════════════════════════════════════
function Supuestos({ t }: SceneProps) {
  const scrolled = t >= 12300 && t < 18300;
  const rows = scrolled ? range(5, 21).filter((r) => r !== 6 && r !== 10) : range(1, 15);
  const dd = window_(t, 18800, 22300, 250);
  const scen = t > 21000 ? "Base" : "Base";
  let sel: [string, number] = ["G", 7];
  let ref = "G7";
  let formula: ReactNode = SUP_SRC[7];
  if (t < 6000) [sel, ref, formula] = [["B", 7], "B7", "79"];
  if (scrolled) [sel, ref, formula] = [["B", 17], "B17", "=INDEX(C17:E17,$B$3)"];
  if (t >= 18300) [sel, ref, formula] = [["B", 2], "B2", scen];
  if (t >= 22300) [sel, ref, formula] = [["B", 7], "B7", "79"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={630} url="docs.google.com/spreadsheets · Supuestos">
        <SheetApp
          name={MODEL_NAME}
          tabs={TABS}
          tab={2}
          cellRef={ref}
          formula={formula}
          cols={SUP_COLS}
          widths={SUP_W}
          rows={rows}
          cells={supCells({ scen })}
          sel={sel}
          range={scrolled && t > 12800 ? ["C", 17, "E", 21] : undefined}
          t={t}
          overlay={
            dd > 0 ? (
              <div style={{ position: "absolute", left: ROW_HDR + 260, top: SH_HEAD + COL_H + 2 * ROW_H, width: 160, borderRadius: 6, background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,.2)", opacity: dd, zIndex: 4, padding: "4px 0" }}>
                {SCENARIOS.map((s) => (
                  <div key={s.key} style={{ padding: "7px 12px", fontSize: 12.5, background: s.label === "Base" ? "#e8f0fe" : undefined, fontWeight: s.label === "Base" ? 700 : 400 }}>
                    {s.label}
                  </div>
                ))}
              </div>
            ) : undefined
          }
        />
      </AppWindow>
      <Spot t={t} at={6000} until={12200} x={30 + ROW_HDR + 672} y={30 + 40 + SH_HEAD} w={440} h={COL_H + 15 * ROW_H} r={6} />
      <Callout x={720} y={540} p={window_(t, 6500, 12200, 350)} w={460}>
        Columna G: de dónde sale cada número. Si no lo sabes, es una hipótesis.
      </Callout>
      <Callout x={560} y={540} p={window_(t, 13000, 18200, 350)} tone={VIOLET} w={520}>
        Los dudosos, con tres valores. La columna B usa el del escenario activo: =INDEX(C17:E17,$B$3)
      </Callout>
      <Callout x={560} y={180} p={window_(t, 19000, 22300, 350)} tone={BLUE} w={360}>
        B2: desplegable con validación de datos. Cambia y se recalcula todo.
      </Callout>
      <Callout x={560} y={240} p={inn(t, 22600, 350)} tone="#a35f00" w={420}>
        Precio sin IVA: el IVA lo cobras para Hacienda, no es ingreso.
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  13 · El embudo
// ══════════════════════════════════════════════════════════
const PREV_W6 = [180, 64, ...Array.from({ length: 6 }, () => 80)];
function Embudo({ t }: SceneProps) {
  const r = ROWS[1];
  const cols = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const cells: Record<string, Cell> = {
    A3: { v: "Mes", tone: "head" },
    B3: { v: "Unidad", tone: "head" },
    A6: { v: "EMBUDO", tone: "sec" },
    A7: { v: "Leads" },
    A8: { v: "Demos" },
    A9: { v: "Clientes nuevos", tone: "bold" },
    B7: { v: "leads", tone: "dim" },
    B8: { v: "demos", tone: "dim" },
    B9: { v: "empresas", tone: "dim" },
  };
  for (let i = 0; i < 6; i++) {
    const L = MONTH_COLS[i];
    cells[`${L}3`] = { v: String(i + 1), tone: "head", right: true };
    cells[`${L}6`] = { v: "", tone: "sec" };
    if (t > 4500 + i * 120) cells[`${L}7`] = { v: dec(r[i].leads) };
    if (t > 9500 + i * 120) cells[`${L}8`] = { v: dec(r[i].demos) };
    if (t > 14500 + i * 120) cells[`${L}9`] = { v: dec(r[i].nuevos), tone: "bold" };
  }
  for (const l of "AB") cells[`${l}6`] = { v: l === "A" ? "EMBUDO" : "", tone: "sec" };
  let sel: [string, number] = ["C", 7];
  let formula = "=Supuestos!$B$16/Supuestos!$B$17";
  if (t > 9500) [sel, formula] = [["C", 8], "=C7*Supuestos!$B$18"];
  if (t > 14500) [sel, formula] = [["C", 9], "=C8*Supuestos!$B$19+Supuestos!$B$20+IF(C$3>=Supuestos!$B$28,Supuestos!$B$30,0)"];
  const pagos = U.pagos;
  const whatIf = inn(t, 19300, 600);
  const pes = { ...BASE, cpl: SCENARIOS[0].cpl } as Scenario;
  const leads2 = PISTA.ads / pes.cpl;
  const steps = [
    { k: "Anuncios", v: eur(PISTA.ads), sub: "al mes", at: 2500, w: 300 },
    { k: "Leads", v: dec(r[0].leads), sub: `÷ CPL ${BASE.cpl} €`, at: 4500, w: 260 },
    { k: "Demos", v: dec(r[0].demos), sub: `× ${pct(BASE.ld)}`, at: 7000, w: 220 },
    { k: "De pago", v: dec(pagos), sub: `× ${pct(BASE.dc)}`, at: 9500, w: 180 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={790} h={330} url="docs.google.com/spreadsheets · Previsión">
        <SheetApp name={MODEL_NAME} tabs={TABS} tab={4} cellRef={`${sel[0]}${sel[1]}`} formula={formula} cols={cols} widths={PREV_W6} rows={[3, 6, 7, 8, 9]} cells={cells} sel={sel} t={t} />
      </AppWindow>
      <div style={{ ...card, left: 30, top: 380, width: 790, height: 270, padding: "16px 22px", ...rise(inn(t, 2500, 500), 20) }}>
        <span className="axr-vs__card-kicker">Una fórmula por fila del embudo</span>
        {[
          { at: 4500, k: "Leads", f: "= anuncios ÷ CPL", c: "=Supuestos!$B$16/Supuestos!$B$17" },
          { at: 9500, k: "Demos", f: "= leads × lead→demo", c: "=C7*Supuestos!$B$18" },
          { at: 14500, k: "Nuevos", f: "= demos × demo→cliente + referidos (+ 1 con comercial)", c: "=C8*Supuestos!$B$19+Supuestos!$B$20+IF(C$3>=Supuestos!$B$28,…)" },
        ].map((x) => (
          <div key={x.k} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 4, padding: "7px 0", borderBottom: "1px solid #f0eef6", ...rise(inn(t, x.at, 400), 8) }}>
            <b style={{ color: INK }}>{x.k}</b>
            <span style={{ fontSize: 14, color: INK }}>{x.f}</span>
            <span />
            <span style={{ ...mono, fontSize: 11.5, color: "#6c6880" }}>{x.c}</span>
          </div>
        ))}
        <div style={{ display: "flex", gap: 12, marginTop: 10, ...rise(inn(t, 16500, 400), 8) }}>
          <Kpi k="Meses 1 a 9" v={`${dec(r[0].nuevos)} empresas/mes`} tone="#eeebfb" style={{ flex: 1, padding: "6px 12px" }} />
          <Kpi k={`Desde el mes ${PISTA.hireMes} (con comercial)`} v={`${dec(r[PISTA.hireMes - 1].nuevos)} empresas/mes`} tone="#e6f4ea" style={{ flex: 1, padding: "6px 12px" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 850, top: 40, width: 400, display: "grid", justifyItems: "center", gap: 8 }}>
        {steps.map((s) => (
          <div key={s.k} style={{ width: s.w, padding: "10px 12px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 26px rgba(20,14,70,.15)", textAlign: "center", ...pop(inn(t, s.at, 500)) }}>
            <small style={{ color: "#6c6880" }}>
              {s.k} · {s.sub}
            </small>
            <b style={{ display: "block", fontSize: 24, color: INK }}>{s.v}</b>
          </div>
        ))}
        <div style={{ width: 300, padding: "12px", borderRadius: 14, background: VIOLET, color: "#fff", textAlign: "center", ...pop(inn(t, 14500, 500)) }}>
          <small>+ {dec(BASE.ref)} por referidos</small>
          <b style={{ display: "block", fontSize: 26 }}>{dec(r[0].nuevos)} empresas nuevas/mes</b>
        </div>
        <div style={{ width: 380, marginTop: 6, padding: "12px 14px", borderRadius: 14, background: "#fff8e8", border: "1px solid #f4d48a", ...rise(whatIf, 12) }}>
          <b style={{ color: "#7a4d00" }}>¿Y si el CPL sube a {pes.cpl} €?</b>
          <div style={{ fontSize: 13.5, color: "#5d4a1f", marginTop: 4 }}>
            Leads {dec(r[0].leads)} → <b>{dec(leads2)}</b> · nuevas {dec(r[0].nuevos)} → <b>{dec(forecast(pes)[0].nuevos)}</b>/mes. Una celda, todo recalculado.
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  14 · La previsión a 24 meses
// ══════════════════════════════════════════════════════════
const PV_ROWS: { row: number; label: string; get: (r: ForecastRow) => number; kind: "n1" | "eur"; bold?: boolean }[] = [
  { row: 11, label: "Empresas al inicio", get: (r) => r.inicio, kind: "n1" },
  { row: 9, label: "Clientes nuevos", get: (r) => r.nuevos, kind: "n1" },
  { row: 12, label: "Bajas", get: (r) => r.bajas, kind: "n1" },
  { row: 13, label: "Empresas al final", get: (r) => r.fin, kind: "n1", bold: true },
  { row: 16, label: "Ingresos (MRR)", get: (r) => r.ingresos, kind: "eur", bold: true },
  { row: 20, label: "Margen bruto", get: (r) => r.margen, kind: "eur" },
  { row: 26, label: "Gastos operativos", get: (r) => r.opex, kind: "eur" },
  { row: 27, label: "Resultado (EBITDA)", get: (r) => r.resultado, kind: "eur", bold: true },
  { row: 30, label: "Caja al final del mes", get: (r) => r.caja, kind: "eur", bold: true },
];

function Prevision({ t }: SceneProps) {
  const r = ROWS[1];
  const ncols = 12;
  const cols = ["A", ...MONTH_COLS.slice(0, ncols)];
  const widths = [178, ...Array.from({ length: ncols }, () => 76)];
  const shown = Math.min(ncols, Math.floor(prog(t, 1000, 9000) * ncols + 0.001) + (t > 1000 ? 1 : 0));
  const cells: Record<string, Cell> = { A3: { v: "Mes", tone: "head" } };
  for (let i = 0; i < ncols; i++) cells[`${MONTH_COLS[i]}3`] = { v: String(i + 1), tone: "head", right: true };
  for (const pr of PV_ROWS) {
    cells[`A${pr.row}`] = { v: pr.label, tone: pr.bold ? "bold" : undefined };
    for (let i = 0; i < shown; i++) {
      const v = pr.get(r[i]);
      const tone: Tone | undefined = pr.row === 27 ? (v >= 0 ? "pos" : "neg") : pr.bold ? "bold" : undefined;
      cells[`${MONTH_COLS[i]}${pr.row}`] = { v: pr.kind === "eur" ? fmt(v) : dec(v), tone, right: true };
    }
  }
  let sel: [string, number] = ["D", 13];
  let formula = "=D11+D9-D12";
  if (t > 9500) [sel, formula] = [["D", 27], "=D20-D26"];
  if (t > 15000) [sel, formula] = [["I", 27], "=I20-I26"];
  if (t > 19500) [sel, formula] = [["L", 25], "=IF(L$3>=Supuestos!$B$28,Supuestos!$B$29,0)"];
  const rows = [3, ...PV_ROWS.map((p) => p.row)];
  const x0 = 30;
  const y0 = 30;
  const [bx, by] = cellAt(x0, y0, cols, widths, rows, "I", 27);
  const [hx, hy] = cellAt(x0, y0, cols, widths, rows, "L", 27);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={x0} y={y0} w={1220} h={470} url="docs.google.com/spreadsheets · Previsión">
        <SheetApp name={MODEL_NAME} tabs={TABS} tab={4} cellRef={`${sel[0]}${sel[1]}`} formula={formula} cols={cols} widths={widths} rows={rows} cells={cells} sel={sel[1] === 25 ? undefined : sel} t={t} />
      </AppWindow>
      <Spot t={t} at={15000} until={19300} x={bx - 38} y={by - 13} w={76} h={26} r={4} />
      <Spot t={t} at={19500} until={24300} x={hx - 38} y={hy - 13} w={76} h={26} r={4} />
      <Callout x={bx - 120} y={by + 30} p={window_(t, 15200, 19400, 350)} tone={GREEN} w={240}>
        Mes {KB.equilibrio}: resultado {eur(r[KB.equilibrio! - 1].resultado)}. Punto de equilibrio.
      </Callout>
      <Callout x={hx - 200} y={by + 30} p={window_(t, 19700, 24400, 350)} tone={RED} w={300}>
        Mes {PISTA.hireMes}: entra comercial (+{eur(PISTA.hireCoste)}/mes) → {eur(r[PISTA.hireMes - 1].resultado)}
      </Callout>
      <div style={{ position: "absolute", left: 30, top: 520, width: 1220, display: "flex", gap: 12 }}>
        {[
          { k: "Mes de equilibrio · Previsión!C34", v: `mes ${KB.equilibrio}`, at: 15000 },
          { k: "Caja mínima · C35", v: eur(KB.cajaMinima), at: 16000 },
          { k: "Mes de la caja mínima · C36", v: `mes ${KB.mesCajaMinima}`, at: 16600 },
          { k: "Ingresos año 1 · C38", v: eur(KB.ingresos1), at: 17200 },
          { k: "Empresas mes 24 · C42", v: dec(KB.clientes24), at: 17800 },
        ].map((x) => (
          <Kpi key={x.k} k={x.k} v={x.v} style={{ flex: 1, boxShadow: "0 10px 26px rgba(20,14,70,.12)", ...pop(inn(t, x.at, 500)) }} />
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  15 · Unit economics
// ══════════════════════════════════════════════════════════
function UnitEconomics({ t }: SceneProps) {
  const cards = [
    { k: "ARPA", v: eur(U.arpa), sub: `${PISTA.plazas} plazas × ${PISTA.precio} €`, at: 4500 },
    { k: "Margen bruto por empresa", v: eur(U.mb), sub: `${pct(U.mbPct)} del ARPA`, at: 6500 },
    { k: "CAC de pago", v: eur(U.cac), sub: `${eur(PISTA.ads)} ÷ ${dec(U.pagos, 2)} empresas`, at: 9500 },
    { k: "Vida media", v: `${dec(U.vida)} meses`, sub: `1 ÷ churn ${pct(BASE.churn)}`, at: 14000 },
    { k: "LTV", v: eur(U.ltv), sub: "margen × vida media", at: 15500 },
    { k: "Payback del CAC", v: `${dec(U.payback)} meses`, sub: "objetivo ≤ 12", at: 20500 },
  ];
  const g = inn(t, 19000, 1200);
  const gx = (v: number) => 60 + (Math.min(v, 10) / 10) * 1040;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, color: INK, fontSize: 36 }}>
        Unit economics · <em>lo que deja cada cliente</em>
      </h2>
      <div style={{ position: "absolute", left: 60, top: 110, width: 1160, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {cards.map((c) => (
          <div key={c.k} style={{ padding: "18px 20px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 40px rgba(20,14,70,.12)", ...pop(inn(t, c.at, 500)) }}>
            <small style={{ fontSize: 13, color: "#6c6880" }}>{c.k}</small>
            <b style={{ display: "block", fontSize: 34, letterSpacing: "-0.03em", color: INK }}>{c.v}</b>
            <small style={{ ...mono, fontSize: 12, color: "#4b4860" }}>{c.sub}</small>
          </div>
        ))}
      </div>
      <div style={{ ...card, left: 60, top: 370, width: 1160, height: 170, padding: "16px 0", opacity: g }}>
        <b style={{ marginLeft: 30, fontSize: 16, color: INK }}>LTV / CAC = {dec(U.ratio)}</b>
        <span style={{ marginLeft: 12, padding: "3px 10px", borderRadius: 999, background: "#e6f4ea", color: GREEN, fontWeight: 800, fontSize: 12 }}>Sano (≥ 3)</span>
        <svg width="1160" height="110" style={{ position: "absolute", left: 0, top: 54 }} aria-hidden>
          <rect x={gx(0)} y="30" width={gx(1) - gx(0)} height="18" fill="#fce8e6" />
          <rect x={gx(1)} y="30" width={gx(3) - gx(1)} height="18" fill="#fff4dc" />
          <rect x={gx(3)} y="30" width={gx(10) - gx(3)} height="18" fill="#e6f4ea" />
          {[0, 1, 3, 5, 10].map((v) => (
            <text key={v} x={gx(v)} y="70" textAnchor="middle" fontSize="12" fill="#6c6880">
              {v === 10 ? "10+" : v}
            </text>
          ))}
          <text x={(gx(0) + gx(1)) / 2} y="22" textAnchor="middle" fontSize="11" fill={RED}>
            pierdes dinero
          </text>
          <text x={(gx(1) + gx(3)) / 2} y="22" textAnchor="middle" fontSize="11" fill="#a35f00">
            ajustado
          </text>
          <text x={(gx(3) + gx(10)) / 2} y="22" textAnchor="middle" fontSize="11" fill={GREEN}>
            sano
          </text>
          <g transform={`translate(${gx(U.ratio * ease.out(g))}, 0)`}>
            <path d="M0 52 l-8 14 h16z" fill={INK} />
            <line x1="0" x2="0" y1="26" y2="52" stroke={INK} strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  16 · Escenarios
// ══════════════════════════════════════════════════════════
function Escenarios({ t }: SceneProps) {
  const rO = prog(t, 5000, 7500);
  const rB = prog(t, 6500, 9000);
  const rP = prog(t, 9500, 13000);
  const cw = 690;
  const chh = 400;
  const minM = KP.mesCajaMinima;
  const [mx, my] = cashXY(cw, chh, 0, minM);
  const zero = ROWS[0].findIndex((r) => r.caja < 0) + 1;
  const [zx, zy] = cashXY(cw, chh, 0, zero);
  const mk = inn(t, 15000, 500);
  const rowsT: [string, (k: (typeof K)[number]) => string][] = [
    ["Mes de equilibrio", (k) => (k.equilibrio ? String(k.equilibrio) : "> 24")],
    ["Caja mínima", (k) => eur(k.cajaMinima)],
    ["Financiación necesaria", (k) => eur(k.financiacion)],
    ["Ingresos año 1", (k) => eur(k.ingresos1)],
    ["Empresas mes 24", (k) => dec(k.clientes24)],
  ];
  const colOn = [inn(t, 9500, 400), inn(t, 6500, 400), inn(t, 5000, 400)];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={600} url="docs.google.com/spreadsheets · Escenarios">
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "16px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph kind="sheets" size={22} />
            <b style={{ fontSize: 15, fontWeight: 600 }}>Escenarios · los tres a la vez</b>
            <small style={{ marginLeft: "auto", padding: "3px 10px", borderRadius: 999, background: "#e6f4ea", color: GREEN, fontWeight: 700, opacity: inn(t, 2500, 400) }}>Escenarios!B39 · OK: cuadra con el escenario activo</small>
          </div>
          <table style={{ position: "absolute", left: 20, top: 70, width: 450, borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "8px", background: INK, color: "#fff" }}>Indicador</th>
                {SCENARIOS.map((s, i) => (
                  <th key={s.key} style={{ padding: "8px", background: SCN_COLORS[i], color: "#fff", opacity: 0.4 + colOn[i] * 0.6 }}>
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rowsT.map(([label, f], ri) => (
                <tr key={label} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "9px 8px", fontWeight: 600 }}>{label}</td>
                  {K.map((k, i) => {
                    const hot = i === 0 && (ri === 1 || ri === 2) && mk > 0;
                    return (
                      <td key={i} style={{ padding: "9px 8px", textAlign: "right", opacity: colOn[i], background: hot ? `rgba(252,232,230,${mk})` : "#fff8e8", color: hot ? RED : INK, fontWeight: 700 }}>
                        {f(k)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ position: "absolute", left: 490, top: 60 }}>
            <CashChart
              w={cw}
              h={chh}
              reveal={[rP, rB, rO]}
              marks={
                <>
                  {inn(t, 11500, 400) > 0 && (
                    <g opacity={inn(t, 11500, 400)}>
                      <circle cx={zx} cy={zy} r="6" fill="#fff" stroke={RED} strokeWidth="3" />
                      <text x={zx + 8} y={zy - 10} fontSize="11.5" fontWeight="700" fill={RED}>
                        bajo cero · mes {zero}
                      </text>
                    </g>
                  )}
                  {mk > 0 && (
                    <g opacity={mk}>
                      <circle cx={mx} cy={my} r="7" fill={RED} />
                      <text x={mx} y={my - 12} textAnchor="middle" fontSize="12" fontWeight="800" fill={RED}>
                        {eur(KP.cajaMinima)} · mes {minM}
                      </text>
                    </g>
                  )}
                </>
              }
            />
          </div>
          <div style={{ position: "absolute", left: 20, top: 300, width: 450, display: "grid", gap: 10 }}>
            <Kpi k={`Optimista · equilibrio`} v={`mes ${KO.equilibrio}`} tone="#e6f4ea" style={pop(inn(t, 5000, 400))} />
            <Kpi k={`Base · equilibrio`} v={`mes ${KB.equilibrio}`} tone="#eeebfb" style={pop(inn(t, 6500, 400))} />
            <Kpi k={`Pesimista · equilibrio`} v={`mes ${KP.equilibrio}`} tone="#fde4e1" style={pop(inn(t, 9500, 400))} />
          </div>
        </div>
      </AppWindow>
      <Callout x={560} y={540} p={inn(t, 15200, 400)} tone={RED} w={640}>
        Pesimista: toca fondo en {eur(KP.cajaMinima)}. Con un colchón de {eur(PISTA.colchon)}, necesitas {eur(KP.financiacion)} antes del mes {zero}.
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  17 · Inversor escéptico
// ══════════════════════════════════════════════════════════
function stress(a: Partial<Assumptions>, s: Partial<Scenario>) {
  return kpis(forecast({ ...BASE, ...s }, { ...PISTA, ...a }), { ...PISTA, ...a }).cajaMinima;
}
const WEAK = [
  { h: "Precio aceptado: 79 €/plaza", cell: "Supuestos!B7", caja: stress({ precio: PISTA.precio * 0.7 }, {}), exp: "10 llamadas con precio cerrado · 0 € · ≥ 3 de 10 aceptan" },
  { h: "6 plazas por empresa", cell: "Supuestos!B8", caja: stress({ plazas: PISTA.plazas * 0.7 }, {}), exp: "Propuesta con mínimo de un grupo · 0 € · media ≥ 6" },
  { h: "Demo → cliente 22 %", cell: "Supuestos!D19", caja: stress({}, { dc: BASE.dc * 0.7 }), exp: "10 demos con piloto de 1 mes · 0 € · ≥ 2 firmas" },
  { h: "1 empresa/mes por referidos", cell: "Supuestos!D20", caja: stress({}, { ref: BASE.ref * 0.7 }), exp: "1 mes gratis por referido · 79 € · ≥ 1 firma en 30 días" },
  { h: "CPL 85 €", cell: "Supuestos!D17", caja: stress({}, { cpl: BASE.cpl * 1.3 }), exp: "300 € en LinkedIn Ads · 300 € · CPL ≤ 85 €" },
];

function Inversor({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={630} url="claude.ai/project/pista-plan-de-negocio">
        <ClaudeShell
          title={
            <>
              <span style={{ color: "#8a8475" }}>Pista · Plan de negocio /</span> Borrador del plan
            </>
          }
          input={ph("Responde a Claude…")}
        >
          <UserMsg style={rise(inn(t, 400, 400), 10)}>
            Ahora haz de inversor escéptico que ha visto 500 planes. Dime las 5 hipótesis más débiles: por qué, qué celda la contiene, qué pasa con la caja mínima si sale un 30 % peor y un experimento de 14 días.
          </UserMsg>
          {t > 4000 && (
            <Answer style={rise(inn(t, 4000, 400), 10)}>
              <span style={{ display: "block", marginBottom: 6 }}>
                He leído el modelo. Caja mínima actual (base): <b>{eur(KB.cajaMinima)}</b>. Ordenadas de más a menos peligrosa:
              </span>
              <div style={{ display: "grid", gap: 6 }}>
                {WEAK.map((w, i) => {
                  const p = inn(t, 5200 + i * 800, 400);
                  const hot = i === 0 && t > 15000;
                  return (
                    <div
                      key={w.h}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "26px 1.3fr 1fr 1fr 2.1fr",
                        gap: 10,
                        alignItems: "center",
                        padding: "7px 10px",
                        borderRadius: 10,
                        background: hot ? "#fde4e1" : "#fff",
                        border: `1px solid ${hot ? "#f3a59d" : "#e4dfd3"}`,
                        ...rise(p, 6),
                      }}
                    >
                      <b style={{ width: 22, height: 22, display: "grid", placeItems: "center", borderRadius: 6, background: i < 2 ? RED : "#a35f00", color: "#fff", fontSize: 12 }}>{i + 1}</b>
                      <b style={{ fontSize: 12.5 }}>{w.h}</b>
                      <span style={{ ...mono, fontSize: 11, color: VIOLET, opacity: inn(t, 6000 + i * 300, 300) }}>{w.cell}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: w.caja < 0 ? RED : "#5d584c", opacity: inn(t, 10000 + i * 350, 300) }}>
                        −30 % → {eur(w.caja)}
                      </span>
                      <span style={{ fontSize: 11.5, color: "#3d392f", opacity: inn(t, 19500 + i * 300, 300) }}>Experimento: {w.exp}</span>
                    </div>
                  );
                })}
              </div>
            </Answer>
          )}
        </ClaudeShell>
      </AppWindow>
      <Callout x={420} y={500} p={inn(t, 15200, 400)} tone={RED} w={600}>
        Lo que más mueve la caja no es lo que más preocupa: el precio, antes que el CPL.
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  18 · Registro de hipótesis
// ══════════════════════════════════════════════════════════
const HYP = [
  ["H1", "Pagan 79 €/plaza/mes sin negociar", "Supuestos!B7", "≥ 3 de 10 aceptan", "10 llamadas con precio", "0", "15/01/2027"],
  ["H2", "CPL en LinkedIn ≤ 85 €", "Supuestos!D17", "CPL ≤ 85 € con 300 €", "Formulario nativo, 14 días", "300", "20/01/2027"],
  ["H3", "El 28 % de leads pide demo", "Supuestos!D18", "≥ 8 demos de 30 leads", "3 emails + agenda", "0", "31/01/2027"],
  ["H4", "El 22 % de demos firma", "Supuestos!D19", "≥ 2 firmas de 10", "Piloto de 1 mes", "0", "15/02/2027"],
  ["H5", "Churn < 3 % al mes", "Supuestos!D21", "Asistencia ≥ 75 %", "Piloto 2 meses", "0", "01/03/2027"],
  ["H6", "Profesorado a 30 €/h", "Supuestos!B11", "3 aceptan", "2 bolsas de empleo", "0", "10/01/2027"],
  ["H7", "6 plazas por empresa", "Supuestos!B8", "Media ≥ 6", "Mínimo un grupo", "0", "28/02/2027"],
  ["H8", "1 empresa/mes por referidos", "Supuestos!D20", "≥ 1 en 30 días", "1 mes gratis", "79", "28/02/2027"],
  ["H9", "Comercial: +1 empresa/mes", "Supuestos!B30", "Pipeline ≥ 3× objetivo", "3 meses a comisión", "0", "01/09/2027"],
  ["H10", "Sin financiación en el base", "Dashboard!C5", "Caja mín. ≥ 5.000 €", "Revisión mensual", "0", "31/03/2027"],
];
const STATES: Record<string, [string, string]> = {
  Pendiente: ["#eceff1", "#455a64"],
  "En curso": ["#fff4dc", "#7a4d00"],
  Validada: ["#e6f4ea", "#137333"],
  Descartada: ["#fde4e1", "#a52714"],
};

function Hipotesis({ t }: SceneProps) {
  const cols = ["A", "B", "D", "F", "G", "H", "J", "K"];
  const widths = [44, 230, 112, 160, 180, 60, 96, 110];
  const rows = range(1, 11);
  const cells: Record<string, Cell> = {};
  ["id", "hipotesis", "celda_del_modelo", "umbral_de_exito", "experimento", "coste_eur", "fecha_limite", "estado"].forEach((h, i) => (cells[`${cols[i]}1`] = { v: h, tone: "head" }));
  const valid = t > 12600;
  HYP.forEach((h, i) => {
    const r = i + 2;
    const on = inn(t, 1600 + i * 250, 300);
    h.forEach((v, j) => (cells[`${cols[j]}${r}`] = { v, o: on, tone: j === 2 ? "link" : undefined, right: j === 5 }));
    cells[`K${r}`] = { v: valid ? "" : "Pendiente", o: on };
  });
  const panel = window_(t, 10500, 15000, 400);
  const chipState = (i: number) => (i === 0 && t > 13800 ? "En curso" : i === 1 && t > 14400 ? "En curso" : "Pendiente");
  const x0 = 30;
  const y0 = 30;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={x0} y={y0} w={1220} h={560} url="docs.google.com/spreadsheets · registro-hipotesis">
        <SheetApp
          name="Pista · Registro de hipótesis"
          tabs={["registro-hipotesis"]}
          tab={0}
          cellRef={t > 10500 ? "K2:K11" : "C2"}
          formula={t > 10500 ? "Pendiente" : "Supuestos!B7"}
          cols={cols}
          widths={widths}
          rows={rows}
          cells={cells}
          range={t > 10500 ? ["K", 2, "K", 11] : undefined}
          t={t}
          overlay={
            <>
              {valid &&
                HYP.map((_, i) => {
                  const st = chipState(i);
                  const [bg, fg] = STATES[st];
                  const left = ROW_HDR + widths.slice(0, 7).reduce((a, b) => a + b, 0) + 6;
                  const top = SH_HEAD + COL_H + (i + 1) * ROW_H + 4;
                  return (
                    <span key={i} style={{ position: "absolute", left, top, padding: "1px 8px", borderRadius: 999, background: bg, color: fg, fontSize: 11, fontWeight: 700, ...pop(inn(t, 12600 + i * 80, 300)) }}>
                      {st} ▾
                    </span>
                  );
                })}
              {panel > 0 && (
                <div style={{ position: "absolute", right: 0, top: 104, bottom: 32, width: 300, background: "#fff", borderLeft: "1px solid #e1e3e1", boxShadow: "-8px 0 24px rgba(0,0,0,.08)", padding: "14px 16px", opacity: panel, transform: `translateX(${(1 - panel) * 40}px)` }}>
                  <b style={{ fontSize: 14 }}>Reglas de validación de datos</b>
                  <small style={{ display: "block", marginTop: 12, color: "#5f6368" }}>Aplicar al intervalo</small>
                  <span style={{ ...mono, display: "block", padding: "6px 8px", border: "1px solid #c7c7c7", borderRadius: 4, marginTop: 4 }}>K2:K11</span>
                  <small style={{ display: "block", marginTop: 12, color: "#5f6368" }}>Criterios</small>
                  <span style={{ display: "block", padding: "6px 8px", border: "1px solid #c7c7c7", borderRadius: 4, marginTop: 4 }}>Desplegable ▾</span>
                  {Object.entries(STATES).map(([k, [bg, fg]]) => (
                    <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <i style={{ width: 14, height: 14, borderRadius: "50%", background: bg, border: `2px solid ${fg}` }} />
                      <span style={{ flex: 1, padding: "5px 8px", border: "1px solid #c7c7c7", borderRadius: 4 }}>{k}</span>
                    </div>
                  ))}
                  <span style={{ display: "inline-block", marginTop: 14, padding: "7px 18px", borderRadius: 18, background: "#0b57d0", color: "#fff", fontWeight: 600 }}>Hecho</span>
                </div>
              )}
            </>
          }
        />
      </AppWindow>
      <Callout x={330} y={605} p={window_(t, 5200, 10300, 350)} tone={VIOLET} w={620}>
        Cada hipótesis apunta a su celda: cuando la valides, cambias ese número y el plan se actualiza.
      </Callout>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  19 · Errores típicos
// ══════════════════════════════════════════════════════════
const ERRORS = [
  { e: "Crecer sin bajas: un palo de hockey", f: "Churn en Supuestos!D21 y SOM < 5 % del SAM (Mercado!B17)", at: 3500 },
  { e: "Olvidar tu sueldo o las comisiones", f: "Sueldo en B23 y comisión de cobro en B13–B14 desde el mes 1", at: 9000 },
  { e: "Datos de mercado sin fuente", f: "Organismo, tabla y fecha, o la etiqueta [VERIFICAR]", at: 13500 },
  { e: "Escribir números encima de fórmulas", f: "Datos → Proteger hojas y rangos; audita con Ctrl + `", at: 18000 },
  { e: "Confundir beneficio con caja", f: "Decide con la caja mínima (Previsión!C35), no con el resultado", at: 22000 },
];
function Errores({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 36, fontSize: 38 }}>
        5 errores · <em>y su arreglo</em>
      </h2>
      {ERRORS.map((x, i) => {
        const p = inn(t, x.at, 500);
        const fix = inn(t, x.at + 1400, 500);
        return (
          <div key={x.e} style={{ position: "absolute", left: 80, top: 116 + i * 104, width: 1120, height: 88, display: "flex", gap: 14, ...rise(p, 16) }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", borderRadius: 16, background: "rgba(217,48,37,.18)", border: "1px solid rgba(255,120,110,.4)", color: "#fff" }}>
              <b style={{ width: 30, height: 30, flex: "none", display: "grid", placeItems: "center", borderRadius: "50%", background: RED }}>✗</b>
              <b style={{ fontSize: 18 }}>{x.e}</b>
            </div>
            <div style={{ flex: 1.2, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", borderRadius: 16, background: "#fff", opacity: fix, transform: `translateX(${(1 - fix) * 20}px)` }}>
              <b style={{ width: 30, height: 30, flex: "none", display: "grid", placeItems: "center", borderRadius: "50%", background: "#0f9d8a", color: "#fff" }}>✓</b>
              <span style={{ fontSize: 15.5, color: INK, fontWeight: 600, lineHeight: 1.35 }}>{x.f}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  20 · Resumen ejecutivo y Gamma
// ══════════════════════════════════════════════════════════
function Resumen({ t }: SceneProps) {
  const g = inn(t, 11000, 600);
  const fmtChoice = t > 14000;
  const gen = prog(t, 16500, 19500);
  const filled = [
    ["Mes de equilibrio (base)", String(KB.equilibrio)],
    ["Caja mínima (base)", eur(KB.cajaMinima)],
    ["Ingresos año 1 (base)", eur(KB.ingresos1)],
    ["MRR mes 12 (base)", eur(KB.mrr12)],
    ["LTV/CAC (base)", dec(U.ratio)],
    ["Pesimista: financiación", eur(KP.financiacion)],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={620} h={630} url="claude.ai/project/pista-plan-de-negocio">
        <ClaudeShell title="Resumen ejecutivo" input={ph("Responde a Claude…")}>
          <UserMsg style={{ ...rise(inn(t, 300, 400), 10), maxWidth: "96%", width: "96%" }}>
            <b>Usa EXACTAMENTE estas cifras de mi Dashboard:</b>
            {filled.map(([k, v], i) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <span>- {k}:</span>
                <span style={{ opacity: inn(t, 1200 + i * 450, 300) }}>
                  <Tag kind="ok">{v}</Tag>
                </span>
              </div>
            ))}
          </UserMsg>
          {t > 5600 && (
            <Answer style={rise(inn(t, 5600, 400), 10)}>
              <div style={{ padding: "10px 12px", borderRadius: 10, border: "1px solid #e4dfd3", background: "#fff", fontSize: 11.5, lineHeight: 1.5 }}>
                <b style={{ fontSize: 13 }}>Pista · Resumen ejecutivo</b>
                <p style={{ margin: "4px 0 0", fontSize: 12, lineHeight: 1.5 }}>{typed(`Inglés profesional en directo para equipos remotos de 20 a 199 personas, a 79 € por plaza y mes. En el escenario base llegamos al equilibrio en el mes ${KB.equilibrio}, con una caja mínima de ${eur(KB.cajaMinima)} e ingresos de ${eur(KB.ingresos1)} el primer año. En el pesimista necesitaríamos ${eur(KP.financiacion)}.`, t, 6200, 70)}</p>
              </div>
            </Answer>
          )}
        </ClaudeShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 670, top: 30, width: 580, height: 630, opacity: g, transform: `translateX(${(1 - g) * 60}px)` }}>
        <AppWindow x={0} y={0} w={580} h={630} url="gamma.app/create">
          <div style={{ position: "absolute", inset: 0, background: "#f6f3ff", padding: "16px 20px", fontSize: 12.5 }}>
            {gen <= 0 ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Glyph kind="gamma" size={26} />
                  <b style={{ fontSize: 16 }}>Crear con IA</b>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 16 }}>
                  {["Pegar texto", "Generar", "Importar archivo"].map((o) => (
                    <div key={o} style={{ padding: "16px 10px", borderRadius: 12, background: "#fff", textAlign: "center", fontWeight: 700, border: `2px solid ${o === "Pegar texto" && t > 12500 ? GAMMA : "#e6e0f5"}` }}>
                      {o}
                    </div>
                  ))}
                </div>
                {t > 12500 && (
                  <div style={{ marginTop: 16, ...rise(inn(t, 12500, 400), 8) }}>
                    <small style={{ color: "#6c6880" }}>¿Qué quieres crear?</small>
                    <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                      {["Presentación", "Página web", "Documento", "Redes sociales"].map((o) => (
                        <span key={o} style={{ padding: "6px 12px", borderRadius: 999, background: o === "Documento" && fmtChoice ? GAMMA : "#fff", color: o === "Documento" && fmtChoice ? "#fff" : "#3c3355", fontWeight: 700, border: "1px solid #e6e0f5" }}>
                          {o}
                        </span>
                      ))}
                    </div>
                    <div style={{ marginTop: 12, height: 200, padding: "10px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e6e0f5", fontSize: 11.5, color: "#3c3355", lineHeight: 1.5, overflow: "hidden" }}>
                      Convierte este resumen ejecutivo en un one-pager A4 para un banco o inversor… No cambies ninguna cifra ni añadas datos.
                      <br />
                      <br />
                      Pista · Resumen ejecutivo — Inglés profesional en directo para equipos remotos…
                    </div>
                    <span style={{ display: "inline-block", marginTop: 12, padding: "8px 18px", borderRadius: 10, background: GAMMA, color: "#fff", fontWeight: 700 }}>Continuar →</span>
                  </div>
                )}
              </>
            ) : (
              <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", height: 560, boxShadow: "0 10px 30px rgba(60,40,120,.12)" }}>
                <div style={{ background: INK, color: "#fff", borderRadius: 8, padding: "12px 14px", opacity: prog(gen, 0, 0.2) }}>
                  <b style={{ fontSize: 17 }}>Pista · Resumen ejecutivo</b>
                  <small style={{ display: "block", opacity: 0.8 }}>Inglés profesional en directo para equipos remotos</small>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12, opacity: prog(gen, 0.2, 0.45) }}>
                  {["Problema", "Solución", "Cliente"].map((h) => (
                    <div key={h}>
                      <b style={{ color: VIOLET, fontSize: 11 }}>{h.toUpperCase()}</b>
                      <i style={{ display: "block", height: 6, marginTop: 6, borderRadius: 3, background: "#ebe9f4" }} />
                      <i style={{ display: "block", height: 6, marginTop: 4, width: "80%", borderRadius: 3, background: "#ebe9f4" }} />
                      <i style={{ display: "block", height: 6, marginTop: 4, width: "60%", borderRadius: 3, background: "#ebe9f4" }} />
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14, opacity: prog(gen, 0.45, 0.7) }}>
                  {[
                    ["Equilibrio", `mes ${KB.equilibrio}`],
                    ["Caja mínima", eur(KB.cajaMinima)],
                    ["Ingresos año 1", eur(KB.ingresos1)],
                    ["LTV / CAC", dec(U.ratio)],
                  ].map(([k, v]) => (
                    <div key={k} style={{ position: "relative", padding: "8px 10px", borderRadius: 8, background: "#fff4dc" }}>
                      <small style={{ color: "#6c6880" }}>{k}</small>
                      <b style={{ display: "block", fontSize: 19, color: INK }}>{v}</b>
                      {t > 19500 && <span style={{ position: "absolute", right: 8, top: 8, color: GREEN, fontWeight: 800, ...pop(inn(t, 19500, 300)) }}>✓ hoja</span>}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 14, height: 150, borderRadius: 8, border: "1px solid #eee", opacity: prog(gen, 0.7, 1), overflow: "hidden" }}>
                  <CashChart w={500} h={150} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12, opacity: prog(gen, 0.85, 1), fontSize: 11.5 }}>
                  <div>
                    <b style={{ color: VIOLET, fontSize: 11 }}>QUÉ NECESITAMOS</b>
                    <div style={{ marginTop: 4 }}>{eur(KP.financiacion)} para cubrir el pesimista, antes del mes 8.</div>
                  </div>
                  <div>
                    <b style={{ color: VIOLET, fontSize: 11 }}>PRÓXIMOS 90 DÍAS</b>
                    <div style={{ marginTop: 4 }}>Validar precio · medir CPL · 5 primeras empresas.</div>
                  </div>
                </div>
                <small style={{ display: "block", marginTop: 12, color: "#6c6880" }}>Exportar → PDF · PowerPoint</small>
              </div>
            )}
          </div>
        </AppWindow>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  21 · La entrega
// ══════════════════════════════════════════════════════════
function Entrega({ t }: SceneProps) {
  const panels = [
    {
      at: 0,
      icon: "doc" as GlyphKind,
      title: "Plan en PDF",
      tip: "Antes, borra los textos grises y los ejemplos de la plantilla.",
      body: (
        <div style={{ display: "grid", gap: 4, fontSize: 15 }}>
          {["Archivo", "  Descargar ›", "    Microsoft Word (.docx)", "    Documento PDF (.pdf)", "    Texto sin formato (.txt)"].map((m) => (
            <span key={m} style={{ whiteSpace: "pre", padding: "4px 8px", borderRadius: 6, background: m.includes("PDF") && t > 2500 ? "#d3e3fd" : undefined, fontWeight: m.includes("PDF") ? 700 : 400 }}>
              {m}
            </span>
          ))}
        </div>
      ),
    },
    {
      at: 4500,
      icon: "sheets" as GlyphKind,
      title: "Modelo como lector",
      tip: "Ven las fórmulas y pueden hacer una copia, pero no cambian la tuya.",
      body: (
        <div style={{ fontSize: 15 }}>
          <b>Compartir «{MODEL_NAME}»</b>
          <small style={{ display: "block", marginTop: 10, color: "#5f6368" }}>Acceso general</small>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4, padding: "8px 10px", borderRadius: 8, background: "#f1f3f4" }}>
            <span>Cualquier persona con el enlace</span>
            <b style={{ padding: "3px 8px", borderRadius: 6, background: t > 7000 ? "#d3e3fd" : "#fff" }}>Lector ▾</b>
          </div>
          <span style={{ display: "inline-block", marginTop: 10, padding: "6px 14px", borderRadius: 18, border: "1px solid #0b57d0", color: "#0b57d0", fontWeight: 600 }}>Copiar enlace</span>
        </div>
      ),
    },
    {
      at: 9500,
      icon: "sheets" as GlyphKind,
      title: "Versión con nombre",
      tip: "Una versión por envío: sabrás qué cifras vio cada banco o inversor.",
      body: (
        <div style={{ fontSize: 15 }}>
          <span style={{ color: "#5f6368" }}>Archivo › Historial de versiones ›</span>
          <b style={{ display: "block", margin: "6px 0" }}>Asignar nombre a la versión actual</b>
          <span style={{ display: "block", padding: "8px 10px", borderRadius: 6, border: "2px solid #0b57d0" }}>
            {typed("v1 · Banco · 2 dic. 2026", t, 10500, 16)}
            {t > 10500 && t < 13000 && <Caret t={t} color="#1a73e8" />}
          </span>
        </div>
      ),
    },
  ];
  const checks = ["11 secciones, sin textos grises", "Cifras = Dashboard", "Fuentes con fecha", "Modelo como lector", "Versión con nombre"];
  return (
    <div className="axr-vs axr-vs--soft">
      {panels.map((p, i) => (
        <div key={p.title} style={{ ...card, left: 40 + i * 410, top: 60, width: 390, height: 330, padding: "18px 20px", ...rise(inn(t, p.at, 600), 24) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Glyph kind={p.icon} size={30} />
            <span>
              <span className="axr-vs__card-kicker">Paso {i + 1}</span>
              <b style={{ display: "block", fontSize: 18, color: INK }}>{p.title}</b>
            </span>
          </div>
          {p.body}
          <p style={{ position: "absolute", left: 20, right: 20, bottom: 16, margin: 0, padding: "10px 12px", borderRadius: 10, background: "#f4f3fb", fontSize: 13, lineHeight: 1.4, color: INK }}>{p.tip}</p>
        </div>
      ))}
      <div style={{ ...card, left: 40, top: 420, width: 1200, height: 140, padding: "18px 26px", ...rise(inn(t, 14000, 500), 20) }}>
        <span className="axr-vs__card-kicker">Antes de enviarlo</span>
        <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          {checks.map((c, i) => {
            const on = t > 14500 + i * 450;
            return (
              <span key={c} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: 12, border: `1px solid ${on ? "#bfe7dd" : "#ebe9f4"}`, background: on ? "#f1fbf8" : "#fff", fontWeight: 600, fontSize: 14.5 }}>
                <i style={{ width: 22, height: 22, display: "grid", placeItems: "center", borderRadius: 6, background: on ? "#0f9d8a" : "#eee", color: "#fff", fontStyle: "normal", fontWeight: 800 }}>{on ? "✓" : ""}</i>
                {c}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  22 · Cierre
// ══════════════════════════════════════════════════════════
function Cierre({ t }: SceneProps) {
  const takes: { g: GlyphKind; k: string; v: string }[] = [
    { g: "doc", k: "Plan de 11 secciones", v: "En la plantilla, con fuentes" },
    { g: "sheets", k: "Modelo a 24 meses", v: "3 escenarios · unit economics" },
    { g: "pdf", k: "One-pager + hipótesis", v: "Listo para enviar y validar" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 80 }}>
        Ya lo tienes: <em>un plan que se sostiene</em>
      </h2>
      {takes.map((x, i) => (
        <div key={x.k} style={{ ...card, left: 100 + i * 370, top: 210, width: 340, height: 170, padding: "22px", display: "grid", justifyItems: "start", gap: 8, ...pop(inn(t, 700 + i * 400, 500)) }}>
          <Glyph kind={x.g} size={40} />
          <b style={{ fontSize: 20, color: INK }}>{x.k}</b>
          <small style={{ fontSize: 14, color: "#6c6880" }}>{x.v}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", ...rise(inn(t, 5000, 500), 12) }}>
        <span style={{ display: "inline-block", padding: "12px 22px", borderRadius: 999, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", fontWeight: 700, fontSize: 18 }}>
          Siguiente: ¿cuánto cuesta de verdad contratar un equipo remoto? →
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", color: "#b9b2ff", fontWeight: 700, letterSpacing: "0.08em", fontSize: 18, ...rise(inn(t, 9500, 500), 10) }}>
        <BrandMark size={16} /> Learn something. Build something. Launch something.
      </div>
    </div>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  brief: Brief,
  proyecto: Proyecto,
  importar: Importar,
  investigacion: Investigacion,
  mercado: Mercado,
  plan: Plan,
  documento: Documento,
  supuestos: Supuestos,
  embudo: Embudo,
  prevision: Prevision,
  "unit-economics": UnitEconomics,
  escenarios: Escenarios,
  inversor: Inversor,
  hipotesis: Hipotesis,
  errores: Errores,
  resumen: Resumen,
  entrega: Entrega,
  cierre: Cierre,
};
