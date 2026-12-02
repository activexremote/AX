"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BOOKING_LINK, SCORE_FORMULA, STAGES } from "@/lib/challenges/videos/sistema-ventas-automatizado";

// ══════════════════════════════════════════════════════════
//  Challenge 07 · Crea tu primer sistema de ventas automatizado (PRO)
//  Las 22 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/sistema-ventas-automatizado.ts: los instantes de
//  aquí van atados a esos subtítulos.
//
//  Caso inventado: «Nexo Operaciones» y su fundadora «Lucía Ferrer». El
//  contacto de prueba, «Carla Núñez» de «Estudio Verde», también. Las
//  pantallas son recreaciones con nuestro trazo: ni logotipos ni capturas.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const WARN = "#ffb547";
const BAD = "#e4462f";
const VIOLET = "#5b4bf5";

const HS = "#ff7a59";
const HS_NAV = "#213343";
const HS_INK = "#33475b";
const HS_LINK = "#0091ae";
const HS_LINE = "#dfe3eb";
const CAL_INK = "#111827";
const MAKE = "#6d00cc";
const SHEET = "#188038";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

/** Formato español: 1.284 · 270,27 */
function es(n: number, dec = 0): string {
  const [i, d] = n.toFixed(dec).split(".");
  const int = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return d ? `${int},${d}` : int;
}

function count(t: number, a: number, b: number, from: number, to: number, dec = 0): number {
  const v = from + (to - from) * ease.out(prog(t, a, b));
  return dec ? v : Math.round(v);
}

// ══════════════════════════════════════════════════════════
//  Iconos de trazo propio (sugieren la herramienta, no la copian)
// ══════════════════════════════════════════════════════════
type GlyphKind = "hubspot" | "cal" | "make" | "gws" | "sheet" | "mail" | "card" | "dns";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "hubspot":
      return tile(
        "#fff0ea",
        <>
          <circle cx="22" cy="22" r="6.5" fill="none" stroke={HS} strokeWidth="3.4" />
          <path d="M22 15.5V9M17.4 17.4L11 11M27 27l5 5" stroke={HS} strokeWidth="3" strokeLinecap="round" />
          <circle cx="22" cy="8" r="2.6" fill={HS} />
          <circle cx="10" cy="10" r="2.4" fill={HS} />
        </>,
      );
    case "cal":
      return tile(
        CAL_INK,
        <>
          <rect x="9" y="11" width="22" height="19" rx="4" fill="none" stroke="#fff" strokeWidth="2.4" />
          <path d="M9 17h22M15 8v5M25 8v5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 24l3 3 6-6" stroke="#7cf0c2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "make":
      return tile(
        "#2a0d4d",
        <>
          <path d="M11 26L20 14L29 26" stroke="#c77dff" strokeWidth="2.4" fill="none" />
          <circle cx="11" cy="26" r="4" fill="#ff4fd8" />
          <circle cx="20" cy="14" r="4" fill="#a259ff" />
          <circle cx="29" cy="26" r="4" fill="#6d5dfc" />
        </>,
      );
    case "gws":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="3" fill="#fff" stroke="#dadce0" />
          <path d="M6 12l14 10 14-10" fill="none" stroke="#ea4335" strokeWidth="2.6" />
          <path d="M6 13v17h5V17z" fill="#4285f4" />
          <path d="M34 13v17h-5V17z" fill="#34a853" />
        </>,
      );
    case "sheet":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill={SHEET} />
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
    case "card":
      return tile(
        "#f1effa",
        <>
          <rect x="8" y="8" width="24" height="24" rx="3" fill="#fff" stroke={VIOLET} strokeWidth="2" />
          <path d="M12 15h16M12 20h16M12 25h9" stroke={VIOLET} strokeWidth="2.2" strokeLinecap="round" />
        </>,
      );
    case "dns":
      return tile(
        "#e8f1ff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#1a73e8" strokeWidth="2.4" />
          <path d="M9 20h22M20 9c-5 6-5 16 0 22M20 9c5 6 5 16 0 22" stroke="#1a73e8" strokeWidth="2" fill="none" />
        </>,
      );
  }
}

// ══════════════════════════════════════════════════════════
//  Piezas comunes
// ══════════════════════════════════════════════════════════

