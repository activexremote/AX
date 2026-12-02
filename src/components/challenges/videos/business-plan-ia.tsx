"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import {
  Camera,
  Caret,
  Cursor,
  Spot,
  ease,
  inn,
  pop,
  prog,
  rise,
  track,
  trackXY,
  typed,
  typingDone,
  window_,
} from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import {
  BRIEF_EXAMPLE,
  PISTA,
  SCENARIOS,
  forecast,
  kpis,
  type ForecastRow,
} from "@/lib/challenges/videos/business-plan-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 05 · Construye tu Business Plan con IA en 45 minutos
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/business-plan-ia.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Las cifras de la hoja no están escritas a mano: salen de `forecast()`,
//  la misma cuenta que hacen las fórmulas, así que vídeo y plantilla cuadran.
// ══════════════════════════════════════════════════════════

const CLAUDE = "#d9774b";
const GREEN = "#188038";
const RED = "#d93025";
const VIOLET = "#5b4bf5";
const AMBER = "#ffb547";

const ROWS = {
  pesimista: forecast(SCENARIOS[0].altas, SCENARIOS[0].bajas),
  base: forecast(SCENARIOS[1].altas, SCENARIOS[1].bajas),
  optimista: forecast(SCENARIOS[2].altas, SCENARIOS[2].bajas),
};
const K = {
  pesimista: kpis(ROWS.pesimista),
  base: kpis(ROWS.base),
  optimista: kpis(ROWS.optimista),
};

/** Enteros con punto de miles, como los enseña la hoja con formato de número. */
function fmt(n: number): string {
  const r = Math.round(n);
  const s = Math.abs(r)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return r < 0 ? `-${s}` : s;
}
const eur = (n: number) => `${fmt(n)} €`;

// ── Iconos propios (no son logotipos) ─────────────────────
function Glyph({ kind, size = 40 }: { kind: "claude" | "sheets" | "doc"; size?: number }) {
  if (kind === "claude")
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
        <rect width="40" height="40" rx="11" fill={CLAUDE} />
        <path d="M9 12.5a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H18l-6 5v-5h1a4 4 0 0 1-4-4z" fill="#fff" />
        <text x="20" y="22.5" textAnchor="middle" fontSize="12" fontWeight="800" fill={CLAUDE}>
          C
        </text>
      </svg>
    );
  if (kind === "sheets")
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
        <path d="M9 3h15l9 9v23a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#1e8e3e" />
        <path d="M24 3v7a2 2 0 0 0 2 2h7z" fill="#81c995" />
        <rect x="12" y="18" width="16" height="12" rx="1" fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M12 24h16M19 18v12" stroke="#fff" strokeWidth="2" />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h15l9 9v23a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#4285f4" />
      <path d="M24 3v7a2 2 0 0 0 2 2h7z" fill="#a1c2fa" />
      <path d="M13 19h14M13 24h14M13 29h9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Etiqueta ámbar de supuesto: lo que la IA propone y aún hay que comprobar. */
function Sup({ label, glow }: { label: string; glow?: number }) {
  const g = glow ?? 0;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        margin: "0 2px",
        padding: "0 6px",
        borderRadius: 6,
        background: "#ffe9bd",
        color: "#7a4d00",
        fontWeight: 600,
        boxShadow: g > 0 ? `0 0 0 ${2 + g * 2}px rgba(255,181,71,${0.4 + g * 0.5})` : undefined,
        whiteSpace: "nowrap",
      }}
    >
      {label}
      <b style={{ fontSize: 8.5, letterSpacing: "0.08em", opacity: 0.75 }}>SUPUESTO</b>
    </span>
  );
}

type Seg = string | { s: string };
const segLen = (segs: Seg[]) => segs.reduce((a, s) => a + (typeof s === "string" ? s.length : 6), 0);

/** Texto que se va escribiendo con las etiquetas de supuesto dentro. */
function Rich({ segs, n, glow }: { segs: Seg[]; n: number; glow?: number }) {
  let left = n;
  const out: ReactNode[] = [];
  for (let i = 0; i < segs.length && left > 0; i++) {
    const sg = segs[i];
    if (typeof sg === "string") {
      out.push(<span key={i}>{sg.slice(0, left)}</span>);
      left -= sg.length;
    } else {
      out.push(<Sup key={i} label={sg.s} glow={glow} />);
      left -= 6;
    }
  }
  return <>{out}</>;
}

// ── Claude (recreación simplificada) ──────────────────────
function ClaudeShell({ children, input, focus, title }: { children: ReactNode; input: ReactNode; focus?: boolean; title: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf8f3", color: "#29261f", fontSize: 14 }}>
      <aside style={{ width: 190, padding: "16px 12px", background: "#f0ece3", borderRight: "1px solid #e4dfd3", display: "grid", alignContent: "start", gap: 10 }}>
        <Glyph kind="claude" size={26} />
        <span style={{ padding: "8px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e4dfd3", fontSize: 13, fontWeight: 600 }}>+ Nuevo chat</span>
        <small style={{ marginTop: 8, color: "#8a8475", fontSize: 11 }}>Recientes</small>
        {[82, 64, 72, 50].map((w, i) => (
          <i key={i} style={{ display: "block", width: `${w}%`, height: 9, borderRadius: 5, background: "#e2ddd1" }} />
        ))}
        <span style={{ marginTop: 230, fontSize: 11, color: "#8a8475" }}>Plan gratuito</span>
      </aside>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ height: 42, display: "grid", placeItems: "center", borderBottom: "1px solid #eee9de", fontSize: 13, fontWeight: 600, color: "#5d584c" }}>{title}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "14px 56px 0", display: "flex", flexDirection: "column", gap: 10 }}>{children}</div>
        <div
          style={{
            margin: "8px 56px 14px",
            minHeight: 58,
            padding: "11px 14px",
            borderRadius: 16,
            background: "#fff",
            border: `1px solid ${focus ? CLAUDE : "#e2ddd2"}`,
            boxShadow: focus ? "0 0 0 3px rgba(217,119,75,.15)" : "0 2px 8px rgba(0,0,0,.04)",
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
          }}
        >
          <div style={{ flex: 1, maxHeight: 96, overflow: "hidden", fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{input}</div>
          <span style={{ flex: "none", display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 9, background: CLAUDE, color: "#fff", fontWeight: 800 }}>↑</span>
        </div>
      </div>
    </div>
  );
}

const ph = (s: string) => <span style={{ color: "#9a9486" }}>{s}</span>;

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ alignSelf: "flex-end", maxWidth: "72%", padding: "9px 14px", borderRadius: 14, background: "#ece6da", fontSize: 12.5, lineHeight: 1.45, ...style }}>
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

function TypingInput({ text, t, at, cps, tail = 240 }: { text: string; t: number; at: number; cps: number; tail?: number }) {
  const s = typed(text, t, at, cps);
  if (!s) return ph("Escribe tu mensaje a Claude");
  return (
    <span>
      {s.length > tail ? `…${s.slice(-tail)}` : s}
      <Caret t={t} color={CLAUDE} />
    </span>
  );
}

// ── Google Sheets (recreación simplificada) ───────────────
const SH_HEAD = 104; // título + barra de herramientas + barra de fórmulas
const COL_H = 22;
const ROW_H = 28;
const ROW_HDR = 36;
const LETTERS = "ABCDEFGHIJKLMN";

type Cell = { v: string; b?: boolean; tone?: "neg" | "pos" | "head" | "key" | "dim"; o?: number };

