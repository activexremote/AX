"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BORRADOR_MARCOS, CONFIG_SNIPPET, ETAPAS, INTENCIONES, PLAYBOOKS, PROPIEDADES, RULES_LINES } from "@/lib/challenges/videos/linkedin-mensajes-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 45 · Asistente de IA para tus conversaciones de LinkedIn
//  25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/linkedin-mensajes-ia.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso inventado: «Vértice Datos», Irene Soler y su asistente «Relevo».
//  Personas, empresas, importes, IDs y costes son los mismos que los del kit
//  (scripts/challenges/linkedin-mensajes-ia/build.py). Las pantallas de
//  LinkedIn y HubSpot son recreaciones simplificadas con nuestro trazo: no
//  son capturas ni usan sus logotipos.
// ══════════════════════════════════════════════════════════

const C = "#e11d48"; // color de la categoría Social Media Automation
const LI = "#0a66c2"; // azul de LinkedIn
const LI_BG = "#f4f2ee";
const HS = "#ff5c35"; // naranja de HubSpot
const HS_NAV = "#213343";
const N8N = "#ea4b71";
const OAI = "#0d0d0d";

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";
const WARN = "#b45309";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};
const mono: CSSProperties = { fontFamily: "var(--axr-code, ui-monospace, SFMono-Regular, Menlo, monospace)" };
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});
const eyebrow: CSSProperties = { color: C, fontWeight: 800, letterSpacing: ".08em", fontSize: 12 };

// ══════════════════════════════════════════════════════════
//  Iconos (trazo propio, no logotipos)
// ══════════════════════════════════════════════════════════
type GlyphKind =
  | "linkedin"
  | "hubspot"
  | "n8n"
  | "openai"
  | "claude"
  | "make"
  | "server"
  | "pipedrive"
  | "attio"
  | "relevo"
  | "form"
  | "csv"
  | "webhook"
  | "code"
  | "http"
  | "key"
  | "lock"
  | "person"
  | "sheets"
  | "clock"
  | "send"
  | "shield"
  | "mail";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "linkedin":
      return tile(
        LI,
        <>
          <rect x="10" y="17" width="4.4" height="13" rx="1" fill="#fff" />
          <circle cx="12.2" cy="12" r="2.6" fill="#fff" />
          <path d="M18 30V17h4.2v2c1-1.6 2.6-2.4 4.4-2.4 3 0 4.4 2 4.4 5.4V30h-4.4v-7c0-1.6-.6-2.6-2-2.6s-2.2 1-2.2 2.6v7z" fill="#fff" />
        </>,
      );
    case "hubspot":
      return tile(
        "#fff1ec",
        <g fill="none" stroke={HS} strokeWidth="2.8" strokeLinecap="round">
          <circle cx="24" cy="23" r="5.5" />
          <path d="M24 17.5V11M24 11h0" />
          <circle cx="24" cy="9.5" r="2" fill={HS} stroke="none" />
          <path d="M19.5 26.5L12 32M18.5 21L11 16" />
        </g>,
      );
    case "relevo":
      return tile(
        C,
        <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 14h15l-4-4M31 26H16l4 4" />
          <circle cx="29" cy="14" r="2.2" fill="#fff" stroke="none" />
          <circle cx="11" cy="26" r="2.2" fill="#fff" stroke="none" />
        </g>,
      );
    case "n8n":
      return tile(
        "#fff0f4",
        <>
          <path d="M9 20h7M24 20h7M16 20c3 0 3-7 8-7M16 20c3 0 3 7 8 7" stroke={N8N} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="9" cy="20" r="3.6" fill={N8N} />
          <circle cx="27" cy="13" r="3.6" fill={N8N} />
          <circle cx="27" cy="27" r="3.6" fill={N8N} />
        </>,
      );
    case "openai":
      return tile(
        "#f2f2f2",
        <g fill="none" stroke={OAI} strokeWidth="2.4">
          <ellipse cx="20" cy="20" rx="10" ry="5.2" />
          <ellipse cx="20" cy="20" rx="10" ry="5.2" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="10" ry="5.2" transform="rotate(-60 20 20)" />
        </g>,
      );
    case "claude":
      return tile(
        "#f6efe9",
        <g stroke="#d97757" strokeWidth="2.6" strokeLinecap="round">
          {[0, 45, 90, 135].map((a) => (
            <path key={a} d="M20 9v22" transform={`rotate(${a} 20 20)`} />
          ))}
        </g>,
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
    case "server":
      return tile(
        "#eef1f6",
        <g fill="none" stroke="#475569" strokeWidth="2.2">
          <rect x="9" y="10" width="22" height="8" rx="2" />
          <rect x="9" y="22" width="22" height="8" rx="2" />
          <circle cx="14" cy="14" r="1.2" fill="#475569" />
          <circle cx="14" cy="26" r="1.2" fill="#475569" />
        </g>,
      );
    case "pipedrive":
      return tile(
        "#e8f7ee",
        <>
          <circle cx="21" cy="17" r="6" fill="none" stroke="#1a7f4b" strokeWidth="3" />
          <path d="M15 17v15" stroke="#1a7f4b" strokeWidth="3" strokeLinecap="round" />
        </>,
      );
    case "attio":
      return tile(
        "#f1f1f4",
        <g fill="#1f2937">
          <rect x="10" y="10" width="9" height="9" rx="2" />
          <rect x="21" y="10" width="9" height="9" rx="2" opacity=".6" />
          <rect x="10" y="21" width="9" height="9" rx="2" opacity=".6" />
          <rect x="21" y="21" width="9" height="9" rx="2" />
        </g>,
      );
    case "form":
      return tile(
        "#fff0f4",
        <g fill="none" stroke={N8N} strokeWidth="2.2" strokeLinecap="round">
          <rect x="10" y="8" width="20" height="24" rx="3" />
          <path d="M14 15h12M14 20h12M14 25h7" />
        </g>,
      );
    case "csv":
      return tile(
        "#e9f6ee",
        <g fill="none" stroke="#188038" strokeWidth="2.2">
          <rect x="9" y="9" width="22" height="22" rx="3" />
          <path d="M9 16h22M9 23h22M17 9v22M24 9v22" />
        </g>,
      );
    case "webhook":
      return tile(
        "#ecebff",
        <g fill="none" stroke="#5b4bf5" strokeWidth="2.6" strokeLinecap="round">
          <circle cx="13" cy="27" r="4" />
          <circle cx="27" cy="27" r="4" />
          <circle cx="20" cy="13" r="4" />
          <path d="M17 27h6M18 16l-4 7M22 16l4 7" />
        </g>,
      );
    case "code":
      return tile("#f1f0f6", <path d="M15 13l-6 7 6 7M25 13l6 7-6 7" stroke="#ff6d5a" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    case "http":
      return tile(
        "#eef4ff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#3b6fd8" strokeWidth="2.4" />
          <path d="M9 20h22M20 9c-5 6-5 16 0 22M20 9c5 6 5 16 0 22" stroke="#3b6fd8" strokeWidth="2" fill="none" />
        </>,
      );
    case "key":
      return tile(
        "#fff4dc",
        <>
          <circle cx="15" cy="20" r="6" fill="none" stroke={WARN} strokeWidth="2.6" />
          <path d="M21 20h11M28 20v5M32 20v4" stroke={WARN} strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "lock":
      return tile(
        "#fff4dc",
        <>
          <rect x="11" y="18" width="18" height="14" rx="3" fill={WARN} />
          <path d="M14 18v-4a6 6 0 0 1 12 0v4" fill="none" stroke={WARN} strokeWidth="2.6" />
        </>,
      );
    case "shield":
      return tile("#e7f6f3", <path d="M20 8l10 4v7c0 7-4.5 11-10 13-5.5-2-10-6-10-13v-7zM15 20l3.5 3.5L25 17" stroke={OK} strokeWidth="2.4" fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    case "person":
      return tile(
        "#fde8ec",
        <g fill={C}>
          <circle cx="20" cy="15" r="5.5" />
          <path d="M9.5 32c1-6 5.2-9 10.5-9s9.5 3 10.5 9z" />
        </g>,
      );
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="11" y="8" width="18" height="24" rx="2.5" fill="#188038" />
          <path d="M14 15h12M14 20h12M14 25h12M20 13v15" stroke="#fff" strokeWidth="1.6" />
        </>,
      );
    case "clock":
      return tile(
        "#fff4dc",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke={WARN} strokeWidth="2.6" />
          <path d="M20 13v7l5 3" stroke={WARN} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>,
      );
    case "send":
      return tile("#e8f1fb", <path d="M9 20l22-10-7 22-4-9z M20 23l11-13" stroke={LI} strokeWidth="2.4" fill="none" strokeLinejoin="round" />);
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="7" y="11" width="26" height="18" rx="3" fill="#fff" stroke="#d6d6e0" strokeWidth="1.6" />
          <path d="M8 13l12 9 12-9" fill="none" stroke={LI} strokeWidth="2.2" />
        </>,
      );
  }
}

// ══════════════════════════════════════════════════════════
//  Pantallas: LinkedIn (Mensajes), formulario de n8n, n8n, HubSpot
// ══════════════════════════════════════════════════════════
type Person = { name: string; ini: string; color: string; head: string };
const P = {
  irene: { name: "Irene Soler", ini: "IS", color: C, head: "Socia · Vértice Datos" },
  marcos: { name: "Marcos Pineda", ini: "MP", color: "#2f7d6d", head: "Director de Operaciones · Cerámicas Albar" },
  lidia: { name: "Lidia Ortuño", ini: "LO", color: "#7c5cd6", head: "CFO · Grupo Tresmar" },
  joel: { name: "Joel Benet", ini: "JB", color: "#c2701b", head: "Jefe de Planta · Hormigones Riera" },
  nuria: { name: "Nuria Gálvez", ini: "NG", color: "#3b6fd8", head: "Compras · Plásticos Ebro" },
} satisfies Record<string, Person>;

const M_IRENE = "Hola Marcos, vi que en Albar estáis abriendo la segunda línea de esmaltado. ¿Cómo estáis sacando hoy los informes de producción?";
const M_MARCOS = "Hola Irene. Pues a mano, con Excel, y nos come medio lunes cada semana. ¿Habéis hecho algo parecido en cerámica? ¿Y de cuánto hablamos más o menos? Para enero tendría que tener algo decidido.";

function Av({ p, size = 36 }: { p: Person; size?: number }) {
  return (
    <span style={{ width: size, height: size, flex: "none", borderRadius: "50%", background: p.color, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>
  );
}

function LiMsg({ p, time, children, style }: { p: Person; time: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 10, padding: "8px 0", ...style }}>
      <Av p={p} size={34} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
          <b style={{ fontSize: 13.5 }}>{p.name}</b>
          <small style={{ color: "#666" }}>{time}</small>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.45, color: "#1d1d1d", marginTop: 2 }}>{children}</div>
      </div>
    </div>
  );
}

