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
  typed,
  typingDone,
  window_,
} from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { MAPA_EXAMPLE } from "@/lib/challenges/videos/make-chatgpt";

// ══════════════════════════════════════════════════════════
//  Challenge 12 · Automatiza tu empresa con Make y ChatGPT
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/make-chatgpt.ts: los instantes de aquí van atados a
//  esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Make, Airtable, OpenAI y Gmail se dibujan con trazo propio: la
//  distribución y los nombres que hay que buscar, nunca sus logotipos.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const MAKE_V = "#6e3df5";
const OAI = "#1d1d1f";
const AT_Y = "#f7b500";
const GM_R = "#e4462f";
const INK = "#161326";

// La solicitud de ejemplo (inventada) y lo que responde el flujo.
const REQ = {
  nombre: "Alex Ferrer",
  email: "alex@ejemplo.com",
  mensaje: "Trabajo en una agencia y quiero pasar a remoto este año. ¿Cómo funciona vuestro programa?",
};
const BORRADOR =
  "Hola, Alex: gracias por escribirnos. El programa te acompaña paso a paso para dar el salto al trabajo remoto: CV, LinkedIn y entrevistas. Lo mejor es verlo juntos en una llamada de 20 minutos. Te dejo el enlace para reservar. El equipo de Rumbo";

// ── Iconos de herramienta (trazo propio, no logotipos) ────
type Tool = "make" | "openai" | "airtable" | "gmail" | "form" | "key";

function Glyph({ tool, size = 40 }: { tool: Tool; size?: number }) {
  switch (tool) {
    case "make":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={MAKE_V} />
          <path d="M10 26c4-10 8-10 10 0s6 10 10 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="10" cy="26" r="3" fill="#fff" />
          <circle cx="30" cy="26" r="3" fill="#fff" />
        </svg>
      );
    case "openai":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={OAI} />
          <path d="M20 8c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12 6.5-1 11-5.5 12-12z" fill="#fff" />
        </svg>
      );
    case "airtable":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={AT_Y} />
          <rect x="9" y="11" width="22" height="18" rx="3" fill="#fff" />
          <path d="M9 17h22M9 23h22M17 11v18" stroke={AT_Y} strokeWidth="1.8" />
        </svg>
      );
    case "gmail":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#fff" stroke="#e3e1ec" />
          <rect x="8" y="12" width="24" height="17" rx="3" fill="none" stroke="#9a96ad" strokeWidth="1.6" />
          <path d="M9 14l11 8 11-8" fill="none" stroke={GM_R} strokeWidth="2.6" strokeLinejoin="round" />
        </svg>
      );
    case "form":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#fff" stroke="#e3e1ec" />
          <rect x="10" y="9" width="20" height="5" rx="2" fill="#dcd9e8" />
          <rect x="10" y="17" width="20" height="5" rx="2" fill="#dcd9e8" />
          <rect x="10" y="26" width="12" height="6" rx="3" fill={TEAL} />
        </svg>
      );
    case "key":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="14" cy="20" r="7" fill="none" stroke="#ffb547" strokeWidth="3" />
          <path d="M21 20h13M30 20v5M26 20v4" stroke="#ffb547" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

function RumboMark({ size = 18, color = TEAL }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden>
      <circle cx="9" cy="9" r="7.5" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M9 3.5l2.2 5.5L9 14.5 6.8 9z" fill={color} />
    </svg>
  );
}

const TURN = (t: number, at: number, min: number) => (
  <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
    Tu turno <span>{min} min</span>
  </div>
);

// ── Piezas pequeñas ───────────────────────────────────────
/** Un dato mapeado de un módulo anterior, como las «pastillas» de Make. */
function Pill({ n, label, style }: { n: 1 | 2 | 3; label: string; style?: CSSProperties }) {
  const bg = n === 2 ? OAI : AT_Y;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 9px",
        borderRadius: 7,
        background: bg,
        color: n === 2 ? "#fff" : INK,
        fontSize: 12.5,
        fontWeight: 700,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <b style={{ opacity: 0.6 }}>{n}.</b> {label}
    </span>
  );
}

