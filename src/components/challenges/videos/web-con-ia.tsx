"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { PROMPT_INSTRUCTIONS, PROMPT_PLAN } from "@/lib/challenges/videos/web-con-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 13 · Crea una web profesional con IA sin saber programar (PRO)
//  Las 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/web-con-ia.ts: los instantes de aquí van atados a
//  esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Lovable, Supabase, Cloudflare, Umami, Search Console y la hoja de cálculo
//  se dibujan con trazo propio: la distribución, los menús y los campos
//  bastan para reconocerlos, sin logotipos ni capturas.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const VIOLET = "#5b4bf5";
const RED = "#d93c2f";
/** El color que pone Lovable por defecto en la primera versión. */
const GEN_COLOR = "#6366f1";
/** Pausa: terracota de marca y el tono oscuro de los botones (contraste AA). */
const PAUSA = "#d9774a";
const PAUSA_BTN = "#9c4a24";
const SUPA = "#34c38f";
const CF = "#f38020";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

const HEADLINE_GEN = "Fisioterapia online para tu espalda";
const HEADLINE = "Trabaja sin dolor de espalda desde casa";
const SOBRE_REAL = "Fisioterapia y ergonomía laboral (datos del ejemplo).";

// ── Iconos propios (no logotipos) ─────────────────────────
type GlyphTool = "lovable" | "supabase" | "doc" | "dns" | "umami" | "sheet" | "bolt" | "v0" | "search" | "user";
function Glyph({ tool, size = 40 }: { tool: GlyphTool; size?: number }) {
  switch (tool) {
    case "lovable":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <defs>
            <linearGradient id="wci-lov" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff8a5c" />
              <stop offset="1" stopColor="#a66cff" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill="url(#wci-lov)" />
          <path d="M10 13h20a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-6 5v-5h-5a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z" fill="#fff" />
          <circle cx="15" cy="20" r="1.8" fill="#a66cff" />
          <circle cx="20" cy="20" r="1.8" fill="#d97ab0" />
          <circle cx="25" cy="20" r="1.8" fill="#ff8a5c" />
        </svg>
      );
    case "supabase":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#1d1f1e" />
          <ellipse cx="20" cy="12" rx="10" ry="4" fill="none" stroke={SUPA} strokeWidth="2.4" />
          <path d="M10 12v16c0 2.2 4.5 4 10 4s10-1.8 10-4V12M10 20c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke={SUPA} strokeWidth="2.4" />
        </svg>
      );
    case "doc":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M10 5h14l7 7v23H10z" fill="#fff" stroke="#cfcbe3" strokeWidth="1.6" />
          <path d="M24 5v7h7" fill="none" stroke="#cfcbe3" strokeWidth="1.6" />
          <path d="M14 18h13M14 23h13M14 28h8" stroke={PAUSA} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "dns":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#fff4ea" />
          <circle cx="20" cy="20" r="11" fill="none" stroke={CF} strokeWidth="2.4" />
          <path d="M9 20h22M20 9c-5 6-5 16 0 22M20 9c5 6 5 16 0 22" fill="none" stroke={CF} strokeWidth="2" />
        </svg>
      );
    case "umami":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#111" />
          <rect x="10" y="22" width="5" height="9" rx="1.5" fill="#fff" />
          <rect x="17.5" y="15" width="5" height="16" rx="1.5" fill="#fff" />
          <rect x="25" y="9" width="5" height="22" rx="1.5" fill="#fff" />
        </svg>
      );
    case "sheet":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="9" fill="#e7f5ec" />
          <rect x="8" y="9" width="24" height="22" rx="3" fill="#fff" stroke="#1e8e4e" strokeWidth="2" />
          <path d="M8 16h24M8 23h24M16 9v22M24 9v22" stroke="#1e8e4e" strokeWidth="1.5" />
        </svg>
      );
    case "bolt":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#1a1b26" />
          <path d="M22 6L11 23h8l-2 11 11-17h-8z" fill="#7aa2ff" />
        </svg>
      );
    case "v0":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#fff" stroke="#d9d9de" />
          <text x="20" y="26" textAnchor="middle" fontSize="16" fontWeight="800" fill="#111" fontFamily="system-ui">v0</text>
        </svg>
      );
    case "search":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#eef3ff" />
          <circle cx="18" cy="18" r="8" fill="none" stroke="#3b6fe0" strokeWidth="3" />
          <path d="M24 24l7 7" stroke="#3b6fe0" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      );
    case "user":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#f1eefc" />
          <circle cx="20" cy="15" r="6" fill={VIOLET} />
          <path d="M9 33c1-7 6-10 11-10s10 3 11 10" fill={VIOLET} />
        </svg>
      );
  }
}

/** Varias líneas que se teclean una detrás de otra. */
function typedLines(lines: readonly string[], t: number, at: number, cps: number): string[] {
  let start = at;
  return lines.map((l) => {
    const s = typed(l, t, start, cps);
    start += (l.length / cps) * 1000 + 120;
    return s;
  });
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** Tarjeta blanca flotante. */
function Panel({ x, y, w, h, children, style, dark }: { x: number; y: number; w: number; h?: number; children: ReactNode; style?: CSSProperties; dark?: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        padding: 16,
        borderRadius: 16,
        background: dark ? "#1b1b1f" : "#fff",
        color: dark ? "#ededed" : "#1d1b20",
        boxShadow: "0 24px 60px rgba(0,0,0,.28)",
        fontSize: 13,
        zIndex: 20,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const pill = (bg: string, fg: string, extra?: CSSProperties): CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  padding: "3px 9px",
  borderRadius: 999,
  background: bg,
  color: fg,
  fontSize: 11,
  fontWeight: 700,
  whiteSpace: "nowrap",
  ...extra,
});

const kicker: CSSProperties = { fontSize: 11, fontWeight: 800, letterSpacing: "0.07em", textTransform: "uppercase", color: "#6c6880" };

// ── La web que se construye: «Pausa» ──────────────────────
type FormState = { nombre?: string; email?: string; servicio?: string; consent?: boolean; sent?: "no" | "sending" | "ok" };
type PausaState = {
  color: string;
  /** Color de los botones (por defecto, el de marca). */
  btn?: string;
  headline: string;
  built?: number;
  scroll?: number;
  pending?: boolean;
  sobre?: ReactNode;
  iva?: number;
  form?: FormState;
  mobile?: boolean;
  t?: number;
};

const SKEL: CSSProperties = { color: "transparent", background: "#ecebf3", borderRadius: 6 };

function PausaSite(s: PausaState) {
  const built = s.built ?? 1;
  const p = (i: number) => prog(built, i * 0.17, i * 0.17 + 0.32);
  const sk = (i: number): CSSProperties => (p(i) < 1 ? SKEL : {});
  const op = (i: number) => 0.2 + p(i) * 0.8;
  const m = s.mobile;
  const sc = s.scroll ?? 0;
  const active = sc < 200 ? 0 : sc < 400 ? 1 : sc < 560 ? 2 : 3;
  const f = s.form ?? {};
  const t = s.t ?? 0;
  const btn = s.btn ?? s.color;
  const pend = (txt: string): ReactNode => (
    <span style={{ padding: "2px 8px", borderRadius: 6, border: "1.5px dashed #e0a030", background: "#fff7e6", color: "#9a6a10", fontWeight: 600 }}>{txt}</span>
  );
  const field = (label: string, value: string | undefined, wide?: boolean): ReactNode => (
    <label style={{ display: "grid", gap: 4, fontSize: 11, fontWeight: 600, color: "#6b5d55", gridColumn: wide || m ? "1 / -1" : undefined }}>
      {label}
      <span style={{ minHeight: 30, padding: "6px 10px", borderRadius: 9, border: "1px solid #e6dcd5", background: "#fff", fontSize: 12.5, fontWeight: 400, color: "#2a2320" }}>
        {value}
        {value !== undefined && f.sent === "no" && <Caret t={t} color={s.color} />}
      </span>
    </label>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: "100%", background: "#fffdfb", color: "#2a2320", transform: `translateY(${-sc}px)`, fontSize: 13 }}>
      <header style={{ height: 46, display: "flex", alignItems: "center", gap: 14, padding: "0 22px", borderBottom: "1px solid #f1e9e3", opacity: op(0) }}>
        <b style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 16, letterSpacing: "-0.02em" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
            <rect x="4" y="3" width="3" height="12" rx="1.5" fill={s.color} />
            <rect x="11" y="3" width="3" height="12" rx="1.5" fill={s.color} />
          </svg>
          Pausa
        </b>
        <span style={{ flex: 1 }} />
        {!m &&
          ["Inicio", "Servicios", "Sobre", "Contacto"].map((l, i) => (
            <span key={l} style={{ width: 58, textAlign: "center", fontSize: 12, color: i === active ? s.color : "#7a6d66", fontWeight: i === active ? 700 : 500 }}>
              {l}
            </span>
          ))}
        {m ? (
          <span style={{ padding: "4px 9px", border: "1px solid #e6dcd5", borderRadius: 8, fontSize: 11 }}>Menú</span>
        ) : (
          <span style={{ padding: "6px 12px", borderRadius: 999, background: btn, color: "#fff", fontSize: 11, fontWeight: 700 }}>Pide tu cita</span>
        )}
      </header>

      <section style={{ height: m ? 260 : 230, display: "flex", alignItems: "center", gap: 20, padding: m ? "20px 18px" : "0 30px", background: `${s.color}12`, opacity: op(0) }}>
        <div style={{ flex: 1, display: "grid", gap: 10 }}>
          <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: s.color, ...sk(0) }}>Para quien trabaja desde casa</span>
          <h1 style={{ margin: 0, fontSize: m ? 23 : 30, lineHeight: 1.08, letterSpacing: "-0.03em", ...sk(0) }}>{s.headline}</h1>
          <p style={{ margin: 0, color: "#6b5d55", lineHeight: 1.45, ...sk(0) }}>Valoración por videollamada y un plan de ejercicios de 10 minutos que cabe en tu jornada.</p>
          <span style={{ justifySelf: "start", padding: "9px 16px", borderRadius: 999, background: btn, color: "#fff", fontWeight: 700, fontSize: 12 }}>Pide tu primera valoración →</span>
        </div>
        {!m && (
          <svg width="190" height="160" viewBox="0 0 200 170" aria-hidden style={{ opacity: p(0) }}>
            <circle cx="110" cy="80" r="70" fill={s.color} opacity=".12" />
            <rect x="30" y="118" width="150" height="8" rx="4" fill="#cdbfb6" />
            <rect x="120" y="86" width="46" height="32" rx="4" fill="#3d3330" />
            <circle cx="84" cy="48" r="13" fill="#3d3330" />
            <path d="M84 62v40M84 102l-14 26M84 102l16 26" stroke="#3d3330" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path
              d={`M84 70 L${66 - Math.sin(t / 700) * 6} ${44 - Math.cos(t / 700) * 8} M84 70 L${102 + Math.sin(t / 700) * 6} ${44 - Math.cos(t / 700) * 8}`}
              stroke={s.color}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        )}
      </section>

      <section style={{ height: m ? 330 : 200, padding: m ? "18px" : "22px 30px", opacity: op(1) }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 19, letterSpacing: "-0.02em", ...sk(1) }}>Servicios</h2>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(3, 1fr)", gap: 10 }}>
          {[
            ["Valoración online", "Si te duele y no sabes por qué", "30 min", "45 €"],
            ["Plan de ejercicios", "Cuatro semanas, 10 minutos al día", "4 semanas", "120 €"],
            ["Revisión de tu puesto", "Silla, pantalla y postura", "20 min", "35 €"],
          ].map(([n, w, d, pr], i) => (
            <div key={n} style={{ padding: 12, borderRadius: 12, border: `1px solid ${i === 1 ? s.color : "#f0e6df"}`, background: "#fff", display: "grid", gap: 4 }}>
              <b style={{ fontSize: 13, ...sk(1) }}>{n}</b>
              <span style={{ color: "#7a6d66", fontSize: 11.5, ...sk(1) }}>{w}</span>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ padding: "2px 8px", borderRadius: 999, background: `${s.color}1f`, color: s.color, fontSize: 10.5, fontWeight: 700, ...sk(1) }}>{d}</span>
                <b style={{ fontSize: 17, ...sk(1) }}>{pr}</b>
              </span>
              {(s.iva ?? 0) > 0 && <small style={{ justifySelf: "end", color: "#8a7d76", fontSize: 10, opacity: s.iva }}>IVA incluido</small>}
            </div>
          ))}
        </div>
      </section>

      <section style={{ height: m ? 220 : 150, padding: m ? "18px" : "20px 30px", background: "#faf5f1", opacity: op(2), display: "grid", alignContent: "start", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 19, letterSpacing: "-0.02em", ...sk(2) }}>Sobre Pausa</h2>
        <p style={{ margin: 0, lineHeight: 1.5, ...sk(2) }}>
          <b>Quién está detrás: </b>
          {s.sobre !== undefined ? s.sobre : s.pending ? pend("[PENDIENTE: formación y n.º de colegiado]") : SOBRE_REAL}
        </p>
        <p style={{ margin: 0, lineHeight: 1.5, color: "#6b5d55", ...sk(2) }}>Primero entendemos tu jornada y tu puesto; después, pocos ejercicios y bien explicados.</p>
      </section>

      <section style={{ height: 360, padding: m ? "18px" : "20px 30px", opacity: op(3) }}>
        <h2 style={{ margin: "0 0 4px", fontSize: 19, letterSpacing: "-0.02em", ...sk(3) }}>Pide tu cita</h2>
        <p style={{ margin: "0 0 10px", color: "#7a6d66", ...sk(3) }}>Te respondemos en 24 horas laborables.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, maxWidth: 520 }}>
          {field("Nombre", f.nombre)}
          {field("Email", f.email)}
          {field("Servicio", f.servicio ?? "Valoración online")}
          {field("Preferencia horaria", "Mañanas")}
          <label style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "#6b5d55" }}>
            <span
              style={{
                width: 16,
                height: 16,
                flex: "none",
                borderRadius: 4,
                border: `2px solid ${f.consent ? s.color : "#d7cbc3"}`,
                background: f.consent ? s.color : "#fff",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              {f.consent ? "✓" : ""}
            </span>
            He leído y acepto la <u>política de privacidad</u>
          </label>
          <span style={{ gridColumn: "1 / -1", padding: 10, borderRadius: 999, textAlign: "center", background: f.sent === "ok" ? TEAL : btn, color: "#fff", fontWeight: 700 }}>
            {f.sent === "sending" ? "Enviando…" : f.sent === "ok" ? "✓ Solicitud recibida. Te escribimos en 24 h" : "Enviar solicitud"}
          </span>
        </div>
      </section>
    </div>
  );
}

