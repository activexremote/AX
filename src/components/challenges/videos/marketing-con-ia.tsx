"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { METRICAS, NOTION_FORMULA, PILARES, POSTS, UTM_EXAMPLE, WEB, type Estado, type Post } from "@/lib/challenges/videos/marketing-con-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 14 · Tu departamento de marketing con IA (PRO) · 21 escenas
//
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  marketing-con-ia.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Claude, Notion, Canva, Buffer y la hoja de cálculo se dibujan con nuestro
//  propio trazo: distribución, menús y campos, nunca logotipos ni capturas.
//  Los iconos de herramienta son una inicial sobre un color, no su marca.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const NAVY = "#12263a";
const AMBER = "#f2b84b";
const INK = "#37352f";
const GRAY = "#787774";
const LINE = "#e9e9e7";
const MONO = "var(--axr-code, ui-monospace, monospace)";
const CANAL: Record<Post["canal"], string> = { LinkedIn: "#2f6fb0", Instagram: "#b8407a" };
const ESTADO_C: Record<string, [string, string]> = {
  Idea: ["#e9e8e5", "#5f5e5b"],
  Borrador: ["#fadec9", "#8a4a12"],
  Revisado: ["#dbeddb", "#2b6a3a"],
  Diseñado: ["#fdf0c4", "#7a5a00"],
  Programado: ["#d3e5ef", "#1f5577"],
  Publicado: ["#e8deee", "#5b3a78"],
  Listo: ["#dbeddb", "#2b6a3a"],
  Falta: ["#f6e2e0", "#a33a2c"],
};
const dayLabel = (d: number) => (d > 31 ? `${d - 31} feb` : `${d} ene`);

// ── Iconos de herramienta: inicial sobre color (no logotipos) ──
type ToolKey = "claude" | "chatgpt" | "gemini" | "notion" | "airtable" | "clickup" | "canva" | "adobe" | "figma" | "buffer" | "metricool" | "hootsuite" | "sheet" | "doc" | "md" | "csv";
const TOOL: Record<ToolKey, [string, string, string]> = {
  claude: ["Cl", "#c96442", "#fff"],
  chatgpt: ["GP", "#1f1f1f", "#fff"],
  gemini: ["Ge", "#3b6cf6", "#fff"],
  notion: ["N", "#ffffff", "#191919"],
  airtable: ["At", "#f7b500", "#1f1f1f"],
  clickup: ["Cu", "#7b68ee", "#fff"],
  canva: ["Ca", "#1fa2b8", "#fff"],
  adobe: ["Ax", "#d7373f", "#fff"],
  figma: ["Fi", "#2c2c2c", "#fff"],
  buffer: ["Bu", "#2b2b2b", "#fff"],
  metricool: ["Me", "#2f7cf6", "#fff"],
  hootsuite: ["Ho", "#143059", "#fff"],
  sheet: ["XL", "#1d7a46", "#fff"],
  doc: ["W", "#2b579a", "#fff"],
  md: ["MD", "#5b4bf5", "#fff"],
  csv: ["CSV", "#0f9d8a", "#fff"],
};

function Glyph({ tool, size = 40 }: { tool: ToolKey; size?: number }) {
  const [l, bg, fg] = TOOL[tool];
  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        flex: "none",
        borderRadius: size * 0.26,
        background: bg,
        color: fg,
        display: "inline-grid",
        placeItems: "center",
        fontWeight: 800,
        fontSize: size * (l.length > 2 ? 0.3 : 0.4),
        letterSpacing: "-0.02em",
        boxShadow: bg === "#ffffff" ? "inset 0 0 0 2px #191919" : undefined,
      }}
    >
      {l}
    </span>
  );
}

function Lighthouse({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M16 14h8l2 20H14z" fill={AMBER} />
      <path d="M15.2 22h9.6M14.6 28h10.8" stroke={NAVY} strokeWidth="2" />
      <rect x="15" y="8" width="10" height="6" rx="1.5" fill={AMBER} />
      <path d="M25 10l11-4v10zM15 10L4 6v10z" fill={AMBER} opacity=".35" />
    </svg>
  );
}