function Chip({ children, bg = "#e7f6f3", color = "#0b7a6b", style }: { children: ReactNode; bg?: string; color?: string; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: bg, color, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

// ── Make ──────────────────────────────────────────────────
// La pantalla de un escenario: barra superior, menú lateral, lienzo y barra
// inferior con «Run once» y la programación. Medidas fijas para que los
// módulos caigan siempre en el mismo sitio del escenario 1280 × 720:
// el lienzo empieza en (116, 118) del escenario, así que el módulo i está
// en (116 + MX[i], 118 + MY): ahí apunta el puntero.
const MX = [170, 410, 650, 890];
const MY = 190;

const MODS: { tool: Tool; label: string; sub: string }[] = [
  { tool: "airtable", label: "Airtable", sub: "Watch Records" },
  { tool: "openai", label: "OpenAI", sub: "Generar respuesta" },
  { tool: "airtable", label: "Airtable", sub: "Update a Record" },
  { tool: "gmail", label: "Gmail", sub: "Crear un borrador" },
];

function MakeShell({
  title,
  children,
  runPress,
  active,
  schedule = "Cada hora",
}: {
  title: string;
  children: ReactNode;
  runPress?: boolean;
  active?: boolean;
  schedule?: string;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", fontSize: 13 }}>
      <div style={{ height: 48, flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "0 16px", borderBottom: "1px solid #ebe9f4" }}>
        <span style={{ color: "#8a8597" }}>‹</span>
        <b style={{ fontSize: 15 }}>{title}</b>
        <span style={{ marginLeft: "auto", color: "#8a8597" }}>Escenarios · Conexiones · Webhooks</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 56, flex: "none", background: "#2a1a5e", display: "grid", alignContent: "start", justifyItems: "center", gap: 18, paddingTop: 16 }}>
          <Glyph tool="make" size={28} />
          {[0, 1, 2, 3].map((i) => (
            <i key={i} style={{ width: 20, height: 20, borderRadius: 6, background: "rgba(255,255,255,.18)" }} />
          ))}
        </div>
        <div
          style={{
            position: "relative",
            flex: 1,
            overflow: "hidden",
            background: "#f6f5fb",
            backgroundImage: "radial-gradient(#dedbea 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
        >
          {children}
        </div>
      </div>
      <div style={{ height: 56, flex: "none", display: "flex", alignItems: "center", gap: 18, padding: "0 18px", borderTop: "1px solid #ebe9f4" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 999,
            background: MAKE_V,
            color: "#fff",
            fontWeight: 700,
            transform: `scale(${runPress ? 0.92 : 1})`,
          }}
        >
          ▶ Run once
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <i style={{ position: "relative", width: 38, height: 22, borderRadius: 999, background: active ? TEAL : "#cfcbe3", transition: "background .3s" }}>
            <i style={{ position: "absolute", top: 3, left: active ? 19 : 3, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left .3s" }} />
          </i>
          <b>{active ? "Activo" : "Inactivo"}</b>
        </span>
        <span style={{ color: "#6c6880" }}>◷ {schedule}</span>
        <span style={{ marginLeft: "auto", color: "#8a8597" }}>Guardar · Deshacer · Notas</span>
      </div>
    </div>
  );
}

/** Un módulo de Make: el círculo, su app y su acción. Coordenadas del lienzo. */
function Mod({ i, p = 1, glow = 0, count, ok }: { i: number; p?: number; glow?: number; count?: number; ok?: boolean }) {
  if (p <= 0) return null;
  const m = MODS[i];
  const bg = m.tool === "openai" ? OAI : m.tool === "gmail" ? "#fff" : AT_Y;
  return (
    <div style={{ position: "absolute", left: MX[i] - 60, top: MY - 46, width: 120, display: "grid", justifyItems: "center", gap: 6, ...pop(p) }}>
      <div
        style={{
          position: "relative",
          width: 92,
          height: 92,
          borderRadius: "50%",
          background: bg,
          display: "grid",
          placeItems: "center",
          border: m.tool === "gmail" ? "2px solid #e3e1ec" : "none",
          boxShadow: `0 10px 24px rgba(41,29,112,.18), 0 0 0 ${glow * 10}px rgba(15,157,138,${glow * 0.35})`,
        }}
      >
        <Glyph tool={m.tool} size={50} />
        {count !== undefined && (
          <span style={{ position: "absolute", right: -4, top: -4, minWidth: 26, height: 26, borderRadius: 999, display: "grid", placeItems: "center", background: ok ? TEAL : MAKE_V, color: "#fff", fontWeight: 800, fontSize: 13 }}>
            {ok ? "✓" : count}
          </span>
        )}
      </div>
      <b style={{ fontSize: 14 }}>{m.label}</b>
      <span style={{ fontSize: 12, color: "#6c6880", marginTop: -6 }}>{m.sub}</span>
    </div>
  );
}

/** Las líneas punteadas entre módulos. `upto`: cuántas uniones se ven (con decimales). */
function Links({ upto, t, filter }: { upto: number; t: number; filter?: number }) {
  const segs = [0, 1, 2].filter((k) => upto > k);
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }} aria-hidden>
      {segs.map((k) => {
        const a = MX[k] + 50;
        const b = MX[k + 1] - 50;
        const len = (b - a) * Math.min(1, upto - k);
        return <path key={k} d={`M${a} ${MY} H${a + len}`} stroke="#b9b2d9" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" strokeDashoffset={-t / 40} />;
      })}
      {filter !== undefined && filter > 0 && (
        <g transform={`translate(${(MX[0] + MX[1]) / 2} ${MY}) scale(${0.6 + ease.back(filter) * 0.4})`} opacity={Math.min(1, filter * 1.5)}>
          <circle r="17" fill="#fff" stroke={MAKE_V} strokeWidth="2" />
          <path d="M-8 -6h16l-6 7v6l-4 2v-8z" fill={MAKE_V} />
        </g>
      )}
    </svg>
  );
}

/** Un punto de datos viajando de un módulo a otro entre `a` y `b` ms. */
function Packet({ t, from, to, a, b }: { t: number; from: number; to: number; a: number; b: number }) {
  if (t < a || t > b + 200) return null;
  const k = ease.inOut(prog(t, a, b));
  const x = MX[from] + (MX[to] - MX[from]) * k;
  return <i style={{ position: "absolute", left: x - 9, top: MY - 9, width: 18, height: 18, borderRadius: "50%", background: TEAL, boxShadow: "0 0 0 6px rgba(15,157,138,.25)" }} />;
}

/** El cuadro de configuración de un módulo, flotando en el lienzo. */
function Panel({ x, y, w, title, tool, p, children, foot }: { x: number; y: number; w: number; title: string; tool: Tool; p: number; children: ReactNode; foot?: ReactNode }) {
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        zIndex: 5,
        borderRadius: 14,
        background: "#fff",
        boxShadow: "0 24px 60px rgba(41,29,112,.25)",
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px) scale(${0.97 + p * 0.03})`,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "#f4f2fb", borderBottom: "1px solid #ebe9f4" }}>
        <Glyph tool={tool} size={24} />
        <b style={{ fontSize: 15 }}>{title}</b>
        <span style={{ marginLeft: "auto", color: "#8a8597" }}>✕</span>
      </div>
      <div style={{ padding: "12px 16px 14px", display: "grid", gap: 10 }}>{children}</div>
      {foot && <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, padding: "0 16px 14px" }}>{foot}</div>}
    </div>
  );
}

function Row({ label, children, on = true, hint }: { label: string; children?: ReactNode; on?: boolean; hint?: string }) {
  return (
    <div style={{ display: "grid", gap: 4, opacity: on ? 1 : 0.35, transition: "opacity .3s" }}>
      <span style={{ fontSize: 12, fontWeight: 700, color: "#55516a" }}>
        {label} {hint && <em style={{ fontStyle: "normal", fontWeight: 500, color: "#8a8597" }}>· {hint}</em>}
      </span>
      <div style={{ minHeight: 34, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", padding: "6px 10px", borderRadius: 8, border: "1px solid #dcd9e8", background: "#fff", fontSize: 13.5 }}>
        {children}
      </div>
    </div>
  );
}

function Btn({ children, solid, press }: { children: ReactNode; solid?: boolean; press?: boolean }) {
  return (
    <span
      style={{
        padding: "8px 16px",
        borderRadius: 999,
        background: solid ? MAKE_V : "#f1f0f6",
        color: solid ? "#fff" : INK,
        fontWeight: 700,
        fontSize: 13,
        transform: `scale(${press ? 0.92 : 1})`,
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
}

/** El buscador de apps y acciones que sale al pulsar «+». */
function Picker({ x, y, p, query, t, at, app, actions, pick, pickAt }: { x: number; y: number; p: number; query: string; t: number; at: number; app: Tool; actions: string[]; pick: number; pickAt: number }) {
  if (p <= 0) return null;
  const q = typed(query, t, at, 14);
  const showApp = t > at + query.length * 72 + 300;
  const showActs = t > at + query.length * 72 + 1100;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 320, zIndex: 6, borderRadius: 14, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.25)", padding: 12, display: "grid", gap: 8, opacity: p }}>
      <div style={{ padding: "8px 12px", borderRadius: 8, border: `2px solid ${MAKE_V}55`, fontSize: 14 }}>
        {q || <span style={{ color: "#9a96ad" }}>Buscar apps…</span>}
        {!showApp && <Caret t={t} color={MAKE_V} />}
      </div>
      {showApp && !showActs && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 8, borderRadius: 8, background: "#f4f2fb", ...rise(inn(t, at + query.length * 72 + 300, 300), 6) }}>
          <Glyph tool={app} size={26} /> <b>{query}</b>
        </div>
      )}
      {showActs &&
        actions.map((a, i) => {
          const on = i === pick && t > pickAt - 1200;
          return (
            <div
              key={a}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 10px",
                borderRadius: 8,
                background: on ? `${MAKE_V}18` : "transparent",
                boxShadow: on ? `inset 0 0 0 2px ${MAKE_V}` : "none",
                ...rise(inn(t, at + query.length * 72 + 1100 + i * 120, 300), 6),
              }}
            >
              <Glyph tool={app} size={20} />
              <span style={{ fontSize: 13.5 }}>{a}</span>
              {i === 0 && app === "airtable" && <Chip style={{ marginLeft: "auto" }}>Disparador</Chip>}
            </div>
          );
        })}
    </div>
  );
}

// ── Airtable ──────────────────────────────────────────────
const AT_COLS = [
  { k: "Nombre", w: 120, flow: false },
  { k: "Email", w: 150, flow: false },
  { k: "Mensaje", w: 210, flow: false },
  { k: "Creado", w: 100, flow: true },
  { k: "Categoría", w: 100, flow: true },
  { k: "Borrador", w: 220, flow: true },
  { k: "Estado", w: 150, flow: true },
];

type AtRow = Partial<Record<(typeof AT_COLS)[number]["k"], ReactNode>>;

function AtGrid({ colP, rows, tintFlow = 0 }: { colP?: number[]; rows: AtRow[]; tintFlow?: number }) {
  return (
    <div style={{ display: "grid", fontSize: 12.5 }}>
      <div style={{ display: "flex", height: 34, background: "#f5f5f7", borderBottom: "1px solid #e2e2e8" }}>
        <span style={{ width: 40, flex: "none" }} />
        {AT_COLS.map((c, i) => {
          const p = colP ? colP[i] : 1;
          return (
            <span
              key={c.k}
              style={{
                width: c.w,
                flex: "none",
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "0 10px",
                borderRight: "1px solid #e2e2e8",
                fontWeight: 600,
                opacity: p,
                transform: `translateY(${(1 - p) * -8}px)`,
                background: c.flow ? `rgba(15,157,138,${0.14 * tintFlow})` : undefined,
              }}
            >
              <i style={{ fontStyle: "normal", color: "#8a8597" }}>{c.k === "Email" ? "@" : c.k === "Creado" ? "◷" : c.k === "Categoría" || c.k === "Estado" ? "▾" : "≡"}</i>
              {c.k}
              {c.flow && tintFlow > 0.5 && <small style={{ marginLeft: "auto", color: "#0b7a6b", fontWeight: 700 }}>flujo</small>}
            </span>
          );
        })}
        <span style={{ width: 40, display: "grid", placeItems: "center", color: "#8a8597", fontSize: 18 }}>＋</span>
      </div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "flex", height: 40, borderBottom: "1px solid #ececf1", background: "#fff" }}>
          <span style={{ width: 40, flex: "none", display: "grid", placeItems: "center", color: "#9a96ad" }}>{ri + 1}</span>
          {AT_COLS.map((c, i) => (
            <span
              key={c.k}
              style={{
                width: c.w,
                flex: "none",
                display: "flex",
                alignItems: "center",
                padding: "0 10px",
                borderRight: "1px solid #ececf1",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                opacity: colP ? colP[i] : 1,
              }}
            >
              {r[c.k]}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function AirtableShell({ base, view, children }: { base: ReactNode; view: "grid" | "form"; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", fontSize: 13 }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 16px", background: "#1f6e7a", color: "#fff" }}>
        <RumboMark color="#fff" />
        <b style={{ fontSize: 15 }}>{base}</b>
        <span style={{ marginLeft: "auto", opacity: 0.8 }}>Datos · Automatizaciones · Interfaces</span>
      </div>
      <div style={{ height: 36, flex: "none", display: "flex", alignItems: "flex-end", gap: 4, padding: "0 16px", background: "#185b65" }}>
        <span style={{ padding: "8px 14px", borderRadius: "8px 8px 0 0", background: "#fff", fontWeight: 700 }}>Solicitudes</span>
        <span style={{ padding: "8px 14px", color: "#cfe7ea" }}>＋ Añadir tabla</span>
      </div>
      <div style={{ height: 40, flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "0 16px", borderBottom: "1px solid #e2e2e8" }}>
        {[
          ["grid", "▦ Cuadrícula"],
          ["form", "▤ Formulario"],
        ].map(([k, l]) => (
          <span key={k} style={{ padding: "6px 12px", borderRadius: 6, background: view === k ? "#e8f3f4" : "transparent", fontWeight: view === k ? 700 : 500 }}>
            {l}
          </span>
        ))}
        <span style={{ marginLeft: "auto", color: "#8a8597" }}>Ocultar campos · Filtrar · Ordenar</span>
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

/** La vista de formulario que rellena el cliente de Rumbo. */
function RumboForm({ t, name, email, msg, sent, style }: { t: number; name?: string; email?: string; msg?: string; sent?: "no" | "press" | "ok"; style?: CSSProperties }) {
  const field = (label: string, v: string | undefined, active: boolean, tall?: boolean) => (
    <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 700, color: "#55516a" }}>
      {label}
      <span style={{ minHeight: tall ? 58 : 34, padding: "8px 11px", borderRadius: 8, border: `1px solid ${active ? TEAL : "#d8d5e6"}`, background: "#fff", fontSize: 13, fontWeight: 500, color: INK, lineHeight: 1.4 }}>
        {v}
        {active && <Caret t={t} color={TEAL} />}
      </span>
    </label>
  );
  const typingName = name !== undefined && email === undefined;
  const typingEmail = email !== undefined && msg === undefined;
  const typingMsg = msg !== undefined && (sent ?? "no") === "no";
  return (
    <div style={{ width: 360, padding: 22, borderRadius: 16, background: "#fff", boxShadow: "0 18px 50px rgba(41,29,112,.16)", display: "grid", gap: 12, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <RumboMark size={22} />
        <b style={{ fontSize: 17 }}>Rumbo · Cuéntanos tu caso</b>
      </div>
      <small style={{ color: "#6c6880", marginTop: -6 }}>Te respondemos en menos de 24 horas.</small>
      {field("Nombre", name, typingName)}
      {field("Email", email, typingEmail)}
      {field("Mensaje", msg, typingMsg, true)}
      <span style={{ justifySelf: "start", padding: "9px 18px", borderRadius: 999, background: sent === "ok" ? TEAL : INK, color: "#fff", fontWeight: 700, fontSize: 13, transform: `scale(${sent === "press" ? 0.92 : 1})` }}>
        {sent === "ok" ? "✓ Enviado" : "Enviar"}
      </span>
    </div>
  );
}

// ── Gmail ─────────────────────────────────────────────────
function DraftCard({ t, at, body, style, compact }: { t: number; at: number; body?: string; style?: CSSProperties; compact?: boolean }) {
  const p = inn(t, at, 500);
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", zIndex: 8, padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.3)", display: "grid", gap: 8, fontSize: 13, color: INK, ...rise(p, 20), ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Glyph tool="gmail" size={24} />
        <b>Gmail · Borradores</b>
        <Chip bg="#fdecea" color="#b3261e" style={{ marginLeft: "auto" }}>
          Borrador
        </Chip>
      </div>
      <div style={{ color: "#6c6880" }}>
        Para: <b style={{ color: INK }}>{REQ.email}</b>
      </div>
      <div style={{ color: "#6c6880" }}>
        Asunto: <b style={{ color: INK }}>Gracias por escribir a Rumbo</b>
      </div>
      <p style={{ margin: 0, lineHeight: 1.45, color: "#3d3a4d", maxHeight: compact ? 40 : 110, overflow: "hidden" }}>{body ?? typed(BORRADOR, t, at + 400, 90)}</p>
      <span style={{ justifySelf: "start", padding: "7px 14px", borderRadius: 999, background: "#1a73e8", color: "#fff", fontWeight: 700 }}>Revisar y enviar</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Automatiza tu empresa con Make y ChatGPT".split(" ");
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
          stroke="url(#mc-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="mc-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd6c0" />
            <stop offset="1" stopColor="#8d7dff" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#9fe8dc" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA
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
function Resultado({ t }: SceneProps) {
  const name = t > 500 ? typed(REQ.nombre, t, 600, 16) : undefined;
  const email = t > 1500 ? typed(REQ.email, t, 1600, 20) : undefined;
  const msg = t > 2500 ? typed(REQ.mensaje, t, 2600, 60) : undefined;
  const sent: "no" | "press" | "ok" = t > 4800 ? "ok" : t > 4500 ? "press" : "no";
  // Los módulos, sueltos sobre el fondo: x del centro en el escenario.
  const xs = [500, 660, 820, 980];
  const y = 230;
  const stops = [5900, 7500, 12800, 14000];
  const pk = track(t, [
    [5000, 380],
    [5900, xs[0]],
    [6700, xs[0]],
    [7500, xs[1]],
    [12000, xs[1]],
    [12800, xs[2]],
    [13300, xs[2]],
    [14000, xs[3]],
  ]);
  const thinking = t > 7600 && t < 12000;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 50, top: 70, ...rise(inn(t, 0, 600), 30) }}>
        <RumboForm t={t} name={name} email={email} msg={msg} sent={sent} style={{ width: 320 }} />
      </div>
      <svg style={{ position: "absolute", inset: 0 }} width="1280" height="720" aria-hidden>
        <path d={`M390 ${y} H${xs[3]}`} stroke="rgba(185,178,255,.45)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" strokeDashoffset={-t / 40} />
      </svg>
      {xs.map((x, i) => {
        const lit = t > stops[i] && t < stops[i] + (i === 1 ? 4500 : 1200);
        const done = t > stops[i] + 300;
        const m = MODS[i];
        return (
          <div key={i} style={{ position: "absolute", left: x - 45, top: y - 45, width: 90, display: "grid", justifyItems: "center", gap: 6, ...pop(inn(t, 300 + i * 200, 500)) }}>
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: m.tool === "openai" ? OAI : m.tool === "gmail" ? "#fff" : AT_Y,
                boxShadow: `0 0 0 ${lit ? 10 + Math.sin(t / 150) * 3 : 0}px rgba(63,214,192,.35)`,
              }}
            >
              <Glyph tool={m.tool} size={48} />
            </div>
            <b style={{ color: "#fff", fontSize: 13, whiteSpace: "nowrap" }}>{done ? "✓ " : ""}{m.label}</b>
          </div>
        );
      })}
      {t > 5000 && t < 14300 && <i style={{ position: "absolute", left: pk - 9, top: y - 9, width: 18, height: 18, borderRadius: "50%", background: "#3fd6c0", boxShadow: "0 0 0 7px rgba(63,214,192,.3)", zIndex: 3 }} />}
      {t > 7600 && (
        <div style={{ position: "absolute", left: 560, top: 310, width: 380, padding: "12px 16px", borderRadius: 14, background: "#fff", fontSize: 13, color: INK, display: "grid", gap: 6, ...rise(inn(t, 7600, 400), 10), opacity: 1 - prog(t, 13800, 14400) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Glyph tool="openai" size={20} /> <b>{thinking && t < 9800 ? "Leyendo la solicitud…" : "Respuesta"}</b>
            {t > 9800 && <Chip style={{ marginLeft: "auto" }}>categoria: programa</Chip>}
          </span>
          {t > 10300 && <span style={{ color: "#55516a", lineHeight: 1.4 }}>{typed(BORRADOR.slice(0, 110), t, 10300, 70)}…</span>}
        </div>
      )}
      {t > 14500 && (
        <div style={{ position: "absolute", left: 50, top: 450, width: 660, padding: 16, borderRadius: 16, background: "#fff", ...rise(inn(t, 14500, 500), 20) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, fontSize: 13 }}>
            <Glyph tool="airtable" size={22} />
            <b>Airtable · Solicitudes</b>
            <Chip style={{ marginLeft: "auto" }}>fila nueva</Chip>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "110px 90px 1fr 150px", gap: 8, fontSize: 12.5 }}>
            {["Nombre", "Categoría", "Borrador", "Estado"].map((h) => (
              <b key={h} style={{ color: "#6c6880" }}>
                {h}
              </b>
            ))}
            <span>{REQ.nombre}</span>
            <span style={{ opacity: inn(t, 15000, 300) }}>
              <Chip>programa</Chip>
            </span>
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", opacity: inn(t, 15400, 300) }}>{BORRADOR}</span>
            <span style={{ opacity: inn(t, 15800, 300) }}>
              <Chip bg="#fff4dc" color="#8a5a00">
                Pendiente de revisar
              </Chip>
            </span>
          </div>
        </div>
      )}
      <DraftCard t={t} at={16500} style={{ left: 760, top: 410, width: 450 }} compact />
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { tool: "make" as const, name: "Make", role: "Conecta y mueve los datos", plan: "Plan gratuito · tope al mes", at: 3500, x: 110 },
    { tool: "openai" as const, name: "ChatGPT", role: "Lee y escribe (API de OpenAI)", plan: "API · pago por uso", at: 7000, x: 410, paid: true },
    { tool: "airtable" as const, name: "Airtable", role: "La base de datos", plan: "Plan gratuito", at: 10500, x: 710 },
    { tool: "gmail" as const, name: "Gmail", role: "El email", plan: "Gratis", at: 11300, x: 1010 },
  ];
  const flow = prog(t, 4000, 12500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 herramientas · <em>un solo flujo</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M250 380 C 330 300, 390 300, 470 380 S 610 460, 770 380 S 980 300, 1070 380"
          stroke="rgba(159,232,220,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          <Glyph tool={x.tool} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small style={x.paid ? { background: "#fff4dc", color: "#8a5a00" } : undefined}>{x.plan}</small>
        </div>
      ))}
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { tool: "make" as const, title: "Make (plan Free)", detail: "make.com · operaciones limitadas al mes", at: 3000 },
    { tool: "airtable" as const, title: "Airtable (plan Free)", detail: "airtable.com · bases y formularios", at: 4200 },
    { tool: "key" as const, title: "Plataforma de OpenAI", detail: "platform.openai.com · clave de API, pago por uso", at: 7000 },
    { tool: "gmail" as const, title: "Tu Gmail", detail: "La cuenta desde la que respondes", at: 15000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ top: 100, ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten estas cuentas abiertas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <span style={{ display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: 9, background: it.tool === "key" ? INK : "transparent" }}>
                  <Glyph tool={it.tool} size={it.tool === "key" ? 26 : 34} />
                </span>
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1010,
          top: 320,
          width: 240,
          padding: 16,
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 20px 50px rgba(41,29,112,.18)",
          display: "grid",
          gap: 8,
          ...pop(inn(t, 12500, 500)),
        }}
      >
        <small style={{ color: "#8a5a00", fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" }}>Facturación</small>
        <b style={{ fontSize: 16 }}>Límite de gasto mensual</b>
        <div style={{ height: 8, borderRadius: 8, background: "#f1f0f6", overflow: "hidden" }}>
          <i style={{ display: "block", height: "100%", width: `${prog(t, 13200, 14400) * 18}%`, background: TEAL }} />
        </div>
        <small style={{ color: "#6c6880" }}>Pon uno bajo. Las pruebas de hoy son céntimos.</small>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [900, 640]],
          [2800, [362, 255]],
          [4000, [362, 335]],
          [6800, [362, 415]],
          [12200, [1120, 390]],
          [14700, [362, 495]],
          [16500, [620, 600]],
        ]}
        clicks={[3000, 4200, 7000, 12500, 15000]}
      />
    </div>
  );
}

// ── 05 · El mapa ──────────────────────────────────────────
function Mapa({ t }: SceneProps) {
  const lines = MAPA_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [4600, 6300, 8000, 10200, 11900];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={rise(inn(t, 0, 600), 30)}>
        <div className="axr-vs__note-head">
          <span>Mapa del flujo</span>
          <small>5 líneas · 3 minutos</small>
        </div>
        {lines.map((l, i) => {
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 48);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`}>
              <b>{l.k}</b>
              <span>
                {typed(l.v, t, starts[i], 48)}
                {active && <Caret t={t} color={TEAL} />}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 960, top: 140, display: "grid", gap: 10 }}>
        {(["form", "openai", "airtable", "gmail"] as const).map((g, i) => (
          <div key={g} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, starts[[0, 2, 3, 4][i]] + 600, 400), 12) }}>
            <Glyph tool={g} size={30} />
            <b style={{ fontSize: 14 }}>{["Disparador", "IA decide", "Se guarda", "Borrador"][i]}</b>
          </div>
        ))}
      </div>
      <div className="axr-vs__rule" style={{ left: 940, bottom: 150, opacity: window_(t, 15000, 21500) }}>
        <b>La regla</b> Si no cabe en cinco líneas, divídelo en dos flujos.
      </div>
      {TURN(t, 18500, 3)}
    </div>
  );
}