function SheetApp({
  tabs,
  tab,
  cellRef,
  formula,
  caret,
  widths,
  rows,
  cells,
  sel,
  range,
  t,
}: {
  tabs: string[];
  tab: number;
  cellRef: string;
  formula: string;
  caret?: boolean;
  widths: number[];
  rows: number;
  cells: Record<string, Cell>;
  sel?: [number, number];
  range?: [number, number, number, number];
  t: number;
}) {
  const xs: number[] = [];
  let acc = ROW_HDR;
  for (const w of widths) {
    xs.push(acc);
    acc += w;
  }
  const colX = (c: number) => xs[c];
  const rowY = (r: number) => SH_HEAD + COL_H + (r - 1) * ROW_H;
  const total = ROW_HDR + widths.reduce((a, b) => a + b, 0);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 12.5 }}>
      <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
        <Glyph kind="sheets" size={24} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>Pista · Plan financiero</b>
          <span style={{ display: "flex", gap: 12, fontSize: 11, color: "#5f6368" }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 18, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: 30, margin: "0 10px", borderRadius: 16, background: "#edf2fa", display: "flex", alignItems: "center", gap: 14, padding: "0 14px", color: "#444746", fontSize: 11 }}>
        <span>↶</span>
        <span>↷</span>
        <span>100 %</span>
        <span>€</span>
        <span>%</span>
        <span>.0</span>
        <span style={{ fontWeight: 700 }}>B</span>
        <span style={{ fontStyle: "italic" }}>I</span>
        <span>Arial</span>
        <span>10</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 74, height: 30, display: "flex", alignItems: "center", borderBottom: "1px solid #e1e3e1" }}>
        <span style={{ width: 70, padding: "0 10px", color: "#444746", borderRight: "1px solid #e1e3e1" }}>{cellRef}</span>
        <i style={{ padding: "0 10px", color: "#80868b", fontStyle: "italic", fontFamily: "Georgia, serif" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 12, whiteSpace: "nowrap" }}>
          {formula}
          {caret && <Caret t={t} color="#1a73e8" />}
        </span>
      </div>
      {/* cabecera de columnas */}
      <div style={{ position: "absolute", left: 0, top: SH_HEAD, width: total, height: COL_H, background: "#f8f9fa", borderBottom: "1px solid #c7c7c7" }}>
        {widths.map((w, c) => (
          <span
            key={c}
            style={{
              position: "absolute",
              left: colX(c),
              width: w,
              height: COL_H,
              display: "grid",
              placeItems: "center",
              fontSize: 10.5,
              color: "#5f6368",
              borderLeft: "1px solid #e1e3e1",
              background: sel && sel[0] === c ? "#d3e3fd" : undefined,
            }}
          >
            {LETTERS[c]}
          </span>
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => {
        const r = i + 1;
        return (
          <div key={r} style={{ position: "absolute", left: 0, top: rowY(r), width: total, height: ROW_H, borderBottom: "1px solid #e8eaed" }}>
            <span style={{ position: "absolute", left: 0, width: ROW_HDR, height: ROW_H, display: "grid", placeItems: "center", fontSize: 10.5, color: "#5f6368", background: sel && sel[1] === r ? "#d3e3fd" : "#f8f9fa", borderRight: "1px solid #c7c7c7" }}>
              {r}
            </span>
            {widths.map((w, c) => {
              const key = `${LETTERS[c]}${r}`;
              const cell = cells[key];
              const num = cell && /^-?[\d.,]+( ?[€%])?$/.test(cell.v);
              const tone = cell?.tone;
              return (
                <span
                  key={key}
                  style={{
                    position: "absolute",
                    left: colX(c),
                    width: w,
                    height: ROW_H,
                    padding: "0 7px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: num ? "flex-end" : "flex-start",
                    borderLeft: "1px solid #e8eaed",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    fontWeight: cell?.b || tone === "head" ? 700 : 400,
                    color: tone === "neg" ? RED : tone === "pos" ? GREEN : tone === "dim" ? "#80868b" : "#202124",
                    background: tone === "head" ? "#f1f3f4" : tone === "key" ? "#fff4dc" : undefined,
                    opacity: cell?.o ?? 1,
                  }}
                >
                  {cell?.v}
                </span>
              );
            })}
          </div>
        );
      })}
      {range && (
        <div
          style={{
            position: "absolute",
            left: colX(range[0]),
            top: rowY(range[1]),
            width: colX(range[2]) + widths[range[2]] - colX(range[0]),
            height: (range[3] - range[1] + 1) * ROW_H,
            border: "2px dashed #1a73e8",
            background: "rgba(26,115,232,.07)",
            pointerEvents: "none",
          }}
        />
      )}
      {sel && (
        <div style={{ position: "absolute", left: colX(sel[0]) - 1, top: rowY(sel[1]) - 1, width: widths[sel[0]] + 2, height: ROW_H + 2, border: "2px solid #1a73e8", pointerEvents: "none" }}>
          <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: "#1a73e8", border: "1px solid #fff" }} />
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 34, display: "flex", alignItems: "center", gap: 4, padding: "0 12px", background: "#f8f9fa", borderTop: "1px solid #e1e3e1" }}>
        <span style={{ marginRight: 8, color: "#5f6368" }}>+</span>
        {tabs.map((x, i) => (
          <span key={x} style={{ padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: i === tab ? 700 : 500, color: i === tab ? "#0b57d0" : "#444746", background: i === tab ? "#e1e9f7" : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Posición en el escenario de una celda de un SheetApp dentro de un AppWindow en (x0, y0). */
function cellPos(x0: number, y0: number, widths: number[], c: number, r: number): [number, number] {
  const x = x0 + ROW_HDR + widths.slice(0, c).reduce((a, b) => a + b, 0) + widths[c] / 2;
  const y = y0 + 40 + SH_HEAD + COL_H + (r - 1) * ROW_H + ROW_H / 2;
  return [x, y];
}

// ── El gráfico de la previsión ────────────────────────────
function lerpRows(a: ForecastRow[], b: ForecastRow[], k: number): ForecastRow[] {
  return a.map((r, i) => {
    const s = b[i];
    const l = (x: number, y: number) => x + (y - x) * k;
    return {
      mes: r.mes,
      personas: l(r.personas, s.personas),
      ingresos: l(r.ingresos, s.ingresos),
      variables: l(r.variables, s.variables),
      fijos: r.fijos,
      resultado: l(r.resultado, s.resultado),
      caja: l(r.caja, s.caja),
    };
  });
}

function ForecastChart({ rows, w, h, reveal = 1, dark }: { rows: ForecastRow[]; w: number; h: number; reveal?: number; dark?: boolean }) {
  const pad = { l: 10, r: 10, t: 16, b: 24 };
  const pw = w - pad.l - pad.r;
  const phh = h - pad.t - pad.b;
  const RMAX = 5600;
  const RMIN = -2000;
  const yr = (v: number) => pad.t + phh * ((RMAX - v) / (RMAX - RMIN));
  const yc = (v: number) => pad.t + phh * (1 - v / 36000);
  const bw = pw / 12;
  const shown = reveal * 12;
  const pts = rows
    .filter((_, i) => i < shown)
    .map((r, i) => `${pad.l + bw * i + bw / 2},${yc(r.caja)}`)
    .join(" ");
  const be = rows.findIndex((r) => r.resultado >= 0);
  const ink = dark ? "#d9d5f5" : "#5f6368";
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <line x1={pad.l} x2={w - pad.r} y1={yr(0)} y2={yr(0)} stroke={ink} strokeOpacity=".5" />
      {rows.map((r, i) => {
        const p = Math.max(0, Math.min(1, shown - i));
        if (p <= 0) return null;
        const v = r.resultado * ease.out(p);
        const y = v >= 0 ? yr(v) : yr(0);
        return <rect key={i} x={pad.l + bw * i + bw * 0.18} y={y} width={bw * 0.64} height={Math.abs(yr(v) - yr(0))} rx="2" fill={v >= 0 ? GREEN : RED} opacity=".85" />;
      })}
      {pts && <polyline points={pts} fill="none" stroke={VIOLET} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
      {be >= 0 && shown > be + 0.5 && (
        <g opacity={Math.min(1, shown - be - 0.5)}>
          <line x1={pad.l + bw * be + bw / 2} x2={pad.l + bw * be + bw / 2} y1={pad.t - 4} y2={h - pad.b} stroke={AMBER} strokeWidth="2" strokeDasharray="5 4" />
          <text x={pad.l + bw * be + bw / 2 + 6} y={pad.t + 8} fontSize="11" fontWeight="700" fill={dark ? AMBER : "#a35f00"}>
            Equilibrio · mes {be + 1}
          </text>
        </g>
      )}
      {rows.map((_, i) => (
        <text key={i} x={pad.l + bw * i + bw / 2} y={h - 6} textAnchor="middle" fontSize="10" fill={ink}>
          {i + 1}
        </text>
      ))}
    </svg>
  );
}

function Legend({ dark }: { dark?: boolean }) {
  const c = dark ? "#d9d5f5" : "#5f6368";
  return (
    <div style={{ display: "flex", gap: 14, fontSize: 11, color: c }}>
      <span>
        <i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: GREEN, marginRight: 5 }} />
        Resultado del mes
      </span>
      <span>
        <i style={{ display: "inline-block", width: 14, height: 3, borderRadius: 2, background: VIOLET, marginRight: 5, verticalAlign: 3 }} />
        Caja acumulada
      </span>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu Business Plan con IA en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#business-plan-ia-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="business-plan-ia-ring" x1="0" x2="1">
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE
        </span>
        <h1>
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

// ── 02 · El resultado ─────────────────────────────────────
const SECTIONS = ["Resumen", "Problema", "Cliente", "Solución", "Mercado", "Modelo de ingresos", "Costes", "Riesgos"];

function Resultado({ t }: SceneProps) {
  const reveal = prog(t, 5600, 11500);
  const kp = K.base;
  const badges = [
    { k: "Equilibrio", v: `mes ${kp.equilibrio}`, at: 14600 },
    { k: "Caja mínima", v: eur(kp.cajaMinima), at: 15600 },
    { k: "Ingresos año 1", v: eur(kp.ingresosAno), at: 16600 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 50,
          width: 440,
          height: 540,
          padding: "30px 34px",
          borderRadius: 14,
          background: "#fff",
          boxShadow: "0 34px 90px rgba(0,0,0,.4)",
          ...rise(inn(t, 0, 700), 40),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph kind="doc" size={26} />
          <small style={{ color: "#6c6880", fontSize: 12 }}>Documento · 8 secciones</small>
        </div>
        <h3 style={{ margin: "14px 0 16px", fontSize: 26, letterSpacing: "-0.03em" }}>Plan de negocio · Pista</h3>
        {SECTIONS.map((s, i) => {
          const p = inn(t, 700 + i * 450, 400);
          return (
            <div key={s} style={{ marginBottom: 11, ...rise(p, 8) }}>
              <b style={{ fontSize: 13.5 }}>
                {i + 1}. {s}
              </b>
              <i style={{ display: "block", height: 6, marginTop: 5, width: `${88 - (i % 3) * 12}%`, borderRadius: 4, background: "#ebe9f4" }} />
              <i style={{ display: "block", height: 6, marginTop: 4, width: `${60 + (i % 2) * 18}%`, borderRadius: 4, background: "#ebe9f4" }} />
            </div>
          );
        })}
      </div>
      <AppWindow x={560} y={50} w={660} h={400} url="docs.google.com/spreadsheets" style={rise(inn(t, 4600, 700), 40)}>
        <div style={{ position: "absolute", inset: 0, padding: "16px 22px", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <Glyph kind="sheets" size={22} />
            <b style={{ fontSize: 15, fontWeight: 600 }}>Previsión a 12 meses · escenario base</b>
          </div>
          <Legend />
          <ForecastChart rows={ROWS.base} w={612} h={290} reveal={reveal} />
        </div>
      </AppWindow>
      {badges.map((b, i) => (
        <div key={b.k} className="axr-vs__badge" style={{ left: 560 + i * 224, top: 476, width: 212, ...pop(inn(t, b.at, 520)) }}>
          <span>
            <small>{b.k}</small>
            <b style={{ fontSize: 20 }}>{b.v}</b>
          </span>
          <i>✓</i>
        </div>
      ))}
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { kind: "claude" as const, name: "Claude", role: "Redactar y criticar el plan", at: 3800, x: 360 },
    { kind: "sheets" as const, name: "Google Sheets", role: "Los números, con fórmulas", at: 8000, x: 760 },
  ];
  const steps = ["Brief", "Plan", "Supuestos", "Previsión", "Escenarios", "Resumen"];
  const flow = prog(t, 4400, 9000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M520 360 C 600 300, 680 300, 760 360"
          stroke="rgba(185,178,255,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          <Glyph kind={x.kind} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>Plan gratuito</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center", gap: 10 }}>
        {steps.map((s, i) => (
          <span
            key={s}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,.25)",
              background: i < 2 || i === 5 ? "rgba(217,119,75,.22)" : "rgba(30,142,62,.25)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 15,
              ...pop(inn(t, 9800 + i * 450, 450)),
            }}
          >
            {s}
            {i < steps.length - 1 && <span style={{ marginLeft: 10, opacity: 0.5 }}>→</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <Glyph kind="claude" size={34} />, title: "claude.ai (plan gratuito)", detail: "Regístrate con tu email o con tu cuenta de Google", at: 3000 },
    { icon: <ToolGlyph tool="google" size={34} />, title: "Cuenta de Google", detail: "Para Google Sheets: escribe sheets.new en el navegador", at: 6500 },
    { icon: <Glyph kind="doc" size={34} />, title: "Un documento en blanco", detail: "Google Docs o el editor que uses: ahí irá el plan", at: 9500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten esto abierto</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <Cursor
        t={t}
        path={[
          [1200, [900, 620]],
          [2800, [392, 268]],
          [6200, [392, 268]],
          [6600, [392, 356]],
          [9200, [392, 356]],
          [9600, [392, 444]],
          [12000, [620, 560]],
        ]}
        clicks={[3000, 6700, 9600]}
      />
    </div>
  );
}

// ── 05 · El brief ─────────────────────────────────────────
function Brief({ t }: SceneProps) {
  const lines = BRIEF_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = lines.map((_, i) => 4600 + i * 1300);
  const numbers = [4, 5, 6];
  const hl = window_(t, 11000, 17200, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ left: 110, top: 70, width: 800, padding: "24px 30px 22px", ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Brief de Pista</span>
          <small>8 líneas · caso inventado</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 52);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 52);
          const isNum = numbers.includes(i);
          return (
            <div
              key={l.k}
              className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`}
              style={{
                gridTemplateColumns: "230px 1fr",
                padding: "8px 6px",
                fontSize: 15,
                borderRadius: 8,
                background: isNum && hl > 0 ? `rgba(255,181,71,${hl * 0.35})` : undefined,
              }}
            >
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={VIOLET} />}
              </span>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 940, bottom: "auto", top: 210, ...rise(window_(t, 11400, 17200)) }}>
        <b>Con números</b>
        Precio, costes que ya conoces y caja inicial. Lo demás lo propondrá la IA como supuesto.
      </div>
      <div className="axr-vs__arrow" style={{ ...rise(inn(t, 17500)), left: 990, top: 300 }}>
        <span>se lo damos a</span>
        <Glyph kind="claude" size={44} />
        <b>Claude</b>
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 21000, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── 06 · Claude escribe el plan ───────────────────────────
const PLAN_ANSWER: { h: string; segs: Seg[] }[] = [
  { h: "1. Resumen", segs: ["Pista da clases de inglés profesional en directo a equipos remotos, en grupos de 6 y sobre casos reales de su trabajo."] },
  { h: "2. Problema", segs: ["Equipos que pierden reuniones y clientes porque no se sienten seguros hablando inglés."] },
  { h: "3. Cliente", segs: ["Paga la empresa (dirección o personas y cultura). Usa cada persona del equipo."] },
  { h: "4. Solución", segs: ["4 clases de 50 minutos al mes por videollamada, con material de su propio sector."] },
  { h: "5. Mercado", segs: ["TAM ", { s: "400.000 personas" }, " · SAM ", { s: "40.000" }, " · SOM de abajo arriba: ", { s: "10 altas al mes" }] },
  { h: "6. Ingresos", segs: ["79 € por persona y mes, suscripción mensual sin permanencia."] },
  { h: "7. Costes", segs: ["Profesorado ", { s: "20 € por persona" }, " · comisión ", { s: "3 %" }, " · fijos ", { s: "2.300 €/mes" }] },
  { h: "8. Riesgos", segs: ["Bajas tras los primeros meses ", { s: "5 % al mes" }, " y venta lenta a empresas."] },
];

function ClaudePlan({ t }: SceneProps) {
  const prompt =
    "Actúa como analista de negocio con experiencia en empresas pequeñas. Con el brief de abajo, redacta un plan de negocio breve con estas secciones: 1. Resumen 2. Problema 3. Cliente 4. Solución 5. Mercado: TAM, SAM y SOM 6. Modelo de ingresos 7. Costes 8. Riesgos\n\nReglas:\n- Cada cifra que no esté en el brief es un SUPUESTO: márcala como [SUPUESTO] y di cómo comprobarla.";
  const pasted = t > 9800;
  const sent = t > 17600;
  const glow = window_(t, 24500, 29600, 400) * (0.6 + Math.sin(t / 220) * 0.4);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [11200, [640, 360, 1]],
          [12400, [700, 540, 1.6]],
          [16600, [700, 540, 1.6]],
          [17800, [640, 360, 1]],
          [24000, [640, 360, 1]],
          [25200, [700, 360, 1.18]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="claude.ai/new" style={rise(inn(t, 0, 600), 30)}>
          <ClaudeShell
            title="Nuevo chat"
            focus={t > 900 && !sent}
            input={
              sent ? (
                ph("Responder a Claude…")
              ) : (
                <>
                  <TypingInput text={prompt} t={t} at={1200} cps={46} tail={pasted ? 150 : 240} />
                  {pasted && (
                    <span style={{ display: "block", marginTop: 4, color: "#5d584c" }}>
                      BRIEF: Negocio en una frase: clases de inglés profesional en directo para equipos remotos…
                    </span>
                  )}
                </>
              )
            }
          >
            {!sent && (
              <div style={{ marginTop: 120, textAlign: "center", opacity: 1 - prog(t, 900, 1500) }}>
                <Glyph kind="claude" size={36} />
                <b style={{ display: "block", marginTop: 10, fontSize: 28, fontWeight: 500, fontFamily: "Georgia, serif" }}>¿En qué te ayudo hoy?</b>
              </div>
            )}
            {sent && (
              <>
                <UserMsg style={rise(inn(t, 17800, 400))}>Actúa como analista de negocio… [8 secciones · reglas · brief de Pista]</UserMsg>
                <Answer style={rise(inn(t, 18400, 400))}>
                  {PLAN_ANSWER.map((s, i) => {
                    const at = 18600 + i * 720;
                    if (t < at) return null;
                    return (
                      <p key={s.h} style={{ margin: "0 0 6px", ...rise(inn(t, at, 300), 6) }}>
                        <b>{s.h}</b> — <Rich segs={s.segs} n={Math.floor(((t - at) / 1000) * 140)} glow={glow} />
                      </p>
                    );
                  })}
                </Answer>
              </>
            )}
          </ClaudeShell>
        </AppWindow>
      </Camera>
      <Keys t={t} at={9500} label="⌘ V" x={640} y={600} />
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 12000)), opacity: window_(t, 12000, 16800) }}>
        <b>La regla</b> Cifra que no has dado tú: [SUPUESTO] y cómo comprobarla.
      </div>
      <Cursor
        t={t}
        path={[
          [400, [1000, 650]],
          [900, [640, 560]],
          [11000, [640, 560]],
          [17000, [1120, 585]],
          [19000, [1180, 650]],
        ]}
        clicks={[900, 17400]}
        hidden={t > 11200 && t < 16800}
      />
    </div>
  );
}

// ── 07 · El mercado: TAM, SAM y SOM ───────────────────────
function ClaudeMercado({ t }: SceneProps) {
  const circles = [
    { k: "TAM", r: 230, v: "400.000 personas", e: "≈ 379 M€ al año", c: "rgba(141,125,255,.16)", at: 4000, ly: 195 },
    { k: "SAM", r: 150, v: "40.000 personas", e: "≈ 38 M€ al año", c: "rgba(141,125,255,.32)", at: 6400, ly: 350 },
    { k: "SOM", r: 64, v: "", e: "", c: "rgba(255,106,77,.75)", at: 14500, ly: 360 },
  ];
  const stamp = inn(t, 9500, 500);
  const cut = prog(t, 15400, 16600);
  const bottom = inn(t, 16800, 600);
  const som = Math.round(track(t, [
    [17400, 0],
    [19400, ROWS.base[11].personas],
  ]));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40, fontSize: 36 }}>
        Mercado · <em>hipótesis, no datos</em>
      </h2>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {circles.map((c) => {
          const p = inn(t, c.at, 700);
          return <circle key={c.k} cx="360" cy={400 + (230 - c.r)} r={c.r * ease.out(p)} fill={c.c} stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />;
        })}
      </svg>
      {circles.slice(0, 2).map((c) => (
        <div key={c.k} style={{ position: "absolute", left: 250, top: c.ly, width: 220, textAlign: "center", color: "#fff", ...rise(inn(t, c.at + 300, 500), 10) }}>
          <b style={{ display: "block", fontSize: 22 }}>{c.k}</b>
          <span style={{ fontSize: 13 }}>
            <Sup label={c.v} glow={window_(t, 9500, 14000) * 0.8} />
          </span>
          <small style={{ display: "block", marginTop: 4, color: "#d4cffa", fontSize: 12 }}>{c.e}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 300, top: 545, width: 120, textAlign: "center", color: "#fff", fontWeight: 800, fontSize: 22, ...pop(inn(t, 14800, 500)) }}>
        SOM
        <small style={{ display: "block", fontSize: 13, fontWeight: 600 }}>{t > 17400 ? `${som} personas` : "¿?"}</small>
      </div>
      <div
        style={{
          position: "absolute",
          left: 690,
          top: 120,
          width: 520,
          padding: "22px 26px",
          borderRadius: 20,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(0,0,0,.4)",
          ...rise(stamp, 20),
        }}
      >
        <span className="axr-vs__card-kicker">Antes de usarlas, compruébalas</span>
        {[
          ["TAM", "Personas en empresas que trabajan en remoto y usan inglés", "Estadísticas oficiales de empleo y teletrabajo"],
          ["SAM", "Empresas de 20 a 200 personas en tecnología y servicios", "Cuenta empresas objetivo en un buscador de empresas"],
        ].map(([k, what, how], i) => (
          <div key={k} style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#f6f5fd", ...rise(inn(t, 10000 + i * 900, 400), 8) }}>
            <b style={{ fontSize: 14 }}>{k}</b> <span style={{ fontSize: 13, color: "#3d3a4d" }}>{what}</span>
            <small style={{ display: "block", marginTop: 3, fontSize: 12, color: VIOLET, fontWeight: 600 }}>Cómo comprobarlo: {how}</small>
          </div>
        ))}
        <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px dashed #dcd9ea", ...rise(inn(t, 14600, 500), 10) }}>
          <b style={{ fontSize: 15 }}>SOM: lo que puedes captar en 12 meses</b>
          <div style={{ position: "relative", marginTop: 8, fontSize: 14, color: "#8a8597", opacity: 1 - cut * 0.5 }}>
            De arriba abajo: «el 1 % del SAM» = 400 personas
            <i style={{ position: "absolute", left: 0, top: "55%", height: 2, width: `${cut * 100}%`, background: "#e4462f" }} />
          </div>
          <div style={{ marginTop: 8, padding: "10px 12px", borderRadius: 12, background: "#e7f6f3", color: "#0b5d52", fontSize: 14, ...rise(bottom, 10) }}>
            De abajo arriba: 12 personas el mes 1 + 10 altas al mes − 5 % de bajas
            <b style={{ display: "block", fontSize: 18, marginTop: 4 }}>
              → {som} personas · {eur(som * PISTA.precio * 12)} al año
            </b>
          </div>
        </div>
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 21000, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 08 · Los supuestos de la previsión ────────────────────
const ASSUMPTIONS: [string, string, ReactNode][] = [
  ["Precio", "79 €/persona/mes", "Tu brief"],
  ["Profesorado", "20 €/persona/mes", <Sup key="a" label="30 €/h × 4 h ÷ 6 personas" />],
  ["Comisión de cobro", "3 %", <Sup key="b" label="Revisa la tarifa de tu pasarela" />],
  ["Altas nuevas", "10 al mes", <Sup key="c" label="2 empresas × 5 personas" />],
  ["Bajas", "5 % al mes", <Sup key="d" label="Sin datos aún: conservador" />],
  ["Costes fijos", "2.300 €/mes", "Sueldo 1.500 + marketing 500 + software 200 + gestoría 100"],
  ["Caja inicial", "10.000 €", "Tu brief"],
  ["Personas el mes 1", "12", <Sup key="e" label="2 empresas piloto" />],
];

function ClaudeNumeros({ t }: SceneProps) {
  const ask = "Con el plan anterior, prepara los supuestos de una previsión a 12 meses. Dame una tabla con tres columnas: Supuesto · Valor · De dónde sale.";
  const sent = t > 4300;
  const col = window_(t, 10500, 15200, 400);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={90} y={36} w={1100} h={590} url="claude.ai/chat/plan-pista">
        <ClaudeShell title="Plan de negocio · Pista" focus={!sent} input={sent ? ph("Responder a Claude…") : <TypingInput text={ask} t={t} at={400} cps={40} />}>
          <UserMsg style={{ fontSize: 11, opacity: 0.6 }}>Actúa como analista de negocio…</UserMsg>
          <Answer style={{ opacity: 0.45, fontSize: 11 }}>1. Resumen — Pista da clases de inglés profesional en directo…</Answer>
          {sent && (
            <>
              <UserMsg style={rise(inn(t, 4400, 400))}>Prepara los supuestos de una previsión a 12 meses…</UserMsg>
              <Answer style={rise(inn(t, 4900, 400))}>
                <div style={{ border: "1px solid #e2ddd2", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "150px 140px 1fr", padding: "7px 12px", background: "#f0ece3", fontWeight: 700, fontSize: 12 }}>
                    <span>Supuesto</span>
                    <span>Valor</span>
                    <span style={{ boxShadow: col > 0 ? `0 0 0 ${3 * col}px ${AMBER}` : undefined, borderRadius: 4, padding: "0 4px" }}>De dónde sale</span>
                  </div>
                  {ASSUMPTIONS.map(([k, v, src], i) => (
                    <div
                      key={k}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "150px 140px 1fr",
                        padding: "6px 12px",
                        borderTop: "1px solid #f0ece3",
                        fontSize: 12,
                        ...rise(inn(t, 5400 + i * 600, 300), 6),
                      }}
                    >
                      <span>{k}</span>
                      <b>{v}</b>
                      <span style={{ background: col > 0 ? `rgba(255,181,71,${col * 0.18})` : undefined }}>{src}</span>
                    </div>
                  ))}
                </div>
              </Answer>
            </>
          )}
        </ClaudeShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 15500)), opacity: window_(t, 15500, 20000) }}>
        <b>La regla</b> Si dudas entre dos valores, el peor. Es más fácil alegrarse que arreglarlo.
      </div>
    </div>
  );
}

// ── 09 · Sheets: la pestaña de supuestos ──────────────────
const SUP_W = [250, 110, 90, 90, 90, 330];
const SUP_ROWS: [string, string, string][] = [
  ["Precio por persona y mes", "79", "Brief"],
  ["Coste de profesorado por persona", "20", "30 €/h × 4 h ÷ 6"],
  ["Comisión de cobro", "3 %", "Tarifa de la pasarela"],
  ["Altas nuevas al mes", "10", "2 empresas × 5 personas"],
  ["Bajas mensuales", "5 %", "Conservador, sin datos aún"],
  ["Costes fijos al mes", "2300", "Sueldo, marketing, software, gestoría"],
  ["Caja inicial", "10000", "Brief"],
  ["Personas el mes 1", "12", "2 empresas piloto"],
];

function SheetsSupuestos({ t }: SceneProps) {
  const renamed = t > 2600;
  const tabName = renamed ? "Supuestos" : t > 1400 ? typed("Supuestos", t, 1500, 9) || "Hoja 1" : "Hoja 1";
  const cells: Record<string, Cell> = {};
  const headAt = 3600;
  if (t > headAt) {
    cells.A1 = { v: "Supuesto", tone: "head" };
    cells.B1 = { v: "En uso", tone: "head" };
    cells.F1 = { v: "De dónde sale", tone: "head" };
  }
  let cur: [number, number] = [0, 1];
  let formula = "";
  for (let i = 0; i < SUP_ROWS.length; i++) {
    const [a, b, f] = SUP_ROWS[i];
    const at = 5500 + i * 1050;
    const r = i + 2;
    if (t > at) {
      cells[`A${r}`] = { v: typed(a, t, at, 60) };
      cur = [0, r];
      formula = cells[`A${r}`].v;
    }
    if (t > at + 600) {
      const v = typed(b, t, at + 600, 30);
      cells[`B${r}`] = { v: v ? (b.includes("%") ? b : fmt(Number(v))) : "", tone: t > 12000 && t < 16600 ? "key" : undefined };
      cur = [1, r];
      formula = v;
    }
    if (t > at + 850) cells[`F${r}`] = { v: f, tone: "dim" };
  }
  if (t > 17000) {
    cur = [1, 2];
    formula = "79";
    cells.B2 = { v: "79", tone: "key" };
  }
  const [cx, cy] = cellPos(60, 30, SUP_W, cur[0], cur[1]);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <SheetApp tabs={[tabName, "Previsión"].slice(0, t > 3000 ? 2 : 1)} tab={0} cellRef={`${LETTERS[cur[0]]}${cur[1]}`} formula={formula} caret={t < 14400} widths={SUP_W} rows={12} cells={cells} sel={cur} t={t} />
      </AppWindow>
      <Spot t={t} at={12000} until={16600} x={60 + ROW_HDR + SUP_W[0]} y={30 + 40 + SH_HEAD + COL_H + ROW_H} w={SUP_W[1]} h={ROW_H * 8} r={4} />
      <Toast t={t} at={17400} until={21600} x={520} y={540} tone="ok">
        Cambias una celda → se recalcula todo el plan
      </Toast>
      <Cursor
        t={t}
        path={[
          [500, [700, 400]],
          [1300, [130, 612]],
          [3000, [130, 612]],
          [4800, [cx, cy]],
          [5400, cellPos(60, 30, SUP_W, 0, 2)],
          [14400, cellPos(60, 30, SUP_W, 1, 9)],
          [16800, cellPos(60, 30, SUP_W, 1, 2)],
          [21000, cellPos(60, 30, SUP_W, 1, 2)],
        ]}
        clicks={[1300, 1400, 17000]}
      />
    </div>
  );
}

// ── 10 · Sheets: la previsión ─────────────────────────────
const PRE_W = [150, ...Array.from({ length: 12 }, () => 76)];
const PRE_LABELS = ["Personas", "Ingresos", "Costes variables", "Costes fijos", "Resultado", "Caja acumulada", "¿En positivo?"];
const PRE_FORMULAS = [
  "=REDONDEAR(B2*(1-Supuestos!$B$6)+Supuestos!$B$5; 0)",
  "=B2*Supuestos!$B$2",
  "=B2*(Supuestos!$B$3+Supuestos!$B$2*Supuestos!$B$4)",
  "=Supuestos!$B$7",
  "=B3-B4-B5",
  "=B7+C6",
  "=SI(B6>=0; 1; 0)",
];

function rowValue(rows: ForecastRow[], line: number, m: number): Cell {
  const r = rows[m];
  switch (line) {
    case 0:
      return { v: fmt(r.personas) };
    case 1:
      return { v: fmt(r.ingresos) };
    case 2:
      return { v: fmt(r.variables) };
    case 3:
      return { v: fmt(r.fijos) };
    case 4:
      return { v: fmt(r.resultado), tone: r.resultado >= 0 ? "pos" : "neg", b: true };
    case 5:
      return { v: fmt(r.caja), b: true };
    default:
      return { v: r.resultado >= 0 ? "1" : "0", tone: r.resultado >= 0 ? "pos" : "dim" };
  }
}

function SheetsPrevision({ t }: SceneProps) {
  const rows = ROWS.base;
  const kp = K.base;
  const cells: Record<string, Cell> = {};
  let sel: [number, number] = [1, 1];
  let formula = "";
  let caret = false;
  let range: [number, number, number, number] | undefined;

  // fila 1: meses
  cells.A1 = { v: "Concepto", tone: "head" };
  for (let m = 0; m < 12; m++) if (t > 1200 + m * 160) cells[`${LETTERS[m + 1]}1`] = { v: `Mes ${m + 1}`, tone: "head" };

  // fila 2: personas
  if (t > 4500) cells.A2 = { v: "Personas", b: true };
  if (t > 5000) {
    sel = [1, 2];
    formula = typed("=Supuestos!B9", t, 5000, 14);
    caret = t < 6200;
    if (t > 6300) cells.B2 = { v: fmt(rows[0].personas) };
  }
  if (t > 6600) {
    sel = [2, 2];
    formula = typed(PRE_FORMULAS[0], t, 6800, 20);
    caret = t < 9600;
    if (t > 9800) cells.C2 = { v: fmt(rows[1].personas) };
  }
  if (t > 10500) {
    const drag = prog(t, 10600, 13400);
    const last = 2 + Math.floor(drag * 10);
    range = drag < 1 ? [2, 2, last, 2] : undefined;
    for (let m = 2; m < 12; m++) if (m + 1 <= last) cells[`${LETTERS[m + 1]}2`] = { v: fmt(rows[m].personas) };
    formula = PRE_FORMULAS[0];
    caret = false;
  }
  // filas 3..8
  for (let line = 1; line < 7; line++) {
    const at = line < 6 ? 15500 + (line - 1) * 1050 : 20800;
    const r = line + 2;
    if (t > at) {
      cells[`A${r}`] = { v: PRE_LABELS[line], b: true };
      sel = [2, r];
      formula = PRE_FORMULAS[line];
      for (let m = 0; m < 12; m++) if (t > at + 200 + m * 55) cells[`${LETTERS[m + 1]}${r}`] = rowValue(rows, line, m);
    }
  }
  if (t > 13400) for (let m = 0; m < 12; m++) cells[`${LETTERS[m + 1]}2`] = rowValue(rows, 0, m);

  // indicadores
  const kpiRows: [string, string, string, number][] = [
    ["Mes de equilibrio", `${kp.equilibrio}`, "=COINCIDIR(1; B8:M8; 0)", 21800],
    ["Caja mínima", fmt(kp.cajaMinima), "=MIN(B7:M7)", 23200],
    ["Ingresos año 1", fmt(kp.ingresosAno), "=SUMA(B3:M3)", 24200],
  ];
  for (let i = 0; i < kpiRows.length; i++) {
    const [a, v, f, at] = kpiRows[i];
    if (t > at) {
      cells[`A${10 + i}`] = { v: a, b: true };
      cells[`B${10 + i}`] = { v, b: true, tone: i === 0 ? "key" : undefined };
      sel = [1, 10 + i];
      formula = f;
    }
  }
  const be = kp.equilibrio ?? 1;
  const [dx, dy] = cellPos(60, 30, PRE_W, 2, 2);
  const [ex] = cellPos(60, 30, PRE_W, 12, 2);
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4600, [640, 360, 1]],
          [5600, [420, 220, 1.6]],
          [10000, [420, 220, 1.6]],
          [11000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets">
          <SheetApp tabs={["Supuestos", "Previsión"]} tab={1} cellRef={`${LETTERS[sel[0]]}${sel[1]}`} formula={formula} caret={caret} widths={PRE_W} rows={13} cells={cells} sel={sel} range={range} t={t} />
        </AppWindow>
        <Spot t={t} at={21800} until={26000} x={60 + ROW_HDR + PRE_W[0] + (be - 1) * 76} y={30 + 40 + SH_HEAD + COL_H + ROW_H * 5} w={76} h={ROW_H * 3} r={4} />
        <Cursor
          t={t}
          path={[
            [4200, [700, 500]],
            [4900, cellPos(60, 30, PRE_W, 1, 2)],
            [6500, cellPos(60, 30, PRE_W, 1, 2)],
            [6700, [dx, dy]],
            [10200, [dx + 36, dy + 12]],
            [13400, [ex + 36, dy + 12]],
            [15200, cellPos(60, 30, PRE_W, 2, 3)],
            [20600, cellPos(60, 30, PRE_W, 2, 8)],
            [21600, cellPos(60, 30, PRE_W, 1, 10)],
            [25000, cellPos(60, 30, PRE_W, 1, 12)],
          ]}
          clicks={[4900, 6700, 10600, 21600]}
        />
      </Camera>
      <Toast t={t} at={13600} until={15400} x={520} y={600}>
        Arrastrado hasta el mes 12
      </Toast>
      <div className="axr-vs__turn" style={pop(inn(t, 26000, 500))}>
        Tu turno <span>9 min</span>
      </div>
    </div>
  );
}

// ── 11 · Sheets: tres escenarios ──────────────────────────
const ESC_W = [190, 70, 80, 70, 80];

function SheetsEscenarios({ t }: SceneProps) {
  // 0 = pesimista, 1 = base, 2 = optimista
  const toPes = prog(t, 9300, 10300);
  const toOpt = prog(t, 17200, 18200);
  const rows = t < 17200 ? lerpRows(ROWS.base, ROWS.pesimista, ease.inOut(toPes)) : lerpRows(ROWS.pesimista, ROWS.optimista, ease.inOut(toOpt));
  const scen = t > 17400 ? 3 : t > 9200 ? 1 : 2;
  const kp = scen === 1 ? K.pesimista : scen === 3 ? K.optimista : K.base;
  const cajaMin = Math.min(...rows.map((r) => r.caja));
  const cells: Record<string, Cell> = {};
  const labels = ["Precio por persona y mes", "Profesorado por persona", "Comisión de cobro", "Altas nuevas al mes", "Bajas mensuales", "Costes fijos al mes", "Caja inicial", "Personas el mes 1"];
  const vals = ["79", "20", "3 %", "", "", "2.300", "10.000", "12"];
  cells.A1 = { v: "Supuesto", tone: "head" };
  cells.B1 = { v: "En uso", tone: "head" };
  labels.forEach((l, i) => {
    cells[`A${i + 2}`] = { v: l };
    if (vals[i]) cells[`B${i + 2}`] = { v: vals[i] };
  });
  const sc = SCENARIOS[scen - 1];
  cells.B5 = { v: fmt(sc.altas), tone: "key", b: true };
  cells.B6 = { v: `${Math.round(sc.bajas * 100)} %`, tone: "key", b: true };
  SCENARIOS.forEach((s, i) => {
    const at = 1200 + i * 700;
    if (t > at) {
      cells[`${LETTERS[i + 2]}1`] = { v: s.label, tone: "head" };
      cells[`${LETTERS[i + 2]}5`] = { v: fmt(s.altas) };
      cells[`${LETTERS[i + 2]}6`] = { v: `${Math.round(s.bajas * 100)} %` };
    }
  });
  let sel: [number, number] = [2, 5];
  let formula = "";
  let caret = false;
  if (t > 4500) {
    sel = [1, 5];
    formula = typed("=ELEGIR($B$11; C5; D5; E5)", t, 4600, 20);
    caret = t < 6000;
  }
  if (t > 6400) {
    sel = [1, 6];
    formula = typed("=ELEGIR($B$11; C6; D6; E6)", t, 6500, 24);
    caret = t < 7700;
  }
  if (t > 7800) {
    cells.A11 = { v: "Escenario (1, 2 o 3)", b: true };
    cells.B11 = { v: `${scen}`, tone: "key", b: true };
    sel = [1, 11];
    formula = `${scen}`;
    caret = (t > 8800 && t < 9300) || (t > 16700 && t < 17400);
  }
  const chips = [
    { s: SCENARIOS[0], k: K.pesimista, at: 10300 },
    { s: SCENARIOS[1], k: K.base, at: 0 },
    { s: SCENARIOS[2], k: K.optimista, at: 18200 },
  ];
  const focusKpi = window_(t, 10200, 16600, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={660} h={600} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <SheetApp tabs={["Supuestos", "Previsión"]} tab={0} cellRef={`${LETTERS[sel[0]]}${sel[1]}`} formula={formula} caret={caret} widths={ESC_W} rows={12} cells={cells} sel={sel} t={t} />
      </AppWindow>
      <div style={{ position: "absolute", left: 720, top: 30, width: 530, padding: "18px 20px", borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.18)", ...rise(inn(t, 300, 600), 20) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <b style={{ fontSize: 17 }}>Previsión · escenario {SCENARIOS[scen - 1].label.toLowerCase()}</b>
          <Legend />
        </div>
        <ForecastChart rows={rows} w={490} h={230} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 6 }}>
          <div style={{ padding: "10px 14px", borderRadius: 12, background: "#f6f5fd", boxShadow: focusKpi > 0 ? `0 0 0 ${3 * focusKpi}px ${AMBER}` : undefined }}>
            <small style={{ color: "#6c6880", fontSize: 12 }}>Mes de equilibrio</small>
            <b style={{ display: "block", fontSize: 28 }}>mes {kp.equilibrio}</b>
          </div>
          <div style={{ padding: "10px 14px", borderRadius: 12, background: "#f6f5fd", boxShadow: focusKpi > 0 ? `0 0 0 ${3 * focusKpi}px ${AMBER}` : undefined }}>
            <small style={{ color: "#6c6880", fontSize: 12 }}>Caja mínima</small>
            <b style={{ display: "block", fontSize: 28, color: cajaMin < 0 ? RED : "#161326" }}>{eur(cajaMin)}</b>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 720, top: 420, width: 530, display: "grid", gap: 8 }}>
        {chips.map((c, i) => {
          const on = t > c.at;
          return (
            <div
              key={c.s.key}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 16px",
                borderRadius: 12,
                background: on ? "#fff" : "rgba(255,255,255,.5)",
                border: `1px solid ${scen === i + 1 ? VIOLET : "#e4e2ef"}`,
                fontSize: 14,
                ...rise(inn(t, 600 + i * 200, 400), 8),
              }}
            >
              <b>
                {i + 1} · {c.s.label}
              </b>
              <span style={{ color: on ? "#161326" : "#9a96ad" }}>{on ? `equilibrio mes ${c.k.equilibrio} · caja mínima ${eur(c.k.cajaMinima)}` : "pendiente"}</span>
            </div>
          );
        })}
      </div>
      <Cursor
        t={t}
        path={[
          [3800, [500, 500]],
          [4400, cellPos(30, 30, ESC_W, 1, 5)],
          [6300, cellPos(30, 30, ESC_W, 1, 6)],
          [8600, cellPos(30, 30, ESC_W, 1, 11)],
          [12000, cellPos(30, 30, ESC_W, 1, 11)],
          [13000, [960, 400]],
          [16400, [960, 400]],
          [16600, cellPos(30, 30, ESC_W, 1, 11)],
          [20000, cellPos(30, 30, ESC_W, 1, 11)],
        ]}
        clicks={[4400, 6300, 8700, 16700]}
      />
      <Keys t={t} at={9000} label="1 ↵" x={360} y={600} />
      <Keys t={t} at={16900} label="3 ↵" x={360} y={600} />
      <div className="axr-vs__turn" style={pop(inn(t, 20500, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── 12 · La IA como crítica ───────────────────────────────
const WEAK: [string, string, string, string][] = [
  ["Alta", "Bajas del 5 % al mes", "Es el supuesto que más mueve la caja y aún no tienes ningún dato.", "Pregunta a 5 empresas si renovarían tras tres meses."],
  ["Alta", "10 altas al mes", "Vender a empresas puede llevar semanas por cliente.", "Escribe a 20 responsables de equipo y cuenta las respuestas."],
  ["Media", "Profesorado a 20 € por persona", "Sólo se cumple si los grupos se llenan con 6 personas.", "Recalcula la hoja con grupos de 4."],
  ["Media", "Precio de 79 €", "Ninguna empresa lo ha aceptado todavía.", "Envía la propuesta con precio a 3 empresas."],
  ["Baja", "TAM y SAM", "Son estimaciones sin fuente.", "Busca datos oficiales de empleo y teletrabajo."],
];

function Revision({ t }: SceneProps) {
  const ask = "Ahora haz de inversor escéptico. Revisa el plan y los supuestos, y dime las 5 hipótesis más débiles, ordenadas de más a menos peligrosa.";
  const sent = t > 4600;
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [8600, [640, 360, 1]],
          [9800, [660, 380, 1.12]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="claude.ai/chat/plan-pista">
          <ClaudeShell title="Plan de negocio · Pista" focus={!sent} input={sent ? ph("Responder a Claude…") : <TypingInput text={ask} t={t} at={600} cps={36} />}>
            <UserMsg style={{ fontSize: 11, opacity: 0.6 }}>Prepara los supuestos de una previsión a 12 meses…</UserMsg>
            {sent && (
              <>
                <UserMsg style={rise(inn(t, 4700, 400))}>Ahora haz de inversor escéptico…</UserMsg>
                <Answer style={rise(inn(t, 5600, 400))}>
                  <p style={{ margin: "0 0 8px" }}>{typed("Estas son las cinco hipótesis que más me preocuparían si invirtiera:", t, 5800, 50)}</p>
                  {WEAK.map(([sev, k, why, how], i) => {
                    const at = 9000 + i * 900;
                    if (t < at) return null;
                    const col = sev === "Alta" ? "#b3261e" : sev === "Media" ? "#a35f00" : "#0b7a6b";
                    const bg = sev === "Alta" ? "#fdecea" : sev === "Media" ? "#fff1d6" : "#e7f6f3";
                    return (
                      <div key={k} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 10, padding: "6px 0", borderTop: "1px solid #eee9de", ...rise(inn(t, at, 300), 6) }}>
                        <span style={{ alignSelf: "start", padding: "2px 0", borderRadius: 999, background: bg, color: col, fontSize: 11, fontWeight: 700, textAlign: "center" }}>{sev}</span>
                        <span>
                          <b>
                            {i + 1}. {k}
                          </b>{" "}
                          — {why}
                          {t > 14500 + i * 500 && (
                            <small style={{ display: "block", color: "#0b5d52", fontWeight: 600, ...rise(inn(t, 14500 + i * 500, 300), 4) }}>Compruébalo esta semana: {how}</small>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </Answer>
              </>
            )}
          </ClaudeShell>
        </AppWindow>
      </Camera>
    </div>
  );
}

// ── 13 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3000, title: "Palo de hockey", fix: "Con bajas y con techo" },
    { at: 7500, title: "Costes a medias", fix: "Comisiones, IVA y tu sueldo" },
    { at: 11500, title: "Sólo de arriba abajo", fix: "SOM desde tu embudo" },
    { at: 15000, title: "Datos inventados", fix: "Supuesto marcado y comprobado" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2200, c.at + 3000);
        const ok = fixed > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 56 + i * 296, top: 170, width: 276, height: 340, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <svg width="200" height="130" viewBox="0 0 200 130" aria-hidden>
                  <line x1="10" y1="120" x2="190" y2="120" stroke="#cfcbe3" />
                  <polyline
                    points={Array.from({ length: 12 }, (_, k) => {
                      const x = 10 + (k * 180) / 11;
                      const hockey = 118 - (k / 11) ** 3 * 110;
                      const real = 118 - (1 - Math.exp(-k / 4)) * 70;
                      return `${x},${hockey + (real - hockey) * fixed}`;
                    }).join(" ")}
                    fill="none"
                    stroke={ok ? GREEN : RED}
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {i === 1 && (
                <div style={{ display: "grid", gap: 6, width: "100%", fontSize: 14 }}>
                  {["Profesorado", "Comisión de cobro 3 %", "Tu sueldo", "Precios sin IVA, anotado"].map((x, k) => (
                    <span key={x} style={{ padding: "5px 10px", borderRadius: 8, background: "#fff", opacity: k === 0 ? 1 : fixed, transform: `translateX(${k === 0 ? 0 : (1 - fixed) * 20}px)` }}>
                      {k === 0 || ok ? "✓ " : ""}
                      {x}
                    </span>
                  ))}
                </div>
              )}
              {i === 2 && (
                <p style={{ fontSize: 17 }}>
                  {ok ? (
                    <>
                      12 + 10 altas/mes
                      <br />− 5 % de bajas = {ROWS.base[11].personas}
                    </>
                  ) : (
                    <>
                      «El 1 % de
                      <br />
                      40.000 = 400»
                    </>
                  )}
                </p>
              )}
              {i === 3 && (
                <div style={{ display: "grid", gap: 8, justifyItems: "center", textAlign: "center" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: ok ? "#161326" : "#8a8597" }}>«Según estudios, el mercado no para de crecer»</span>
                  {ok ? <Sup label="Hipótesis · comprobar" /> : <span style={{ fontSize: 12, color: "#b3261e", fontWeight: 700 }}>Fuente: ninguna</span>}
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__turn" style={pop(inn(t, 18500, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── 14 · El resumen ejecutivo ─────────────────────────────
const RES_W = [180, 110];

function Resumen({ t }: SceneProps) {
  const kb = K.base;
  const kp = K.pesimista;
  const blocks: [string, string][] = [
    ["El problema", "Equipos remotos que pierden reuniones y clientes por el inglés."],
    ["La solución", "Clases en directo, grupos de 6, sobre casos de su trabajo."],
    ["El cliente", "Empresas de 20 a 200 personas que trabajan en remoto."],
    ["Modelo de ingresos", "79 € por persona y mes, suscripción mensual."],
  ];
  const fly = [
    { label: `Equilibrio en el mes ${kb.equilibrio}`, from: cellPos(40, 60, RES_W, 1, 2), to: [720, 430] as const, at: 5400 },
    { label: `Caja mínima: ${eur(kb.cajaMinima)}`, from: cellPos(40, 60, RES_W, 1, 3), to: [1040, 430] as const, at: 6900 },
    { label: `Ingresos año 1: ${eur(kb.ingresosAno)}`, from: cellPos(40, 60, RES_W, 1, 4), to: [720, 466] as const, at: 8400 },
    { label: `Pesimista: mes ${kp.equilibrio} · ${eur(kp.cajaMinima)}`, from: cellPos(40, 60, RES_W, 1, 6), to: [1040, 466] as const, at: 9900 },
  ];
  const cells: Record<string, Cell> = {
    A1: { v: "Indicador", tone: "head" },
    B1: { v: "Base", tone: "head" },
    A2: { v: "Mes de equilibrio" },
    B2: { v: `${kb.equilibrio}`, b: true },
    A3: { v: "Caja mínima" },
    B3: { v: fmt(kb.cajaMinima), b: true },
    A4: { v: "Ingresos año 1" },
    B4: { v: fmt(kb.ingresosAno), b: true },
    A6: { v: "Pesimista", b: true },
    B6: { v: `mes ${kp.equilibrio}` },
  };
  const numsSpot = window_(t, 10600, 15000, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={60} w={440} h={330} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
        <SheetApp tabs={["Supuestos", "Previsión"]} tab={1} cellRef="B2" formula="=COINCIDIR(1; B8:M8; 0)" widths={RES_W} rows={6} cells={cells} sel={[1, 2]} t={t} />
      </AppWindow>
      <div
        style={{
          position: "absolute",
          left: 530,
          top: 30,
          width: 700,
          height: 590,
          padding: "26px 34px",
          borderRadius: 14,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(41,29,112,.2)",
          ...rise(inn(t, 200, 700), 30),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph kind="doc" size={24} />
          <small style={{ color: "#6c6880" }}>Resumen ejecutivo · 1 página</small>
        </div>
        <h3 style={{ margin: "10px 0 12px", fontSize: 26, letterSpacing: "-0.03em" }}>Pista · plan a 12 meses</h3>
        {blocks.map(([h, b], i) => (
          <div key={h} style={{ marginBottom: 9, ...rise(inn(t, 600 + i * 600, 400), 8) }}>
            <b style={{ fontSize: 13, color: VIOLET }}>{h}</b>
            <p style={{ margin: "2px 0 0", fontSize: 14 }}>{typed(b, t, 700 + i * 600, 90)}</p>
          </div>
        ))}
        <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 12, background: "#f6f5fd", boxShadow: numsSpot > 0 ? `0 0 0 ${3 * numsSpot}px ${AMBER}` : undefined, ...rise(inn(t, 3200, 400), 8) }}>
          <b style={{ fontSize: 13, color: VIOLET }}>Números clave · copiados de la hoja</b>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8, height: 72 }}>
            {fly.map((f) => (
              <span key={f.label} style={{ padding: "6px 10px", borderRadius: 8, border: "1px dashed #cfcbe3", fontSize: 13, fontWeight: 700, background: t > f.at + 1200 ? "#fff" : undefined }}>
                {t > f.at + 1200 ? f.label : ""}
              </span>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 10, ...rise(inn(t, 12000, 400), 8) }}>
          <b style={{ fontSize: 13, color: VIOLET }}>Lo que necesito ahora</b>
          <p style={{ margin: "2px 0 0", fontSize: 14 }}>{typed("Dos empresas piloto este mes y comprobar la tasa de bajas.", t, 12200, 50)}</p>
        </div>
      </div>
      {fly.map((f) => {
        const p = prog(t, f.at, f.at + 1200);
        if (p <= 0 || p >= 1) return null;
        const [x, y] = trackXY(p * 1000, [
          [0, f.from],
          [1000, f.to],
        ]);
        return (
          <span key={f.label} className="axr-vs__badge" style={{ left: x - 100, top: y - 18 - Math.sin(p * Math.PI) * 60, width: 200, padding: "8px 12px", zIndex: 20 }}>
            <b style={{ fontSize: 13 }}>{f.label}</b>
          </span>
        );
      })}
      <Toast t={t} at={15200} until={19000} x={700} y={636} tone="ok">
        ✓ Listo para enseñar · Archivo → Descargar → PDF
      </Toast>
      <div className="axr-vs__turn" style={pop(inn(t, 19000, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function TakeIcon({ kind }: { kind: 0 | 1 | 2 }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="rgba(255,255,255,.12)" />
      {kind === 0 && <path d="M12 28V20M18 28V14M24 28v-9M30 28V10" stroke="#ffb547" strokeWidth="3" strokeLinecap="round" />}
      {kind === 1 && (
        <>
          <rect x="11" y="11" width="18" height="18" rx="2" fill="none" stroke="#b9b2ff" strokeWidth="2.4" />
          <path d="M11 17h18M11 23h18M17 11v18" stroke="#b9b2ff" strokeWidth="2" />
        </>
      )}
      {kind === 2 && <path d="M12 20l5 5 11-11" fill="none" stroke="#6fe0c8" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Plan de 8 secciones con previsión a 12 meses y tres escenarios" },
    { k: "Plantilla", v: "Estructura del plan, fórmulas de la hoja y los prompts" },
    { k: "Checklist", v: "Supuestos, SOM, fórmulas, costes, escenarios y resumen" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span>
              <TakeIcon kind={i as 0 | 1 | 2} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Cuánto cuesta realmente contratar un equipo remoto →</b>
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

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  brief: Brief,
  "claude-plan": ClaudePlan,
  "claude-mercado": ClaudeMercado,
  "claude-numeros": ClaudeNumeros,
  "sheets-supuestos": SheetsSupuestos,
  "sheets-prevision": SheetsPrevision,
  "sheets-escenarios": SheetsEscenarios,
  revision: Revision,
  errores: Errores,
  resumen: Resumen,
  cierre: Cierre,
};