// ── La pieza de Faro (lo que sale de Canva), vertical 4:5 ──
function FaroPost({ title, w = 240, n, kicker, apoyo, style, foot = true }: { title: string; w?: number; n?: string; kicker?: string; apoyo?: string; style?: CSSProperties; foot?: boolean }) {
  const k = w / 240;
  return (
    <div style={{ position: "relative", width: w, height: w * 1.25, flex: "none", background: NAVY, color: "#fff", borderRadius: 6 * k, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.25)", ...style }}>
      <div style={{ position: "absolute", right: -34 * k, top: -34 * k, width: 120 * k, height: 120 * k, borderRadius: "50%", background: `${AMBER}22` }} />
      <div style={{ position: "absolute", left: 18 * k, top: 18 * k, fontSize: 9 * k, fontWeight: 800, letterSpacing: ".12em", color: AMBER }}>{kicker ?? "ERRORES DE MARCA"}</div>
      {n && <div style={{ position: "absolute", right: 16 * k, top: 16 * k, fontSize: 10 * k, fontWeight: 700, color: "#9fb3c6" }}>{n}</div>}
      <div style={{ position: "absolute", left: 18 * k, right: 18 * k, top: 46 * k, fontSize: 24 * k, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{title}</div>
      {apoyo && <div style={{ position: "absolute", left: 18 * k, right: 18 * k, bottom: 52 * k, fontSize: 11 * k, lineHeight: 1.35, color: "#d5dee8" }}>{apoyo}</div>}
      {foot && (
        <div style={{ position: "absolute", left: 18 * k, bottom: 16 * k, display: "flex", alignItems: "center", gap: 5 * k, fontSize: 10 * k, fontWeight: 700, color: AMBER }}>
          <Lighthouse size={18 * k} /> faro · estudio de marca
        </div>
      )}
    </div>
  );
}

function Chip({ label, bg, fg, style }: { label: string; bg?: string; fg?: string; style?: CSSProperties }) {
  const [b, f] = ESTADO_C[label] ?? [bg ?? "#eee", fg ?? INK];
  return <span style={{ display: "inline-block", padding: "1px 7px", borderRadius: 4, background: bg ?? b, color: fg ?? f, fontSize: 11.5, fontWeight: 500, whiteSpace: "nowrap", ...style }}>{label}</span>;
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={{ ...pop(inn(t, at, 500)), zIndex: 40 }}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Rule({ t, at, until, k, children, style }: { t: number; at: number; until?: number; k: string; children: ReactNode; style?: CSSProperties }) {
  const o = until ? window_(t, at, until) : inn(t, at);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ opacity: o, transform: `translateY(${(1 - o) * 14}px)`, ...style }}>
      <b>{k}</b> {children}
    </div>
  );
}

// ── Claude (recreación de la distribución) ────────────────
function ClaudeShell({ children, active = "Proyectos", crumb }: { children: ReactNode; active?: string; crumb?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#1f1e1b", fontSize: 13 }}>
      <aside style={{ width: 190, background: "#f3f1ea", borderRight: "1px solid #e6e2d6", padding: "14px 10px", display: "grid", alignContent: "start", gap: 4 }}>
        <span style={{ padding: "8px 10px", borderRadius: 9, background: "#fff", border: "1px solid #e6e2d6", fontWeight: 600 }}>+ Nuevo chat</span>
        {["Chats", "Proyectos", "Artefactos"].map((x) => (
          <span key={x} style={{ padding: "7px 10px", borderRadius: 8, background: x === active ? "#e8e4d8" : undefined, fontWeight: x === active ? 600 : 400 }}>
            {x}
          </span>
        ))}
        <small style={{ color: "#8a8677", fontSize: 11, padding: "12px 10px 4px" }}>Recientes</small>
        {["Pilares de Faro", "Ideas enero", "Carrusel paleta"].map((x) => (
          <span key={x} style={{ padding: "5px 10px", fontSize: 12, color: "#57534a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {x}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", minWidth: 0 }}>
        {crumb && <div style={{ padding: "12px 24px 0", color: "#8a8677", fontSize: 12 }}>{crumb}</div>}
        {children}
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ alignSelf: "flex-end", maxWidth: "78%", padding: "9px 14px", borderRadius: 14, background: "#efece3", fontSize: 12, lineHeight: 1.45, ...style }}>{children}</div>;
}

function Answer({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", ...style }}>
      <Glyph tool="claude" size={22} />
      <div style={{ flex: 1, minWidth: 0, fontSize: 12.5, lineHeight: 1.45 }}>{children}</div>
    </div>
  );
}

function ChatInput({ text, t, focus }: { text?: string; t: number; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", left: 40, right: 40, bottom: 18, minHeight: 50, padding: "12px 16px", borderRadius: 16, border: "1px solid #e0dccf", background: "#fff", boxShadow: focus ? "0 0 0 2px #f0d9cc, 0 6px 18px rgba(0,0,0,.06)" : "0 4px 14px rgba(0,0,0,.04)", fontSize: 12, lineHeight: 1.45, whiteSpace: "pre-wrap" }}>
      {text ? (
        <>
          {text}
          {focus && <Caret t={t} color="#c96442" />}
        </>
      ) : (
        <span style={{ color: "#9a9686" }}>Responde a Claude…</span>
      )}
      <span style={{ position: "absolute", right: 10, bottom: 10, width: 28, height: 28, borderRadius: 8, background: "#c96442", color: "#fff", display: "grid", placeItems: "center", fontSize: 14 }}>↑</span>
    </div>
  );
}

// ── Notion (recreación) ───────────────────────────────────
function NotionShell({ children, active = "Calendario de contenido", importHl }: { children: ReactNode; active?: string; importHl?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK, fontSize: 13 }}>
      <aside style={{ width: 190, background: "#f7f7f5", padding: "14px 10px", display: "grid", alignContent: "start", gap: 3, borderRight: `1px solid ${LINE}` }}>
        <b style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px 10px", fontSize: 13.5 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: NAVY, color: AMBER, display: "grid", placeItems: "center", fontSize: 11 }}>F</span>
          Faro Estudio
        </b>
        {["Buscar", "Inicio", "Bandeja de entrada"].map((p) => (
          <span key={p} style={{ padding: "4px 8px", color: GRAY, fontSize: 12.5 }}>
            {p}
          </span>
        ))}
        <small style={{ color: GRAY, fontSize: 11, padding: "10px 8px 4px" }}>Privado</small>
        {["Guía de voz", "Calendario de contenido", "Banco de ideas"].map((p) => (
          <span key={p} style={{ padding: "5px 8px", borderRadius: 6, fontSize: 12.5, background: p === active ? "#ebebea" : undefined, fontWeight: p === active ? 600 : 400 }}>
            ▸ {p}
          </span>
        ))}
        <span style={{ marginTop: 14, padding: "5px 8px", borderRadius: 6, fontSize: 12.5, color: importHl ? INK : GRAY, background: importHl ? "#ebebea" : undefined, fontWeight: importHl ? 600 : 400 }}>⇪ Importar</span>
        <span style={{ padding: "5px 8px", fontSize: 12.5, color: GRAY }}>Plantillas</span>
      </aside>
      <div style={{ flex: 1, position: "relative", padding: "22px 34px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function ViewTabs({ on, tabs = ["Tabla", "Calendario", "Tablero"] }: { on: string; tabs?: string[] }) {
  return (
    <div style={{ display: "flex", gap: 16, borderBottom: `1px solid ${LINE}`, margin: "10px 0 0", fontSize: 12.5 }}>
      {tabs.map((v) => (
        <span key={v} style={{ padding: "6px 2px", color: v === on ? INK : GRAY, fontWeight: v === on ? 600 : 400, borderBottom: v === on ? `2px solid ${INK}` : "2px solid transparent" }}>
          {v}
        </span>
      ))}
      <span style={{ color: GRAY, padding: "6px 2px" }}>+</span>
      <span style={{ marginLeft: "auto", color: GRAY, padding: "6px 2px" }}>Filtrar · Ordenar</span>
      <span style={{ margin: "3px 0", padding: "2px 10px", borderRadius: 5, background: "#2383e2", color: "#fff", fontWeight: 600 }}>Nuevo ▾</span>
    </div>
  );
}

/** El calendario de 4 semanas (11 ene – 7 feb 2027). */
function NotionCal({ statusOf, hl, rowH = 78 }: { statusOf: (p: Post) => string; hl?: number; rowH?: number }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: GRAY, marginBottom: 5 }}>
        <b style={{ color: INK }}>Enero 2027</b>
        <span>‹ Hoy ›</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", borderTop: `1px solid ${LINE}`, borderLeft: `1px solid ${LINE}` }}>
        {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
          <span key={d} style={{ padding: "3px 6px", fontSize: 10.5, color: GRAY, borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
            {d}
          </span>
        ))}
        {Array.from({ length: 28 }, (_, k) => {
          const day = 11 + k;
          const post = POSTS.find((p) => p.day === day);
          return (
            <div key={k} style={{ height: rowH, padding: 4, borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, overflow: "hidden" }}>
              <small style={{ fontSize: 10, color: GRAY }}>{day > 31 ? day - 31 : day}</small>
              {post && (
                <div style={{ marginTop: 2, padding: "4px 5px", borderRadius: 4, background: "#fff", boxShadow: hl === post.id ? `0 0 0 2px ${TEAL}, 0 4px 12px rgba(0,0,0,.12)` : "0 1px 3px rgba(0,0,0,.14)", borderLeft: `3px solid ${CANAL[post.canal]}`, fontSize: 9.5, lineHeight: 1.2, display: "grid", gap: 3 }}>
                  <b style={{ fontWeight: 600, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{post.title}</b>
                  <Chip label={statusOf(post)} style={{ fontSize: 9, justifySelf: "start", padding: "0 5px" }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Canva (recreación) ────────────────────────────────────
function CanvaShell({ children, panel, tab = "Diseño", title = "Faro · Portada 1080 × 1350" }: { children: ReactNode; panel?: ReactNode; tab?: string; title?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#ebecf0", color: "#0d1216", fontSize: 12.5 }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 16, padding: "0 14px", background: "linear-gradient(90deg, #1a8fa0, #5b46d6)", color: "#fff" }}>
        <b>Inicio</b>
        <span>Archivo</span>
        <span>Cambiar tamaño</span>
        <span style={{ margin: "0 auto", fontWeight: 600 }}>{title}</span>
        <span style={{ padding: "6px 12px", borderRadius: 8, background: "#fff", color: "#3b2bb0", fontWeight: 700 }}>Compartir</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 66, background: "#fff", borderRight: "1px solid #e2e4ea", display: "grid", alignContent: "start", justifyItems: "center", gap: 14, paddingTop: 14, fontSize: 9.5, color: "#4b5563" }}>
          {["Diseño", "Elementos", "Texto", "Marca", "Subidos", "Crear en bloque", "Apps"].map((x) => (
            <span key={x} style={{ display: "grid", justifyItems: "center", gap: 3, textAlign: "center", color: x === tab ? "#5b46d6" : undefined, fontWeight: x === tab ? 700 : 400, width: 60 }}>
              <i style={{ width: 22, height: 22, borderRadius: 6, background: x === tab ? "#e6e1fb" : "#e8eaf0", display: "block" }} />
              {x}
            </span>
          ))}
        </div>
        {panel && <div style={{ width: 270, background: "#fff", borderRight: "1px solid #e2e4ea", padding: 14, display: "grid", alignContent: "start", gap: 9, overflow: "hidden" }}>{panel}</div>}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

// ── Buffer (recreación) ───────────────────────────────────
function BufferShell({ children, connected = 2, connecting }: { children: ReactNode; connected?: number; connecting?: number }) {
  const ch = [
    { n: "Faro Estudio", c: "LinkedIn" as const, sub: "Página de LinkedIn" },
    { n: "@faro.estudio", c: "Instagram" as const, sub: "Cuenta profesional" },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f6f8", color: "#1f2328", fontSize: 12.5 }}>
      <aside style={{ width: 220, background: "#fff", borderRight: "1px solid #e6e6ea", padding: "14px 12px", display: "grid", alignContent: "start", gap: 8 }}>
        <span style={{ padding: "8px 10px", borderRadius: 8, background: "#2c4bff", color: "#fff", fontWeight: 700, textAlign: "center" }}>+ Crear publicación</span>
        <small style={{ color: "#6b7280", fontSize: 11, marginTop: 8 }}>Canales · plan Free (3)</small>
        {ch.map((c, i) => {
          const on = i < connected;
          const ing = connecting === i;
          return (
            <span key={c.n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 8px", borderRadius: 8, background: ing ? "#eef1ff" : undefined, opacity: on || ing ? 1 : 0.4 }}>
              <i style={{ width: 26, height: 26, borderRadius: "50%", background: CANAL[c.c], color: "#fff", fontStyle: "normal", fontSize: 10, fontWeight: 800, display: "grid", placeItems: "center" }}>{c.c === "LinkedIn" ? "in" : "IG"}</i>
              <span style={{ display: "grid", lineHeight: 1.2 }}>
                <b style={{ fontSize: 12 }}>{c.n}</b>
                <small style={{ color: "#6b7280", fontSize: 10.5 }}>{ing ? "Conectando…" : on ? c.sub : "Sin conectar"}</small>
              </span>
            </span>
          );
        })}
        <span style={{ padding: "7px 8px", color: "#6b7280", border: "1px dashed #d1d5db", borderRadius: 8 }}>+ Conectar canal</span>
      </aside>
      <div style={{ flex: 1, position: "relative", padding: "18px 24px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function QueueItem({ p, hl, style }: { p: Post; hl?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 10px", borderRadius: 10, background: "#fff", border: `1px solid ${hl ? "#2c4bff" : "#e6e6ea"}`, boxShadow: hl ? "0 0 0 2px #dfe5ff" : undefined, ...style }}>
      <i style={{ width: 24, height: 24, flex: "none", borderRadius: "50%", background: CANAL[p.canal], color: "#fff", fontStyle: "normal", fontSize: 9.5, fontWeight: 800, display: "grid", placeItems: "center" }}>{p.canal === "LinkedIn" ? "in" : "IG"}</i>
      <span style={{ flex: 1, minWidth: 0, display: "grid", lineHeight: 1.25 }}>
        <b style={{ fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</b>
        <small style={{ color: "#6b7280", fontSize: 10.5 }}>
          {p.dow} {dayLabel(p.day)} · {p.hora} · {p.formato}
        </small>
      </span>
      <span style={{ fontSize: 10.5, color: "#2c4bff", fontWeight: 700 }}>En cola</span>
    </div>
  );
}

// ── Hoja de cálculo (recreación) ──────────────────────────
const SHEET_TABS = ["Instrucciones", "Supuestos", "Pilares", "Calendario", "UTM", "Métricas", "Dashboard"];
function SheetShell({ tab, cell, formula, children }: { tab: string; cell: string; formula: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", color: "#1f2328", fontSize: 12 }}>
      <div style={{ height: 34, flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "0 12px", background: "#1d7a46", color: "#fff", fontSize: 12 }}>
        <b>faro-sistema-de-contenido.xlsx</b>
        <span style={{ opacity: 0.85 }}>Archivo · Inicio · Insertar · Fórmulas · Datos</span>
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e3e3e3", fontFamily: MONO, fontSize: 11.5 }}>
        <span style={{ width: 52, padding: "2px 6px", border: "1px solid #d0d0d0", borderRadius: 3 }}>{cell}</span>
        <i style={{ fontStyle: "italic", color: "#6b7280" }}>fx</i>
        <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ height: 28, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f3f3f3", borderTop: "1px solid #e0e0e0", fontSize: 11 }}>
        {SHEET_TABS.map((x) => (
          <span key={x} style={{ padding: "6px 10px", background: x === tab ? "#fff" : undefined, color: x === tab ? "#1d7a46" : "#555", fontWeight: x === tab ? 700 : 400, borderBottom: x === tab ? "2px solid #1d7a46" : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function Grid({ cols, rows, widths, hlCol, hlRow, inputCols = [], fade }: { cols: string[]; rows: ReactNode[][]; widths: number[]; hlCol?: number; hlRow?: number; inputCols?: number[]; fade?: (r: number) => number }) {
  const tpl = `30px ${widths.map((w) => `${w}px`).join(" ")}`;
  const letters = "ABCDEFGHIJKLMNOP";
  return (
    <div style={{ fontSize: 11.5 }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, background: "#f3f3f3", color: "#666", fontSize: 10.5, textAlign: "center" }}>
        <span />
        {widths.map((_, i) => (
          <span key={i} style={{ borderLeft: "1px solid #e0e0e0", padding: "2px 0", background: hlCol === i ? "#d6eadf" : undefined }}>
            {letters[i]}
          </span>
        ))}
      </div>
      {[cols, ...rows].map((r, ri) => (
        <div key={ri} style={{ display: "grid", gridTemplateColumns: tpl, borderBottom: "1px solid #ececec", opacity: ri > 0 && fade ? fade(ri - 1) : 1, background: ri === 0 ? NAVY : hlRow === ri - 1 ? "#fff6dc" : undefined, color: ri === 0 ? "#fff" : undefined, fontWeight: ri === 0 ? 700 : 400 }}>
          <span style={{ background: "#f3f3f3", color: "#666", fontSize: 10.5, textAlign: "center", padding: "4px 0", fontWeight: 400 }}>{ri + 4}</span>
          {r.map((c, ci) => (
            <span
              key={ci}
              style={{
                padding: "4px 6px",
                borderLeft: "1px solid #ececec",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                background: ri > 0 && inputCols.includes(ci) ? "#fff4d6" : ri > 0 && hlCol === ci ? "#eaf6ef" : undefined,
                textAlign: ri > 0 && typeof c === "string" && /^[\d.,%€ ]+$/.test(c) ? "right" : undefined,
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

const fmt = (n: number) => n.toLocaleString("es-ES");
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1).replace(".", ",")} %`;

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Tu departamento de marketing con IA en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#mk-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="mk-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd3bd" />
            <stop offset="1" stopColor="#8d7dff" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#9fe6da" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA · PRO
        </span>
        <h1>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 130, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills" style={{ flexWrap: "wrap" }}>
          {["Voz", "Textos", "Diseños", "Programación", "Métricas"].map((p, i) => (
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
function byPilar() {
  return PILARES.map((_, i) => {
    let imp = 0;
    let int = 0;
    let res = 0;
    let n = 0;
    for (const p of POSTS) {
      const m = METRICAS[p.id];
      if (m && p.p === i) {
        imp += m[0];
        int += m[1];
        res += m[3];
        n++;
      }
    }
    return { imp, int, res, n, rate: imp ? int / imp : 0 };
  });
}

function Resultado({ t }: SceneProps) {
  const queue = inn(t, 11000, 600);
  const dash = inn(t, 16500, 600);
  const bp = byPilar();
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={36} y={36} w={760} h={600} url="notion.so/faro/calendario-de-contenido" style={rise(inn(t, 0, 700), 40)}>
        <NotionShell>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Calendario de contenido</h1>
          <ViewTabs on="Calendario" />
          <NotionCal statusOf={(p) => p.estado} hl={t > 5500 && t < 11000 ? 1 : undefined} rowH={92} />
        </NotionShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 820, top: 36, width: 424, height: 300, borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.4)", ...rise(queue, 30) }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="buffer" size={22} /> <b style={{ fontSize: 14 }}>Cola · Buffer</b>
          <small style={{ marginLeft: "auto", color: "#6b7280" }}>LinkedIn + Instagram</small>
        </div>
        <div style={{ padding: 12, display: "grid", gap: 7 }}>
          {POSTS.slice(0, 4).map((p, i) => (
            <QueueItem key={p.id} p={p} style={rise(inn(t, 11400 + i * 280, 350), 8)} />
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 820, top: 352, width: 424, height: 284, borderRadius: 16, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.4)", padding: "12px 16px", ...rise(dash, 30) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph tool="sheet" size={22} /> <b style={{ fontSize: 14 }}>Dashboard por pilar</b>
          <small style={{ marginLeft: "auto", color: "#6b7280" }}>datos de ejemplo</small>
        </div>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {PILARES.map((p, i) => (
            <div key={p.n} style={{ display: "grid", gridTemplateColumns: "96px 1fr 62px 58px", gap: 8, alignItems: "center", fontSize: 12 }}>
              <b style={{ color: p.c }}>{p.short}</b>
              <div style={{ height: 16, borderRadius: 4, background: "#f1f1f4", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${Math.min(100, bp[i].rate * 800) * inn(t, 17000 + i * 200, 700)}%`, background: p.c }} />
              </div>
              <span style={{ textAlign: "right", fontFamily: MONO }}>{pct(bp[i].int, bp[i].imp || 1)}</span>
              <span style={{ textAlign: "right", color: "#6b7280" }}>{bp[i].res} res.</span>
            </div>
          ))}
          <small style={{ color: "#6b7280", fontSize: 11 }}>Tasa de interacción y reservas por pilar, a 7 días.</small>
        </div>
      </div>
      <div className="axr-vs__badge" style={{ left: 60, top: 576, width: 300, zIndex: 30, ...pop(inn(t, 17500, 520)) }}>
        <Lighthouse size={30} />
        <span>
          <b>Faro Estudio</b>
          <small>caso de ejemplo ficticio</small>
        </span>
        <i>✓</i>
      </div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
const COMP: { job: string; at: number; opts: { tool: ToolKey; name: string; plan: string }[]; why: string }[] = [
  {
    job: "Voz y textos",
    at: 6000,
    opts: [
      { tool: "claude", name: "Claude", plan: "Free · 5 proyectos" },
      { tool: "chatgpt", name: "ChatGPT", plan: "Free · Proyectos" },
      { tool: "gemini", name: "Gemini", plan: "Gratis · Gems" },
    ],
    why: "Instrucciones + guía en el proyecto",
  },
  {
    job: "Calendario",
    at: 13500,
    opts: [
      { tool: "notion", name: "Notion", plan: "Free" },
      { tool: "airtable", name: "Airtable", plan: "Free · Team 20 $" },
      { tool: "clickup", name: "ClickUp", plan: "Free Forever" },
    ],
    why: "CSV → base, calendario y tablero",
  },
  {
    job: "Diseño",
    at: 20000,
    opts: [
      { tool: "canva", name: "Canva", plan: "Gratis · Pro 110 €/año" },
      { tool: "adobe", name: "Adobe Express", plan: "Free · Premium 9,99 $" },
      { tool: "figma", name: "Figma", plan: "Starter gratis" },
    ],
    why: "Crear en bloque desde CSV",
  },
  {
    job: "Programar",
    at: 23000,
    opts: [
      { tool: "buffer", name: "Buffer", plan: "Free · 3 canales" },
      { tool: "metricool", name: "Metricool", plan: "Free sin LinkedIn" },
      { tool: "hootsuite", name: "Hootsuite", plan: "Desde 99 $/mes" },
    ],
    why: "LinkedIn incluido en el plan Free",
  },
];

function Comparativa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, fontSize: 36, ...rise(inn(t, 0)) }}>
        3 opciones por trabajo · <em>usamos la mejor</em>
      </h2>
      <div style={{ position: "absolute", left: 50, right: 50, top: 104, display: "grid", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr) 230px", gap: 10, color: "#b9b2ff", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", opacity: inn(t, 600) }}>
          <span>Trabajo</span>
          <span>La elegida</span>
          <span>Alternativa</span>
          <span>Alternativa</span>
          <span>Por qué gana</span>
        </div>
        {COMP.map((r, i) => {
          const on = inn(t, i === 0 ? 1400 : r.at - 600, 500);
          const act = t > r.at && t < (COMP[i + 1]?.at ?? 30000);
          const chosen = t > r.at + 900;
          return (
            <div key={r.job} style={{ display: "grid", gridTemplateColumns: "140px repeat(3, 1fr) 230px", gap: 10, alignItems: "stretch", ...rise(on, 14) }}>
              <span style={{ display: "grid", alignContent: "center", color: "#fff", fontWeight: 800, fontSize: 18 }}>{r.job}</span>
              {r.opts.map((o, k) => {
                const win = k === 0 && chosen;
                return (
                  <div
                    key={o.name}
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "14px 14px",
                      borderRadius: 14,
                      background: win ? "#fff" : "rgba(255,255,255,.08)",
                      color: win ? "#161326" : "#e6e3ff",
                      border: `1px solid ${win ? "#fff" : "rgba(255,255,255,.14)"}`,
                      boxShadow: win && act ? `0 0 0 3px ${TEAL}` : undefined,
                      opacity: !win && chosen ? 0.75 : 1,
                    }}
                  >
                    <Glyph tool={o.tool} size={34} />
                    <span style={{ display: "grid", lineHeight: 1.25 }}>
                      <b style={{ fontSize: 15 }}>{o.name}</b>
                      <small style={{ fontSize: 11.5, color: win ? "#6c6880" : "#b9b2ff" }}>{o.plan}</small>
                    </span>
                    {win && <i style={{ position: "absolute", right: 8, top: 8, padding: "2px 7px", borderRadius: 999, background: TEAL, color: "#fff", fontStyle: "normal", fontSize: 9.5, fontWeight: 800, ...pop(inn(t, r.at + 900, 400)) }}>ELEGIDA</i>}
                  </div>
                );
              })}
              <span style={{ display: "grid", alignContent: "center", padding: "0 12px", borderRadius: 14, background: chosen ? "rgba(63,211,189,.14)" : "transparent", color: "#9fe6da", fontSize: 14, fontWeight: 600, opacity: inn(t, r.at + 1200, 400) }}>{r.why}</span>
            </div>
          );
        })}
      </div>
      <Rule t={t} at={26000} k="Ojo con los planes gratuitos" style={{ left: 50, bottom: 40, maxWidth: 780 }}>
        Metricool Free no incluye LinkedIn; Hootsuite no tiene plan gratuito (Standard, 99 $/mes en anual).
      </Rule>
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
const CUENTAS: { tool: ToolKey; name: string; url: string; plan: string; deal?: string; at: number }[] = [
  { tool: "claude", name: "Claude", url: "claude.ai/login", plan: "Free · hasta 5 proyectos", deal: "Pro anual: 17 $/mes (200 $/año)", at: 4000 },
  { tool: "notion", name: "Notion", url: "notion.so/signup", plan: "Free · Plus 9,50 €/miembro/mes", deal: "Startups: hasta 6 meses de Business con IA", at: 10500 },
  { tool: "canva", name: "Canva", url: "canva.com/signup", plan: "Gratis · Pro 110 €/año", deal: "Crear en bloque es de Pro: mira si tienes prueba", at: 16000 },
  { tool: "buffer", name: "Buffer", url: "login.buffer.com/signup?plan=free", plan: "Free · 3 canales · 10 en cola por canal", deal: "14 días de prueba en planes de pago", at: 21000 },
];

function Cuentas({ t }: SceneProps) {
  const cur = [...CUENTAS].reverse().find((c) => t >= c.at - 400) ?? CUENTAS[0];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 170, top: 34, width: 940, ...rise(inn(t, 0, 600), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>
          Preparación · enlaces y cuentas
        </span>
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, height: 44, padding: "0 16px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 30px rgba(41,29,112,.12)", fontFamily: MONO, fontSize: 15, color: "#161326" }}>
          <svg width="12" height="14" viewBox="0 0 10 12" aria-hidden>
            <path d="M2 5V3.5a3 3 0 0 1 6 0V5M1 5h8v6H1z" fill="none" stroke={TEAL} strokeWidth="1.3" />
          </svg>
          <span>
            https://{typed(cur.url, t, cur.at - 300, 40)}
            <Caret t={t} color={TEAL} />
          </span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 170, top: 148, width: 940, display: "grid", gap: 12 }}>
        {CUENTAS.map((c, i) => {
          const done = t > c.at + 1800;
          const act = cur === c && t > 3600;
          return (
            <div
              key={c.name}
              style={{
                display: "grid",
                gridTemplateColumns: "34px 46px 1fr 260px",
                alignItems: "center",
                gap: 14,
                padding: "14px 18px",
                borderRadius: 16,
                background: done ? "#f1fbf8" : "#fff",
                border: `1px solid ${act ? TEAL : done ? "#bfe7dd" : "#ebe9f4"}`,
                boxShadow: act ? "0 16px 40px rgba(15,157,138,.18)" : "0 8px 24px rgba(41,29,112,.08)",
                ...rise(inn(t, 500 + i * 250), 12),
              }}
            >
              <span style={{ width: 28, height: 28, borderRadius: 8, border: `2px solid ${done ? TEAL : "#cfcbe3"}`, background: done ? TEAL : "#fff", color: done ? "#fff" : "#8a8597", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : i + 1}</span>
              <Glyph tool={c.tool} size={40} />
              <span style={{ display: "grid", gap: 2 }}>
                <b style={{ fontSize: 18, color: "#161326" }}>{c.name}</b>
                <small style={{ fontFamily: MONO, fontSize: 13, color: "#1f5577" }}>{c.url}</small>
                <small style={{ fontSize: 13, color: "#6c6880" }}>{c.plan}</small>
              </span>
              {c.deal && <span style={{ padding: "8px 12px", borderRadius: 10, background: "#fff4dc", color: "#7a5200", fontSize: 12.5, fontWeight: 600, lineHeight: 1.3, opacity: inn(t, c.at + 800, 400) }}>{c.deal}</span>}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 170, top: 640, width: 940, fontSize: 12.5, color: "#6c6880", opacity: inn(t, 22500) }}>
        Precios y condiciones comprobados el 2 de diciembre de 2026 en la web de cada herramienta. Pueden cambiar: los enlaces exactos están en la ficha del challenge.
      </div>
    </div>
  );
}

// ── 05 · El kit de descargables ───────────────────────────
const KIT: { tool: ToolKey; file: string; what: string; step: string; at: number }[] = [
  { tool: "doc", file: "guia-de-voz-y-playbook.docx", what: "Voz, formatos, rutina y cumplimiento", step: "Voz", at: 4500 },
  { tool: "md", file: "proyecto-ia-instrucciones.md", what: "Instrucciones del proyecto + 8 prompts", step: "Proyecto y textos", at: 5300 },
  { tool: "csv", file: "notion-calendario-contenido.csv", what: "12 piezas listas para importar", step: "Notion", at: 9500 },
  { tool: "csv", file: "canva-crear-en-bloque.csv", what: "12 portadas para Crear en bloque", step: "Canva", at: 10300 },
  { tool: "sheet", file: "faro-sistema-de-contenido.xlsx", what: "Calendario, UTM, métricas y dashboard", step: "Ideas, Buffer y métricas", at: 14500 },
];

function Kit({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, fontSize: 38, ...rise(inn(t, 0)) }}>
        El kit: <em>5 archivos, uno por paso</em>
      </h2>
      <div style={{ position: "absolute", left: 90, right: 90, top: 128, display: "grid", gap: 12 }}>
        {KIT.map((k) => (
          <div key={k.file} style={{ display: "grid", gridTemplateColumns: "52px 1fr 320px 200px", alignItems: "center", gap: 18, padding: "13px 20px", borderRadius: 16, background: "#fff", color: "#161326", boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(inn(t, k.at, 500), 20) }}>
            <Glyph tool={k.tool} size={46} />
            <b style={{ fontFamily: MONO, fontSize: 15.5 }}>{k.file}</b>
            <span style={{ fontSize: 14, color: "#6c6880" }}>{k.what}</span>
            <span style={{ justifySelf: "end", padding: "5px 12px", borderRadius: 999, background: "#ede9ff", color: "#5b4bf5", fontWeight: 700, fontSize: 13 }}>{k.step}</span>
          </div>
        ))}
      </div>
      {t > 15800 && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 548, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, ...rise(inn(t, 15800, 500), 12) }}>
          {SHEET_TABS.slice(1).map((s, i) => (
            <span key={s} style={{ padding: "8px 14px", borderRadius: 10, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#e6e3ff", fontSize: 14, fontWeight: 600, ...pop(inn(t, 16000 + i * 180, 400)) }}>
              {s}
            </span>
          ))}
          <span style={{ color: "#9fe6da", fontSize: 14, fontWeight: 600, marginLeft: 10, opacity: inn(t, 17400) }}>listas desplegables · UTM automáticos · 2 gráficos</span>
        </div>
      )}
      <Toast t={t} at={1200} until={4300} x={480} y={630}>
        Descargar todo · ficha del challenge
      </Toast>
    </div>
  );
}

// ── 06 · Guía de voz (DOCX) ───────────────────────────────
const VOZ_ROWS: [string, string][] = [
  ["Qué hago", "Identidad de marca para startups remotas que empiezan."],
  ["Para quién", "Equipos fundadores de 2 a 15 personas, sin diseñador."],
  ["Qué le preocupa", "Parecer pequeños o poco serios ante clientes e inversores."],
  ["Cómo hablo", "De tú, cercano y directo, sin jerga de diseño."],
  ["Qué no digo nunca", "Promesas de resultados ni cifras que no pueda demostrar."],
  ["Qué acción busco", "Reservar una revisión de marca gratuita de 30 minutos."],
];
const ESCALAS: [string, string, number][] = [
  ["Formal", "Cercana", 8],
  ["Seria", "Divertida", 4],
  ["Técnica", "Sencilla", 8],
  ["Prudente", "Atrevida", 6],
];

function Voz({ t }: SceneProps) {
  const starts = VOZ_ROWS.map((_, i) => 5000 + i * 1050);
  const scaleOn = t > 11500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={640} url="guia-de-voz-y-playbook.docx" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#eef0f4", display: "flex", flexDirection: "column" }}>
          <div style={{ height: 34, flex: "none", display: "flex", alignItems: "center", gap: 16, padding: "0 14px", background: "#2b579a", color: "#fff", fontSize: 12 }}>
            <b>Documento</b> <span style={{ opacity: 0.85 }}>Inicio · Insertar · Diseño · Revisar</span>
          </div>
          <div style={{ flex: 1, margin: "14px 60px 0", background: "#fff", boxShadow: "0 4px 20px rgba(0,0,0,.08)", padding: "24px 40px", color: "#1f2328", overflow: "hidden" }}>
            <b style={{ fontSize: 19, color: NAVY }}>Guía de voz y playbook · Faro Estudio</b>
            <div style={{ fontSize: 11, color: "#6c6880", fontStyle: "italic", margin: "2px 0 12px" }}>Ejemplo ficticio. Sustituye los datos por los tuyos.</div>
            <b style={{ fontSize: 14 }}>1. Posicionamiento en seis líneas</b>
            <div style={{ marginTop: 6, border: "1px solid #d9d9e3", fontSize: 12 }}>
              {VOZ_ROWS.map(([k, v], i) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "150px 1fr", borderTop: i ? "1px solid #e6e6ee" : undefined, background: t >= starts[i] && !typingDone(v, t, starts[i], 70) ? "#fffbea" : undefined }}>
                  <b style={{ padding: "5px 8px", background: "#f4f5f9", fontWeight: 600 }}>{k}</b>
                  <span style={{ padding: "5px 8px", minHeight: 16 }}>
                    {typed(v, t, starts[i], 70)}
                    {t >= starts[i] && !typingDone(v, t, starts[i], 70) && <Caret t={t} color="#2b579a" />}
                  </span>
                </div>
              ))}
            </div>
            <b style={{ display: "block", fontSize: 14, marginTop: 16, opacity: scaleOn ? 1 : 0.35 }}>2. La voz en cuatro escalas (1–10)</b>
            <div style={{ display: "grid", gap: 12, marginTop: 12, opacity: scaleOn ? 1 : 0.35 }}>
              {ESCALAS.map(([a, b, v], i) => {
                const val = track(t, [
                  [11500 + i * 1100, 5],
                  [12500 + i * 1100, v],
                ]);
                return (
                  <div key={a} style={{ display: "grid", gridTemplateColumns: "80px 1fr 80px 34px", gap: 10, alignItems: "center", fontSize: 12 }}>
                    <span style={{ textAlign: "right", color: "#6c6880" }}>{a}</span>
                    <div style={{ position: "relative", height: 8, borderRadius: 4, background: "#e6e6ee" }}>
                      <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(val / 10) * 100}%`, borderRadius: 4, background: TEAL }} />
                      <i style={{ position: "absolute", top: -5, left: `calc(${(val / 10) * 100}% - 9px)`, width: 18, height: 18, borderRadius: "50%", background: "#fff", border: `3px solid ${TEAL}`, boxSizing: "border-box" }} />
                    </div>
                    <span style={{ color: "#6c6880" }}>{b}</span>
                    <b style={{ fontFamily: MONO, color: NAVY }}>{Math.round(val)}</b>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 890, top: 110, width: 340, display: "grid", gap: 14 }}>
        <div className="axr-vs__side-card" style={{ position: "relative", right: "auto", top: "auto", width: "auto", opacity: inn(t, 18000) }}>
          <small>Por qué escalas y no adjetivos</small>
          <div style={{ display: "grid", gap: 6, fontWeight: 500 }}>
            <span style={{ color: "#b3261e" }}>✕ «Cercano pero profesional»</span>
            <span style={{ color: TEAL }}>✓ Cercanía 8/10 · humor 4/10</span>
          </div>
          <small>Con números, la IA sabe cuánto. Con adjetivos, adivina.</small>
        </div>
        <div className="axr-vs__side-card" style={{ position: "relative", right: "auto", top: "auto", width: "auto", opacity: inn(t, 19500) }}>
          <small>En el mismo documento</small>
          <div>Palabras sí / no</div>
          <div>Antes y después</div>
          <div>Formatos y rutina</div>
        </div>
      </div>
      <Turn t={t} at={22000} min={5} />
    </div>
  );
}

// ── 07 · Proyecto de Claude ───────────────────────────────
const INSTR_LINES = [
  "Eres el equipo de contenido de Faro Estudio, identidad de marca para startups remotas.",
  "OBJETIVO: que reserven una revisión de marca gratuita de 30 minutos.",
  "PÚBLICO: equipos fundadores de 2 a 15 personas sin diseñador.",
  "VOZ: de tú, frases cortas. Cercanía 8/10, humor 4/10, sencillez 8/10.",
  "PILARES: Errores 35 % · Proceso 20 % · Herramientas 30 % · Oferta 15 %.",
  "REGLA: no inventes cifras, clientes ni testimonios. Si falta un dato, escribe [DATO: qué falta].",
  "SALIDA: pieza + «Gancho alternativo:» + «Revisar:».",
];

function Proyecto({ t }: SceneProps) {
  const modal = window_(t, 1800, 6000, 300);
  const name = typed("Faro · Marketing", t, 2800, 14);
  const page = t > 6000;
  const upload = t > 19500;
  const up = prog(t, 20200, 22400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url={page ? "claude.ai/project/faro-marketing" : "claude.ai/projects"} style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell crumb={page ? "Proyectos / Faro · Marketing" : undefined}>
          {!page && (
            <div style={{ padding: "30px 40px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <b style={{ fontSize: 24 }}>Proyectos</b>
                <span style={{ padding: "8px 14px", borderRadius: 10, background: "#1f1e1b", color: "#fff", fontWeight: 600, boxShadow: t > 1200 && t < 1900 ? "0 0 0 3px #f0d9cc" : undefined }}>+ Crear proyecto</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 22 }}>
                {["Propuestas a clientes", "Web de Faro"].map((x) => (
                  <div key={x} style={{ padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #e6e2d6" }}>
                    <b>{x}</b>
                    <div style={{ color: "#8a8677", fontSize: 12, marginTop: 6 }}>Actualizado hace 3 días</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {modal > 0 && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.25)", display: "grid", placeItems: "center", opacity: modal }}>
              <div style={{ width: 460, padding: 22, borderRadius: 14, background: "#fff", display: "grid", gap: 10 }}>
                <b style={{ fontSize: 17 }}>Crear un proyecto</b>
                <small style={{ color: "#8a8677" }}>¿En qué estás trabajando?</small>
                <span style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid #c96442" }}>
                  {name}
                  {t < 4100 && <Caret t={t} color="#c96442" />}
                </span>
                <small style={{ color: "#8a8677" }}>¿Qué intentas conseguir?</small>
                <span style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid #e0dccf", color: "#57534a", minHeight: 18 }}>{typed("Contenido de LinkedIn e Instagram con la voz de Faro", t, 4100, 40)}</span>
                <span style={{ justifySelf: "end", padding: "8px 14px", borderRadius: 8, background: "#1f1e1b", color: "#fff", fontWeight: 600 }}>Crear proyecto</span>
              </div>
            </div>
          )}
          {page && (
            <div style={{ position: "absolute", inset: "34px 0 0 0", display: "flex" }}>
              <div style={{ flex: 1, padding: "16px 30px", position: "relative" }}>
                <b style={{ fontSize: 22 }}>Faro · Marketing</b>
                <div style={{ color: "#8a8677", fontSize: 12, marginTop: 4 }}>Contenido de LinkedIn e Instagram con la voz de Faro</div>
                <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 14, border: "1px solid #e0dccf", background: "#fff", color: "#9a9686" }}>¿Cómo puedo ayudarte hoy?</div>
                <small style={{ display: "block", color: "#8a8677", marginTop: 26 }}>Los chats de este proyecto aparecerán aquí.</small>
              </div>
              <div style={{ width: 440, borderLeft: "1px solid #e6e2d6", background: "#f7f5ef", padding: "14px 18px", display: "grid", alignContent: "start", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b>Instrucciones del proyecto</b>
                  <small style={{ color: "#8a8677" }}>Editar</small>
                </div>
                <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fff", border: `1px solid ${t > 6400 && t < 19000 ? "#c96442" : "#e0dccf"}`, fontSize: 11.5, lineHeight: 1.45, minHeight: 250, display: "grid", alignContent: "start", gap: 4 }}>
                  {INSTR_LINES.map((l, i) => {
                    const at = 6600 + i * 900;
                    if (t < at) return null;
                    const isRule = i === 5;
                    return (
                      <span key={i} style={{ ...rise(inn(t, at, 250), 4), background: isRule && t > 13000 && t < 19000 ? "#fff1d6" : undefined, fontWeight: isRule && t > 13000 ? 600 : 400, borderRadius: 4 }}>
                        {l}
                      </span>
                    );
                  })}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  <b>Conocimiento del proyecto</b>
                  <span style={{ width: 24, height: 24, borderRadius: 6, border: "1px solid #d6d1c2", display: "grid", placeItems: "center", background: t > 19000 && t < 19600 ? "#e8e4d8" : "#fff" }}>+</span>
                </div>
                {upload ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e0dccf", ...rise(inn(t, 19600, 300), 6) }}>
                    <Glyph tool="doc" size={28} />
                    <span style={{ flex: 1, display: "grid", gap: 4 }}>
                      <b style={{ fontSize: 12 }}>guia-de-voz-y-playbook.docx</b>
                      <i style={{ display: "block", height: 4, borderRadius: 2, background: "#ece8dd" }}>
                        <i style={{ display: "block", height: "100%", width: `${up * 100}%`, borderRadius: 2, background: "#c96442" }} />
                      </i>
                    </span>
                    <small style={{ color: up >= 1 ? TEAL : "#8a8677", fontWeight: 700 }}>{up >= 1 ? "✓ Subido" : "Subiendo…"}</small>
                  </div>
                ) : (
                  <small style={{ color: "#8a8677" }}>Añade PDF, documentos u otros textos para que Claude los use en este proyecto.</small>
                )}
              </div>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Keys t={t} at={6500} label="⌘ V" x={1010} y={560} />
      <Rule t={t} at={13200} until={19200} k="La regla clave" style={{ left: 60, bottom: 70, maxWidth: 420 }}>
        «Si falta un dato, escribe [DATO: qué falta].» Le das una salida y deja de inventar.
      </Rule>
      <Cursor
        t={t}
        path={[
          [400, [700, 500]],
          [1300, [1120, 115]],
          [2000, [1120, 115]],
          [2500, [640, 330]],
          [4800, [880, 449]],
          [5600, [880, 449]],
          [6300, [1060, 200]],
          [18600, [1060, 200]],
          [19100, [1188, 470]],
          [21000, [1000, 560]],
        ]}
        clicks={[1500, 5300, 6200, 19200]}
      />
      <Turn t={t} at={24500} min={5} />
    </div>
  );
}



// ── 08 · Pilares y mezcla ─────────────────────────────────
const PIL_ROWS = [
  { obj: "Que te descubran: errores que restan seriedad", fmt: "Texto en LinkedIn", piezas: 4 },
  { obj: "Enseñar el proceso para generar confianza", fmt: "Carrusel PDF", piezas: 2 },
  { obj: "Contenido que se guarda y se comparte", fmt: "Carrusel de Instagram", piezas: 4 },
  { obj: "Pedir la reserva de la revisión", fmt: "Imagen + CTA", piezas: 2 },
];
const PROMPT_PIL_SHORT = "Con las instrucciones del proyecto y la guía de voz adjunta, revisa los 4 pilares. Para cada uno: objetivo, etapa y formato. Termina con una tabla: pilar | % del mes | piezas, para 12 piezas (8 LinkedIn y 4 Instagram).";

function Donut({ t, at }: { t: number; at: number }) {
  const R = 70;
  const C = 2 * Math.PI * R;
  let acc = 0;
  const g = inn(t, at, 1400);
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden>
      <circle cx="100" cy="100" r={R} stroke="#efece3" strokeWidth="26" fill="none" />
      {PILARES.map((p) => {
        const len = (p.pct / 100) * C * g;
        const off = acc;
        acc += (p.pct / 100) * C * g;
        return <circle key={p.n} cx="100" cy="100" r={R} stroke={p.c} strokeWidth="26" fill="none" strokeDasharray={`${len} ${C}`} strokeDashoffset={-off} transform="rotate(-90 100 100)" />;
      })}
      <text x="100" y="98" textAnchor="middle" fontSize="26" fontWeight="800" fill="#1f1e1b">
        12
      </text>
      <text x="100" y="118" textAnchor="middle" fontSize="11" fill="#8a8677">
        piezas / mes
      </text>
    </svg>
  );
}

function Pilares({ t }: SceneProps) {
  const sent = t > 3800;
  const hlPct = t > 11000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url="claude.ai/project/faro-marketing" style={rise(inn(t, 0, 500), 20)}>
        <ClaudeShell crumb="Proyectos / Faro · Marketing / Pilares de Faro">
          <div style={{ position: "absolute", inset: "34px 0 90px 0", padding: "8px 40px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
            {sent && <UserMsg style={rise(inn(t, 3800, 300))}>{PROMPT_PIL_SHORT}</UserMsg>}
            {t > 5000 && (
              <Answer style={rise(inn(t, 5000, 300))}>
                <p style={{ margin: "0 0 8px" }}>{typed("Esta es la mezcla para Faro Estudio en 4 semanas:", t, 5000, 60)}</p>
                <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                  <div style={{ flex: 1, border: "1px solid #e6e2d6", borderRadius: 10, overflow: "hidden", fontSize: 12, background: "#fff" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "140px 1fr 80px 140px 46px 50px", background: "#f3f1ea", fontWeight: 700, padding: "7px 10px", gap: 8 }}>
                      <span>Pilar</span>
                      <span>Objetivo</span>
                      <span>Etapa</span>
                      <span>Formato</span>
                      <span style={{ background: hlPct ? "#fff1d6" : undefined }}>%</span>
                      <span>Piezas</span>
                    </div>
                    {PILARES.map((p, i) => {
                      const at = 5800 + i * 800;
                      if (t < at) return null;
                      const r = PIL_ROWS[i];
                      const hl = (i === 0 || i === 2) ? t > 11000 && t < 17500 : t > 17500 && t < 22000;
                      return (
                        <div key={p.n} style={{ display: "grid", gridTemplateColumns: "140px 1fr 80px 140px 46px 50px", gap: 8, padding: "8px 10px", borderTop: "1px solid #efece3", alignItems: "center", background: hl ? "#fffaf0" : undefined, ...rise(inn(t, at, 300), 6) }}>
                          <b style={{ color: p.c }}>{p.n}</b>
                          <span>{r.obj}</span>
                          <span>{p.etapa}</span>
                          <span>{r.fmt}</span>
                          <b style={{ fontFamily: MONO, background: hl ? "#fff1d6" : undefined, borderRadius: 4, padding: "0 3px" }}>{p.pct} %</b>
                          <span style={{ fontFamily: MONO }}>{r.piezas}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ width: 220, display: "grid", justifyItems: "center", gap: 8, opacity: inn(t, 11000) }}>
                    <Donut t={t} at={11000} />
                    <div style={{ display: "grid", gap: 3, fontSize: 11.5 }}>
                      {PILARES.map((p) => (
                        <span key={p.n} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          <i style={{ width: 10, height: 10, borderRadius: 3, background: p.c }} /> {p.short} · {p.pct} %
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {t > 17500 && (
                  <p style={{ margin: "10px 0 0", padding: "8px 12px", borderRadius: 8, background: "#fff4dc", display: "inline-block", maxWidth: 560, ...rise(inn(t, 17500, 300), 6) }}>
                    Solo el pilar «Casos y oferta» pide la reserva: 2 de 12 piezas, más o menos una de cada siete.
                  </p>
                )}
              </Answer>
            )}
          </div>
          <ChatInput t={t} focus={!sent && t > 500} text={!sent ? typed(PROMPT_PIL_SHORT, t, 600, 75) : undefined} />
        </ClaudeShell>
      </AppWindow>
      <Keys t={t} at={3600} label="↵" x={640} y={600} />
      <Rule t={t} at={22000} k="Por qué pilares" style={{ left: 960, top: 505, bottom: "auto", maxWidth: 250 }}>
        Sin pilares publicas lo que se te ocurre. Con pilares, lo que te trae clientes.
      </Rule>
    </div>
  );
}

// ── 09 · Banco de ideas con ICE ───────────────────────────
const IDEAS: { title: string; p: number; f: string; c: string; s: [number, number, number]; why?: string }[] = [
  { title: "Tu deck y tu web, ¿la misma empresa?", p: 0, f: "Texto", c: "LinkedIn", s: [5, 5, 5] },
  { title: "5 señales de que tu logo te resta seriedad", p: 0, f: "Texto", c: "LinkedIn", s: [5, 4, 5] },
  { title: "Dos colores, siempre los mismos", p: 2, f: "Carrusel", c: "Instagram", s: [4, 5, 4] },
  { title: "Plantillas que el equipo no rompe", p: 2, f: "Carrusel", c: "Instagram", s: [4, 4, 5] },
  { title: "Qué pregunto antes de dibujar nada", p: 1, f: "Carrusel PDF", c: "LinkedIn", s: [4, 4, 4] },
  { title: "El error de las cuatro tipografías", p: 0, f: "Carrusel", c: "Instagram", s: [4, 4, 4] },
  { title: "Una guía de marca en una página", p: 2, f: "Carrusel", c: "Instagram", s: [4, 4, 4] },
  { title: "Tu logo no necesita un rediseño", p: 0, f: "Texto", c: "LinkedIn", s: [4, 3, 5] },
  { title: "Revisar un diseño sin saber de diseño", p: 2, f: "Texto", c: "LinkedIn", s: [3, 4, 5] },
  { title: "Una paleta en una tarde: mi método", p: 1, f: "Carrusel PDF", c: "LinkedIn", s: [4, 4, 3] },
  { title: "Cómo presento una marca por videollamada", p: 3, f: "Imagen", c: "LinkedIn", s: [3, 4, 4] },
  { title: "Abro 4 revisiones de marca en febrero", p: 3, f: "Imagen", c: "LinkedIn", s: [4, 3, 4] },
  { title: "Lo que cuesta de verdad un rebranding", p: 3, f: "Texto", c: "LinkedIn", s: [4, 2, 3], why: "necesita datos de mercado" },
  { title: "Mi stack de herramientas de diseño", p: 2, f: "Carrusel", c: "Instagram", s: [2, 3, 4], why: "poco interés del público" },
  { title: "Antes y después de 3 clientes", p: 3, f: "Carrusel", c: "Instagram", s: [5, 2, 2], why: "necesita permiso por escrito" },
  { title: "Tendencias de diseño para 2027", p: 0, f: "Texto", c: "LinkedIn", s: [3, 2, 3], why: "sin datos propios" },
];
const ice = (s: [number, number, number]) => (s[0] + s[1] + s[2]) / 3;

function Ideas({ t }: SceneProps) {
  const hlScores = t > 4500 && t < 10500;
  const cut = t > 10500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url="claude.ai/project/faro-marketing" style={rise(inn(t, 0, 500), 20)}>
        <ClaudeShell crumb="Proyectos / Faro · Marketing / Ideas enero">
          <div style={{ position: "absolute", inset: "34px 0 0 0", padding: "8px 30px", overflow: "hidden" }}>
            <Answer>
              <p style={{ margin: "0 0 6px" }}>
                <b>Banco de ideas</b> · 16 ideas ordenadas por ICE (media de impacto, confianza y facilidad)
              </p>
              <div style={{ border: "1px solid #e6e2d6", borderRadius: 10, overflow: "hidden", background: "#fff", fontSize: 11.5 }}>
                <div style={{ display: "grid", gridTemplateColumns: "30px 100px 1fr 96px 80px 28px 28px 28px 120px", gap: 6, padding: "6px 10px", background: "#f3f1ea", fontWeight: 700 }}>
                  <span>n.º</span>
                  <span>Pilar</span>
                  <span>Título</span>
                  <span>Formato</span>
                  <span>Canal</span>
                  {["I", "C", "F"].map((x) => (
                    <span key={x} style={{ textAlign: "center", background: hlScores ? "#fff1d6" : undefined, borderRadius: 3 }}>
                      {x}
                    </span>
                  ))}
                  <span>ICE</span>
                </div>
                {IDEAS.map((d, i) => {
                  const at = 600 + i * 220;
                  if (t < at) return null;
                  const v = ice(d.s);
                  const out = cut && i >= 12;
                  return (
                    <div key={d.title}>
                      {i === 12 && cut && (
                        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "2px 10px", background: "#e7f6f3", color: TEAL, fontWeight: 700, fontSize: 10.5, ...rise(inn(t, 10500, 300), 4) }}>
                          ▲ Top 12 al calendario · ▼ descartadas
                        </div>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: "30px 100px 1fr 96px 80px 28px 28px 28px 120px", gap: 6, padding: "4px 10px", borderTop: "1px solid #efece3", alignItems: "center", opacity: out ? 0.45 : 1, ...rise(inn(t, at, 250), 4) }}>
                        <span style={{ fontFamily: MONO }}>{i + 1}</span>
                        <b style={{ color: PILARES[d.p].c, fontWeight: 600 }}>{PILARES[d.p].short}</b>
                        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textDecoration: out ? "line-through" : undefined }}>
                          {d.title}
                          {out && <i style={{ marginLeft: 8, color: "#b3261e", fontStyle: "normal", fontSize: 10.5 }}>{d.why}</i>}
                        </span>
                        <span>{d.f}</span>
                        <span style={{ color: CANAL[d.c as Post["canal"]] }}>{d.c}</span>
                        {d.s.map((x, k) => (
                          <span key={k} style={{ textAlign: "center", fontFamily: MONO }}>
                            {x}
                          </span>
                        ))}
                        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <i style={{ display: "block", height: 8, width: `${(v / 5) * 70 * inn(t, 4500 + i * 120, 500)}px`, borderRadius: 4, background: out ? "#c9c5bb" : TEAL }} />
                          <b style={{ fontFamily: MONO, fontSize: 11 }}>{v.toFixed(1).replace(".", ",")}</b>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Answer>
          </div>
        </ClaudeShell>
      </AppWindow>
      <Rule t={t} at={4800} until={10400} k="ICE" style={{ left: 40, bottom: 40 }}>
        Impacto, Confianza y Facilidad, de 1 a 5. La media ordena la lista.
      </Rule>
      <Keys t={t} at={16600} label="⌘ C" x={640} y={600} />
      <Toast t={t} at={17000} until={20000} x={460} y={640} tone="ok">
        Tabla copiada · pégala en la pestaña Calendario o en Notion
      </Toast>
      <Turn t={t} at={20000} min={6} />
    </div>
  );
}

// ── 10 · Textos: LinkedIn y carrusel ──────────────────────
const DRAFT = [
  "Tu web dice una cosa. Tu deck, otra.",
  "Y quien lo recibe lo nota antes de leer una sola cifra.",
  "El 80 % de los inversores descarta un deck por su diseño.",
  "No hace falta un rebranding. Hace falta un sistema mínimo:",
  "· dos colores, siempre los mismos;",
  "· una tipografía para títulos y otra para texto;",
  "· una plantilla de deck que use todo el equipo.",
  "En este artículo exploraremos cómo conseguirlo.",
  "¿Cuántas versiones de tu logo hay ahora mismo en vuestro Drive?",
];
const SLIDES = [
  ["Dos colores. Siempre los mismos.", "La regla más barata para parecer más grande."],
  ["El problema", "Cada deck, cada post, un azul distinto."],
  ["1 · Elige uno oscuro", "Para texto y fondos. El que ya usas en la web."],
  ["2 · Elige un acento", "Solo para botones y datos importantes."],
  ["3 · Guárdalos", "Código hexadecimal en la plantilla del equipo."],
  ["Revisión gratuita", "30 minutos. Enlace en la bio."],
];

function LinkedInCard({ lines, t, at, fold, style, every = 700 }: { lines: string[]; t: number; at?: number; fold?: boolean; style?: CSSProperties; every?: number }) {
  return (
    <div style={{ padding: "16px 18px", borderRadius: 12, background: "#fff", color: "#1f2328", boxShadow: "0 20px 60px rgba(0,0,0,.3)", fontSize: 13, lineHeight: 1.5, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{ width: 40, height: 40, borderRadius: "50%", background: NAVY, display: "grid", placeItems: "center" }}>
          <Lighthouse size={24} />
        </span>
        <span style={{ display: "grid", lineHeight: 1.25 }}>
          <b style={{ fontSize: 13 }}>Faro Estudio</b>
          <small style={{ color: "#6b7280", fontSize: 11 }}>Identidad de marca para startups remotas · borrador</small>
        </span>
      </div>
      {lines.map((l, i) => {
        const a = (at ?? 0) + i * every;
        if (at !== undefined && t < a) return null;
        return (
          <div key={i}>
            <p style={{ margin: "0 0 3px" }}>{at !== undefined ? typed(l, t, a, 90) : l}</p>
            {fold && i === 1 && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "2px 0 6px", color: "#6b7280", fontSize: 11.5 }}>
                <i style={{ flex: 1, borderTop: "2px dashed #f2b84b" }} />
                …ver más
                <i style={{ flex: 1, borderTop: "2px dashed #f2b84b" }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Textos({ t }: SceneProps) {
  const csv = ["numero,titular,apoyo", ...SLIDES.map((s, i) => `${String(i + 1).padStart(2, "0")},${s[0]},${s[1]}`)];
  const strip = inn(t, 24000, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 50, top: 30, color: "#b9b2ff", fontSize: 13, fontWeight: 700, letterSpacing: ".1em", ...rise(inn(t, 0)) }}>LINKEDIN · GANCHO → TENSIÓN → PUNTOS → PREGUNTA</div>
      <LinkedInCard lines={DRAFT} t={t} at={400} fold={t > 6000} style={{ position: "absolute", left: 50, top: 60, width: 520, ...rise(inn(t, 0, 500), 20) }} />
      <Spot t={t} at={6200} until={11800} x={50} y={120} w={520} h={66} r={10} />
      {t > 18500 && (
        <div style={{ position: "absolute", left: 50, top: 450, width: 520, padding: "12px 16px", borderRadius: 12, background: "#fff", color: "#1f2328", fontSize: 12.5, lineHeight: 1.5, display: "grid", gap: 6, ...rise(inn(t, 18500, 400), 12) }}>
          <span>
            <b>Gancho alternativo:</b> «Pon tu web y tu deck uno al lado del otro. ¿Parecen la misma empresa?»
          </span>
          <span style={{ background: "#fff1d6", borderRadius: 4, padding: "2px 4px" }}>
            <b>Revisar:</b> «El 80 % de los inversores…» no sale de tus archivos. Añade la fuente o quítalo.
          </span>
        </div>
      )}
      <div style={{ position: "absolute", left: 600, top: 30, width: 630, color: "#b9b2ff", fontSize: 13, fontWeight: 700, letterSpacing: ".1em", opacity: inn(t, 12000) }}>CARRUSEL 1080×1350 · 6 DIAPOSITIVAS + CSV</div>
      <div style={{ position: "absolute", left: 600, top: 60, width: 630, padding: 16, borderRadius: 12, background: "#fff", display: "grid", gap: 12, ...rise(inn(t, 12000, 500), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
          {SLIDES.map((s, i) => (
            <FaroPost key={i} title={s[0]} apoyo={s[1]} w={88} n={`${i + 1}/6`} kicker="HERRAMIENTAS" style={pop(inn(t, 12400 + i * 350, 400))} />
          ))}
        </div>
        <pre style={{ margin: 0, padding: "10px 12px", borderRadius: 8, background: "#1c1e21", color: "#d6f5ee", fontFamily: MONO, fontSize: 11, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
          {csv.map((l, i) => (
            <div key={i} style={{ opacity: inn(t, 14800 + i * 300, 250) }}>
              {l}
            </div>
          ))}
        </pre>
        <small style={{ color: "#6b7280" }}>Título del documento (PDF de LinkedIn, máx. 60 caracteres): «Dos colores, siempre los mismos»</small>
      </div>
      {strip > 0 && (
        <div style={{ position: "absolute", left: 600, top: 520, width: 630, padding: "10px 14px", borderRadius: 12, background: "#fff", color: INK, display: "grid", gridTemplateColumns: "26px 1fr 1.6fr 90px", gap: 10, alignItems: "center", fontSize: 12, boxShadow: "0 20px 50px rgba(0,0,0,.4)", ...rise(strip, 16) }}>
          <Glyph tool="notion" size={22} />
          <b style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{POSTS[0].title}</b>
          <span style={{ color: GRAY, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            Copy: {typed(DRAFT.join(" "), t, 24400, 120)}
          </span>
          <Chip label="Borrador" />
        </div>
      )}
      <Keys t={t} at={24100} label="⌘ V" x={900} y={600} />
    </div>
  );
}

// ── 11 · Revisión de editor ───────────────────────────────
const FIX = "En el carrusel del jueves te enseño cómo, paso a paso.";

function Revision({ t }: SceneProps) {
  const strike = prog(t, 5200, 7200);
  const gone = prog(t, 7600, 8600);
  const reviewed = t > 16500;
  const scores: [string, number][] = [
    ["Claridad", 9],
    ["Voz de la marca", 8],
    ["Utilidad", 9],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 120, top: 50, width: 640, padding: "22px 28px", borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", fontSize: 15.5, lineHeight: 1.5, color: "#1f1f1f", ...rise(inn(t, 0, 600), 30) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <b style={{ color: CANAL.LinkedIn }}>Prompt de editor · LinkedIn</b>
          <Chip label={reviewed ? "Revisado" : "Borrador"} style={{ fontSize: 13, ...(reviewed ? pop(inn(t, 16500, 400)) : {}) }} />
        </div>
        {DRAFT.map((l, i) => {
          if (i === 2) {
            if (gone >= 1) return null;
            return (
              <p
                key={i}
                style={{
                  margin: "0 0 5px",
                  overflow: "hidden",
                  maxHeight: 60 * (1 - gone),
                  opacity: 1 - gone,
                  background: t > 4000 ? "#fdecea" : undefined,
                  color: t > 4000 ? "#b3261e" : undefined,
                  borderRadius: 6,
                  padding: t > 4000 ? "1px 6px" : 0,
                  backgroundImage: "linear-gradient(#b3261e, #b3261e)",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0 55%",
                  backgroundSize: `${strike * 100}% 2px`,
                }}
              >
                [{l}]
              </p>
            );
          }
          if (i === 7) {
            return (
              <p key={i} style={{ margin: "0 0 5px", background: t > 9500 && t < 14000 ? "#fff4dc" : undefined, borderRadius: 6 }}>
                {t > 11200 ? (
                  <>
                    {typed(FIX, t, 11300, 30)}
                    {!typingDone(FIX, t, 11300, 30) && <Caret t={t} color={TEAL} />}
                  </>
                ) : (
                  l
                )}
              </p>
            );
          }
          return (
            <p key={i} style={{ margin: "0 0 5px" }}>
              {l}
            </p>
          );
        })}
      </div>
      <div className="axr-vs__side-card" style={{ right: 60, top: 60, opacity: window_(t, 4200, 9400) }}>
        <small>1 · Afirmación sin fuente</small>
        <div>
          «El 80 % de los inversores…» <i style={{ color: "#b3261e" }}>fuera</i>
        </div>
        <small>Si no lo puedes demostrar, no lo publicas.</small>
      </div>
      <div className="axr-vs__side-card" style={{ right: 60, top: 240, opacity: window_(t, 9700, 14600) }}>
        <small>2 · Tono de texto de IA</small>
        <div>
          «En este artículo exploraremos…» <i>→ promesa concreta</i>
        </div>
        <small>Y léelo en voz alta: si no lo dirías, cámbialo.</small>
      </div>
      <div style={{ position: "absolute", right: 60, top: 230, width: 330, padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,.18)", display: "grid", gap: 10, ...rise(inn(t, 14600, 400), 14) }}>
        <small style={{ color: "#6c6880" }}>3 · Puntuación (mínimo 8)</small>
        {scores.map(([k, v], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "110px 1fr 26px", gap: 8, alignItems: "center", fontSize: 14 }}>
            <span>{k}</span>
            <i style={{ display: "block", height: 10, borderRadius: 5, background: "#ecebf3" }}>
              <i style={{ display: "block", height: "100%", width: `${v * 10 * inn(t, 14900 + i * 300, 600)}%`, borderRadius: 5, background: TEAL }} />
            </i>
            <b style={{ fontFamily: MONO }}>{v}</b>
          </div>
        ))}
        <small style={{ color: TEAL, fontWeight: 700, opacity: inn(t, 16200) }}>✓ Una sola CTA · sin datos de terceros · sin [DATO]</small>
      </div>
      <Keys t={t} at={7300} label="⌫" x={440} y={620} />
      <Turn t={t} at={18500} min={8} />
    </div>
  );
}

// ── 12 · Notion: importar el CSV y tipar ──────────────────
const IMPORT_SRC = ["Texto y Markdown", "CSV", "HTML", "Word", "Google Docs", "Trello", "Asana", "Confluence"];
type Col = { k: string; w: number; at?: number; icon: [string, string] };
const NCOLS: Col[] = [
  { k: "Título", w: 230, icon: ["Aa", "Aa"] },
  { k: "Fecha", w: 104, at: 11800, icon: ["≡", "▦"] },
  { k: "Canal", w: 84, at: 13000, icon: ["≡", "◉"] },
  { k: "Formato", w: 96, at: 13800, icon: ["≡", "◉"] },
  { k: "Pilar", w: 104, at: 14600, icon: ["≡", "◉"] },
  { k: "Estado", w: 94, at: 15600, icon: ["≡", "◐"] },
  { k: "Diseño", w: 98, at: 16800, icon: ["≡", "⌁"] },
];
const hasDesign = (p: Post) => p.id <= 3;
const listo = (p: Post) => (["Diseñado", "Programado", "Publicado"].includes(p.estado) && hasDesign(p) ? "Listo" : "Falta");

function NotionImport({ t }: SceneProps) {
  const modal = window_(t, 1800, 6000, 300);
  const table = t > 6000;
  const typeMenu = window_(t, 11000, 18000, 300);
  const menuCol = t < 12800 ? 1 : t < 13700 ? 2 : t < 14500 ? 3 : t < 15400 ? 4 : t < 16600 ? 5 : 6;
  const formula = window_(t, 18500, 22600, 300);
  const listoOn = t > 21600;
  const left = (i: number) => NCOLS.slice(0, i).reduce((a, c) => a + c.w, 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url="notion.so/faro/calendario-de-contenido" style={rise(inn(t, 0, 500), 20)}>
        <NotionShell importHl={t > 1000 && t < 6000}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: table ? INK : "#c7c6c3" }}>{table ? "Calendario de contenido" : "Sin título"}</h1>
          {table && (
            <div style={{ position: "relative", ...rise(inn(t, 6000, 400), 8) }}>
              <ViewTabs on="Tabla" tabs={["Tabla"]} />
              <div style={{ display: "flex", marginTop: 6, borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, fontSize: 12, color: GRAY }}>
                {NCOLS.map((c, i) => {
                  const done = c.at === undefined || t > c.at;
                  return (
                    <span key={c.k} style={{ width: c.w, padding: "6px 7px", borderRight: `1px solid ${LINE}`, background: c.at && t > c.at && t < c.at + 900 ? "#eaf6f3" : typeMenu > 0 && menuCol === i ? "#f1f1ef" : undefined, whiteSpace: "nowrap" }}>
                      <b style={{ fontWeight: 400, marginRight: 4 }}>{done ? c.icon[1] : c.icon[0]}</b>
                      {c.k}
                    </span>
                  );
                })}
                {listoOn && (
                  <span style={{ width: 76, padding: "6px 7px", background: t < 22600 ? "#eaf6f3" : undefined, ...rise(inn(t, 21600, 300), 4) }}>
                    Σ Listo
                  </span>
                )}
              </div>
              {POSTS.map((p, r) => {
                const at = 6300 + r * 230;
                if (t < at) return null;
                const typedCol = (i: number) => NCOLS[i].at !== undefined && t > (NCOLS[i].at as number);
                const cell = (i: number, plain: string, rich: ReactNode) => (
                  <span style={{ width: NCOLS[i].w, padding: "4px 7px", borderRight: `1px solid ${LINE}`, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{typedCol(i) ? rich : plain}</span>
                );
                return (
                  <div key={p.id} style={{ display: "flex", borderBottom: `1px solid ${LINE}`, fontSize: 11.5, alignItems: "center", height: 27, ...rise(inn(t, at, 250), 4) }}>
                    <span style={{ width: NCOLS[0].w, padding: "4px 7px", borderRight: `1px solid ${LINE}`, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</span>
                    {cell(1, `2027-${p.day > 31 ? "02" : "01"}-${String(p.day > 31 ? p.day - 31 : p.day).padStart(2, "0")} ${p.hora}`, `${dayLabel(p.day)} 2027 ${p.hora}`)}
                    {cell(2, p.canal, <Chip label={p.canal} bg={`${CANAL[p.canal]}22`} fg={CANAL[p.canal]} />)}
                    {cell(3, p.formato, <Chip label={p.formato} bg="#eeedf3" fg="#4b4860" />)}
                    {cell(4, PILARES[p.p].n, <Chip label={PILARES[p.p].short} bg={`${PILARES[p.p].c}1f`} fg={PILARES[p.p].c} />)}
                    {cell(5, p.estado, <Chip label={p.estado} />)}
                    {cell(6, hasDesign(p) ? "canva.com/d/…" : "", hasDesign(p) ? <span style={{ color: "#1f5577", textDecoration: "underline" }}>canva.com/d/…</span> : "")}
                    {listoOn && (
                      <span style={{ width: 76, padding: "4px 7px", opacity: inn(t, 21800 + r * 60, 200) }}>
                        <Chip label={listo(p)} />
                      </span>
                    )}
                  </div>
                );
              })}
              {typeMenu > 0 && (
                <div style={{ position: "absolute", left: left(menuCol) + 10, top: 70, width: 200, padding: 8, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.18)", display: "grid", gap: 2, opacity: typeMenu, zIndex: 5, fontSize: 12 }}>
                  <small style={{ color: GRAY, padding: "2px 6px", fontSize: 10.5 }}>Tipo de propiedad · {NCOLS[menuCol].k}</small>
                  {[
                    ["≡", "Texto"],
                    ["#", "Número"],
                    ["◉", "Selección"],
                    ["◐", "Estado"],
                    ["▦", "Fecha"],
                    ["⌁", "URL"],
                    ["Σ", "Fórmula"],
                  ].map(([ic, n]) => {
                    const want = menuCol === 1 ? "Fecha" : menuCol === 5 ? "Estado" : menuCol === 6 ? "URL" : "Selección";
                    return (
                      <span key={n} style={{ padding: "5px 6px", borderRadius: 5, background: n === want ? "#ebebea" : undefined, fontWeight: n === want ? 600 : 400 }}>
                        {ic} {n}
                      </span>
                    );
                  })}
                </div>
              )}
              {formula > 0 && (
                <div style={{ position: "absolute", left: 300, top: 60, width: 600, padding: 14, borderRadius: 10, background: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,.22)", display: "grid", gap: 8, opacity: formula, zIndex: 6 }}>
                  <b style={{ fontSize: 13 }}>Editar fórmula · Listo</b>
                  <pre style={{ margin: 0, padding: "10px 12px", borderRadius: 8, background: "#f7f7f5", fontFamily: MONO, fontSize: 11.5, lineHeight: 1.55, whiteSpace: "pre-wrap", color: INK }}>
                    {typed(NOTION_FORMULA, t, 18800, 70)}
                  </pre>
                  <small style={{ color: TEAL, fontWeight: 600, opacity: inn(t, 21000) }}>✓ Fórmula válida · devuelve texto</small>
                </div>
              )}
            </div>
          )}
          {modal > 0 && (
            <div style={{ position: "absolute", left: 120, top: 70, width: 560, padding: 18, borderRadius: 12, background: "#fff", boxShadow: "0 14px 50px rgba(0,0,0,.22)", display: "grid", gap: 10, opacity: modal, zIndex: 8 }}>
              <b style={{ fontSize: 15 }}>Importar</b>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {IMPORT_SRC.map((s) => (
                  <span key={s} style={{ padding: "12px 8px", borderRadius: 8, border: `1px solid ${s === "CSV" && t > 3300 ? "#2383e2" : LINE}`, background: s === "CSV" && t > 3300 ? "#eef5fd" : "#fafafa", textAlign: "center", fontSize: 12, fontWeight: s === "CSV" ? 600 : 400 }}>
                    {s}
                  </span>
                ))}
              </div>
              {t > 4500 && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, background: "#f7f7f5", ...rise(inn(t, 4500, 300), 6) }}>
                  <Glyph tool="csv" size={26} />
                  <b style={{ fontFamily: MONO, fontSize: 12 }}>notion-calendario-contenido.csv</b>
                  <small style={{ marginLeft: "auto", color: GRAY }}>12 filas · 12 columnas</small>
                </div>
              )}
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <Rule t={t} at={23000} k="Listo" style={{ left: 60, bottom: 50, maxWidth: 420 }}>
        Diseño enlazado y estado Diseñado o Programado: ya lo puedes llevar a Buffer.
      </Rule>
      <Cursor
        t={t}
        path={[
          [300, [700, 500]],
          [1100, [120, 380]],
          [2400, [120, 380]],
          [3200, [455, 205]],
          [4300, [455, 205]],
          [6200, [700, 600]],
          [10800, [700, 600]],
          [11400, [420, 190]],
          [12700, [420, 190]],
          [13000, [500, 190]],
          [13800, [590, 190]],
          [14600, [690, 190]],
          [15600, [790, 190]],
          [16800, [890, 190]],
          [18200, [990, 190]],
          [22000, [1000, 400]],
        ]}
        clicks={[1200, 3300, 11500, 13000, 13800, 14600, 15600, 16800, 18300]}
      />
    </div>
  );
}

// ── 13 · Notion: vistas y plantilla ───────────────────────
function NotionVistas({ t }: SceneProps) {
  const view = t < 5000 ? "Calendario" : "Tablero";
  const addMenu = window_(t, 400, 2200, 250);
  const tplMenu = window_(t, 11000, 12600, 250);
  const tpl = inn(t, 12600, 400);
  const checks = ["Gancho en las 2 primeras líneas", "Una sola CTA con enlace UTM", "Sin [DATO] pendientes", "Leído en voz alta", "Diseño desde la plantilla 1080×1350", "Estado → Programado"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url="notion.so/faro/calendario-de-contenido" style={rise(inn(t, 0, 500), 20)}>
        <NotionShell>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Calendario de contenido</h1>
          <ViewTabs on={view} tabs={t < 5000 ? ["Tabla", "Calendario"] : ["Tabla", "Calendario", "Tablero"]} />
          {view === "Calendario" && (
            <div style={{ ...rise(inn(t, 1800, 400), 8) }}>
              <small style={{ display: "block", color: GRAY, margin: "6px 0 0" }}>Mostrar calendario por: Fecha</small>
              <NotionCal statusOf={(p) => p.estado} rowH={88} />
            </div>
          )}
          {view === "Tablero" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10, marginTop: 12 }}>
              {(["Idea", "Borrador", "Revisado", "Diseñado", "Programado", "Publicado"] as Estado[]).map((e, ci) => {
                const ps = POSTS.filter((p) => p.estado === e);
                return (
                  <div key={e} style={{ display: "grid", alignContent: "start", gap: 7, ...rise(inn(t, 5200 + ci * 150, 400), 10) }}>
                    <span>
                      <Chip label={e} /> <small style={{ color: GRAY }}>{ps.length}</small>
                    </span>
                    {ps.map((p) => (
                      <div key={p.id} style={{ padding: "7px 8px", borderRadius: 6, boxShadow: "0 1px 3px rgba(0,0,0,.16)", fontSize: 11, lineHeight: 1.3, display: "grid", gap: 4, background: "#fff" }}>
                        <b style={{ fontWeight: 600 }}>{p.title}</b>
                        <small style={{ color: CANAL[p.canal], fontWeight: 600 }}>
                          {p.canal} · {dayLabel(p.day)}
                        </small>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
          {addMenu > 0 && (
            <div style={{ position: "absolute", left: 150, top: 92, width: 200, padding: 8, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.16)", display: "grid", gap: 2, opacity: addMenu, zIndex: 5 }}>
              <small style={{ color: GRAY, fontSize: 10.5, padding: "2px 6px" }}>Añadir vista</small>
              {["Tabla", "Tablero", "Calendario", "Cronograma", "Lista", "Galería"].map((o) => (
                <span key={o} style={{ padding: "5px 6px", borderRadius: 5, background: o === "Calendario" && t > 1200 ? "#ebebea" : undefined }}>
                  ▦ {o}
                </span>
              ))}
            </div>
          )}
          {tplMenu > 0 && (
            <div style={{ position: "absolute", right: 34, top: 92, width: 230, padding: 8, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.16)", display: "grid", gap: 2, opacity: tplMenu, zIndex: 5 }}>
              <small style={{ color: GRAY, fontSize: 10.5, padding: "2px 6px" }}>Plantillas de Calendario de contenido</small>
              <span style={{ padding: "5px 6px" }}>Página vacía</span>
              <span style={{ padding: "5px 6px", borderRadius: 5, background: t > 11900 ? "#ebebea" : undefined, color: "#2383e2", fontWeight: 600 }}>+ Nueva plantilla</span>
            </div>
          )}
          {tpl > 0 && (
            <div style={{ position: "absolute", left: 120, top: 40, width: 640, padding: "18px 26px", borderRadius: 12, background: "#fff", boxShadow: "0 18px 60px rgba(0,0,0,.25)", display: "grid", gap: 8, zIndex: 6, ...rise(tpl, 16) }}>
              <small style={{ color: "#a4590f", background: "#fbefdf", padding: "3px 8px", borderRadius: 5, justifySelf: "start" }}>Estás editando una plantilla de Calendario de contenido</small>
              <b style={{ fontSize: 22 }}>{typed("Pieza nueva", t, 12900, 16)}</b>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: 4, fontSize: 12, color: GRAY }}>
                <span>Estado</span>
                <span>
                  <Chip label="Idea" />
                </span>
                <span>Canal</span>
                <span>Vacío</span>
              </div>
              <b style={{ fontSize: 14, marginTop: 4 }}>Checklist de publicación</b>
              {checks.map((c, i) => (
                <span key={c} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, ...rise(inn(t, 13800 + i * 350, 250), 4) }}>
                  <i style={{ width: 14, height: 14, borderRadius: 3, border: "1.5px solid #9b9a97", display: "block" }} /> {c}
                </span>
              ))}
              <small style={{ color: TEAL, fontWeight: 700, opacity: inn(t, 17200) }}>✓ Marcada como predeterminada: cada fila nueva nace con estos pasos</small>
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [100, [520, 160]],
          [500, [520, 160]],
          [1100, [480, 240]],
          [4600, [480, 240]],
          [5000, [540, 160]],
          [10400, [700, 450]],
          [11000, [1180, 160]],
          [11700, [1100, 215]],
          [13000, [700, 400]],
        ]}
        clicks={[400, 1300, 5000, 11000, 11900]}
      />
      <Turn t={t} at={20500} min={7} />
    </div>
  );
}

// ── 14 · Canva: plantilla 1080 × 1350 ─────────────────────
function CanvaPlantilla({ t }: SceneProps) {
  const home = t < 6000;
  const menu = window_(t, 1200, 6000, 250);
  const phones = window_(t, 6400, 12000, 400);
  const panel = t > 12000;
  const boxes = t > 18500;
  const sw = (hex: string, at: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, at, 300), 6) }}>
      <i style={{ width: 30, height: 30, borderRadius: 7, background: hex, display: "block", border: "1px solid #dfe1e6" }} />
      <b style={{ fontFamily: MONO, fontSize: 12.5 }}>{typed(hex, t, at + 150, 16)}</b>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={50} y={30} w={1180} h={640} url={home ? "canva.com" : "canva.com/design/faro-portada"} style={rise(inn(t, 0, 500), 20)}>
        {home ? (
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "34px 44px", color: "#0d1216" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <b style={{ fontSize: 24 }}>¿Qué vas a diseñar hoy?</b>
              <span style={{ padding: "9px 16px", borderRadius: 8, background: "#5b46d6", color: "#fff", fontWeight: 700 }}>Crear un diseño</span>
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
              {["Publicación de Instagram", "Publicación de LinkedIn", "Presentación", "Documento"].map((x) => (
                <span key={x} style={{ width: 200, height: 140, borderRadius: 12, background: "#f2f3f5", display: "grid", alignItems: "end", padding: 12, fontWeight: 600, fontSize: 13 }}>
                  {x}
                </span>
              ))}
            </div>
            {menu > 0 && (
              <div style={{ position: "absolute", right: 44, top: 82, width: 320, padding: 16, borderRadius: 12, background: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,.2)", display: "grid", gap: 10, opacity: menu }}>
                <b>Tamaño personalizado</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 60px", gap: 8, fontSize: 12 }}>
                  <small style={{ color: "#6b7280" }}>Ancho</small>
                  <small style={{ color: "#6b7280" }}>Alto</small>
                  <small style={{ color: "#6b7280" }}>Unidad</small>
                  <span style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #5b46d6", fontFamily: MONO }}>{typed("1080", t, 2200, 10) || " "}</span>
                  <span style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #dfe1e6", fontFamily: MONO }}>{typed("1350", t, 3000, 10) || " "}</span>
                  <span style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #dfe1e6" }}>px</span>
                </div>
                <span style={{ padding: "9px 12px", borderRadius: 8, background: "#5b46d6", color: "#fff", fontWeight: 700, textAlign: "center" }}>Crear nuevo diseño</span>
              </div>
            )}
          </div>
        ) : (
          <CanvaShell
            tab={panel ? "Marca" : "Diseño"}
            panel={
              panel ? (
                <>
                  <b style={{ fontSize: 13.5 }}>Colores del documento</b>
                  {sw("#12263A", 12400)}
                  {sw("#F2B84B", 13300)}
                  {sw("#FFFFFF", 14200)}
                  <b style={{ fontSize: 13.5, marginTop: 6, opacity: inn(t, 15200) }}>Tipografías</b>
                  <span style={{ padding: "7px 10px", borderRadius: 6, border: "1px solid #dfe1e6", fontWeight: 800, opacity: inn(t, 15400) }}>Títulos · Sans Extra Bold</span>
                  <span style={{ padding: "7px 10px", borderRadius: 6, border: "1px solid #dfe1e6", opacity: inn(t, 15800) }}>Texto · Sans Regular</span>
                  <small style={{ color: "#6b7280", lineHeight: 1.4, opacity: inn(t, 16600) }}>Kit de marca (Pro): guarda colores, fuentes y logos una vez y aparecen en todos los diseños.</small>
                </>
              ) : undefined
            }
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative" }}>
                {boxes ? (
                  <FaroPost title="" w={380} kicker="" foot={false} />
                ) : (
                  <div style={{ width: 380, height: 475, background: t > 12500 ? NAVY : "#fff", borderRadius: 4, transition: "background .3s" }} />
                )}
                {boxes &&
                  (
                    [
                      ["{titular}", 30, 56, 320, 120],
                      ["{apoyo}", 30, 330, 320, 50],
                      ["{pie}", 30, 420, 220, 30],
                      ["{numero}", 280, 18, 80, 24],
                    ] as const
                  ).map(([k, x, y, w, h], i) => (
                    <span key={k} style={{ position: "absolute", left: x, top: y, width: w, height: h, border: "2px dashed #b9b2ff", borderRadius: 4, color: "#e6e3ff", fontFamily: MONO, fontSize: 13, display: "grid", placeItems: "center", background: "rgba(141,125,255,.12)", ...pop(inn(t, 18700 + i * 450, 350)) }}>
                      {k}
                    </span>
                  ))}
              </div>
            </div>
            <div style={{ position: "absolute", left: 20, bottom: 12, fontSize: 11, color: "#4b5563" }}>1080 × 1350 px · Página 1 de 1</div>
          </CanvaShell>
        )}
      </AppWindow>
      {phones > 0 && (
        <div style={{ position: "absolute", left: 860, top: 120, zIndex: 20, display: "flex", gap: 24, padding: 20, borderRadius: 18, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.4)", opacity: phones }}>
          {[
            ["1:1", 1, false],
            ["4:5", 1.25, true],
          ].map(([lab, r, win]) => (
            <div key={lab as string} style={{ display: "grid", justifyItems: "center", gap: 8 }}>
              <div style={{ width: 110, height: 210, borderRadius: 18, border: "4px solid #161326", padding: "28px 6px", boxSizing: "border-box", display: "grid", alignContent: "start" }}>
                <i style={{ display: "block", width: "100%", height: 90 * (r as number), borderRadius: 3, background: win ? TEAL : "#cfcbe3" }} />
              </div>
              <b style={{ fontSize: 14, color: win ? TEAL : "#6c6880" }}>{lab as string}</b>
              <small style={{ color: "#6c6880" }}>{win ? "+25 % de pantalla" : "cuadrado"}</small>
            </div>
          ))}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [200, [700, 500]],
          [1000, [1120, 115]],
          [1800, [920, 210]],
          [3000, [1030, 210]],
          [4200, [1030, 250]],
          [5600, [1030, 250]],
          [12000, [300, 210]],
          [16000, [300, 330]],
          [18000, [640, 300]],
        ]}
        clicks={[1100, 2000, 2900, 4300, 12300]}
      />
      <Rule t={t} at={23000} k="Una plantilla" style={{ left: 50, bottom: 40, maxWidth: 420 }}>
        Siempre la misma, solo cambia el texto: así te reconocen en el feed.
      </Rule>
    </div>
  );
}



// ── 15 · Canva: Crear en bloque ───────────────────────────
// Igual que la columna «apoyo» de canva-crear-en-bloque.csv (sale de la CTA de cada pieza).
const R_ = "Revisión de marca gratuita · 30 min";
const G_ = "Guárdalo para tu próximo deck";
const C_ = "Te leo en comentarios";
const APOYO: Record<number, string> = { 1: R_, 2: G_, 3: C_, 4: C_, 5: G_, 6: R_, 7: G_, 8: G_, 9: C_, 10: C_, 11: G_, 12: R_ };

function CanvaBloque({ t }: SceneProps) {
  const data = t > 4000;
  const ctx = window_(t, 9700, 11200, 200);
  const conn = (at: number) => t > at;
  const gen = t > 15500;
  const box = (k: string, at: number, x: number, y: number, w: number, h: number) => (
    <span key={k} style={{ position: "absolute", left: x, top: y, width: w, height: h, border: `2px ${conn(at) ? "solid" : "dashed"} ${conn(at) ? "#3fd3bd" : "#b9b2ff"}`, borderRadius: 4, color: "#e6e3ff", fontFamily: MONO, fontSize: 12, display: "grid", placeItems: "center", background: conn(at) ? "rgba(63,211,189,.14)" : "rgba(141,125,255,.12)" }}>
      {conn(at) ? `⛓ ${k}` : `{${k}}`}
    </span>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={50} y={30} w={1180} h={640} url="canva.com/design/faro-portada" style={rise(inn(t, 0, 500), 20)}>
        <CanvaShell
          tab="Crear en bloque"
          panel={
            <>
              <b style={{ fontSize: 14 }}>Crear en bloque</b>
              {!data ? (
                <>
                  <small style={{ color: "#6b7280", lineHeight: 1.4 }}>Crea varios diseños a la vez conectando datos a los elementos de tu diseño.</small>
                  <span style={{ padding: "9px 12px", borderRadius: 8, border: "1px solid #dfe1e6", textAlign: "center" }}>Introducir datos manualmente</span>
                  <span style={{ padding: "9px 12px", borderRadius: 8, background: t > 3000 ? "#4a37c9" : "#5b46d6", color: "#fff", fontWeight: 700, textAlign: "center" }}>Subir datos</span>
                  <small style={{ color: "#6b7280" }}>CSV o XLSX · hasta 300 filas</small>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 8, background: "#f4f3fb", ...rise(inn(t, 4000, 300), 6) }}>
                    <Glyph tool="csv" size={22} />
                    <b style={{ fontFamily: MONO, fontSize: 10.5 }}>canva-crear-en-bloque.csv</b>
                  </div>
                  <div style={{ border: "1px solid #e2e4ea", borderRadius: 6, fontSize: 9.5, overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "46px 62px 1fr", background: "#f4f5f8", fontWeight: 700 }}>
                      {["numero", "pilar", "titular"].map((h) => (
                        <span key={h} style={{ padding: "3px 5px", borderRight: "1px solid #e2e4ea" }}>
                          {h}
                        </span>
                      ))}
                    </div>
                    {POSTS.map((p, i) => (
                      <div key={p.id} style={{ display: "grid", gridTemplateColumns: "46px 62px 1fr", borderTop: "1px solid #eef0f3", opacity: inn(t, 4600 + i * 180, 200) }}>
                        <span style={{ padding: "2px 5px", fontFamily: MONO }}>{String(p.id).padStart(2, "0")}</span>
                        <span style={{ padding: "2px 5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{PILARES[p.p].short.toUpperCase()}</span>
                        <span style={{ padding: "2px 5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</span>
                      </div>
                    ))}
                  </div>
                  <small style={{ color: "#6b7280" }}>12 filas · 5 columnas (también apoyo y pie)</small>
                  {t > 14600 && <span style={{ padding: "9px 12px", borderRadius: 8, background: t > 15200 ? "#4a37c9" : "#5b46d6", color: "#fff", fontWeight: 700, textAlign: "center", ...rise(inn(t, 14600, 300), 6) }}>Continuar · Generar 12 diseños</span>}
                </>
              )}
            </>
          }
        >
          {!gen ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative" }}>
                <FaroPost title="" w={340} kicker="" foot={false} />
                {box("titular", 10500, 26, 52, 288, 110)}
                {box("apoyo", 12000, 26, 296, 288, 44)}
                {box("pie", 13200, 26, 376, 200, 26)}
                {box("numero", 14200, 230, 16, 92, 22)}
                {ctx > 0 && (
                  <div style={{ position: "absolute", left: 200, top: 110, width: 190, padding: 6, borderRadius: 8, background: "#fff", color: "#0d1216", boxShadow: "0 10px 30px rgba(0,0,0,.3)", display: "grid", gap: 2, fontSize: 12, opacity: ctx, zIndex: 4 }}>
                    <span style={{ padding: "5px 8px" }}>Copiar</span>
                    <span style={{ padding: "5px 8px", borderRadius: 5, background: "#efeafd", fontWeight: 600 }}>⛓ Conectar datos ›</span>
                    {["numero", "pilar", "titular", "apoyo", "pie"].map((c) => (
                      <span key={c} style={{ padding: "3px 8px 3px 22px", fontFamily: MONO, fontSize: 11, color: c === "titular" ? "#5b46d6" : "#4b5563", fontWeight: c === "titular" ? 700 : 400 }}>
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ position: "absolute", left: 24, right: 24, top: 20, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
              {POSTS.map((p, i) => (
                <div key={p.id} style={{ display: "grid", justifyItems: "center", gap: 3, ...pop(inn(t, 15700 + i * 160, 350)) }}>
                  <FaroPost title={p.title} w={116} n={`${String(p.id).padStart(2, "0")}`} kicker={PILARES[p.p].n.toUpperCase()} apoyo={APOYO[p.id]} />
                  <small style={{ fontSize: 9.5, color: "#4b5563" }}>Página {i + 1}</small>
                </div>
              ))}
            </div>
          )}
        </CanvaShell>
      </AppWindow>
      <Toast t={t} at={18000} until={22000} x={600} y={560} tone="ok">
        ✓ 12 diseños generados con la misma plantilla
      </Toast>
      <Cursor
        t={t}
        path={[
          [300, [700, 500]],
          [1200, [260, 230]],
          [2800, [260, 230]],
          [3200, [260, 270]],
          [4400, [260, 270]],
          [9200, [700, 200]],
          [9700, [740, 200]],
          [10300, [760, 250]],
          [11600, [740, 420]],
          [13000, [690, 500]],
          [14000, [890, 130]],
          [14800, [260, 615]],
          [15600, [260, 615]],
          [17000, [700, 420]],
        ]}
        clicks={[3300, 9800, 10400, 12000, 13200, 14200, 15300]}
      />
      <Turn t={t} at={21000} min={8} />
    </div>
  );
}

// ── 16 · Buffer: programar ────────────────────────────────
const LI3_LINES = ["Antes de dibujar nada, hago siempre las mismas cinco preguntas.", "Ninguna es sobre colores.", "En el documento tienes las cinco, con lo que hago con cada respuesta.", "¿Cuál de las cinco os costaría más contestar?"];

function Programar({ t }: SceneProps) {
  const connected = t < 6300 ? 0 : t < 8600 ? 1 : 2;
  const connecting = t > 5000 && t < 6300 ? 0 : t > 7200 && t < 8600 ? 1 : undefined;
  const netModal = window_(t, 4600, 9400, 300);
  const comp = window_(t, 10000, 23200, 300);
  const queue = t > 23000;
  const link = UTM_EXAMPLE.replace("post-01", "post-03");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url="publish.buffer.com" style={rise(inn(t, 0, 500), 20)}>
        <BufferShell connected={connected} connecting={connecting}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: 18 }}>Cola · todos los canales</b>
            <span style={{ color: "#6b7280" }}>Lista · Calendario</span>
          </div>
          {!queue ? (
            <div style={{ marginTop: 80, textAlign: "center", color: "#6b7280" }}>
              <b style={{ display: "block", fontSize: 16, color: "#1f2328" }}>Tu cola está vacía</b>
              Conecta un canal y crea tu primera publicación.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 8, marginTop: 16, width: 620 }}>
              {POSTS.slice(0, 3).map((p, i) => (
                <QueueItem key={p.id} p={p} hl={p.id === 3} style={rise(inn(t, 23200 + i * 250, 300), 8)} />
              ))}
              <small style={{ color: "#6b7280", opacity: inn(t, 24200) }}>LinkedIn: 2 de 10 en cola · Instagram: 1 de 10 en cola (plan Free)</small>
            </div>
          )}
          {netModal > 0 && (
            <div style={{ position: "absolute", left: 120, top: 50, width: 560, padding: 18, borderRadius: 12, background: "#fff", boxShadow: "0 14px 50px rgba(0,0,0,.22)", display: "grid", gap: 10, opacity: netModal, zIndex: 5 }}>
              <b style={{ fontSize: 15 }}>Conectar un canal</b>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                {[
                  ["LinkedIn", "Perfil o página"],
                  ["Instagram", "Cuenta profesional"],
                  ["Facebook", "Página"],
                  ["Threads", "Perfil"],
                  ["TikTok", "Cuenta"],
                  ["Pinterest", "Cuenta"],
                ].map(([n, s]) => {
                  const on = (n === "LinkedIn" && t > 5000) || (n === "Instagram" && t > 7200);
                  return (
                    <span key={n} style={{ padding: "10px 10px", borderRadius: 8, border: `1px solid ${on ? "#2c4bff" : "#e6e6ea"}`, background: on ? "#eef1ff" : "#fafafa", display: "grid", fontSize: 12 }}>
                      <b>{n}</b>
                      <small style={{ color: "#6b7280" }}>{s}</small>
                    </span>
                  );
                })}
              </div>
              <small style={{ color: "#7a5200", background: "#fff4dc", padding: "6px 8px", borderRadius: 6 }}>Instagram: cambia antes a cuenta profesional (empresa o creador) en la app de Instagram.</small>
            </div>
          )}
          {comp > 0 && (
            <div style={{ position: "absolute", left: 30, top: 10, width: 860, padding: 18, borderRadius: 12, background: "#fff", boxShadow: "0 14px 50px rgba(0,0,0,.22)", display: "grid", gap: 10, opacity: comp, zIndex: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <b style={{ fontSize: 15 }}>Crear publicación</b>
                <span style={{ marginLeft: 16, display: "flex", gap: 6 }}>
                  <i style={{ width: 26, height: 26, borderRadius: "50%", background: CANAL.LinkedIn, color: "#fff", fontStyle: "normal", fontSize: 10, fontWeight: 800, display: "grid", placeItems: "center", boxShadow: "0 0 0 2px #fff, 0 0 0 4px #2c4bff" }}>in</i>
                  <i style={{ width: 26, height: 26, borderRadius: "50%", background: "#d1d5db", color: "#fff", fontStyle: "normal", fontSize: 10, fontWeight: 800, display: "grid", placeItems: "center" }}>IG</i>
                </span>
                <small style={{ marginLeft: "auto", color: "#6b7280" }}>Personalizar para cada red</small>
              </div>
              <div style={{ minHeight: 120, padding: "10px 12px", borderRadius: 8, border: "1px solid #e6e6ea", fontSize: 12.5, lineHeight: 1.5 }}>
                {LI3_LINES.map((l, i) => (
                  <p key={i} style={{ margin: "0 0 3px" }}>
                    {typed(l, t, 10400 + i * 700, 120)}
                  </p>
                ))}
                {t > 17000 && (
                  <p style={{ margin: "6px 0 0", color: "#2c4bff", fontFamily: MONO, fontSize: 11, wordBreak: "break-all", background: t < 19500 ? "#eef1ff" : undefined }}>
                    {typed(link, t, 17200, 70)}
                  </p>
                )}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, opacity: inn(t, 12800, 400) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, background: "#f6f6f8" }}>
                  <span style={{ width: 34, height: 42, borderRadius: 4, background: NAVY, color: AMBER, fontSize: 9, fontWeight: 800, display: "grid", placeItems: "center" }}>PDF</span>
                  <span style={{ display: "grid", fontSize: 11.5 }}>
                    <b>faro-preguntas-6p.pdf</b>
                    <small style={{ color: "#6b7280" }}>Documento · 6 páginas · 1080×1350</small>
                  </span>
                </div>
                <div style={{ display: "grid", gap: 4, fontSize: 11.5 }}>
                  <small style={{ color: "#6b7280" }}>Título del documento (obligatorio)</small>
                  <span style={{ padding: "7px 10px", borderRadius: 6, border: "1px solid #2c4bff" }}>{typed("Qué pregunto antes de dibujar nada", t, 14200, 30)}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, opacity: inn(t, 19600, 400) }}>
                <span style={{ padding: "7px 12px", borderRadius: 6, border: "1px solid #e6e6ea" }}>▦ jue, 14 ene 2027</span>
                <span style={{ padding: "7px 12px", borderRadius: 6, border: "1px solid #e6e6ea" }}>08:30 · Madrid</span>
                <span style={{ marginLeft: "auto", padding: "8px 16px", borderRadius: 8, background: t > 21800 ? "#1f3bd6" : "#2c4bff", color: "#fff", fontWeight: 700 }}>Programar publicación</span>
              </div>
            </div>
          )}
        </BufferShell>
      </AppWindow>
      <Keys t={t} at={10300} label="⌘ V" x={640} y={600} />
      <Toast t={t} at={24300} until={27800} x={700} y={600} tone="ok">
        Notion · Estado → Programado
      </Toast>
      <Cursor
        t={t}
        path={[
          [300, [600, 500]],
          [4000, [180, 380]],
          [4600, [180, 380]],
          [5000, [330, 200]],
          [7000, [500, 200]],
          [9600, [160, 120]],
          [10000, [160, 120]],
          [12600, [400, 430]],
          [14000, [760, 440]],
          [19400, [760, 440]],
          [21600, [930, 515]],
          [23000, [700, 400]],
        ]}
        clicks={[4500, 5000, 7200, 10000, 12800, 14100, 21800]}
      />
      <Turn t={t} at={24500} min={6} />
    </div>
  );
}

// ── 17 · Métricas y dashboard ─────────────────────────────
const RAW: Record<number, [number, number, number]> = { 1: [46, 12, 9], 2: [61, 4, 38], 3: [39, 15, 22], 4: [88, 27, 14], 5: [72, 6, 51], 6: [29, 8, 5] };

function Metricas({ t }: SceneProps) {
  const dash = t > 12000;
  const bp = byPilar();
  const rows = POSTS.slice(0, 6).map((p, i) => {
    const m = METRICAS[p.id];
    const r = RAW[p.id];
    const on = (k: number) => t > 800 + i * 550 + k * 80;
    return [
      String(p.id),
      p.title,
      p.canal,
      PILARES[p.p].short,
      on(0) ? fmt(m[0]) : "",
      on(1) ? String(r[0]) : "",
      on(2) ? String(r[1]) : "",
      on(3) ? String(r[2]) : "",
      on(4) ? String(m[2]) : "",
      on(5) ? String(m[3]) : "",
      on(5) ? String(m[1]) : "",
      t > 5600 + i * 200 ? pct(m[1], m[0]) : "",
    ];
  });
  const maxRate = Math.max(...bp.map((b) => b.rate));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={640} url="faro-sistema-de-contenido.xlsx" style={rise(inn(t, 0, 500), 20)}>
        <SheetShell tab={dash ? "Dashboard" : "Métricas"} cell={dash ? "G16" : t > 5500 ? "L5" : "E5"} formula={dash ? '=IF(E16>0,F16/E16,0)' : t > 5500 ? '=IF(E5>0,K5/E5,"")' : "2140"}>
          {!dash ? (
            <div style={{ padding: "0 0 0 0" }}>
              <Grid
                cols={["ID", "Título", "Canal", "Pilar", "Impres.", "Reacc.", "Coment.", "Guard.", "Clics", "Reservas", "Interac.", "Tasa"]}
                rows={rows}
                widths={[34, 250, 74, 96, 70, 60, 64, 60, 52, 66, 66, 76]}
                inputCols={[4, 5, 6, 7, 8, 9]}
                hlCol={t > 5500 ? 11 : undefined}
                hlRow={t > 5500 && t < 12000 ? 0 : undefined}
              />
              <div style={{ margin: "14px 16px", fontSize: 12, color: "#6b7280" }}>Amarillo = lo copias de la analítica de cada red a los 7 días · Datos de ejemplo</div>
            </div>
          ) : (
            <div style={{ position: "absolute", inset: 0, padding: 16, display: "grid", gridTemplateColumns: "300px 1fr", gap: 20 }}>
              <div style={{ display: "grid", alignContent: "start", gap: 6, fontSize: 12.5 }}>
                {(
                  [
                    ["Impresiones", fmt(bp.reduce((a, b) => a + b.imp, 0))],
                    ["Tasa de interacción media", pct(bp.reduce((a, b) => a + b.int, 0), bp.reduce((a, b) => a + b.imp, 0))],
                    ["Reservas", String(bp.reduce((a, b) => a + b.res, 0))],
                    ["Objetivo de reservas", "6"],
                    ["Avance", "100 %"],
                  ] as const
                ).map(([k, v], i) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", borderRadius: 6, background: "#e7f6f3", ...rise(inn(t, 12300 + i * 200, 300), 6) }}>
                    <span>{k}</span>
                    <b style={{ color: NAVY }}>{v}</b>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
                <b style={{ fontSize: 14 }}>Tasa de interacción por pilar</b>
                {PILARES.map((p, i) => {
                  const hl = i === 2 && t > 13500;
                  return (
                    <div key={p.n} style={{ display: "grid", gridTemplateColumns: "180px 1fr 70px", alignItems: "center", gap: 10, fontSize: 12.5 }}>
                      <span style={{ fontWeight: hl ? 700 : 400 }}>{p.n}</span>
                      <i style={{ display: "block", height: 22, borderRadius: 4, background: "#f1f1f4" }}>
                        <i style={{ display: "block", height: "100%", width: `${(bp[i].rate / maxRate) * 100 * inn(t, 12600 + i * 200, 700)}%`, borderRadius: 4, background: p.c, boxShadow: hl ? `0 0 0 2px ${AMBER}` : undefined }} />
                      </i>
                      <b style={{ fontFamily: MONO }}>{pct(bp[i].int, bp[i].imp)}</b>
                    </div>
                  );
                })}
                <b style={{ fontSize: 14, marginTop: 6 }}>Reservas por pilar</b>
                <div style={{ display: "flex", gap: 18, alignItems: "flex-end", height: 110 }}>
                  {PILARES.map((p, i) => {
                    const hl = i === 0 && t > 15000;
                    return (
                      <div key={p.n} style={{ display: "grid", justifyItems: "center", gap: 4 }}>
                        <b style={{ fontFamily: MONO }}>{bp[i].res}</b>
                        <i style={{ display: "block", width: 54, height: `${bp[i].res * 26 * inn(t, 13800 + i * 200, 600)}px`, borderRadius: 4, background: p.c, boxShadow: hl ? `0 0 0 2px ${AMBER}` : undefined }} />
                        <small>{p.short}</small>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={19000} k="La regla del mes" style={{ left: 60, bottom: 50, maxWidth: 560 }}>
        Cambia una sola variable (por ejemplo, +5 % a Herramientas) y no decidas con menos de 3 piezas por pilar.
      </Rule>
    </div>
  );
}

// ── 18 · Reciclar una pieza ───────────────────────────────
function Reciclar({ t }: SceneProps) {
  const outs = [
    { k: "Carrusel de Instagram", x: 60, y: 70, at: 4000 },
    { k: "Versión corta de LinkedIn", x: 900, y: 70, at: 5200 },
    { k: "3 historias con encuesta", x: 60, y: 400, at: 6400 },
    { k: "Párrafo de newsletter", x: 900, y: 400, at: 7600 },
  ];
  const n = Math.round(track(t, [
    [16000, 1],
    [17500, 5],
  ]));
  return (
    <div className="axr-vs axr-vs--dark">
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {outs.map((o) => (
          <line key={o.k} x1="640" y1="330" x2={o.x + 160} y2={o.y + 110} stroke="rgba(159,230,218,.45)" strokeWidth="2" strokeDasharray="8 8" strokeDashoffset={-t / 30} opacity={inn(t, o.at, 400)} />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 430, top: 150, width: 420, zIndex: 2, ...pop(inn(t, 0, 600)) }}>
        <LinkedInCard lines={["5 señales de que tu logo te resta seriedad (y ninguna es «es feo»):", "1. Tiene tres versiones y nadie sabe cuál es la buena.", "2. No se lee a 32 píxeles, el tamaño de una foto de perfil.", "…"]} t={t} />
        <div style={{ marginTop: 8, textAlign: "center", color: "#9fe6da", fontSize: 13, fontWeight: 700 }}>La mejor del mes · tasa de interacción 4,2 %</div>
      </div>
      {outs.map((o, i) => (
        <div key={o.k} style={{ position: "absolute", left: o.x, top: o.y, width: 320, padding: 14, borderRadius: 14, background: "#fff", color: "#161326", boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...pop(inn(t, o.at, 500)) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <b style={{ fontSize: 14 }}>{o.k}</b>
            {t > 11500 && <span style={{ padding: "2px 8px", borderRadius: 999, background: "#ede9ff", color: "#5b4bf5", fontSize: 10.5, fontWeight: 700, ...pop(inn(t, 11500 + i * 250, 300)) }}>otro gancho</span>}
          </div>
          {i === 0 && (
            <div style={{ display: "flex", gap: 6 }}>
              {["Tu logo, ¿suma o resta?", "Tres versiones", "32 píxeles", "Solo en blanco"].map((s, k) => (
                <FaroPost key={s} title={s} w={64} n={`${k + 1}/6`} />
              ))}
            </div>
          )}
          {i === 1 && <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45 }}>«Abre tu foto de perfil. ¿Se lee tu logo a ese tamaño? Si no, ya sabes por dónde empezar.»</p>}
          {i === 2 && (
            <div style={{ display: "flex", gap: 8 }}>
              {["¿Cuántas versiones de tu logo tenéis?", "1 · 2 · 3 o más", "Mañana: cómo ordenarlo"].map((s) => (
                <div key={s} style={{ width: 86, height: 120, borderRadius: 10, background: "linear-gradient(160deg, #12263a, #2c4a6b)", color: "#fff", fontSize: 10, fontWeight: 700, padding: 8, display: "grid", alignContent: "center", textAlign: "center", lineHeight: 1.25 }}>
                  {s}
                </div>
              ))}
            </div>
          )}
          {i === 3 && <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45 }}>«Esta semana, en LinkedIn, el post que más conversación generó fue sobre logos. Te dejo las cinco señales y una tarea de cinco minutos.»</p>}
        </div>
      ))}
      <div style={{ position: "absolute", left: 470, top: 560, width: 340, textAlign: "center", color: "#fff", ...rise(inn(t, 16000, 500), 14) }}>
        <b style={{ fontSize: 46, letterSpacing: "-0.03em" }}>1 → {n - 1 > 0 ? n - 1 : 1}</b>
        <div style={{ color: "#b9b2ff", fontSize: 15, fontWeight: 600 }}>una idea, cuatro piezas nuevas</div>
      </div>
    </div>
  );
}

// ── 19 · Errores típicos ──────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Texto de IA sin revisar", bad: "«El 80 % de los inversores descarta un deck…»", good: "Prompt de editor + voz alta: 9 · 8 · 9", fix: "Revisión en dos pasos" },
    { at: 9000, title: "Enlace sin UTM", bad: "faroestudio.example/revision", good: "…/revision?utm_source=linkedin&utm_content=post-01", fix: "Un utm_content por pieza" },
    { at: 14500, title: "Enlace en el texto de Instagram", bad: "Reserva aquí: faroestudio.example/revision (no se puede pulsar)", good: "«Enlace en la bio» + sticker en historias", fix: "Bio con UTM propio" },
    { at: 19000, title: "Ritmo imposible", bad: "Horas por semana: 4,6 > 3,5 → «No: quita una pieza»", good: "Carrusel → texto: 3,1 ≤ 3,5 → «Sí: cabe»", fix: "Celda de capacidad" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        4 errores típicos <em>y su arreglo</em>
      </h2>
      {cards.map((c, i) => {
        const fixed = t > c.at + 2600;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 40 + i * 305, width: 285, height: 380, top: 160, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n" style={{ color: TEAL }}>
              0{i + 1}
            </span>
            <b style={{ fontSize: 19 }}>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ height: 150, padding: 12 }}>
              <p style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: fixed ? "#0b7a6b" : "#b3261e", wordBreak: "break-word", fontFamily: i === 1 ? MONO : undefined }}>{fixed ? c.good : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 20 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { k: "Pilar, canal y fecha", at: 4500 },
    { k: "Copy revisado, sin [DATO]", at: 6500 },
    { k: "Diseño enlazado · Listo", at: 9000 },
    { k: "En la cola de Buffer", at: 11000 },
    { k: "Enlace con sus UTM", at: 14500 },
    { k: "Fila en Métricas", at: 17000 },
  ];
  const p = POSTS[0];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={34} w={640} h={620} url="notion.so/faro/tu-deck-y-tu-web" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, padding: "26px 36px", background: "#fff", color: INK, fontSize: 13, display: "grid", alignContent: "start", gap: 9 }}>
          <h1 style={{ margin: "0 0 6px", fontSize: 24 }}>{p.title}</h1>
          {(
            [
              ["Fecha", `${p.dow} ${dayLabel(p.day)} 2027 · ${p.hora}`, 4500],
              ["Canal", p.canal, 4500],
              ["Pilar", PILARES[p.p].n, 4500],
              ["Estado", <Chip key="e" label="Programado" />, 9000],
              ["Diseño", <span key="d" style={{ color: "#1f5577", textDecoration: "underline" }}>canva.com/d/…/view</span>, 9000],
              ["Listo", <Chip key="l" label="Listo" />, 9000],
              ["Enlace UTM", <span key="u" style={{ fontFamily: MONO, fontSize: 10.5, wordBreak: "break-all" }}>{UTM_EXAMPLE}</span>, 14500],
            ] as const
          ).map(([k, v, at]) => (
            <div key={k} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 12, padding: "3px 6px", borderRadius: 6, background: t > at && t < at + 2400 ? "#eaf6f3" : undefined }}>
              <span style={{ color: GRAY }}>{k}</span>
              <span>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 6, padding: 12, borderRadius: 8, background: t > 6500 && t < 9000 ? "#eaf6f3" : "#f7f7f5", lineHeight: 1.5, fontSize: 12 }}>
            {DRAFT.filter((_, i) => i !== 2).map((l, i) => (
              <p key={i} style={{ margin: "0 0 3px" }}>
                {i === 6 ? FIX : l}
              </p>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 710, top: 34, width: 530, display: "grid", gap: 14 }}>
        <div className="axr-vs__rt-card">
          <div className="axr-vs__rt-head">
            <Glyph tool="notion" size={22} /> <b>Comprobación</b> <small>una pieza de principio a fin</small>
          </div>
          <ul>
            {checks.map((c) => (
              <li key={c.k} className={t > c.at && t < c.at + 2000 ? "is-hl" : undefined} style={{ fontSize: 15, padding: "7px 12px" }}>
                <span>{c.k}</span>
                <b className="is-ok">{t > c.at ? "✓" : "…"}</b>
              </li>
            ))}
          </ul>
        </div>
        {t > 10800 && t < 19500 && (
          <div className="axr-vs__rt-card" style={{ ...rise(inn(t, 10800, 400), 12), display: "grid", gap: 8 }}>
            <div className="axr-vs__rt-head">
              <Glyph tool="buffer" size={22} /> <b>Cola de Buffer</b>
            </div>
            <QueueItem p={p} hl />
            {t > 14500 && (
              <div style={{ padding: "8px 10px", borderRadius: 8, background: "#f7f6fb", fontFamily: MONO, fontSize: 10.5, lineHeight: 1.5, wordBreak: "break-all", ...rise(inn(t, 14500, 300), 6) }}>
                https://{WEB}?<b style={{ color: TEAL }}>utm_source=linkedin</b>&<b style={{ color: TEAL }}>utm_medium=social</b>&<b style={{ color: TEAL }}>utm_campaign=contenido-2027-01</b>&<b style={{ color: "#c2410c" }}>utm_content=post-01</b>
              </div>
            )}
          </div>
        )}
        {t > 19500 && (
          <div className="axr-vs__rt-card" style={rise(inn(t, 19500, 500), 16)}>
            <div className="axr-vs__rt-head">
              <b>11 ene – 7 feb 2027</b> <small>12 piezas · 3 por semana</small>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginTop: 10 }}>
              {Array.from({ length: 28 }, (_, k) => {
                const on = POSTS.some((x) => x.day === 11 + k);
                return <i key={k} style={{ display: "block", height: 18, borderRadius: 4, background: on ? TEAL : "#ecebf3", ...(on ? pop(inn(t, 19700 + k * 40, 300)) : {}) }} />;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Un mes de contenido con tu voz, diseñado, programado y medido", icon: "buffer" as const },
    { k: "Plantillas", v: "Guía de voz, proyecto de IA, CSV de Notion y Canva, hoja con dashboard", icon: "sheet" as const },
    { k: "Checklist", v: "Voz, ICE, revisión, Notion, plantilla, UTM, cola y RGPD", icon: "notion" as const },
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
              <Glyph tool={it.icon} size={40} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Crea una newsletter profesional desde cero →</b>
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
  cuentas: Cuentas,
  kit: Kit,
  voz: Voz,
  proyecto: Proyecto,
  pilares: Pilares,
  ideas: Ideas,
  textos: Textos,
  revision: Revision,
  "notion-import": NotionImport,
  "notion-vistas": NotionVistas,
  "canva-plantilla": CanvaPlantilla,
  "canva-bloque": CanvaBloque,
  programar: Programar,
  metricas: Metricas,
  reciclar: Reciclar,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