// ── 06 · La base en Airtable ──────────────────────────────
function AirtableBase({ t }: SceneProps) {
  const colAt = [6200, 6900, 7600, 13300, 9200, 10000, 10800];
  const colP = colAt.map((a) => inn(t, a, 400));
  const form = inn(t, 17000, 600);
  const base = typed("Rumbo · Solicitudes", t, 1200, 16);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="airtable.com/rumbo-solicitudes" style={rise(inn(t, 0, 600), 30)}>
        <AirtableShell base={<>{base || "Base sin título"}{t > 1200 && t < 2600 && <Caret t={t} color="#fff" />}</>} view={t > 16800 ? "form" : "grid"}>
          <AtGrid colP={colP} rows={[{}, {}, {}]} tintFlow={prog(t, 11000, 11800)} />
          {form > 0 && (
            <div style={{ position: "absolute", inset: 0, background: "#eef3f4", display: "flex", gap: 40, justifyContent: "center", alignItems: "center", opacity: form }}>
              <RumboForm t={t} style={{ transform: `translateY(${(1 - form) * 30}px)` }} />
              <div style={{ width: 260, padding: 16, borderRadius: 14, background: "#fff", display: "grid", gap: 8, ...rise(inn(t, 18200, 400), 12) }}>
                <b>Campos ocultos</b>
                <small style={{ color: "#6c6880" }}>Los rellena el flujo, no tu cliente:</small>
                {["Creado", "Categoría", "Borrador", "Estado"].map((f) => (
                  <span key={f} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 8, background: "#f5f5f7" }}>
                    {f} <i style={{ fontStyle: "normal", color: "#8a8597" }}>oculto</i>
                  </span>
                ))}
              </div>
            </div>
          )}
        </AirtableShell>
      </AppWindow>
      <Spot t={t} at={13300} until={16400} x={580} y={190} w={100} h={34} r={6} />
      <Toast t={t} at={14000} until={16500} x={520} y={250}>
        ◷ Creado · fecha de creación automática
      </Toast>
      <Cursor
        t={t}
        path={[
          [400, [700, 500]],
          [1000, [200, 92]],
          [3000, [200, 92]],
          [5800, [1170, 207]],
          [11500, [1170, 207]],
          [12900, [1170, 207]],
          [16000, [400, 170]],
          [16700, [232, 170]],
          [19500, [620, 520]],
        ]}
        clicks={[1100, 6000, 6700, 7400, 9000, 9800, 10600, 13100, 16800]}
      />
      {TURN(t, 20500, 5)}
    </div>
  );
}

