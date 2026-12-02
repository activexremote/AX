"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ENCUESTA_EJEMPLO } from "@/lib/challenges/videos/valida-tu-idea";

// ══════════════════════════════════════════════════════════
//  Challenge 01 · Valida tu idea en 45 minutos (PRO)
//  Las 22 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/valida-tu-idea.ts: los instantes de aquí van atados
//  a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  ChatGPT, el Planificador de Google Ads, Fathom, Tally, Netlify y la hoja
//  de cálculo salen como recreaciones con nuestro propio trazo: ni logotipos
//  ni capturas. Las cifras son las del cuadro de mando que se descarga
//  (scripts/challenges/valida-tu-idea/build.py), todas de ejemplo.
// ══════════════════════════════════════════════════════════

const VIOLET = "#5b4bf5";
const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#e3e1ec";
const CHAT = "#1f8f6a";
const TALLY = "#2b2b2b";
const ADS = "#1a73e8";
const FATHOM = "#7c3aed";
const SHEET = "#1e8e3e";
const NETLIFY = "#14a3a3";
const FORUM = "#ff5a1f";
const OK = "#0f9d8a";
const BAD = "#d93025";
const AMBER = "#ffb547";
const INPUT = "#fff4cc";
const MONO = "var(--axr-code, ui-monospace, SFMono-Regular, Menlo, monospace)";

const abs = (x: number, y: number, w?: number, h?: number): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h });

// ── Iconos propios (no son logotipos) ─────────────────────
type GlyphKind = "chat" | "ads" | "fathom" | "tally" | "sheet" | "forum" | "netlify" | "google" | "doc" | "cal" | "bell";

function Glyph({ g, size = 40 }: { g: GlyphKind; size?: number }) {
  const r = (fill: string, children: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect width="40" height="40" rx="11" fill={fill} />
      {children}
    </svg>
  );
  switch (g) {
    case "chat":
      return r(
        CHAT,
        <>
          <path d="M13 8h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" fill="#fff" />
          <circle cx="15" cy="16.5" r="1.8" fill={CHAT} />
          <circle cx="20" cy="16.5" r="1.8" fill={CHAT} />
          <circle cx="25" cy="16.5" r="1.8" fill={CHAT} />
        </>,
      );
    case "ads":
      return r(
        ADS,
        <>
          <circle cx="17" cy="17" r="8" fill="none" stroke="#fff" strokeWidth="3" />
          <path d="M23 23l8 8" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M13 19l3-3 2 2 3-4" stroke={AMBER} strokeWidth="2" fill="none" strokeLinecap="round" />
        </>,
      );
    case "fathom":
      return r(
        FATHOM,
        <>
          <rect x="8" y="12" width="17" height="16" rx="4" fill="#fff" />
          <path d="M25 17l7-4v14l-7-4z" fill="#fff" />
          <circle cx="16.5" cy="20" r="3" fill={BAD} />
        </>,
      );
    case "tally":
      return r(
        TALLY,
        <>
          <path d="M12 12h16M12 20h16M12 28h9" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="29" cy="28" r="3" fill={AMBER} />
        </>,
      );
    case "sheet":
      return r(
        SHEET,
        <>
          <rect x="9" y="10" width="22" height="20" rx="2.5" fill="#fff" />
          <path d="M9 17h22M9 23.5h22M17 10v20" stroke={SHEET} strokeWidth="1.6" />
        </>,
      );
    case "forum":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="19" fill={FORUM} />
          <path d="M10 15a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-6l-5 4v-4h-1a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 22v-7M16.8 18l3.2-3.2 3.2 3.2" stroke={FORUM} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "netlify":
      return r(
        NETLIFY,
        <>
          <path d="M20 8l11 12-11 12L9 20z" fill="none" stroke="#fff" strokeWidth="2.6" />
          <circle cx="20" cy="20" r="3" fill="#fff" />
        </>,
      );
    case "google":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#fff" stroke={LINE} />
          <circle cx="20" cy="20" r="10" fill="none" stroke="#4285f4" strokeWidth="4" strokeDasharray="46 17" />
          <path d="M20 20h10" stroke="#4285f4" strokeWidth="4" />
        </svg>
      );
    case "doc":
      return r(
        "#2b579a",
        <>
          <rect x="11" y="8" width="18" height="24" rx="2" fill="#fff" />
          <path d="M14 14h12M14 19h12M14 24h8" stroke="#2b579a" strokeWidth="2" />
        </>,
      );
    case "cal":
      return r(
        "#4285f4",
        <>
          <rect x="9" y="11" width="22" height="20" rx="3" fill="#fff" />
          <path d="M9 17h22M15 8v6M25 8v6" stroke="#4285f4" strokeWidth="2.4" />
          <text x="20" y="28" textAnchor="middle" fontSize="9" fontWeight="800" fill="#4285f4">20</text>
        </>,
      );
    case "bell":
      return r(
        "#ff8a00",
        <path d="M20 9a7 7 0 0 1 7 7v6l3 4H10l3-4v-6a7 7 0 0 1 7-7zM17 29a3 3 0 0 0 6 0" fill="#fff" />,
      );
  }
}