// ── Lovable (recreación propia) ───────────────────────────
function ChatMsg({ who, children, style }: { who: "user" | "ai"; children: ReactNode; style?: CSSProperties }) {
  if (who === "user")
    return (
      <div style={{ alignSelf: "flex-end", maxWidth: "88%", padding: "9px 12px", borderRadius: "14px 14px 4px 14px", background: "#ece6f7", fontSize: 12, lineHeight: 1.45, ...style }}>
        {children}
      </div>
    );
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, lineHeight: 1.5, color: "#3b3640", ...style }}>
      <Glyph tool="lovable" size={20} />
      <div style={{ flex: 1, display: "grid", gap: 4 }}>{children}</div>
    </div>
  );
}

type Mode = "Build" | "Plan" | "Chat";
const MODE_COLOR: Record<Mode, string> = { Build: "#1d1b20", Plan: "#b4570e", Chat: VIOLET };

function LovableShell({
  chat,
  input,
  children,
  mode = "Build",
  publish,
  route = "/",
  toolbar,
  top,
}: {
  chat: ReactNode;
  input?: ReactNode;
  children: ReactNode;
  mode?: Mode;
  publish?: boolean;
  route?: string;
  /** Modo activo de la barra de la vista previa. */
  toolbar?: "select" | "text";
  top?: ReactNode;
}) {
  const btn = (label: string, on?: boolean): ReactNode => (
    <span style={{ padding: "6px 11px", borderRadius: 8, border: "1px solid #e4e0da", fontSize: 12, fontWeight: 600, background: on ? "#efe9ff" : "#fff", color: on ? VIOLET : "#3b3640" }}>{label}</span>
  );
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fbfaf8", fontSize: 13 }}>
      <div style={{ flex: "none", height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", borderBottom: "1px solid #ece9e4", background: "#fff" }}>
        <Glyph tool="lovable" size={22} />
        <b style={{ fontSize: 13 }}>pausa-fisio</b>
        <span style={pill("#f3f1ee", "#6f6a74", { fontWeight: 500 })}>Pro</span>
        <span style={{ flex: 1 }} />
        {top}
        {btn("History")}
        {btn("More ▾")}
        <span style={{ padding: "7px 14px", borderRadius: 8, background: "#1d1b20", color: "#fff", fontWeight: 700, fontSize: 12, transform: `scale(${publish ? 0.92 : 1})` }}>Publish</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 340, flex: "none", display: "flex", flexDirection: "column", borderRight: "1px solid #ece9e4" }}>
          <div style={{ flex: 1, overflow: "hidden", padding: 14, display: "flex", flexDirection: "column", gap: 12, justifyContent: "flex-end" }}>{chat}</div>
          <div style={{ margin: 12, minHeight: 74, padding: "10px 12px", borderRadius: 14, border: "1px solid #e4e0da", background: "#fff", fontSize: 12, color: "#3b3640", display: "grid", gap: 8 }}>
            <span style={{ minHeight: 18 }}>{input ?? <span style={{ color: "#a19ba6" }}>Pide un cambio a Lovable…</span>}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 22, height: 22, borderRadius: 7, border: "1px solid #e4e0da", display: "grid", placeItems: "center", color: "#6f6a74" }}>+</span>
              <span style={pill(`${MODE_COLOR[mode]}14`, MODE_COLOR[mode], { border: `1px solid ${MODE_COLOR[mode]}40` })}>● {mode} ▾</span>
              <span style={{ flex: 1 }} />
              <i style={{ width: 24, height: 24, borderRadius: "50%", background: "#1d1b20", color: "#fff", fontStyle: "normal", display: "grid", placeItems: "center", fontSize: 12 }}>↑</i>
            </span>
          </div>
        </div>
        <div style={{ position: "relative", flex: 1, padding: 12, background: "#f1efeb" }}>
          <div style={{ position: "relative", height: "100%", borderRadius: 10, overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px #e4e0da" }}>
            <div style={{ height: 30, display: "flex", alignItems: "center", gap: 8, padding: "0 10px", background: "#f7f6f3", borderBottom: "1px solid #ece9e4", fontSize: 10.5, color: "#8a8590" }}>
              <span style={{ padding: "2px 8px", borderRadius: 6, background: "#fff", border: "1px solid #e4e0da", fontFamily: MONO }}>{route}</span>
              <span style={{ flex: 1 }} />
              {[
                ["select", "⬚ Select"],
                ["text", "T Edit text"],
                ["draw", "✎ Draw"],
                ["comment", "Comment"],
              ].map(([k, l]) => (
                <span key={k} style={{ padding: "2px 7px", borderRadius: 6, background: toolbar === k ? "#efe9ff" : "transparent", color: toolbar === k ? VIOLET : "#8a8590", fontWeight: toolbar === k ? 700 : 500 }}>
                  {l}
                </span>
              ))}
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 30, bottom: 0, overflow: "hidden" }}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Supabase (recreación propia) ──────────────────────────
function SupaShell({ section, children }: { section: string; children: ReactNode }) {
  const nav = ["Project overview", "Table Editor", "SQL Editor", "Database", "Authentication", "Storage", "Advisors", "Project Settings"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#171717", color: "#ededed", fontSize: 13 }}>
      <div style={{ width: 180, flex: "none", padding: "14px 10px", borderRight: "1px solid #2a2a2a", display: "grid", alignContent: "start", gap: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Glyph tool="supabase" size={22} />
          <b style={{ fontSize: 12 }}>pausa-web</b>
          <span style={pill("transparent", "#9a9a9a", { border: "1px solid #3a3a3a", fontWeight: 500, fontSize: 10 })}>Free</span>
        </div>
        {nav.map((n) => (
          <span key={n} style={{ padding: "6px 8px", borderRadius: 6, color: n === section ? "#fff" : "#9a9a9a", background: n === section ? "#2a2a2a" : "transparent", fontSize: 12 }}>
            {n}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", padding: 18 }}>{children}</div>
    </div>
  );
}

const COLS = ["id", "created_at", "nombre", "email", "servicio", "preferencia", "consentimiento", "origen", "estado"];
const GRID = "56px 92px 70px 128px 80px 82px 100px 80px 62px";

function SupaTable({ rows, hl, fade = 0 }: { rows: string[][]; hl?: boolean; fade?: number }) {
  return (
    <div style={{ borderRadius: 8, border: "1px solid #2e2e2e", overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: GRID, background: "#202020", fontSize: 10.5, color: "#a8a8a8" }}>
        {COLS.map((c) => (
          <span key={c} style={{ padding: "7px 7px", borderRight: "1px solid #2e2e2e", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {c}
          </span>
        ))}
      </div>
      {rows.length === 0 ? (
        <div style={{ padding: "34px 0", textAlign: "center", color: "#8a8a8a", fontSize: 12 }}>Esta tabla está vacía</div>
      ) : (
        rows.map((r, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: GRID,
              fontSize: 10.5,
              background: hl ? "rgba(52,195,143,.16)" : "transparent",
              boxShadow: hl ? `inset 3px 0 0 ${SUPA}` : undefined,
              opacity: 1 - fade,
            }}
          >
            {r.map((c, k) => (
              <span key={k} style={{ padding: "7px 7px", borderRight: "1px solid #2a2a2a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {c}
              </span>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

const ROW_PRUEBA = ["a3f1…", "hace 2 s", "Alex", "alex@ejemplo.com", "valoracion", "mananas", "true", "directo", "nueva"];

// ── Cloudflare (recreación propia, sin logotipo) ──────────
function CfShell({ section, children }: { section: string; children: ReactNode }) {
  const nav = ["Account Home", "Domain Registration", "DNS", "SSL/TLS", "Security", "Analytics"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f7f7f8", color: "#1d1d1f", fontSize: 13 }}>
      <div style={{ width: 190, flex: "none", padding: "14px 10px", background: "#fff", borderRight: "1px solid #e5e5ea", display: "grid", alignContent: "start", gap: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Glyph tool="dns" size={22} />
          <b style={{ fontSize: 12 }}>Mi cuenta</b>
        </div>
        {nav.map((n) => (
          <span key={n} style={{ padding: "6px 8px", borderRadius: 6, fontSize: 12, color: n === section ? CF : "#555", background: n === section ? "#fff4ea" : "transparent", fontWeight: n === section ? 700 : 500 }}>
            {n}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", padding: 20 }}>{children}</div>
    </div>
  );
}

/** Interruptor de proxy: nube gris (DNS only) o naranja (Proxied). */
function ProxyToggle({ on }: { on: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 600, color: on ? CF : "#6b6b70" }}>
      <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden>
        <path d="M7 14h13a4 4 0 0 0 0-8 6 6 0 0 0-11.4-1.6A4.5 4.5 0 0 0 7 14z" fill={on ? CF : "#b6b6bb"} />
      </svg>
      {on ? "Proxied" : "DNS only"}
    </span>
  );
}

// ── Hoja de cálculo (recreación propia) ───────────────────
function SheetShell({ tab, cell, formula, children }: { tab: string; cell: string; formula: string; children: ReactNode }) {
  const tabs = ["Instrucciones", "Supuestos", "Sitemap-SEO", "Costes", "Escenarios", "Lanzamiento", "Dashboard"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", fontSize: 12, color: "#1f2328" }}>
      <div style={{ height: 34, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", borderBottom: "1px solid #e3e6ea", background: "#f8f9fa" }}>
        <Glyph tool="sheet" size={20} />
        <b>planificador-web-pausa.xlsx</b>
        <span style={{ color: "#6b7280" }}>Archivo · Editar · Ver · Insertar · Formato · Datos</span>
      </div>
      <div style={{ height: 30, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", borderBottom: "1px solid #e3e6ea" }}>
        <span style={{ width: 48, padding: "2px 6px", border: "1px solid #d0d5db", borderRadius: 4, fontFamily: MONO, fontSize: 11 }}>{cell}</span>
        <i style={{ fontStyle: "italic", color: "#6b7280", fontWeight: 700 }}>fx</i>
        <span style={{ fontFamily: MONO, fontSize: 12, color: "#0b57d0" }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ height: 30, display: "flex", alignItems: "center", gap: 2, padding: "0 8px", borderTop: "1px solid #e3e6ea", background: "#f8f9fa" }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "5px 10px", fontSize: 11, borderRadius: "0 0 6px 6px", background: x === tab ? "#fff" : "transparent", color: x === tab ? "#1e8e4e" : "#5f6368", fontWeight: x === tab ? 700 : 500, borderTop: x === tab ? "2px solid #1e8e4e" : "2px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function Grid({ cols, rows, widths, sel, inputCols = [], cellStyle }: { cols: string[]; rows: ReactNode[][]; widths: number[]; sel?: [number, number]; inputCols?: number[]; cellStyle?: (r: number, c: number) => CSSProperties | undefined }) {
  const tpl = `34px ${widths.map((w) => `${w}px`).join(" ")}`;
  const letters = "ABCDEFGHIJKL";
  return (
    <div style={{ display: "grid", fontSize: 11.5 }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, background: "#f8f9fa", color: "#5f6368", fontSize: 10.5 }}>
        <span style={{ borderRight: "1px solid #e3e6ea", borderBottom: "1px solid #e3e6ea" }} />
        {widths.map((_, i) => (
          <span key={i} style={{ textAlign: "center", padding: "3px 0", borderRight: "1px solid #e3e6ea", borderBottom: "1px solid #e3e6ea" }}>
            {letters[i]}
          </span>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: tpl }}>
        <span style={{ background: "#f8f9fa", color: "#5f6368", fontSize: 10.5, textAlign: "center", padding: "6px 0", borderRight: "1px solid #e3e6ea", borderBottom: "1px solid #e3e6ea" }}>4</span>
        {cols.map((c) => (
          <b key={c} style={{ padding: "6px 6px", background: "#2a2320", color: "#fff", borderRight: "1px solid #444", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {c}
          </b>
        ))}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "grid", gridTemplateColumns: tpl }}>
          <span style={{ background: "#f8f9fa", color: "#5f6368", fontSize: 10.5, textAlign: "center", padding: "7px 0", borderRight: "1px solid #e3e6ea", borderBottom: "1px solid #e3e6ea" }}>{ri + 5}</span>
          {r.map((c, ci) => (
            <span
              key={ci}
              style={{
                padding: "7px 6px",
                borderRight: "1px solid #e3e6ea",
                borderBottom: "1px solid #e3e6ea",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                background: inputCols.includes(ci) ? "#fff2cc" : "#fff",
                outline: sel && sel[0] === ri && sel[1] === ci ? "2px solid #0b57d0" : undefined,
                outlineOffset: -2,
                ...cellStyle?.(ri, ci),
              }}
            >
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Umami (recreación propia) ─────────────────────────────
function UmamiShell({ section, children }: { section: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fafafa", color: "#111", fontSize: 13 }}>
      <div style={{ height: 46, display: "flex", alignItems: "center", gap: 18, padding: "0 18px", background: "#fff", borderBottom: "1px solid #e5e5e5" }}>
        <Glyph tool="umami" size={22} />
        {["Dashboard", "Websites", "Reports", "Settings"].map((n) => (
          <span key={n} style={{ fontWeight: n === section ? 700 : 500, color: n === section ? "#111" : "#777", borderBottom: n === section ? "2px solid #111" : "2px solid transparent", padding: "12px 0" }}>
            {n}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", padding: 20 }}>{children}</div>
    </div>
  );
}

/** Terminal con comandos y respuesta. */
function Term({ lines, t, at, every = 120, w, h }: { lines: { s: string; c?: string }[]; t: number; at: number; every?: number; w: number; h: number }) {
  return (
    <div style={{ width: w, height: h, padding: 14, borderRadius: 12, background: "#0f0f14", color: "#d7d7e0", fontFamily: MONO, fontSize: 12, lineHeight: 1.55, overflow: "hidden" }}>
      {lines.map((l, i) => {
        const p = inn(t, at + i * every, 200);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ opacity: p, color: l.c, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
            {l.s || " "}
          </div>
        );
      })}
    </div>
  );
}

/** Indicador circular (PageSpeed). */
function Gauge({ v, label, p }: { v: number; label: string; p: number }) {
  const C = 2 * Math.PI * 30;
  const val = Math.round(v * p);
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 6, width: 110 }}>
      <svg width="76" height="76" viewBox="0 0 76 76" aria-hidden>
        <circle cx="38" cy="38" r="30" fill="#e6f4ea" stroke="#d4eedb" strokeWidth="6" />
        <circle cx="38" cy="38" r="30" fill="none" stroke="#0c9d58" strokeWidth="6" strokeDasharray={C} strokeDashoffset={C * (1 - (v / 100) * p)} transform="rotate(-90 38 38)" strokeLinecap="round" />
        <text x="38" y="45" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0a7a43">
          {val}
        </text>
      </svg>
      <small style={{ fontSize: 11.5, color: "#444", textAlign: "center" }}>{label}</small>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Crea una web profesional con IA sin saber programar".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#wci-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="wci-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd1b9" />
            <stop offset="1" stopColor="#8d7dff" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#9fe7da" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA · PRO
        </span>
        <h1 style={{ fontSize: 56 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 130, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Dominio propio", "Base de datos segura", "Medición sin cookies"].map((p, i) => (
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
function Resultado({ t }: SceneProps) {
  const scroll = track(t, [
    [0, 0],
    [5500, 0],
    [6800, 230],
    [8000, 230],
    [9000, 420],
    [9800, 420],
    [10800, 440],
  ]);
  const badges = [
    { at: 1800, g: "dns" as const, b: "Dominio propio", s: "pausa-fisio.com · https" },
    { at: 5500, g: "doc" as const, b: "6 rutas", s: "inicio, servicios, sobre, contacto y legales" },
    { at: 11000, g: "supabase" as const, b: "Supabase con RLS", s: "el público sólo puede insertar" },
    { at: 16500, g: "umami" as const, b: "Umami", s: "visitas y envíos, sin cookies" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={80} y={44} w={860} h={590} url="pausa-fisio.com" style={rise(inn(t, 0, 700), 40)}>
        <PausaSite color={PAUSA} btn={PAUSA_BTN} headline={HEADLINE} scroll={scroll} iva={1} t={t} />
      </AppWindow>
      <Spot t={t} at={1500} until={5000} x={260} y={46} w={200} h={24} r={8} />
      <Spot t={t} at={11200} until={15800} x={110} y={170} w={560} h={300} />
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 980, top: 110 + i * 110, width: 270, ...pop(inn(t, x.at, 520)) }}>
          <Glyph tool={x.g} size={30} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <div style={{ position: "absolute", left: 80, top: 650, ...pill("rgba(255,255,255,.1)", "#cfc8ff", { fontSize: 12 }), opacity: inn(t, 2500) }}>Caso de ejemplo ficticio</div>
    </div>
  );
}

// ── 03 · Las tres herramientas ────────────────────────────
function Comparativa({ t }: SceneProps) {
  const cols = [
    { g: "lovable" as const, n: "Lovable" },
    { g: "bolt" as const, n: "Bolt.new" },
    { g: "v0" as const, n: "v0" },
  ];
  const rows: [string, string, string, string][] = [
    ["Plan gratis", "5 créditos/día (máx. 30/mes)", "1 M tokens/mes", "Límite diario de mensajes"],
    ["Dominio propio", "Pro · desde 25 $/mes", "Pro · 25 $/mes", "Plus · 30 $/mes"],
    ["Su punto fuerte", "Web + datos, guiado", "Código en el navegador", "Interfaces React + Vercel"],
  ];
  const why = [
    { at: 10500, s: "Conecta tu propio Supabase y te pide aprobar cada migración" },
    { at: 17000, s: "Modo Plan y modo Chat: planificas y preguntas sin tocar código" },
    { at: 18200, s: "Edit text inline: 100 ediciones de texto gratis cada 24 h" },
    { at: 19400, s: "Security scan al abrir Publish" },
  ];
  const chosen = inn(t, 23000, 600);
  const W0 = 230;
  const WC = 290;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 44 }}>
        Construir: 3 herramientas top, <em>una elegida</em>
      </h2>
      <Panel x={90} y={116} w={1100} style={{ padding: 0, overflow: "hidden", ...rise(inn(t, 600, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: `${W0}px repeat(3, ${WC}px)` }}>
          <span style={{ padding: 14, ...kicker }}>Comparativa</span>
          {cols.map((c, i) => (
            <div
              key={c.n}
              style={{
                padding: 14,
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: i === 0 ? `rgba(166,108,255,${0.06 + chosen * 0.1})` : "#faf9fc",
                borderLeft: "1px solid #eee",
                ...pop(inn(t, 400 + i * 500, 500)),
              }}
            >
              <Glyph tool={c.g} size={30} />
              <b style={{ fontSize: 16 }}>{c.n}</b>
              {i === 0 && chosen > 0 && <span style={pill(VIOLET, "#fff", { marginLeft: "auto", transform: `scale(${0.7 + chosen * 0.3})` })}>✓ Elegida</span>}
            </div>
          ))}
          {rows.map((r, ri) => (
            <div key={r[0]} style={{ display: "contents" }}>
              {r.map((c, ci) => (
                <span
                  key={ci}
                  style={{
                    padding: "12px 14px",
                    borderTop: "1px solid #eee",
                    borderLeft: ci ? "1px solid #eee" : undefined,
                    fontWeight: ci === 0 ? 700 : 500,
                    color: ci === 0 ? "#3b3640" : "#1d1b20",
                    background: ci === 1 ? `rgba(166,108,255,${0.04 + chosen * 0.06})` : undefined,
                    ...rise(inn(t, 5000 + ri * 900 + ci * 150, 400), 6),
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Panel>
      <Panel x={90} y={320} w={1100} style={{ ...rise(inn(t, 10200, 500), 16) }}>
        <span style={kicker}>Por qué Lovable para este caso</span>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px", marginTop: 12 }}>
          {why.map((w) => (
            <div key={w.s} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, w.at, 400), 8) }}>
              <span style={{ width: 24, height: 24, flex: "none", borderRadius: "50%", background: TEAL, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>✓</span>
              {w.s}
            </div>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", color: "#6c6880", fontSize: 12.5, opacity: inn(t, 23500) }}>
          Bolt.new y v0 son alternativas serias: enlaces de alta y planes en la ficha del challenge. Precios publicados el 2 dic. 2026.
        </p>
      </Panel>
    </div>
  );
}

// ── 04 · La arquitectura ──────────────────────────────────
function Arquitectura({ t }: SceneProps) {
  const nodes = [
    { x: 70, y: 250, g: "user" as const, n: "Visitante", s: "móvil o portátil", at: 0, cost: "" },
    { x: 340, y: 250, g: "dns" as const, n: "Cloudflare", s: "pausa-fisio.com · DNS", at: 2500, cost: "dominio a precio de coste" },
    { x: 610, y: 250, g: "lovable" as const, n: "Lovable", s: "web React publicada", at: 4500, cost: "Free · Pro desde 25 $/mes" },
    { x: 880, y: 250, g: "supabase" as const, n: "Supabase", s: "tabla solicitudes · RLS", at: 8000, cost: "Free" },
    { x: 610, y: 470, g: "umami" as const, n: "Umami Cloud", s: "visitas y eventos", at: 13500, cost: "Hobby gratis" },
  ];
  const links = [
    { d: "M290 300 H340", at: 2500, label: "" },
    { d: "M560 300 H610", at: 4500, label: "" },
    { d: "M830 300 H880", at: 8000, label: "INSERT con sb_publishable_" },
    { d: "M720 350 V470", at: 13500, label: "" },
  ];
  const cost = inn(t, 17500, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 60 }}>
        La arquitectura de <em>Pausa</em>
      </h2>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {links.map((l, i) => {
          const p = prog(t, l.at, l.at + 900);
          return (
            <g key={i} opacity={p}>
              <path d={l.d} stroke="rgba(159,231,218,.7)" strokeWidth="3" strokeDasharray="8 8" strokeDashoffset={-t / 30} fill="none" />
            </g>
          );
        })}
      </svg>
      {nodes.map((n) => (
        <div
          key={n.n}
          style={{
            position: "absolute",
            left: n.x,
            top: n.y,
            width: 220,
            padding: 14,
            borderRadius: 16,
            background: "#fff",
            color: "#1d1b20",
            display: "grid",
            gap: 6,
            boxShadow: "0 20px 50px rgba(0,0,0,.35)",
            ...pop(inn(t, n.at, 500)),
          }}
        >
          <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Glyph tool={n.g} size={30} />
            <b style={{ fontSize: 15 }}>{n.n}</b>
          </span>
          <small style={{ color: "#6c6880" }}>{n.s}</small>
          {n.cost && <span style={pill("#eefaf6", TEAL, { justifySelf: "start", opacity: cost })}>{n.cost}</span>}
        </div>
      ))}
      <div style={{ position: "absolute", left: 846, top: 210, ...pill("#ffe9a8", "#5a4300", { fontSize: 11.5 }), ...rise(inn(t, 9000, 400), 6) }}>sb_publishable_ · sólo INSERT</div>
      <div style={{ position: "absolute", left: 860, top: 380, width: 260, padding: 12, borderRadius: 12, background: "rgba(255,255,255,.08)", color: "#d9d4ff", fontSize: 12.5, lineHeight: 1.45, ...rise(inn(t, 10500, 500), 8) }}>
        El público no puede leer, cambiar ni borrar filas. Tú las ves en el panel.
      </div>
      <div style={{ position: "absolute", left: 846, top: 520, width: 360, padding: 14, borderRadius: 14, background: "#fff", color: "#1d1b20", display: "grid", gap: 6, ...rise(cost, 14) }}>
        <span style={kicker}>Coste al mes</span>
        <span style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Para empezar (lovable.app)</span>
          <b>0 €</b>
        </span>
        <span style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Con dominio propio</span>
          <b>≈ 25 $ + dominio</b>
        </span>
      </div>
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { g: "lovable" as const, n: "Lovable", url: "lovable.dev/signup", plan: "Free", deal: "−50 % Pro estudiantes", at: 4000 },
    { g: "supabase" as const, n: "Supabase", url: "supabase.com/dashboard/sign-up", plan: "Free", deal: "", at: 10000 },
    { g: "dns" as const, n: "Cloudflare", url: "dash.cloudflare.com/sign-up", plan: "Cuenta gratis", deal: "", at: 14000 },
    { g: "umami" as const, n: "Umami Cloud", url: "cloud.umami.is/signup", plan: "Hobby gratis", deal: "", at: 15600 },
    { g: "search" as const, n: "Search Console", url: "search.google.com/search-console", plan: "Gratis", deal: "", at: 17000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Panel x={170} y={60} w={940} style={{ boxShadow: "0 24px 60px rgba(40,30,90,.18)", ...rise(inn(t, 0, 600), 30) }}>
        <span style={{ ...kicker, color: TEAL }}>Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "6px 0 14px", fontSize: 24, letterSpacing: "-0.02em" }}>Abre estas cinco pestañas, en este orden</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {items.map((it, i) => {
            const done = t > it.at + 900;
            return (
              <div
                key={it.n}
                style={{
                  display: "grid",
                  gridTemplateColumns: "28px 40px 150px 1fr auto",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 14px",
                  borderRadius: 12,
                  border: `1px solid ${done ? "#bfe9dd" : "#ecebf3"}`,
                  background: done ? "#f1fbf8" : "#fff",
                  ...rise(inn(t, 500 + i * 250), 10),
                }}
              >
                <span style={{ width: 24, height: 24, borderRadius: 7, border: `2px solid ${done ? TEAL : "#d6d4e2"}`, background: done ? TEAL : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : i + 1}</span>
                <Glyph tool={it.g} size={34} />
                <b style={{ fontSize: 15 }}>{it.n}</b>
                <span style={{ fontFamily: MONO, fontSize: 13, color: "#3b3640" }}>https://{it.url}</span>
                <span style={{ display: "flex", gap: 6 }}>
                  <span style={pill("#eef0ff", VIOLET)}>{it.plan}</span>
                  {it.deal && <span style={pill("#ffe9a8", "#5a4300", { opacity: inn(t, 7000) })}>{it.deal}</span>}
                </span>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 13, color: "#6c6880", opacity: inn(t, 19000) }}>
          Enlaces exactos en la ficha del challenge. Comprobados el 2 dic. 2026.
        </p>
      </Panel>
      <Cursor
        t={t}
        path={[
          [2500, [900, 680]],
          [3800, [560, 190]],
          [9600, [560, 190]],
          [9900, [560, 252]],
          [13700, [560, 252]],
          [13900, [560, 314]],
          [15400, [560, 314]],
          [15600, [560, 376]],
          [16800, [560, 376]],
          [17000, [560, 438]],
          [20000, [700, 600]],
        ]}
        clicks={[4000, 10000, 14000, 15700, 17100]}
      />
    </div>
  );
}

// ── 06 · El planificador ──────────────────────────────────
const SEO_ROWS: [string, string, string, string][] = [
  ["Inicio", "/", "Trabaja sin dolor de espalda desde casa", "Fisioterapia online para teletrabajo | Pausa"],
  ["Servicios", "/servicios", "Servicios y precios", "Servicios y precios de fisioterapia online | Pausa"],
  ["Sobre", "/sobre", "Quién está detrás de Pausa", "Quiénes somos y cómo trabajamos | Pausa"],
  ["Contacto", "/contacto", "Pide tu cita", "Pide tu primera valoración online | Pausa"],
];
const SERV_LONG = "Servicios y precios de fisioterapia online para teletrabajo | Pausa";

function PlanHoja({ t }: SceneProps) {
  const esc = t > 16500;
  const rowsShown = Math.min(4, Math.floor(prog(t, 4500, 8200) * 4.999));
  const servTitle = t < 13600 ? SERV_LONG : t < 14600 ? SERV_LONG.slice(0, Math.max(SEO_ROWS[1][3].length - 12, Math.round(SERV_LONG.length - ((t - 13600) / 1000) * SERV_LONG.length))) : SEO_ROWS[1][3];
  const rows: ReactNode[][] = SEO_ROWS.slice(0, rowsShown).map((r, i) => {
    const title = i === 1 ? servTitle : r[3];
    const len = title.length;
    const showLen = t > 9000;
    const showOk = t > 11000;
    const ok = len <= 60 && len >= 30;
    return [
      r[0],
      r[1],
      r[2],
      title,
      showLen ? String(len) : "",
      showOk ? <span style={pill(ok ? "#d7f2ea" : "#fbdad6", ok ? "#0b7a6b" : "#a3241a")}>{ok ? "OK" : "Largo"}</span> : "",
    ];
  });
  const sel: [number, number] = t < 10500 ? [0, 4] : t < 13400 ? [0, 5] : [1, 3];
  const formula = t < 10500 ? "=LARGO(E5)" : t < 13400 ? '=SI(F5>60;"Largo";SI(F5<30;"Corto";"OK"))' : servTitle;
  const escRows: ReactNode[][] = [
    ["Visitas al mes", "300", "1.200", "4.000"],
    ["Solicitudes al mes", "9,0", "36,0", "120,0"],
    ["Clientes al mes", "3,6", "14,4", "48,0"],
    ["Ingresos al mes", "342,00 €", "1.368,00 €", "4.560,00 €"],
    ["Coste de herramientas", "0,00 €", "26,92 €", "99,76 €"],
    ["Coste por solicitud", "0,00 €", "0,75 €", "0,83 €"],
    ["Clientes para cubrirlo", "0", "1", "2"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="planificador-web-pausa.xlsx" style={rise(inn(t, 0, 600), 30)}>
        {!esc ? (
          <SheetShell tab="Sitemap-SEO" cell={sel[1] === 3 ? "E6" : sel[1] === 4 ? "F5" : "G5"} formula={formula}>
            <div style={{ padding: "8px 0 0" }}>
              <Grid
                cols={["Página", "Ruta", "H1", "Title", "Car.", "¿Title OK?"]}
                widths={[90, 96, 280, 420, 56, 90]}
                rows={rows}
                sel={sel}
                inputCols={[0, 1, 2, 3]}
              />
            </div>
            <div style={{ position: "absolute", left: 40, top: 220, width: 560, padding: 14, borderRadius: 12, background: "#f8f9fa", border: "1px solid #e3e6ea", fontSize: 12.5, lineHeight: 1.5, ...rise(inn(t, 11200, 500), 8) }}>
              <b>Regla de la hoja:</b> title de 30 a 60 caracteres, description de 120 a 155. Si sale «Largo», acórtalo hasta que se ponga en verde: es lo que Google enseña en el resultado.
            </div>
          </SheetShell>
        ) : (
          <SheetShell tab="Escenarios" cell="C10" formula="=IF(C6=0,0,C9/C6)">
            <div style={{ padding: "8px 0 0" }}>
              <Grid cols={["Métrica", "Gratis", "Lanzamiento", "Crecimiento"]} widths={[240, 130, 130, 130]} rows={escRows} sel={[5, 2]} inputCols={[]} cellStyle={(r) => (r === 0 ? { background: "#fff2cc" } : undefined)} />
            </div>
            <div style={{ position: "absolute", left: 720, top: 30, width: 360, padding: 14, borderRadius: 12, border: "1px solid #e3e6ea", background: "#fff", ...rise(inn(t, 17200, 500), 8) }}>
              <b style={{ fontSize: 13 }}>Ingresos y coste de herramientas al mes</b>
              <svg width="330" height="170" viewBox="0 0 330 170" aria-hidden>
                {[342, 1368, 4560].map((v, i) => {
                  const h = (v / 4560) * 130 * inn(t, 17600 + i * 200, 600);
                  const c = [0, 26.92, 99.76][i];
                  const hc = Math.max(2, (c / 4560) * 130 * inn(t, 17600 + i * 200, 600));
                  return (
                    <g key={i}>
                      <rect x={30 + i * 100} y={150 - h} width="28" height={h} fill="#d9774a" />
                      <rect x={62 + i * 100} y={150 - hc} width="28" height={hc} fill="#2a2320" />
                      <text x={60 + i * 100} y="166" textAnchor="middle" fontSize="10" fill="#555">
                        {["Gratis", "Lanzamiento", "Crecimiento"][i]}
                      </text>
                    </g>
                  );
                })}
                <line x1="20" y1="150" x2="320" y2="150" stroke="#ccc" />
              </svg>
            </div>
            <div style={{ position: "absolute", left: 40, top: 300, width: 640, padding: 14, borderRadius: 12, background: "#eefaf6", color: "#0b5e52", fontSize: 13, lineHeight: 1.5, ...rise(inn(t, 18800, 500), 8) }}>
              Con 1.200 visitas al mes y un 3 % de conversión, <b>un solo cliente</b> paga todas las herramientas. Cifras del ejemplo: cambia las amarillas por las tuyas.
            </div>
          </SheetShell>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [8600, [760, 640]],
          [9200, [866, 168]],
          [10600, [866, 168]],
          [10900, [952, 168]],
          [13200, [952, 168]],
          [13400, [620, 197]],
          [16000, [620, 197]],
          [16300, [454, 627]],
          [19000, [700, 500]],
        ]}
        clicks={[9300, 11000, 13500, 16400]}
      />
      <Turn t={t} at={22000} min={5} />
    </div>
  );
}

// ── 07 · Instrucciones del proyecto ───────────────────────
function Instrucciones({ t }: SceneProps) {
  const open = inn(t, 3200, 400);
  const onInstr = t > 6200;
  const lines = PROMPT_INSTRUCTIONS.split("\n");
  const shown = typedLines(lines, t, 10600, 520);
  const chars = shown.reduce((a, l) => a + l.length, 0) + Math.max(0, shown.filter(Boolean).length - 1);
  const saved = t > 16200;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
        <LovableShell chat={<ChatMsg who="ai" style={{ opacity: 0.5 }}>Proyecto nuevo. ¿Qué quieres crear?</ChatMsg>}>
          <PausaSite color={GEN_COLOR} headline={HEADLINE_GEN} built={0} t={t} />
        </LovableShell>
        {open > 0 && (
          <div style={{ position: "absolute", inset: 0, background: `rgba(20,16,40,${0.35 * open})`, display: "grid", placeItems: "center" }}>
            <div style={{ width: 960, height: 500, borderRadius: 16, background: "#fff", display: "flex", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.35)", ...rise(open, 16) }}>
              <div style={{ width: 200, padding: 14, background: "#faf9f7", borderRight: "1px solid #ece9e4", display: "grid", alignContent: "start", gap: 4 }}>
                <b style={{ fontSize: 13, marginBottom: 8 }}>Project settings</b>
                {["General", "Instructions", "Domains", "Integrations", "Usage"].map((n) => {
                  const on = n === (onInstr ? "Instructions" : "General");
                  return (
                    <span key={n} style={{ padding: "7px 10px", borderRadius: 8, fontSize: 12.5, background: on ? "#efe9ff" : "transparent", color: on ? VIOLET : "#3b3640", fontWeight: on ? 700 : 500 }}>
                      {n}
                    </span>
                  );
                })}
              </div>
              <div style={{ flex: 1, padding: 20, display: "grid", gridTemplateRows: "auto auto 1fr auto", gap: 10 }}>
                <b style={{ fontSize: 17 }}>{onInstr ? "Instructions" : "General"}</b>
                <small style={{ color: "#6f6a74" }}>{onInstr ? "Contexto que Lovable lee en cada mensaje de este proyecto." : "Nombre del proyecto, visibilidad y backend."}</small>
                <div style={{ padding: 12, borderRadius: 10, border: `1px solid ${onInstr && t > 10400 ? "#c9b8ff" : "#e4e0da"}`, fontFamily: MONO, fontSize: 10.5, lineHeight: 1.5, color: "#2b2730", overflow: "hidden", whiteSpace: "pre-wrap" }}>
                  {onInstr ? (
                    shown.some(Boolean) ? (
                      shown.map((l, i) => (l ? <div key={i}>{l}</div> : null))
                    ) : (
                      <span style={{ color: "#a19ba6" }}>Describe el proyecto, el cliente, la marca y las reglas…</span>
                    )
                  ) : (
                    <span style={{ color: "#a19ba6" }}>pausa-fisio</span>
                  )}
                </div>
                <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <small style={{ color: chars > 10000 ? RED : "#6f6a74" }}>{chars.toLocaleString("es-ES")} / 10.000 caracteres</small>
                  <span style={{ flex: 1 }} />
                  <span style={{ padding: "8px 16px", borderRadius: 8, background: saved ? TEAL : "#1d1b20", color: "#fff", fontWeight: 700, fontSize: 12, transform: `scale(${t > 15900 && t < 16200 ? 0.92 : 1})` }}>{saved ? "✓ Saved" : "Save"}</span>
                </span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Keys t={t} at={10300} label="⌘ V" x={700} y={560} />
      <Toast t={t} at={16500} until={21500} x={430} y={650} tone="ok">
        ✓ Lovable leerá esto en cada mensaje: no lo repitas en tus prompts
      </Toast>
      <Cursor
        t={t}
        path={[
          [800, [700, 500]],
          [2600, [836, 52]],
          [3400, [836, 52]],
          [5800, [250, 205]],
          [6800, [250, 205]],
          [9800, [620, 300]],
          [15400, [620, 300]],
          [15900, [1126, 554]],
          [18000, [1000, 480]],
        ]}
        clicks={[2900, 6000, 10000, 16000]}
      />
    </div>
  );
}

// ── 08 · Modo Plan y construcción ─────────────────────────
const PLAN_STEPS = [
  "Rutas: /, /servicios, /sobre, /contacto, /privacidad, /aviso-legal",
  "Componentes: Header, Hero, ServiceCard, Steps, FAQ, ContactForm, Footer",
  "Formulario: validación y mensaje de éxito; Supabase, después",
  "SEO: title y description por ruta",
  "Blog con 3 artículos de ejemplo",
];

function LovablePrompt({ t }: SceneProps) {
  const mode: Mode = t > 18400 ? "Build" : t > 1300 ? "Plan" : "Build";
  const typedPlan = typed(PROMPT_PLAN, t, 1900, 110);
  const sent = t > 5400;
  const struck = prog(t, 15400, 16200);
  const approved = t > 18200;
  const built = prog(t, 20000, 27200);
  const buildMsg = "Construye la web según el plan aprobado y las instrucciones del proyecto…";
  const input = !sent ? (
    typedPlan ? (
      <span>
        {typedPlan.slice(-150)}
        <Caret t={t} color={VIOLET} />
      </span>
    ) : undefined
  ) : t > 18600 && t < 19600 ? (
    <span>
      {typed(buildMsg, t, 18600, 90)}
      <Caret t={t} color={VIOLET} />
    </span>
  ) : undefined;
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [6200, [640, 360, 1]],
          [7200, [330, 360, 1.45]],
          [17200, [330, 360, 1.45]],
          [19000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell
            mode={mode}
            input={input}
            chat={
              <>
                {sent && (
                  <ChatMsg who="user" style={{ ...rise(inn(t, 5400, 300)), opacity: approved ? 0.5 : 1 }}>
                    Antes de escribir código, propón un plan… No construyas nada todavía.
                  </ChatMsg>
                )}
                {t > 6200 && (
                  <ChatMsg who="ai" style={{ ...rise(inn(t, 6200, 300)), opacity: approved ? 0.5 : 1 }}>
                    <span style={{ ...pill("#fff1e0", "#b4570e"), justifySelf: "start" }}>Plan · pendiente de aprobar</span>
                    {PLAN_STEPS.map((s, i) => {
                      const at = 6900 + i * 900;
                      if (t < at) return null;
                      const isBlog = i === 4;
                      return (
                        <span
                          key={s}
                          style={{
                            display: "flex",
                            gap: 6,
                            ...rise(inn(t, at, 300), 6),
                            opacity: isBlog ? 1 - prog(t, 16200, 16800) * 0.6 : 1,
                            textDecoration: isBlog && struck > 0.5 ? "line-through" : undefined,
                            color: isBlog && struck > 0.5 ? RED : undefined,
                          }}
                        >
                          <b style={{ width: 16 }}>{i + 1}</b>
                          {s}
                        </span>
                      );
                    })}
                    {t > 16600 && (
                      <span style={{ display: "flex", gap: 8, marginTop: 4, ...rise(inn(t, 16600, 300), 6) }}>
                        <span style={{ padding: "5px 12px", borderRadius: 8, background: approved ? TEAL : "#1d1b20", color: "#fff", fontWeight: 700, transform: `scale(${t > 17900 && t < 18200 ? 0.92 : 1})` }}>{approved ? "✓ Approved" : "Approve"}</span>
                        <span style={{ padding: "5px 12px", borderRadius: 8, border: "1px solid #e4e0da" }}>Edit plan</span>
                      </span>
                    )}
                  </ChatMsg>
                )}
                {t > 14200 && t < 18400 && (
                  <ChatMsg who="user" style={rise(inn(t, 14200, 300))}>
                    Quita el blog del plan: no lo necesito.
                  </ChatMsg>
                )}
                {t > 19600 && (
                  <ChatMsg who="user" style={rise(inn(t, 19600, 300))}>
                    {buildMsg}
                  </ChatMsg>
                )}
                {t > 20200 && (
                  <ChatMsg who="ai" style={rise(inn(t, 20200, 300))}>
                    {typed("Construyendo las 6 rutas según el plan aprobado…", t, 20300, 50)}
                  </ChatMsg>
                )}
              </>
            }
          >
            <PausaSite color={GEN_COLOR} headline={HEADLINE_GEN} built={built} pending t={t} />
            {built > 0 && built < 1 && (
              <div style={{ position: "absolute", left: 0, right: 0, top: `${built * 100}%`, height: 60, marginTop: -30, background: "linear-gradient(transparent, rgba(166,108,255,.22), transparent)", display: "grid", placeItems: "center" }}>
                <span style={pill("#a66cff", "#fff")}>Construyendo…</span>
              </div>
            )}
          </LovableShell>
        </AppWindow>
        <Spot t={t} at={11800} until={14000} x={74} y={210} w={330} h={250} />
      </Camera>
      <Keys t={t} at={1100} label="⌥ P" x={640} y={560} />
      <div className="axr-vs__rule" style={{ opacity: window_(t, 12000, 17400), left: 860, bottom: 160 }}>
        <b>Por qué en modo Plan</b>
        Corregir un plan cuesta un crédito. Corregir código, varios.
      </div>
      {built > 0 && (
        <>
          <div className="axr-vs__badge" style={{ left: 110, top: 646, width: 200, ...pop(inn(t, 23000, 500)) }}>
            <span>
              <b>Chat</b>
              <small>Build · Plan · Chat</small>
            </span>
          </div>
          <div className="axr-vs__badge" style={{ left: 720, top: 646, width: 220, ...pop(inn(t, 24000, 500)) }}>
            <span>
              <b>Vista previa</b>
              <small>la web, en directo</small>
            </span>
          </div>
        </>
      )}
    </div>
  );
}

// ── 09 · La primera versión ───────────────────────────────
function LovableGenerado({ t }: SceneProps) {
  const scroll = track(t, [
    [0, 0],
    [4500, 0],
    [5600, 230],
    [6800, 230],
    [7800, 440],
    [9000, 440],
    [10000, 420],
  ]);
  const route = t < 5400 ? "/" : t < 7600 ? "/servicios" : t < 9800 ? "/contacto" : "/sobre";
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [10000, [640, 360, 1]],
          [11000, [760, 300, 1.5]],
          [16000, [760, 300, 1.5]],
          [17000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell
            route={route}
            chat={
              <>
                <ChatMsg who="user" style={{ opacity: 0.5 }}>
                  Construye la web según el plan aprobado…
                </ChatMsg>
                <ChatMsg who="ai">
                  <span>Listo: 6 rutas, formulario con validación y SEO por ruta.</span>
                  <span style={rise(inn(t, 9800, 400), 6)}>
                    He dejado <b>[PENDIENTE]</b> en /sobre: no tengo vuestra formación ni el número de colegiado.
                  </span>
                </ChatMsg>
              </>
            }
          >
            <PausaSite color={GEN_COLOR} headline={HEADLINE_GEN} pending scroll={scroll} t={t} />
          </LovableShell>
        </AppWindow>
        <Spot t={t} at={10400} until={15600} x={496} y={286} w={420} h={30} r={8} />
        <Cursor
          t={t}
          path={[
            [0, [900, 500]],
            [4200, [985, 150]],
            [5400, [985, 150]],
            [7300, [1110, 150]],
            [9500, [1050, 150]],
            [10200, [820, 420]],
          ]}
          clicks={[4400, 7400, 9600]}
          hidden={t > 10600}
        />
      </Camera>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 15000, 21800) }}>
        <b>La regla</b>
        Mejor un hueco que una titulación inventada.
      </div>
      <Turn t={t} at={18500} min={8} />
    </div>
  );
}

// ── 10 · Iterar por chat ──────────────────────────────────
const MSG_COLOR = "Cambia sólo el color de los botones a #9C4A24 y su hover a #D9774A. No cambies nada más.";
const MSG_IVA = "En /servicios, añade «IVA incluido» bajo cada precio. No cambies nada más.";

function Iterar({ t }: SceneProps) {
  const m1 = typed(MSG_COLOR, t, 5600, 48);
  const sent1 = t > 7700;
  const m2 = typed(MSG_IVA, t, 11000, 44);
  const sent2 = t > 13000;
  const btn = t > 9000 ? PAUSA_BTN : GEN_COLOR;
  const iva = inn(t, 14600, 500);
  const hist = window_(t, 16000, 25700, 300);
  const star = t > 18200;
  const input = !sent1 && m1 ? m1 : sent1 && !sent2 && m2 ? m2 : "";
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
        <LovableShell
          route="/servicios"
          input={
            input ? (
              <span>
                {input}
                <Caret t={t} color={VIOLET} />
              </span>
            ) : undefined
          }
          chat={
            <>
              <ChatMsg who="ai" style={{ opacity: 0.5 }}>
                Listo: 6 rutas, formulario con validación…
              </ChatMsg>
              {sent1 && (
                <ChatMsg who="user" style={rise(inn(t, 7700, 300))}>
                  {MSG_COLOR}
                </ChatMsg>
              )}
              {sent1 && (
                <ChatMsg who="ai" style={rise(inn(t, 8400, 300))}>
                  {typed("Hecho: botones en #9C4A24 (contraste AA). Nada más cambia.", t, 8600, 60)}
                </ChatMsg>
              )}
              {sent2 && (
                <ChatMsg who="user" style={rise(inn(t, 13000, 300))}>
                  {MSG_IVA}
                </ChatMsg>
              )}
              {sent2 && (
                <ChatMsg who="ai" style={rise(inn(t, 13700, 300))}>
                  {typed("Añadido «IVA incluido» en las tres tarjetas.", t, 13900, 60)}
                </ChatMsg>
              )}
            </>
          }
        >
          <PausaSite color={PAUSA} btn={btn} headline={HEADLINE_GEN} pending scroll={t > 10500 ? 230 : 0} iva={iva} t={t} />
        </LovableShell>
      </AppWindow>
      {hist > 0 && (
        <Panel x={690} y={96} w={340} style={{ display: "grid", gap: 8, ...rise(hist, 10) }}>
          <span style={{ display: "flex", gap: 8 }}>
            <span style={{ ...kicker, color: "#1d1b20" }}>History</span>
            <span style={{ ...kicker }}>Bookmarks</span>
          </span>
          {[
            ["v4", "IVA incluido en servicios", "ahora"],
            ["v3", "Color de botones", "hace 1 min"],
            ["v2", "Primera versión (plan aprobado)", "hace 6 min"],
          ].map(([v, n, w], i) => {
            const rev = i === 1 && t > 21400;
            return (
              <div key={v} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 10, border: "1px solid #ece9e4", background: rev ? "#f4f0ff" : "#fff" }}>
                <b style={{ width: 24 }}>{v}</b>
                <span style={{ flex: 1 }}>{n}</span>
                {i === 0 && <span style={{ color: star ? "#e0a030" : "#cfcbd6", fontSize: 15, transform: `scale(${t > 18200 && t < 18600 ? 1.3 : 1})` }}>★</span>}
                {rev ? <span style={pill(VIOLET, "#fff")}>Revert to this version</span> : <small style={{ color: "#8a8597" }}>{w}</small>}
              </div>
            );
          })}
          {star && <small style={{ color: "#8a6a10", ...rise(inn(t, 18300, 300), 4) }}>★ v4 guardada como marcador: la versión buena</small>}
        </Panel>
      )}
      <div className="axr-vs__rule" style={{ opacity: window_(t, 600, 5400) }}>
        <b>Cómo pedir</b>
        Un cambio por mensaje, y di qué no debe cambiar.
      </div>
      <Spot t={t} at={14800} until={16000} x={500} y={330} w={680} h={100} />
      <Cursor
        t={t}
        path={[
          [4600, [600, 650]],
          [5300, [230, 560]],
          [7400, [230, 560]],
          [7600, [380, 600]],
          [10600, [380, 600]],
          [10800, [230, 560]],
          [12700, [230, 560]],
          [12900, [380, 600]],
          [15600, [380, 600]],
          [16000, [870, 52]],
          [17800, [870, 52]],
          [18200, [995, 168]],
          [21000, [995, 168]],
          [21300, [960, 216]],
          [24000, [1000, 300]],
        ]}
        clicks={[5400, 7650, 10900, 12950, 16100, 18250, 21400]}
      />
    </div>
  );
}

// ── 11 · Editar textos sin gastar ─────────────────────────
function EditarTextos({ t }: SceneProps) {
  const mode = t > 3800 ? "text" : undefined;
  const editing = t > 14200;
  const txt = typed(SOBRE_REAL, t, 14600, 34);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
        <LovableShell route="/sobre" toolbar={mode} chat={<ChatMsg who="ai" style={{ opacity: 0.5 }}>Añadido «IVA incluido» en las tres tarjetas.</ChatMsg>}>
          <PausaSite
            color={PAUSA}
            btn={PAUSA_BTN}
            headline={HEADLINE}
            iva={1}
            pending
            scroll={420}
            sobre={
              editing ? (
                <span style={{ outline: `2px solid ${VIOLET}`, borderRadius: 4, padding: "0 2px" }}>
                  {txt}
                  <Caret t={t} color={VIOLET} />
                </span>
              ) : undefined
            }
            t={t}
          />
          {mode && !editing && t > 6000 && (
            <div style={{ position: "absolute", left: 160, top: 48, padding: "6px 10px", borderRadius: 8, border: `2px dashed ${VIOLET}`, color: VIOLET, fontSize: 11, fontWeight: 700, background: "rgba(255,255,255,.9)" }}>Haz clic en un texto para editarlo</div>
          )}
        </LovableShell>
      </AppWindow>
      <Panel x={850} y={380} w={340} style={{ ...rise(inn(t, 9000, 500), 12) }}>
        <span style={kicker}>Edit text inline</span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, margin: "6px 0" }}>
          <b style={{ fontSize: 30, letterSpacing: "-0.03em" }}>{t > 19000 ? 99 : 100}</b>
          <span style={{ color: "#6f6a74" }}>ediciones de texto gratis</span>
        </div>
        <small style={{ color: "#6f6a74" }}>Se renuevan 24 h después de cada uso. Para estilos o diseño, Select y un mensaje.</small>
      </Panel>
      <Cursor
        t={t}
        path={[
          [1500, [900, 500]],
          [3400, [948, 89]],
          [4200, [948, 89]],
          [13600, [700, 290]],
          [16000, [700, 290]],
          [18000, [760, 360]],
        ]}
        clicks={[3800, 14200]}
      />
      <Turn t={t} at={18500} min={6} />
    </div>
  );
}

// ── 12 · Proyecto en Supabase y conexión ──────────────────
function SupabaseProyecto({ t }: SceneProps) {
  const lov = t > 14400;
  const name = typed("pausa-web", t, 4100, 14);
  const dots = Math.min(20, Math.max(0, Math.floor((t - 6200) / 60)));
  const regionOpen = t > 8000 && t < 9800;
  const region = t > 9600 ? "Central EU (Frankfurt)" : "Selecciona una región";
  const creating = t > 12600;
  const dlg = t > 16200;
  const connected = t > 19400;
  const field = (label: string, value: ReactNode, on?: boolean): ReactNode => (
    <label style={{ display: "grid", gridTemplateColumns: "170px 1fr", alignItems: "center", gap: 12, fontSize: 12.5, color: "#bdbdbd" }}>
      {label}
      <span style={{ padding: "8px 10px", borderRadius: 6, border: `1px solid ${on ? SUPA : "#333"}`, background: "#1f1f1f", color: "#ededed", minHeight: 34 }}>{value}</span>
    </label>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      {!lov ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="supabase.com/dashboard/new" dark style={rise(inn(t, 0, 600), 30)}>
          <SupaShell section="Project overview">
            <div style={{ width: 720, display: "grid", gap: 14 }}>
              <b style={{ fontSize: 18 }}>Create a new project</b>
              {field("Organization", "Pausa (ejemplo) · Free")}
              {field("Project name", name || <span style={{ color: "#666" }}>Nombre del proyecto</span>, t > 4000 && t < 6000)}
              {field(
                "Database password",
                <span style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ letterSpacing: 2 }}>{"•".repeat(dots)}</span>
                  <span style={{ color: SUPA, fontSize: 11.5 }}>Generate a password · Copy</span>
                </span>,
                t > 6000 && t < 8000,
              )}
              {field("Region", <span style={{ color: t > 9600 ? "#fff" : "#888" }}>{region} ▾</span>, t > 8000 && t < 11000)}
              {field("Pricing plan", "Free · 0 $/mes")}
              <span style={{ justifySelf: "end", padding: "9px 16px", borderRadius: 6, background: creating ? "#2a2a2a" : SUPA, color: creating ? "#bdbdbd" : "#0b1f17", fontWeight: 700, transform: `scale(${t > 12300 && t < 12600 ? 0.94 : 1})` }}>
                {creating ? "Setting up project…" : "Create new project"}
              </span>
            </div>
            {regionOpen && (
              <div style={{ position: "absolute", left: 200, top: 222, width: 520, borderRadius: 8, background: "#232323", border: "1px solid #3a3a3a", boxShadow: "0 18px 40px rgba(0,0,0,.5)", ...rise(inn(t, 8000, 250), 6) }}>
                {["East US (North Virginia)", "West EU (Ireland)", "West EU (Paris)", "Central EU (Frankfurt)", "South Asia (Mumbai)"].map((r) => (
                  <div key={r} style={{ padding: "8px 12px", fontSize: 12.5, background: r.startsWith("Central EU") && t > 9000 ? "rgba(52,195,143,.18)" : "transparent", color: r.startsWith("Central EU") ? "#fff" : "#bdbdbd" }}>
                    {r}
                  </div>
                ))}
              </div>
            )}
          </SupaShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell chat={<ChatMsg who="ai" style={{ opacity: 0.5 }}>Listo.</ChatMsg>}>
            <PausaSite color={PAUSA} btn={PAUSA_BTN} headline={HEADLINE} iva={1} t={t} />
          </LovableShell>
          <div style={{ position: "absolute", inset: 0, background: "rgba(20,16,40,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ width: 900, height: 440, borderRadius: 16, background: "#fff", display: "flex", overflow: "hidden", ...rise(inn(t, 14400, 400), 12) }}>
              <div style={{ width: 200, padding: 14, background: "#faf9f7", borderRight: "1px solid #ece9e4", display: "grid", alignContent: "start", gap: 4 }}>
                <b style={{ fontSize: 13, marginBottom: 8 }}>Settings</b>
                {["General", "Instructions", "Domains", "Integrations"].map((n) => (
                  <span key={n} style={{ padding: "7px 10px", borderRadius: 8, fontSize: 12.5, background: n === "General" ? "#efe9ff" : "transparent", color: n === "General" ? VIOLET : "#3b3640", fontWeight: n === "General" ? 700 : 500 }}>
                    {n}
                  </span>
                ))}
              </div>
              <div style={{ flex: 1, padding: 22, display: "grid", alignContent: "start", gap: 14 }}>
                <b style={{ fontSize: 17 }}>General</b>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, border: "1px solid #ece9e4" }}>
                  <Glyph tool="supabase" size={30} />
                  <span style={{ flex: 1, display: "grid" }}>
                    <b>External Supabase</b>
                    <small style={{ color: "#6f6a74" }}>Usa tu propio proyecto: la cuenta, los datos y la facturación son tuyos.</small>
                  </span>
                  <span style={{ padding: "7px 14px", borderRadius: 8, background: connected ? TEAL : "#1d1b20", color: "#fff", fontWeight: 700, fontSize: 12 }}>{connected ? "✓ Connected" : "Connect"}</span>
                </div>
                {dlg && !connected && (
                  <div style={{ padding: 14, borderRadius: 12, border: `1px solid ${VIOLET}`, display: "grid", gap: 8, ...rise(inn(t, 16200, 300), 8) }}>
                    <b>Connect project</b>
                    {[
                      ["pausa-web", "Central EU (Frankfurt)"],
                      ["otro-proyecto", "West EU (Ireland)"],
                    ].map(([p, r], i) => (
                      <span key={p} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, background: i === 0 ? "#f4f0ff" : "#fafafa" }}>
                        <b style={{ flex: 1 }}>{p}</b>
                        <small style={{ color: "#6f6a74" }}>{r}</small>
                        {i === 0 && <span style={pill("#1d1b20", "#fff")}>Connect</span>}
                      </span>
                    ))}
                  </div>
                )}
                {connected && (
                  <div style={{ padding: 12, borderRadius: 12, background: "#eefaf6", color: "#0b5e52", ...rise(inn(t, 19400, 300), 8) }}>
                    pausa-web conectado. Lo verás en More → Supabase. Ojo: el backend integrado (Cloud) y tu Supabase no se cambian solos: decide al principio.
                  </div>
                )}
              </div>
            </div>
          </div>
        </AppWindow>
      )}
      <div className="axr-vs__rule" style={{ opacity: window_(t, 10400, 14200), left: 860, bottom: 120 }}>
        <b>RGPD</b>
        Región en la UE: los datos de tus clientes se quedan en Europa.
      </div>
      <Cursor
        t={t}
        path={[
          [2800, [900, 600]],
          [3800, [700, 150]],
          [5800, [700, 150]],
          [6000, [1080, 196]],
          [7800, [1080, 196]],
          [8000, [600, 242]],
          [9100, [600, 242]],
          [9300, [500, 330]],
          [11800, [500, 330]],
          [12300, [1070, 382]],
          [14600, [900, 450]],
          [15800, [1035, 228]],
          [18600, [1035, 228]],
          [18900, [1010, 330]],
          [21000, [900, 450]],
        ]}
        clicks={[3900, 6100, 8100, 9400, 12400, 16000, 19100]}
      />
    </div>
  );
}

// ── 13 · SQL y RLS ────────────────────────────────────────
const SQL_LINES = [
  "create table if not exists public.solicitudes (",
  "  id uuid primary key default gen_random_uuid(),",
  "  created_at timestamptz not null default now(),",
  "  nombre text not null check (char_length(nombre) between 2 and 80),",
  "  email text not null check (email ~* '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'),",
  "  servicio text not null check (servicio in ('valoracion','plan','puesto')),",
  "  consentimiento boolean not null,",
  "  estado text not null default 'nueva'  -- … y 4 columnas más",
  ");",
  "alter table public.solicitudes enable row level security;",
  "",
  "revoke all on public.solicitudes from anon, authenticated;",
  "grant insert (nombre, email, telefono, servicio, motivo,",
  "              preferencia, consentimiento, origen) on public.solicitudes to anon;",
  "create policy \"publico_inserta_con_consentimiento\"",
  "  on public.solicitudes for insert to anon",
  "  with check (consentimiento = true);",
];

function SqlRls({ t }: SceneProps) {
  const ran = t > 8000;
  const hl = t > 9000 && t < 15000 ? [3, 4, 5, 9] : t > 15000 && t < 21400 ? [11, 12, 13, 14, 15, 16] : [];
  const tests = inn(t, 21500, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="supabase.com/dashboard/project/pausa-web/sql/new" dark>
        <SupaShell section="SQL Editor">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={pill("#2a2a2a", "#ededed", { fontWeight: 600 })}>supabase-solicitudes.sql</span>
            <span style={{ flex: 1 }} />
            <span style={{ padding: "6px 14px", borderRadius: 6, background: SUPA, color: "#0b1f17", fontWeight: 800, fontSize: 12, transform: `scale(${t > 7700 && t < 8000 ? 0.92 : 1})` }}>Run ⌘↵</span>
          </div>
          <div style={{ height: 380, overflow: "hidden", borderRadius: 8, border: "1px solid #2a2a2a", background: "#121212", padding: "8px 0" }}>
            {t > 4600 ? (
              <div style={{ fontSize: 11.5 }}>
                <CodeLines lines={SQL_LINES} t={t} at={4600} every={60} hl={hl} />
              </div>
            ) : (
              <div style={{ padding: 14, color: "#666", fontFamily: MONO, fontSize: 12 }}>-- Escribe o pega tu SQL aquí</div>
            )}
          </div>
          <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, background: "#1d1d1d", border: "1px solid #2a2a2a", fontSize: 12, color: ran ? SUPA : "#777" }}>
            {ran ? "Success. No rows returned" : "Results"}
          </div>
        </SupaShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 9200, 14800), left: 860, bottom: 150 }}>
        <b>Límites en cada campo</b>
        Frenan basura y abusos antes de llegar a tu tabla.
      </div>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 15200, 21200), left: 860, bottom: 150 }}>
        <b>Permisos mínimos</b>
        Sólo INSERT de las columnas del formulario. Nada de leer, cambiar ni borrar.
      </div>
      {tests > 0 && (
        <Panel x={660} y={340} w={520} dark style={{ display: "grid", gap: 8, border: "1px solid #333", ...rise(tests, 12) }}>
          <span style={{ ...kicker, color: "#9a9a9a" }}>Pruebas del final del archivo · rol anon</span>
          {[
            ["A", "insert con consentimiento", "Success", SUPA, 21900],
            ["B", "insert sin consentimiento", "new row violates row-level security policy", "#ff8a7a", 22900],
            ["C", "select * from solicitudes", "permission denied for table solicitudes", "#ff8a7a", 23900],
          ].map(([k, q, r, c, at]) => (
            <div key={k as string} style={{ display: "grid", gridTemplateColumns: "22px 190px 1fr", gap: 8, alignItems: "center", fontSize: 12, ...rise(inn(t, at as number, 300), 6) }}>
              <b>{k}</b>
              <span style={{ fontFamily: MONO, color: "#bdbdbd" }}>{q}</span>
              <span style={{ fontFamily: MONO, color: c as string }}>{r}</span>
            </div>
          ))}
          <small style={{ color: SUPA, opacity: inn(t, 25000) }}>✓ B y C fallan: es justo lo que quieres</small>
        </Panel>
      )}
      <Keys t={t} at={4300} label="⌘ V" x={640} y={600} />
      <Cursor
        t={t}
        path={[
          [1500, [800, 500]],
          [4000, [640, 300]],
          [7400, [1140, 92]],
          [9000, [1000, 300]],
        ]}
        clicks={[4200, 7800]}
        hidden={t > 9200}
      />
    </div>
  );
}

// ── 14 · Formulario conectado ─────────────────────────────
const FORM_MSG = "Conecta el formulario de /contacto a la tabla public.solicitudes, que YA EXISTE. Inserta SIN .select()…";

function FormularioTabla({ t }: SceneProps) {
  const typedMsg = typed(FORM_MSG, t, 400, 34);
  const sent = t > 4200;
  const code = inn(t, 5600, 400);
  const nombre = t > 15400 ? typed("Alex", t, 15500, 14) : undefined;
  const email = t > 16000 ? typed("alex@ejemplo.com", t, 16100, 22) : undefined;
  const consent = t > 17000;
  const sentF: "no" | "sending" | "ok" = t > 17900 ? "ok" : t > 17400 ? "sending" : "no";
  const table = inn(t, 18400, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
        <LovableShell
          route="/contacto"
          input={
            !sent && typedMsg ? (
              <span>
                {typedMsg}
                <Caret t={t} color={VIOLET} />
              </span>
            ) : undefined
          }
          chat={
            <>
              {sent && (
                <ChatMsg who="user" style={rise(inn(t, 4200, 300))}>
                  {FORM_MSG}
                </ChatMsg>
              )}
              {t > 5000 && (
                <ChatMsg who="ai" style={rise(inn(t, 5000, 300))}>
                  <span>{typed("Conectado a public.solicitudes. Sin migraciones: la tabla ya existe.", t, 5100, 60)}</span>
                  <div style={{ padding: 8, borderRadius: 8, background: "#1d1b20", color: "#e9e6f5", fontFamily: MONO, fontSize: 10.5, lineHeight: 1.5, opacity: code }}>
                    <div style={{ color: "#8f89a8" }}>{"// ContactForm.tsx"}</div>
                    <div style={{ background: t > 6200 && t < 11000 ? "rgba(255,213,79,.18)" : undefined }}>
                      await supabase.from(&quot;solicitudes&quot;)
                      <br />
                      {"  "}.insert(fila); <span style={{ color: "#7fd8b0" }}>{"// sin .select()"}</span>
                    </div>
                    <div style={{ background: t > 11000 && t < 15400 ? "rgba(255,213,79,.18)" : undefined }}>
                      if (form.web) return exito(); <span style={{ color: "#7fd8b0" }}>{"// trampa"}</span>
                    </div>
                  </div>
                </ChatMsg>
              )}
            </>
          }
        >
          <PausaSite color={PAUSA} btn={PAUSA_BTN} headline={HEADLINE} iva={1} scroll={440} form={{ nombre, email, consent, sent: sentF, servicio: "Valoración online" }} t={t} />
        </LovableShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 6200, 11000), left: 860, bottom: 180 }}>
        <b>Por qué sin .select()</b>
        Pedir la fila de vuelta es leer. El público no puede: el envío fallaría.
      </div>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 11200, 15200), left: 860, bottom: 180 }}>
        <b>Campo trampa</b>
        Invisible para las personas. Si llega relleno, es un bot: no se guarda.
      </div>
      {table > 0 && (
        <Panel x={412} y={420} w={796} dark style={{ border: "1px solid #333", ...rise(table, 14) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <Glyph tool="supabase" size={20} />
            <b>Table Editor · solicitudes</b>
            <span style={pill("rgba(52,195,143,.16)", SUPA)}>RLS enabled</span>
            <small style={{ marginLeft: "auto", color: "#8a8a8a" }}>1 fila</small>
          </span>
          <SupaTable rows={[ROW_PRUEBA]} hl={t < 23000} />
        </Panel>
      )}
      <Cursor
        t={t}
        path={[
          [3600, [600, 640]],
          [4000, [380, 600]],
          [14800, [380, 600]],
          [15200, [580, 320]],
          [15800, [580, 320]],
          [16000, [850, 320]],
          [16800, [850, 320]],
          [17000, [580, 432]],
          [17200, [800, 468]],
          [19000, [900, 380]],
        ]}
        clicks={[4100, 15300, 16050, 17050, 17300]}
      />
      <Turn t={t} at={21500} min={8} />
    </div>
  );
}

// ── 15 · Publicar y dominio ───────────────────────────────
function PublicarDominio({ t }: SceneProps) {
  const phase = t < 4500 ? 0 : t < 11000 ? 1 : t < 16000 ? 2 : t < 22000 ? 3 : 4;
  const bar = prog(t, 1600, 3200);
  const q = typed("pausa-fisio.com", t, 6000, 18);
  const recs = [
    ["A", "@", "185.158.133.1"],
    ["A", "www", "185.158.133.1"],
    ["TXT", "_lovable", "lovable_verify=8f2c…"],
  ];
  const active = t > 24800;
  return (
    <div className="axr-vs axr-vs--dark">
      {phase === 0 && (
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell publish={t > 800 && t < 1100} chat={<ChatMsg who="ai" style={{ opacity: 0.5 }}>Formulario conectado.</ChatMsg>}>
            <PausaSite color={PAUSA} btn={PAUSA_BTN} headline={HEADLINE} iva={1} t={t} />
          </LovableShell>
          <Panel x={760} y={50} w={370} style={{ display: "grid", gap: 10, ...rise(inn(t, 1100, 300), 8) }}>
            <b style={{ fontSize: 16 }}>Publish</b>
            <span style={{ padding: 10, borderRadius: 10, background: "#f3f1ee", fontSize: 14 }}>
              pausa-fisio<span style={{ color: "#8a8597" }}>.lovable.app</span>
            </span>
            <small style={{ color: "#0b7a6b" }}>✓ Security: sin hallazgos críticos</small>
            <div style={{ height: 6, borderRadius: 6, background: "#ecebf3", overflow: "hidden" }}>
              <i style={{ display: "block", height: "100%", width: `${bar * 100}%`, background: VIOLET }} />
            </div>
            <span style={{ justifySelf: "start", ...pill(t > 3200 ? TEAL : "#1d1b20", "#fff", { padding: "6px 12px", fontSize: 12 }) }}>{t > 3200 ? "✓ Publicada" : "Publicando…"}</span>
          </Panel>
        </AppWindow>
      )}
      {phase === 1 && (
        <AppWindow x={60} y={30} w={1160} h={600} url="dash.cloudflare.com · Domain Registration · Register Domains">
          <CfShell section="Domain Registration">
            <b style={{ fontSize: 18 }}>Register Domains</b>
            <div style={{ display: "flex", gap: 10, margin: "14px 0", width: 640 }}>
              <span style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: `1px solid ${t > 5800 ? CF : "#d5d5da"}`, background: "#fff" }}>
                {q || <span style={{ color: "#999" }}>Busca un dominio</span>}
                {t > 6000 && t < 7200 && <Caret t={t} color={CF} />}
              </span>
              <span style={{ padding: "10px 16px", borderRadius: 8, background: "#1d1d1f", color: "#fff", fontWeight: 700 }}>Search</span>
            </div>
            {t > 7600 && (
              <div style={{ width: 640, display: "grid", gap: 8, ...rise(inn(t, 7600, 300), 8) }}>
                {[
                  ["pausa-fisio.com", "Disponible", true],
                  ["pausafisio.com", "Disponible", false],
                  ["pausa-fisio.es", "Cloudflare no vende .es", false],
                ].map(([d, s, main]) => (
                  <div key={d as string} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, background: "#fff", border: `1px solid ${main ? CF : "#e5e5ea"}` }}>
                    <b style={{ flex: 1 }}>{d}</b>
                    <small style={{ color: (s as string).startsWith("Cloud") ? "#999" : "#0b7a6b" }}>{s}</small>
                    {main && <span style={pill(t > 9200 ? TEAL : CF, "#fff", { padding: "5px 12px" })}>{t > 9200 ? "✓ Comprado" : "Purchase"}</span>}
                  </div>
                ))}
                <small style={{ color: "#666" }}>Precio de coste del registro, igual al renovar. Lo ves al buscar.</small>
              </div>
            )}
          </CfShell>
        </AppWindow>
      )}
      {phase === 2 && (
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio · More → Domains">
          <div style={{ position: "absolute", inset: 0, background: "#fbfaf8", padding: 28, display: "grid", alignContent: "start", gap: 14 }}>
            <b style={{ fontSize: 20 }}>Domains</b>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ flex: 1, padding: 14, borderRadius: 12, border: "1px solid #e4e0da", background: "#fff" }}>
                <b>Find and buy a domain</b>
                <br />
                <small style={{ color: "#6f6a74" }}>Lovable lo compra y configura el DNS</small>
              </span>
              <span style={{ flex: 1, padding: 14, borderRadius: 12, border: `2px solid ${VIOLET}`, background: "#f7f4ff" }}>
                <b>Connect a domain you own</b>
                <br />
                <small style={{ color: "#6f6a74" }}>pausa-fisio.com</small>
              </span>
            </div>
            {t > 12600 && (
              <div style={{ padding: 16, borderRadius: 12, border: "1px solid #e4e0da", background: "#fff", ...rise(inn(t, 12600, 300), 8) }}>
                <b>Set up DNS · añade estos registros en tu proveedor</b>
                <div style={{ display: "grid", gridTemplateColumns: "80px 140px 1fr", gap: 6, marginTop: 10, fontFamily: MONO, fontSize: 13 }}>
                  {["Type", "Name", "Value"].map((h) => (
                    <b key={h} style={{ fontFamily: "inherit", color: "#6f6a74", fontSize: 11 }}>
                      {h}
                    </b>
                  ))}
                  {recs.map((r, i) => r.map((c, k) => <span key={`${i}${k}`} style={{ opacity: inn(t, 13000 + i * 400, 300) }}>{c}</span>))}
                </div>
                <small style={{ display: "block", marginTop: 10, color: "#6f6a74" }}>Copia los valores exactos que te muestre Lovable. Borra antes los A, AAAA o CNAME antiguos.</small>
              </div>
            )}
          </div>
        </AppWindow>
      )}
      {phase === 3 && (
        <AppWindow x={60} y={30} w={1160} h={600} url="dash.cloudflare.com · pausa-fisio.com · DNS · Records">
          <CfShell section="DNS">
            <b style={{ fontSize: 18 }}>DNS Records · pausa-fisio.com</b>
            <div style={{ marginTop: 14, borderRadius: 10, overflow: "hidden", border: "1px solid #e5e5ea", background: "#fff", width: 880 }}>
              <div style={{ display: "grid", gridTemplateColumns: "80px 150px 300px 160px 1fr", padding: "9px 12px", background: "#f2f2f5", fontSize: 11.5, color: "#666", fontWeight: 700 }}>
                <span>Type</span>
                <span>Name</span>
                <span>Content</span>
                <span>Proxy status</span>
                <span>TTL</span>
              </div>
              {recs.map((r, i) => {
                const at = 16400 + i * 1300;
                if (t < at) return null;
                return (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 150px 300px 160px 1fr", padding: "11px 12px", borderTop: "1px solid #eee", alignItems: "center", fontFamily: MONO, fontSize: 12.5, ...rise(inn(t, at, 300), 6) }}>
                    <b style={{ fontFamily: "inherit" }}>{r[0]}</b>
                    <span>{r[1]}</span>
                    <span>{r[2]}</span>
                    {r[0] === "TXT" ? <span style={{ color: "#999", fontFamily: "system-ui" }}>—</span> : <ProxyToggle on={i === 0 && t < 19000} />}
                    <span style={{ fontFamily: "system-ui", color: "#666" }}>Auto</span>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 16, width: 520, padding: 12, borderRadius: 10, background: "#fff4ea", color: "#8a4a0f", fontSize: 13, ...rise(inn(t, 18600, 400), 8) }}>
              Nube <b>gris</b> (DNS only). Con la naranja, el dominio no verifica o el certificado falla.
            </div>
          </CfShell>
        </AppWindow>
      )}
      {phase === 4 && (
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio · More → Domains">
          <div style={{ position: "absolute", inset: 0, background: "#fbfaf8", padding: 28, display: "grid", alignContent: "start", gap: 12 }}>
            <b style={{ fontSize: 20 }}>Domains</b>
            {[
              ["pausa-fisio.com", active ? "Active" : "Verifying…", active],
              ["www.pausa-fisio.com", active ? "Active · redirige al raíz" : "Verifying…", active],
              ["pausa-fisio.lovable.app", "Active", true],
            ].map(([d, s, ok], i) => (
              <div key={d as string} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, background: "#fff", border: "1px solid #e4e0da" }}>
                <b style={{ flex: 1, fontSize: 15 }}>{d}</b>
                {i === 0 && active && <span style={pill(VIOLET, "#fff", { opacity: inn(t, 25800) })}>Primary</span>}
                <span style={pill(ok ? "#d7f2ea" : "#fff2cc", ok ? "#0b7a6b" : "#8a6a10")}>{s}</span>
                <span style={{ color: "#8a8597" }}>⋯</span>
              </div>
            ))}
            <small style={{ color: "#6f6a74" }}>Si tarda: menú ⋯ → Check again. La propagación puede llevar hasta 72 h.</small>
          </div>
        </AppWindow>
      )}
      <div style={{ position: "absolute", left: 60, top: 650, display: "flex", gap: 8 }}>
        {["Publish", "Comprar dominio", "Registros en Lovable", "DNS en Cloudflare", "Verificado"].map((s, i) => (
          <span key={s} style={pill(i === phase ? "#fff" : "rgba(255,255,255,.1)", i === phase ? "#1d1b20" : "#cfc8ff", { fontSize: 12 })}>
            {i + 1} · {s}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", right: 60, top: 650, ...pill("#ffe9a8", "#5a4300", { fontSize: 12 }), opacity: window_(t, 4800, 11000) }}>Dominio propio: plan Pro de Lovable</div>
      <Cursor
        t={t}
        path={[
          [200, [700, 400]],
          [700, [1166, 96]],
          [3600, [1000, 300]],
          [5200, [500, 139]],
          [7400, [800, 139]],
          [8800, [860, 192]],
          [10500, [800, 400]],
          [11800, [880, 140]],
          [15000, [800, 400]],
          [16000, [700, 560]],
          [18800, [656, 226]],
          [21000, [900, 400]],
        ]}
        clicks={[800, 5300, 9000, 12000, 18900]}
      />
      <Turn t={t} at={23500} min={7} />
    </div>
  );
}

// ── 16 · SEO técnico ──────────────────────────────────────
function Seo({ t }: SceneProps) {
  const sent = t > 3200;
  const sc = inn(t, 14000, 500);
  const ps = prog(t, 19200, 21000);
  return (
    <div className="axr-vs axr-vs--dark">
      <Panel x={60} y={40} w={420} h={330} style={{ display: "flex", flexDirection: "column", gap: 10, ...rise(inn(t, 0, 500), 16) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="lovable" size={22} />
          <b>Chat · Build</b>
        </span>
        {sent && (
          <ChatMsg who="user" style={rise(inn(t, 3200, 300))}>
            Añade SEO a todas las rutas sin cambiar el diseño: title y description de la hoja, Open Graph, canonical, robots y sitemap…
          </ChatMsg>
        )}
        {t > 5000 && (
          <ChatMsg who="ai" style={rise(inn(t, 5000, 300))}>
            {typed("Hecho en 6 rutas. noindex en /privacidad y /aviso-legal. JSON-LD MedicalBusiness en el inicio.", t, 5100, 60)}
          </ChatMsg>
        )}
      </Panel>
      <Panel x={500} y={40} w={720} h={330} dark style={{ ...rise(inn(t, 6000, 500), 16) }}>
        <span style={{ ...kicker, color: "#9a9a9a" }}>Lo que ha escrito · src/pages/Servicios.tsx · public/sitemap.xml</span>
        <div style={{ marginTop: 8, fontSize: 11.5 }}>
          <CodeLines
            t={t}
            at={6400}
            every={160}
            hl={t > 8500 && t < 13500 ? [6, 7, 8] : []}
            lines={[
              "<title>Servicios y precios de fisioterapia online | Pausa</title>",
              '<meta name="description" content="Valoración online de 30 minutos, plan…" />',
              '<meta property="og:image" content="https://pausa-fisio.com/og-pausa.png" />',
              '<link rel="canonical" href="https://pausa-fisio.com/servicios" />',
              "",
              "<!-- public/sitemap.xml -->",
              "<url><loc>https://pausa-fisio.com/</loc></url>",
              "<url><loc>https://pausa-fisio.com/servicios</loc></url>",
              "<url><loc>https://pausa-fisio.com/sobre</loc></url> …",
            ]}
          />
        </div>
      </Panel>
      <Panel x={60} y={392} w={560} style={{ ...rise(sc, 14) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="search" size={24} />
          <b>Search Console · Sitemaps</b>
        </span>
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          <span style={{ fontSize: 12.5, color: "#555" }}>Propiedad de dominio: pausa-fisio.com · verificada con TXT en Cloudflare</span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 110px 120px", gap: 8, padding: 10, borderRadius: 10, background: "#f6f8fc", fontSize: 13, alignItems: "center" }}>
            <b style={{ fontFamily: MONO }}>/sitemap.xml</b>
            <span style={pill("#d7f2ea", "#0b7a6b", { opacity: inn(t, 16000), justifySelf: "start" })}>Correcto</span>
            <small style={{ opacity: inn(t, 16400) }}>4 URL descubiertas</small>
          </div>
        </div>
      </Panel>
      <Panel x={640} y={392} w={580} style={{ ...rise(inn(t, 19000, 500), 14) }}>
        <span style={{ display: "flex", justifyContent: "space-between" }}>
          <b>PageSpeed · móvil · pausa-fisio.com</b>
          <small style={{ color: "#888" }}>resultado de ejemplo · objetivo ≥ 90</small>
        </span>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 10 }}>
          <Gauge v={94} label="Rendimiento" p={ps} />
          <Gauge v={100} label="Accesibilidad" p={ps} />
          <Gauge v={100} label="Prácticas" p={ps} />
          <Gauge v={100} label="SEO" p={ps} />
        </div>
      </Panel>
    </div>
  );
}

// ── 17 · Medición sin cookies ─────────────────────────────
function Medicion({ t }: SceneProps) {
  const dash = t > 14800;
  const nameT = typed("Pausa", t, 2600, 14);
  const domT = typed("pausa-fisio.com", t, 3400, 20);
  const saved = t > 6600;
  const code = inn(t, 7400, 400);
  const prompt = window_(t, 10000, 14800, 400);
  const events = [
    { n: "cta_hero", at: 16400 },
    { n: "solicitud_enviada", at: 17600 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url={dash ? "cloud.umami.is · Pausa · Realtime" : "cloud.umami.is · Settings · Websites"}>
        {!dash ? (
          <UmamiShell section="Settings">
            <b style={{ fontSize: 18 }}>Websites</b>
            <Panel x={20} y={60} w={460} style={{ boxShadow: "0 10px 30px rgba(0,0,0,.12)", display: "grid", gap: 10, ...rise(inn(t, 1500, 300), 8) }}>
              <b>Add website</b>
              <label style={{ display: "grid", gap: 4, fontSize: 12 }}>
                Name
                <span style={{ padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6 }}>{nameT}</span>
              </label>
              <label style={{ display: "grid", gap: 4, fontSize: 12 }}>
                Domain
                <span style={{ padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6 }}>{domT}</span>
              </label>
              <span style={{ justifySelf: "end", ...pill(saved ? TEAL : "#111", "#fff", { padding: "6px 14px", fontSize: 12 }) }}>{saved ? "✓ Saved" : "Save"}</span>
            </Panel>
            <Panel x={500} y={60} w={560} dark style={{ opacity: code, transform: `translateY(${(1 - code) * 10}px)` }}>
              <b>Tracking code</b>
              <div style={{ marginTop: 8, padding: 10, borderRadius: 8, background: "#0f0f14", fontFamily: MONO, fontSize: 11.5, color: "#d7d7e0", lineHeight: 1.5 }}>
                {'<script defer src="https://cloud.umami.is/script.js"'}
                <br />
                {'  data-website-id="2b7e…-ejemplo"></script>'}
              </div>
              <small style={{ display: "block", marginTop: 8, color: "#9a9a9a" }}>Sin cookies ni datos personales: no necesita banner por la analítica.</small>
            </Panel>
            {prompt > 0 && (
              <Panel x={260} y={290} w={600} style={{ border: `2px solid ${VIOLET}`, ...rise(prompt, 10) }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Glyph tool="lovable" size={20} />
                  <b>Prompt en Lovable</b>
                  {t > 12600 && <span style={pill("#d7f2ea", "#0b7a6b", { marginLeft: "auto" })}>✓ Aplicado</span>}
                </span>
                <p style={{ margin: "8px 0 0", fontSize: 12.5, lineHeight: 1.5 }}>
                  Script en el &lt;head&gt; tal cual. Al insertar bien: <code style={{ fontFamily: MONO }}>window.umami?.track(&apos;solicitud_enviada&apos;)</code>. En el botón del inicio:{" "}
                  <code style={{ fontFamily: MONO }}>data-umami-event=&quot;cta_hero&quot;</code>.
                </p>
              </Panel>
            )}
          </UmamiShell>
        ) : (
          <UmamiShell section="Dashboard">
            <span style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <b style={{ fontSize: 20 }}>Pausa</b>
              <small style={{ color: "#777" }}>pausa-fisio.com · Realtime</small>
              <span style={pill("#e7f8ef", "#0b7a43", { marginLeft: "auto" })}>● En directo</span>
            </span>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {[
                ["Visitantes ahora", "1"],
                ["Páginas vistas (30 min)", "4"],
                ["Eventos", t > 17600 ? "2" : t > 16400 ? "1" : "0"],
              ].map(([k, v]) => (
                <div key={k} style={{ flex: 1, padding: 14, borderRadius: 10, background: "#fff", border: "1px solid #e5e5e5" }}>
                  <small style={{ color: "#777" }}>{k}</small>
                  <b style={{ display: "block", fontSize: 30, letterSpacing: "-0.03em" }}>{v}</b>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: 14, borderRadius: 10, background: "#fff", border: "1px solid #e5e5e5", width: 620 }}>
              <b>Eventos</b>
              {events.map((e) =>
                t > e.at ? (
                  <div key={e.n} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: "1px solid #f0f0f0", fontFamily: MONO, fontSize: 12.5, ...rise(inn(t, e.at, 300), 6) }}>
                    <span>{e.n}</span>
                    <span>1</span>
                  </div>
                ) : null,
              )}
            </div>
          </UmamiShell>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [800, [900, 400]],
          [2400, [300, 200]],
          [3200, [300, 262]],
          [6200, [520, 316]],
          [8800, [900, 200]],
        ]}
        clicks={[2500, 3300, 6500]}
        hidden={t > 9400}
      />
      <Turn t={t} at={20000} min={6} />
    </div>
  );
}

// ── 18 · Seguridad ────────────────────────────────────────
function Seguridad({ t }: SceneProps) {
  const checks = [
    ["Database security", "RLS activo en solicitudes; ninguna política deja pasar a todos"],
    ["Public tool access", "Sin herramientas públicas expuestas"],
    ["Vulnerable dependencies", "0 críticas"],
    ["Keys and passwords", "Sólo la clave publishable en el código"],
    ["Access permissions", "El navegador no lee la tabla"],
  ];
  const term = t > 9400;
  return (
    <div className="axr-vs axr-vs--dark">
      <Panel x={60} y={40} w={560} style={{ display: "grid", gap: 8, ...rise(inn(t, 0, 500), 16) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="lovable" size={22} />
          <b>More → Security</b>
          <span style={pill(t > 8600 ? "#d7f2ea" : "#f3f1ee", t > 8600 ? "#0b7a6b" : "#6f6a74", { marginLeft: "auto" })}>{t > 8600 ? "0 críticos" : "Escaneando…"}</span>
        </span>
        {checks.map(([k, d], i) => {
          const at = 3800 + i * 900;
          const done = t > at + 500;
          return (
            <div key={k} style={{ display: "grid", gridTemplateColumns: "22px 190px 1fr", gap: 8, alignItems: "center", padding: "7px 8px", borderRadius: 8, background: done ? "#f1fbf8" : "#fafafa", fontSize: 12.5 }}>
              <span style={{ color: done ? TEAL : "#bbb", fontWeight: 800 }}>{done ? "✓" : "…"}</span>
              <b>{k}</b>
              <small style={{ color: "#6f6a74", opacity: done ? 1 : 0.3 }}>{d}</small>
            </div>
          );
        })}
        <small style={{ color: "#8a8597" }}>{i18Small}</small>
      </Panel>
      <div style={{ position: "absolute", left: 640, top: 40, ...rise(inn(t, 9400, 500), 16) }}>
        {term && (
          <Term
            t={t}
            at={9600}
            every={420}
            w={580}
            h={300}
            lines={[
              { s: "$ curl -i 'https://tu-ref.supabase.co/rest/v1/solicitudes?select=*' \\", c: "#9fe7da" },
              { s: "    -H 'apikey: sb_publishable_…'", c: "#9fe7da" },
              { s: "" },
              { s: "HTTP/2 401", c: "#ff8a7a" },
              { s: '{"code":"42501",', c: "#ffd27a" },
              { s: ' "message":"permission denied for table solicitudes"}', c: "#ffd27a" },
              { s: "" },
              { s: "# Bien: nadie de fuera puede leer las solicitudes.", c: "#8f89a8" },
            ]}
          />
        )}
      </div>
      <div style={{ position: "absolute", left: 640, top: 360, display: "flex", gap: 14 }}>
        {[
          { k: "sb_publishable_…", d: "Puede ir en la web. La seguridad la ponen RLS y los permisos.", ok: true, at: 16000 },
          { k: "sb_secret_… / service_role", d: "Nunca en la web, ni en el chat. Si se filtra: rótala en Settings → API Keys.", ok: false, at: 17400 },
        ].map((c) => (
          <div key={c.k} style={{ width: 283, padding: 14, borderRadius: 14, background: "#fff", color: "#1d1b20", border: `3px solid ${c.ok ? TEAL : RED}`, ...pop(inn(t, c.at, 500)) }}>
            <span style={pill(c.ok ? "#d7f2ea" : "#fbdad6", c.ok ? "#0b7a6b" : "#a3241a")}>{c.ok ? "✓ En la web" : "✕ Nunca en la web"}</span>
            <b style={{ display: "block", margin: "8px 0 4px", fontFamily: MONO, fontSize: 13 }}>{c.k}</b>
            <small style={{ color: "#555", lineHeight: 1.45 }}>{c.d}</small>
          </div>
        ))}
      </div>
      <Panel x={60} y={420} w={560} style={{ ...rise(inn(t, 20500, 500), 12) }}>
        <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={pill(`${VIOLET}14`, VIOLET)}>● Chat</span>
          <b>Revisión que no toca el código</b>
        </span>
        <div style={{ display: "grid", gap: 4, marginTop: 8, fontSize: 12.5 }}>
          {["1) Claves secretas en el código: ninguna ✓", "2) Lecturas de solicitudes desde el navegador: ninguna ✓", "3) Textos sin fuente: «+8 años» en /sobre ⚠ quítalo", "4) Campos sin etiqueta: ninguno ✓"].map((l, i) => (
            <span key={l} style={{ color: l.includes("⚠") ? "#a35a00" : "#1d1b20", ...rise(inn(t, 21200 + i * 600, 300), 6) }}>
              {l}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}
const i18Small = "Corre también al abrir Publish. Para web con backend integrado, bloquea la publicación si hay críticos.";

// ── 19 · Errores típicos ──────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "insert().select()", bad: "permission denied", fix: "Inserta sin .select()" },
    { at: 8500, title: "Nube naranja", bad: "No verifica el dominio", fix: "DNS only, nube gris" },
    { at: 13500, title: "Todo en un mensaje", bad: "Se rompe lo que iba", fix: "Uno por mensaje + Revert" },
    { at: 18500, title: "Cifras inventadas", bad: "«+500 pacientes felices»", fix: "Revisión con el SOP" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 60 }}>
        4 errores que vemos <em>siempre</em>, y su arreglo
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const ok = prog(t, c.at + 2600, c.at + 3200) > 0.5;
        return (
          <div
            key={c.title}
            style={{
              position: "absolute",
              left: 50 + i * 300,
              top: 170,
              width: 280,
              height: 380,
              padding: 20,
              borderRadius: 20,
              background: "#fff",
              color: "#1d1b20",
              display: "grid",
              gridTemplateRows: "auto auto 1fr auto",
              gap: 10,
              boxShadow: "0 24px 60px rgba(0,0,0,.35)",
              ...pop(p),
            }}
          >
            <span style={{ fontWeight: 800, color: TEAL }}>0{i + 1}</span>
            <b style={{ fontSize: 18 }}>{c.title}</b>
            <div style={{ display: "grid", placeItems: "center", borderRadius: 14, background: ok ? "#eefaf6" : "#fdf0ee", padding: 12 }}>
              {i === 0 && <code style={{ fontFamily: MONO, fontSize: 12.5, color: ok ? "#0b7a6b" : RED, textAlign: "center" }}>{ok ? ".insert(fila)" : ".insert(fila).select()\n→ 42501"}</code>}
              {i === 1 && <ProxyToggle on={!ok} />}
              {i === 2 && (
                <div style={{ width: "100%", display: "grid", gap: 6, justifyItems: "end" }}>
                  {(ok ? [60] : [100, 94, 100, 86, 92]).map((w, k) => (
                    <i key={k} style={{ display: "block", width: `${w}%`, height: 9, borderRadius: 5, background: ok ? TEAL : "#c9c4d8" }} />
                  ))}
                </div>
              )}
              {i === 3 && <p style={{ margin: 0, fontWeight: 700, color: ok ? "#1d1b20" : RED, textAlign: "center" }}>{ok ? "[dato real o nada]" : c.bad}</p>}
            </div>
            <span style={pill(ok ? "#d7f2ea" : "#fbdad6", ok ? "#0b7a6b" : "#a3241a", { justifySelf: "start", fontSize: 12, padding: "5px 10px" })}>{ok ? `✓ ${c.fix}` : `✕ ${c.bad}`}</span>
          </div>
        );
      })}
      <Turn t={t} at={22500} min={5} />
    </div>
  );
}

// ── 20 · La prueba final ──────────────────────────────────
function Prueba({ t }: SceneProps) {
  const nombre = t > 5200 ? typed("Alex", t, 5300, 12) : undefined;
  const email = t > 6200 ? typed("alex@ejemplo.com", t, 6300, 20) : undefined;
  const consent = t > 8800;
  const sent: "no" | "sending" | "ok" = t > 10400 ? "ok" : t > 9600 ? "sending" : "no";
  const mScroll = track(t, [
    [0, 0],
    [2000, 0],
    [4600, 860],
  ]);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__phone" style={{ left: 80, marginLeft: 0, ...rise(inn(t, 0, 700), 40) }}>
        <div className="axr-vs__phone-screen">
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 30, zIndex: 2, background: "#f4f1ee", fontSize: 10.5, display: "grid", placeItems: "center", color: "#555" }}>🔒 pausa-fisio.com/contacto</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, bottom: 0, overflow: "hidden" }}>
            <PausaSite color={PAUSA} btn={PAUSA_BTN} headline={HEADLINE} iva={1} mobile scroll={mScroll} form={{ nombre, email, consent, sent }} t={t} />
          </div>
        </div>
      </div>
      <Panel x={430} y={60} w={790} dark style={{ border: "1px solid #333", ...rise(inn(t, 10800, 500), 14) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Glyph tool="supabase" size={20} />
          <b>Table Editor · solicitudes</b>
          <small style={{ marginLeft: "auto", color: "#8a8a8a" }}>1 fila nueva</small>
        </span>
        <div style={{ width: 760, overflow: "hidden" }}>
          <div style={{ transform: "scale(.98)", transformOrigin: "0 0" }}>
            <SupaTable rows={[["c71e…", "hace 3 s", "Alex", "alex@ejemplo.com", "valoracion", "mananas", "true", "directo", "nueva"]]} hl />
          </div>
        </div>
      </Panel>
      <Panel x={430} y={250} w={380} style={{ ...rise(inn(t, 12400, 500), 14) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="umami" size={20} />
          <b>Umami · Realtime</b>
        </span>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontFamily: MONO, fontSize: 13 }}>
          <span>solicitud_enviada</span>
          <b>+1</b>
        </div>
        <small style={{ color: "#777" }}>servicio: valoracion · móvil</small>
      </Panel>
      <Panel x={830} y={250} w={390} style={{ ...rise(inn(t, 13800, 500), 14) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="lovable" size={20} />
          <b>Respuesta en 24 h</b>
        </span>
        <small style={{ display: "block", marginTop: 8, color: "#555", lineHeight: 1.45 }}>Cambia el estado de la fila: nueva → contactada → cita. Es lo que mide la tasa de cierre.</small>
      </Panel>
      <Panel x={430} y={400} w={790} style={{ padding: 0, overflow: "hidden", ...rise(inn(t, 16500, 500), 14) }}>
        <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="sheet" size={20} />
          <b>Dashboard del planificador · cada lunes</b>
        </div>
        <Grid
          cols={["Semana", "Visitas", "Solicitudes", "Conversión", "Citas", "Cierre", "Ingresos est."]}
          widths={[110, 90, 100, 100, 70, 80, 130]}
          rows={[
            ["2026-12-07", "140", "3", "2,1 %", "1", "33,3 %", "95,00 €"],
            ["2026-12-14", "190", "5", "2,6 %", "2", "40,0 %", "190,00 €"],
          ]}
          inputCols={[0, 1, 2, 4]}
        />
        <small style={{ display: "block", padding: "8px 14px", color: "#777" }}>Cifras del ejemplo. Visitas de Umami; solicitudes de la vista solicitudes_por_semana.</small>
      </Panel>
      <Toast t={t} at={10500} until={12400} x={90} y={660} tone="ok">
        ✓ Solicitud recibida
      </Toast>
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Planificador", v: "SEO, costes, escenarios, lanzamiento y KPI", ext: "XLSX" },
    { k: "Plantilla web", v: "HTML responsive + legales, lista para Netlify Drop", ext: "ZIP" },
    { k: "SQL con RLS", v: "Tabla, permisos mínimos y pruebas", ext: "SQL" },
    { k: "Prompts", v: "Instrucciones y 9 prompts en orden", ext: "MD" },
    { k: "SOP", v: "DNS, seguridad, SEO, medición y legal", ext: "PDF" },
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
          <div
            key={it.k}
            style={{
              position: "absolute",
              left: 64 + i * 236,
              top: 190,
              width: 216,
              padding: 20,
              borderRadius: 20,
              background: "rgba(255,255,255,.08)",
              border: "1px solid rgba(255,255,255,.14)",
              color: "#fff",
              display: "grid",
              gap: 8,
              ...pop(inn(t, 600 + i * 400, 600)),
            }}
          >
            <span style={pill("rgba(159,231,218,.16)", "#9fe7da", { justifySelf: "start" })}>{it.ext}</span>
            <b style={{ fontSize: 18 }}>{it.k}</b>
            <small style={{ color: "#cfc8ff", lineHeight: 1.45 }}>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 300, 400), color: "#9fe7da", fontStyle: "normal", fontWeight: 800 }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Tu departamento de marketing con IA en 45 minutos →</b>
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
  "plan-hoja": PlanHoja,
  instrucciones: Instrucciones,
  "lovable-prompt": LovablePrompt,
  "lovable-generado": LovableGenerado,
  iterar: Iterar,
  "editar-textos": EditarTextos,
  "supabase-proyecto": SupabaseProyecto,
  "sql-rls": SqlRls,
  "formulario-tabla": FormularioTabla,
  "publicar-dominio": PublicarDominio,
  seo: Seo,
  medicion: Medicion,
  seguridad: Seguridad,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