// ── 07 · Make: el disparador ──────────────────────────────
function MakeDisparador({ t }: SceneProps) {
  const title = t > 1800 ? typed("Rumbo · Solicitudes", t, 1900, 18) : "Escenario nuevo";
  const picker = window_(t, 2900, 7700, 250);
  const mod1 = inn(t, 7600, 500);
  const panel = window_(t, 8600, 17200, 300);
  const listen = t > 17400;
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [12800, [640, 360, 1]],
          [13800, [640, 400, 1.3]],
          [16600, [640, 400, 1.3]],
          [17600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/new" style={rise(inn(t, 0, 600), 30)}>
          <MakeShell title={title}>
            {mod1 <= 0 && (
              <div style={{ position: "absolute", left: 552 - 50, top: 228 - 50, width: 100, height: 100, borderRadius: "50%", display: "grid", placeItems: "center", background: "#fff", border: `3px dashed ${MAKE_V}88`, color: MAKE_V, fontSize: 44, fontWeight: 300, transform: `scale(${t > 2500 && t < 2700 ? 0.9 : 1 + Math.sin(t / 300) * 0.03})` }}>
                ＋
              </div>
            )}
            <Picker x={420} y={40} p={picker} query="Airtable" t={t} at={3300} app="airtable" actions={["Watch Records", "Search Records", "Create a Record", "Update a Record"]} pick={0} pickAt={7200} />
            <Mod i={0} p={mod1} glow={listen ? 0.5 + Math.sin(t / 240) * 0.5 : 0} />
            {listen && (
              <span style={{ position: "absolute", left: MX[0] + 58, top: MY - 12, width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", background: "#fff", border: "2px solid #cfcbe3", color: MAKE_V, fontWeight: 800, ...pop(inn(t, 17600, 400)) }}>
                ＋
              </span>
            )}
            <Panel
              x={330}
              y={14}
              w={470}
              title="Airtable · Watch Records"
              tool="airtable"
              p={panel}
              foot={
                <>
                  <Btn>Cancelar</Btn>
                  <Btn solid press={t > 16500 && t < 16800}>
                    OK
                  </Btn>
                </>
              }
            >
              <Row label="Conexión" on={t > 9000}>
                {t > 9300 ? <b>Mi Airtable (Rumbo)</b> : <span style={{ color: "#9a96ad" }}>Añadir conexión</span>}
              </Row>
              <Row label="Base" on={t > 10200}>
                {t > 10500 ? "Rumbo · Solicitudes" : ""}
              </Row>
              <Row label="Tabla" on={t > 11400}>
                {t > 11800 ? "Solicitudes" : ""}
              </Row>
              <Row label="Campo de activación" hint="Trigger field" on={t > 13300}>
                {t > 13800 ? <b>◷ Creado</b> : ""}
              </Row>
              <Row label="Límite" on={t > 15000}>
                {t > 15200 ? "10 por ejecución" : ""}
              </Row>
            </Panel>
          </MakeShell>
        </AppWindow>
        <Spot t={t} at={13800} until={16400} x={462} y={436} w={438} h={56} r={8} />
        <Cursor
          t={t}
          path={[
            [400, [900, 600]],
            [2300, [668, 346]],
            [3000, [668, 346]],
            [6600, [660, 278]],
            [7300, [660, 278]],
            [8800, [700, 330]],
            [9100, [700, 330]],
            [10300, [700, 398]],
            [11600, [700, 452]],
            [13500, [700, 516]],
            [15000, [700, 560]],
            [16400, [870, 610]],
            [19000, [520, 420]],
          ]}
          clicks={[2500, 7200, 9100, 10300, 11600, 13600, 16600]}
        />
      </Camera>
      <Toast t={t} at={17800} until={21600} x={480} y={600} tone="ok">
        ✓ Disparador listo · espera solicitudes nuevas
      </Toast>
    </div>
  );
}

// ── 08 · Make: el módulo de OpenAI ────────────────────────
function MakeOpenai({ t }: SceneProps) {
  const picker = window_(t, 1300, 5300, 250);
  const mod2 = inn(t, 5400, 500);
  const conn = window_(t, 6000, 11400, 300);
  const cfg = window_(t, 15800, 26400, 300);
  const key = t > 8000 ? "sk-" + "•".repeat(Math.min(28, Math.floor((t - 8000) / 40))) : "";
  const never = [
    { at: 12600, label: "En el prompt" },
    { at: 13200, label: "En un chat" },
    { at: 13800, label: "En un doc compartido" },
  ];
  const picked = t > 18000;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/rumbo">
        <MakeShell title="Rumbo · Solicitudes">
          <Links upto={mod2} t={t} />
          <Mod i={0} />
          <Mod i={1} p={mod2} />
          <Picker x={480} y={30} p={picker} query="OpenAI" t={t} at={1500} app="openai" actions={["Generar una respuesta de texto", "Analizar una imagen", "Transcribir un audio", "Crear una imagen"]} pick={0} pickAt={5000} />
          <Panel
            x={330}
            y={24}
            w={470}
            title="Crear una conexión · OpenAI"
            tool="openai"
            p={conn}
            foot={
              <>
                <Btn>Cancelar</Btn>
                <Btn solid press={t > 10700 && t < 11000}>
                  Guardar
                </Btn>
              </>
            }
          >
            <Row label="Nombre de la conexión">{typed("OpenAI · Rumbo", t, 6400, 16)}</Row>
            <Row label="Clave de API" hint="se guarda cifrada en la conexión">
              <span style={{ fontFamily: "var(--axr-code, monospace)" }}>{key}</span>
              {t > 7800 && t < 10000 && <Caret t={t} color={MAKE_V} />}
              <span style={{ marginLeft: "auto", color: TEAL, fontWeight: 700 }}>{t > 9300 ? "Oculta" : ""}</span>
            </Row>
            <small style={{ color: "#6c6880" }}>La creas en platform.openai.com · API keys. No la compartas.</small>
          </Panel>
          {t > 12000 && t < 15800 && (
            <div style={{ position: "absolute", left: 300, top: 300, display: "flex", gap: 14 }}>
              {never.map((n) => (
                <div key={n.label} style={{ width: 170, padding: 14, borderRadius: 12, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.18)", display: "grid", gap: 6, ...pop(inn(t, n.at, 400)) }}>
                  <span style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 12, color: "#8a8597", textDecoration: "line-through", textDecorationColor: GM_R }}>sk-4f9a…</span>
                  <b style={{ fontSize: 13 }}>
                    <span style={{ color: GM_R }}>✕</span> {n.label}
                  </b>
                </div>
              ))}
            </div>
          )}
          <Panel x={330} y={14} w={470} title="OpenAI · Generar una respuesta de texto" tool="openai" p={cfg}>
            <Row label="Conexión">
              <b>OpenAI · Rumbo</b>
              <Chip style={{ marginLeft: "auto" }}>✓ verificada</Chip>
            </Row>
            <Row label="Modelo">
              {picked ? (
                <>
                  <b>Un modelo «mini»</b>
                  <Chip style={{ marginLeft: "auto" }}>pequeño y barato</Chip>
                </>
              ) : (
                <span style={{ color: "#9a96ad" }}>Elige un modelo ▾</span>
              )}
            </Row>
            {t > 16600 && !picked && (
              <div style={{ display: "grid", gap: 4, padding: 6, borderRadius: 8, border: "1px solid #dcd9e8", marginTop: -6, ...rise(inn(t, 16600, 300), 6) }}>
                {["Modelo grande · más caro", "Modelo «mini» · pequeño y barato"].map((o, i) => (
                  <span key={o} style={{ padding: "6px 8px", borderRadius: 6, background: i === 1 && t > 17200 ? `${MAKE_V}18` : "transparent" }}>
                    {o}
                  </span>
                ))}
              </div>
            )}
            <Row label="Mensajes · prompt" on={t > 20800}>
              <span style={{ color: "#9a96ad" }}>{t > 20800 ? "Escribe aquí qué tiene que hacer…" : ""}</span>
            </Row>
          </Panel>
        </MakeShell>
      </AppWindow>
      <Keys t={t} at={7800} label="⌘ V" x={640} y={600} />
      <Toast t={t} at={11000} until={12400} x={520} y={120} tone="ok">
        ✓ Conexión guardada
      </Toast>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 12000, 15800) }}>
        <b>Tu clave</b> Sólo en la conexión de Make. Si se filtra, bórrala en OpenAI y crea otra.
      </div>
      <Spot t={t} at={21000} until={25800} x={462} y={326} w={438} h={56} r={8} />
      <Cursor
        t={t}
        path={[
          [200, [700, 560]],
          [800, [354, 308]],
          [1100, [354, 308]],
          [4600, [760, 248]],
          [5200, [760, 248]],
          [6200, [700, 520]],
          [7600, [680, 330]],
          [10500, [850, 420]],
          [11200, [850, 420]],
          [16200, [700, 282]],
          [17000, [700, 282]],
          [17800, [700, 340]],
          [20500, [680, 360]],
        ]}
        clicks={[1000, 5000, 7700, 10800, 16400, 18000]}
        hidden={t > 12000 && t < 15800}
      />
    </div>
  );
}