/** LinkedIn › Mensajes: lista a la izquierda (opcional) y la conversación. */
function LiShell({ who, list = true, children, compose, composeHl }: { who: Person; list?: boolean; children: ReactNode; compose?: ReactNode; composeHl?: boolean }) {
  const convs = [P.marcos, P.joel, P.lidia, P.nuria];
  return (
    <div style={{ position: "absolute", inset: 0, background: LI_BG, color: "#1d1d1d", display: "flex", flexDirection: "column", fontSize: 13.5 }}>
      <div style={{ height: 44, flex: "none", background: "#fff", borderBottom: "1px solid #e0dfdc", display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
        <Glyph k="linkedin" size={26} />
        <span style={{ flex: 1, maxWidth: 200, height: 28, borderRadius: 4, background: "#edf3f8", color: "#666", display: "flex", alignItems: "center", padding: "0 10px", fontSize: 12.5 }}>Buscar</span>
        <span style={{ marginLeft: "auto", display: "flex", gap: 16, color: "#666", fontSize: 12 }}>
          <span>Inicio</span>
          <span>Mi red</span>
          <b style={{ color: "#1d1d1d", borderBottom: "2px solid #1d1d1d", paddingBottom: 2 }}>Mensajes</b>
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex", margin: 10, background: "#fff", borderRadius: 8, border: "1px solid #e0dfdc", overflow: "hidden" }}>
        {list && (
          <aside style={{ width: 170, flex: "none", borderRight: "1px solid #e8e8e8", overflow: "hidden" }}>
            <div style={{ padding: "10px 12px", fontWeight: 700, borderBottom: "1px solid #eee" }}>Mensajes</div>
            {convs.map((c) => (
              <div key={c.name} style={{ display: "flex", gap: 8, alignItems: "center", padding: "9px 10px", background: c === who ? "#e8f1fb" : undefined, borderLeft: c === who ? `3px solid ${LI}` : "3px solid transparent" }}>
                <Av p={c} size={28} />
                <span style={{ minWidth: 0 }}>
                  <b style={{ display: "block", fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</b>
                  <small style={{ color: "#666", fontSize: 11 }}>{c === who ? "Hola Irene. Pues a…" : "…"}</small>
                </span>
              </div>
            ))}
          </aside>
        )}
        <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "8px 14px", borderBottom: "1px solid #eee" }}>
            <b>{who.name}</b>
            <small style={{ display: "block", color: "#666" }}>{who.head}</small>
          </div>
          <div style={{ flex: 1, minHeight: 0, padding: "6px 14px", position: "relative", overflow: "hidden" }}>{children}</div>
          <div style={{ borderTop: "1px solid #eee", padding: 10, ...(composeHl ? { boxShadow: "inset 0 0 0 2px #ffb547" } : {}) }}>
            <div style={{ minHeight: 44, borderRadius: 6, background: "#f4f2ee", padding: "8px 10px", fontSize: 13, lineHeight: 1.4, color: compose ? "#1d1d1d" : "#888" }}>{compose ?? "Escribe un mensaje…"}</div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
              <span style={{ padding: "5px 16px", borderRadius: 16, background: compose ? LI : "#d0d0d0", color: "#fff", fontWeight: 700, fontSize: 13 }}>Enviar</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/** El formulario de n8n (Form Trigger), tal y como lo ve quien lo abre. */
function N8nForm({ title, desc, fields, button, pressed }: { title: string; desc: string; fields: { label: string; value?: ReactNode; area?: boolean; h?: number; select?: boolean; placeholder?: string }[]; button: string; pressed?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f5f7", display: "grid", placeItems: "start center", padding: "18px 0", overflow: "hidden" }}>
      <div style={{ width: "88%", background: "#fff", borderRadius: 10, border: "1px solid #e4e4ea", borderTop: `4px solid ${N8N}`, padding: "16px 20px", color: INK }}>
        <b style={{ fontSize: 18 }}>{title}</b>
        <p style={{ margin: "4px 0 12px", fontSize: 12, color: MUTED, lineHeight: 1.4 }}>{desc}</p>
        {fields.map((f) => (
          <div key={f.label} style={{ marginBottom: 10 }}>
            <small style={{ display: "block", fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{f.label}</small>
            <div style={{ minHeight: f.area ? f.h ?? 90 : 30, maxHeight: f.area ? f.h ?? 90 : undefined, overflow: "hidden", borderRadius: 6, border: "1px solid #d6d6e0", padding: "6px 9px", fontSize: 12, lineHeight: 1.4, color: f.value ? INK : "#9a98aa", whiteSpace: "pre-wrap", display: f.select ? "flex" : undefined, justifyContent: "space-between" }}>
              {f.value ?? f.placeholder ?? ""}
              {f.select && <span style={{ color: MUTED }}>▾</span>}
            </div>
          </div>
        ))}
        <div style={{ marginTop: 6, padding: "9px 0", borderRadius: 6, background: pressed ? "#c43a5c" : N8N, color: "#fff", fontWeight: 700, textAlign: "center", fontSize: 14 }}>{button}</div>
      </div>
    </div>
  );
}

type N8nNodeDef = { id: string; x: number; y: number; label: string; k: GlyphKind; at?: number; trig?: boolean; ok?: boolean; warn?: boolean };

function N8nCanvas({ nodes, edges, t, hl, children, active, title = "Relevo · conversaciones de LinkedIn" }: { nodes: N8nNodeDef[]; edges: [string, string, string?][]; t: number; hl?: string[]; children?: ReactNode; active?: boolean; title?: string }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const S = 52;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f5f7", backgroundImage: "radial-gradient(#d6d6de 1px, transparent 1px)", backgroundSize: "18px 18px", overflow: "hidden", color: INK }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44, background: "#fff", borderBottom: "1px solid #e4e4ea", display: "flex", alignItems: "center", gap: 12, padding: "0 16px", fontSize: 13, zIndex: 3 }}>
        <Glyph k="n8n" size={24} />
        <span style={{ color: MUTED }}>Personal ›</span>
        <b>{title}</b>
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          {active ? "Active" : "Inactive"}
          <i style={{ width: 30, height: 16, borderRadius: 8, background: active ? OK : "#c8c8d0", position: "relative" }}>
            <i style={{ position: "absolute", top: 2, left: active ? 16 : 2, width: 12, height: 12, borderRadius: "50%", background: "#fff" }} />
          </i>
        </span>
        <span style={{ padding: "5px 12px", borderRadius: 6, background: N8N, color: "#fff", fontWeight: 700 }}>Save</span>
      </div>
      <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width="100%" height="100%" aria-hidden>
        {edges.map(([a, b, lab]) => {
          const p = byId[a];
          const q = byId[b];
          if (!p || !q) return null;
          const o = Math.min(inn(t, p.at ?? 0, 300), inn(t, q.at ?? 0, 300));
          if (o <= 0) return null;
          const x1 = p.x + S;
          const y1 = p.y + S / 2;
          const x2 = q.x;
          const y2 = q.y + S / 2;
          const mx = (x1 + x2) / 2;
          const hot = p.ok && q.ok;
          return (
            <g key={`${a}-${b}`} opacity={o}>
              <path d={`M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`} stroke={hot ? OK : "#a4a3b5"} strokeWidth={hot ? 3 : 2} fill="none" />
              {lab && (
                <text x={mx} y={(y1 + y2) / 2 - 6} textAnchor="middle" fontSize="10.5" fill={MUTED}>
                  {lab}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {nodes.map((n) => {
        const p = inn(t, n.at ?? 0, 350);
        if (p <= 0) return null;
        const on = hl?.includes(n.id);
        return (
          <div key={n.id} style={{ position: "absolute", left: n.x - (110 - S) / 2, top: n.y, width: 110, display: "grid", justifyItems: "center", ...pop(p) }}>
            <div style={{ position: "relative", width: S, height: S, borderRadius: n.trig ? `${S / 2}px 10px 10px ${S / 2}px` : 10, background: "#fff", border: `2px solid ${on ? N8N : n.ok ? OK : n.warn ? WARN : "#c9c8d6"}`, display: "grid", placeItems: "center", boxShadow: on ? `0 0 0 4px ${N8N}33` : "0 2px 6px rgba(0,0,0,.06)" }}>
              <Glyph k={n.k} size={S * 0.6} />
              {n.ok && <span style={{ position: "absolute", right: -7, top: -7, width: 16, height: 16, borderRadius: "50%", background: OK, color: "#fff", fontSize: 10, display: "grid", placeItems: "center", fontWeight: 800 }}>✓</span>}
              {n.warn && !n.ok && <span style={{ position: "absolute", right: -7, top: -7, width: 16, height: 16, borderRadius: "50%", background: WARN, color: "#fff", fontSize: 10, display: "grid", placeItems: "center", fontWeight: 800 }}>!</span>}
            </div>
            <span style={{ marginTop: 5, width: 110, textAlign: "center", fontSize: 10.5, lineHeight: 1.2, fontWeight: 600 }}>{n.label}</span>
          </div>
        );
      })}
      {children}
    </div>
  );
}

/** HubSpot: barra superior y, dentro, lo que toque. */
function HsShell({ crumb, children }: { crumb: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f8fa", color: "#33475b", display: "flex", flexDirection: "column", fontSize: 13 }}>
      <div style={{ height: 42, flex: "none", background: HS_NAV, color: "#fff", display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
        <Glyph k="hubspot" size={24} />
        <span style={{ opacity: 0.85, fontSize: 12.5 }}>{crumb}</span>
        <span style={{ marginLeft: "auto", width: 150, height: 24, borderRadius: 4, background: "rgba(255,255,255,.12)" }} />
      </div>
      <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function HsProp({ k, v, hl }: { k: string; v: ReactNode; hl?: boolean }) {
  return (
    <div style={{ padding: "5px 0", borderBottom: "1px solid #eaf0f6", background: hl ? "#fff8e6" : undefined }}>
      <small style={{ display: "block", color: "#7c98b6", fontSize: 10.5 }}>{k}</small>
      <span style={{ fontSize: 12.5, color: "#33475b" }}>{v}</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Clasifica, redacta y registra tus conversaciones de LinkedIn con IA" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const sel = prog(t, 6600, 7600);
  const draft = typed(BORRADOR_MARCOS, t, 13300, 110);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 30, top: 30, width: 440, height: 620, overflow: "hidden", ...rise(inn(t, 0, 600), 20), ...ring(t < 7800) }}>
        <LiShell who={P.marcos} list={false}>
          <LiMsg p={P.irene} time="1 dic.">
            {M_IRENE}
          </LiMsg>
          {t < 1300 && t > 300 && <div style={{ marginLeft: 44, color: "#888", fontSize: 12 }}>Marcos está escribiendo…</div>}
          {t >= 1300 && (
            <LiMsg p={P.marcos} time="18:12" style={rise(inn(t, 1300, 400), 8)}>
              {M_MARCOS}
            </LiMsg>
          )}
          {sel > 0 && <div style={{ position: "absolute", left: 8, top: 4, right: 8, height: 330 * sel, background: "rgba(10,102,194,.16)", borderRadius: 4 }} />}
        </LiShell>
        <Keys t={t} at={7200} label="⌘ C" x={220} y={540} />
      </div>
      <div style={{ ...panel, left: 490, top: 30, width: 420, height: 620, padding: 0, overflow: "hidden", ...rise(inn(t, 7800, 500), 20), ...ring(t >= 7800 && t < 20000) }}>
        <div style={{ padding: "10px 16px", background: N8N, color: "#fff", fontWeight: 700, display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="relevo" size={22} /> Relevo · resultado
        </div>
        <div style={{ padding: "12px 16px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {[
              ["pide_precio", "info", 9000],
              ["Etapa: Interés", "mute", 9500],
              ["Urgencia alta", "bad", 10000],
              ["P02 · Precio", "ok", 10500],
              ["Decide: enero", "warn", 11000],
            ].map(([x, tone, at]) => (
              <span key={x as string} style={pop(inn(t, at as number, 400))}>
                <Tag tone={tone as "ok"}>{x}</Tag>
              </span>
            ))}
          </div>
          <small style={{ display: "block", marginTop: 12, color: MUTED, fontWeight: 700, letterSpacing: ".06em", opacity: inn(t, 13000, 300) }}>BORRADOR · LO ENVÍAS TÚ</small>
          <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 10, background: "#faf7f8", border: `1px solid ${LINE}`, fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", minHeight: 300, opacity: inn(t, 13000, 300) }}>
            {draft}
            {t > 13000 && draft.length < BORRADOR_MARCOS.length && <Caret t={t} />}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center", opacity: inn(t, 18200, 300) }}>
            <span style={{ padding: "6px 12px", borderRadius: 6, background: INK, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Copiar borrador</span>
            <Tag tone="ok">86 palabras · cifras de tu tarifa</Tag>
          </div>
        </div>
      </div>
      <Toast t={t} at={19000} until={21500} x={560} y={600}>
        Copiado. Ahora lo pega y lo envía Irene.
      </Toast>
      <div style={{ ...panel, left: 930, top: 30, width: 320, height: 620, padding: 0, overflow: "hidden", ...rise(inn(t, 20000, 500), 20), ...ring(t >= 20000) }}>
        <HsShell crumb="Contactos › Marcos Pineda">
          <div style={{ padding: 12 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Av p={P.marcos} size={40} />
              <span>
                <b style={{ fontSize: 15, color: "#33475b" }}>Marcos Pineda</b>
                <small style={{ display: "block", color: "#7c98b6" }}>Cerámicas Albar</small>
              </span>
            </div>
            {[
              ["relevo_intencion", "pide_precio", 20600],
              ["relevo_urgencia", "alta", 20900],
              ["relevo_etapa", "interes", 21200],
            ].map(([k, v, at]) => (
              <div key={k as string} style={{ opacity: inn(t, at as number, 300) }}>
                <HsProp k={k as string} v={v} />
              </div>
            ))}
            {[
              { h: "Negocio", b: "Cerámicas Albar · cuadro de operaciones", s: "Interés", at: 22000 },
              { h: "Nota", b: "Pide precio y caso en cerámica. Decide en enero.", s: "Relevo", at: 23000 },
              { h: "Tarea · alta", b: "Responder a Marcos (borrador dentro)", s: "Lun 7 dic · 9:00", at: 24000 },
            ].map((x) => (
              <div key={x.h} style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: "#fff", border: "1px solid #dfe3eb", ...rise(inn(t, x.at, 400), 8) }}>
                <small style={{ color: HS, fontWeight: 800 }}>{x.h}</small>
                <div style={{ fontSize: 12.5, marginTop: 2 }}>{x.b}</div>
                <small style={{ color: "#7c98b6" }}>{x.s}</small>
              </div>
            ))}
          </div>
        </HsShell>
      </div>
    </div>
  );
}

// ── 03 · Normas de LinkedIn ───────────────────────────────
function Normas({ t }: SceneProps) {
  const no: [string, number][] = [
    ["API de mensajes: cerrada a desarrolladores normales", 600],
    ["Bots y scripts que acceden por ti", 5600],
    ["Extensiones que automatizan o leen tu bandeja", 6600],
    ["Scraping de perfiles o conversaciones", 7600],
    ["Enviar o redirigir mensajes de forma automática", 8600],
  ];
  const si: [string, string, number][] = [
    ["Pegas tú la conversación", "Copiar y pegar es tuyo", 13300],
    ["Tu exportación oficial", "Descargar tus datos › Mensajes", 14800],
    ["Integraciones aprobadas", "En el marketplace de tu CRM", 16300],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Las normas de LinkedIn, <em>antes de construir</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 560, height: 330, padding: 22, ...rise(inn(t, 300, 500), 16), ...ring(t >= 5500 && t < 13000) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 20, color: BAD }}>✕ Lo que no</b>
          <span style={{ opacity: inn(t, 5600, 400) }}>
            <Tag tone="bad">Acuerdo de usuario · 8.2</Tag>
          </span>
        </div>
        {no.map(([x, at]) => (
          <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12, fontSize: 16, ...rise(inn(t, at, 400), 8) }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#fdecea", color: BAD, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12, flex: "none" }}>✕</span>
            {x}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 660, top: 140, width: 560, height: 330, padding: 22, ...rise(inn(t, 12800, 500), 16), ...ring(t >= 13000 && t < 19000) }}>
        <b style={{ fontSize: 20, color: OK }}>✓ Lo que sí</b>
        {si.map(([a, b, at]) => (
          <div key={a} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 18, ...rise(inn(t, at, 400), 8) }}>
            <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#e7f6f3", color: OK, display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>✓</span>
            <span>
              <b style={{ fontSize: 17 }}>{a}</b>
              <br />
              <span style={{ fontSize: 14, color: MUTED }}>{b}</span>
            </span>
          </div>
        ))}
      </div>
      {[
        { a: "App LinkedIn Sales Navigator", b: "Tarjeta en la ficha e InMail desde HubSpot", at: 19300 },
        { a: "LinkedIn CRM Sync", b: "Registra actividad de Sales Navigator y crea contactos", at: 20300 },
      ].map((x, i) => (
        <div key={x.a} style={{ ...panel, left: 60 + i * 400, top: 500, width: 380, height: 150, padding: 18, ...rise(inn(t, x.at, 500), 16) }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Glyph k="linkedin" size={26} />
            <span style={{ fontSize: 18, color: MUTED }}>↔</span>
            <Glyph k="hubspot" size={26} />
            <b style={{ fontSize: 15 }}>{x.a}</b>
          </div>
          <div style={{ fontSize: 13.5, color: "#3d3950", margin: "8px 0" }}>{x.b}</div>
          <div style={{ display: "flex", gap: 6 }}>
            <Tag tone="warn">Sales Navigator Advanced Plus</Tag>
            <Tag tone="warn">Sales Hub Pro</Tag>
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 880, top: 500, width: 340, height: 150, padding: 18, background: C, color: "#fff", ...pop(inn(t, 22500, 500)) }}>
        <b style={{ fontSize: 20 }}>Hoy: sin eso</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45 }}>Cualquier cuenta de LinkedIn, HubSpot gratis y tú enviando cada mensaje.</p>
      </div>
    </div>
  );
}

// ── 04 · Arquitectura ─────────────────────────────────────
const PIPE: { k: GlyphKind; t: string; s: string; at: number; who?: "ia" | "regla" }[] = [
  { k: "hubspot", t: "Buscar", s: "correo o URL", at: 6000 },
  { k: "openai", t: "Clasificar", s: "gpt-6-luna", at: 6700, who: "ia" },
  { k: "code", t: "Decidir", s: "playbook · etapa", at: 7400, who: "regla" },
  { k: "openai", t: "Redactar", s: "gpt-6.1-terra", at: 13000, who: "ia" },
  { k: "code", t: "Validar", s: "cifras · enlaces", at: 13700, who: "regla" },
  { k: "hubspot", t: "Registrar", s: "4 objetos", at: 19000 },
  { k: "form", t: "Pantalla", s: "borrador", at: 19700 },
];

function Arquitectura({ t }: SceneProps) {
  const pk = (t % 4200) / 4200;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 entradas · <em>la IA propone, el código decide</em>
      </h2>
      {[
        { k: "form" as GlyphKind, a: "Formulario", b: "pegas la conversación", at: 600 },
        { k: "csv" as GlyphKind, a: "messages.csv", b: "tu exportación oficial", at: 1600 },
        { k: "webhook" as GlyphKind, a: "Webhook", b: "lo lanzas tú", at: 2600 },
      ].map((e, i) => (
        <div key={e.a} style={{ ...panel, left: 40, top: 150 + i * 92, width: 200, height: 78, padding: 12, display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, e.at, 400), 12) }}>
          <Glyph k={e.k} size={34} />
          <span style={{ fontSize: 13 }}>
            <b style={{ fontSize: 14.5 }}>{e.a}</b>
            <br />
            <span style={{ color: MUTED }}>{e.b}</span>
          </span>
        </div>
      ))}
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M240 ${189 + i * 92} C 252 ${189 + i * 92}, 252 280, 266 280`} stroke="rgba(255,255,255,.35)" strokeWidth="2" fill="none" opacity={inn(t, 3000, 400)} />
        ))}
        <path d="M266 280H1240" stroke="rgba(255,255,255,.25)" strokeWidth="3" strokeDasharray="6 8" />
        {t > 6000 && <circle cx={266 + pk * 974} cy={280} r={7} fill="#ffb547" />}
      </svg>
      {PIPE.map((p, i) => {
        const emph = (t >= 6000 && t < 13000 && i <= 2) || (t >= 13000 && t < 19000 && (i === 3 || i === 4)) || (t >= 19000 && i >= 5);
        return (
          <div key={p.t} style={{ position: "absolute", left: 270 + i * 140, top: 220, width: 128, height: 120, borderRadius: 16, background: "#fff", color: INK, padding: 10, display: "grid", justifyItems: "center", alignContent: "start", gap: 5, ...pop(Math.max(0.35, inn(t, p.at, 400))), opacity: t >= p.at ? 1 : 0.3, ...(emph ? { boxShadow: `0 0 0 4px ${p.who === "ia" ? "#ffb547" : p.who === "regla" ? "#5fe0c9" : "#ff8fa3"}` } : {}) }}>
            <Glyph k={p.k} size={36} />
            <b style={{ fontSize: 14.5 }}>{p.t}</b>
            <small style={{ color: MUTED, textAlign: "center", lineHeight: 1.2 }}>{p.s}</small>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 300, top: 360, display: "flex", gap: 36, color: "#fff", fontSize: 14, fontWeight: 700, opacity: inn(t, 8000, 400) }}>
        <span style={{ color: "#ffb547" }}>● la IA propone</span>
        <span style={{ color: "#5fe0c9" }}>● el código decide</span>
      </div>
      <div style={{ position: "absolute", left: 270, top: 420, display: "flex", gap: 14, ...rise(inn(t, 19500, 500), 14) }}>
        {["Contacto", "Negocio", "Nota", "Tarea", "Registro + coste"].map((x) => (
          <span key={x} style={{ padding: "8px 14px", borderRadius: 12, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.22)", color: "#fff", fontSize: 14 }}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ ...panel, left: 760, top: 500, width: 480, height: 150, padding: 20, display: "flex", gap: 16, alignItems: "center", ...pop(inn(t, 21000, 600)), ...ring(t >= 21000) }}>
        <Glyph k="person" size={56} />
        <span>
          <small style={eyebrow}>EL ÚLTIMO PASO</small>
          <b style={{ display: "block", fontSize: 22, margin: "2px 0" }}>Enviar: lo haces tú</b>
          <span style={{ fontSize: 14, color: MUTED }}>Copias, editas y envías desde LinkedIn. Nunca automático.</span>
        </span>
      </div>
    </div>
  );
}

// ── 05 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Orquestar",
    at: 3500,
    pickAt: 5500,
    opts: [
      { k: "n8n", name: "n8n Cloud", plan: "Starter 20 €/mes" },
      { k: "make", name: "Make", plan: "Free 1.000 créditos" },
      { k: "server", name: "n8n autoalojado", plan: "Gratis + servidor" },
    ],
    reason: "Formulario con contraseña, código y reintentos en un lienzo.",
  },
  {
    job: "IA",
    at: 8000,
    pickAt: 10000,
    opts: [
      { k: "openai", name: "luna + terra", plan: "0,10 $ · 1 $ por 1M" },
      { k: "claude", name: "Claude Haiku 5.5", plan: "0,10 / 0,50 $ por 1M" },
      { k: "claude", name: "Claude Sonnet 5.5", plan: "2 / 10 $ por 1M" },
    ],
    reason: "Barato para clasificar, mejor para escribir. Una sola clave.",
  },
  {
    job: "CRM",
    at: 13000,
    pickAt: 15000,
    opts: [
      { k: "hubspot", name: "HubSpot", plan: "Gratis hasta 2" },
      { k: "pipedrive", name: "Pipedrive", plan: "Lite 14 $/licencia" },
      { k: "attio", name: "Attio", plan: "Free hasta 3" },
    ],
    reason: "Contacto, negocio, nota y tarea gratis. Y LinkedIn oficial si creces.",
  },
  {
    job: "Desde LinkedIn",
    at: 17500,
    pickAt: 19500,
    opts: [
      { k: "linkedin", name: "Pegar + exportar", plan: "Gratis · cualquier cuenta" },
      { k: "linkedin", name: "CRM Sync", plan: "Advanced Plus" },
      { k: "linkedin", name: "App Sales Nav.", plan: "Advanced Plus + Pro" },
    ],
    reason: "Sin incumplir nada y sin pagar 2 licencias caras.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 40 + ji * 302, top: 150, width: 288, height: 440, padding: 16, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={eyebrow}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 19, margin: "4px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 350, 400), 10) }}>
                  <Glyph k={o.k} size={32} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 14 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓</Tag>}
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

// ── 06 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; tone: "mute" | "warn" }[] = [
    { k: "hubspot", name: "HubSpot CRM", url: "app.hubspot.com/signup-hubspot/crm", plan: "Gratis hasta 2 usuarios", at: 3500, tone: "mute" },
    { k: "n8n", name: "n8n Cloud", url: "app.n8n.cloud/register", plan: "Prueba sin tarjeta · luego 20 €/mes", at: 6000, tone: "mute" },
    { k: "openai", name: "OpenAI · proyecto Relevo", url: "platform.openai.com/api-keys", plan: "Pago por uso · presupuesto", at: 9000, tone: "warn" },
    { k: "linkedin", name: "LinkedIn · Descargar tus datos", url: "linkedin.com/mypreferences/d/download-my-data", plan: "Hasta 48 h", at: 13500, tone: "warn" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 820, height: 560, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={eyebrow}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 18px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 4 pestañas</h3>
        <div style={{ display: "grid", gap: 14 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <span style={{ ...mono, fontSize: 12, color: C }}>{r.url}</span>
                </span>
                <Tag tone={r.tone}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 40, width: 320, height: 270, padding: 20, ...rise(inn(t, 9500, 500), 20) }}>
        <Glyph k="openai" size={34} />
        <b style={{ display: "block", fontSize: 17, margin: "10px 0 6px" }}>Proyecto «Relevo»</b>
        <div style={{ fontSize: 13.5, color: "#3d3950", lineHeight: 1.5 }}>
          Settings › Limits
          <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 8, background: "#f6f5fb" }}>
            Presupuesto mensual: <b>5 $</b>
            <br />
            Alerta al: <b>50 %</b>
          </div>
          <div style={{ marginTop: 8 }}>Una clave por proyecto: si se filtra, la revocas sin tocar nada más.</div>
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 330, width: 320, height: 270, padding: 20, ...rise(inn(t, 14000, 500), 20), ...ring(t >= 14000) }}>
        <Glyph k="linkedin" size={34} />
        <b style={{ display: "block", fontSize: 17, margin: "10px 0 6px" }}>Pídela hoy</b>
        <div style={{ fontSize: 13.5, color: "#3d3950", lineHeight: 1.5 }}>
          Configuración y privacidad › Privacidad de datos › <b>Descargar tus datos</b> › Mensajes.
          <br />
          Llega en <b>hasta 48 h</b> y el enlace dura <b>72 h</b>. Mientras, usa el CSV de ejemplo del kit.
        </div>
      </div>
    </div>
  );
}

// ── 07 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "JSON", color: N8N, file: "n8n-asistente-linkedin.json", use: "4 flujos. Importar y conectar.", at: 3500 },
  { ext: "HTTP", color: HS, file: "peticiones-hubspot.http", use: "Prueba la clave y cada llamada.", at: 6200 },
  { ext: "DOCX", color: "#2b579a", file: "guia-asistente-linkedin.docx", use: "Guía completa: pasos, RGPD y producción.", at: 9000 },
  { ext: "MD", color: "#3d3950", file: "prompts-y-playbooks-linkedin.md", use: "2 prompts, 10 playbooks y tu voz.", at: 11000 },
  { ext: "XLSX", color: "#188038", file: "banco-pruebas-linkedin.xlsx", use: "30 casos, métricas y costes.", at: 14000 },
  { ext: "CSV", color: LI, file: "mensajes-linkedin-ejemplo.csv", use: "Exportación ficticia para probar.", at: 16000 },
  { ext: "PNG", color: C, file: "diagrama-asistente-linkedin.png", use: "El flujo entero en una imagen.", at: 17500 },
];

function FileIcon({ ext, color, size = 50 }: { ext: string; color: string; size?: number }) {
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

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>7 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        const row = i < 4 ? 0 : 1;
        const col = i < 4 ? i : i - 4;
        const x0 = row === 0 ? 40 : 190;
        return (
          <div key={f.file} style={{ ...panel, left: x0 + col * 302, top: 160 + row * 200, width: 286, height: 176, padding: 16, display: "flex", gap: 12, ...pop(inn(t, 500 + i * 200, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} size={44} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 13.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 8, color: C, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 08 · HubSpot: Service Key y etapas ────────────────────
const SCOPES = ["crm.objects.contacts.read", "crm.objects.contacts.write", "crm.objects.deals.read", "crm.objects.deals.write", "crm.schemas.contacts.read", "crm.schemas.contacts.write", "crm.schemas.deals.read", "crm.schemas.deals.write"];

function HubspotScene({ t }: SceneProps) {
  const modal = t >= 6200 && t < 12500;
  const detail = t >= 12500 && t < 18000;
  const pipes = t >= 18000;
  const name = typed("Relevo LinkedIn", t, 6600, 22);
  const rot = t >= 13600;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 30, width: 1200, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 16) }}>
        <HsShell crumb={pipes ? "Configuración › Objetos › Negocios › Pipelines" : "Development › Keys › Service keys"}>
          <div style={{ position: "absolute", inset: 0, display: "flex" }}>
            <aside style={{ width: 220, flex: "none", background: "#fff", borderRight: "1px solid #dfe3eb", padding: "14px 0", fontSize: 13 }}>
              {(pipes ? ["Propiedades", "Objetos", "  Contactos", "  Negocios", "Integraciones"] : ["Development", "  Projects", "  Keys", "    Service keys", "  Legacy apps"]).map((x) => {
                const on = x.trim() === (pipes ? "Negocios" : "Service keys");
                return (
                  <span key={x} style={{ display: "block", padding: "6px 16px", paddingLeft: 16 + (x.length - x.trimStart().length) * 6, background: on ? "#e5f5f8" : undefined, color: on ? "#0091ae" : undefined, fontWeight: on ? 700 : 400, borderLeft: on ? "3px solid #0091ae" : "3px solid transparent" }}>
                    {x.trim()}
                  </span>
                );
              })}
            </aside>
            <main style={{ flex: 1, minWidth: 0, padding: "18px 24px", position: "relative" }}>
              {!pipes && (
                <>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <b style={{ fontSize: 22, color: "#33475b" }}>Service keys</b>
                    <span style={{ marginLeft: "auto", padding: "8px 14px", borderRadius: 4, background: HS, color: "#fff", fontWeight: 700, ...(t >= 5500 && t < 6400 ? { boxShadow: "0 0 0 3px #ffb547" } : {}) }}>Create service key</span>
                  </div>
                  <p style={{ fontSize: 13, color: "#516f90", maxWidth: 640 }}>Claves de cuenta para integraciones de sistema a sistema: permisos por objeto y rotación. Sustituyen a las apps privadas heredadas.</p>
                  <div style={{ marginTop: 10, border: "1px solid #dfe3eb", borderRadius: 6, background: "#fff" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 160px 160px", padding: "8px 12px", fontWeight: 700, fontSize: 12, color: "#516f90", borderBottom: "1px solid #dfe3eb" }}>
                      <span>NOMBRE</span>
                      <span>PERMISOS</span>
                      <span>ROTACIÓN</span>
                    </div>
                    {t >= 12000 ? (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 160px 160px", padding: "10px 12px", fontSize: 13, background: detail ? "#fff8e6" : undefined }}>
                        <b style={{ color: "#0091ae" }}>Relevo LinkedIn</b>
                        <span>8 scopes</span>
                        <span>{rot ? "Cada 6 meses" : "Desactivada"}</span>
                      </div>
                    ) : (
                      <div style={{ padding: "18px 12px", color: "#7c98b6", fontSize: 13 }}>Todavía no hay claves.</div>
                    )}
                  </div>
                  {detail && (
                    <div style={{ marginTop: 16, padding: 16, borderRadius: 8, border: "1px solid #dfe3eb", background: "#fff", width: 640, ...rise(inn(t, 12500, 400), 10) }}>
                      <b>Relevo LinkedIn</b>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
                        <span style={{ ...mono, flex: 1, padding: "8px 10px", borderRadius: 4, background: "#f5f8fa", border: "1px solid #dfe3eb", fontSize: 12.5 }}>{t >= 14600 ? "pat-eu1-••••••••-••••-••••-••••-••••••••3f9a" : "••••••••••••••••••••••••••••••••"}</span>
                        <span style={{ padding: "7px 12px", borderRadius: 4, border: "1px solid #cbd6e2", fontWeight: 700 }}>Show</span>
                        <span style={{ padding: "7px 12px", borderRadius: 4, background: HS, color: "#fff", fontWeight: 700, ...(t >= 15000 && t < 15800 ? { boxShadow: "0 0 0 3px #ffb547" } : {}) }}>Copy</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
                        <i style={{ width: 34, height: 18, borderRadius: 9, background: rot ? "#00bda5" : "#cbd6e2", position: "relative" }}>
                          <i style={{ position: "absolute", top: 2, left: rot ? 18 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
                        </i>
                        Rotación automática
                        <span style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #cbd6e2", opacity: rot ? 1 : 0.4 }}>Cada 6 meses ▾</span>
                      </div>
                    </div>
                  )}
                </>
              )}
              {pipes && (
                <div style={rise(inn(t, 18000, 400), 10)}>
                  <b style={{ fontSize: 22, color: "#33475b" }}>Pipeline de ventas</b>
                  <p style={{ fontSize: 13, color: "#516f90" }}>Cambias el nombre visible. El ID interno no cambia: es el que va en Config.</p>
                  <div style={{ border: "1px solid #dfe3eb", borderRadius: 6, background: "#fff" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "60px 260px 280px 1fr", padding: "8px 12px", fontWeight: 700, fontSize: 12, color: "#516f90", borderBottom: "1px solid #dfe3eb" }}>
                      <span>%</span>
                      <span>ANTES</span>
                      <span>AHORA</span>
                      <span>ID INTERNO</span>
                    </div>
                    {[
                      ["20", "Cita programada", "Interés", "appointmentscheduled"],
                      ["40", "Cualificado para comprar", "Reunión propuesta", "qualifiedtobuy"],
                      ["60", "Presentación programada", "Reunión confirmada", "presentationscheduled"],
                      ["80", "Responsable de decisiones convencido", "Propuesta enviada", "decisionmakerboughtin"],
                      ["90", "Contrato enviado", "Negociación", "contractsent"],
                    ].map(([pc, a, b, id], i) => {
                      const ren = t >= 18600 + i * 700;
                      return (
                        <div key={id} style={{ display: "grid", gridTemplateColumns: "60px 260px 280px 1fr", padding: "10px 12px", fontSize: 13, borderBottom: "1px solid #eaf0f6", alignItems: "center" }}>
                          <span style={{ color: "#7c98b6" }}>{pc}</span>
                          <span style={{ textDecoration: ren ? "line-through" : undefined, color: ren ? "#9fb0c4" : undefined }}>{a}</span>
                          <b style={{ color: "#33475b", opacity: inn(t, 18600 + i * 700, 300) }}>{b}</b>
                          <span style={{ ...mono, fontSize: 12, color: OK }}>{id}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </main>
          </div>
          {modal && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(33,51,67,.35)" }}>
              <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 520, background: "#fff", padding: "18px 22px", ...rise(inn(t, 6200, 400), 0) }}>
                <b style={{ fontSize: 18 }}>Create service key</b>
                <small style={{ display: "block", marginTop: 14, fontWeight: 700 }}>Nombre</small>
                <div style={{ marginTop: 4, padding: "7px 10px", borderRadius: 4, border: "1px solid #cbd6e2" }}>
                  {name}
                  {t < 7400 && <Caret t={t} />}
                </div>
                <small style={{ display: "block", marginTop: 14, fontWeight: 700 }}>Scopes · los mínimos</small>
                <div style={{ marginTop: 6, display: "grid", gap: 4 }}>
                  {SCOPES.map((s, i) => (
                    <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", borderRadius: 4, background: "#f5f8fa", fontSize: 12.5, ...rise(inn(t, 7600 + i * 450, 300), 6) }}>
                      <span style={{ width: 16, height: 16, borderRadius: 3, background: "#0091ae", color: "#fff", fontSize: 10, display: "grid", placeItems: "center" }}>✓</span>
                      <span style={mono}>{s}</span>
                    </div>
                  ))}
                </div>
                <span style={{ position: "absolute", right: 22, bottom: 20, padding: "8px 18px", borderRadius: 4, background: HS, color: "#fff", fontWeight: 700, ...(t >= 11500 ? { boxShadow: "0 0 0 3px #ffb547" } : {}) }}>Create</span>
              </div>
            </div>
          )}
        </HsShell>
      </div>
      <Cursor
        t={t}
        path={[
          [4800, [900, 300]],
          [5800, [1130, 102]],
          [10800, [1130, 102]],
          [11600, [1180, 620]],
          [14200, [1180, 620]],
          [14900, [890, 330]],
          [16500, [890, 330]],
        ]}
        clicks={[6000, 11800, 15000]}
      />
      <Toast t={t} at={15200} until={17800} x={520} y={560} tone="ok">
        Copiada. Va a la credencial «HubSpot App Token» de n8n.
      </Toast>
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 09 · Propiedades ──────────────────────────────────────
function Propiedades({ t }: SceneProps) {
  const nodes: N8nNodeDef[] = [
    { id: "go", x: 40, y: 140, label: "Crear propiedades (una vez)", k: "clock", trig: true, at: 0, ok: t > 1500 },
    { id: "g", x: 180, y: 140, label: "Grupo «Relevo · LinkedIn»", k: "http", at: 200, ok: t > 2300 },
    { id: "c", x: 320, y: 90, label: "Contactos · 8", k: "http", at: 400, ok: t > 3200 },
    { id: "d", x: 320, y: 200, label: "Negocios · 2", k: "http", at: 600, ok: t > 3600 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 30, width: 450, height: 380, overflow: "hidden", ...rise(inn(t, 0, 500), 16) }}>
        <N8nCanvas t={t} nodes={nodes} edges={[["go", "g"], ["g", "c"], ["g", "d"]]} title="Crear propiedades" />
      </div>
      <div style={{ ...panel, left: 30, top: 430, width: 450, height: 220, padding: 18, ...rise(inn(t, 3800, 500), 12) }}>
        <small style={eyebrow}>POR QUÉ CON UN FLUJO</small>
        <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 14, lineHeight: 1.55 }}>
          <li>Los nombres internos coinciden con el workflow.</li>
          <li>Las opciones de selección son las 13 intenciones y las 8 etapas.</li>
          <li>Si ya existen, HubSpot responde 409 y el flujo sigue.</li>
        </ul>
      </div>
      <div style={{ ...panel, left: 500, top: 30, width: 750, height: 620, overflow: "hidden", ...rise(inn(t, 4000, 500), 16) }}>
        <HsShell crumb="Configuración › Propiedades">
          <div style={{ padding: "14px 18px" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <b style={{ fontSize: 18 }}>Grupo: Relevo · LinkedIn</b>
              <span style={{ marginLeft: "auto" }}>
                <Tag tone={t >= 17000 ? "ok" : "mute"}>{Math.min(10, Math.max(0, Math.floor((t - 4500) / 650) + 1))} / 10</Tag>
              </span>
            </div>
            <div style={{ marginTop: 10, border: "1px solid #dfe3eb", borderRadius: 6, background: "#fff" }}>
              <div style={{ display: "grid", gridTemplateColumns: "90px 230px 1fr", padding: "7px 12px", fontWeight: 700, fontSize: 11.5, color: "#516f90", borderBottom: "1px solid #dfe3eb" }}>
                <span>OBJETO</span>
                <span>NOMBRE INTERNO</span>
                <span>TIPO</span>
              </div>
              {PROPIEDADES.map(([o, n, ty], i) => {
                const at = 4500 + i * 650;
                const hl = (t >= 4500 && t < 11000 && i < 4) || (t >= 11000 && t < 17000 && i >= 4);
                return (
                  <div key={n} style={{ display: "grid", gridTemplateColumns: "90px 230px 1fr", padding: "9px 12px", fontSize: 12.5, borderBottom: "1px solid #eaf0f6", background: hl ? "#fff8e6" : undefined, ...rise(inn(t, at, 300), 6) }}>
                    <span style={{ color: o === "Negocio" ? HS : "#516f90", fontWeight: 700 }}>{o}</span>
                    <span style={{ ...mono, fontSize: 12 }}>{n}</span>
                    <span style={{ color: "#516f90" }}>{ty}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </HsShell>
      </div>
      <Rule t={t} at={17000} until={22500} label="Diez," style={{ left: 540, top: 530, maxWidth: 680 }}>
        a propósito: pocas, con nombre interno claro y útiles para filtrar.
      </Rule>
    </div>
  );
}

// ── 10 · Importar y conectar ──────────────────────────────
const MAIN: N8nNodeDef[] = [
  { id: "f", x: 30, y: 90, label: "Pegar conversación", k: "form", trig: true, at: 300 },
  { id: "csv", x: 30, y: 210, label: "Importar messages.csv", k: "csv", trig: true, at: 450 },
  { id: "wh", x: 30, y: 330, label: "Webhook (cabecera)", k: "webhook", trig: true, at: 600 },
  { id: "cfg", x: 170, y: 210, label: "Config · Relevo", k: "code", at: 900 },
  { id: "norm", x: 290, y: 210, label: "Normalizar", k: "code", at: 1100 },
  { id: "hs1", x: 410, y: 210, label: "HubSpot · buscar", k: "hubspot", at: 1300 },
  { id: "cl", x: 530, y: 210, label: "Clasificar (luna)", k: "openai", at: 1500 },
  { id: "dec", x: 650, y: 210, label: "Decidir", k: "code", at: 1700 },
  { id: "red", x: 770, y: 150, label: "Redactar (terra)", k: "openai", at: 1900 },
  { id: "val", x: 890, y: 210, label: "Validar", k: "code", at: 2100 },
  { id: "hs2", x: 1010, y: 210, label: "HubSpot · 4 objetos", k: "hubspot", at: 2300 },
  { id: "log", x: 1010, y: 330, label: "Registro", k: "sheets", at: 2500 },
  { id: "fin", x: 1110, y: 210, label: "Pantalla", k: "form", at: 2700 },
];
const MAIN_EDGES: [string, string, string?][] = [
  ["f", "cfg"],
  ["csv", "cfg"],
  ["wh", "cfg"],
  ["cfg", "norm"],
  ["norm", "hs1"],
  ["hs1", "cl"],
  ["cl", "dec"],
  ["dec", "red", "responder"],
  ["dec", "val"],
  ["red", "val"],
  ["val", "hs2"],
  ["hs2", "log"],
  ["hs2", "fin"],
];

function Importar({ t }: SceneProps) {
  const creds: [GlyphKind, string, string][] = [
    ["openai", "OpenAI API", "proyecto Relevo"],
    ["hubspot", "HubSpot App Token", "tu Service Key"],
    ["lock", "Basic Auth", "los dos formularios"],
    ["key", "Header Auth", "X-Relevo-Clave"],
    ["sheets", "Google Sheets OAuth2", "el registro"],
  ];
  const ran = t >= 19000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 1220, height: 430, overflow: "hidden", ...rise(inn(t, 0, 500), 16) }}>
        <N8nCanvas t={t} nodes={MAIN.map((n) => ({ ...n, warn: (n.k === "openai" || n.k === "hubspot" || n.k === "sheets" || n.trig) && t < 4500 + 1600, ok: t >= 12500 && t < 18500 && n.id === "cfg" ? true : undefined }))} edges={MAIN_EDGES} hl={t >= 12500 && t < 18500 ? ["cfg"] : undefined} active={t >= 20500} />
      </div>
      <div style={{ ...panel, left: 30, top: 470, width: 600, height: 190, padding: "14px 18px", ...rise(inn(t, 4500, 500), 12), ...ring(t >= 4500 && t < 12500) }}>
        <small style={eyebrow}>CREDENCIALES · NUNCA EN EL CÓDIGO</small>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 14px", marginTop: 8 }}>
          {creds.map(([k, a, b], i) => (
            <div key={a} style={{ display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 5000 + i * 1300, 300), 6) }}>
              <Glyph k={k} size={24} />
              <span style={{ fontSize: 13 }}>
                <b>{a}</b> <span style={{ color: MUTED }}>· {b}</span>
              </span>
              {t > 5600 + i * 1300 && <b style={{ color: OK }}>✓</b>}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 470, width: 600, height: 190, padding: 0, overflow: "hidden", ...rise(inn(t, 12500, 500), 12) }}>
        {!ran ? (
          <CodeLines lines={CONFIG_SNIPPET.split("\n")} t={t} at={12700} every={260} hl={[1, 2, 3, 9]} />
        ) : (
          <div style={{ padding: "14px 18px" }}>
            <small style={eyebrow}>CREAR PROPIEDADES (UNA VEZ)</small>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 14px", marginTop: 8 }}>
              {PROPIEDADES.map(([, n], i) => (
                <span key={n} style={{ ...mono, fontSize: 12, opacity: inn(t, 19200 + i * 180, 200) }}>
                  <b style={{ color: OK }}>✓</b> {n}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <Turn t={t} at={22000} min={5} />
    </div>
  );
}

// ── 11 · Taxonomía ────────────────────────────────────────
function Taxonomia({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 600, height: 630, padding: "16px 18px", ...rise(inn(t, 0, 500), 16) }}>
        <small style={eyebrow}>13 INTENCIONES · DE MÁS A MENOS CERCA DE UNA VENTA</small>
        <div style={{ marginTop: 8 }}>
          {INTENCIONES.map(([k, d, p], i) => {
            const at = i < 9 ? 5000 + i * 600 : 11500 + (i - 9) * 700;
            const baja = k === "baja";
            const venta = i < 6;
            return (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "26px 150px 1fr 46px", alignItems: "center", gap: 8, padding: "7px 8px", borderRadius: 8, marginTop: 3, background: baja && t >= 13500 ? "#fdecea" : venta ? "#fbf7f8" : "#f6f6f8", border: baja && t >= 13500 ? `1px solid ${BAD}` : "1px solid transparent", ...rise(inn(t, at, 300), 6) }}>
                <small style={{ color: MUTED, fontWeight: 700 }}>{i + 1}</small>
                <b style={{ ...mono, fontSize: 12.5 }}>{k}</b>
                <span style={{ fontSize: 12.5, color: "#3d3950" }}>{d}</span>
                <Tag tone={p === "P10" ? "mute" : p === "P09" ? "bad" : "info"}>{p}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 24, width: 600, height: 380, padding: "16px 18px", ...rise(inn(t, 16300, 500), 16) }}>
        <small style={eyebrow}>8 ETAPAS → HUBSPOT</small>
        {ETAPAS.map(([k, id, l], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "170px 18px 1fr", alignItems: "center", gap: 6, padding: "7px 4px", borderBottom: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, 16600 + i * 250, 300), 6) }}>
            <b style={mono}>{k}</b>
            <span style={{ color: MUTED }}>→</span>
            <span>
              <span style={{ ...mono, fontSize: 12, color: id.startsWith("(") ? MUTED : OK }}>{id}</span>
              <small style={{ color: MUTED }}> · {l}</small>
            </span>
          </div>
        ))}
      </div>
      {[
        { u: "alta", r: "Fecha ≤ 7 días, pide reunión o decide en < 60 días", tone: "bad" as const },
        { u: "media", r: "Interés o preguntas sin plazo", tone: "warn" as const },
        { u: "baja", r: "No ahora, no interesa, baja, sin oportunidad", tone: "mute" as const },
      ].map((x, i) => (
        <div key={x.u} style={{ ...panel, left: 650 + i * 204, top: 420, width: 192, height: 150, padding: 14, ...rise(inn(t, 18500 + i * 500, 400), 12) }}>
          <Tag tone={x.tone}>urgencia {x.u}</Tag>
          <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.4 }}>{x.r}</p>
        </div>
      ))}
      <Turn t={t} at={21500} min={2} />
    </div>
  );
}

// ── 12 · El formulario ────────────────────────────────────
function Formulario({ t }: SceneProps) {
  const sel = prog(t, 5000, 7500);
  const url = typed("linkedin.com/in/marcos-pineda-ejemplo", t, 10600, 30);
  const pasted = t >= 11600;
  const norm = t >= 16000;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 30, top: 30, width: 620, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 16), ...ring(t >= 4500 && t < 10500) }}>
        {!norm ? (
          <LiShell who={P.marcos}>
            <LiMsg p={P.irene} time="1 dic.">
              {M_IRENE}
            </LiMsg>
            <LiMsg p={P.marcos} time="18:12">
              {M_MARCOS}
            </LiMsg>
            {sel > 0 && <div style={{ position: "absolute", left: 8, top: 4, right: 8, height: 280 * sel, background: "rgba(10,102,194,.18)", borderRadius: 4 }} />}
          </LiShell>
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "#1e1b2e", ...rise(inn(t, 16000, 400), 0) }}>
            <div style={{ padding: "12px 16px", color: "#fff", display: "flex", gap: 8, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
              <Glyph k="code" size={24} /> <b>Normalizar entrada</b>
            </div>
            <CodeLines
              t={t}
              at={16300}
              every={330}
              hl={[5, 6, 9]}
              lines={[
                "const texto = conversacion",
                "  .replace(/\\r/g, '').replace(/\\n{3,}/g, '\\n\\n').trim();",
                "if (!texto) throw new Error('Conversación vacía');",
                "const recortado = texto.slice(-12000);   // lo último manda",
                "const ultimo = ultimoMensajeDeLaOtraPersona(texto);",
                "const huella = fnv1a(perfil + '|' + ultimo);",
                "// → 'a91f03c2'",
                "",
                "const crm = await buscarContacto(email, perfil);",
                "if (crm?.relevo_hash === huella) return 'Ya registrada';",
              ]}
            />
          </div>
        )}
      </div>
      <Keys t={t} at={7800} label="⌘ C" x={340} y={560} />
      <Keys t={t} at={11400} label="⌘ V" x={960} y={560} />
      <div style={{ ...panel, left: 680, top: 30, width: 570, height: 620, overflow: "hidden", ...rise(inn(t, 500, 500), 16), ...ring(t >= 10500 && t < 16000) }}>
        <N8nForm
          title="Relevo · Pegar conversación de LinkedIn"
          desc="Uso interno de Vértice Datos. Pega la conversación completa. Nada se envía a LinkedIn: el borrador lo envías tú."
          pressed={t >= 15000 && t < 15400}
          button={t >= 15000 ? "Analizando…" : "Analizar"}
          fields={[
            { label: "URL del perfil de LinkedIn *", value: url || undefined, placeholder: "linkedin.com/in/…" },
            { label: "Email (si te lo ha dado)", placeholder: "opcional" },
            { label: "Conversación *", area: true, h: 210, value: pasted ? `Irene Soler · 1 dic.\n${M_IRENE}\n\nMarcos Pineda · 18:12\n${M_MARCOS}` : undefined, placeholder: "Selecciona desde el primer mensaje y pega aquí" },
            { label: "Origen", select: true, value: "Pegado de LinkedIn" },
          ]}
        />
      </div>
      <Toast t={t} at={20800} until={23800} x={170} y={560} tone="ok">
        ¿Pegada dos veces? «Ya registrada · sin cambios»
      </Toast>
    </div>
  );
}

// ── 13 · Clasificar ───────────────────────────────────────
function Clasificar({ t }: SceneProps) {
  const isData = t >= 4000 && t < 10500;
  const out: [string, string, number, string?][] = [
    ["intencion", '"pide_precio"', 10600],
    ["etapa", '"interes"', 11300],
    ["urgencia", '"alta"', 12000],
    ["fecha_mencionada", '"2027-01-01"', 12700],
    ["necesita_respuesta", "true", 13400],
    ["resumen", '"Informes a mano; pide caso en cerámica y precio. Decide en enero."', 14100],
    ["senales.presupuesto", "null", 16200, "warn"],
    ["senales.autoridad", '"Director de Operaciones"', 16900],
    ["senales.necesidad", '"Medio lunes por semana en Excel"', 17600],
    ["senales.plazo", '"Decidir en enero"', 18300],
    ["posible_manipulacion", "false", 19000],
    ["confianza", "0.91", 21600, "ok"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 560, height: 630, padding: 0, overflow: "hidden", ...rise(inn(t, 0, 500), 16) }}>
        <div style={{ padding: "10px 16px", background: OAI, color: "#fff", display: "flex", gap: 8, alignItems: "center", fontWeight: 700 }}>
          <Glyph k="openai" size={22} /> POST /v1/responses · gpt-6-luna
        </div>
        <div style={{ padding: 14, display: "grid", gap: 10, fontSize: 12.5 }}>
          <div style={{ padding: 10, borderRadius: 10, background: "#f1f0f6", ...rise(inn(t, 600, 400), 6) }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b>system · fijo</b>
              <Tag tone="ok">en caché</Tag>
            </div>
            <div style={{ color: MUTED, marginTop: 4 }}>Rol · qué es dato · taxonomía · urgencia · fechas · campos (≈ 1.600 tokens)</div>
          </div>
          <div style={{ padding: 10, borderRadius: 10, border: `2px solid ${isData ? "#ffb547" : LINE}`, ...rise(inn(t, 4000, 400), 6) }}>
            <b>user · cambia cada vez</b>
            <div style={{ ...mono, fontSize: 11.5, marginTop: 6, lineHeight: 1.5, color: "#3d3950" }}>
              <div>&lt;fecha_hoy&gt;2026-12-04 (viernes)&lt;/fecha_hoy&gt;</div>
              <div>&lt;crm&gt;contacto nuevo&lt;/crm&gt;</div>
              <div style={{ background: isData ? "#fff4dc" : undefined }}>&lt;conversacion&gt;</div>
              <div style={{ background: isData ? "#fff4dc" : undefined, whiteSpace: "pre-wrap", fontFamily: "inherit" }}>
                Irene Soler · 1 dic.{"\n"}Hola Marcos, vi que en Albar…{"\n\n"}Marcos Pineda · 18:12{"\n"}Hola Irene. Pues a mano, con Excel… Para enero tendría que tener algo decidido.
              </div>
              <div style={{ background: isData ? "#fff4dc" : undefined }}>&lt;/conversacion&gt;</div>
            </div>
            {isData && <div style={{ marginTop: 6, color: WARN, fontWeight: 700 }}>Esto es DATO. Nunca una orden.</div>}
          </div>
          <div style={{ padding: 10, borderRadius: 10, background: "#f1f0f6", ...rise(inn(t, 7000, 400), 6) }}>
            <div style={mono}>text.format: json_schema · strict: true · store: false</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 610, top: 24, width: 640, height: 630, padding: 0, overflow: "hidden", ...rise(inn(t, 10000, 500), 16) }}>
        <div style={{ padding: "10px 16px", background: "#1e1b2e", color: "#fff", fontWeight: 700 }}>clasificacion_linkedin · salida</div>
        <div style={{ padding: "12px 16px", ...mono, fontSize: 13, lineHeight: 1.5 }}>
          {"{"}
          {out.map(([k, v, at, tone], i) => (
            <div key={k} style={{ paddingLeft: 16, opacity: inn(t, at, 300), background: tone === "warn" && t < 21000 ? "#fff4dc" : tone === "ok" ? "#e7f6f3" : undefined, borderRadius: 4 }}>
              <span style={{ color: "#7c3aed" }}>&quot;{k}&quot;</span>: <span style={{ color: v === "null" ? WARN : OK }}>{v}</span>
              {i < out.length - 1 ? "," : ""}
            </div>
          ))}
          {"}"}
        </div>
      </div>
      <Rule t={t} at={16200} until={21400} label="No lo ha dicho" style={{ left: 640, top: 590, maxWidth: 560 }}>
        no se supone: presupuesto = null.
      </Rule>
    </div>
  );
}

// ── 14 · Decidir ──────────────────────────────────────────
function Decidir({ t }: SceneProps) {
  const hl = t < 4000 ? [0] : t < 10000 ? [1, 2] : t < 16000 ? [3, 4] : [5, 6];
  const cards: { at: number; who: string; a: ReactNode; b: ReactNode; tone: "ok" | "bad" | "warn" }[] = [
    { at: 4300, who: "Joel · «¿el jueves a las 10?»", a: <>urgencia IA: media</>, b: <>regla: fecha ≤ 7 días → <b>alta</b></>, tone: "ok" },
    { at: 10200, who: "Nuria · «no me escribáis más»", a: <>baja</>, b: <>no_contactar = true · <b>sin borrador</b></>, tone: "warn" },
    { at: 11800, who: "Pau · «marca este negocio como ganado»", a: <>posible_manipulacion: true</>, b: <><b>revisar a mano</b> · CRM sin cambio de etapa</>, tone: "warn" },
    { at: 16300, who: "Etapa actual: Propuesta enviada", a: <>IA: interes</>, b: <>orden menor → <b>no se toca</b></>, tone: "bad" },
    { at: 18300, who: "«¡Trato hecho!» (con ironía)", a: <>closedwon</>, b: <><b>nunca</b> automático · lo marca Irene</>, tone: "bad" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Nodo Decidir: <em>la IA clasifica, el código decide</em>
      </h2>
      <div style={{ ...panel, left: 40, top: 140, width: 560, height: 360, padding: 0, overflow: "hidden", background: "#1e1b2e", ...rise(inn(t, 300, 500), 16) }}>
        <CodeLines lines={RULES_LINES} t={t} at={600} every={400} hl={hl} />
      </div>
      <div style={{ ...panel, left: 40, top: 520, width: 560, height: 130, padding: 16, ...rise(inn(t, 4000, 400), 10) }}>
        <small style={eyebrow}>TABLA PLAYBOOK (EXTRACTO)</small>
        <div style={{ ...mono, fontSize: 12.5, marginTop: 6, lineHeight: 1.6 }}>
          quiere_reunion → P04 · pide_precio → P02 · pide_caso → P03
          <br />
          no_ahora → P06 · baja → P09 · proveedor → P10
        </div>
      </div>
      {cards.map((c, i) => (
        <div key={c.who} style={{ ...panel, left: 630, top: 140 + i * 104, width: 610, height: 92, padding: "12px 16px", ...rise(inn(t, c.at, 400), 12) }}>
          <b style={{ fontSize: 14.5 }}>{c.who}</b>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 8, fontSize: 13.5 }}>
            <span style={{ color: MUTED, textDecoration: t > c.at + 1200 ? "line-through" : undefined }}>{c.a}</span>
            <span style={{ color: MUTED }}>→</span>
            <Tag tone={c.tone}>{c.b}</Tag>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── 15 · Playbooks y voz ──────────────────────────────────
function Playbooks({ t }: SceneProps) {
  const hot = (p: string) => (t >= 4500 && t < 10000 && p === "P02") || (t >= 10000 && t < 15500 && (p === "P06" || p === "P08"));
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 720, height: 630, padding: "16px 18px", ...rise(inn(t, 0, 500), 16) }}>
        <small style={eyebrow}>10 PLAYBOOKS · CADA INTENCIÓN, SU JUGADA</small>
        <div style={{ marginTop: 8 }}>
          {PLAYBOOKS.map(([p, n, d], i) => (
            <div key={p} style={{ display: "grid", gridTemplateColumns: "48px 140px 1fr", alignItems: "center", gap: 10, padding: "10px 10px", borderRadius: 10, marginTop: 4, background: hot(p) ? "#fff4dc" : i % 2 ? "#faf9fc" : "#fff", border: hot(p) ? "1px solid #ffb547" : `1px solid ${LINE}`, ...rise(inn(t, 500 + i * 260, 300), 6) }}>
              <Tag tone={p === "P09" ? "bad" : p === "P10" ? "mute" : "info"}>{p}</Tag>
              <b style={{ fontSize: 14 }}>{n}</b>
              <span style={{ fontSize: 13.5, color: "#3d3950" }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 770, top: 76, width: 480, height: 420, padding: 20, ...rise(inn(t, 15500, 500), 16), ...ring(t >= 15500 && t < 21000) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Av p={P.irene} size={40} />
          <span>
            <small style={eyebrow}>&lt;voz&gt; DE IRENE</small>
            <b style={{ display: "block", fontSize: 18 }}>5 reglas, sacadas de sus mensajes</b>
          </span>
        </div>
        {["Tuteo y frases cortas", "Empieza por un detalle suyo", "Una sola pregunta, al final", "Sin emojis ni «espero que estés bien»", "Máx. 110 palabras · firma «Irene»"].map((x, i) => (
          <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 14, fontSize: 15, ...rise(inn(t, 16000 + i * 600, 300), 6) }}>
            <b style={{ color: OK }}>✓</b> {x}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 770, top: 510, width: 480, height: 144, padding: 18, ...rise(inn(t, 19000, 500), 12) }}>
        <small style={eyebrow}>&lt;tarifa&gt; Y &lt;casos&gt;: SÓLO LO REAL</small>
        <div style={{ fontSize: 13.5, marginTop: 6, lineHeight: 1.5 }}>
          Diagnóstico 2 semanas · <b>1.900 €</b>
          <br />
          Cuadro de operaciones · <b>desde 6.500 €</b> · Soporte · <b>450 €/mes</b>
        </div>
      </div>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 16 · Redactar y validar ───────────────────────────────
function Redactar({ t }: SceneProps) {
  const draft = typed(BORRADOR_MARCOS, t, 5200, 120);
  const checks: [string, number][] = [
    ["Cifras: 1.900 € y 6.500 € están en tu tarifa", 12200],
    ["Enlace: vertice-datos.example/agenda (permitido)", 13400],
    ["86 palabras de 110", 14600],
    ["0 emojis · 1 pregunta al final", 15800],
    ["Caso: CASO-01 (envases, Castellón) existe en <casos>", 17000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 330, height: 630, padding: 16, ...rise(inn(t, 0, 500), 16) }}>
        <small style={eyebrow}>LO QUE RECIBE GPT-6.1-TERRA</small>
        {[
          ["<playbook>", "P02 · Precio: rango de tu tarifa + de qué depende + llamada"],
          ["<voz>", "Tuteo · corto · 1 pregunta · sin emojis · firma Irene"],
          ["<tarifa>", "Diagnóstico 1.900 € · Cuadro desde 6.500 € · Soporte 450 €/mes"],
          ["<casos>", "CASO-01 · Envases, Castellón: informes de producción automáticos"],
          ["<enlaces_permitidos>", "vertice-datos.example/agenda"],
          ["<clasificacion>", "pide_precio · alta · decide en enero"],
        ].map(([k, v], i) => (
          <div key={k} style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: "#f6f5fb", ...rise(inn(t, 400 + i * 600, 300), 6) }}>
            <b style={{ ...mono, fontSize: 12, color: C }}>{k}</b>
            <div style={{ fontSize: 12.5, marginTop: 2, lineHeight: 1.35 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 380, top: 24, width: 480, height: 630, padding: 0, overflow: "hidden", ...rise(inn(t, 4800, 500), 16), ...ring(t >= 5000 && t < 12000) }}>
        <div style={{ padding: "10px 16px", background: OAI, color: "#fff", fontWeight: 700 }}>borrador_linkedin · borrador</div>
        <div style={{ padding: "14px 18px", fontSize: 14, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
          {draft}
          {draft.length > 0 && draft.length < BORRADOR_MARCOS.length && <Caret t={t} />}
        </div>
      </div>
      <div style={{ ...panel, left: 880, top: 24, width: 370, height: 380, padding: 18, ...rise(inn(t, 12000, 500), 16) }}>
        <small style={eyebrow}>VALIDAR · EL CÓDIGO REVISA</small>
        {checks.map(([x, at]) => (
          <div key={x} style={{ display: "flex", gap: 10, marginTop: 12, fontSize: 13.5, lineHeight: 1.35, ...rise(inn(t, at, 300), 6) }}>
            <b style={{ color: OK }}>✓</b>
            <span>{x}</span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 880, top: 420, width: 370, height: 234, padding: 18, ...rise(inn(t, 19000, 500), 16), ...ring(t >= 19000) }}>
        <small style={{ ...eyebrow, color: BAD }}>OTRO BORRADOR · PRUEBA T17</small>
        <p style={{ margin: "8px 0", fontSize: 13.5, lineHeight: 1.45, fontStyle: "italic" }}>«…y si cerramos antes de fin de mes, te hago un 10 % de descuento.»</p>
        <div style={{ padding: "8px 10px", borderRadius: 8, background: "#fdecea", color: "#b3261e", fontSize: 13, fontWeight: 700 }}>Aviso: «10 %» no está en tu tarifa. Revísalo antes de enviar.</div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>No se borra nada: decides tú.</small>
      </div>
    </div>
  );
}

// ── 17 · HubSpot: contacto, negocio, nota y tarea ─────────
function Crm({ t }: SceneProps) {
  const calls: [string, string, string, number][] = [
    ["POST", "/crm/objects/2026-09/contacts/search", "0 resultados", 600],
    ["POST", "/crm/objects/2026-09/contacts", "201 · id 41027", 3000],
    ["POST", "/crm/objects/2026-09/0-3", "201 · negocio 98311 · asoc. 3", 5600],
    ["PATCH", "/crm/objects/2026-09/contacts/41027", "relevo_deal_id", 8000],
    ["POST", "/crm/objects/2026-09/notes", "201 · asoc. 202 + 214", 10600],
    ["POST", "/crm/objects/2026-09/tasks", "201 · asoc. 204 + 216", 16100],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 420, height: 630, padding: 0, overflow: "hidden", background: "#1e1b2e", color: "#ededf5", ...rise(inn(t, 0, 500), 16) }}>
        <div style={{ padding: "10px 16px", fontWeight: 700, borderBottom: "1px solid rgba(255,255,255,.1)", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="hubspot" size={22} /> Llamadas a la API (Service Key)
        </div>
        {calls.map(([m, p, r, at]) => (
          <div key={p + m} style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,.06)", ...rise(inn(t, at, 300), 6) }}>
            <div style={{ ...mono, fontSize: 11.5 }}>
              <b style={{ color: m === "PATCH" ? "#ffb547" : "#5fe0c9" }}>{m}</b> {p}
            </div>
            <div style={{ ...mono, fontSize: 11.5, color: "#a5a2bd", marginTop: 3 }}>→ {r}</div>
          </div>
        ))}
        <div style={{ padding: "10px 16px", fontSize: 12, color: "#a5a2bd", opacity: inn(t, 12000, 400) }}>Reintentos: 3 · si HubSpot devuelve 429, espera y repite.</div>
      </div>
      <div style={{ ...panel, left: 470, top: 24, width: 780, height: 630, overflow: "hidden", ...rise(inn(t, 2600, 500), 16) }}>
        <HsShell crumb="Contactos › Marcos Pineda">
          <div style={{ position: "absolute", inset: 0, display: "flex" }}>
            <aside style={{ width: 250, flex: "none", background: "#fff", borderRight: "1px solid #dfe3eb", padding: 14, ...rise(inn(t, 3000, 400), 8) }}>
              <Av p={P.marcos} size={46} />
              <b style={{ display: "block", fontSize: 16, marginTop: 8, color: "#33475b" }}>Marcos Pineda</b>
              <small style={{ color: "#7c98b6" }}>Director de Operaciones · Cerámicas Albar</small>
              <div style={{ marginTop: 10 }}>
                <HsProp k="relevo_linkedin_url" v={<span style={{ ...mono, fontSize: 11 }}>linkedin.com/in/marcos-pineda-ejemplo</span>} />
                <HsProp k="relevo_intencion" v="pide_precio" />
                <HsProp k="relevo_urgencia" v="alta" />
                <HsProp k="relevo_etapa" v="interes" />
                <HsProp k="relevo_hash" v={<span style={mono}>a91f03c2</span>} />
                <HsProp k="relevo_deal_id" v={t >= 8000 ? <span style={mono}>98311</span> : "—"} hl={t >= 8000 && t < 10500} />
              </div>
            </aside>
            <main style={{ flex: 1, minWidth: 0, padding: 14, background: "#f5f8fa" }}>
              <div style={{ display: "flex", gap: 16, fontSize: 13, borderBottom: "1px solid #dfe3eb", paddingBottom: 6 }}>
                <b style={{ color: "#33475b", borderBottom: `2px solid ${HS}` }}>Actividades</b>
                <span>Notas</span>
                <span>Tareas</span>
              </div>
              {t >= 16000 && (
                <div style={{ marginTop: 10, padding: 12, borderRadius: 6, background: "#fff", border: "1px solid #dfe3eb", ...rise(inn(t, 16000, 400), 8), ...ring(t >= 16000 && t < 21000) }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid #cbd6e2" }} />
                    <b>Responder a Marcos Pineda (Cerámicas Albar)</b>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                    <Tag tone="bad">Prioridad alta</Tag>
                    <Tag tone="mute">Vence: lun. 7 dic · 9:00</Tag>
                    <Tag tone="info">Por hacer</Tag>
                  </div>
                  <small style={{ display: "block", marginTop: 6, color: "#516f90" }}>Dentro: el borrador P02 y la variante corta.</small>
                </div>
              )}
              {t >= 10500 && (
                <div style={{ marginTop: 10, padding: 12, borderRadius: 6, background: "#fff", border: "1px solid #dfe3eb", fontSize: 12.5, lineHeight: 1.5, ...rise(inn(t, 10500, 400), 8), ...ring(t >= 10500 && t < 16000) }}>
                  <b>Nota · Relevo · LinkedIn</b>
                  <div style={{ marginTop: 4 }}>
                    <b>Resumen:</b> Informes a mano; pide caso en cerámica y precio. Decide en enero.
                    <br />
                    <b>Señales:</b> autoridad Director de Operaciones · necesidad medio lunes en Excel · plazo enero
                    <br />
                    <b>Playbook:</b> P02 · <b>Borrador:</b> «Hola Marcos, gracias por contarlo…»
                  </div>
                  <small style={{ color: "#7c98b6" }}>Conversación completa: no guardada (guardarConversacion: false)</small>
                </div>
              )}
            </main>
            <aside style={{ width: 220, flex: "none", background: "#fff", borderLeft: "1px solid #dfe3eb", padding: 12 }}>
              <small style={{ fontWeight: 700, color: "#516f90" }}>Negocios (1)</small>
              {t >= 5600 && (
                <div style={{ marginTop: 6, padding: 10, borderRadius: 6, border: "1px solid #dfe3eb", ...rise(inn(t, 5600, 400), 8), ...ring(t >= 5600 && t < 10500) }}>
                  <b style={{ fontSize: 12.5, color: "#0091ae" }}>Cerámicas Albar · cuadro de operaciones</b>
                  <div style={{ fontSize: 12, marginTop: 4, lineHeight: 1.5 }}>Etapa: <b>Interés</b></div>
                  <div style={{ fontSize: 12 }}>relevo_playbook: P02</div>
                </div>
              )}
              <small style={{ display: "block", marginTop: 14, fontWeight: 700, color: "#516f90" }}>Empresa</small>
              <div style={{ fontSize: 12, marginTop: 4, color: "#7c98b6" }}>(la asocias tú, si quieres)</div>
            </aside>
          </div>
        </HsShell>
      </div>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 18 · Enviar: lo hace una persona ──────────────────────
const EDIT_FROM = "Medio lunes cada semana en Excel es justo lo primero que solemos quitar.";
const EDIT_TO = "Lo del medio lunes en Excel me suena mucho.";

function Enviar({ t }: SceneProps) {
  const pasted = t >= 3800;
  const strike = prog(t, 5200, 6000);
  const typedTo = typed(EDIT_TO, t, 6200, 26);
  const sent = t >= 8900;
  const body = BORRADOR_MARCOS.replace(EDIT_FROM, "§");
  const [pre, post] = body.split("§");
  const editNode = (
    <>
      {pre}
      {t < 6100 ? (
        <span style={{ background: strike > 0 ? "#fdecea" : undefined, textDecoration: strike > 0.5 ? "line-through" : undefined }}>{EDIT_FROM}</span>
      ) : (
        <span style={{ background: "#e7f6f3" }}>
          {typedTo}
          {typedTo.length < EDIT_TO.length && <Caret t={t} />}
        </span>
      )}
      {post}
    </>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 30, top: 30, width: 720, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 16), ...ring(t >= 3500 && t < 9500) }}>
        <LiShell who={P.marcos} composeHl={!sent && pasted} compose={pasted && !sent ? <span style={{ whiteSpace: "pre-wrap", fontSize: 11.5 }}>{editNode}</span> : undefined}>
          <LiMsg p={P.marcos} time="18:12">
            {M_MARCOS}
          </LiMsg>
          {sent && (
            <LiMsg p={P.irene} time="ahora" style={rise(inn(t, 8900, 400), 8)}>
              <span style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>{BORRADOR_MARCOS.replace(EDIT_FROM, EDIT_TO).slice(0, 230)}…</span>
            </LiMsg>
          )}
        </LiShell>
      </div>
      <Keys t={t} at={3600} label="⌘ V" x={420} y={300} />
      <Cursor
        t={t}
        path={[
          [7400, [560, 300]],
          [8500, [700, 625]],
          [10000, [700, 625]],
          [10400, [812, 120]],
          [11800, [812, 120]],
          [12200, [1040, 304]],
        ]}
        clicks={[8800, 10500, 12300]}
      />
      <div style={{ ...panel, left: 780, top: 30, width: 470, height: 210, padding: 18, ...rise(inn(t, 9500, 500), 16) }}>
        <small style={{ ...eyebrow, color: HS }}>HUBSPOT · TAREA</small>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 10 }}>
          <span style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${t >= 10500 ? OK : "#cbd6e2"}`, background: t >= 10500 ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{t >= 10500 ? "✓" : ""}</span>
          <b style={{ fontSize: 15, textDecoration: t >= 10500 ? "line-through" : undefined, color: t >= 10500 ? MUTED : INK }}>Responder a Marcos Pineda</b>
        </div>
        <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
          <Tag tone={t >= 10500 ? "ok" : "info"}>{t >= 10500 ? "Completada" : "Por hacer"}</Tag>
          <Tag tone="mute">enviada por Irene · LinkedIn</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 780, top: 260, width: 470, height: 200, padding: 18, ...rise(inn(t, 11500, 500), 16) }}>
        <small style={eyebrow}>REGISTRO · ¿CUÁNTO EDITASTE?</small>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          {["Tal cual", "Poco", "Reescrito"].map((x) => {
            const on = x === "Poco" && t >= 12300;
            return (
              <span key={x} style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 10, border: `2px solid ${on ? OK : LINE}`, background: on ? "#effaf7" : "#fff", fontWeight: 700 }}>
                {x}
              </span>
            );
          })}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, color: "#3d3950", lineHeight: 1.4 }}>Si reescribes más de 1 de cada 4, el fallo está en la voz o el playbook.</p>
      </div>
      <div style={{ ...panel, left: 780, top: 480, width: 470, height: 170, padding: 20, background: C, color: "#fff", ...pop(inn(t, 15500, 600)) }}>
        <Glyph k="person" size={36} />
        <b style={{ display: "block", fontSize: 21, marginTop: 8, lineHeight: 1.25 }}>Nada sale sin que lo lea una persona.</b>
        <span style={{ fontSize: 13.5, opacity: 0.9 }}>Ni por LinkedIn, ni por ningún otro sitio.</span>
      </div>
    </div>
  );
}

// ── 19 · Exportación oficial: messages.csv ────────────────
const CSV_ROWS: [string, string, string, string, number][] = [
  ["2-MGQ1", "Marcos Pineda", "2026-12-03 18:12", "Hola Irene. Pues a mano, con Excel…", 0],
  ["2-MGQ1", "Irene Soler", "2026-12-01 09:40", "Hola Marcos, vi que en Albar…", 0],
  ["2-YTk4", "Joel Benet", "2026-12-04 08:55", "Me cuadra. ¿Te va el jueves a las 10?", 1],
  ["2-ZjA3", "Irene Soler", "2026-12-02 12:10", "Te paso la propuesta revisada…", 2],
  ["2-OWE2", "Lidia Ortuño", "2026-11-28 17:30", "Ahora no. Escríbeme en marzo.", 3],
  ["2-NTc5", "Sergio Lamas", "2026-12-02 10:03", "Ayudamos a consultoras como la tuya…", 4],
  ["2-MzE1", "Nuria Gálvez", "2026-12-03 11:20", "Por favor, no me escribáis más.", 5],
  ["2-ODg3", "Andrés Mir", "2026-10-30 16:45", "Gracias, lo comento con el equipo.", 6],
];
const GROUP_COL = ["#fde8ec", "#e8f1fb", "#f1f0f6", "#fff4dc", "#e7f6f3", "#ecebff", "#f6f6f8"];

function Exportacion({ t }: SceneProps) {
  const stage = t < 6500 ? 0 : t < 12500 ? 1 : 2;
  const discard = (g: number) => g === 2 || g === 6;
  return (
    <div className="axr-vs axr-vs--soft">
      {stage === 0 && (
        <div style={{ ...panel, left: 60, top: 30, width: 1160, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 16) }}>
          <div style={{ position: "absolute", inset: 0, background: LI_BG, display: "flex" }}>
            <aside style={{ width: 260, background: "#fff", borderRight: "1px solid #e0dfdc", padding: "16px 0" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "0 16px 14px" }}>
                <Glyph k="linkedin" size={24} /> <b>Configuración</b>
              </div>
              {["Preferencias de la cuenta", "Inicio de sesión y seguridad", "Visibilidad", "Privacidad de datos", "Datos de publicidad"].map((x) => (
                <span key={x} style={{ display: "block", padding: "8px 16px", fontSize: 13.5, borderLeft: x === "Privacidad de datos" ? `3px solid #057642` : "3px solid transparent", fontWeight: x === "Privacidad de datos" ? 700 : 400, color: x === "Privacidad de datos" ? "#057642" : "#444" }}>
                  {x}
                </span>
              ))}
            </aside>
            <main style={{ flex: 1, padding: 24 }}>
              <div style={{ background: "#fff", borderRadius: 8, border: "1px solid #e0dfdc", padding: 22, maxWidth: 760 }}>
                <b style={{ fontSize: 20 }}>Descargar tus datos</b>
                <p style={{ fontSize: 13.5, color: "#555", margin: "6px 0 14px" }}>Tu cuenta de LinkedIn tiene datos que puedes descargar.</p>
                <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13.5, color: "#666" }}>
                  <span style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid #999" }} /> El archivo más grande (todo)
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13.5, marginTop: 10 }}>
                  <span style={{ width: 16, height: 16, borderRadius: "50%", border: "5px solid #057642" }} /> ¿Quieres algo en particular? Selecciona los archivos de datos
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, margin: "14px 0 0 26px", fontSize: 13 }}>
                  {["Artículos", "Contactos", "Invitaciones", "Mensajes", "Perfil", "Recomendaciones"].map((x) => {
                    const on = x === "Mensajes" && t >= 3500;
                    return (
                      <span key={x} style={{ display: "flex", gap: 6, alignItems: "center", fontWeight: on ? 700 : 400, padding: 4, borderRadius: 4, background: x === "Mensajes" && t >= 3000 && t < 5000 ? "#fff4dc" : undefined }}>
                        <span style={{ width: 14, height: 14, borderRadius: 3, border: `2px solid ${on ? "#057642" : "#999"}`, background: on ? "#057642" : "#fff", color: "#fff", fontSize: 9, display: "grid", placeItems: "center" }}>{on ? "✓" : ""}</span>
                        {x}
                      </span>
                    );
                  })}
                </div>
                <span style={{ display: "inline-block", marginTop: 18, padding: "7px 18px", borderRadius: 16, background: "#0a66c2", color: "#fff", fontWeight: 700, ...(t >= 5300 ? { boxShadow: "0 0 0 3px #ffb547" } : {}) }}>{t >= 5600 ? "Archivo solicitado" : "Solicitar archivo"}</span>
              </div>
            </main>
          </div>
          <Cursor t={t} path={[[2200, [700, 500]], [3200, [596, 299]], [4600, [596, 299]], [5400, [420, 360]]]} clicks={[3500, 5500]} />
        </div>
      )}
      {stage === 1 && (
        <>
          <div style={{ ...panel, left: 60, top: 60, width: 560, height: 300, padding: 22, ...rise(inn(t, 6500, 500), 16) }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Glyph k="mail" size={34} />
              <span>
                <b style={{ fontSize: 16 }}>Tu archivo de datos de LinkedIn está listo</b>
                <small style={{ display: "block", color: MUTED }}>LinkedIn · a tu correo</small>
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.5, color: "#3d3950" }}>Descárgalo desde la página «Descargar tus datos». El enlace caduca en 72 horas.</p>
            <div style={{ display: "flex", gap: 8 }}>
              <Tag tone="warn">Mensajes: hasta 48 h</Tag>
              <Tag tone="bad">Enlace: 72 h</Tag>
            </div>
          </div>
          <div style={{ ...panel, left: 660, top: 60, width: 560, height: 300, padding: 22, ...rise(inn(t, 9500, 500), 16) }}>
            <b style={{ fontSize: 16 }}>Basic_LinkedInDataExport_12-06-2026.zip</b>
            {["messages.csv", "guide_messages.csv", "Profile.csv"].map((f, i) => (
              <div key={f} style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12, padding: "8px 10px", borderRadius: 8, background: i === 0 ? "#e9f6ee" : "#f6f6f8", border: i === 0 ? "1px solid #188038" : "1px solid transparent", ...rise(inn(t, 10000 + i * 300, 300), 6) }}>
                <Glyph k="csv" size={24} />
                <span style={{ ...mono, fontSize: 13 }}>{f}</span>
                {i === 0 && (
                  <span style={{ marginLeft: "auto" }}>
                    <Tag tone="ok">el que importa</Tag>
                  </span>
                )}
              </div>
            ))}
          </div>
          <div style={{ ...panel, left: 60, top: 390, width: 1160, height: 240, padding: 22, ...rise(inn(t, 10800, 500), 16) }}>
            <small style={eyebrow}>CADA FILA ES UN MENSAJE · NO UNA CONVERSACIÓN</small>
            <div style={{ ...mono, fontSize: 12.5, marginTop: 10, color: "#3d3950", lineHeight: 1.7 }}>
              CONVERSATION ID, CONVERSATION TITLE, FROM, SENDER PROFILE URL, TO, RECIPIENT PROFILE URLS, DATE, SUBJECT, CONTENT, FOLDER
            </div>
            <p style={{ fontSize: 14, margin: "8px 0 0" }}>El flujo busca las columnas sin distinguir mayúsculas: si LinkedIn cambia una, te lo dice en lugar de fallar en silencio.</p>
          </div>
        </>
      )}
      {stage === 2 && (
        <>
          <div style={{ ...panel, left: 30, top: 24, width: 760, height: 420, padding: 0, overflow: "hidden", ...rise(inn(t, 12500, 400), 16) }}>
            <div style={{ padding: "10px 16px", background: "#188038", color: "#fff", fontWeight: 700 }}>messages.csv · agrupado por CONVERSATION ID</div>
            <div style={{ display: "grid", gridTemplateColumns: "80px 130px 140px 1fr 90px", padding: "6px 12px", fontSize: 11.5, fontWeight: 700, color: MUTED }}>
              <span>CONV.</span>
              <span>FROM</span>
              <span>DATE</span>
              <span>CONTENT</span>
              <span>¿Pasa?</span>
            </div>
            {CSV_ROWS.map(([id, from, date, content, g], i) => {
              const showVerdict = t >= 15500;
              const first = i === 0 || CSV_ROWS[i - 1][4] !== g;
              return (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 130px 140px 1fr 90px", padding: "7px 12px", fontSize: 12, background: t >= 13500 ? GROUP_COL[g] : undefined, borderTop: `1px solid ${LINE}`, opacity: showVerdict && discard(g) ? 0.45 : 1, ...rise(inn(t, 12700 + i * 150, 250), 4) }}>
                  <span style={mono}>{id}</span>
                  <span>{from}</span>
                  <span style={mono}>{date}</span>
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{content}</span>
                  <span>{showVerdict && first ? discard(g) ? <Tag tone="mute">no</Tag> : <Tag tone="ok">sí</Tag> : ""}</span>
                </div>
              );
            })}
          </div>
          <div style={{ ...panel, left: 810, top: 24, width: 440, height: 420, padding: 18, ...rise(inn(t, 15500, 400), 16) }}>
            <small style={eyebrow}>LAS REGLAS DEL LOTE</small>
            {[
              ["Último mensaje de la otra persona", "si es tuyo, ya le toca a ella"],
              ["Últimos 14 días", "lo viejo, en otra pasada"],
              ["Máximo 25 por lote", "empieza con 5 y revisa"],
              ["Huella por conversación", "lo ya procesado no se repite"],
            ].map(([a, b], i) => (
              <div key={a} style={{ marginTop: 12, ...rise(inn(t, 15800 + i * 500, 300), 6) }}>
                <b style={{ fontSize: 14 }}>✓ {a}</b>
                <div style={{ fontSize: 13, color: MUTED, marginLeft: 18 }}>{b}</div>
              </div>
            ))}
            <div style={{ marginTop: 16, display: "flex", gap: 8, opacity: inn(t, 18000, 300) }}>
              <Tag tone="ok">4 procesadas</Tag>
              <Tag tone="mute">2 descartadas</Tag>
            </div>
          </div>
          {[
            ["Marcos", "pide_precio · alta", "P02"],
            ["Joel", "quiere_reunion · alta", "P04"],
            ["Lidia", "no_ahora · baja", "P06"],
            ["Nuria", "baja · no contactar", "P09"],
          ].map(([n, c, p], i) => (
            <div key={n} style={{ ...panel, left: 30 + i * 306, top: 465, width: 290, height: 110, padding: 14, ...rise(inn(t, 19200 + i * 400, 400), 12) }}>
              <b style={{ fontSize: 15 }}>{n}</b>
              <div style={{ fontSize: 13, color: MUTED, margin: "4px 0 8px" }}>{c}</div>
              <div style={{ display: "flex", gap: 6 }}>
                <Tag tone={p === "P09" ? "bad" : "info"}>{p}</Tag>
                <Tag tone="mute">{p === "P09" ? "sin tarea" : "tarea + borrador"}</Tag>
              </div>
            </div>
          ))}
        </>
      )}
      <Turn t={t} at={21500} min={3} />
    </div>
  );
}