// ── Piezas comunes ────────────────────────────────────────
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={{ ...pop(inn(t, at, 500)), zIndex: 40 }}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Kicker({ children, color = VIOLET, style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return <small style={{ display: "block", color, fontWeight: 800, letterSpacing: "0.1em", fontSize: 11, textTransform: "uppercase", ...style }}>{children}</small>;
}

function Example({ x, y, t, at = 0, dark }: { x: number; y: number; t: number; at?: number; dark?: boolean }) {
  return (
    <span
      style={{
        ...abs(x, y),
        zIndex: 30,
        padding: "5px 10px",
        borderRadius: 999,
        background: dark ? "rgba(255,255,255,.12)" : "#fff6e5",
        color: dark ? "#ffd38a" : "#a15c00",
        border: `1px solid ${dark ? "rgba(255,255,255,.2)" : "#ffd59a"}`,
        fontSize: 11,
        fontWeight: 800,
        letterSpacing: "0.08em",
        opacity: inn(t, at, 400),
      }}
    >
      EJEMPLO FICTICIO · «DELEGA»
    </span>
  );
}

function Tick({ on, size = 20 }: { on: number; size?: number }) {
  return (
    <i
      style={{
        display: "inline-grid",
        placeItems: "center",
        flex: "none",
        width: size,
        height: size,
        borderRadius: "50%",
        background: on > 0 ? OK : "#e3e1ec",
        color: "#fff",
        fontStyle: "normal",
        fontWeight: 800,
        fontSize: size * 0.55,
        ...pop(Math.max(0.001, on)),
      }}
    >
      ✓
    </i>
  );
}

function Callout({ x, y, w, p, children, tone = "violet" }: { x: number; y: number; w: number; p: number; children: ReactNode; tone?: "violet" | "amber" | "ok" | "ink" }) {
  if (p <= 0) return null;
  const bg = { violet: VIOLET, amber: "#fff6e5", ok: OK, ink: INK }[tone];
  const fg = tone === "amber" ? "#5a3a00" : "#fff";
  return (
    <div
      style={{
        ...abs(x, y, w),
        zIndex: 25,
        padding: "14px 18px",
        borderRadius: 16,
        background: bg,
        color: fg,
        boxShadow: tone === "amber" ? `inset 0 0 0 2px ${AMBER}, 0 18px 40px rgba(0,0,0,.18)` : "0 20px 50px rgba(41,29,112,.35)",
        fontSize: 15,
        lineHeight: 1.4,
        ...rise(p, 14),
      }}
    >
      {children}
    </div>
  );
}

// ── Hoja de cálculo (Hojas de cálculo de Google / Excel) ──
type Tone = "in" | "f" | "hl" | "ok" | "bad" | "head" | "b" | "dim";
type Cell = string | { v: string; t?: Tone; a?: "r" | "c" };

const toneStyle: Record<Tone, CSSProperties> = {
  in: { background: INPUT },
  f: { color: "#1a4fb5" },
  hl: { background: "#e8e4ff", boxShadow: `inset 0 0 0 2px ${VIOLET}` },
  ok: { background: "#d9f2ec", color: "#0b6b5d", fontWeight: 700 },
  bad: { background: "#fde2df", color: "#a3231a", fontWeight: 700 },
  head: { background: VIOLET, color: "#fff", fontWeight: 700 },
  b: { fontWeight: 700 },
  dim: { color: "#9a96ad" },
};

function Sheet({
  cols,
  rows,
  first = 1,
  fx,
  tabs,
  tab,
  shown,
  rowH = 27,
  font = 12,
  file = "validacion-delega",
}: {
  cols: number[];
  rows: Cell[][];
  first?: number;
  fx?: [string, string];
  tabs?: string[];
  tab?: string;
  shown?: number;
  rowH?: number;
  font?: number;
  file?: string;
}) {
  const n = shown ?? rows.length;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column", color: "#202124", fontSize: font }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
        <Glyph g="sheet" size={24} />
        <span style={{ display: "grid", lineHeight: 1.15 }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>{file}</b>
          <small style={{ color: "#5f6368", fontSize: 11 }}>Archivo · Editar · Ver · Insertar · Formato · Datos · Herramientas</small>
        </span>
        <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: 28, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderTop: "1px solid #e0e0e0", borderBottom: "1px solid #e0e0e0", fontSize: 12 }}>
        <span style={{ width: 54, color: "#5f6368" }}>{fx?.[0] ?? ""}</span>
        <i style={{ fontStyle: "italic", color: "#9aa0a6", fontWeight: 700 }}>fx</i>
        <span style={{ fontFamily: MONO, fontSize: 11.5, color: fx?.[1].startsWith("=") ? "#1a4fb5" : "#202124", whiteSpace: "nowrap", overflow: "hidden" }}>{fx?.[1] ?? ""}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", height: 20, background: "#f8f9fa", borderBottom: "1px solid #e0e0e0", fontSize: 10.5, color: "#5f6368" }}>
          <span style={{ width: 34, flex: "none", borderRight: "1px solid #e0e0e0" }} />
          {cols.map((w, i) => (
            <span key={i} style={{ width: w, flex: "none", textAlign: "center", lineHeight: "20px", borderRight: "1px solid #e0e0e0" }}>
              {String.fromCharCode(65 + i)}
            </span>
          ))}
        </div>
        {rows.slice(0, n).map((r, ri) => (
          <div key={ri} style={{ display: "flex", height: rowH, borderBottom: "1px solid #eceff1" }}>
            <span style={{ width: 34, flex: "none", background: "#f8f9fa", borderRight: "1px solid #e0e0e0", color: "#5f6368", fontSize: 10.5, textAlign: "center", lineHeight: `${rowH}px` }}>{first + ri}</span>
            {cols.map((w, ci) => {
              const c = r[ci];
              const o = typeof c === "string" || c === undefined ? { v: c ?? "" } : c;
              return (
                <span
                  key={ci}
                  style={{
                    width: w,
                    flex: "none",
                    padding: "0 7px",
                    lineHeight: `${rowH}px`,
                    borderRight: "1px solid #eceff1",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    textAlign: o.a === "r" ? "right" : o.a === "c" ? "center" : "left",
                    ...(o.t ? toneStyle[o.t] : null),
                  }}
                >
                  {o.v}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {tabs && (
        <div style={{ height: 30, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 10px", background: "#f8f9fa", borderTop: "1px solid #e0e0e0", fontSize: 11.5 }}>
          <span style={{ display: "grid", placeItems: "center", width: 24, color: "#5f6368" }}>＋</span>
          {tabs.map((k) => (
            <span
              key={k}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "0 11px",
                color: k === tab ? SHEET : "#3c4043",
                fontWeight: k === tab ? 700 : 500,
                background: k === tab ? "#e6f4ea" : "transparent",
                borderBottom: k === tab ? `3px solid ${SHEET}` : "3px solid transparent",
              }}
            >
              {k}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const TABS = ["Instrucciones", "Dashboard", "Supuestos", "Demanda", "Entrevistas", "Respuestas", "Encuesta", "Mercado", "Economía"];
const H = (v: string): Cell => ({ v, t: "head" });
const IN = (v: string, a?: "r" | "c"): Cell => ({ v, t: "in", a });
const F = (v: string, a: "r" | "c" = "r"): Cell => ({ v, t: "f", a });

// ── ChatGPT ───────────────────────────────────────────────
function ChatShell({ children, input, focus, project }: { children: ReactNode; input: ReactNode; focus?: boolean; project?: number }) {
  const bar = (w: number): CSSProperties => ({ display: "block", height: 8, width: `${w}%`, borderRadius: 6, background: "#e6e6ec" });
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", fontSize: 14, color: INK }}>
      <aside style={{ width: 220, flex: "none", background: "#f7f7f8", padding: "14px 12px", display: "grid", alignContent: "start", gap: 9, borderRight: "1px solid #ececf1", fontSize: 13 }}>
        <span style={{ padding: "8px 10px", borderRadius: 10, fontWeight: 600 }}>✎ Nuevo chat</span>
        <span style={{ padding: "0 10px", color: "#5d5d6b" }}>⌕ Buscar chats</span>
        <small style={{ color: "#8e8ea0", fontSize: 11, marginTop: 10, padding: "0 10px" }}>Proyectos</small>
        <span style={{ padding: "7px 10px", borderRadius: 8, color: "#5d5d6b" }}>＋ Nuevo proyecto</span>
        {project !== undefined && project > 0 && (
          <span style={{ padding: "7px 10px", borderRadius: 8, background: "#ececf1", fontWeight: 600, display: "flex", gap: 8, alignItems: "center", ...rise(project, 8) }}>
            <i style={{ width: 10, height: 10, borderRadius: 3, background: VIOLET }} /> Validación Delega
          </span>
        )}
        <small style={{ color: "#8e8ea0", fontSize: 11, marginTop: 10, padding: "0 10px" }}>Chats</small>
        <i style={bar(80)} />
        <i style={bar(62)} />
        <i style={bar(72)} />
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "11px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f0f0f3" }}>
          <b style={{ fontSize: 15 }}>
            ChatGPT <span style={{ color: "#8e8ea0", fontWeight: 500 }}>▾</span>
          </b>
          <span style={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", background: VIOLET, color: "#fff", fontSize: 12, fontWeight: 700 }}>O</span>
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "16px 44px 0", display: "flex", flexDirection: "column", gap: 12 }}>{children}</div>
        <div
          style={{
            margin: "8px 44px 16px",
            padding: "12px 16px",
            borderRadius: 24,
            border: `1px solid ${focus ? "#b4b4c0" : "#e3e3e8"}`,
            boxShadow: focus ? "0 6px 22px rgba(0,0,0,.08)" : "none",
            minHeight: 46,
            maxHeight: 110,
            overflow: "hidden",
            fontSize: 13,
            lineHeight: 1.45,
            whiteSpace: "pre-wrap",
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
          }}
        >
          <span style={{ color: "#8e8ea0", fontSize: 16, lineHeight: 1 }}>＋</span>
          <div style={{ flex: 1 }}>{input}</div>
        </div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ alignSelf: "flex-end", maxWidth: "74%", padding: "10px 15px", borderRadius: 18, background: "#f2f2f5", fontSize: 13, lineHeight: 1.45, ...style }}>{children}</div>;
}

// ══════════════════════════════════════════════════════════
//  01 · Intro
// ══════════════════════════════════════════════════════════
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Valida tu idea de negocio en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#vti-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="vti-ring" x1="0" x2="1">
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
          {["Demanda", "Entrevistas", "Preventa"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 380, 500))}>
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
const DASH: { k: string; u: string; v: string; at: number }[] = [
  { k: "Respuestas a la encuesta", u: "30", v: "42", at: 13000 },
  { k: "% con más de 4 h/semana", u: "50,0 %", v: "73,8 %", at: 13300 },
  { k: "% que deja su email", u: "20,0 %", v: "33,3 %", at: 13600 },
  { k: "% entrevistas con dolor 4–5", u: "60,0 %", v: "66,7 %", at: 9500 },
  { k: "Conversión de la landing", u: "5,0 %", v: "8,2 %", at: 14500 },
  { k: "Reservas pagadas", u: "3", v: "4", at: 14800 },
  { k: "LTV / CAC (base)", u: "3,0", v: "6,4", at: 5500 },
];

function dashRows(t: number, cumpleAt: number, verdictAt: number): Cell[][] {
  const rows: Cell[][] = [[H("Criterio"), H("Umbral"), H("Resultado"), H("¿Cumple?"), H("De dónde sale")]];
  const src = ["Encuesta", "Encuesta", "Encuesta", "Entrevistas", "Preventa", "Preventa", "Economía"];
  DASH.forEach((d, i) => {
    const on = t >= d.at;
    const ok = t >= cumpleAt + i * 220;
    rows.push([d.k, IN(d.u, "r"), on ? { v: d.v, t: "b", a: "r" } : { v: "", a: "r" }, ok ? { v: "Sí", t: "ok", a: "c" } : "", { v: src[i], t: "dim" }]);
  });
  rows.push(["", "", "", "", ""]);
  const v = t >= verdictAt;
  rows.push([{ v: "Criterios cumplidos", t: "b" }, "", v ? F("7") : "", v ? { v: "de 7", t: "b" } : "", ""]);
  rows.push([{ v: "VEREDICTO", t: "b" }, "", v ? { v: "SEGUIR", t: "ok", a: "c" } : "", "", ""]);
  return rows;
}

function Resultado({ t }: SceneProps) {
  const cards: { g: GlyphKind; k: string; v: string; s: string; at: number }[] = [
    { g: "ads", k: "Lo que buscan", v: "2.560 búsquedas/mes", s: "CPC medio 1,49 € · CAC estimado 165 €", at: 5500 },
    { g: "fathom", k: "Lo que cuentan", v: "12 entrevistas", s: "67 % con dolor 4–5 · 4 ya pagan algo", at: 9500 },
    { g: "tally", k: "Lo que responden", v: "42 respuestas", s: "74 % pierde más de 4 h · 33 % deja email", at: 13000 },
    { g: "netlify", k: "Lo que pagan", v: "4 reservas × 29 €", s: "380 visitas · 8,2 % de conversión", at: 14500 },
  ];
  const verdict = inn(t, 18600, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={56} w={720} h={620} url="docs.google.com/spreadsheets · validacion-delega" style={rise(inn(t, 0, 600), 24)}>
        <Sheet cols={[230, 80, 90, 80, 110]} rows={dashRows(t, 17000, 18400)} first={4} fx={["C19", '=IF(AND(C18>=6,D10="Sí"),"SEGUIR",IF(C18>=4,"AJUSTAR","DESCARTAR…"))']} tabs={TABS.slice(0, 6)} tab="Dashboard" rowH={34} font={13} />
      </AppWindow>
      <Example x={44} y={18} t={t} dark />
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        return (
          <div key={c.k} style={{ ...abs(790, 56 + i * 128, 450, 112), borderRadius: 18, background: "#fff", padding: "16px 18px", display: "flex", gap: 14, alignItems: "center", boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(p, 24) }}>
            <Glyph g={c.g} size={44} />
            <span style={{ display: "grid", gap: 3 }}>
              <Kicker>{c.k}</Kicker>
              <b style={{ fontSize: 21, letterSpacing: "-0.02em" }}>{c.v}</b>
              <small style={{ color: MUTED, fontSize: 13 }}>{c.s}</small>
            </span>
          </div>
        );
      })}
      {verdict > 0 && (
        <div style={{ ...abs(790, 580, 450, 96), borderRadius: 18, background: OK, color: "#fff", padding: "16px 22px", display: "grid", gap: 2, boxShadow: "0 20px 50px rgba(15,157,138,.5)", ...pop(verdict) }}>
          <small style={{ fontWeight: 800, letterSpacing: "0.1em", fontSize: 12, opacity: 0.85 }}>VEREDICTO · 7 DE 7 CRITERIOS</small>
          <b style={{ fontSize: 30, letterSpacing: "-0.02em" }}>Seguir → piloto de pago</b>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  03 · Las herramientas
// ══════════════════════════════════════════════════════════
function Stack({ t }: SceneProps) {
  const tools: { g: GlyphKind; job: string; name: string; why: string[]; at: number }[] = [
    { g: "chat", job: "Estresar la idea", name: "ChatGPT", why: ["Proyecto con instrucciones", "Investigación profunda", "Matriz de suposiciones"], at: 3500 },
    { g: "ads", job: "Medir la demanda", name: "Planificador de palabras clave", why: ["Búsquedas/mes por país", "Puja por aparecer arriba", "Exporta a Hojas"], at: 8000 },
    { g: "fathom", job: "Entrevistar", name: "Fathom", why: ["Graba Meet y Zoom", "Transcripción ilimitada", "Resumen al colgar"], at: 13000 },
    { g: "tally", job: "Encuesta y preventa", name: "Tally", why: ["Respuestas ilimitadas", "Campos ocultos y lógica", "Pagos con Stripe"], at: 14600 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 56 }}>
        Cuatro trabajos, <em>cuatro herramientas</em>
      </h2>
      {tools.map((x, i) => {
        const p = inn(t, x.at, 650);
        const free = inn(t, 17500 + i * 150, 450);
        return (
          <div key={x.name} style={{ ...abs(56 + i * 296, 168, 276, 420), borderRadius: 22, background: "#fff", color: INK, padding: "24px 22px", display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.4)", ...rise(p, 30) }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <b style={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", background: "#efedff", color: VIOLET, fontSize: 14 }}>{i + 1}</b>
              <Kicker>{x.job}</Kicker>
            </span>
            <Glyph g={x.g} size={58} />
            <b style={{ fontSize: 23, letterSpacing: "-0.02em", lineHeight: 1.15, minHeight: 54 }}>{x.name}</b>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 14.5, color: "#3d3a4d" }}>
              {x.why.map((w, k) => (
                <li key={w} style={{ display: "flex", gap: 8, alignItems: "center", opacity: inn(t, x.at + 400 + k * 250, 400) }}>
                  <i style={{ width: 6, height: 6, borderRadius: "50%", background: VIOLET, flex: "none" }} />
                  {w}
                </li>
              ))}
            </ul>
            <span style={{ justifySelf: "start", marginTop: 6, padding: "5px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 800, fontSize: 13, ...pop(Math.max(0.001, free)) }}>Plan gratuito ✓</span>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  04 · La comparativa
// ══════════════════════════════════════════════════════════
function Comparativa({ t }: SceneProps) {
  const cols = [
    { k: "Tally", g: "tally" as GlyphKind },
    { k: "Typeform", g: "doc" as GlyphKind },
    { k: "Google Forms", g: "google" as GlyphKind },
  ];
  type V = [string, "ok" | "bad" | "mid"];
  const rows: { k: string; v: [V, V, V] }[] = [
    { k: "Respuestas en el plan gratuito", v: [["Ilimitadas", "ok"], ["10 al mes", "bad"], ["Ilimitadas", "ok"]] },
    { k: "Lógica condicional", v: [["Sí", "ok"], ["Sí", "ok"], ["Por secciones", "mid"]] },
    { k: "Campos ocultos (origen del enlace)", v: [["Sí", "ok"], ["Sí", "ok"], ["No", "bad"]] },
    { k: "Cobrar con Stripe", v: [["Sí, gratis (5 %)", "ok"], ["Desde el plan Basic", "mid"], ["No", "bad"]] },
    { k: "Respuestas a Google Sheets", v: [["Integración", "ok"], ["Integración", "ok"], ["Nativo", "ok"]] },
    { k: "Plan de pago", v: [["Pro desde 20 €/mes", "mid"], ["Basic ~28 $/mes anual", "mid"], ["Gratis", "ok"]] },
  ];
  const focus = t < 5000 ? -1 : t < 10500 ? 1 : t < 15500 ? 2 : 0;
  const pick = inn(t, 15500, 600);
  const others = inn(t, 21000, 600);
  const X0 = 80;
  const KW = 330;
  const CW = 280;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...abs(X0, 34), ...rise(inn(t, 0)) }}>
        <Kicker>Encuesta y preventa · 3 opciones</Kicker>
        <b style={{ fontSize: 34, letterSpacing: "-0.03em", color: INK }}>¿Por qué Tally?</b>
      </div>
      <div style={{ ...abs(X0, 120, KW + CW * 3, 64 + rows.length * 54), borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.12)", overflow: "hidden", ...rise(inn(t, 200, 600), 20) }}>
        <div style={{ display: "flex", height: 64, alignItems: "center", borderBottom: `1px solid ${LINE}` }}>
          <span style={{ width: KW, padding: "0 22px", color: MUTED, fontSize: 13, fontWeight: 700 }}>Lo que necesitas</span>
          {cols.map((c, i) => (
            <span key={c.k} style={{ width: CW, display: "flex", alignItems: "center", gap: 10, padding: "0 18px", height: "100%", background: (i === 0 && pick > 0) || focus === i ? "#f4f2ff" : "transparent" }}>
              <Glyph g={c.g} size={30} />
              <b style={{ fontSize: 18 }}>{c.k}</b>
              {i === 0 && pick > 0 && <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 999, background: VIOLET, color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: "0.06em", ...pop(pick) }}>ELEGIDA</span>}
            </span>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={r.k} style={{ display: "flex", height: 54, alignItems: "center", borderBottom: ri < rows.length - 1 ? `1px solid #f0eef7` : "none", opacity: inn(t, 600 + ri * 450, 400) }}>
            <span style={{ width: KW, padding: "0 22px", fontSize: 15, fontWeight: 600, color: INK }}>{r.k}</span>
            {r.v.map(([v, tone], ci) => {
              const lit = focus === ci || (ci === 0 && pick > 0);
              const color = tone === "ok" ? "#0b7a6b" : tone === "bad" ? BAD : "#8a5a00";
              return (
                <span key={ci} style={{ width: CW, height: "100%", display: "flex", alignItems: "center", gap: 8, padding: "0 18px", fontSize: 15, background: lit ? "#f4f2ff" : "transparent", color: lit ? color : "#4b4860", fontWeight: lit ? 700 : 500 }}>
                  <i style={{ width: 9, height: 9, borderRadius: "50%", background: color, flex: "none", opacity: lit ? 1 : 0.45 }} />
                  {v}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <Spot t={t} at={5200} until={10300} x={X0 + KW + CW} y={184} w={CW} h={54} />
      <Spot t={t} at={10700} until={15300} x={X0 + KW + CW * 2} y={184 + 54 * 2} w={CW} h={108} />
      {others > 0 && (
        <div style={{ ...abs(X0, 600, KW + CW * 3, 84), display: "flex", gap: 14, ...rise(others, 16) }}>
          {[
            ["chat", "ChatGPT", "frente a Perplexity y Claude"],
            ["ads", "Planificador de Google", "frente a Semrush y Ahrefs"],
            ["fathom", "Fathom", "frente a tl;dv y Otter"],
          ].map(([g, k, s]) => (
            <div key={k} style={{ flex: 1, borderRadius: 16, background: "#fff", padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", boxShadow: "0 12px 30px rgba(41,29,112,.1)" }}>
              <Glyph g={g as GlyphKind} size={36} />
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 16 }}>{k}</b>
                <small style={{ color: MUTED, fontSize: 13 }}>{s} · ver ficha</small>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  05 · Enlaces y cuentas
// ══════════════════════════════════════════════════════════
function Cuentas({ t }: SceneProps) {
  const links: { g: GlyphKind; k: string; url: string; note: string; at: number; done: number }[] = [
    { g: "google", k: "Cuenta de Google", url: "accounts.google.com/signup", note: "Ads, Calendar y Hojas", at: 3500, done: 5000 },
    { g: "ads", k: "Planificador de palabras clave", url: "ads.google.com/aw/keywordplanner/home", note: "Sin campaña: modo experto", at: 3900, done: 14200 },
    { g: "fathom", k: "Fathom", url: "fathom.video/users/sign_up", note: "Regístrate con Google", at: 15000, done: 15800 },
    { g: "tally", k: "Tally", url: "tally.so/signup", note: "Con tu email", at: 15600, done: 16400 },
    { g: "chat", k: "ChatGPT", url: "auth.openai.com/create-account", note: "Plan gratuito", at: 16200, done: 17000 },
  ];
  const modal = window_(t, 8500, 15000, 500);
  const expert = t > 11200;
  const dl = inn(t, 19500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...abs(60, 34), ...rise(inn(t, 0)) }}>
        <Kicker>Ábrelos ahora, en pestañas</Kicker>
        <b style={{ fontSize: 34, letterSpacing: "-0.03em", color: INK }}>Enlaces y cuentas</b>
      </div>
      <div style={{ ...abs(60, 120, 620), display: "grid", gap: 12 }}>
        {links.map((l) => {
          const p = inn(t, l.at, 500);
          return (
            <div key={l.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 16, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", ...rise(p, 14) }}>
              <Glyph g={l.g} size={40} />
              <span style={{ display: "grid", gap: 3, flex: 1, minWidth: 0 }}>
                <b style={{ fontSize: 16 }}>{l.k}</b>
                <span style={{ fontFamily: MONO, fontSize: 12.5, color: ADS }}>{l.url}</span>
              </span>
              <small style={{ color: MUTED, fontSize: 12, textAlign: "right", width: 150 }}>{l.note}</small>
              <Tick on={inn(t, l.done, 400)} size={24} />
            </div>
          );
        })}
      </div>
      {modal > 0 && (
        <AppWindow x={720} y={110} w={510} h={420} url="ads.google.com/aw/signup" style={{ opacity: modal, transform: `translateY(${(1 - modal) * 20}px)` }}>
          <div style={{ position: "absolute", inset: 0, padding: "26px 30px", display: "grid", alignContent: "start", gap: 14, color: "#202124", fontSize: 14 }}>
            {!expert ? (
              <>
                <b style={{ fontSize: 20, fontWeight: 500 }}>¿Cuál es tu objetivo publicitario principal?</b>
                {["Conseguir más llamadas", "Aumentar las visitas o compras en la web", "Conseguir más visitas a tu tienda física"].map((o) => (
                  <span key={o} style={{ padding: "12px 14px", borderRadius: 8, border: "1px solid #dadce0" }}>
                    ○ {o}
                  </span>
                ))}
                <span style={{ marginTop: 10, color: ADS, fontWeight: 600, fontSize: 13 }}>¿Eres un anunciante experto? Cambiar al modo experto</span>
              </>
            ) : (
              <>
                <b style={{ fontSize: 20, fontWeight: 500 }}>Elige el objetivo de tu campaña</b>
                <span style={{ color: "#5f6368" }}>Selecciona un objetivo o crea una cuenta sin campaña.</span>
                <span style={{ height: 90, borderRadius: 8, background: "#f1f3f4" }} />
                <span style={{ justifySelf: "start", marginTop: 8, color: ADS, fontWeight: 700, fontSize: 14, padding: "10px 14px", borderRadius: 6, background: t > 12600 ? "#e8f0fe" : "transparent" }}>Crear una cuenta sin campaña</span>
                {t > 13200 && <span style={{ color: OK, fontWeight: 700, ...rise(inn(t, 13200, 400), 8) }}>✓ Cuenta creada. Herramientas → Planificador de palabras clave</span>}
              </>
            )}
          </div>
        </AppWindow>
      )}
      <Cursor
        t={t}
        path={[
          [9000, [1100, 600]],
          [10600, [900, 462]],
          [11600, [900, 462]],
          [12400, [860, 355]],
        ]}
        clicks={[10900, 12600]}
        hidden={t > 14800}
      />
      {dl > 0 && (
        <div style={{ ...abs(720, 556, 510, 110), borderRadius: 18, background: INK, color: "#fff", padding: "18px 22px", display: "flex", gap: 16, alignItems: "center", ...pop(dl) }}>
          <Glyph g="sheet" size={50} />
          <span style={{ display: "grid", gap: 4 }}>
            <Kicker color="#b9b2ff">Descarga · lo usarás en cada paso</Kicker>
            <b style={{ fontSize: 19 }}>validacion-delega.xlsx</b>
            <small style={{ color: "#d4cffa", fontSize: 13 }}>9 pestañas · fórmulas · celdas amarillas = entrada</small>
          </span>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  06 · El lienzo
// ══════════════════════════════════════════════════════════
const LIENZO = [
  { k: "Cliente concreto", v: "Diseño freelance con 3–8 clientes en remoto, a final de mes", at: 11500 },
  { k: "Problema (sus palabras)", v: "«Los domingos por la noche son para facturas.»", at: 12300 },
  { k: "Cómo lo resuelve hoy", v: "Hoja de cálculo, app de facturación, gestoría: 0–150 €/mes", at: 13100 },
  { k: "Suposición más arriesgada", v: "Pagaría 190 €/mes por 10 h de asistencia", at: 13900 },
  { k: "Solución mínima", v: "Asistente compartida 10 h/mes: facturas, emails y agenda", at: 16500 },
  { k: "Precio y modelo", v: "190 €/mes sin permanencia · reserva fundadora 29 €", at: 17200 },
  { k: "Canales", v: "20 mensajes uno a uno, 2 comunidades de diseño, LinkedIn", at: 17900 },
  { k: "Criterios de decisión", v: "30 respuestas · 50 % dolor · 20 % email · 3 reservas · día 7", at: 18600 },
];

function Hipotesis({ t }: SceneProps) {
  const brand = inn(t, 5500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...abs(60, 30), ...rise(inn(t, 0)) }}>
        <Kicker>lienzo-validacion-experimentos.pdf · página 1</Kicker>
        <b style={{ fontSize: 32, letterSpacing: "-0.03em", color: INK }}>Lienzo de validación de la idea</b>
      </div>
      <Example x={700} y={50} t={t} at={300} />
      {brand > 0 && (
        <div style={{ ...abs(60, 108, 1160, 58), borderRadius: 14, background: INK, color: "#fff", display: "flex", alignItems: "center", gap: 14, padding: "0 20px", ...rise(brand, 10) }}>
          <b style={{ fontSize: 20 }}>Delega</b>
          <span style={{ color: "#d4cffa", fontSize: 15 }}>Asistencia administrativa compartida para quien diseña en freelance · 10 h al mes · 190 €</span>
        </div>
      )}
      <div style={{ ...abs(60, 182, 1160, 500), display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "1fr 1fr", gap: 12 }}>
        {LIENZO.map((c, i) => {
          const txt = typed(c.v, t, c.at, 70);
          const top = i < 4;
          const risky = i === 3;
          return (
            <div key={c.k} style={{ borderRadius: 16, background: top ? "#f1effc" : "#fff", border: `2px solid ${risky && t > c.at ? BAD : top ? "#e0dbfb" : LINE}`, padding: "16px 16px", display: "grid", alignContent: "start", gap: 10, opacity: inn(t, 600 + i * 120, 400) }}>
              <Kicker color={risky ? BAD : VIOLET}>{c.k}</Kicker>
              <span style={{ fontSize: 17, lineHeight: 1.35, color: INK, minHeight: 70, padding: "10px 12px", borderRadius: 10, background: txt ? INPUT : "transparent", fontWeight: 600 }}>
                {txt}
                {txt && txt.length < c.v.length && <Caret t={t} />}
              </span>
              {risky && t > 15000 && <small style={{ color: BAD, fontWeight: 700, fontSize: 12.5, ...rise(inn(t, 15000, 400), 6) }}>Riesgo 5 × 5 = 25 · se comprueba cobrando</small>}
            </div>
          );
        })}
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  07 · ChatGPT: Proyecto + suposiciones + investigación profunda
// ══════════════════════════════════════════════════════════
const PROY_TXT = `Eres un inversor de fase pre-semilla y experto en validación de clientes.
Tu trabajo es encontrar por qué esta idea NO funcionaría, no animarme.
- Problema: pierde 6 h/semana en facturas, emails y agenda
- Cliente: diseño freelance con 3–8 clientes en remoto
- Solución: «Delega», asistencia compartida 10 h/mes · 190 €/mes
Reglas: distingue HECHO (con fuente), SUPUESTO y OPINIÓN. Nunca inventes cifras.`;

const SUP_TABLE: [string, string, string, string][] = [
  ["Pagaría 190 €/mes por 10 h", "Viabilidad", "5", "5"],
  ["Pierde más de 4 h/semana en admin", "Deseabilidad", "5", "4"],
  ["Confía en dar acceso a su correo", "Deseabilidad", "4", "4"],
  ["CAC menor de 250 €", "Viabilidad", "4", "4"],
  ["Ya ha intentado resolverlo", "Deseabilidad", "5", "3"],
  ["Se queda 12 meses (churn < 8 %)", "Viabilidad", "4", "3"],
];

function ChatgptProyecto({ t }: SceneProps) {
  const modal = window_(t, 5500, 11600, 400);
  const proj = inn(t, 4600, 500);
  const inChat = t > 11500;
  const ask = "Lista 8 suposiciones de las que depende mi idea… en una tabla con estas columnas: Suposición | Tipo | Impacto | Incertidumbre | Experimento | Señal | Umbral";
  const sent = t > 18200;
  const research = inn(t, 22000, 600);
  const nSrc = Math.round(track(t, [
    [22600, 0],
    [27500, 27],
  ]));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={28} w={1200} h={664} url="chatgpt.com/g/proyecto/validacion-delega" style={rise(inn(t, 0, 500), 20)}>
        <ChatShell
          project={proj}
          focus={t > 16500 && !sent}
          input={t > 16500 && !sent ? <span>{typed(ask, t, 16600, 90)}</span> : <span style={{ color: "#8e8ea0" }}>Nuevo chat en Validación Delega</span>}
        >
          {inChat && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, border: `1px solid ${LINE}`, ...rise(inn(t, 11500, 400), 10) }}>
              <i style={{ width: 14, height: 14, borderRadius: 4, background: VIOLET }} />
              <b style={{ fontSize: 15 }}>Validación Delega</b>
              <small style={{ marginLeft: "auto", padding: "3px 10px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 700 }}>Instrucciones activas</small>
              <small style={{ color: MUTED }}>Archivos: validacion-delega.xlsx</small>
            </div>
          )}
          {inChat && t < 16500 && (
            <div style={{ fontSize: 14, color: MUTED, padding: "40px 0", textAlign: "center", ...rise(inn(t, 12000, 500), 10) }}>
              Cada chat de este proyecto lee las instrucciones y los archivos.
              <br />
              No tienes que volver a contar tu idea.
            </div>
          )}
          {sent && <UserMsg style={rise(inn(t, 18200, 300), 8)}>{ask}</UserMsg>}
          {sent && (
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", ...rise(inn(t, 18800, 400), 8) }}>
              <Glyph g="chat" size={24} />
              <div style={{ flex: 1, fontSize: 13 }}>
                <p style={{ margin: "0 0 8px" }}>
                  Ordenadas por impacto × incertidumbre. <b>Supuesto</b>, no hecho, salvo que se indique fuente:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 70px 110px", border: `1px solid ${LINE}`, borderRadius: 10, overflow: "hidden", maxWidth: 600 }}>
                  {[["Suposición", "Tipo", "Impacto", "Incertidumbre"], ...SUP_TABLE].map((r, i) => (
                    <div key={i} style={{ display: "contents" }}>
                      {r.map((c, k) => (
                        <span key={k} style={{ padding: "6px 10px", borderBottom: `1px solid ${LINE}`, background: i === 0 ? "#f7f7f8" : i === 1 ? "#fff4f2" : "#fff", fontWeight: i === 0 ? 700 : 400, opacity: i === 0 ? 1 : inn(t, 19200 + i * 280, 300) }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </ChatShell>
      </AppWindow>
      {modal > 0 && (
        <div style={{ ...abs(300, 120, 720, 450), zIndex: 20, borderRadius: 18, background: "#fff", boxShadow: "0 40px 90px rgba(0,0,0,.3)", padding: "22px 26px", display: "grid", gap: 12, opacity: modal, transform: `scale(${0.96 + modal * 0.04})` }}>
          <b style={{ fontSize: 18 }}>Instrucciones del proyecto</b>
          <small style={{ color: MUTED }}>¿Cómo puede ChatGPT ayudarte mejor con este proyecto?</small>
          <div style={{ height: 290, borderRadius: 12, border: "1px solid #c9c9d3", padding: "12px 14px", fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-wrap", overflow: "hidden", fontFamily: MONO }}>
            {typed(PROY_TXT, t, 6200, 120)}
            <Caret t={t} />
          </div>
          <span style={{ justifySelf: "end", padding: "8px 18px", borderRadius: 999, background: t > 10600 ? INK : "#c9c9d3", color: "#fff", fontWeight: 700, fontSize: 13 }}>Guardar</span>
        </div>
      )}
      <Keys t={t} at={6100} label="⌘ V" x={660} y={600} />
      {research > 0 && (
        <div style={{ ...abs(880, 470, 340, 205), zIndex: 22, borderRadius: 18, background: "#fff", boxShadow: "0 30px 70px rgba(0,0,0,.25)", padding: "14px 18px", display: "grid", alignContent: "start", gap: 6, ...rise(research, 20) }}>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: "#efedff", color: VIOLET, fontWeight: 800, fontSize: 12 }}>Investigación profunda</span>
            <small style={{ color: MUTED }}>otro chat</small>
          </span>
          <b style={{ fontSize: 15 }}>Competidores, precios y quejas en España</b>
          <div style={{ height: 6, borderRadius: 6, background: "#eee" }}>
            <div style={{ height: 6, borderRadius: 6, width: `${(nSrc / 27) * 100}%`, background: VIOLET }} />
          </div>
          <small style={{ color: MUTED }}>{nSrc} fuentes consultadas</small>
          {["Precios publicados de asistentes virtuales", "Reseñas públicas de gestorías online", "Afiliación de autónomos: fuente oficial", "Hilos de comunidades de freelance"].map((s, i) => (
            <span key={s} style={{ fontSize: 12.5, display: "flex", gap: 8, alignItems: "center", opacity: inn(t, 23200 + i * 900, 400) }}>
              <Tick on={inn(t, 23600 + i * 900, 300)} size={16} /> {s}
            </span>
          ))}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [1200, [600, 500]],
          [2600, [140, 205]],
          [4600, [140, 205]],
          [9800, [900, 540]],
          [10700, [925, 545]],
        ]}
        clicks={[2800, 10700]}
        hidden={t > 11400}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  08 · Hoja: Supuestos
// ══════════════════════════════════════════════════════════
const SUP_ROWS: [string, string, number, number, string][] = [
  ["Pierde más de 4 h/semana en administración", "Deseabilidad", 5, 4, "Encuesta Tally + 10 entrevistas"],
  ["Ya ha intentado resolverlo (app, gestoría…)", "Deseabilidad", 5, 3, "Entrevistas: último intento"],
  ["Pagaría 190 €/mes por 10 h de asistencia", "Viabilidad", 5, 5, "Preventa: reserva 29 € reembolsable"],
  ["Confía en dar acceso a su correo", "Deseabilidad", 4, 4, "Entrevistas + objeciones"],
  ["CAC menor de 250 €", "Viabilidad", 4, 4, "CPC del Planificador × conversión"],
  ["Una asistente cubre 12 clientes", "Factibilidad", 3, 3, "Piloto con 2 clientes"],
  ["Se queda 12 meses (churn < 8 %)", "Viabilidad", 4, 3, "Seguimiento del piloto"],
  ["La encontramos en comunidades", "Factibilidad", 2, 2, "Normas de 5 comunidades"],
];
const PRIO = [2, 5, 1, 3, 4, 7, 6, 8];

function HojaSupuestos({ t }: SceneProps) {
  const pasted = Math.floor(track(t, [
    [600, 0],
    [3200, 8],
  ]));
  const risk = t > 4600;
  const prio = t > 6800;
  const sel = t < 10000 ? 6 : 6 + 2; // fila de la hoja (7 = fila de 190 €)
  const rows: Cell[][] = [[H("#"), H("Suposición"), H("Tipo"), H("Impacto"), H("Incert."), H("Riesgo"), H("Prioridad"), H("Experimento")]];
  SUP_ROWS.forEach((s, i) => {
    if (i >= pasted) {
      rows.push(["", "", "", "", "", "", "", ""]);
      return;
    }
    const r = s[2] * s[3];
    const hot = i === 2 && t > 10000;
    rows.push([
      String(i + 1),
      hot ? { v: s[0], t: "hl" } : IN(s[0]),
      IN(s[1]),
      IN(String(s[2]), "c"),
      IN(String(s[3]), "c"),
      risk ? { v: String(r), t: r >= 16 ? "bad" : "f", a: "c" } : "",
      prio ? { v: String(PRIO[i]), t: PRIO[i] === 1 ? "ok" : "f", a: "c" } : "",
      IN(s[4]),
    ]);
  });
  const fx: [string, string] = t < 4000 ? ["B5", SUP_ROWS[0][0]] : t < 6800 ? [`F${sel}`, `=D${sel}*E${sel}`] : ["G7", "=RANK(F7,$F$5:$F$12)+COUNTIF($F$5:F7,F7)-1"];
  const card = inn(t, 10000, 600);
  const cobra = inn(t, 15500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={500} url="docs.google.com/spreadsheets · validacion-delega · Supuestos" style={rise(inn(t, 0, 500), 20)}>
        <Sheet cols={[34, 330, 110, 70, 70, 70, 80, 300]} rows={rows} first={4} fx={fx} tabs={TABS} tab="Supuestos" rowH={33} font={13} />
      </AppWindow>
      <Keys t={t} at={500} label="⌘ ⇧ V" x={640} y={560} />
      <Spot t={t} at={4400} until={9600} x={40 + 34 + 34 + 330 + 110 + 140} y={30 + 40 + 44 + 28 + 20 + 33} w={70} h={33 * 8} r={4} />
      <Spot t={t} at={10000} until={15200} x={40 + 34} y={30 + 40 + 44 + 28 + 20 + 33 * 3} w={34 + 330 + 110 + 70 + 70 + 70 + 80} h={33} r={4} />
      <Callout x={60} y={556} w={560} p={card} tone="ink">
        <Kicker color="#b9b2ff">Prioridad 1</Kicker>
        <b style={{ fontSize: 20 }}>Pagaría 190 €/mes por 10 h</b>
        <div style={{ color: "#d4cffa" }}>Impacto 5 × incertidumbre 5 = riesgo 25 de 25</div>
      </Callout>
      <Callout x={650} y={556} w={570} p={cobra} tone="amber">
        <b style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "#a15c00" }}>NO SE COMPRUEBA PREGUNTANDO</b>
        <span style={{ fontSize: 17 }}>
          Experimento: <b>preventa con reserva de 29 € reembolsable</b>. Umbral: 3 reservas en 7 días.
        </span>
      </Callout>
      <Turn t={t} at={20500} min={6} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  09 · Planificador de palabras clave
// ══════════════════════════════════════════════════════════
const KW: [string, string, string, string, string, string, string][] = [
  ["secretaria virtual", "1.600", "0 %", "+22 %", "Media", "0,70 €", "2,20 €"],
  ["cómo organizar facturas autónomo", "590", "+23 %", "+50 %", "Baja", "0,40 €", "1,30 €"],
  ["reclamar factura impagada autónomo", "480", "0 %", "+23 %", "Baja", "0,60 €", "1,90 €"],
  ["asistente virtual para autónomos", "320", "+22 %", "+83 %", "Media", "1,10 €", "3,40 €"],
  ["asistente virtual precio hora", "260", "0 %", "+29 %", "Media", "0,80 €", "2,60 €"],
  ["externalizar tareas administrativas", "210", "−18 %", "0 %", "Media", "1,40 €", "4,10 €"],
  ["asistente administrativo freelance", "170", "+27 %", "+56 %", "Baja", "0,90 €", "2,80 €"],
  ["no tengo tiempo para la administración", "90", "0 %", "+29 %", "Baja", "0,30 €", "1,10 €"],
];

function AdsShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f8f9fa", color: "#202124", fontSize: 13 }}>
      <aside style={{ width: 86, flex: "none", background: "#fff", borderRight: "1px solid #e0e0e0", display: "grid", alignContent: "start", justifyItems: "center", gap: 16, paddingTop: 14, fontSize: 10.5, color: "#5f6368" }}>
        {[
          ["＋", "Crear"],
          ["◎", "Campañas"],
          ["⚑", "Objetivos"],
          ["⚒", "Herramientas"],
          ["€", "Facturación"],
          ["⚙", "Administrador"],
        ].map(([i, k]) => (
          <span key={k} style={{ display: "grid", justifyItems: "center", gap: 3, color: k === "Herramientas" ? ADS : undefined, fontWeight: k === "Herramientas" ? 700 : 500 }}>
            <i style={{ fontStyle: "normal", display: "grid", placeItems: "center", width: 40, height: 28, borderRadius: 14, background: k === "Herramientas" ? "#e8f0fe" : "transparent", fontSize: 15 }}>{i}</i>
            {k}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 52, flex: "none", background: "#fff", borderBottom: "1px solid #e0e0e0", display: "flex", alignItems: "center", gap: 12, padding: "0 20px" }}>
          <Glyph g="ads" size={26} />
          <b style={{ fontSize: 17, fontWeight: 500 }}>{title}</b>
          <small style={{ marginLeft: "auto", color: "#5f6368" }}>Cuenta de ejemplo · 123-456-7890</small>
        </div>
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

function KeywordPlanner({ t }: SceneProps) {
  const phase = t < 5200 ? 0 : t < 15500 ? 1 : 2;
  const seeds = "asistente virtual para autónomos, secretaria virtual, externalizar tareas administrativas, cómo organizar facturas autónomo, reclamar factura impagada autónomo…";
  const menu = window_(t, 21600, 25600, 300);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={24} w={1220} h={672} url="ads.google.com/aw/keywordplanner/home" style={rise(inn(t, 0, 500), 20)}>
        <AdsShell title="Planificador de palabras clave">
          {phase === 0 && (
            <div style={{ position: "absolute", inset: 0, padding: "40px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignContent: "start" }}>
              {[
                ["Descubrir nuevas palabras clave", "Obtén ideas de palabras clave que te ayuden a llegar a las personas interesadas en tu producto o servicio"],
                ["Consultar el volumen de búsquedas y las previsiones", "Consulta el volumen de búsquedas y otras métricas históricas de tus palabras clave"],
              ].map(([k, s], i) => (
                <div key={k} style={{ height: 200, borderRadius: 10, background: "#fff", border: `1px solid ${i === 0 && t > 4400 ? ADS : "#dadce0"}`, boxShadow: i === 0 && t > 4400 ? `0 0 0 2px ${ADS}33` : "none", padding: "26px 26px", display: "grid", alignContent: "start", gap: 10, ...rise(inn(t, 400 + i * 200, 500), 12) }}>
                  <span style={{ fontSize: 26, color: ADS }}>{i === 0 ? "✦" : "▥"}</span>
                  <b style={{ fontSize: 18, fontWeight: 500 }}>{k}</b>
                  <span style={{ color: "#5f6368", lineHeight: 1.45 }}>{s}</span>
                </div>
              ))}
            </div>
          )}
          {phase === 1 && (
            <div style={{ position: "absolute", left: 60, right: 60, top: 30, borderRadius: 10, background: "#fff", border: "1px solid #dadce0", padding: "22px 26px", display: "grid", gap: 16, ...rise(inn(t, 5200, 400), 10) }}>
              <div style={{ display: "flex", gap: 24, borderBottom: "1px solid #e0e0e0" }}>
                <span style={{ padding: "8px 2px", color: ADS, fontWeight: 700, borderBottom: `3px solid ${ADS}` }}>Empezar con palabras clave</span>
                <span style={{ padding: "8px 2px", color: "#5f6368" }}>Empezar con un sitio web</span>
              </div>
              <div style={{ minHeight: 120, borderRadius: 6, border: `1px solid ${t > 6000 && t < 10500 ? ADS : "#dadce0"}`, padding: "12px 14px", lineHeight: 1.6, display: "flex", flexWrap: "wrap", gap: 8, alignContent: "flex-start" }}>
                {typed(seeds, t, 6400, 60)
                  .split(", ")
                  .filter(Boolean)
                  .map((s, i) => (
                    <span key={i} style={{ padding: "3px 10px", borderRadius: 999, background: "#e8f0fe", color: "#174ea6" }}>
                      {s}
                    </span>
                  ))}
              </div>
              <Keys t={t} at={6100} label="⌘ V" x={560} y={60} />
              <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                {[
                  ["⌖", "España", 10700],
                  ["文", "Español", 11500],
                  ["G", "Google", 12300],
                  ["▦", "dic. 2025 – nov. 2026", 13100],
                ].map(([i, k, at]) => (
                  <span key={k as string} style={{ padding: "8px 14px", borderRadius: 6, border: `1px solid ${t > (at as number) ? ADS : "#dadce0"}`, background: t > (at as number) ? "#e8f0fe" : "#fff", display: "flex", gap: 8, alignItems: "center" }}>
                    <b style={{ color: ADS }}>{i}</b> {k}
                  </span>
                ))}
              </div>
              <span style={{ justifySelf: "end", padding: "10px 22px", borderRadius: 6, background: ADS, color: "#fff", fontWeight: 600, transform: `scale(${t > 14500 && t < 14700 ? 0.94 : 1})` }}>Obtener resultados</span>
            </div>
          )}
          {phase === 2 && (
            <div style={{ position: "absolute", inset: 0, padding: "14px 20px", display: "grid", alignContent: "start", gap: 10 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 12 }}>
                {["⌖ España", "文 Español", "G Google", "▦ dic. 2025 – nov. 2026"].map((k) => (
                  <span key={k} style={{ padding: "5px 10px", borderRadius: 999, background: "#fff", border: "1px solid #dadce0" }}>
                    {k}
                  </span>
                ))}
                <span style={{ marginLeft: "auto", padding: "8px 14px", borderRadius: 6, border: `1px solid ${t > 21000 ? ADS : "#dadce0"}`, background: "#fff", color: ADS, fontWeight: 600 }}>⤓ Descargar ideas de palabras clave</span>
              </div>
              <div style={{ borderRadius: 8, background: "#fff", border: "1px solid #dadce0", overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "290px 140px 110px 110px 110px 140px 140px", fontSize: 11.5, color: "#5f6368", fontWeight: 600, background: "#f8f9fa", borderBottom: "1px solid #e0e0e0" }}>
                  {["Palabra clave (por relevancia)", "Media de búsquedas mensuales", "Cambio en tres meses", "Cambio interanual", "Competencia", "Puja parte superior (intervalo bajo)", "Puja parte superior (intervalo alto)"].map((h) => (
                    <span key={h} style={{ padding: "8px 10px", lineHeight: 1.3 }}>
                      {h}
                    </span>
                  ))}
                </div>
                {KW.map((r, i) => (
                  <div key={r[0]} style={{ display: "grid", gridTemplateColumns: "290px 140px 110px 110px 110px 140px 140px", fontSize: 13, borderBottom: "1px solid #f1f3f4", opacity: inn(t, 15800 + i * 220, 300), background: t > 17800 && t < 21000 && (i === 0 || i === 3) ? "#fef7e0" : "#fff" }}>
                    {r.map((c, k) => (
                      <span key={k} style={{ padding: "9px 10px", textAlign: k === 0 ? "left" : "right", color: k === 0 ? "#202124" : k === 2 || k === 3 ? (c.startsWith("−") ? BAD : c === "0 %" ? "#5f6368" : SHEET) : "#202124" }}>
                        {c}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <small style={{ color: "#5f6368" }}>Cifras de ejemplo. Sin gasto activo, Google muestra los volúmenes en rangos (p. ej. 100–1.000).</small>
            </div>
          )}
        </AdsShell>
      </AppWindow>
      {menu > 0 && (
        <div style={{ ...abs(930, 150, 290), zIndex: 22, borderRadius: 8, background: "#fff", boxShadow: "0 12px 32px rgba(0,0,0,.22)", padding: "6px 0", fontSize: 14, opacity: menu }}>
          {["CSV de Google Ads (.csv)", "Hojas de cálculo de Google"].map((k, i) => (
            <span key={k} style={{ display: "block", padding: "11px 16px", background: i === 1 && t > 23000 ? "#e8f0fe" : "transparent" }}>
              {k}
            </span>
          ))}
        </div>
      )}
      <Toast t={t} at={24000} until={27800} x={880} y={620} tone="ok">
        ✓ Ideas exportadas a Hojas de cálculo de Google
      </Toast>
      <Cursor
        t={t}
        path={[
          [1600, [700, 520]],
          [4200, [330, 260]],
          [5200, [330, 260]],
          [9800, [700, 400]],
          [14200, [1130, 412]],
          [15400, [1130, 412]],
          [20400, [1100, 112]],
          [21400, [1100, 112]],
          [22600, [1060, 213]],
        ]}
        clicks={[4600, 14500, 21200, 23000]}
        hidden={t > 26000}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  10 · Hoja: Demanda
// ══════════════════════════════════════════════════════════
const DEM: [string, "Problema" | "Solución" | "Competidor", string, string, string, string][] = [
  ["asistente virtual para autónomos", "Solución", "320", "1,10 €", "3,40 €", "3"],
  ["secretaria virtual", "Solución", "1.600", "0,70 €", "2,20 €", "2"],
  ["asistente administrativo freelance", "Solución", "170", "0,90 €", "2,80 €", "3"],
  ["externalizar tareas administrativas", "Solución", "210", "1,40 €", "4,10 €", "3"],
  ["cómo organizar facturas autónomo", "Problema", "590", "0,40 €", "1,30 €", "2"],
  ["reclamar factura impagada autónomo", "Problema", "480", "0,60 €", "1,90 €", "2"],
  ["no tengo tiempo para la administración", "Problema", "90", "0,30 €", "1,10 €", "3"],
  ["programa facturación autónomos", "Competidor", "4.400", "2,10 €", "6,80 €", "1"],
  ["gestoría online autónomos", "Competidor", "2.900", "3,20 €", "9,50 €", "1"],
  ["asistente virtual precio hora", "Solución", "260", "0,80 €", "2,60 €", "3"],
];
const INT_COLOR = { Problema: "#fde7d6", Solución: "#dff3e4", Competidor: "#e8eaf6" } as const;

function HojaDemanda({ t }: SceneProps) {
  const rows: Cell[][] = [[H("Palabra clave"), H("Intención"), H("Búsq./mes"), H("Puja baja"), H("Puja alta"), H("Puja media"), H("Relev.")]];
  DEM.forEach((d, i) => {
    const tagged = t > 1200 + i * 350;
    const avg = (parseFloat(d[3].replace(",", ".")) + parseFloat(d[4].replace(",", "."))) / 2;
    rows.push([IN(d[0]), tagged ? { v: d[1], t: "in" } : IN(""), IN(d[2], "r"), IN(d[3], "r"), IN(d[4], "r"), t > 5000 ? F(`${avg.toFixed(2).replace(".", ",")} €`) : "", IN(d[5], "c")]);
  });
  rows.push([{ v: "TOTAL", t: "b" }, "", F("11.020"), "", "", "", ""]);
  rows.push(["", "", "", "", "", "", ""]);
  rows.push([{ v: "CPC medio ponderado (relev. 2–3)", t: "b" }, "", t > 8000 ? { v: "1,49 €", t: "ok", a: "r" } : "", "", "", "", ""]);
  rows.push([{ v: "Búsquedas de SOLUCIÓN al mes", t: "b" }, "", t > 9000 ? { v: "2.560", t: "ok", a: "r" } : "", "", "", "", ""]);
  const fx: [string, string] = t < 6000 ? ["B5", "Solución"] : ["C17", '=SUMPRODUCT((H5:H14>=2)*C5:C14*G5:G14)/SUMIF(H5:H14,">=2",C5:C14)'];
  const big = inn(t, 11000, 600);
  const arrow = inn(t, 16000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={660} url="docs.google.com/spreadsheets · Demanda" style={rise(inn(t, 0, 500), 20)}>
        <Sheet cols={[250, 92, 78, 74, 74, 82, 56]} rows={rows} first={4} fx={fx} tabs={TABS.slice(1, 7)} tab="Demanda" rowH={31} font={12.5} />
      </AppWindow>
      {/* Colores de intención, encima de la columna B */}
      {DEM.map((d, i) =>
        t > 1200 + i * 350 ? (
          <i key={i} style={{ ...abs(40 + 34 + 250 + 4, 30 + 40 + 44 + 28 + 20 + 31 * (i + 1) + 6, 6, 19), borderRadius: 3, background: d[1] === "Problema" ? "#f08a3c" : d[1] === "Solución" ? SHEET : "#7986cb", zIndex: 5 }} />
        ) : null,
      )}
      <Spot t={t} at={7800} until={15800} x={40 + 34 + 250 + 92} y={30 + 40 + 44 + 28 + 20 + 31 * 13} w={78} h={31} r={4} />
      <div style={{ ...abs(890, 92, 350), display: "grid", gap: 10, opacity: inn(t, 1000, 400) }}>
        <Kicker>Intención de la búsqueda</Kicker>
        {(["Problema", "Solución", "Competidor"] as const).map((k) => (
          <span key={k} style={{ padding: "10px 14px", borderRadius: 12, background: INT_COLOR[k], fontSize: 14 }}>
            <b>{k}</b> · {k === "Problema" ? "describe el dolor" : k === "Solución" ? "ya busca algo como lo tuyo" : "busca sustitutos"}
          </span>
        ))}
      </div>
      {big > 0 && (
        <div style={{ ...abs(890, 300, 350), display: "grid", gap: 12, ...rise(big, 16) }}>
          <div style={{ borderRadius: 18, background: "#fff", padding: "16px 20px", boxShadow: "0 16px 40px rgba(41,29,112,.15)" }}>
            <Kicker>Búsquedas de solución</Kicker>
            <b style={{ fontSize: 40, letterSpacing: "-0.03em" }}>2.560</b> <span style={{ color: MUTED }}>al mes</span>
          </div>
          <div style={{ borderRadius: 18, background: "#fff", padding: "16px 20px", boxShadow: "0 16px 40px rgba(41,29,112,.15)" }}>
            <Kicker>CPC medio ponderado</Kicker>
            <b style={{ fontSize: 40, letterSpacing: "-0.03em" }}>1,49 €</b> <span style={{ color: MUTED }}>por clic</span>
          </div>
        </div>
      )}
      <Callout x={890} y={560} w={350} p={arrow} tone="ink">
        <Kicker color="#b9b2ff">Pestaña Economía</Kicker>
        CAC = 1,49 € / (6 % × 15 %) = <b>165 €</b> por cliente
      </Callout>
      <Turn t={t} at={16000} min={6} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  11 · Escucha en comunidades
// ══════════════════════════════════════════════════════════
const THREADS = [
  { sub: "r/freelance", title: "How many hours a week do you lose on admin?", votes: "412", com: "184" },
  { sub: "r/graphic_design", title: "Chasing late invoices every single month", votes: "268", com: "97" },
  { sub: "r/autonomos", title: "¿Alguien ha probado una asistente virtual? ¿Merece la pena?", votes: "151", com: "63" },
];

function Escucha({ t }: SceneProps) {
  const q = "site:reddit.com facturas freelance diseño";
  const sort = inn(t, 9500, 500);
  const f5 = inn(t, 14000, 600);
  const quote = inn(t, 19000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={720} h={650} url="google.com/search" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "18px 26px", display: "grid", alignContent: "start", gap: 14, color: "#202124" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, height: 44, padding: "0 18px", borderRadius: 999, boxShadow: "0 1px 6px rgba(32,33,36,.28)", fontSize: 15 }}>
            <Glyph g="google" size={22} />
            <span style={{ fontFamily: MONO, fontSize: 13.5 }}>
              {typed(q, t, 4200, 22)}
              {t > 4200 && t < 7000 && <Caret t={t} />}
            </span>
          </div>
          <small style={{ color: "#70757a" }}>{t > 6600 ? "Unos 3.100 resultados (ejemplo)" : " "}</small>
          {THREADS.map((th, i) => (
            <div key={th.title} style={{ display: "grid", gap: 4, opacity: inn(t, 6800 + i * 400, 400) }}>
              <small style={{ color: "#4d5156", display: "flex", gap: 8, alignItems: "center" }}>
                <Glyph g="forum" size={18} /> reddit.com › {th.sub}
              </small>
              <b style={{ fontSize: 18, fontWeight: 500, color: "#1a0dab" }}>{th.title}</b>
              <small style={{ color: "#4d5156" }}>
                {th.votes} votos · {th.com} comentarios · hace 3 meses
              </small>
            </div>
          ))}
          {sort > 0 && (
            <div style={{ marginTop: 8, padding: "14px 16px", borderRadius: 12, background: "#f6f7f8", border: "1px solid #edeff1", display: "grid", gap: 8, ...rise(sort, 10) }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>Dentro de la comunidad · buscador</small>
              <div style={{ display: "flex", gap: 10, fontSize: 13 }}>
                <span style={{ padding: "6px 12px", borderRadius: 999, background: "#fff", border: "1px solid #ccc" }}>Ordenar: Más votados ▾</span>
                <span style={{ padding: "6px 12px", borderRadius: 999, background: "#fff", border: "1px solid #ccc" }}>Fecha: Último año ▾</span>
              </div>
            </div>
          )}
        </div>
      </AppWindow>
      {f5 > 0 && (
        <AppWindow x={790} y={30} w={450} h={330} url="f5bot.com" style={{ ...rise(f5, 20) }}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "18px 20px", display: "grid", alignContent: "start", gap: 10, fontSize: 13.5 }}>
            <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Glyph g="bell" size={28} />
              <b style={{ fontSize: 16 }}>Alertas de palabras clave</b>
            </span>
            {["facturas freelance", "asistente virtual", "odio facturar"].map((k, i) => (
              <span key={k} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #e0e0e0", fontFamily: MONO, fontSize: 12.5, opacity: inn(t, 14500 + i * 400, 300) }}>
                {k}
              </span>
            ))}
            <div style={{ marginTop: 4, padding: "10px 12px", borderRadius: 10, background: "#fff7ec", border: "1px solid #ffd59a", opacity: inn(t, 16400, 400) }}>
              <b>Nueva mención · reddit</b>
              <div style={{ color: MUTED }}>«…me paso los domingos con las facturas…»</div>
            </div>
          </div>
        </AppWindow>
      )}
      {quote > 0 && (
        <div style={{ ...abs(790, 390, 450, 290), borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.18)", padding: "20px 22px", display: "grid", alignContent: "start", gap: 12, ...rise(quote, 20) }}>
          <Kicker>Frases literales · 10 de 2 comunidades</Kicker>
          <b style={{ fontSize: 22, lineHeight: 1.3, letterSpacing: "-0.01em" }}>«Los domingos por la noche son para facturas.»</b>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: "#fde7d6", fontSize: 12.5, fontWeight: 700 }}>Dolor · tiempo</span>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: "#efedff", fontSize: 12.5, fontWeight: 700, color: VIOLET }}>→ titular de la landing</span>
          </div>
          <small style={{ color: MUTED }}>Fuente: enlace al comentario · copiada tal cual, sin arreglarla</small>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  12 · Guion de entrevista y agenda
// ══════════════════════════════════════════════════════════
function EntrevistaGuion({ t }: SceneProps) {
  const bad = ["¿Comprarías esto?", "¿Te parece buena idea?", "¿Cuánto pagarías?"];
  const good = ["¿Qué hiciste la última vez que te pasó?", "¿Cuánto te cuesta hoy, en horas o en euros?", "¿Cuánto pagas hoy por resolverlo?"];
  const cal = inn(t, 14500, 600);
  const dm = inn(t, 19000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={680} h={650} url="guion-entrevista-descubrimiento.docx" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#e9ebef", padding: "18px 30px" }}>
          <div style={{ height: "100%", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,.12)", padding: "26px 34px", display: "grid", alignContent: "start", gap: 12, color: "#222", fontSize: 13 }}>
            <b style={{ fontSize: 20, color: "#2b2b2b" }}>Guion de entrevista de descubrimiento</b>
            <b style={{ color: VIOLET, fontSize: 14 }}>4. Estructura (20 minutos)</b>
            <div style={{ display: "grid", gridTemplateColumns: "60px 1fr", border: "1px solid #ccc", fontSize: 12 }}>
              {[
                ["0–2", "Apertura y consentimiento para grabar"],
                ["2–5", "Contexto: cómo trabaja, cuántos clientes"],
                ["5–12", "El problema en su último episodio"],
                ["12–16", "Lo que ya ha probado y cuánto paga"],
                ["16–20", "Prioridad, dinero y cierre con petición"],
              ].map(([a, b], i) => (
                <div key={a} style={{ display: "contents" }}>
                  <span style={{ padding: "5px 8px", borderBottom: "1px solid #ddd", background: "#f1effc", fontWeight: 700, opacity: inn(t, 600 + i * 250, 300) }}>{a}</span>
                  <span style={{ padding: "5px 8px", borderBottom: "1px solid #ddd", opacity: inn(t, 600 + i * 250, 300) }}>{b}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: "10px 14px", borderRadius: 8, background: "#efedff", color: VIOLET, fontWeight: 800, fontSize: 16, ...pop(Math.max(0.001, inn(t, 4500, 500))) }}>Regla 1 · Pasado, no futuro. Hechos, no opiniones.</div>
            <b style={{ color: VIOLET, fontSize: 14 }}>6. Preguntas que NO debes hacer</b>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", border: "1px solid #ccc", fontSize: 12.5 }}>
              <span style={{ padding: "6px 8px", background: VIOLET, color: "#fff", fontWeight: 700 }}>En vez de…</span>
              <span style={{ padding: "6px 8px", background: VIOLET, color: "#fff", fontWeight: 700 }}>Pregunta…</span>
              {bad.map((b, i) => {
                const p = inn(t, 9000 + i * 1300, 500);
                return (
                  <div key={b} style={{ display: "contents" }}>
                    <span style={{ padding: "7px 8px", borderBottom: "1px solid #ddd", color: p > 0.5 ? BAD : "#222", textDecoration: p > 0.5 ? "line-through" : "none" }}>{b}</span>
                    <span style={{ padding: "7px 8px", borderBottom: "1px solid #ddd", color: "#0b6b5d", fontWeight: 600, opacity: p }}>{good[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AppWindow>
      {cal > 0 && (
        <AppWindow x={750} y={30} w={490} h={380} url="calendar.google.com · Agenda de citas" style={rise(cal, 20)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "18px 22px", display: "grid", alignContent: "start", gap: 10, fontSize: 13.5, color: "#202124" }}>
            <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Glyph g="cal" size={30} />
              <b style={{ fontSize: 17, fontWeight: 500 }}>Entrevista 20 min · Delega</b>
            </span>
            <span>
              Duración de la cita: <b>20 minutos</b>
            </span>
            <span>Disponibilidad general: lun–vie</span>
            {[
              ["10:00 – 11:00", 15500],
              ["17:00 – 18:00", 16100],
            ].map(([h, at]) => (
              <span key={h as string} style={{ padding: "7px 12px", borderRadius: 6, background: "#e8f0fe", color: "#174ea6", justifySelf: "start", opacity: inn(t, at as number, 300) }}>
                {h}
              </span>
            ))}
            <span>Margen entre citas: 10 min · Videoconferencia: Google Meet</span>
            <span style={{ marginTop: 6, padding: "9px 12px", borderRadius: 8, border: "1px dashed #4285f4", fontFamily: MONO, fontSize: 12, color: "#174ea6", opacity: inn(t, 17000, 400) }}>calendar.app.google/ejemplo-delega</span>
          </div>
        </AppWindow>
      )}
      {dm > 0 && (
        <div style={{ ...abs(750, 432, 490, 248), borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.18)", padding: "18px 20px", display: "grid", alignContent: "start", gap: 10, ...rise(dm, 20) }}>
          <Kicker>Mensaje directo · uno a uno</Kicker>
          <div style={{ padding: "12px 14px", borderRadius: "16px 16px 16px 4px", background: "#f1effc", fontSize: 14, lineHeight: 1.45 }}>
            Hola, Laura. Vi tu comentario sobre las facturas de los domingos. Estoy investigando cómo quienes diseñan en freelance gestionan la administración. <b>No vendo nada</b>: ¿te vendrían bien 20 minutos? Elige hora aquí: <u>enlace</u>
          </div>
          <small style={{ color: MUTED }}>Sin envíos masivos. Un solo seguimiento a los 4 días.</small>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  13 · Fathom: grabar, resumir y pasar a la hoja
// ══════════════════════════════════════════════════════════
const TRANSCRIPT: [string, string, string][] = [
  ["00:12", "Tú", "¿Te importa que grabe la llamada? Solo la usaré yo y la borraré en 30 días."],
  ["00:18", "Laura", "Claro, sin problema."],
  ["04:51", "Tú", "¿Qué pasó la última vez que se te acumularon las facturas?"],
  ["05:02", "Laura", "Los domingos por la noche son para facturas. Unas seis horas a la semana."],
  ["09:40", "Laura", "Ya pago 45 € al mes de app y aun así lo hago yo."],
];

function Fathom({ t }: SceneProps) {
  const phase = t < 6000 ? 0 : t < 11000 ? 1 : 2;
  const row = inn(t, 16000, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      {phase === 0 && (
        <AppWindow x={40} y={30} w={1200} h={650} url="meet.google.com/abc-defg-hij" dark style={rise(inn(t, 0, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, background: "#202124", display: "flex" }}>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 16 }}>
              {[
                ["L", "Laura · diseñadora UX (ejemplo)", "#7b5cff"],
                ["Tú", "Tú", "#0f9d8a"],
              ].map(([a, k, c]) => (
                <div key={k} style={{ position: "relative", borderRadius: 12, background: "#3c4043", display: "grid", placeItems: "center" }}>
                  <span style={{ display: "grid", placeItems: "center", width: 110, height: 110, borderRadius: "50%", background: c, color: "#fff", fontSize: 36, fontWeight: 700 }}>{a}</span>
                  <small style={{ position: "absolute", left: 14, bottom: 12, color: "#fff", fontSize: 13 }}>{k}</small>
                </div>
              ))}
            </div>
            <aside style={{ width: 380, flex: "none", background: "#fff", padding: "16px 18px", display: "grid", alignContent: "start", gap: 10, fontSize: 13 }}>
              <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Glyph g="fathom" size={26} />
                <b>Fathom</b>
                <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 999, background: "#fde2df", color: BAD, fontWeight: 800, fontSize: 12 }}>● Grabando</span>
              </span>
              {TRANSCRIPT.slice(0, 4).map(([ts, who, txt], i) => (
                <div key={ts} style={{ display: "grid", gap: 2, opacity: inn(t, 600 + i * 1200, 400) }}>
                  <small style={{ color: MUTED }}>
                    <b style={{ color: who === "Tú" ? OK : VIOLET }}>{who}</b> · {ts}
                  </small>
                  <span style={{ lineHeight: 1.4 }}>{txt}</span>
                </div>
              ))}
            </aside>
          </div>
        </AppWindow>
      )}
      {phase === 1 && (
        <AppWindow x={40} y={30} w={1200} h={650} url="fathom.video/calls · Entrevista Laura" style={rise(inn(t, 6000, 400), 16)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", color: INK }}>
            <div style={{ width: 520, padding: 20, display: "grid", alignContent: "start", gap: 12 }}>
              <div style={{ height: 290, borderRadius: 12, background: "#202124", display: "grid", placeItems: "center", color: "#fff", fontSize: 40 }}>▶</div>
              <small style={{ color: MUTED }}>Entrevista · 19 min 42 s · 3 dic. 2026</small>
              <div style={{ display: "flex", gap: 6 }}>
                {["00:18 Consentimiento", "05:02 Dolor", "09:40 Gasto actual"].map((k) => (
                  <span key={k} style={{ padding: "4px 10px", borderRadius: 999, background: "#f3edff", color: FATHOM, fontSize: 12, fontWeight: 700 }}>
                    {k}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, padding: "20px 24px", borderLeft: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 10, fontSize: 14 }}>
              <div style={{ display: "flex", gap: 20, borderBottom: `1px solid ${LINE}` }}>
                <b style={{ padding: "6px 0", borderBottom: `3px solid ${FATHOM}`, color: FATHOM }}>Resumen</b>
                <span style={{ padding: "6px 0", color: MUTED }}>Transcripción</span>
                <span style={{ padding: "6px 0", color: MUTED }}>Ask Fathom</span>
              </div>
              <b>Puntos clave</b>
              {["Dedica unas 6 h/semana a facturas, emails y agenda.", "Paga 45 €/mes por una app de facturación y sigue haciéndolo ella.", "Le preocupa dar acceso a su correo a un tercero.", "Acepta una reserva fundadora si se puede reembolsar."].map((k, i) => (
                <span key={k} style={{ display: "flex", gap: 8, opacity: inn(t, 6600 + i * 700, 400) }}>
                  <i style={{ width: 6, height: 6, marginTop: 7, borderRadius: "50%", background: FATHOM, flex: "none" }} /> {k}
                </span>
              ))}
              <span style={{ marginTop: 10, justifySelf: "start", padding: "8px 14px", borderRadius: 8, border: `1px solid ${LINE}`, fontWeight: 600, background: t > 9800 ? "#f3edff" : "#fff" }}>⧉ Copiar transcripción</span>
            </div>
          </div>
        </AppWindow>
      )}
      {phase === 2 && (
        <>
          <AppWindow x={40} y={30} w={1200} h={330} url="chatgpt.com · Validación Delega" style={rise(inn(t, 11000, 400), 16)}>
            <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "18px 40px", display: "grid", alignContent: "start", gap: 12, fontSize: 13 }}>
              <UserMsg style={{ maxWidth: "88%" }}>
                <b>Prompt de síntesis</b> · «Devuélveme UNA fila con estas columnas, separadas por tabuladores…»
                <br />
                <span style={{ color: MUTED }}>TRANSCRIPCIÓN: [00:12] Tú: ¿Te importa que grabe la llamada?… [05:02] Laura: Los domingos por la noche son para facturas…</span>
              </UserMsg>
              {t > 13600 && (
                <div style={{ display: "flex", gap: 12, ...rise(inn(t, 13600, 400), 8) }}>
                  <Glyph g="chat" size={24} />
                  <pre style={{ margin: 0, flex: 1, padding: "10px 12px", borderRadius: 10, background: "#f7f7f8", fontFamily: MONO, fontSize: 12, whiteSpace: "pre-wrap" }}>
                    {typed("2026-12-03\tDiseñadora UX, Valencia\t6\t6\t5\tSí\t45\tApp de facturación + domingos\tLos domingos por la noche son para facturas.\tReserva", t, 13800, 70)}
                  </pre>
                </div>
              )}
            </div>
          </AppWindow>
          <AppWindow x={40} y={380} w={1200} h={300} url="docs.google.com/spreadsheets · Entrevistas" style={rise(row, 16)}>
            <Sheet
              cols={[30, 90, 170, 66, 78, 54, 76, 190, 230, 80, 50]}
              rows={[
                [H("#"), H("Fecha"), H("Perfil"), H("Clientes"), H("Horas/sem"), H("Dolor"), H("¿Paga ya?"), H("Cómo lo resuelve hoy"), H("Frase literal"), H("Señal"), H("Ptos")],
                row > 0.5
                  ? ["1", IN("2026-12-03"), IN("Diseñadora UX, Valencia"), IN("6", "c"), IN("6", "c"), IN("5", "c"), IN("Sí", "c"), IN("App de facturación + domingos"), IN("Los domingos por la noche son para…"), IN("Reserva"), F("5", "c")]
                  : ["1", "", "", "", "", "", "", "", "", "", ""],
                ["2", "", "", "", "", "", "", "", "", "", ""],
              ]}
              first={4}
              fx={["L5", "=IFERROR(VLOOKUP(K5,$O$5:$P$8,2,FALSE),0)"]}
              tabs={TABS.slice(1, 7)}
              tab="Entrevistas"
              rowH={32}
            />
          </AppWindow>
          <Keys t={t} at={16000} label="⌘ V" x={640} y={300} />
        </>
      )}
      <Turn t={t} at={20500} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  14 · Tally: la encuesta
// ══════════════════════════════════════════════════════════
function TallyShell({ children, tab = "Edit" }: { children: ReactNode; tab?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column", color: "#37352f", fontSize: 14 }}>
      <div style={{ height: 50, flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "0 18px", borderBottom: "1px solid #eee" }}>
        <Glyph g="tally" size={24} />
        <span style={{ color: MUTED }}>Espacio de trabajo › </span>
        <b>Tu administración como freelance</b>
        <span style={{ marginLeft: "auto", display: "flex", gap: 18, color: MUTED, fontSize: 13 }}>
          {["Edit", "Integrations", "Share", "Submissions"].map((k) => (
            <span key={k} style={{ color: k === tab ? INK : MUTED, fontWeight: k === tab ? 700 : 500 }}>
              {k}
            </span>
          ))}
        </span>
        <span style={{ padding: "7px 16px", borderRadius: 8, background: "#0070d7", color: "#fff", fontWeight: 700, fontSize: 13 }}>Publish</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function TQ({ n, q, type, opts, p, hl }: { n: number; q: string; type: string; opts: readonly string[]; p: number; hl?: boolean }) {
  if (p <= 0) return null;
  return (
    <div style={{ display: "grid", gap: 6, padding: "8px 12px", borderRadius: 10, background: hl ? "#f4f2ff" : "transparent", ...rise(p, 8) }}>
      <span style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
        <b style={{ fontSize: 15.5 }}>
          {n}. {q}
        </b>
        <small style={{ color: "#9b9a97", fontSize: 11 }}>{type}</small>
      </span>
      {opts.length > 0 ? (
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {opts.map((o) => (
            <span key={o} style={{ padding: "5px 12px", borderRadius: 8, border: "1px solid #e3e2e0", fontSize: 13 }}>
              {type === "Checkboxes" ? "☐ " : "○ "}
              {o}
            </span>
          ))}
        </div>
      ) : (
        <span style={{ height: 30, borderRadius: 8, border: "1px solid #e3e2e0", width: type === "Long answer" ? "80%" : "45%" }} />
      )}
    </div>
  );
}

const TALLY_TYPE: Record<string, string> = { "Opción múltiple": "Multiple choice", Casillas: "Checkboxes", "Texto largo": "Long answer", Email: "Email" };

function TallyEncuesta({ t }: SceneProps) {
  const slash = window_(t, 1400, 5600, 300);
  const slashSel = Math.min(5, Math.floor(prog(t, 2000, 5200) * 6));
  const qAt = [6000, 7000, 12000, 13400, 14800, 16200];
  const logic = window_(t, 7600, 11800, 400);
  const hidden = inn(t, 18600, 500);
  const preview = inn(t, 22500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={672} url="tally.so/forms/w4eXa9/edit" style={rise(inn(t, 0, 500), 20)}>
        <TallyShell>
          <div style={{ position: "absolute", left: 160, right: 160, top: 22, display: "grid", gap: 6 }}>
            <b style={{ fontSize: 30, letterSpacing: "-0.02em", color: "#37352f", marginBottom: 4 }}>Tu administración como freelance</b>
            {t < 6000 && (
              <span style={{ color: "#9b9a97", fontFamily: MONO }}>
                {typed("/", t, 1200, 4)}
                <Caret t={t} />
              </span>
            )}
            {ENCUESTA_EJEMPLO.slice(0, 6).map((e, i) => (
              <TQ key={e.q} n={i + 1} q={e.q} type={TALLY_TYPE[e.type]} opts={e.opts} p={inn(t, qAt[i], 400)} hl={(i === 0 && logic > 0) || (i === 5 && t > 16200 && t < 18000)} />
            ))}
            {hidden > 0 && (
              <div style={{ justifySelf: "start", display: "flex", gap: 10, alignItems: "center", padding: "10px 12px", borderRadius: 10, border: "1px dashed #b9b2ff", background: "#f8f7ff", ...rise(hidden, 8) }}>
                <small style={{ color: VIOLET, fontWeight: 800 }}>HIDDEN FIELDS</small>
                {["origen", "campana"].map((k, i) => (
                  <span key={k} style={{ padding: "4px 10px", borderRadius: 6, background: "#efedff", color: VIOLET, fontFamily: MONO, fontSize: 13, opacity: inn(t, 19400 + i * 600, 300) }}>
                    @{k}
                  </span>
                ))}
              </div>
            )}
          </div>
          {slash > 0 && (
            <div style={{ ...abs(170, 100, 300), zIndex: 10, borderRadius: 10, background: "#fff", boxShadow: "0 12px 34px rgba(0,0,0,.18)", padding: "8px 0", fontSize: 13.5, opacity: slash }}>
              <small style={{ display: "block", padding: "4px 14px", color: "#9b9a97" }}>Questions</small>
              {["Multiple choice", "Checkboxes", "Long answer", "Email", "Hidden fields", "Payment"].map((k, i) => (
                <span key={k} style={{ display: "block", padding: "7px 14px", background: i === slashSel ? "#f1f1ef" : "transparent" }}>
                  {k}
                </span>
              ))}
            </div>
          )}
          {logic > 0 && (
            <div style={{ ...abs(760, 120, 380), zIndex: 10, borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.18)", padding: "16px 18px", display: "grid", gap: 10, fontSize: 13.5, opacity: logic, transform: `translateX(${(1 - logic) * 20}px)` }}>
              <b>Conditional logic</b>
              <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f7f6f3" }}>
                <b>When</b> 1. ¿Trabajas en freelance…? <b>is</b> «No»
              </span>
              <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f7f6f3" }}>
                <b>Then</b> Jump to page → <b>Gracias</b>
              </span>
              <small style={{ color: MUTED }}>Quien no encaja no ensucia tus datos.</small>
            </div>
          )}
          {preview > 0 && (
            <div style={{ ...abs(560, 490, 450), zIndex: 10, borderRadius: 12, background: INK, color: "#fff", padding: "10px 16px", display: "grid", gap: 5, ...rise(preview, 14) }}>
              <small style={{ color: "#b9b2ff", fontWeight: 800, letterSpacing: "0.08em" }}>ENLACE CON ORIGEN</small>
              <span style={{ fontFamily: MONO, fontSize: 13 }}>
                tally.so/r/w4eXa9<b style={{ color: AMBER }}>?origen=dm&campana=validacion</b>
              </span>
              <small style={{ color: "#d4cffa" }}>→ cada respuesta llega con origen = dm</small>
            </div>
          )}
        </TallyShell>
      </AppWindow>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  15 · Tally: email, pago y Google Sheets
// ══════════════════════════════════════════════════════════
function TallyPago({ t }: SceneProps) {
  const integ = t > 15000;
  const pay = inn(t, 4500, 500);
  const stripe = t > 7400;
  const fee = inn(t, 10000, 600);
  const sheetRow = inn(t, 17600, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={672} url={integ ? "tally.so/forms/w4eXa9/integrations" : "tally.so/forms/w4eXa9/edit"} style={rise(inn(t, 0, 500), 20)}>
        <TallyShell tab={integ ? "Integrations" : "Edit"}>
          {!integ && (
            <div style={{ position: "absolute", left: 120, right: 480, top: 26, display: "grid", gap: 14 }}>
              <TQ n={7} q={ENCUESTA_EJEMPLO[6].q} type="Email · opcional" opts={[]} p={inn(t, 300, 400)} />
              <div style={{ height: 1, background: "#e3e2e0", margin: "6px 0", position: "relative", opacity: inn(t, 2400, 300) }}>
                <small style={{ position: "absolute", left: "50%", top: -9, transform: "translateX(-50%)", background: "#fff", padding: "0 10px", color: "#9b9a97" }}>Page break</small>
              </div>
              {pay > 0 && (
                <div style={{ display: "grid", gap: 10, padding: "16px 18px", borderRadius: 12, border: `2px solid ${VIOLET}`, ...rise(pay, 10) }}>
                  <b style={{ fontSize: 17 }}>Reserva tu plaza fundadora</b>
                  <span style={{ color: MUTED }}>29 € que se descuentan de tu primer mes, o te los devolvemos.</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 8, background: "#f7f6f3" }}>
                    <b>Payment</b>
                    <span style={{ fontFamily: MONO }}>29,00 EUR</span>
                    <span style={{ marginLeft: "auto", padding: "6px 12px", borderRadius: 6, background: stripe ? "#e7f6f3" : "#635bff", color: stripe ? "#0b7a6b" : "#fff", fontWeight: 700, fontSize: 13 }}>{stripe ? "✓ Stripe conectado" : "Connect with Stripe"}</span>
                  </div>
                </div>
              )}
            </div>
          )}
          {!integ && pay > 0 && (
            <div style={{ ...abs(760, 26, 380), display: "grid", gap: 12, padding: "18px 20px", borderRadius: 12, background: "#fbfbfa", border: "1px solid #eee", fontSize: 13.5, opacity: inn(t, 5400, 400) }}>
              <b>Payment settings</b>
              {[
                ["Amount", "29,00"],
                ["Currency", "EUR"],
                ["Product", "Reserva fundadora reembolsable"],
                ["Stripe account", stripe ? "delega-ejemplo · Live" : "—"],
              ].map(([k, v]) => (
                <span key={k} style={{ display: "grid", gap: 3 }}>
                  <small style={{ color: MUTED }}>{k}</small>
                  <span style={{ padding: "7px 10px", borderRadius: 6, border: "1px solid #e3e2e0", background: "#fff" }}>{v}</span>
                </span>
              ))}
            </div>
          )}
          {integ && (
            <div style={{ position: "absolute", left: 60, right: 60, top: 30, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {["Google Sheets", "Notion", "Airtable", "Webhooks", "Zapier", "Make"].map((k, i) => (
                <div key={k} style={{ borderRadius: 12, border: `1px solid ${i === 0 && t > 16200 ? SHEET : "#e3e2e0"}`, padding: "18px 18px", display: "flex", gap: 12, alignItems: "center", opacity: inn(t, 15000 + i * 120, 300) }}>
                  {i === 0 ? <Glyph g="sheet" size={32} /> : <i style={{ width: 32, height: 32, borderRadius: 8, background: "#f1f1ef" }} />}
                  <b>{k}</b>
                  <span style={{ marginLeft: "auto", padding: "5px 12px", borderRadius: 6, background: i === 0 && t > 16400 ? "#e6f4ea" : "#f1f1ef", color: i === 0 && t > 16400 ? SHEET : INK, fontWeight: 700, fontSize: 12.5 }}>{i === 0 && t > 16400 ? "✓ Connected" : "Connect"}</span>
                </div>
              ))}
            </div>
          )}
          {integ && sheetRow > 0 && (
            <div style={{ ...abs(60, 260, 1080, 170), borderRadius: 12, overflow: "hidden", border: "1px solid #e0e0e0", ...rise(sheetRow, 12) }}>
              <div style={{ position: "relative", height: "100%" }}>
                <Sheet
                  cols={[110, 140, 80, 170, 140, 150, 150]}
                  rows={[
                    [H("Submission ID"), H("Submitted at"), H("origen"), H("¿Trabajas en freelance…?"), H("Clientes"), H("Horas"), H("Precio razonable")],
                    ["w1a2b3", "2026-12-02 22:41", { v: "prueba", t: "hl" }, "Sí, a tiempo completo", "3–8", "4–8 h", "90–150 €"],
                  ]}
                  file="Tally · Tu administración como freelance"
                  rowH={26}
                />
              </div>
            </div>
          )}
        </TallyShell>
      </AppWindow>
      <Callout x={760} y={470} w={460} p={fee > 0 && t < 15000 ? fee : 0} tone="amber">
        <b style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "#a15c00" }}>COMISIONES</b>
        Plan gratuito de Tally: <b>5 %</b> por pago, además de la comisión de Stripe. Con Pro, sin el 5 %.
      </Callout>
      <Cursor
        t={t}
        path={[
          [6000, [700, 500]],
          [7000, [950, 338]],
          [8000, [950, 338]],
          [15400, [400, 300]],
          [16200, [520, 128]],
        ]}
        clicks={[7200, 16300]}
        hidden={t > 17200}
      />
      <Turn t={t} at={19500} min={8} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  16 · La landing de preventa y Netlify Drop
// ══════════════════════════════════════════════════════════
const HTML_LINES: { s: string; k?: "c" | "chg" | "id" }[] = [
  { s: '<section class="hero">' },
  { s: "  <!-- CAMBIA: a quién va dirigido -->", k: "c" },
  { s: '  <p class="kicker">Para quien diseña en freelance con 3 a 8 clientes</p>', k: "chg" },
  { s: "  <!-- CAMBIA: el titular habla del resultado del cliente -->", k: "c" },
  { s: "  <h1>Recupera tus domingos: nosotros llevamos facturas, emails y agenda</h1>", k: "chg" },
  { s: '  <a class="btn" href="#reserva">Quiero una plaza fundadora</a>' },
  { s: "</section>" },
  { s: '<section class="pains">' },
  { s: "  <!-- CAMBIA: frases literales de tus entrevistas -->", k: "c" },
  { s: "  <li>«Los domingos por la noche son para facturas.»</li>", k: "chg" },
  { s: "</section>" },
  { s: '<section id="reserva" class="form">' },
  { s: "  <!-- CAMBIA: pega aquí el ID de tu formulario de Tally -->", k: "c" },
  { s: '  <iframe data-tally-src="https://tally.so/embed/w4eXa9?…"', k: "id" },
  { s: '  <noscript><a href="https://tally.so/r/w4eXa9">…</a></noscript>', k: "id" },
  { s: "</section>" },
];

function Landing({ t }: SceneProps) {
  const drop = t > 14500;
  const drag = track(t, [
    [15200, 0],
    [17200, 1],
  ]);
  const deployed = inn(t, 18200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      {!drop && (
        <AppWindow x={40} y={30} w={1200} h={650} url="landing-preventa-delega / index.html" dark style={rise(inn(t, 0, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, background: "#1e1e1e", display: "flex" }}>
            <aside style={{ width: 220, flex: "none", background: "#252526", color: "#ccc", padding: "14px 16px", fontSize: 13, display: "grid", alignContent: "start", gap: 8, fontFamily: MONO }}>
              <small style={{ color: "#888" }}>EXPLORADOR</small>
              <span>▾ landing-preventa-delega</span>
              {["index.html", "styles.css", "script.js", "LEEME.txt"].map((f) => (
                <span key={f} style={{ paddingLeft: 16, color: f === "index.html" ? "#fff" : "#aaa", background: f === "index.html" ? "#37373d" : "transparent" }}>
                  {f}
                </span>
              ))}
            </aside>
            <div style={{ flex: 1, padding: "16px 0", fontFamily: MONO, fontSize: 14, lineHeight: "30px" }}>
              {HTML_LINES.map((l, i) => {
                const hl = (l.k === "chg" && t > 4500 && t < 10000) || (l.k === "id" && t > 10000);
                const id = l.k === "id";
                const txt = id && t < 11000 ? l.s.replace("w4eXa9", "TU_ID_DE_TALLY") : l.s;
                return (
                  <div key={i} style={{ display: "flex", background: hl ? "rgba(255,181,71,.14)" : "transparent", opacity: inn(t, 200 + i * 80, 300) }}>
                    <span style={{ width: 50, textAlign: "right", paddingRight: 16, color: "#6e7681" }}>{40 + i}</span>
                    <span style={{ color: l.k === "c" ? "#6a9955" : hl ? "#ffd38a" : "#d4d4d4", whiteSpace: "pre" }}>{txt}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </AppWindow>
      )}
      {!drop && <Keys t={t} at={10600} label="⌘ ⇧ H" x={640} y={620} />}
      {!drop && (
        <Toast t={t} at={11200} until={14300} x={860} y={600} tone="ok">
          2 sustituciones: TU_ID_DE_TALLY → w4eXa9
        </Toast>
      )}
      {drop && (
        <AppWindow x={40} y={30} w={760} h={650} url="app.netlify.com/drop" style={rise(inn(t, 14500, 400), 16)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "34px 40px", display: "grid", alignContent: "start", gap: 18, color: INK }}>
            <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Glyph g="netlify" size={34} />
              <b style={{ fontSize: 22 }}>Deploy manually</b>
            </span>
            {deployed <= 0 ? (
              <div style={{ height: 330, borderRadius: 14, border: `3px dashed ${drag > 0.9 ? NETLIFY : "#c9d1d9"}`, background: drag > 0.9 ? "#e6fafa" : "#f8fafb", display: "grid", placeItems: "center", textAlign: "center", color: MUTED, fontSize: 16 }}>
                <span>
                  Arrastra y suelta aquí la carpeta de tu web
                  <br />
                  <small>o busca la carpeta en tu ordenador</small>
                </span>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 14, ...rise(deployed, 12) }}>
                <span style={{ padding: "8px 14px", borderRadius: 999, background: "#e6f4ea", color: SHEET, fontWeight: 800, justifySelf: "start" }}>✓ Published</span>
                <b style={{ fontSize: 24, fontFamily: MONO, color: NETLIFY }}>delega-preventa.netlify.app</b>
                <small style={{ color: MUTED }}>Dirección de ejemplo. Ajustes del sitio → Cambiar nombre del sitio para elegir la tuya.</small>
                <span style={{ fontFamily: MONO, fontSize: 13, padding: "10px 12px", borderRadius: 8, background: "#f6f8fa" }}>…/?utm_source=prueba → origen = prueba ✓</span>
              </div>
            )}
          </div>
        </AppWindow>
      )}
      {drop && deployed <= 0 && (
        <div style={{ ...abs(900 - drag * 560, 520 - drag * 250), zIndex: 30, display: "flex", gap: 10, alignItems: "center", padding: "12px 16px", borderRadius: 12, background: "#fff", boxShadow: "0 18px 40px rgba(0,0,0,.35)", fontWeight: 700 }}>
          <span style={{ fontSize: 26 }}>🗀</span> landing-preventa-delega
        </div>
      )}
      {drop && (
        <div style={{ ...abs(840, 96, 380, 584), borderRadius: 34, background: "#111", padding: 12, boxShadow: "0 30px 70px rgba(0,0,0,.5)", opacity: inn(t, 18800, 600) }}>
          <div style={{ height: "100%", borderRadius: 24, background: "#fff", overflow: "hidden", padding: "22px 20px", display: "grid", alignContent: "start", gap: 12, color: INK }}>
            <b style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <i style={{ width: 12, height: 12, borderRadius: "50%", background: VIOLET }} /> Delega
            </b>
            <small style={{ color: VIOLET, fontWeight: 700 }}>Para quien diseña en freelance con 3 a 8 clientes</small>
            <b style={{ fontSize: 25, lineHeight: 1.12, letterSpacing: "-0.02em" }}>Recupera tus domingos: nosotros llevamos facturas, emails y agenda</b>
            <span style={{ justifySelf: "start", padding: "10px 16px", borderRadius: 999, background: VIOLET, color: "#fff", fontWeight: 700, fontSize: 14 }}>Quiero una plaza fundadora</span>
            <small style={{ color: MUTED }}>5 plazas · reserva de 29 € reembolsable</small>
            <span style={{ padding: "12px 14px", borderRadius: 12, background: "#f4f3fb" }}>«Los domingos por la noche son para facturas.»</span>
            <div style={{ borderRadius: 12, border: `2px solid ${VIOLET}`, padding: "12px 14px" }}>
              <b style={{ fontSize: 26 }}>190 €</b>/mes
            </div>
          </div>
        </div>
      )}
      <Turn t={t} at={20500} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  17 · Difusión con UTM y RGPD
// ══════════════════════════════════════════════════════════
function Difusion({ t }: SceneProps) {
  const links = [
    { o: "dm", at: 4000, n: 8, e: 4 },
    { o: "reddit", at: 5200, n: 7, e: 1 },
    { o: "linkedin", at: 6400, n: 15, e: 5 },
    { o: "slack-diseno", at: 7600, n: 12, e: 4 },
  ];
  const table = inn(t, 9000, 600);
  const rules = inn(t, 13000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...abs(60, 34), ...rise(inn(t, 0)) }}>
        <Kicker>Un enlace por canal</Kicker>
        <b style={{ fontSize: 32, letterSpacing: "-0.03em", color: INK }}>Difusión medible</b>
      </div>
      <div style={{ ...abs(60, 120, 560), display: "grid", gap: 12 }}>
        {links.map((l) => (
          <div key={l.o} style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", fontFamily: MONO, fontSize: 14, ...rise(inn(t, l.at, 500), 12) }}>
            delega-preventa.netlify.app/<b style={{ color: VIOLET }}>?utm_source={l.o}</b>
          </div>
        ))}
      </div>
      <svg style={{ ...abs(620, 200, 90, 160) }} viewBox="0 0 90 160" aria-hidden>
        <path d="M5 80h70M60 64l16 16-16 16" stroke={VIOLET} strokeWidth="4" fill="none" opacity={inn(t, 9000, 400)} />
      </svg>
      {table > 0 && (
        <div style={{ ...abs(720, 110, 500), borderRadius: 18, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.15)", overflow: "hidden", ...rise(table, 16) }}>
          <div style={{ padding: "12px 16px", display: "flex", gap: 10, alignItems: "center", borderBottom: `1px solid ${LINE}` }}>
            <Glyph g="sheet" size={24} />
            <b>Encuesta · origen (campo oculto)</b>
          </div>
          {[["origen", "Respuestas", "Emails", "% email"], ...links.map((l) => [l.o, String(l.n), String(l.e), `${Math.round((l.e / l.n) * 1000) / 10} %`.replace(".", ",")])].map((r, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", fontSize: 14, background: i === 0 ? VIOLET : i === 1 ? "#f4f2ff" : "#fff", color: i === 0 ? "#fff" : INK, fontWeight: i === 0 ? 700 : 500, opacity: i === 0 ? 1 : inn(t, 9400 + i * 300, 300) }}>
              {r.map((c, k) => (
                <span key={k} style={{ padding: "9px 14px", textAlign: k ? "right" : "left", fontFamily: k === 0 && i > 0 ? MONO : undefined }}>
                  {c}
                </span>
              ))}
            </div>
          ))}
          <small style={{ display: "block", padding: "10px 16px", color: MUTED }}>Ejemplo: el mensaje uno a uno convierte mejor que el post en Reddit.</small>
        </div>
      )}
      {rules > 0 && (
        <div style={{ ...abs(60, 470, 1160, 200), display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, ...rise(rules, 16) }}>
          {[
            ["20 mensajes uno a uno", "A personas que encajan y no te conocen. Escritos a mano, con su nombre.", OK, 13000],
            ["Normas de cada comunidad", "Léelas antes. Si no permiten encuestas, pregunta por experiencias sin enlace.", OK, 14600],
            ["Nada de envíos masivos", "Ni listas compradas ni scraping: además de spam, incumple el RGPD.", BAD, 17500],
          ].map(([k, s, c, at]) => (
            <div key={k as string} style={{ borderRadius: 16, background: "#fff", padding: "16px 18px", borderTop: `5px solid ${c}`, boxShadow: "0 12px 30px rgba(41,29,112,.1)", display: "grid", gap: 6, opacity: inn(t, at as number, 400) }}>
              <b style={{ fontSize: 17 }}>{k}</b>
              <span style={{ color: MUTED, fontSize: 14, lineHeight: 1.4 }}>{s}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  18 · Errores típicos
// ══════════════════════════════════════════════════════════
function Errores({ t }: SceneProps) {
  const errs = [
    { n: "01", bad: "«¿Lo comprarías?»", fix: "«¿Cuánto pagas hoy por resolverlo?»", why: "El futuro es gratis: casi todo el mundo dice que sí.", at: 3500 },
    { n: "02", bad: "Contar las respuestas de tu entorno", fix: "Enlace propio ?utm_source=entorno y sepáralas", why: "Te quieren, pero no son tu cliente.", at: 8500 },
    { n: "03", bad: "Mirar los datos sin umbrales", fix: "Siete umbrales en el Dashboard, hoy", why: "Con los datos delante, todo parece buena señal.", at: 14000 },
    { n: "04", bad: "Leer los rangos del Planificador como cifras exactas", fix: "Compara términos, tendencia y puja", why: "Sin gasto activo, Google da rangos amplios.", at: 19000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40 }}>
        Cuatro errores, <em>cuatro arreglos</em>
      </h2>
      {errs.map((e, i) => {
        const p = inn(t, e.at, 600);
        const fx = inn(t, e.at + 1600, 500);
        return (
          <div key={e.n} style={{ ...abs(60 + (i % 2) * 590, 130 + Math.floor(i / 2) * 290, 570, 268), borderRadius: 22, background: "#fff", color: INK, padding: "20px 24px", display: "grid", alignContent: "start", gap: 10, ...rise(p, 24) }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: VIOLET }}>{e.n}</span>
            <span style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 14px", borderRadius: 12, background: "#fdecea" }}>
              <b style={{ color: BAD, fontSize: 18 }}>✕</b>
              <b style={{ fontSize: 17, color: "#7a1d16", textDecoration: fx > 0.5 ? "line-through" : "none" }}>{e.bad}</b>
            </span>
            <span style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 14px", borderRadius: 12, background: "#e7f6f3", opacity: fx, transform: `translateY(${(1 - fx) * 8}px)` }}>
              <b style={{ color: OK, fontSize: 18 }}>✓</b>
              <b style={{ fontSize: 17, color: "#0b6b5d" }}>{e.fix}</b>
            </span>
            <small style={{ color: MUTED, fontSize: 14, opacity: fx }}>{e.why}</small>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  19 · La escalera de señales
// ══════════════════════════════════════════════════════════
function Senales({ t }: SceneProps) {
  const steps = [
    { k: "«Me encanta la idea»", s: "Opinión gratis", pts: 0, at: 3500 },
    { k: "Responde la encuesta", s: "2 minutos", pts: 0, at: 4800 },
    { k: "Deja su email", s: "Acepta que le escribas", pts: 1, at: 7500 },
    { k: "Acepta una llamada", s: "Su tiempo", pts: 2, at: 9000 },
    { k: "Te presenta a alguien", s: "Su reputación", pts: 2, at: 10200 },
    { k: "Paga una reserva", s: "Su dinero", pts: 5, at: 11500 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40 }}>
        La escalera de <em>señales</em>
      </h2>
      {steps.map((s, i) => {
        const p = inn(t, s.at, 600);
        const top = i === steps.length - 1;
        return (
          <div key={s.k} style={{ ...abs(70 + i * 190, 520 - i * 64, 178, 120 + i * 64), borderRadius: "18px 18px 0 0", background: top ? "linear-gradient(180deg, #8d7dff, #5b4bf5)" : "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.18)", padding: "16px 14px", color: "#fff", display: "grid", alignContent: "start", gap: 6, ...rise(p, 30) }}>
            <b style={{ fontSize: 34, letterSpacing: "-0.03em", color: top ? "#fff" : s.pts ? "#ffd38a" : "#8a86a5" }}>
              {s.pts} <small style={{ fontSize: 14 }}>pts</small>
            </b>
            <b style={{ fontSize: 16, lineHeight: 1.25 }}>{s.k}</b>
            <small style={{ color: "#d4cffa", fontSize: 13 }}>{s.s}</small>
          </div>
        );
      })}
      <div style={{ ...abs(70, 650, 1140), textAlign: "center", color: "#d4cffa", fontSize: 16, opacity: inn(t, 16000, 500) }}>Columna «Puntos» de la pestaña Entrevistas: =IFERROR(VLOOKUP(K5,$O$5:$P$8,2,FALSE),0)</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  20 · Dashboard
// ══════════════════════════════════════════════════════════
function Dashboard({ t }: SceneProps) {
  const at = [5500, 5900, 6300, 11000, 11400, 11800, 12200];
  const typing = t > 21000;
  const rows: Cell[][] = [[H("Criterio"), H("Umbral"), H("Resultado"), H("¿Cumple?"), H("De dónde sale")]];
  const src = ["Encuesta", "Encuesta", "Encuesta", "Entrevistas", "Preventa", "Preventa", "Economía"];
  DASH.forEach((d, i) => {
    const u = typing && i === 0 ? { v: typed("30", t, 21800, 4) || " ", t: "hl" as Tone, a: "r" as const } : IN(d.u, "r");
    rows.push([d.k, u, t > at[i] ? { v: d.v, t: "b", a: "r" } : "", t > 16500 + i * 200 ? { v: "Sí", t: "ok", a: "c" } : "", { v: src[i], t: "dim" }]);
  });
  rows.push(["", "", "", "", ""]);
  rows.push([{ v: "Preventa (entrada)", t: "b" }, "", "", "", ""]);
  rows.push(["Visitas a la landing", IN("380", "r"), "", "", ""]);
  rows.push(["Emails en la lista", IN("31", "r"), "", "", ""]);
  rows.push(["Reservas pagadas (29 €)", IN("4", "r"), "", "", ""]);
  rows.push(["", "", "", "", ""]);
  rows.push([{ v: "Criterios cumplidos", t: "b" }, "", t > 18000 ? F("7") : "", t > 18000 ? { v: "de 7", t: "b" } : "", ""]);
  rows.push([{ v: "VEREDICTO", t: "b" }, "", t > 18400 ? { v: "SEGUIR", t: "ok", a: "c" } : "", "", ""]);
  const fx: [string, string] = t < 16500 ? ["C6", "=Encuesta!C11"] : t < 21000 ? ["C19", '=IF(AND(C18>=6,D10="Sí"),"SEGUIR",IF(C18>=4,"AJUSTAR","DESCARTAR O CAMBIAR DE CLIENTE"))'] : ["B5", "30"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={860} h={660} url="docs.google.com/spreadsheets · Dashboard" style={rise(inn(t, 0, 500), 20)}>
        <Sheet cols={[260, 100, 110, 100, 130]} rows={rows} first={4} fx={fx} tabs={TABS.slice(0, 7)} tab="Dashboard" rowH={30} font={13} />
      </AppWindow>
      <Example x={44} y={4} t={t} />
      <div style={{ ...abs(930, 96, 310), display: "grid", gap: 12 }}>
        {[
          ["Encuesta · día 7", "42 respuestas", "74 % pierde más de 4 h", 5500],
          ["Entrevistas", "12 entrevistas", "67 % dolor 4–5 · 24 pts de compromiso", 11000],
          ["Preventa", "4 reservas × 29 €", "380 visitas · 31 emails · 8,2 %", 11600],
          ["Economía", "LTV/CAC 6,4", "CAC 165 € · margen 64 €/mes", 12200],
        ].map(([k, v, s, a]) => (
          <div key={k as string} style={{ borderRadius: 16, background: "#fff", padding: "12px 16px", boxShadow: "0 10px 26px rgba(41,29,112,.1)", ...rise(inn(t, a as number, 500), 12) }}>
            <Kicker>{k}</Kicker>
            <b style={{ fontSize: 20 }}>{v}</b>
            <div style={{ color: MUTED, fontSize: 13 }}>{s}</div>
          </div>
        ))}
        {t > 18400 && (
          <div style={{ borderRadius: 16, background: OK, color: "#fff", padding: "14px 18px", ...pop(inn(t, 18400, 500)) }}>
            <small style={{ fontWeight: 800, letterSpacing: "0.1em", fontSize: 11 }}>VEREDICTO · 7 DE 7</small>
            <b style={{ display: "block", fontSize: 26 }}>Seguir</b>
          </div>
        )}
      </div>
      <Spot t={t} at={21000} until={27800} x={40 + 34 + 260} y={30 + 40 + 44 + 28 + 20 + 30} w={100} h={30 * 7} r={4} />
      <Turn t={t} at={21000} min={3} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  21 · El veredicto con matices
// ══════════════════════════════════════════════════════════
function Veredicto({ t }: SceneProps) {
  const bars = [
    { k: "Nada", n: 7 },
    { k: "Hasta 90 €", n: 11 },
    { k: "90–150 €", n: 14 },
    { k: "150–250 €", n: 8 },
    { k: "Más de 250 €", n: 2 },
  ];
  const grow = ease.out(prog(t, 3500, 6000));
  const alert = inn(t, 6500, 500);
  const plans = inn(t, 9500, 600);
  const entry = inn(t, 14000, 600);
  const devil = inn(t, 18000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...abs(60, 30, 600, 520), borderRadius: 22, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.12)", padding: "22px 26px", ...rise(inn(t, 0, 500), 16) }}>
        <Kicker>Encuesta · pregunta 6 · 42 respuestas</Kicker>
        <b style={{ fontSize: 20, display: "block", margin: "4px 0 18px" }}>¿Qué precio te parecería razonable por 10 h al mes?</b>
        <div style={{ display: "grid", gap: 14 }}>
          {bars.map((b, i) => (
            <div key={b.k} style={{ display: "grid", gridTemplateColumns: "120px 1fr 40px", gap: 12, alignItems: "center", fontSize: 15 }}>
              <span>{b.k}</span>
              <span style={{ height: 30, borderRadius: 8, background: "#f1effc" }}>
                <span style={{ display: "block", height: 30, borderRadius: 8, width: `${(b.n / 14) * 100 * grow}%`, background: i === 2 ? VIOLET : i >= 3 ? "#b9b2ff" : "#d9d4fb" }} />
              </span>
              <b style={{ textAlign: "right" }}>{b.n}</b>
            </div>
          ))}
        </div>
        {alert > 0 && (
          <div style={{ marginTop: 22, padding: "14px 16px", borderRadius: 14, background: "#fff6e5", boxShadow: `inset 0 0 0 2px ${AMBER}`, fontSize: 15, lineHeight: 1.4, ...rise(alert, 10) }}>
            <b style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "#a15c00" }}>ALERTA DE PRECIO (Dashboard!C22)</b>
            Solo el <b>23,8 %</b> acepta 150 € o más. Lo más marcado: <b>90–150 €</b>.
          </div>
        )}
      </div>
      <div style={{ ...abs(690, 30, 550), display: "grid", gap: 14 }}>
        {plans > 0 && (
          <div style={{ borderRadius: 20, background: INK, color: "#fff", padding: "20px 22px", display: "grid", gap: 6, ...rise(plans, 16) }}>
            <Kicker color="#b9b2ff">Siguiente paso 1 · 30 días</Kicker>
            <b style={{ fontSize: 22 }}>Piloto de pago con las 4 reservas</b>
            <span style={{ color: "#d4cffa" }}>Plan completo · 190 €/mes · 10 h · mide horas reales por cliente y baja mensual</span>
          </div>
        )}
        {entry > 0 && (
          <div style={{ borderRadius: 20, background: "#fff", padding: "20px 22px", display: "grid", gap: 6, boxShadow: `inset 0 0 0 2px ${VIOLET}`, ...rise(entry, 16) }}>
            <Kicker>Siguiente paso 2 · 7 días</Kicker>
            <b style={{ fontSize: 22 }}>Probar un plan de entrada</b>
            <span style={{ color: MUTED }}>149 €/mes · 5 h · misma landing, segundo precio, mismo umbral de 3 reservas</span>
          </div>
        )}
        {devil > 0 && (
          <div style={{ borderRadius: 20, background: "#fff", padding: "18px 22px", display: "flex", gap: 14, alignItems: "center", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(devil, 16) }}>
            <Glyph g="chat" size={40} />
            <span style={{ display: "grid", gap: 3 }}>
              <b style={{ fontSize: 17 }}>Prompt n.º 6 · abogado del diablo</b>
              <small style={{ color: MUTED, fontSize: 13.5 }}>«¿Qué sesgos pueden estar inflando estos números? No me des la razón: busca el agujero.»</small>
            </span>
          </div>
        )}
      </div>
      <Example x={690} y={660} t={t} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  22 · Cierre
// ══════════════════════════════════════════════════════════
function Cierre({ t }: SceneProps) {
  const files = [
    ["XLSX", "Cuadro de mando", "9 pestañas con fórmulas"],
    ["DOCX", "Guion de entrevista", "20 min + consentimiento"],
    ["PDF", "Lienzo y experimentos", "3 páginas para imprimir"],
    ["ZIP", "Landing de preventa", "Tally + UTM, a Netlify"],
    ["MD", "Prompts", "7 prompts de validación"],
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14000, 14800);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {files.map(([ext, k, s], i) => (
          <div key={k} style={{ ...abs(70 + i * 232, 190, 214, 220), borderRadius: 20, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", padding: "20px 18px", display: "grid", alignContent: "start", gap: 8, ...pop(inn(t, 5000 + i * 300, 500)) }}>
            <span style={{ justifySelf: "start", padding: "5px 10px", borderRadius: 8, background: "#fff", color: VIOLET, fontWeight: 800, fontSize: 13 }}>{ext}</span>
            <b style={{ fontSize: 20, lineHeight: 1.2 }}>{k}</b>
            <small style={{ color: "#d4cffa", fontSize: 14, lineHeight: 1.35 }}>{s}</small>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 10000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Construye tu landing page en 45 minutos →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 14600 + i * 600, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16400, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  stack: Stack,
  comparativa: Comparativa,
  cuentas: Cuentas,
  hipotesis: Hipotesis,
  "chatgpt-proyecto": ChatgptProyecto,
  "hoja-supuestos": HojaSupuestos,
  "keyword-planner": KeywordPlanner,
  "hoja-demanda": HojaDemanda,
  escucha: Escucha,
  "entrevista-guion": EntrevistaGuion,
  fathom: Fathom,
  "tally-encuesta": TallyEncuesta,
  "tally-pago": TallyPago,
  landing: Landing,
  difusion: Difusion,
  errores: Errores,
  senales: Senales,
  dashboard: Dashboard,
  veredicto: Veredicto,
  cierre: Cierre,
};