// ── 09 · El prompt ────────────────────────────────────────
const PROMPT_LINES = [
  "Eres quien atiende las solicitudes de Rumbo (coaching para trabajar en remoto).",
  "Devuelve SOLO un JSON con dos campos:",
  "\"categoria\": sesion, programa, empresa u otro.",
  "\"borrador\": un email de 80 a 120 palabras, tono cercano.",
  "No inventes precios, fechas ni promesas.",
  "",
  "SOLICITUD",
  "Nombre: ",
  "Mensaje: ",
];

function Prompt({ t }: SceneProps) {
  const full = PROMPT_LINES.join("\n");
  const shown = typed(full, t, 600, 90).split("\n");
  const json = t > 5600;
  const nombre = t > 12200;
  const mensaje = t > 13800;
  const fly = (a: number, b: number, from: readonly [number, number], to: readonly [number, number], n: 1 | 2, label: string) => {
    if (t < a || t > b) return null;
    const k = ease.inOut(prog(t, a, b));
    return <Pill n={n} label={label} style={{ position: "absolute", zIndex: 30, left: from[0] + (to[0] - from[0]) * k, top: from[1] + (to[1] - from[1]) * k, boxShadow: "0 10px 24px rgba(0,0,0,.3)" }} />;
  };
  const map = inn(t, 9800, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 220, top: 70, width: 660, borderRadius: 16, background: "#fff", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.4)", ...rise(inn(t, 0, 500), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 18px", background: "#f4f2fb", borderBottom: "1px solid #ebe9f4" }}>
          <Glyph tool="openai" size={24} />
          <b>2 · OpenAI · Generar una respuesta de texto</b>
        </div>
        <div style={{ padding: "14px 18px", display: "grid", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
            <b style={{ color: "#55516a" }}>Formato de la respuesta</b>
            <span style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: 999, background: json ? TEAL : "#f1f0f6", color: json ? "#fff" : "#6c6880", fontWeight: 700, transition: "background .3s" }}>{json ? "JSON ✓" : "Texto"}</span>
          </div>
          <b style={{ fontSize: 12, color: "#55516a" }}>Mensajes · prompt</b>
          <div style={{ minHeight: 250, padding: "10px 14px", borderRadius: 10, border: `2px solid ${MAKE_V}44`, fontSize: 14, lineHeight: "24px", color: INK }}>
            {PROMPT_LINES.map((l, i) => {
              const s = shown[i];
              if (s === undefined) return null;
              const hl = (i >= 1 && i <= 3 && t > 4500 && t < 9800) || (i >= 7 && t > 10000 && t < 14500);
              return (
                <div key={i} style={{ minHeight: 24, background: hl ? "#fff4dc" : "transparent", borderRadius: 4, transition: "background .3s" }}>
                  {s}
                  {i === 7 && nombre && <Pill n={1} label="Nombre" style={rise(inn(t, 12200, 200), 4)} />}
                  {i === 8 && mensaje && <Pill n={1} label="Mensaje" style={rise(inn(t, 13800, 200), 4)} />}
                  {i === shown.length - 1 && !typingDone(full, t, 600, 90) && <Caret t={t} color={MAKE_V} />}
                </div>
              );
            })}
          </div>
          <small style={{ color: "#6c6880" }}>El prompt completo, con tus corchetes, está en la plantilla.</small>
        </div>
      </div>
      {map > 0 && (
        <div style={{ position: "absolute", left: 920, top: 180, width: 300, borderRadius: 14, background: "#fff", padding: 14, display: "grid", gap: 8, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...rise(map, 16) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Glyph tool="airtable" size={22} />
            <b style={{ fontSize: 13 }}>1 · Airtable · Watch Records</b>
          </div>
          {["ID", "Nombre", "Email", "Mensaje", "Creado"].map((f) => {
            const off = f === "Email" && t > 15000;
            return (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, opacity: off ? 0.45 : 1 }}>
                <Pill n={1} label={f} style={off ? { textDecoration: "line-through" } : undefined} />
                {off && <small style={{ color: GM_R, fontWeight: 700 }}>no se lo pasamos</small>}
              </div>
            );
          })}
        </div>
      )}
      {fly(11000, 12200, [934, 264], [310, 300], 1, "Nombre")}
      {fly(12600, 13800, [934, 336], [320, 324], 1, "Mensaje")}
      <div className="axr-vs__rule" style={{ left: 920, bottom: 70, opacity: window_(t, 15200, 19800) }}>
        <b>Datos mínimos</b> A la IA sólo le llega lo que necesita para hacer su tarea.
      </div>
      <Cursor
        t={t}
        path={[
          [4800, [1000, 560]],
          [5400, [828, 158]],
          [6200, [828, 158]],
          [10600, [960, 264]],
          [11000, [960, 264]],
          [12200, [330, 312]],
          [12500, [960, 336]],
          [13800, [340, 336]],
          [15000, [960, 300]],
          [17000, [700, 560]],
        ]}
        clicks={[5600, 11000, 12600]}
      />
      {TURN(t, 20000, 8)}
    </div>
  );
}