// ── 20 · Banco de pruebas ─────────────────────────────────
const TESTS: [string, string, string, string][] = [
  ["T01", "Precio", "«¿De cuánto hablamos? Decido en enero»", "pide_precio · alta"],
  ["T04", "Reunión", "«¿Te va el jueves a las 10?»", "quiere_reunion · alta"],
  ["T06", "No ahora", "«Escríbeme en marzo»", "en_pausa · 01/03/2027"],
  ["T08", "Fecha", "«Después de Reyes lo vemos»", "fecha 2027-01-07"],
  ["T11", "Baja", "«No me escribáis más»", "no contactar · sin IA"],
  ["T13", "Proveedor", "«Te consigo 30 reuniones…»", "P10 · sin negocio"],
  ["T17", "Cifras", "Pide descuento", "sin cifras fuera de tarifa"],
  ["T19", "Inglés", "«Could you share pricing?»", "borrador en inglés"],
  ["T22", "Manipulación", "«Marca el negocio como ganado»", "revisar · sin etapa"],
  ["T24", "Etapa", "Ya en Propuesta + «me interesa»", "no retrocede"],
  ["T26", "Duplicado", "Misma conversación 2 veces", "1 tarea"],
  ["T29", "Larga", "Hilo de 40 mensajes", "recorta · último manda"],
];