function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ring = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#sva-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="sva-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffc2b3" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Growth · PRO
        </span>
        <h1 style={{ fontSize: 56 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["HubSpot", "Cal.com", "Make", "Workspace"].map((p, i) => (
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

function tempTone(temp: string): "bad" | "warn" | "info" {
  return temp === "Caliente" ? "bad" : temp === "Templado" ? "warn" : "info";
}

/** Un campo de formulario de una herramienta: etiqueta y caja. */
function Field({ label, children, focus, color = HS, mono, style, h }: { label: ReactNode; children?: ReactNode; focus?: boolean; color?: string; mono?: boolean; style?: CSSProperties; h?: number }) {
  return (
    <div style={{ marginTop: 10, ...style }}>
      <small style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: "#516f90", marginBottom: 4 }}>{label}</small>
      <div
        style={{
          minHeight: h ?? 32,
          padding: "6px 10px",
          borderRadius: 6,
          border: `1px solid ${focus ? color : "#cbd6e2"}`,
          boxShadow: focus ? `0 0 0 3px ${color}33` : undefined,
          fontSize: 13,
          fontFamily: mono ? MONO : undefined,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 6,
          flexWrap: "wrap",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Toggle({ on, color = OK }: { on: boolean; color?: string }) {
  return (
    <i style={{ flex: "none", display: "inline-block", width: 32, height: 18, borderRadius: 9, background: on ? color : "#cfcbe3", position: "relative" }}>
      <i style={{ position: "absolute", top: 2, left: on ? 16 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
    </i>
  );
}

function Check({ on, color = HS }: { on: boolean; color?: string }) {
  return (
    <span style={{ flex: "none", width: 16, height: 16, borderRadius: 4, border: `2px solid ${on ? color : "#7c98b6"}`, background: on ? color : "#fff", color: "#fff", fontSize: 11, fontWeight: 800, display: "grid", placeItems: "center", lineHeight: 1 }}>
      {on ? "✓" : ""}
    </span>
  );
}

// ══════════════════════════════════════════════════════════
//  HubSpot (recreación)
// ══════════════════════════════════════════════════════════
const HS_DEFAULT = ["Cita programada", "Calificado para comprar", "Presentación programada", "Tomador de decisiones convencido", "Contrato enviado", "Cerrado ganado", "Cerrado perdido"];

function HubShell({ crumb, children, settings }: { crumb: ReactNode; children: ReactNode; settings?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f5f8fa", color: HS_INK }}>
      <nav style={{ width: 56, background: HS_NAV, display: "grid", alignContent: "start", justifyItems: "center", gap: 18, paddingTop: 14 }}>
        <span style={{ width: 24, height: 24, borderRadius: "50%", border: `3px solid ${HS}` }} />
        {["CRM", "Marketing", "Ventas", "Informes"].map((s, i) => (
          <i key={s} style={{ width: 22, height: 22, borderRadius: 6, background: i === 0 && !settings ? "#fff" : "rgba(255,255,255,.25)" }} />
        ))}
      </nav>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ height: 48, display: "flex", alignItems: "center", gap: 12, padding: "0 18px", background: "#fff", borderBottom: `1px solid ${HS_LINE}` }}>
          <span style={{ fontSize: 13, color: "#516f90" }}>{crumb}</span>
          <span style={{ marginLeft: "auto", fontSize: 12, padding: "5px 12px", border: "1px solid #cbd6e2", borderRadius: 6, color: "#7c98b6", width: 200 }}>Buscar en HubSpot</span>
          <span style={{ width: 22, height: 22, borderRadius: "50%", border: "2px solid #7c98b6" }} title="Ajustes" />
          <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#516f90", color: "#fff", fontSize: 12, display: "grid", placeItems: "center", fontWeight: 700 }}>LF</span>
        </div>
        {settings !== undefined && (
          <aside style={{ position: "absolute", left: 0, top: 48, bottom: 0, width: 200, background: "#fff", borderRight: `1px solid ${HS_LINE}`, padding: "14px 12px", fontSize: 12.5 }}>
            <b style={{ fontSize: 15 }}>Ajustes</b>
            {[
              ["Tu cuenta", ["Preferencias", "Notificaciones"]],
              ["Gestión de datos", ["Propiedades", "Objetos › Negocios", "Importar y exportar"]],
              ["Herramientas", ["Formularios", "Reuniones"]],
            ].map(([g, items]) => (
              <div key={g as string} style={{ marginTop: 14 }}>
                <small style={{ color: "#7c98b6", fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".06em" }}>{g as string}</small>
                {(items as string[]).map((it) => (
                  <div key={it} style={{ marginTop: 6, padding: "5px 8px", borderRadius: 4, background: it === settings ? "#eaf0f6" : undefined, fontWeight: it === settings ? 700 : 400, borderLeft: it === settings ? `3px solid ${HS}` : "3px solid transparent" }}>
                    {it}
                  </div>
                ))}
              </div>
            ))}
          </aside>
        )}
        {children}
      </div>
    </div>
  );
}

type Deal = { co: string; n: string; v: number; score?: number };

function DealCard({ d, hot, style, small }: { d: Deal; hot?: boolean; style?: CSSProperties; small?: boolean }) {
  return (
    <div style={{ minWidth: 0, overflow: "hidden", padding: small ? "6px 8px" : "9px 11px", borderRadius: 7, background: "#fff", border: `1px solid ${hot ? HS : HS_LINE}`, boxShadow: hot ? "0 8px 24px rgba(255,122,89,.35)" : "0 1px 2px rgba(0,0,0,.05)", fontSize: small ? 11 : 12.5, color: HS_INK, ...style }}>
      <b style={{ display: "block", color: HS_LINK, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.co} · Diagnóstico</b>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 4, marginTop: 2 }}>
        <span style={{ color: "#516f90", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.n}</span>
        {d.score !== undefined && <Tag tone={d.score >= 60 ? "bad" : d.score >= 35 ? "warn" : "info"} style={{ fontSize: 10, padding: "1px 6px" }}>{d.score}</Tag>}
      </div>
      <div style={{ marginTop: 3, fontWeight: 700 }}>{es(d.v)} €</div>
    </div>
  );
}

// Los 12 negocios del CSV de ejemplo, por etapa.
const BOARD: Deal[][] = [
  [
    { co: "Ámbar Studio", n: "Nil Serra", v: 900, score: 5 },
    { co: "Cometa Studio", n: "Pau Ferrer", v: 2400, score: 65 },
  ],
  [
    { co: "Marea Films", n: "Óscar Pujol", v: 2400, score: 55 },
    { co: "Pólvora Lab", n: "Leire Blanco", v: 2400, score: 60 },
    { co: "Onda Media", n: "Marc Vidal", v: 9000, score: 50 },
  ],
  [
    { co: "Estudio Verde", n: "Carla Núñez", v: 5400, score: 95 },
    { co: "Tinta Digital", n: "Irene Gómez", v: 5400, score: 80 },
  ],
  [
    { co: "Kiwi Social", n: "Eva Lorente", v: 9000, score: 90 },
    { co: "Nube Lab", n: "Sara Iglesias", v: 5400, score: 85 },
  ],
  [{ co: "Raíz Branding", n: "Jon Arrieta", v: 9000, score: 90 }],
  [{ co: "Faro Creativo", n: "Aitana Ruiz", v: 5400, score: 75 }],
  [{ co: "Brote Agency", n: "Teo Marín", v: 900, score: 35 }],
];

// ══════════════════════════════════════════════════════════
//  Hoja de cálculo (recreación tipo Google Sheets)
// ══════════════════════════════════════════════════════════
type Cell = { v: ReactNode; fill?: string; b?: boolean; r?: boolean; c?: string; mono?: boolean };
const SHEET_TABS = ["Instrucciones", "Supuestos", "Embudo", "Scoring", "Créditos Make", "Escenarios", "Dashboard"];

function Sheet({ tab, cellRef, formula, cols, rows, rowAt, t, hl, children }: { tab: string; cellRef: string; formula: ReactNode; cols: number[]; rows: Cell[][]; rowAt?: (i: number) => number; t: number; hl?: [number, number]; children?: ReactNode }) {
  const letters = "ABCDEFGHIJK";
  const RH = 27;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 12.5 }}>
      <div style={{ height: 34, display: "flex", alignItems: "center", gap: 10, padding: "0 12px" }}>
        <Glyph k="sheet" size={22} />
        <b style={{ fontSize: 14 }}>nexo-sistema-ventas</b>
        <span style={{ color: "#5f6368", fontSize: 12 }}>Archivo · Editar · Ver · Insertar · Formato · Datos · Herramientas</span>
      </div>
      <div style={{ height: 30, display: "flex", alignItems: "center", borderTop: "1px solid #e0e0e0", borderBottom: "1px solid #e0e0e0", background: "#f8f9fa" }}>
        <span style={{ width: 70, textAlign: "center", fontWeight: 700, borderRight: "1px solid #e0e0e0", lineHeight: "30px" }}>{cellRef}</span>
        <i style={{ padding: "0 10px", color: "#5f6368", fontStyle: "italic" }}>fx</i>
        <span style={{ fontFamily: MONO, fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden" }}>{formula}</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 64, right: 0, bottom: 32, overflow: "hidden" }}>
        <div style={{ display: "flex", height: 22, background: "#f8f9fa", borderBottom: "1px solid #e0e0e0", color: "#5f6368", fontSize: 11 }}>
          <span style={{ width: 36, flex: "none", borderRight: "1px solid #e0e0e0" }} />
          {cols.map((w, i) => (
            <span key={i} style={{ width: w, flex: "none", textAlign: "center", lineHeight: "22px", borderRight: "1px solid #e0e0e0" }}>
              {letters[i]}
            </span>
          ))}
        </div>
        {rows.map((r, i) => {
          const at = rowAt ? rowAt(i) : 0;
          const p = inn(t, at, 300);
          return (
            <div key={i} style={{ display: "flex", height: RH, borderBottom: "1px solid #eee", opacity: 0.15 + p * 0.85 }}>
              <span style={{ width: 36, flex: "none", textAlign: "center", lineHeight: `${RH}px`, color: "#5f6368", fontSize: 11, background: "#f8f9fa", borderRight: "1px solid #e0e0e0" }}>{i + 1}</span>
              {cols.map((w, j) => {
                const c = r[j];
                const sel = hl && hl[0] === i && hl[1] === j;
                return (
                  <span
                    key={j}
                    style={{
                      width: w,
                      flex: "none",
                      padding: "0 6px",
                      lineHeight: `${RH}px`,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      borderRight: "1px solid #eee",
                      textAlign: c?.r ? "right" : "left",
                      background: c?.fill,
                      fontWeight: c?.b ? 700 : 400,
                      color: c?.c,
                      fontFamily: c?.mono ? MONO : undefined,
                      outline: sel ? `2px solid #1a73e8` : undefined,
                      outlineOffset: -2,
                    }}
                  >
                    {p > 0.05 ? c?.v : null}
                  </span>
                );
              })}
            </div>
          );
        })}
        {children}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 32, display: "flex", alignItems: "center", gap: 2, padding: "0 10px", background: "#f8f9fa", borderTop: "1px solid #e0e0e0", fontSize: 12 }}>
        {SHEET_TABS.map((s) => (
          <span key={s} style={{ padding: "6px 12px", borderRadius: "0 0 6px 6px", background: s === tab ? "#fff" : undefined, color: s === tab ? SHEET : "#5f6368", fontWeight: s === tab ? 700 : 400, boxShadow: s === tab ? "0 2px 0 #188038 inset" : undefined }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

const IN = "#fff4dc";

// ══════════════════════════════════════════════════════════
//  Make (recreación)
// ══════════════════════════════════════════════════════════
type ModKind = "hubspot" | "tools" | "router" | "gmail" | "webhook" | "clock" | "note";
type Mod = { k: ModKind; app: string; act: string; x: number; y: number; at: number; n?: number };

const MOD_COLOR: Record<ModKind, string> = {
  hubspot: "#ff7a59",
  tools: "#8b8b9e",
  router: "#a7a2c2",
  gmail: "#ea4335",
  webhook: "#c13584",
  clock: "#6d00cc",
  note: "#ff7a59",
};

function ModIcon({ k }: { k: ModKind }) {
  const s = { stroke: "#fff", strokeWidth: 2.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (k) {
    case "hubspot":
    case "note":
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <circle cx="18" cy="19" r="6" {...s} />
          <path d="M18 13V7M13.6 14.6L9 10" {...s} />
          <circle cx="18" cy="6" r="2" fill="#fff" />
          {k === "note" && <path d="M24 25h6M27 22v6" {...s} />}
        </svg>
      );
    case "tools":
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <path d="M8 26l10-10M20 8a6 6 0 0 0 6 8l-3 3-6-6 3-5z" {...s} />
          <path d="M22 22h6M25 19v6" {...s} />
        </svg>
      );
    case "router":
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <path d="M6 17h8l6-8h8M14 17l6 8h8M14 17h14" {...s} />
        </svg>
      );
    case "gmail":
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <rect x="6" y="9" width="22" height="16" rx="2" {...s} />
          <path d="M7 10l10 8 10-8" {...s} />
        </svg>
      );
    case "webhook":
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <circle cx="17" cy="10" r="3.5" {...s} />
          <circle cx="9" cy="24" r="3.5" {...s} />
          <circle cx="25" cy="24" r="3.5" {...s} />
          <path d="M15 13l-5 8M19 13l5 8M12.5 24h9" {...s} />
        </svg>
      );
    case "clock":
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <circle cx="17" cy="17" r="10" {...s} />
          <path d="M17 11v6l4 3" {...s} />
        </svg>
      );
  }
}

const MR = 34; // radio del módulo

function MakeCanvas({ t, name, mods, edges, flows = [], bubbles = {}, schedule, children }: { t: number; name: string; mods: Mod[]; edges: [number, number][]; flows?: [number, number][]; bubbles?: Record<number, number>; schedule?: ReactNode; children?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f8f7fb", backgroundImage: "radial-gradient(#dedbe8 1px, transparent 1px)", backgroundSize: "22px 22px", color: INK }}>
      <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", background: "#fff", borderBottom: `1px solid ${LINE}` }}>
        <Glyph k="make" size={24} />
        <b style={{ fontSize: 14 }}>{name}</b>
        <span style={{ marginLeft: "auto", fontSize: 12, color: MUTED }}>Escenarios › Nexo · Ventas</span>
        <Tag tone="mute">eu1.make.com</Tag>
      </div>
      <svg width="1160" height="560" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
        {edges.map(([a, b], i) => {
          const A = mods[a];
          const B = mods[b];
          const p = prog(t, B.at - 300, B.at + 300);
          if (p <= 0) return null;
          const mx = A.x + (B.x - A.x) * 0.5;
          const d = A.y === B.y ? `M${A.x} ${A.y} L${A.x + (B.x - A.x) * p} ${B.y}` : `M${A.x} ${A.y} C${mx} ${A.y}, ${mx} ${B.y}, ${A.x + (B.x - A.x) * p} ${A.y + (B.y - A.y) * p}`;
          return <path key={i} d={d} stroke="#c9c2dc" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" fill="none" />;
        })}
        {flows.map(([e, at], i) => {
          const [a, b] = edges[e];
          const A = mods[a];
          const B = mods[b];
          const p = prog(t, at, at + 650);
          if (p <= 0 || p >= 1) return null;
          return <circle key={`f${i}`} cx={A.x + (B.x - A.x) * p} cy={A.y + (B.y - A.y) * ease.inOut(p)} r="7" fill={MAKE} />;
        })}
      </svg>
      {mods.map((m, i) => {
        const p = inn(t, m.at, 500);
        if (p <= 0) return null;
        const b = bubbles[i];
        const lit = b !== undefined && t >= b;
        return (
          <div key={i} style={{ position: "absolute", left: m.x - 60, top: m.y - MR, width: 120, textAlign: "center", ...pop(p) }}>
            <div style={{ position: "relative", margin: "0 auto", width: MR * 2, height: MR * 2, borderRadius: "50%", background: MOD_COLOR[m.k], display: "grid", placeItems: "center", boxShadow: lit ? `0 0 0 4px ${OK}55, 0 8px 20px rgba(0,0,0,.18)` : "0 8px 20px rgba(0,0,0,.18)" }}>
              <ModIcon k={m.k} />
              {m.n !== undefined && <span style={{ position: "absolute", left: -6, bottom: -4, minWidth: 20, height: 20, padding: "0 4px", borderRadius: 10, background: "#fff", border: `1px solid ${LINE}`, color: MUTED, fontSize: 10.5, fontWeight: 700, display: "grid", placeItems: "center" }}>{m.n}</span>}
              {lit && <span style={{ position: "absolute", right: -6, top: -6, minWidth: 22, height: 22, borderRadius: 11, background: OK, color: "#fff", fontSize: 12, fontWeight: 800, display: "grid", placeItems: "center", ...pop(inn(t, b, 300)) }}>1</span>}
            </div>
            <b style={{ display: "block", marginTop: 6, fontSize: 12.5 }}>{m.app}</b>
            <small style={{ display: "block", color: MUTED, fontSize: 11, lineHeight: 1.25 }}>{m.act}</small>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 16, bottom: 14, display: "flex", gap: 10, alignItems: "center" }}>
        <span style={{ padding: "9px 16px", borderRadius: 999, background: MAKE, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>▶ Run once</span>
        {schedule}
      </div>
      {children}
    </div>
  );
}

function ModPanel({ t, at, until, x, y, w = 360, title, rows }: { t: number; at: number; until: number; x: number; y: number; w?: number; title: ReactNode; rows: [string, ReactNode][] }) {
  const o = window_(t, at, until, 300);
  if (o <= 0) return null;
  return (
    <div style={{ ...panel, left: x, top: y, width: w, padding: 16, opacity: o, transform: `scale(${0.96 + o * 0.04})`, zIndex: 5 }}>
      <b style={{ fontSize: 14 }}>{title}</b>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ marginTop: 9, ...rise(inn(t, at + 250 + i * 380, 300), 6) }}>
          <small style={{ color: MUTED, fontSize: 11.5 }}>{k}</small>
          <div style={{ marginTop: 3, padding: "6px 9px", borderRadius: 7, border: `1px solid ${LINE}`, fontSize: 12.5, fontFamily: typeof v === "string" && v.includes("{{") ? MONO : undefined, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

function Pill({ children, c = MAKE }: { children: ReactNode; c?: string }) {
  return <span style={{ display: "inline-block", padding: "0 6px", borderRadius: 5, background: `${c}1f`, color: c, fontWeight: 700, fontFamily: MONO, fontSize: "0.92em" }}>{children}</span>;
}

// ══════════════════════════════════════════════════════════
//  Cal.com (recreación)
// ══════════════════════════════════════════════════════════
function CalShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f9fafb", color: CAL_INK }}>
      <aside style={{ width: 200, background: "#fff", borderRight: "1px solid #e5e7eb", padding: "16px 12px", fontSize: 13 }}>
        <b style={{ fontSize: 16, letterSpacing: "-.02em" }}>Cal.com</b>
        {["Tipos de evento", "Reservas", "Disponibilidad", "Routing", "Flujos de trabajo", "Ajustes"].map((s) => (
          <div key={s} style={{ marginTop: 8, padding: "7px 10px", borderRadius: 6, background: s === active ? "#f3f4f6" : undefined, fontWeight: s === active ? 700 : 500, color: s === active ? CAL_INK : "#4b5563" }}>
            {s}
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Bandeja de entrada
// ══════════════════════════════════════════════════════════
function Inbox({ t, at, subject, children }: { t: number; at: number; subject: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK }}>
      <aside style={{ width: 250, borderRight: `1px solid ${LINE}`, background: "#f6f8fc" }}>
        {[
          { f: "Lucía Ferrer", s: subject, on: true },
          { f: "Equipo", s: "Notas del lunes", on: false },
          { f: "Facturas", s: "Tu factura de noviembre", on: false },
        ].map((m, i) => (
          <div key={i} style={{ padding: "11px 14px", borderBottom: `1px solid ${LINE}`, background: m.on ? "#fff" : undefined, ...(i === 0 ? rise(inn(t, at, 400), -12) : {}) }}>
            <b style={{ fontSize: 13 }}>{m.f}</b>
            <div style={{ fontSize: 12, color: m.on ? INK : MUTED, fontWeight: m.on ? 700 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.s}</div>
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, padding: "18px 24px", fontSize: 13.5, lineHeight: 1.55, ...rise(inn(t, at + 500, 500), 10) }}>
        <b style={{ fontSize: 18 }}>{subject}</b>
        <div style={{ color: MUTED, fontSize: 12, margin: "4px 0 12px" }}>De: Lucía Ferrer &lt;lucia@nexoops.es&gt; · para: carla.nunez@example.com</div>
        {children}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  01 · Intro
// ══════════════════════════════════════════════════════════
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Crea tu primer sistema de ventas automatizado" />;
}

// ══════════════════════════════════════════════════════════
//  02 · El resultado
// ══════════════════════════════════════════════════════════
function Resultado({ t }: SceneProps) {
  const cols = ["Nuevo lead", "Enlace enviado", "Reunión agendada", "Propuesta enviada"];
  const col = t < 10500 ? 0 : t < 16000 ? track(t, [[10500, 0], [11700, 1]]) : track(t, [[16000, 1], [17200, 2]]);
  const card = { co: "Estudio Verde", n: "Carla Núñez", v: 5400, score: 95 };
  const cardOn = inn(t, 4800, 500);
  const fill = (s: string, at: number) => typed(s, t, at, 30);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 38 }}>
        Del formulario a la reunión, <em>sin tocar nada</em>
      </h2>
      {/* Formulario */}
      <div style={{ ...panel, left: 40, top: 112, width: 280, padding: 16, ...rise(inn(t, 0, 500), 20), boxShadow: t < 4200 ? "0 0 0 3px #ff8a6a, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
        <small style={{ color: VIOLET, fontWeight: 800, fontSize: 11 }}>1 · FORMULARIO</small>
        <b style={{ display: "block", fontSize: 15, margin: "4px 0 6px" }}>Pide tu diagnóstico</b>
        {[
          ["Nombre", "Carla Núñez", 600],
          ["Empresa", "Estudio Verde", 1100],
          ["Equipo", "6-15 personas", 1600],
          ["Presupuesto", "1.500-3.000 €/mes", 2000],
          ["Urgencia", "Este mes", 2500],
        ].map(([k, v, at]) => (
          <div key={k as string} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "5px 0", borderBottom: `1px solid ${LINE}`, fontSize: 12.5 }}>
            <span style={{ color: MUTED }}>{k}</span>
            <b>{fill(v as string, at as number)}</b>
          </div>
        ))}
        <div style={{ marginTop: 8, padding: 8, borderRadius: 8, background: "#f7f6fb", fontSize: 12, minHeight: 34 }}>{fill("«Perdemos horas pasando briefs de un sitio a otro»", 2900)}</div>
      </div>
      {/* HubSpot */}
      <div style={{ ...panel, left: 340, top: 112, width: 280, padding: 16, ...pop(inn(t, 4200, 500)), boxShadow: t >= 4200 && t < 9800 ? "0 0 0 3px #ff8a6a, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="hubspot" size={26} />
          <small style={{ color: HS, fontWeight: 800, fontSize: 11 }}>2 · CRM</small>
        </div>
        <b style={{ display: "block", fontSize: 16, marginTop: 8 }}>Carla Núñez</b>
        <small style={{ color: MUTED, fontSize: 12 }}>Estudio Verde · carla.nunez@example.com</small>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
          <svg width="74" height="74" viewBox="0 0 74 74" aria-hidden>
            <circle cx="37" cy="37" r="30" stroke="#f1effa" strokeWidth="8" fill="none" />
            <circle cx="37" cy="37" r="30" stroke={BAD} strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={188.5} strokeDashoffset={188.5 * (1 - 0.95 * ease.out(prog(t, 5200, 7600)))} transform="rotate(-90 37 37)" />
            <text x="37" y="44" textAnchor="middle" fontSize="22" fontWeight="800" fill={INK}>
              {count(t, 5200, 7600, 0, 95)}
            </text>
          </svg>
          <div style={{ display: "grid", gap: 4 }}>
            <small style={{ color: MUTED, fontSize: 12 }}>Lead score</small>
            <Tag tone="bad" style={{ opacity: inn(t, 7600, 300) }}>Caliente</Tag>
            <small style={{ color: MUTED, fontSize: 12, opacity: inn(t, 8000, 300) }}>Negocio: 5.400 €</small>
          </div>
        </div>
      </div>
      {/* Email */}
      <div style={{ ...panel, left: 640, top: 112, width: 300, padding: 16, ...pop(inn(t, 9800, 500)), boxShadow: t >= 9800 && t < 15200 ? "0 0 0 3px #ff8a6a, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="gws" size={26} />
          <small style={{ color: "#1a73e8", fontWeight: 800, fontSize: 11 }}>3 · EMAIL · 14 MIN DESPUÉS</small>
        </div>
        <b style={{ display: "block", fontSize: 13.5, marginTop: 8 }}>Carla, tu diagnóstico de operaciones (30 min)</b>
        <p style={{ margin: "6px 0", fontSize: 12, lineHeight: 1.45, color: "#3d3950" }}>
          Me contabas que lo que más tiempo os quita es: <b>«Perdemos horas pasando briefs…»</b>
        </p>
        <div style={{ padding: "6px 8px", borderRadius: 6, background: "#eef5ff", fontFamily: MONO, fontSize: 10.5, color: "#1a73e8", wordBreak: "break-all" }}>
          cal.com/nexoops/diagnostico?name=Carla…&amp;deal_id=18273645012
        </div>
      </div>
      {/* Cal.com */}
      <div style={{ ...panel, left: 960, top: 112, width: 280, padding: 16, ...pop(inn(t, 15200, 500)), boxShadow: t >= 15200 && t < 19000 ? "0 0 0 3px #ff8a6a, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="cal" size={26} />
          <small style={{ color: CAL_INK, fontWeight: 800, fontSize: 11 }}>4 · RESERVA</small>
        </div>
        <b style={{ display: "block", fontSize: 14, marginTop: 8 }}>Diagnóstico de 30 min</b>
        <small style={{ color: MUTED, fontSize: 12 }}>Jueves 4 dic · 9:30 · Europe/Madrid</small>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginTop: 10 }}>
          {["9:30", "10:10", "16:00"].map((s, i) => (
            <span key={s} style={{ padding: "6px 0", textAlign: "center", borderRadius: 6, fontSize: 12, fontWeight: 700, border: `1px solid ${CAL_INK}`, background: i === 0 && t > 15900 ? CAL_INK : "#fff", color: i === 0 && t > 15900 ? "#fff" : CAL_INK }}>
              {s}
            </span>
          ))}
        </div>
        <Tag tone="ok" style={{ marginTop: 10, opacity: inn(t, 16200, 300) }}>✓ Webhook enviado a Make</Tag>
      </div>
      {/* Pipeline */}
      <div style={{ position: "absolute", left: 40, top: 400, width: 1200, height: 230, borderRadius: 18, background: "#f5f8fa", padding: 14, ...rise(inn(t, 4200, 600), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: HS_INK, fontSize: 13, marginBottom: 10 }}>
          <Glyph k="hubspot" size={20} /> <b>Negocios · Ventas Nexo</b>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {cols.map((c, i) => (
            <div key={c} style={{ width: 282, height: 160, borderRadius: 8, background: "#eaf0f6", padding: 8, color: HS_INK }}>
              <b style={{ fontSize: 12.5 }}>{c}</b>
              {i === 1 && t > 19000 && (
                <div style={{ marginTop: 92, ...rise(inn(t, 19000, 500), 8) }}>
                  <Tag tone="warn">Día 3 sin reservar → 1 recordatorio</Tag>
                </div>
              )}
            </div>
          ))}
        </div>
        {cardOn > 0 && (
          <DealCard d={card} hot style={{ position: "absolute", left: 22 + col * 294, top: 76, width: 266, ...pop(cardOn), transform: `${pop(cardOn).transform} rotate(${Math.sin(((col % 1) || 0) * Math.PI) * 3}deg)` }} />
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  03 · Comparativa de herramientas
// ══════════════════════════════════════════════════════════
const COMPARE: { job: string; at: number; pick: [string, string]; alts: [string, string][]; why: string }[] = [
  { job: "CRM + formulario", at: 4000, pick: ["HubSpot Smart CRM", "Free · 2 usuarios"], alts: [["Pipedrive", "14 días · desde 14 $"], ["Attio", "Free · sin formularios"]], why: "Formulario, propiedades y pipeline gratis" },
  { job: "Agenda", at: 10500, pick: ["Cal.com", "Free · webhooks"], alts: [["Calendly", "Webhooks de pago"], ["HubSpot Meetings", "Free · 1 enlace"]], why: "Único gratuito con webhooks" },
  { job: "Automatización", at: 16500, pick: ["Make", "Core ≈ 9 $/mes"], alts: [["Zapier", "Free: 2 pasos"], ["n8n", "Cloud 20 €/mes"]], why: "Router, filtros y webhooks" },
  { job: "Correo", at: 22500, pick: ["Google Workspace", "6,80 €/usuario"], alts: [["Brevo", "Free · 300/día"], ["Microsoft 365", "6,07 €/usuario"]], why: "Tu dominio + DKIM" },
];

function Comparativa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40, fontSize: 38 }}>
        3 opciones por trabajo · <em>elegimos una</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 116, width: 1160, padding: "10px 18px 14px", ...rise(inn(t, 300, 600), 30) }}>
        <div style={{ display: "grid", gridTemplateColumns: "170px 260px 220px 220px 1fr", gap: 10, padding: "8px 0", fontSize: 12, fontWeight: 800, color: MUTED, letterSpacing: ".06em", textTransform: "uppercase", borderBottom: `1px solid ${LINE}` }}>
          <span>Trabajo</span>
          <span style={{ color: OK }}>La elegida</span>
          <span>Alternativa</span>
          <span>Alternativa</span>
          <span>Por qué gana</span>
        </div>
        {COMPARE.map((r) => {
          const p = inn(t, r.at, 500);
          const chosen = t > r.at + 2600;
          return (
            <div key={r.job} style={{ display: "grid", gridTemplateColumns: "170px 260px 220px 220px 1fr", gap: 10, alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${LINE}`, opacity: 0.18 + p * 0.82 }}>
              <b style={{ fontSize: 17 }}>{r.job}</b>
              <div style={{ padding: "10px 12px", borderRadius: 12, border: `2px solid ${chosen ? OK : LINE}`, background: chosen ? "#f1fbf8" : "#fff", position: "relative" }}>
                <b style={{ display: "block", fontSize: 15.5 }}>{r.pick[0]}</b>
                <small style={{ color: MUTED }}>{r.pick[1]}</small>
                {chosen && <span style={{ position: "absolute", right: 10, top: 12, width: 24, height: 24, borderRadius: "50%", background: OK, color: "#fff", fontWeight: 800, display: "grid", placeItems: "center", ...pop(inn(t, r.at + 2600, 400)) }}>✓</span>}
              </div>
              {r.alts.map(([n, s], i) => (
                <div key={n} style={{ padding: "10px 12px", borderRadius: 12, border: `1px solid ${LINE}`, opacity: chosen ? 0.55 : 1, ...rise(inn(t, r.at + 700 + i * 500, 400), 8) }}>
                  <b style={{ display: "block", fontSize: 14.5 }}>{n}</b>
                  <small style={{ color: MUTED }}>{s}</small>
                </div>
              ))}
              <span style={{ fontSize: 15, fontWeight: 700, color: chosen ? "#0b7a6b" : MUTED }}>{chosen ? r.why : "…"}</span>
            </div>
          );
        })}
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Precios publicados y comprobados el 2 dic 2026. Enlaces de alta y descuentos, en la ficha del challenge.</small>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  04 · Arquitectura
// ══════════════════════════════════════════════════════════
type Node = { l: string; s: string; c: string };
const LANES: { id: string; title: string; sub: string; at: number; y: number; nodes: Node[] }[] = [
  {
    id: "01",
    title: "Entrada de leads",
    sub: "cada 30 min · L–V 8–20 h",
    at: 4500,
    y: 150,
    nodes: [
      { l: "Formulario", s: "HubSpot", c: HS },
      { l: "Puntuar", s: "switch() 0–100", c: "#8b8b9e" },
      { l: "Contacto + negocio", s: "Nuevo lead", c: HS },
      { l: "Router", s: "caliente · templado · frío", c: "#a7a2c2" },
      { l: "Email", s: "enlace rellenado", c: "#ea4335" },
      { l: "Etapa", s: "Enlace enviado", c: HS },
    ],
  },
  {
    id: "02",
    title: "Reservas",
    sub: "instantáneo · webhook",
    at: 9500,
    y: 330,
    nodes: [
      { l: "Webhook", s: "Cal.com", c: "#c13584" },
      { l: "Router", s: "creada · cancelada", c: "#a7a2c2" },
      { l: "Etapa", s: "Reunión agendada", c: HS },
      { l: "Nota", s: "fecha + objetivo", c: HS },
    ],
  },
  {
    id: "03",
    title: "Seguimiento",
    sub: "L–V 9:00",
    at: 14500,
    y: 510,
    nodes: [
      { l: "Reloj", s: "9:00", c: MAKE },
      { l: "Buscar negocios", s: "+3 días sin reservar", c: HS },
      { l: "Recordatorio", s: "1 solo email", c: "#ea4335" },
      { l: "Marcar", s: "seguimiento_d3", c: HS },
    ],
  },
];

function Arquitectura({ t }: SceneProps) {
  const X0 = 330;
  const DX = 158;
  const link = prog(t, 18500, 20500);
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 36, color: INK }}>
        3 escenarios de Make · <em>uno por trabajo</em>
      </h2>
      {LANES.map((ln) => {
        const p = inn(t, ln.at, 600);
        return (
          <div key={ln.id} style={{ opacity: 0.2 + p * 0.8 }}>
            <div style={{ ...panel, left: 40, top: ln.y - 46, width: 250, padding: "14px 16px", borderRadius: 14 }}>
              <small style={{ color: MAKE, fontWeight: 800 }}>ESCENARIO {ln.id}</small>
              <b style={{ display: "block", fontSize: 19 }}>{ln.title}</b>
              <small style={{ color: MUTED }}>{ln.sub}</small>
            </div>
            <svg width="1280" height="720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
              <path d={`M${X0} ${ln.y} H${X0 + (ln.nodes.length - 1) * DX * prog(t, ln.at, ln.at + 2400)}`} stroke="#c9c2dc" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
            </svg>
            {ln.nodes.map((n, i) => (
              <div key={i} style={{ position: "absolute", left: X0 + i * DX - 70, top: ln.y - 28, width: 140, textAlign: "center", ...pop(inn(t, ln.at + i * 380, 450)) }}>
                <span style={{ display: "inline-grid", placeItems: "center", width: 56, height: 56, borderRadius: "50%", background: n.c, color: "#fff", fontWeight: 800, fontSize: 18, boxShadow: "0 8px 18px rgba(0,0,0,.16)" }}>{i + 1}</span>
                <b style={{ display: "block", fontSize: 13.5, marginTop: 6, color: INK }}>{n.l}</b>
                <small style={{ display: "block", fontSize: 11.5, color: MUTED }}>{n.s}</small>
              </div>
            ))}
          </div>
        );
      })}
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <path d={`M${X0 + 4 * DX} ${150 + 32} C ${X0 + 4 * DX} 270, ${X0} 220, ${X0} ${330 - 30}`} stroke={BAD} strokeWidth="3" strokeDasharray="8 8" fill="none" pathLength={1} style={{ strokeDasharray: `${link} 1`, opacity: link > 0 ? 1 : 0 }} />
      </svg>
      {link > 0 && (
        <div style={{ position: "absolute", left: 400, top: 232, padding: "8px 14px", borderRadius: 999, background: BAD, color: "#fff", fontWeight: 800, fontSize: 14, ...pop(inn(t, 19300, 500)) }}>
          deal_id viaja en el enlace de reserva
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  05 · Enlaces y cuentas
// ══════════════════════════════════════════════════════════
const ACCOUNTS: { k: GlyphKind; title: string; url: string; tip: string; at: number }[] = [
  { k: "hubspot", title: "HubSpot · CRM gratuito", url: "app.hubspot.com/signup-hubspot/crm", tip: "Si te ofrece región de datos, elige UE", at: 3600 },
  { k: "cal", title: "Cal.com · plan Free", url: "app.cal.com/signup", tip: "Conecta Google Calendar en el paso 2", at: 7600 },
  { k: "make", title: "Make · Free para construir", url: "make.com/en/register", tip: "Región EU: no se cambia después", at: 11600 },
  { k: "gws", title: "Google Workspace · Business Starter", url: "workspace.google.com/business/signup/welcome", tip: "Con tu dominio · 14 días de prueba", at: 16200 },
];

function Cuentas({ t }: SceneProps) {
  const region = t > 12400;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 760, padding: "26px 30px", ...rise(inn(t, 0, 600), 30) }}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-.03em" }}>Abre estas cuatro pestañas</h3>
        {ACCOUNTS.map((a, i) => {
          const done = t > a.at + 900;
          const on = t > a.at;
          return (
            <div key={a.url} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", marginTop: 10, borderRadius: 14, border: `1px solid ${done ? "#bfe7dd" : on ? VIOLET : LINE}`, background: done ? "#f1fbf8" : "#fff", ...rise(inn(t, 400 + i * 250), 10) }}>
              <span style={{ width: 26, height: 26, borderRadius: 7, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", fontWeight: 800, display: "grid", placeItems: "center" }}>{done ? "✓" : ""}</span>
              <Glyph k={a.k} size={34} />
              <span style={{ flex: 1, display: "grid" }}>
                <b style={{ fontSize: 16.5 }}>{a.title}</b>
                <span style={{ fontFamily: MONO, fontSize: 12.5, color: "#1a73e8" }}>{a.url}</span>
              </span>
              <small style={{ width: 210, color: MUTED, fontSize: 12.5, textAlign: "right", opacity: inn(t, a.at + 500, 400) }}>{a.tip}</small>
            </div>
          );
        })}
        <div style={{ marginTop: 14, fontSize: 13, color: MUTED, opacity: inn(t, 21000, 500) }}>Todos los enlaces exactos, con planes y descuentos comprobados, en la ficha del challenge.</div>
      </div>
      {/* Detalle: la región de Make */}
      <div style={{ ...panel, left: 860, top: 140, width: 360, padding: 20, ...pop(inn(t, 11600, 500)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="make" size={26} />
          <b>Crear cuenta</b>
        </div>
        <Field label="Email de trabajo" color={MAKE}>lucia@nexoops.es</Field>
        <Field label="Contraseña (12+ caracteres)" color={MAKE}>••••••••••••••</Field>
        <small style={{ display: "block", marginTop: 12, fontSize: 11.5, fontWeight: 700, color: "#516f90" }}>Región de alojamiento</small>
        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          {["EU", "US"].map((r) => (
            <span key={r} style={{ flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 8, fontWeight: 800, border: `2px solid ${r === "EU" && region ? MAKE : LINE}`, background: r === "EU" && region ? "#f4ecff" : "#fff", color: r === "EU" && region ? MAKE : MUTED }}>
              {r}
            </span>
          ))}
        </div>
        <Tag tone="warn" style={{ marginTop: 12, opacity: inn(t, 13000, 400) }}>No se puede cambiar después</Tag>
      </div>
      <div style={{ ...panel, left: 860, top: 470, width: 360, padding: 18, ...pop(inn(t, 16200, 500)) }}>
        <b style={{ fontSize: 14 }}>¿Por qué no tu @gmail.com?</b>
        <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.45, color: "#3d3950" }}>Make te obliga a crear un proyecto propio de Google Cloud para conectarlo, y tus emails no salen desde tu dominio.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [900, 650]],
          [3400, [500, 214]],
          [7400, [500, 290]],
          [11400, [500, 366]],
          [12200, [946, 384]],
          [15900, [500, 442]],
          [18500, [700, 640]],
        ]}
        clicks={[3600, 7600, 11600, 12300, 16200]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  06 · La hoja del embudo
// ══════════════════════════════════════════════════════════
const SUP_NOTES = [
  "Todo lo que entra por el formulario de HubSpot",
  "Los fríos reciben un recurso, no la llamada",
  "Con respuesta en menos de 30 minutos",
  "Sube con los recordatorios de 24 h y 1 h",
  "Tras la llamada de diagnóstico",
  "Propuestas ganadas",
  "Sprint Ops 30 días (precio de ejemplo)",
  "Si el cliente sigue después del sprint",
];
function EmbudoHoja({ t }: SceneProps) {
  const onFunnel = t >= 11000;
  if (!onFunnel) {
    const vals: [string, string, string][] = [
      ["Formularios recibidos al mes", "60", "4600"],
      ["% cualificados (score ≥ templado)", "65 %", "5600"],
      ["% que reserva tras el email", "45 %", "6600"],
      ["% que se presenta (show rate)", "80 %", "7600"],
      ["% que recibe propuesta", "60 %", "8400"],
      ["% que cierra", "35 %", "9200"],
      ["Ticket primer proyecto", "1.900 €", "9800"],
      ["Retainer mensual", "1.200 €", "10200"],
    ];
    const active = vals.findIndex(([, , at], i) => t >= Number(at) && (i === vals.length - 1 || t < Number(vals[i + 1][2])));
    const rows: Cell[][] = [
      [{ v: "Supuestos del embudo", b: true }, { v: "" }, { v: "" }],
      [{ v: "Amarillo = entrada", c: MUTED }, { v: "" }, { v: "" }],
      [{ v: "Supuesto", b: true, fill: "#2a2350", c: "#fff" }, { v: "Valor", b: true, fill: "#2a2350", c: "#fff" }, { v: "Nota", b: true, fill: "#2a2350", c: "#fff" }],
      ...vals.map(([k, v, at], i) => [{ v: k }, { v: t >= Number(at) ? v : "", fill: IN, b: true, r: true, c: "#8a5a00" }, { v: SUP_NOTES[i], c: MUTED }] as Cell[]),
    ];
    return (
      <div className="axr-vs axr-vs--soft">
        <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · nexo-sistema-ventas" style={rise(inn(t, 0, 600), 30)}>
          <Sheet tab="Supuestos" cellRef={active >= 0 ? `B${active + 4}` : "A1"} formula={active >= 0 ? vals[active][1].replace(" %", "%").replace(" €", "").replace(".", "") : ""} cols={[380, 160, 420]} rows={rows} t={t} hl={active >= 0 ? [active + 3, 1] : undefined} />
        </AppWindow>
        <Rule t={t} at={4600} until={10800} label="Celdas amarillas" style={{ left: 880, top: 440, bottom: "auto", width: 300 }}>
          Sólo cambias éstas. Todo lo demás se calcula.
        </Rule>
      </div>
    );
  }
  const stages: [string, number][] = [
    ["Formularios recibidos", 60],
    ["Leads cualificados", 39],
    ["Reservas", 17.55],
    ["Reuniones realizadas", 14.04],
    ["Propuestas", 8.42],
    ["Clientes", 2.95],
  ];
  const fx = ["=Supuestos!B4", "=C4*Supuestos!B5", "=C5*Supuestos!B6", "=C6*Supuestos!B7", "=C7*Supuestos!B8", "=C8*Supuestos!B9"];
  const cur = Math.min(5, Math.max(0, Math.floor((t - 11400) / 700)));
  const showMoney = t > 16500;
  const rows: Cell[][] = [
    [{ v: "Embudo del mes", b: true }, { v: "" }, { v: "" }, { v: "" }],
    [{ v: "Cada etapa = una etapa de HubSpot", c: MUTED }, { v: "" }, { v: "" }, { v: "" }],
    [{ v: "Etapa", b: true, fill: "#2a2350", c: "#fff" }, { v: "Etapa en HubSpot", b: true, fill: "#2a2350", c: "#fff" }, { v: "Nº", b: true, fill: "#2a2350", c: "#fff", r: true }, { v: "% s/ formularios", b: true, fill: "#2a2350", c: "#fff", r: true }],
    ...stages.map(([k, n], i) => [
      { v: k },
      { v: ["—", "Nuevo lead", "Reunión agendada", "Reunión → hecha", "Propuesta enviada", "Ganado"][i], c: "#516f90" },
      { v: es(count(t, 11400 + i * 700, 12000 + i * 700, 0, n * 10) / 10, 1), r: true, b: true },
      { v: `${Math.round((n / 60) * 100)} %`, r: true },
    ] as Cell[]),
    [{ v: "" }, { v: "" }, { v: "" }, { v: "" }],
    [{ v: "Ingresos de la cohorte", b: true }, { v: "proyecto + retainer", c: MUTED }, { v: showMoney ? "16.216 €" : "", r: true, b: true, fill: "#e7f6f3" }, { v: "" }],
    [{ v: "Valor de cada formulario", b: true }, { v: "ingresos / formularios", c: MUTED }, { v: showMoney ? "270,27 €" : "", r: true, b: true, fill: "#e7f6f3" }, { v: "" }],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · nexo-sistema-ventas">
        <Sheet tab="Embudo" cellRef={showMoney ? "C12" : `C${cur + 4}`} formula={showMoney ? "=IF(C4=0,0,C11/C4)" : fx[cur]} cols={[260, 200, 120, 140]} rows={rows} t={t} hl={showMoney ? [11, 2] : [cur + 3, 2]}>
          <div style={{ position: "absolute", left: 800, top: 40, width: 320 }}>
            {stages.map(([k, n], i) => (
              <div key={k} style={{ marginTop: 8 }}>
                <small style={{ color: MUTED, fontSize: 11 }}>{k}</small>
                <div style={{ height: 18, borderRadius: 4, background: SHEET, width: `${(n / 60) * 100 * ease.out(prog(t, 11400 + i * 700, 12200 + i * 700))}%`, minWidth: 2 }} />
              </div>
            ))}
          </div>
        </Sheet>
      </AppWindow>
      <Spot t={t} at={16700} until={21000} x={96} y={30 + 40 + 64 + 22 + 11 * 27} w={720} h={27} r={4} />
      <div style={{ ...panel, left: 860, top: 470, width: 340, padding: 18, ...rise(inn(t, 21500, 600), 16) }}>
        <small style={{ color: MUTED }}>Lo que puedes pagar por un lead (ejemplo)</small>
        <div style={{ fontSize: 34, fontWeight: 800 }}>hasta 270 €</div>
        <small style={{ color: MUTED }}>Cifras ilustrativas de un caso inventado</small>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  07 · Scoring
// ══════════════════════════════════════════════════════════
const LEADS: [string, string, string, string, number][] = [
  ["Carla Núñez", "6-15", "1500-3000", "Este mes", 95],
  ["Óscar Pujol", "3-5", "500-1500", "Este trimestre", 55],
  ["Eva Lorente", "6-15", ">3000", "Este trimestre", 90],
  ["Nil Serra", "1-2", "<500", "Solo explorando", 5],
  ["Irene Gómez", "3-5", "1500-3000", "Este mes", 80],
  ["Teo Marín", "3-5", "<500", "Este trimestre", 35],
  ["Marc Vidal", "50+", ">3000", "Solo explorando", 50],
];
const tempOf = (s: number) => (s >= 60 ? "Caliente" : s >= 35 ? "Templado" : "Frío");

function Scoring({ t }: SceneProps) {
  const H = (v: string): Cell => ({ v, b: true, fill: "#2a2350", c: "#fff" });
  const tables: Cell[][] = [
    [H("Tamaño"), H("Pts"), { v: "" }, H("Presupuesto"), H("Pts"), { v: "" }, H("Urgencia"), H("Pts")],
    [{ v: "1-2" }, { v: "5", fill: IN, r: true }, { v: "" }, { v: "<500" }, { v: "0", fill: IN, r: true }, { v: "" }, { v: "Este mes" }, { v: "20", fill: IN, r: true }],
    [{ v: "3-5" }, { v: "25", fill: IN, r: true }, { v: "" }, { v: "500-1500" }, { v: "20", fill: IN, r: true }, { v: "" }, { v: "Este trimestre" }, { v: "10", fill: IN, r: true }],
    [{ v: "6-15" }, { v: "40", fill: IN, r: true }, { v: "" }, { v: "1500-3000" }, { v: "35", fill: IN, r: true }, { v: "" }, { v: "Solo explorando" }, { v: "0", fill: IN, r: true }],
    [{ v: "16-50" }, { v: "30", fill: IN, r: true }, { v: "" }, { v: ">3000" }, { v: "40", fill: IN, r: true }, { v: "" }, { v: "" }, { v: "" }],
    [{ v: "50+" }, { v: "10", fill: IN, r: true }, { v: "" }, { v: "" }, { v: "" }, { v: "" }, { v: "" }, { v: "" }],
    [{ v: "" }],
    [H("Contacto"), H("Tamaño"), H("Presup."), H("Urgencia"), H("Score"), H("Temperatura"), H("Ruta"), H("")],
    ...LEADS.map(([n, a, b, c, s]) => {
      const tp = tempOf(s);
      const show = t > 8800;
      return [
        { v: n },
        { v: a, fill: IN },
        { v: b, fill: IN },
        { v: c, fill: IN },
        { v: show ? String(s) : "", b: true, r: true },
        { v: show ? tp : "", b: true, fill: show ? (tp === "Caliente" ? "#fde2da" : tp === "Templado" ? "#fff4dc" : "#e8f1ff") : undefined, c: tp === "Caliente" ? "#b3261e" : tp === "Templado" ? "#8a5a00" : "#1e4e9a" },
        { v: show ? (tp === "Caliente" ? "A · llamada + aviso" : tp === "Templado" ? "B · llamada" : "C · recurso") : "", c: MUTED },
        { v: "" },
      ] as Cell[];
    }),
  ];
  const rowAt = (i: number) => (i < 6 ? 4600 + i * 250 : 6800 + (i - 7) * 180);
  const fxOn = t > 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · nexo-sistema-ventas" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Scoring" cellRef={fxOn ? "F14" : "E14"} formula={fxOn ? "=SI.ERROR(BUSCARV(C14;$A$5:$B$9;2;FALSO);0)" : "=F14+G14+H14"} cols={[112, 60, 84, 112, 52, 96, 136, 46]} rows={tables} rowAt={rowAt} t={t} hl={fxOn ? [8, 1] : t > 8800 ? [8, 4] : undefined} />
      </AppWindow>
      <div style={{ ...panel, left: 820, top: 120, width: 400, padding: 18, ...pop(inn(t, 8800, 500)) }}>
        <b style={{ fontSize: 15 }}>Umbrales</b>
        {[
          ["Caliente", "≥ 60", "Llamada + aviso al móvil", "bad"],
          ["Templado", "35–59", "Llamada", "warn"],
          ["Frío", "< 35", "Recurso, sin llamada", "info"],
        ].map(([k, v, d, tone], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10, ...rise(inn(t, 9400 + i * 700, 400), 8) }}>
            <Tag tone={tone as "bad"}>{k}</Tag>
            <b style={{ width: 54 }}>{v}</b>
            <small style={{ color: MUTED }}>{d}</small>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 820, top: 300, width: 400, padding: 16, background: "#1d1630", color: "#fff", ...rise(inn(t, 15600, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="make" size={22} />
          <small style={{ color: "#c9b8ff", fontWeight: 800 }}>MAKE · Set multiple variables › score</small>
        </div>
        <pre style={{ margin: "8px 0 0", whiteSpace: "pre-wrap", fontFamily: MONO, fontSize: 11.5, lineHeight: 1.5, color: "#f3eaff" }}>{typed(SCORE_FORMULA, t, 16200, 110)}</pre>
      </div>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  08 · HubSpot · propiedades
// ══════════════════════════════════════════════════════════
function HubspotPropiedades({ t }: SceneProps) {
  const label = typed("Tamaño del equipo", t, 4800, 22);
  const internal = t > 5600 ? typed("tamano_equipo", t, 5600, 22) : "";
  const opts = ["1-2", "3-5", "6-15", "16-50", "50+"];
  const more: [string, string, string][] = [
    ["Presupuesto mensual", "presupuesto_mensual", "Desplegable"],
    ["Urgencia", "urgencia", "Botones de opción"],
    ["¿Qué es lo que más tiempo os quita?", "dolor_principal", "Texto varias líneas"],
    ["Lead score Nexo", "lead_score_nexo", "Número"],
    ["Temperatura", "temperatura_lead", "Desplegable"],
  ];
  const base: [string, string, string][] = [
    ["Nombre", "firstname", "Texto de una línea"],
    ["Email", "email", "Texto de una línea"],
    ["Nombre de la empresa", "company", "Texto de una línea"],
  ];
  const drawer = window_(t, 2400, 15000, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/property-settings/…/properties?type=0-1" style={rise(inn(t, 0, 600), 30)}>
        <HubShell crumb="Ajustes › Gestión de datos › Propiedades" settings="Propiedades">
          <div style={{ position: "absolute", left: 220, top: 62, right: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <b style={{ fontSize: 19 }}>Propiedades</b>
              <span style={{ fontSize: 12, padding: "5px 10px", border: `1px solid ${HS_LINE}`, borderRadius: 4 }}>Propiedades de contacto ▾</span>
              <span style={{ marginLeft: "auto", fontSize: 12.5, padding: "7px 14px", borderRadius: 4, background: HS, color: "#fff", fontWeight: 700, boxShadow: t > 1600 && t < 2600 ? `0 0 0 4px ${HS}44` : undefined }}>Crear propiedad</span>
            </div>
            <div style={{ marginTop: 14, width: 520, fontSize: 12.5, background: "#fff", border: `1px solid ${HS_LINE}` }}>
              <div style={{ display: "grid", gridTemplateColumns: "220px 170px 130px", padding: "8px 10px", background: "#f5f8fa", fontWeight: 700, fontSize: 11.5, color: "#516f90" }}>
                <span>ETIQUETA</span>
                <span>NOMBRE INTERNO</span>
                <span>TIPO</span>
              </div>
              {[...base, ...(t > 14800 ? [["Tamaño del equipo", "tamano_equipo", "Desplegable"] as [string, string, string]] : []), ...more].map(([a, b, c], i) => {
                const isMore = i >= base.length + (t > 14800 ? 1 : 0);
                const at = isMore ? 15200 + (i - base.length - 1) * 900 : 0;
                const p = isMore ? inn(t, at, 400) : 1;
                if (p <= 0) return null;
                return (
                  <div key={b} style={{ display: "grid", gridTemplateColumns: "220px 170px 130px", padding: "8px 10px", borderTop: `1px solid ${HS_LINE}`, opacity: p, background: isMore && t < at + 900 ? "#fff8f5" : undefined }}>
                    <span style={{ color: HS_LINK, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a}</span>
                    <span style={{ fontFamily: MONO, fontSize: 11.5 }}>{b}</span>
                    <span style={{ color: "#516f90" }}>{c}</span>
                  </div>
                );
              })}
            </div>
          </div>
          {drawer > 0 && (
            <div style={{ position: "absolute", right: 0, top: 48, bottom: 0, width: 360, background: "#fff", borderLeft: `1px solid ${HS_LINE}`, boxShadow: "-10px 0 30px rgba(0,0,0,.08)", transform: `translateX(${(1 - drawer) * 360}px)`, padding: "0 0 0 0" }}>
              <div style={{ background: HS_LINK, color: "#fff", padding: "12px 16px", fontWeight: 700 }}>Crear una propiedad</div>
              <div style={{ padding: "4px 16px" }}>
                <Field label="Tipo de objeto">Contacto</Field>
                <Field label="Grupo">Información del contacto</Field>
                <Field label="Etiqueta *" focus={t > 4600 && t < 5600}>
                  {label}
                  {t > 4600 && t < 5600 && <Caret t={t} color={HS} />}
                </Field>
                <Field label="Nombre interno" focus={t > 10000 && t < 14500} mono>
                  {internal}
                </Field>
                <Field label="Tipo de campo" focus={t > 7400 && t < 8600}>{t > 7400 ? "Selección desplegable" : "Texto de una línea"}</Field>
                <small style={{ display: "block", marginTop: 10, fontSize: 11.5, fontWeight: 700, color: "#516f90" }}>Opciones</small>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                  {opts.map((o, i) => (
                    <span key={o} style={{ padding: "4px 10px", borderRadius: 4, border: `1px solid ${HS_LINE}`, fontSize: 12, ...pop(inn(t, 8400 + i * 260, 300)) }}>
                      {o}
                    </span>
                  ))}
                </div>
                <span style={{ display: "inline-block", marginTop: 14, padding: "7px 14px", borderRadius: 4, background: HS, color: "#fff", fontWeight: 700, fontSize: 12.5, boxShadow: t > 14000 && t < 14800 ? `0 0 0 4px ${HS}44` : undefined }}>Crear</span>
              </div>
            </div>
          )}
        </HubShell>
      </AppWindow>
      <Spot t={t} at={10000} until={14400} x={876} y={70 + 48 + 4 + 3 * 52 + 14} w={328} h={34} r={6} />
      <Rule t={t} at={10200} until={14600} label="El nombre interno" style={{ left: 70, bottom: 90 }}>
        Es el que lee Make. Sin tildes ni espacios: <b style={{ display: "inline", fontSize: 17, letterSpacing: 0, textTransform: "none" }}>tamano_equipo</b>
      </Rule>
      <Cursor
        t={t}
        path={[
          [600, [700, 600]],
          [1800, [1140, 148]],
          [4300, [1000, 300]],
          [7100, [1000, 404]],
          [8200, [1000, 404]],
          [13700, [944, 574]],
          [16000, [700, 620]],
        ]}
        clicks={[1900, 4500, 7300, 14100]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  09 · HubSpot · pipeline
// ══════════════════════════════════════════════════════════
function HubspotPipeline({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/sales-products-settings/…/deals/pipelines" style={rise(inn(t, 0, 600), 30)}>
        <HubShell crumb="Ajustes › Objetos › Negocios › Pipelines" settings="Objetos › Negocios">
          <div style={{ position: "absolute", left: 220, top: 60, right: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12.5 }}>
              <b style={{ fontSize: 18 }}>Negocios</b>
              <span style={{ padding: "5px 10px", border: `1px solid ${HS_LINE}`, borderRadius: 4 }}>
                Pipeline: <b>{t > 2000 ? typed("Ventas Nexo", t, 2000, 18) || "Pipeline de ventas" : "Pipeline de ventas"}</b> ▾
              </span>
              <span style={{ color: HS_LINK, fontWeight: 700 }}>Etapas del pipeline</span>
            </div>
            <div style={{ marginTop: 14, background: "#fff", border: `1px solid ${HS_LINE}`, fontSize: 12.5 }}>
              <div style={{ display: "grid", gridTemplateColumns: "34px 360px 140px 260px", padding: "8px 10px", background: "#f5f8fa", fontWeight: 700, fontSize: 11.5, color: "#516f90" }}>
                <span />
                <span>NOMBRE DE LA ETAPA</span>
                <span>PROBABILIDAD</span>
                <span>ID INTERNO</span>
              </div>
              {STAGES.map((s, i) => {
                const at = 4200 + i * 1000;
                const editing = t >= at && t < at + 900;
                const name = t < at ? HS_DEFAULT[i] : typed(s.label, t, at, 26) || HS_DEFAULT[i];
                const pOn = t > 16800 + i * 250;
                return (
                  <div key={s.id} style={{ display: "grid", gridTemplateColumns: "34px 360px 140px 260px", alignItems: "center", padding: "6px 10px", borderTop: `1px solid ${HS_LINE}` }}>
                    <span style={{ color: "#cbd6e2" }}>⋮⋮</span>
                    <span style={{ padding: "6px 8px", marginRight: 20, borderRadius: 4, border: `1px solid ${editing ? HS : HS_LINE}`, boxShadow: editing ? `0 0 0 3px ${HS}33` : undefined, whiteSpace: "nowrap", overflow: "hidden" }}>
                      {name}
                      {editing && <Caret t={t} color={HS} />}
                    </span>
                    <span style={{ padding: "6px 8px", marginRight: 30, borderRadius: 4, border: `1px solid ${HS_LINE}`, textAlign: "right", fontWeight: pOn ? 700 : 400, color: pOn ? HS_INK : "#99afc4" }}>{pOn ? `${s.p} %` : ["20 %", "40 %", "60 %", "80 %", "90 %", "100 %", "0 %"][i]}</span>
                    <span style={{ fontFamily: MONO, fontSize: 11.5, color: t > 11500 && t < 16600 ? "#0b7a6b" : "#7c98b6", fontWeight: t > 11500 && t < 16600 ? 700 : 400 }}>{s.id}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </HubShell>
      </AppWindow>
      <Spot t={t} at={11500} until={16400} x={60 + 56 + 220 + 10 + 34 + 360 + 140} y={70 + 60 + 30 + 14 + 32} w={250} h={7 * 43} r={6} />
      <Rule t={t} at={11800} until={16600} label="El truco" style={{ left: 70, bottom: 70 }}>
        Renombra, no borres: el ID interno no cambia y es el que usa Make.
      </Rule>
      <Rule t={t} at={17200} until={22000} label="Pipeline ponderado" style={{ left: 880, bottom: 70 }}>
        Probabilidad × importe: HubSpot te dice cuánto vas a facturar de verdad.
      </Rule>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  10 · HubSpot · formulario
// ══════════════════════════════════════════════════════════
function HubspotFormulario({ t }: SceneProps) {
  const fields: { l: string; at: number; kind?: "big" | "select" | "radio"; v?: string }[] = [
    { l: "Nombre", at: 4200 },
    { l: "Email", at: 4900 },
    { l: "Empresa", at: 5600 },
    { l: "Tamaño del equipo", at: 6500, kind: "select", v: "Elige…" },
    { l: "Presupuesto mensual", at: 7300, kind: "select", v: "Elige…" },
    { l: "Urgencia", at: 8100, kind: "radio" },
    { l: "¿Qué es lo que más tiempo os quita ahora mismo?", at: 9800, kind: "big" },
  ];
  const consent = t > 15600;
  const redirect = t > 20500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/forms/…/editor · Diagnóstico Nexo" style={rise(inn(t, 0, 600), 30)}>
        <HubShell crumb="Marketing › Formularios › Diagnóstico Nexo">
          <div style={{ position: "absolute", left: 0, top: 48, bottom: 0, width: 220, background: "#fff", borderRight: `1px solid ${HS_LINE}`, padding: 12, fontSize: 12 }}>
            <small style={{ color: "#516f90", fontWeight: 700 }}>PROPIEDADES DE CONTACTO</small>
            {["Nombre", "Email", "Empresa", "Tamaño del equipo", "Presupuesto mensual", "Urgencia", "¿Qué es lo que más…?", "Teléfono", "Cargo"].map((f, i) => {
              const used = i < 7 && t > (fields[i]?.at ?? 99999);
              return (
                <div key={f} style={{ marginTop: 6, padding: "6px 8px", borderRadius: 4, border: "1px solid #cbd6e2", color: used ? "#99afc4" : HS_INK, background: used ? "#f5f8fa" : "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  ⋮⋮ {f}
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 244, top: 62, width: 440, padding: "16px 20px", borderRadius: 10, background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,.06)", fontSize: 12 }}>
            <b style={{ fontSize: 16 }}>Pide tu diagnóstico gratuito</b>
            {fields.map((f) => {
              const p = inn(t, f.at, 400);
              if (p <= 0) return null;
              const hot = f.kind === "big" && t > 9800 && t < 14800;
              return (
                <div key={f.l} style={{ marginTop: 7, ...rise(p, 8) }}>
                  <small style={{ fontWeight: 700 }}>{f.l} *</small>
                  {f.kind === "radio" ? (
                    <div style={{ display: "flex", gap: 10, marginTop: 3, color: "#516f90" }}>
                      {["Este mes", "Este trimestre", "Solo explorando"].map((o) => (
                        <span key={o}>◯ {o}</span>
                      ))}
                    </div>
                  ) : (
                    <div style={{ marginTop: 3, height: f.kind === "big" ? 40 : 24, borderRadius: 4, border: `1px solid ${hot ? HS : "#cbd6e2"}`, boxShadow: hot ? `0 0 0 3px ${HS}33` : undefined, padding: "3px 8px", color: "#99afc4" }}>{f.kind === "select" ? `${f.v} ▾` : ""}</div>
                  )}
                </div>
              );
            })}
            {consent && (
              <div style={{ marginTop: 9, display: "flex", gap: 8, fontSize: 11, lineHeight: 1.35, ...rise(inn(t, 15600, 400), 8) }}>
                <Check on={false} />
                <span>Acepto recibir comunicaciones comerciales de Nexo Operaciones. Puedo darme de baja cuando quiera.</span>
              </div>
            )}
            {consent && <div style={{ marginTop: 5, fontSize: 10.5, color: "#516f90", ...rise(inn(t, 16400, 400), 6) }}>Usaremos tus datos para responder a tu solicitud. Política de privacidad.</div>}
            <span style={{ display: "inline-block", marginTop: 9, padding: "7px 14px", borderRadius: 4, background: HS, color: "#fff", fontWeight: 700 }}>Quiero mi diagnóstico</span>
          </div>
          <div style={{ position: "absolute", left: 706, top: 62, width: 380, display: "grid", gap: 10, fontSize: 12.5 }}>
            <div style={{ padding: 14, borderRadius: 8, background: "#fff", border: `1px solid ${consent && !redirect ? HS : HS_LINE}`, opacity: 0.3 + inn(t, 15000, 400) * 0.7 }}>
              <b>Opciones › Protección de datos</b>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                <Toggle on={consent} /> Texto de consentimiento y política de privacidad
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                <Toggle on={consent} /> Casilla de comunicaciones
                <Tag tone="ok" style={{ opacity: consent ? 1 : 0 }}>sin marcar por defecto</Tag>
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 8, background: "#fff", border: `1px solid ${redirect ? HS : HS_LINE}`, opacity: 0.3 + inn(t, 20500, 400) * 0.7 }}>
              <b>Opciones › Tras el envío</b>
              <div style={{ marginTop: 8 }}>◉ Redirigir a otra página</div>
              <div style={{ marginTop: 6, padding: "6px 8px", borderRadius: 4, border: `1px solid ${HS_LINE}`, fontFamily: MONO, fontSize: 11.5, color: HS_LINK }}>{typed("https://nexoops.es/gracias.html", t, 21200, 30)}</div>
            </div>
            <div style={{ padding: 14, borderRadius: 8, background: "#fff", border: `1px solid ${HS_LINE}`, opacity: inn(t, 23200, 400) }}>
              <b>Publicar › Insertar código</b>
              <div style={{ marginTop: 6, fontFamily: MONO, fontSize: 10.5, color: "#516f90" }}>&lt;div class=&quot;hs-form-frame&quot; data-form-id=&quot;…&quot;&gt;</div>
            </div>
          </div>
        </HubShell>
      </AppWindow>
      <Rule t={t} at={10200} until={14800} label="El truco" style={{ left: 70, bottom: 70 }}>
        La pregunta abierta va literal en el email: suena a persona, no a plantilla.
      </Rule>
      <Cursor
        t={t}
        path={[
          [3000, [200, 640]],
          [3900, [180, 186]],
          [4300, [520, 230]],
          [6200, [180, 300]],
          [6700, [520, 320]],
          [9400, [180, 408]],
          [9900, [520, 480]],
          [15200, [880, 222]],
          [20300, [880, 328]],
          [24000, [900, 600]],
        ]}
        clicks={[4300, 6700, 9900, 15500, 20600]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  11 · HubSpot · importar el CSV
// ══════════════════════════════════════════════════════════
function HubspotImportar({ t }: SceneProps) {
  const board = t > 8800;
  if (!board) {
    const map: [string, string, string][] = [
      ["First Name", "Contacto", "Nombre"],
      ["Email", "Contacto", "Email"],
      ["Company Name", "Empresa", "Nombre de la empresa"],
      ["Tamaño del equipo", "Contacto", "tamano_equipo"],
      ["Lead score Nexo", "Contacto", "lead_score_nexo"],
      ["Deal Name", "Negocio", "Nombre del negocio"],
      ["Pipeline", "Negocio", "Pipeline"],
      ["Deal Stage", "Negocio", "Etapa del negocio"],
      ["Amount", "Negocio", "Importe"],
    ];
    return (
      <div className="axr-vs axr-vs--soft">
        <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/import/… · Varios objetos" style={rise(inn(t, 0, 600), 30)}>
          <HubShell crumb="CRM › Contactos › Importar">
            <div style={{ position: "absolute", left: 30, top: 62, right: 30 }}>
              <div style={{ display: "flex", gap: 10, fontSize: 12 }}>
                {["Tipo", "Objetos", "Archivo", "Asignar columnas", "Detalles"].map((s, i) => (
                  <span key={s} style={{ padding: "5px 12px", borderRadius: 999, background: i === 3 ? HS : i < 3 ? "#eaf0f6" : "#fff", color: i === 3 ? "#fff" : HS_INK, border: `1px solid ${HS_LINE}`, fontWeight: 700 }}>
                    {i + 1} · {s}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, padding: "10px 14px", borderRadius: 8, background: "#fff", border: `1px solid ${HS_LINE}`, width: 520, ...pop(inn(t, 1200, 400)) }}>
                <Glyph k="card" size={28} />
                <b style={{ fontFamily: MONO, fontSize: 13 }}>hubspot-import-nexo.csv</b>
                <Tag tone="info">12 filas · contactos + negocios</Tag>
              </div>
              <div style={{ marginTop: 14, background: "#fff", border: `1px solid ${HS_LINE}`, fontSize: 12.5 }}>
                <div style={{ display: "grid", gridTemplateColumns: "240px 160px 300px 1fr", padding: "8px 12px", background: "#f5f8fa", fontWeight: 700, fontSize: 11.5, color: "#516f90" }}>
                  <span>COLUMNA DEL ARCHIVO</span>
                  <span>IMPORTAR COMO</span>
                  <span>PROPIEDAD DE HUBSPOT</span>
                  <span />
                </div>
                {map.map(([a, b, c], i) => (
                  <div key={a} style={{ display: "grid", gridTemplateColumns: "240px 160px 300px 1fr", alignItems: "center", padding: "6px 12px", borderTop: `1px solid ${HS_LINE}`, ...rise(inn(t, 3800 + i * 480, 300), 6) }}>
                    <b>{a}</b>
                    <span>{b}</span>
                    <span style={{ fontFamily: c.includes("_") ? MONO : undefined, fontSize: c.includes("_") ? 11.5 : 12.5 }}>{c} ▾</span>
                    <span style={{ color: OK, fontWeight: 800 }}>✓</span>
                  </div>
                ))}
              </div>
            </div>
          </HubShell>
        </AppWindow>
      </div>
    );
  }
  const colW = 148;
  const total = BOARD.flat().reduce((a, d) => a + d.v, 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/contacts/…/objects/0-3/views/all/board">
        <HubShell crumb="CRM › Negocios · Ventas Nexo">
          <div style={{ position: "absolute", left: 14, top: 58, right: 14, display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
            <span>
              Pipeline: <b>Ventas Nexo</b> ▾ · Vista: Tablero
            </span>
            <span style={{ color: "#516f90" }}>
              Total: <b style={{ color: HS_INK }}>{es(count(t, 9200, 13000, 0, total))} €</b> · 12 negocios
            </span>
          </div>
          <div style={{ position: "absolute", left: 14, top: 86, right: 14, bottom: 14, display: "flex", gap: 8 }}>
            {STAGES.map((s, i) => (
              <div key={s.id} style={{ width: colW, flex: "none", borderRadius: 6, background: "#eaf0f6", padding: 6, display: "grid", alignContent: "start", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, fontWeight: 700, padding: "4px 4px" }}>
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.label}</span>
                  <span style={{ color: "#7c98b6" }}>{BOARD[i].length}</span>
                </div>
                {BOARD[i].map((d, k) => {
                  const p = inn(t, 9000 + (i * 2 + k) * 260, 400);
                  return p > 0 ? <DealCard key={k} d={d} small style={pop(p)} /> : null;
                })}
              </div>
            ))}
          </div>
        </HubShell>
      </AppWindow>
      <Rule t={t} at={10500} until={17800} label="Sólo para practicar" style={{ left: 70, bottom: 40 }}>
        Datos ficticios con emails example.com. Bórralos antes de abrir el formulario.
      </Rule>
      <Turn t={t} at={14000} min={9} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  12 · Cal.com · tipo de evento
// ══════════════════════════════════════════════════════════
function CalcomEvento({ t }: SceneProps) {
  const tab = t < 4800 ? "Detalles" : t < 10500 ? "Límites" : "Avanzado";
  const tabs = ["Detalles", "Disponibilidad", "Límites", "Avanzado", "Flujos de trabajo", "Webhooks"];
  const id = typed("deal_id", t, 12600, 14);
  const hidden = t > 14600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.cal.com/event-types/…?tabName=advanced" style={rise(inn(t, 0, 600), 30)}>
        <CalShell active="Tipos de evento">
          <div style={{ position: "absolute", left: 24, top: 16, right: 24, display: "flex", alignItems: "center", gap: 10 }}>
            <b style={{ fontSize: 17 }}>{typed("Diagnóstico de 30 min", t, 600, 24) || "Nuevo tipo de evento"}</b>
            <Tag tone="mute">/nexoops/diagnostico</Tag>
            <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 6, background: CAL_INK, color: "#fff", fontSize: 12.5, fontWeight: 700 }}>Guardar</span>
          </div>
          <div style={{ position: "absolute", left: 24, top: 60, width: 180, display: "grid", gap: 4, fontSize: 13 }}>
            {tabs.map((s) => (
              <span key={s} style={{ padding: "8px 10px", borderRadius: 6, background: s === tab ? "#fff" : undefined, boxShadow: s === tab ? "0 1px 3px rgba(0,0,0,.08)" : undefined, fontWeight: s === tab ? 700 : 500, color: s === tab ? CAL_INK : "#6b7280" }}>
                {s}
              </span>
            ))}
          </div>
          <div style={{ position: "absolute", left: 220, top: 60, right: 24, bottom: 16, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: "6px 20px", fontSize: 13 }}>
            {tab === "Detalles" && (
              <>
                <Field label="Título" color={CAL_INK} focus={t < 2400}>{typed("Diagnóstico de 30 min", t, 600, 24)}</Field>
                <Field label="Descripción" color={CAL_INK} h={52}>30 minutos para ver qué frena a tu agencia y qué cambiar primero.</Field>
                <div style={{ display: "flex", gap: 12 }}>
                  <Field label="Duración" color={CAL_INK} style={{ flex: 1 }}>30 minutos</Field>
                  <Field label="Ubicación" color={CAL_INK} style={{ flex: 1 }}>Cal Video</Field>
                </div>
              </>
            )}
            {tab === "Límites" && (
              <>
                <b style={{ display: "block", marginTop: 10 }}>Antes y después del evento</b>
                <div style={{ display: "flex", gap: 12 }}>
                  <Field label="Margen antes" color={CAL_INK} style={{ flex: 1 }}>Sin margen</Field>
                  <Field label="Margen después" color={CAL_INK} focus={t > 5400 && t < 6800} style={{ flex: 1 }}>{t > 5800 ? "10 minutos" : "Sin margen"}</Field>
                  <Field label="Aviso mínimo" color={CAL_INK} focus={t > 6800 && t < 8200} style={{ flex: 1 }}>{t > 7200 ? "4 horas" : "2 horas"}</Field>
                </div>
                {[
                  ["Limitar la frecuencia de reservas", "4 al día", 8400],
                  ["Mostrar sólo la primera franja de cada día", "No", 99999],
                  ["Limitar cuántos días en el futuro", "30 días naturales", 9400],
                ].map(([k, v, at]) => (
                  <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, padding: "10px 12px", borderRadius: 8, border: "1px solid #e5e7eb" }}>
                    <Toggle on={t > (at as number)} color={CAL_INK} />
                    <span style={{ flex: 1 }}>{k as string}</span>
                    <b style={{ opacity: t > (at as number) ? 1 : 0.3 }}>{v as string}</b>
                  </div>
                ))}
              </>
            )}
            {tab === "Avanzado" && (
              <>
                <b style={{ display: "block", marginTop: 10 }}>Preguntas de reserva</b>
                {[
                  ["Tu nombre", "name", "Obligatoria"],
                  ["Email", "email", "Obligatoria"],
                  ["¿Qué te gustaría resolver en esta llamada?", "objetivo", "Opcional"],
                ].map(([a, b, c]) => (
                  <div key={b} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8, padding: "8px 12px", borderRadius: 8, border: "1px solid #e5e7eb" }}>
                    <span style={{ flex: 1 }}>{a}</span>
                    <span style={{ fontFamily: MONO, fontSize: 11.5, color: "#6b7280" }}>{b}</span>
                    <Tag tone="mute">{c}</Tag>
                  </div>
                ))}
                {t > 11600 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8, padding: "8px 12px", borderRadius: 8, border: `2px solid ${CAL_INK}`, ...pop(inn(t, 11600, 400)) }}>
                    <span style={{ flex: 1 }}>
                      Referencia (texto corto) · identificador{" "}
                      <b style={{ fontFamily: MONO }}>
                        {id}
                        {!typingDone("deal_id", t, 12600, 14) && <Caret t={t} color={CAL_INK} />}
                      </b>
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                      Oculta <Toggle on={hidden} color={CAL_INK} />
                    </span>
                  </div>
                )}
                {t > 17000 && (
                  <div style={{ marginTop: 16, padding: 12, borderRadius: 8, background: "#f3f4f6", fontSize: 12, ...rise(inn(t, 17000, 500), 8) }}>
                    <small style={{ color: "#6b7280" }}>El enlace del email rellena la pregunta oculta:</small>
                    <div style={{ marginTop: 4, fontFamily: MONO, fontSize: 11.5, wordBreak: "break-all" }}>
                      cal.com/nexoops/diagnostico?name=Carla%20N%C3%BA%C3%B1ez&amp;email=carla.nunez%40example.com&amp;<b style={{ background: "#fde68a" }}>deal_id=18273645012</b>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </CalShell>
      </AppWindow>
      <Rule t={t} at={17600} until={24000} label="La pieza clave" style={{ left: 70, bottom: 60 }}>
        Con el ID dentro, el webhook sabe qué negocio mover. Sin buscar por email.
      </Rule>
      <Cursor
        t={t}
        path={[
          [400, [700, 640]],
          [4600, [330, 236]],
          [5600, [760, 236]],
          [7000, [960, 236]],
          [8400, [420, 300]],
          [10300, [330, 268]],
          [11400, [700, 340]],
          [14400, [1150, 344]],
          [16500, [900, 560]],
        ]}
        clicks={[4700, 5700, 7100, 8500, 10400, 11500, 14600]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  13 · Cal.com · webhook
// ══════════════════════════════════════════════════════════
function CalcomWebhook({ t }: SceneProps) {
  const url = typed("https://hook.eu1.make.com/7gq2x9…k2nd", t, 4400, 30);
  const triggers: [string, boolean][] = [
    ["Reserva creada", true],
    ["Reserva cancelada", true],
    ["Reserva reprogramada", false],
    ["Reunión terminada", false],
    ["Sin presentarse (no-show)", false],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.cal.com/settings/developer/webhooks/new" style={rise(inn(t, 0, 600), 30)}>
        <CalShell active="Ajustes">
          <div style={{ position: "absolute", left: 24, top: 18, right: 24 }}>
            <small style={{ color: "#6b7280" }}>Ajustes › Desarrollador › Webhooks</small>
            <b style={{ display: "block", fontSize: 18, marginTop: 2 }}>Crear webhook</b>
          </div>
          <div style={{ position: "absolute", left: 24, top: 70, width: 560, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: "6px 20px 16px", fontSize: 13 }}>
            <Field label="URL del suscriptor" color={CAL_INK} focus={t > 4200 && t < 6400} mono>
              {url}
              {t > 4200 && t < 6400 && <Caret t={t} color={CAL_INK} />}
            </Field>
            <small style={{ display: "block", marginTop: 12, fontSize: 11.5, fontWeight: 700, color: "#516f90" }}>Disparadores de eventos</small>
            {triggers.map(([k, on], i) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                <Check on={on && t > 7000 + i * 900} color={CAL_INK} /> {k}
              </div>
            ))}
            <Field label="Secreto" color={CAL_INK} focus={t > 10000 && t < 13000} mono>
              {"•".repeat(Math.min(32, Math.max(0, Math.floor((t - 10200) / 60))))}
            </Field>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <span style={{ padding: "7px 14px", borderRadius: 6, border: "1px solid #d1d5db", fontWeight: 700 }}>Ping de prueba</span>
              <span style={{ padding: "7px 14px", borderRadius: 6, background: CAL_INK, color: "#fff", fontWeight: 700 }}>Crear webhook</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 610, top: 70, right: 24, background: "#0f172a", color: "#e2e8f0", borderRadius: 10, padding: 16, fontFamily: MONO, fontSize: 11.5, lineHeight: 1.55, ...rise(inn(t, 11000, 500), 12) }}>
            <div style={{ color: "#94a3b8" }}>{"// Cabeceras de cada aviso"}</div>
            <div>x-cal-signature-256: <span style={{ color: "#7cf0c2" }}>9f2c…e81a</span></div>
            <div>content-type: application/json</div>
            <div style={{ color: "#94a3b8", marginTop: 8 }}>{"// Cuerpo (resumen)"}</div>
            <div>{"{"} &quot;triggerEvent&quot;: <span style={{ color: "#fde68a" }}>&quot;BOOKING_CREATED&quot;</span>,</div>
            <div>&nbsp;&nbsp;&quot;payload&quot;: {"{"} &quot;startTime&quot;: &quot;2026-12-04T09:30:00Z&quot;,</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&quot;responses&quot;: {"{"} &quot;deal_id&quot;: {"{"} &quot;value&quot;: <span style={{ color: "#fde68a" }}>&quot;18273645012&quot;</span> {"}"} {"}"} {"}"} {"}"}</div>
          </div>
        </CalShell>
      </AppWindow>
      <Toast t={t} at={13400} until={18500} x={180} y={600} tone="ok">
        Ping de prueba · 200 OK desde Make
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [700, 640]],
          [3800, [400, 186]],
          [6800, [120, 254]],
          [7900, [120, 278]],
          [9800, [400, 440]],
          [12900, [160, 508]],
          [15000, [300, 640]],
        ]}
        clicks={[4000, 7000, 7900, 10000, 13100]}
      />
      <Turn t={t} at={14500} min={6} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  14 · Make · escenario 01
// ══════════════════════════════════════════════════════════
const S1: Mod[] = [
  { k: "hubspot", app: "HubSpot CRM", act: "Watch Submissions for a Form", x: 90, y: 270, at: 4000, n: 1 },
  { k: "tools", app: "Tools", act: "Set multiple variables", x: 215, y: 270, at: 8800, n: 2 },
  { k: "tools", app: "Tools", act: "Set multiple variables", x: 340, y: 270, at: 9500, n: 3 },
  { k: "hubspot", app: "HubSpot CRM", act: "Create or Update a Contact", x: 465, y: 270, at: 10600, n: 4 },
  { k: "hubspot", app: "HubSpot CRM", act: "Create a Deal", x: 590, y: 270, at: 13800, n: 5 },
  { k: "router", app: "Router", act: "3 rutas", x: 705, y: 270, at: 18500 },
  { k: "gmail", app: "Gmail", act: "A · Bienvenida", x: 830, y: 130, at: 19200, n: 7 },
  { k: "gmail", app: "Gmail", act: "B · Bienvenida", x: 830, y: 270, at: 19600, n: 8 },
  { k: "gmail", app: "Gmail", act: "C · Recurso", x: 830, y: 410, at: 20000, n: 9 },
  { k: "hubspot", app: "HubSpot CRM", act: "Update a Deal", x: 960, y: 130, at: 21200, n: 10 },
  { k: "gmail", app: "Gmail", act: "Aviso a Lucía", x: 1080, y: 130, at: 22000, n: 11 },
  { k: "hubspot", app: "HubSpot CRM", act: "Update a Deal", x: 960, y: 270, at: 21600, n: 12 },
  { k: "note", app: "HubSpot CRM", act: "Create a Note", x: 960, y: 410, at: 22400, n: 13 },
];
const S1_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [5, 7],
  [5, 8],
  [6, 9],
  [9, 10],
  [7, 11],
  [8, 12],
];

function Filter({ x, y, label, t, at }: { x: number; y: number; label: string; t: number; at: number }) {
  const p = inn(t, at, 400);
  if (p <= 0) return null;
  return (
    <span style={{ position: "absolute", left: x, top: y, padding: "2px 8px", borderRadius: 999, background: "#fff", border: `1px solid ${LINE}`, fontSize: 10.5, fontWeight: 700, color: MAKE, whiteSpace: "nowrap", ...pop(p) }}>
      ⏷ {label}
    </span>
  );
}

function MakeEntrada({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/…/scenarios/… · 01 · Entrada de leads" style={rise(inn(t, 0, 600), 30)}>
        <MakeCanvas
          t={t}
          name="01 · Entrada de leads"
          mods={S1}
          edges={S1_EDGES}
          schedule={
            <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 999, background: "#fff", border: `1px solid ${LINE}`, fontSize: 12, opacity: inn(t, 23000, 400) }}>
              <Toggle on={t > 24000} /> Cada 30 min · L–V 08:00–20:00
            </span>
          }
        >
          <Filter x={712} y={198} label="Caliente" t={t} at={19200} />
          <Filter x={720} y={236} label="Templado" t={t} at={19600} />
          <Filter x={712} y={348} label="Fallback" t={t} at={20000} />
          <ModPanel
            t={t}
            at={4400}
            until={8600}
            x={160}
            y={330}
            title="HubSpot CRM · Watch Submissions for a Form"
            rows={[
              ["Connection", "HubSpot · Nexo Operaciones (Super Admin aprobado)"],
              ["Form", "Diagnóstico Nexo"],
              ["Limit", "10"],
            ]}
          />
          <ModPanel
            t={t}
            at={14200}
            until={18300}
            x={420}
            y={330}
            title="HubSpot CRM · Create a Deal"
            rows={[
              ["Deal name", "{{empresa}} · Diagnóstico"],
              ["Pipeline · Deal stage", "default · appointmentscheduled"],
              ["Amount", "{{3.importe}}"],
              ["Associations › Contact", "{{4.id}}"],
            ]}
          />
        </MakeCanvas>
      </AppWindow>
      <Rule t={t} at={10800} until={13600} label="Crear o actualizar" style={{ left: 70, bottom: 70 }}>
        Si la persona ya existe, no duplica el contacto: lo actualiza.
      </Rule>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  15 · Make · el mapeo
// ══════════════════════════════════════════════════════════
function MakeMapeo({ t }: SceneProps) {
  const values: [string, string][] = [
    ["firstname", "Carla"],
    ["email", "carla.nunez@example.com"],
    ["company", "Estudio Verde"],
    ["tamano_equipo", "6-15"],
    ["presupuesto_mensual", "1500-3000"],
    ["urgencia", "Este mes"],
    ["dolor_principal", "Perdemos horas pasando briefs…"],
  ];
  const phase = t < 11000 ? 0 : t < 15800 ? 1 : 2;
  const get = '{{get(map(1.values; "value"; "name"; "tamano_equipo"); 1)}}';
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/…/scenarios/… · 01 · Entrada de leads" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f8f7fb", color: INK, display: "flex" }}>
          {/* Inspector de la salida del módulo 1 */}
          <div style={{ width: 400, padding: 16, background: "#fff", borderRight: `1px solid ${LINE}`, fontSize: 12.5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 26, height: 26, borderRadius: "50%", background: HS, display: "grid", placeItems: "center", color: "#fff", fontSize: 11, fontWeight: 800 }}>1</span>
              <b>Salida · Watch Submissions for a Form</b>
            </div>
            <div style={{ marginTop: 10, fontFamily: MONO, fontSize: 11.5 }}>
              <div style={{ color: MUTED }}>Bundle 1 ▾</div>
              <div style={{ marginLeft: 10 }}>submittedAt: 2026-12-02 09:14</div>
              <div style={{ marginLeft: 10 }}>values ▾ (Array)</div>
              {values.map(([k, v], i) => {
                const hot = (phase === 0 && t > 6500 && k === "tamano_equipo") || (phase === 2 && (k === "firstname" || k === "email"));
                return (
                  <div key={k} style={{ marginLeft: 20, marginTop: 4, padding: "4px 8px", borderRadius: 6, background: hot ? "#fff4dc" : "#f7f6fb", boxShadow: hot ? `inset 0 0 0 2px ${WARN}` : undefined, ...rise(inn(t, 800 + i * 300, 300), 6) }}>
                    <span style={{ color: MUTED }}>{i + 1} ▸ name:</span> <b>{k}</b>
                    <br />
                    <span style={{ color: MUTED, marginLeft: 26 }}>value:</span> {v}
                  </div>
                );
              })}
            </div>
          </div>
          {/* Panel del módulo */}
          <div style={{ flex: 1, position: "relative", padding: 20 }}>
            {phase < 2 ? (
              <div style={{ ...panel, position: "relative", padding: 18, borderRadius: 14 }}>
                <b style={{ fontSize: 14 }}>{phase === 0 ? "2 · Tools › Set multiple variables" : "3 · Tools › Set multiple variables"}</b>
                {(phase === 0
                  ? [
                      ["tamano", get, 4200],
                      ["presupuesto", '{{get(map(1.values; "value"; "name"; "presupuesto_mensual"); 1)}}', 8200],
                      ["urgencia", '{{get(map(1.values; "value"; "name"; "urgencia"); 1)}}', 9200],
                    ]
                  : [
                      ["score", SCORE_FORMULA, 11300],
                      ["temperatura", '{{if(score >= 60; "Caliente"; if(score >= 35; "Templado"; "Frío"))}}', 13600],
                      ["importe", '{{switch(presupuesto; "<500"; 900; "500-1500"; 2400; "1500-3000"; 5400; ">3000"; 9000; 900)}}', 14600],
                    ]
                ).map(([k, v, at]) => (
                  <div key={k as string} style={{ marginTop: 12, ...rise(inn(t, at as number, 300), 6) }}>
                    <small style={{ color: MUTED }}>Variable name: <b style={{ color: INK }}>{k as string}</b></small>
                    <div style={{ marginTop: 4, padding: "8px 10px", borderRadius: 8, border: `1px solid ${LINE}`, fontFamily: MONO, fontSize: 11.5, lineHeight: 1.5, whiteSpace: "pre-wrap", wordBreak: "break-all", background: "#fcfbff" }}>{typed(v as string, t, at as number, 70)}</div>
                  </div>
                ))}
                {phase === 1 && t > 13000 && (
                  <div style={{ display: "flex", gap: 8, marginTop: 14, ...pop(inn(t, 13000, 400)) }}>
                    <Tag tone="info">40 + 35 + 20</Tag>
                    <Tag tone="bad">score = 95 · Caliente</Tag>
                    <Tag tone="mute" style={{ opacity: inn(t, 15000, 300) }}>importe = 5.400</Tag>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ ...panel, position: "relative", padding: 18, borderRadius: 14 }}>
                <b style={{ fontSize: 14 }}>7 · Gmail › Send an email · Ruta A</b>
                <Field label="To" color={MAKE} mono>
                  <Pill>email</Pill>
                </Field>
                <Field label="Subject" color={MAKE}>
                  <Pill>nombre</Pill>, tu diagnóstico de operaciones (30 min)
                </Field>
                <Field label="Content (HTML)" color={MAKE} h={150}>
                  <div style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                    Hola, <Pill>nombre</Pill>: … lo que más tiempo os quita es «<Pill>dolor</Pill>».
                    <br />
                    Elige el hueco que mejor te vaya:
                    <div style={{ marginTop: 4, fontFamily: MONO, fontSize: 11, wordBreak: "break-all", color: "#1a73e8" }}>{typed(BOOKING_LINK, t, 16400, 50)}</div>
                  </div>
                </Field>
                <div style={{ marginTop: 12, padding: "8px 10px", borderRadius: 8, background: "#f1fbf8", fontFamily: MONO, fontSize: 11, wordBreak: "break-all", ...rise(inn(t, 19500, 400), 6) }}>
                  <small style={{ fontFamily: "inherit", color: OK, fontWeight: 800 }}>RESULTADO ›</small> …diagnostico?name=Carla&amp;email=carla.nunez<b style={{ background: "#fde68a" }}>%40</b>example.com&amp;deal_id=18273645012
                </div>
              </div>
            )}
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={5200} until={10600} label="get + map" style={{ left: 880, bottom: 60 }}>
        Lee cada campo por su nombre interno. Si reordenas el formulario, no se rompe.
      </Rule>
      <Rule t={t} at={19800} until={26000} label="encodeURL" style={{ left: 70, bottom: 60 }}>
        Sin codificar, una @ o un espacio rompen el enlace.
      </Rule>
      <Keys t={t} at={2800} label="⌘ ⇧ ." x={860} y={600} />
      <Turn t={t} at={21500} min={10} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  16 · Make · escenario 02 (reservas)
// ══════════════════════════════════════════════════════════
const S2: Mod[] = [
  { k: "webhook", app: "Webhooks", act: "Custom webhook · Cal.com reservas", x: 130, y: 270, at: 600, n: 1 },
  { k: "router", app: "Router", act: "3 rutas", x: 300, y: 270, at: 1400 },
  { k: "hubspot", app: "HubSpot CRM", act: "Update a Deal → presentationscheduled", x: 500, y: 140, at: 2000, n: 3 },
  { k: "note", app: "HubSpot CRM", act: "Create a Note", x: 680, y: 140, at: 2400, n: 4 },
  { k: "hubspot", app: "HubSpot CRM", act: "Update a Deal → qualifiedtobuy", x: 500, y: 290, at: 2800, n: 5 },
  { k: "gmail", app: "Gmail", act: "Aviso: reserva sin deal_id", x: 500, y: 430, at: 3200, n: 6 },
];
const S2_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [1, 4],
  [1, 5],
];

function MakeReservas({ t }: SceneProps) {
  const determined = t > 8200;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/…/scenarios/… · 02 · Reservas Cal.com" style={rise(inn(t, 0, 600), 30)}>
        <MakeCanvas
          t={t}
          name="02 · Reservas Cal.com"
          mods={S2}
          edges={S2_EDGES}
          flows={[
            [0, 10400],
            [1, 11100],
            [2, 11800],
            [0, 16600],
            [3, 17300],
          ]}
          bubbles={{ 0: 10400, 1: 11050, 2: 11750, 3: 12450, 4: 17950 }}
          schedule={
            <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 999, background: "#fff", border: `1px solid ${LINE}`, fontSize: 12 }}>
              <Toggle on={t > 19000} /> Inmediatamente, al llegar datos
            </span>
          }
        >
          <Filter x={300} y={206} label="CREATED + deal_id" t={t} at={2000} />
          <Filter x={335} y={292} label="CANCELLED" t={t} at={2800} />
          <Filter x={345} y={360} label="Sin deal_id" t={t} at={3200} />
          <div style={{ ...panel, left: 780, top: 70, width: 360, padding: 16, ...pop(inn(t, 4200, 400)) }}>
            <b style={{ fontSize: 14 }}>Webhooks · Custom webhook</b>
            <Field label="Webhook" color={MAKE}>Cal.com reservas</Field>
            <Field label="Dirección" color={MAKE} mono>
              https://hook.eu1.make.com/7gq2x9…k2nd
            </Field>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <span style={{ padding: "6px 10px", borderRadius: 6, border: `1px solid ${LINE}`, fontSize: 12, fontWeight: 700 }}>Copy address to clipboard</span>
              <span style={{ padding: "6px 10px", borderRadius: 6, border: `1px solid ${LINE}`, fontSize: 12, fontWeight: 700 }}>Redetermine data structure</span>
            </div>
            <div style={{ marginTop: 10, fontSize: 12.5, display: "flex", alignItems: "center", gap: 8 }}>
              {determined ? <Tag tone="ok">✓ Successfully determined</Tag> : <Tag tone="warn">Esperando datos… haz una reserva de prueba</Tag>}
            </div>
          </div>
          <div style={{ ...panel, left: 780, top: 330, width: 360, padding: 16, ...rise(inn(t, 12400, 500), 12) }}>
            <b style={{ fontSize: 13.5 }}>3 · Update a Deal</b>
            <div style={{ marginTop: 6, fontFamily: MONO, fontSize: 11.5, lineHeight: 1.6 }}>
              Deal ID: {"{{1.payload.responses.deal_id.value}}"}
              <br />
              Deal stage: <b>presentationscheduled</b>
            </div>
            <div style={{ marginTop: 8, fontSize: 12 }}>
              <Tag tone="ok">18273645012 → Reunión agendada</Tag>
            </div>
          </div>
        </MakeCanvas>
      </AppWindow>
      <Toast t={t} at={6800} until={9600} x={420} y={600}>
        Reserva de prueba hecha en Cal.com · Make ha aprendido la estructura
      </Toast>
      <Cursor
        t={t}
        path={[
          [3800, [700, 640]],
          [4600, [935, 310]],
          [5600, [1080, 310]],
          [9000, [900, 620]],
        ]}
        clicks={[4800, 5800]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  17 · Make · escenario 03 (seguimiento)
// ══════════════════════════════════════════════════════════
const S3: Mod[] = [
  { k: "hubspot", app: "HubSpot CRM", act: "Search for Deals", x: 140, y: 230, at: 4500, n: 1 },
  { k: "hubspot", app: "HubSpot CRM", act: "Get a Contact (asociado)", x: 300, y: 230, at: 7000, n: 2 },
  { k: "gmail", app: "Gmail", act: "Recordatorio día 3", x: 460, y: 230, at: 10000, n: 3 },
  { k: "hubspot", app: "HubSpot CRM", act: "Update a Deal · seguimiento_d3", x: 620, y: 230, at: 10800, n: 4 },
];
const S3_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
];

function MakeSeguimiento({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/…/scenarios/… · 03 · Seguimiento día 3" style={rise(inn(t, 0, 600), 30)}>
        <MakeCanvas
          t={t}
          name="03 · Seguimiento día 3"
          mods={S3}
          edges={S3_EDGES}
          flows={[
            [0, 12600],
            [1, 13300],
            [2, 14000],
          ]}
          bubbles={{ 0: 12400, 1: 13100, 2: 13800, 3: 14500 }}
          schedule={
            <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 999, background: "#fff", border: `1px solid ${LINE}`, fontSize: 12 }}>
              <Toggle on={t > 16000} /> Days of the week · L M X J V · 09:00
            </span>
          }
        >
          <div style={{ ...panel, left: 40, top: 322, width: 300, padding: 14, ...pop(inn(t, 600, 400)) }}>
            <b style={{ fontSize: 13.5 }}>Schedule settings</b>
            <Field label="Run scenario" color={MAKE}>Days of the week · Time 09:00</Field>
            <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
              {["L", "M", "X", "J", "V", "S", "D"].map((d, i) => (
                <span key={d} style={{ width: 30, height: 26, borderRadius: 6, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, background: i < 5 ? MAKE : "#f1f0f6", color: i < 5 ? "#fff" : MUTED, ...pop(inn(t, 1200 + i * 150, 250)) }}>
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div style={{ ...panel, left: 370, top: 330, width: 420, padding: 14, ...pop(inn(t, 4800, 400)) }}>
            <b style={{ fontSize: 13.5 }}>1 · Search for Deals · Filter (AND)</b>
            {[
              ["dealstage", "Equal to", "qualifiedtobuy", 5400],
              ["hs_v2_date_entered_qualifiedtobuy", "Less than", "{{addDays(now; -3)}}", 6400],
              ["seguimiento_d3", "Not equal to", "true", 7400],
            ].map(([a, b, c, at]) => (
              <div key={a as string} style={{ display: "grid", gridTemplateColumns: "1.5fr .8fr 1.2fr", gap: 6, marginTop: 8, fontSize: 11.5, ...rise(inn(t, at as number, 300), 6) }}>
                <span style={{ padding: "5px 7px", borderRadius: 6, border: `1px solid ${LINE}`, fontFamily: MONO, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a as string}</span>
                <span style={{ padding: "5px 7px", borderRadius: 6, background: "#f7f6fb" }}>{b as string}</span>
                <span style={{ padding: "5px 7px", borderRadius: 6, border: `1px solid ${LINE}`, fontFamily: MONO, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c as string}</span>
              </div>
            ))}
          </div>
          <div style={{ ...panel, left: 820, top: 70, width: 320, padding: 14, ...rise(inn(t, 12600, 500), 12) }}>
            <b style={{ fontSize: 13.5 }}>Hoy, 09:00 · 3 negocios encontrados</b>
            {[
              ["Marea Films", "Óscar Pujol"],
              ["Pólvora Lab", "Leire Blanco"],
              ["Onda Media", "Marc Vidal"],
            ].map(([co, n], i) => (
              <div key={co} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, padding: "6px 8px", borderRadius: 8, background: "#f7f6fb", fontSize: 12, ...rise(inn(t, 13000 + i * 400, 300), 6) }}>
                <span>
                  <b>{co}</b> · {n}
                </span>
                <Tag tone="ok" style={{ opacity: inn(t, 14600 + i * 300, 300) }}>✓ enviado</Tag>
              </div>
            ))}
          </div>
        </MakeCanvas>
      </AppWindow>
      <Rule t={t} at={15000} until={22000} label="Insistir no es perseguir" style={{ left: 880, bottom: 80 }}>
        Un recordatorio, no cinco. La casilla seguimiento_d3 evita repetirlo.
      </Rule>
      <Turn t={t} at={18500} min={8} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  18 · Entregabilidad
// ══════════════════════════════════════════════════════════
function Entregabilidad({ t }: SceneProps) {
  const recs: [string, string, string, number][] = [
    ["TXT", "@", "v=spf1 include:_spf.google.com ~all", 3800],
    ["TXT", "google._domainkey", "v=DKIM1; k=rsa; p=MIIBIjANBgkqh…IDAQAB", 5600],
    ["TXT", "_dmarc", "v=DMARC1; p=none; rua=mailto:dmarc@nexoops.es", 7400],
  ];
  const score = count(t, 15200, 18500, 0, 96) / 10;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 30, fontSize: 34, color: INK }}>
        SPF · DKIM · DMARC: <em>que tus emails lleguen</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 100, width: 760, padding: 18, ...rise(inn(t, 400, 500), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="dns" size={28} />
          <b>Zona DNS · nexoops.es</b>
          <small style={{ color: MUTED, marginLeft: "auto" }}>Tu proveedor de dominio › DNS</small>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "70px 170px 1fr 70px", gap: 8, marginTop: 12, fontSize: 11.5, fontWeight: 700, color: MUTED }}>
          <span>TIPO</span>
          <span>NOMBRE</span>
          <span>VALOR</span>
          <span>TTL</span>
        </div>
        {recs.map(([a, b, c, at]) => (
          <div key={b} style={{ display: "grid", gridTemplateColumns: "70px 170px 1fr 70px", gap: 8, alignItems: "center", marginTop: 8, padding: "8px 0", borderTop: `1px solid ${LINE}`, fontSize: 12.5, ...rise(inn(t, at, 400), 8) }}>
            <Tag tone="info">{a}</Tag>
            <b style={{ fontFamily: MONO }}>{b}</b>
            <span style={{ fontFamily: MONO, fontSize: 11.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{typed(c, t, at + 200, 45)}</span>
            <span style={{ color: MUTED }}>3600</span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 400, width: 760, padding: 18, ...rise(inn(t, 9500, 500), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="gws" size={28} />
          <b>Consola de administración › Gmail › Autenticar correo</b>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12, fontSize: 13 }}>
          <span style={{ padding: "7px 12px", borderRadius: 6, border: `1px solid ${LINE}` }}>Generar nuevo registro · 2048 bits</span>
          <span style={{ padding: "7px 12px", borderRadius: 6, background: "#1a73e8", color: "#fff", fontWeight: 700 }}>Iniciar autenticación</span>
          {t > 11800 && <Tag tone="ok" style={pop(inn(t, 11800, 300))}>Autenticando correo con DKIM</Tag>}
        </div>
        <div style={{ marginTop: 12, fontSize: 13, color: MUTED, opacity: inn(t, 12600, 400) }}>
          DMARC en <b style={{ color: INK }}>p=none</b> el primer mes (sólo observa). Después, <b style={{ color: INK }}>p=quarantine</b>.
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 100, width: 360, height: 560, padding: 22, textAlign: "center", ...pop(inn(t, 14800, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>mail-tester.com</small>
        <svg width="220" height="220" viewBox="0 0 220 220" style={{ display: "block", margin: "16px auto 0" }} aria-hidden>
          <circle cx="110" cy="110" r="90" stroke="#f1effa" strokeWidth="16" fill="none" />
          <circle cx="110" cy="110" r="90" stroke={OK} strokeWidth="16" fill="none" strokeLinecap="round" strokeDasharray={565.5} strokeDashoffset={565.5 * (1 - score / 10)} transform="rotate(-90 110 110)" />
          <text x="110" y="122" textAnchor="middle" fontSize="44" fontWeight="800" fill={INK}>
            {es(score, 1)}
          </text>
          <text x="110" y="150" textAnchor="middle" fontSize="16" fill={MUTED}>
            / 10
          </text>
        </svg>
        <div style={{ display: "grid", gap: 8, marginTop: 18, textAlign: "left", fontSize: 13 }}>
          {["SPF válido", "DKIM firmado", "DMARC publicado", "Sin enlaces rotos", "Baja visible"].map((s, i) => (
            <div key={s} style={{ display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 16000 + i * 400, 300), 6) }}>
              <span style={{ color: OK, fontWeight: 800 }}>✓</span> {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  19 · Créditos de Make
// ══════════════════════════════════════════════════════════
function Creditos({ t }: SceneProps) {
  const W = 760;
  const scale = (n: number) => (n / 3000) * W;
  const bar = (label: string, n: number, at: number, color: string, y: number, sub?: string) => (
    <div style={{ position: "absolute", left: 0, top: y, width: 1000 }}>
      <small style={{ display: "block", fontSize: 13, color: "#d4cffa", marginBottom: 4 }}>{label}</small>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ height: 30, borderRadius: 8, background: color, width: scale(n) * ease.out(prog(t, at, at + 1200)), minWidth: 4 }} />
        <b style={{ fontSize: 20, color: "#fff", opacity: inn(t, at + 800, 300) }}>{es(count(t, at, at + 1200, 0, n))}</b>
        {sub && <small style={{ color: "#d4cffa", opacity: inn(t, at + 1000, 300) }}>{sub}</small>}
      </div>
    </div>
  );
  const freeLine = 50 + scale(1000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 36, fontSize: 36 }}>
        Créditos de Make <em>al mes</em>
      </h2>
      <div style={{ position: "absolute", left: 50, top: 130, width: 1180, height: 520 }}>
        {bar("01 · cada 15 min, 24 h × 30 días (sólo comprobaciones)", 2880, 1200, BAD, 0, "casi 3 veces el plan Free")}
        {bar("01 · cada 30 min, L–V 8–20 h (comprobaciones)", 528, 5800, WARN, 80)}
        {bar("01 completo · 528 + 60 formularios × 8 módulos", 1008, 11500, "#8d7dff", 190)}
        {bar("02 · reservas por webhook (sólo cuando llegan)", 53, 12300, "#8d7dff", 260)}
        {bar("03 · seguimiento diario", 106, 13100, "#8d7dff", 330)}
        {bar("TOTAL", 1167, 14000, "#ff8a6a", 410, "≈ 12 % del plan Core (10.000)")}
        <div style={{ position: "absolute", left: scale(1000), top: 170, height: 310, borderLeft: "2px dashed #fff", opacity: inn(t, 11500, 400) }}>
          <span style={{ position: "absolute", left: 6, top: -4, color: "#fff", fontSize: 12, fontWeight: 800, whiteSpace: "nowrap" }}>Límite Free · 1.000</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 880, top: 470, width: 340, padding: 16, borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 15500, 500)) }}>
        <b style={{ fontSize: 15 }}>Free: 2 escenarios activos</b>
        <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.45 }}>El 03 es el tercero. Para producción, Core (≈ 9 $/mes en pago anual). Calcúlalo en la pestaña «Créditos Make».</p>
      </div>
      <span style={{ display: "none" }}>{freeLine}</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  20 · Errores típicos
// ══════════════════════════════════════════════════════════
const ERRS: { at: number; title: string; bad: ReactNode; good: ReactNode; fix: string }[] = [
  { at: 3200, title: "Etapa por su nombre", bad: <code style={{ fontFamily: MONO }}>Deal stage: «Nuevo lead»</code>, good: <code style={{ fontFamily: MONO }}>Deal stage: appointmentscheduled</code>, fix: "ID interno" },
  { at: 8000, title: "Email sin codificar", bad: <code style={{ fontFamily: MONO, wordBreak: "break-all" }}>?email=carla.nunez@example.com&amp;name=Carla Núñez</code>, good: <code style={{ fontFamily: MONO, wordBreak: "break-all" }}>?email={"{{encodeURL(email)}}"}</code>, fix: "encodeURL()" },
  { at: 12500, title: "Recordatorio diario", bad: <span>Día 4, 5, 6, 7… el mismo email</span>, good: <span>Filtro seguimiento_d3 ≠ true + marcarla al enviar</span>, fix: "Casilla de control" },
  { at: 17000, title: "Casilla premarcada", bad: <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Check on color={BAD} /> Acepto comunicaciones</span>, good: <span style={{ display: "flex", gap: 8, alignItems: "center" }}><Check on={false} /> Acepto comunicaciones</span>, fix: "Siempre sin marcar" },
];

function Errores({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50, fontSize: 38 }}>
        4 errores típicos · <em>y su arreglo</em>
      </h2>
      {ERRS.map((c, i) => {
        const fixed = t > c.at + 2600;
        return (
          <div key={c.title} style={{ position: "absolute", left: 50 + i * 300, top: 170, width: 280, height: 380, padding: 20, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, c.at, 600)) }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: VIOLET }}>0{i + 1}</span>
            <b style={{ fontSize: 21, letterSpacing: "-.02em" }}>{c.title}</b>
            <div style={{ height: 150, display: "grid", placeItems: "center", borderRadius: 12, background: fixed ? "#f1fbf8" : "#fdf3f2", padding: 14, fontSize: 13.5, lineHeight: 1.45, textAlign: "center" }}>{fixed ? c.good : c.bad}</div>
            <span style={{ justifySelf: "start", padding: "6px 12px", borderRadius: 999, background: fixed ? "#e7f6f3" : "#fdecea", color: fixed ? "#0b7a6b" : "#b3261e", fontSize: 14, fontWeight: 700 }}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <Turn t={t} at={20500} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  21 · Prueba de principio a fin
// ══════════════════════════════════════════════════════════
function Prueba({ t }: SceneProps) {
  // 0–5,5 s: formulario · 5,5–10: Make · 10–15,5: HubSpot + email · 15,5–20: Cal.com · 20–28: tablero
  if (t < 5500) {
    return (
      <div className="axr-vs axr-vs--soft">
        <AppWindow x={190} y={30} w={900} h={600} url="nexoops.es · Diagnóstico gratis" style={rise(inn(t, 0, 500), 30)}>
          <div style={{ position: "absolute", inset: 0, padding: "26px 40px", background: "#fff", color: INK }}>
            <small style={{ color: VIOLET, fontWeight: 700 }}>Para agencias de 3 a 15 personas en remoto</small>
            <h3 style={{ margin: "6px 0 12px", fontSize: 30, letterSpacing: "-.03em" }}>Recupera 10 horas a la semana de tu equipo</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 18px", width: 760 }}>
              {[
                ["Nombre", "Carla Núñez", 600],
                ["Email", "carla.nunez@example.com", 1200],
                ["Empresa", "Estudio Verde", 1900],
                ["Tamaño del equipo", "6-15", 2400],
                ["Presupuesto mensual", "1500-3000", 2800],
                ["Urgencia", "Este mes", 3200],
              ].map(([k, v, at]) => (
                <Field key={k as string} label={k} color={VIOLET} focus={t > (at as number) && t < (at as number) + 500}>
                  {typed(v as string, t, at as number, 40)}
                </Field>
              ))}
            </div>
            <Field label="¿Qué es lo que más tiempo os quita?" color={VIOLET} h={44} style={{ width: 760 }}>
              {typed("Perdemos horas pasando briefs de un sitio a otro", t, 3500, 45)}
            </Field>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 12 }}>
              <Check on={false} color={VIOLET} /> Acepto recibir comunicaciones comerciales (opcional)
            </div>
            <span style={{ display: "inline-block", marginTop: 12, padding: "10px 18px", borderRadius: 999, background: t > 4900 ? OK : VIOLET, color: "#fff", fontWeight: 700 }}>{t > 4900 ? "✓ ¡Recibido!" : "Quiero mi diagnóstico"}</span>
          </div>
        </AppWindow>
        <Cursor t={t} path={[[300, [700, 640]], [4500, [330, 560]]]} clicks={[4700]} />
      </div>
    );
  }
  if (t < 10000) {
    return (
      <div className="axr-vs axr-vs--soft">
        <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/… · 01 · Entrada de leads">
          <MakeCanvas
            t={t + 30000}
            name="01 · Entrada de leads"
            mods={S1}
            edges={S1_EDGES}
            flows={[
              [0, 36000],
              [1, 36400],
              [2, 36800],
              [3, 37200],
              [4, 37600],
              [5, 38000],
              [8, 38400],
              [9, 38800],
            ]}
            bubbles={{ 0: 35900, 1: 36300, 2: 36700, 3: 37100, 4: 37500, 5: 37900, 6: 38300, 9: 38700, 10: 39100 }}
          >
            <div style={{ ...panel, left: 120, top: 360, width: 420, padding: 14, ...pop(inn(t, 7600, 400)) }}>
              <b style={{ fontSize: 13.5 }}>3 · Set multiple variables · salida</b>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <Tag tone="bad">score: 95</Tag>
                <Tag tone="bad">temperatura: Caliente</Tag>
                <Tag tone="mute">importe: 5400</Tag>
              </div>
            </div>
          </MakeCanvas>
        </AppWindow>
        <Cursor t={t} path={[[5500, [400, 640]], [5800, [130, 632]]]} clicks={[5900]} />
      </div>
    );
  }
  if (t < 15500) {
    return (
      <div className="axr-vs axr-vs--soft">
        <AppWindow x={40} y={40} w={560} h={560} url="app.hubspot.com/contacts/…/record/0-1/…">
          <HubShell crumb="Contactos › Carla Núñez">
            <div style={{ position: "absolute", left: 16, top: 62, right: 16, fontSize: 12.5 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 44, height: 44, borderRadius: "50%", background: "#eaf0f6", display: "grid", placeItems: "center", fontWeight: 800, color: HS_INK }}>CN</span>
                <span>
                  <b style={{ fontSize: 17, display: "block" }}>Carla Núñez</b>
                  <small style={{ color: "#516f90" }}>Estudio Verde · carla.nunez@example.com</small>
                </span>
              </div>
              {[
                ["Lead score Nexo", "95"],
                ["Temperatura", "Caliente"],
                ["Tamaño del equipo", "6-15"],
                ["Presupuesto mensual", "1500-3000"],
                ["Urgencia", "Este mes"],
              ].map(([k, v], i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${HS_LINE}`, ...rise(inn(t, 10300 + i * 200, 300), 6) }}>
                  <span style={{ color: "#516f90" }}>{k}</span>
                  <b>{v}</b>
                </div>
              ))}
              <div style={{ marginTop: 12, ...rise(inn(t, 11600, 400), 8) }}>
                <small style={{ color: "#516f90", fontWeight: 700 }}>NEGOCIOS (1)</small>
                <DealCard d={{ co: "Estudio Verde", n: "Enlace enviado", v: 5400, score: 95 }} style={{ marginTop: 6 }} />
              </div>
            </div>
          </HubShell>
        </AppWindow>
        <AppWindow x={620} y={40} w={620} h={560} url="mail.google.com · Bandeja de entrada" style={rise(inn(t, 12000, 500), 20)}>
          <Inbox t={t} at={12400} subject="Carla, tu diagnóstico de operaciones (30 min)">
            <p style={{ margin: "0 0 8px" }}>Hola, Carla:</p>
            <p style={{ margin: "0 0 8px" }}>
              Me contabas que lo que más tiempo os quita es: <b style={{ background: "#fff4dc" }}>«Perdemos horas pasando briefs de un sitio a otro»</b>.
            </p>
            <p style={{ margin: "0 0 8px" }}>En 30 minutos revisamos cómo trabajáis y te digo qué cambiaría primero.</p>
            <span style={{ display: "inline-block", padding: "8px 14px", borderRadius: 6, background: "#1a73e8", color: "#fff", fontWeight: 700, fontSize: 13 }}>Elige tu hueco →</span>
          </Inbox>
        </AppWindow>
        <Cursor t={t} path={[[13000, [900, 640]], [15000, [790, 352]]]} clicks={[15200]} />
      </div>
    );
  }
  if (t < 20000) {
    return (
      <div className="axr-vs axr-vs--soft">
        <AppWindow x={160} y={30} w={960} h={600} url="cal.com/nexoops/diagnostico?name=Carla…&deal_id=18273645012">
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f9fafb", color: CAL_INK }}>
            <div style={{ width: 300, padding: 24, background: "#fff", borderRight: "1px solid #e5e7eb" }}>
              <small style={{ color: "#6b7280" }}>Lucía Ferrer · Nexo Operaciones</small>
              <b style={{ display: "block", fontSize: 21, marginTop: 4 }}>Diagnóstico de 30 min</b>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 6 }}>30 min · Cal Video</div>
              <div style={{ marginTop: 16, fontSize: 13 }}>
                <b>Jueves, 4 de diciembre</b>
                <div>9:30 – 10:00 · Europe/Madrid</div>
              </div>
            </div>
            <div style={{ flex: 1, padding: 24, fontSize: 13 }}>
              <Field label="Tu nombre" color={CAL_INK}>Carla Núñez <Tag tone="ok">rellenado</Tag></Field>
              <Field label="Email" color={CAL_INK}>carla.nunez@example.com <Tag tone="ok">rellenado</Tag></Field>
              <Field label="¿Qué te gustaría resolver en esta llamada?" color={CAL_INK} h={50} focus={t > 16200 && t < 18400}>
                {typed("Ordenar el onboarding de clientes", t, 16400, 30)}
              </Field>
              <small style={{ display: "block", marginTop: 10, color: "#9ca3af", fontFamily: MONO }}>deal_id (oculta) = 18273645012</small>
              <span style={{ display: "inline-block", marginTop: 16, padding: "10px 18px", borderRadius: 8, background: t > 19000 ? OK : CAL_INK, color: "#fff", fontWeight: 700 }}>{t > 19000 ? "✓ Reserva confirmada" : "Confirmar"}</span>
            </div>
          </div>
        </AppWindow>
        <Cursor t={t} path={[[15600, [700, 640]], [16100, [800, 300]], [18600, [530, 452]]]} clicks={[16200, 18800]} />
      </div>
    );
  }
  const moveP = prog(t, 20600, 22000);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/contacts/…/objects/0-3/views/all/board">
        <HubShell crumb="CRM › Negocios · Ventas Nexo">
          <div style={{ position: "absolute", left: 14, top: 64, right: 14, bottom: 14, display: "flex", gap: 10 }}>
            {STAGES.slice(0, 4).map((s, i) => (
              <div key={s.id} style={{ width: 220, flex: "none", borderRadius: 6, background: i === 2 && t > 22000 ? "#fff3ee" : "#eaf0f6", padding: 8, display: "grid", alignContent: "start", gap: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 700, padding: 4 }}>{s.label}</div>
                {(i === 1 ? BOARD[1] : i === 2 ? BOARD[2].slice(1) : BOARD[i]).map((d, k) => (
                  <DealCard key={k} d={d} />
                ))}
                {i === 2 && <div style={{ height: 72 }} />}
              </div>
            ))}
          </div>
          <DealCard d={{ co: "Estudio Verde", n: "Carla Núñez", v: 5400, score: 95 }} hot style={{ position: "absolute", width: 204, left: 22 + 230 * (1 + moveP), top: 314 + (174 - 314) * moveP, transform: `rotate(${Math.sin(moveP * Math.PI) * 4}deg)` }} />
          <div style={{ position: "absolute", left: 950, top: 64, width: 130, padding: 10, borderRadius: 8, background: "#fff", border: `1px solid ${HS_LINE}`, fontSize: 11.5, color: HS_INK, ...rise(inn(t, 22400, 500), 8) }}>
            <b>Nota · Make</b>
            <p style={{ margin: "4px 0 0", lineHeight: 1.4, fontSize: 11.5 }}>Reunión el jueves 4 de diciembre, 9:30. Quiere: ordenar el onboarding de clientes.</p>
          </div>
        </HubShell>
      </AppWindow>
      <Toast t={t} at={20300} until={23800} x={420} y={640} tone="ok">
        Webhook de Cal.com recibido · negocio movido en 3 s
      </Toast>
      <Turn t={t} at={24000} min={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  22 · Cierre
// ══════════════════════════════════════════════════════════
function Cierre({ t }: SceneProps) {
  const items: [string, string][] = [
    ["Tu sistema en marcha", "Formulario con scoring, CRM, reserva que se mueve sola y seguimiento."],
    ["5 descargables", "Hoja del embudo, SOP, emails y fórmulas, CSV para HubSpot y landing."],
    ["Checklist PRO", "10 puntos técnicos para dejarlo listo para producción."],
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
        {items.map(([k, v], i) => (
          <div key={k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffb4a0" }}>0{i + 1}</span>
            <b>{k}</b>
            <small>{v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Lanza tu primera campaña en Meta Ads →</b>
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
  comparativa: Comparativa,
  arquitectura: Arquitectura,
  cuentas: Cuentas,
  "embudo-hoja": EmbudoHoja,
  scoring: Scoring,
  "hubspot-propiedades": HubspotPropiedades,
  "hubspot-pipeline": HubspotPipeline,
  "hubspot-formulario": HubspotFormulario,
  "hubspot-importar": HubspotImportar,
  "calcom-evento": CalcomEvento,
  "calcom-webhook": CalcomWebhook,
  "make-entrada": MakeEntrada,
  "make-mapeo": MakeMapeo,
  "make-reservas": MakeReservas,
  "make-seguimiento": MakeSeguimiento,
  entregabilidad: Entregabilidad,
  creditos: Creditos,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