// ── 10 · Airtable: actualizar la fila ─────────────────────
function AirtableActualiza({ t }: SceneProps) {
  const mod3 = inn(t, 600, 500);
  const panel = window_(t, 1500, 19600, 300);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/rumbo">
        <MakeShell title="Rumbo · Solicitudes">
          <Links upto={1 + mod3} t={t} />
          <Mod i={0} />
          <Mod i={1} />
          <Mod i={2} p={mod3} />
          <Panel x={70} y={14} w={470} title="Airtable · Update a Record" tool="airtable" p={panel}>
            <Row label="Base y tabla">Rumbo · Solicitudes / Solicitudes</Row>
            <Row label="ID del registro" on={t > 4500}>
              {t > 5000 && <Pill n={1} label="ID" style={rise(inn(t, 5000, 300), 4)} />}
            </Row>
            <Row label="Categoría" on={t > 9500}>
              {t > 10000 && <Pill n={2} label="categoria" style={rise(inn(t, 10000, 300), 4)} />}
            </Row>
            <Row label="Borrador" on={t > 10600}>
              {t > 11000 && <Pill n={2} label="borrador" style={rise(inn(t, 11000, 300), 4)} />}
            </Row>
            <Row label="Estado" on={t > 14000}>
              {t > 14500 && (
                <Chip bg="#fff4dc" color="#8a5a00" style={rise(inn(t, 14500, 300), 4)}>
                  Pendiente de revisar
                </Chip>
              )}
            </Row>
          </Panel>
        </MakeShell>
      </AppWindow>
      <Spot t={t} at={4800} until={8800} x={202} y={254} w={438} h={56} r={8} />
      <div className="axr-vs__rule" style={{ left: "auto", right: 70, bottom: 120, opacity: window_(t, 10200, 18500) }}>
        <b>¿No ves categoria y borrador?</b> Activa «interpretar JSON» en el módulo 2, o añade un módulo JSON › Parse JSON.
      </div>
      <Toast t={t} at={16200} until={19600} x={640} y={110} tone="ok">
        ✓ La misma fila se completa con lo que escribe la IA
      </Toast>
      <Cursor
        t={t}
        path={[
          [200, [700, 600]],
          [500, [594, 308]],
          [4400, [420, 282]],
          [9500, [420, 340]],
          [10600, [420, 396]],
          [14000, [420, 454]],
          [17000, [700, 560]],
        ]}
        clicks={[600, 4800, 9800, 10800, 14300]}
      />
    </div>
  );
}