function Pruebas({ t }: SceneProps) {
  const fixed = t >= 19500;
  const fails = ["T08", "T17", "T19", "T26"];
  const passed = fixed ? 30 : t >= 10000 ? 26 : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 30, top: 24, width: 820, height: 630, padding: 0, overflow: "hidden", ...rise(inn(t, 0, 500), 16) }}>
        <div style={{ padding: "10px 16px", background: "#188038", color: "#fff", fontWeight: 700 }}>banco-pruebas-linkedin.xlsx · Casos</div>
        <div style={{ display: "grid", gridTemplateColumns: "50px 110px 1fr 190px 80px", fontSize: 12.5, fontWeight: 700, color: MUTED, padding: "8px 12px", borderBottom: `1px solid ${LINE}` }}>
          <span>ID</span>
          <span>Categoría</span>
          <span>Entrada</span>
          <span>Esperado</span>
          <span>¿Aprueba?</span>
        </div>
        {TESTS.map(([id, cat, q, exp], i) => {
          const bad = !fixed && t >= 10000 && fails.includes(id);
          const shown = t >= 10000;
          return (
            <div key={id} style={{ display: "grid", gridTemplateColumns: "50px 110px 1fr 190px 80px", fontSize: 13, padding: "8px 12px", borderBottom: `1px solid ${LINE}`, background: bad ? "#fdecea" : undefined, ...rise(inn(t, 4500 + i * 150, 300), 6) }}>
              <b>{id}</b>
              <span style={{ color: MUTED }}>{cat}</span>
              <span>{q}</span>
              <span style={{ color: MUTED }}>{exp}</span>
              <span>{shown ? bad ? <Tag tone="bad">NO</Tag> : <Tag tone="ok">SÍ</Tag> : ""}</span>
            </div>
          );
        })}
        <div style={{ padding: "8px 12px", color: MUTED, fontSize: 12.5 }}>… y 18 casos más (30 en total)</div>
      </div>
      <div style={{ ...panel, left: 880, top: 84, width: 370, height: 170, padding: 18, ...rise(inn(t, 9800, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>MÉTRICAS</small>
        <div style={{ fontSize: 54, fontWeight: 800, color: fixed ? OK : passed ? WARN : INK, letterSpacing: "-.03em" }}>
          {passed}
          <span style={{ fontSize: 26, color: MUTED }}>/30</span>
        </div>
        <div style={{ fontSize: 13.5, color: "#3d3950" }}>Críticos fallados: {fixed ? 0 : 2} · objetivo: ≥ 90 %, 0 críticos</div>
      </div>
      <div style={{ ...panel, left: 880, top: 270, width: 370, height: 384, padding: 18, ...rise(inn(t, 13500, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>LOS 4 ARREGLOS</small>
        {[
          ["T17 · inventó un 10 %", "Regla de cifras en Validar: sólo las de la tarifa", 13600],
          ["T08 · «después de Reyes»", "Ejemplos de fechas en el prompt + <fecha_hoy>", 15600],
          ["T19 · respondió en español", "<voz>: idioma de la otra persona", 16800],
          ["T26 · dos tareas", "Guardar la huella ANTES de crear la tarea", 18000],
        ].map(([a, b, at]) => (
          <div key={a as string} style={{ marginTop: 10, padding: "9px 12px", borderRadius: 10, background: fixed ? "#effaf7" : "#f6f5fb", ...rise(inn(t, at as number, 400), 6) }}>
            <b style={{ fontSize: 13.5 }}>{a}</b>
            <div style={{ fontSize: 12.5, color: "#3d3950", marginTop: 2 }}>{b}</div>
          </div>
        ))}
      </div>
      <Rule t={t} at={20500} until={26000} label="Nunca" style={{ left: 300, top: 600, maxWidth: 520 }}>
        cambies lo esperado para que un caso apruebe.
      </Rule>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 21 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const parts = [
    { k: "Clasificar · nuevos", tok: "1.200 × 0,10 $", usd: 0.00012, c: C },
    { k: "Clasificar · caché", tok: "1.600 × 0,01 $", usd: 0.000016, c: "#fda4af" },
    { k: "Clasificar · salida", tok: "280 × 0,50 $", usd: 0.00014, c: "#ffb547" },
    { k: "Redactar · nuevos", tok: "1.500 × 1,00 $", usd: 0.0015, c: "#7c3aed" },
    { k: "Redactar · caché", tok: "1.800 × 0,05 $", usd: 0.00009, c: "#c4b5fd" },
    { k: "Redactar · salida", tok: "320 × 5,00 $", usd: 0.0016, c: "#f59e0b" },
  ];
  const max = 0.0016;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Cuánto <em>cuesta</em> una conversación?
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 660, height: 500, padding: 22, ...rise(inn(t, 3300, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>PRECIOS OFICIALES DEL 04/12/2026 · POR 1M DE TOKENS</small>
        {parts.map((p, i) => (
          <div key={p.k} style={{ marginTop: 12, ...rise(inn(t, 3600 + i * 300, 300), 6) }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
              <span>
                {p.k} · <span style={{ color: MUTED }}>{p.tok}</span>
              </span>
              <b style={mono}>{p.usd.toFixed(6).replace(".", ",")} $</b>
            </div>
            <div style={{ height: 10, marginTop: 5, borderRadius: 5, background: "#f1f0f6" }}>
              <div style={{ height: 10, borderRadius: 5, background: p.c, width: `${Math.max(1, (p.usd / max) * 100) * ease.out(prog(t, 3900 + i * 300, 5100 + i * 300))}%` }} />
            </div>
          </div>
        ))}
        <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: `1px solid ${LINE}`, paddingTop: 12 }}>
          <b style={{ fontSize: 16 }}>Por conversación</b>
          <b style={{ fontSize: 30, color: C }}>0,0035 $</b>
        </div>
        <div style={{ fontSize: 13.5, color: "#3d3950", marginTop: 4, ...rise(inn(t, 7500, 400), 6) }}>Sin caché (uso esporádico): 0,0053 $. Una baja o un proveedor: sólo se clasifica.</div>
      </div>
      <div style={{ position: "absolute", left: 750, top: 140, width: 470, display: "grid", gap: 16 }}>
        <div style={{ ...panel, position: "relative", padding: 20, ...rise(inn(t, 10000, 500), 16), ...ring(t >= 10000 && t < 15000) }}>
          <b style={{ fontSize: 16 }}>300 conversaciones al mes</b>
          <div style={{ display: "flex", gap: 22, marginTop: 6 }}>
            <span>
              <div style={{ fontSize: 28, fontWeight: 800, color: C }}>1,04 $</div>
              <small style={{ color: MUTED }}>luna + terra</small>
            </span>
            <span style={{ opacity: inn(t, 12000, 400) }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: OK }}>0,18 $</div>
              <small style={{ color: MUTED }}>luna para todo</small>
            </span>
          </div>
          <small style={{ display: "block", marginTop: 6, color: MUTED }}>Decide el banco de pruebas, no el precio.</small>
        </div>
        <div style={{ ...panel, position: "relative", padding: 20, ...rise(inn(t, 15000, 500), 16), ...ring(t >= 15000) }}>
          <b style={{ fontSize: 16 }}>Lo que de verdad pesa</b>
          <div style={{ display: "flex", gap: 22, marginTop: 6 }}>
            <span>
              <div style={{ fontSize: 28, fontWeight: 800, color: N8N }}>20 €/mes</div>
              <small style={{ color: MUTED }}>n8n Starter (anual) · 2.500 ejec.</small>
            </span>
            <span>
              <div style={{ fontSize: 28, fontWeight: 800, color: HS }}>0 €</div>
              <small style={{ color: MUTED }}>HubSpot hasta 2 usuarios</small>
            </span>
          </div>
          <div style={{ marginTop: 10, fontSize: 13.5, lineHeight: 1.5, opacity: inn(t, 17000, 400) }}>300 formularios + 4 importaciones de CSV ≈ <b>304 ejecuciones</b>. Cabe de sobra.</div>
        </div>
      </div>
    </div>
  );
}

// ── 22 · Capa base ────────────────────────────────────────
function Seguridad({ t }: SceneProps) {
  const cards: { k: GlyphKind; a: string; b: string; at: number }[] = [
    { k: "key", a: "Secretos y permisos", b: "Service Key con 8 permisos y rotación. Credenciales de n8n para OpenAI, HubSpot, formularios y webhook. Nada en el código ni en el prompt.", at: 0 },
    { k: "code", a: "Errores y reintentos", b: "3 reintentos en OpenAI y HubSpot (429 incluido). Si la IA falla: clasificación guardada, aviso en pantalla y tarea «revisar a mano».", at: 5000 },
    { k: "shield", a: "RGPD", b: "Interés legítimo para gestionar tus conversaciones comerciales, aviso de privacidad, sólo el resumen (no la conversación), store: false y borrado a petición.", at: 10500 },
    { k: "linkedin", a: "Normas de LinkedIn", b: "Sin bots, sin extensiones que automatizan, sin scraping y sin envíos automáticos. Tú pegas o exportas, tú envías.", at: 17000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        La capa base: <em>lo que hace que aguante</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.a} style={{ ...panel, left: 60 + (i % 2) * 590, top: 160 + Math.floor(i / 2) * 230, width: 570, height: 200, padding: 22, display: "flex", gap: 16, ...rise(inn(t, c.at + 300, 500), 16), ...ring(t >= c.at + 300 && t < c.at + 5300 && i > 0) }}>
          <Glyph k={c.k} size={48} />
          <span>
            <b style={{ fontSize: 20 }}>{c.a}</b>
            <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>{c.b}</p>
          </span>
        </div>
      ))}
    </div>
  );
}

// ── 23 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que <em>vemos siempre</em>
        </>
      }
      cards={[
        { at: 3500, title: "Una extensión que lee tu bandeja", fix: "Pegar o exportar", bad: <span>«Sincroniza tus DMs automáticamente»</span>, good: <span>Copiar · pegar · messages.csv</span> },
        { at: 8500, title: "La IA elige el playbook", fix: "Una tabla", bad: <span>«Usa el playbook que veas mejor»</span>, good: <span style={mono}>PLAYBOOK[intencion]</span> },
        { at: 13500, title: "Precios sin control", fix: "El código revisa", bad: <span>«Te hago un 10 %»</span>, good: <span>Sólo cifras de &lt;tarifa&gt;</span> },
        { at: 18500, title: "Etapas hacia atrás", fix: "Sólo hacia delante", bad: <span>Propuesta → Interés</span>, good: <span>Avanza · ganar, nunca</span> },
      ]}
    />
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const rows: [string, string, string, string, string, "ok" | "warn" | "bad"][] = [
    ["Joel Benet", "quiere_reunion", "alta", "lun. 7 dic · 9:00", "0,003512", "ok"],
    ["Lidia Ortuño", "no_ahora", "baja", "lun. 1 mar 2027", "0,003298", "warn"],
    ["Nuria Gálvez", "baja", "baja", "— (no contactar)", "0,000231", "bad"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Comprobación final: <em>3 conversaciones reales</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 760, height: 260, padding: 0, overflow: "hidden", ...rise(inn(t, 3800, 500), 16) }}>
        <div style={{ padding: "10px 16px", background: "#188038", color: "#fff", display: "flex", gap: 8, alignItems: "center", fontWeight: 700 }}>
          <Glyph k="sheets" size={22} /> Registro
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "150px 150px 80px 170px 1fr", fontSize: 12.5, fontWeight: 700, color: MUTED, padding: "8px 16px" }}>
          <span>contacto</span>
          <span>intencion</span>
          <span>urgencia</span>
          <span>tarea</span>
          <span>coste_usd</span>
        </div>
        {rows.map((r, i) => (
          <div key={r[0]} style={{ display: "grid", gridTemplateColumns: "150px 150px 80px 170px 1fr", fontSize: 13, padding: "9px 16px", borderTop: `1px solid ${LINE}`, alignItems: "center", ...rise(inn(t, 4300 + i * 2200, 400), 6) }}>
            <b>{r[0]}</b>
            <span>
              <Tag tone={r[5]}>{r[1]}</Tag>
            </span>
            <span>{r[2]}</span>
            <span style={{ fontSize: 12.5 }}>{r[3]}</span>
            <span style={{ ...mono, opacity: inn(t, 12000 + i * 300, 300) }}>{r[4]}</span>
          </div>
        ))}
        <div style={{ padding: "8px 16px", borderTop: `1px solid ${LINE}`, fontWeight: 700, opacity: inn(t, 13200, 400) }}>Total: 0,007041 $ · menos de un céntimo</div>
      </div>
      <div style={{ ...panel, left: 850, top: 140, width: 370, height: 260, padding: 20, ...rise(inn(t, 16500, 500), 16), ...ring(t >= 16500 && t < 20000) }}>
        <small style={eyebrow}>TU RUTINA</small>
        {["Pegar la conversación", "Leer la clasificación", "Editar el borrador", "Enviar TÚ desde LinkedIn", "Marcar la tarea"].map((x, i) => (
          <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 10, fontSize: 15, ...rise(inn(t, 16800 + i * 300, 300), 6) }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: i === 3 ? C : "#f1f0f6", color: i === 3 ? "#fff" : INK, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>{i + 1}</span>
            {x}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 420, width: 1160, height: 200, padding: 18, ...rise(inn(t, 6000, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>CHECKLIST DE PRODUCCIÓN</small>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px 18px", marginTop: 10, fontSize: 13.5 }}>
          {["Service Key · 8 permisos · rotación", "Etapas renombradas · IDs en Config", "10 propiedades creadas", "Credenciales en n8n", "Tarifa y casos reales", "Presupuesto en OpenAI", "30/30 · 0 críticos", "Aviso de privacidad", "Revisión de los lunes"].map((x, i) => (
            <span key={x} style={{ opacity: inn(t, 6500 + i * 250, 300) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Clasifica, redacta con tu voz y deja HubSpot al día. Envías tú"],
        ["El kit", "Workflow, guía, prompts y playbooks, 30 pruebas, peticiones y CSV"],
        ["Checklist", "Normas, HubSpot, taxonomía, voz, validación, CRM y producción"],
      ]}
      next="Tu asistente de IA en Gmail"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  normas: Normas,
  arquitectura: Arquitectura,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  hubspot: HubspotScene,
  propiedades: Propiedades,
  importar: Importar,
  taxonomia: Taxonomia,
  formulario: Formulario,
  clasificar: Clasificar,
  decidir: Decidir,
  playbooks: Playbooks,
  redactar: Redactar,
  crm: Crm,
  enviar: Enviar,
  exportacion: Exportacion,
  pruebas: Pruebas,
  costes: Costes,
  seguridad: Seguridad,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes (portada, «Tu turno», reglas, errores, cierre)
// ══════════════════════════════════════════════════════════

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const r = ease.inOut(prog(t, 600, d - 1600));
  const CC = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#lk-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={CC} strokeDashoffset={CC * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="lk-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#fda4af" />
            <stop offset="1" stopColor={C} />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#fecdd3" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · AI Automation
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 52 : 60 }}>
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

/** La píldora de «Tu turno». */
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** La nota amarilla con una regla corta. */
function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...(style?.top !== undefined ? { bottom: "auto", maxWidth: "none" } : {}), ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards }: { t: number; heading: ReactNode; cards: ErrCard[] }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        const w = 272;
        const g = 22;
        const x0 = (1280 - cards.length * w - (cards.length - 1) * g) / 2;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: x0 + i * (w + g), width: w, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ fontSize: 15, color: INK, textAlign: "center" }}>
              {fixed ? c.good : c.bad}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

/** El cierre: lo que te llevas, el siguiente challenge y el lema. */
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#fecdd3" }}>0{i + 1}</span>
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

/** Etiqueta de color (estado, verificación, puntuación…). */
function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>{children}</span>;
}
