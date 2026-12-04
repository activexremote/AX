"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import { PITCH_EXAMPLE, QUESTIONS, VOICE_PROMPT } from "@/lib/challenges/videos/ingles-entrevistas";

// ══════════════════════════════════════════════════════════
//  Challenge 35 · Entrevista en inglés sin bloquearte
//  Versión PRO · 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/ingles-entrevistas.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso inventado: Dani Ortega, product manager en Cobalto Pagos (ficticia),
//  prepara su entrevista con Quillfern (fintech ficticia de Dublín). Mismos
//  datos que la hoja del kit (scripts/challenges/ingles-entrevistas/build.py).
// ══════════════════════════════════════════════════════════

const GPT = "#10a37f";
const ELSA = "#2f80ed";
const SPEAK = "#ff6b2c";
const XL = "#107c41";
const LIME = "#65a30d";
const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";
const WARN = "#e08a00";
const INPUT_BG = "#fff4dc";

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

/** Un número que cuenta de `from` a `to` entre `a` y `b`. */
function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

function mmss(s: number): string {
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

// Los cinco bloques del pitch, con el trozo del ejemplo que les toca.
const PITCH_WORDS = PITCH_EXAMPLE.split(/\s+/);
const BLOCKS = [
  { k: "Presente", s: 10, c: "#7c3aed", from: 0, txt: "I'm a product manager with six years in fintech…" },
  { k: "Prueba 1", s: 15, c: ELSA, from: 18, txt: "…conversion went up eighteen percent." },
  { k: "Prueba 2", s: 15, c: OK, from: 54, txt: "…launched our product in Portugal and Mexico…" },
  { k: "Por qué aquí", s: 15, c: WARN, from: 79, txt: "…that's exactly what I saw in Quillfern's handbook…" },
  { k: "Puente", s: 5, c: BAD, from: 110, txt: "So I'd love to understand what success looks like…" },
];
function blockOf(i: number): number {
  let b = 0;
  BLOCKS.forEach((x, j) => {
    if (i >= x.from) b = j;
  });
  return b;
}

// ── Iconos de trazo propio (no son logotipos) ─────────────
type GlyphKind = "chatgpt" | "claude" | "gemini" | "elsa" | "boldvoice" | "youglish" | "speak" | "praktika" | "cambridge" | "sheets" | "mic" | "calendar" | "doc";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#d97757" strokeWidth="3" strokeLinecap="round" />);
    case "gemini":
      return tile("#eef3ff", <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />);
    case "elsa":
      return tile(
        "#e8f1fd",
        <>
          <path d="M10 22c3-8 6-8 8 0s5 8 8 0 5-6 6-2" stroke={ELSA} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="12" cy="13" r="3" fill={ELSA} />
        </>,
      );
    case "boldvoice":
      return tile(
        "#1b1b3a",
        <>
          <rect x="16" y="8" width="8" height="15" rx="4" fill="#fff" />
          <path d="M11 19a9 9 0 0 0 18 0M20 28v5" stroke="#9b8cff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>,
      );
    case "youglish":
      return tile(
        "#fdecea",
        <>
          <rect x="7" y="11" width="26" height="18" rx="5" fill="#e4462f" />
          <path d="M17 15.5v9l8-4.5z" fill="#fff" />
        </>,
      );
    case "speak":
      return tile(
        "#fff1e8",
        <>
          <circle cx="20" cy="19" r="11" fill={SPEAK} />
          <path d="M15 17h10M15 21h6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 28l-2 5 6-3" fill={SPEAK} />
        </>,
      );
    case "praktika":
      return tile(
        "#f1ecff",
        <>
          <circle cx="20" cy="16" r="6" fill="#7c4dff" />
          <path d="M10 32c1.6-6 5.4-9 10-9s8.4 3 10 9" fill="#7c4dff" opacity=".6" />
        </>,
      );
    case "cambridge":
      return tile(
        "#e9eef6",
        <>
          <path d="M10 10h9a3 3 0 0 1 3 3v18a3 3 0 0 0-3-3h-9zM30 10h-6a2 2 0 0 0-2 2v19a3 3 0 0 1 3-3h5z" fill="#1d3a6e" />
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
    case "mic":
      return tile(
        "#fdf2e9",
        <>
          <rect x="15" y="7" width="10" height="17" rx="5" fill="#e4462f" />
          <path d="M11 19a9 9 0 0 0 18 0M20 28v5M15 33h10" stroke="#e4462f" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "calendar":
      return tile(
        "#e8f1ff",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#1a73e8" strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#1a73e8" strokeWidth="2.6" strokeLinecap="round" />
          <text x="20" y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1a73e8">14</text>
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

// ── ChatGPT ──────────────────────────────────────────────
function ChatShell({ input, children, focus, project, voice }: { input: ReactNode; children: ReactNode; focus?: boolean; project?: string; voice?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0d0d0d", fontSize: 14 }}>
      <aside style={{ width: 220, background: "#f9f9f9", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ padding: "8px 10px", borderRadius: 8, fontWeight: 600 }}>✎ Nuevo chat</span>
        <span style={{ padding: "6px 10px", color: "#555" }}>⌕ Buscar chats</span>
        <small style={{ color: "#8e8e8e", marginTop: 8 }}>Proyectos</small>
        <span style={{ padding: "7px 10px", borderRadius: 8, fontWeight: 600 }}>＋ Nuevo proyecto</span>
        {project && (
          <span style={{ padding: "7px 10px", borderRadius: 8, background: "#ececec", fontWeight: 600, display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ color: LIME }}>▣</span> {project}
          </span>
        )}
        <small style={{ color: "#8e8e8e", marginTop: 8 }}>Chats</small>
        {[78, 62, 70, 55].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e5e5e5", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 20px", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
          ChatGPT <span style={{ color: "#8e8e8e", fontWeight: 500 }}>›</span> {project ? <span style={{ fontWeight: 600 }}>{project}</span> : null}
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 44px", display: "grid", alignContent: "start", gap: 10 }}>{children}</div>
        <div style={{ margin: "0 44px 16px", padding: "11px 14px 11px 18px", borderRadius: 24, border: `1px solid ${focus ? "#bdbdbd" : "#e5e5e5"}`, boxShadow: "0 2px 10px rgba(0,0,0,.05)", minHeight: 48, fontSize: 13, color: "#555", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ flex: 1, minWidth: 0, overflow: "hidden", maxHeight: 64 }}>{input}</span>
          <span style={{ color: "#8e8e8e", fontSize: 16 }}>🎙</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, background: voice ? "#0d0d0d" : "#f1f1f1", color: voice ? "#fff" : "#0d0d0d", fontWeight: 700, fontSize: 12, boxShadow: voice ? `0 0 0 4px ${GPT}55` : undefined }}>
            <Bars n={4} t={0} h={12} color={voice ? "#fff" : "#0d0d0d"} /> Voz
          </span>
        </div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 18, background: "#f1f1f1", fontSize: 13, lineHeight: 1.45, ...style }}>{children}</div>;
}

/** Barras de audio que se mueven con el tiempo del vídeo. */
function Bars({ n = 5, t, h = 20, color = "#fff", live }: { n?: number; t: number; h?: number; color?: string; live?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 2, height: h }}>
      {Array.from({ length: n }, (_, i) => {
        const v = live ? 0.3 + 0.7 * Math.abs(Math.sin(t / 140 + i * 1.3)) : [0.5, 0.9, 0.6, 1, 0.7][i % 5];
        return <i key={i} style={{ display: "block", width: Math.max(2, h / 6), height: Math.round(h * v), borderRadius: 2, background: color }} />;
      })}
    </span>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
function SheetShell({ tabs, active, cell, formula, children }: { tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>rutina-speaking-14-dias.xlsx</b>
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
        {tabs.map((x) => (
          <span key={x} style={{ padding: "0 14px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}
const TABS = ["Instrucciones", "Rutina", "Preguntas", "Errores", "Panel"];

// Los 14 días de ejemplo de Dani: los mismos que la pestaña Rutina del kit.
const DAYS = [
  { d: 0, f: 9, e: 6, fl: 2, s: 74 },
  { d: 1, f: 8, e: 5, fl: 2, s: 71 },
  { d: 2, f: 8, e: 5, fl: 2, s: 69 },
  { d: 3, f: 7, e: 4, fl: 3, s: 66 },
  { d: 4, f: 6, e: 4, fl: 3, s: 65 },
  { d: 5, f: 6, e: 3, fl: 3, s: 63 },
  { d: 6, f: 5, e: 3, fl: 3, s: 62 },
  { d: 7, f: 5, e: 3, fl: 3, s: 61 },
  { d: 8, f: 4, e: 3, fl: 3, s: 61 },
  { d: 9, f: 4, e: 2, fl: 4, s: 60 },
  { d: 10, f: 3, e: 2, fl: 4, s: 60 },
  { d: 11, f: 3, e: 2, fl: 4, s: 59 },
  { d: 12, f: 3, e: 2, fl: 4, s: 59 },
  { d: 13, f: 2, e: 1, fl: 4, s: 58 },
  { d: 14, f: 2, e: 1, fl: 4, s: 58 },
];

// ── Videollamada ─────────────────────────────────────────
function CallShell({ children, t, speaking }: { children?: ReactNode; t: number; speaking: "her" | "me" | "none" }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#1c1c24", color: "#fff", fontSize: 13 }}>
      <div style={{ position: "absolute", left: 24, top: 20, right: 24, display: "flex", justifyContent: "space-between", opacity: 0.8 }}>
        <span>Quillfern · Senior PM · First interview</span>
        <span>● REC no · 00:{String(12 + Math.floor(t / 1000)).padStart(2, "0")}</span>
      </div>
      {[
        { p: MAYA, name: "Maya K. · Head of Product", x: 24, on: speaking === "her" },
        { p: DANI, name: "Dani Ortega (tú)", x: 556, on: speaking === "me" },
      ].map((v) => (
        <div key={v.name} style={{ position: "absolute", left: v.x, top: 56, width: 500, height: 300, borderRadius: 16, background: "#2b2b36", border: `3px solid ${v.on ? LIME : "transparent"}`, display: "grid", placeItems: "center" }}>
          <Avatar p={v.p} size={96} />
          <span style={{ position: "absolute", left: 14, bottom: 12, padding: "3px 10px", borderRadius: 8, background: "rgba(0,0,0,.5)", display: "flex", gap: 8, alignItems: "center" }}>
            {v.on && <Bars n={4} t={t} h={12} live color={LIME} />} {v.name}
          </span>
        </div>
      ))}
      {children}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Entrevista en inglés sin bloquearte" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 260, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const secs = Math.min(58, (t / 4800) * 58);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 36, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", background: LIME, color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
          <b>Pitch · Tell me about yourself</b>
          <span style={{ marginLeft: "auto", fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 800, fontSize: 18 }}>{mmss(secs)}</span>
        </div>
        <div style={{ padding: "12px 18px", fontSize: 13.5, lineHeight: 1.5 }}>
          {PITCH_WORDS.slice(0, 44).map((w, i) => (
            <span key={i} style={{ color: BLOCKS[blockOf(i)].c, opacity: i < (secs / 58) * 130 ? 1 : 0.25 }}>
              {w}{" "}
            </span>
          ))}
          …
        </div>
        <div style={{ position: "absolute", left: 18, bottom: 14, display: "flex", gap: 8 }}>
          <Tag tone="ok">130 palabras</Tag>
          <Tag tone="info">5 bloques</Tag>
          <Tag tone="warn">2 cifras del CV</Tag>
        </div>
      </div>
      <div style={box(660, 36, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: "#2b579a", color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="doc" size={20} />
          <b>15 respuestas · palabras clave</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>{count(t, 5800, 9500, 0, 15)} / 15</span>
        </div>
        {[
          [5, "proud", "checkout · 18 % · 3 months · A/B · team"],
          [7, "conflict", "legal · deadline · data · trade-off · shipped"],
          [10, "time zones", "async doc · overlap 2 h · Loom · decisions log"],
          [12, "weakness", "over-detail · 1-page rule · feedback · now faster"],
        ].map(([n, k, kw], i) => (
          <div key={String(n)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 6000 + i * 400, 400), 8) }}>
            <b style={{ width: 26, color: MUTED }}>{n}</b>
            <span style={{ width: 92, fontWeight: 700, fontSize: 13 }}>{k}</span>
            <span style={{ flex: 1, fontSize: 12.5, color: "#3d3950" }}>{kw}</span>
          </div>
        ))}
      </div>
      <div style={box(60, 330, 10800, t >= 11000 && t < 16500)}>
        <div style={{ position: "absolute", inset: 0, background: "#0d0d0d", color: "#fff", padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="chatgpt" size={24} />
            <b>Voz · Entrevista Quillfern</b>
            <span style={{ marginLeft: "auto" }}>
              <Bars n={7} t={t} h={22} live color={GPT} />
            </span>
          </div>
          <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: "#1f1f1f", fontSize: 13, lineHeight: 1.5 }}>
            <b style={{ color: GPT }}>✓ Good:</b> clear structure and a real number.
            {["«I am working since 2020» → I've been working since 2020", "«in Cobalto» → at Cobalto", "«fifty percent» → fifteen percent"].map((x, i) => (
              <div key={x} style={{ ...rise(inn(t, 12000 + i * 700, 400), 6), color: "#ffd9a0" }}>
                {i + 1}. {x}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: "#aaa", ...rise(inn(t, 14500, 400), 6) }}>Sólo los 3 errores que más pesan · y repites la respuesta</div>
        </div>
      </div>
      <div style={box(660, 330, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="calendar" size={20} />
          <b>Rutina · 15 min × 14 días</b>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, padding: 18 }}>
          {Array.from({ length: 14 }, (_, i) => {
            const on = t > 16800 + i * 220;
            const mock = i === 6 || i === 13;
            return (
              <span key={i} style={{ height: 48, borderRadius: 10, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13, background: on ? (mock ? WARN : LIME) : "#f1f0f6", color: on ? "#fff" : MUTED, ...pop(on ? 1 : 0.7) }}>
                {mock ? `D${i + 1} ★` : `D${i + 1}`}
              </span>
            );
          })}
        </div>
        <div style={{ padding: "0 18px", fontSize: 13, color: "#3d3950" }}>
          Muletillas por minuto: <b style={{ color: BAD }}>9</b> → <b style={{ color: OK }}>{count(t, 18000, 20500, 9, 2)}</b> · ★ simulacro completo
        </div>
      </div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Ensayar en voz alta",
    at: 4000,
    pickAt: 9000,
    opts: [
      { k: "chatgpt", name: "ChatGPT · voz", plan: "Gratis limitado · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini Live", plan: "Gratis · AI Pro 21,99 €/mes" },
      { k: "claude", name: "Claude · voz", plan: "Gratis · Pro 17 $/mes anual" },
    ],
    reason: "Al terminar, la transcripción queda en el chat para analizarla.",
  },
  {
    job: "Pronunciar bien",
    at: 14500,
    pickAt: 16500,
    opts: [
      { k: "elsa", name: "ELSA Speak", plan: "7 días gratis · Pro 3 meses 24 €" },
      { k: "boldvoice", name: "BoldVoice", plan: "7 días gratis · 139,99 €/año" },
      { k: "youglish", name: "YouGlish", plan: "Gratis en la web" },
    ],
    reason: "Marca en rojo cada sonido y el acento de la palabra.",
  },
  {
    job: "Fluidez diaria",
    at: 20000,
    pickAt: 22000,
    opts: [
      { k: "speak", name: "Speak", plan: "7 días gratis · 79,99 €/año" },
      { k: "praktika", name: "Praktika", plan: "9,99 €/mes · 79,99 €/año" },
      { k: "cambridge", name: "Cambridge Dictionary", plan: "Gratis · audio UK y US" },
    ],
    reason: "Hablas casi todo el tiempo, en lecciones de pocos minutos.",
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
      <p style={{ position: "absolute", left: 60, bottom: 36, margin: 0, color: "rgba(255,255,255,.6)", fontSize: 13, opacity: inn(t, 22000) }}>Precios de App Store España y webs oficiales, comprobados el 4 dic. 2026. Cambian por tienda y promoción.</p>
    </div>
  );
}

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean }[] = [
    { k: "chatgpt", name: "ChatGPT · modo de voz", url: "chatgpt.com/auth/login", plan: "Gratis · voz con límite diario", at: 3500 },
    { k: "elsa", name: "ELSA Speak · móvil", url: "elsaspeak.com/en/elsa-subscription", plan: "Prueba 7 días · luego de pago", at: 8500, paid: true },
    { k: "speak", name: "Speak · móvil", url: "app.speak.com/us-en/try", plan: "Prueba 7 días · luego de pago", at: 10800, paid: true },
    { k: "youglish", name: "YouGlish", url: "youglish.com/pronounce/stakeholder/english", plan: "Gratis", at: 13500 },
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
                <Tag tone={r.paid ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Los enlaces exactos y los precios están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 130, width: 310, padding: 20, ...pop(inn(t, 16500, 500)) }}>
        <b style={{ fontSize: 16 }}>Las pruebas de 7 días</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
          {[
            ["Hoy", "Empiezas ELSA y Speak"],
            ["Día 5", "Tu recordatorio: ¿te quedas una?"],
            ["Día 7", "Si no cancelas, se cobra"],
          ].map(([d, x], i) => (
            <div key={d} style={{ display: "flex", gap: 10, ...rise(inn(t, 17000 + i * 400, 400), 8) }}>
              <b style={{ width: 52, color: "#b45309" }}>{d}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Se cancela en la tienda del móvil, no en la app.</small>
      </div>
      <Cursor
        t={t}
        path={[
          [2500, [700, 640]],
          [3300, [600, 235]],
          [8300, [600, 320]],
          [10600, [600, 405]],
          [13300, [600, 490]],
          [15500, [700, 620]],
        ]}
        clicks={[3500, 8500, 10800, 13500]}
      />
    </div>
  );
}

// ── 05 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "rutina-speaking-14-dias.xlsx", use: "Fechas, preguntas del día, errores que se repiten y panel.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "respuestas-entrevista-ingles.docx", use: "Pitch, 15 respuestas, frases y falsos amigos.", at: 6000 },
  { ext: "MD", color: "#3d3950", file: "prompts-voz-chatgpt.md", use: "Pitch, respuestas, entrevistador de voz y análisis.", at: 9000 },
  { ext: "CSV", color: ELSA, file: "pronunciacion-50-palabras.csv", use: "50 palabras con su sílaba fuerte y su enlace de YouGlish.", at: 11000 },
  { ext: "ICS", color: "#1a73e8", file: "rutina-14-dias.ics", use: "14 citas de 15 minutos para importar en tu calendario.", at: 14000 },
  { ext: "PNG", color: WARN, file: "chuleta-camara.png", use: "La chuleta para tener junto a la cámara.", at: 16000 },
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

// ── 06 · Diagnóstico: graba tu minuto ─────────────────────
const BASELINE = "So eh, I am product manager in a company of payments, eh, in Valencia. I work there since 2020 and eh, I do the… the checkout, eh, with the developers. Before I was in, eh, a bank and…";
function Diagnostico({ t }: SceneProps) {
  const rec = prog(t, 5500, 10000);
  const secs = rec * 60;
  const shown = typed(BASELINE, t, 5800, 42);
  const ehs = (shown.match(/\beh\b/g) ?? []).length;
  const filled = t > 16000;
  const cols = ["Día", "Fecha", "Palabras/min", "Muletillas", "Bloqueos", "Fluidez 1–5", "Pitch (s)"];
  const vals = ["0", "04/12/2026", "88", "9", "4", "2", "—"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 70, top: 50, width: 330, height: 600, borderRadius: 40, background: "#111", color: "#fff", padding: 22, ...rise(inn(t, 0, 600), 30) }}>
        <div style={{ textAlign: "center", fontSize: 13, opacity: 0.7 }}>Notas de voz</div>
        <b style={{ display: "block", textAlign: "center", fontSize: 18, marginTop: 6 }}>Tell me about yourself · día 0</b>
        <div style={{ textAlign: "center", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 44, fontWeight: 800, marginTop: 18 }}>{mmss(secs)}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 2, height: 90, margin: "18px 0", overflow: "hidden" }}>
          {Array.from({ length: 60 }, (_, i) => {
            const on = i / 60 < rec;
            const v = 0.2 + 0.8 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6));
            return <i key={i} style={{ flex: 1, height: `${on ? Math.round(v * 100) : 6}%`, background: on ? "#ff453a" : "#333", borderRadius: 2 }} />;
          })}
        </div>
        <div style={{ fontSize: 12.5, lineHeight: 1.5, color: "#ddd", minHeight: 150 }}>
          {shown.split(/(\beh\b)/).map((p, i) => (p === "eh" ? <mark key={i} style={{ background: "#ff453a", color: "#fff", borderRadius: 3, padding: "0 2px" }}>eh</mark> : <span key={i}>{p}</span>))}
        </div>
        <div style={{ display: "grid", placeItems: "center", marginTop: 8 }}>
          <span style={{ width: 62, height: 62, borderRadius: "50%", border: "4px solid #fff", display: "grid", placeItems: "center" }}>
            <i style={{ width: rec > 0 && rec < 1 ? 24 : 44, height: rec > 0 && rec < 1 ? 24 : 44, borderRadius: rec > 0 && rec < 1 ? 5 : "50%", background: "#ff453a" }} />
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 440, top: 70, width: 780, padding: 22, ...rise(inn(t, 10000, 500), 16) }}>
        <small style={{ color: LIME, fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "8px 0" }}>
          <Avatar p={DANI} size={42} />
          <span>
            <b style={{ fontSize: 19 }}>Dani Ortega</b>
            <br />
            <small style={{ color: MUTED }}>Product manager · 6 años en pagos · Valencia · entrevista con Quillfern el 18 dic.</small>
          </span>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
          {[
            ["Palabras en 1 min", count(t, 10500, 13000, 0, 88), "Objetivo: 125–145", BAD],
            ["«eh», «like»…", Math.max(ehs, count(t, 11500, 13500, 0, 9)), "Objetivo: ≤ 2", BAD],
            ["Bloqueos", count(t, 12500, 14500, 0, 4), "Objetivo: 0", WARN],
          ].map(([k, v, s, c]) => (
            <div key={String(k)} style={{ flex: 1, padding: 14, borderRadius: 14, background: "#faf9fd", border: `1px solid ${LINE}` }}>
              <small style={{ color: MUTED }}>{k}</small>
              <b style={{ display: "block", fontSize: 40, color: String(c) }}>{v}</b>
              <small style={{ color: MUTED }}>{s}</small>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 440, top: 380, width: 780, height: 150, overflow: "hidden", ...rise(inn(t, 15500, 500), 16), ...ring(t > 16000 && t < 20000) }}>
        <div style={{ padding: "8px 14px", background: XL, color: "#fff", fontWeight: 700, fontSize: 13 }}>rutina-speaking-14-dias.xlsx · Rutina</div>
        <div style={{ display: "grid", gridTemplateColumns: "70px 120px repeat(5, 1fr)", fontSize: 13 }}>
          {cols.map((c) => (
            <span key={c} style={{ padding: "8px 10px", background: "#f7f6fb", color: MUTED, fontWeight: 700, borderBottom: `1px solid ${LINE}` }}>
              {c}
            </span>
          ))}
          {vals.map((v, i) => (
            <span key={i} style={{ padding: "10px", fontWeight: 700, background: i >= 2 ? INPUT_BG : "#fff", borderBottom: `1px solid ${LINE}`, opacity: filled ? inn(t, 16200 + i * 250, 300) : 0.15 }}>
              {filled ? v : ""}
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ── 07 · La estructura del pitch ──────────────────────────
function PitchEstructura({ t }: SceneProps) {
  const ats = [5000, 9500, 9500, 14500, 19000];
  let x0 = 0;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        60 segundos · <em>5 bloques</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 170, width: 1120, height: 70, display: "flex", borderRadius: 14, overflow: "hidden", background: "rgba(255,255,255,.08)" }}>
        {BLOCKS.map((b, i) => {
          const w = (b.s / 60) * 1120;
          const p = inn(t, ats[i] + (i === 2 ? 1500 : 0), 900);
          return (
            <div key={b.k} style={{ width: w, position: "relative", borderRight: "2px solid #1d1838" }}>
              <div style={{ position: "absolute", inset: 0, width: `${p * 100}%`, background: b.c }} />
              <span style={{ position: "relative", display: "grid", placeItems: "center", height: "100%", color: "#fff", fontWeight: 800, fontSize: 15, textAlign: "center", lineHeight: 1.1 }}>
                {b.k}
                <br />
                <small style={{ fontWeight: 600, opacity: 0.85 }}>{b.s} s</small>
              </span>
            </div>
          );
        })}
      </div>
      {BLOCKS.map((b, i) => {
        const w = (b.s / 60) * 1120;
        const left = 80 + x0;
        x0 += w;
        const at = ats[i] + (i === 2 ? 1500 : 0);
        return (
          <div key={b.k} style={{ ...panel, left: Math.min(left, 1280 - 250), top: 280 + (i % 2) * 150, width: 240, padding: 14, ...rise(inn(t, at, 500), 16), borderTop: `4px solid ${b.c}` }}>
            <b style={{ color: b.c, fontSize: 13 }}>{b.k.toUpperCase()}</b>
            <div style={{ marginTop: 6, fontSize: 14, lineHeight: 1.4, fontStyle: "italic" }}>{b.txt}</div>
          </div>
        );
      })}
      <Rule t={t} at={19500} until={24000} label="El puente" style={{ left: 380, bottom: 40, width: 520 }}>
        Termina con una pregunta: la entrevista sigue en tu terreno.
      </Rule>
    </div>
  );
}

// ── 08 · El pitch con ChatGPT ─────────────────────────────
function PitchGpt({ t }: SceneProps) {
  const prompt = "Act as an interview coach for remote jobs… Here is my CV: [Dani_Ortega_CV.pdf] Here is the job description: [Quillfern · Senior PM]…";
  const sent = t > 4800;
  const nWords = Math.floor(Math.max(0, t - 6000) / 60);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell
          focus={!sent}
          input={
            sent ? (
              "Pregunta lo que quieras"
            ) : (
              <span>
                {typed(prompt, t, 500, 34)}
                <Caret t={t} color="#0d0d0d" />
              </span>
            )
          }
        >
          {sent && (
            <>
              <UserMsg style={rise(inn(t, 4900, 400), 8)}>
                Act as an interview coach… Write my 60-second «Tell me about yourself» in spoken English, <b style={{ background: t > 5500 && t < 11000 ? INPUT_BG : undefined }}>between 125 and 145 words</b>…
                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  <Tag tone="mute">📎 Dani_Ortega_CV.pdf</Tag>
                  <Tag tone="mute">📎 oferta-quillfern.txt</Tag>
                </div>
              </UserMsg>
              <div style={{ fontSize: 14, lineHeight: 1.6, padding: "4px 2px" }}>
                {PITCH_WORDS.slice(0, nWords).map((w, i) => {
                  const b = BLOCKS[blockOf(i)];
                  const num = /eighteen|six|seven|three/.test(w) && t > 11000 && t < 16500;
                  return (
                    <span key={i} style={{ borderBottom: `3px solid ${b.c}`, background: num ? INPUT_BG : undefined, marginRight: 4, display: "inline-block", lineHeight: 1.35 }}>
                      {w}
                    </span>
                  );
                })}
              </div>
              {t > 16500 && (
                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", ...rise(inn(t, 16500, 400), 8) }}>
                  <Tag tone="ok" style={{ fontSize: 13 }}>Word count: {count(t, 16500, 17800, 0, 130)}</Tag>
                  <span style={{ fontSize: 13, color: "#555" }}>Hard words for Spanish speakers:</span>
                  {["eighteen", "engineers", "effortless"].map((w, i) => (
                    <Tag key={w} tone="warn" style={{ fontSize: 13, ...pop(inn(t, 18000 + i * 300, 300)) }}>
                      {w}
                    </Tag>
                  ))}
                </div>
              )}
            </>
          )}
        </ChatShell>
      </AppWindow>
      <div style={{ ...panel, left: 960, top: 440, width: 240, padding: 16, display: "grid", gap: 6, ...rise(inn(t, 7000, 500), 12) }}>
        {BLOCKS.map((b) => (
          <span key={b.k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <i style={{ width: 14, height: 14, borderRadius: 4, background: b.c }} /> <b>{b.k}</b> <span style={{ color: MUTED }}>{b.s} s</span>
          </span>
        ))}
      </div>
      <Rule t={t} at={11000} until={16300} label="Truco" style={{ left: 300, bottom: 110, width: 600 }}>
        Números escritos con letras: «eighteen percent». Así no dudas al leerlos.
      </Rule>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 09 · Las 15 preguntas ─────────────────────────────────
function Preguntas({ t }: SceneProps) {
  const groups: { g: string; at: number; c: string; label: string }[] = [
    { g: "Tú", at: 5000, c: "#7c3aed", label: "Sobre ti" },
    { g: "Experiencia", at: 8000, c: ELSA, label: "Experiencia · STAR" },
    { g: "Remoto", at: 11000, c: OK, label: "Trabajo en remoto" },
    { g: "Trampa", at: 16000, c: BAD, label: "Trampas" },
    { g: "Cierre", at: 20500, c: WARN, label: "Cierre" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Las <em>15 preguntas</em> que vas a oír
      </h2>
      {groups.map((g, gi) => {
        const qs = QUESTIONS.filter((q) => q.g === g.g);
        const col = gi < 2 ? gi : gi < 4 ? 2 : 3;
        const top = gi === 3 ? 380 : gi === 4 ? 150 : 150;
        return (
          <div key={g.g} style={{ ...panel, left: 50 + col * 300, top: gi === 3 ? top : 150, width: 280, padding: 14, ...rise(inn(t, g.at, 500), 16), opacity: t < g.at ? 0.1 : 1, borderTop: `4px solid ${g.c}` }}>
            <b style={{ color: g.c, fontSize: 13, letterSpacing: ".06em" }}>{g.label.toUpperCase()}</b>
            <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
              {qs.map((q, i) => (
                <div key={q.n} style={{ display: "flex", gap: 8, fontSize: 13.5, lineHeight: 1.35, ...rise(inn(t, g.at + 200 + i * 250, 300), 6) }}>
                  <b style={{ color: MUTED, width: 20 }}>{q.n}</b>
                  <span>{q.q}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <Rule t={t} at={20800} until={24000} label="Ten 2 preparadas" style={{ left: 950, top: 330, width: 280 }}>
        «What does success look like in the first 90 days?» · «How does the team make decisions async?»
      </Rule>
    </div>
  );
}

// ── 10 · Las respuestas, con STAR y palabras clave ────────
function RespuestasGpt({ t }: SceneProps) {
  const star = [
    { k: "S", w: 20, c: "#7c3aed", txt: "Legal wanted to delay the launch two weeks." },
    { k: "T", w: 20, c: ELSA, txt: "I had to keep the date without the risk." },
    { k: "A", w: 40, c: OK, txt: "I pulled the data, proposed a smaller first release and wrote the trade-offs in one page." },
    { k: "R", w: 20, c: WARN, txt: "We shipped on time; zero incidents in 3 months." },
  ];
  const kws = ["legal", "deadline", "data", "trade-off", "shipped"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={610} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell input="Pregunta lo que quieras">
          <UserMsg style={rise(inn(t, 500, 400), 8)}>Using my CV and the job description above, prepare my answers to these 15 interview questions…</UserMsg>
          <div style={{ fontSize: 13, ...rise(inn(t, 2500, 400), 8) }}>
            <b>7. Tell me about a conflict with a stakeholder.</b>
          </div>
          <div style={{ display: "grid", gap: 6 }}>
            {star.map((s, i) => (
              <div key={s.k} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12.5, lineHeight: 1.4, ...rise(inn(t, 5000 + i * 800, 400), 6), background: t > 7500 && t < 11500 && s.k === "A" ? "#e9f8f3" : undefined, borderRadius: 8, padding: "2px 4px" }}>
                <b style={{ width: 22, height: 22, borderRadius: 6, background: s.c, color: "#fff", display: "grid", placeItems: "center", flex: "none" }}>{s.k}</b>
                <span>{s.txt}</span>
              </div>
            ))}
          </div>
          {t > 11500 && (
            <div style={{ fontSize: 13, ...rise(inn(t, 11500, 400), 8) }}>
              <b>KEYWORDS: </b>
              {kws.map((k, i) => (
                <Tag key={k} tone="info" style={{ fontSize: 13, marginRight: 4, ...pop(inn(t, 11800 + i * 250, 300)) }}>
                  {k}
                </Tag>
              ))}
              <div style={{ marginTop: 6, color: "#555" }}>Likely follow-up: «What would you do differently?»</div>
            </div>
          )}
        </ChatShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 40, width: 370, padding: 18, ...rise(inn(t, 5000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>STAR en 90 segundos</b>
        <div style={{ display: "flex", height: 34, borderRadius: 8, overflow: "hidden", marginTop: 10 }}>
          {star.map((s) => (
            <span key={s.k} style={{ width: `${s.w}%`, background: s.c, color: "#fff", fontWeight: 800, display: "grid", placeItems: "center", fontSize: 13 }}>
              {s.k} {s.w}%
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>La Acción es lo que hiciste tú: «I», no «we».</small>
      </div>
      <div style={{ ...panel, left: 850, top: 220, width: 370, padding: 18, ...rise(inn(t, 16500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>¿Por qué 5 palabras?</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          <div style={{ padding: 12, borderRadius: 12, background: "#fdecea", fontSize: 13, lineHeight: 1.4 }}>
            <b style={{ color: BAD }}>Texto memorizado</b>
            <br />
            «…and then I pulled the… the… <span style={{ color: BAD, fontWeight: 800 }}>[bloqueo]</span>»
          </div>
          <div style={{ padding: 12, borderRadius: 12, background: "#e7f6f3", fontSize: 13, lineHeight: 1.4, opacity: inn(t, 18500, 400) }}>
            <b style={{ color: OK }}>5 palabras clave</b>
            <br />
            «data» → «So I looked at the data and…» y sigues.
          </div>
        </div>
      </div>
      <Turn t={t} at={21500} min={6} />
    </div>
  );
}

// ── 11 · Frases para ganar tiempo ─────────────────────────
function FrasesTiempo({ t }: SceneProps) {
  const lines = [
    { at: 5500, q: "How would you measure the success of a feature you didn't build?", a: "That's a good question. Let me think about it for a second." },
    { at: 11000, q: "And how did you align the regional teams with the core roadmap?", a: "Let me make sure I understand: you're asking about the Mexico launch, right?" },
    { at: 16500, q: "…and the third thing we look for is ownership…", a: "Sorry, the audio cut out for a second. Could you repeat the last part?" },
  ];
  const cur = [...lines].reverse().find((l) => t >= l.at);
  const gained = cur ? prog(t, cur.at + 1500, cur.at + 4500) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={540} url="meet · Quillfern interview" dark style={rise(inn(t, 0, 600), 30)}>
        <CallShell t={t} speaking={!cur ? "none" : t < cur.at + 1500 ? "her" : "me"}>
          {cur && (
            <>
              <div key={`q${cur.at}`} style={{ position: "absolute", left: 40, top: 370, width: 470, padding: "10px 14px", borderRadius: 14, background: "#3a3a48", fontSize: 14, lineHeight: 1.4, ...rise(inn(t, cur.at, 400), 8) }}>
                <small style={{ color: "#bbb" }}>Maya</small>
                <br />
                {cur.q}
              </div>
              <div key={`a${cur.at}`} style={{ position: "absolute", left: 570, top: 370, width: 470, padding: "10px 14px", borderRadius: 14, background: LIME, fontSize: 15, fontWeight: 700, lineHeight: 1.4, ...rise(inn(t, cur.at + 1500, 400), 8) }}>
                {typed(cur.a, t, cur.at + 1500, 40)}
              </div>
            </>
          )}
        </CallShell>
      </AppWindow>
      <div style={{ ...panel, left: 1000, top: 580, width: 220, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, opacity: cur ? 1 : 0 }}>
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="16" stroke={LINE} strokeWidth="5" fill="none" />
          <circle cx="20" cy="20" r="16" stroke={LIME} strokeWidth="5" fill="none" strokeDasharray={2 * Math.PI * 16} strokeDashoffset={2 * Math.PI * 16 * (1 - gained)} transform="rotate(-90 20 20)" />
        </svg>
        <span style={{ fontSize: 13 }}>
          <b style={{ fontSize: 18 }}>{(gained * 3).toFixed(1)} s</b> ganados
        </span>
      </div>
      <Rule t={t} at={600} until={5300} label="La clave" style={{ left: 100, bottom: 50, width: 640 }}>
        Bloquearse es quedarse sin una frase para ganar tres segundos.
      </Rule>
    </div>
  );
}

// ── 12 · Reparar un error ─────────────────────────────────
function FrasesReparar({ t }: SceneProps) {
  const rows = [
    { at: 4500, bad: "We reduced the errors in the… no, the… we…", fix: "Sorry, let me rephrase that. We cut checkout errors by half." },
    { at: 9500, bad: "Conversion went up fifty percent.", fix: "Sorry, I meant fifteen, one-five, percent." },
    { at: 12000, bad: "I was the responsible of the launch.", fix: "What I mean is: I led the launch." },
    { at: 14500, bad: "…and that's it. [silencio]", fix: "Does that answer your question?" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Te equivocas → <em>reparas y sigues</em>
      </h2>
      {rows.map((r, i) => {
        const fixed = t > r.at + 1800;
        return (
          <div key={r.at} style={{ ...panel, left: 120, top: 150 + i * 120, width: 1040, height: 100, padding: "14px 22px", display: "flex", alignItems: "center", gap: 20, ...rise(inn(t, r.at, 500), 16) }}>
            <span style={{ flex: 1, fontSize: 17, color: MUTED, textDecoration: fixed ? "line-through" : undefined, textDecorationColor: BAD }}>«{r.bad}»</span>
            <span style={{ fontSize: 26, color: fixed ? OK : LINE }}>→</span>
            <span style={{ flex: 1.2, fontSize: 18, fontWeight: 700, color: OK, opacity: inn(t, r.at + 1800, 400) }}>«{r.fix}»</span>
          </div>
        );
      })}
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 13 · El proyecto del entrevistador ────────────────────
function VozConfig({ t }: SceneProps) {
  const modal = t >= 1500 && t < 5000;
  const lines = VOICE_PROMPT.split("\n");
  const btn = t > 20000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="chatgpt.com/g/proyecto" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell project={t >= 5000 ? "Entrevista Quillfern" : undefined} input="Nuevo chat en Entrevista Quillfern" voice={btn}>
          {t < 5000 ? (
            <div style={{ marginTop: 120, textAlign: "center", color: "#8e8e8e", fontSize: 26, fontWeight: 600 }}>¿En qué puedo ayudarte?</div>
          ) : (
            <div style={{ border: "1px solid #e5e5e5", borderRadius: 14, padding: 14, height: 430, overflow: "hidden", boxShadow: t >= 5000 && t < 20000 ? `0 0 0 2px ${GPT}` : undefined }}>
              <b style={{ fontSize: 14 }}>Instrucciones</b>
              <small style={{ display: "block", color: "#8e8e8e", marginBottom: 6 }}>Cómo debe responder ChatGPT en este proyecto</small>
              <div style={{ fontSize: 10.8, lineHeight: 1.45, color: "#333" }}>
                {lines.map((l, i) => {
                  const at = 5400 + i * 220;
                  if (t < at) return null;
                  const key = i >= 6 && i <= 9 && t >= 10000 && t < 20000;
                  return (
                    <div key={i} style={{ minHeight: 8, opacity: inn(t, at, 200), background: key ? INPUT_BG : undefined, fontWeight: key ? 700 : 400 }}>
                      {l}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </ChatShell>
        {modal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ ...panel, position: "relative", width: 460, padding: 22, ...pop(inn(t, 1500, 400)) }}>
              <b style={{ fontSize: 18 }}>Nombre del proyecto</b>
              <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, border: "2px solid #0d0d0d", fontSize: 15 }}>
                {typed("Entrevista Quillfern", t, 2000, 14)}
                <Caret t={t} color="#0d0d0d" />
              </div>
              <div style={{ textAlign: "right", marginTop: 14 }}>
                <span style={{ padding: "8px 16px", borderRadius: 999, background: "#0d0d0d", color: "#fff", fontWeight: 700 }}>Crear proyecto</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={10200} until={15300} label="Regla clave" style={{ left: 860, top: 160, width: 330 }}>
        Sólo los 3 errores que más pesan. Lo demás, se ignora.
      </Rule>
      <Rule t={t} at={15500} until={19800} label="Por qué" style={{ left: 860, top: 300, width: 330 }}>
        Si te corrige todo, piensas en la gramática y dejas de hablar.
      </Rule>
      <Cursor
        t={t}
        path={[
          [600, [600, 400]],
          [1300, [170, 150]],
          [4200, [700, 420]],
          [4700, [700, 400]],
          [19000, [900, 560]],
          [20000, [1135, 607]],
        ]}
        clicks={[1400, 4800, 20200]}
      />
    </div>
  );
}

// ── 14 · La sesión de voz ─────────────────────────────────
function VozSesion({ t }: SceneProps) {
  const herQ = "Let's start. Tell me about your current role.";
  const ans1 = "I am working in Cobalto since 2020, I am the responsible of the checkout…";
  const ans2 = "I've been working at Cobalto since 2020. I lead the checkout team…";
  const fixes = [
    ["I am working since 2020", "I've been working since 2020"],
    ["in Cobalto", "at Cobalto"],
    ["the responsible of", "I lead / I'm in charge of"],
  ];
  const speaking = t < 5500 ? "ai" : t < 11000 ? "me" : t < 22000 ? "ai" : t < 26500 ? "me" : "ai";
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 60, top: 40, width: 470, height: 600, background: "#0d0d0d", color: "#fff", display: "grid", placeItems: "center", ...rise(inn(t, 0, 600), 30) }}>
        <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", fontSize: 13, opacity: 0.7 }}>ChatGPT · Voz · Entrevista Quillfern</div>
        <div
          style={{
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: speaking === "ai" ? `radial-gradient(circle at 35% 35%, #8fe3ff, #2f80ed 60%, #1b3d8f)` : "radial-gradient(circle at 35% 35%, #fff, #bbb 60%, #777)",
            transform: `scale(${1 + (speaking === "ai" ? 0.08 : 0.03) * Math.sin(t / 160)})`,
            boxShadow: speaking === "ai" ? "0 0 80px rgba(47,128,237,.6)" : undefined,
          }}
        />
        <div style={{ position: "absolute", bottom: 30, display: "flex", gap: 18 }}>
          <span style={{ width: 54, height: 54, borderRadius: "50%", background: "#2a2a2a", display: "grid", placeItems: "center" }}>
            <Bars n={4} t={t} h={18} live={speaking === "me"} color="#fff" />
          </span>
          <span style={{ width: 54, height: 54, borderRadius: "50%", background: "#e4462f", display: "grid", placeItems: "center", fontSize: 22 }}>✕</span>
        </div>
        <small style={{ position: "absolute", bottom: 96, opacity: 0.7 }}>{speaking === "me" ? "Escuchando…" : "Hablando…"}</small>
      </div>
      <div style={{ position: "absolute", left: 570, top: 40, width: 650, display: "grid", gap: 10 }}>
        <div style={{ ...panel, position: "relative", padding: "10px 14px", fontSize: 14, ...rise(inn(t, 400, 400), 8) }}>
          <small style={{ color: MUTED }}>Interviewer</small>
          <br />
          {typed(herQ, t, 600, 30)}
        </div>
        {t > 6000 && (
          <div style={{ ...panel, position: "relative", padding: "10px 14px", fontSize: 14, background: "#f1f1f1", ...rise(inn(t, 6000, 400), 8) }}>
            <small style={{ color: MUTED }}>Dani</small>
            <br />
            {typed(ans1, t, 6200, 26)}
          </div>
        )}
        {t > 11000 && (
          <div style={{ ...panel, position: "relative", padding: "12px 16px", fontSize: 14, ...rise(inn(t, 11000, 400), 8), border: `2px solid ${GPT}` }}>
            <small style={{ color: MUTED }}>Interviewer · feedback</small>
            <div style={{ marginTop: 4 }}>
              <b style={{ color: OK }}>✓ Good:</b> you started with your role. Clear.
            </div>
            {fixes.map(([a, b], i) => (
              <div key={a} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, ...rise(inn(t, 12500 + i * 1300, 400), 6), background: i === 0 && t > 16500 && t < 22000 ? INPUT_BG : undefined, borderRadius: 6, padding: "2px 4px" }}>
                <b style={{ width: 22, height: 22, borderRadius: 6, background: WARN, color: "#fff", display: "grid", placeItems: "center", flex: "none", fontSize: 12 }}>{i + 1}</b>
                <span style={{ color: BAD, textDecoration: "line-through" }}>{a}</span>→<b style={{ color: OK }}>{b}</b>
              </div>
            ))}
            <div style={{ marginTop: 8, color: MUTED, opacity: inn(t, 17500, 400) }}>Now say it again, using the 3 corrections.</div>
          </div>
        )}
        {t > 22000 && (
          <div style={{ ...panel, position: "relative", padding: "10px 14px", fontSize: 14, background: "#f1f1f1", ...rise(inn(t, 22000, 400), 8) }}>
            <small style={{ color: MUTED }}>Dani · 2.º intento</small>
            <br />
            {typed(ans2, t, 22200, 30)}
          </div>
        )}
        {t > 25500 && <div style={{ justifySelf: "start", ...pop(inn(t, 25500, 400)) }}><Tag tone="ok" style={{ fontSize: 16, padding: "6px 14px" }}>✓ Better</Tag></div>}
      </div>
    </div>
  );
}

// ── 15 · Analizar la transcripción ────────────────────────
function VozTranscripcion({ t }: SceneProps) {
  const fillers: [string, number][] = [
    ["eh / um", 7],
    ["like", 4],
    ["you know", 2],
    ["so…", 2],
  ];
  const errs = [
    ["I am working since…", "I've been working since…", "Gramática", 3],
    ["the responsible of", "I lead / I'm in charge of", "Estructura", 2],
    ["actually (= ahora)", "currently", "Falso amigo", 2],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="chatgpt.com · Entrevista Quillfern" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell project="Entrevista Quillfern" input={t < 5000 ? <span>{typed("Here is the transcript of my voice practice session…", t, 5000 - 2600, 22)}</span> : "Pregunta lo que quieras"}>
          <div style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #e5e5e5", fontSize: 12.5, color: "#555", ...ring(t < 5000) }}>
            <b style={{ color: "#0d0d0d" }}>🎙 Chat de voz finalizado · 6 min 40 s</b> · Transcripción
            <div style={{ marginTop: 4 }}>Interviewer: Let's start. Tell me about your current role. · Dani: I am working in Cobalto since 2020, eh, I am… · Interviewer: Good: you started with your role…</div>
          </div>
          {t > 5000 && <UserMsg style={rise(inn(t, 5000, 400), 8)}>Here is the transcript of my voice practice session. 1. Count my filler words… 2. List my 5 most repeated errors… 3. Rewrite my 2 weakest answers…</UserMsg>}
          {t > 7000 && (
            <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 16, ...rise(inn(t, 7000, 400), 8) }}>
              <div>
                <b style={{ fontSize: 13 }}>Filler words</b>
                {fillers.map(([k, v], i) => (
                  <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, fontSize: 12.5 }}>
                    <span style={{ width: 70 }}>{k}</span>
                    <i style={{ display: "block", height: 14, borderRadius: 4, background: i < 2 && t > 11000 ? BAD : "#bbb", width: v * 22 * inn(t, 7500 + i * 300, 500) }} />
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div>
                <b style={{ fontSize: 13 }}>Most repeated errors</b>
                <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.2fr .8fr 40px", fontSize: 12, marginTop: 6, border: `1px solid ${LINE}`, borderRadius: 8, overflow: "hidden" }}>
                  {["You said", "Correct", "Type", "×"].map((h) => (
                    <span key={h} style={{ padding: "6px 8px", background: "#f7f6fb", fontWeight: 700 }}>
                      {h}
                    </span>
                  ))}
                  {errs.map((r, i) =>
                    r.map((c, j) => (
                      <span key={`${i}${j}`} style={{ padding: "6px 8px", borderTop: `1px solid ${LINE}`, opacity: inn(t, 9000 + i * 500, 300), background: i === 0 && t > 11000 ? INPUT_BG : undefined, fontWeight: j === 3 ? 800 : 400, color: j === 1 ? OK : undefined }}>
                        {c}
                      </span>
                    )),
                  )}
                </div>
              </div>
            </div>
          )}
          {t > 12500 && (
            <div style={{ fontSize: 13, ...rise(inn(t, 12500, 400), 8) }}>
              <b>Practise in ELSA tomorrow: </b>
              {["eighteen", "engineers", "worked", "stakeholder", "currently"].map((w) => (
                <Tag key={w} tone="info" style={{ marginRight: 4 }}>
                  {w}
                </Tag>
              ))}
            </div>
          )}
        </ChatShell>
      </AppWindow>
      <Turn t={t} at={16000} min={6} />
    </div>
  );
}

// ── 16 · ELSA Speak ───────────────────────────────────────
function Elsa({ t }: SceneProps) {
  const fixed = t > 11000;
  const phon = [
    { s: "ei", ok: true },
    { s: "t", ok: fixed },
    { s: "ii", ok: fixed },
    { s: "n", ok: true },
  ];
  const score = fixed ? count(t, 11000, 12500, 62, 94) : 62;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 90, top: 40, width: 340, height: 620, borderRadius: 40, padding: 22, background: "#f5f9ff", ...rise(inn(t, 0, 600), 30) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="elsa" size={28} />
          <b>ELSA Speak</b>
          <span style={{ marginLeft: "auto", fontSize: 12, color: MUTED }}>Buscar palabra</span>
        </div>
        <div style={{ marginTop: 14, padding: "8px 12px", borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, fontSize: 14 }}>
          {typed("eighteen", t, 6000, 10)}
          {t < 7200 && <Caret t={t} color={ELSA} />}
        </div>
        {t > 7000 && (
          <div style={{ marginTop: 30, textAlign: "center", ...rise(inn(t, 7000, 400), 10) }}>
            <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.02em" }}>
              {["eigh", "t", "ee", "n"].map((p, i) => (
                <span key={i} style={{ color: t < 8500 ? INK : phon[i].ok ? OK : BAD }}>
                  {p}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: t > 12000 ? "#cfd8e3" : ELSA }} />
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: t > 12000 ? ELSA : "#cfd8e3", marginTop: -4 }} />
            </div>
            <small style={{ color: MUTED }}>{t > 12000 ? "Acento en la 2.ª sílaba: eigh-TEEN" : "Acento de la palabra"}</small>
            <div style={{ marginTop: 26, display: "grid", placeItems: "center" }}>
              <svg width="130" height="130" viewBox="0 0 130 130" aria-hidden>
                <circle cx="65" cy="65" r="54" stroke="#e3ebf7" strokeWidth="12" fill="none" />
                <circle cx="65" cy="65" r="54" stroke={score > 80 ? OK : WARN} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 54} strokeDashoffset={2 * Math.PI * 54 * (1 - score / 100)} transform="rotate(-90 65 65)" />
                <text x="65" y="74" textAnchor="middle" fontSize="30" fontWeight="800" fill={INK}>
                  {score}%
                </text>
              </svg>
            </div>
            <span style={{ display: "inline-block", marginTop: 16, width: 64, height: 64, borderRadius: "50%", background: ELSA, color: "#fff", fontSize: 26, lineHeight: "64px", boxShadow: t > 9500 && t < 11000 ? `0 0 0 ${6 + 4 * Math.sin(t / 120)}px ${ELSA}44` : undefined }}>🎙</span>
          </div>
        )}
      </div>
      <div style={{ ...panel, left: 480, top: 60, width: 720, padding: 22, ...rise(inn(t, 600, 500), 16) }}>
        <b style={{ fontSize: 18 }}>Por qué un sonido importa más que el acento</b>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>
          ChatGPT adivina lo que quieres decir. Una persona en una llamada con mala conexión, no. Lo que cambia el significado:
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
          {[
            ["eighTEEN", "EIGHty", "18 ≠ 80"],
            ["fifTEEN", "FIFty", "15 ≠ 50"],
            ["thirTEEN", "THIRty", "13 ≠ 30"],
          ].map(([a, b, c], i) => (
            <div key={a} style={{ flex: 1, padding: 14, borderRadius: 14, background: "#faf9fd", border: `1px solid ${LINE}`, textAlign: "center", ...pop(inn(t, 12000 + i * 400, 400)) }}>
              <b style={{ fontSize: 20, color: OK }}>{a}</b>
              <div style={{ color: BAD, fontWeight: 700 }}>{b}</div>
              <small style={{ color: MUTED }}>{c}</small>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 480, top: 370, width: 720, padding: 22, ...rise(inn(t, 17000, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="elsa" size={30} />
          <b style={{ fontSize: 17 }}>Analizador de discurso · tu pitch (1 min)</b>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
          {[
            ["Pronunciación", 78],
            ["Fluidez", 71],
            ["Entonación", 74],
          ].map(([k, v], i) => (
            <div key={String(k)} style={{ flex: 1 }}>
              <small style={{ color: MUTED }}>{k}</small>
              <div style={{ height: 12, borderRadius: 6, background: "#eef2f8", marginTop: 4 }}>
                <i style={{ display: "block", height: 12, borderRadius: 6, background: ELSA, width: `${Number(v) * inn(t, 17800 + i * 300, 700)}%` }} />
              </div>
              <b>{Math.round(Number(v) * inn(t, 17800 + i * 300, 700))}</b>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Puntuaciones de ejemplo. Repítelo el día 7 y el 14 para comparar.</small>
      </div>
    </div>
  );
}

// ── 17 · Falsos amigos, -ed y YouGlish ────────────────────
function FalsosAmigos({ t }: SceneProps) {
  const ff = [
    ["actually", "en realidad", "currently = actualmente"],
    ["eventually", "al final", "occasionally = eventualmente"],
    ["assist", "ayudar", "attend = asistir"],
  ];
  const yg = t > 14500;
  return (
    <div className="axr-vs axr-vs--dark">
      {!yg ? (
        <>
          <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
            Falsos amigos y <em>-ed</em>
          </h2>
          {ff.map(([en, es, fix], i) => {
            const flip = t > 5000 + i * 1600;
            return (
              <div key={en} style={{ ...panel, left: 80 + i * 380, top: 160, width: 350, height: 170, padding: 20, ...pop(inn(t, 4500 + i * 400, 500)) }}>
                <b style={{ fontSize: 28 }}>{en}</b>
                <div style={{ marginTop: 10, fontSize: 18, color: flip ? OK : MUTED }}>{flip ? `= ${es}` : "= ¿…?"}</div>
                <small style={{ display: "block", marginTop: 10, fontSize: 14, color: BAD, opacity: flip ? 1 : 0 }}>Ojo: {fix}</small>
              </div>
            );
          })}
          <div style={{ ...panel, left: 80, top: 370, width: 1110, padding: 22, ...rise(inn(t, 10000, 500), 16) }}>
            <b style={{ fontSize: 18 }}>La terminación -ed</b>
            <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
              {[
                ["worked", "/t/", "1 sílaba", OK],
                ["launched", "/t/", "1 sílaba", OK],
                ["needed", "/ɪd/", "2 sílabas", ELSA],
                ["started", "/ɪd/", "2 sílabas", ELSA],
                ["designed", "/d/", "2 sílabas", WARN],
              ].map(([w, s, n, c], i) => (
                <div key={w} style={{ flex: 1, padding: 14, borderRadius: 14, background: "#faf9fd", border: `1px solid ${LINE}`, ...pop(inn(t, 10500 + i * 300, 400)) }}>
                  <b style={{ fontSize: 20 }}>{w}</b>
                  <div style={{ color: c, fontWeight: 800, fontSize: 18 }}>{s}</div>
                  <small style={{ color: MUTED }}>{n}</small>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={610} url="youglish.com/pronounce/stakeholder/english" style={rise(inn(t, 14500, 600), 30)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k="youglish" size={32} />
              <span style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: `2px solid ${BAD}`, fontSize: 16 }}>stakeholder</span>
              {["All", "US", "UK", "AUS"].map((x, i) => (
                <Tag key={x} tone={i === 0 ? "bad" : "mute"} style={{ fontSize: 13 }}>
                  {x}
                </Tag>
              ))}
            </div>
            <div style={{ marginTop: 18, height: 330, borderRadius: 14, background: "#1c1c24", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                <span style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,.15)", display: "grid", placeItems: "center", color: "#fff", fontSize: 30 }}>▶</span>
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", color: "#fff", fontSize: 22 }}>
                …so we brought every <b style={{ background: "#ffd54a", color: INK, padding: "0 6px", borderRadius: 4 }}>STAKEholder</b> into the room…
              </div>
              <i style={{ position: "absolute", left: 0, bottom: 0, height: 5, background: BAD, width: `${prog(t, 15000, 21000) * 100}%` }} />
            </div>
            <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontSize: 14, color: MUTED }}>
              <span>Vídeo 3 de muchos · acento US</span>
              <span>◀ Anterior · Siguiente ▶</span>
            </div>
          </div>
        </AppWindow>
      )}
      <Turn t={t} at={18500} min={4} />
    </div>
  );
}

// ── 18 · La rutina de 15 minutos ──────────────────────────
function Rutina({ t }: SceneProps) {
  const segs = [
    { k: "Shadowing", m: 3, c: "#7c3aed", at: 4500 },
    { k: "ELSA", m: 2, c: ELSA, at: 9500 },
    { k: "Entrevista de voz", m: 7, c: GPT, at: 11000 },
    { k: "Apuntar", m: 3, c: WARN, at: 12800 },
  ];
  const R = 120;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 480, height: 580, padding: 24, ...rise(inn(t, 0, 600), 24) }}>
        <b style={{ fontSize: 20 }}>Cada día · 15 minutos</b>
        <svg width="320" height="320" viewBox="0 0 320 320" style={{ display: "block", margin: "16px auto 0" }} aria-hidden>
          <circle cx="160" cy="160" r={R} stroke="#f1f0f6" strokeWidth="34" fill="none" />
          {segs.map((s) => {
            const len = (s.m / 15) * C;
            const off = acc;
            acc += len;
            const p = inn(t, s.at, 900);
            return <circle key={s.k} cx="160" cy="160" r={R} stroke={s.c} strokeWidth="34" fill="none" strokeDasharray={`${len * p} ${C}`} strokeDashoffset={-off} transform="rotate(-90 160 160)" />;
          })}
          <text x="160" y="170" textAnchor="middle" fontSize="44" fontWeight="800" fill={INK}>
            15′
          </text>
        </svg>
        <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
          {segs.map((s) => (
            <span key={s.k} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, ...rise(inn(t, s.at, 400), 6) }}>
              <i style={{ width: 14, height: 14, borderRadius: 4, background: s.c }} /> <b style={{ width: 40 }}>{s.m}′</b> {s.k}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 580, top: 60, width: 640, height: 580, padding: 0, overflow: "hidden", ...rise(inn(t, 15000, 600), 24) }}>
        <div style={{ padding: "12px 18px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${LINE}` }}>
          <Glyph k="calendar" size={28} />
          <b>Diciembre 2026</b>
          <Tag tone="info" style={{ marginLeft: "auto" }}>rutina-14-dias.ics importado</Tag>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, padding: 14 }}>
          {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
            <small key={d} style={{ textAlign: "center", color: MUTED, fontWeight: 700 }}>
              {d}
            </small>
          ))}
          {Array.from({ length: 21 }, (_, i) => {
            const date = i; // celda 0 = lunes 30 nov.; el 1 dic. 2026 es martes
            const n = date - 4; // 4 dic. (viernes) = día 1
            const label = date === 0 ? 30 : date;
            const ev = n >= 0 && n < 14;
            const mock = n === 6 || n === 13;
            const interview = date === 18;
            const on = ev && t > 15500 + n * 180;
            return (
              <div key={date} style={{ height: 74, borderRadius: 10, border: `1px solid ${LINE}`, padding: 6, fontSize: 12, background: interview ? "#fdecea" : "#fff" }}>
                <b style={{ color: MUTED }}>{label}</b>
                {on && (
                  <div style={{ marginTop: 4, padding: "3px 6px", borderRadius: 6, background: mock && t > 19500 ? WARN : LIME, color: "#fff", fontWeight: 700, fontSize: 11, ...pop(inn(t, 15500 + n * 180, 300)) }}>
                    8:30 {mock ? "Simulacro" : `Día ${n + 1}`}
                  </div>
                )}
                {interview && t > 17500 && <div style={{ marginTop: 4, padding: "3px 6px", borderRadius: 6, background: BAD, color: "#fff", fontWeight: 700, fontSize: 11 }}>Entrevista</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── 19 · La hoja de seguimiento ───────────────────────────
function Tracker({ t }: SceneProps) {
  const W2 = 620;
  const H2 = 230;
  const px = (d: number) => 40 + (d / 14) * (W2 - 60);
  const py = (v: number, max: number) => 20 + (1 - v / max) * (H2 - 50);
  const drawn = prog(t, 10000, 15000) * 14;
  const pts = (key: "f" | "fl", max: number) =>
    DAYS.filter((x) => x.d <= drawn)
      .map((x) => `${px(x.d)},${py(x[key], max)}`)
      .join(" ");
  const flag = t > 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={610} url="rutina-speaking-14-dias.xlsx · Panel" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={TABS} active={flag ? "Errores" : "Panel"} cell={flag ? "F6" : "B4"} formula={flag ? '=SI(CONTAR.SI(Rutina!$H$5:$H$19;B6)>=3;"⚠ Trabájalo mañana";"")' : "=SI.ERROR(PROMEDIO(Rutina!I6:I12);\"—\")"}>
          {!flag ? (
            <div style={{ padding: 18, display: "flex", gap: 18 }}>
              <div style={{ width: 300, display: "grid", gap: 12, alignContent: "start" }}>
                {[
                  ["Muletillas · día 0", "9", BAD, 4500],
                  ["Muletillas · día 14", String(t > 14000 ? 2 : "…"), OK, 10000],
                  ["Fluidez media sem. 1 → sem. 2", "2,7 → 3,9", ELSA, 5500],
                  ["Pitch · segundos", t > 14000 ? "74 → 58" : "74 → …", WARN, 6500],
                ].map(([k, v, c, at]) => (
                  <div key={String(k)} style={{ padding: 14, borderRadius: 12, border: `1px solid ${LINE}`, ...rise(inn(t, Number(at), 400), 8) }}>
                    <small style={{ color: MUTED }}>{k}</small>
                    <b style={{ display: "block", fontSize: 28, color: String(c) }}>{v}</b>
                  </div>
                ))}
              </div>
              <div style={{ flex: 1 }}>
                <b>Evolución (ejemplo de Dani)</b>
                <svg width={W2} height={H2 + 30} viewBox={`0 0 ${W2} ${H2 + 30}`} style={{ display: "block", marginTop: 8 }} aria-hidden>
                  {[0, 1, 2, 3].map((i) => (
                    <line key={i} x1="40" x2={W2 - 20} y1={20 + i * 60} y2={20 + i * 60} stroke={LINE} />
                  ))}
                  {[0, 7, 14].map((d) => (
                    <text key={d} x={px(d)} y={H2 + 10} fontSize="11" fill={MUTED} textAnchor="middle">
                      Día {d}
                    </text>
                  ))}
                  <polyline points={pts("f", 10)} fill="none" stroke={BAD} strokeWidth="3" />
                  <polyline points={pts("fl", 5)} fill="none" stroke={ELSA} strokeWidth="3" />
                  <circle cx={px(7)} cy={py(5, 10)} r="6" fill={WARN} opacity={drawn >= 7 ? 1 : 0} />
                  <circle cx={px(14)} cy={py(2, 10)} r="6" fill={WARN} opacity={drawn >= 14 ? 1 : 0} />
                </svg>
                <div style={{ display: "flex", gap: 16, fontSize: 12.5 }}>
                  <span style={{ color: BAD, fontWeight: 700 }}>━ Muletillas/min</span>
                  <span style={{ color: ELSA, fontWeight: 700 }}>━ Fluidez 1–5</span>
                  <span style={{ color: WARN, fontWeight: 700 }}>● Simulacro</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "34px 300px 120px 1fr", fontSize: 13 }}>
              {[
                ["", "Error", "Días", ""],
                ["5", "Presente perfecto (since/for)", "5", "⚠ Trabájalo mañana"],
                ["6", "at / in con empresas", "3", "⚠ Trabájalo mañana"],
                ["7", "the responsible of", "2", ""],
                ["8", "-teen / -ty", "1", ""],
                ["9", "actually = actualmente", "2", ""],
              ].map((r, i) =>
                r.map((c, j) => (
                  <span key={`${i}${j}`} style={{ height: 34, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: i === 0 ? "#f7f6fb" : j === 3 && c ? "#fdecea" : j === 0 ? "#faf9fd" : undefined, fontWeight: i === 0 || j === 3 ? 700 : 400, color: j === 3 ? BAD : j === 0 ? "#9a96ad" : INK, opacity: i === 0 ? 1 : inn(t, 16200 + i * 250, 300) }}>
                    {c}
                  </span>
                )),
              )}
            </div>
          )}
        </SheetShell>
      </AppWindow>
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
        { at: 3000, title: "Memorizar el texto", fix: "5 palabras clave", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Un folio entero leído en pantalla… y una palabra olvidada.</span>, good: <span style={{ fontSize: 13.5 }}>checkout · 18 % · 3 months · A/B · team</span> },
        { at: 8000, title: "Que te corrijan todo", fix: "3 errores por respuesta", bad: <b style={{ fontSize: 40, color: BAD }}>14</b>, good: <b style={{ fontSize: 40, color: OK }}>3</b> },
        { at: 13000, title: "Traducir en la cabeza", fix: "Sujeto + verbo, corto", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«I am the responsible of the area of payments of the company.»</span>, good: <span style={{ fontSize: 13.5 }}>«I lead payments.»</span> },
        { at: 18000, title: "Hablar rápido", fix: "Un poco más despacio", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>190 palabras en un minuto, sin pausas.</span>, good: <span style={{ fontSize: 13.5 }}>130 palabras, con una pausa antes de cada cifra.</span> },
      ]}
    />
  );
}

// ── 21 · El día de la entrevista ──────────────────────────
function DiaEntrevista({ t }: SceneProps) {
  const items = [
    { at: 0, k: "Chuleta junto a la cámara", d: "5 palabras por pregunta y tus frases de rescate." },
    { at: 5500, k: "Auriculares con micrófono", d: "La ventana de la llamada, justo debajo de la cámara." },
    { at: 10500, k: "10 minutos de calentamiento", d: "Tu pitch dos veces en voz alta. Nunca en frío." },
    { at: 15000, k: "Respira antes de responder", d: "Dos segundos de silencio suenan a seguridad." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <svg style={{ position: "absolute", left: 60, top: 70 }} width="620" height="520" viewBox="0 0 620 520" aria-hidden>
        <rect x="20" y="20" width="580" height="360" rx="18" fill="#2b2b36" stroke="rgba(255,255,255,.3)" strokeWidth="3" />
        <rect x="44" y="46" width="532" height="308" rx="8" fill="#1c1c24" />
        <circle cx="310" cy="33" r="6" fill={t > 1000 ? LIME : "#555"} />
        <path d="M0 400h620l-40 40H40z" fill="#3a3a48" />
        <circle cx="200" cy="200" r="50" fill={MAYA.col} />
        <text x="200" y="212" textAnchor="middle" fontSize="32" fontWeight="800" fill="#fff">
          MK
        </text>
        <rect x="380" y="250" width="170" height="90" rx="8" fill="#2b2b36" />
        <circle cx="465" cy="290" r="24" fill={DANI.col} />
        {t > 5500 && (
          <g opacity={inn(t, 5500, 500)}>
            <path d="M430 120a60 60 0 0 1 120 0" stroke="#fff" strokeWidth="8" fill="none" />
            <rect x="418" y="110" width="24" height="44" rx="10" fill="#fff" />
            <rect x="538" y="110" width="24" height="44" rx="10" fill="#fff" />
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 330, top: 4, width: 190, padding: 12, background: "#ffd54a", color: INK, borderRadius: 4, transform: "rotate(3deg)", boxShadow: "0 10px 30px rgba(0,0,0,.35)", fontSize: 13, lineHeight: 1.4, ...pop(inn(t, 600, 500)) }}>
        <b>#1 Pitch</b> fintech · checkout · 18 % · Portugal-Mexico · async
        <br />
        <b>Rescate</b> «Let me think for a second»
      </div>
      <div style={{ position: "absolute", left: 720, top: 90, width: 500, display: "grid", gap: 14 }}>
        {items.map((it, i) => (
          <div key={it.k} style={{ ...panel, position: "relative", padding: "14px 18px", ...rise(inn(t, it.at + 300, 500), 16), ...ring(t >= it.at && t < (items[i + 1]?.at ?? 20000)) }}>
            <b style={{ fontSize: 17 }}>
              <span style={{ color: LIME }}>0{i + 1}</span> {it.k}
            </b>
            <div style={{ fontSize: 14, color: "#3d3950", marginTop: 4 }}>{it.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 90, title: "Pitch · 0:58", body: <span>130 palabras · 5 bloques · 2 cifras del CV · puente final</span>, k: "mic" as GlyphKind },
    { at: 4500, x: 660, y: 90, title: "15 respuestas + chuleta", body: <span>5 palabras clave por respuesta · 6 frases de rescate · pósit junto a la cámara</span>, k: "doc" as GlyphKind },
    { at: 9000, x: 60, y: 340, title: "Entrevistador de voz", body: <span>Proyecto «Entrevista Quillfern» · 1.ª sesión analizada · 5 palabras para ELSA</span>, k: "chatgpt" as GlyphKind },
    { at: 13500, x: 660, y: 340, title: "14 citas en el calendario", body: <span>8:30 · 15 minutos · simulacros los días 7 y 14 · entrevista el 18</span>, k: "calendar" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 19, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 16, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={17000} min={3} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Pitch de 60 s, 15 respuestas y un entrevistador de voz que corrige"],
        ["El kit", "Hoja, documento, prompts, 50 palabras, calendario y chuleta"],
        ["Checklist", "Diagnóstico, pitch, respuestas, frases, voz, pronunciación y rutina"],
      ]}
      next="Negocia tu oferta remota con datos"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  diagnostico: Diagnostico,
  "pitch-estructura": PitchEstructura,
  "pitch-gpt": PitchGpt,
  preguntas: Preguntas,
  "respuestas-gpt": RespuestasGpt,
  "frases-tiempo": FrasesTiempo,
  "frases-reparar": FrasesReparar,
  "voz-config": VozConfig,
  "voz-sesion": VozSesion,
  "voz-transcripcion": VozTranscripcion,
  elsa: Elsa,
  "falsos-amigos": FalsosAmigos,
  rutina: Rutina,
  tracker: Tracker,
  errores: Errores,
  "dia-entrevista": DiaEntrevista,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (portada, «Tu turno», nota, errores, cierre)
// ══════════════════════════════════════════════════════════

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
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
        <circle cx="150" cy="150" r="120" stroke="url(#ie-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ie-ring" x1="0" x2="1">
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