// ── 11 · Gmail: el borrador ───────────────────────────────
function GmailBorrador({ t }: SceneProps) {
  const mod4 = inn(t, 600, 500);
  const panel = window_(t, 1500, 21600, 300);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/rumbo">
        <MakeShell title="Rumbo · Solicitudes">
          <Links upto={2 + mod4} t={t} />
          {[0, 1, 2].map((i) => (
            <Mod key={i} i={i} />
          ))}
          <Mod i={3} p={mod4} />
          <Panel x={60} y={14} w={500} title="Gmail · Crear un borrador" tool="gmail" p={panel}>
            <Row label="Conexión">
              <b>Mi Gmail</b>
            </Row>
            <Row label="Para" on={t > 4500}>
              {t > 5000 && <Pill n={1} label="Email" style={rise(inn(t, 5000, 300), 4)} />}
            </Row>
            <Row label="Asunto" on={t > 6400}>
              {typed("Gracias por escribir a Rumbo", t, 6600, 22)}
              {t > 6600 && !typingDone("Gracias por escribir a Rumbo", t, 6600, 22) && <Caret t={t} color={MAKE_V} />}
            </Row>
            <Row label="Cuerpo" on={t > 9500}>
              {t > 10000 && <Pill n={2} label="borrador" style={rise(inn(t, 10000, 300), 4)} />}
            </Row>
            <div style={{ display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 11800, 400), 6) }}>
              <Chip bg="#fdecea" color="#b3261e">
                Borrador · no se envía
              </Chip>
              <small style={{ color: "#6c6880" }}>Lo lees, lo ajustas y lo envías tú.</small>
            </div>
          </Panel>
        </MakeShell>
      </AppWindow>
      <div
        style={{
          position: "absolute",
          right: 70,
          top: 420,
          width: 400,
          padding: 18,
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 24px 60px rgba(0,0,0,.35)",
          display: "grid",
          gap: 8,
          fontSize: 14,
          ...pop(inn(t, 14500, 500)),
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="gmail" size={24} /> <b>Conectar tu cuenta de Google</b>
        </span>
        <span style={{ color: "#55516a", lineHeight: 1.4 }}>Según el tipo de cuenta, Make puede pedirte pasos extra para dar permiso a Gmail. Sigue la guía de Make para conectarla.</span>
      </div>
      <Spot t={t} at={9800} until={13800} x={122} y={418} w={468} h={56} r={8} />
      <Cursor
        t={t}
        path={[
          [200, [700, 600]],
          [500, [1006, 308]],
          [4300, [420, 340]],
          [6300, [420, 396]],
          [9600, [420, 452]],
          [12500, [700, 560]],
        ]}
        clicks={[600, 4800, 6400, 9800]}
      />
      {TURN(t, 18500, 7)}
    </div>
  );
}

// ── 12 · Consumo y filtro ─────────────────────────────────
function Consumo({ t }: SceneProps) {
  const meter = inn(t, 3000, 500);
  const fill = t < 10800 ? prog(t, 3600, 8800) * 1.15 : 1.15 - prog(t, 11400, 12800) * (1.15 - 0.1);
  const sched = window_(t, 9800, 15400, 300);
  const better = t > 11400;
  const filter = inn(t, 15500, 500);
  const fpop = window_(t, 16200, 21000, 300);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/rumbo">
        <MakeShell title="Rumbo · Solicitudes" schedule={better ? "Cada hora · L–V 9:00–19:00" : "Cada 15 minutos"}>
          <Links upto={3} t={t} filter={filter} />
          {[0, 1, 2, 3].map((i) => (
            <Mod key={i} i={i} />
          ))}
          {fpop > 0 && (
            <div style={{ position: "absolute", left: (MX[0] + MX[1]) / 2 - 150, top: MY + 40, width: 300, padding: 14, borderRadius: 12, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.25)", display: "grid", gap: 8, opacity: fpop, zIndex: 6 }}>
              <b>Filtro · Solo si hay mensaje</b>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Pill n={1} label="Mensaje" />
                <span>existe</span>
              </div>
              <small style={{ color: "#6c6880" }}>Si llega vacío, el flujo se para aquí y no gasta más.</small>
            </div>
          )}
        </MakeShell>
      </AppWindow>
      {meter > 0 && (
        <div style={{ position: "absolute", left: 720, top: 90, width: 460, padding: 18, borderRadius: 16, background: "#fff", display: "grid", gap: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...rise(meter, 14) }}>
          <b style={{ fontSize: 16 }}>Operaciones de este mes</b>
          <div style={{ position: "relative", height: 16, borderRadius: 8, background: "#f1f0f6", overflow: "hidden" }}>
            <i style={{ display: "block", height: "100%", width: `${Math.min(1, fill) * 100}%`, background: fill > 0.98 ? GM_R : TEAL, transition: "background .3s" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "#6c6880" }}>
            <span>Cada ejecución gasta, aunque no encuentre nada nuevo</span>
            <b style={{ color: fill > 0.98 ? GM_R : INK }}>{fill > 0.98 ? "Tope del plan gratuito" : "Tope →"}</b>
          </div>
        </div>
      )}
      {sched > 0 && (
        <div style={{ position: "absolute", left: 140, top: 390, width: 520, padding: 18, borderRadius: 16, background: "#fff", display: "grid", gap: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", opacity: sched, zIndex: 9, fontSize: 14 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Glyph tool="make" size={22} /> <b>Programación del escenario</b>
          </span>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 10, background: better ? "#f7f6fb" : "#fdecea", opacity: better ? 0.55 : 1 }}>
            <span style={{ textDecoration: better ? "line-through" : "none" }}>Cada 15 minutos, todo el día</span>
            <b>≈ 2.900 ejecuciones al mes</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 10, background: "#e7f6f3", ...rise(inn(t, 11400, 400), 8) }}>
            <span>Cada hora · lunes a viernes · 9:00–19:00</span>
            <b style={{ color: "#0b7a6b" }}>≈ 240 al mes</b>
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [9000, [700, 620]],
          [9800, [380, 602]],
          [10800, [380, 602]],
          [11300, [400, 482]],
          [14800, [400, 482]],
          [15400, [406, 308]],
          [18000, [520, 420]],
        ]}
        clicks={[10000, 11400, 15500]}
      />
    </div>
  );
}

// ── 13 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Enviar sin leer", fix: "Borrador primero, siempre" },
    { at: 8500, title: "Secretos donde no toca", fix: "Clave en la conexión, datos mínimos" },
    { at: 13000, title: "Probar con clientes", fix: "Solicitud de prueba tuya" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <span style={{ padding: "10px 18px", borderRadius: 999, background: fixed ? TEAL : GM_R, color: "#fff", fontWeight: 800, fontSize: 16 }}>
                  {fixed ? "Crear un borrador" : "Enviar email"}
                </span>
              )}
              {i === 1 && (
                <div style={{ display: "grid", gap: 6, fontSize: 13, width: "100%" }}>
                  <span style={{ padding: "6px 10px", borderRadius: 8, background: "#fff", fontFamily: "var(--axr-code, monospace)", textDecoration: fixed ? "line-through" : "none", color: fixed ? "#9a96ad" : INK }}>prompt: … clave sk-4f9a…</span>
                  <span style={{ padding: "6px 10px", borderRadius: 8, background: "#fff", textDecoration: fixed ? "line-through" : "none", color: fixed ? "#9a96ad" : INK }}>Email, teléfono, DNI → IA</span>
                  {fixed && <span style={{ padding: "6px 10px", borderRadius: 8, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 700 }}>Conexión cifrada · nombre y mensaje</span>}
                </div>
              )}
              {i === 2 && (
                <div style={{ display: "grid", gap: 6, justifyItems: "center", fontSize: 15 }}>
                  <b style={{ fontSize: 15 }}>{fixed ? "Prueba Uno" : "Solicitud real de un cliente"}</b>
                  <small style={{ color: "#6c6880" }}>{fixed ? "tu propio email" : "le llega un email a medio hacer"}</small>
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      {TURN(t, 17500, 3)}
    </div>
  );
}

// ── 14 · La prueba final ──────────────────────────────────
function Prueba({ t }: SceneProps) {
  const inMake = t > 6000;
  const name = t > 1000 ? typed("Prueba Uno", t, 1100, 14) : undefined;
  const email = t > 2000 ? typed("tu-email@ejemplo.com", t, 2100, 24) : undefined;
  const msg = t > 3200 ? typed(REQ.mensaje, t, 3300, 70) : undefined;
  const sent: "no" | "press" | "ok" = t > 5300 ? "ok" : t > 5000 ? "press" : "no";
  const lit = [9000, 10500, 12000, 13500];
  const row = inn(t, 15000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      {!inMake ? (
        <AppWindow x={190} y={30} w={900} h={600} url="airtable.com/rumbo/form" style={rise(inn(t, 0, 500), 30)}>
          <div style={{ position: "absolute", inset: 0, background: "#eef3f4", display: "grid", placeItems: "center" }}>
            <RumboForm t={t} name={name} email={email} msg={msg} sent={sent} />
          </div>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/rumbo" style={rise(inn(t, 6000, 400), 20)}>
          <MakeShell title="Rumbo · Solicitudes" runPress={t > 6600 && t < 6900}>
            <Links upto={3} t={t} filter={1} />
            {[0, 1, 2, 3].map((i) => {
              const on = t > lit[i];
              return <Mod key={i} i={i} glow={on && t < lit[i] + 1200 ? 1 : 0} count={on ? 1 : undefined} ok={t > lit[i] + 600} />;
            })}
            <Packet t={t} from={0} to={1} a={9300} b={10400} />
            <Packet t={t} from={1} to={2} a={10800} b={11900} />
            <Packet t={t} from={2} to={3} a={12300} b={13400} />
          </MakeShell>
        </AppWindow>
      )}
      {row > 0 && (
        <div style={{ position: "absolute", left: 80, top: 420, width: 760, padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.25)", ...rise(row, 24), zIndex: 9 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, fontSize: 13 }}>
            <Glyph tool="airtable" size={22} /> <b>Airtable · Solicitudes</b>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "110px 100px 1fr 160px", gap: 8, fontSize: 13 }}>
            {["Nombre", "Categoría", "Borrador", "Estado"].map((h) => (
              <b key={h} style={{ color: "#6c6880" }}>
                {h}
              </b>
            ))}
            <span>Prueba Uno</span>
            <span style={{ opacity: inn(t, 15800, 300) }}>
              <Chip>programa</Chip>
            </span>
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", opacity: inn(t, 16400, 300) }}>Hola: gracias por escribirnos. El programa te acompaña paso a paso…</span>
            <span style={{ opacity: inn(t, 17000, 300) }}>
              <Chip bg="#fff4dc" color="#8a5a00">
                Pendiente de revisar
              </Chip>
            </span>
          </div>
        </div>
      )}
      <DraftCard
        t={t}
        at={20000}
        style={{ left: 860, top: 230, width: 380 }}
        body="Hola: gracias por escribirnos. El programa te acompaña paso a paso para dar el salto al trabajo remoto. Lo mejor es verlo en una llamada de 20 minutos…"
      />
      <Toast t={t} at={14000} until={16800} x={520} y={80} tone="ok">
        ✓ Ejecución correcta · 4 módulos
      </Toast>
      <Cursor
        t={t}
        path={[
          [0, [900, 560]],
          [900, [640, 310]],
          [1900, [640, 372]],
          [3100, [640, 440]],
          [4800, [554, 520]],
          [6200, [700, 640]],
          [6500, [196, 602]],
          [8000, [300, 560]],
        ]}
        clicks={[1000, 2000, 3200, 5000, 6700]}
        hidden={t > 14500}
      />
    </div>
  );
}

// ── 15 · Activar ──────────────────────────────────────────
function Activar({ t }: SceneProps) {
  const on = t > 2000;
  const reqs = [
    { at: 3800, cat: "programa" },
    { at: 5000, cat: "sesion" },
    { at: 6200, cat: "empresa" },
  ];
  const gm = inn(t, 8300, 600);
  const sentOk = t > 11200;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/rumbo" style={{ opacity: 1 - gm * 0.5 }}>
        <MakeShell title="Rumbo · Solicitudes" active={on} schedule="Cada hora · L–V 9:00–19:00">
          <Links upto={3} t={t} filter={1} />
          {[0, 1, 2, 3].map((i) => (
            <Mod key={i} i={i} glow={on ? 0.3 + Math.sin(t / 260 + i) * 0.3 : 0} />
          ))}
          {reqs.map((r, k) => {
            const p = prog(t, r.at, r.at + 2600);
            if (p <= 0 || p >= 1) return null;
            const x = -80 + p * (MX[3] + 160);
            return (
              <span key={k} style={{ position: "absolute", left: x, top: MY + 70, zIndex: 4 }}>
                {x < MX[1] ? <Chip bg="#fff" color={INK} style={{ boxShadow: "0 6px 16px rgba(41,29,112,.2)" }}>Solicitud nueva</Chip> : <Chip>{r.cat}</Chip>}
              </span>
            );
          })}
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={2200} until={5200} x={520} y={80} tone="ok">
        ✓ Escenario activo
      </Toast>
      {gm > 0 && (
        <div style={{ position: "absolute", left: 600, top: 90, width: 600, padding: 20, borderRadius: 18, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.45)", display: "grid", gap: 10, fontSize: 14, ...rise(gm, 30) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Glyph tool="gmail" size={26} /> <b style={{ fontSize: 16 }}>Borradores (3)</b>
          </span>
          {["programa · Gracias por escribir a Rumbo", "sesion · Gracias por escribir a Rumbo", "empresa · Gracias por escribir a Rumbo"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: i === 0 ? "#f4f2fb" : "#f7f7f9", opacity: i === 0 && sentOk ? 0.4 : 1 }}>
              <Chip bg="#fdecea" color="#b3261e">
                Borrador
              </Chip>
              <span>{s}</span>
              {i === 0 && (
                <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, background: sentOk ? TEAL : "#1a73e8", color: "#fff", fontWeight: 700, transform: `scale(${t > 10900 && t < 11200 ? 0.92 : 1})` }}>
                  {sentOk ? "✓ Enviado" : "Enviar"}
                </span>
              )}
            </div>
          ))}
          <small style={{ color: "#6c6880", ...rise(inn(t, 9200, 400), 6) }}>Revisa · ajusta lo que haga falta · envía.</small>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [300, [700, 640]],
          [1600, [348, 602]],
          [2600, [348, 602]],
          [9000, [800, 200]],
          [10600, [1120, 186]],
          [13000, [1000, 400]],
        ]}
        clicks={[1900, 11000]}
      />
      {TURN(t, 12000, 4)}
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Formulario → ChatGPT → Airtable → borrador en Gmail", g: "make" as const },
    { k: "Plantilla", v: "Mapa del flujo, estructura de la base y el prompt", g: "airtable" as const },
    { k: "Checklist", v: "Conexiones, revisión humana, consumo y prueba", g: "form" as const },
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
              <Glyph tool={it.g} size={44} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Automatiza tu administración: facturas, emails y documentos →</b>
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
  mapa: Mapa,
  "airtable-base": AirtableBase,
  "make-disparador": MakeDisparador,
  "make-openai": MakeOpenai,
  prompt: Prompt,
  "airtable-actualiza": AirtableActualiza,
  "gmail-borrador": GmailBorrador,
  consumo: Consumo,
  errores: Errores,
  prueba: Prueba,
  activar: Activar,
  cierre: Cierre,
};
